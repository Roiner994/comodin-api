-- Tiendas (T-2, T-3, T-4): reportes de contenido de la comunidad, bloqueos entre personas y aceptacion de condiciones.
-- Solo agrega tablas (nada se borra ni se cambia). Libros usa 0013-0016: el hueco es a proposito.
CREATE TABLE community_reports (
  id TEXT PRIMARY KEY NOT NULL,
  reporter_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('deck', 'profile')),
  deck_id TEXT REFERENCES decks(id) ON DELETE CASCADE,
  profile_id TEXT REFERENCES profiles(id) ON DELETE CASCADE,
  target_user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (reason IN ('inappropriate', 'spam', 'harassment', 'rights', 'other')),
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  reviewed_at TEXT,
  reviewed_by TEXT REFERENCES "user"(id) ON DELETE SET NULL,
  CHECK ((target_type = 'deck' AND deck_id IS NOT NULL AND profile_id IS NULL) OR (target_type = 'profile' AND profile_id IS NOT NULL AND deck_id IS NULL))
);
CREATE UNIQUE INDEX community_reports_deck_uidx ON community_reports (reporter_id, deck_id) WHERE deck_id IS NOT NULL;
CREATE UNIQUE INDEX community_reports_profile_uidx ON community_reports (reporter_id, profile_id) WHERE profile_id IS NOT NULL;
CREATE INDEX community_reports_open_idx ON community_reports (reviewed_at, created_at DESC);
CREATE INDEX community_reports_target_user_idx ON community_reports (target_user_id);

CREATE TABLE user_blocks (
  blocker_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  blocked_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (blocker_id, blocked_id),
  CHECK (blocker_id <> blocked_id)
);
CREATE INDEX user_blocks_blocked_idx ON user_blocks (blocked_id);

CREATE TABLE user_terms (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  terms_version TEXT NOT NULL,
  accepted_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
