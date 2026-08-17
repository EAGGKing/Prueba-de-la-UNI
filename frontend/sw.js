const CACHE_NAME = 'turismo-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json'
];

// Instalar el Service Worker y guardar en caché
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('📦 Archivos cacheados');
        return cache.addAll(urlsToCache);
      })
  );
});

// Interceptar peticiones y responder con caché o red
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Si está en caché, devolverlo. Si no, ir a la red.
        return response || fetch(event.request);
      })
  );
});