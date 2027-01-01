// ลิงก์เก่า: ยกเลิก service worker ที่เคยลงทะเบียนไว้ที่รากโดเมน แล้วเปลี่ยนเส้นทางไป /mdm-day/
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{try{for(const k of await caches.keys())await caches.delete(k)}catch(_){}await self.registration.unregister();const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>{try{if(new URL(c.url).pathname==='/'||new URL(c.url).pathname==='/index.html')c.navigate('/mdm-day/')}catch(_){}})})())});
