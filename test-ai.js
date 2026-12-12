// Pruebas de E1 (A1 reutilizar, A2 cadena de proveedores) con proveedores falsos: no gasta cuota real.
const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const { execFileSync } = require('child_process');
process.env.API_URL = 'http://127.0.0.1:3058';
const L = require('./test-lib');
const mock = require('./test/mock-ai');

const PORT = 3058, MOCK = 'http://127.0.0.1:3099';
const base = `http://127.0.0.1:${PORT}`;
const dbDir = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject';
function sql(query) {
  const db = process.env.TEST_D1_PATH || path.join(dbDir, fs.readdirSync(dbDir).find((f) => f.endsWith('.sqlite') && f !== 'metadata.sqlite'));
  execFileSync('python3', ['-c', 'import sqlite3,sys\nc=sqlite3.connect(sys.argv[1]); c.execute(sys.argv[2]); c.commit()', db, query]);
}
const mockCall = async (p, json) => (await fetch(`${MOCK}${p}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(json || {}) })).json();
const reset = () => mockCall('/__mock/reset');
const config = (c) => mockCall('/__mock/config', c);
const calls = async () => (await (await fetch(`${MOCK}/__mock/calls`)).json()).calls;
const chat = async () => (await calls()).filter((c) => c.route === 'text');
const P = 'q' + Math.random().toString(36).slice(2, 8);
let n = 0;
const word = () => `${P}w${++n}`;
const report = () => JSON.parse(execFileSync('node', ['scripts/ai-report.mjs', '--json', '--days', '1'], { encoding: 'utf8', env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' } }));
const rowOf = (rep, p, k) => rep.rows.find((r) => r.provider === p && r.kind === k) || { ok: 0, fail: 0 };
const a = (path, opts = {}) => L.api(path, { base, ...opts });

async function newUser() { const u = await L.createTempUser(); return { ...u, token: await L.login(u.email, u.password) }; }
const define = (t, w, sentence) => a('/api/define', { token: t, json: sentence === undefined ? { word: w } : { word: w, sentence } });
const status = async (t) => (await a('/api/ai/status', { token: t, method: 'GET' })).body;
const audioForm = () => { const f = new FormData(); f.append('audio', new Blob([Buffer.alloc(2000, 1)], { type: 'audio/m4a' }), 'a.m4a'); f.append('target_text', 'Could you recommend a good place to eat'); f.append('card_id', randomUUID()); return f; };

async function unit() {
  const { createLlm } = require('./api/services/llmService');
  const llm = createLlm({ GROQ_API_KEY: 'k', OPENROUTER_API_KEY: 'k', GEMINI_API_KEY: 'k', TOGETHER_API_KEY: 'k', AI: { run() {} } });
  const d = llm.describe();
  L.check('A2-4 orden de la cadena de texto', d.map((p) => p.id).join() === 'groq,workers_ai,openrouter,gemini,together', d.map((p) => p.id).join());
  L.check('A2-4 OpenRouter usa un modelo gratis', d.find((p) => p.id === 'openrouter').text.endsWith(':free'));
  L.check('A2-4 Gemini estable (no el retirado)', d.find((p) => p.id === 'gemini').text === 'gemini-3.5-flash-lite');
  L.check('A2-1 Workers AI no necesita clave: aparece solo con el binding', createLlm({ AI: {} }).describe().map((p) => p.id).join() === 'workers_ai' && createLlm({}).describe().length === 0);
  L.check('A2-4 Together (pago) queda al final', d[d.length - 1].id === 'together');
}

(async () => {
  await unit();
  process.env.TEST_WRANGLER_ENV_FILE = '/dev/null';
  await mock.start(3099);
  const child = await L.startApi(PORT, {
    AI_MOCK_URL: MOCK, GROQ_API_KEY: 'srv-groq', OPENROUTER_API_KEY: 'srv-or', GEMINI_API_KEY: 'srv-gem', TOGETHER_API_KEY: 'srv-tg',
    DEFINE_DAILY_LIMIT: '3', TRANSLATE_DAILY_LIMIT: '3', PRONUNCIATION_DAILY_LIMIT: '1', CAPTURE_DAILY_LIMIT: '3', READING_DAILY_LIMIT: '3', ANON_DAILY_LIMIT: '2',
  });
  try {
    const baseline = report();
    const A = await newUser(), B = await newUser();

    // A1-1: la segunda persona no llama a la IA
    await reset();
    const w1 = word();
    const r1 = await define(A.token, w1, undefined);
    const afterA = (await chat()).length;
    const r1b = await define(B.token, w1, undefined);
    const afterB = (await chat()).length;
    L.check('A1-1 otra persona pide la misma palabra: misma respuesta y 0 llamadas nuevas', r1.status === 200 && r1b.status === 200 && afterA === 1 && afterB === 1 && JSON.stringify(r1.body) === JSON.stringify(r1b.body), `${afterA}/${afterB}`);
    L.check('A1-1 la forma de /api/define no cambió', ['word', 'spanish_meaning', 'definition', 'phonetic', 'part_of_speech', 'examples'].every((k) => k in r1.body));

    // A1-2: reutilizada no descuenta
    const U2 = await newUser();
    const w2 = word();
    const rs = [await define(U2.token, w2)];
    for (let i = 0; i < 5; i++) rs.push(await define(U2.token, w2));
    const s2 = await status(U2.token);
    L.check('A1-2 la reutilizada no descuenta: 6 pedidos 200 y used=1 (límite 3)', rs.every((r) => r.status === 200) && s2.usage.define.used === 1 && s2.usage.define.limit === 3, JSON.stringify(s2.usage.define));

    // A1-3: mayúsculas y espacios
    await reset();
    const U3 = await newUser(); const w3 = word();
    await define(U3.token, `${w3.toUpperCase()} `);
    await define(U3.token, `  ${w3}`);
    L.check('A1-3 «House » y «  house» → 1 sola llamada', (await chat()).length === 1);

    // A1-4: frase distinta
    await reset();
    const U4 = await newUser(); const w4 = word();
    const S1 = 'I need to book a table.', S2 = 'She read a good book.';
    const d1 = await define(U4.token, w4, S1), d2 = await define(U4.token, w4, S2), d3 = await define(U4.token, w4);
    const c4 = (await chat()).length;
    const d1b = await define(U4.token, w4, S1);
    L.check('A1-4 frase distinta no reutiliza (3 llamadas) y la repetida sí (0)', c4 === 3 && (await chat()).length === 3 && d1.body.examples[0] === S1 && d2.body.examples[0] === S2 && d1b.body.examples[0] === S1 && d3.body.examples[0] !== S1);

    // A1-5: traducción por línea
    await reset();
    const U5 = await newUser();
    const hi = `Hi there ${P}`, bye = `Bye ${P}`, nl = `New line ${P}`;
    await a('/api/translate', { token: U5.token, json: { lines: [hi, bye] } });
    const t2 = await a('/api/translate', { token: U5.token, json: { lines: [bye, nl] } });
    const sent = JSON.parse((await chat()).pop().body.messages[1].content).lines;
    const before = (await chat()).length;
    const t3 = await a('/api/translate', { token: U5.token, json: { lines: [hi, bye, nl] } });
    const s5 = await status(U5.token);
    L.check('A1-5 solo se pide la línea que falta, en orden y sin repetir', JSON.stringify(sent) === JSON.stringify([nl]) && JSON.stringify(t2.body.es) === JSON.stringify([`ES:${bye}`, `ES:${nl}`]), JSON.stringify(sent));
    L.check('A1-5 todo repetido → 0 llamadas y no suma uso', t3.status === 200 && (await chat()).length === before && s5.usage.translate.used === 2 && t3.body.es.length === 3, JSON.stringify(s5.usage.translate));

    // A1-6: respuesta fallida no se guarda
    await reset();
    const U6 = await newUser(); const zz = word();
    await config({ bad: [zz] });
    const bad = await define(U6.token, zz);
    const sBad = await status(U6.token);
    await config({ bad: [] });
    const before6 = (await chat()).length;
    const good = await define(U6.token, zz);
    L.check('A1-6 basura → 502 llm_failed y devuelve el uso', bad.status === 502 && bad.body.error === 'llm_failed' && sBad.usage.define.used === 0, `${bad.status} ${JSON.stringify(sBad.usage.define)}`);
    L.check('A1-6 no quedó guardado: la siguiente sí llama a la IA', good.status === 200 && (await chat()).length > before6);

    // A2-1: Workers AI responde cuando Groq falla (429 y 404)
    for (const code of [429, 404]) {
      await reset(); await config({ fail: { groq: code } });
      const U = await newUser();
      const r = await define(U.token, word());
      const order = (await calls()).map((c) => c.provider).join();
      L.check(`A2-1 Groq ${code} → responde Workers AI`, r.status === 200 && order === 'groq,workers_ai', order);
    }

    // A2-2: Whisper de respaldo
    await reset(); await config({ fail: { 'groq:audio': 500 } });
    const U7 = await newUser();
    const pr = await a('/api/pronunciation', { token: U7.token, form: audioForm() });
    const c7 = await calls();
    L.check('A2-2 Groq Whisper falla → responde Whisper de Workers AI', pr.status === 200 && pr.body.score === 100 && c7.map((c) => c.provider).join() === 'groq,workers_ai' && /whisper-large-v3-turbo/.test(c7[1].path), `${pr.status} ${JSON.stringify(pr.body)}`);

    // A2-3: foto con respaldo
    await reset(); await config({ fail: { 'groq:vision': 500 } });
    const U8 = await newUser();
    const photo = fs.readFileSync(path.join(__dirname, 'test/fixtures/ocr-test.jpg'));
    const ph = await a('/api/capture/photo', { token: U8.token, form: L.imageForm(photo, 'image/jpeg', 'a.jpg') });
    const c8 = (await calls()).filter((c) => c.route === 'vision').map((c) => c.provider).join();
    L.check('A2-3 visión de Groq falla → responde Workers AI', ph.status === 200 && ph.body.candidates?.[0]?.word === 'lighthouse' && c8 === 'groq,workers_ai', `${ph.status} ${c8}`);

    // A2-4: Gemini con la clave en la cabecera y Together al final
    await reset(); await config({ fail: { groq: 500, workers_ai: 500, openrouter: 500 } });
    const U9 = await newUser();
    const g = await define(U9.token, word());
    const gc = (await calls()).filter((c) => c.provider === 'gemini');
    L.check('A2-4 Gemini: la clave va en cabecera, no en la URL', g.status === 200 && gc.length === 1 && gc[0].key === 'srv-gem' && !/key=/.test(gc[0].url));
    await reset(); await config({ fail: { groq: 500, workers_ai: 500, openrouter: 500, gemini: 500 } });
    const tg = await define(U9.token, word());
    L.check('A2-4 Together (pago) es el último', tg.status === 200 && (await calls()).map((c) => c.provider).join() === 'groq,workers_ai,openrouter,gemini,together');

    // Devolución: todos fallan
    await reset(); await config({ fail: { groq: 500, workers_ai: 500, openrouter: 500, gemini: 500, together: 500 } });
    const UA = await newUser();
    const allFail = await define(UA.token, word());
    L.check('todos los proveedores fallan → 502 y el uso no sube', allFail.status === 502 && (await status(UA.token)).usage.define.used === 0);

    // A2-5: registro por proveedor, consultable
    await reset();
    const rep = report();
    L.check('A2-5 el registro (consultable con scripts/ai-report.mjs) sube groq fail y workers_ai ok en define',
      rowOf(rep, 'groq', 'define').fail > rowOf(baseline, 'groq', 'define').fail && rowOf(rep, 'workers_ai', 'define').ok > rowOf(baseline, 'workers_ai', 'define').ok
      && rowOf(rep, 'gemini', 'define').ok > rowOf(baseline, 'gemini', 'define').ok && rep.rows.every((r) => !JSON.stringify(r).includes('srv-')));

    // A2-6: límite de pronunciación
    const UB = await newUser();
    const p1 = await a('/api/pronunciation', { token: UB.token, form: audioForm() });
    const p2 = await a('/api/pronunciation', { token: UB.token, form: audioForm() });
    const sB = await status(UB.token);
    L.check('A2-6 pronunciación: 200 y luego 429 del contrato', p1.status === 200 && p2.status === 429 && JSON.stringify(p2.body) === JSON.stringify({ error: 'daily_limit', kind: 'pronunciation', credits: 0 }), JSON.stringify(p2.body));
    L.check('A2-6 aparece en el estado de uso', JSON.stringify(sB.usage.pronunciation) === JSON.stringify({ used: 1, limit: 1 }));
    L.check('estado de uso: forma del contrato', ['define', 'translate', 'capture', 'reading', 'pronunciation'].every((k) => Number.isInteger(sB.usage[k]?.used) && Number.isInteger(sB.usage[k]?.limit)) && sB.credits === 0 && sB.mcp_url === `${base}/mcp`, JSON.stringify(sB));

    // Límite atómico
    await reset();
    const UC = await newUser();
    const burst = await Promise.all(Array.from({ length: 6 }, () => define(UC.token, word())));
    const okCount = burst.filter((r) => r.status === 200).length;
    L.check('6 pedidos simultáneos con límite 3 → exactamente 3 con 200', okCount === 3 && burst.filter((r) => r.status === 429).length === 3, burst.map((r) => r.status).join());

    // Rutas existentes: misma forma
    const UD = await newUser();
    const rd = await a('/api/reading/generate', { token: UD.token, json: { words: ['house', 'book'], level: 'B1' } });
    L.check('lectura: misma forma', rd.status === 200 && rd.body.title && rd.body.text && Array.isArray(rd.body.used_words) && rd.body.questions.length === 3, String(rd.status));
    const deck = await a('/api/data/decks', { token: UD.token, json: { title: 'Prueba' } });
    const wExt = word();
    const card = await a('/api/cards', { token: UD.token, json: { deck_id: deck.body.id, word: wExt } });
    const sD = await status(UD.token);
    L.check('extensión: POST /api/cards define con el mismo camino (201 y cuenta 1)', card.status === 201 && card.body.card?.front_word && sD.usage.define.used === 1, `${card.status} ${JSON.stringify(card.body).slice(0, 120)}`);
    const dup = await a('/api/cards', { token: B.token, json: { deck_id: (await a('/api/data/decks', { token: B.token, json: { title: 'B' } })).body.id, word: wExt } });
    L.check('extensión: la misma palabra de otra persona sale del guardado (no suma uso)', dup.status === 201 && (await status(B.token)).usage.define.used === 0);

    // Tope diario de pedidos anónimos
    sql("DELETE FROM ai_provider_daily WHERE provider = 'anon_gate'");
    await reset();
    const an = [];
    for (let i = 0; i < 3; i++) an.push(await a('/api/generate', { json: { word: 'house' } }));
    const withSession = await a('/api/generate', { token: A.token, json: { word: 'house' } });
    L.check('/api/generate sin sesión: 200, 200 y 429 del contrato al pasar el tope', an[0].status === 200 && an[1].status === 200 && an[2].status === 429 && JSON.stringify(an[2].body) === JSON.stringify({ error: 'daily_limit', kind: 'legacy', credits: 0 }), an.map((r) => r.status).join());
    L.check('/api/generate con sesión no cuenta contra el tope anónimo', withSession.status === 200);
    const ch = await a('/api/challenge', { token: A.token, json: { word: 'house', phrase: 'my house' } });
    L.check('/api/challenge: misma forma', ch.status === 200 && ch.body.score === 8 && 'feedback' in ch.body && 'improved_phrase' in ch.body);
    sql("DELETE FROM ai_provider_daily WHERE provider = 'anon_gate'");
  } finally {
    try { process.kill(-child.pid); } catch (_) { child.kill(); }
    mock.server.close();
  }
  process.exit(L.summary());
})().catch((e) => { console.error(e); process.exit(1); });
