// Pantallas de ingreso y consentimiento del conector (HTML en cadena, sin dependencias).
const shell = (title, body, script) => `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${title}</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px;background:#0f1115;color:#e6e8eb;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
main{width:100%;max-width:380px;background:#171a21;border:1px solid #2a2f3a;border-radius:12px;padding:24px}
h1{font-size:20px;margin:0 0 4px}
p{margin:8px 0;color:#aab0bb}
label{display:block;margin:16px 0 4px;font-size:14px;color:#aab0bb}
input{width:100%;padding:10px 12px;border:1px solid #2a2f3a;border-radius:8px;background:#0f1115;color:#e6e8eb;font:inherit}
input:focus{outline:2px solid #e6e8eb;outline-offset:1px}
button{width:100%;margin-top:20px;padding:11px 12px;border:1px solid #e6e8eb;border-radius:8px;background:#e6e8eb;color:#0f1115;font:inherit;font-weight:600;cursor:pointer}
button.sec{background:transparent;color:#e6e8eb;border-color:#2a2f3a;margin-top:10px}
button:disabled{opacity:.6;cursor:default}
ul{margin:12px 0;padding-left:20px;color:#e6e8eb}
a{color:#e6e8eb}
.err{margin-top:12px;color:#ff8a8a;min-height:1.2em;font-size:14px}
.small{font-size:13px}
.or{text-align:center;margin:16px 0 0}
.or+button{margin-top:8px}
</style></head><body><main>${body}</main><script>${script}</script></body></html>`;

// `google`: solo se ofrece si la API tiene configurado el ingreso con Google (GOOGLE_CLIENT_ID).
export function loginPage(appOrigin, { google = false } = {}) {
  return shell('Ingresar a Flashcardia', `
<h1>Ingresar a Flashcardia</h1>
<p>Usa tu cuenta de Flashcardia para conectar tu asistente de IA.</p>
<form id="f">
<label for="email">Correo</label><input id="email" type="email" autocomplete="username" required>
<label for="password">Contraseña</label><input id="password" type="password" autocomplete="current-password" required>
<button id="go" type="submit">Ingresar</button>
<div class="err" id="err" role="alert"></div>
</form>${google ? `
<p class="small or">o</p>
<button id="gg" type="button" class="sec">Continuar con Google</button>` : ''}
<p class="small">¿No tienes cuenta? <a href="${appOrigin}">Créala en la app</a>.</p>`, `
const f=document.getElementById('f'),err=document.getElementById('err'),go=document.getElementById('go');
f.addEventListener('submit',async(e)=>{e.preventDefault();err.textContent='';go.disabled=true;
try{const r=await fetch('/api/auth/sign-in/email',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},
body:JSON.stringify({email:document.getElementById('email').value,password:document.getElementById('password').value,oauth_query:location.search.slice(1)})});
const j=await r.json().catch(()=>({}));
if(r.ok&&j.url){location.href=j.url;return}
err.textContent=r.status===401||r.status===400?'Correo o contraseña incorrectos':'No se pudo ingresar. Intenta de nuevo.';
}catch(x){err.textContent='No se pudo ingresar. Intenta de nuevo.'}go.disabled=false});
const gg=document.getElementById('gg');
if(gg)gg.addEventListener('click',async()=>{err.textContent='';gg.disabled=true;
try{const here=location.pathname+location.search;
const r=await fetch('/api/auth/sign-in/social',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},
body:JSON.stringify({provider:'google',callbackURL:here,errorCallbackURL:here,oauth_query:location.search.slice(1)})});
const j=await r.json().catch(()=>({}));
if(r.ok&&j.url){location.href=j.url;return}
err.textContent='No se pudo abrir Google. Intenta de nuevo.';
}catch(x){err.textContent='No se pudo abrir Google. Intenta de nuevo.'}gg.disabled=false});
if(new URLSearchParams(location.search).get('error'))err.textContent='No se pudo ingresar con Google. Intenta de nuevo.';`);
}

export function consentPage() {
  return shell('Permitir acceso a Flashcardia', `
<h1>Permitir acceso</h1>
<p><strong id="client">Una aplicación</strong> quiere conectarse a tu cuenta de Flashcardia.</p>
<p class="small">Volverá a: <strong id="host"></strong></p>
<p>Podrá:</p>
<ul><li>Ver tus mazos y progreso</li><li>Crear mazos y tarjetas</li><li>Editar ejemplos y trucos de memoria</li></ul>
<p class="small">No usa la IA de Flashcardia: la IA que uses con el conector escribe el contenido.</p>
<button id="ok">Permitir</button><button id="no" class="sec">Cancelar</button>
<div class="err" id="err" role="alert"></div>`, `
const q=new URLSearchParams(location.search),err=document.getElementById('err');
try{document.getElementById('host').textContent=new URL(q.get('redirect_uri')).host}catch(e){document.getElementById('host').textContent='(desconocido)'}
fetch('/api/auth/oauth2/public-client?client_id='+encodeURIComponent(q.get('client_id')||''),{credentials:'include'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.client_name)document.getElementById('client').textContent=j.client_name;else if(j&&j.name)document.getElementById('client').textContent=j.name}).catch(()=>{});
async function send(accept){document.getElementById('ok').disabled=document.getElementById('no').disabled=true;err.textContent='';
try{const r=await fetch('/api/auth/oauth2/consent',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({accept,oauth_query:location.search.slice(1)})});
const j=await r.json().catch(()=>({}));
if(j.url){location.href=j.url;return}
err.textContent='No se pudo completar. Vuelve a intentar desde tu asistente.'}catch(x){err.textContent='No se pudo completar. Vuelve a intentar desde tu asistente.'}
document.getElementById('ok').disabled=document.getElementById('no').disabled=false}
document.getElementById('ok').onclick=()=>send(true);document.getElementById('no').onclick=()=>send(false);`);
}
