// Guion de punta a punta con el cliente oficial de MCP: descubrimiento + registro + PKCE + ingreso + consentimiento.
// Uso:  MCP_E2E_A_EMAIL=… MCP_E2E_A_PASSWORD=… MCP_E2E_B_EMAIL=… MCP_E2E_B_PASSWORD=… node scripts/mcp-e2e.mjs [base_url]
// base_url (por defecto http://localhost:3057) o variable MCP_E2E_BASE. Las cuentas deben existir; no se imprime ninguna contraseña.
import { Client, StreamableHTTPClientTransport, UnauthorizedError } from '@modelcontextprotocol/client';

const BASE = (process.argv[2] || process.env.MCP_E2E_BASE || 'http://localhost:3057').replace(/\/$/, '');
const need = (k) => { if (!process.env[k]) { console.error(`Falta la variable ${k}`); process.exit(2); } return process.env[k]; };
const A = { email: need('MCP_E2E_A_EMAIL'), password: need('MCP_E2E_A_PASSWORD') };
const B = { email: need('MCP_E2E_B_EMAIL'), password: need('MCP_E2E_B_PASSWORD') };
const rows = [];
const check = (name, pass, extra = '') => { rows.push({ name, pass }); console.log(`${pass ? 'OK  ' : 'FAIL'} ${name}${extra && !pass ? ' -> ' + extra : ''}`); };

// "Navegador": sigue la URL de autorización, ingresa con correo y contraseña y acepta el consentimiento.
async function browserLogin(authUrl, creds, redirect) {
  const jar = {};
  const take = (r) => { for (const c of r.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar[kv.slice(0, i)] = kv.slice(i + 1); } };
  const cookie = () => Object.entries(jar).map(([k, v]) => `${k}=${v}`).join('; ');
  const get = async (u) => { const r = await fetch(new URL(u, BASE), { redirect: 'manual', headers: { cookie: cookie() } }); take(r);
    if (r.status === 200 && (r.headers.get('content-type') || '').includes('json')) { const b = await r.clone().json().catch(() => ({})); if (b.url) return b.url; }
    return r.headers.get('location') || ''; };
  let loc = await get(authUrl);
  if (!loc.includes('/conectar/ingresar')) throw new Error('no llegó a la pantalla de ingreso');
  const si = await fetch(`${BASE}/api/auth/sign-in/email`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: BASE }, body: JSON.stringify({ ...creds, oauth_query: new URL(loc, BASE).search.slice(1) }) });
  take(si);
  const sib = await si.json().catch(() => ({}));
  if (!sib.url) throw new Error(`ingreso rechazado (${si.status})`);
  loc = sib.url;
  for (let i = 0; i < 5 && !loc.startsWith(redirect) && !loc.includes('/conectar/permitir'); i++) loc = await get(loc);
  if (loc.includes('/conectar/permitir')) {
    const cr = await fetch(`${BASE}/api/auth/oauth2/consent`, { method: 'POST', headers: { 'Content-Type': 'application/json', cookie: cookie(), Origin: BASE }, body: JSON.stringify({ accept: true, oauth_query: new URL(loc, BASE).search.slice(1) }) });
    loc = (await cr.json().catch(() => ({}))).url || '';
  }
  if (!loc.startsWith(redirect)) throw new Error('no volvió con código');
  return new URL(loc).searchParams;
}

