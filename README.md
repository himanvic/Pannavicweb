# Pannavic Web Studio (`pannavicweb.pages.dev`)

Browser-based PDF & Image Workbench with on-device document processing, designed for modern browsers on **Windows, macOS, Linux, Android, iOS/iPadOS, tablets, and phones**. Offline use is available after the first visit and application assets are cached.

## Offline via Bookmark OR Optional PWA (Anti-Hang Tuned)
- **Bookmark-only offline (Recommended for Low-Spec Laptops):** Visit `https://pannavicweb.pages.dev` while online and allow the workbench and vendored PDF engines (`./vendor/*`) to cache via `sw.js`. Re-opening your browser bookmark can then work offline in a lightweight tab without forcing an installed PWA process.
- **Optional PWA Install:** Use **+ Install App** when your browser offers it, or on iOS/iPadOS Safari use **Share → Add to Home Screen**.
- **Updates:** The app checks for updates on launch, when returning to the app, and hourly while it is open. When a new service-worker version is ready, an app-wide notice appears in both browser tabs and installed PWAs. Choose **Refresh** to apply it now, or **Later** to hide the notice and schedule a refresh in three hours; the app waits until local files, active processing, and dialogs are cleared before reloading.
- **Low-Spec Safe Mode:** Automatically enables when `navigator.deviceMemory <= 4`, on small touch-enabled phones and tablets, or via the manual toggle. It limits PDF render resolution and photo preview size to reduce memory use on constrained devices.

## Max Web Security Hardening (`_headers`)
- Strict `connect-src 'none'` on application pages, same-origin-only WebAssembly loading in the local QPDF worker, `COOP: same-origin`, `COEP: require-corp`, `CORP: same-origin`, `frame-ancestors 'none'`, and local-only file handling. PDF protection uses standard **AES-256 PDF encryption** with a unique passphrase of 16–127 UTF-8 bytes. The app has no document-upload API; the service worker may fetch same-origin assets and updates while online.

## Tools Included
1. **Direct File Reader:** View PDFs (with Normal/Sepia/Night tones, zoom, and offline text extract), Images, CSV tables, JSON, Markdown, and Text files directly offline.
2. **Format Converter:** Convert `PDF → JPG/PNG pages`, `Photos → PDF`, and `Text/MD/CSV → Clean A4 PDF`.
3. **Target-KB Compress:** Binary-search PDF & photo compression under `< 200 KB`, `< 500 KB`, `1 MB`, or custom KB limits.
4. **Print-Saver Filter:** Side-by-side Before | After dark-slide inversion, Eco-Grey, and Crisp B&W ink-saving PDF export.
5. **2-Side ID Card → Single A4 PDF:** Upload or snap Front & Back onto a clean centered A4 printable sheet.
6. **True Pixel-Flattened Redaction & Batch Stamp:** Mouse, touch, and Apple Pencil blackout boxes permanently flattened as raster pixels.
7. **Merge, Split & Rotate:** Visual thumbnail grid combining mixed PDFs and photos.
8. **Side-by-Side PDF Compare:** Inspect two PDFs with optional pixel-level difference highlight overlay.
9. **AES-256 PDF Lock, Sanitization & SHA-256:** Create standard AES-256 encrypted PDFs from PDFs or photos, unlock password-protected PDFs without rasterizing their content, flatten PDF pages to drop attachments/forms/actions/scripts and source metadata, re-encode images to remove EXIF, and verify file checksums. Sanitized PDFs are image-only and no longer text-selectable.
10. **Apple Quick Convert:** Convert HEIC/HEIF photos, extract MOV/M4V frames, and extract embedded PDF previews from compatible `.pages`, `.numbers`, and `.key/.keynote` packages. iWork conversion remains fully local: if no PDF preview exists, the app asks the user to export through Apple Pages, Numbers, or Keynote instead of uploading to a server.

The local AES-256 PDF engine is QPDF WebAssembly 12.4.2, bundled from `@mssio/qpdf-wasm` 1.1.0 under Apache-2.0. Its license and third-party notices are in `vendor/qpdf/`.

## Production quality gates
- `npm test` runs local-asset/CSP checks and Playwright E2E tests in Chromium, Firefox, and WebKit. GitHub Actions runs the same gates on pushes and pull requests.
- E2E gates cover AES-256 PDF revision 6, invalid-password handling, selectable text after unlock, raster-only redaction output, offline QPDF use, CSP errors, and WCAG 2.1 AA checks.
- Redaction exports rasterize at 200 DPI, reject pages that exceed browser canvas guardrails, and verify that no text remains extractable before offering a download.
- `/security` documents the local-processing model and a reproducible privacy verification procedure. `/compatibility` separates automated checks from external PDF-reader validation that still requires real devices.
- QPDF and PDF.js execute their core PDF/WASM processing in workers. Canvas image encoding now uses a same-origin OffscreenCanvas worker when supported, with an explicit browser-native fallback; multi-page rendering and compression loops process one page/candidate at a time.

## Seasonal greetings
Add a fixed-date greeting by updating the local-date schedule in `app.js`, adding light and dark scoped colors in `styles.css`, and covering its date boundaries in `tests/security.spec.js`. Keep viewer, status, and error colors outside the seasonal rules; date-varying events need their exact dates maintained explicitly.
