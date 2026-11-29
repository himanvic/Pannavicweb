// Zero-upfront-bloat lazy loaders: PDF.js (352KB), pdf-lib (525KB), and C++ WASM load ONLY on first tool use.
let pdfjsLib = null;
let _pdfJsPromise = null;
async function ensurePdfJs() {
  if (pdfjsLib) return pdfjsLib;
  if (!_pdfJsPromise) {
    _pdfJsPromise = import("./vendor/pdf.min.mjs").then((mod) => {
      mod.GlobalWorkerOptions.workerSrc = "./vendor/pdf.worker.min.mjs";
      pdfjsLib = mod;
      return mod;
    });
  }
  return _pdfJsPromise;
}

let wasmCore = null;
let _wasmPromise = null;
async function ensureWasmCore() {
  if (wasmCore) return wasmCore;
  if (!_wasmPromise) {
    _wasmPromise = import("./vendor/pannavic_wasm.js")
      .then((mod) => mod.getPannavicWasm())
      .then((w) => {
        wasmCore = w;
        return w;
      })
      .catch(() => null);
  }
  return _wasmPromise;
}

let PDFDocument,
  PDFName,
  PDFHexString,
  PDFNumber,
  PDFArray,
  PDFDict,
  PDFString,
  PDFRawStream,
  degrees,
  rgb,
  StandardFonts;
let _pdfLibPromise = null;
async function ensurePdfLib() {
  if (PDFDocument) return window.PDFLib;
  if (!_pdfLibPromise) {
    _pdfLibPromise = new Promise((resolve, reject) => {
      if (window.PDFLib) {
        ({
          PDFDocument,
          PDFName,
          PDFHexString,
          PDFNumber,
          PDFArray,
          PDFDict,
          PDFString,
          PDFRawStream,
          degrees,
          rgb,
          StandardFonts,
        } = window.PDFLib);
        return resolve(window.PDFLib);
      }
      const s = document.createElement("script");
      s.src = "./vendor/pdf-lib.min.js";
      s.onload = () => {
        ({
          PDFDocument,
          PDFName,
          PDFHexString,
          PDFNumber,
          PDFArray,
          PDFDict,
          PDFString,
          PDFRawStream,
          degrees,
          rgb,
          StandardFonts,
        } = window.PDFLib);
        resolve(window.PDFLib);
      };
      s.onerror = () =>
        reject(new Error("Failed to load local pdf-lib engine."));
      document.head.appendChild(s);
    });
  }
  return _pdfLibPromise;
}

// ---------------- Theme Dropdown (Auto System | Light | Dark) & Service Worker ----------------
const root = document.documentElement;
const systemMedia = window.matchMedia("(prefers-color-scheme: dark)");
const themeMenuBtn = document.getElementById("themeMenuBtn");
const themeMenu = document.getElementById("themeMenu");
const activeThemeIcon = document.getElementById("activeThemeIcon");

const THEME_SVGS = {
  system: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  light: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>`,
  dark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
};

function closeThemeMenu() {
  if (themeMenu) themeMenu.hidden = true;
  themeMenuBtn?.setAttribute("aria-expanded", "false");
}

function applyThemeChoice(choice, persist = true) {
  const mode = THEME_SVGS[choice] ? choice : "system";
  if (persist) localStorage.setItem("pannavicweb_theme", mode);
  const resolvedDark =
    mode === "dark" || (mode === "system" && systemMedia.matches);
  if (resolvedDark) root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");

  if (activeThemeIcon) activeThemeIcon.innerHTML = THEME_SVGS[mode];
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === mode);
  });
}

applyThemeChoice(localStorage.getItem("pannavicweb_theme") || "system", false);
systemMedia.addEventListener("change", () => {
  if ((localStorage.getItem("pannavicweb_theme") || "system") === "system") {
    applyThemeChoice("system", false);
  }
});

themeMenuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const nextOpen = themeMenu.hidden;
  themeMenu.hidden = !nextOpen;
  themeMenuBtn.setAttribute("aria-expanded", String(nextOpen));
});
document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyThemeChoice(btn.dataset.themeChoice, true);
    closeThemeMenu();
  });
});
document.addEventListener("click", (e) => {
  if (!document.getElementById("themeDropdown")?.contains(e.target))
    closeThemeMenu();
});

const offlineText = document.getElementById("offlineStatusText");
function refreshConnectionBanner() {
  if (!offlineText) return;
  if (!navigator.onLine) {
    offlineText.textContent = "Offline";
  } else if (
    "serviceWorker" in navigator &&
    navigator.serviceWorker.controller
  ) {
    offlineText.textContent = "Local";
  } else {
    offlineText.textContent = "Local";
  }
}
window.addEventListener("online", refreshConnectionBanner);
window.addEventListener("offline", refreshConnectionBanner);

if ("serviceWorker" in navigator) {
  const hadController = !!navigator.serviceWorker.controller;

  navigator.serviceWorker
    .register("./sw.js")
    .then((reg) => {
      refreshConnectionBanner();
      reg.addEventListener("updatefound", () => {
        reg.installing?.addEventListener(
          "statechange",
          refreshConnectionBanner,
        );
      });

      // check for a new version when the user returns to the tab, and every hour
      const checkForUpdate = () => reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) checkForUpdate();
      });
      setInterval(checkForUpdate, 60 * 60 * 1000);
    })
    .catch(() => {
      if (offlineText) offlineText.textContent = "Local";
    });

  // reload once when a new version takes over
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}
refreshConnectionBanner();

// Optional PWA Install (Only offered when browser allows; bookmark tab always works lighter for low-spec laptops)
let deferredPrompt = null;
const pwaInstallBtn = document.getElementById("pwaInstallBtn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (pwaInstallBtn) pwaInstallBtn.hidden = false;
});
pwaInstallBtn?.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  pwaInstallBtn.hidden = true;
});

// ---------------- Scroll Progress, Bidirectional Reveal, Spotlight & Companion Card ----------------
const scrollProgress = document.getElementById("scrollProgress");
const floatScrollBtn = document.getElementById("floatScrollBtn");

let scrollTick = false;
window.addEventListener(
  "scroll",
  () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      scrollTick = false;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      if (scrollProgress) scrollProgress.style.transform = `scaleX(${ratio})`;
      if (floatScrollBtn)
        floatScrollBtn.classList.toggle("visible", window.scrollY > 220);
    });
  },
  { passive: true },
);

floatScrollBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  },
  { threshold: 0.06 },
);

document
  .querySelectorAll(".reveal-item")
  .forEach((el) => revealObserver.observe(el));

document.querySelectorAll(".hub-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

const promoBanner = document.getElementById("androidPromoBanner");
if (promoBanner && sessionStorage.getItem("pannavic_promo_dismissed") === "1") {
  promoBanner.hidden = true;
}
document.getElementById("dismissPromoBtn")?.addEventListener("click", () => {
  if (promoBanner) promoBanner.hidden = true;
  sessionStorage.setItem("pannavic_promo_dismissed", "1");
});
// ---------------- Top Navigation & Hub View Switching ----------------
const hubView = document.getElementById("hubView");
const studioView = document.getElementById("studioView");

function syncNavPills(activeView) {
  document.querySelectorAll(".nav-pill").forEach((btn) => {
    const isHubBtn = btn.dataset.view === "hub";
    const match =
      activeView === "hub" ? isHubBtn : btn.dataset.tool === state.tool;
    btn.classList.toggle("active", match);
  });
}

function resetWorkspaceSession() {
  wipeSessionMemory();
  if (primaryInput) primaryInput.value = "";
  if (actionStatus) actionStatus.textContent = "";
}

function openHub() {
  resetWorkspaceSession();
  if (hubView) {
    hubView.hidden = false;
    hubView.classList.remove("view-animate");
    void hubView.offsetWidth;
    hubView.classList.add("view-animate");
  }
  if (studioView) studioView.hidden = true;
  syncNavPills("hub");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTool(toolKey) {
  if (
    toolKey !== state.tool ||
    state.files.length > 0 ||
    state.orgPages.length > 0
  ) {
    resetWorkspaceSession();
  }
  state.tool = toolKey;
  state.cancelRequested = true;
  state.readerPage = 1;
  state.readerZoom = 1.0;
  state.redactPage = 1;
  state.comparePage = 1;
  if (hubView) hubView.hidden = true;
  if (studioView) {
    studioView.hidden = false;
    studioView.classList.remove("view-animate");
    void studioView.offsetWidth;
    studioView.classList.add("view-animate");
  }
  syncNavPills("studio");
  renderCurrentTool();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("goHomeBtn")?.addEventListener("click", openHub);
document.getElementById("backToHubBtn")?.addEventListener("click", openHub);

document.querySelectorAll("[data-tool]").forEach((btn) => {
  btn.addEventListener("click", () => openTool(btn.dataset.tool));
});
document.querySelector('[data-view="hub"]')?.addEventListener("click", openHub);

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && studioView && !studioView.hidden) {
    openHub();
  }
});

// ---------------- Adaptive Low-Spec Anti-Hang State ----------------
const lowRamToggle = document.getElementById("lowRamToggle");
const autoLowRam =
  (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
  (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

const state = {
  tool: "reader",
  lowRam: Boolean(autoLowRam),
  cancelRequested: false,
  files: [], // { name, bytes, type }
  readerPage: 1,
  readerZoom: 1.0,
  readerTone: "normal",
  readerTextOut: "",
  convertOutFormat: "jpg",
  targetKb: 200,
  printMode: "invert",
  idFront: null,
  idBack: null,
  redactPage: 1,
  redactPdfDoc: null,
  redactRects: {},
  redactStampText: "",
  orgPages: [],
  compareA: null,
  compareB: null,
  comparePage: 1,
  compareShowDiff: true,
};

if (lowRamToggle) {
  lowRamToggle.checked = state.lowRam;
  lowRamToggle.addEventListener("change", () => {
    state.lowRam = lowRamToggle.checked;
    setStatus(
      state.lowRam
        ? "Low-RAM Safe Mode ON (lighter DPI & UI yielding enabled)."
        : "High-Performance Mode ON.",
    );
  });
}

const workspaceStage = document.getElementById("workspaceStage");
const inspectorBody = document.getElementById("inspectorBody");
const inspectorTitle = document.getElementById("inspectorTitle");
const toolHeading = document.getElementById("toolHeading");
const actionStatus = document.getElementById("actionStatus");
const primaryInput = document.getElementById("primaryFileInput");
const primaryDropZone = document.getElementById("primaryDropZone");
const dropTitle = document.getElementById("dropTitle");
const dropSubtitle = document.getElementById("dropSubtitle");

function setStatus(msg) {
  if (actionStatus) actionStatus.textContent = msg;
}

function escapeHtml(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
}

function safeCssColor(val, fallback = "#111827") {
  const s = String(val || "").trim();
  if (s === "transparent" || /^#[0-9a-fA-F]{3,8}$/.test(s)) return s;
  return fallback;
}

function safeDownloadName(name, fallback = "document") {
  return (
    String(name || fallback)
      .replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")
      .slice(0, 180) || fallback
  );
}

function assertSafeDocumentBytes(bytes, fileName = "") {
  if (!(bytes instanceof Uint8Array) || bytes.length === 0) {
    throw new Error("Empty or unreadable file.");
  }
  const b0 = bytes[0],
    b1 = bytes[1],
    b2 = bytes[2],
    b3 = bytes[3];
  // Block disguised binary executables (PE/DOS MZ, ELF binaries, Mach-O)
  if (
    (b0 === 0x4d && b1 === 0x5a) ||
    (b0 === 0x7f && b1 === 0x45 && b2 === 0x4c && b3 === 0x46)
  ) {
    throw new Error(`Blocked binary executable disguised as "${fileName}".`);
  }
  if (
    (b0 === 0xfe && b1 === 0xed && b2 === 0xfa) ||
    (b0 === 0xcf && b1 === 0xfa && b2 === 0xed)
  ) {
    throw new Error(`Blocked Mach-O executable disguised as "${fileName}".`);
  }
  const headText = new TextDecoder("latin1").decode(
    bytes.subarray(0, Math.min(2048, bytes.length)),
  );
  if (/^\s*<\?php/i.test(headText)) {
    throw new Error(
      `Blocked server script payload ("<?php") in "${fileName}".`,
    );
  }
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".pdf") && !headText.includes("%PDF-")) {
    throw new Error(`"${fileName}" does not have a valid %PDF- header.`);
  }
  if (
    /\.(docx|pptx|xlsx|xlsm)$/i.test(lower) &&
    !(b0 === 0x50 && b1 === 0x4b)
  ) {
    if (b0 === 0xd0 && b1 === 0xcf && b2 === 0x11 && b3 === 0xe0) {
      throw new Error(
        `"${fileName}" appears to be password-encrypted or legacy binary Office format, which cannot be opened in-browser.`,
      );
    }
    throw new Error(`"${fileName}" is not a valid ZIP/OpenXML container.`);
  }
  if (lower.endsWith(".svg")) {
    const fullHead = new TextDecoder("utf-8", { fatal: false }).decode(
      bytes.subarray(0, Math.min(bytes.length, 262144)),
    );
    if (
      /<script[\s>]|<foreignObject[\s>]|javascript:|on[a-z]+\s*=/i.test(
        fullHead,
      )
    ) {
      throw new Error(
        `Blocked active script content inside SVG "${fileName}".`,
      );
    }
  }
}

function safeParseXml(xmlStr) {
  if (!xmlStr) return null;
  // Strip DOCTYPE/ENTITY declarations to prevent XML entity expansion / Billion Laughs DoS
  const cleaned = String(xmlStr).replace(/<!(?:DOCTYPE|ENTITY)[^>]*>/gi, "");
  return new DOMParser().parseFromString(cleaned, "application/xml");
}

function fmtSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function yieldUi() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function freeCanvas(canvas) {
  if (!canvas) return;
  canvas.width = 0;
  canvas.height = 0;
}

const transientBlobUrls = [];
function trackBlobUrl(url) {
  if (url) transientBlobUrls.push(url);
  return url;
}
function revokeTransientUrls() {
  while (transientBlobUrls.length) {
    try {
      URL.revokeObjectURL(transientBlobUrls.pop());
    } catch {}
  }
}

async function destroySharedPdf() {
  const prev = state.sharedPdfDoc;
  state.sharedPdfDoc = null;
  if (prev?.doc) {
    try {
      await prev.doc.destroy();
    } catch {}
  }
}

function askPdfPasswordModal(fileName, wrongAttempt = false) {
  const modal = document.getElementById("pdfPwModal");
  const fileEl = document.getElementById("pwModalFile");
  const inputEl = document.getElementById("pwModalInput");
  const errEl = document.getElementById("pwModalErr");
  const toggleBtn = document.getElementById("pwModalToggle");
  const cancelBtn = document.getElementById("pwModalCancel");
  const unlockBtn = document.getElementById("pwModalUnlock");

  if (!modal || !inputEl) return Promise.resolve(null);
  fileEl.textContent = `Enter password to unlock "${fileName}" locally in memory.`;
  inputEl.value = "";
  inputEl.type = "password";
  if (toggleBtn) toggleBtn.textContent = "Show";
  if (errEl) {
    errEl.hidden = !wrongAttempt;
    errEl.textContent = wrongAttempt
      ? "Incorrect password. Please try again."
      : "";
  }
  modal.hidden = false;
  setTimeout(() => inputEl.focus(), 20);

  return new Promise((resolve) => {
    const cleanup = (res) => {
      modal.hidden = true;
      inputEl.value = "";
      unlockBtn?.removeEventListener("click", onSubmit);
      cancelBtn?.removeEventListener("click", onCancel);
      toggleBtn?.removeEventListener("click", onToggle);
      inputEl.removeEventListener("keydown", onKey);
      resolve(res);
    };
    const onSubmit = () => {
      if (inputEl.value) cleanup(inputEl.value);
    };
    const onCancel = () => cleanup(null);
    const onToggle = () => {
      const show = inputEl.type === "password";
      inputEl.type = show ? "text" : "password";
      toggleBtn.textContent = show ? "Hide" : "Show";
    };
    const onKey = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        onSubmit();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
      }
    };
    unlockBtn?.addEventListener("click", onSubmit);
    cancelBtn?.addEventListener("click", onCancel);
    toggleBtn?.addEventListener("click", onToggle);
    inputEl.addEventListener("keydown", onKey);
  });
}

async function openPdfDocSmart(fileObj) {
  const pj = await ensurePdfJs();
  let password = fileObj.password || undefined;
  let wrongAttempt = false;
  while (true) {
    try {
      const doc = await pj.getDocument({
        data: fileObj.bytes.slice(),
        password,
        enableXfa: false,
      }).promise;
      fileObj.password = password;
      return doc;
    } catch (err) {
      if (err?.name !== "PasswordException") throw err;
      const entered = await askPdfPasswordModal(fileObj.name, wrongAttempt);
      if (entered === null) {
        const cancelErr = new Error("Password prompt cancelled.");
        cancelErr.isCancelled = true;
        throw cancelErr;
      }
      password = entered;
      wrongAttempt = true;
    }
  }
}

async function getSharedPdfDoc(fileObj) {
  if (state.sharedPdfDoc && state.sharedPdfDoc.bytes === fileObj.bytes) {
    return state.sharedPdfDoc.doc;
  }
  await destroySharedPdf();
  const doc = await openPdfDocSmart(fileObj);
  state.sharedPdfDoc = { bytes: fileObj.bytes, doc };
  return doc;
}

function bindSlotDrop(slotEl, onFiles) {
  if (!slotEl) return;
  slotEl.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.stopPropagation();
    slotEl.classList.add("drag-over");
  });
  slotEl.addEventListener("dragleave", () =>
    slotEl.classList.remove("drag-over"),
  );
  slotEl.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();
    slotEl.classList.remove("drag-over");
    if (e.dataTransfer?.files?.length) onFiles(e.dataTransfer.files);
  });
}

function wipeSessionMemory() {
  state.cancelRequested = true;
  revokeTransientUrls();
  destroySharedPdf();
  state.cachedPptx = null;
  for (const f of state.files) {
    if (f.bytes?.fill) f.bytes.fill(0);
    f.password = "";
  }
  state.files = [];
  if (state.idFront?.url) URL.revokeObjectURL(state.idFront.url);
  if (state.idBack?.url) URL.revokeObjectURL(state.idBack.url);
  state.idFront = null;
  state.idBack = null;
  if (state.redactPdfDoc) {
    try {
      state.redactPdfDoc.destroy();
    } catch {}
  }
  state.redactPdfDoc = null;
  state.redactRects = {};
  for (const pg of state.orgPages) {
    if (pg.thumbUrl?.startsWith("blob:")) URL.revokeObjectURL(pg.thumbUrl);
  }
  state.orgPages = [];
  if (state.compareA?.doc) {
    try {
      state.compareA.doc.destroy();
    } catch {}
  }
  if (state.compareB?.doc) {
    try {
      state.compareB.doc.destroy();
    } catch {}
  }
  state.compareA = null;
  state.compareB = null;
  state.readerTextOut = "";
  try {
    wasmCore?.reset(true);
  } catch {}
}
window.addEventListener("pagehide", wipeSessionMemory);

function performDirectDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function askSaveFilenameModal(defaultName, sizeBytes) {
  return new Promise((resolve) => {
    const modal = document.getElementById("saveRenameModal");
    const subEl = document.getElementById("saveRenameSub");
    const input = document.getElementById("saveRenameInput");
    const okBtn = document.getElementById("saveRenameConfirm");
    const cancelBtn = document.getElementById("saveRenameCancel");
    if (!modal || !input || !okBtn || !cancelBtn) {
      resolve(defaultName);
      return;
    }

    const extMatch = defaultName.match(/(\.[^.]+)$/);
    const ext = extMatch ? extMatch[1] : "";
    if (subEl)
      subEl.textContent = `Ready to save (${fmtSize(sizeBytes)}) — rename or press Download.`;
    input.value = defaultName;
    modal.hidden = false;
    setTimeout(() => {
      input.focus();
      const stemEnd = ext
        ? defaultName.length - ext.length
        : defaultName.length;
      input.setSelectionRange(0, Math.max(0, stemEnd));
    }, 30);

    const cleanup = (val) => {
      modal.hidden = true;
      okBtn.removeEventListener("click", onConfirm);
      cancelBtn.removeEventListener("click", onCancel);
      input.removeEventListener("keydown", onKey);
      modal.removeEventListener("click", onBackdrop);
      resolve(val);
    };
    const onConfirm = () => {
      let clean = input.value.trim().replace(/[\\/:*?"<>|]/g, "_");
      if (!clean) clean = defaultName;
      if (ext && !clean.toLowerCase().endsWith(ext.toLowerCase())) {
        clean += ext;
      }
      cleanup(clean);
    };
    const onCancel = () => cleanup(null);
    const onKey = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        onConfirm();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
      }
    };
    const onBackdrop = (e) => {
      if (e.target === modal) onCancel();
    };

    okBtn.addEventListener("click", onConfirm);
    cancelBtn.addEventListener("click", onCancel);
    input.addEventListener("keydown", onKey);
    modal.addEventListener("click", onBackdrop);
  });
}

function triggerDownload(
  bytesOrBlob,
  filename,
  mime = "application/pdf",
  skipPrompt = false,
) {
  const blob =
    bytesOrBlob instanceof Blob
      ? bytesOrBlob
      : new Blob([bytesOrBlob], { type: mime });
  if (skipPrompt) {
    performDirectDownload(blob, filename);
    return;
  }
  askSaveFilenameModal(filename, blob.size).then((chosenName) => {
    if (!chosenName) {
      setStatus("Download cancelled.");
      return;
    }
    performDirectDownload(blob, chosenName);
    setStatus(`Saved "${chosenName}" (${fmtSize(blob.size)}).`);
  });
}

async function fileToImage(file) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = rej;
    img.src = url;
  });
  return {
    name: file.name,
    url,
    img,
    bytes: new Uint8Array(await file.arrayBuffer()),
  };
}

function canvasToBlobBytes(canvas, mime = "image/jpeg", quality = 0.88) {
  return new Promise((resolve) => {
    canvas.toBlob(
      async (blob) => {
        resolve(new Uint8Array(await blob.arrayBuffer()));
      },
      mime,
      quality,
    );
  });
}

async function computeSha256Hex(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function applyCanvasPrintFilter(ctx, width, height, mode) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const d = imgData.data;
  const modeCode =
    mode === "invert" ? 1 : mode === "eco" ? 2 : mode === "threshold" ? 3 : 0;

  if (wasmCore && modeCode > 0) {
    try {
      const inkAfterPct = wasmCore.printFilter(d, width * height, modeCode);
      ctx.putImageData(imgData, 0, 0);
      return inkAfterPct;
    } catch {
      // Fallback to JS pixel loop below if WASM arena fails on constrained memory
    }
  }

  let inkSum = 0;
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i],
      g = d[i + 1],
      b = d[i + 2];
    let lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (mode === "invert") {
      r = 255 - r;
      g = 255 - g;
      b = 255 - b;
      d[i] = r;
      d[i + 1] = g;
      d[i + 2] = b;
      lum = 0.299 * r + 0.587 * g + 0.114 * b;
    } else if (mode === "eco") {
      const boosted = Math.min(255, Math.round(lum * 1.15 + 18));
      d[i] = boosted;
      d[i + 1] = boosted;
      d[i + 2] = boosted;
      lum = boosted;
    } else if (mode === "threshold") {
      const v = lum < 145 ? 25 : 255;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      lum = v;
    }
    inkSum += 255 - lum;
  }
  if (modeCode > 0) ctx.putImageData(imgData, 0, 0);
  return Math.round((inkSum * 10000) / Math.max(1, width * height * 255)) / 100;
}

// ---------------- Standard PDF 1.4 Password Encryption (RC4-128, opens natively on Desktop/Mobile) ----------------
function pdfMd5(bytes) {
  if (wasmCore) {
    try {
      return wasmCore.md5(bytes);
    } catch {}
  }
  const K = new Int32Array([
    -680876936, -389564586, 606105819, -1044525330, -176418897, 1200080426,
    -1473231341, -45705983, 1770035416, -1958414417, -42063, -1990404162,
    1804603682, -40341101, -1502002290, 1236535329, -165796510, -1069501632,
    643717713, -373897302, -701558691, 38016083, -660478335, -405537848,
    568446438, -1019803690, -187363961, 1163531501, -1444681467, -51403784,
    1735328473, -1926607734, -378558, -2022574463, 1839030562, -35309556,
    -1530992060, 1272893353, -155497632, -1094730640, 681279174, -358537222,
    -722521979, 76029189, -640364487, -421815835, 530742520, -995338651,
    -198630844, 1126891415, -1416354905, -57434055, 1700485571, -1894986606,
    -1051523, -2054922799, 1873313359, -30611744, -1560198380, 1309151649,
    -145523070, -1120210379, 718787259, -343485551,
  ]);
  const S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5,
    9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11,
    16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10,
    15, 21,
  ];
  const bitLen = bytes.length * 8;
  const padLen = ((bytes.length + 8) >> 6) * 64 + 64;
  const buf = new Uint8Array(padLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(padLen - 8, bitLen >>> 0, true);
  dv.setUint32(padLen - 4, Math.floor(bitLen / 0x100000000), true);
  let a0 = 0x67452301 | 0,
    b0 = 0xefcdab89 | 0,
    c0 = 0x98badcfe | 0,
    d0 = 0x10325476 | 0;
  for (let i = 0; i < padLen; i += 64) {
    let A = a0,
      B = b0,
      C = c0,
      D = d0;
    const M = new Int32Array(16);
    for (let j = 0; j < 16; j++) M[j] = dv.getInt32(i + j * 4, true);
    for (let j = 0; j < 64; j++) {
      let F, g;
      if (j < 16) {
        F = (B & C) | (~B & D);
        g = j;
      } else if (j < 32) {
        F = (D & B) | (~D & C);
        g = (5 * j + 1) & 15;
      } else if (j < 48) {
        F = B ^ C ^ D;
        g = (3 * j + 5) & 15;
      } else {
        F = C ^ (B | ~D);
        g = (7 * j) & 15;
      }
      F = (F + A + K[j] + M[g]) | 0;
      A = D;
      D = C;
      C = B;
      B = (B + ((F << S[j]) | (F >>> (32 - S[j])))) | 0;
    }
    a0 = (a0 + A) | 0;
    b0 = (b0 + B) | 0;
    c0 = (c0 + C) | 0;
    d0 = (d0 + D) | 0;
  }
  const out = new Uint8Array(16);
  const odv = new DataView(out.buffer);
  odv.setInt32(0, a0, true);
  odv.setInt32(4, b0, true);
  odv.setInt32(8, c0, true);
  odv.setInt32(12, d0, true);
  return out;
}

function pdfRc4(key, data) {
  if (wasmCore) {
    try {
      return wasmCore.rc4(key, data);
    } catch {}
  }
  const s = new Uint8Array(256);
  for (let i = 0; i < 256; i++) s[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + s[i] + key[i % key.length]) & 255;
    const t = s[i];
    s[i] = s[j];
    s[j] = t;
  }
  const out = new Uint8Array(data.length);
  let i = 0;
  j = 0;
  for (let k = 0; k < data.length; k++) {
    i = (i + 1) & 255;
    j = (j + s[i]) & 255;
    const t = s[i];
    s[i] = s[j];
    s[j] = t;
    out[k] = data[k] ^ s[(s[i] + s[j]) & 255];
  }
  return out;
}

const PDF_ENC_PAD = new Uint8Array([
  0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41, 0x64, 0x00, 0x4e, 0x56, 0xff,
  0xfa, 0x01, 0x08, 0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80, 0x2f, 0x0c,
  0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a,
]);

function padPdfPass(pw) {
  const raw = new TextEncoder().encode(pw);
  const out = new Uint8Array(32);
  const take = Math.min(32, raw.length);
  out.set(raw.subarray(0, take), 0);
  if (take < 32) out.set(PDF_ENC_PAD.subarray(0, 32 - take), take);
  return out;
}

function bytesToHexUpper(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
    .join("");
}

function pdfObjKey(encKey, objNum, genNum) {
  const buf = new Uint8Array(encKey.length + 5);
  buf.set(encKey, 0);
  buf[encKey.length] = objNum & 0xff;
  buf[encKey.length + 1] = (objNum >> 8) & 0xff;
  buf[encKey.length + 2] = (objNum >> 16) & 0xff;
  buf[encKey.length + 3] = genNum & 0xff;
  buf[encKey.length + 4] = (genNum >> 8) & 0xff;
  return pdfMd5(buf).subarray(0, 16);
}

function encryptPdfObj(obj, objKey) {
  if (obj instanceof PDFRawStream) {
    obj.contents = pdfRc4(objKey, obj.contents);
    encryptPdfObj(obj.dict, objKey);
  } else if (obj instanceof PDFDict) {
    for (const [k, v] of obj.entries()) {
      if (v instanceof PDFString || v instanceof PDFHexString) {
        obj.set(
          k,
          PDFHexString.of(bytesToHexUpper(pdfRc4(objKey, v.asBytes()))),
        );
      } else {
        encryptPdfObj(v, objKey);
      }
    }
  } else if (obj instanceof PDFArray) {
    for (let i = 0; i < obj.size(); i++) {
      const v = obj.get(i);
      if (v instanceof PDFString || v instanceof PDFHexString) {
        obj.set(
          i,
          PDFHexString.of(bytesToHexUpper(pdfRc4(objKey, v.asBytes()))),
        );
      } else {
        encryptPdfObj(v, objKey);
      }
    }
  }
}

async function lockPdfWithPassword(srcBytes, userPw) {
  await ensurePdfLib();
  await ensureWasmCore();
  const doc = await PDFDocument.load(srcBytes, { ignoreEncryption: true });
  const fileId = crypto.getRandomValues(new Uint8Array(16));
  const P = -4;

  const ownerSeed = padPdfPass(userPw + "_owner");
  let oKey;
  if (wasmCore) {
    oKey = wasmCore.md5Iter50(ownerSeed, ownerSeed.length, 16);
  } else {
    let oHash = pdfMd5(ownerSeed);
    for (let i = 0; i < 50; i++) oHash = pdfMd5(oHash);
    oKey = oHash.subarray(0, 16);
  }
  let O = pdfRc4(oKey, padPdfPass(userPw));
  for (let i = 1; i <= 19; i++)
    O = pdfRc4(
      oKey.map((b) => b ^ i),
      O,
    );

  const pBytes = new Uint8Array(4);
  new DataView(pBytes.buffer).setInt32(0, P, true);
  const seed = new Uint8Array(32 + 32 + 4 + 16);
  seed.set(padPdfPass(userPw), 0);
  seed.set(O, 32);
  seed.set(pBytes, 64);
  seed.set(fileId, 68);
  let encKey;
  if (wasmCore) {
    encKey = wasmCore.md5Iter50(seed, seed.length, 16);
  } else {
    encKey = pdfMd5(seed);
    for (let i = 0; i < 50; i++) encKey = pdfMd5(encKey.subarray(0, 16));
    encKey = encKey.subarray(0, 16);
  }

  const uSeed = new Uint8Array(32 + 16);
  uSeed.set(PDF_ENC_PAD, 0);
  uSeed.set(fileId, 32);
  let U = pdfRc4(encKey, pdfMd5(uSeed));
  for (let i = 1; i <= 19; i++)
    U = pdfRc4(
      encKey.map((b) => b ^ i),
      U,
    );
  const fullU = new Uint8Array(32);
  fullU.set(U, 0);

  for (const [ref, pdfObj] of doc.context.enumerateIndirectObjects()) {
    encryptPdfObj(
      pdfObj,
      pdfObjKey(encKey, ref.objectNumber, ref.generationNumber),
    );
  }

  const encryptDict = doc.context.obj({
    Filter: PDFName.of("Standard"),
    V: PDFNumber.of(2),
    R: PDFNumber.of(3),
    Length: PDFNumber.of(128),
    P: PDFNumber.of(P),
    O: PDFHexString.of(bytesToHexUpper(O)),
    U: PDFHexString.of(bytesToHexUpper(fullU)),
  });
  doc.context.trailerInfo.Encrypt = doc.context.register(encryptDict);
  const idHex = PDFHexString.of(bytesToHexUpper(fileId));
  doc.context.trailerInfo.ID = doc.context.obj([idHex, idHex]);
  const lockedOut = await doc.save({ useObjectStreams: false });
  oKey.fill(0);
  encKey.fill(0);
  try {
    wasmCore?.reset(true);
  } catch {}
  return lockedOut;
}

async function buildSelfOpeningEncryptedHtml(
  plainBytes,
  originalName,
  passphrase,
) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const keyMat = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const aesKey = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    keyMat,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, plainBytes),
  );
  const toB64 = (arr) => {
    let bin = "";
    for (let i = 0; i < arr.length; i += 8192) {
      bin += String.fromCharCode(...arr.subarray(i, i + 8192));
    }
    return btoa(bin);
  };
  const safeName = safeDownloadName(originalName, "locked_file");
  const safeJsonName = JSON.stringify(safeName).replace(
    /[<>&\/]/g,
    (c) => ({ "<": "\\u003c", ">": "\\u003e", "&": "\\u0026", "/": "\\/" })[c],
  );
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline';"><title>Unlock ${escapeHtml(safeName)}</title><style>body{font-family:system-ui,sans-serif;background:#0b101b;color:#f1f5f9;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px}.box{max-width:420px;width:100%;background:#131b2c;border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:26px}input,button{width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.15);margin-top:10px;font:inherit}input{background:#090d16;color:#fff}button{background:#0a66ff;color:#fff;font-weight:700;border:0;cursor:pointer}#err{color:#f87171;font-size:13px;margin-top:8px}</style></head><body><div class="box"><h2 style="margin:0 0 6px">Locked File: ${escapeHtml(safeName)}</h2><p style="margin:0;color:#94a3b8;font-size:13px">Protected with offline AES-256-GCM encryption. Enter password to unlock on this device.</p><input id="pw" type="password" placeholder="Enter password..." autofocus><button id="btn">Unlock &amp; Save Original File</button><div id="err"></div></div><script>const S="${toB64(salt)}",I="${toB64(iv)}",D="${toB64(cipher)}",N=${safeJsonName};const fb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));document.getElementById("btn").onclick=async()=>{try{document.getElementById("err").textContent="";const km=await crypto.subtle.importKey("raw",new TextEncoder().encode(document.getElementById("pw").value),"PBKDF2",false,["deriveKey"]);const k=await crypto.subtle.deriveKey({name:"PBKDF2",salt:fb(S),iterations:600000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["decrypt"]);const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:fb(I)},k,fb(D));const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([pt],{type:"application/octet-stream"}));a.download=N;a.click()}catch{document.getElementById("err").textContent="Incorrect password."}};<\/script></body></html>`;
}

