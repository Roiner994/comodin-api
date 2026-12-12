-- Contador diario por usuario y tipo, atomico (A1-2, A2-6). Solo aditiva.
CREATE TABLE ai_daily_usage (
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('define', 'translate', 'capture', 'reading', 'pronunciation')),
  count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
  PRIMARY KEY (user_id, day, kind)
) WITHOUT ROWID;
