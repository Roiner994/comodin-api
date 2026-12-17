import { Hono } from 'hono';
import { requireUser, optionalUser, requireAdmin, isAdmin } from '../middleware/requireUser.js';

// Libros: catalogo por defecto, libros propios, comunidad (con revision del administrador).
// Las rutas fijas van ANTES de '/:id'.
const routes = new Hono();

const OWN_LIMIT = 20;
const MAX_BODY_BYTES = 1_200_000, MAX_TOTAL_CHARS = 500_000, MAX_CHAPTER_CHARS = 20_000, MAX_CHAPTERS = 200;
const COVERS = ['ink', 'plum', 'moss', 'slate', 'clay', 'night'];
const LEVELS = ['A2', 'B1', 'B2'];
const REPORT_REASONS = ['rights', 'inappropriate', 'broken', 'other'];

const bad = (c, error = 'bad_request') => c.json({ error }, 400);
const missing = (c) => c.json({ error: 'not_found' }, 404);
const bodyOf = async (c) => { try { const v = await c.req.json(); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; } catch { return null; } };
const now = () => new Date().toISOString();

// Quien puede leer un libro: los de origen default y los aprobados, cualquiera con sesion;
// los privados o rechazados, solo el dueno; en revision u ocultos por reporte, dueno y administrador.
const canRead = (b, user, admin) => b.origin === 'default' || b.status === 'approved'
  || (!!user && (b.owner_id === user.id || (admin && ['pending_review', 'hidden_by_report'].includes(b.status))));

const summary = (b, progress) => ({
  id: b.id, title: b.title, author: b.author, description: b.description, level: b.level, cover: b.cover, has_cover: !!b.has_cover,
  origin: b.origin, status: b.status, chapter_count: b.chapter_count, char_count: b.char_count,
  likes_count: b.likes_count, adds_count: b.adds_count,
  progress: progress ? { chapter_idx: progress.chapter_idx, position: progress.position } : null,
});
const progressOf = (row) => (row?.p_chapter_idx == null ? null : { chapter_idx: row.p_chapter_idx, position: row.p_position });
const withProgress = (row) => summary(row, progressOf(row));
const PROGRESS_COLS = 'bp.chapter_idx AS p_chapter_idx, bp.position AS p_position';
const ownerOf = (row) => (row.origin === 'user' ? { full_name: row.owner_full_name || row.owner_username || null, username: row.owner_username || null } : null);
const OWNER_JOIN = 'LEFT JOIN profiles op ON op.id = b.owner_id';
const OWNER_COLS = 'op.full_name AS owner_full_name, op.username AS owner_username';

async function loadBook(c, id) {
  const book = await c.env.DB.prepare('SELECT * FROM books WHERE id = ?').bind(id).first();
  const user = c.get('user');
  if (!book || !canRead(book, user, isAdmin(c.env, user?.email))) return null;
  return book;
}

// ---------- Catalogo, perfil, mis libros, comunidad, revision ----------

routes.get('/catalog', optionalUser, async (c) => {
  const user = c.get('user');
  const { results } = await c.env.DB.prepare(`SELECT b.*, ${PROGRESS_COLS} FROM books b
    LEFT JOIN book_progress bp ON bp.book_id = b.id AND bp.user_id = ?
    WHERE b.origin = 'default' ORDER BY b.level, b.title`).bind(user?.id ?? '').all();
  return c.json(results.map(withProgress));
});

routes.get('/me', requireUser, async (c) => {
  const user = c.get('user');
  const row = await c.env.DB.prepare("SELECT count(*) AS n FROM books WHERE owner_id = ? AND origin = 'user'").bind(user.id).first();
  return c.json({ is_admin: isAdmin(c.env, user.email), own_count: row.n, own_limit: OWN_LIMIT });
});

