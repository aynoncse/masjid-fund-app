const C='fund-v4',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./logo.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('script.google'))return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
