/* DESI-ikibina service worker (optional, no caching).
   Always loads the newest page from the network, so GitHub updates appear automatically.
   Having this file makes the app installable on more browsers. */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).catch(function(){
      return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;text-align:center;padding:40px;color:#008080"><h2>DESI-ikibina</h2><p>Nta interineti. Ongera ugerageze.</p>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}});
    }));
  }
});
