/* Mèo Sinh Tồn: lưu sẵn game để mở không cần mạng, luôn thử lấy bản mới trước */
const C='meo-sinh-ton-24.fe599e',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','peerjs.min.js','vfx-1.webp','vfx-2.webp','vfx-3.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x==='meo-nhac-1'||x.startsWith('meo-sinh-ton-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 if(e.request.mode==='navigate'){e.respondWith(Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,3500))]).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./',{ignoreSearch:true})));return}
 /* nhạc: tải lần đầu rồi giữ lại, không tải lại mỗi bản mới */
 if(u.pathname.endsWith('.mp3')){e.respondWith(caches.open('meo-nhac-2').then(async c=>{const h=await c.match(u.pathname);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(u.pathname,r.clone());return r}));return}
 /* ảnh từng nhân vật, quái, trùm: tải lúc cần rồi giữ lại */
 if(/\/[cmbsx]-[\d-]+\.webp$/.test(u.pathname)){e.respondWith(caches.open(C).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)c.put(u.pathname,r.clone());return r}));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