// ---------------- Lazy ZIP + ZIP64 + Visual DOCX / PPTX / XLSX Engine ----------------
const MAX_ZIP_ENTRIES = 10000;
const MAX_ZIP_ENTRY_BYTES = 80 * 1024 * 1024;

function isSafeZipPath(name) {
  if (
    !name ||
    name.includes("\0") ||
    name.startsWith("/") ||
    name.startsWith("\\")
  )
    return false;
  return !name.replace(/\\/g, "/").split("/").includes("..");
}

function indexZipCentralDirectory(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("Not a valid Office OpenXML zip archive");

  let cdOffset = view.getUint32(eocd + 16, true);
  let totalEntries = view.getUint16(eocd + 10, true);
  if (cdOffset === 0xffffffff || totalEntries === 0xffff) {
    for (let i = Math.max(0, eocd - 20); i >= 0; i--) {
      if (view.getUint32(i, true) === 0x07064b50) {
        const loc64 = Number(view.getBigUint64(i + 8, true));
        if (
          loc64 >= 0 &&
          loc64 + 56 <= bytes.length &&
          view.getUint32(loc64, true) === 0x06064b50
        ) {
          totalEntries = Number(view.getBigUint64(loc64 + 32, true));
          cdOffset = Number(view.getBigUint64(loc64 + 48, true));
        }
        break;
      }
    }
  }
  if (
    totalEntries > MAX_ZIP_ENTRIES ||
    cdOffset < 0 ||
    cdOffset >= bytes.length
  ) {
    throw new Error("Blocked malformed or oversized ZIP directory.");
  }

  const entries = {};
  let pos = cdOffset;
  for (let idx = 0; idx < totalEntries && pos + 46 <= bytes.length; idx++) {
    if (view.getUint32(pos, true) !== 0x02014b50) break;
    const method = view.getUint16(pos + 10, true);
    let compSize = view.getUint32(pos + 20, true);
    let uncompSize = view.getUint32(pos + 24, true);
    const nameLen = view.getUint16(pos + 28, true);
    const extraLen = view.getUint16(pos + 30, true);
    const commentLen = view.getUint16(pos + 32, true);
    let localOff = view.getUint32(pos + 42, true);
    if (pos + 46 + nameLen > bytes.length) break;
    const entryName = new TextDecoder().decode(
      bytes.slice(pos + 46, pos + 46 + nameLen),
    );

    if (
      extraLen >= 4 &&
      (compSize === 0xffffffff ||
        uncompSize === 0xffffffff ||
        localOff === 0xffffffff)
    ) {
      let ep = pos + 46 + nameLen;
      const endEp = Math.min(bytes.length, ep + extraLen);
      while (ep + 4 <= endEp) {
        const tag = view.getUint16(ep, true);
        const sz = view.getUint16(ep + 2, true);
        if (tag === 0x0001) {
          let p64 = ep + 4;
          if (uncompSize === 0xffffffff && p64 + 8 <= endEp) {
            uncompSize = Number(view.getBigUint64(p64, true));
            p64 += 8;
          }
          if (compSize === 0xffffffff && p64 + 8 <= endEp) {
            compSize = Number(view.getBigUint64(p64, true));
            p64 += 8;
          }
          if (localOff === 0xffffffff && p64 + 8 <= endEp) {
            localOff = Number(view.getBigUint64(p64, true));
            p64 += 8;
          }
          break;
        }
        ep += 4 + sz;
      }
    }

    if (
      isSafeZipPath(entryName) &&
      uncompSize <= MAX_ZIP_ENTRY_BYTES &&
      compSize <= bytes.length
    ) {
      entries[entryName] = { method, compSize, uncompSize, localOff };
    }
    pos += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

async function decodeZipEntryBytes(bytes, entry) {
  if (!entry) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (entry.localOff < 0 || entry.localOff + 30 > bytes.length) return null;
  const lNameLen = view.getUint16(entry.localOff + 26, true);
  const lExtraLen = view.getUint16(entry.localOff + 28, true);
  const dataStart = entry.localOff + 30 + lNameLen + lExtraLen;
  if (dataStart < 0 || dataStart + entry.compSize > bytes.length) return null;
  const slice = bytes.slice(dataStart, dataStart + entry.compSize);
  try {
    if (entry.method === 0)
      return slice.length <= MAX_ZIP_ENTRY_BYTES ? slice : null;
    if (entry.method === 8 && "DecompressionStream" in window) {
      const ds = new DecompressionStream("deflate-raw");
      const reader = new Blob([slice]).stream().pipeThrough(ds).getReader();
      const chunks = [];
      let total = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > MAX_ZIP_ENTRY_BYTES) {
          await reader.cancel();
          return null;
        }
        chunks.push(value);
      }
      const out = new Uint8Array(total);
      let off = 0;
      for (const ch of chunks) {
        out.set(ch, off);
        off += ch.byteLength;
      }
      return out;
    }
  } catch {
    return null;
  }
  return null;
}

async function extractZipArchive(bytes, includeMedia = true) {
  const index = indexZipCentralDirectory(bytes);
  const xml = {};
  const bin = {};
  for (const [entryName, entry] of Object.entries(index)) {
    const isXmlLike = entryName.endsWith(".xml") || entryName.endsWith(".rels");
    const isMedia =
      includeMedia && /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(entryName);
    if (!isXmlLike && !isMedia) continue;
    const decoded = await decodeZipEntryBytes(bytes, entry);
    if (!decoded) continue;
    if (isXmlLike) xml[entryName] = new TextDecoder().decode(decoded);
    else bin[entryName] = decoded;
  }
  return { xml, bin, index, rawBytes: bytes };
}

function getAttrLocal(el, name) {
  if (!el) return "";
  return el.getAttribute(name) || "";
}

function resolveRelTarget(baseDir, target) {
  if (!target) return "";
  const clean = target.replace(/\\/g, "/").replace(/^\/+/, "");
  const parts = baseDir.split("/").filter(Boolean);
  for (const seg of clean.split("/")) {
    if (seg === "..") parts.pop();
    else if (seg !== "." && seg !== "") parts.push(seg);
  }
  return parts.join("/");
}

function parseRelsMap(relsXml, baseDir) {
  const map = {};
  if (!relsXml) return map;
  const doc = safeParseXml(relsXml);
  if (!doc) return map;
  for (const rel of doc.getElementsByTagName("Relationship")) {
    const id = getAttrLocal(rel, "Id");
    const target = getAttrLocal(rel, "Target");
    if (id && target) map[id] = resolveRelTarget(baseDir, target);
  }
  return map;
}

function mediaMime(path) {
  const l = path.toLowerCase();
  if (l.endsWith(".png")) return "image/png";
  if (l.endsWith(".webp")) return "image/webp";
  if (l.endsWith(".gif")) return "image/gif";
  if (l.endsWith(".bmp")) return "image/bmp";
  if (l.endsWith(".svg")) return "application/octet-stream";
  return "image/jpeg";
}

function parseThemeColors(xmlMap) {
  const theme = {
    dk1: "#111827",
    tx1: "#111827",
    dk2: "#1f2937",
    tx2: "#374151",
    lt1: "#ffffff",
    bg1: "#ffffff",
    lt2: "#f3f4f6",
    bg2: "#f3f4f6",
    accent1: "#0a66ff",
    accent2: "#ef4444",
    accent3: "#16a34a",
    accent4: "#9333ea",
    accent5: "#0d9488",
    accent6: "#ea580c",
  };
  const tXml = xmlMap["ppt/theme/theme1.xml"];
  if (!tXml) return theme;
  const doc = safeParseXml(tXml);
  const clrScheme = doc?.getElementsByTagName("a:clrScheme")[0];
  if (!clrScheme) return theme;
  for (const ch of clrScheme.children) {
    const key = ch.tagName.split(":").pop();
    const srgb = ch.getElementsByTagName("a:srgbClr")[0]?.getAttribute("val");
    const sys = ch.getElementsByTagName("a:sysClr")[0]?.getAttribute("lastClr");
    const hex = srgb ? `#${srgb}` : sys ? `#${sys}` : null;
    if (hex) theme[key] = safeCssColor(hex, theme[key] || "#111827");
  }
  theme.tx1 = theme.dk1;
  theme.tx2 = theme.dk2;
  theme.bg1 = theme.lt1;
  theme.bg2 = theme.lt2;
  return theme;
}

function resolveColorNode(containerEl, theme) {
  if (!containerEl) return null;
  const srgb = containerEl
    .getElementsByTagName("a:srgbClr")[0]
    ?.getAttribute("val");
  if (srgb) return safeCssColor(`#${srgb}`, null);
  const sch = containerEl
    .getElementsByTagName("a:schemeClr")[0]
    ?.getAttribute("val");
  if (sch && theme[sch]) return safeCssColor(theme[sch], null);
  return null;
}