async function connect(creds) {
  const redirect = 'http://127.0.0.1:9/cb';
  let info, tokens, verifier, callback;
  const provider = {
    get redirectUrl() { return redirect; },
    get clientMetadata() { return { client_name: 'mcp-e2e', redirect_uris: [redirect], grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none', application_type: 'native', scope: 'openid profile email offline_access flashcardia' }; },
    clientInformation: () => info, saveClientInformation: (i) => { info = i; },
    tokens: () => tokens, saveTokens: (t) => { tokens = t; },
    saveCodeVerifier: (v) => { verifier = v; }, codeVerifier: () => verifier,
    redirectToAuthorization: async (url) => { callback = await browserLogin(url, creds, redirect); },
    sdkLogger: {},
  };
  const mk = () => new StreamableHTTPClientTransport(new URL(`${BASE}/mcp`), { authProvider: provider });
  let transport = mk(), client = new Client({ name: 'mcp-e2e', version: '1.0.0' });
  try { await client.connect(transport); }
  catch (e) {
    if (!(e instanceof UnauthorizedError) || !callback) throw e;
    await transport.finishAuth(callback);
    transport = mk(); client = new Client({ name: 'mcp-e2e', version: '1.0.0' });
    await client.connect(transport);
  }
  return client;
}
const call = async (c, name, args) => { try { const r = await c.callTool({ name, arguments: args }); return { ok: !r.isError, data: r.structuredContent, text: r.content?.[0]?.text || '' }; } catch (e) { return { ok: false, text: String(e.message) }; } };

const tag = `e2e-${Date.now()}`;
const ca = await connect(A);
const cb = await connect(B);
const names = (await ca.listTools()).tools.map((t) => t.name).sort();
check('ingreso por OAuth con el cliente oficial (A y B)', true);
check('lista las 7 herramientas', names.length === 7, names.join(','));
const cd = await call(ca, 'create_deck', { title: tag, tags: ['e2e'], cards: [{ front_word: 'luggage', spanish_meaning: 'equipaje', examples: ['My luggage.'] }] });
check('A: create_deck', cd.ok && cd.data?.cards_added === 1, cd.text);
const deckId = cd.data?.deck_id;
const ac = await call(ca, 'add_cards', { deck_id: deckId, cards: [{ front_word: 'ticket' }, { front_word: 'luggage' }] });
check('A: add_cards (salta repetida)', ac.ok && ac.data.added.length === 1 && ac.data.skipped.length === 1, ac.text);
const gc = await call(ca, 'get_deck_cards', { deck_id: deckId });
const cardId = gc.data?.cards?.[0]?.id;
check('A: get_deck_cards', gc.ok && gc.data.cards.length === 2, gc.text);
const up = await call(ca, 'update_card_study_aids', { card_id: cardId, mnemonic: 'truco' });
check('A: update_card_study_aids', up.ok && up.data.mnemonic === 'truco', up.text);
const ld = await call(ca, 'list_decks', { limit: 100 });
check('A: list_decks incluye el mazo', ld.ok && ld.data.decks.some((d) => d.id === deckId), ld.text);
check('A: get_struggling_words', (await call(ca, 'get_struggling_words', {})).ok);
check('A: get_progress', (await call(ca, 'get_progress', {})).ok);
const bGet = await call(cb, 'get_deck_cards', { deck_id: deckId });
const bAdd = await call(cb, 'add_cards', { deck_id: deckId, cards: [{ front_word: 'robo' }] });
const bUp = await call(cb, 'update_card_study_aids', { card_id: cardId, mnemonic: 'robo' });
const bList = await call(cb, 'list_decks', { limit: 100 });
check('B no ve ni modifica lo de A', /deck_not_found/.test(bGet.text) && /deck_not_found/.test(bAdd.text) && /card_not_found/.test(bUp.text) && !bList.data?.decks?.some((d) => d.id === deckId));
const after = await call(ca, 'get_deck_cards', { deck_id: deckId });
check('lo de A quedó intacto tras los intentos de B', after.data?.cards?.length === 2 && after.data.cards.find((c) => c.id === cardId)?.mnemonic === 'truco');
console.log(`\nMazo de prueba creado: "${tag}" (id ${deckId}). Bórralo desde la app o borrando las cuentas de prueba.`);
const failed = rows.filter((r) => !r.pass).length;
console.log(`${rows.length - failed} OK, ${failed} fallos`);
await ca.close(); await cb.close();
process.exit(failed ? 1 : 0);
