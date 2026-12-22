const base=self.registration.scope
const cacheName='shiftly-'+base
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=e.request.url
 const file=url===base?'index.html':files.find(f=>base+f===url)
 if(!file||e.request.method!=='GET')return
 e.respondWith((async()=>{
  const c=await caches.open(cacheName)
  try{
   const response=await fetch(e.request)
   if(response.ok)await c.put(file,response.clone())
   return response
  }catch{return c.match(file)}
 })())
})