function resolveFillCss(containerEl, theme) {
  if (!containerEl) return null;
  const solid = containerEl.getElementsByTagName("a:solidFill")[0];
  if (solid) return resolveColorNode(solid, theme);
  const grad = containerEl.getElementsByTagName("a:gradFill")[0];
  if (grad) {
    const stops = Array.from(grad.getElementsByTagName("a:gs"))
      .map((gs) => resolveColorNode(gs, theme))
      .filter(Boolean);
    if (stops.length >= 2)
      return `linear-gradient(135deg, ${stops[0]}, ${stops[stops.length - 1]})`;
    if (stops.length === 1) return stops[0];
  }
  return null;
}

function safeCssBackground(val, fallback = "#ffffff") {
  const s = String(val || "").trim();
  if (
    s === "transparent" ||
    /^#[0-9a-fA-F]{3,8}$/.test(s) ||
    /^linear-gradient\(135deg,\s*#[0-9a-fA-F]{3,8},\s*#[0-9a-fA-F]{3,8}\)$/.test(
      s,
    )
  ) {
    return s;
  }
  return fallback;
}

function parseLayoutPlaceholders(layoutXml) {
  const map = {};
  if (!layoutXml) return map;
  const doc = safeParseXml(layoutXml);
  if (!doc) return map;
  for (const sp of doc.getElementsByTagName("p:sp")) {
    const phType =
      sp.getElementsByTagName("p:ph")[0]?.getAttribute("type") ||
      sp.getElementsByTagName("p:ph")[0]?.getAttribute("idx") ||
      "";
    const xfrm = sp.getElementsByTagName("a:xfrm")[0];
    const off = xfrm?.getElementsByTagName("a:off")[0];
    const ext = xfrm?.getElementsByTagName("a:ext")[0];
    if (phType && off && ext) {
      map[phType] = {
        x: Number(off.getAttribute("x") || 0),
        y: Number(off.getAttribute("y") || 0),
        cx: Number(ext.getAttribute("cx") || 0),
        cy: Number(ext.getAttribute("cy") || 0),
      };
    }
  }
  return map;
}

function parseVisualPptx(archive) {
  let slideW = 12192000;
  let slideH = 6858000;
  const presXml = archive.xml["ppt/presentation.xml"];
  if (presXml) {
    const pdoc = safeParseXml(presXml);
    const sz = pdoc?.getElementsByTagName("p:sldSz")[0];
    if (sz) {
      slideW = Number(sz.getAttribute("cx")) || slideW;
      slideH = Number(sz.getAttribute("cy")) || slideH;
    }
  }
  const theme = parseThemeColors(archive.xml);
  const slideKeys = Object.keys(archive.xml)
    .filter((k) => /^ppt\/slides\/slide\d+\.xml$/i.test(k))
    .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

  const defaultPhBox = (type) => {
    if (type === "ctrTitle") return { x: 0.08, y: 0.25, w: 0.84, h: 0.24 };
    if (type === "subTitle") return { x: 0.12, y: 0.54, w: 0.76, h: 0.2 };
    if (type === "title") return { x: 0.05, y: 0.05, w: 0.9, h: 0.15 };
    return { x: 0.06, y: 0.22, w: 0.88, h: 0.68 };
  };

  const slidePtW = slideW / 12700;

  const slides = slideKeys.map((key, idx) => {
    const slideFile = key.split("/").pop();
    const rels = parseRelsMap(
      archive.xml[`ppt/slides/_rels/${slideFile}.rels`],
      "ppt/slides",
    );
    const layoutPath = Object.values(rels).find((p) => /slideLayout/i.test(p));
    const layoutPh = layoutPath
      ? parseLayoutPlaceholders(archive.xml[layoutPath])
      : {};
    const doc = safeParseXml(archive.xml[key]);

    let bgColor = theme.bg1 || "#ffffff";
    const bgNode =
      doc?.getElementsByTagName("p:bg")[0] ||
      (layoutPath &&
        safeParseXml(archive.xml[layoutPath])?.getElementsByTagName("p:bg")[0]);
    if (bgNode) {
      const resolvedBg =
        resolveFillCss(bgNode, theme) || resolveColorNode(bgNode, theme);
      if (resolvedBg) bgColor = resolvedBg;
    }

    const elements = [];
    function resolveBox(
      xfrmEl,
      phType,
      cx = 0,
      cy = 0,
      cw = slideW,
      ch = slideH,
    ) {
      const off = xfrmEl?.getElementsByTagName("a:off")[0];
      const ext = xfrmEl?.getElementsByTagName("a:ext")[0];
      if (off && ext) {
        const ox = Number(off.getAttribute("x") || 0);
        const oy = Number(off.getAttribute("y") || 0);
        const ocx = Number(ext.getAttribute("cx") || 0);
        const ocy = Number(ext.getAttribute("cy") || 0);
        return {
          x: (ox - cx) / cw,
          y: (oy - cy) / ch,
          w: Math.max(0.008, ocx / cw),
          h: Math.max(0.008, ocy / ch),
        };
      }
      if (phType && layoutPh[phType]) {
        const lp = layoutPh[phType];
        return {
          x: lp.x / slideW,
          y: lp.y / slideH,
          w: lp.cx / slideW,
          h: lp.cy / slideH,
        };
      }
      return defaultPhBox(phType);
    }

    function walkNodes(
      containerEl,
      gx = 0,
      gy = 0,
      gw = 1,
      gh = 1,
      cx = 0,
      cy = 0,
      cw = slideW,
      ch = slideH,
    ) {
      if (!containerEl) return;
      for (const child of containerEl.children) {
        const tag = child.tagName;
        if (tag === "p:grpSp") {
          const gXfrm = child
            .getElementsByTagName("p:grpSpPr")[0]
            ?.getElementsByTagName("a:xfrm")[0];
          const off = gXfrm?.getElementsByTagName("a:off")[0];
          const ext = gXfrm?.getElementsByTagName("a:ext")[0];
          const chOff = gXfrm?.getElementsByTagName("a:chOff")[0];
          const chExt = gXfrm?.getElementsByTagName("a:chExt")[0];
          if (off && ext) {
            const nx =
              gx + ((Number(off.getAttribute("x") || 0) - cx) / cw) * gw;
            const ny =
              gy + ((Number(off.getAttribute("y") || 0) - cy) / ch) * gh;
            const nw = (Number(ext.getAttribute("cx") || cw) / cw) * gw;
            const nh = (Number(ext.getAttribute("cy") || ch) / ch) * gh;
            const nextCx = chOff ? Number(chOff.getAttribute("x") || 0) : cx;
            const nextCy = chOff ? Number(chOff.getAttribute("y") || 0) : cy;
            const nextCw = chExt
              ? Math.max(1, Number(chExt.getAttribute("cx") || cw))
              : cw;
            const nextCh = chExt
              ? Math.max(1, Number(chExt.getAttribute("cy") || ch))
              : ch;
            walkNodes(child, nx, ny, nw, nh, nextCx, nextCy, nextCw, nextCh);
          } else {
            walkNodes(child, gx, gy, gw, gh, cx, cy, cw, ch);
          }
        } else if (tag === "p:sp") {
          const ph = child.getElementsByTagName("p:ph")[0];
          const phType =
            ph?.getAttribute("type") || ph?.getAttribute("idx") || "";
          const spPr = child.getElementsByTagName("p:spPr")[0];
          const box = resolveBox(
            spPr?.getElementsByTagName("a:xfrm")[0],
            phType,
            cx,
            cy,
            cw,
            ch,
          );
          const hasNoFill = spPr?.getElementsByTagName("a:noFill").length > 0;
          let fillCss = hasNoFill ? null : resolveFillCss(spPr, theme);
          if (!fillCss && !hasNoFill) {
            const styleFill = child
              .getElementsByTagName("p:style")[0]
              ?.getElementsByTagName("a:fillRef")[0];
            if (styleFill && styleFill.getAttribute("idx") !== "0")
              fillCss = resolveColorNode(styleFill, theme);
          }
          const lnNode = spPr?.getElementsByTagName("a:ln")[0];
          const lnColor =
            lnNode && !lnNode.getElementsByTagName("a:noFill").length
              ? resolveColorNode(lnNode, theme)
              : null;
          const rounded =
            spPr
              ?.getElementsByTagName("a:prstGeom")[0]
              ?.getAttribute("prst") === "roundRect";
          const anchor =
            child.getElementsByTagName("a:bodyPr")[0]?.getAttribute("anchor") ||
            "t";
          const defaultSz =
            phType.includes("Title") || phType === "title" ? 28 : 14;
          const defaultBold = phType.includes("Title") || phType === "title";

          const paragraphs = Array.from(child.getElementsByTagName("a:p"))
            .map((p) => {
              const pPr = p.getElementsByTagName("a:pPr")[0];
              const algn =
                pPr?.getAttribute("algn") ||
                (phType === "ctrTitle" || phType === "subTitle" ? "ctr" : "l");
              const defRPr = pPr?.getElementsByTagName("a:defRPr")[0];
              const runs = [];
              for (const pChild of p.children) {
                if (pChild.tagName === "a:r") {
                  const txt = Array.from(pChild.getElementsByTagName("a:t"))
                    .map((t) => t.textContent || "")
                    .join("");
                  if (!txt) continue;
                  const rPr = pChild.getElementsByTagName("a:rPr")[0] || defRPr;
                  const szPt = rPr?.getAttribute("sz")
                    ? Number(rPr.getAttribute("sz")) / 100
                    : defRPr?.getAttribute("sz")
                      ? Number(defRPr.getAttribute("sz")) / 100
                      : defaultSz;
                  const bold = rPr
                    ? rPr.getAttribute("b") === "1"
                    : defaultBold;
                  const clr =
                    resolveColorNode(
                      rPr?.getElementsByTagName("a:solidFill")[0],
                      theme,
                    ) ||
                    resolveColorNode(
                      defRPr?.getElementsByTagName("a:solidFill")[0],
                      theme,
                    ) ||
                    theme.tx1;
                  runs.push({ text: txt, szPt, bold, color: clr });
                } else if (pChild.tagName === "a:fld") {
                  const txt = Array.from(pChild.getElementsByTagName("a:t"))
                    .map((t) => t.textContent || "")
                    .join("");
                  if (txt)
                    runs.push({
                      text: txt,
                      szPt: defaultSz,
                      bold: defaultBold,
                      color: theme.tx1,
                    });
                } else if (pChild.tagName === "a:br") {
                  runs.push({ br: true });
                }
              }
              const fullText = runs.map((r) => (r.br ? " " : r.text)).join("");
              const primaryRun = runs.find((r) => !r.br) || {
                szPt: defaultSz,
                bold: defaultBold,
                color: theme.tx1,
              };
              return {
                text: fullText,
                runs,
                algn,
                szPt: primaryRun.szPt,
                bold: primaryRun.bold,
                color: primaryRun.color,
              };
            })
            .filter((p) => p.text.trim().length > 0);

          if (fillCss || lnColor || paragraphs.length) {
            elements.push({
              type: "shape",
              x: gx + box.x * gw,
              y: gy + box.y * gh,
              w: box.w * gw,
              h: box.h * gh,
              bg: fillCss || "transparent",
              borderClr: lnColor,
              rounded,
              anchor,
              paragraphs,
            });
          }
        } else if (tag === "p:pic") {
          const box = resolveBox(
            child
              .getElementsByTagName("p:spPr")[0]
              ?.getElementsByTagName("a:xfrm")[0],
            "",
            cx,
            cy,
            cw,
            ch,
          );
          const blip = child.getElementsByTagName("a:blip")[0];
          const rId =
            blip?.getAttribute("r:embed") ||
            blip?.getAttributeNS(
              "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
              "embed",
            );
          const mediaPath = rId ? rels[rId] : "";
          if (mediaPath && archive.index[mediaPath]) {
            elements.push({
              type: "pic",
              x: gx + box.x * gw,
              y: gy + box.y * gh,
              w: box.w * gw,
              h: box.h * gh,
              mediaPath,
            });
          }
        } else if (tag === "p:graphicFrame") {
          const tbl = child.getElementsByTagName("a:tbl")[0];
          if (tbl) {
            const box = resolveBox(
              child.getElementsByTagName("p:xfrm")[0],
              "",
              cx,
              cy,
              cw,
              ch,
            );
            const rows = Array.from(tbl.getElementsByTagName("a:tr")).map(
              (tr) =>
                Array.from(tr.getElementsByTagName("a:tc")).map((tc) =>
                  Array.from(tc.getElementsByTagName("a:t"))
                    .map((t) => t.textContent || "")
                    .join(" ")
                    .trim(),
                ),
            );
            elements.push({
              type: "table",
              x: gx + box.x * gw,
              y: gy + box.y * gh,
              w: box.w * gw,
              h: box.h * gh,
              rows,
            });
          }
        }
      }
    }

    walkNodes(doc?.getElementsByTagName("p:spTree")[0]);
    return { num: idx + 1, bgColor, elements };
  });

  return { aspect: slideW / slideH, slidePtW, slides };
}

