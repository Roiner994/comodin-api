-- A4: saldo y movimientos de creditos. Sin fila en ai_credits = saldo 0.
CREATE TABLE ai_credits (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  balance INTEGER NOT NULL DEFAULT 0 CHECK (balance >= 0),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE ai_credit_ledger (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  delta INTEGER NOT NULL CHECK (delta <> 0),
  reason TEXT NOT NULL CHECK (reason IN ('grant', 'spend', 'refund')),
  kind TEXT,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX ai_credit_ledger_user_idx ON ai_credit_ledger (user_id, created_at DESC);

-- Que proveedor y modelo genero cada entrada del guardado compartido (NULL = anterior a esta migracion),
-- para poder regenerar mas adelante las que salieron de un respaldo de menor calidad.
ALTER TABLE ai_cache ADD COLUMN provider TEXT;
ALTER TABLE ai_cache ADD COLUMN model TEXT;
