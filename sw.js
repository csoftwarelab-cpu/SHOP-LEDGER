/* inammobilestudio.pk — Service Worker (offline support) */
const CACHE = 'ims-ledger-v22';
const ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './terms.html',
  './support.html',
  './css/styles.css?v=22',
  './css/legal.css?v=22',
  './js/online-config.js?v=22',
  './js/app.js?v=22',
  './js/vendor/supabase.min.js',
  './manifest.webmanifest?v=22',
  './assets/wallpaper.svg',
  './assets/logo.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png',
  './assets/favicon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // App pages: network first (always fresh), fall back to cached index.html (works offline)
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          // Only the main app shell refreshes the cached index.html fallback.
          try {
            if (res && res.ok && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'))) {
              const copy = res.clone();
              caches.open(CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => {});
            }
          } catch (e) {}
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // App code (JS / CSS): network first so new updates arrive immediately; falls back to cache when offline
  if (/\.(?:js|css)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || new Response('', { status: 504 })))
    );
    return;
  }

  // Static assets (images, manifest, icons): cache first, then network (and cache the result)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
