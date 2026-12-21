/* 261 study portal: offline support.
   Pages, code and question banks: network first, so an online visit always
   gets the newest version; the last copy is used when there is no
   connection. KaTeX and font files are versioned, so they come from the cache.
   The sync API and PDFs always go to the network. */
var CACHE = 't261-offline-v10';

self.addEventListener('install', function (e) {
    e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(['./']); }).catch(function () {}).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
    e.waitUntil(caches.keys().then(function (ks) {
        return Promise.all(ks.filter(function (k) { return k.indexOf('t261-offline-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); }));
});
/* the page lists what it loaded before this worker took over, so the first visit is also kept */
self.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type !== 'warm' || !Array.isArray(d.urls)) return;
    e.waitUntil(caches.open(CACHE).then(function (c) {
        return Promise.all(d.urls.slice(0, 80).map(function (u) {
            if (!keep(new URL(u, self.location.href))) return null;
            return c.match(u).then(function (hit) { return hit || fetch(u).then(function (r) { if (r.ok || r.type === 'opaque') return c.put(u, r); }).catch(function () {}); });
        }));
    }));
});
function keep(u) {
    if (/\.pdf$/i.test(u.pathname)) return false;
    if (u.origin === self.location.origin) return true;
    return /^(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname);
}
function immutable(u) { return u.hostname === 'cdn.jsdelivr.net' || u.hostname === 'fonts.gstatic.com'; }
self.addEventListener('fetch', function (e) {
    var req = e.request;
    if (req.method !== 'GET' || req.headers.has('range')) return;
    var u = new URL(req.url);
    if (!keep(u)) return;
    if (immutable(u)) {
        e.respondWith(caches.match(req).then(function (hit) {
            return hit || fetch(req).then(function (r) { if (r.ok || r.type === 'opaque') { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); } return r; });
        }));
        return;
    }
    e.respondWith(fetch(req).then(function (r) {
        if (r.ok && r.type !== 'opaque') { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
        return r;
    }).catch(function () {
        return caches.match(req).then(function (hit) {
            if (hit) return hit;
            if (req.mode === 'navigate') return caches.match('./').then(function (h) { return h || caches.match('index.html'); });
            return Response.error();
        });
    }));
});
