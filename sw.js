// Use the newest files when online, and the saved copy when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('nirmaway').then(async cache => {
    try {
      const fresh = await fetch(e.request);
      if (fresh.ok || fresh.type === 'opaque') cache.put(e.request, fresh.clone());
      return fresh;
    } catch {
      return (await cache.match(e.request)) || Response.error();
    }
  }));
});
