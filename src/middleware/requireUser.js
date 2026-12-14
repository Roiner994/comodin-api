import { createAuth } from '../auth.js';

export async function requireUser(c, next) {
  if (!/^Bearer\s+\S+$/i.test(c.req.header('Authorization') || '')) return c.json({ error: 'unauthorized' }, 401);
  try {
    const session = await createAuth(c.env).api.getSession({ headers: c.req.raw.headers });
    if (!session?.user) return c.json({ error: 'unauthorized' }, 401);
    c.set('user', { id: session.user.id, email: session.user.email });
  } catch {
    return c.json({ error: 'unauthorized' }, 401);
  }
  await next();
}

// Sesion opcional: sin cabecera Authorization no consulta nada; con una sesion valida pone `user`.
export async function optionalUser(c, next) {
  if (/^Bearer\s+\S+$/i.test(c.req.header('Authorization') || '')) {
    try {
      const session = await createAuth(c.env).api.getSession({ headers: c.req.raw.headers });
      if (session?.user) c.set('user', { id: session.user.id, email: session.user.email });
    } catch { /* se trata como anonimo */ }
  }
  await next();
}

// Administracion: correos de la variable ADMIN_EMAILS (separados por coma, sin distinguir mayusculas).
export const isAdmin = (env, email) => (env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean).includes(String(email || '').toLowerCase());
// Siempre despues de requireUser.
export async function requireAdmin(c, next) {
  if (!isAdmin(c.env, c.get('user')?.email)) return c.json({ error: 'forbidden' }, 403);
  await next();
}