routes.get('/mine', requireUser, async (c) => {
  const user = c.get('user'), db = c.env.DB, admin = isAdmin(c.env, user.email);
  const reading = await db.prepare(`SELECT b.*, ${PROGRESS_COLS} FROM book_progress bp JOIN books b ON b.id = bp.book_id
    WHERE bp.user_id = ? ORDER BY bp.updated_at DESC`).bind(user.id).all();
  const uploaded = await db.prepare(`SELECT b.*, ${PROGRESS_COLS}, b.review_note AS review_note FROM books b
    LEFT JOIN book_progress bp ON bp.book_id = b.id AND bp.user_id = ?
    WHERE b.owner_id = ? ORDER BY b.created_at DESC`).bind(user.id, user.id).all();
  const library = await db.prepare(`SELECT b.*, ${PROGRESS_COLS}, ${OWNER_COLS} FROM book_library bl JOIN books b ON b.id = bl.book_id
    ${OWNER_JOIN} LEFT JOIN book_progress bp ON bp.book_id = b.id AND bp.user_id = ?
    WHERE bl.user_id = ? ORDER BY bl.added_at DESC`).bind(user.id, user.id).all();
  return c.json({
    reading: reading.results.filter((b) => canRead(b, user, admin)).map(withProgress),
    uploaded: uploaded.results.map((b) => ({ ...withProgress(b), review_note: b.review_note ?? null })),
    library: library.results.map((b) => ({ ...withProgress(b), owner: ownerOf(b), available: canRead(b, user, admin) })),
  });
});

routes.get('/community', optionalUser, async (c) => {
  const user = c.get('user');
  const limit = Math.min(Math.max(parseInt(c.req.query('limit')) || 20, 1), 50);
  const page = Math.max(parseInt(c.req.query('page')) || 1, 1);
  const { results } = await c.env.DB.prepare(`SELECT b.*, ${OWNER_COLS},
      EXISTS (SELECT 1 FROM book_likes bl WHERE bl.book_id = b.id AND bl.user_id = ?1) AS liked,
      EXISTS (SELECT 1 FROM book_library lb WHERE lb.book_id = b.id AND lb.user_id = ?1) AS in_library
    FROM books b ${OWNER_JOIN}
    WHERE b.origin = 'user' AND b.status = 'approved'
    ORDER BY b.likes_count DESC, b.created_at DESC LIMIT ?2 OFFSET ?3`).bind(user?.id ?? '', limit, (page - 1) * limit).all();
  return c.json(results.map((b) => ({
    ...summary(b), owner: ownerOf(b),
    liked: !!user && !!b.liked, in_library: !!user && !!b.in_library, is_owner: !!user && b.owner_id === user.id,
  })));
});

routes.get('/review', requireUser, requireAdmin, async (c) => {
  const { results } = await c.env.DB.prepare(`SELECT b.*, ${OWNER_COLS}, u.email AS owner_email FROM books b
    LEFT JOIN "user" u ON u.id = b.owner_id ${OWNER_JOIN}
    WHERE b.status IN ('pending_review', 'hidden_by_report')
    ORDER BY COALESCE(b.submitted_at, b.created_at)`).all();
  const reports = await c.env.DB.prepare('SELECT book_id, reason, note, created_at FROM book_reports WHERE resolved_at IS NULL ORDER BY created_at').all();
  return c.json(results.map((b) => ({
    ...summary(b), owner: { ...ownerOf(b), email: b.owner_email }, rights_declared_at: b.rights_declared_at, submitted_at: b.submitted_at,
    reports: reports.results.filter((r) => r.book_id === b.id).map(({ reason, note, created_at }) => ({ reason, note, created_at })),
  })));
});

// ---------- Subir y borrar ----------

