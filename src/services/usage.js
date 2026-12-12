export const KINDS = ['define', 'translate', 'capture', 'reading', 'pronunciation'];
const DEFAULT_LIMITS = { define: 300, capture: 30, reading: 20, translate: 400, pronunciation: 150 };
const ENV_NAMES = {
  define: 'DEFINE_DAILY_LIMIT', capture: 'CAPTURE_DAILY_LIMIT', reading: 'READING_DAILY_LIMIT',
  translate: 'TRANSLATE_DAILY_LIMIT', pronunciation: 'PRONUNCIATION_DAILY_LIMIT',
};

export function limitFor(kind, env = {}) {
  const n = parseInt(env[ENV_NAMES[kind]], 10);
  return Number.isFinite(n) && n >= 0 ? n : DEFAULT_LIMITS[kind];
}

const dayUtc = () => new Date().toISOString().slice(0, 10);

export function createUsageService(db, env = {}) {
  // Atomico: dos pedidos a la vez no pasan el limite. Devuelve true si el pedido puede seguir.
  async function consume(userId, kind) {
    const limit = limitFor(kind, env);
    if (limit <= 0) return false;
    const row = await db.prepare(`INSERT INTO ai_daily_usage (user_id, day, kind, count) VALUES (?1, ?2, ?3, 1)
      ON CONFLICT (user_id, day, kind) DO UPDATE SET count = count + 1 WHERE count < ?4 RETURNING count`)
      .bind(userId, dayUtc(), kind, limit).first();
    return !!row;
  }
  async function release(userId, kind) {
    await db.prepare('UPDATE ai_daily_usage SET count = count - 1 WHERE user_id = ? AND day = ? AND kind = ? AND count > 0')
      .bind(userId, dayUtc(), kind).run();
  }
  async function today(userId) {
    const { results } = await db.prepare('SELECT kind, count FROM ai_daily_usage WHERE user_id = ? AND day = ?')
      .bind(userId, dayUtc()).all();
    const used = Object.fromEntries((results || []).map((r) => [r.kind, r.count]));
    return Object.fromEntries(KINDS.map((k) => [k, { used: used[k] || 0, limit: limitFor(k, env) }]));
  }
  return { consume, release, today };
}
