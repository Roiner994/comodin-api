// Genera migrations/0014_books_default.sql a partir de data/books/*.json (libros por defecto, fijos y versionados).
// Uso:  node scripts/build-books-sql.mjs > migrations/0014_books_default.sql
//       node scripts/build-books-sql.mjs --check   (sale con 1 si la migracion no coincide con los JSON)
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../data/books/', import.meta.url);
const COVERS = ['ink', 'plum', 'moss', 'slate', 'clay', 'night'];
// 0014 es anterior al renombre. Conservamos el autor original al generarla y 0021 lo corrige.
const LEGACY_AUTHOR = { 'Comodín Stories': 'Flashcardia Stories' };
const LEVELS = ['A2', 'B1', 'B2'];
const fail = (slug, msg) => { console.error(`${slug}: ${msg}`); process.exit(2); };
const q = (s) => `'${String(s).replaceAll("'", "''")}'`;

const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
if (!files.length) fail('data/books', 'no hay libros');
const out = ['-- Libros por defecto. GENERADO por scripts/build-books-sql.mjs desde data/books/*.json: no editar a mano.',
  '-- Solo inserta (INSERT OR IGNORE, ids fijos): repetirlo no duplica.'];
const slugs = new Set();
for (const file of files) {
  const b = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
  const slug = b.slug;
  if (!/^[a-z0-9-]+$/.test(slug || '') || `${slug}.json` !== file) fail(file, 'slug inválido o distinto del nombre del archivo');
  if (slugs.has(slug)) fail(slug, 'slug repetido');
  slugs.add(slug);
  if (!b.title || b.title.length > 120 || !b.author || b.author.length > 120) fail(slug, 'título o autor inválido');
  if (!LEVELS.includes(b.level)) fail(slug, 'nivel inválido');
  if (!COVERS.includes(b.cover)) fail(slug, 'cover inválido');
  if (!b.description || b.description.length > 400) fail(slug, 'descripción inválida');
  if (!Array.isArray(b.chapters) || b.chapters.length < 1 || b.chapters.length > 60) fail(slug, 'capítulos: 1 a 60');
  const visible = [b.title, b.author, b.description, ...b.chapters.flatMap((c) => [c.title, c.body])].join('\n');
  if (/gutenberg/i.test(visible)) fail(slug, 'menciona Gutenberg');
  let total = 0;
  b.chapters.forEach((c, i) => {
    if (!c.title || typeof c.body !== 'string' || c.body.length < 200 || c.body.length > 20000) fail(slug, `capítulo ${i + 1}: título vacío o cuerpo fuera de 200–20.000 caracteres`);
    total += c.body.length;
  });
  out.push(`INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES (${q('default-' + slug)}, ${q(slug)}, NULL, 'default', 'approved', ${q(b.title)}, ${q(LEGACY_AUTHOR[b.author] ?? b.author)}, ${q(b.description)}, ${q(b.level)}, ${q(b.cover)}, ${b.chapters.length}, ${total}, '2026-12-14T00:00:00.000Z');`);
  b.chapters.forEach((c, i) => {
    out.push(`INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES (${q('default-' + slug)}, ${i}, ${q(c.title)}, ${q(c.body)}, ${c.body.length});`);
  });
}
const sql = out.join('\n') + '\n';
if (process.argv.includes('--check')) {
  let current = '';
  try { current = readFileSync(new URL('../migrations/0014_books_default.sql', import.meta.url), 'utf8'); } catch { /* falta */ }
  if (current !== sql) { console.error('migrations/0014_books_default.sql no coincide con data/books/*.json: corre el script y guarda la salida.'); process.exit(1); }
  console.log(`OK: ${files.length} libros`);
} else {
  process.stdout.write(sql);
}
