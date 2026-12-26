// Newest version first when online, saved copy when offline. FILES and VERSION are filled in by build.sh.
const VERSION='__VERSION__',FILES=__FILES__,CACHE='dipifr-'+VERSION,FONTS='dipifr-fonts';
addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting()))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('dipifr-')&&k!==CACHE&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(FONTS).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));
if(u.origin!==location.origin||u.pathname.includes('/audio/'))return;
// A PDF is opened from the saved copy if there is one, otherwise it takes the time it needs
if(u.pathname.endsWith('.pdf'))return e.respondWith((async()=>{const c=await caches.open(CACHE),h=await c.match(u.pathname);if(h)return h;try{const n=await fetch(r.url);if(n.ok)c.put(u.pathname,n.clone());return n}catch{return r.mode==='navigate'?Response.redirect('./#sheet'):Response.error()}})());
e.respondWith((async()=>{const c=await caches.open(CACHE),home=r.mode==='navigate'&&!u.pathname.includes('/guide/'),key=home?'./index.html':r;
try{const n=await Promise.race([fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,6000))]);if(n.ok)c.put(key,n.clone());return n}
catch{return await c.match(key,{ignoreSearch:true})||(home&&await c.match('./index.html'))||fetch(r).catch(()=>r.mode==='navigate'?Response.redirect('./'):Response.error())}})())});