function buildDocxHtml(archive) {
  const rels = parseRelsMap(
    archive.xml["word/_rels/document.xml.rels"],
    "word",
  );
  const doc = safeParseXml(archive.xml["word/document.xml"]);
  const body = doc?.getElementsByTagName("w:body")[0];
  if (!body) return "<p>Empty Word document.</p>";

  const parts = [];
  for (const node of body.children) {
    if (node.tagName === "w:p") {
      const styleVal =
        node.getElementsByTagName("w:pStyle")[0]?.getAttribute("w:val") || "";
      const blips = Array.from(node.getElementsByTagName("a:blip"));
      for (const bl of blips) {
        const rId =
          bl.getAttribute("r:embed") ||
          bl.getAttributeNS(
            "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
            "embed",
          );
        const mPath = rId ? rels[rId] : "";
        if (mPath && archive.bin[mPath]) {
          const url = trackBlobUrl(
            URL.createObjectURL(
              new Blob([archive.bin[mPath]], { type: mediaMime(mPath) }),
            ),
          );
          parts.push(`<img src="${url}" alt="Embedded image" />`);
        }
      }
      const runs = Array.from(node.getElementsByTagName("w:r"))
        .map((r) => {
          const txt = Array.from(r.getElementsByTagName("w:t"))
            .map((t) => t.textContent || "")
            .join("");
          if (!txt) return "";
          const isBold = r.getElementsByTagName("w:b").length > 0;
          const safe = escapeHtml(txt);
          return isBold ? `<strong>${safe}</strong>` : safe;
        })
        .join("");
      if (runs.trim()) {
        if (/Heading1/i.test(styleVal) || /Title/i.test(styleVal))
          parts.push(`<h1>${runs}</h1>`);
        else if (/Heading2/i.test(styleVal)) parts.push(`<h2>${runs}</h2>`);
        else if (/Heading3/i.test(styleVal)) parts.push(`<h3>${runs}</h3>`);
        else parts.push(`<p>${runs}</p>`);
      }
    } else if (node.tagName === "w:tbl") {
      const rows = Array.from(node.getElementsByTagName("w:tr"))
        .map((tr) => {
          const cells = Array.from(tr.getElementsByTagName("w:tc")).map((tc) =>
            escapeHtml(
              Array.from(tc.getElementsByTagName("w:t"))
                .map((t) => t.textContent || "")
                .join(" ")
                .trim(),
            ),
          );
          return `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
        })
        .join("");
      parts.push(`<table>${rows}</table>`);
    }
  }
  return parts.join("") || "<p>Empty Word document.</p>";
}

function colLettersToIdx(ref) {
  const m = String(ref || "").match(/^([A-Za-z]+)/);
  if (!m) return -1;
  let idx = 0;
  for (const ch of m[1].toUpperCase()) {
    idx = idx * 26 + (ch.charCodeAt(0) - 64);
  }
  return idx - 1;
}

function getXmlByLocalName(root, tag) {
  if (!root) return [];
  const ns = root.getElementsByTagNameNS
    ? Array.from(root.getElementsByTagNameNS("*", tag))
    : [];
  return ns.length ? ns : Array.from(root.getElementsByTagName(tag));
}

function findArchiveXml(archive, targetPath) {
  if (!archive?.xml) return null;
  if (archive.xml[targetPath]) return archive.xml[targetPath];
  const norm = targetPath.replace(/\\/g, "/").toLowerCase();
  const key = Object.keys(archive.xml).find(
    (k) => k.replace(/\\/g, "/").toLowerCase() === norm,
  );
  return key ? archive.xml[key] : null;
}

function parseXlsxSheets(archive) {
  const sharedStrings = [];
  const ssXml = findArchiveXml(archive, "xl/sharedStrings.xml");
  if (ssXml) {
    const sDoc = safeParseXml(ssXml);
    if (sDoc) {
      for (const si of getXmlByLocalName(sDoc, "si")) {
        sharedStrings.push(
          getXmlByLocalName(si, "t")
            .map((t) => t.textContent || "")
            .join(""),
        );
      }
    }
  }
  const sheetNames = [];
  const wbXml = findArchiveXml(archive, "xl/workbook.xml");
  if (wbXml) {
    const wb = safeParseXml(wbXml);
    if (wb) {
      for (const sh of getXmlByLocalName(wb, "sheet")) {
        sheetNames.push(sh.getAttribute("name") || "Sheet");
      }
    }
  }
  const sheetKeys = Object.keys(archive.xml)
    .filter((k) => /^xl\/worksheets\/[^/]+\.xml$/i.test(k.replace(/\\/g, "/")))
    .sort((a, b) => {
      const na = a.match(/(\d+)/);
      const nb = b.match(/(\d+)/);
      return (na ? Number(na[1]) : 0) - (nb ? Number(nb[1]) : 0);
    });

  return sheetKeys.map((key, idx) => {
    const doc = safeParseXml(archive.xml[key]);
    const rows = doc
      ? getXmlByLocalName(doc, "row")
          .slice(0, 400)
          .map((rEl) => {
            const cells = [];
            for (const c of getXmlByLocalName(rEl, "c")) {
              const type = c.getAttribute("t");
              let val = "";
              if (type === "inlineStr") {
                val = getXmlByLocalName(c, "t")
                  .map((t) => t.textContent || "")
                  .join("");
              } else {
                const v = getXmlByLocalName(c, "v")[0]?.textContent || "";
                if (type === "s") val = sharedStrings[Number(v)] ?? v;
                else if (type === "b")
                  val = v === "1" ? "TRUE" : v === "0" ? "FALSE" : v;
                else val = v;
              }
              const colIdx = colLettersToIdx(c.getAttribute("r"));
              if (colIdx >= 0 && colIdx < 200) {
                while (cells.length < colIdx) cells.push("");
                cells[colIdx] = val;
              } else {
                cells.push(val);
              }
            }
            return cells;
          })
      : [];
    return { name: sheetNames[idx] || `Sheet ${idx + 1}`, rows };
  });
}

function decodeRkNumber(rk) {
  const isInt = (rk & 2) !== 0;
  const div100 = (rk & 1) !== 0;
  let val;
  if (isInt) {
    val = rk >> 2;
  } else {
    const buf = new ArrayBuffer(8);
    const dv = new DataView(buf);
    dv.setUint32(0, 0, true);
    dv.setUint32(4, rk & 0xfffffffc, true);
    val = dv.getFloat64(0, true);
  }
  if (div100) val /= 100;
  return Number.isInteger(val)
    ? String(val)
    : String(Number(val.toPrecision(12)));
}

function readOle2WorkbookStream(bytes) {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const secSize = 1 << dv.getUint16(30, true);
  const miniSecSize = 1 << dv.getUint16(32, true);
  if (secSize < 512 || secSize > 4096)
    throw new Error("Unsupported OLE2 sector size.");
  const firstDirSec = dv.getInt32(48, true);
  const miniCutoff = dv.getUint32(56, true);
  const firstMiniFatSec = dv.getInt32(60, true);
  const firstDifatSec = dv.getInt32(68, true);
  const numDifatSecs = dv.getUint32(72, true);

  const fatSecs = [];
  for (let i = 0; i < 109; i++) {
    const s = dv.getInt32(76 + i * 4, true);
    if (s >= 0) fatSecs.push(s);
  }
  let difatSec = firstDifatSec;
  for (let d = 0; d < numDifatSecs && difatSec >= 0; d++) {
    const off = (difatSec + 1) * secSize;
    if (off + secSize > bytes.length) break;
    const perSec = secSize / 4 - 1;
    for (let i = 0; i < perSec; i++) {
      const s = dv.getInt32(off + i * 4, true);
      if (s >= 0) fatSecs.push(s);
    }
    difatSec = dv.getInt32(off + perSec * 4, true);
  }

  const fat = [];
  for (const s of fatSecs) {
    const off = (s + 1) * secSize;
    if (off + secSize > bytes.length) break;
    for (let i = 0; i < secSize / 4; i++)
      fat.push(dv.getInt32(off + i * 4, true));
  }

  const readChain = (startSec, maxBytes) => {
    const chunks = [];
    const seen = new Set();
    let cur = startSec;
    let total = 0;
    while (cur >= 0 && cur < fat.length && !seen.has(cur) && total < maxBytes) {
      seen.add(cur);
      const off = (cur + 1) * secSize;
      if (off + secSize > bytes.length) break;
      chunks.push(bytes.subarray(off, off + secSize));
      total += secSize;
      cur = fat[cur];
    }
    const out = new Uint8Array(Math.min(total, maxBytes));
    let pos = 0;
    for (const c of chunks) {
      const take = Math.min(c.length, out.length - pos);
      out.set(c.subarray(0, take), pos);
      pos += take;
    }
    return out;
  };

  const dirBytes = readChain(firstDirSec, 4 * 1024 * 1024);
  const dirView = new DataView(
    dirBytes.buffer,
    dirBytes.byteOffset,
    dirBytes.byteLength,
  );
  let rootEntry = null;
  let wbEntry = null;
  for (let off = 0; off + 128 <= dirBytes.length; off += 128) {
    const nameLen = dirView.getUint16(off + 64, true);
    const objType = dirBytes[off + 66];
    if (objType === 0 || nameLen < 2 || nameLen > 64) continue;
    let name = "";
    for (let i = 0; i + 1 < nameLen - 2; i += 2) {
      name += String.fromCharCode(dirView.getUint16(off + i, true));
    }
    const startSec = dirView.getInt32(off + 116, true);
    const size = dirView.getUint32(off + 120, true);
    if (objType === 5 && !rootEntry) rootEntry = { startSec, size };
    if (objType === 2 && /^(workbook|book)$/i.test(name)) {
      wbEntry = { startSec, size };
      break;
    }
  }
  if (!wbEntry) throw new Error("No Workbook stream found in .xls file.");
  if (wbEntry.size >= miniCutoff || !rootEntry) {
    return readChain(wbEntry.startSec, wbEntry.size);
  }
  const miniStream = readChain(rootEntry.startSec, rootEntry.size);
  const miniFatBytes = readChain(firstMiniFatSec, 1024 * 1024);
  const mfView = new DataView(
    miniFatBytes.buffer,
    miniFatBytes.byteOffset,
    miniFatBytes.byteLength,
  );
  const miniFat = [];
  for (let i = 0; i + 4 <= miniFatBytes.length; i += 4)
    miniFat.push(mfView.getInt32(i, true));
  const out = new Uint8Array(wbEntry.size);
  let cur = wbEntry.startSec;
  let pos = 0;
  const seen = new Set();
  while (
    cur >= 0 &&
    cur < miniFat.length &&
    !seen.has(cur) &&
    pos < wbEntry.size
  ) {
    seen.add(cur);
    const off = cur * miniSecSize;
    const take = Math.min(miniSecSize, wbEntry.size - pos);
    if (off + take > miniStream.length) break;
    out.set(miniStream.subarray(off, off + take), pos);
    pos += take;
    cur = miniFat[cur];
  }
  return out;
}

function parseBiff8String(bytes, offset, end) {
  if (offset + 3 > end) return { text: "", next: end };
  const cch = bytes[offset] | (bytes[offset + 1] << 8);
  const flags = bytes[offset + 2];
  let p = offset + 3;
  const is16 = (flags & 0x01) !== 0;
  const hasRt = (flags & 0x08) !== 0;
  const hasExt = (flags & 0x04) !== 0;
  let rt = 0;
  let ext = 0;
  if (hasRt && p + 2 <= end) {
    rt = bytes[p] | (bytes[p + 1] << 8);
    p += 2;
  }
  if (hasExt && p + 4 <= end) {
    ext =
      bytes[p] |
      (bytes[p + 1] << 8) |
      (bytes[p + 2] << 16) |
      (bytes[p + 3] << 24);
    p += 4;
  }
  let text = "";
  const charBytes = is16 ? 2 : 1;
  for (let i = 0; i < cch && p + charBytes <= end; i++) {
    text += String.fromCharCode(
      is16 ? bytes[p] | (bytes[p + 1] << 8) : bytes[p],
    );
    p += charBytes;
  }
  p += rt * 4 + ext;
  return { text, next: Math.min(p, end) };
}

function parseBiff8Sst(chunks) {
  let ci = 0;
  let pos = 8; // skip totalCount (4) + uniqueCount (4)
  const ensure = (n) => {
    while (ci < chunks.length && pos >= chunks[ci].length) {
      pos -= chunks[ci].length;
      ci++;
    }
    return ci < chunks.length && pos + n <= chunks[ci].length;
  };
  const readU8 = () => {
    ensure(1);
    return chunks[ci][pos++];
  };
  const readU16 = () => {
    const a = readU8();
    const b = readU8();
    return a | (b << 8);
  };
  const readU32 = () => readU16() | (readU16() << 16);

  const dv0 = new DataView(
    chunks[0].buffer,
    chunks[0].byteOffset,
    chunks[0].byteLength,
  );
  const uniqueCount = chunks[0].length >= 8 ? dv0.getUint32(4, true) : 0;
  const strings = [];
  for (let s = 0; s < uniqueCount && ci < chunks.length; s++) {
    if (!ensure(3)) break;
    const cch = readU16();
    const flags = readU8();
    let is16 = (flags & 0x01) !== 0;
    const rt = flags & 0x08 ? readU16() : 0;
    const ext = flags & 0x04 ? readU32() : 0;
    let out = "";
    let rem = cch;
    while (rem > 0 && ci < chunks.length) {
      if (pos >= chunks[ci].length) {
        ci++;
        pos = 0;
        if (ci >= chunks.length) break;
        is16 = (chunks[ci][pos++] & 0x01) !== 0;
      }
      const avail = Math.floor((chunks[ci].length - pos) / (is16 ? 2 : 1));
      const take = Math.min(rem, Math.max(1, avail));
      for (
        let i = 0;
        i < take && pos + (is16 ? 1 : 0) < chunks[ci].length;
        i++
      ) {
        out += String.fromCharCode(
          is16
            ? chunks[ci][pos++] | (chunks[ci][pos++] << 8)
            : chunks[ci][pos++],
        );
      }
      rem -= take;
    }
    let skip = rt * 4 + ext;
    while (skip > 0 && ci < chunks.length) {
      const avail = chunks[ci].length - pos;
      if (skip <= avail) {
        pos += skip;
        skip = 0;
      } else {
        skip -= avail;
        ci++;
        pos = 0;
      }
    }
    strings.push(out);
  }
  return strings;
}

async function parseXlsSheets(bytes) {
  if (bytes.length >= 2 && bytes[0] === 0x50 && bytes[1] === 0x4b) {
    const archive = await extractZipArchive(bytes, false);
    return parseXlsxSheets(archive);
  }
  const isOle2 =
    bytes.length >= 8 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0;
  if (!isOle2) {
    const txt = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
    if (/<(html|table|tr|Workbook|Worksheet)/i.test(txt.slice(0, 4096))) {
      const doc = new DOMParser().parseFromString(txt, "text/html");
      const rows = Array.from(doc.querySelectorAll("tr"))
        .slice(0, 400)
        .map((tr) =>
          Array.from(tr.querySelectorAll("td,th")).map((td) =>
            (td.textContent || "").trim(),
          ),
        )
        .filter((r) => r.length > 0);
      if (rows.length) return [{ name: "Sheet 1", rows }];
    }
    return [{ name: "Sheet 1", rows: parseCsvText(txt) }];
  }

  const wb = readOle2WorkbookStream(bytes);
  const dv = new DataView(wb.buffer, wb.byteOffset, wb.byteLength);
  const recs = [];
  for (let p = 0; p + 4 <= wb.length; ) {
    const op = dv.getUint16(p, true);
    const len = dv.getUint16(p + 2, true);
    if (p + 4 + len > wb.length) break;
    recs.push({ op, off: p + 4, len });
    p += 4 + len;
  }

  let sharedStrings = [];
  const boundSheets = [];
  for (let i = 0; i < recs.length; i++) {
    const r = recs[i];
    if (r.op === 0x002f)
      throw new Error(
        "Password-protected .xls workbooks cannot be opened in-browser.",
      );
    if (r.op === 0x0085 && r.len >= 8) {
      const sheetOff = dv.getUint32(r.off, true);
      const nameLen = wb[r.off + 6];
      const flags = wb[r.off + 7];
      const is16 = (flags & 0x01) !== 0;
      let name = "";
      let np = r.off + 8;
      for (let k = 0; k < nameLen && np + (is16 ? 1 : 0) < r.off + r.len; k++) {
        name += String.fromCharCode(
          is16 ? wb[np++] | (wb[np++] << 8) : wb[np++],
        );
      }
      boundSheets.push({
        name: name || `Sheet ${boundSheets.length + 1}`,
        offset: sheetOff,
      });
    } else if (r.op === 0x00fc) {
      const chunks = [wb.subarray(r.off, r.off + r.len)];
      while (i + 1 < recs.length && recs[i + 1].op === 0x003c) {
        i++;
        chunks.push(wb.subarray(recs[i].off, recs[i].off + recs[i].len));
      }
      sharedStrings = parseBiff8Sst(chunks);
    }
  }

  const readSheetRows = (startOff) => {
    const rowMap = new Map();
    const setCell = (rIdx, cIdx, val) => {
      if (rIdx >= 400 || cIdx >= 100) return;
      if (!rowMap.has(rIdx)) rowMap.set(rIdx, []);
      const row = rowMap.get(rIdx);
      while (row.length < cIdx) row.push("");
      row[cIdx] = val;
    };
    let started = false;
    let lastFormulaCell = null;
    for (const r of recs) {
      if (r.off - 4 < startOff) continue;
      if (r.op === 0x0809) {
        if (started) break;
        started = true;
        continue;
      }
      if (!started) continue;
      if (r.op === 0x000a) break;
      const o = r.off;
      if (r.op === 0x00fd && r.len >= 10) {
        const row = dv.getUint16(o, true);
        const col = dv.getUint16(o + 2, true);
        const sstIdx = dv.getUint32(o + 6, true);
        setCell(row, col, sharedStrings[sstIdx] ?? "");
      } else if ((r.op === 0x0204 || r.op === 0x00d6) && r.len >= 9) {
        const row = dv.getUint16(o, true);
        const col = dv.getUint16(o + 2, true);
        setCell(row, col, parseBiff8String(wb, o + 6, o + r.len).text);
      } else if (r.op === 0x0203 && r.len >= 14) {
        const row = dv.getUint16(o, true);
        const col = dv.getUint16(o + 2, true);
        const num = dv.getFloat64(o + 6, true);
        setCell(
          row,
          col,
          Number.isInteger(num)
            ? String(num)
            : String(Number(num.toPrecision(12))),
        );
      } else if (r.op === 0x027e && r.len >= 10) {
        const row = dv.getUint16(o, true);
        const col = dv.getUint16(o + 2, true);
        setCell(row, col, decodeRkNumber(dv.getUint32(o + 6, true)));
      } else if (r.op === 0x00bd && r.len >= 6) {
        const row = dv.getUint16(o, true);
        let col = dv.getUint16(o + 2, true);
        const colLast = dv.getUint16(o + r.len - 2, true);
        for (
          let p = o + 4;
          p + 6 <= o + r.len - 2 && col <= colLast;
          p += 6, col++
        ) {
          setCell(row, col, decodeRkNumber(dv.getUint32(p + 2, true)));
        }
      } else if (r.op === 0x0205 && r.len >= 8) {
        const row = dv.getUint16(o, true);
        const col = dv.getUint16(o + 2, true);
        if (wb[o + 7] === 0) setCell(row, col, wb[o + 6] ? "TRUE" : "FALSE");
      } else if (r.op === 0x0006 && r.len >= 14) {
        const row = dv.getUint16(o, true);
        const col = dv.getUint16(o + 2, true);
        if (wb[o + 12] === 0xff && wb[o + 13] === 0xff) {
          if (wb[o + 6] === 0) lastFormulaCell = { row, col };
          else if (wb[o + 6] === 1)
            setCell(row, col, wb[o + 8] ? "TRUE" : "FALSE");
        } else {
          const num = dv.getFloat64(o + 6, true);
          setCell(
            row,
            col,
            Number.isInteger(num)
              ? String(num)
              : String(Number(num.toPrecision(12))),
          );
        }
      } else if (r.op === 0x0207 && lastFormulaCell && r.len >= 3) {
        setCell(
          lastFormulaCell.row,
          lastFormulaCell.col,
          parseBiff8String(wb, o, o + r.len).text,
        );
        lastFormulaCell = null;
      }
    }
    const maxRow = rowMap.size ? Math.max(...rowMap.keys()) : -1;
    const rows = [];
    for (let i = 0; i <= maxRow; i++) rows.push(rowMap.get(i) || []);
    return rows;
  };

  if (!boundSheets.length) return [{ name: "Sheet 1", rows: readSheetRows(0) }];
  return boundSheets.map((sh) => ({
    name: sh.name,
    rows: readSheetRows(sh.offset),
  }));
}

function hexToPdfRgb(hex) {
  const clean = (hex || "#111827").replace("#", "");
  if (clean.length !== 6) return rgb(0.07, 0.09, 0.15);
  return rgb(
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  );
}

async function embedRawMediaForPdf(outDoc, mediaBytes, mediaPath) {
  const lower = mediaPath.toLowerCase();
  try {
    if (lower.endsWith(".png")) return await outDoc.embedPng(mediaBytes);
    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg"))
      return await outDoc.embedJpg(mediaBytes);
  } catch {}
  const url = URL.createObjectURL(
    new Blob([mediaBytes], { type: mediaMime(mediaPath) }),
  );
  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = rej;
    img.src = url;
  });
  const c = document.createElement("canvas");
  c.width = img.naturalWidth || 400;
  c.height = img.naturalHeight || 300;
  c.getContext("2d").drawImage(img, 0, 0);
  URL.revokeObjectURL(url);
  const jpgBytes = await canvasToBlobBytes(c, "image/jpeg", 0.9);
  freeCanvas(c);
  return await outDoc.embedJpg(jpgBytes);
}

async function convertOfficeFileToPdf(f) {
  await ensurePdfLib();
  const lower = f.name.toLowerCase();
  const outDoc = await PDFDocument.create();
  const fontReg = await outDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await outDoc.embedFont(StandardFonts.HelveticaBold);

  const safeAscii = (str) => String(str || "").replace(/[^\x20-\x7E]/g, " ");
  const wrapChars = (text, maxChars) => {
    const clean = safeAscii(text).trim();
    if (!clean) return [];
    const words = clean.split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      if ((cur + " " + w).trim().length <= maxChars)
        cur = (cur + " " + w).trim();
      else {
        if (cur) lines.push(cur);
        cur = w.length > maxChars ? w.slice(0, maxChars) : w;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  };

  if (lower.endsWith(".pptx")) {
    const archive = await extractZipArchive(f.bytes, false);
    const { aspect, slides } = parseVisualPptx(archive);
    const pgW = 720;
    const pgH = Math.max(360, Math.round(pgW / aspect));

    for (const s of slides) {
      const page = outDoc.addPage([pgW, pgH]);
      page.drawRectangle({
        x: 0,
        y: 0,
        width: pgW,
        height: pgH,
        color: hexToPdfRgb(s.bgColor),
      });
      for (const el of s.elements) {
        const bx = el.x * pgW;
        const bw = Math.max(20, el.w * pgW);
        const bh = Math.max(16, el.h * pgH);
        const byTop = pgH - el.y * pgH;
        if (el.type === "pic" && el.mediaPath) {
          try {
            const imgBytes = await decodeZipEntryBytes(
              f.bytes,
              archive.index[el.mediaPath],
            );
            if (imgBytes) {
              const emb = await embedRawMediaForPdf(
                outDoc,
                imgBytes,
                el.mediaPath,
              );
              page.drawImage(emb, {
                x: bx,
                y: byTop - bh,
                width: bw,
                height: bh,
              });
            }
          } catch {}
        } else if (el.type === "shape") {
          if (el.bg && el.bg !== "transparent") {
            page.drawRectangle({
              x: bx,
              y: byTop - bh,
              width: bw,
              height: bh,
              color: hexToPdfRgb(el.bg),
            });
          }
          let cy = byTop - 16;
          for (const p of el.paragraphs) {
            const sz = Math.max(9, Math.min(28, Math.round(p.szPt * 0.72)));
            const fnt = p.bold ? fontBold : fontReg;
            const maxChars = Math.max(12, Math.floor(bw / (sz * 0.54)));
            for (const ln of wrapChars(p.text, maxChars)) {
              if (cy < byTop - bh + 4) break;
              const tw = fnt.widthOfTextAtSize(ln, sz);
              const tx =
                p.algn === "ctr"
                  ? bx + Math.max(4, (bw - tw) / 2)
                  : p.algn === "r"
                    ? bx + Math.max(4, bw - tw - 6)
                    : bx + 6;
              page.drawText(ln, {
                x: tx,
                y: cy,
                size: sz,
                font: fnt,
                color: hexToPdfRgb(p.color || "#111827"),
              });
              cy -= sz * 1.3;
            }
          }
        }
      }
      await yieldUi();
    }
    return await outDoc.save();
  }

  if (lower.endsWith(".docx")) {
    const archive = await extractZipArchive(f.bytes);
    const rels = parseRelsMap(
      archive.xml["word/_rels/document.xml.rels"],
      "word",
    );
    const doc = safeParseXml(archive.xml["word/document.xml"]);
    const body = doc?.getElementsByTagName("w:body")[0];
    let page = outDoc.addPage([595, 842]);
    let y = 795;

    const ensureSpace = (need) => {
      if (y - need < 48) {
        page = outDoc.addPage([595, 842]);
        y = 795;
      }
    };

    if (body) {
      for (const node of body.children) {
        if (node.tagName === "w:p") {
          for (const bl of node.getElementsByTagName("a:blip")) {
            const rId =
              bl.getAttribute("r:embed") ||
              bl.getAttributeNS(
                "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
                "embed",
              );
            const mPath = rId ? rels[rId] : "";
            if (mPath && archive.bin[mPath]) {
              try {
                const emb = await embedRawMediaForPdf(
                  outDoc,
                  archive.bin[mPath],
                  mPath,
                );
                const maxW = 505;
                const sc = Math.min(1, maxW / emb.width, 260 / emb.height);
                const dw = emb.width * sc,
                  dh = emb.height * sc;
                ensureSpace(dh + 12);
                page.drawImage(emb, {
                  x: 45,
                  y: y - dh,
                  width: dw,
                  height: dh,
                });
                y -= dh + 12;
              } catch {}
            }
          }
          const styleVal =
            node.getElementsByTagName("w:pStyle")[0]?.getAttribute("w:val") ||
            "";
          const rawTxt = Array.from(node.getElementsByTagName("w:t"))
            .map((t) => t.textContent || "")
            .join("");
          const isH = /Heading|Title/i.test(styleVal);
          const sz = /Heading1|Title/i.test(styleVal)
            ? 16
            : /Heading2/i.test(styleVal)
              ? 13.5
              : 10.5;
          const fnt = isH ? fontBold : fontReg;
          for (const ln of wrapChars(rawTxt, isH ? 62 : 84)) {
            ensureSpace(sz * 1.45);
            page.drawText(ln, {
              x: 45,
              y,
              size: sz,
              font: fnt,
              color: rgb(0.1, 0.12, 0.16),
            });
            y -= sz * 1.42;
          }
          if (rawTxt.trim()) y -= 5;
        } else if (node.tagName === "w:tbl") {
          for (const tr of node.getElementsByTagName("w:tr")) {
            const rowStr = Array.from(tr.getElementsByTagName("w:tc"))
              .map((tc) =>
                Array.from(tc.getElementsByTagName("w:t"))
                  .map((t) => t.textContent || "")
                  .join(" ")
                  .trim(),
              )
              .join("  |  ");
            for (const ln of wrapChars(rowStr, 84)) {
              ensureSpace(15);
              page.drawText(ln, {
                x: 48,
                y,
                size: 9.5,
                font: fontReg,
                color: rgb(0.18, 0.2, 0.26),
              });
              y -= 14;
            }
          }
          y -= 6;
        }
      }
    }
    return await outDoc.save();
  }

  if (
    lower.endsWith(".xlsx") ||
    lower.endsWith(".xlsm") ||
    lower.endsWith(".xls")
  ) {
    const sheets = lower.endsWith(".xls")
      ? await parseXlsSheets(f.bytes)
      : parseXlsxSheets(await extractZipArchive(f.bytes));
    let page = outDoc.addPage([595, 842]);
    let y = 795;
    for (const sh of sheets) {
      if (y < 70) {
        page = outDoc.addPage([595, 842]);
        y = 795;
      }
      page.drawText(safeAscii(sh.name), {
        x: 42,
        y,
        size: 13,
        font: fontBold,
        color: rgb(0.04, 0.4, 0.95),
      });
      y -= 20;
      for (const r of sh.rows) {
        for (const ln of wrapChars(r.join("  |  "), 86)) {
          if (y < 48) {
            page = outDoc.addPage([595, 842]);
            y = 795;
          }
          page.drawText(ln, {
            x: 42,
            y,
            size: 9.5,
            font: fontReg,
            color: rgb(0.12, 0.14, 0.18),
          });
          y -= 13.5;
        }
      }
      y -= 14;
    }
    return await outDoc.save();
  }

  const txt = new TextDecoder().decode(f.bytes);
  let page = outDoc.addPage([595, 842]);
  let y = 795;
  for (const rawLine of txt.split(/\r?\n/)) {
    const lines = rawLine.trim() ? wrapChars(rawLine, 86) : [""];
    for (const ln of lines) {
      if (y < 48) {
        page = outDoc.addPage([595, 842]);
        y = 795;
      }
      if (ln)
        page.drawText(ln, {
          x: 42,
          y,
          size: 10.5,
          font: fontReg,
          color: rgb(0.1, 0.12, 0.16),
        });
      y -= 15;
    }
  }
  return await outDoc.save();
}

// ---------------- Tool Switcher ----------------
const TOOL_META = {
  reader: {
    title: "Interactive Document Reader",
    insTitle: "Reader & Cursor Mode",
    accept:
      ".pdf,image/*,.docx,.pptx,.xlsx,.xlsm,.xls,.txt,.md,.csv,.json,.log",
    multiple: false,
    dropTitle:
      "Drop a PDF, Word (.docx), PowerPoint (.pptx), Excel (.xlsx), CSV, Text, or Photo",
    dropSub: "Pan, zoom, mark PDFs, or inspect Office files offline.",
  },
  convert: {
    title: "Office & Format to PDF",
    insTitle: "Convert & Export",
    accept:
      ".pdf,image/*,.docx,.pptx,.xlsx,.xlsm,.xls,.txt,.md,.csv,.log,.json",
    multiple: true,
    dropTitle:
      "Drop Word (.docx), PowerPoint (.pptx), Excel (.xlsx / .csv), Photos, or PDF",
    dropSub:
      "Convert Office files & photos directly to PDF — or export PDF pages as JPG/PNG.",
  },
  compress: {
    title: "Target-KB Compress",
    insTitle: "Compression Target",
    accept: ".pdf,image/*",
    multiple: false,
    dropTitle: "Drop a PDF or Photo (JPG/PNG) Here",
    dropSub:
      "Binary-search compression shrinks files under your exact KB limit locally.",
  },
  printsaver: {
    title: "Print-Saver Filter",
    insTitle: "Ink-Saver Mode",
    accept: ".pdf",
    multiple: false,
    dropTitle: "Drop a Dark-Slide PDF Here",
    dropSub:
      "Preview Before | After side-by-side and export crisp printable white pages.",
  },
  idcard: {
    title: "2-Side ID Card -> Single A4",
    insTitle: "A4 Card Layout",
    accept: "image/*",
    multiple: false,
    dropTitle: "Use Front & Back Slots Below",
    dropSub: "Places both sides neatly centered onto one crisp A4 PDF sheet.",
  },
  redact: {
    title: "True Pixel Redaction",
    insTitle: "Blackout & Batch Stamp",
    accept: ".pdf",
    multiple: false,
    dropTitle: "Drop a PDF to Redact Sensitive Details",
    dropSub:
      "Drag boxes over IDs/numbers with mouse, touch, or stylus. Pixels are destroyed permanently.",
  },
  organize: {
    title: "Merge, Split & Rotate",
    insTitle: "Export Merged / Split PDF",
    accept: ".pdf,image/*",
    multiple: true,
    dropTitle: "Drop Multiple PDFs and/or Photos Together",
    dropSub:
      "Reorder, rotate, delete, or split mixed documents in one offline grid.",
  },
  compare: {
    title: "Side-by-Side PDF Compare",
    insTitle: "Diff Controls",
    accept: ".pdf",
    multiple: false,
    dropTitle: "Choose Document A and Document B Below",
    dropSub: "Inspect page changes and pixel diffs locally with zero uploads.",
  },
  integrity: {
    title: "Lock PDF, Scrub & Verify",
    insTitle: "Password & Metadata",
    accept: ".pdf,image/*,*/*",
    multiple: false,
    dropTitle: "Drop Any PDF, Photo, or Document",
    dropSub:
      "Lock/unlock standard password-protected PDFs (.pdf), strip metadata/EXIF, or verify SHA-256.",
  },
};

document.getElementById("clearSessionBtn")?.addEventListener("click", () => {
  wipeSessionMemory();
  if (primaryInput) primaryInput.value = "";
  setStatus("All files cleared safely from device memory.");
  renderCurrentTool();
});

// ---------------- File Loading ----------------
async function handleIncomingFiles(fileList) {
  const arr = Array.from(fileList || []);
  if (!arr.length) return;
  state.cancelRequested = false;
  setStatus(`Reading ${arr.length} file(s) locally...`);

  if (state.tool === "organize") {
    const thumbScale = state.lowRam ? 0.24 : 0.35;
    for (const f of arr) {
      const bytes = new Uint8Array(await f.arrayBuffer());
      try {
        assertSafeDocumentBytes(bytes, f.name);
      } catch (err) {
        setStatus(err.message);
        return;
      }
      const fileRec = { name: f.name, bytes, type: f.type };
      const fIdx = state.files.push(fileRec) - 1;
      if (
        f.name.toLowerCase().endsWith(".pdf") ||
        f.type === "application/pdf"
      ) {
        let pdfDoc;
        try {
          pdfDoc = await openPdfDocSmart(fileRec);
        } catch (err) {
          setStatus(
            err?.isCancelled
              ? `Skipped locked PDF "${f.name}".`
              : `Unable to open "${f.name}".`,
          );
          state.files.pop();
          continue;
        }
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          if (state.cancelRequested) break;
          const page = await pdfDoc.getPage(p);
          const vp = page.getViewport({ scale: thumbScale });
          const c = document.createElement("canvas");
          c.width = vp.width;
          c.height = vp.height;
          await page.render({ canvasContext: c.getContext("2d"), viewport: vp })
            .promise;
          state.orgPages.push({
            kind: "pdf",
            fileIdx: fIdx,
            pageIdx: p - 1,
            rotate: 0,
            thumbUrl: c.toDataURL("image/jpeg", 0.68),
            label: `${f.name} · P${p}`,
          });
          freeCanvas(c);
          await yieldUi();
        }
      } else if (f.type.startsWith("image/")) {
        const imgObj = await fileToImage(f);
        state.orgPages.push({
          kind: "img",
          fileIdx: fIdx,
          pageIdx: 0,
          rotate: 0,
          thumbUrl: imgObj.url,
          label: f.name,
        });
      }
    }
    setStatus(`Loaded ${state.orgPages.length} total page(s) locally.`);
    renderCurrentTool();
    return;
  }

  if (state.tool === "convert") {
    state.files = [];
    for (const f of arr) {
      const b = new Uint8Array(await f.arrayBuffer());
      try {
        assertSafeDocumentBytes(b, f.name);
      } catch (err) {
        setStatus(err.message);
        return;
      }
      state.files.push({ name: f.name, bytes: b, type: f.type });
    }
    setStatus(`Loaded ${state.files.length} file(s) for conversion.`);
    renderCurrentTool();
    return;
  }

  const f = arr[0];
  const lower = f.name.toLowerCase();
  const isPdfFile = f.type === "application/pdf" || lower.endsWith(".pdf");
  const isImgFile =
    f.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/i.test(lower);
  if ((state.tool === "printsaver" || state.tool === "redact") && !isPdfFile) {
    setStatus("Please choose a .pdf file for this tool.");
    return;
  }
  if (state.tool === "compress" && !isPdfFile && !isImgFile) {
    setStatus("Target-KB Compress accepts PDF or Image files.");
    return;
  }
  const bytes = new Uint8Array(await f.arrayBuffer());
  try {
    assertSafeDocumentBytes(bytes, f.name);
  } catch (err) {
    setStatus(err.message);
    return;
  }
  const fileRec = { name: f.name, bytes, type: f.type };
  state.files = [fileRec];
  state.redactRects = {};
  state.redactPage = 1;
  state.readerPage = 1;
  state.readerTextOut = "";
  await destroySharedPdf();
  if (state.tool === "redact" && isPdfFile) {
    try {
      state.redactPdfDoc = await openPdfDocSmart(fileRec);
    } catch (err) {
      setStatus(
        err?.isCancelled
          ? "Password required to redact locked PDF."
          : "Unable to load PDF.",
      );
    }
  }
  setStatus(`Loaded ${f.name} (${fmtSize(bytes.length)}) locally.`);
  renderCurrentTool();
}

async function generateSamplePdfBytes() {
  await ensurePdfLib();
  const doc = await PDFDocument.create();
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const reg = await doc.embedFont(StandardFonts.Helvetica);
  const p1 = doc.addPage([595, 842]);
  p1.drawRectangle({
    x: 36,
    y: 720,
    width: 523,
    height: 84,
    color: rgb(0.05, 0.1, 0.2),
  });
  p1.drawText("PANNAVIC WEB — INTERACTIVE SAMPLE PDF", {
    x: 56,
    y: 766,
    size: 17,
    font: bold,
    color: rgb(1, 1, 1),
  });
  p1.drawText(
    "Pan, zoom, draw ink notes with cursor, test Print-Saver, or redact.",
    { x: 56, y: 740, size: 11, font: reg, color: rgb(0.85, 0.9, 1) },
  );
  p1.drawText(
    "Confidential Sample ID: 9876-5432-1098 (Test Pixel Redaction on this line!)",
    { x: 56, y: 650, size: 12, font: bold, color: rgb(0.75, 0.12, 0.12) },
  );
  p1.drawText(
    "Page 1 of 2 — Processed 100% locally inside your browser memory.",
    { x: 56, y: 580, size: 11, font: reg, color: rgb(0.25, 0.28, 0.35) },
  );
  const p2 = doc.addPage([595, 842]);
  p2.drawText("Page 2 — Dark Slide Print-Saver & Export Demo", {
    x: 56,
    y: 760,
    size: 16,
    font: bold,
    color: rgb(0.1, 0.14, 0.2),
  });
  p2.drawRectangle({
    x: 56,
    y: 480,
    width: 483,
    height: 220,
    color: rgb(0.08, 0.1, 0.14),
  });
  p2.drawText("DARK SLIDE TEST BLOCK — Try Print-Saver Invert Filter!", {
    x: 84,
    y: 590,
    size: 14,
    font: bold,
    color: rgb(1, 1, 1),
  });
  return await doc.save();
}

document
  .getElementById("loadSampleBtn")
  ?.addEventListener("click", async () => {
    const bytes = await generateSamplePdfBytes();
    state.files = [
      {
        name: "Pannavic_Interactive_Sample.pdf",
        bytes,
        type: "application/pdf",
      },
    ];
    state.redactRects = {};
    state.redactPage = 1;
    state.readerPage = 1;
    state.readerStrokes = {};
    await destroySharedPdf();
    if (state.tool === "redact") {
      const pj = await ensurePdfJs();
      state.redactPdfDoc = await pj.getDocument({
        data: bytes.slice(),
        enableXfa: false,
      }).promise;
    }
    setStatus("Loaded interactive 2-page Sample PDF locally.");
    renderCurrentTool();
  });

primaryInput?.addEventListener("change", (e) =>
  handleIncomingFiles(e.target.files),
);
primaryDropZone?.addEventListener("dragover", (e) => {
  e.preventDefault();
  primaryDropZone.classList.add("drag-over");
});
primaryDropZone?.addEventListener("dragleave", () =>
  primaryDropZone.classList.remove("drag-over"),
);
primaryDropZone?.addEventListener("drop", (e) => {
  e.preventDefault();
  primaryDropZone.classList.remove("drag-over");
  handleIncomingFiles(e.dataTransfer?.files);
});

// Window-wide Drag & Drop (works from Home Hub or any Studio tool even after a file is open)
const globalDropOverlay = document.getElementById("globalDropOverlay");
let globalDragDepth = 0;
let isInternalPageDrag = false;
window.addEventListener("dragstart", () => {
  isInternalPageDrag = true;
});
window.addEventListener("dragend", () => {
  isInternalPageDrag = false;
  globalDragDepth = 0;
  if (globalDropOverlay) globalDropOverlay.hidden = true;
});
const hasDraggedFiles = (e) =>
  !isInternalPageDrag &&
  Array.from(e.dataTransfer?.types || []).includes("Files");

window.addEventListener("dragenter", (e) => {
  if (!hasDraggedFiles(e)) return;
  e.preventDefault();
  globalDragDepth++;
  if (globalDropOverlay && !e.target?.closest?.(".id-slot")) {
    globalDropOverlay.hidden = false;
  }
});
window.addEventListener("dragover", (e) => {
  if (!hasDraggedFiles(e)) return;
  e.preventDefault();
});
window.addEventListener("dragleave", (e) => {
  if (!hasDraggedFiles(e)) return;
  globalDragDepth = Math.max(0, globalDragDepth - 1);
  if (globalDragDepth === 0 && globalDropOverlay)
    globalDropOverlay.hidden = true;
});
window.addEventListener("drop", async (e) => {
  if (!hasDraggedFiles(e)) return;
  e.preventDefault();
  globalDragDepth = 0;
  if (globalDropOverlay) globalDropOverlay.hidden = true;
  primaryDropZone?.classList.remove("drag-over");
  const files = e.dataTransfer?.files;
  if (!files?.length) return;
  if (hubView && !hubView.hidden) {
    openTool("reader");
  }
  if (state.tool === "idcard" && files[0]) {
    if (!state.idFront) state.idFront = await fileToImage(files[0]);
    else state.idBack = await fileToImage(files[0]);
    renderIdCard();
    return;
  }
  if (state.tool === "compare" && files[0]) {
    const slot = !state.compareA ? "A" : "B";
    await loadCompareFile(slot, files[0]);
    return;
  }
  await handleIncomingFiles(files);
});

// ---------------- Render Dispatcher ----------------
const studioColumns = document.getElementById("studioColumns");
const inspectorPanel = document.getElementById("inspectorPanel");
const changeFileChip = document.getElementById("changeFileChip");
const clearSessionBtn = document.getElementById("clearSessionBtn");

async function renderCurrentTool() {
  revokeTransientUrls();
  const meta = TOOL_META[state.tool];
  toolHeading.textContent = meta.title;
  inspectorTitle.textContent = meta.insTitle;
  dropTitle.textContent = meta.dropTitle;
  dropSubtitle.textContent = meta.dropSub;
  primaryInput.accept = meta.accept;
  primaryInput.multiple = meta.multiple;

  const isMultiFileTool = state.tool === "organize" || state.tool === "convert";
  const isSlotTool = state.tool === "idcard" || state.tool === "compare";
  const hasLoaded =
    isSlotTool || state.files.length > 0 || state.orgPages.length > 0;

  studioColumns?.classList.toggle("empty-mode", !hasLoaded);
  if (workspaceStage) workspaceStage.hidden = !hasLoaded;
  if (inspectorPanel) inspectorPanel.hidden = !hasLoaded;
  if (clearSessionBtn)
    clearSessionBtn.hidden = !(
      state.files.length > 0 ||
      state.orgPages.length > 0 ||
      state.idFront ||
      state.idBack ||
      state.compareA ||
      state.compareB
    );
  if (changeFileChip) changeFileChip.hidden = isSlotTool || !hasLoaded;
  const sampleBtn = document.getElementById("loadSampleBtn");
  if (sampleBtn) sampleBtn.hidden = state.tool === "organize";

  if (isSlotTool) {
    primaryDropZone.hidden = true;
    primaryDropZone.classList.remove("compact");
  } else if (!hasLoaded) {
    primaryDropZone.hidden = false;
    primaryDropZone.classList.remove("compact");
  } else if (isMultiFileTool) {
    primaryDropZone.hidden = false;
    primaryDropZone.classList.add("compact");
  } else {
    primaryDropZone.hidden = true;
  }

  if (state.tool === "reader") await renderReader();
  else if (state.tool === "convert") await renderConvert();
  else if (state.tool === "compress") await renderCompress();
  else if (state.tool === "printsaver") await renderPrintSaver();
  else if (state.tool === "idcard") renderIdCard();
  else if (state.tool === "redact") await renderRedact();
  else if (state.tool === "organize") renderOrganize();
  else if (state.tool === "compare") await renderCompare();
  else if (state.tool === "integrity") await renderIntegrity();
}

// ---------------- 0A. Interactive Document Reader (PDF + DOCX + PPTX + CSV + IMG + Direct Cursor Ink/Pan) ----------------
async function renderReader() {
  const f = state.files[0];
  const lower = f ? f.name.toLowerCase() : "";
  const isPdf = f && (f.type === "application/pdf" || lower.endsWith(".pdf"));
  const isDocx = f && lower.endsWith(".docx");
  const isPptx = f && lower.endsWith(".pptx");
  const isXlsx = f && (lower.endsWith(".xlsx") || lower.endsWith(".xlsm"));
  const isLegacyXls = f && lower.endsWith(".xls");
  const isImg = f && f.type.startsWith("image/");
  const isCsv = f && lower.endsWith(".csv");
  const isJson = f && lower.endsWith(".json");
  const isTextLike =
    f && !isPdf && !isDocx && !isPptx && !isXlsx && !isLegacyXls && !isImg;

  state.readerCursorMode = state.readerCursorMode || "pan";
  state.readerStrokes = state.readerStrokes || {};
  const pillEl = document.getElementById("inspectorPill");
  if (pillEl) pillEl.textContent = f ? fmtSize(f.bytes.length) : "Ready";

  inspectorBody.innerHTML = `
    <div class="grouped-panel">
      <span class="section-cap">DOCUMENT</span>
      <div class="stat-row"><span>Opened File</span><strong>${f ? escapeHtml(f.name) : "None"}</strong></div>
      <div class="stat-row"><span>Size</span><strong>${f ? fmtSize(f.bytes.length) : "—"}</strong></div>
    </div>
    ${
      isPdf
        ? `
      <div class="grouped-panel" style="margin-top:10px;">
        <span class="section-cap">CURSOR INTERACTION</span>
        <div class="preset-row">
          <button class="chip-btn ${state.readerCursorMode === "pan" ? "active" : ""}" data-rcur="pan" type="button">Hand / Pan</button>
          <button class="chip-btn ${state.readerCursorMode === "draw" ? "active" : ""}" data-rcur="draw" type="button">Freehand Ink</button>
          <button class="chip-btn ${state.readerCursorMode === "hilite" ? "active" : ""}" data-rcur="hilite" type="button">Highlight</button>
        </div>
        <span class="section-cap" style="margin-top:4px;">PAGE TONE</span>
        <div class="preset-row">
          ${[
            ["normal", "Normal"],
            ["sepia", "Sepia"],
            ["night", "Night"],
          ]
            .map(
              ([t, l]) => `
            <button class="chip-btn ${state.readerTone === t ? "active" : ""}" data-rtone="${t}" type="button">${l}</button>
          `,
            )
            .join("")}
        </div>
        <span class="section-cap" style="margin-top:4px;">CRISP VECTOR ZOOM</span>
        <div class="preset-row">
          <button class="chip-btn" id="rdZoomOut" type="button">&minus;</button>
          ${[0.85, 1.15, 1.5, 2.0]
            .map(
              (z) => `
            <button class="chip-btn ${Math.abs(state.readerZoom - z) < 0.03 ? "active" : ""}" data-rzoom="${z}" type="button">${Math.round(z * 100)}%</button>
          `,
            )
            .join("")}
          <button class="chip-btn" id="rdZoomIn" type="button">+</button>
        </div>
      </div>
      <button class="btn-primary" id="saveAnnotatedPdfBtn" style="margin-top:10px;" type="button">Save Marked PDF</button>
      <button class="btn-secondary" id="extractPageTxtBtn" style="margin-top:8px;" type="button">Extract Page Text</button>
      <button class="btn-secondary" id="clearInkBtn" style="margin-top:6px;" type="button">Clear Ink on Page</button>
    `
        : ""
    }
    ${
      isDocx || isPptx || isXlsx || isLegacyXls || isCsv || isTextLike
        ? `
      <button class="btn-primary" id="readerOfficeToPdfBtn" style="margin-top:10px;" type="button">Export Document as PDF</button>
    `
        : ""
    }
  `;

  inspectorBody.querySelectorAll("[data-rcur]").forEach((b) => {
    b.addEventListener("click", () => {
      state.readerCursorMode = b.dataset.rcur;
      renderReader();
    });
  });
  inspectorBody.querySelectorAll("[data-rtone]").forEach((b) => {
    b.addEventListener("click", () => {
      state.readerTone = b.dataset.rtone;
      renderReader();
    });
  });
  inspectorBody.querySelectorAll("[data-rzoom]").forEach((b) => {
    b.addEventListener("click", () => {
      state.readerZoom = Number(b.dataset.rzoom);
      renderReader();
    });
  });
  document.getElementById("rdZoomOut")?.addEventListener("click", () => {
    state.readerZoom = Math.max(
      0.5,
      Number((state.readerZoom - 0.2).toFixed(2)),
    );
    renderReader();
  });
  document.getElementById("rdZoomIn")?.addEventListener("click", () => {
    state.readerZoom = Math.min(
      3.0,
      Number((state.readerZoom + 0.2).toFixed(2)),
    );
    renderReader();
  });

  if (!f) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Open a <strong>PDF, Word (.docx), PowerPoint (.pptx), CSV table, JSON, Markdown, or Photo</strong> above — or click <strong>Try Interactive Sample PDF</strong> to test HiDPI crisp zoom and cursor ink right now.</p>`;
    return;
  }

  if (isPdf) {
    let pdfDoc;
    try {
      pdfDoc = await getSharedPdfDoc(f);
    } catch (err) {
      workspaceStage.innerHTML = `
        <div class="stat-card">
          <strong>${err?.isCancelled ? "Password required to open this locked PDF." : "Unable to open this PDF."}</strong>
          <button class="btn-primary" id="retryUnlockReaderBtn" type="button" style="width:auto;justify-self:start;padding:9px 16px;">Enter Password to Open</button>
        </div>`;
      document
        .getElementById("retryUnlockReaderBtn")
        ?.addEventListener("click", () => renderReader());
      setStatus(
        err?.isCancelled
          ? "Locked PDF waiting for password."
          : "Unable to decode PDF.",
      );
      return;
    }
    state.readerPage = Math.max(1, Math.min(pdfDoc.numPages, state.readerPage));
    const pg = await pdfDoc.getPage(state.readerPage);
    const vp = pg.getViewport({ scale: state.readerZoom });
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      state.lowRam ? 1.5 : 2.5,
    );

    const baseCanvas = document.createElement("canvas");
    baseCanvas.width = Math.max(1, Math.round(vp.width * dpr));
    baseCanvas.height = Math.max(1, Math.round(vp.height * dpr));
    await pg.render({
      canvasContext: baseCanvas.getContext("2d"),
      viewport: vp,
      transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null,
    }).promise;

    const c = document.createElement("canvas");
    c.width = baseCanvas.width;
    c.height = baseCanvas.height;
    c.style.width = `${Math.round(vp.width)}px`;
    c.style.height = `${Math.round(vp.height)}px`;
    const ctx = c.getContext("2d");

    function repaintReaderCanvas(liveStroke = null) {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(baseCanvas, 0, 0);
      const list = [...(state.readerStrokes[state.readerPage] || [])];
      if (liveStroke) list.push(liveStroke);
      for (const s of list) {
        if (s.pts.length < 2) continue;
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle =
          s.mode === "hilite" ? "rgba(250, 204, 21, 0.42)" : "#0A66FF";
        ctx.lineWidth = (s.mode === "hilite" ? 18 : 3) * dpr;
        ctx.beginPath();
        s.pts.forEach((pt, idx) => {
          const px = pt.x * c.width,
            py = pt.y * c.height;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
      }
    }
    repaintReaderCanvas();

    workspaceStage.innerHTML = `
      <div class="reader-toolbar">
        <div class="preset-row">
          <button class="chip-btn" id="rdPrev" type="button" ${state.readerPage <= 1 ? "disabled" : ""}>&larr; Prev</button>
          <span style="padding:6px 10px;font-weight:700;font-size:13px;">Page ${state.readerPage} / ${pdfDoc.numPages}</span>
          <button class="chip-btn" id="rdNext" type="button" ${state.readerPage >= pdfDoc.numPages ? "disabled" : ""}>Next &rarr;</button>
        </div>
        <span style="font-size:12px;color:var(--muted);">Crisp HiDPI (${Math.round(state.readerZoom * 100)}% &bull; ${dpr.toFixed(1)}x) &bull; Ctrl+Wheel to Zoom</span>
      </div>
      <div class="reader-viewport tone-${state.readerTone} ${state.readerCursorMode === "pan" ? "mode-pan" : "mode-draw"}" id="rdViewport">
        <div class="reader-canvas-wrap" id="rdCanvasHost"></div>
      </div>
      ${state.readerTextOut ? `<pre class="text-doc-view" style="margin-top:12px;">${escapeHtml(state.readerTextOut)}</pre>` : ""}
    `;

    const vpEl = document.getElementById("rdViewport");
    document.getElementById("rdCanvasHost").appendChild(c);

    // Ctrl + MouseWheel crisp vector zoom re-render
    let wheelTimer = null;
    vpEl.addEventListener(
      "wheel",
      (e) => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.15 : -0.15;
        state.readerZoom = Math.max(
          0.5,
          Math.min(3.0, Number((state.readerZoom + delta).toFixed(2))),
        );
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => renderReader(), 80);
      },
      { passive: false },
    );

    // Direct Cursor / Touch Panning & Freehand Drawing
    let panStart = null;
    let activeStroke = null;
    c.addEventListener("pointerdown", (e) => {
      if (state.readerCursorMode === "pan") {
        panStart = {
          x: e.clientX,
          y: e.clientY,
          sl: vpEl.scrollLeft,
          st: vpEl.scrollTop,
        };
        c.setPointerCapture(e.pointerId);
      } else {
        const b = c.getBoundingClientRect();
        activeStroke = {
          mode: state.readerCursorMode,
          pts: [
            {
              x: (e.clientX - b.left) / b.width,
              y: (e.clientY - b.top) / b.height,
            },
          ],
        };
        c.setPointerCapture(e.pointerId);
      }
    });
    c.addEventListener("pointermove", (e) => {
      if (panStart) {
        vpEl.scrollLeft = panStart.sl - (e.clientX - panStart.x);
        vpEl.scrollTop = panStart.st - (e.clientY - panStart.y);
      } else if (activeStroke) {
        const b = c.getBoundingClientRect();
        activeStroke.pts.push({
          x: Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)),
          y: Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)),
        });
        repaintReaderCanvas(activeStroke);
      }
    });
    c.addEventListener("pointerup", () => {
      panStart = null;
      if (activeStroke && activeStroke.pts.length > 1) {
        state.readerStrokes[state.readerPage] =
          state.readerStrokes[state.readerPage] || [];
        state.readerStrokes[state.readerPage].push(activeStroke);
      }
      activeStroke = null;
      repaintReaderCanvas();
    });

    document.getElementById("rdPrev")?.addEventListener("click", () => {
      state.readerPage--;
      state.readerTextOut = "";
      renderReader();
    });
    document.getElementById("rdNext")?.addEventListener("click", () => {
      state.readerPage++;
      state.readerTextOut = "";
      renderReader();
    });
    document.getElementById("clearInkBtn")?.addEventListener("click", () => {
      state.readerStrokes[state.readerPage] = [];
      repaintReaderCanvas();
      setStatus(`Cleared markings on Page ${state.readerPage}.`);
    });
    document
      .getElementById("extractPageTxtBtn")
      ?.addEventListener("click", async () => {
        const content = await pg.getTextContent();
        state.readerTextOut =
          content.items
            .map((it) => it.str)
            .join(" ")
            .replace(/\s+/g, " ")
            .trim() || "(No selectable text on this page)";
        renderReader();
      });
    document
      .getElementById("saveAnnotatedPdfBtn")
      ?.addEventListener("click", async () => {
        setStatus("Saving marked PDF offline...");
        await ensurePdfLib();
        const outDoc = await PDFDocument.create();
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          const pageObj = await pdfDoc.getPage(p);
          const vpExp = pageObj.getViewport({
            scale: state.lowRam ? 1.2 : 1.5,
          });
          const pc = document.createElement("canvas");
          pc.width = vpExp.width;
          pc.height = vpExp.height;
          const pctx = pc.getContext("2d");
          await pageObj.render({ canvasContext: pctx, viewport: vpExp })
            .promise;
          for (const s of state.readerStrokes[p] || []) {
            if (s.pts.length < 2) continue;
            pctx.save();
            pctx.lineCap = "round";
            pctx.lineJoin = "round";
            pctx.strokeStyle =
              s.mode === "hilite" ? "rgba(250, 204, 21, 0.42)" : "#0A66FF";
            pctx.lineWidth =
              (s.mode === "hilite" ? 18 : 3) * (vpExp.scale / state.readerZoom);
            pctx.beginPath();
            s.pts.forEach((pt, idx) => {
              if (idx === 0) pctx.moveTo(pt.x * pc.width, pt.y * pc.height);
              else pctx.lineTo(pt.x * pc.width, pt.y * pc.height);
            });
            pctx.stroke();
            pctx.restore();
          }
          const jpg = await canvasToBlobBytes(pc, "image/jpeg", 0.9);
          freeCanvas(pc);
          const emb = await outDoc.embedJpg(jpg);
          const baseVp = pageObj.getViewport({ scale: 1 });
          const np = outDoc.addPage([baseVp.width, baseVp.height]);
          np.drawImage(emb, {
            x: 0,
            y: 0,
            width: np.getWidth(),
            height: np.getHeight(),
          });
          await yieldUi();
        }
        const saved = await outDoc.save();
        triggerDownload(
          saved,
          f.name.replace(/\.pdf$/i, "") + "_annotated.pdf",
        );
        setStatus("Downloaded annotated PDF.");
      });
    return;
  }

  if (isDocx) {
    document
      .getElementById("readerOfficeToPdfBtn")
      ?.addEventListener("click", async () => {
        setStatus(`Converting ${f.name} to PDF locally...`);
        const pdfBytes = await convertOfficeFileToPdf(f);
        triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
        setStatus(`Exported PDF (${fmtSize(pdfBytes.length)}).`);
      });
    try {
      const archive = await extractZipArchive(f.bytes, true);
      if (!archive.xml["word/document.xml"])
        throw new Error("No document.xml found");
      workspaceStage.innerHTML = `<div class="docx-paper">${buildDocxHtml(archive)}</div>`;
    } catch {
      workspaceStage.innerHTML = `<p style="color:var(--red);">Unable to decode this .docx archive cleanly in-browser.</p>`;
    }
    return;
  }

  if (isPptx) {
    document
      .getElementById("readerOfficeToPdfBtn")
      ?.addEventListener("click", async () => {
        setStatus(`Converting ${f.name} slides to PDF locally...`);
        const pdfBytes = await convertOfficeFileToPdf(f);
        triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
        setStatus(`Exported slides PDF (${fmtSize(pdfBytes.length)}).`);
      });
    try {
      if (!state.cachedPptx || state.cachedPptx.bytes !== f.bytes) {
        setStatus("Indexing presentation slides lazily...");
        const archive = await extractZipArchive(f.bytes, false);
        const parsed = parseVisualPptx(archive);
        state.cachedPptx = { bytes: f.bytes, archive, parsed };
      }
      const { archive, parsed } = state.cachedPptx;
      const { aspect, slidePtW, slides } = parsed;
      if (!slides.length) throw new Error("No slides found");
      state.readerPage = Math.max(1, Math.min(slides.length, state.readerPage));
      const s = slides[state.readerPage - 1];

      // Lazy-decode ONLY the active slide's images so 60MB+ decks open instantly without lagging!
      const picUrls = {};
      for (const el of s.elements) {
        if (el.type === "pic" && el.mediaPath && !picUrls[el.mediaPath]) {
          const mb = await decodeZipEntryBytes(
            f.bytes,
            archive.index[el.mediaPath],
          );
          if (mb)
            picUrls[el.mediaPath] = trackBlobUrl(
              URL.createObjectURL(
                new Blob([mb], { type: mediaMime(el.mediaPath) }),
              ),
            );
        }
      }

      const toCqw = (pt) =>
        `${((pt / Math.max(320, slidePtW)) * 100).toFixed(3)}cqw`;
      workspaceStage.innerHTML = `
        <div class="reader-toolbar">
          <div class="preset-row">
            <button class="chip-btn" id="pptxPrevBtn" type="button" ${state.readerPage <= 1 ? "disabled" : ""}>&larr; Prev Slide</button>
            <span style="padding:6px 10px;font-weight:700;font-size:13px;">Slide ${s.num} / ${slides.length}</span>
            <button class="chip-btn" id="pptxNextBtn" type="button" ${state.readerPage >= slides.length ? "disabled" : ""}>Next Slide &rarr;</button>
          </div>
          <span style="font-size:12px;color:var(--muted);">Lazy Slide Render (${fmtSize(f.bytes.length)})</span>
        </div>
        <div class="pptx-stage-wrap">
          <div class="pptx-slide-surface" style="aspect-ratio:${aspect.toFixed(4)};background:${safeCssBackground(s.bgColor, "#ffffff")};max-width:${Math.round(920 * state.readerZoom)}px;">
            ${s.elements
              .map((el) => {
                const posStyle = `left:${(el.x * 100).toFixed(2)}%;top:${(el.y * 100).toFixed(2)}%;width:${(el.w * 100).toFixed(2)}%;height:${(el.h * 100).toFixed(2)}%;`;
                if (el.type === "pic") {
                  const u = picUrls[el.mediaPath];
                  return u
                    ? `<div class="pptx-layer-pic" style="${posStyle}"><img src="${u}" alt="Slide image" /></div>`
                    : "";
                }
                if (el.type === "table") {
                  return `<div class="pptx-layer-shape" style="${posStyle};overflow:auto;background:rgba(255,255,255,0.94);padding:0.5%;"><table class="csv-table" style="font-size:${toCqw(11)};"><tbody>${el.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
                }
                const vAlign =
                  el.anchor === "ctr"
                    ? "justify-content:center;"
                    : el.anchor === "b"
                      ? "justify-content:flex-end;"
                      : "justify-content:flex-start;";
                const bgCss =
                  el.bg !== "transparent"
                    ? `background:${safeCssBackground(el.bg, "transparent")};`
                    : "";
                const brdCss = el.borderClr
                  ? `border:1.5px solid ${safeCssColor(el.borderClr, "transparent")};`
                  : "";
                const radCss =
                  el.rounded || bgCss || brdCss ? "border-radius:0.8cqw;" : "";
                const inner = el.paragraphs
                  .map((p) => {
                    const align =
                      p.algn === "ctr"
                        ? "center"
                        : p.algn === "r"
                          ? "right"
                          : "left";
                    const spans =
                      p.runs && p.runs.length
                        ? p.runs
                            .map((r) =>
                              r.br
                                ? "<br/>"
                                : `<span style="color:${safeCssColor(r.color, "#111827")};font-size:${toCqw(r.szPt)};font-weight:${r.bold ? 700 : 400};">${escapeHtml(r.text)}</span>`,
                            )
                            .join("")
                        : `<span style="color:${safeCssColor(p.color, "#111827")};font-size:${toCqw(p.szPt)};font-weight:${p.bold ? 700 : 400};">${escapeHtml(p.text)}</span>`;
                    return `<div style="text-align:${align};margin-bottom:0.25cqw;">${spans}</div>`;
                  })
                  .join("");
                return `<div class="pptx-layer-shape" style="${posStyle}${vAlign}${bgCss}${brdCss}${radCss}">${inner}</div>`;
              })
              .join("")}
          </div>
        </div>`;

      document.getElementById("pptxPrevBtn")?.addEventListener("click", () => {
        state.readerPage--;
        renderReader();
      });
      document.getElementById("pptxNextBtn")?.addEventListener("click", () => {
        state.readerPage++;
        renderReader();
      });
      setStatus(`Showing Slide ${s.num} of ${slides.length}.`);
    } catch {
      workspaceStage.innerHTML = `<p style="color:var(--red);">Unable to decode this .pptx deck cleanly in-browser.</p>`;
    }
    return;
  }

  if (isXlsx || isLegacyXls) {
    document
      .getElementById("readerOfficeToPdfBtn")
      ?.addEventListener("click", async () => {
        setStatus(`Converting ${f.name} to PDF locally...`);
        const pdfBytes = await convertOfficeFileToPdf(f);
        triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
        setStatus(`Exported PDF (${fmtSize(pdfBytes.length)}).`);
      });
    try {
      const sheets = isLegacyXls
        ? await parseXlsSheets(f.bytes)
        : parseXlsxSheets(await extractZipArchive(f.bytes, false));
      workspaceStage.innerHTML =
        sheets
          .map(
            (sh) => `
        <div class="office-slide-card" style="margin-bottom:14px;">
          <div class="office-slide-num">SHEET: ${escapeHtml(sh.name)} (${sh.rows.length} rows)</div>
          <div class="csv-table-wrap">
            <table class="csv-table">
              <tbody>${sh.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        </div>`,
          )
          .join("") || "<p>No worksheet data found.</p>";
    } catch (err) {
      console.error("Excel decode error:", err);
      workspaceStage.innerHTML = `<p style="color:var(--red);">Unable to decode this Excel workbook cleanly in-browser (${escapeHtml(err?.message || "Invalid workbook")}).</p>`;
    }
    return;
  }

  document
    .getElementById("readerOfficeToPdfBtn")
    ?.addEventListener("click", async () => {
      setStatus(`Converting ${f.name} to PDF locally...`);
      const pdfBytes = await convertOfficeFileToPdf(f);
      triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
      setStatus(`Exported PDF (${fmtSize(pdfBytes.length)}).`);
    });

  if (isImg) {
    const url = trackBlobUrl(
      URL.createObjectURL(
        new Blob([f.bytes], { type: f.type || "image/jpeg" }),
      ),
    );
    workspaceStage.innerHTML = `<div class="preview-box"><img src="${url}" alt="${escapeHtml(f.name)}" /></div>`;
    return;
  }

  if (isTextLike) {
    const rawText = new TextDecoder().decode(f.bytes);
    if (isCsv) {
      const rows = rawText
        .split(/\r?\n/)
        .filter(Boolean)
        .slice(0, 300)
        .map((r) => r.split(","));
      const head = rows[0] || [];
      const body = rows.slice(1);
      workspaceStage.innerHTML = `
        <div class="csv-table-wrap">
          <table class="csv-table">
            <thead><tr>${head.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("")}</tr></thead>
            <tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>`;
    } else if (isJson) {
      let pretty = rawText;
      try {
        pretty = JSON.stringify(JSON.parse(rawText), null, 2);
      } catch {}
      workspaceStage.innerHTML = `<pre class="text-doc-view">${escapeHtml(pretty)}</pre>`;
    } else {
      workspaceStage.innerHTML = `<pre class="text-doc-view">${escapeHtml(rawText)}</pre>`;
    }
  }
}

// ---------------- 0B. All-in-One Format Converter ----------------
async function renderConvert() {
  const first = state.files[0];
  const hasPdf = state.files.some(
    (f) =>
      f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"),
  );
  const hasImgs = state.files.some((f) => f.type.startsWith("image/"));
  const lowerFirst = first ? first.name.toLowerCase() : "";
  const modeLabel = hasPdf
    ? "PDF -> Images (JPG/PNG)"
    : hasImgs
      ? "Photos -> PDF"
      : lowerFirst.endsWith(".docx")
        ? "Word (.docx) -> PDF"
        : lowerFirst.endsWith(".pptx")
          ? "PowerPoint (.pptx) -> PDF"
          : lowerFirst.endsWith(".xlsx")
            ? "Excel (.xlsx) -> PDF"
            : first
              ? "Text / CSV -> PDF"
              : "Waiting";

  inspectorBody.innerHTML = `
    <div class="stat-card" style="margin-bottom:10px;">
      <div class="stat-row"><span>Queued Files</span><strong>${state.files.length}</strong></div>
      <div class="stat-row"><span>Mode</span><strong>${modeLabel}</strong></div>
    </div>
    ${
      hasPdf
        ? `
      <div class="field-group" style="margin-bottom:12px;">
        <label>Image Export Format</label>
        <div class="preset-row">
          <button class="chip-btn ${state.convertOutFormat === "jpg" ? "active" : ""}" data-cfmt="jpg" type="button">JPG (Smaller)</button>
          <button class="chip-btn ${state.convertOutFormat === "png" ? "active" : ""}" data-cfmt="png" type="button">PNG (Lossless)</button>
        </div>
      </div>
    `
        : ""
    }
    <button class="btn-primary" id="runConvertBtn" type="button" ${state.files.length ? "" : "disabled"}>Convert &amp; Download</button>
    <button class="btn-secondary" id="abortConvertBtn" style="margin-top:8px;" type="button">Stop Running Job</button>
  `;

  inspectorBody.querySelectorAll("[data-cfmt]").forEach((b) => {
    b.addEventListener("click", () => {
      state.convertOutFormat = b.dataset.cfmt;
      renderConvert();
    });
  });
  document.getElementById("abortConvertBtn")?.addEventListener("click", () => {
    state.cancelRequested = true;
    setStatus("Cancellation requested.");
  });

  if (!state.files.length) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Convert <strong>PDF &rarr; JPG/PNG pages</strong>, <strong>multiple Photos &rarr; PDF</strong>, or <strong>TXT / MD / CSV &rarr; clean A4 PDF</strong> locally.</p>`;
    return;
  }

  workspaceStage.innerHTML = `
    <div class="stat-card">
      ${state.files.map((f) => `<div class="stat-row"><span>${escapeHtml(f.name)}</span><strong>${fmtSize(f.bytes.length)}</strong></div>`).join("")}
    </div>
  `;

  document
    .getElementById("runConvertBtn")
    ?.addEventListener("click", async () => {
      state.cancelRequested = false;
      if (hasPdf) {
        const pdfFile = state.files.find(
          (f) =>
            f.type === "application/pdf" ||
            f.name.toLowerCase().endsWith(".pdf"),
        );
        const pdfDoc = await getSharedPdfDoc(pdfFile);
        const scale = state.lowRam ? 1.15 : 1.6;
        const mime =
          state.convertOutFormat === "png" ? "image/png" : "image/jpeg";
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          if (state.cancelRequested) {
            setStatus("Stopped conversion.");
            return;
          }
          setStatus(`Rendering page ${p} of ${pdfDoc.numPages}...`);
          const pg = await pdfDoc.getPage(p);
          const vp = pg.getViewport({ scale });
          const c = document.createElement("canvas");
          c.width = vp.width;
          c.height = vp.height;
          await pg.render({ canvasContext: c.getContext("2d"), viewport: vp })
            .promise;
          const imgBytes = await canvasToBlobBytes(c, mime, 0.9);
          freeCanvas(c);
          triggerDownload(
            imgBytes,
            `${pdfFile.name.replace(/\.pdf$/i, "")}_p${p}.${state.convertOutFormat}`,
            mime,
            pdfDoc.numPages > 1,
          );
          await yieldUi();
        }
        setStatus(
          `Exported ${pdfDoc.numPages} ${state.convertOutFormat.toUpperCase()} page(s).`,
        );
      } else if (hasImgs) {
        await ensurePdfLib();
        const outDoc = await PDFDocument.create();
        for (const f of state.files) {
          if (!f.type.startsWith("image/")) continue;
          const url = URL.createObjectURL(
            new Blob([f.bytes], { type: f.type }),
          );
          const img = new Image();
          await new Promise((r) => {
            img.onload = r;
            img.src = url;
          });
          const c = document.createElement("canvas");
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          c.getContext("2d").drawImage(img, 0, 0);
          URL.revokeObjectURL(url);
          const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.9);
          freeCanvas(c);
          const emb = await outDoc.embedJpg(jpg);
          const pg = outDoc.addPage([emb.width, emb.height]);
          pg.drawImage(emb, {
            x: 0,
            y: 0,
            width: emb.width,
            height: emb.height,
          });
          await yieldUi();
        }
        const saved = await outDoc.save();
        triggerDownload(saved, "pannavic_images_to_pdf.pdf");
        setStatus(`Converted photos into ${fmtSize(saved.length)} PDF.`);
      } else {
        setStatus(`Converting ${first.name} to PDF locally...`);
        const saved = await convertOfficeFileToPdf(first);
        triggerDownload(saved, first.name.replace(/\.[^.]+$/, "") + ".pdf");
        setStatus(`Converted ${first.name} to PDF (${fmtSize(saved.length)}).`);
      }
    });
}

