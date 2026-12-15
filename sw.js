// Önce ağ, olmazsa önbellek: güncellemeler hemen görünür, içernet kopsa da uygulama kabuğu açılır
const V = 'am-v6', THEME_ASSETS = ['tr','az','gb','ru','de','pk','cn','pl','br','ar','es'].map(id => '/holiday-themes/' + id + '.webp'), SHELL = ['/', '/style.css', '/app.js', '/i18n.js', '/icons.js', '/holiday-themes.js', '/logo.svg', '/manifest.webmanifest', ...THEME_ASSETS];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))))
  .then(() => self.clients.claim())
  // Yeni SW aktiv olduqda bütün açıq səhifələrə mesaj: onlar özünü yeniləsin (yeni kod görünür)
  .then(() => self.clients.matchAll({ type: 'window' }).then(cs => cs.forEach(c => c.postMessage({ type: 'am-sw-updated', v: V })))));
self.addEventListener('message', e => {
  if (e.data === 'am-pong') e.source.postMessage({ type: 'am-sw-hello', v: V });
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.startsWith('/uploads/')) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('/'))));
});

