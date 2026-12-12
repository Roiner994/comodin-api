// Otorga creditos de IA a un usuario por correo.
// Uso: node scripts/grant-credits.mjs --email x@y.com --amount 50 [--note "texto"] [--remote] [--apply] [--json]
//   Sin --apply es MODO PRUEBA: busca al usuario, muestra su saldo y el que quedaria, y NO escribe nada.
//   Sin --remote usa la base local (.wrangler/state); con --remote usa la D1 real via wrangler (cuenta de Roiner).
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const fail = (msg) => { console.error(`error: ${msg}`); process.exit(1); };

const email = (opt('email') || '').trim().toLowerCase();
const amount = Number(opt('amount'));
const note = (opt('note') || '').trim();
const remote = flag('remote'), apply = flag('apply'), asJson = flag('json');

if (!/^[^\s'"\;]+@[^\s'"\;]+\.[^\s'"\;]+$/.test(email) || email.length > 120) fail('--email invalido');
if (!Number.isInteger(amount) || amount < 1 || amount > 100000) fail('--amount debe ser un entero entre 1 y 100000');
if (note.length > 80 || /['"\;]/.test(note)) fail('--note: maximo 80 caracteres y sin comillas, barra ni punto y coma');
const q = (s) => `'${s.replace(/'/g, "''")}'`; // wrangler --command no admite parametros

const cwd = fileURLToPath(new URL('..', import.meta.url));
function d1(command) {
  const out = execFileSync('npx', ['--no-install', 'wrangler', 'd1', 'execute', 'flashcardia', remote ? '--remote' : '--local', '--json', '--command', command], {
    cwd, encoding: 'utf8', env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' }, stdio: ['ignore', 'pipe', 'pipe'],
  });
  return JSON.parse(out.slice(out.indexOf('[')));
}
const lookup = () => d1(`SELECT u.id AS id, COALESCE(c.balance, 0) AS balance FROM "user" u LEFT JOIN ai_credits c ON c.user_id = u.id WHERE lower(u.email) = ${q(email)}`).at(-1).results;

const found = lookup();
if (found.length !== 1) fail(`no hay un usuario con el correo ${email}`);
const before = found[0].balance;
const result = { email, amount, remote, applied: false, before, after: before + amount };

if (apply) {
  const e = q(email);
  d1(`INSERT INTO ai_credits (user_id, balance) SELECT id, ${amount} FROM "user" WHERE lower(email) = ${e}
    ON CONFLICT (user_id) DO UPDATE SET balance = balance + excluded.balance, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now');
    INSERT INTO ai_credit_ledger (id, user_id, delta, reason, note) SELECT lower(hex(randomblob(16))), id, ${amount}, 'grant', ${note ? q(note) : 'NULL'} FROM "user" WHERE lower(email) = ${e};`);
  result.applied = true;
  result.after = lookup()[0].balance;
}

if (asJson) console.log(JSON.stringify(result));
else if (apply) console.log(`Listo (${remote ? 'remoto' : 'local'}): ${email} pasa de ${before} a ${result.after} creditos (+${amount}).`);
else console.log(`MODO PRUEBA (${remote ? 'remoto' : 'local'}, no se escribio nada): ${email} tiene ${before} y quedaria en ${before + amount} (+${amount}). Agrega --apply para otorgarlos.`);
