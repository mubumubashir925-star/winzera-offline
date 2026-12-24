// Winzera Service Worker
// Bump CACHE_VERSION on every deployment to trigger the update banner
var CACHE_VERSION = 'Winzera 2.1.20-web3';
var ASSETS = ["/", "/design-preview-tools.js", "/design-studio.css", "/icons/icon-128.png", "/icons/icon-144.png", "/icons/icon-152.png", "/icons/icon-16.png", "/icons/icon-180.png", "/icons/icon-192.png", "/icons/icon-256.png", "/icons/icon-32.png", "/icons/icon-384.png", "/icons/icon-48.png", "/icons/icon-512.png", "/icons/icon-72.png", "/icons/icon-96.png", "/league.css", "/league.js", "/manifest.json", "/modal-layout.js", "/native-back-navigation.js", "/native-camera.js", "/native-share.js", "/native-startup-diagnostic.js", "/native-status-bar-theme.js", "/native-updater.js", "/neo-dashboard.css", "/professional-dashboard.js", "/public-podium-ties.js", "/public-stage.css", "/winzera-inline-1.js", "/winzera-inline-2.js", "/winzera-inline-3.js"];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_VERSION).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
  // Don't self.skipWaiting() here — wait for user confirmation via banner
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_VERSION; })
            .map(function(k) { return caches.delete(k); })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    fetch(e.request).catch(function() {
      return caches.match(e.request);
    })
  );
});

// Listen for SKIP_WAITING message from the update banner
self.addEventListener('message', function(e) {
  if (e.data && e.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});