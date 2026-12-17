-- Portadas con imagen. Los libros sin imagen siguen usando la paleta de `books.cover`.
ALTER TABLE books ADD COLUMN has_cover INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS book_covers (
  book_id TEXT PRIMARY KEY REFERENCES books(id) ON DELETE CASCADE,
  mime TEXT NOT NULL CHECK (mime IN ('image/jpeg', 'image/png')),
  data TEXT NOT NULL
);
