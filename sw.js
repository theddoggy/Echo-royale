/* Bump VERSION whenever the game changes. */
const VERSION='echo-royale-v3';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon.svg','./icons/maskable.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)));});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(VERSION).then(k=>k.put('./index.html',c));}return x;}).catch(()=>caches.match('./index.html')));return;}
e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(VERSION).then(k=>k.put(r,c));}return x;})));
});
