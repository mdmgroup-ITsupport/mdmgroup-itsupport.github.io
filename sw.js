// MDM Day service worker — เปลี่ยน VERSION ทุกครั้งที่อัปเดตไอคอนหรือหน้าเว็บ เพื่อล้างแคชเก่า
const VERSION="mdm-day-v213";
const CORE=["/","/manifest.webmanifest","/assets/cert-bg.jpg","/assets/logo-cert.jpg","/icon-192.png","/icon-512.png","/apple-touch-icon.png","/favicon-32.png","/favicon-48.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;
  // แคชเฉพาะไฟล์ของเว็บเราเอง ไม่แตะ Supabase/ฟอนต์/CDN เพื่อไม่ให้ข้อมูลลงเวลาค้างเก่า
  if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  // โดเมนนี้ใช้ร่วมกับเว็บอื่นของ MDM (/mdm-news/ ฯลฯ) จึงแคชเฉพาะไฟล์ของแอปนี้เท่านั้น
  if(!/^\/($|index\.html|shim\.js|config\.js|news\.html|manifest\.webmanifest|assets\/|icon-|apple-touch-icon|favicon)/.test(u.pathname))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)));
});
