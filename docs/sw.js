const prefix='traste:'+self.registration.scope+':'
const release='1.12.0'
const version=prefix+release
const files=['./acoustic.js','./','./index.html','./maple.svg','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png']
const urls=files.map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 // Check both entry points before replacing the working offline copy.
 const cache=await caches.open(version)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 for(const url of urls.slice(1,3)){
  const html=await (await cache.match(url)).text()
  if(!html.includes('name="traste-version" content="'+release+'"'))throw Error('Publicação incompleta')
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name)
})()))
self.addEventListener('message',event=>{
 if(event.data==='TRASTE_VERSION')event.source?.postMessage({type:'TRASTE_VERSION',release})
})
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 url.search=''
 if(event.request.method!=='GET'||!urls.includes(url.href))return
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(url.href))||fetch(event.request)))
})
