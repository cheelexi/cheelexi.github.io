// This copy moved to /tanuki-test/. Remove the old offline cache and step aside.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('yenbeat2-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
