// Libros (L-1…L-10): catalogo por defecto, lector por capitulos, progreso, mazo por libro,
// subir, compartir, revision del administrador, comunidad (me gusta, biblioteca, reportes).
const L = require('./test-lib');
const { randomUUID } = require('crypto');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const port = 3063, base = process.env.API_URL || `http://127.0.0.1:${port}`;
const ADMIN_EMAIL = 'books-admin@flashcardia.test';
const vars = { BETTER_AUTH_SECRET: 'local-dev-only-not-a-secret', BETTER_AUTH_URL: base, APP_ORIGINS: 'http://localhost:8083', ADMIN_EMAILS: ' Books-Admin@Flashcardia.test ,otro@x.test' };
process.env.TEST_WRANGLER_ENV_FILE = '/dev/null';
const call = (route, options = {}) => L.api(route, { ...options, base });
function sql(query, params = []) {
  const dir = path.join(process.env.TEST_D1_STATE || '.wrangler/state', 'v3/d1/miniflare-D1DatabaseObject');
  const db = fs.readdirSync(dir).find((file) => file.endsWith('.sqlite') && file !== 'metadata.sqlite');
  return JSON.parse(execFileSync('python3', ['-c', 'import sqlite3,sys,json; c=sqlite3.connect(sys.argv[1]); c.execute("PRAGMA foreign_keys=ON"); x=c.execute(sys.argv[2],json.loads(sys.argv[3])); r=x.fetchall(); c.commit(); print(json.dumps(r))', path.join(dir, db), query, JSON.stringify(params)], { encoding: 'utf8' }));
}
const chapters = (n, size = 300) => Array.from({ length: n }, (_, i) => ({ title: `Chapter ${i + 1}`, body: `Capítulo ${i + 1}. ` + 'The quick brown fox jumps over the lazy dog. '.repeat(Math.ceil(size / 45)) }));
const upload = (token, extra = {}) => call('/api/books', { token, json: { title: 'Mi libro', author: 'Yo', source_format: 'txt', chapters: chapters(3), ...extra } });

