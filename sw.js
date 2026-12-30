// Service worker：只快取本站的程式檔（HTML、JS、CSS、圖示），讓 App 開啟更快。
// 紀錄資料走 Apps Script API（不同網域），一律不快取。
// 策略：先連網取最新版，失敗時才用快取，所以更新程式後重新開啟就是新版。
const CACHE = 'liferpg-shell-v2';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    // no-cache：每次都向 GitHub 確認是否有新版（沒變只回 304，很快），避免改了 config.js 或 index.html 要等 10 分鐘
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
/*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           */
