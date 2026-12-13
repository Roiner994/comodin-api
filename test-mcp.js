// Pruebas del conector MCP (M1-1 a M1-7). Levanta la API en 3057 y entra por OAuth sin navegador.
process.env.API_URL = 'http://127.0.0.1:3057';
const L = require('./test-lib');
const { oauthLogin } = require('./test-mcp-flow');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const PORT = 3057, BASE = `http://localhost:${PORT}`, LIMIT = 200;
const dbDir = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject';
function query(q, params = []) {
  const db = process.env.TEST_D1_PATH || path.join(dbDir, fs.readdirSync(dbDir).find((f) => f.endsWith('.sqlite') && f !== 'metadata.sqlite'));
  const out = execFileSync('python3', ['-c', 'import sqlite3,sys,json\nc=sqlite3.connect(sys.argv[1]); c.row_factory=sqlite3.Row; c.execute("PRAGMA foreign_keys=ON"); cur=c.execute(sys.argv[2],json.loads(sys.argv[3])); rows=[dict(r) for r in cur.fetchall()] if cur.description else []; c.commit(); print(json.dumps(rows))', db, q, JSON.stringify(params)]);
  return JSON.parse(out);
}
const rpc = (token, body, headers = {}) => fetch(`${BASE}/mcp`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers }, body: JSON.stringify(body) });

