// Сначала сеть (чтобы замены ассетов и обновления приходили сразу), кэш — на случай без связи.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/') || e.request.headers.has('range')) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => { if (res.status === 200) { const copy = res.clone(); caches.open('m31').then((c) => c.put(e.request, copy)); } return res; })
      .catch(() => caches.match(e.request).then((hit) => hit ?? Response.error())),
  );
});
