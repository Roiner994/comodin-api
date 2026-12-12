import { Hono } from 'hono';
import { requireUser } from '../middleware/requireUser.js';
import { createUsageService } from '../services/usage.js';

const routes = new Hono();

// Contrato: { usage: {define|translate|capture|reading|pronunciation: {used, limit}}, credits, mcp_url }.
// E2: `credits` pasa a ser el saldo real.
routes.get('/ai/status', requireUser, async (c) => {
  try {
    const usage = await createUsageService(c.env.DB, c.env).today(c.get('user').id);
    return c.json({ usage, credits: 0, mcp_url: `${new URL(c.req.url).origin}/mcp` });
  } catch (e) {
    console.error('Error in /api/ai/status:', e.message);
    return c.json({ error: 'internal_error' }, 500);
  }
});

export default routes;
