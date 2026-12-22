<p align="center">
  <img src="icon-192.png" alt="Pannavic Logo" width="84" height="84" />
</p>

<h1 align="center">Pannavic <sup><code>WEB</code></sup></h1>

<p align="center">
  <strong>Offline-first PDF, Office &amp; Image Studio in your browser — zero uploads, zero accounts, zero tracking.</strong>
</p>

<p align="center">
  <a href="https://pannavicweb.pages.dev">Launch Pannavic Web</a> •
  <a href="https://apps.microsoft.com/store/detail/9NT9LQCQTZC6">Windows App (Microsoft Store)</a> •
  <a href="https://pannavic.pages.dev">Pannavic Android</a> •
  <a href="https://pannavicweb.pages.dev/security">Security</a>
</p>

---

## Why Pannavic Web?

Most online PDF tools upload your private IDs, bank statements, and documents to remote cloud servers. **Pannavic Web processes 100% of every file locally inside your browser** using **C++20 WebAssembly** (`wasm32` + `-msimd128` SIMD with automatic scalar fallback), strict `connect-src 'none'` CSP, and cross-origin isolated workers (`COOP: same-origin`, `COEP: require-corp`).

---

## Core Tools

| Tool | What It Does |
| --- | --- |
| **Interactive Document Reader** | Read, scroll, flip, search, highlight, annotate, and sign PDFs, Office files, and images locally. |
| **Target-KB Compress** | Shrink PDFs & images to exact upload limits (`50 KB`, `100 KB`, `200 KB`, `500 KB`, or custom). |
| **Print-Saver Dark Slide Fix** | Convert dark-background lecture slides into crisp white pages while preserving natural photo/chart hues (C++20 luminance-preserving filter). |
| **Convert & Export** | Convert `DOCX`, `PPTX`, `XLSX`, `CSV`, and images to PDF, or export PDF pages as JPG/PNG. |
| **2-Side ID Card → A4** | Place front and back ID scans onto one clean, metadata-free A4 sheet powered by a zero-dependency C++20 PDF writer. |
| **True Pixel Redact** | Draw blackout boxes and permanently flatten pixels so underlying text cannot be copied. |
| **Merge, Split & Rotate** | Combine PDFs and images, reorder visually, rotate pages, and export. |
| **Side-by-Side Compare** | Compare two PDFs page-by-page locally with fast C++ RGBA diffing. |
| **AES-256 Lock, Scrub & Verify** | Password-protect or unlock PDFs locally, strip metadata, and verify SHA-256 hashes. |

---

## Architecture Highlights

- **Strict Offline CSP:** `connect-src 'none'` prevents outbound network requests by browser enforcement.
- **Modular C++20 WebAssembly (`cpp/` → `wasm/`):**
  - Dual-binary build via `cpp/build_wasm.ps1`: baseline scalar `pannavic_core.wasm` (every OS/browser including iOS `< 16.4`) + `-msimd128` SIMD `pannavic_core_simd.wasm` auto-selected via `WebAssembly.validate()`.
  - Includes constant-time SHA-256 & GF(2⁸) AES-256-CBC, zero-metadata A4 PDF writer, Sobel auto-crop, and hue-preserving Print-Saver with automatic `volatile` memory zeroization.
- **Cross-Platform:** Runs on **Windows, macOS, Linux, Android, and iOS (Safari 16.4+)**.

---

## Verification & Local Development

```bash
npm run test:assets                  # Offline asset, CSP, and sample PDF checks
node --test tests/wasm-core-parity.test.mjs  # C++20 WASM parity & NIST crypto tests
npm run test:e2e                     # Cross-browser Playwright E2E suite
```

---

## Creator & Credits

Built by **[Himanvic](https://github.com/himanvic)** — part of the **Pannavic** offline document suite (Web, Windows, Android, Edge & Firefox extensions).

- Website: [pannavicweb.pages.dev](https://pannavicweb.pages.dev)
- License: See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
