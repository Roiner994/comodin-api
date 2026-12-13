import { Hono } from 'hono';
import { createMcpHandler } from '@modelcontextprotocol/server';
import { requireMcpAuth } from '@better-auth/mcp';
import { createAuth } from '../auth.js';
import { mcpResource } from './auth-plugins.js';
import { buildServer } from './tools.js';
import { loginPage, consentPage } from './pages.js';

const mcpApp = new Hono();
const BASE_ORIGINS = ['https://claude.ai', 'https://claude.com', 'https://chatgpt.com'];
const MAX_BODY = 262144;

const appOrigins = (env) => (env.APP_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean);
const isLocal = (env) => /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(env.BETTER_AUTH_URL || '');
function originAllowed(env, origin) {
  if (BASE_ORIGINS.includes(origin) || appOrigins(env).includes(origin)) return true;
  return isLocal(env) && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}
const corsOpen = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS', 'Access-Control-Allow-Headers': '*' };
const page = (html) => new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' } });

mcpApp.on(['GET', 'HEAD', 'OPTIONS'], '/.well-known/*', async (c) => {
  if (c.req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsOpen });
  const res = await createAuth(c.env).handler(c.req.raw);
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(corsOpen)) out.headers.set(k, v);
  return out;
});

mcpApp.get('/conectar/ingresar', (c) => page(loginPage(appOrigins(c.env)[0] || '/', { google: Boolean(c.env.GOOGLE_CLIENT_ID) })));
mcpApp.get('/conectar/permitir', () => page(consentPage()));

async function countRequest(env, userId) {
  const windowStart = Math.floor(Date.now() / 60000);
  const row = await env.DB.prepare(`INSERT INTO mcp_rate (user_id, window_start, count) VALUES (?1, ?2, 1)
    ON CONFLICT(user_id) DO UPDATE SET count = CASE WHEN window_start = ?2 THEN count + 1 ELSE 1 END, window_start = ?2
    RETURNING count`).bind(userId, windowStart).first();
  return row.count;
}

mcpApp.all('/mcp', async (c) => {
  const env = c.env, req = c.req.raw;
  const origin = req.headers.get('Origin');
  if (origin && !originAllowed(env, origin)) return c.json({ error: 'origin_not_allowed' }, 403);
  if (Number(req.headers.get('Content-Length') || 0) > MAX_BODY) return c.json({ error: 'payload_too_large' }, 413);
  const guarded = requireMcpAuth(createAuth(env), async (request, claims) => {
    const userId = claims.sub;
    if (!userId) return c.json({ error: 'invalid_token' }, 401);
    const limit = Number(env.MCP_RATE_LIMIT) || 60;
    if (await countRequest(env, userId) > limit) {
      return new Response(JSON.stringify({ error: 'rate_limited' }), { status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': String(60 - Math.floor((Date.now() / 1000) % 60)) } });
    }
    return createMcpHandler(() => buildServer(env.DB, userId)).fetch(request);
  }, { resource: mcpResource(env), requiredScopes: ['flashcardia'] });
  return guarded(req);
});

export default mcpApp;
