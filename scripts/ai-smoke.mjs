// Corrida de humo con IA real (fuera de la suite; gasta ~1 pedido minimo por proveedor).
// Uso: node scripts/ai-smoke.mjs    (lee las claves de las variables de entorno o de .env, sin imprimirlas)
// Workers AI no se prueba aqui (el binding solo existe dentro de wrangler dev): ver el uso con `wrangler dev` y una clave de Groq invalida.
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createLlm } = require('../api/services/llmService.js');

const env = { ...process.env };
if (existsSync(new URL('../.env', import.meta.url))) {
  for (const line of readFileSync(new URL('../.env', import.meta.url), 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const messages = [
  { role: 'system', content: 'Responde SOLO un JSON valido: {"word": string, "ok": true}' },
  { role: 'user', content: 'Palabra: "house"' },
];
let failed = 0;
const line = (name, ok, extra = '') => { if (!ok) failed++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${extra ? ' -> ' + extra : ''}`); };

for (const id of ['groq', 'openrouter', 'gemini', 'together']) {
  const llm = createLlm(env, { only: [id] });
  if (!llm.describe().length) { console.log(`SKIP ${id} (sin clave)`); continue; }
  const model = llm.describe()[0].text;
  const attempts = [];
  const t0 = Date.now();
  try {
    const out = await createLlm(env, { only: [id], onAttempt: (a) => attempts.push(a) }).generateCompletion(messages);
    line(`${id} ${model}`, !!out && typeof out === 'object', `${Date.now() - t0} ms, tokens ${attempts[0]?.tokensIn ?? '?'}/${attempts[0]?.tokensOut ?? '?'}`);
  } catch (e) { line(`${id} ${model}`, false, e.message.slice(0, 160)); }
}

// A2-4: el modelo de Gemini existe (no gasta tokens).
if (env.GEMINI_API_KEY && !env.GEMINI_API_KEY.includes('your_')) {
  const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}`, { headers: { 'x-goog-api-key': env.GEMINI_API_KEY } });
  line(`gemini GET models/${model}`, res.ok, String(res.status));
}
process.exit(failed ? 1 : 0);
