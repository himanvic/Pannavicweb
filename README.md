<div align="center">

# Pannavic Web Studio

Offline-first PDF, Office, and image studio running **100% on-device** with WebAssembly and **zero server uploads**.

[![Live App](https://img.shields.io/badge/Live%20App-pannavicweb.pages.dev-0A66FF?style=flat-square)](https://pannavicweb.pages.dev/)
[![Quality Gates](https://github.com/himanvic/Pannavicweb/actions/workflows/quality.yml/badge.svg)](https://github.com/himanvic/Pannavicweb/actions/workflows/quality.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Privacy: connect-src none](https://img.shields.io/badge/CSP-connect--src%20%27none%27-0F172A?style=flat-square)](SECURITY.md)
[![Offline PWA](https://img.shields.io/badge/Offline-PWA%20Ready-6366F1?style=flat-square)](https://pannavicweb.pages.dev/compatibility)

[**Open App**](https://pannavicweb.pages.dev/) &bull; [**Security Architecture**](https://pannavicweb.pages.dev/security) &bull; [**Compatibility**](https://pannavicweb.pages.dev/compatibility) &bull; [**Privacy Policy**](PRIVACY.md) &bull; [**Report Issue**](https://github.com/himanvic/Pannavicweb/issues)

</div>

---

## Core Tools

1. **Interactive Document Reader:** Read PDFs (continuous vertical **Scroll**, **Single**, and 3D-flip **Book** views), Word (`.docx`), PowerPoint (`.pptx`), Excel (`.xlsx` / `.csv`), and images. Includes `Ctrl + Wheel` zoom, search, ink/highlighter/shape drawing, draggable text notes, signature stamps, forensic clean save, and PNG export.
2. **Compress PDF to Target KB:** Multi-step search to hit exact upload limits (`100 KB`, `200 KB`, `500 KB`, `1 MB`, or custom KB) for single files or batch ZIP exports.
3. **Print-Saver Dark Slide Fix:** Side-by-side Before | After preview with dark-slide inversion, Eco-Grey, and Crisp B&W ink-saving PDF export.
4. **Convert & Export:** Convert `DOCX / PPTX / XLSX / CSV / Images -> PDF` or export PDF pages as `JPG` / `PNG`.
5. **2-Side ID Card -> A4:** Place front and back ID scans onto a centered, printable A4 PDF sheet.
6. **True Pixel Redact & Corner Stamp:** Draw, drag, corner-resize, or auto-mark emails/phones on PDF pages; exports rasterized pages with zero extractable text remaining.
7. **Merge, Split & Rotate:** Visual page-grid builder supporting 900+ mixed PDF and image pages, range filters, blank-page detection, and rotation.
8. **Side-by-Side PDF Compare:** Inspect two PDFs page by page with optional visual diff overlay.
9. **AES-256 PDF Lock, Scrub & Verify:** Standard AES-256 PDF encryption and decryption powered by **QPDF WebAssembly 12.4.2**, page flattening, EXIF metadata removal, and SHA-256 verification.

---

## Security, Privacy & Updates

- **Zero Server Uploads (`connect-src 'none'`):** Strict Content Security Policy in [`_headers`](_headers) blocks all outbound `fetch`, `XHR`, `WebSocket`, and `sendBeacon` connections from application pages. See [`SECURITY.md`](SECURITY.md) and [`PRIVACY.md`](PRIVACY.md).
- **Cross-Origin Isolation & Local Engines:** Enforces `COOP: same-origin`, `COEP: require-corp`, `CORP: same-origin`, `frame-ancestors 'none'`, `Referrer-Policy: no-referrer`, and bundled local WASM/worker assets under `vendor/`.
- **Offline & Safe App Updates:** Service Worker (`sw.js`) caches static assets locally for offline use after the first visit and displays a non-disruptive update banner (`Refresh` / `Later`) without interrupting active local files.
- **Crawler & AI Discoverability:** [`robots.txt`](robots.txt), [`sitemap.xml`](sitemap.xml), and [`llms.txt`](llms.txt).

---

## Verification & Quality Gates

Run the full local asset/CSP audit and cross-browser Playwright suite (`Chromium`, `Firefox`, `WebKit`):

```bash
npm install
npm test
```

- `npm run test:assets` verifies all HTML references are local or SRI-protected, CSP blocks remote connections, and WASM/worker assets are precached.
- `npm run test:e2e` runs 78 automated end-to-end checks covering AES-256 encryption/decryption, raster-only redaction, target-KB compression, offline PWA loading, responsive layouts, and WCAG 2.1 AA accessibility.

---

## Copyright, License & Attribution

Copyright &copy; 2026 **Himanvic** ([`@himanvic`](https://github.com/himanvic)). Licensed under the [**MIT License**](LICENSE).

> **Open-source & copyable with credit:** You are free to copy, fork, modify, and self-host this project under the MIT License — just keep the original `LICENSE` and copyright notice intact. If you reuse or deploy Pannavic Web, a visible credit or link back to [**Himanvic / Pannavicweb**](https://github.com/himanvic/Pannavicweb) (`https://pannavicweb.pages.dev/`) is deeply appreciated:
>
> ```text
> Based on Pannavic Web by Himanvic (https://github.com/himanvic/Pannavicweb) — MIT License
> ```

Bundled open-source libraries (**QPDF WebAssembly**, **PDF.js**, **pdf-lib**, **Tesseract**, etc.) remain under their respective licenses — see [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
