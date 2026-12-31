/* Isaac See Bible: self-updating service worker. No version number to bump.
   The page opens from the cache, then sends "check": the shell is fetched again and,
   if index.html differs, every open window is told "updated".
   Fonts and Bible text have a number in their names (isaac-1.woff2, cuvs-6.txt). They are kept
   in a cache of their own and never fetched twice; give a corrected file a new number. */
"use strict";
const PRE="isaac-see-bible-",SHELL=PRE+"shell",FILES=PRE+"files",INDEX="./index.html",SCOPE=new URL("./",location.href).pathname;
const LIST=[INDEX,"./manifest.webmanifest","./icons/isaac-see-bible-icon-192.png","./icons/isaac-see-bible-icon-512.png","./icons/isaac-see-bible-apple-touch-icon.png","./icons/isaac-see-bible-favicon-96.png"];
const PENDING="./__update-pending";
const isPage=h=>h.includes('id="penDlg"')&&h.includes("</html>");
async function refresh(u){try{const r=await fetch(u,{cache:"no-cache"});if(!r.ok)return false;const c=await caches.open(SHELL),old=await c.match(u);
  if(u===INDEX){const h=await r.clone().text();if(!isPage(h))return false;const ch=!!old&&await old.text()!==h;await c.put(u,r);return ch}
  if(/text\/html/.test(r.headers.get("content-type")||""))return false;await c.put(u,r);return false}catch(e){return false}}
let run=null;const shell=()=>run=run||Promise.all(LIST.map(refresh)).then(a=>{run=null;return a[0]},()=>{run=null;return false});
async function tell(){for(const w of await clients.matchAll({type:"window",includeUncontrolled:true}))w.postMessage("updated")}
/* drop fonts and text that the kept page no longer names. Not on the visit that brings an update: the page on screen may still be loading the old ones */
async function tidy(){const p=await(await caches.open(SHELL)).match(INDEX);if(!p)return;const h=await p.text(),c=await caches.open(FILES);
  const vers={};for(const m of h.matchAll(/"(isaac)":\{"ver":"?(\d+)/g))vers[m[1]]=m[2];const txt=(h.match(/text\/cuvs-\d+\.txt/)||[])[0];
  for(const k of await c.keys()){const f=new URL(k.url).pathname.slice(SCOPE.length),m=/^(?:fonts|pdf)\/(\w+)-(\d+)\.(?:woff2|bin)$/.exec(f);if(m?vers[m[1]]&&vers[m[1]]!==m[2]:txt&&f!==txt)await c.delete(k)}}
self.addEventListener("install",e=>e.waitUntil((async()=>{const ch=await shell(),c=await caches.open(SHELL);if(ch)await c.put(PENDING,new Response("1"));if(!await c.match(INDEX))throw Error("app not cached");await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PRE)&&k!==SHELL&&k!==FILES)await caches.delete(k);await clients.claim()})()));
self.addEventListener("message",e=>{if(e.data!=="check")return;e.waitUntil((async()=>{const ch=await shell(),c=await caches.open(SHELL),p=await c.match(PENDING);if(p)await c.delete(PENDING);if(ch||p)await tell();else await tidy()})())});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;const u=new URL(q.url);if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE))return;const f=u.pathname.slice(SCOPE.length);
  if(f===""||f==="index.html"){e.respondWith((async()=>(await(await caches.open(SHELL)).match(INDEX))||fetch(q))());return}
  if(/^(fonts|text|pdf)\//.test(f)){e.respondWith((async()=>{const c=await caches.open(FILES),h=await c.match(u.origin+u.pathname);if(h)return h;const r=await fetch(q);if(r.ok&&!/text\/html/.test(r.headers.get("content-type")||"")){const k=r.clone();e.waitUntil(c.put(u.origin+u.pathname,k).catch(()=>{}))}return r})());return}
  if(LIST.includes("./"+f))e.respondWith((async()=>(await(await caches.open(SHELL)).match("./"+f))||fetch(q))())});
