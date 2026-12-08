# Privacy Policy

**Pannavic Web Studio** (`https://pannavicweb.pages.dev/`) is designed so your documents never leave your device.

- **Zero Server Uploads:** There is no document-upload API, backend storage, or cloud processing. Every PDF, Office file, and image is read and processed locally in browser memory (RAM) via JavaScript and WebAssembly.
- **Network Enforcement:** Application pages enforce `connect-src 'none'` via Content Security Policy, preventing scripts from sending `fetch`, `XHR`, `WebSocket`, or `sendBeacon` requests.
- **No Analytics or Tracking:** No third-party analytics, advertising scripts, or tracking cookies are used.
- **Local Preferences Only:** Theme (`light` / `dark`) and basic UI preferences are stored only in your browser's local storage and can be cleared anytime.
- **Offline Caching:** When online, the Service Worker (`sw.js`) caches static app files locally so the studio continues working offline.
