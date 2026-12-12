// Ingreso OAuth sin navegador (DCR + PKCE + ingreso + consentimiento). Lo usa test-mcp.js.
const crypto = require('crypto');
const b64u = (b) => Buffer.from(b).toString('base64url');

function makeJar() {
  const jar = {};
  return {
    take(res) { for (const c of res.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar[kv.slice(0, i)] = kv.slice(i + 1); } },
    header() { return Object.entries(jar).map(([k, v]) => `${k}=${v}`).join('; '); },
  };
}

async function oauthLogin(base, { email, password, scope = 'openid profile email offline_access flashcardia', resource = `${base}/mcp`, redirect = 'http://127.0.0.1:9/cb' }) {
  const j = (path, init = {}) => fetch(base + path, { redirect: 'manual', ...init });
  const reg = await (await j('/api/auth/oauth2/register', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ redirect_uris: [redirect], client_name: 'Prueba MCP', application_type: 'native', token_endpoint_auth_method: 'none', grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], scope }) })).json();
  if (!reg.client_id) throw new Error('registro falló ' + JSON.stringify(reg));
  const verifier = b64u(crypto.randomBytes(32));
  const challenge = b64u(crypto.createHash('sha256').update(verifier).digest());
  const state = b64u(crypto.randomBytes(8));
  const authUrl = `/api/auth/oauth2/authorize?` + new URLSearchParams({ response_type: 'code', client_id: reg.client_id, redirect_uri: redirect, scope, state, code_challenge: challenge, code_challenge_method: 'S256', resource });
  const jar = makeJar();
  const get = async (url) => { const r = await fetch(url.startsWith('http') ? url : base + url, { redirect: 'manual', headers: { cookie: jar.header() } }); jar.take(r);
    // fetch de Node manda sec-fetch-mode: cors y el plugin responde JSON {redirect,url} en vez de 302.
    if (r.status === 200 && (r.headers.get('content-type') || '').includes('json')) { const b = await r.json().catch(() => ({})); if (b.url) return { status: 302, headers: new Headers({ location: b.url }) }; }
    return r; };
  let r = await get(authUrl);
  const loc1 = r.headers.get('location') || '';
  if (!loc1.includes('/conectar/ingresar')) throw new Error(`se esperaba ir al ingreso: ${r.status} ${loc1} `);
  const oauthQuery = new URL(loc1, base).search.slice(1);
  const si = await fetch(base + '/api/auth/sign-in/email', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json', Origin: base },
    body: JSON.stringify({ email, password, oauth_query: oauthQuery }) });
  jar.take(si);
  const sib = await si.json().catch(() => ({}));
  if (si.status !== 200 || !sib.url) throw new Error(`ingreso falló: ${si.status} ${JSON.stringify(sib).slice(0, 200)}`);
  let loc = sib.url;
  if (!loc.startsWith(redirect) && !loc.includes('/conectar/permitir')) { r = await get(loc); loc = r.headers.get('location') || ''; }
  let guard = 0;
  while (loc && !loc.startsWith(redirect) && !loc.includes('/conectar/permitir') && guard++ < 5) { r = await get(loc); loc = r.headers.get('location') || ''; }
  let code;
  if (loc.includes('/conectar/permitir')) {
    const cq = new URL(loc, base).search.slice(1);
    const cr = await fetch(base + '/api/auth/oauth2/consent', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json', cookie: jar.header(), Origin: base },
      body: JSON.stringify({ accept: true, oauth_query: cq }) });
    const cb = await cr.json().catch(() => ({}));
    if (!cb.url) throw new Error(`consentimiento falló: ${cr.status} ${JSON.stringify(cb).slice(0, 200)}`);
    code = new URL(cb.url).searchParams.get('code');
  } else if (loc.startsWith(redirect)) code = new URL(loc).searchParams.get('code');
  if (!code) throw new Error('sin code: ' + loc + ' ' + r.status + ' ' + sib.url.slice(0, 80));
  const token = (params) => fetch(base + '/api/auth/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: reg.client_id, ...params }) }).then(async (x) => ({ status: x.status, body: await x.json().catch(() => ({})) }));
  const tok = await token({ grant_type: 'authorization_code', code, redirect_uri: redirect, code_verifier: verifier, resource });
  return { clientId: reg.client_id, token: tok, refresh: (rt) => token({ grant_type: 'refresh_token', refresh_token: rt, resource }), cookie: jar.header() };
}
module.exports = { oauthLogin };
