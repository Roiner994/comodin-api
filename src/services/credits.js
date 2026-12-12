// Creditos (A4): saldo por usuario y registro de movimientos. Sin fila = saldo 0.
export const CREDIT_COST = { define: 1, translate: 1, pronunciation: 1, reading: 3, capture: 3 };
const NOW = "strftime('%Y-%m-%dT%H:%M:%fZ','now')";

export function createCreditsService(db) {
  async function balance(userId) {
    const row = await db.prepare('SELECT balance FROM ai_credits WHERE user_id = ?').bind(userId).first();
    return row ? row.balance : 0;
  }

  // Atomico: el UPDATE solo corre si alcanza el saldo y el registro solo se escribe si el UPDATE cambio una fila
  // (changes() dentro del mismo batch/transaccion). Con el CHECK (balance >= 0) el saldo nunca queda negativo.
  async function spend(userId, kind) {
    const cost = CREDIT_COST[kind];
    if (!cost) return false;
    const [update] = await db.batch([
      db.prepare(`UPDATE ai_credits SET balance = balance - ?2, updated_at = ${NOW} WHERE user_id = ?1 AND balance >= ?2`).bind(userId, cost),
      db.prepare(`INSERT INTO ai_credit_ledger (id, user_id, delta, reason, kind) SELECT ?1, ?2, -?3, 'spend', ?4 WHERE changes() = 1`)
        .bind(crypto.randomUUID(), userId, cost, kind),
    ]);
    return update.meta.changes === 1;
  }

  async function refund(userId, kind) {
    const cost = CREDIT_COST[kind];
    if (!cost) return;
    await db.batch([
      db.prepare(`UPDATE ai_credits SET balance = balance + ?2, updated_at = ${NOW} WHERE user_id = ?1`).bind(userId, cost),
      db.prepare(`INSERT INTO ai_credit_ledger (id, user_id, delta, reason, kind) SELECT ?1, ?2, ?3, 'refund', ?4 WHERE changes() = 1`)
        .bind(crypto.randomUUID(), userId, cost, kind),
    ]);
  }

  return { balance, spend, refund };
}
