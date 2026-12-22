// Ingreso con Google en la pantalla del conector. No llama a Google: comprueba que la pantalla lo ofrece
// solo cuando está configurado y que el pedido de acceso viaja firmado hasta la dirección de Google.
const crypto = require('node:crypto');
const L = require('./test-lib.js');

const PORT_ON = 3061, PORT_OFF = 3062;
const b64u = (b) => b.toString('base64url');

async function signedLoginUrl(base) {
  const redirect = 'http://127.0.0.1:9/cb';
  const reg = await (await fetch(base + '/api/auth/oauth2/register', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ redirect_uris: [redirect], client_name: 'Prueba Google', application_type: 'native', token_endpoint_auth_method: 'none', grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'] }) })).json();
  const challenge = b64u(crypto.createHash('sha256').update(b64u(crypto.randomBytes(32))).digest());
  const q = new URLSearchParams({ response_type: 'code', client_id: reg.client_id, redirect_uri: redirect, scope: 'openid profile email offline_access comodin', state: 'abc', code_challenge: challenge, code_challenge_method: 'S256', resource: `${base}/mcp` });
  const r = await fetch(`${base}/api/auth/oauth2/authorize?${q}`, { redirect: 'manual' });
  let loc = r.headers.get('location') || '';
  if (!loc && (r.headers.get('content-type') || '').includes('json')) loc = (await r.json()).url || '';
  return new URL(loc, base);
}

(async () => {
  let on, off;
  try {
    on = await L.startApi(PORT_ON, { GOOGLE_CLIENT_ID: 'prueba.apps.googleusercontent.com', GOOGLE_CLIENT_SECRET: 'valor-de-prueba' }, { args: ['--inspector-port', '9361'], logFile: process.env.TEST_LOG });
    const base = `http://localhost:${PORT_ON}`;
    const login = await signedLoginUrl(base);
    L.check('G-1 el pedido de acceso sin sesión lleva a la pantalla de ingreso', login.pathname === '/conectar/ingresar' && login.search.includes('sig='), login.href.slice(0, 120));
    const html = await (await fetch(login.href)).text();
    L.check('G-2 con Google configurado la pantalla ofrece «Continuar con Google»', html.includes('id="gg"') && html.includes('Continuar con Google'));
    const here = login.pathname + login.search;
    const sr = await fetch(base + '/api/auth/sign-in/social', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json', Origin: base },
      body: JSON.stringify({ provider: 'google', callbackURL: here, errorCallbackURL: here, oauth_query: login.search.slice(1) }) });
    const sb = await sr.json().catch(() => ({}));
    let g; try { g = new URL(sb.url); } catch (_) {}
    L.check('G-3 el botón manda a Google con vuelta a la API', sr.status === 200 && g && g.host === 'accounts.google.com' && g.searchParams.get('redirect_uri') === `${base}/api/auth/callback/google` && g.searchParams.get('client_id') === 'prueba.apps.googleusercontent.com', `${sr.status} ${JSON.stringify(sb).slice(0, 160)}`);
    const bad = await fetch(base + '/api/auth/sign-in/social', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json', Origin: base },
      body: JSON.stringify({ provider: 'google', callbackURL: here, oauth_query: login.search.slice(1).replace(/sig=[^&]+/, 'sig=alterada') }) });
    L.check('G-4 un pedido de acceso alterado se rechaza', bad.status === 400, String(bad.status));

    // App nativa: ingreso por el navegador. Sin Origin (como en el teléfono), con expo-origin y vuelta a comodin://.
    const nr = await fetch(base + '/api/auth/sign-in/social', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json', 'expo-origin': 'comodin://' },
      body: JSON.stringify({ provider: 'google', callbackURL: 'comodin://auth-callback' }) });
    const nb = await nr.json().catch(() => ({}));
    const nsc = nr.headers.get('set-cookie') || '';
    L.check('G-6 la app nativa pide Google con vuelta a comodin:// y recibe la dirección de Google', nr.status === 200 && /accounts\.google\.com/.test(nb.url || ''), `${nr.status} ${JSON.stringify(nb).slice(0, 120)} ${nsc.slice(0, 80)}`);
    const proxy = await fetch(`${base}/api/auth/expo-authorization-proxy?authorizationURL=${encodeURIComponent(nb.url || '')}`, { redirect: 'manual' });
    L.check('G-7 el proxy del navegador lleva a Google', proxy.status >= 300 && proxy.status < 400 && /accounts\.google\.com/.test(proxy.headers.get('location') || ''), `${proxy.status} ${proxy.headers.get('location')}`);
    const evil = await fetch(base + '/api/auth/sign-in/social', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json', 'expo-origin': 'comodin://' },
      body: JSON.stringify({ provider: 'google', callbackURL: 'otraapp://auth-callback' }) });
    L.check('G-8 una vuelta a otro esquema se rechaza', evil.status === 403 || evil.status === 400, String(evil.status));

    off = await L.startApi(PORT_OFF, {}, { args: ['--inspector-port', '9362'] });
    const baseOff = `http://localhost:${PORT_OFF}`;
    const htmlOff = await (await fetch((await signedLoginUrl(baseOff)).href)).text();
    L.check('G-5 sin Google configurado la pantalla no muestra el botón', !htmlOff.includes('id="gg"') && htmlOff.includes('id="password"'));
    const sOff = await fetch(baseOff + '/api/auth/sign-in/social', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: baseOff }, body: JSON.stringify({ provider: 'google', callbackURL: '/' }) });
    L.check('G-5 sin Google configurado el ingreso con Google responde 404', sOff.status === 404, String(sOff.status));
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { on?.kill(); off?.kill(); }
  process.exitCode = L.summary() || process.exitCode;
})();
