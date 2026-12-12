// Registro diario por proveedor y tipo (ai_provider_daily). Una sola escritura por pedido (db.batch).
export const today = () => new Date().toISOString().slice(0, 10);

export function createProviderLog() {
  const rows = new Map();
  return {
    onAttempt({ provider, ok, tokensIn = 0, tokensOut = 0 }) {
      const row = rows.get(provider) || { ok: 0, fail: 0, tin: 0, tout: 0 };
      if (ok) row.ok++; else row.fail++;
      row.tin += Number(tokensIn) || 0;
      row.tout += Number(tokensOut) || 0;
      rows.set(provider, row);
    },
    async flush(db, kind) {
      if (!rows.size) return;
      const day = today();
      const stmt = db.prepare(`INSERT INTO ai_provider_daily (day, provider, kind, ok, fail, tokens_in, tokens_out)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (day, provider, kind) DO UPDATE SET ok = ok + excluded.ok, fail = fail + excluded.fail,
          tokens_in = tokens_in + excluded.tokens_in, tokens_out = tokens_out + excluded.tokens_out`);
      const batch = [...rows].map(([provider, r]) => stmt.bind(day, provider, kind, r.ok, r.fail, r.tin, r.tout));
      rows.clear();
      try { await db.batch(batch); } catch (e) { console.error('ai_provider_daily:', e.message); }
    },
  };
}
