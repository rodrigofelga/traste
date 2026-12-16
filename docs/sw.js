const prefix='traste:'+self.registration.scope+':'
const version=prefix+'1.0.2'
const files=['./','./index.html','./maple.svg','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png']
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(files))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys()) if(name.startsWith(prefix)&&name!==version)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 url.search=''
 if(event.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===url.href))return
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(url.href))||fetch(event.request)))
})
