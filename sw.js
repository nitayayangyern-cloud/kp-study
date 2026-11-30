// ทำงานแบบแอป: หน้าเว็บและไฟล์ของเว็บดึงใหม่ก่อน ถ้าออฟไลน์ใช้ของที่เก็บไว้
const C="kp-v2",EXT=/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com|i\.ytimg\.com/;
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icons/icon-192.png"]).catch(()=>{})))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;const u=new URL(r.url);
 if(u.pathname.startsWith("/api/"))return;if(u.origin==location.origin){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("./index.html"))));return}
 if(EXT.test(u.host)){e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok||res.type=="opaque"){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||net}))}});
