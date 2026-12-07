// Decrypts the atlas on the fly. Every request under app/ is mapped through the encrypted
// manifest to an opaque files/<id>.bin, decrypted with the key saved at login, and served.
const SCOPE = new URL(self.registration.scope).pathname;
const APP = SCOPE + 'app/';
const enc = new TextEncoder();
let savedP = null;
let manifestP = null;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => {
  if (e.data && (e.data.type === 'lock' || e.data.type === 'reset')) { savedP = null; manifestP = null; }
});

function db() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('atlas-auth', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('k');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function readSaved() {
  const d = await db();
  return new Promise((res, rej) => {
    const r = d.transaction('k', 'readonly').objectStore('k').get('key');
    r.onsuccess = () => res(r.result || null);
    r.onerror = () => rej(r.error);
  });
}
async function currentKey() {
  if (!savedP) savedP = readSaved().catch(() => null);
  const s = await savedP;
  if (!s || !(s.exp > Date.now())) { savedP = null; return null; }
  return s.key;
}
function manifest(key) {
  if (!manifestP) {
    manifestP = (async () => {
      const m = await (await fetch(SCOPE + 'meta.json', { cache: 'no-cache' })).json();
      const buf = new Uint8Array(await (await fetch(SCOPE + m.manifest, { cache: 'no-cache' })).arrayBuffer());
      const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: buf.slice(0, 12), additionalData: enc.encode('manifest') }, key, buf.slice(12));
      return JSON.parse(new TextDecoder().decode(plain));
    })();
    manifestP.catch(() => { manifestP = null; });
  }
  return manifestP;
}
function toLogin(request, next) {
  if (request.mode === 'navigate') return Response.redirect(SCOPE + '?next=' + encodeURIComponent(next), 302);
  return new Response('Locked', { status: 401, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(APP)) return;
  e.respondWith(serve(e.request, url));
});

async function serve(request, url) {
  let rel;
  try { rel = decodeURIComponent(url.pathname.slice(APP.length)); } catch (err) { rel = url.pathname.slice(APP.length); }
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const key = await currentKey();
  if (!key) return toLogin(request, rel + url.search);
  // A returning visitor can navigate directly to app/ without passing the login page.
  if (request.mode === 'navigate') manifestP = null;
  let man;
  try { man = await manifest(key); } catch (err) { savedP = null; return toLogin(request, rel + url.search); }
  const entry = man.files[rel];
  if (!entry) return new Response('Not found in the atlas: ' + rel, { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const file = SCOPE + 'files/' + entry[0] + '.bin';
  const r = entry[3] ? await fetch(file + '?r=' + entry[3]) : await fetch(file, { cache: 'no-cache' });
  if (!r.ok) return new Response('Could not load ' + rel, { status: 502, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const buf = new Uint8Array(await r.arrayBuffer());
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: buf.slice(0, 12), additionalData: enc.encode(entry[0]) }, key, buf.slice(12));
  return new Response(plain, { headers: { 'Content-Type': entry[1], 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
