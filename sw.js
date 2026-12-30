// Offline support. The page itself is fetched fresh when online, so updates arrive on the next open.
const PREFIX='gull-rock-',CACHE=PREFIX+'04b7655e';
const FILES=['./','img/belltower.webp','img/boathouse.webp','img/bram.webp','img/cutter.webp','img/greenhouse.webp','img/gus.webp','img/ines.webp','img/key.webp','img/kitchen.webp','img/ladder.webp','img/lighthouse.webp','img/mina.webp','img/note.webp','img/odette.webp','img/percy.webp','img/saltcellar.webp','img/shipwreck.webp','img/tidelab.webp','img/tonic.webp','img/wick.webp','img/winch.webp','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',copy)))}return res}).catch(()=>caches.open(CACHE).then(c=>c.match('./'))));
    return;
  }
  const font=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(r);if(hit)return hit;
    const res=await fetch(r);
    if(res.ok||res.type==='opaque')e.waitUntil(c.put(r,res.clone()));
    return res;
  }));
});