// ---------------- 1. Target-KB Compression ----------------
async function renderCompress() {
  const f = state.files[0];
  inspectorBody.innerHTML = `
    <div class="field-group">
      <label>Quick Target Presets</label>
      <div class="preset-row">
        ${[200, 500, 1024]
          .map(
            (kb) => `
          <button class="chip-btn ${state.targetKb === kb ? "active" : ""}" data-kb="${kb}" type="button">
            ${kb >= 1024 ? "1 MB" : `&lt; ${kb} KB`}
          </button>`,
          )
          .join("")}
      </div>
    </div>
    <div class="field-group" style="margin-top:12px;">
      <label for="customKbInput">Custom Max Size (KB)</label>
      <input id="customKbInput" type="number" min="40" max="15000" value="${state.targetKb}" />
    </div>
    <div class="stat-card" style="margin:12px 0;">
      <div class="stat-row"><span>Loaded File</span><strong>${f ? escapeHtml(f.name) : "None"}</strong></div>
      <div class="stat-row"><span>Original Size</span><strong>${f ? fmtSize(f.bytes.length) : "—"}</strong></div>
    </div>
    <button class="btn-primary" id="runCompressBtn" type="button" ${f ? "" : "disabled"}>Compress &amp; Download</button>
  `;

  inspectorBody.querySelectorAll("[data-kb]").forEach((b) => {
    b.addEventListener("click", () => {
      state.targetKb = Number(b.dataset.kb);
      renderCompress();
    });
  });
  document.getElementById("customKbInput")?.addEventListener("input", (e) => {
    state.targetKb = Math.max(40, Number(e.target.value) || 200);
  });

  if (!f) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Drop a PDF or photo above to compress cleanly under <strong>${state.targetKb} KB</strong> without uploading.</p>`;
    return;
  }

  const isPdf =
    f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");
  workspaceStage.innerHTML = `<div class="preview-box"><div class="preview-label"><span>Source Preview</span><span>${fmtSize(f.bytes.length)}</span></div><div id="compPreviewHost">Rendering preview...</div></div>`;
  const host = document.getElementById("compPreviewHost");

  if (isPdf) {
    let pdfDoc;
    try {
      pdfDoc = await getSharedPdfDoc(f);
    } catch (err) {
      workspaceStage.innerHTML = `
        <div class="stat-card">
          <strong>${err?.isCancelled ? "Password required to open this locked PDF." : "Unable to open this PDF."}</strong>
          <button class="btn-primary" id="retryUnlockReaderBtn" type="button" style="width:auto;justify-self:start;padding:9px 16px;">Enter Password to Open</button>
        </div>`;
      document
        .getElementById("retryUnlockReaderBtn")
        ?.addEventListener("click", () => renderReader());
      setStatus(
        err?.isCancelled
          ? "Locked PDF waiting for password."
          : "Unable to decode PDF.",
      );
      return;
    }
    const p1 = await pdfDoc.getPage(1);
    const vp = p1.getViewport({ scale: 0.65 });
    const c = document.createElement("canvas");
    c.width = vp.width;
    c.height = vp.height;
    await p1.render({ canvasContext: c.getContext("2d"), viewport: vp })
      .promise;
    host.innerHTML = "";
    host.appendChild(c);
  } else {
    const img = document.createElement("img");
    img.src = trackBlobUrl(
      URL.createObjectURL(
        new Blob([f.bytes], { type: f.type || "image/jpeg" }),
      ),
    );
    host.innerHTML = "";
    host.appendChild(img);
  }

  document
    .getElementById("runCompressBtn")
    ?.addEventListener("click", async () => {
      state.cancelRequested = false;
      const targetBytes = state.targetKb * 1024;
      setStatus(`Running offline binary search under ${state.targetKb} KB...`);

      if (!isPdf) {
        const url = URL.createObjectURL(new Blob([f.bytes], { type: f.type }));
        const img = new Image();
        await new Promise((res) => {
          img.onload = res;
          img.src = url;
        });
        const scales = [1.0, 0.85, 0.7, 0.55, 0.4];
        let best = f.bytes;
        for (const sc of scales) {
          const c = document.createElement("canvas");
          c.width = Math.max(200, Math.round(img.naturalWidth * sc));
          c.height = Math.max(200, Math.round(img.naturalHeight * sc));
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          let lo = 0.2,
            hi = 0.92;
          for (let step = 0; step < 5; step++) {
            const mid = (lo + hi) / 2;
            const out = await canvasToBlobBytes(c, "image/jpeg", mid);
            if (out.length <= targetBytes) {
              best = out;
              lo = mid;
            } else hi = mid;
          }
          freeCanvas(c);
          if (best.length <= targetBytes) break;
          await yieldUi();
        }
        URL.revokeObjectURL(url);
        triggerDownload(
          best,
          f.name.replace(/\.[^.]+$/, "") + "_compressed.jpg",
          "image/jpeg",
        );
        setStatus(
          `Saved ${fmtSize(best.length)} (from ${fmtSize(f.bytes.length)}).`,
        );
        return;
      }

      const srcDoc = await getSharedPdfDoc(f);
      await ensurePdfLib();
      const scales = state.lowRam ? [1.0, 0.78, 0.58] : [1.3, 1.0, 0.78, 0.58];
      let bestPdf = null;

      outer: for (const sc of scales) {
        for (const q of [0.8, 0.62, 0.45, 0.32]) {
          const outDoc = await PDFDocument.create();
          for (let p = 1; p <= srcDoc.numPages; p++) {
            if (state.cancelRequested) return;
            setStatus(
              `Compressing (scale ${sc}, q=${Math.round(q * 100)}%) page ${p}/${srcDoc.numPages}...`,
            );
            const page = await srcDoc.getPage(p);
            const vp = page.getViewport({ scale: sc });
            const c = document.createElement("canvas");
            c.width = vp.width;
            c.height = vp.height;
            await page.render({
              canvasContext: c.getContext("2d"),
              viewport: vp,
            }).promise;
            const jpgBytes = await canvasToBlobBytes(c, "image/jpeg", q);
            freeCanvas(c);
            const embedded = await outDoc.embedJpg(jpgBytes);
            const baseVp = page.getViewport({ scale: 1 });
            const newP = outDoc.addPage([baseVp.width, baseVp.height]);
            newP.drawImage(embedded, {
              x: 0,
              y: 0,
              width: newP.getWidth(),
              height: newP.getHeight(),
            });
            await yieldUi();
          }
          const saved = await outDoc.save();
          if (!bestPdf || saved.length < bestPdf.length) bestPdf = saved;
          if (saved.length <= targetBytes) {
            bestPdf = saved;
            break outer;
          }
        }
      }
      triggerDownload(
        bestPdf,
        f.name.replace(/\.pdf$/i, "") + `_under${state.targetKb}kb.pdf`,
      );
      setStatus(
        `Exported ${fmtSize(bestPdf.length)} (was ${fmtSize(f.bytes.length)}).`,
      );
    });
}

// ---------------- 2. Print-Saver Filter ----------------
async function renderPrintSaver() {
  const f = state.files[0];
  inspectorBody.innerHTML = `
    <div class="field-group">
      <label>Filter Mode</label>
      <div class="preset-row">
        ${[
          ["invert", "Invert Dark"],
          ["eco", "Eco-Grey"],
          ["threshold", "Crisp B&W"],
        ]
          .map(
            ([k, lbl]) => `
          <button class="chip-btn ${state.printMode === k ? "active" : ""}" data-pmode="${k}" type="button">${lbl}</button>
        `,
          )
          .join("")}
      </div>
    </div>
    <div class="stat-card" style="margin:12px 0;">
      <div class="stat-row"><span>Document</span><strong>${f ? escapeHtml(f.name) : "None"}</strong></div>
    </div>
    <button class="btn-primary" id="exportPrintBtn" type="button" ${f ? "" : "disabled"}>Export Print-Ready PDF</button>
  `;
  inspectorBody.querySelectorAll("[data-pmode]").forEach((b) => {
    b.addEventListener("click", () => {
      state.printMode = b.dataset.pmode;
      renderPrintSaver();
    });
  });

  if (!f) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Drop a dark-background PDF to preview side-by-side white conversion &amp; ink savings.</p>`;
    return;
  }

  await ensureWasmCore();
  const pdfDoc = await getSharedPdfDoc(f);
  const p1 = await pdfDoc.getPage(1);
  const vp = p1.getViewport({ scale: 0.72 });
  const cOrig = document.createElement("canvas");
  cOrig.width = vp.width;
  cOrig.height = vp.height;
  const ctxOrig = cOrig.getContext("2d");
  await p1.render({ canvasContext: ctxOrig, viewport: vp }).promise;
  const inkBefore = applyCanvasPrintFilter(
    ctxOrig,
    cOrig.width,
    cOrig.height,
    "measure",
  );

  const cFilt = document.createElement("canvas");
  cFilt.width = vp.width;
  cFilt.height = vp.height;
  const ctxF = cFilt.getContext("2d");
  ctxF.drawImage(cOrig, 0, 0);
  const inkAfter = applyCanvasPrintFilter(
    ctxF,
    cFilt.width,
    cFilt.height,
    state.printMode,
  );
  const savedDelta =
    inkBefore > 0
      ? Math.max(0, Math.round(((inkBefore - inkAfter) / inkBefore) * 100))
      : 0;

  workspaceStage.innerHTML = `
    <div class="split-grid">
      <div class="preview-box"><div class="preview-label"><span>Before (Original P1)</span><span>Ink: ${inkBefore.toFixed(1)}%</span></div></div>
      <div class="preview-box"><div class="preview-label"><span>After (Print-Saver)</span><span>Ink: ${inkAfter.toFixed(1)}% (${savedDelta}% less)</span></div></div>
    </div>
  `;
  const boxes = workspaceStage.querySelectorAll(".preview-box");
  boxes[0].appendChild(cOrig);
  boxes[1].appendChild(cFilt);

  document
    .getElementById("exportPrintBtn")
    ?.addEventListener("click", async () => {
      state.cancelRequested = false;
      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      const sc = state.lowRam ? 1.15 : 1.5;
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        if (state.cancelRequested) return;
        setStatus(`Filtering page ${p} of ${pdfDoc.numPages}...`);
        const page = await pdfDoc.getPage(p);
        const vpFull = page.getViewport({ scale: sc });
        const c = document.createElement("canvas");
        c.width = vpFull.width;
        c.height = vpFull.height;
        const ctx = c.getContext("2d");
        await page.render({ canvasContext: ctx, viewport: vpFull }).promise;
        applyCanvasPrintFilter(ctx, c.width, c.height, state.printMode);
        const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.85);
        freeCanvas(c);
        const embedded = await outDoc.embedJpg(jpg);
        const baseVp = page.getViewport({ scale: 1 });
        const np = outDoc.addPage([baseVp.width, baseVp.height]);
        np.drawImage(embedded, {
          x: 0,
          y: 0,
          width: np.getWidth(),
          height: np.getHeight(),
        });
        await yieldUi();
      }
      const saved = await outDoc.save();
      triggerDownload(saved, f.name.replace(/\.pdf$/i, "") + `_printsaver.pdf`);
      setStatus(`Exported Print-Saver PDF (${fmtSize(saved.length)}).`);
    });
}

