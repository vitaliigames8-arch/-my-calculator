const CACHE = 'megacalc-v1';
const FILES = ['./index.html', './manifest.json', './android-chrome-192x192.png', './android-chrome-512x512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
