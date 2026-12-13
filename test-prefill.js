// Pruebas de E3 (A3 palabras comunes por adelantado) con proveedores falsos: no gasta cuota real.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const os = require('os');
process.env.API_URL = 'http://127.0.0.1:3059';
const L = require('./test-lib');
const mock = require('./test/mock-ai');

const PORT = 3059, MOCK = 'http://127.0.0.1:3099';
const base = `http://127.0.0.1:${PORT}`;
const dbDir = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject';
const dbFile = () => process.env.TEST_D1_PATH || path.join(dbDir, fs.readdirSync(dbDir).find((f) => f.endsWith('.sqlite') && f !== 'metadata.sqlite'));
const sql = (query) => execFileSync('python3', ['-c', 'import sqlite3,sys\nc=sqlite3.connect(sys.argv[1]); c.execute(sys.argv[2]); c.commit()', dbFile(), query]);
const rows = (query) => JSON.parse(execFileSync('python3', ['-c', 'import sqlite3,sys,json\nc=sqlite3.connect(sys.argv[1]); c.row_factory=sqlite3.Row\nprint(json.dumps([dict(r) for r in c.execute(sys.argv[2])]))', dbFile(), query], { encoding: 'utf8' }));
const mockCall = async (p, json) => (await fetch(`${MOCK}${p}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(json || {}) })).json();
const reset = () => mockCall('/__mock/reset');
const config = (c) => mockCall('/__mock/config', c);
const calls = async () => (await (await fetch(`${MOCK}/__mock/calls`)).json()).calls;
const chat = async () => (await calls()).filter((c) => c.route === 'text');
const sent = (c) => JSON.parse(c.body.messages.filter((m) => m.role === 'user').pop().content ?? c.body.contents?.[0]?.parts?.[0]?.text).words;
const list = fs.readFileSync('data/frequent-words-5000.txt', 'utf8').split('\n').filter(Boolean);
const W = (rank) => list[rank - 1];
const a = (p, opts = {}) => L.api(p, { base, ...opts });
const status = (w) => rows(`SELECT status, attempts FROM ai_prefill_words WHERE word='${w}'`)[0];
const cached = (w) => rows(`SELECT source, provider, model FROM ai_cache WHERE kind='define' AND cache_key='${w}'`)[0];
const progress = async () => (await a('/api/ai/prefill', { method: 'GET' })).body;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Dispara la tarea programada y espera a que termine su trabajo en segundo plano.
async function fire(port = PORT) {
  const before = JSON.stringify(rows("SELECT status, attempts FROM ai_prefill_words WHERE status <> 'pending' OR attempts > 0"));
  const r = await fetch(`http://127.0.0.1:${port}/__scheduled?cron=*/15+*+*+*+*`);
  await r.text();
  for (let i = 0; i < 20; i++) { await sleep(300); if (JSON.stringify(rows("SELECT status, attempts FROM ai_prefill_words WHERE status <> 'pending' OR attempts > 0")) !== before) break; }
  await sleep(500);
  return r.status;
}
const cleanDb = () => {
  sql("UPDATE ai_prefill_words SET status='pending', attempts=0, updated_at=NULL");
  sql("DELETE FROM ai_cache WHERE kind='define' AND (source='prefill' OR cache_key IN ('the','you','i','to'))");
  sql("DELETE FROM ai_provider_daily WHERE kind='prefill'");
};
const day = new Date().toISOString().slice(0, 10);
const setDaily = (provider, o) => sql(`INSERT INTO ai_provider_daily (day, provider, kind, ok, fail, tokens_in, tokens_out) VALUES ('${day}','${provider}','prefill',${o.ok || 0},${o.fail || 0},${o.tin || 0},${o.tout || 0}) ON CONFLICT (day, provider, kind) DO UPDATE SET ok=${o.ok || 0}, fail=${o.fail || 0}, tokens_in=${o.tin || 0}, tokens_out=${o.tout || 0}`);

(async () => {
  // A3-1: la lista y su fuente
  const toml = fs.readFileSync('wrangler.toml', 'utf8');
  const src = fs.readFileSync('data/frequent-words-5000.SOURCE.md', 'utf8');
  L.check('A3-1 la lista tiene 5.000 palabras únicas, solo letras minúsculas', list.length === 5000 && new Set(list).size === 5000 && list.every((w) => /^[a-z]+$/.test(w)), String(list.length));
  L.check('A3-1 no hay groserías ni fragmentos de contracción', !list.some((w) => ['fuck', 'shit', 'bitch', 'don', 'll', 've'].includes(w)));
  L.check('A3-1 SOURCE.md anota fuente, commit y licencia', /hermitdave\/FrequencyWords/.test(src) && /525f9b560de45753a5ea01069454e72e9aa541c6/.test(src) && /CC BY-SA 4\.0/.test(src));
  L.check('A3-4 wrangler.toml declara el cron', /\[triggers\]\s*\ncrons = \["\*\/15 \* \* \* \*"\]/.test(toml));

  process.env.TEST_WRANGLER_ENV_FILE = '/dev/null';
  await mock.start(3099);
  const LOG = path.join(os.tmpdir(), `flashcardia-prefill-test-${process.pid}.log`);
  const env = { AI_MOCK_URL: MOCK, GROQ_API_KEY: 'srv-groq', OPENROUTER_API_KEY: 'srv-or', GEMINI_API_KEY: 'srv-gem', TOGETHER_API_KEY: 'srv-tg' };
  const child = await L.startApi(PORT, { ...env, PREFILL_WAI: '1' }, { args: ['--test-scheduled'], logFile: LOG });
  let child2 = null;
  try {
    cleanDb();
    L.check('A3-1 la tabla tiene las 5.000 palabras y todas pendientes', rows('SELECT count(*) AS n FROM ai_prefill_words')[0].n === 5000 && (await progress()).pending === 5000 && W(1) === 'you');
    const U = await L.createTempUser(); U.token = await L.login(U.email, U.password);

    // A3-5: «the» (rango 3) ya definida por un usuario antes del disparo
    await reset();
    const rThe = await a('/api/define', { token: U.token, json: { word: 'the' } });
    await reset();
    const p0 = await progress();
    await fire();
    const c1 = await chat();
    const w1 = c1.length ? sent(c1[0]) : [];
    // A3-2: un disparo → un pedido con las palabras del lote
    L.check('A3-2 un disparo → exactamente 1 pedido con las 9 palabras que faltan del primer lote', rThe.status === 200 && c1.length === 1 && w1.length === 9 && !w1.includes('the') && w1.includes(W(1)) && w1.includes(W(10)), `${c1.length} pedidos, ${w1.length} palabras`);
    const first10 = list.slice(0, 10);
    const inCache = first10.map(cached);
    L.check('A3-2 las 10 quedan en ai_cache (9 con source=prefill, groq y su modelo)', inCache.filter((x) => x && x.source === 'prefill' && x.provider === 'groq' && x.model === 'openai/gpt-oss-120b').length === 9, JSON.stringify(inCache.map((x) => x && x.source)));
    L.check('A3-5 «the» ya definida por un usuario → queda done y no se pidió ni se sobrescribió', status('the').status === 'done' && !w1.includes('the') && cached('the').source === 'user');
    const p1 = await progress();
    L.check('A3-4 GET /api/ai/prefill devuelve los cinco números y done sube tras el disparo', ['total', 'done', 'skipped', 'failed', 'pending'].every((k) => typeof p1[k] === 'number') && p1.total === 5000 && p1.done === p0.done + 10 && p1.pending === 4990, JSON.stringify(p1));
    const dailyGroq = rows(`SELECT ok, tokens_in, tokens_out FROM ai_provider_daily WHERE kind='prefill' AND provider='groq' AND day='${day}'`)[0];
    L.check('A3-3 el uso real queda registrado como kind=prefill', dailyGroq && dailyGroq.ok === 1 && dailyGroq.tokens_in === 100 && dailyGroq.tokens_out === 50, JSON.stringify(dailyGroq));

    // Un usuario pide una palabra ya precargada → 0 llamadas (A1-1 con A3)
    await reset();
    const U2 = await L.createTempUser(); U2.token = await L.login(U2.email, U2.password);
    const rd = await a('/api/define', { token: U2.token, json: { word: W(1) } });
    const st = (await a('/api/ai/status', { token: U2.token, method: 'GET' })).body;
    L.check('A1-1/A3 un usuario define una palabra precargada → 200, 0 llamadas a la IA y no gasta su límite', rd.status === 200 && rd.body.definition === `meaning of ${W(1)}` && (await calls()).length === 0 && st.usage.define.used === 0, `${rd.status} ${JSON.stringify(rd.body.definition)}`);

    // A3-2: segundo disparo → las 10 siguientes; un skip queda skipped
    await reset(); await config({ skip: [W(15)] });
    await fire();
    const c2 = await chat();
    L.check('A3-2 segundo disparo → las 10 siguientes (11 a 20) en 1 pedido', c2.length === 1 && JSON.stringify(sent(c2[0])) === JSON.stringify(list.slice(10, 20)), c2.length ? sent(c2[0]).join() : 'sin pedido');
    L.check('A3-2 un «skip» (nombre propio) queda skipped y no se guarda', status(W(15)).status === 'skipped' && !cached(W(15)) && status(W(16)).status === 'done');

    // Item inválido → no se guarda basura, se reintenta y se marca al tope
    await reset(); await config({ bad: [W(25)] });
    await fire();
    const c3 = await chat();
    L.check('A3-2 un item inválido en el lote → no se guarda basura, queda failed con 1 intento; los demás sí', status(W(25)).status === 'failed' && status(W(25)).attempts === 1 && !cached(W(25)) && status(W(24)).status === 'done' && !!cached(W(24)) && c3.length === 1);
    await fire(); await fire();
    const s3 = status(W(25));
    L.check('A3-2 el lote fallido se reintenta hasta 3 veces', s3.status === 'failed' && s3.attempts === 3 && !cached(W(25)), JSON.stringify(s3));
    await reset(); await config({ bad: [W(25)] });
    await fire();
    L.check('A3-2 tras el máximo ya no se pide más (se marca y se sigue con otras)', !(await chat()).some((c) => sent(c).includes(W(25))) && status(W(25)).attempts === 3);

    // A3-5: una palabra hecha vuelta a pendiente a mano no se regenera
    await reset();
    sql(`UPDATE ai_prefill_words SET status='pending', attempts=0 WHERE word='${W(1)}'`);
    await fire();
    L.check('A3-5 palabra ya guardada → no se regenera (no va en el pedido) y vuelve a done', !(await chat()).some((c) => sent(c).includes(W(1))) && status(W(1)).status === 'done');

    // Falla de Groq → respaldo marcado con su proveedor y modelo
    await reset(); await config({ fail: { groq: 500 } });
    const before = await progress();
    await fire();
    const c4 = await calls();
    const lastDone = rows("SELECT word FROM ai_prefill_words WHERE status='done' ORDER BY updated_at DESC, rank DESC LIMIT 1")[0].word;
    L.check('A3-2 si Groq falla, responde Workers AI y la entrada queda marcada con ese proveedor y modelo', c4.some((c) => c.provider === 'groq') && c4.some((c) => c.provider === 'workers_ai') && cached(lastDone).provider === 'workers_ai' && /llama/.test(cached(lastDone).model) && (await progress()).done > before.done, JSON.stringify(cached(lastDone)));

    // Corte de todos los proveedores: no gasta intentos de las palabras
    await reset(); await config({ fail: { groq: 500, workers_ai: 500, openrouter: 500 } });
    const pendingBefore = rows("SELECT word, attempts FROM ai_prefill_words WHERE status='pending' ORDER BY rank LIMIT 10");
    await fire();
    L.check('A3-2 un corte de los proveedores no gasta los intentos de las palabras', rows("SELECT word, attempts FROM ai_prefill_words WHERE status='pending' ORDER BY rank LIMIT 10").every((r, i) => r.word === pendingBefore[i].word && r.attempts === 0));

    // A3-3: presupuesto
    sql("DELETE FROM ai_provider_daily WHERE kind='prefill'");
    setDaily('groq', { ok: 20, tin: 40000, tout: 9000 }); // 49.000 tokens
    await reset();
    const nextWords = rows("SELECT word FROM ai_prefill_words WHERE status='pending' ORDER BY rank LIMIT 1")[0].word;
    await fire();
    const c5 = await calls();
    L.check('A3-3 Groq con 49.000 tokens de 50.000 → el lote va a Workers AI', c5.length >= 1 && c5.every((c) => c.provider === 'workers_ai') && cached(nextWords)?.provider === 'workers_ai', JSON.stringify(c5.map((c) => c.provider)));
    setDaily('workers_ai', { ok: 10, tin: 4500, tout: 11000 }); // ~ 2.400 neuronas de 2.500
    await reset();
    const nextWords2 = rows("SELECT word FROM ai_prefill_words WHERE status='pending' ORDER BY rank LIMIT 1")[0].word;
    await fire();
    const c6 = await calls();
    L.check('A3-3 Workers AI sin margen → el lote va a OpenRouter (gratis)', c6.length >= 1 && c6.every((c) => c.provider === 'openrouter') && cached(nextWords2)?.provider === 'openrouter', JSON.stringify(c6.map((c) => c.provider)));
    setDaily('openrouter', { ok: 12 });
    await reset();
    const snap = JSON.stringify(rows("SELECT status, attempts FROM ai_prefill_words WHERE status <> 'pending'"));
    const sentBefore = (await progress());
    await fire();
    L.check('A3-3 los tres presupuestos agotados → la corrida no llama a nadie y no toca nada', (await calls()).length === 0 && JSON.stringify(rows("SELECT status, attempts FROM ai_prefill_words WHERE status <> 'pending'")) === snap && (await progress()).done === sentBefore.done);
    // Con solo 1/4 gastado hasta aquí: lo registrado de prefill nunca pasa del tope
    sql("DELETE FROM ai_provider_daily WHERE kind='prefill'");
    await reset();
    const allCalls = [];
    for (let i = 0; i < 3; i++) { await fire(); allCalls.push(...await calls()); }
    L.check('A3-3 nunca se llama a Gemini ni a Together aunque tengan clave', allCalls.length >= 3 && !allCalls.some((c) => c.provider === 'gemini' || c.provider === 'together'), JSON.stringify([...new Set(allCalls.map((c) => c.provider))]));

    // A3-4: el informe y la ruta coinciden
    const rep = JSON.parse(execFileSync('node', ['scripts/ai-report.mjs', '--json', '--days', '1'], { encoding: 'utf8', env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' } }));
    const pr = await progress();
    L.check('A3-4 ai-report muestra hechas, pendientes y fallidas igual que la ruta', rep.prefill.done === pr.done && rep.prefill.pending === pr.pending && rep.prefill.failed === pr.failed && pr.done > 30, JSON.stringify([rep.prefill, pr]));

    // Interruptor
    child2 = await L.startApi(3060, { ...env, PRESEED_ENABLED: '0' }, { args: ['--test-scheduled'], logFile: path.join(os.tmpdir(), `flashcardia-prefill2-${process.pid}.log`) });
    await reset();
    const snap2 = JSON.stringify(rows("SELECT status, attempts FROM ai_prefill_words WHERE status <> 'pending'"));
    await fetch('http://127.0.0.1:3060/__scheduled?cron=*/15+*+*+*+*').then((r) => r.text());
    await sleep(1500);
    L.check('PRESEED_ENABLED=0 apaga la tarea sin publicar código: 0 llamadas y nada cambia', (await calls()).length === 0 && JSON.stringify(rows("SELECT status, attempts FROM ai_prefill_words WHERE status <> 'pending'")) === snap2);
  } finally {
    for (const c of [child, child2]) if (c) { try { process.kill(-c.pid); } catch (_) { c.kill(); } }
    mock.server.close();
    try { cleanDb(); } catch (_) { /* nada */ }
  }
  process.exit(L.summary());
})().catch((e) => { console.error(e); process.exit(1); });
