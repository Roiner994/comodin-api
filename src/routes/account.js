import { Hono } from 'hono';
import { createAuth } from '../auth.js';

// Cuenta: estado, aceptacion de condiciones (T-4) y eliminacion (T-1).
export const TERMS_VERSION = '2026-12-16';
const RECENT_MS = 10 * 60 * 1000;
const routes = new Hono();

// Como requireUser, pero conserva la sesion (necesitamos createdAt para la "sesion reciente").
async function withSession(c, next) {
  if (!/^Bearer\s+\S+$/i.test(c.req.header('Authorization') || '')) return c.json({ error: 'unauthorized' }, 401);
  try {
    const data = await createAuth(c.env).api.getSession({ headers: c.req.raw.headers });
    if (!data?.user) return c.json({ error: 'unauthorized' }, 401);
    c.set('user', { id: data.user.id, email: data.user.email });
    c.set('session', data.session);
  } catch { return c.json({ error: 'unauthorized' }, 401); }
  await next();
}
routes.use('*', withSession);

const recent = (session) => Date.now() - new Date(session.createdAt).getTime() < RECENT_MS;
const termsOf = (row) => ({ current_version: TERMS_VERSION, accepted_version: row?.terms_version ?? null, accepted_at: row?.accepted_at ?? null, up_to_date: row?.terms_version === TERMS_VERSION });
const termsRow = (db, id) => db.prepare('SELECT terms_version, accepted_at FROM user_terms WHERE user_id = ?').bind(id).first();
const credential = async (c, id) => (await (await createAuth(c.env).$context).internalAdapter.findCredentialAccount(id)) || null;

routes.get('/', async (c) => {
  const user = c.get('user');
  const account = await credential(c, user.id);
  return c.json({ id: user.id, email: user.email, has_password: !!account?.password, recent_login: recent(c.get('session')), terms: termsOf(await termsRow(c.env.DB, user.id)) });
});

routes.put('/terms', async (c) => {
  const body = await c.req.json().catch(() => null);
  if (!body || typeof body.version !== 'string' || !/^[A-Za-z0-9._-]{1,32}$/.test(body.version)) return c.json({ error: 'bad_request' }, 400);
  const at = new Date().toISOString();
  await c.env.DB.prepare('INSERT INTO user_terms (user_id, terms_version, accepted_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET terms_version = excluded.terms_version, accepted_at = excluded.accepted_at')
    .bind(c.get('user').id, body.version, at).run();
  const { current_version, accepted_version, accepted_at, up_to_date } = termsOf({ terms_version: body.version, accepted_at: at });
  return c.json({ accepted_version, accepted_at, current_version, up_to_date });
});

async function deleteMedia(bucket, id) {
  let files = 0;
  for (const prefix of [`avatars/${id}/`, `cards/${id}/`]) {
    let cursor;
    do {
      const page = await bucket.list({ prefix, cursor, limit: 1000 });
      const keys = page.objects.map((o) => o.key);
      if (keys.length) { await bucket.delete(keys); files += keys.length; }
      cursor = page.truncated ? page.cursor : undefined;
    } while (cursor);
  }
  return files;
}

routes.post('/delete', async (c) => {
  const body = await c.req.json().catch(() => null);
  if (!body || body.confirm !== 'DELETE') return c.json({ error: 'confirmation_required' }, 400);
  const { id, email } = c.get('user'), db = c.env.DB;
  try {
    const account = await credential(c, id);
    if (account?.password) {
      if (typeof body.password !== 'string' || !body.password) return c.json({ error: 'password_required' }, 403);
      const ctx = await createAuth(c.env).$context;
      if (!await ctx.password.verify({ hash: account.password, password: body.password })) return c.json({ error: 'wrong_password' }, 403);
    } else if (!recent(c.get('session'))) return c.json({ error: 'recent_login_required' }, 403);

    const decks = (await db.prepare('SELECT count(*) AS n FROM decks WHERE user_id = ?').bind(id).first()).n;
    const cards = (await db.prepare('SELECT count(*) AS n FROM cards WHERE deck_id IN (SELECT id FROM decks WHERE user_id = ?)').bind(id).first()).n;
    const files = await deleteMedia(c.env.MEDIA, id);
    // Un solo batch atomico. Lo que cuelga de "user" cae en cascada; lo explicito no depende de ello.
    await db.batch([
      db.prepare('UPDATE decks SET likes_count = MAX(likes_count - 1, 0) WHERE id IN (SELECT deck_id FROM deck_likes WHERE user_id = ?1) AND user_id IS NOT ?1').bind(id),
      db.prepare('UPDATE books SET likes_count = MAX(likes_count - 1, 0) WHERE id IN (SELECT book_id FROM book_likes WHERE user_id = ?1) AND owner_id IS NOT ?1').bind(id),
      db.prepare('DELETE FROM community_reports WHERE reporter_id = ?1 OR target_user_id = ?1').bind(id),
      db.prepare('DELETE FROM user_blocks WHERE blocker_id = ?1 OR blocked_id = ?1').bind(id),
      db.prepare('DELETE FROM user_terms WHERE user_id = ?').bind(id),
      db.prepare('DELETE FROM verification WHERE value = ?1 OR identifier = ?2').bind(id, email),
      db.prepare('DELETE FROM "user" WHERE id = ?').bind(id),
    ]);
    return c.json({ deleted: true, summary: { decks, cards, files } });
  } catch (error) {
    console.error('account delete:', error.message);
    return c.json({ error: 'delete_failed' }, 500);
  }
});
export default routes;
