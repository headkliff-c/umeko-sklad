// открывает приложение без интернета. Версию подставляет сборка
const V='sklad-20261230193059',CDN='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(['./',CDN].map(u=>fetch(u,{cache:'reload',mode:'cors'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate')return e.respondWith(new Promise(ok=>{const tm=setTimeout(()=>caches.match('./').then(r=>r&&ok(r)),4000);fetch(q).then(r=>{clearTimeout(tm);if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put('./',k))}ok(r)}).catch(()=>{clearTimeout(tm);caches.match('./').then(r=>ok(r||Response.error()))})}));
 if(/jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(q.url))e.respondWith(caches.match(q.url).then(r=>r||fetch(q).then(x=>{if(x.ok){const k=x.clone();caches.open(V).then(c=>c.put(q.url,k))}return x})))});
