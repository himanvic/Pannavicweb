const CACHE_NAME = "pannavicweb-offline-v30";
const PRECACHE_ASSETS = [
  "./",
  "./styles.css",
  "./app.js",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./vendor/pdf-lib.min.js",
  "./vendor/pdf.min.mjs",
  "./vendor/pdf.worker.min.mjs",
  "./vendor/pannavic_wasm.js",
];

function cleanResponse(resp) {
  if (!resp || !resp.redirected) return resp;
  return new Response(resp.body, {
    status: resp.status,
    statusText: resp.statusText,
    headers: resp.headers,
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          PRECACHE_ASSETS.map(async (asset) => {
            const res = await fetch(new Request(asset, { cache: "reload" }));
            if (res && res.ok) await cache.put(asset, cleanResponse(res));
          }),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // Let search-engine files go straight to the network
  if (
    /^\/google[a-z0-9]+(\.html)?$/.test(reqUrl.pathname) ||
    reqUrl.pathname === "/robots.txt" ||
    reqUrl.pathname === "/sitemap.xml"
  ) {
    return;
  }

  if (event.request.mode === "navigate") {
    event.respondWith(
      caches
        .match("./", { ignoreSearch: true, ignoreVary: true })
        .then((cached) => {
          if (cached) return cleanResponse(cached);
          return fetch(event.request).then((res) => {
            const clean = cleanResponse(res);
            if (clean && clean.status === 200) {
              const copy = clean.clone();
              caches.open(CACHE_NAME).then((c) => c.put("./", copy));
            }
            return clean;
          });
        }),
    );
    return;
  }

  event.respondWith(
    caches
      .match(event.request, { ignoreSearch: true, ignoreVary: true })
      .then((cached) => {
        if (cached) return cleanResponse(cached);
        return fetch(event.request)
          .then((response) => {
            if (
              response &&
              response.status === 200 &&
              response.type === "basic"
            ) {
              const clean = cleanResponse(response);
              const clone = clean.clone();
              caches
                .open(CACHE_NAME)
                .then((cache) => cache.put(event.request, clone));
              return clean;
            }
            return response;
          })
          .catch(() => caches.match("./"));
      }),
  );
});