// ---------------- 3. 2-Side ID Card -> Single A4 PDF ----------------
function renderIdCard() {
  inspectorBody.innerHTML = `
    <div class="stat-card" style="margin-bottom:12px;">
      <div class="stat-row"><span>Page Layout</span><strong>A4 Portrait (595 &times; 842 pt)</strong></div>
      <div class="stat-row"><span>Front Card</span><strong>${state.idFront ? "Loaded ✓" : "Missing"}</strong></div>
      <div class="stat-row"><span>Back Card</span><strong>${state.idBack ? "Loaded ✓" : "Missing"}</strong></div>
    </div>
    <button class="btn-primary" id="exportIdA4Btn" type="button" ${state.idFront || state.idBack ? "" : "disabled"}>Generate A4 ID Card PDF</button>
  `;

  workspaceStage.innerHTML = `
    <div class="id-slots">
      <label class="id-slot" for="idFrontInput">
        <input class="hidden-input" id="idFrontInput" type="file" accept="image/*" />
        <strong>1. Front of ID Card</strong>
        <span style="font-size:12px;color:var(--muted);">Drag &amp; drop image or tap to upload</span>
        ${state.idFront ? `<img src="${state.idFront.url}" alt="ID Front" />` : ""}
      </label>
      <label class="id-slot" for="idBackInput">
        <input class="hidden-input" id="idBackInput" type="file" accept="image/*" />
        <strong>2. Back of ID Card</strong>
        <span style="font-size:12px;color:var(--muted);">Drag &amp; drop image or tap to upload</span>
        ${state.idBack ? `<img src="${state.idBack.url}" alt="ID Back" />` : ""}
      </label>
    </div>
  `;

  const slotF = document.querySelector('label[for="idFrontInput"]');
  const slotB = document.querySelector('label[for="idBackInput"]');
  document
    .getElementById("idFrontInput")
    ?.addEventListener("change", async (e) => {
      const f = e.target.files?.[0];
      if (f) {
        state.idFront = await fileToImage(f);
        renderIdCard();
      }
    });
  document
    .getElementById("idBackInput")
    ?.addEventListener("change", async (e) => {
      const f = e.target.files?.[0];
      if (f) {
        state.idBack = await fileToImage(f);
        renderIdCard();
      }
    });
  bindSlotDrop(slotF, async (files) => {
    if (files[0]?.type?.startsWith("image/")) {
      state.idFront = await fileToImage(files[0]);
      renderIdCard();
    }
  });
  bindSlotDrop(slotB, async (files) => {
    if (files[0]?.type?.startsWith("image/")) {
      state.idBack = await fileToImage(files[0]);
      renderIdCard();
    }
  });

  document
    .getElementById("exportIdA4Btn")
    ?.addEventListener("click", async () => {
      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      const page = outDoc.addPage([595, 842]);
      const cardW = 285,
        cardH = 180;
      const centerX = (595 - cardW) / 2;

      async function drawSlot(obj, yPos) {
        if (!obj) return;
        const c = document.createElement("canvas");
        c.width = 1140;
        c.height = 720;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, c.width, c.height);
        const scale = Math.min(
          c.width / obj.img.naturalWidth,
          c.height / obj.img.naturalHeight,
        );
        const dw = obj.img.naturalWidth * scale;
        const dh = obj.img.naturalHeight * scale;
        ctx.drawImage(obj.img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
        const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.9);
        freeCanvas(c);
        const emb = await outDoc.embedJpg(jpg);
        page.drawImage(emb, {
          x: centerX,
          y: yPos,
          width: cardW,
          height: cardH,
        });
      }

      await drawSlot(state.idFront, 490);
      await drawSlot(state.idBack, 230);
      const saved = await outDoc.save();
      triggerDownload(saved, "pannavic_id_card_A4.pdf");
      setStatus("Downloaded A4 2-Side ID Card PDF.");
    });
}

