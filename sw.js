// Offline-Cache: App-Dateien werden beim ersten Besuch gespeichert.
const CACHE = 'zaehlerbuch-v11';
// Texterkennung und PDF-Leser (Ordner ocr/): werden erst bei Bedarf geladen und bleiben auch bei App-Updates im Speicher.
const OCR = 'zaehlerbuch-ocr-1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== OCR).map(k => caches.delete(k))))); self.clients.claim(); });
// Erst Netz (für Updates), bei fehlender Verbindung aus dem Cache.
// "no-cache" fragt den Server jedes Mal, ob es eine neuere Version gibt, statt den Browser-Zwischenspeicher zu nehmen.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/ocr/')) {
    // Die Texterkennung ändert sich nicht: erst aus dem Speicher, sonst einmal aus dem Netz holen
    e.respondWith(caches.open(OCR).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
