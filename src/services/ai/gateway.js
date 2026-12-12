import llmService from '../../../api/services/llmService.js';
import learningService from '../../../api/services/learningService.js';
import { createUsageService } from '../usage.js';
import { createCreditsService } from '../credits.js';
import { readUserKey, BadUserKeyHeaders, redact } from './userKey.js';
import { createProviderLog, today } from './providerLog.js';

export class DailyLimitError extends Error {
  constructor(kind, credits = 0) { super('daily_limit'); this.kind = kind; this.credits = credits; }
}

// Tope diario global de pedidos sin sesion (/api/generate y /api/challenge): evita que nadie vacie la cuota gratis.
const ANON_PROVIDER = 'anon_gate';
export function anonLimit(env) {
  const n = parseInt(env.ANON_DAILY_LIMIT, 10);
  return Number.isFinite(n) && n >= 0 ? n : 300;
}
async function consumeAnon(db, env) {
  const limit = anonLimit(env);
  if (limit <= 0) return false;
  const row = await db.prepare(`INSERT INTO ai_provider_daily (day, provider, kind, ok) VALUES (?1, ?2, 'legacy', 1)
    ON CONFLICT (day, provider, kind) DO UPDATE SET ok = ok + 1 WHERE ok < ?3 RETURNING ok`)
    .bind(today(), ANON_PROVIDER, limit).first();
  return !!row;
}

const background = (c, promise) => {
  try { c.executionCtx.waitUntil(promise); } catch { /* sin contexto (pruebas): la promesa sigue sola */ }
};

// Un solo camino para todo pedido de IA: clave propia | limite -> creditos -> cadena -> registro.
// Opciones: `used` (objeto que recibe { provider, model } de quien respondio), `refundIf(out)` (devuelve lo cobrado
// aunque la IA respondio, p. ej. audio muy largo), `userKeyOk(userKey)` (false = ignorar la clave propia en este pedido).
export async function runAi(c, { kind, logKind = kind, count = true, call, used = null, refundIf = null, userKeyOk = null }) {
  const db = c.env.DB;
  const userId = c.get('user')?.id ?? null;
  const usage = createUsageService(db, c.env);
  const credits = createCreditsService(db);
  let userKey = readUserKey(c); // puede lanzar BadUserKeyHeaders (400)
  if (userKey && userKeyOk && !userKeyOk(userKey)) userKey = null;

  // charged: 'usage' (cuenta del dia) | 'credit' (saldo) | null. Con clave propia no se cobra nada.
  let charged = null;
  if (count && !userKey) {
    if (userId ? await usage.consume(userId, kind) : await consumeAnon(db, c.env)) charged = userId ? 'usage' : null;
    else if (userId && await credits.spend(userId, kind)) charged = 'credit';
    else throw new DailyLimitError(kind, userId ? await credits.balance(userId).catch(() => 0) : 0);
  }
  const giveBack = async () => {
    if (!userId) return;
    if (charged === 'usage') await usage.release(userId, kind).catch(() => {});
    else if (charged === 'credit') await credits.refund(userId, kind).catch((e) => console.error('credits.refund:', e.message));
  };

  const log = createProviderLog();
  const llm = llmService.createLlm(c.env, { onAttempt: log.onAttempt, userKey });
  try {
    const out = await call(llm);
    if (used) Object.assign(used, llm.lastUsed || {});
    if (refundIf && refundIf(out)) await giveBack();
    return out;
  } catch (e) {
    // Una falla no cobra; "sin texto" en una foto si gasto IA y cuenta.
    if (!(e instanceof learningService.NoTextError)) await giveBack();
    throw e;
  } finally {
    background(c, log.flush(db, logKind));
  }
}

// Errores que sendAiError sabe contestar (el resto lo contesta cada ruta a su manera).
export const isAiError = (e) => e instanceof DailyLimitError || e instanceof BadUserKeyHeaders || e?.code === 'user_key_failed';

// Una sola salida de errores para todas las rutas de IA.
export function sendAiError(c, e, route) {
  if (e instanceof DailyLimitError) return c.json({ error: 'daily_limit', kind: e.kind, credits: e.credits ?? 0 }, 429);
  if (e instanceof BadUserKeyHeaders) return c.json({ error: 'bad_request' }, 400);
  if (e?.code === 'user_key_failed') return c.json({ error: 'user_key_failed', reason: e.reason }, 424);
  if (e instanceof learningService.NoTextError) return c.json({ error: 'no_text' }, 422);
  if (e instanceof learningService.LlmFailedError) return c.json({ error: 'llm_failed' }, 502);
  console.error(`Error in ${route}:`, redact(e.message, c.req.header('X-AI-Key')?.trim()));
  return c.json({ error: 'internal_error' }, 500);
}