// ---------------- 4. True Pixel-Flattened Redaction + Stamp ----------------
async function renderRedact() {
  const f = state.files[0];
  const pdfDoc = state.redactPdfDoc;
  const totalPages = pdfDoc ? pdfDoc.numPages : 0;

  inspectorBody.innerHTML = `
    <div class="field-group">
      <label>Page Navigation</label>
      <div class="preset-row">
        <button class="chip-btn" id="redPrev" type="button" ${state.redactPage <= 1 ? "disabled" : ""}>&larr; Prev</button>
        <span style="padding:6px 8px;font-weight:700;font-size:13px;">${totalPages ? `Page ${state.redactPage} / ${totalPages}` : "—"}</span>
        <button class="chip-btn" id="redNext" type="button" ${state.redactPage >= totalPages ? "disabled" : ""}>Next &rarr;</button>
      </div>
    </div>
    <div class="field-group" style="margin-top:10px;">
      <label for="stampInput">Optional Corner Stamp (All Pages)</label>
      <input id="stampInput" type="text" placeholder="e.g. CONFIDENTIAL" value="${escapeHtml(state.redactStampText)}" />
    </div>
    <div class="preset-row" style="margin:10px 0;">
      <button class="btn-secondary" id="undoRectBtn" type="button" ${pdfDoc ? "" : "disabled"}>Undo Last Box</button>
    </div>
    <button class="btn-primary" id="exportRedactBtn" type="button" ${pdfDoc ? "" : "disabled"}>Flatten &amp; Export Redacted PDF</button>
  `;

  document.getElementById("stampInput")?.addEventListener("input", (e) => {
    state.redactStampText = e.target.value;
  });
  document.getElementById("redPrev")?.addEventListener("click", () => {
    state.redactPage--;
    renderRedact();
  });
  document.getElementById("redNext")?.addEventListener("click", () => {
    state.redactPage++;
    renderRedact();
  });
  document.getElementById("undoRectBtn")?.addEventListener("click", () => {
    const list = state.redactRects[state.redactPage];
    if (list?.length) list.pop();
    renderRedact();
  });

  if (!pdfDoc) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Drop a PDF above, then drag black boxes directly over sensitive data using mouse, touch, or Apple Pencil.</p>`;
    return;
  }

  const page = await pdfDoc.getPage(state.redactPage);
  const vp = page.getViewport({ scale: 1.2 });
  const c = document.createElement("canvas");
  c.width = vp.width;
  c.height = vp.height;
  const ctx = c.getContext("2d");

  const baseCanvas = document.createElement("canvas");
  baseCanvas.width = c.width;
  baseCanvas.height = c.height;
  await page.render({
    canvasContext: baseCanvas.getContext("2d"),
    viewport: vp,
  }).promise;

  function redraw(activeRect = null) {
    ctx.drawImage(baseCanvas, 0, 0);
    ctx.fillStyle = "#000000";
    for (const r of state.redactRects[state.redactPage] || []) {
      ctx.fillRect(
        r.x * c.width,
        r.y * c.height,
        r.w * c.width,
        r.h * c.height,
      );
    }
    if (activeRect) {
      ctx.fillStyle = "rgba(0,0,0,0.72)";
      ctx.fillRect(
        activeRect.x * c.width,
        activeRect.y * c.height,
        activeRect.w * c.width,
        activeRect.h * c.height,
      );
    }
  }
  redraw();

  workspaceStage.innerHTML = `<div style="text-align:center;"><div class="interactive-canvas-wrap" id="redactWrap"></div></div>`;
  document.getElementById("redactWrap").appendChild(c);

  let dragStart = null;
  function getNorm(ev) {
    const bounds = c.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (ev.clientX - bounds.left) / bounds.width)),
      y: Math.max(0, Math.min(1, (ev.clientY - bounds.top) / bounds.height)),
    };
  }
  c.addEventListener("pointerdown", (e) => {
    c.setPointerCapture(e.pointerId);
    dragStart = getNorm(e);
  });
  c.addEventListener("pointermove", (e) => {
    if (!dragStart) return;
    const cur = getNorm(e);
    redraw({
      x: Math.min(dragStart.x, cur.x),
      y: Math.min(dragStart.y, cur.y),
      w: Math.abs(cur.x - dragStart.x),
      h: Math.abs(cur.y - dragStart.y),
    });
  });
  c.addEventListener("pointerup", (e) => {
    if (!dragStart) return;
    const cur = getNorm(e);
    const rect = {
      x: Math.min(dragStart.x, cur.x),
      y: Math.min(dragStart.y, cur.y),
      w: Math.abs(cur.x - dragStart.x),
      h: Math.abs(cur.y - dragStart.y),
    };
    dragStart = null;
    if (rect.w > 0.01 && rect.h > 0.01) {
      state.redactRects[state.redactPage] =
        state.redactRects[state.redactPage] || [];
      state.redactRects[state.redactPage].push(rect);
    }
    redraw();
  });

  document
    .getElementById("exportRedactBtn")
    ?.addEventListener("click", async () => {
      state.cancelRequested = false;
      await ensurePdfLib();
      await ensureWasmCore();
      const outDoc = await PDFDocument.create();
      const sc = state.lowRam ? 1.15 : 1.55;
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        if (state.cancelRequested) return;
        setStatus(`Flattening redacted page ${p} / ${pdfDoc.numPages}...`);
        const pg = await pdfDoc.getPage(p);
        const vpFull = pg.getViewport({ scale: sc });
        const pc = document.createElement("canvas");
        pc.width = vpFull.width;
        pc.height = vpFull.height;
        const pctx = pc.getContext("2d");
        await pg.render({ canvasContext: pctx, viewport: vpFull }).promise;
        const pageBoxes = state.redactRects[p] || [];
        if (pageBoxes.length && wasmCore) {
          const imgD = pctx.getImageData(0, 0, pc.width, pc.height);
          for (const r of pageBoxes) {
            wasmCore.redactRect(
              imgD.data,
              pc.width,
              pc.height,
              Math.max(0, Math.floor(r.x * pc.width)),
              Math.max(0, Math.floor(r.y * pc.height)),
              Math.ceil(r.w * pc.width),
              Math.ceil(r.h * pc.height),
            );
          }
          pctx.putImageData(imgD, 0, 0);
        } else {
          pctx.fillStyle = "#000000";
          for (const r of pageBoxes) {
            pctx.fillRect(
              r.x * pc.width,
              r.y * pc.height,
              r.w * pc.width,
              r.h * pc.height,
            );
          }
        }
        if (state.redactStampText.trim()) {
          pctx.font = `bold ${Math.round(pc.width * 0.025)}px sans-serif`;
          pctx.fillStyle = "rgba(220, 38, 38, 0.78)";
          pctx.fillText(state.redactStampText.trim(), 28, 36);
        }
        const jpg = await canvasToBlobBytes(pc, "image/jpeg", 0.88);
        freeCanvas(pc);
        const emb = await outDoc.embedJpg(jpg);
        const baseVp = pg.getViewport({ scale: 1 });
        const np = outDoc.addPage([baseVp.width, baseVp.height]);
        np.drawImage(emb, {
          x: 0,
          y: 0,
          width: np.getWidth(),
          height: np.getHeight(),
        });
        await yieldUi();
      }
      const saved = await outDoc.save();
      triggerDownload(saved, f.name.replace(/\.pdf$/i, "") + "_redacted.pdf");
      setStatus("Exported pixel-flattened redacted PDF.");
    });
}

// ---------------- 5. Mixed Merge, Split & Rotate ----------------
function renderOrganize() {
  inspectorBody.innerHTML = `
    <div class="stat-card" style="margin-bottom:12px;">
      <div class="stat-row"><span>Total Pages Queued</span><strong>${state.orgPages.length}</strong></div>
      <div class="stat-row"><span>Reorder</span><strong>Drag, Arrows, or Click #</strong></div>
    </div>
    <button class="btn-primary" id="exportMergedBtn" type="button" ${state.orgPages.length ? "" : "disabled"}>Build &amp; Download PDF</button>
    ${state.orgPages.length > 1 ? `<button class="btn-secondary" id="reversePagesBtn" type="button" style="width:100%;margin-top:8px;">Reverse Page Order</button>` : ""}
  `;

  if (!state.orgPages.length) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Drop multiple PDFs or images together above. Drag cards, click a page number, rotate, or remove pages before merging.</p>`;
    return;
  }

  workspaceStage.innerHTML = `
    <div class="page-grid" id="orgPageGrid">
      ${state.orgPages
        .map(
          (pg, idx) => `
        <div class="page-card" draggable="true" data-card-idx="${idx}" title="Drag to reorder or click #${idx + 1} to jump">
          <button class="page-pos-badge" type="button" data-pos-idx="${idx}" title="Click to change page position">#${idx + 1}</button>
          <img src="${pg.thumbUrl}" draggable="false" style="transform:rotate(${pg.rotate}deg);" alt="${escapeHtml(pg.label)}" />
          <span style="font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${escapeHtml(pg.label)}</span>
          <div class="page-card-actions">
            <button class="mini-btn" data-act="left" data-idx="${idx}" type="button" title="Move Earlier">&larr;</button>
            <button class="mini-btn" data-act="rot" data-idx="${idx}" type="button" title="Rotate 90&deg;">&olarr;</button>
            <button class="mini-btn" data-act="right" data-idx="${idx}" type="button" title="Move Later">&rarr;</button>
            <button class="mini-btn danger" data-act="del" data-idx="${idx}" type="button" title="Remove Page">&times;</button>
          </div>
        </div>
      `,
        )
        .join("")}
    </div>
  `;

  const movePage = (from, to) => {
    if (
      from === to ||
      from < 0 ||
      to < 0 ||
      from >= state.orgPages.length ||
      to >= state.orgPages.length
    )
      return;
    const [item] = state.orgPages.splice(from, 1);
    state.orgPages.splice(to, 0, item);
    renderOrganize();
  };

  // Drag & drop reordering across the grid (up, down, left, right)
  let dragFromIdx = -1;
  workspaceStage.querySelectorAll(".page-card").forEach((card) => {
    card.addEventListener("dragstart", (e) => {
      dragFromIdx = Number(card.dataset.cardIdx);
      card.classList.add("is-dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(dragFromIdx));
      }
    });
    card.addEventListener("dragend", () => {
      dragFromIdx = -1;
      workspaceStage
        .querySelectorAll(".page-card")
        .forEach((c) => c.classList.remove("is-dragging", "drag-target"));
    });
    card.addEventListener("dragover", (e) => {
      if (dragFromIdx < 0) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
      if (Number(card.dataset.cardIdx) !== dragFromIdx)
        card.classList.add("drag-target");
    });
    card.addEventListener("dragleave", () =>
      card.classList.remove("drag-target"),
    );
    card.addEventListener("drop", (e) => {
      if (dragFromIdx < 0) return;
      e.preventDefault();
      e.stopPropagation();
      const toIdx = Number(card.dataset.cardIdx);
      const fromIdx = dragFromIdx;
      dragFromIdx = -1;
      movePage(fromIdx, toIdx);
    });
  });

  // Click top-left #N badge to type a new position number directly
  workspaceStage.querySelectorAll(".page-pos-badge").forEach((badge) => {
    badge.addEventListener("click", (e) => {
      e.stopPropagation();
      const fromIdx = Number(badge.dataset.posIdx);
      const input = document.createElement("input");
      input.type = "number";
      input.min = "1";
      input.max = String(state.orgPages.length);
      input.value = String(fromIdx + 1);
      input.className = "page-pos-input";
      badge.replaceWith(input);
      input.focus();
      input.select();

      let done = false;
      const commit = (apply) => {
        if (done) return;
        done = true;
        if (apply) {
          const target =
            Math.max(
              1,
              Math.min(
                state.orgPages.length,
                parseInt(input.value, 10) || fromIdx + 1,
              ),
            ) - 1;
          if (target !== fromIdx) {
            movePage(fromIdx, target);
            return;
          }
        }
        renderOrganize();
      };
      input.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          commit(true);
        } else if (ev.key === "Escape") {
          ev.preventDefault();
          commit(false);
        }
      });
      input.addEventListener("blur", () => commit(true));
    });
  });

  workspaceStage.querySelectorAll("[data-act]").forEach((b) => {
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const i = Number(b.dataset.idx);
      const act = b.dataset.act;
      if (act === "rot")
        state.orgPages[i].rotate = (state.orgPages[i].rotate + 90) % 360;
      else if (act === "del") state.orgPages.splice(i, 1);
      else if (act === "left" && i > 0)
        [state.orgPages[i - 1], state.orgPages[i]] = [
          state.orgPages[i],
          state.orgPages[i - 1],
        ];
      else if (act === "right" && i < state.orgPages.length - 1)
        [state.orgPages[i + 1], state.orgPages[i]] = [
          state.orgPages[i],
          state.orgPages[i + 1],
        ];
      renderOrganize();
    });
  });

  document.getElementById("reversePagesBtn")?.addEventListener("click", () => {
    state.orgPages.reverse();
    renderOrganize();
  });

  document
    .getElementById("exportMergedBtn")
    ?.addEventListener("click", async () => {
      setStatus("Assembling merged PDF locally...");
      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      const loadedPdfDocs = {};

      for (const pg of state.orgPages) {
        const srcFile = state.files[pg.fileIdx];
        if (pg.kind === "pdf") {
          if (!loadedPdfDocs[pg.fileIdx]) {
            try {
              loadedPdfDocs[pg.fileIdx] = {
                kind: "lib",
                doc: await PDFDocument.load(srcFile.bytes),
              };
            } catch {
              loadedPdfDocs[pg.fileIdx] = {
                kind: "js",
                doc: await openPdfDocSmart(srcFile),
              };
            }
          }
          const entry = loadedPdfDocs[pg.fileIdx];
          if (entry.kind === "lib") {
            const [copied] = await outDoc.copyPages(entry.doc, [pg.pageIdx]);
            if (pg.rotate)
              copied.setRotation(
                degrees((copied.getRotation().angle + pg.rotate) % 360),
              );
            outDoc.addPage(copied);
          } else {
            const pdfPg = await entry.doc.getPage(pg.pageIdx + 1);
            const vp = pdfPg.getViewport({ scale: state.lowRam ? 1.2 : 1.5 });
            const c = document.createElement("canvas");
            c.width = vp.width;
            c.height = vp.height;
            await pdfPg.render({
              canvasContext: c.getContext("2d"),
              viewport: vp,
            }).promise;
            const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.9);
            freeCanvas(c);
            const emb = await outDoc.embedJpg(jpg);
            const baseVp = pdfPg.getViewport({ scale: 1 });
            const np = outDoc.addPage([baseVp.width, baseVp.height]);
            np.drawImage(emb, {
              x: 0,
              y: 0,
              width: np.getWidth(),
              height: np.getHeight(),
            });
            if (pg.rotate) np.setRotation(degrees(pg.rotate));
          }
        } else {
          const imgEl = new Image();
          imgEl.src = pg.thumbUrl;
          await new Promise((r) => {
            imgEl.onload = r;
          });
          const c = document.createElement("canvas");
          c.width = imgEl.naturalWidth;
          c.height = imgEl.naturalHeight;
          c.getContext("2d").drawImage(imgEl, 0, 0);
          const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.9);
          freeCanvas(c);
          const emb = await outDoc.embedJpg(jpg);
          const np = outDoc.addPage([emb.width, emb.height]);
          np.drawImage(emb, {
            x: 0,
            y: 0,
            width: emb.width,
            height: emb.height,
          });
          if (pg.rotate) np.setRotation(degrees(pg.rotate));
        }
        await yieldUi();
      }
      const saved = await outDoc.save();
      triggerDownload(saved, "pannavic_merged.pdf");
      setStatus(
        `Exported merged PDF (${state.orgPages.length} pages, ${fmtSize(saved.length)}).`,
      );
    });
}

