import assert from "node:assert/strict";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { getPannavicWasm, decodeWasmBytes, supportsWasmSimd } from "../vendor/pannavic_wasm.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

// Minimal valid 1x1 JPEG bytes for PDF embedding parity test
const TINY_JPG = Buffer.from(
  "/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=",
  "base64"
);

test("WASM loads both scalar and SIMD binaries cleanly", async () => {
  const w = await getPannavicWasm();
  assert.equal(w.ready, true);
  assert.equal(w.abi, 20261222);
  assert.equal(supportsWasmSimd(), true);
  const scalar = decodeWasmBytes(false);
  const simd = decodeWasmBytes(true);
  assert.ok(scalar.length > 0 && simd.length > 0);
});

test("Phase 1: C++ idCardToPdf produces valid zero-metadata A4 PDF readable by pdf-lib", async () => {
  const w = await getPannavicWasm();
  const front = new Uint8Array(TINY_JPG);
  const back = new Uint8Array(TINY_JPG);

  for (const layout of [0, 1]) {
    const pdfBytes = w.idCardToPdf(front, back, { layout });
    assert.ok(pdfBytes.length > 500);
    const { PDFDocument } = require(path.join(root, "vendor", "pdf-lib.min.js"));
    const doc = await PDFDocument.load(pdfBytes);
    assert.equal(doc.getPageCount(), 1);
    const { width, height } = doc.getPage(0).getSize();
    assert.ok(Math.abs(width - 595.28) < 0.1);
    assert.ok(Math.abs(height - 841.89) < 0.1);
    assert.equal(doc.getTitle(), undefined);
    assert.equal(doc.getAuthor(), undefined);
  }
});

test("Phase 2: C++ constant-time SHA-256 matches NIST/OpenSSL vectors bit-for-bit", async () => {
  const w = await getPannavicWasm();
  const vectors = [
    "",
    "abc",
    "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq",
    "Pannavic Web C++20 Zero-Dependency WASM Crypto Check!".repeat(5),
  ];
  for (const text of vectors) {
    const input = Buffer.from(text, "utf8");
    const got = Buffer.from(w.sha256(new Uint8Array(input)));
    const expected = crypto.createHash("sha256").update(input).digest();
    assert.equal(got.toString("hex"), expected.toString("hex"));
  }
});

test("Phase 2: C++ constant-time AES-256-CBC matches OpenSSL bit-for-bit and rejects bad padding", async () => {
  const w = await getPannavicWasm();
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(16);
  const plaintext = Buffer.from("Sensitive Pannavic document payload #12345 — AES-256-CBC!", "utf8");

  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  const expectedCt = Buffer.concat([cipher.update(plaintext), cipher.final()]);

  const gotCt = Buffer.from(w.aes256CbcEncrypt(new Uint8Array(key), new Uint8Array(iv), new Uint8Array(plaintext)));
  assert.equal(gotCt.toString("hex"), expectedCt.toString("hex"));

  const gotPt = Buffer.from(w.aes256CbcDecrypt(new Uint8Array(key), new Uint8Array(iv), new Uint8Array(gotCt)));
  assert.equal(gotPt.toString("utf8"), plaintext.toString("utf8"));

  // Tamper final byte -> must reject bad PKCS#7 padding
  const badCt = new Uint8Array(gotCt);
  badCt[badCt.length - 1] ^= 0x01;
  assert.throws(() => w.aes256CbcDecrypt(new Uint8Array(key), new Uint8Array(iv), badCt));
});

test("Phase 3: Print-Saver mode 4 (luminance-preserving) whitens dark background and keeps hue", async () => {
  const w = await getPannavicWasm();
  // Pixel 0: dark slide bg (16, 20, 28) | Pixel 1: bright teal syntax text (20, 184, 166)
  const rgba = new Uint8Array([16, 20, 28, 255, 20, 184, 166, 255]);
  const ink = w.printFilter(rgba, 2, 4);
  assert.ok(ink >= 0 && ink <= 100);
  // Dark bg snapped to pure white paper
  assert.equal(rgba[0], 255);
  assert.equal(rgba[1], 255);
  assert.equal(rgba[2], 255);
  // Hue preserved on colored pixel (green channel remains highest)
  assert.ok(rgba[5] >= rgba[4] && rgba[5] >= rgba[6]);
});

test("Phase 3: Sobel autoCropBounds detects centered card inside white frame", async () => {
  const w = await getPannavicWasm();
  const imgW = 100, imgH = 100;
  const rgba = new Uint8Array(imgW * imgH * 4).fill(255);
  // Draw dark card rectangle at x=[20..79], y=[30..69]
  for (let y = 30; y < 70; y++) {
    for (let x = 20; x < 80; x++) {
      const idx = (y * imgW + x) * 4;
      rgba[idx] = 20; rgba[idx + 1] = 20; rgba[idx + 2] = 20; rgba[idx + 3] = 255;
    }
  }
  const rect = w.autoCropBounds(rgba, imgW, imgH, 120);
  assert.ok(rect.x >= 16 && rect.x <= 22, `unexpected x=${rect.x}`);
  assert.ok(rect.y >= 26 && rect.y <= 32, `unexpected y=${rect.y}`);
  assert.ok(rect.w >= 58 && rect.w <= 68, `unexpected w=${rect.w}`);
  assert.ok(rect.h >= 38 && rect.h <= 48, `unexpected h=${rect.h}`);
});
