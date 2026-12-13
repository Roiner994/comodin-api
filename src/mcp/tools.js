import { McpServer } from '@modelcontextprotocol/server';
import { LIMITS, schemas } from './validate.js';

const security = [{ type: 'oauth2', scopes: ['flashcardia'] }];
const ok = (data) => ({ content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data });
const fail = (code, message) => ({ isError: true, content: [{ type: 'text', text: JSON.stringify({ error: code, message }) }], structuredContent: { error: code, message } });
const cardRow = (r) => ({ ...r, examples: JSON.parse(r.examples) });

const ownsDeck = (db, deckId, userId) => db.prepare('SELECT id FROM decks WHERE id=? AND user_id=?').bind(deckId, userId).first();

function cardInsert(db, deckId, c) {
  const id = crypto.randomUUID();
  return [id, db.prepare('INSERT INTO cards (id,deck_id,front_word,definition,spanish_meaning,phonetic,examples,mnemonic) VALUES (?,?,?,?,?,?,?,?)')
    .bind(id, deckId, c.front_word, c.definition, c.spanish_meaning, c.phonetic, JSON.stringify(c.examples), c.mnemonic)];
}

export function buildServer(db, userId) {
  const server = new McpServer({ name: 'flashcardia', version: '1.0.0' });
  const tool = (name, title, description, readOnly, handler) => server.registerTool(name, {
    title, description, inputSchema: schemas[name],
    annotations: { readOnlyHint: readOnly, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    _meta: { securitySchemes: security },
  }, async (args) => {
    try { return await handler(args); } catch (e) { return fail('internal_error', 'Unexpected error'); }
  });

  tool('list_decks', 'Ver mazos', 'List the flashcard decks of the signed-in user, with card count and how many cards are due today.', true, async ({ limit, offset }) => {
    const { results } = await db.prepare(`SELECT d.id,d.title,d.tags,d.created_at,
      (SELECT COUNT(*) FROM cards WHERE deck_id=d.id) card_count,
      (SELECT COUNT(*) FROM cards WHERE deck_id=d.id AND (status='new' OR next_review_at<=?)) due_count
      FROM decks d WHERE d.user_id=? ORDER BY d.created_at DESC LIMIT ? OFFSET ?`)
      .bind(new Date().toISOString(), userId, limit, offset).all();
    return ok({ decks: results.map((d) => ({ ...d, tags: JSON.parse(d.tags) })), limit, offset });
  });

  tool('get_deck_cards', 'Ver tarjetas', 'List the cards of one of the user\'s decks (word, definition, Spanish meaning, examples, memory trick, study status).', true, async ({ deck_id, limit, offset }) => {
    if (!await ownsDeck(db, deck_id, userId)) return fail('deck_not_found', 'No deck with that id');
    const { results } = await db.prepare('SELECT id,front_word,definition,spanish_meaning,phonetic,examples,mnemonic,status,"interval",ease_factor,next_review_at FROM cards WHERE deck_id=? ORDER BY created_at ASC LIMIT ? OFFSET ?')
      .bind(deck_id, limit, offset).all();
    return ok({ deck_id, cards: results.map(cardRow), limit, offset });
  });

  tool('create_deck', 'Crear mazo', 'Create a new private deck, optionally with up to 50 cards. Supply the card content yourself; Flashcardia does not generate it.', false, async ({ title, tags, cards }) => {
    const owned = await db.prepare('SELECT COUNT(*) n FROM decks WHERE user_id=?').bind(userId).first();
    if (owned.n >= LIMITS.decksPerUser) return fail('deck_limit', `At most ${LIMITS.decksPerUser} decks per user`);
    const deckId = crypto.randomUUID();
    const seen = new Set();
    const unique = (cards || []).filter((c) => { const k = c.front_word.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    const batch = [db.prepare('INSERT INTO decks (id,user_id,title,tags,is_public) VALUES (?,?,?,?,0)').bind(deckId, userId, title, JSON.stringify(tags))];
    for (const c of unique) batch.push(cardInsert(db, deckId, c)[1]);
    await db.batch(batch);
    return ok({ deck_id: deckId, title, cards_added: unique.length });
  });

  tool('add_cards', 'Agregar tarjetas', 'Add up to 50 cards to one of the user\'s decks. Words already in the deck (case-insensitive) are skipped. Supply the card content yourself.', false, async ({ deck_id, cards }) => {
    if (!await ownsDeck(db, deck_id, userId)) return fail('deck_not_found', 'No deck with that id');
    const { results } = await db.prepare('SELECT lower(front_word) w FROM cards WHERE deck_id=?').bind(deck_id).all();
    const seen = new Set(results.map((r) => r.w));
    const toAdd = [], skipped = [];
    for (const c of cards) {
      const k = c.front_word.toLowerCase();
      if (seen.has(k)) skipped.push(c.front_word); else { seen.add(k); toAdd.push(c); }
    }
    if (results.length + toAdd.length > LIMITS.cardsPerDeck) return fail('deck_full', `A deck holds at most ${LIMITS.cardsPerDeck} cards`);
    const added = [], batch = [];
    for (const c of toAdd) { const [id, stmt] = cardInsert(db, deck_id, c); added.push({ id, front_word: c.front_word }); batch.push(stmt); }
    if (batch.length) await db.batch(batch);
    return ok({ added, skipped });
  });

  tool('update_card_study_aids', 'Editar ejemplos y truco', 'Replace the example sentences and/or the memory trick (mnemonic) of one card. Send at least one of them; mnemonic null clears it.', false, async ({ card_id, examples, mnemonic }) => {
    const sets = [], vals = [];
    if (examples !== undefined) { sets.push('examples=?'); vals.push(JSON.stringify(examples)); }
    if (mnemonic !== undefined) { sets.push('mnemonic=?'); vals.push(mnemonic); }
    const r = await db.prepare(`UPDATE cards SET ${sets.join(', ')} WHERE id=? AND EXISTS (SELECT 1 FROM decks d WHERE d.id=cards.deck_id AND d.user_id=?)`)
      .bind(...vals, card_id, userId).run();
    if (!r.meta.changes) return fail('card_not_found', 'No card with that id');
    const row = await db.prepare('SELECT id,front_word,examples,mnemonic FROM cards WHERE id=?').bind(card_id).first();
    return ok(cardRow(row));
  });

  tool('get_struggling_words', 'Palabras que más fallo', 'List the words the user struggles with most: low spaced-repetition ease and low pronunciation scores.', true, async ({ limit, deck_id }) => {
    const srs = await db.prepare(`SELECT c.id,c.front_word,c.spanish_meaning,d.title deck_title,c.ease_factor,c.status
      FROM cards c JOIN decks d ON d.id=c.deck_id WHERE d.user_id=? AND c.ease_factor<2.5 ${deck_id ? 'AND d.id=?' : ''}
      ORDER BY c.ease_factor ASC, c."interval" ASC LIMIT ?`).bind(...(deck_id ? [userId, deck_id, limit] : [userId, limit])).all();
    const pron = await db.prepare(`SELECT p.card_id,c.front_word,ROUND(AVG(p.score)) avg_score,COUNT(*) attempts
      FROM pronunciation_attempts p JOIN cards c ON c.id=p.card_id JOIN decks d ON d.id=c.deck_id
      WHERE p.user_id=? AND d.user_id=? ${deck_id ? 'AND d.id=?' : ''} GROUP BY p.card_id HAVING AVG(p.score)<80 ORDER BY avg_score ASC LIMIT ?`)
      .bind(...(deck_id ? [userId, userId, deck_id, limit] : [userId, userId, limit])).all();
    return ok({ srs: srs.results, pronunciation: pron.results });
  });

  tool('get_progress', 'Ver progreso', 'Summarize the user\'s progress: streak, cards by status, cards due today, and games and pronunciation in the last 7 days.', true, async () => {
    const now = new Date(), week = new Date(now.getTime() - 7 * 864e5).toISOString();
    const [profile, status, due, decks, games, pron] = await db.batch([
      db.prepare('SELECT current_streak,longest_streak,last_completed_date FROM profiles WHERE id=?').bind(userId),
      db.prepare('SELECT c.status,COUNT(*) n FROM cards c JOIN decks d ON d.id=c.deck_id WHERE d.user_id=? GROUP BY c.status').bind(userId),
      db.prepare("SELECT COUNT(*) n FROM cards c JOIN decks d ON d.id=c.deck_id WHERE d.user_id=? AND (c.status='new' OR c.next_review_at<=?)").bind(userId, now.toISOString()),
      db.prepare('SELECT COUNT(*) n FROM decks WHERE user_id=?').bind(userId),
      db.prepare('SELECT game,COUNT(*) n,AVG(score*1.0/total) acc FROM game_results WHERE user_id=? AND created_at>=? GROUP BY game').bind(userId, week),
      db.prepare('SELECT COUNT(*) n,AVG(score) avg_score FROM pronunciation_attempts WHERE user_id=? AND created_at>=?').bind(userId, week),
    ]);
    return ok({
      streak: profile.results[0] || { current_streak: 0, longest_streak: 0, last_completed_date: null },
      cards_by_status: Object.fromEntries(status.results.map((r) => [r.status, r.n])),
      due_today: due.results[0].n, deck_count: decks.results[0].n,
      games_last_7_days: games.results, pronunciation_last_7_days: pron.results[0],
    });
  });

  return server;
}
