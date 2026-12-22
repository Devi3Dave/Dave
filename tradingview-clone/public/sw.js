// Network-first service worker: keeps the app shell usable offline after the first visit.
// Only same-origin GET requests are cached; market data and Claude calls always go to the network.
// A network that hangs (iPad just woken up, weak Wi-Fi) must not keep the app on a dark screen: after NET_WAIT_MS the
// offline copy answers, if there is one; the network answer still refreshes the cache for the next start.
const CACHE = "chartai-v2";
const NET_WAIT_MS = 4000;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith("chartai") && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  ),
);

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  // version.json tells the app whether a newer build is online: never from the cache.
  if (new URL(req.url).pathname.endsWith("/version.json")) return;
  e.respondWith(
    caches.open(CACHE).then((cache) => {
      const net = fetch(req).then((res) => {
        if (res.ok) cache.put(req, res.clone()).catch(() => undefined);
        return res;
      });
      net.catch(() => undefined);
      const slow = new Promise((resolve) => setTimeout(resolve, NET_WAIT_MS)).then(() => cache.match(req, { ignoreSearch: true }));
      return Promise.race([net, slow.then((hit) => hit || net)]).catch(async (err) => {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        throw err;
      });
    }),
  );
});
