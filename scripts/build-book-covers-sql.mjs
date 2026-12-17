// Genera migrations/0016_books_default_covers.sql a partir de data/books/covers/<slug>.jpg (portadas de los libros por defecto).
// Uso:  node scripts/build-book-covers-sql.mjs > migrations/0016_books_default_covers.sql
//       node scripts/build-book-covers-sql.mjs --check   (sale con 1 si la migracion no coincide con las imagenes)
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const covers = new URL('../data/books/covers/', import.meta.url);
const books = new URL('../data/books/', import.meta.url);
const files = readdirSync(covers).filter((f) => f.endsWith('.jpg')).sort();
const out = ['-- Portadas de los libros por defecto. GENERADO por scripts/build-book-covers-sql.mjs desde data/books/covers/*.jpg: no editar a mano.'];
for (const f of files) {
  const slug = f.replace(/\.jpg$/, '');
  if (!existsSync(new URL(`${slug}.json`, books))) { console.error(`${f}: no hay data/books/${slug}.json`); process.exit(2); }
  const bytes = readFileSync(new URL(f, covers));
  if (bytes.length > 100000) { console.error(`${f}: pesa más de 100 KB`); process.exit(2); }
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) { console.error(`${f}: no es un JPEG`); process.exit(2); }
  const id = `default-${slug}`;
  out.push(`INSERT OR REPLACE INTO book_covers (book_id, mime, data) VALUES ('${id}', 'image/jpeg', '${bytes.toString('base64')}');`);
  out.push(`UPDATE books SET has_cover = 1 WHERE id = '${id}';`);
}
const sql = out.join('\n') + '\n';
if (process.argv.includes('--check')) {
  const current = readFileSync(new URL('../migrations/0016_books_default_covers.sql', import.meta.url), 'utf8');
  if (current !== sql) { console.error('migrations/0016_books_default_covers.sql no coincide con data/books/covers'); process.exit(1); }
  console.log('OK');
} else process.stdout.write(sql);
