import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (filename) => readFile(path.join(root, filename), "utf8");
const require = createRequire(import.meta.url);

test("HTML resource references are local or protected by Subresource Integrity", async () => {
  const htmlFiles = ["index.html", "security.html", "compatibility.html"];
  for (const filename of htmlFiles) {
    const html = await read(filename);
    const tags = html.match(/<(?:script|link|img|source|iframe)\b[^>]*>/gi) || [];
    for (const tag of tags) {
      const isCanonicalLink = /^<link\b/i.test(tag) && /\brel\s*=\s*["']canonical["']/i.test(tag);
      const isExternalResource = !isCanonicalLink && /\b(?:src|href)\s*=\s*["']https?:\/\//i.test(tag);
      if (isExternalResource) {
        assert.match(tag, /\bintegrity\s*=/i, `${filename} has an external resource without SRI`);
      }
      const resource = tag.match(/\b(?:src|href)\s*=\s*["']([^"']+)["']/i)?.[1];
      if (!resource || /^(?:https?:|data:|blob:|#|mailto:|javascript:)/i.test(resource)) continue;
      const localPath = resource.split(/[?#]/, 1)[0].replace(/^\/+/, "");
      if (!localPath) continue;
      await access(path.join(root, localPath));
    }
  }
});

test("application code does not fetch or import remote executable assets", async () => {
  const sources = await Promise.all(["app.js", "sw.js", "styles.css"].map(read));
  const remoteLoads = [
    /fetch\s*\(\s*["'`]https?:\/\//i,
    /import\s*\(\s*["'`]https?:\/\//i,
    /new\s+Worker\s*\(\s*["'`]https?:\/\//i,
    /@import\s+(?:url\()?["']?https?:\/\//i,
    /url\(\s*["']?https?:\/\//i,
  ];
  for (const source of sources) {
    for (const pattern of remoteLoads) assert.doesNotMatch(source, pattern);
  }
});

test("QPDF worker, PDF.js worker, and WASM are included in offline precache", async () => {
  const serviceWorker = await read("sw.js");
  for (const asset of [
    "./image-worker.js",
    "./vendor/qpdf/dist/worker.js",
    "./vendor/pdf.worker.min.mjs",
    "./vendor/qpdf/dist/wasm/qpdf.wasm",
  ]) {
    assert.ok(serviceWorker.includes(`"${asset}"`), `${asset} is missing from PRECACHE_ASSETS`);
    await access(path.join(root, asset.replace(/^\.\//, "")));
  }
  await access(path.join(root, "THIRD_PARTY_NOTICES.md"));
});

test("interactive sample is an embedded two-page PDF under 100 KB", async () => {
  const app = await read("app.js");
  const match = app.match(/const SAMPLE_PDF_BASE64 = "([A-Za-z0-9+/=]+)";/);
  assert.ok(match, "sample PDF base64 is missing");
  const bytes = Buffer.from(match[1], "base64");
  assert.ok(bytes.length > 0 && bytes.length < 100 * 1024);
  const { PDFDocument } = require(path.join(root, "vendor", "pdf-lib.min.js"));
  const pdf = await PDFDocument.load(bytes);
  assert.equal(pdf.getPageCount(), 2);

  const serviceWorker = await read("sw.js");
  assert.doesNotMatch(app, /from "\.\/sample-pdf-data\.js"/);
  assert.doesNotMatch(serviceWorker, /sample-pdf-data\.js/);
});

test("the app CSP permits local workers and disallows remote connections", async () => {
  const headers = await read("_headers");
  assert.match(headers, /worker-src 'self'/);
  assert.match(headers, /connect-src 'none'/);
  assert.match(headers, /object-src 'none'/);
  assert.match(headers, /frame-ancestors 'none'/);
});