// Portada opcional (JPEG o PNG en base64, ya reducida por la app). Si no sirve, se ignora: nunca bloquea el libro.
const MAX_COVER_CHARS = 150000;
const coverMime = (data) => {
  if (typeof data !== 'string' || !data || data.length > MAX_COVER_CHARS || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return null;
  if (data.startsWith('/9j/')) return 'image/jpeg';
  if (data.startsWith('iVBORw0KGgo')) return 'image/png';
  return null;
};

const validUpload = (b) => {
  if (!b || typeof b.title !== 'string' || !b.title.trim() || b.title.trim().length > 120) return false;
  if (b.author != null && (typeof b.author !== 'string' || b.author.length > 120)) return false;
  if (b.level != null && !LEVELS.includes(b.level)) return false;
  if (!['epub', 'txt', 'pdf'].includes(b.source_format)) return false;
  if (!Array.isArray(b.chapters) || b.chapters.length < 1 || b.chapters.length > MAX_CHAPTERS) return false;
  return b.chapters.every((ch) => ch && typeof ch.title === 'string' && ch.title.trim() && ch.title.trim().length <= 200
    && typeof ch.body === 'string' && ch.body.trim().length >= 1 && ch.body.length <= MAX_CHAPTER_CHARS);
};

routes.post('/', requireUser, async (c) => {
  if (Number(c.req.header('Content-Length')) > MAX_BODY_BYTES) return c.json({ error: 'too_large' }, 413);
  let text;
  try { text = await c.req.text(); } catch { return bad(c); }
  if (text.length > MAX_BODY_BYTES) return c.json({ error: 'too_large' }, 413);
  let b;
  try { b = JSON.parse(text); } catch { return bad(c); }
  if (!validUpload(b)) return bad(c);
  const total = b.chapters.reduce((n, ch) => n + ch.body.length, 0);
  if (total > MAX_TOTAL_CHARS) return c.json({ error: 'too_long' }, 413);
  const db = c.env.DB, user = c.get('user');
  const count = await db.prepare("SELECT count(*) AS n FROM books WHERE owner_id = ? AND origin = 'user'").bind(user.id).first();
  if (count.n >= OWN_LIMIT) return c.json({ error: 'book_limit' }, 409);
  const id = crypto.randomUUID();
  const cover = COVERS[[...id].reduce((n, ch) => n + ch.charCodeAt(0), 0) % COVERS.length];
  const statements = [db.prepare(`INSERT INTO books (id, owner_id, origin, status, title, author, level, cover, source_format, chapter_count, char_count)
    VALUES (?, ?, 'user', 'private', ?, ?, ?, ?, ?, ?, ?)`).bind(id, user.id, b.title.trim(), (b.author ?? '').trim(), b.level ?? null, cover, b.source_format, b.chapters.length, total)];
  const mime = coverMime(b.cover_image);
  if (mime) {
    statements.push(db.prepare('INSERT INTO book_covers (book_id, mime, data) VALUES (?, ?, ?)').bind(id, mime, b.cover_image));
    statements.push(db.prepare('UPDATE books SET has_cover = 1 WHERE id = ?').bind(id));
  }
  // 5 parametros por fila x 20 filas = 100, el tope de D1 por sentencia.
  for (let i = 0; i < b.chapters.length; i += 20) {
    const slice = b.chapters.slice(i, i + 20);
    statements.push(db.prepare(`INSERT INTO book_chapters (book_id, idx, title, body, char_count) VALUES ${slice.map(() => '(?, ?, ?, ?, ?)').join(', ')}`)
      .bind(...slice.flatMap((ch, j) => [id, i + j, ch.title.trim(), ch.body, ch.body.length])));
  }
  await db.batch(statements);
  return c.json({ id });
});

routes.delete('/:id', requireUser, async (c) => {
  const result = await c.env.DB.prepare("DELETE FROM books WHERE id = ? AND owner_id = ? AND origin = 'user'").bind(c.req.param('id'), c.get('user').id).run();
  return result.meta.changes ? c.json({ ok: true }) : missing(c);
});

// ---------- Ficha, capitulos, progreso, mazo ----------

// La imagen de la portada es publica: el id es un UUID y la imagen es chica. Se guarda en cache un dia.
routes.get('/:id/cover', async (c) => {
  const row = await c.env.DB.prepare('SELECT mime, data FROM book_covers WHERE book_id = ?').bind(c.req.param('id')).first();
  if (!row) return missing(c);
  const bin = Uint8Array.from(atob(row.data), (ch) => ch.charCodeAt(0));
  return new Response(bin, { headers: { 'Content-Type': row.mime, 'Cache-Control': 'public, max-age=86400' } });
});

routes.get('/:id', optionalUser, async (c) => {
  const user = c.get('user'), db = c.env.DB, id = c.req.param('id');
  const book = await loadBook(c, id);
  if (!book) return missing(c);
  const chapters = await db.prepare('SELECT idx, title, char_count FROM book_chapters WHERE book_id = ? ORDER BY idx').bind(id).all();
  const owner = book.origin === 'user' ? await db.prepare('SELECT full_name, username FROM profiles WHERE id = ?').bind(book.owner_id).first() : null;
  let progress = null, deck = null, liked = false, inLibrary = false;
  if (user) {
    progress = await db.prepare('SELECT chapter_idx, position FROM book_progress WHERE user_id = ? AND book_id = ?').bind(user.id, id).first();
    deck = await db.prepare('SELECT d.id, d.title FROM book_decks bd JOIN decks d ON d.id = bd.deck_id WHERE bd.user_id = ? AND bd.book_id = ?').bind(user.id, id).first();
    liked = !!await db.prepare('SELECT 1 FROM book_likes WHERE book_id = ? AND user_id = ?').bind(id, user.id).first();
    inLibrary = !!await db.prepare('SELECT 1 FROM book_library WHERE book_id = ? AND user_id = ?').bind(id, user.id).first();
  }
  const isOwner = !!user && book.owner_id === user.id;
  return c.json({
    ...summary(book, progress), chapters: chapters.results, deck: deck ?? null, is_owner: isOwner, liked, in_library: inLibrary,
    rights_declared: !!book.rights_declared_at, review_note: isOwner ? book.review_note : null,
    owner: owner ? { full_name: owner.full_name || owner.username || null, username: owner.username || null } : null,
  });
});

routes.get('/:id/chapters/:idx', requireUser, async (c) => {
  const idx = Number(c.req.param('idx'));
  const book = await loadBook(c, c.req.param('id'));
  if (!book || !Number.isInteger(idx) || idx < 0 || idx >= book.chapter_count) return missing(c);
  const chapter = await c.env.DB.prepare('SELECT idx, title, body FROM book_chapters WHERE book_id = ? AND idx = ?').bind(book.id, idx).first();
  return chapter ? c.json({ ...chapter, chapter_count: book.chapter_count }) : missing(c);
});

routes.post('/:id/progress', requireUser, async (c) => {
  const body = await bodyOf(c);
  const book = await loadBook(c, c.req.param('id'));
  if (!book) return missing(c);
  if (!body || !Number.isInteger(body.chapter_idx) || body.chapter_idx < 0 || body.chapter_idx >= book.chapter_count
    || typeof body.position !== 'number' || !(body.position >= 0 && body.position <= 1)) return bad(c);
  await c.env.DB.prepare(`INSERT INTO book_progress (user_id, book_id, chapter_idx, position, updated_at) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id, book_id) DO UPDATE SET chapter_idx = excluded.chapter_idx, position = excluded.position, updated_at = excluded.updated_at`)
    .bind(c.get('user').id, book.id, body.chapter_idx, body.position, now()).run();
  return c.json({ ok: true });
});

routes.post('/:id/deck', requireUser, async (c) => {
  const body = await bodyOf(c);
  if (!body || typeof body.deck_id !== 'string' || !body.deck_id) return bad(c);
  const db = c.env.DB, user = c.get('user');
  const book = await loadBook(c, c.req.param('id'));
  const deck = await db.prepare('SELECT id, title FROM decks WHERE id = ? AND user_id = ?').bind(body.deck_id, user.id).first();
  if (!book || !deck) return missing(c);
  await db.prepare(`INSERT INTO book_decks (user_id, book_id, deck_id, updated_at) VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id, book_id) DO UPDATE SET deck_id = excluded.deck_id, updated_at = excluded.updated_at`).bind(user.id, book.id, deck.id, now()).run();
  return c.json({ deck });
});

// ---------- Compartir ----------

routes.post('/:id/share', requireUser, async (c) => {
  const body = await bodyOf(c);
  const db = c.env.DB, user = c.get('user');
  const book = await db.prepare("SELECT * FROM books WHERE id = ? AND owner_id = ? AND origin = 'user'").bind(c.req.param('id'), user.id).first();
  if (!book) return missing(c);
  if (!body || body.rights_declared !== true) return bad(c, 'rights_required');
  if (!['private', 'rejected'].includes(book.status)) return c.json({ error: 'bad_state' }, 409);
  const at = now();
  await db.prepare("UPDATE books SET status = 'pending_review', rights_declared_at = ?, submitted_at = ?, review_note = NULL WHERE id = ?").bind(at, at, book.id).run();
  return c.json({ status: 'pending_review' });
});

routes.post('/:id/unshare', requireUser, async (c) => {
  const db = c.env.DB, user = c.get('user');
  const book = await db.prepare("SELECT * FROM books WHERE id = ? AND owner_id = ? AND origin = 'user'").bind(c.req.param('id'), user.id).first();
  if (!book) return missing(c);
  if (!['pending_review', 'approved'].includes(book.status)) return c.json({ error: 'bad_state' }, 409);
  await db.prepare("UPDATE books SET status = 'private' WHERE id = ?").bind(book.id).run();
  return c.json({ status: 'private' });
});

// ---------- Comunidad: me gusta, biblioteca, reportar ----------

routes.post('/:id/like', requireUser, async (c) => {
  const db = c.env.DB, userId = c.get('user').id, id = c.req.param('id');
  const book = await db.prepare("SELECT id FROM books WHERE id = ? AND origin = 'user' AND status = 'approved'").bind(id).first();
  if (!book) return missing(c);
  // Ambas ramas son atomicas: changes() lleva el resultado de la sentencia anterior (igual que en community.js).
  const result = await db.batch([
    db.prepare('DELETE FROM book_likes WHERE book_id = ? AND user_id = ?').bind(id, userId),
    db.prepare('UPDATE books SET likes_count = MAX(likes_count - 1, 0) WHERE id = ? AND changes() > 0').bind(id),
    db.prepare('INSERT INTO book_likes (book_id, user_id) SELECT ?, ? WHERE changes() = 0').bind(id, userId),
    db.prepare('UPDATE books SET likes_count = likes_count + 1 WHERE id = ? AND changes() > 0').bind(id),
  ]);
  return c.json({ liked: result[0].meta.changes === 0 });
});

routes.post('/:id/library', requireUser, async (c) => {
  const db = c.env.DB, user = c.get('user');
  const book = await loadBook(c, c.req.param('id'));
  if (!book || book.owner_id === user.id) return missing(c);
  await db.batch([
    db.prepare('INSERT OR IGNORE INTO book_library (user_id, book_id) VALUES (?, ?)').bind(user.id, book.id),
    db.prepare('UPDATE books SET adds_count = adds_count + 1 WHERE id = ? AND changes() > 0').bind(book.id),
  ]);
  return c.json({ in_library: true });
});

routes.delete('/:id/library', requireUser, async (c) => {
  const db = c.env.DB, user = c.get('user'), id = c.req.param('id');
  await db.batch([
    db.prepare('DELETE FROM book_library WHERE user_id = ? AND book_id = ?').bind(user.id, id),
    db.prepare('UPDATE books SET adds_count = MAX(adds_count - 1, 0) WHERE id = ? AND changes() > 0').bind(id),
  ]);
  return c.json({ in_library: false });
});

routes.post('/:id/report', requireUser, async (c) => {
  const body = await bodyOf(c);
  const db = c.env.DB, user = c.get('user'), id = c.req.param('id');
  const book = await db.prepare("SELECT * FROM books WHERE id = ? AND origin = 'user'").bind(id).first();
  if (!book || book.owner_id === user.id) return missing(c);
  const already = !!await db.prepare('SELECT 1 FROM book_reports WHERE book_id = ? AND user_id = ?').bind(id, user.id).first();
  if (book.status !== 'approved' && !(book.status === 'hidden_by_report' && already)) return missing(c);
  if (!body || !REPORT_REASONS.includes(body.reason) || (body.note != null && (typeof body.note !== 'string' || body.note.length > 300))) return bad(c);
  await db.batch([
    db.prepare('INSERT OR IGNORE INTO book_reports (id, book_id, user_id, reason, note) VALUES (?, ?, ?, ?, ?)').bind(crypto.randomUUID(), id, user.id, body.reason, (body.note ?? '').trim()),
    db.prepare("UPDATE books SET status = 'hidden_by_report' WHERE id = ? AND status = 'approved'").bind(id),
  ]);
  return c.json({ reported: true });
});

// ---------- Revision (administrador) ----------

routes.post('/:id/review', requireUser, requireAdmin, async (c) => {
  const body = await bodyOf(c);
  if (!body || !['approve', 'reject'].includes(body.decision) || (body.note != null && (typeof body.note !== 'string' || body.note.length > 300))) return bad(c);
  const db = c.env.DB, id = c.req.param('id');
  const book = await db.prepare("SELECT * FROM books WHERE id = ? AND origin = 'user'").bind(id).first();
  if (!book) return missing(c);
  if (!['pending_review', 'hidden_by_report'].includes(book.status)) return c.json({ error: 'bad_state' }, 409);
  const at = now();
  if (body.decision === 'approve') {
    await db.batch([
      db.prepare("UPDATE books SET status = 'approved', reviewed_at = ?, review_note = NULL WHERE id = ?").bind(at, id),
      db.prepare('UPDATE book_reports SET resolved_at = ? WHERE book_id = ? AND resolved_at IS NULL').bind(at, id),
    ]);
    return c.json({ status: 'approved' });
  }
  await db.prepare("UPDATE books SET status = 'rejected', reviewed_at = ?, review_note = ? WHERE id = ?").bind(at, (body.note ?? '').trim() || null, id).run();
  return c.json({ status: 'rejected' });
});

export default routes;
