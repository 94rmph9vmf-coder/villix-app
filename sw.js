const CACHE = 'villix-v3';
const FILES = [
  './elektromos_szerelvenyek.html',
  './reflex.html',
  './manifest.json',
  './icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.31/jspdf.plugin.autotable.min.js',
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&display=swap'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => {
      // Az app fájlokat mindenképp cacheljük
      // A CDN fájloknál ha hiba van, csak figyelmeztetünk, nem bukunk el
      return c.addAll(['./elektromos_szerelvenyek.html', './reflex.html', './manifest.json']).then(() => {
        return Promise.allSettled(
          FILES.slice(3).map(url =>
            fetch(url).then(res => c.put(url, res)).catch(() => {})
          )
        );
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        // CDN fájlokat menet közben is cacheljük
        if (e.request.url.includes('cdnjs.cloudflare.com')) {
          caches.open(CACHE).then(c => c.put(e.request, res.clone()));
        }
        return res;
      }).catch(() => caches.match('./elektromos_szerelvenyek.html'));
    })
  );
});
