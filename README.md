# Pannavic Web Studio

> **Live App:** https://pannavicweb.pages.dev/

An offline-first PDF, Office, and image studio built with WebAssembly and local browser workers. Every document is processed directly in device memory with **zero server uploads**.

---

## Core Tools

1. **Interactive Document Reader:** Read PDFs (continuous vertical **Scroll**, **Single**, and 3D-flip **Book** views), Word (`.docx`), PowerPoint (`.pptx`), Excel (`.xlsx` / `.csv`), and images. Includes `Ctrl + Wheel` zoom, search, ink/highlighter/shape drawing, draggable text notes, signature stamps, forensic clean save, and PNG export.
2. **Compress PDF to Target KB:** Multi-step search to hit exact portal upload limits (`100 KB`, `200 KB`, `500 KB`, `1 MB`, or custom KB) for single files or batch ZIP exports.
3. **Print-Saver Dark Slide Fix:** Side-by-side Before | After preview with dark-slide inversion, Eco-Grey, and Crisp B&W ink-saving PDF export.
4. **Convert & Export:** Convert `DOCX / PPTX / XLSX / CSV / Images -> PDF` or export PDF pages as `JPG` / `PNG`.
5. **2-Side ID Card -> A4:** Place front and back ID scans onto a centered, printable A4 PDF sheet.
6. **True Pixel Redact & Corner Stamp:** Draw, drag, corner-resize, or auto-mark emails/phones on PDF pages; exports rasterized pages with zero extractable text remaining.
7. **Merge, Split & Rotate:** Visual page-grid builder supporting 900+ mixed PDF and image pages, range filters, blank-page detection, and rotation.
8. **Side-by-Side PDF Compare:** Inspect two PDFs page by page with optional visual diff overlay.
9. **AES-256 PDF Lock, Scrub & Verify:** Standard AES-256 PDF encryption and decryption powered by QPDF WebAssembly, page flattening, EXIF metadata removal, and SHA-256 verification.

---

## Privacy & Security Architecture

- **Zero Server Uploads (`connect-src 'none'`):** Strict Content Security Policy blocks all outbound `fetch`, `XHR`, `WebSocket`, and `sendBeacon` connections from application pages.
- **Same-Origin Workers & Isolation:** `COOP: same-origin`, `COEP: require-corp`, `CORP: same-origin`, `frame-ancestors 'none'`, and bundled local libraries under `./vendor/` (including **QPDF WebAssembly 12.4.2** and **PDF.js**).
- **Offline Ready:** Service Worker (`sw.js`) caches all local assets for offline use after the first visit, with non-disruptive update prompts when a new version is ready.
- Documentation pages: [`/security`](https://pannavicweb.pages.dev/security), [`/compatibility`](https://pannavicweb.pages.dev/compatibility), and [`/llms.txt`](https://pannavicweb.pages.dev/llms.txt).

---

## Verification & Quality Gates

Run the full local audit and cross-browser Playwright test suite (`Chromium`, `Firefox`, `WebKit`):

```bash
npm install
npm test
```

- `npm run test:assets` verifies all HTML assets are local or SRI-protected, CSP disallows remote connections, and all required WASM/worker assets are precached.
- `npm run test:e2e` runs 78 automated end-to-end checks covering AES-256 encryption/decryption, raster-only redaction, target-KB compression, offline PWA loading, responsive layouts, and WCAG 2.1 AA accessibility.
