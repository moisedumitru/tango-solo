/* Offline copy. Other apps on the same github.io address keep their own caches. */
const PREFIX='tango-solo-',CACHE=PREFIX+'1.0',FILES=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
  /* newest version when online, saved copy when offline */
  const key=q.mode==='navigate'?'./':q;
  e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(s=>s.put(key,c)))}return r}).catch(()=>caches.open(CACHE).then(s=>s.match(key)).then(r=>r||Response.error())))});
