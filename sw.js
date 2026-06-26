/* ===================================================================
   Service Worker ARM — version auto-rafraîchissante
   - Le HTML (les pages) est TOUJOURS cherché sur le réseau en priorité
     => les visiteurs voient immédiatement la dernière version publiée.
   - Le cache ne sert que de secours hors-ligne.
   - Changez le numéro de version ci-dessous à chaque grosse mise à jour
     pour purger l'ancien cache (ex: v4, v5...).
=================================================================== */
const CACHE = 'arm-cache-v4';
const ASSETS = ['./', './index.html', './logo.svg', './manifest.webmanifest'];

// Installation : on précharge l'essentiel et on s'active tout de suite
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {}))
  );
});

// Activation : on supprime les anciens caches et on prend le contrôle immédiatement
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Permet à la page de demander une activation immédiate de la nouvelle version
self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // On ne gère que notre propre domaine (on laisse passer Firebase, YouTube, Google, etc.)
  if (url.origin !== self.location.origin) return;

  const isHTML = req.mode === 'navigate' ||
                 (req.headers.get('accept') || '').includes('text/html');

  if (isHTML) {
    // RÉSEAU D'ABORD pour les pages : toujours la dernière version
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
  } else {
    // Pour les autres fichiers (images, logo…) : cache d'abord, mise à jour en arrière-plan
    e.respondWith(
      caches.match(req).then(cached => {
        const network = fetch(req)
          .then(res => {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
});
