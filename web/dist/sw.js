const cacheName='cubelab-web-113-b'
const files=['/','/app.webmanifest','/icon-180.png','/icon-192.png','/icon-512.png','/privacidade.html','/termos.html','/LICENCAS.txt']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName)
 const page=await fetch('/',{cache:'reload',credentials:'omit'})
 if(!page.ok||page.redirected||!(await page.clone().text()).includes('cubelab-web-113'))throw Error('Offline indisponível')
 await c.put('/',page)
 await Promise.allSettled(files.slice(1).map(async file=>{
  const r=await fetch(file,{cache:'reload',credentials:'omit'})
  if(r.ok&&!r.redirected)await c.put(file,r)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const n of await caches.keys())if(n.startsWith('cubelab-web-')&&n!==cacheName)await caches.delete(n)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==location.origin||u.search||!files.includes(u.pathname)||req.headers.has('authorization'))return
 e.respondWith((async()=>{
  const cached=await (await caches.open(cacheName)).match(u.pathname)
  if(cached&&u.pathname!=='/')return cached
  try{return await fetch(req)}catch(err){if(cached)return cached;throw err}
 })())
})
