/* Keeps the whole app on the iPad. VERSION and FILES are filled in by tools/build.mjs. */
const VERSION = 'b7b9c96f0dad', FILES = ["app/app.css","app/app.js","app/art.js","app/install.js","app/land.js","app/loop.js","app/maps.js","app/reader.js","app/report.js","app/store.js","content/case1.js","content/case10.js","content/case11.js","content/case12.js","content/case13.js","content/case14.js","content/case15.js","content/case2.js","content/case3.js","content/case4.js","content/case5.js","content/case6.js","content/case7.js","content/case8.js","content/case9.js","content/check.js","content/skills.js","content/story.js","content/tests.js","content/training.js","index.html","manifest.webmanifest","shared/fonts/andika-400.woff2","shared/fonts/andika-700.woff2","shared/fonts/licences/andika-OFL.txt","shared/fonts/licences/londrina-solid-OFL.txt","shared/fonts/londrina-400.woff2","shared/icon-180.png","shared/icon-512.png","shared/theme.css"], CACHE = 'missing-marvels-' + VERSION;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map(async (f) => {
  const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ' ' + r.status);
  // Store a plain copy: Safari refuses to open a page from a stored redirect.
  await c.put(f, new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } }));
})))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('missing-marvels-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'switch') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  u.search = u.hash = ''; if (u.pathname.endsWith('/')) u.pathname += 'index.html';
  e.respondWith(caches.open(CACHE).then((c) => c.match(u.href)).then((r) => r || fetch(e.request)));
});
