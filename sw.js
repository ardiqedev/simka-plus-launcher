// Naikkan versi setiap kali file tampilan berubah.
const CACHE='simka-launcher-v2';
const ROOT=new URL('./',self.location.href).href;
const FILES=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icons/logo.webp','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(file=>new URL(file,ROOT).href))));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('simka-launcher-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
 // Network first: URL deployment terbaru dipakai saat online. Tidak menyimpan data Apps Script.
 if(url.pathname===new URL('config.js',ROOT).pathname){event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)));}return response;}).catch(()=>caches.match(event.request).then(response=>response||new Response('window.SIMKA_CONFIG={deploymentUrl:""};',{headers:{'Content-Type':'text/javascript'}}))));return;}
 if(!FILES.some(file=>new URL(file,ROOT).pathname===url.pathname))return;
 event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)));}return response;}).catch(()=>caches.match(event.request)));
});