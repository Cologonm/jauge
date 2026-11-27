// Service worker : l'app fonctionne hors ligne une fois ouverte une première fois.
const CACHE = 'jauge-v18';
const SHELL = ['./', 'index.html', 'humeur/', 'humeur/index.html', 'envies/', 'envies/index.html', 'manifest.json', 'icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting(); // la nouvelle version prend la main sans attendre
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
// Réseau d'abord (toujours la dernière version), cache en secours quand on est hors ligne
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // on ne met en cache que l'app et sa police (pas les pages des boutiques lues via le relais)
  if (u.origin !== location.origin && !u.hostname.endsWith('fontshare.com')) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match(new URL(e.request.url).pathname.includes('/humeur/') ? 'humeur/index.html' : u.pathname.includes('/envies/') ? 'envies/index.html' : 'index.html')))
  );
});
