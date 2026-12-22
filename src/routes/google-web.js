import { Hono } from 'hono';
import { createAuth } from '../auth.js';

// Ingreso con Google desde la web de la app (otro sitio que la API, en workers.dev).
// Las cookies de estado y de sesión de Better Auth no viajan entre sitios desde un fetch,
// así que el flujo corre en navegación de primer nivel sobre la API:
//   /api/google/start  → fija la cookie de estado y redirige a Google
//   (Google → /api/auth/callback/google → /api/google/done con la cookie de sesión)
//   /api/google/done   → devuelve el token a la web en el fragmento (#token=…), que no llega a ningún servidor.
const google = new Hono();
const origins = (env) => (env.APP_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean);
const safeTo = (env, to) => { try { const u = new URL(to); return origins(env).includes(u.origin) ? u.toString() : null; } catch { return null; } };

google.get('/start', async (c) => {
  const to = safeTo(c.env, c.req.query('to') || '');
  if (!to || !c.env.GOOGLE_CLIENT_ID) return c.text('No disponible', 400);
  const done = `${c.env.BETTER_AUTH_URL}/api/google/done?to=${encodeURIComponent(to)}`;
  const res = await createAuth(c.env).api.signInSocial({ body: { provider: 'google', callbackURL: done, errorCallbackURL: `${done}&error=1` }, headers: c.req.raw.headers, asResponse: true });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.url) return c.redirect(`${to}#error=google`);
  const out = new Response(null, { status: 302, headers: { Location: data.url, 'Cache-Control': 'no-store' } });
  for (const cookie of res.headers.getSetCookie()) out.headers.append('Set-Cookie', cookie);
  return out;
});

google.get('/done', async (c) => {
  const to = safeTo(c.env, c.req.query('to') || '');
  if (!to) return c.text('Destino no permitido', 400);
  if (c.req.query('error')) return c.redirect(`${to}#error=google`);
  const m = (c.req.header('cookie') || '').match(/(?:__Secure-)?better-auth\.session_token=([^;]+)/);
  if (!m) return c.redirect(`${to}#error=google`);
  return new Response(null, { status: 302, headers: { Location: `${to}#token=${encodeURIComponent(decodeURIComponent(m[1]))}`, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
});

export default google;
