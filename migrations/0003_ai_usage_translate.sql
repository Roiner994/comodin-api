-- Permite kind = 'translate' en ai_usage (SQLite no altera CHECK: se recrea la tabla).
CREATE TABLE ai_usage_new (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('define', 'capture', 'reading', 'translate')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
INSERT INTO ai_usage_new (id, user_id, kind, created_at) SELECT id, user_id, kind, created_at FROM ai_usage;
DROP TABLE ai_usage;
ALTER TABLE ai_usage_new RENAME TO ai_usage;
CREATE INDEX ai_usage_user_kind_created_idx ON ai_usage (user_id, kind, created_at DESC);
