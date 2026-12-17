// Tiendas (T-1..T-4): eliminar cuenta, reportar, bloquear, aceptar condiciones.
const L = require('./test-lib');
const { randomUUID } = require('crypto');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const port = 3064, base = process.env.API_URL || `http://127.0.0.1:${port}`;
const ADMIN = `store-admin-${randomUUID()}@flashcardia.test`;
const vars = { BETTER_AUTH_SECRET: 'local-dev-only-not-a-secret', BETTER_AUTH_URL: base, APP_ORIGINS: 'http://localhost:8083', ADMIN_EMAILS: ADMIN.toUpperCase() };
process.env.TEST_WRANGLER_ENV_FILE = '/dev/null';
const call = (route, options = {}) => L.api(route, { ...options, base });
function sql(query, params = []) {
  const dir = path.join(process.env.TEST_D1_STATE || '.wrangler/state', 'v3/d1/miniflare-D1DatabaseObject');
  const db = fs.readdirSync(dir).find((file) => file.endsWith('.sqlite') && file !== 'metadata.sqlite');
  return JSON.parse(execFileSync('python3', ['-c', 'import sqlite3,sys,json; c=sqlite3.connect(sys.argv[1]); c.execute("PRAGMA foreign_keys=ON"); x=c.execute(sys.argv[2],json.loads(sys.argv[3])); r=x.fetchall(); c.commit(); print(json.dumps(r))', path.join(dir, db), query, JSON.stringify(params)], { encoding: 'utf8' }));
}
const n = (q, p) => sql(q, p)[0][0];
const PASS = 'local-password-123';
// Tablas con dueno (columna que apunta al usuario) y tablas sin dueno. Una tabla nueva sin clasificar hace fallar el test.
const OWNED = { session: 'userId', account: 'userId', profiles: 'id', decks: 'user_id', deck_likes: 'user_id', pronunciation_attempts: 'user_id', ai_usage: 'user_id', readings: 'user_id',
  game_results: 'user_id', ai_daily_usage: 'user_id', ai_credits: 'user_id', ai_credit_ledger: 'user_id', mcp_rate: 'user_id', oauthClient: 'userId', oauthRefreshToken: 'userId',
  oauthAccessToken: 'userId', oauthConsent: 'userId', community_reports: 'reporter_id', user_blocks: 'blocker_id', user_terms: 'user_id',
  books: 'owner_id', book_progress: 'user_id', book_decks: 'user_id', book_library: 'user_id', book_likes: 'user_id', book_reports: 'user_id' };
const OWNERLESS = ['user', 'verification', 'cards', 'ai_cache', 'ai_provider_daily', 'ai_prefill_words', 'jwks', 'oauthResource', 'oauthClientResource', 'oauthClientAssertion', 'book_chapters', 'book_covers'];

