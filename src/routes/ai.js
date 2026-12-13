import { Hono } from 'hono';
import { requireUser } from '../middleware/requireUser.js';
import { createUsageService } from '../services/usage.js';
import { createCreditsService } from '../services/credits.js';
import { readUserKey } from '../services/ai/userKey.js';
import { sendAiError } from '../services/ai/gateway.js';
import { prefillProgress } from '../services/ai/prefill.js';
import llmService from '../../api/services/llmService.js';

const routes = new Hono();

// Contrato: { usage: {define|translate|capture|reading|pronunciation: {used, limit}}, credits, mcp_url }.
routes.get('/ai/status', requireUser, async (c) => {
  try {
    const id = c.get('user').id;
    const [usage, credits] = await Promise.all([createUsageService(c.env.DB, c.env).today(id), createCreditsService(c.env.DB).balance(id)]);
    return c.json({ usage, credits, mcp_url: `${new URL(c.req.url).origin}/mcp` });
  } catch (e) {
    console.error('Error in /api/ai/status:', e.message);
    return c.json({ error: 'internal_error' }, 500);
  }
});

// Comprueba la clave propia (cabeceras X-AI-Provider y X-AI-Key) sin gastar tokens. Sin cabeceras: 400.
routes.post('/ai/check-key', requireUser, async (c) => {
  try {
    const userKey = readUserKey(c);
    if (!userKey) return c.json({ error: 'bad_request' }, 400);
    await llmService.checkKey(c.env, userKey);
    return c.json({ ok: true });
  } catch (e) { return sendAiError(c, e, '/api/ai/check-key'); }
});

// Avance de la precarga (A3-4): solo numeros, sin sesion.
routes.get('/ai/prefill', async (c) => {
  try { return c.json(await prefillProgress(c.env.DB)); } catch (e) {
    console.error('Error in /api/ai/prefill:', e.message);
    return c.json({ error: 'internal_error' }, 500);
  }
});

export default routes;
