# Third-party notices

Pannavic Web bundles the following browser-side libraries. Their code is served
from this repository; no external CDN is required for application processing.

| Component | License and bundled notice |
|---|---|
| QPDF WebAssembly 12.4.2 (`@mssio/qpdf-wasm` 1.1.0) | Apache-2.0; full license and dependency notices: [`vendor/qpdf/LICENSE`](./vendor/qpdf/LICENSE) and [`vendor/qpdf/THIRD_PARTY_NOTICES.md`](./vendor/qpdf/THIRD_PARTY_NOTICES.md). |
| PDF.js | Apache-2.0; Mozilla Foundation copyright and license notice are embedded in [`vendor/pdf.min.mjs`](./vendor/pdf.min.mjs) and [`vendor/pdf.worker.min.mjs`](./vendor/pdf.worker.min.mjs). |
| pdf-lib | MIT; copyright 2019 Andrew Dillon; full license: [`vendor/pdf-lib.LICENSE`](./vendor/pdf-lib.LICENSE). |
| Tesseract.js (`tesseract.js` 7.0.0, `tesseract.js-core` 6.1.2, `@tesseract.js-data/eng`) | Apache-2.0; bundled locally in [`vendor/ocr/`](./vendor/ocr/). |

The repository's vendored `pdf-lib.min.js` does not record its upstream package
version. Verify that version against the upstream source before producing a
versioned release or software bill of materials.
