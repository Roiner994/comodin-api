-- Registro diario de pedidos por proveedor y tipo (A2-5). Solo aditiva.
CREATE TABLE ai_provider_daily (
  day TEXT NOT NULL,
  provider TEXT NOT NULL,
  kind TEXT NOT NULL,
  ok INTEGER NOT NULL DEFAULT 0,
  fail INTEGER NOT NULL DEFAULT 0,
  tokens_in INTEGER NOT NULL DEFAULT 0,
  tokens_out INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, provider, kind)
) WITHOUT ROWID;
