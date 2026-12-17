set -e
cd /home/claude; bash build.sh; rm -rf web; mkdir web; cp -r site/img web/img
python3 - <<'P'
import re
s=open('site/index.html').read()
s=re.sub(r'<meta name="claude:search"[^>]*>\n?','',s)
s=s.replace('<style>','''<meta name="description" content="Fitness Zone Track: متابعة ذاتية للوزن والأكل الصحي والرياضة والنوم">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#c62f1b">
<meta name="apple-mobile-web-app-title" content="Fitness Zone Track">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-180.png">
<script>window.FZ_WEB=1</script>
<style>''',1).replace('width=device-width,initial-scale=1"','width=device-width,initial-scale=1,viewport-fit=cover"',1)
open('web/index.html','w').write(s)
P
cat > web/manifest.webmanifest <<'M'
{"name":"Fitness Zone Track","short_name":"Fitness Zone Track","id":"./","start_url":"./","scope":"./","display":"standalone","lang":"ar","dir":"rtl","background_color":"#c62f1b","theme_color":"#c62f1b","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
M
V=$(sha1sum web/index.html | cut -c1-10)
cat > web/sw.js <<J
const C='fz-$V';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./',y))}return x}).catch(()=>caches.match('./')));
 if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus().then(w=>w.navigate('./'+(e.notification.data||''))):self.clients.openWindow('./'+(e.notification.data||''))))});
J
printf '/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: no-referrer\n  Permissions-Policy: geolocation=(self), accelerometer=(self), gyroscope=(self), camera=(), microphone=()\n/sw.js\n  Cache-Control: no-cache\n' > web/_headers
python3 - <<'P'
import asyncio
from playwright.async_api import async_playwright
P=['M57 17H14L9.5 47','M11.8 31.5H21','M40 17L24 47H35.5','M48.5 17L44 47']
g=lambda w,c,x='':''.join(f'<path d="{p}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>' for p in P)
svg='<svg viewBox="0 0 64 64" style="position:fixed;inset:0;width:100vw;height:100vh"><rect width="64" height="64" fill="#ffd23f"/><g transform="translate(5.8 6.4) scale(.8)">'+g(7,'#1d1420')+g(1.3,'#ffd23f','stroke-dasharray="4 3.4"')+'<circle cx="56" cy="46" r="4.6" fill="#c62f1b"/></g></svg>'
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for n in(180,192,512):
      g=await b.new_page(viewport={'width':n,'height':n});await g.set_content('<body style="margin:0">'+svg);await g.screenshot(path=f'web/icon-{n}.png')
    await b.close()
asyncio.run(m())
P
ls web | head -20; grep -oic "claude" web/index.html || true