async function main() {
  const build = execFileSync('node', ['scripts/build-books-sql.mjs', '--check'], { encoding: 'utf8' });
  L.check('L-2 la migración de libros por defecto coincide con data/books', /^OK: \d+ libros/.test(build), build.trim());
  const buildCovers = execFileSync('node', ['scripts/build-book-covers-sql.mjs', '--check'], { encoding: 'utf8' });
  L.check('portada: la migración de portadas coincide con data/books/covers', buildCovers.trim() === 'OK', buildCovers.trim());
  const child = process.env.API_URL ? null : await L.startApi(port, vars);
  const ids = [], bookIds = [];
  try {
    async function user(email) {
      const e = email || `books-${randomUUID()}@flashcardia.test`;
      let r = await call('/api/auth/sign-up/email', { json: { email: e, password: 'local-password-123', name: 'Books test' } });
      if (!r.body?.token) r = await call('/api/auth/sign-in/email', { json: { email: e, password: 'local-password-123' } });
      if (!r.body?.token || !r.body?.user?.id) throw Error(`sign-up ${r.status}: ${JSON.stringify(r.body)}`);
      if (!email) ids.push(r.body.user.id);
      return { token: r.body.token, id: r.body.user.id, email: e };
    }
    const a = await user(), b = await user(), admin = await user(ADMIN_EMAIL);
    const get = (token, route) => call(`/api/books${route}`, { token, method: 'GET' });
    const post = (token, route, json) => call(`/api/books${route}`, { token, json: json ?? {} });
    const del = (token, route) => call(`/api/books${route}`, { token, method: 'DELETE' });

    // ---- T1: catalogo y lector ----
    const catalog = await get(undefined, '/catalog');
    const list = catalog.body;
    L.check('L-2 catálogo sin sesión: ≥ 6 libros con título, autor, nivel y capítulos', catalog.status === 200 && Array.isArray(list) && list.length >= 6
      && list.every((x) => x.title && x.author && ['A2', 'B1', 'B2'].includes(x.level) && x.chapter_count > 0 && x.progress === null), `${catalog.status} ${list.length}`);
    L.check('L-2 hay graduados A2, B1 y B2', ['A2', 'B1', 'B2'].every((lv) => list.some((x) => x.level === lv)));
    const book = list.find((x) => x.chapter_count >= 3) || list[0];
    const sheet = await get(undefined, `/${book.id}`);
    L.check('L-3/L-10 ficha sin sesión: capítulos sin cuerpo', sheet.status === 200 && sheet.body.chapters.length === book.chapter_count && sheet.body.chapters.every((ch) => ch.title && !('body' in ch)) && sheet.body.deck === null && sheet.body.progress === null);
    const noSession = await get(undefined, `/${book.id}/chapters/0`);
    L.check('L-10 leer un capítulo sin sesión pide entrar', noSession.status === 401);
    const ch0 = await get(a.token, `/${book.id}/chapters/0`);
    L.check('L-4 capítulo con sesión trae título y cuerpo', ch0.status === 200 && ch0.body.body.length > 200 && ch0.body.title && ch0.body.chapter_count === book.chapter_count);
    const far = await get(a.token, `/${book.id}/chapters/999`);
    L.check('L-4 capítulo inexistente → 404', far.status === 404);
    const prog = await post(a.token, `/${book.id}/progress`, { chapter_idx: 2, position: 0.4 });
    const sheet2 = await get(a.token, `/${book.id}`), cat2 = await get(a.token, '/catalog');
    L.check('L-4 el progreso se guarda y vuelve en ficha y catálogo', prog.status === 200 && sheet2.body.progress.chapter_idx === 2 && sheet2.body.progress.position === 0.4
      && cat2.body.find((x) => x.id === book.id).progress.chapter_idx === 2);
    const otherProg = await get(b.token, `/${book.id}`);
    L.check('L-4 el progreso es de cada usuario', otherProg.body.progress === null);
    const badIdx = await post(a.token, `/${book.id}/progress`, { chapter_idx: book.chapter_count, position: 0.1 });
    const badPos = await post(a.token, `/${book.id}/progress`, { chapter_idx: 0, position: 1.5 });
    const badInt = await post(a.token, `/${book.id}/progress`, { chapter_idx: 0.5, position: 0.1 });
    L.check('L-4 progreso fuera de rango → 400', badIdx.status === 400 && badPos.status === 400 && badInt.status === 400);
    const mine1 = await get(a.token, '/mine');
    L.check('L-1 «Mis libros»: leyendo con progreso', mine1.status === 200 && mine1.body.reading.some((x) => x.id === book.id && x.progress.chapter_idx === 2) && mine1.body.uploaded.length === 0 && mine1.body.library.length === 0);

    // ---- L-5: mazo por libro ----
    const deckA = (await call('/api/data/decks', { token: a.token, json: { title: 'Mazo A' } })).body;
    const deckB = (await call('/api/data/decks', { token: b.token, json: { title: 'Mazo B' } })).body;
    const foreign = await post(a.token, `/${book.id}/deck`, { deck_id: deckB.id });
    const own = await post(a.token, `/${book.id}/deck`, { deck_id: deckA.id });
    const withDeck = await get(a.token, `/${book.id}`);
    L.check('L-5 elegir mazo: ajeno 404, propio 200 y la ficha lo recuerda', foreign.status === 404 && own.status === 200 && withDeck.body.deck?.id === deckA.id && withDeck.body.deck.title === 'Mazo A');
    const bNoDeck = await get(b.token, `/${book.id}`);
    L.check('L-5 la elección es por usuario', bNoDeck.body.deck === null);
    await call(`/api/data/decks/${deckA.id}`, { token: a.token, method: 'DELETE' });
    const afterDelete = await get(a.token, `/${book.id}`);
    L.check('L-5 si borra el mazo, vuelve a preguntar', afterDelete.body.deck === null);

    // ---- Permisos y admin ----
    const meA = await get(a.token, '/me'), meAdmin = await get(admin.token, '/me');
    L.check('admin: ADMIN_EMAILS sin importar mayúsculas ni espacios', meA.body.is_admin === false && meAdmin.body.is_admin === true && meA.body.own_limit === 20, JSON.stringify(meAdmin.body));
    const bk = (owner, status) => {
      const id = randomUUID(); bookIds.push(id);
      sql("INSERT INTO books (id, owner_id, origin, status, title, chapter_count, char_count) VALUES (?, ?, 'user', ?, ?, 1, 20)", [id, owner, status, `Permisos ${status}`]);
      sql('INSERT INTO book_chapters (book_id, idx, title, body, char_count) VALUES (?, 0, ?, ?, 4)', [id, 'Uno', 'Hola']);
      return id;
    };
    const priv = bk(a.id, 'private'), pend = bk(a.id, 'pending_review');
    const reads = async (token, id) => [(await get(token, `/${id}`)).status, (await get(token, `/${id}/chapters/0`)).status];
    L.check('permisos: privado → dueño sí, otro y admin no', JSON.stringify([await reads(a.token, priv), await reads(b.token, priv), await reads(admin.token, priv)]) === JSON.stringify([[200, 200], [404, 404], [404, 404]]));
    L.check('permisos: en revisión → dueño y admin sí, otro no', JSON.stringify([await reads(a.token, pend), await reads(admin.token, pend), await reads(b.token, pend)]) === JSON.stringify([[200, 200], [200, 200], [404, 404]]));
    const publicPriv = await get(undefined, `/${priv}`);
    L.check('permisos: sin sesión no ve libros ajenos', publicPriv.status === 404);

    // ---- T2: subir y borrar ----
    const up = await upload(a.token);
    bookIds.push(up.body.id);
    const mine2 = await get(a.token, '/mine');
    const uploaded = mine2.body.uploaded.find((x) => x.id === up.body.id);
    L.check('L-6 subir: queda en «Mis libros» privado, partido en capítulos', up.status === 200 && uploaded?.status === 'private' && uploaded.chapter_count === 3 && uploaded.origin === 'user');
    const upCh = await get(a.token, `/${up.body.id}/chapters/2`);
    L.check('L-6 sus capítulos se leen', upCh.status === 200 && upCh.body.body.startsWith('Capítulo 3.'));
    const bSees = await get(b.token, `/${up.body.id}`);
    const catAfter = await get(b.token, '/catalog');
    L.check('L-6 otro usuario no lo ve (ni en el catálogo)', bSees.status === 404 && !catAfter.body.some((x) => x.id === up.body.id));

    // ---- Portadas con imagen ----
    const jpg = fs.readFileSync('data/books/covers/the-lost-key.jpg');
    const withCover = await upload(a.token, { title: 'Con portada', cover_image: jpg.toString('base64') });
    bookIds.push(withCover.body.id);
    const coverRes = await fetch(`${base}/api/books/${withCover.body.id}/cover`);
    const coverBytes = Buffer.from(await coverRes.arrayBuffer());
    const coverBook = await get(a.token, `/${withCover.body.id}`);
    L.check('portada: subir con imagen → has_cover y la imagen se sirve sin sesión', withCover.status === 200 && coverBook.body.has_cover === true && coverRes.status === 200
      && coverRes.headers.get('content-type') === 'image/jpeg' && coverBytes.equals(jpg));
    const badCover = await upload(a.token, { title: 'Portada rota', cover_image: 'esto no es una imagen' });
    bookIds.push(badCover.body.id);
    const badCoverGet = await fetch(`${base}/api/books/${badCover.body.id}/cover`);
    L.check('portada: una imagen inválida se ignora y el libro se crea igual', badCover.status === 200 && (await get(a.token, `/${badCover.body.id}`)).body.has_cover === false && badCoverGet.status === 404);
    const hugeCover = await upload(a.token, { title: 'Portada enorme', cover_image: '/9j/' + 'A'.repeat(160000) });
    bookIds.push(hugeCover.body.id);
    L.check('portada: una imagen de más de 150.000 caracteres se ignora', hugeCover.status === 200 && (await get(a.token, `/${hugeCover.body.id}`)).body.has_cover === false);
    const defaults = fs.readdirSync('data/books/covers').filter((f) => f.endsWith('.jpg')).map((f) => 'default-' + f.replace('.jpg', ''));
    const catCovers = await get(undefined, '/catalog');
    L.check('portada: los libros por defecto con imagen la anuncian y la sirven', defaults.length >= 3 && defaults.every((id) => catCovers.body.find((x) => x.id === id)?.has_cover === true)
      && (await fetch(`${base}/api/books/${defaults[0]}/cover`)).status === 200);
    const delCover = await call(`/api/books/${withCover.body.id}`, { method: 'DELETE', token: a.token });
    L.check('portada: al borrar el libro se borra su imagen', delCover.status === 200 && sql('SELECT count(*) FROM book_covers WHERE book_id = ?', [withCover.body.id])[0][0] === 0);
    const noChapters = await upload(a.token, { chapters: [] }), longChapter = await upload(a.token, { chapters: [{ title: 'x', body: 'y'.repeat(20001) }] });
    const noTitle = await upload(a.token, { title: '  ' }), badFormat = await upload(a.token, { source_format: 'doc' }), badLevel = await upload(a.token, { level: 'C1' });
    L.check('L-7 cuerpo inválido → 400', [noChapters, longChapter, noTitle, badFormat, badLevel].every((r) => r.status === 400), [noChapters, longChapter, noTitle, badFormat, badLevel].map((r) => r.status).join());
    const big = await upload(a.token, { chapters: Array.from({ length: 26 }, (_, i) => ({ title: `c${i}`, body: 'z'.repeat(19999) })) });
    L.check('L-7 libro de más de 500.000 caracteres → 413 too_long', big.status === 413 && big.body.error === 'too_long', JSON.stringify(big.body));
    const huge = await call('/api/books', { token: a.token, json: { title: 'x', source_format: 'txt', chapters: [{ title: 'x', body: 'h'.repeat(1_300_000) }] } });
    L.check('L-7 cuerpo de más de 1,2 MB → 413 too_large', huge.status === 413 && huge.body.error === 'too_large');
    const anon = await upload(undefined);
    L.check('L-10 subir sin sesión → 401', anon.status === 401);
    const limited = await user();
    for (let i = 0; i < 20; i++) sql("INSERT INTO books (id, owner_id, origin, status, title, chapter_count, char_count) VALUES (?, ?, 'user', 'private', 'x', 1, 1)", [randomUUID(), limited.id]);
    const over = await upload(limited.token);
    L.check('L-7 el libro 21 → 409 book_limit', over.status === 409 && over.body.error === 'book_limit');
    const delForeign = await del(b.token, `/${up.body.id}`), delDefault = await del(a.token, `/${book.id}`), delOwn = await del(a.token, `/${up.body.id}`);
    const chapterRows = sql('SELECT count(*) FROM book_chapters WHERE book_id = ?', [up.body.id]);
    L.check('borrar: ajeno y por defecto 404, propio 200 y se llevan sus capítulos', delForeign.status === 404 && delDefault.status === 404 && delOwn.status === 200 && chapterRows[0][0] === 0);

    // ---- T3: compartir, revisión, comunidad ----
    const shared = await upload(a.token, { title: 'Para compartir' });
    bookIds.push(shared.body.id);
    const sid = shared.body.id;
    const noRights = await post(a.token, `/${sid}/share`, {}), falseRights = await post(a.token, `/${sid}/share`, { rights_declared: 'yes' });
    const foreignShare = await post(b.token, `/${sid}/share`, { rights_declared: true });
    L.check('L-8 compartir sin declarar derechos → 400; libro ajeno → 404', noRights.status === 400 && noRights.body.error === 'rights_required' && falseRights.status === 400 && foreignShare.status === 404);
    const share = await post(a.token, `/${sid}/share`, { rights_declared: true });
    const comm1 = await get(undefined, '/community');
    const bSeesPending = await get(b.token, `/${sid}`);
    const twice = await post(a.token, `/${sid}/share`, { rights_declared: true });
    L.check('L-8 compartir deja el libro «En revisión»: no está en Comunidad y otro no lo lee', share.status === 200 && share.body.status === 'pending_review' && !comm1.body.some((x) => x.id === sid) && bSeesPending.status === 404 && twice.status === 409);
    const sheetOwner = await get(a.token, `/${sid}`);
    L.check('L-8 la ficha del dueño dice que declaró derechos', sheetOwner.body.rights_declared === true && sheetOwner.body.status === 'pending_review' && sheetOwner.body.is_owner === true);
    const notAdmin = await get(b.token, '/review'), notAdminDecide = await post(b.token, `/${sid}/review`, { decision: 'approve' }), anonReview = await get(undefined, '/review');
    L.check('L-8 «Por revisar» solo para el administrador (403) y con sesión (401)', notAdmin.status === 403 && notAdminDecide.status === 403 && anonReview.status === 401);
    const queue = await get(admin.token, '/review');
    const entry = queue.body.find((x) => x.id === sid);
    L.check('L-8 el administrador ve la cola con dueño y derechos declarados', queue.status === 200 && !!entry && entry.rights_declared_at && entry.owner.email === a.email && Array.isArray(entry.reports));
    const adminRead = await get(admin.token, `/${sid}/chapters/0`);
    L.check('L-8 el administrador puede leerlo para revisarlo', adminRead.status === 200);
    const badDecision = await post(admin.token, `/${sid}/review`, { decision: 'maybe' });
    const reject = await post(admin.token, `/${sid}/review`, { decision: 'reject', note: 'Falta la fuente' });
    const afterReject = await get(a.token, `/${sid}`);
    const rejectedAgain = await post(admin.token, `/${sid}/review`, { decision: 'approve' });
    L.check('L-8 rechazar: el dueño ve el motivo y no se puede decidir dos veces', badDecision.status === 400 && reject.body.status === 'rejected' && afterReject.body.status === 'rejected' && afterReject.body.review_note === 'Falta la fuente' && rejectedAgain.status === 409);
    const reshare = await post(a.token, `/${sid}/share`, { rights_declared: true });
    const approve = await post(admin.token, `/${sid}/review`, { decision: 'approve' });
    const comm2 = await get(undefined, '/community');
    const inComm = comm2.body.find((x) => x.id === sid);
    const bReads = await get(b.token, `/${sid}/chapters/0`);
    L.check('L-8 aprobar: aparece en Comunidad con su dueño y otro usuario lo lee', reshare.status === 200 && approve.body.status === 'approved' && !!inComm && inComm.owner.full_name && inComm.liked === false && bReads.status === 200);

    // L-9: me gusta, biblioteca, reporte
    const like1 = await post(b.token, `/${sid}/like`), after1 = await get(b.token, `/${sid}`);
    const like2 = await post(b.token, `/${sid}/like`), after2 = await get(b.token, `/${sid}`);
    L.check('L-9 «Me gusta» alterna y el contador vuelve a 0', like1.body.liked === true && after1.body.likes_count === 1 && after1.body.liked === true && like2.body.liked === false && after2.body.likes_count === 0);
    const likeDefault = await post(b.token, `/${book.id}/like`), likeAnon = await post(undefined, `/${sid}/like`);
    L.check('L-9/L-10 no se da me gusta a libros por defecto; sin sesión 401', likeDefault.status === 404 && likeAnon.status === 401);
    const add1 = await post(b.token, `/${sid}/library`), add2 = await post(b.token, `/${sid}/library`);
    const afterAdd = await get(b.token, `/${sid}`), mineB = await get(b.token, '/mine');
    L.check('L-9 agregar a la biblioteca: una sola vez cuenta y aparece en Mis libros', add1.status === 200 && add2.status === 200 && afterAdd.body.adds_count === 1 && afterAdd.body.in_library === true && mineB.body.library.some((x) => x.id === sid && x.available === true));
    const addOwn = await post(a.token, `/${sid}/library`);
    L.check('L-9 el dueño no se agrega su propio libro', addOwn.status === 404);
    const rm = await del(b.token, `/${sid}/library`), afterRm = await get(b.token, `/${sid}`);
    L.check('L-9 quitar de la biblioteca resta', rm.body.in_library === false && afterRm.body.adds_count === 0 && afterRm.body.in_library === false);
    const badReason = await post(b.token, `/${sid}/report`, { reason: 'spam' }), reportAnon = await post(undefined, `/${sid}/report`, { reason: 'rights' }), reportOwn = await post(a.token, `/${sid}/report`, { reason: 'rights' });
    L.check('L-9 reportar: motivo inválido 400, sin sesión 401, el dueño no', badReason.status === 400 && reportAnon.status === 401 && reportOwn.status === 404);
    const report = await post(b.token, `/${sid}/report`, { reason: 'rights', note: 'No es de dominio público' });
    const again = await post(b.token, `/${sid}/report`, { reason: 'rights' });
    const comm3 = await get(undefined, '/community'), bHidden = await get(b.token, `/${sid}`), cHidden = await get(undefined, `/${sid}`), ownerStill = await get(a.token, `/${sid}`);
    L.check('L-9 un libro reportado deja de verse (comunidad y lectura) pero el dueño lo conserva', report.body.reported === true && again.status === 200 && !comm3.body.some((x) => x.id === sid) && bHidden.status === 404 && cHidden.status === 404 && ownerStill.status === 200 && ownerStill.body.status === 'hidden_by_report');
    const reports = sql('SELECT count(*) FROM book_reports WHERE book_id = ?', [sid]);
    const queue2 = await get(admin.token, '/review'), entry2 = queue2.body.find((x) => x.id === sid);
    L.check('L-9 el reporte llega a «Por revisar» (sin duplicar)', reports[0][0] === 1 && entry2?.reports.length === 1 && entry2.reports[0].reason === 'rights');
    const reapprove = await post(admin.token, `/${sid}/review`, { decision: 'approve' });
    const comm4 = await get(undefined, '/community'), unresolved = sql('SELECT count(*) FROM book_reports WHERE book_id = ? AND resolved_at IS NULL', [sid]);
    L.check('L-9 aprobar de nuevo lo devuelve a Comunidad y cierra el reporte', reapprove.body.status === 'approved' && comm4.body.some((x) => x.id === sid) && unresolved[0][0] === 0);
    const unshare = await post(a.token, `/${sid}/unshare`), comm5 = await get(undefined, '/community'), unshareAgain = await post(a.token, `/${sid}/unshare`);
    L.check('dejar de compartir lo devuelve a privado', unshare.body.status === 'private' && !comm5.body.some((x) => x.id === sid) && unshareAgain.status === 409);
    const commAnon = await get(undefined, '/community?limit=1&page=1');
    L.check('L-10 Comunidad se ve sin sesión', commAnon.status === 200 && Array.isArray(commAnon.body));
  } finally {
    for (const id of bookIds) sql('DELETE FROM books WHERE id = ?', [id]);
    sql("DELETE FROM books WHERE owner_id IN (SELECT id FROM \"user\" WHERE email LIKE 'books-%@flashcardia.test')");
    for (const id of ids) { try { sql('DELETE FROM "user" WHERE id = ?', [id]); } catch { /* no importa */ } }
    if (child) child.kill();
  }
}
main().then(() => process.exit(L.summary()), (e) => { console.error(e); process.exit(1); });
