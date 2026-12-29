// Takes the place of the old page's offline copy, and removes it.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.delete('sieve-room-page-1').then(() => self.registration.unregister()));
});
