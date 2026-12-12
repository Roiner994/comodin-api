import learningService from '../../../api/services/learningService.js';
import pronunciationService from '../../../api/services/pronunciationService.js';
import { getMany, putMany } from './cache.js';
import { defineKey, lineKey } from './keys.js';
import { runAi } from './gateway.js';

// Definir: lo ya guardado se devuelve sin IA, sin limite y sin gastar uso (A1-1, A1-2).
export async function aiDefine(c, { word, sentence }) {
  const key = defineKey(word, sentence);
  const db = c.env.DB;
  const hit = (await getMany(db, 'define', [key])).get(key);
  if (hit) return hit;
  const used = {};
  const def = await runAi(c, { kind: 'define', used, call: (llm) => learningService.define({ word, sentence }, llm) });
  await putMany(db, 'define', [[key, def]], 'user', used).catch((e) => console.error('ai_cache:', e.message));
  return def;
}

// Traducir: solo se piden las lineas que faltan (A1-5); si no falta ninguna no cuenta uso.
export async function aiTranslate(c, lines) {
  const db = c.env.DB;
  const keys = lines.map(lineKey);
  const found = await getMany(db, 'translate', keys);
  const missing = [...new Set(keys.filter((k) => !found.has(k)))];
  if (missing.length) {
    const used = {};
    const { es } = await runAi(c, { kind: 'translate', used, call: (llm) => learningService.translateLines(missing, llm) });
    const fresh = missing.map((k, i) => [k, es[i]]);
    fresh.forEach(([k, v]) => found.set(k, v));
    await putMany(db, 'translate', fresh, 'user', used).catch((e) => console.error('ai_cache:', e.message));
  }
  return { es: keys.map((k) => found.get(k)) };
}

export const aiCapture = (c, args) => runAi(c, { kind: 'capture', call: (llm) => learningService.capturePhoto(args, llm) });
export const aiReading = (c, args) => runAi(c, { kind: 'reading', call: (llm) => learningService.generateReading(args, llm) });

// Pronunciacion: solo cuentan los intentos validos (como antes): too_long y no_speech devuelven lo cobrado.
// Gemini no tiene Whisper: con clave de Gemini la transcripcion va por el camino normal (cuenta limite/creditos).
export const aiPronounce = (c, { buffer, mime }) => runAi(c, {
  kind: 'pronunciation',
  userKeyOk: (k) => k.provider === 'groq',
  refundIf: (r) => r.duration > 15.5 || !r.text,
  call: (llm) => pronunciationService.transcribe(buffer, mime, llm),
});

// Consejo de pronunciacion: no cuenta limite, se registra aparte.
export const aiTip = (c, messages) => runAi(c, { kind: 'tip', count: false, call: (llm) => llm.generateCompletion(messages) });

// /api/generate y /api/challenge (app vieja): sin limite por usuario; sin sesion cuentan en el tope global.
export const aiLegacy = (c, messages, { signedIn }) => runAi(c, { kind: 'legacy', count: !signedIn, userKeyOk: () => false, call: (llm) => llm.generateCompletion(messages) });
