const prefix='litedo:'+self.registration.scope+':',cacheName=prefix+'20261218-v2';
const appUrl=new URL('./',self.registration.scope).href;
const shell=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(shell.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){
  e.respondWith(caches.open(cacheName).then(async c=>(await c.match(appUrl))||fetch(appUrl)));
  return
 }
 const relative=req.url.slice(self.registration.scope.length).split('?')[0];
 if(!shell.includes(relative))return;
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(new URL(relative,self.registration.scope).href))||fetch(req)))
});
