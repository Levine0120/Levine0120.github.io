const base=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(base)||(r.cache==='reload'&&r.mode!=='navigate'))return;
 const path=r.url.slice(base.length).split('?')[0];
 if(!/^(index\.html|notes\.html|mobile\/[a-f0-9]+\.webp|images\/[a-f0-9]+\.jpg|app\.webmanifest|)$/.test(path))return;
 const url=base+(path==='index.html'?'':path);
 e.respondWith((async()=>{
  const cache=await caches.open('study-z-offline-1'),saved=await cache.match(url);
  if(!saved)return fetch(r);
  if(path.includes('/')||!self.navigator.onLine)return saved;
  try{
   const res=await Promise.race([fetch(r),new Promise(resolve=>setTimeout(()=>resolve(null),2200))]);
   return res&&res.ok?res:saved
  }catch{return saved}
 })())
});
