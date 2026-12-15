const CACHE_NAME = "pannavicweb-offline-v86";
const PRECACHE_ASSETS = [
  "./",
  "./styles.css",
  "./app.js",
  "./ink-shape-recognition.js",
  "./image-worker.js",
  "./security.html",
  "./compatibility.html",
  "./THIRD_PARTY_NOTICES.md",
  "./vendor/pdf-lib.LICENSE",
  "./vendor/qpdf/LICENSE",
  "./vendor/qpdf/THIRD_PARTY_NOTICES.md",
  "./favicon.svg",
  "./favicon-96.png",
  "./icon-192.png",
  "./manifest.webmanifest",
  "./vendor/pdf-lib.min.js",
  "./vendor/pdf.min.mjs",
  "./vendor/pdf.worker.min.mjs",
  "./vendor/pannavic_wasm.js",
  "./vendor/qpdf/dist/api.js",
  "./vendor/qpdf/dist/engine.js",
  "./vendor/qpdf/dist/errors.js",
  "./vendor/qpdf/dist/index.js",
  "./vendor/qpdf/dist/inline-executor.js",
  "./vendor/qpdf/dist/input.js",
  "./vendor/qpdf/dist/progress.js",
  "./vendor/qpdf/dist/protocol.js",
  "./vendor/qpdf/dist/transfer.js",
  "./vendor/qpdf/dist/types.js",
  "./vendor/qpdf/dist/wasm-loader.js",
  "./vendor/qpdf/dist/worker-handler.js",
  "./vendor/qpdf/dist/worker-pool.js",
  "./vendor/qpdf/dist/worker-url.js",
  "./vendor/qpdf/dist/worker.js",
  "./vendor/qpdf/dist/jobs/compress.js",
  "./vendor/qpdf/dist/jobs/decrypt.js",
  "./vendor/qpdf/dist/jobs/encrypt.js",
  "./vendor/qpdf/dist/jobs/info.js",
  "./vendor/qpdf/dist/jobs/job.js",
  "./vendor/qpdf/dist/jobs/linearize.js",
  "./vendor/qpdf/dist/jobs/merge.js",
  "./vendor/qpdf/dist/jobs/rotate.js",
  "./vendor/qpdf/dist/jobs/select-pages.js",
  "./vendor/qpdf/dist/jobs/split.js",
  "./vendor/qpdf/dist/wasm/meta.mjs",
  "./vendor/qpdf/dist/wasm/qpdf.mjs",
  "./vendor/qpdf/dist/wasm/qpdf.wasm",
  "./vendor/ocr/tesseract.min.js",
  "./vendor/ocr/worker.min.js",
  "./vendor/ocr/tesseract-core-simd-lstm.wasm.js",
  "./vendor/ocr/tesseract-core-simd-lstm.wasm",
  "./vendor/ocr/tesseract-core-lstm.wasm.js",
  "./vendor/ocr/tesseract-core-lstm.wasm",
  "./vendor/ocr/eng.traineddata.gz",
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
      fetch(event.request)
        .then((res) => {
          const clean = cleanResponse(res);
          if (clean && clean.status === 200) {
            const copy = clean.clone();
            caches.open(CACHE_NAME).then((c) => c.put("./", copy));
          }
          return clean;
        })
        .catch(() =>
          caches.match("./", { ignoreSearch: true, ignoreVary: true }),
        ),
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
