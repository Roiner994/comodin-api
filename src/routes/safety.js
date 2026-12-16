import { Hono } from 'hono';
import { requireUser, requireAdmin } from '../middleware/requireUser.js';

// Reportar (T-2), bloquear (T-3) y revision de reportes por el administrador.
const routes = new Hono();
const REASONS = ['inappropriate', 'spam', 'harassment', 'rights', 'other'];
const bad = (c) => c.json({ error: 'bad_request' }, 400);
const missing = (c) => c.json({ error: 'not_found' }, 404);
const own = (c) => c.json({ error: 'own_content' }, 400);

routes.post('/community/report', requireUser, async (c) => {
  const body = await c.req.json().catch(() => null), db = c.env.DB, me = c.get('user').id;
  if (!body || !['deck', 'profile'].includes(body.target_type) || typeof body.target_id !== 'string' || !body.target_id
    || !REASONS.includes(body.reason) || (body.note != null && (typeof body.note !== 'string' || body.note.length > 300))) return bad(c);
  const note = (body.note ?? '').trim(), deck = body.target_type === 'deck';
  let owner;
  if (deck) {
    const row = await db.prepare('SELECT user_id FROM decks WHERE id = ? AND is_public = 1').bind(body.target_id).first();
    if (!row?.user_id) return missing(c);
    owner = row.user_id;
  } else {
    if (body.target_id === me) return own(c);
    owner = (await db.prepare('SELECT id FROM profiles WHERE id = ?').bind(body.target_id).first())?.id;
    if (!owner) return missing(c);
  }
  if (owner === me) return own(c);
  const col = deck ? 'deck_id' : 'profile_id';
  const now = new Date().toISOString();
  const existing = await db.prepare(`SELECT id FROM community_reports WHERE reporter_id = ? AND ${col} = ?`).bind(me, body.target_id).first();
  if (existing) await db.prepare('UPDATE community_reports SET reason = ?, note = ?, created_at = ?, reviewed_at = NULL, reviewed_by = NULL WHERE id = ?').bind(body.reason, note, now, existing.id).run();
  else await db.prepare(`INSERT INTO community_reports (id, reporter_id, target_type, ${col}, target_user_id, reason, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(crypto.randomUUID(), me, body.target_type, body.target_id, owner, body.reason, note, now).run();
  return c.json({ reported: true });
});

routes.get('/admin/reports', requireUser, requireAdmin, async (c) => {
  const status = c.req.query('status') || 'open';
  if (!['open', 'reviewed', 'all'].includes(status)) return bad(c);
  const where = status === 'open' ? 'WHERE r.reviewed_at IS NULL' : status === 'reviewed' ? 'WHERE r.reviewed_at IS NOT NULL' : '';
  const { results } = await c.env.DB.prepare(`SELECT r.*, d.title AS target_title FROM community_reports r LEFT JOIN decks d ON d.id = r.deck_id ${where} ORDER BY r.created_at DESC`).all();
  return c.json(results.map((r) => ({ id: r.id, target_type: r.target_type, target_id: r.deck_id ?? r.profile_id, target_title: r.target_title ?? null,
    target_user_id: r.target_user_id, reason: r.reason, note: r.note, reporter_id: r.reporter_id, created_at: r.created_at, reviewed_at: r.reviewed_at })));
});
routes.post('/admin/reports/:id/review', requireUser, requireAdmin, async (c) => {
  const r = await c.env.DB.prepare('UPDATE community_reports SET reviewed_at = ?, reviewed_by = ? WHERE id = ?').bind(new Date().toISOString(), c.get('user').id, c.req.param('id')).run();
  return r.meta.changes ? c.json({ reviewed: true }) : missing(c);
});

routes.post('/blocks', requireUser, async (c) => {
  const body = await c.req.json().catch(() => null), me = c.get('user').id;
  if (!body || typeof body.user_id !== 'string' || !body.user_id) return bad(c);
  if (body.user_id === me) return own(c);
  if (!await c.env.DB.prepare('SELECT id FROM "user" WHERE id = ?').bind(body.user_id).first()) return missing(c);
  await c.env.DB.prepare('INSERT OR IGNORE INTO user_blocks (blocker_id, blocked_id) VALUES (?, ?)').bind(me, body.user_id).run();
  return c.json({ blocked: true });
});
routes.delete('/blocks/:userId', requireUser, async (c) => {
  await c.env.DB.prepare('DELETE FROM user_blocks WHERE blocker_id = ? AND blocked_id = ?').bind(c.get('user').id, c.req.param('userId')).run();
  return c.json({ blocked: false });
});
routes.get('/blocks', requireUser, async (c) => {
  const { results } = await c.env.DB.prepare(`SELECT b.blocked_id, b.created_at, p.username, p.full_name, p.avatar_url FROM user_blocks b
    LEFT JOIN profiles p ON p.id = b.blocked_id WHERE b.blocker_id = ? ORDER BY b.created_at DESC, b.blocked_id`).bind(c.get('user').id).all();
  return c.json(results.map((r) => ({ user_id: r.blocked_id, username: r.username ?? null, full_name: r.full_name || r.username || null, avatar_url: r.avatar_url || null, blocked_at: r.created_at })));
});
export default routes;
