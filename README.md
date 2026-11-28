# Pannavic Web Studio (`pannavicweb.pages.dev`)

Zero-upload, offline-first PDF & Image Workbench designed adaptively for **Desktop (Windows / macOS / Linux)**, **iPad / Tablets**, and **iOS / Mobile browsers**.

## Offline via Bookmark OR Optional PWA (Anti-Hang Tuned)
- **Bookmark-only offline (Recommended for Low-Spec Laptops):** Visiting `https://pannavicweb.pages.dev` once caches the workbench and vendored PDF engines (`./vendor/*`) via `sw.js`. Re-opening your browser bookmark runs offline in a lightweight tab without forcing an installed PWA process.
- **Optional Desktop PWA Install:** On capable laptops, click **+ Install Desktop App (Optional)** in the sidebar (triggers `beforeinstallprompt`), or on iPad/iOS Safari use **Share → Add to Home Screen**.
- **Low-Spec Safe Mode:** Automatically enables when `navigator.deviceMemory <= 4` (or toggle manually) to limit render DPI, yield between pages, and recycle `<canvas>` buffers so older laptops do not hang.

## Max Web Security Hardening (`_headers`)
- Strict `connect-src 'none'` on pages (zero outbound requests), `COOP: same-origin`, `COEP: require-corp`, `CORP: same-origin`, `frame-ancestors 'none'`, ephemeral RAM-only buffers zeroized on clear/exit, and stateless **600k-round PBKDF2 + AES-256-GCM `.pvault` file encryption**.

## Tools Included
1. **Direct File Reader:** View PDFs (with Normal/Sepia/Night tones, zoom, and offline text extract), Images, CSV tables, JSON, Markdown, and Text files directly offline.
2. **Format Converter:** Convert `PDF → JPG/PNG pages`, `Photos → PDF`, and `Text/MD/CSV → Clean A4 PDF`.
3. **Target-KB Compress:** Binary-search PDF & photo compression under `< 200 KB`, `< 500 KB`, `1 MB`, or custom KB limits.
4. **Print-Saver Filter:** Side-by-side Before | After dark-slide inversion, Eco-Grey, and Crisp B&W ink-saving PDF export.
5. **2-Side ID Card → Single A4 PDF:** Upload or snap Front & Back onto a clean centered A4 printable sheet.
6. **True Pixel-Flattened Redaction & Batch Stamp:** Mouse, touch, and Apple Pencil blackout boxes permanently flattened as raster pixels.
7. **Merge, Split & Rotate:** Visual thumbnail grid combining mixed PDFs and photos.
8. **Side-by-Side PDF Compare:** Inspect two PDFs with optional pixel-level difference highlight overlay.
9. **Stateless `.pvault` Encryptor, Metadata Scrubber & SHA-256:** Lock/unlock `.pvault` files locally (`600k` PBKDF2 AES-256-GCM), erase metadata/EXIF, and verify file checksums.
