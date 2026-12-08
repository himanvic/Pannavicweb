# Security Policy

## Architecture & Guarantees

**Pannavic Web Studio** is built to process sensitive documents entirely inside your browser with zero server uploads:

- **Zero Outbound Connections (`connect-src 'none'`):** Application pages (`/`, `/index.html`) enforce `connect-src 'none'`, `object-src 'none'`, `frame-src 'none'`, `frame-ancestors 'none'`, `base-uri 'none'`, and `form-action 'none'` in [`_headers`](_headers).
- **Cross-Origin Isolation & Local Workers:** Served with `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: require-corp`, and `Cross-Origin-Resource-Policy: same-origin`.
- **Self-Hosted Engines Only:** All WASM binaries and libraries (`QPDF WebAssembly 12.4.2`, `PDF.js`, `pdf-lib`, `Tesseract`) are bundled locally under `vendor/` and verified by `npm run test:assets` (no unverified external executable scripts).
- **True Pixel Redaction:** Redacted pages are rasterized and verified via text extraction before download so no hidden text remains selectable or copyable.
- **Standard AES-256 PDF Encryption:** Password protection uses local QPDF WebAssembly revision-6 AES-256 encryption.

Full technical details and verification steps are published at https://pannavicweb.pages.dev/security ([`security.html`](security.html)).

## Reporting a Vulnerability

If you discover a security or privacy issue (for example, a CSP bypass, XSS vector, or unintended network request):

1. **Please do not open a public GitHub Issue with exploit details.**
2. Report it privately using GitHub **Security Advisories**:  
   https://github.com/himanvic/Pannavicweb/security/advisories/new
3. Include clear reproduction steps and affected browser/OS versions.
