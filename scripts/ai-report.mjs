// Informe diario de pedidos de IA por proveedor y tipo (A2-5).
// Uso: node scripts/ai-report.mjs [--remote] [--days 7] [--json]
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const remote = args.includes('--remote');
const asJson = args.includes('--json');
const di = args.indexOf('--days');
const days = di >= 0 ? Math.max(1, parseInt(args[di + 1], 10) || 7) : 7;

// Neuronas aproximadas de Workers AI (precios por millon de tokens, developers.cloudflare.com/workers-ai/platform/pricing).
const NEURONS = { in: 26.668, out: 204.805 }; // neuronas por 1.000 tokens (llama-3.3-70b: 26.668 y 204.805 neuronas por 1.000 tokens, segun la doc: 26.668 y 204.805 por millon)

const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
const command = `SELECT day, provider, kind, ok, fail, tokens_in, tokens_out FROM ai_provider_daily WHERE day >= '${since}' ORDER BY day DESC, provider, kind`;
const d1 = (cmd) => JSON.parse((() => {
  const out = execFileSync('npx', ['--no-install', 'wrangler', 'd1', 'execute', 'flashcardia', remote ? '--remote' : '--local', '--json', '--command', cmd], {
    encoding: 'utf8', env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' }, stdio: ['ignore', 'pipe', 'pipe'],
  });
  return out.slice(out.indexOf('['));
})())[0].results;
// Avance de la precarga de palabras frecuentes (A3-4).
const pf = Object.fromEntries(d1('SELECT status, COUNT(*) AS n FROM ai_prefill_words GROUP BY status').map((r) => [r.status, r.n]));
const prefill = { done: pf.done || 0, pending: pf.pending || 0, failed: pf.failed || 0, skipped: pf.skipped || 0 };
const rows = d1(command).map((r) => ({
  ...r,
  neurons: r.provider === 'workers_ai' ? Math.round(r.tokens_in * NEURONS.in / 1000 + r.tokens_out * NEURONS.out / 1000) : null,
}));

if (asJson) console.log(JSON.stringify({ since, rows, prefill }));
else {
  console.log(`Desde ${since} (${remote ? 'remoto' : 'local'})`);
  console.log(['dia', 'proveedor', 'tipo', 'ok', 'fallas', 'tok_in', 'tok_out', 'neuronas~'].join('\t'));
  for (const r of rows) console.log([r.day, r.provider, r.kind, r.ok, r.fail, r.tokens_in, r.tokens_out, r.neurons ?? '-'].join('\t'));
  console.log(`Precarga de palabras: ${prefill.done} hechas, ${prefill.pending} pendientes, ${prefill.failed} fallidas, ${prefill.skipped} omitidas`);
}
