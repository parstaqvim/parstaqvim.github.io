// همیشه اول از سرور؛ بدون اینترنت از حافظه
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('v1').then(c=>c.add('/')))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open('v1').then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r)));
});
