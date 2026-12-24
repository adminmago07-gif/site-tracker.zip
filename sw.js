<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0f172a">
<title>Site Tracker</title>
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<style>
  html,body{margin:0;height:100%;background:#0f172a;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  #app{position:fixed;inset:0;width:100%;height:100%;border:0;background:#f3f4f6}
  .screen{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;padding:24px;gap:14px;background:#0f172a;z-index:2}
  .screen img{width:96px;height:96px;border-radius:22px}
  .screen h1{margin:0;font-size:22px}
  .screen p{margin:0;opacity:.85}
  .screen button{margin-top:8px;border:0;border-radius:12px;padding:14px 28px;font-size:16px;font-weight:700;background:#f97316;color:#fff}
  .spin{width:28px;height:28px;border:4px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:s 1s linear infinite}
  @keyframes s{to{transform:rotate(360deg)}}
  .hidden{display:none!important}
</style>
</head>
<body>
<!--
  ==========================================================
  SIRF YE EK LINE BADLNI HAI:
  Apps Script → Deploy → Manage deployments → Web app URL copy karke yahan paste karein.
  (URL /exec par khatam hona chahiye)
  ==========================================================
-->
<script>
  var APP_URL = 'https://script.google.com/macros/s/PASTE_YOUR_DEPLOYMENT_ID_HERE/exec';
</script>

<div class="screen" id="splash"><img src="icon-192.png" alt=""><h1>Site Tracker</h1><div class="spin"></div><p>Khul raha hai…</p></div>
<div class="screen hidden" id="offline"><img src="icon-192.png" alt=""><h1>Net nahi hai</h1><p>Internet on karke dobara try karein.</p><button onclick="start()">Dobara try</button></div>
<iframe id="app" title="Site Tracker" allow="geolocation; camera; clipboard-write; fullscreen" class="hidden"></iframe>

<script>
  var frame = document.getElementById('app');
  var splash = document.getElementById('splash');
  var offline = document.getElementById('offline');
  var timer;

  function start() {
    if (!navigator.onLine) { splash.classList.add('hidden'); offline.classList.remove('hidden'); return; }
    offline.classList.add('hidden'); splash.classList.remove('hidden');
    frame.classList.remove('hidden');
    frame.src = APP_URL;
    clearTimeout(timer);
    // 25 second mein na khule to "net nahi" dikhao
    timer = setTimeout(function () { if (!splash.classList.contains('hidden')) { splash.classList.add('hidden'); offline.classList.remove('hidden'); } }, 25000);
  }
  frame.addEventListener('load', function () { clearTimeout(timer); splash.classList.add('hidden'); });
  window.addEventListener('online', function () { if (!offline.classList.contains('hidden')) start(); });
  // App ke andar upar se neeche kheenchne par: poora app dobara load (Apps Script ka naya version yahin se aata hai)
  window.addEventListener('message', function (e) {
    if (!e.data || e.data.type !== 'st-reload') return;
    try { e.source.postMessage({ type: 'st-reload-ack' }, '*'); } catch (err) {}
    setTimeout(function () {
      if (!navigator.onLine) return;
      splash.classList.remove('hidden');
      frame.src = APP_URL + (APP_URL.indexOf('?') === -1 ? '?' : '&') + 'r=' + Date.now();
      clearTimeout(timer);
      timer = setTimeout(function () { if (!splash.classList.contains('hidden')) { splash.classList.add('hidden'); offline.classList.remove('hidden'); } }, 25000);
    }, 150);
  });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  start();
</script>
</body>
</html>
