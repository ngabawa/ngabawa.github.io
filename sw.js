/* ငါ့ဘဝ - offline-first service worker. Bump VERSION whenever you publish new files. */
const VERSION = 'ngb-v2.3.0';
const CORE = ['./', 'index.html', 'style.css', 'game.js', 'FMMoeTeinPyin.ttf', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.ico'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;               // fonts.googleapis etc. are left to the network
  const isStatic = /\.(?:ttf|woff2?|png|ico|webmanifest)$/.test(url.pathname);
  if (isStatic) {                                           // cache-first: fonts and icons never change per version
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })));
    return;
  }
  e.respondWith(                                            // html/css/js: serve cache instantly, refresh in background
    caches.match(req, { ignoreSearch: true }).then(hit => {
      const net = fetch(req).then(res => { if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; }).catch(() => hit || caches.match('index.html'));
      return hit || net;
    })
  );
});
