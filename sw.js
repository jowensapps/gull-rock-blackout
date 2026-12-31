// The game has moved. This clears the old offline copy and removes itself.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gull-rock-')).map(k=>caches.delete(k)))).then(()=>self.registration.unregister())));
