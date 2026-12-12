import llmService from '../../../api/services/llmService.js';
import learningService from '../../../api/services/learningService.js';
import { createUsageService } from '../usage.js';
import { createProviderLog, today } from './providerLog.js';

export class DailyLimitError extends Error {
  constructor(kind) { super('daily_limit'); this.kind = kind; }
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

// Un solo camino para todo pedido de IA: limite -> cadena -> registro.
// Puntos de enganche: E2 (clave propia antes del limite, creditos despues) y E3 (precarga).
export async function runAi(c, { kind, logKind = kind, count = true, call }) {
  const db = c.env.DB;
  const userId = c.get('user')?.id ?? null;
  const usage = createUsageService(db, c.env);
  let charged = false;
  if (count) {
    // E2: aqui se lee la clave propia (sin limite ni creditos) y, si el limite se agota, se gastan creditos.
    const allowed = userId ? await usage.consume(userId, kind) : await consumeAnon(db, c.env);
    if (!allowed) throw new DailyLimitError(kind);
    charged = !!userId;
  }
  const log = createProviderLog();
  const llm = llmService.createLlm(c.env, { onAttempt: log.onAttempt });
  try {
    return await call(llm);
  } catch (e) {
    // Una falla no cobra; "sin texto" en una foto si gasto IA y cuenta.
    if (charged && !(e instanceof learningService.NoTextError)) await usage.release(userId, kind).catch(() => {});
    throw e;
  } finally {
    background(c, log.flush(db, logKind));
  }
}

export async function releaseUse(c, kind) {
  const userId = c.get('user')?.id;
  if (userId) await createUsageService(c.env.DB, c.env).release(userId, kind);
}

// Una sola salida de errores para todas las rutas de IA.
export function sendAiError(c, e, route) {
  if (e instanceof DailyLimitError) return c.json({ error: 'daily_limit', kind: e.kind, credits: 0 }, 429);
  if (e instanceof learningService.NoTextError) return c.json({ error: 'no_text' }, 422);
  if (e instanceof learningService.LlmFailedError) return c.json({ error: 'llm_failed' }, 502);
  console.error(`Error in ${route}:`, e.message);
  return c.json({ error: 'internal_error' }, 500);
}
