// Yupaletras · service worker (Yupasoft)
// Guarda la propia herramienta para que abra más rápido. No toca Supabase ni Google Drive (son de otro origen).
var V='yupa-letras-v26',ARCH=['./','index.html','../portal/pixel.js','../portal/pixel.webp','proyector.html','letras.html','fondos.js','videos.js','carpeta.js','biblia.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/favicon.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(ARCH)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('yupa-letras-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  if (/\/guias\//.test(e.request.url)) return;      // los temas de Pixel se piden siempre frescos
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // Pregunta siempre a GitHub si hay versión nueva (si no cambió, responde «igual» y no se descarga nada); sin internet, la copia guardada (2026-12-05)
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){var c=r.clone();caches.open(V).then(function(h){h.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}));
});
