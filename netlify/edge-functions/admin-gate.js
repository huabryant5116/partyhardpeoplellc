/**
 * Netlify Edge Function: server-side login gate for the Owner Portal.
 *
 * - /admin, /admin.html  -> served only with a valid signed session cookie,
 *                           otherwise a login page is returned instead.
 * - POST /admin-login    -> checks the password against the ADMIN_PASSWORD
 *                           environment variable and sets the session cookie.
 * - /admin-logout        -> clears the session cookie.
 *
 * Setup (Netlify dashboard > Site configuration > Environment variables):
 *   ADMIN_PASSWORD        required. A long password only you know.
 *   ADMIN_SESSION_SECRET  recommended. A long random string used to sign
 *                         session cookies. Changing it logs everyone out.
 * If ADMIN_PASSWORD is not set the portal stays locked (fails closed).
 */

const COOKIE = 'php_admin_session';
const SESSION_SECONDS = 12 * 60 * 60; // 12 hours
const enc = new TextEncoder();

function getEnv(name) {
  try {
    if (typeof Netlify !== 'undefined' && Netlify.env) return Netlify.env.get(name);
  } catch (_) { /* not running on Netlify */ }
  return globalThis.process?.env?.[name];
}

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function signingSecret() {
  const s = getEnv('ADMIN_SESSION_SECRET') || getEnv('ADMIN_PASSWORD');
  return s ? `php-admin-v1:${s}` : null;
}

export async function createSessionToken(nowSeconds = Math.floor(Date.now() / 1000)) {
  const exp = nowSeconds + SESSION_SECONDS;
  return `${exp}.${await hmacHex(signingSecret(), String(exp))}`;
}

export async function isValidSession(cookieHeader, nowSeconds = Math.floor(Date.now() / 1000)) {
  const secret = signingSecret();
  if (!secret || !cookieHeader) return false;
  const match = cookieHeader.split(';').map((c) => c.trim()).find((c) => c.startsWith(`${COOKIE}=`));
  if (!match) return false;
  const [exp, sig] = match.slice(COOKIE.length + 1).split('.');
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < nowSeconds) return false;
  return safeEqual(sig, await hmacHex(secret, exp));
}

function loginPage({ error = '', notConfigured = false } = {}) {
  const message = notConfigured
    ? '<p class="err">The owner portal is locked because no admin password is configured. Set ADMIN_PASSWORD in Netlify environment variables, then redeploy.</p>'
    : error ? `<p class="err">${error}</p>` : '';
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Owner Login | Party Hard People</title>
<style>
  :root { color-scheme: dark; }
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; background:#060913; color:#E2E8F0; font-family:system-ui, -apple-system, Segoe UI, sans-serif; padding:16px; box-sizing:border-box; }
  .card { background:#0C1222; border:1px solid rgba(139,92,246,.4); border-radius:16px; padding:2rem; width:100%; max-width:400px; text-align:center; }
  h1 { font-size:1.4rem; margin:.25rem 0 .5rem; color:#fff; }
  p { font-size:.9rem; color:#94A3B8; line-height:1.45; }
  input { width:100%; box-sizing:border-box; padding:.75rem; border-radius:10px; border:1px solid #334155; background:#0F172A; color:#fff; font-size:1rem; margin:.75rem 0; }
  button { width:100%; padding:.75rem; border:0; border-radius:10px; background:#8B5CF6; color:#fff; font-weight:700; font-size:1rem; cursor:pointer; }
  .err { color:#FCA5A5; }
</style></head>
<body><main class="card">
  <img src="/assets/images/logo.png" alt="" width="64" height="64">
  <h1>Owner Portal</h1>
  <p>Party Hard People LLC. Authorized access only.</p>
  ${message}
  ${notConfigured ? '' : `<form method="POST" action="/admin-login">
    <label for="pw" style="position:absolute;left:-9999px">Password</label>
    <input id="pw" type="password" name="password" placeholder="Password" autocomplete="current-password" required autofocus>
    <button type="submit">Log in</button>
  </form>`}
</main></body></html>`;
  return new Response(html, {
    status: notConfigured ? 503 : 401,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}

export default async function handler(request, context) {
  const url = new URL(request.url);
  const path = url.pathname;
  const configured = Boolean(getEnv('ADMIN_PASSWORD'));

  if (path === '/admin-logout') {
    return new Response(null, {
      status: 303,
      headers: { location: '/admin.html', 'set-cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`, 'cache-control': 'no-store' },
    });
  }

  if (path === '/admin-login') {
    if (!configured) return loginPage({ notConfigured: true });
    if (request.method !== 'POST') return Response.redirect(new URL('/admin.html', url), 303);
    let password = '';
    try {
      const form = await request.formData();
      password = String(form.get('password') || '');
    } catch (_) { /* malformed body */ }
    if (!safeEqual(password, getEnv('ADMIN_PASSWORD'))) {
      await new Promise((r) => setTimeout(r, 800)); // slow down guessing
      return loginPage({ error: 'Incorrect password. Please try again.' });
    }
    return new Response(null, {
      status: 303,
      headers: {
        location: '/admin.html',
        'set-cookie': `${COOKIE}=${await createSessionToken()}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; Secure; SameSite=Strict`,
        'cache-control': 'no-store',
      },
    });
  }

  // /admin or /admin.html
  if (!configured) return loginPage({ notConfigured: true });
  if (!(await isValidSession(request.headers.get('cookie')))) return loginPage();
  const response = await context.next();
  response.headers.set('cache-control', 'no-store');
  response.headers.set('x-robots-tag', 'noindex');
  return response;
}

export const config = {
  path: ['/admin', '/admin.html', '/admin/*', '/admin-login', '/admin-logout'],
};
