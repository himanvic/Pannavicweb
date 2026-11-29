# Pannavic Web Studio (`pannavicweb.pages.dev`)

Zero-upload, offline-first PDF & Image Workbench designed for modern browsers on **Windows, macOS, Linux, Android, iOS/iPadOS, tablets, and phones**.

## Offline via Bookmark OR Optional PWA (Anti-Hang Tuned)
- **Bookmark-only offline (Recommended for Low-Spec Laptops):** Visiting `https://pannavicweb.pages.dev` once caches the workbench and vendored PDF engines (`./vendor/*`) via `sw.js`. Re-opening your browser bookmark runs offline in a lightweight tab without forcing an installed PWA process.
- **Optional PWA Install:** Use **+ Install App** when your browser offers it, or on iOS/iPadOS Safari use **Share → Add to Home Screen**.
- **Updates:** The app checks for updates on launch, when returning to the app, and hourly while it is open. When a new service-worker version is ready, an app-wide notice appears in both browser tabs and installed PWAs. Choose **Refresh** to apply it now, or **Later** to hide the notice and schedule a refresh in three hours; the app waits until local files, active processing, and dialogs are cleared before reloading.
- **Low-Spec Safe Mode:** Automatically enables when `navigator.deviceMemory <= 4` (or toggle manually) to limit render DPI, yield between pages, and recycle `<canvas>` buffers so older laptops do not hang.

## Max Web Security Hardening (`_headers`)
- Strict `connect-src 'none'` on application pages, same-origin-only WebAssembly loading in the local QPDF worker, `COOP: same-origin`, `COEP: require-corp`, `CORP: same-origin`, `frame-ancestors 'none'`, and local-only file handling. PDF protection uses standard **AES-256 PDF encryption** with a unique passphrase of 16–127 UTF-8 bytes; no files are uploaded.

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
