-- Libros: catálogo, capítulos, progreso, biblioteca, me gusta, reportes y mazo elegido por libro.
-- Solo agrega tablas (nada se borra ni se cambia).
CREATE TABLE books (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT UNIQUE,
  owner_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,
  origin TEXT NOT NULL CHECK (origin IN ('default', 'user')),
  status TEXT NOT NULL DEFAULT 'private' CHECK (status IN ('private', 'pending_review', 'approved', 'rejected', 'hidden_by_report')),
  title TEXT NOT NULL,
  author TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  level TEXT CHECK (level IS NULL OR level IN ('A2', 'B1', 'B2')),
  cover TEXT NOT NULL DEFAULT 'ink' CHECK (cover IN ('ink', 'plum', 'moss', 'slate', 'clay', 'night')),
  source_format TEXT CHECK (source_format IS NULL OR source_format IN ('epub', 'txt', 'pdf')),
  chapter_count INTEGER NOT NULL CHECK (chapter_count BETWEEN 1 AND 200),
  char_count INTEGER NOT NULL,
  likes_count INTEGER NOT NULL DEFAULT 0,
  adds_count INTEGER NOT NULL DEFAULT 0,
  rights_declared_at TEXT,
  submitted_at TEXT,
  reviewed_at TEXT,
  review_note TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  CHECK ((origin = 'default') = (owner_id IS NULL))
);
CREATE INDEX books_status_likes_idx ON books (status, likes_count DESC);
CREATE INDEX books_owner_idx ON books (owner_id, created_at DESC);

CREATE TABLE book_chapters (
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  idx INTEGER NOT NULL CHECK (idx >= 0),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  char_count INTEGER NOT NULL,
  PRIMARY KEY (book_id, idx)
);

CREATE TABLE book_progress (
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  chapter_idx INTEGER NOT NULL CHECK (chapter_idx >= 0),
  position REAL NOT NULL DEFAULT 0 CHECK (position BETWEEN 0 AND 1),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (user_id, book_id)
);
CREATE INDEX book_progress_user_idx ON book_progress (user_id, updated_at DESC);

CREATE TABLE book_decks (
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  deck_id TEXT NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (user_id, book_id)
);

CREATE TABLE book_library (
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  added_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (user_id, book_id)
);
CREATE INDEX book_library_user_idx ON book_library (user_id, added_at DESC);

CREATE TABLE book_likes (
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY (book_id, user_id)
);

CREATE TABLE book_reports (
  id TEXT PRIMARY KEY NOT NULL,
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (reason IN ('rights', 'inappropriate', 'broken', 'other')),
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  resolved_at TEXT,
  UNIQUE (book_id, user_id)
);
