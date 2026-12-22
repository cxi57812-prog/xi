'use strict';
const scope=new URL(self.registration.scope);
const prefix='travelfp:'+scope.pathname+':';
const cacheName=prefix+'9899a8bdc38429';
const shell=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(name=>new URL(name,scope).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
   const cache=await caches.open(cacheName);
   await cache.addAll(shell.map(href=>new Request(href,{cache:'reload',credentials:'omit'})));
   await self.skipWaiting();
 })())
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
   const keys=await caches.keys();
   await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)));
   await self.clients.claim();
 })())
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);url.search='';url.hash='';
 if(url.origin!==scope.origin)return;
 const home=url.href===scope.href||url.href===shell[0];
 if(!home&&!shell.includes(url.href))return;
 event.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   const item=await cache.match(home?shell[0]:url.href);
   if(!home&&item)return item;
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),4200);
   try{
     const result=await fetch(event.request,{signal:ctrl.signal,cache:'no-cache'});
     if(!result.ok&&item)return item;
     return result
   }catch(error){
     if(item)return item;
     throw error
   }finally{clearTimeout(timer)}
 })())
});