async function main() {
  const child = process.env.API_URL ? null : await L.startApi(port, vars);
  const ids = [];
  try {
    async function user(email) {
      const e = email || `store-${randomUUID()}@flashcardia.test`;
      let r = await call('/api/auth/sign-up/email', { json: { email: e, password: PASS, name: 'Store test' } });
      if (!r.body?.token) r = await call('/api/auth/sign-in/email', { json: { email: e, password: PASS } });
      if (!r.body?.token || !r.body?.user?.id) throw Error(`sign-up ${r.status}`);
      if (!email) ids.push(r.body.user.id);
      return { token: r.body.token, id: r.body.user.id, email: e };
    }
    const a = await user(), b = await user(), c3 = await user(), admin = await user(ADMIN);
    const deckOf = (u, pub = 1, title = 'Mazo') => { const id = randomUUID(); sql('INSERT INTO decks (id,title,user_id,is_public) VALUES (?,?,?,?)', [id, title, u.id, pub]); return id; };
    const cardOf = (d, w) => sql('INSERT INTO cards (id,deck_id,front_word) VALUES (?,?,?)', [randomUUID(), d, w]);

    // ---- T-4 condiciones + estado de cuenta ----
    const noAuth = await call('/api/account', { method: 'GET' });
    L.check('T-5 sin sesión: account → 401', noAuth.status === 401);
    const me = await call('/api/account', { token: a.token, method: 'GET' });
    L.check('T-4 GET /account: forma y sin aceptar', me.status === 200 && me.body.id === a.id && me.body.has_password === true && me.body.recent_login === true && me.body.terms.accepted_version === null && me.body.terms.accepted_at === null && me.body.terms.up_to_date === false && typeof me.body.terms.current_version === 'string', JSON.stringify(me.body));
    L.check('T-4 versión inválida → 400', (await call('/api/account/terms', { token: a.token, method: 'PUT', json: { version: 'a b' } })).status === 400 && (await call('/api/account/terms', { token: a.token, method: 'PUT', json: {} })).status === 400);
    L.check('T-4 sin sesión: terms → 401', (await call('/api/account/terms', { method: 'PUT', json: { version: 'x' } })).status === 401);
    const acc = await call('/api/account/terms', { token: a.token, method: 'PUT', json: { version: me.body.terms.current_version } });
    L.check('T-4 aceptar guarda versión y fecha', acc.status === 200 && acc.body.up_to_date === true && !isNaN(Date.parse(acc.body.accepted_at)), JSON.stringify(acc.body));
    const me2 = await call('/api/account', { token: a.token, method: 'GET' });
    L.check('T-4 GET devuelve lo aceptado; otra versión lo reemplaza', me2.body.terms.accepted_at === acc.body.accepted_at && (await call('/api/account/terms', { token: a.token, method: 'PUT', json: { version: 'old-1' } })).body.up_to_date === false && n('SELECT count(*) FROM user_terms WHERE user_id = ?', [a.id]) === 1);
    L.check('T-4 la aceptación es por cuenta (b sigue sin aceptar)', (await call('/api/account', { token: b.token, method: 'GET' })).body.terms.accepted_version === null);

    // ---- T-2 reportar ----
    const pub = deckOf(b, 1, 'Mazo público de b'), priv = deckOf(b, 0), mine = deckOf(a, 1);
    cardOf(pub, 'uno');
    const rep = (token, json) => call('/api/community/report', { token, json });
    L.check('T-2 sin sesión → 401', (await rep(undefined, { target_type: 'deck', target_id: pub, reason: 'spam' })).status === 401);
    L.check('T-2 motivo/tipo/nota inválidos → 400', (await rep(a.token, { target_type: 'deck', target_id: pub, reason: 'xx' })).status === 400 && (await rep(a.token, { target_type: 'x', target_id: pub, reason: 'spam' })).status === 400 && (await rep(a.token, { target_type: 'deck', target_id: pub, reason: 'spam', note: 'x'.repeat(301) })).status === 400);
    L.check('T-2 reportar lo propio → 400 own_content', (await rep(a.token, { target_type: 'deck', target_id: mine, reason: 'spam' })).body.error === 'own_content' && (await rep(a.token, { target_type: 'profile', target_id: a.id, reason: 'spam' })).body.error === 'own_content');
    L.check('T-2 mazo privado o inexistente → 404', (await rep(a.token, { target_type: 'deck', target_id: priv, reason: 'spam' })).status === 404 && (await rep(a.token, { target_type: 'profile', target_id: randomUUID(), reason: 'spam' })).status === 404);
    const r1 = await rep(a.token, { target_type: 'deck', target_id: pub, reason: 'spam', note: ' texto ' });
    const r1b = await rep(a.token, { target_type: 'deck', target_id: pub, reason: 'inappropriate' });
    L.check('T-2 reportar mazo guarda quién/qué/cuándo; repetir no duplica', r1.body.reported === true && r1b.status === 200 && n('SELECT count(*) FROM community_reports WHERE reporter_id = ? AND deck_id = ?', [a.id, pub]) === 1 && sql('SELECT reason, target_user_id FROM community_reports WHERE reporter_id = ? AND deck_id = ?', [a.id, pub])[0].join() === `inappropriate,${b.id}`);
    L.check('T-2 reportar perfil', (await rep(a.token, { target_type: 'profile', target_id: b.id, reason: 'harassment' })).body.reported === true && n("SELECT count(*) FROM community_reports WHERE profile_id = ?", [b.id]) === 1);
    L.check('T-2 admin: no-admin → 403, sin sesión → 401', (await call('/api/admin/reports', { token: a.token, method: 'GET' })).status === 403 && (await call('/api/admin/reports', { method: 'GET' })).status === 401 && (await call('/api/admin/reports/x/review', { token: a.token })).status === 403);
    const list = await call('/api/admin/reports', { token: admin.token, method: 'GET' });
    const item = list.body.find?.((x) => x.target_id === pub);
    L.check('T-2 admin lista abiertos con título', list.status === 200 && item?.target_title === 'Mazo público de b' && item.reporter_id === a.id && item.target_user_id === b.id && item.reviewed_at === null && list.body.length >= 2, JSON.stringify(list.body).slice(0, 200));
    L.check('T-2 status inválido → 400', (await call('/api/admin/reports?status=zz', { token: admin.token, method: 'GET' })).status === 400);
    const rv = await call(`/api/admin/reports/${item.id}/review`, { token: admin.token });
    const open2 = (await call('/api/admin/reports', { token: admin.token, method: 'GET' })).body, done = (await call('/api/admin/reports?status=reviewed', { token: admin.token, method: 'GET' })).body;
    L.check('T-2 marcar revisado: sale de abiertos y aparece en revisados', rv.body.reviewed === true && !open2.some((x) => x.id === item.id) && done.some((x) => x.id === item.id && x.reviewed_at));
    L.check('T-2 review de id inexistente → 404', (await call(`/api/admin/reports/${randomUUID()}/review`, { token: admin.token })).status === 404);
    await rep(a.token, { target_type: 'deck', target_id: pub, reason: 'spam' });
    L.check('T-2 reportar de nuevo reabre el reporte', n('SELECT reviewed_at IS NULL FROM community_reports WHERE id = ?', [item.id]) === 1);

    // ---- T-3 bloquear ----
    const blk = (token, json) => call('/api/blocks', { token, json });
    L.check('T-3 sin sesión → 401', (await blk(undefined, { user_id: b.id })).status === 401 && (await call('/api/blocks', { method: 'GET' })).status === 401 && (await call(`/api/blocks/${b.id}`, { method: 'DELETE' })).status === 401);
    L.check('T-3 bloquearse a sí mismo → 400; inexistente → 404; sin cuerpo → 400', (await blk(a.token, { user_id: a.id })).status === 400 && (await blk(a.token, { user_id: randomUUID() })).status === 404 && (await blk(a.token, {})).status === 400);
    const explore0 = await call('/api/community/explore?limit=100', { token: a.token, method: 'GET' });
    const people0 = await call('/api/community/people?limit=100', { token: a.token, method: 'GET' });
    L.check('T-3 antes de bloquear a b se ve', explore0.body.some((d) => d.id === pub) && people0.body.some((p) => p.id === b.id));
    const bl = await blk(a.token, { user_id: b.id }), bl2 = await blk(a.token, { user_id: b.id });
    L.check('T-3 bloquear es idempotente', bl.body.blocked === true && bl2.status === 200 && n('SELECT count(*) FROM user_blocks WHERE blocker_id = ?', [a.id]) === 1);
    const q = (route, token, method = 'GET') => call(route, { token, method });
    const ex = await q('/api/community/explore?limit=100', a.token), pe = await q('/api/community/people?limit=100', a.token);
    L.check('T-3 explore y people con sesión no muestran al bloqueado', ex.status === 200 && !ex.body.some((d) => d.user_id === b.id) && pe.status === 200 && !pe.body.some((p) => p.id === b.id));
    L.check('T-3 person-decks y deck-preview → 404', (await q(`/api/community/person-decks?user_id=${b.id}`, a.token)).status === 404 && (await q(`/api/community/deck-preview?deck_id=${pub}`, a.token)).status === 404);
    const ids3 = (await q(`/api/data/cards?deck_id=${pub}`, a.token)).status;
    L.check('T-3 like, import, fork y cartas del mazo → 404', (await call('/api/community/like', { token: a.token, json: { deck_id: pub } })).status === 404 && (await call('/api/community/fork', { token: a.token, json: { deck_id: pub } })).status === 404 && (await call('/api/community/import', { token: a.token, json: { deck_id: pub, card_ids: ['x'] } })).status === 404 && ids3 === 404);
    L.check('T-3 sin sesión y otra cuenta siguen viendo a b; el bloqueo ignora user_id de la query', (await q('/api/community/explore?limit=100')).body.some((d) => d.id === pub) && (await q('/api/community/explore?limit=100', c3.token)).body.some((d) => d.id === pub) && (await q(`/api/community/explore?limit=100&user_id=${a.id}`)).body.some((d) => d.id === pub));
    L.check('T-3 b (el bloqueado) sigue viendo a a: es de una vía', (await q('/api/community/explore?limit=100', b.token)).body.some((d) => d.id === mine));
    const lst = await q('/api/blocks', a.token);
    L.check('T-3 listar bloqueados con forma', lst.status === 200 && lst.body.length === 1 && lst.body[0].user_id === b.id && 'username' in lst.body[0] && 'full_name' in lst.body[0] && 'avatar_url' in lst.body[0] && !isNaN(Date.parse(lst.body[0].blocked_at)) && (await q('/api/blocks', c3.token)).body.length === 0);
    const un = await call(`/api/blocks/${b.id}`, { token: a.token, method: 'DELETE' }), un2 = await call(`/api/blocks/${b.id}`, { token: a.token, method: 'DELETE' });
    const ex2 = await q('/api/community/explore?limit=100', a.token);
    L.check('T-3 desbloquear (idempotente) lo devuelve todo', un.body.blocked === false && un2.status === 200 && ex2.body.some((d) => d.id === pub) && (await q(`/api/community/deck-preview?deck_id=${pub}`, a.token)).status === 200 && (await q('/api/blocks', a.token)).body.length === 0);

    // ---- T-1 eliminar cuenta ----
    const del = (token, json) => call('/api/account/delete', { token, json });
    L.check('T-1 sin sesión → 401', (await del(undefined, { confirm: 'DELETE' })).status === 401);
    L.check('T-1 sin confirmar → 400; sin contraseña → 403; contraseña mala → 403', (await del(b.token, {})).body.error === 'confirmation_required' && (await del(b.token, { confirm: 'delete', password: PASS })).status === 400
      && (await del(b.token, { confirm: 'DELETE' })).body.error === 'password_required' && (await del(b.token, { confirm: 'DELETE', password: 'otra-clave-x' })).body.error === 'wrong_password');
    L.check('T-1 no se puede borrar a nombre de otro: el token de c3 solo borra a c3', n('SELECT count(*) FROM "user" WHERE id IN (?,?)', [a.id, b.id]) === 2 && (await del(c3.token, { confirm: 'DELETE', user_id: a.id, password: PASS })).body.deleted === true && n('SELECT count(*) FROM "user" WHERE id IN (?,?)', [a.id, b.id]) === 2);
    ids.splice(ids.indexOf(c3.id), 1);

    // Cuenta victima: v. Se le llena todo lo que existe.
    const v = await user(), w = await user();
    const vDeck = deckOf(v, 1, 'Mazo de v'), vPriv = deckOf(v, 0), wDeck = deckOf(w, 1, 'Mazo de w');
    cardOf(vDeck, 'a'); cardOf(vDeck, 'b'); cardOf(vPriv, 'c');
    const likeW = await call('/api/community/like', { token: v.token, json: { deck_id: wDeck } });
    const likeV = await call('/api/community/like', { token: w.token, json: { deck_id: vDeck } });
    const upA = await fetch(`${base}/api/media?kind=avatar&ext=png`, { method: 'POST', headers: { Authorization: `Bearer ${v.token}`, 'Content-Type': 'image/png' }, body: L.blankPng(8, 8) }).then((r) => r.json());
    const upC = await fetch(`${base}/api/media?kind=card-image&deck_id=${vDeck}&ext=png`, { method: 'POST', headers: { Authorization: `Bearer ${v.token}`, 'Content-Type': 'image/png' }, body: L.blankPng(8, 8) }).then((r) => r.json());
    const upW = await fetch(`${base}/api/media?kind=avatar&ext=png`, { method: 'POST', headers: { Authorization: `Bearer ${w.token}`, 'Content-Type': 'image/png' }, body: L.blankPng(8, 8) }).then((r) => r.json());
    sql("INSERT INTO readings (id,user_id,deck_id,source,title,body) VALUES (?,?,?,'pasted','t','b')", [randomUUID(), v.id, vDeck]);
    sql("INSERT INTO readings (id,user_id,deck_id,source,title,body) VALUES (?,?,?,'pasted','t','b')", [randomUUID(), w.id, vDeck]);
    sql("INSERT INTO game_results (id,user_id,deck_id,game,score,total,duration_ms) VALUES (?,?,?,'pairs',1,2,3)", [randomUUID(), v.id, vDeck]);
    sql("INSERT INTO pronunciation_attempts (id,user_id,card_id,target_text,transcript,score) VALUES (?,?,?,'x','x',50)", [randomUUID(), v.id, 'c']);
    sql("INSERT INTO ai_usage (id,user_id,kind) VALUES (?,?,'define')", [randomUUID(), v.id]);
    sql("INSERT INTO ai_daily_usage (user_id,day,kind,count) VALUES (?,'2026-12-16','define',1)", [v.id]);
    sql('INSERT INTO ai_credits (user_id,balance) VALUES (?,5)', [v.id]);
    sql("INSERT INTO ai_credit_ledger (id,user_id,delta,reason) VALUES (?,?,5,'grant')", [randomUUID(), v.id]);
    sql('INSERT INTO mcp_rate (user_id,window_start,count) VALUES (?,1,1)', [v.id]);
    await call('/api/extension/link', { token: v.token });
    await call('/api/account/terms', { token: v.token, method: 'PUT', json: { version: '2026-12-16' } });
    await blk(v.token, { user_id: w.id }); await blk(w.token, { user_id: v.id });
    await rep(v.token, { target_type: 'deck', target_id: wDeck, reason: 'spam' });
    await rep(w.token, { target_type: 'deck', target_id: vDeck, reason: 'spam' });
    await rep(w.token, { target_type: 'profile', target_id: v.id, reason: 'spam' });
    sql("INSERT INTO verification (id,identifier,value,expiresAt,createdAt,updatedAt) VALUES (?,?,?,9999999999999,0,0)", [randomUUID(), `ext-link:${randomUUID()}`, v.id]);
    sql("INSERT INTO verification (id,identifier,value,expiresAt,createdAt,updatedAt) VALUES (?,?,'x',9999999999999,0,0)", [randomUUID(), v.email]);
    sql("INSERT INTO oauthClient (id,clientId,userId,redirectUris) VALUES (?,?,?,'[]')", [randomUUID(), randomUUID(), v.id]);
    const wLikes = n('SELECT likes_count FROM decks WHERE id = ?', [wDeck]);
    const fileKey = (u) => u.url.replace(/^.*\/api\/media\//, '');
    L.check('T-1 preparación: me gusta dado, archivos subidos', wLikes === 1 && likeW.status === 200 && likeV.status === 200 && upA.url && upC.url && (await fetch(upC.url)).status === 200);

    const before = Object.fromEntries(Object.keys(OWNED).map((t) => [t, n(`SELECT count(*) FROM "${t}" WHERE "${OWNED[t]}" = ?`, [v.id])]));
    L.check('T-1 preparación: v tiene filas en las tablas con dueño', ['decks', 'readings', 'game_results', 'ai_usage', 'ai_credits', 'mcp_rate', 'user_blocks', 'community_reports', 'user_terms', 'oauthClient', 'session', 'account'].every((t) => before[t] > 0), JSON.stringify(before));
    const dr = await del(v.token, { confirm: 'DELETE', password: PASS });
    L.check('T-1 eliminar: 200 y resumen (2 mazos, 3 tarjetas, 2 archivos)', dr.status === 200 && dr.body.deleted === true && dr.body.summary.decks === 2 && dr.body.summary.cards === 3 && dr.body.summary.files === 2, JSON.stringify(dr.body));
    L.check('T-1 la sesión deja de valer (401 en cualquier llamada) y no se puede entrar de nuevo', (await call('/api/account', { token: v.token, method: 'GET' })).status === 401 && (await call('/api/data/decks', { token: v.token, method: 'GET' })).status === 401 && !(await call('/api/auth/sign-in/email', { json: { email: v.email, password: PASS } })).body.token);
    L.check('T-1 los archivos ya no existen en R2', (await fetch(upA.url)).status === 404 && (await fetch(upC.url)).status === 404 && (await fetch(upW.url)).status === 200);
    L.check('T-1 el mazo público de v ya no sale en Comunidad', !(await q('/api/community/explore?limit=100')).body.some((d) => d.id === vDeck) && (await q(`/api/community/deck-preview?deck_id=${vDeck}`)).status === 404);
    const orphans = {};
    for (const t of Object.keys(OWNED)) { const c = n(`SELECT count(*) FROM "${t}" WHERE "${OWNED[t]}" = ?`, [v.id]); if (c) orphans[t] = c; }
    for (const [t, col] of [['user_blocks', 'blocked_id'], ['community_reports', 'target_user_id'], ['verification', 'value']]) { const c = n(`SELECT count(*) FROM "${t}" WHERE "${col}" = ?`, [v.id]); if (c) orphans[`${t}.${col}`] = c; }
    if (n('SELECT count(*) FROM verification WHERE identifier = ?', [v.email])) orphans['verification.identifier'] = 1;
    orphans.user = n('SELECT count(*) FROM "user" WHERE id = ?', [v.id]) || undefined;
    if (sql('PRAGMA foreign_key_check').length) orphans.foreign_key_check = sql('PRAGMA foreign_key_check').length;
    L.check('T-1 no queda ninguna fila de v en ninguna tabla', Object.values(orphans).every((x) => x === undefined), JSON.stringify(orphans));
    L.check('T-1 cartas de v borradas (sin mazo huérfano)', n('SELECT count(*) FROM cards WHERE deck_id NOT IN (SELECT id FROM decks)') === 0);
    const tables = sql("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name NOT LIKE 'd1_%'").map((r) => r[0]);
    const unknown = tables.filter((t) => !(t in OWNED) && !OWNERLESS.includes(t));
    L.check('T-1 todas las tablas del esquema están clasificadas (con dueño / sin dueño)', unknown.length === 0, `sin clasificar: ${unknown.join(',')}`);
    L.check('T-1 el resto no se tocó: w intacta, su mazo y su archivo siguen; me gusta devuelto; reportes/bloqueos de v desaparecieron', n('SELECT count(*) FROM "user" WHERE id = ?', [w.id]) === 1 && n('SELECT count(*) FROM decks WHERE id = ?', [wDeck]) === 1 && n('SELECT likes_count FROM decks WHERE id = ?', [wDeck]) === 0 && n('SELECT count(*) FROM user_blocks WHERE blocker_id = ?', [w.id]) === 0 && n('SELECT count(*) FROM community_reports WHERE reporter_id = ?', [w.id]) === 0 && n('SELECT count(*) FROM readings WHERE user_id = ?', [w.id]) === 1 && n('SELECT deck_id IS NULL FROM readings WHERE user_id = ?', [w.id]) === 1 && (await call('/api/account', { token: w.token, method: 'GET' })).status === 200);
    ids.splice(ids.indexOf(v.id), 1);

    // cuenta sin contraseña (Google): exige sesión reciente
    const g = await user();
    sql("UPDATE account SET providerId = 'google', password = NULL WHERE userId = ?", [g.id]);
    const gm = await call('/api/account', { token: g.token, method: 'GET' });
    sql('UPDATE session SET createdAt = ? WHERE userId = ?', [Date.now() - 11 * 60 * 1000, g.id]);
    const old = await del(g.token, { confirm: 'DELETE' });
    const gm2 = await call('/api/account', { token: g.token, method: 'GET' });
    sql('UPDATE session SET createdAt = ? WHERE userId = ?', [Date.now(), g.id]);
    const okG = await del(g.token, { confirm: 'DELETE' });
    L.check('T-1 cuenta de Google: has_password=false; sesión vieja → 403 recent_login_required; reciente → 200', gm.body.has_password === false && gm2.body.recent_login === false && old.status === 403 && old.body.error === 'recent_login_required' && okG.body.deleted === true && n('SELECT count(*) FROM "user" WHERE id = ?', [g.id]) === 0, `${gm.body.has_password} ${old.status} ${okG.status}`);
    ids.splice(ids.indexOf(g.id), 1);
  } finally {
    for (const id of ids) sql('DELETE FROM "user" WHERE id = ?', [id]);
    sql('DELETE FROM "user" WHERE email = ?', [ADMIN]);
    if (child) child.kill();
  }
  process.exitCode = L.summary();
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