(async () => {
  process.env.TEST_WRANGLER_ENV_FILE = '/dev/null';
  execFileSync('npx', ['--no-install', 'wrangler', 'd1', 'migrations', 'apply', 'flashcardia', '--local'], { stdio: 'ignore', env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' } });
  const child = await L.startApi(PORT, { MCP_RATE_LIMIT: String(LIMIT) });
  try {
    const { Client, StreamableHTTPClientTransport } = await import('@modelcontextprotocol/client');
    const open = async (token) => {
      const c = new Client({ name: 'test-mcp', version: '1.0.0' });
      await c.connect(new StreamableHTTPClientTransport(new URL(`${BASE}/mcp`), { requestInit: { headers: { Authorization: `Bearer ${token}` } } }));
      return c;
    };
    const call = async (c, name, args) => {
      try { const r = await c.callTool({ name, arguments: args }); return { ok: !r.isError, data: r.structuredContent ?? (r.content?.[0]?.text && safe(r.content[0].text)), text: r.content?.[0]?.text }; }
      catch (e) { return { ok: false, protocolError: true, text: String(e.message) }; }
    };
    const safe = (t) => { try { return JSON.parse(t); } catch { return t; } };

    const a = await L.createTempUser(), b = await L.createTempUser(), c3 = await L.createTempUser();
    const la = await oauthLogin(BASE, a), lb = await oauthLogin(BASE, b);
    const ta = la.token.body.access_token, tb = lb.token.body.access_token;
    L.check('M1-2 ingreso OAuth completo (DCR + PKCE + consentimiento) da token', la.token.status === 200 && !!ta && !!la.token.body.refresh_token);

    // M1-2: sin token, resource ajeno, token de sesión de la app
    const noTok = await rpc(null, { jsonrpc: '2.0', id: 1, method: 'tools/list' });
    const www = noTok.headers.get('www-authenticate') || '';
    L.check('M1-2 sin token: 401 con resource_metadata', noTok.status === 401 && www.includes('resource_metadata='), www);
    const other = await oauthLogin(BASE, { ...a, resource: `${BASE}/otro` }).catch((e) => ({ err: e }));
    const otherTok = other.token?.body?.access_token;
    const wrongRes = otherTok ? await rpc(otherTok, { jsonrpc: '2.0', id: 1, method: 'tools/list' }) : { status: 401 };
    L.check('M1-2 token con resource distinto no entra', wrongRes.status === 401, otherTok ? 'token emitido' : 'ni se emitió');
    const appToken = await L.login(a.email, a.password);
    const sess = await rpc(appToken, { jsonrpc: '2.0', id: 1, method: 'tools/list' });
    L.check('M1-2 token de sesión de la app no vale en /mcp', sess.status === 401);
    const mcpOnData = await L.api('/api/data/decks', { token: ta, method: 'GET' });
    L.check('M1-2 token MCP no vale en /api/data', mcpOnData.status === 401);
    const badOrigin = await rpc(ta, { jsonrpc: '2.0', id: 1, method: 'tools/list' }, { Origin: 'https://malo.example' });
    L.check('M1-2 Origin no permitido: 403', badOrigin.status === 403);
    const big = await fetch(`${BASE}/mcp`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ta}`, 'Content-Length': '300000' }, body: 'x'.repeat(300000) }).then((r) => r.status).catch(() => 413);
    L.check('M1-6 pedido de más de 256 KiB: 413', big === 413, String(big));
    const rf = await la.refresh(la.token.body.refresh_token);
    L.check('M1-2 refresh da token nuevo', rf.status === 200 && rf.body.access_token && rf.body.refresh_token !== la.token.body.refresh_token);
    const rf2 = await la.refresh(rf.body.refresh_token);
    L.check('M1-2 refresh se rota otra vez', rf2.status === 200 && rf2.body.refresh_token !== rf.body.refresh_token);
    const rfOld = await la.refresh(la.token.body.refresh_token);
    L.check('M1-2 refresh viejo ya rotado da invalid_grant', rfOld.status >= 400 && rfOld.body.error === 'invalid_grant', JSON.stringify(rfOld.body));

    // M1-1
    const ca = await open(ta), cb = await open(tb);
    const tools = (await ca.listTools()).tools.map((t) => t.name).sort();
    const want = ['add_cards', 'create_deck', 'get_deck_cards', 'get_progress', 'get_struggling_words', 'list_decks', 'update_card_study_aids'];
    L.check('M1-1 cliente estándar lista las 7 herramientas', JSON.stringify(tools) === JSON.stringify(want), tools.join(','));

    // M1-3 caso feliz
    const cd = await call(ca, 'create_deck', { title: '  Viajes  ', tags: ['b1'], cards: [{ front_word: 'luggage', definition: 'bags', spanish_meaning: 'equipaje', examples: ['My luggage is heavy.'], mnemonic: 'lug = cargar' }] });
    const deckId = cd.data?.deck_id;
    L.check('M1-3 create_deck', cd.ok && deckId && cd.data.cards_added === 1 && cd.data.title === 'Viajes', cd.text);
    const ac = await call(ca, 'add_cards', { deck_id: deckId, cards: [{ front_word: 'Luggage' }, { front_word: 'ticket', spanish_meaning: 'boleto' }, { front_word: 'ticket' }] });
    L.check('M1-3 add_cards salta duplicados', ac.ok && ac.data.added.length === 1 && ac.data.skipped.length === 2, ac.text);
    const gc = await call(ca, 'get_deck_cards', { deck_id: deckId });
    const lug = gc.data?.cards?.find((x) => x.front_word === 'luggage');
    L.check('M1-3 get_deck_cards', gc.ok && gc.data.cards.length === 2 && Array.isArray(lug.examples) && lug.mnemonic === 'lug = cargar', gc.text);
    const up = await call(ca, 'update_card_study_aids', { card_id: lug.id, examples: ['Mine.', 'Two bags.'], mnemonic: null });
    const gc2 = await call(ca, 'get_deck_cards', { deck_id: deckId });
    const lug2 = gc2.data.cards.find((x) => x.id === lug.id);
    L.check('M1-3 update_card_study_aids', up.ok && lug2.examples.length === 2 && lug2.mnemonic === null, up.text);
    const ld = await call(ca, 'list_decks', {});
    L.check('M1-3 list_decks con conteos', ld.ok && ld.data.decks.length === 1 && ld.data.decks[0].card_count === 2 && ld.data.decks[0].due_count === 2, ld.text);
    const cardId = lug.id;
    query('UPDATE cards SET ease_factor=1.5 WHERE id=?', [cardId]);
    query('INSERT INTO pronunciation_attempts (id,user_id,card_id,target_text,transcript,score,missed_words) VALUES (?,?,?,?,?,?,?)', [require('crypto').randomUUID(), a.id, cardId, 'luggage', 'lagage', 40, '[]']);
    query('INSERT INTO game_results (id,user_id,deck_id,game,score,total,duration_ms) VALUES (?,?,?,?,?,?,?)', [require('crypto').randomUUID(), a.id, deckId, 'pairs', 4, 5, 1000]);
    const sw = await call(ca, 'get_struggling_words', { limit: 10 });
    L.check('M1-3 get_struggling_words', sw.ok && sw.data.srs.some((x) => x.id === cardId) && sw.data.pronunciation.some((x) => x.card_id === cardId && x.avg_score === 40), sw.text);
    const pr = await call(ca, 'get_progress', {});
    L.check('M1-3 get_progress', pr.ok && pr.data.deck_count === 1 && pr.data.due_today === 2 && pr.data.cards_by_status.new === 2 && pr.data.games_last_7_days.length === 1 && pr.data.pronunciation_last_7_days.n === 1, pr.text);

    // M1-3 / M1-6 casos inválidos y topes
    const many = Array.from({ length: 51 }, (_, i) => ({ front_word: `w${i}` }));
    const v1 = await call(ca, 'add_cards', { deck_id: deckId, cards: many });
    const v2 = await call(ca, 'create_deck', { title: '   ' });
    const v3 = await call(ca, 'update_card_study_aids', { card_id: cardId, mnemonic: 'x'.repeat(301) });
    const v4 = await call(ca, 'update_card_study_aids', { card_id: cardId });
    const v5 = await call(ca, 'list_decks', { limit: 101 });
    L.check('M1-6 51 tarjetas por llamada se rechazan', !v1.ok, v1.text?.slice(0, 80));
    L.check('M1-3 título vacío, truco de 301 caracteres, sin cambios y limit 101 se rechazan', !v2.ok && !v3.ok && !v4.ok && !v5.ok);
    const n0 = query('SELECT COUNT(*) n FROM cards WHERE deck_id=?', [deckId])[0].n;
    L.check('M1-6 lo rechazado no escribió nada', n0 === 2, String(n0));
    query('INSERT INTO cards (id,deck_id,front_word) SELECT lower(hex(randomblob(16))), ?, "f"||value FROM (WITH RECURSIVE s(value) AS (SELECT 1 UNION ALL SELECT value+1 FROM s WHERE value<998) SELECT value FROM s)', [deckId]);
    const full = await call(ca, 'add_cards', { deck_id: deckId, cards: [{ front_word: 'zzz' }] });
    L.check('M1-6 mazo lleno (1.000 tarjetas): deck_full', !full.ok && /deck_full/.test(full.text), full.text);

    // M1-4 aislamiento
    const bGet = await call(cb, 'get_deck_cards', { deck_id: deckId });
    const bAdd = await call(cb, 'add_cards', { deck_id: deckId, cards: [{ front_word: 'robo' }] });
    const bUp = await call(cb, 'update_card_study_aids', { card_id: cardId, examples: ['robo'], mnemonic: 'robo' });
    const bList = await call(cb, 'list_decks', {});
    const bStr = await call(cb, 'get_struggling_words', {});
    const bProg = await call(cb, 'get_progress', {});
    L.check('M1-4 B no ve ni modifica lo de A', /deck_not_found/.test(bGet.text) && /deck_not_found/.test(bAdd.text) && /card_not_found/.test(bUp.text) && bList.data.decks.length === 0 && bStr.data.srs.length === 0 && bStr.data.pronunciation.length === 0 && bProg.data.deck_count === 0);
    const after = query('SELECT examples,mnemonic FROM cards WHERE id=?', [cardId])[0];
    const robo = query("SELECT COUNT(*) n FROM cards WHERE front_word='robo'")[0].n;
    L.check('M1-4 los datos de A no cambiaron (consulta directa)', after.examples === JSON.stringify(['Mine.', 'Two bags.']) && after.mnemonic === null && robo === 0);
    const bDeck = await call(cb, 'create_deck', { title: 'De B' });
    const aList = await call(ca, 'list_decks', {});
    L.check('M1-4 mazo de B no aparece a A', bDeck.ok && !aList.data.decks.some((d) => d.id === bDeck.data.deck_id));

    // M1-7 el mazo creado por MCP aparece en la app (con token de sesión de la app)
    const appDecks = await L.api('/api/data/decks', { token: appToken, method: 'GET' });
    const appCards = await L.api(`/api/data/cards?deck_id=${deckId}`, { token: appToken, method: 'GET' });
    L.check('M1-7 el mazo aparece en /api/data/decks y sus tarjetas en /api/data/cards', appDecks.body.some((d) => d.id === deckId && d.title === 'Viajes' && d.is_public === false) && appCards.body.some((x) => x.id === cardId && x.front_word === 'luggage'));

    // M1-6 tope de pedidos por minuto (usuario C, tope de prueba)
    const lc = await oauthLogin(BASE, c3);
    let last = 0, firstBlocked = 0;
    for (let i = 1; i <= LIMIT + 1; i++) { const r = await rpc(lc.token.body.access_token, { jsonrpc: '2.0', id: i, method: 'tools/list' }); last = r.status; if (r.status === 429 && !firstBlocked) firstBlocked = i; }
    L.check(`M1-6 el pedido ${LIMIT + 1} del minuto da 429`, last === 429 && firstBlocked === LIMIT + 1, `primer 429 en ${firstBlocked}`);

    // M1-5 ninguna herramienta llama a la IA del servidor
    const refs = execFileSync('grep', ['-rnE', 'services|groq|gemini|(^|[^.])fetch\\(|llm', 'src/mcp'], { encoding: 'utf8' }).split('\n').filter((l) => l && !/pages\.js/.test(l));
    L.check('M1-5 src/mcp no importa servicios de IA ni llama fetch', refs.length === 0, refs.join(' | '));
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { child.kill(); }
  process.exitCode = L.summary() || process.exitCode;
})();
