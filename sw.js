const CACHE='smart-ledger-v8';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192-v8.png','./icon-512-v8.png','./maskable-512-v8.png','./privacy.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Cache first (instant open); refresh the cache in the background for the next launch.
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{
    const net=fetch(r,{cache:'reload'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>null);
    return m||net.then(res=>res||caches.match('./index.html'));
  }));
});