// ---------------- 6. Side-by-Side PDF Visual Compare ----------------
async function loadCompareFile(slot, f) {
  if (!f) return;
  const b = new Uint8Array(await f.arrayBuffer());
  try {
    assertSafeDocumentBytes(b, f.name);
  } catch (err) {
    setStatus(err.message);
    return;
  }
  try {
    const doc = await openPdfDocSmart({ name: f.name, bytes: b, type: f.type });
    if (slot === "A") {
      if (state.compareA?.doc) {
        try {
          state.compareA.doc.destroy();
        } catch {}
      }
      state.compareA = { name: f.name, doc };
    } else {
      if (state.compareB?.doc) {
        try {
          state.compareB.doc.destroy();
        } catch {}
      }
      state.compareB = { name: f.name, doc };
    }
    state.comparePage = 1;
    renderCompare();
  } catch (err) {
    setStatus(
      err?.isCancelled
        ? `Locked PDF "${f.name}" requires password.`
        : "Unable to load comparison PDF.",
    );
  }
}

async function renderCompare() {
  const maxP = Math.max(
    state.compareA?.doc?.numPages || 1,
    state.compareB?.doc?.numPages || 1,
  );
  inspectorBody.innerHTML = `
    <div class="field-group">
      <label>Page Sync</label>
      <div class="preset-row">
        <button class="chip-btn" id="cmpPrev" type="button" ${state.comparePage <= 1 ? "disabled" : ""}>&larr; Prev</button>
        <span style="padding:6px 8px;font-weight:700;font-size:13px;">Page ${state.comparePage} / ${maxP}</span>
        <button class="chip-btn" id="cmpNext" type="button" ${state.comparePage >= maxP ? "disabled" : ""}>Next &rarr;</button>
      </div>
    </div>
    <div class="field-group" style="margin-top:12px;">
      <button class="chip-btn ${state.compareShowDiff ? "active" : ""}" id="toggleDiffBtn" type="button">
        Highlight Pixel Differences: ${state.compareShowDiff ? "ON" : "OFF"}
      </button>
    </div>
  `;
  document.getElementById("cmpPrev")?.addEventListener("click", () => {
    state.comparePage--;
    renderCompare();
  });
  document.getElementById("cmpNext")?.addEventListener("click", () => {
    state.comparePage++;
    renderCompare();
  });
  document.getElementById("toggleDiffBtn")?.addEventListener("click", () => {
    state.compareShowDiff = !state.compareShowDiff;
    renderCompare();
  });

  workspaceStage.innerHTML = `
    <div class="id-slots" style="margin-bottom:14px;">
      <label class="id-slot" for="cmpInputA">
        <input class="hidden-input" id="cmpInputA" type="file" accept=".pdf" />
        <strong>Document A (Original)</strong>
        <span style="font-size:12px;color:var(--muted);">${state.compareA ? escapeHtml(state.compareA.name) : "Drag &amp; drop or tap to choose PDF A"}</span>
      </label>
      <label class="id-slot" for="cmpInputB">
        <input class="hidden-input" id="cmpInputB" type="file" accept=".pdf" />
        <strong>Document B (Revised)</strong>
        <span style="font-size:12px;color:var(--muted);">${state.compareB ? escapeHtml(state.compareB.name) : "Drag &amp; drop or tap to choose PDF B"}</span>
      </label>
    </div>
    <div class="split-grid" id="compareViews"></div>
  `;

  document.getElementById("cmpInputA")?.addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) loadCompareFile("A", f);
  });
  document.getElementById("cmpInputB")?.addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) loadCompareFile("B", f);
  });
  bindSlotDrop(document.querySelector('label[for="cmpInputA"]'), (files) => {
    if (files[0]) loadCompareFile("A", files[0]);
  });
  bindSlotDrop(document.querySelector('label[for="cmpInputB"]'), (files) => {
    if (files[0]) loadCompareFile("B", files[0]);
  });

  if (state.compareA && state.compareB) {
    const views = document.getElementById("compareViews");
    async function renderCmpCanvas(docObj) {
      const pNum = Math.min(state.comparePage, docObj.numPages);
      const pg = await docObj.getPage(pNum);
      const vp = pg.getViewport({ scale: 0.72 });
      const c = document.createElement("canvas");
      c.width = vp.width;
      c.height = vp.height;
      await pg.render({ canvasContext: c.getContext("2d"), viewport: vp })
        .promise;
      return c;
    }
    const cA = await renderCmpCanvas(state.compareA.doc);
    const cB = await renderCmpCanvas(state.compareB.doc);

    if (state.compareShowDiff) {
      await ensureWasmCore();
      const w = Math.min(cA.width, cB.width),
        h = Math.min(cA.height, cB.height);
      const dA = cA.getContext("2d").getImageData(0, 0, w, h).data;
      const ctxB = cB.getContext("2d");
      const imgB = ctxB.getImageData(0, 0, w, h);
      const dB = imgB.data;
      let diffPixels = 0;
      if (wasmCore) {
        diffPixels = wasmCore.compareRgba(dA, dB, w * h, 55);
      } else {
        for (let i = 0; i < dB.length; i += 4) {
          const delta =
            Math.abs(dA[i] - dB[i]) +
            Math.abs(dA[i + 1] - dB[i + 1]) +
            Math.abs(dA[i + 2] - dB[i + 2]);
          if (delta > 55) {
            diffPixels++;
            dB[i] = 239;
            dB[i + 1] = 68;
            dB[i + 2] = 68;
          }
        }
      }
      ctxB.putImageData(imgB, 0, 0);
      setStatus(
        `Highlighted ${diffPixels.toLocaleString()} altered pixel(s) on Page ${state.comparePage}.`,
      );
    }

    views.innerHTML = `
      <div class="preview-box"><div class="preview-label"><span>Document A</span><span>P${state.comparePage}</span></div></div>
      <div class="preview-box"><div class="preview-label"><span>Document B (Diff Overlay)</span><span>P${state.comparePage}</span></div></div>
    `;
    const bList = views.querySelectorAll(".preview-box");
    bList[0].appendChild(cA);
    bList[1].appendChild(cB);
  }
}

// ---------------- 7. Standard Password-Protected PDF Lock/Unlock, Metadata Scrub & SHA-256 ----------------
async function renderIntegrity() {
  const f = state.files[0];
  const isPdf =
    f &&
    (f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"));
  const isImg = f && f.type.startsWith("image/");

  let isAlreadyLockedPdf = false;
  if (isPdf && f) {
    try {
      const pj = await ensurePdfJs();
      const probe = await pj.getDocument({
        data: f.bytes.slice(),
        enableXfa: false,
      }).promise;
      try {
        await probe.destroy();
      } catch {}
    } catch (err) {
      if (err?.name === "PasswordException") isAlreadyLockedPdf = true;
    }
  }

  const actionLabel = !f
    ? "Lock PDF with Password"
    : isPdf
      ? isAlreadyLockedPdf
        ? "Unlock PDF -> Download Clean .pdf"
        : "Lock PDF -> Download _locked.pdf"
      : isImg
        ? "Lock Photo inside Password PDF (.pdf)"
        : "Protect in Offline Unlock Page (.html)";

  inspectorBody.innerHTML = `
    <div class="stat-card" style="margin-bottom:10px;">
      <div class="stat-row"><span>Selected File</span><strong>${f ? escapeHtml(f.name) : "None"}</strong></div>
      <div class="stat-row"><span>Status</span><strong>${!f ? "—" : isAlreadyLockedPdf ? "Password Protected" : "Standard File"}</strong></div>
    </div>
    <div class="field-group" style="margin-bottom:10px;">
      <label for="vaultPassInput">${isAlreadyLockedPdf ? "Enter PDF Password to Unlock" : "Set Password (opens in any PDF viewer)"}</label>
      <input id="vaultPassInput" type="password" placeholder="Enter password..." />
    </div>
    <button class="btn-primary" id="pvaultActionBtn" type="button" ${f ? "" : "disabled"}>
      ${actionLabel}
    </button>
    ${
      (isPdf && !isAlreadyLockedPdf) || isImg
        ? `
      <button class="btn-secondary" id="scrubMetaBtn" style="margin-top:8px;" type="button">Strip Metadata &amp; Download Clean</button>
    `
        : ""
    }
  `;

  if (!f) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Drop a <strong>PDF or Photo</strong> to create a standard password-protected <code>.pdf</code> that opens natively on Windows, macOS, Android, and iOS — or verify its SHA-256 and erase hidden metadata tags.</p>`;
    return;
  }

  const sha = await computeSha256Hex(f.bytes);
  let metaHtml = "";
  if (isPdf && !isAlreadyLockedPdf) {
    try {
      await ensurePdfLib();
      const doc = await PDFDocument.load(f.bytes, {
        ignoreEncryption: true,
        updateMetadata: false,
      });
      metaHtml = `
        <div class="stat-card" style="margin-top:12px;">
          <div class="stat-row"><span>PDF Title</span><strong>${escapeHtml(doc.getTitle() || "(empty)")}</strong></div>
          <div class="stat-row"><span>Author</span><strong>${escapeHtml(doc.getAuthor() || "(empty)")}</strong></div>
          <div class="stat-row"><span>Creator Tool</span><strong>${escapeHtml(doc.getCreator() || "(empty)")}</strong></div>
          <div class="stat-row"><span>Producer</span><strong>${escapeHtml(doc.getProducer() || "(empty)")}</strong></div>
        </div>
      `;
    } catch {}
  }

  workspaceStage.innerHTML = `
    <div class="stat-card">
      <div style="font-weight:700;">Local SHA-256 Checksum</div>
      <code style="word-break:break-all;">${sha}</code>
    </div>
    ${metaHtml}
  `;

  document
    .getElementById("pvaultActionBtn")
    ?.addEventListener("click", async () => {
      const pass = document.getElementById("vaultPassInput")?.value || "";
      if (pass.length < 3) {
        setStatus("Enter at least a 3-character password.");
        return;
      }

      if (isPdf && isAlreadyLockedPdf) {
        setStatus("Unlocking PDF cleanly in browser memory...");
        try {
          const pj = await ensurePdfJs();
          await ensurePdfLib();
          const srcDoc = await pj.getDocument({
            data: f.bytes.slice(),
            password: pass,
            enableXfa: false,
          }).promise;
          const outDoc = await PDFDocument.create();
          const sc = state.lowRam ? 1.25 : 1.75;
          for (let p = 1; p <= srcDoc.numPages; p++) {
            const pg = await srcDoc.getPage(p);
            const vp = pg.getViewport({ scale: sc });
            const c = document.createElement("canvas");
            c.width = vp.width;
            c.height = vp.height;
            await pg.render({ canvasContext: c.getContext("2d"), viewport: vp })
              .promise;
            const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.92);
            freeCanvas(c);
            const emb = await outDoc.embedJpg(jpg);
            const baseVp = pg.getViewport({ scale: 1 });
            const np = outDoc.addPage([baseVp.width, baseVp.height]);
            np.drawImage(emb, {
              x: 0,
              y: 0,
              width: np.getWidth(),
              height: np.getHeight(),
            });
            await yieldUi();
          }
          const saved = await outDoc.save();
          triggerDownload(
            saved,
            f.name.replace(/\.pdf$/i, "") + "_unlocked.pdf",
          );
          setStatus("Unlocked PDF saved cleanly (.pdf).");
        } catch {
          setStatus("Incorrect PDF password.");
        }
        return;
      }

      if (isPdf) {
        setStatus("Encrypting PDF with standard password protection...");
        const lockedPdf = await lockPdfWithPassword(f.bytes, pass);
        triggerDownload(
          lockedPdf,
          f.name.replace(/\.pdf$/i, "") + "_locked.pdf",
        );
        setStatus(
          "Saved password-protected .pdf — opens natively in any PDF viewer.",
        );
        return;
      }

      if (isImg) {
        setStatus("Wrapping photo inside a password-protected PDF...");
        await ensurePdfLib();
        const url = URL.createObjectURL(new Blob([f.bytes], { type: f.type }));
        const img = new Image();
        await new Promise((r) => {
          img.onload = r;
          img.src = url;
        });
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        c.getContext("2d").drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.92);
        freeCanvas(c);
        const tmp = await PDFDocument.create();
        const emb = await tmp.embedJpg(jpg);
        const pg = tmp.addPage([emb.width, emb.height]);
        pg.drawImage(emb, { x: 0, y: 0, width: emb.width, height: emb.height });
        const lockedPdf = await lockPdfWithPassword(await tmp.save(), pass);
        triggerDownload(
          lockedPdf,
          f.name.replace(/\.[^.]+$/, "") + "_locked.pdf",
        );
        setStatus("Saved password-protected _locked.pdf.");
        return;
      }

      setStatus("Creating self-opening AES-256 protected HTML page...");
      const htmlStr = await buildSelfOpeningEncryptedHtml(
        f.bytes,
        f.name,
        pass,
      );
      triggerDownload(
        htmlStr,
        `${f.name}_locked.html`,
        "text/html; charset=utf-8",
      );
      setStatus(
        "Downloaded standalone _locked.html — double-click in any browser to unlock.",
      );
    });

  document
    .getElementById("scrubMetaBtn")
    ?.addEventListener("click", async () => {
      if (isPdf) {
        await ensurePdfLib();
        const doc = await PDFDocument.load(f.bytes, {
          ignoreEncryption: true,
          updateMetadata: false,
        });
        delete doc.context.trailerInfo.Info;
        try {
          doc.catalog.delete(PDFName.of("Metadata"));
        } catch {}
        const clean = await doc.save();
        const baseClean = f.name
          .replace(/\.pdf$/i, "")
          .replace(/(_clean)+$/i, "");
        triggerDownload(clean, `${baseClean}_clean.pdf`);
        setStatus(
          "Stripped all PDF metadata tags (zero Producer/Author leaks).",
        );
      } else if (isImg) {
        const img = document.createElement("img");
        const scrubUrl = trackBlobUrl(
          URL.createObjectURL(new Blob([f.bytes], { type: f.type })),
        );
        img.src = scrubUrl;
        await new Promise((r) => {
          img.onload = r;
        });
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        c.getContext("2d").drawImage(img, 0, 0);
        const clean = await canvasToBlobBytes(c, "image/jpeg", 0.94);
        freeCanvas(c);
        triggerDownload(
          clean,
          f.name.replace(/\.[^.]+$/, "") + "_clean.jpg",
          "image/jpeg",
        );
        setStatus("Re-encoded image cleanly (all GPS & camera EXIF stripped).");
      }
    });
}

openHub();
