-- Guardado compartido de definiciones y traducciones (A1). Solo aditiva.
CREATE TABLE ai_cache (
  kind TEXT NOT NULL CHECK (kind IN ('define', 'translate')),
  cache_key TEXT NOT NULL,
  value TEXT NOT NULL CHECK (json_valid(value)),
  source TEXT NOT NULL DEFAULT 'user' CHECK (source IN ('user', 'prefill')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (kind, cache_key)
) WITHOUT ROWID;
