/* Font installer: the page comes from the network and is kept for offline use.
   Font downloads (files/) always go straight to the network. */
"use strict";
const SHELL="isaac-see-font-shell",SCOPE=new URL("./",location.href).pathname;
self.addEventListener("install",e=>e.waitUntil(caches.open(SHELL).then(c=>c.add("./")).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==location.origin)return;
  /* the reading app may already have saved these fonts */
  if(/\/(fonts|more)\/\w+-\d+\.woff2$/.test(u.pathname)){e.respondWith((async()=>{const h=await caches.match(u.origin+u.pathname);if(h)return h;const r=await fetch(q);if(r.ok){const k=r.clone();e.waitUntil(caches.open(SHELL).then(c=>c.put(u.origin+u.pathname,k)).catch(()=>{}))}return r})());return}
  const f=u.pathname.startsWith(SCOPE)?u.pathname.slice(SCOPE.length):null;
  if(f===""||f==="index.html")e.respondWith((async()=>{const c=await caches.open(SHELL);try{const r=await fetch(q,{cache:"no-cache"});if(r.ok)await c.put("./",r.clone());return r}catch(x){return(await c.match("./"))||Response.error()}})())});
