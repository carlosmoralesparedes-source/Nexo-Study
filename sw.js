// PWA portable: funciona en la raíz o en un subdirectorio de GitHub Pages.
const PREFIX='nexo-study-cache-'+self.registration.scope+'-';
const CACHE=PREFIX+'v3.3.0';
const FILES=['./','./index.html','./styles.css','./data.js','./portions.js','./question-extra.js','./app.js','./manifest.webmanifest','./icon192.png','./icon512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const url=new URL(req.url);
 if(req.mode==='navigate'){
   event.respondWith(fetch(req).then(res=>{if(!res.ok)throw Error('network');return res}).catch(()=>caches.match(new URL('./index.html',self.registration.scope).href)));
 } else {
   event.respondWith(caches.match(req).then(hit=>hit||fetch(req)));
 }
});
