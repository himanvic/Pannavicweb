const SAMPLE_PDF_BASE64 = "JVBERi0xLjcKJYGBgYEKCjggMCBvYmoKPDwKL0ZpbHRlciAvRmxhdGVEZWNvZGUKL0xlbmd0aCAxNzIyCj4+CnN0cmVhbQp4nL1YTY8jNRC996/oM9IOtqtctiWEtJNJ4ICEgNwQB5jdhUUzQoP4+Pu8KrvTSdqZpPeAoun2OB1Xud6r56p+Gdydi3F0d17/8vjnr4Mb/x1+/Gl047sBk/joVaIbH5+PJnr/6k2vnsP4NIgPRyOH+2/Dh+G74WW43+OX+oG1z79+//TP+78+Pv785v6Pp3dvkiuZs0u5jMGN+w9D4HH/zcES1kucx/3z8EV07HmLj4/ChSm4mDhyCC7sgsPMNjLHGPAUYVTwVMQzhP8f8NsNxy/H/e/D/rNhu5/ccncZrt7ljEuRM/9K4iA5RMmj933X1GW4xj64xCnJLjwkJ16SwLQ8SJGtFP1OYiIs52SDb+GyiOxSsG+yPgsHmQX/B4l4Qp8PZ+4CL/VVBBeKF5CLziFgfDt2IQKoNN9vxS0457KLJUs3ONHLmGKo0QmAhdn3wu818qyXzD0zJSEyFsLRUxcDaRhEDyOgBd8jmkoEkCAo7ODkMpJnZo8i+TIwjbEEREcHWe4ArI8hOg8/YDKdTDjBM2GMZLfHIea7GELmxCWTS4VtXnorSbXzONggnf5uXC4kzuzo7XFYuqHz3FuJJzvf3ZKPIF4kAivH3IHVwa9i8aY+nkpRrxQN4Wz5zHA1O69QdhiTsLncMv2t7PB5AOpJiqYIcvy+5nnALBJkK2wJtktiqYa0sQSM+Gzxu5aEicJ2TRpV8IFHBT+m6+Ar8mS3LvgKWG8lqXYq+JKvgo+tmJ1EXfB1nnsr8WTnFvAhRSUnn1O+BL7UZKPzlLoGPpKARQJRX0sV/Fh5xQwN9ClVmHFVDQX4uO5UR8NmUk0DOioVoLuu6qkQFBYKamMV8A7813KfuMEf8nX4sQ+FBbcu/JiX3kpS7VT4qVyHn6sdlfYe/Jjn3ko82bkFfo+TWM/PFC/BT77CTyvhTznn4j3guQg/NRmnCh+AzMtjUo9YfMd6YJoKbPGsgCJUidKeLIkOR+on5L+LlQBcymmgY4cBKDQUGb31GKDz0l1KqqVKAe9Ofxh7HPBmSW9dDmCeu0vxZOkWEpRUCNVTKJc44OqpTrySAyG57EtBXXaRA67SK2oRxMDXSqYD9jaLO+EbLbM2Oosjn6v+4/8dZONEHpRFGJEKyLQOToWcTC468nBTUSLJKTtFeMR+e0UJx3aSESpUVJ5WkaIQ0fFpTdqKlRwvh/OIqovTmmKUwjlddISoFc+n6bL27E6ZnY8JwPUMeQA3WTLdJYMpKyCThhtIO4CEoAe30v63vzx9fPn7/ZsikomIC/X9yDTv+CAEADvbmUIGv81ZWeHhzfpYIOMy6n0oru80LAFYHEKxmWuVWZfM6NZcyepUO9oCqhk4ZIGLdoiRuRgqz62FyNZCTJp4rJRdHkP4cSlK5vPexocUCSpBobsLZY4PLY5IlHLmlm4gzXJsm9AUNNdsa1OJ5kXMdT2P/ZTENbWxyq5J9q6fqprqWuBZAIP1UPChk7bazYITduk3RtgRNrCiL0pohHBuz4OzzsjdJVWIiSi95ESEQNgABe6RFd0RglBrHuIdGlttayEG1sgWSMTmXCq0+D2d0V/Q2+CofcLDcrSSGlOusZ4twF7CWLoMgbZV701RJjwbiQ8dL/DDDHBTVuj3G7AJqKMkpkbsKU+bwM8JUpmRJgYuufNJ8g3JpIw6w/Vx0Z35VowwcNkpDkAoq4zzPeJetLdclBU3vFfB0kHy7SQESpV7h8Gt7TkjphC+gqK6l99RCV4mndRma7OM5OUeEctqQZ/74oFGfF49mcjxKZYrbAWFuxSi1LVFZd4J14O9KtRCMxZ4FYWrJL2UV/CiFS9TXscLfKyctBdO33+FCZltNlvP8yDqaxlb6YebDqYGfECt6ULoZq3i3rL2uNBe3cyhledU0Ax2bBj8x9Kw7dXraxuIWFDSOtjtmTQWTCYflG92mkyn1PxG7qwyWXDiGkDONYBsYAA5tw4gkFTL8iyX8PHLIriq3cqQQXe9ZQRdRKmZYqrvUU46rUWVvdZ8RuJBg3zXvCE2mT8uyJ3hZqdHc8anozPhE7MYVcj/lsVq63keKEl0tIokEnDCgLOlGzywxKfU6npkMCKDGD3EVi0t3hxfrWhRVXv0/VIuMeVgbjqKp16KTULuW3lIdsDznHIrHfE+i74gDN3kUM5MjnDQzJB7QZEF5sRWbdYCW9+fv01Wf2gOrcpyz6kBdzpCQXWA8PUVKE/Qn45uX+FGEr1Sw6E5zVpuu0u1G7u5LTRpJG/lmWAUpkLzWAEqthbQbZpDvSz9TmXqP/drmwsKZW5kc3RyZWFtCmVuZG9iagoKMTAgMCBvYmoKPDwKL0ZpbHRlciAvRmxhdGVEZWNvZGUKL0xlbmd0aCA4MDQKPj4Kc3RyZWFtCnicrVbJjhs3EL33V/Q5wChkrSRgGLC25JBLEt0MH4IZ24mhgWHDSH4/r9ittqDhZCQgoxFVzW7W8l4t/WVIq6Q6plWObxm/fhzS+M/w9t2YxocBm/hM6/3jC5fxE6tXGo+DZTqTEn7/HD4Mvw5fYDE2VmZYWP8/i/lMOLe3PuBcfGDpx5/fH/9+/+2v+z/u1p+PD3fZmZMmLjJSGg8fBpLx8MtiRxADY/9xeKVJSarsVGirLFlNVIkSGSXsbyWLi1JSwT6rKL8eD5+Gww/D7nByI628IGgYS6vKF/5QzmKqVsqYc9+VxM0VEctOtqZkZNnY1ua43rvazoQ22N9YNbfiQsmh1UOK/dyeSG6mxrizd4TgbAUaE567dHrOC8dCzyUHPFOX69lCgMdBoW4RrmXLcjEz4QSt+hQiI/zTxJY4IRlALYCptvPGGoJE4BGy7W3XoClWnXG9QOoTSGob2vUYLJG7JWisduGjlQA6VQaDnWSCe1rL7B4MI1lsQp6CJ3AJo2DEIc9OwaXs3lx17OHUf3GHEzbtIuQtwvBmY+a8ZUGK+0tWQAtOdcNsPcG1z0NVLkZFEgKlbqoGqy1QVImgGmQftSIsBZVDqKFEe7CDOpKtJtm0yjFcbVSjfp6koQbiNjv120+wteRhSSOVSK1FANNNOg6/n7I4jstcfP00zqTt0NV5nHM0G5XvwtVdh7Ml8crSTZQMACVNiczEqcdPnVoIlnJhwdHScq5Kta8c+6QzO0nQS56W/MvtmfhWsNAhJrBOwrVgeYnkKAJOe/GQAiyTCSy5FSycjjLIkvrK+TtYstRUp0vWgExbm3wOMpZbIeMyQ3YSrs6vSpoxiXI3KEYjkrk+2W5FjDEGo26f0S1ngO0t/iqanD4BzAIwiXou9txc0RsBQwuZcFqEawErhcVNSumnAfrwKFUnxMrNBcmZKN4NqK9czyFrIwkjqjt6ZBk9cmEDlKAluzGPtduQ5VTxp7HA0xS0kPjNPCn3wRXqAWsbGfViSlJ7zfC4jzGzi7edac6iOve29dDRzsfLhmzjqWYtrjZN+/pi3PwLS383AwplbmRzdHJlYW0KZW5kb2JqCgoxMSAwIG9iago8PAovRmlsdGVyIC9GbGF0ZURlY29kZQovVHlwZSAvT2JqU3RtCi9OIDgKL0ZpcnN0IDQ1Ci9MZW5ndGggOTA1Cj4+CnN0cmVhbQp4nLVWUYsbNxB+96/QY/twrDQjaUblOLg72y2UkJAEWhL64NjL4WJ2W3uvpP++n3bluyTW0hIajLwraeab0cw3o3XGGjLBGjbqjTdivQlGNJpoVNiISZFNMuTwuL5eNG///qM1zavNQ3taND/vdyfzHkLWvIZQ/v9t0dz3j91gaHFzs3jWuN8Mm0P/sJhUjcvCZ4lXx373uG2P5nq9Wq+tFWtt9BjRWlrieY+RMAhz7JHiHUN8GVgTtpZvsbeeRpRJJ++PsqHor/CEbMwyy0nW6zR/spttrSYM+jd/0s2iedHvlpuhNd8tfyBL0ZFlGNHg3n2PcBzbzdA/HS5kMFcMrKZ3iQWQpwOG7Pzo8E3R3/fdvIW3++HQfh3+NPflwGOwsC5UMLispYIRij6X/WUJTg5IgK9vHj/83m6HJ19ycmQKLp1lXUnOGSvbh5yP03y0HYrcJ/7Qp+fyRdaXRK4nH6gQoebbZ2xc990wejuM07zoFs3d5tTmHdP81B7+aof9drNoVt223+27B9P8su9uu9P+vPCViFd3/WH3DWBffjjs/3xs/zNyrsNcjccWOFM5Nq/bU/943KI+s9xoIb987vuV2KQoGdGEVjHqPQsk8RSVQlQ0ky/2RuWcIrUhocNcKI8CCZXqYyIrMwIShAJzrCGoD9apdVCum9cI0+JU9FI5KPkYiXnOd4djB/JOwqWyqGpyDiUzo5wksfeJKkEjsepSSiHO6KJecF6K0c/FhEOIyWslZjiqty6Ic5fghTNXKUZlZp8Ybf9L5wKcI5TopbojCUykTDN+CwoX2JQqATvb9gEWhCTSpe0RBCdDo+NoKyCjgFf0J5AyVEI7uYGtnFylGYF8u0lKzHOcg6pPyRJVEEImnZcU7WUUJCRC+CEwE6EA3rCVGpdjdEibIvWXukgXoK24ObaBxsFHicjoJd2QbQcax1RJqdOYy4cqVAQBNd889pxu9JPm15el41+P09XH4cc3Q76ppoW89qLd7Td3/Ud8KVj8AGEkUf5SuO26fshfEONXQzegFeWZli+J/6lfOWHGNcNaqR5yzkcwTOdqPiIgqDtcKpUM6ZifNNswUmCNmQCVbjO5xi5m7nDFNYHbzqVAlTRNtAbxyKrnCnkIVSUszs8RzyUKDhe0u9Rl9LjAvtYwph6q7CV61UpIhB2RwK9KSwAowiGR+Rvzx9lnAv0DzGjNEAplbmRzdHJlYW0KZW5kb2JqCgoxMiAwIG9iago8PAovU2l6ZSAxMwovUm9vdCAyIDAgUgovSW5mbyAzIDAgUgovRmlsdGVyIC9GbGF0ZURlY29kZQovVHlwZSAvWFJlZgovTGVuZ3RoIDUxCi9XIFsgMSAyIDIgXQovSW5kZXggWyAwIDEzIF0KPj4Kc3RyZWFtCnicJcq7CQAgEETBd35BQQys1BJs/HQxmWgA90AHYSKIKJLIohjzl2p1gbXzGBsul18DvgplbmRzdHJlYW0KZW5kb2JqCgpzdGFydHhyZWYKMzY5OAolJUVPRg==";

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

async function createQpdfEngine() {
  const { createQpdf } = await import("./vendor/qpdf/dist/index.js");
  return createQpdf();
}

let _ocrScriptPromise = null;
let _ocrWorker = null;
async function ensureOcrWorker() {
  if (_ocrWorker) return _ocrWorker;
  if (!_ocrScriptPromise) {
    _ocrScriptPromise = new Promise((resolve, reject) => {
      if (window.Tesseract) return resolve(window.Tesseract);
      const s = document.createElement("script");
      s.src = "./vendor/ocr/tesseract.min.js";
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => reject(new Error("Failed to load local OCR engine."));
      document.head.appendChild(s);
    });
  }
  const Tess = await _ocrScriptPromise;
  _ocrWorker = await Tess.createWorker("eng", 1, {
    workerPath: "./vendor/ocr/worker.min.js",
    corePath: "./vendor/ocr/",
    langPath: "./vendor/ocr",
    workerBlobURL: false,
    cacheMethod: "none",
    gzip: true,
  });
  return _ocrWorker;
}

function terminateOcrWorker() {
  if (_ocrWorker) {
    try { _ocrWorker.terminate(); } catch {}
    _ocrWorker = null;
  }
}

function applyAdaptiveScanThreshold(ctx, w, h) {
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  const gray = new Uint8Array(w * h);
  const integral = new Int32Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) {
    let rowSum = 0;
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const g = (0.299 * d[idx] + 0.587 * d[idx + 1] + 0.114 * d[idx + 2]) | 0;
      gray[y * w + x] = g;
      rowSum += g;
      integral[(y + 1) * (w + 1) + (x + 1)] = integral[y * (w + 1) + (x + 1)] + rowSum;
    }
  }
  const r = Math.max(8, Math.min(24, Math.round(Math.min(w, h) * 0.018)));
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - r), y1 = Math.min(h - 1, y + r);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - r), x1 = Math.min(w - 1, x + r);
      const count = (y1 - y0 + 1) * (x1 - x0 + 1);
      const sum =
        integral[(y1 + 1) * (w + 1) + (x1 + 1)] -
        integral[y0 * (w + 1) + (x1 + 1)] -
        integral[(y1 + 1) * (w + 1) + x0] +
        integral[y0 * (w + 1) + x0];
      const localMean = sum / count;
      const g = gray[y * w + x];
      const val = g < localMean * 0.88 ? Math.max(0, (g * 0.55) | 0) : 255;
      const idx = (y * w + x) * 4;
      d[idx] = d[idx + 1] = d[idx + 2] = val;
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

// ---------------- Theme Dropdown (Auto System | Light | Dark) & Service Worker ----------------
const root = document.documentElement;
const systemMedia = window.matchMedia("(prefers-color-scheme: dark)");
const themeMenuBtn = document.getElementById("themeMenuBtn");
const themeMenu = document.getElementById("themeMenu");
const activeThemeIcon = document.getElementById("activeThemeIcon");

function getStoredPreference(storageName, key) {
  try {
    return window[storageName].getItem(key);
  } catch {
    return null;
  }
}

function setStoredPreference(storageName, key, value) {
  try {
    window[storageName].setItem(key, value);
  } catch {}
}

function removeStoredPreference(storageName, key) {
  try {
    window[storageName].removeItem(key);
  } catch {}
}

const THEME_SVGS = {
  system: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  light: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>`,
  dark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
};

function applyThemeChoice(choice, persist = true) {
  const mode = THEME_SVGS[choice] ? choice : "system";
  if (persist) setStoredPreference("localStorage", "pannavicweb_theme", mode);
  const resolvedDark =
    mode === "dark" || (mode === "system" && systemMedia.matches);
  if (resolvedDark) root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");

  if (activeThemeIcon) {
    activeThemeIcon.innerHTML = resolvedDark ? THEME_SVGS.light : THEME_SVGS.dark;
  }
  themeMenuBtn?.setAttribute("aria-pressed", String(resolvedDark));
}

applyThemeChoice(
  getStoredPreference("localStorage", "pannavicweb_theme") || "system",
  false,
);
systemMedia.addEventListener("change", () => {
  if (
    (getStoredPreference("localStorage", "pannavicweb_theme") || "system") ===
    "system"
  ) {
    applyThemeChoice("system", false);
  }
});

themeMenuBtn?.addEventListener("click", () => {
  const isDarkNow = root.getAttribute("data-theme") === "dark";
  applyThemeChoice(isDarkNow ? "light" : "dark", true);
  if (activeThemeIcon) {
    activeThemeIcon.classList.remove("is-animating");
    void activeThemeIcon.offsetWidth;
    activeThemeIcon.classList.add("is-animating");
  }
});

const FESTIVE_THEME_NAMES = new Set(["christmas", "newyear", "republic"]);
const festiveThemeToggle = document.getElementById("festiveThemeToggle");
const festiveThemeLabel = document.getElementById("festiveThemeLabel");
const greetingBanner = document.getElementById("greetingBanner");
const greetingText = document.getElementById("greetingText");
const greetingDismissBtn = document.getElementById("greetingDismissBtn");
const festivePreviewTheme = new URLSearchParams(location.search).get("theme");
const requestedPreviewTheme = FESTIVE_THEME_NAMES.has(festivePreviewTheme)
  ? festivePreviewTheme
  : null;
let greetingDismissed =
  getStoredPreference("sessionStorage", "pannavic_greeting_dismissed") === "1";

function getLocalDate() {
  const dateValue = new URLSearchParams(location.search).get("date");
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue || "");
  if (!match) return new Date();

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(0);
  date.setFullYear(year, month, day);
  date.setHours(12, 0, 0, 0);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return new Date();
  }
  return date;
}

function getRepublicDayOrdinal(dayNumber) {
  if (dayNumber === 1) return "1st";
  if (dayNumber === 2) return "2nd";
  if (dayNumber === 3) return "3rd";
  return `${dayNumber}th`;
}

function getGreetingForTheme(themeName, date) {
  if (themeName === "christmas") {
    return "🎄 Merry Christmas from Pannavic!";
  }
  if (themeName === "newyear") {
    const year =
      date.getMonth() === 0 && date.getDate() <= 3
        ? date.getFullYear()
        : date.getFullYear() + 1;
    return `🎉 Happy New Year ${year} from Pannavic!`;
  }
  const republicDayNumber = date.getFullYear() - 1949;
  return `🇮🇳 Happy ${getRepublicDayOrdinal(republicDayNumber)} Republic Day from Pannavic!`;
}

function isIndiaRegion() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return true;
  } catch {}
  const lang = (navigator.language || "").toLowerCase();
  return lang === "en-in" || lang === "hi-in" || lang.endsWith("-in");
}

function getScheduledFestiveTheme(date) {
  const month = date.getMonth();
  const day = date.getDate();
  if (month === 11 && day >= 20 && day <= 26) {
    return { name: "christmas", greeting: getGreetingForTheme("christmas", date) };
  }
  if ((month === 11 && day >= 27) || (month === 0 && day <= 3)) {
    return { name: "newyear", greeting: getGreetingForTheme("newyear", date) };
  }
  if (month === 0 && day >= 24 && day <= 26 && isIndiaRegion()) {
    return { name: "republic", greeting: getGreetingForTheme("republic", date) };
  }
  return null;
}

function applyFestiveTheme() {
  const date = getLocalDate();
  const activeTheme = requestedPreviewTheme
    ? {
        name: requestedPreviewTheme,
        greeting: getGreetingForTheme(requestedPreviewTheme, date),
      }
    : getScheduledFestiveTheme(date);

  if (activeTheme) {
    root.setAttribute("data-festive-theme", activeTheme.name);
    greetingText.textContent = activeTheme.greeting;
    greetingBanner.hidden = greetingDismissed;
  } else {
    root.removeAttribute("data-festive-theme");
    greetingBanner.hidden = true;
  }

  if (festiveThemeToggle) {
    festiveThemeToggle.hidden = true;
  }
}

greetingDismissBtn?.addEventListener("click", () => {
  greetingDismissed = true;
  setStoredPreference("sessionStorage", "pannavic_greeting_dismissed", "1");
  greetingBanner.hidden = true;
});

applyFestiveTheme();

const statusPill = document.getElementById("statusPill");
const statusText = document.getElementById("statusText");
let statusResetTimer = null;
let statusStartTimer = null;
let activeStatusOperations = 0;
let statusOperationFailures = 0;
let statusOperationSuccesses = 0;
let statusOperationCancellations = 0;
const STATUS_CANCELLED = Symbol("status-cancelled");
const updateNotice = document.getElementById("updateNotice");
const applyUpdateBtn = document.getElementById("applyUpdateBtn");
const dismissUpdateBtn = document.getElementById("dismissUpdateBtn");
let updateAvailable = false;
let updateAutoRefreshTimer = null;
let updateAutoRefreshDeadline = 0;

const dynamicFaviconEl = document.getElementById("dynamicFavicon");
let lastFaviconState = "idle";
const FAVICON_DATA_URLS = {
  working: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">' +
    '<rect x="1" y="1" width="98" height="98" rx="25" fill="#1F242D" stroke="#94A3B8" stroke-width="2.5"/>' +
    '<path d="M25.5 19 H61 L77 35 V79.5 Q77 85 71.5 85 H25.5 Q20 85 20 79.5 V24.5 Q20 19 25.5 19 Z" fill="#E2E8F0"/>' +
    '<path d="M61 19 V33 Q61 35 63 35 H77 Z" fill="#94A3B8"/>' +
    '<rect x="30.5" y="33.5" width="7.2" height="42" rx="3.6" fill="#334155"/>' +
    '<path d="M34 37 H51.5 C62.5 37 65 41.5 65 47.5 C65 53.5 62.5 58 51.5 58 H38" stroke="#64748B" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="77" cy="77" r="16" fill="#F59E0B" stroke="#1F242D" stroke-width="4"/>' +
    '</svg>'
  ),
  error: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">' +
    '<rect x="1" y="1" width="98" height="98" rx="25" fill="#192A4E" stroke="#EF4444" stroke-width="3"/>' +
    '<path d="M25.5 19 H61 L77 35 V79.5 Q77 85 71.5 85 H25.5 Q20 85 20 79.5 V24.5 Q20 19 25.5 19 Z" fill="#FAF7F0"/>' +
    '<rect x="30.5" y="33.5" width="7.2" height="42" rx="3.6" fill="#0E1F42"/>' +
    '<path d="M34 37 H51.5 C62.5 37 65 41.5 65 47.5 C65 53.5 62.5 58 51.5 58 H38" stroke="#0A66FF" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="77" cy="77" r="16" fill="#EF4444" stroke="#0D1932" stroke-width="4"/>' +
    '</svg>'
  )
};

function updateTabFavicon(state) {
  if (!dynamicFaviconEl) return;
  const next = state === "working" ? "working" : state === "error" ? "error" : "idle";
  if (next === lastFaviconState) return;
  lastFaviconState = next;
  dynamicFaviconEl.href = next === "idle" ? "favicon.svg" : FAVICON_DATA_URLS[next];
}

function setPillStatus(state, text, resetAfter = 0) {
  if (!statusPill || !statusText) return;
  clearTimeout(statusResetTimer);
  statusPill.dataset.state = state;
  statusText.textContent = text;
  updateTabFavicon(state);
  if (resetAfter) {
    statusResetTimer = setTimeout(() => {
      if (activeStatusOperations === 0) setPillStatus("idle", "Local");
    }, resetAfter);
  }
}

function reportPillError() {
  if (activeStatusOperations > 0) {
    statusOperationFailures += 1;
  } else {
    setPillStatus("error", "Something went wrong", 5000);
  }
}

function reportPillCancellation() {
  if (activeStatusOperations > 0) {
    statusOperationCancellations += 1;
  } else {
    setPillStatus("idle", "Local");
  }
}

async function withStatus(fn) {
  clearTimeout(statusResetTimer);
  if (activeStatusOperations === 0) {
    clearTimeout(statusStartTimer);
    statusOperationFailures = 0;
    statusOperationSuccesses = 0;
    statusOperationCancellations = 0;
    setPillStatus("idle", "Local");
    statusStartTimer = setTimeout(() => {
      if (activeStatusOperations > 0) {
        setPillStatus("processing", "Processing locally…");
      }
    }, 150);
  }
  activeStatusOperations += 1;
  try {
    const result = await fn();
    if (result === STATUS_CANCELLED) {
      statusOperationCancellations += 1;
    } else {
      statusOperationSuccesses += 1;
    }
    return result;
  } catch (error) {
    statusOperationFailures += 1;
    throw error;
  } finally {
    activeStatusOperations -= 1;
    if (activeStatusOperations === 0) {
      clearTimeout(statusStartTimer);
      if (statusOperationFailures > 0) {
        setPillStatus("error", "Something went wrong", 5000);
      } else if (statusOperationSuccesses > 0) {
        setPillStatus("done", "Done", 3000);
      } else if (statusOperationCancellations > 0) {
        setPillStatus("idle", "Local");
      } else {
        setPillStatus("idle", "Local");
      }
    }
  }
}

async function withStatusHandled(fn) {
  try {
    return await withStatus(fn);
  } catch (error) {
    console.error("Document operation failed.", error);
    return undefined;
  }
}

function withStatusHandler(fn) {
  return function (...args) {
    return withStatusHandled(() => fn.apply(this, args));
  };
}

function stopDeferredUpdateRefresh() {
  if (updateAutoRefreshTimer !== null) {
    clearTimeout(updateAutoRefreshTimer);
    updateAutoRefreshTimer = null;
  }
  updateAutoRefreshDeadline = 0;
}

function attemptDeferredUpdateRefresh() {
  updateAutoRefreshTimer = null;
  const remaining = updateAutoRefreshDeadline - Date.now();
  if (remaining > 0) {
    updateAutoRefreshTimer = setTimeout(
      attemptDeferredUpdateRefresh,
      remaining,
    );
    return;
  }

  const hasLocalWork =
    state.files.length > 0 ||
    state.orgPages.length > 0 ||
    state.idFront ||
    state.idBack ||
    state.compareA ||
    state.compareB;
  const hasOpenDialog = Boolean(
    document.querySelector(".pw-modal-backdrop:not([hidden])"),
  );
  const isProcessing = studioView?.getAttribute("aria-busy") === "true";
  if (hasLocalWork || hasOpenDialog || isProcessing) {
    updateAutoRefreshTimer = setTimeout(
      attemptDeferredUpdateRefresh,
      60 * 1000,
    );
    return;
  }

  stopDeferredUpdateRefresh();
  window.location.reload();
}

applyUpdateBtn?.addEventListener("click", () => {
  stopDeferredUpdateRefresh();
  applyUpdateBtn.disabled = true;
  applyUpdateBtn.textContent = "Refreshing...";
  window.location.reload();
});
dismissUpdateBtn?.addEventListener("click", () => {
  if (updateNotice) updateNotice.hidden = true;
  updateAutoRefreshDeadline = Date.now() + 3 * 60 * 60 * 1000;
  updateAutoRefreshTimer = setTimeout(
    attemptDeferredUpdateRefresh,
    3 * 60 * 60 * 1000,
  );
});

if ("serviceWorker" in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  try {
    setTimeout(
      () => removeStoredPreference("sessionStorage", "pannavic_sw_reloaded"),
      8000,
    );
  } catch {}

  navigator.serviceWorker
    .register("./sw.js", { updateViaCache: "none" })
    .then((reg) => {
      // Check for a new version on focus, bfcache restore (macOS/iOS Safari), and hourly when online
      const checkForUpdate = () => {
        if (navigator.onLine) reg.update().catch(() => {});
      };
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) checkForUpdate();
      });
      window.addEventListener("pageshow", (e) => {
        if (e.persisted) checkForUpdate();
      });
      setInterval(checkForUpdate, 60 * 60 * 1000);
    })
    .catch((error) => {
      console.error("Service worker registration failed.", error);
    });

  // Auto-refresh seamlessly when a new version activates and the workspace is clean;
  // otherwise prompt cleanly so open work is never interrupted.
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    const hasLocalWork =
      state.files.length > 0 ||
      state.orgPages.length > 0 ||
      state.idFront ||
      state.idBack ||
      state.compareA ||
      state.compareB;
    const hasOpenDialog = Boolean(
      document.querySelector(".pw-modal-backdrop:not([hidden])"),
    );
    const isProcessing = studioView?.getAttribute("aria-busy") === "true";
    let alreadyReloaded = false;
    try {
      alreadyReloaded = sessionStorage.getItem("pannavic_sw_reloaded") === "1";
    } catch {}
    if (!hasLocalWork && !hasOpenDialog && !isProcessing && !alreadyReloaded) {
      try { sessionStorage.setItem("pannavic_sw_reloaded", "1"); } catch {}
      window.location.reload();
      return;
    }
    updateAvailable = true;
    if (updateNotice) updateNotice.hidden = false;
    setStatus("A new Pannavic version is ready. Refresh to finish updating.");
  });
}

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

function syncReaderImmersive() {
  const isImmersive =
    Boolean(studioView && !studioView.hidden) &&
    state.tool === "reader" &&
    state.files.length > 0;
  document.body.classList.toggle("reader-immersive", isImmersive);
}

let pptxAutoplayTimer = null;
function stopPptxAutoplay() {
  if (pptxAutoplayTimer !== null) {
    clearInterval(pptxAutoplayTimer);
    pptxAutoplayTimer = null;
  }
  state.pptxAutoplay = false;
}
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && state.pptxPresenting) {
    state.pptxPresenting = false;
    stopPptxAutoplay();
    if (state.tool === "reader" && state.files.length) renderReader();
  }
});

function resetWorkspaceSession() {
  stopPptxAutoplay();
  state.pptxPresenting = false;
  wipeSessionMemory();
  if (primaryInput) primaryInput.value = "";
  if (actionStatus) actionStatus.textContent = "";
  syncReaderImmersive();
}

function scrollToViewStart() {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
  window.scrollTo({ top: 0, behavior });
}

function syncToolUrlAndTitle(toolKey) {
  try {
    const title = toolKey && TOOL_META[toolKey]
      ? `${TOOL_META[toolKey].title} — Pannavic Web`
      : "Pannavic Web — Offline PDF & Document Studio";
    document.title = title;
    const url = new URL(window.location.href);
    if (toolKey && TOOL_META[toolKey]) url.searchParams.set("tool", toolKey);
    else url.searchParams.delete("tool");
    if (url.href !== window.location.href) {
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  } catch {}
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
  syncReaderImmersive();
  syncToolUrlAndTitle(null);
  scrollToViewStart();
}

function openTool(toolKey, options = {}) {
  const preserveFiles = Boolean(options && options.preserveFiles);
  const keptFiles = preserveFiles ? [...state.files] : [];
  if (
    !preserveFiles &&
    (toolKey !== state.tool ||
      state.files.length > 0 ||
      state.orgPages.length > 0)
  ) {
    resetWorkspaceSession();
  }
  state.tool = toolKey;
  if (preserveFiles) state.files = keptFiles;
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
  syncReaderImmersive();
  syncToolUrlAndTitle(toolKey);
  renderCurrentTool();
  scrollToViewStart();
}

async function openToolWithCurrentFile(targetTool) {
  const currentFile = state.files[0];
  if (!currentFile) return;
  if (targetTool === "organize") {
    const fileObj = new File([currentFile.bytes], currentFile.name, {
      type: currentFile.type || "application/pdf",
    });
    openTool("organize");
    await handleIncomingFiles([fileObj]);
    return;
  }
  openTool(targetTool, { preserveFiles: true });
}

document.getElementById("goHomeBtn")?.addEventListener("click", openHub);
document.getElementById("backToHubBtn")?.addEventListener("click", openHub);

const hubDropZone = document.getElementById("hubDropZone");
if (hubDropZone) {
  hubDropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    hubDropZone.classList.add("drag-over");
  });
  hubDropZone.addEventListener("dragleave", () => {
    hubDropZone.classList.remove("drag-over");
  });
  hubDropZone.addEventListener("drop", async (e) => {
    e.preventDefault();
    hubDropZone.classList.remove("drag-over");
    const files = e.dataTransfer?.files;
    if (files?.length) {
      openTool("reader");
      await handleIncomingFiles(files);
    }
  });
}
document.getElementById("hubSampleBtn")?.addEventListener("click", () => {
  openTool("reader");
  document.getElementById("loadSampleBtn")?.click();
});

document.querySelectorAll("[data-tool]").forEach((btn) => {
  btn.addEventListener("click", () => openTool(btn.dataset.tool));
});
document.querySelector('[data-view="hub"]')?.addEventListener("click", openHub);

window.addEventListener("keydown", (e) => {
  if (document.fullscreenElement) return;
  if (e.key === "Escape" && studioView && !studioView.hidden) {
    const openModal = document.querySelector(".pw-modal-backdrop:not([hidden])");
    if (openModal) {
      const cancelButton = openModal.querySelector(".btn-secondary, #pwModalCancel");
      cancelButton?.click();
    } else {
      openHub();
    }
  }
  if (state.tool === "reader" && studioView && !studioView.hidden && !document.querySelector(".pw-modal-backdrop:not([hidden])")) {
    const tag = document.activeElement?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && !document.activeElement?.isContentEditable) {
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        const prevBtn = document.getElementById("rdPrev");
        if (prevBtn && !prevBtn.disabled) { e.preventDefault(); prevBtn.click(); }
      } else if (e.key === "ArrowRight" || e.key === "PageDown") {
        const nextBtn = document.getElementById("rdNext");
        if (nextBtn && !nextBtn.disabled) { e.preventDefault(); nextBtn.click(); }
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        document.getElementById("rdZoomIn")?.click();
      } else if (e.key === "-") {
        e.preventDefault();
        document.getElementById("rdZoomOut")?.click();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        document.getElementById("undoInkBtn")?.click();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
        e.preventDefault();
        document.getElementById("rdFindToggle")?.click();
      } else if (e.key === "?") {
        e.preventDefault();
        showToast("Shortcuts: ←/→ Page · +/- Zoom · Ctrl+F Find · Ctrl+Z Undo · Ctrl+K Switch Tool", "info");
      }
    }
  }
  if (e.key === "Tab") {
    const openModal = document.querySelector(".pw-modal-backdrop:not([hidden])");
    if (openModal) {
      const focusable = Array.from(
        openModal.querySelectorAll(
          "button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!openModal.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
});

document.addEventListener("focusin", (e) => {
  const openModal = document.querySelector(".pw-modal-backdrop:not([hidden])");
  if (!openModal || openModal.contains(e.target)) return;
  openModal
    .querySelector(
      "button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex='-1'])",
    )
    ?.focus();
});

// ---------------- Adaptive Platform & Low-Spec Anti-Hang State ----------------
const lowRamToggle = document.getElementById("lowRamToggle");
const ua = navigator.userAgent || "";
const OS_PROFILE = {
  isIOS: /iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(navigator.platform || "") && navigator.maxTouchPoints > 1),
  isAndroid: /Android/i.test(ua),
  isMac: /Mac/i.test(navigator.platform || "") && navigator.maxTouchPoints <= 1,
  isWindows: /Win/i.test(navigator.platform || ""),
  isCoarseTouch: window.matchMedia?.("(pointer: coarse)")?.matches || false,
};
const isSmallTouchDevice =
  navigator.maxTouchPoints > 0 &&
  Math.min(window.innerWidth, window.screen?.width || window.innerWidth) <= 1060;
const autoLowRam =
  (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
  (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
  isSmallTouchDevice;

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
  targetUnit: "KB",
  compressCropPreset: "none",
  readerShapeAssist: true,
  readerRedoStrokes: {},
  compareDiffSlider: false,
  compareSliderPct: 50,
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
const workProgress = document.getElementById("workProgress");
const workProgressLabel = document.getElementById("workProgressLabel");
const workProgressPct = document.getElementById("workProgressPct");
const workProgressFill = document.getElementById("workProgressFill");
document.getElementById("workProgressCancelBtn")?.addEventListener("click", () => {
  state.cancelRequested = true;
  setStatus("Cancelling current operation...");
});
const primaryInput = document.getElementById("primaryFileInput");
const primaryDropZone = document.getElementById("primaryDropZone");
const dropTitle = document.getElementById("dropTitle");
const dropSubtitle = document.getElementById("dropSubtitle");

const toastStack = document.getElementById("toastStack");
function triggerHaptic(ms = 8) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(ms);
    }
  } catch {}
}

document.addEventListener("click", (e) => {
  const btn = e.target?.closest?.(".btn-primary, .folio-save-btn, #themeMenuBtn, .nav-pill");
  if (btn) triggerHaptic(8);
}, { passive: true });

document.addEventListener("focusin", (e) => {
  const el = e.target;
  if (el && el.matches && el.matches("input[type='text'], input[type='password'], input[type='search'], input[type='number'], textarea")) {
    setTimeout(() => {
      try {
        el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      } catch {}
    }, 180);
  }
}, { passive: true });

function showToast(msg, tone = "info") {
  if (!toastStack || !msg) return;
  if (tone === "success") triggerHaptic(12);
  else if (tone === "error") triggerHaptic([12, 30, 12]);
  const item = document.createElement("div");
  item.className = `toast-item${tone === "success" ? " is-success" : tone === "error" ? " is-error" : ""}`;
  item.textContent = msg;
  toastStack.appendChild(item);
  while (toastStack.children.length > 3) {
    toastStack.firstElementChild?.remove();
  }
  setTimeout(() => {
    item.classList.add("is-leaving");
    setTimeout(() => item.remove(), 220);
  }, 3000);
}

let lastProgressPaintMs = 0;
function setStatus(msg, explicitPct = null) {
  if (actionStatus) actionStatus.textContent = msg;
  const isBusy =
    /^(Reading \d+ file|Queued \d+ pages|Preparing Apple file|Running offline|Compressing |Filtering page|Flattening (?:redacted|PDF) page|Assembling |Converting |Saving marked PDF|Encrypting PDF|Unlocking PDF|Purging incremental|Wrapping photo|Creating self-opening|Indexing presentation|File \d+\/\d+)/i.test(
      msg,
    );
  if (workProgress) workProgress.hidden = !isBusy;
  if (studioView) studioView.setAttribute("aria-busy", String(isBusy));
  if (isBusy) {
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (now - lastProgressPaintMs >= 65 || explicitPct !== null || !workProgressFill?.classList.contains("is-determinate")) {
      lastProgressPaintMs = now;
      if (workProgressLabel) workProgressLabel.textContent = msg;
      let pct = typeof explicitPct === "number" ? explicitPct : null;
      if (pct === null) {
        const m = /(\d+)\s*\/\s*(\d+)/.exec(msg);
        if (m) {
          const cur = Number(m[1]), tot = Number(m[2]);
          if (tot > 0 && cur >= 0 && cur <= tot) pct = Math.round((cur / tot) * 100);
        } else {
          const pm = /(\d{1,3})\s*%/.exec(msg);
          if (pm) pct = Math.min(100, Number(pm[1]));
        }
      }
      if (pct !== null && workProgressFill && workProgressPct) {
        const clamped = Math.max(2, Math.min(100, pct));
        workProgressFill.classList.add("is-determinate");
        workProgressFill.style.transform = `scaleX(${(clamped / 100).toFixed(3)})`;
        workProgressPct.hidden = false;
        workProgressPct.textContent = `${clamped}%`;
      } else if (workProgressFill && workProgressPct) {
        workProgressFill.classList.remove("is-determinate");
        workProgressFill.style.transform = "";
        workProgressPct.hidden = true;
      }
    }
  } else if (workProgressFill && workProgressPct) {
    workProgressFill.classList.remove("is-determinate");
    workProgressFill.style.transform = "";
    workProgressPct.hidden = true;
  }
  if (!isBusy && /^(Saved|Exported|Encrypted|Unlocked|All files cleared|Copied|Loaded \d+ total|Download cancelled)/i.test(msg)) {
    showToast(msg, "success");
  } else if (!isBusy && /^(Blocked|Unable|Password required|Invalid|Incorrect)/i.test(msg)) {
    showToast(msg, "error");
  }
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
    /\.(pages|numbers|key|keynote)$/i.test(lower) &&
    !(b0 === 0x50 && b1 === 0x4b)
  ) {
    throw new Error(`"${fileName}" is not a valid Apple iWork package.`);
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

let lastExportedShareBlob = null;
let lastExportedShareName = "";

function showToolResult({
  title,
  message,
  filename,
  size,
  details = "",
  originalSize = null,
  targetBytes = null,
  backLabel = "",
  onBack = null,
}) {
  const targetMet = targetBytes === null || size <= targetBytes;
  const warning = !targetMet;
  let canShareFile = false;
  let shareFileObj = null;
  if (
    lastExportedShareBlob &&
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    typeof navigator.canShare === "function"
  ) {
    try {
      shareFileObj = new File([lastExportedShareBlob], filename || lastExportedShareName || "document", {
        type: lastExportedShareBlob.type || "application/octet-stream",
      });
      canShareFile = navigator.canShare({ files: [shareFileObj] });
    } catch {
      canShareFile = false;
    }
  }
  workspaceStage.innerHTML = `
    <section class="tool-result-card ${warning ? "is-warning" : "is-success"}" aria-live="polite">
      <span class="tool-result-eyebrow">${warning ? "BEST RESULT" : "EXPORT READY"}</span>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
      ${
        originalSize === null
          ? ""
          : `<div class="tool-result-size-comparison">
              <div><span>Original</span><strong>${fmtSize(originalSize)}</strong></div>
              <span aria-hidden="true">→</span>
              <div><span>Result</span><strong>${fmtSize(size)}</strong></div>
            </div>`
      }
      <div class="tool-result-file">
        <div><span>File</span><strong>${escapeHtml(filename)}</strong></div>
        <div><span>Size</span><strong>${fmtSize(size)}</strong></div>
        ${details ? `<div><span>Details</span><strong>${escapeHtml(details)}</strong></div>` : ""}
      </div>
      <p class="tool-result-download">Your browser has been asked to download this file.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${canShareFile ? `<button class="btn-secondary" id="toolResultShareBtn" type="button">Share File</button>` : ""}
        ${onBack ? `<button class="btn-secondary tool-result-back" id="toolResultBackBtn" type="button">${escapeHtml(backLabel || "Back to editing")}</button>` : ""}
      </div>
    </section>`;
  if (canShareFile && shareFileObj) {
    document.getElementById("toolResultShareBtn")?.addEventListener("click", async () => {
      try {
        await navigator.share({ title: filename, files: [shareFileObj] });
      } catch {}
    });
  }
  if (onBack)
    document
      .getElementById("toolResultBackBtn")
      ?.addEventListener("click", onBack, { once: true });
}

function yieldUi() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function freeCanvas(canvas) {
  if (!canvas) return;
  canvas.width = 0;
  canvas.height = 0;
}

const transientBlobUrls = new Set();
function trackBlobUrl(url) {
  if (url) transientBlobUrls.add(url);
  return url;
}
function revokeTransientUrls() {
  for (const url of transientBlobUrls) {
    try {
      URL.revokeObjectURL(url);
    } catch {}
  }
  transientBlobUrls.clear();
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
  const previousFocus = document.activeElement;
  modal.hidden = false;
  const modalCard = modal.querySelector(".pw-modal-card");
  if (modalCard) {
    modalCard.classList.remove("is-shake");
    if (wrongAttempt) {
      void modalCard.offsetWidth;
      modalCard.classList.add("is-shake");
    }
  }
  setTimeout(() => inputEl.focus(), 20);

  return new Promise((resolve) => {
    const cleanup = (res) => {
      modal.hidden = true;
      inputEl.value = "";
      unlockBtn?.removeEventListener("click", onSubmit);
      cancelBtn?.removeEventListener("click", onCancel);
      toggleBtn?.removeEventListener("click", onToggle);
      inputEl.removeEventListener("keydown", onKey);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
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
  state.readerStrokes = {};
  state.readerTexts = {};
  state.readerSigs = {};
  terminateOcrWorker();
  state.readerDrawerOpen = false;
  state.readerDrawerTab = "pages";
  state.readerFindOpen = false;
  state.readerFindQuery = "";
  state.readerFindMatches = [];
  state.readerFindIdx = 0;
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
  const url = trackBlobUrl(URL.createObjectURL(blob));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    transientBlobUrls.delete(url);
  }, 4000);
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
    const previousFocus = document.activeElement;
    modal.hidden = false;
    input.focus();
    const stemEnd = ext ? defaultName.length - ext.length : defaultName.length;
    input.setSelectionRange(0, Math.max(0, stemEnd));

    const cleanup = (val) => {
      modal.hidden = true;
      okBtn.removeEventListener("click", onConfirm);
      cancelBtn.removeEventListener("click", onCancel);
      input.removeEventListener("keydown", onKey);
      modal.removeEventListener("click", onBackdrop);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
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
  lastExportedShareBlob = blob;
  lastExportedShareName = filename;
  if (skipPrompt) {
    performDirectDownload(blob, filename);
    return;
  }
  askSaveFilenameModal(filename, blob.size).then((chosenName) => {
    if (!chosenName) {
      setStatus("Download cancelled.");
      reportPillCancellation();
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

let imageEncodingWorker = null;
let nextImageEncodingId = 0;
const pendingImageEncodings = new Map();

function getImageEncodingWorker() {
  if (
    typeof Worker === "undefined" ||
    typeof createImageBitmap !== "function" ||
    typeof OffscreenCanvas === "undefined" ||
    typeof OffscreenCanvas.prototype.convertToBlob !== "function"
  ) {
    return null;
  }
  if (imageEncodingWorker) return imageEncodingWorker;

  const worker = new Worker(new URL("./image-worker.js", import.meta.url), {
    type: "module",
  });
  worker.addEventListener("message", ({ data }) => {
    const job = pendingImageEncodings.get(data.id);
    if (!job) return;
    pendingImageEncodings.delete(data.id);
    if (data.error) job.reject(new Error(data.error));
    else job.resolve(new Uint8Array(data.bytes));
  });
  const failWorker = (event) => {
    const detail = event.message ? `: ${event.message}` : "";
    const error = new Error(`Image encoding worker failed${detail}`);
    for (const job of pendingImageEncodings.values()) job.reject(error);
    pendingImageEncodings.clear();
    worker.terminate();
    if (imageEncodingWorker === worker) imageEncodingWorker = null;
  };
  worker.addEventListener("error", failWorker);
  worker.addEventListener("messageerror", failWorker);
  imageEncodingWorker = worker;
  return worker;
}

async function canvasToBlobBytes(canvas, mime = "image/jpeg", quality = 0.88) {
  const worker = getImageEncodingWorker();
  if (!worker) {
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        async (blob) => {
          if (!blob) {
            reject(new Error("The browser could not encode this canvas."));
            return;
          }
          resolve(new Uint8Array(await blob.arrayBuffer()));
        },
        mime,
        quality,
      );
    });
  }

  const bitmap = await createImageBitmap(canvas);
  const id = ++nextImageEncodingId;
  return new Promise((resolve, reject) => {
    pendingImageEncodings.set(id, { resolve, reject });
    try {
      worker.postMessage({ id, bitmap, mime, quality }, [bitmap]);
    } catch (error) {
      pendingImageEncodings.delete(id);
      bitmap.close();
      reject(error);
    }
  });
}

async function computeSha256Hex(bytes) {
  let digestBytes = null;
  if (wasmCore?.sha256 && bytes.length <= 16 * 1024 * 1024) {
    try {
      digestBytes = wasmCore.sha256(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
    } catch {
      digestBytes = null;
    }
  }
  if (!digestBytes) {
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    digestBytes = new Uint8Array(digest);
  }
  return Array.from(digestBytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function assertNoExtractablePdfText(bytes) {
  const pdfjs = await ensurePdfJs();
  const document = await pdfjs.getDocument({
    data: bytes.slice(),
    enableXfa: false,
  }).promise;
  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
      const page = await document.getPage(pageNumber);
      const text = await page.getTextContent();
      if (text.items.some((item) => item.str.trim())) {
        throw new Error(
          `Redaction verification found extractable text on page ${pageNumber}; no file was downloaded.`,
        );
      }
      page.cleanup();
    }
  } finally {
    await document.destroy();
  }
}

function applyCanvasPrintFilter(ctx, width, height, mode) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const d = imgData.data;
  const modeCode =
    mode === "invert" ? 4 : mode === "eco" ? 2 : mode === "threshold" ? 3 : 0;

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

async function extractZipArchive(bytes, includeMedia = true, includePdf = false) {
  const index = indexZipCentralDirectory(bytes);
  const xml = {};
  const bin = {};
  for (const [entryName, entry] of Object.entries(index)) {
    const isXmlLike = entryName.endsWith(".xml") || entryName.endsWith(".rels");
    const isMedia =
      includeMedia && /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(entryName);
    const isPdf = includePdf && /\.pdf$/i.test(entryName);
    if (!isXmlLike && !isMedia && !isPdf) continue;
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

function findArchiveKeyCI(map, targetPath) {
  if (!map || !targetPath) return null;
  if (map[targetPath]) return targetPath;
  const norm = String(targetPath).replace(/\\/g, "/").toLowerCase();
  return Object.keys(map).find((k) => k.replace(/\\/g, "/").toLowerCase() === norm) || null;
}

function getFirstLocal(root, tag) {
  return getXmlByLocalName(root, tag)[0] || null;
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
  const themeKey = Object.keys(xmlMap || {}).find((k) => /^ppt\/theme\/theme\d*\.xml$/i.test(k.replace(/\\/g, "/")));
  const tXml = themeKey ? xmlMap[themeKey] : null;
  if (!tXml) return theme;
  const doc = safeParseXml(tXml);
  const clrScheme = getFirstLocal(doc, "clrScheme");
  if (!clrScheme) return theme;
  for (const ch of clrScheme.children) {
    const key = ch.tagName.split(":").pop();
    const srgb = getFirstLocal(ch, "srgbClr")?.getAttribute("val");
    const sys = getFirstLocal(ch, "sysClr")?.getAttribute("lastClr");
    const hex = srgb ? `#${srgb}` : sys ? `#${sys}` : null;
    if (hex) theme[key] = safeCssColor(hex, theme[key] || "#111827");
  }
  theme.tx1 = theme.dk1;
  theme.tx2 = theme.dk2;
  theme.bg1 = theme.lt1;
  theme.bg2 = theme.lt2;
  return theme;
}

function applyOoxmlColorMods(hex, clrNode) {
  if (!hex || !clrNode) return hex;
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return hex;
  let r = parseInt(clean.slice(0, 2), 16);
  let g = parseInt(clean.slice(2, 4), 16);
  let b = parseInt(clean.slice(4, 6), 16);
  const lumModEl = getFirstLocal(clrNode, "lumMod");
  const lumOffEl = getFirstLocal(clrNode, "lumOff");
  const tintEl = getFirstLocal(clrNode, "tint");
  const shadeEl = getFirstLocal(clrNode, "shade");
  if (lumModEl || lumOffEl) {
    const mod = lumModEl ? Number(lumModEl.getAttribute("val") || 100000) / 100000 : 1;
    const off = lumOffEl ? Number(lumOffEl.getAttribute("val") || 0) / 100000 : 0;
    r = Math.round(Math.max(0, Math.min(255, r * mod + 255 * off)));
    g = Math.round(Math.max(0, Math.min(255, g * mod + 255 * off)));
    b = Math.round(Math.max(0, Math.min(255, b * mod + 255 * off)));
  }
  if (tintEl) {
    const t = Number(tintEl.getAttribute("val") || 100000) / 100000;
    r = Math.round(r * t + 255 * (1 - t));
    g = Math.round(g * t + 255 * (1 - t));
    b = Math.round(b * t + 255 * (1 - t));
  }
  if (shadeEl) {
    const s = Number(shadeEl.getAttribute("val") || 100000) / 100000;
    r = Math.round(r * s);
    g = Math.round(g * s);
    b = Math.round(b * s);
  }
  return `#${[r, g, b].map((c) => Math.max(0, Math.min(255, c)).toString(16).padStart(2, "0")).join("")}`;
}

function resolveColorNode(containerEl, theme) {
  if (!containerEl) return null;
  const srgbNode = getFirstLocal(containerEl, "srgbClr");
  const srgb = srgbNode?.getAttribute("val");
  if (srgb) return safeCssColor(applyOoxmlColorMods(`#${srgb}`, srgbNode), null);
  const schNode = getFirstLocal(containerEl, "schemeClr");
  const sch = schNode?.getAttribute("val");
  if (sch && theme[sch]) return safeCssColor(applyOoxmlColorMods(theme[sch], schNode), null);
  const prstNode = getFirstLocal(containerEl, "prstClr");
  const prst = prstNode?.getAttribute("val");
  if (prst === "white") return "#ffffff";
  if (prst === "black") return "#000000";
  return null;
}

function resolveFillCss(containerEl, theme) {
  if (!containerEl) return null;
  const solid = getFirstLocal(containerEl, "solidFill");
  if (solid) return resolveColorNode(solid, theme);
  const grad = getFirstLocal(containerEl, "gradFill");
  if (grad) {
    const stops = getXmlByLocalName(grad, "gs")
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
  for (const sp of getXmlByLocalName(doc, "sp")) {
    const ph = getFirstLocal(sp, "ph");
    const phType = ph?.getAttribute("type") || ph?.getAttribute("idx") || "";
    const xfrm = getFirstLocal(sp, "xfrm");
    const off = getFirstLocal(xfrm, "off");
    const ext = getFirstLocal(xfrm, "ext");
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
  const presKey = findArchiveKeyCI(archive.xml, "ppt/presentation.xml");
  const presXml = presKey ? archive.xml[presKey] : null;
  let orderedSlideKeys = [];
  if (presXml) {
    const pdoc = safeParseXml(presXml);
    const sz = getFirstLocal(pdoc, "sldSz");
    if (sz) {
      slideW = Number(sz.getAttribute("cx")) || slideW;
      slideH = Number(sz.getAttribute("cy")) || slideH;
    }
    const presRelsKey = findArchiveKeyCI(archive.xml, "ppt/_rels/presentation.xml.rels");
    const presRels = presRelsKey ? parseRelsMap(archive.xml[presRelsKey], "ppt") : {};
    for (const sId of getXmlByLocalName(pdoc, "sldId")) {
      const rId = sId.getAttribute("r:id") || sId.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
      const target = rId ? findArchiveKeyCI(archive.xml, presRels[rId]) : null;
      if (target) orderedSlideKeys.push(target);
    }
  }
  const baseTheme = parseThemeColors(archive.xml);
  const slideKeys = orderedSlideKeys.length
    ? orderedSlideKeys
    : Object.keys(archive.xml)
        .filter((k) => /^ppt\/slides\/slide\d+\.xml$/i.test(k.replace(/\\/g, "/")))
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
    const sRelsKey = findArchiveKeyCI(archive.xml, `ppt/slides/_rels/${slideFile}.rels`);
    const rels = sRelsKey ? parseRelsMap(archive.xml[sRelsKey], "ppt/slides") : {};
    const layoutRaw = Object.values(rels).find((p) => /slideLayout/i.test(p));
    const layoutPath = layoutRaw ? findArchiveKeyCI(archive.xml, layoutRaw) : null;
    const layoutFile = layoutPath ? layoutPath.split("/").pop() : "";
    const lRelsKey = layoutFile ? findArchiveKeyCI(archive.xml, `ppt/slideLayouts/_rels/${layoutFile}.rels`) : null;
    const layoutRels = lRelsKey ? parseRelsMap(archive.xml[lRelsKey], "ppt/slideLayouts") : {};
    const masterRaw = Object.values(layoutRels).find((p) => /slideMaster/i.test(p));
    const masterPath = masterRaw ? findArchiveKeyCI(archive.xml, masterRaw) : findArchiveKeyCI(archive.xml, "ppt/slideMasters/slideMaster1.xml");
    const masterFile = masterPath ? masterPath.split("/").pop() : "";
    const mRelsKey = masterFile ? findArchiveKeyCI(archive.xml, `ppt/slideMasters/_rels/${masterFile}.rels`) : null;
    const masterRels = mRelsKey ? parseRelsMap(archive.xml[mRelsKey], "ppt/slideMasters") : {};

    const doc = safeParseXml(archive.xml[key]);
    const layoutDoc = layoutPath ? safeParseXml(archive.xml[layoutPath]) : null;
    const masterDoc = masterPath ? safeParseXml(archive.xml[masterPath]) : null;

    const theme = { ...baseTheme };
    const clrMap = getFirstLocal(masterDoc, "clrMap");
    if (clrMap) {
      for (const attr of Array.from(clrMap.attributes || [])) {
        if (theme[attr.value]) theme[attr.name] = theme[attr.value];
      }
    }
    const layoutPh = layoutPath ? parseLayoutPlaceholders(archive.xml[layoutPath]) : {};
    const masterPh = masterPath ? parseLayoutPlaceholders(archive.xml[masterPath]) : {};

    let bgColor = theme.bg1 || "#ffffff";
    let bgMediaPath = "";
    const bgSources = [
      { node: getFirstLocal(doc, "bg"), relMap: rels },
      { node: getFirstLocal(layoutDoc, "bg"), relMap: layoutRels },
      { node: getFirstLocal(masterDoc, "bg"), relMap: masterRels },
    ];
    for (const src of bgSources) {
      if (!src.node) continue;
      const blip = getFirstLocal(src.node, "blip");
      const rId = blip?.getAttribute("r:embed") || blip?.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "embed");
      if (rId && src.relMap[rId]) {
        const mKey = findArchiveKeyCI(archive.index, src.relMap[rId]);
        if (mKey) { bgMediaPath = mKey; break; }
      }
      const resolvedBg = resolveFillCss(src.node, theme) || resolveColorNode(src.node, theme);
      if (resolvedBg) { bgColor = resolvedBg; break; }
    }

    const elements = [];
    function resolveBox(xfrmEl, phType, cx = 0, cy = 0, cw = slideW, ch = slideH) {
      const off = getFirstLocal(xfrmEl, "off");
      const ext = getFirstLocal(xfrmEl, "ext");
      const rot = Number(xfrmEl?.getAttribute("rot") || 0) / 60000;
      if (off && ext && cw > 0 && ch > 0) {
        const ox = Number(off.getAttribute("x") || 0);
        const oy = Number(off.getAttribute("y") || 0);
        const ocx = Number(ext.getAttribute("cx") || 0);
        const ocy = Number(ext.getAttribute("cy") || 0);
        return {
          x: (ox - cx) / cw,
          y: (oy - cy) / ch,
          w: Math.max(0.008, ocx / cw),
          h: Math.max(0.008, ocy / ch),
          rot,
        };
      }
      const phRec = (phType && layoutPh[phType]) || (phType && masterPh[phType]);
      if (phRec) {
        return { x: phRec.x / slideW, y: phRec.y / slideH, w: phRec.cx / slideW, h: phRec.cy / slideH, rot };
      }
      return { ...defaultPhBox(phType), rot };
    }

    function walkNodes(containerEl, gx = 0, gy = 0, gw = 1, gh = 1, cx = 0, cy = 0, cw = slideW, ch = slideH) {
      if (!containerEl) return;
      for (const child of containerEl.children) {
        const tag = child.tagName.split(":").pop();
        if (tag === "grpSp") {
          const gXfrm = getFirstLocal(getFirstLocal(child, "grpSpPr"), "xfrm");
          const off = getFirstLocal(gXfrm, "off");
          const ext = getFirstLocal(gXfrm, "ext");
          const chOff = getFirstLocal(gXfrm, "chOff");
          const chExt = getFirstLocal(gXfrm, "chExt");
          if (off && ext && cw > 0 && ch > 0) {
            const nx = gx + ((Number(off.getAttribute("x") || 0) - cx) / cw) * gw;
            const ny = gy + ((Number(off.getAttribute("y") || 0) - cy) / ch) * gh;
            const nw = (Number(ext.getAttribute("cx") || cw) / cw) * gw;
            const nh = (Number(ext.getAttribute("cy") || ch) / ch) * gh;
            const nextCx = chOff ? Number(chOff.getAttribute("x") || 0) : cx;
            const nextCy = chOff ? Number(chOff.getAttribute("y") || 0) : cy;
            const nextCw = chExt ? Math.max(1, Number(chExt.getAttribute("cx") || cw)) : cw;
            const nextCh = chExt ? Math.max(1, Number(chExt.getAttribute("cy") || ch)) : ch;
            walkNodes(child, nx, ny, nw, nh, nextCx, nextCy, nextCw, nextCh);
          } else {
            walkNodes(child, gx, gy, gw, gh, cx, cy, cw, ch);
          }
        } else if (tag === "sp" || tag === "cxnSp") {
          const ph = getFirstLocal(child, "ph");
          const phType = ph?.getAttribute("type") || ph?.getAttribute("idx") || "";
          const spPr = getFirstLocal(child, "spPr");
          const box = resolveBox(getFirstLocal(spPr, "xfrm"), phType, cx, cy, cw, ch);
          const hasNoFill = getXmlByLocalName(spPr, "noFill").length > 0;
          let fillCss = hasNoFill ? null : resolveFillCss(spPr, theme);
          if (!fillCss && !hasNoFill && tag === "sp") {
            const styleFill = getFirstLocal(getFirstLocal(child, "style"), "fillRef");
            if (styleFill && styleFill.getAttribute("idx") !== "0") fillCss = resolveColorNode(styleFill, theme);
          }
          const lnNode = getFirstLocal(spPr, "ln");
          const lnColor = lnNode && !getXmlByLocalName(lnNode, "noFill").length ? resolveColorNode(lnNode, theme) : null;
          const rounded = getFirstLocal(spPr, "prstGeom")?.getAttribute("prst") === "roundRect";
          const anchor = getFirstLocal(child, "bodyPr")?.getAttribute("anchor") || "t";
          const defaultSz = phType.includes("Title") || phType === "title" ? 28 : 14;
          const defaultBold = phType.includes("Title") || phType === "title";

          const paragraphs = getXmlByLocalName(child, "p")
            .map((p) => {
              const pPr = getFirstLocal(p, "pPr");
              const algn = pPr?.getAttribute("algn") || (phType === "ctrTitle" || phType === "subTitle" ? "ctr" : "l");
              const defRPr = getFirstLocal(pPr, "defRPr");
              const buChar = getFirstLocal(pPr, "buChar")?.getAttribute("char");
              const buAuto = getFirstLocal(pPr, "buAutoNum");
              const runs = [];
              if (buChar || buAuto) {
                runs.push({ text: `${buChar || "•"} `, szPt: defaultSz, bold: false, color: theme.tx1 });
              }
              for (const pChild of p.children) {
                const pTag = pChild.tagName.split(":").pop();
                if (pTag === "r" || pTag === "fld") {
                  const txt = getXmlByLocalName(pChild, "t").map((t) => t.textContent || "").join("");
                  if (!txt) continue;
                  const rPr = getFirstLocal(pChild, "rPr") || defRPr;
                  const szPt = rPr?.getAttribute("sz")
                    ? Number(rPr.getAttribute("sz")) / 100
                    : defRPr?.getAttribute("sz") ? Number(defRPr.getAttribute("sz")) / 100 : defaultSz;
                  const bold = rPr ? rPr.getAttribute("b") === "1" : defaultBold;
                  const italic = rPr?.getAttribute("i") === "1";
                  const underline = Boolean(rPr?.getAttribute("u") && rPr.getAttribute("u") !== "none");
                  const clr =
                    resolveColorNode(getFirstLocal(rPr, "solidFill"), theme) ||
                    resolveColorNode(getFirstLocal(defRPr, "solidFill"), theme) ||
                    theme.tx1;
                  runs.push({ text: txt, szPt, bold, italic, underline, color: clr });
                } else if (pTag === "br") {
                  runs.push({ br: true });
                }
              }
              const fullText = runs.map((r) => (r.br ? " " : r.text)).join("");
              const primaryRun = runs.find((r) => !r.br) || { szPt: defaultSz, bold: defaultBold, color: theme.tx1 };
              return { text: fullText, runs, algn, szPt: primaryRun.szPt, bold: primaryRun.bold, color: primaryRun.color };
            })
            .filter((p) => p.text.trim().length > 0);

          if (fillCss || lnColor || paragraphs.length) {
            elements.push({
              type: "shape",
              x: gx + box.x * gw,
              y: gy + box.y * gh,
              w: box.w * gw,
              h: box.h * gh,
              rotDeg: box.rot || 0,
              bg: fillCss || "transparent",
              borderClr: lnColor,
              rounded,
              anchor,
              paragraphs,
            });
          }
        } else if (tag === "pic") {
          const box = resolveBox(getFirstLocal(getFirstLocal(child, "spPr"), "xfrm"), "", cx, cy, cw, ch);
          const blip = getFirstLocal(child, "blip");
          const rId = blip?.getAttribute("r:embed") || blip?.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "embed");
          const mediaRaw = rId ? rels[rId] : "";
          const mediaPath = mediaRaw ? findArchiveKeyCI(archive.index, mediaRaw) : "";
          if (mediaPath) {
            elements.push({ type: "pic", x: gx + box.x * gw, y: gy + box.y * gh, w: box.w * gw, h: box.h * gh, rotDeg: box.rot || 0, mediaPath });
          }
        } else if (tag === "graphicFrame") {
          const tbl = getFirstLocal(child, "tbl");
          if (tbl) {
            const box = resolveBox(getFirstLocal(child, "xfrm"), "", cx, cy, cw, ch);
            const rows = getXmlByLocalName(tbl, "tr").map((tr) =>
              getXmlByLocalName(tr, "tc").map((tc) =>
                getXmlByLocalName(tc, "t").map((t) => t.textContent || "").join(" ").trim(),
              ),
            );
            elements.push({ type: "table", x: gx + box.x * gw, y: gy + box.y * gh, w: box.w * gw, h: box.h * gh, rows });
          }
        }
      }
    }

    walkNodes(getFirstLocal(doc, "spTree"));
    return { num: idx + 1, bgColor, bgMediaPath, elements };
  });

  return { aspect: slideW / slideH, slidePtW, slides };
}

function buildDocxHtml(archive) {
  const relsKey = findArchiveKeyCI(archive.xml, "word/_rels/document.xml.rels");
  const rels = parseRelsMap(relsKey ? archive.xml[relsKey] : null, "word");
  const docKey = findArchiveKeyCI(archive.xml, "word/document.xml");
  const doc = safeParseXml(docKey ? archive.xml[docKey] : null);
  const body = getFirstLocal(doc, "body");
  if (!body) return "<p>Empty Word document.</p>";

  const parts = [];
  const collectRuns = (el) => {
    const out = [];
    for (const ch of el.childNodes) {
      if (ch.nodeType !== 1) continue;
      const cTag = ch.tagName.split(":").pop();
      if (cTag === "r") {
        const txt = getXmlByLocalName(ch, "t").map((t) => t.textContent || "").join("");
        if (!txt) continue;
        const rPr = getFirstLocal(ch, "rPr");
        const isBold = Boolean(getFirstLocal(rPr, "b"));
        const isItalic = Boolean(getFirstLocal(rPr, "i"));
        const uNode = getFirstLocal(rPr, "u");
        const isUnder = Boolean(uNode && uNode.getAttribute("w:val") !== "none" && uNode.getAttribute("val") !== "none");
        const clrAttr = getFirstLocal(rPr, "color")?.getAttribute("w:val") || getFirstLocal(rPr, "color")?.getAttribute("val");
        let styled = escapeHtml(txt);
        if (isBold) styled = `<strong>${styled}</strong>`;
        if (isItalic) styled = `<em>${styled}</em>`;
        if (isUnder) styled = `<u>${styled}</u>`;
        if (clrAttr && /^[0-9A-Fa-f]{6}$/.test(clrAttr) && clrAttr.toLowerCase() !== "auto") {
          styled = `<span style="color:#${clrAttr};">${styled}</span>`;
        }
        out.push(styled);
      } else if (cTag === "hyperlink") {
        const inner = collectRuns(ch);
        const rId = ch.getAttribute("r:id") || ch.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
        const href = rId ? rels[rId] : "";
        if (inner) {
          if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) {
            out.push(`<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`);
          } else {
            out.push(inner);
          }
        }
      } else if (cTag === "ins") {
        const insTxt = getXmlByLocalName(ch, "t").map((t) => t.textContent || "").join("");
        if (insTxt) out.push(`<ins style="background:rgba(16,185,129,0.16);color:#047857;text-decoration:underline;">${escapeHtml(insTxt)}</ins>`);
      } else if (cTag === "del") {
        const delTxt = getXmlByLocalName(ch, "delText").map((t) => t.textContent || "").join("");
        if (delTxt) out.push(`<del style="background:rgba(239,68,68,0.14);color:#b91c1c;">${escapeHtml(delTxt)}</del>`);
      } else if (cTag === "sdt" || cTag === "sdtContent") {
        out.push(collectRuns(ch));
      }
    }
    return out.join("");
  };

  const walkNode = (node) => {
    const tag = node.tagName.split(":").pop();
    if (tag === "sdt") {
      const content = getFirstLocal(node, "sdtContent");
      if (content) Array.from(content.children).forEach(walkNode);
      return;
    }
    if (tag === "p") {
      const pStyle = getFirstLocal(node, "pStyle");
      const styleVal = pStyle?.getAttribute("w:val") || pStyle?.getAttribute("val") || "";
      const hasBullet = Boolean(getFirstLocal(node, "numPr"));
      for (const bl of getXmlByLocalName(node, "blip")) {
        const rId = bl.getAttribute("r:embed") || bl.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "embed");
        const mRaw = rId ? rels[rId] : "";
        const mKey = mRaw ? findArchiveKeyCI(archive.bin, mRaw) : null;
        if (mKey && archive.bin[mKey]) {
          const url = trackBlobUrl(URL.createObjectURL(new Blob([archive.bin[mKey]], { type: mediaMime(mKey) })));
          parts.push(`<img src="${url}" alt="Embedded image" />`);
        }
      }
      const runs = collectRuns(node);
      if (runs.trim()) {
        const prefix = hasBullet ? "&bull; " : "";
        if (/Heading1|Title/i.test(styleVal)) parts.push(`<h1>${prefix}${runs}</h1>`);
        else if (/Heading2/i.test(styleVal)) parts.push(`<h2>${prefix}${runs}</h2>`);
        else if (/Heading3/i.test(styleVal)) parts.push(`<h3>${prefix}${runs}</h3>`);
        else parts.push(`<p>${prefix}${runs}</p>`);
      }
    } else if (tag === "tbl") {
      const rows = getXmlByLocalName(node, "tr")
        .map((tr) => {
          const cells = getXmlByLocalName(tr, "tc").map((tc) =>
            escapeHtml(getXmlByLocalName(tc, "t").map((t) => t.textContent || "").join(" ").trim()),
          );
          return `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
        })
        .join("");
      parts.push(`<table>${rows}</table>`);
    }
  };

  Array.from(body.children).forEach(walkNode);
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

  if (/\.(pages|numbers|key|keynote)$/i.test(lower)) {
    const archive = await extractZipArchive(f.bytes, true, true);
    const pdfEntries = Object.entries(archive.bin)
      .filter(
        ([name, bytes]) =>
          /\.pdf$/i.test(name) &&
          bytes.length >= 5 &&
          String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-",
      )
      .sort(([a], [b]) => (/preview|quicklook/i.test(a) ? 0 : 1) - (/preview|quicklook/i.test(b) ? 0 : 1));
    if (pdfEntries.length) {
      return pdfEntries[0][1];
    }
    const imgEntries = Object.entries(archive.bin)
      .filter(([name]) => /\.(png|jpe?g)$/i.test(name))
      .sort(([a], [b]) => a.localeCompare(b));
    if (imgEntries.length) {
      for (const [mPath, mBytes] of imgEntries.slice(0, 30)) {
        try {
          const emb = await embedRawMediaForPdf(outDoc, mBytes, mPath);
          const pg = outDoc.addPage([595, 842]);
          const sc = Math.min(555 / emb.width, 802 / emb.height);
          const dw = emb.width * sc, dh = emb.height * sc;
          pg.drawImage(emb, { x: (595 - dw) / 2, y: (842 - dh) / 2, width: dw, height: dh });
        } catch {}
      }
      if (outDoc.getPageCount() > 0) return await outDoc.save();
    }
    throw new Error(`No embedded PDF or preview images found in ${f.name}. Export as PDF from Apple Pages/Keynote/Numbers first.`);
  }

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
        ".pdf,image/*,.docx,.pptx,.xlsx,.xlsm,.xls,.pages,.numbers,.key,.keynote,.txt,.md,.csv,.json,.log",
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
    multiple: true,
    dropTitle: "Drop PDFs or Photos (JPG/PNG) Here",
    dropSub: "Binary-search compression shrinks single or batch files under your exact KB limit locally.",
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
      "Choose a PDF, mark sensitive areas, review pages, then flatten and download a redacted copy.",
  },
  organize: {
    title: "Merge, Split & Rotate",
    insTitle: "Review & Export",
    accept: ".pdf,image/*",
    multiple: true,
    dropTitle: "Drop Multiple PDFs and/or Photos Together",
    dropSub:
      "Add PDFs or photos, arrange the pages, then export one merged PDF offline.",
  },
  compare: {
    title: "Side-by-Side PDF Compare",
    insTitle: "Diff Controls",
    accept: ".pdf",
    multiple: false,
    dropTitle: "Choose Document A and Document B Below",
    dropSub: "Inspect page changes and pixel diffs in this browser; documents are not sent to Pannavic.",
  },
  integrity: {
    title: "AES-256 PDF Lock, Scrub & Verify",
    insTitle: "Password & Metadata",
    accept: ".pdf,image/*,*/*",
    multiple: false,
    dropTitle: "Drop Any PDF, Photo, or Document",
    dropSub:
      "Create standard AES-256 password-protected PDFs from PDFs or photos, unlock existing password-protected PDFs, flatten hidden PDF content, remove image metadata, or verify SHA-256.",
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
  if (!Array.from(fileList || []).length) return;
  return withStatusHandled(() => processIncomingFiles(fileList));
}

async function processIncomingFiles(fileList) {
  const arr = Array.from(fileList || []);
  if (!arr.length) return;
  if (studioView?.hidden) {
    openTool("reader");
  }
  const totalBytes = arr.reduce((total, file) => total + file.size, 0);
  const memoryWarningThreshold = state.lowRam ? 64 * 1024 * 1024 : 256 * 1024 * 1024;
  if (
    totalBytes > memoryWarningThreshold &&
    !window.confirm(
      `${fmtSize(totalBytes)} of input files may exceed this browser tab's safe memory budget. Processing can be slow or the tab may close. Continue anyway?`,
    )
  ) {
    setStatus("Opening files cancelled before reading them into memory.");
    if (primaryInput) primaryInput.value = "";
    return STATUS_CANCELLED;
  }
  state.cancelRequested = false;
  setStatus(`Reading ${arr.length} file(s) locally...`);

  if (state.tool === "organize") {
    const thumbScale = state.lowRam ? 0.24 : 0.35;
    const placeholderThumb =
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="198" viewBox="0 0 140 198"><rect width="140" height="198" rx="8" fill="#f1f5f9"/><rect x="18" y="26" width="104" height="12" rx="4" fill="#cbd5e1"/><rect x="18" y="48" width="84" height="10" rx="4" fill="#e2e8f0"/><rect x="18" y="66" width="96" height="10" rx="4" fill="#e2e8f0"/></svg>',
      );
    for (const f of arr) {
      const bytes = new Uint8Array(await f.arrayBuffer());
      try {
        assertSafeDocumentBytes(bytes, f.name);
      } catch (err) {
        reportPillError();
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
          if (!err?.isCancelled) reportPillError();
          setStatus(
            err?.isCancelled
              ? `Skipped locked PDF "${f.name}".`
              : `Unable to open "${f.name}".`,
          );
          state.files.pop();
          continue;
        }
        const lazyMode =
          pdfDoc.numPages > 40 || state.orgPages.length + pdfDoc.numPages > 60;
        for (let p = 1; p <= pdfDoc.numPages; p++) {
          if (state.cancelRequested) break;
          if (lazyMode) {
            state.orgPages.push({
              kind: "pdf",
              fileIdx: fIdx,
              pageIdx: p - 1,
              rotate: 0,
              thumbUrl: placeholderThumb,
              pendingThumb: true,
              label: `${f.name} · P${p}`,
            });
            if (p % 100 === 0) {
              setStatus(`Queued ${state.orgPages.length} pages locally...`);
              await yieldUi();
            }
          } else {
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
              pendingThumb: false,
              label: `${f.name} · P${p}`,
            });
            freeCanvas(c);
            page.cleanup();
            if (p % 10 === 0) await yieldUi();
          }
        }
      } else if (f.type.startsWith("image/")) {
        const imgObj = await fileToImage(f);
        state.orgPages.push({
          kind: "img",
          fileIdx: fIdx,
          pageIdx: 0,
          rotate: 0,
          thumbUrl: imgObj.url,
          pendingThumb: false,
          label: f.name,
        });
      }
    }
    setStatus(`Loaded ${state.orgPages.length} total page(s) locally.`);
    await renderCurrentTool();
    return;
  }

  if (state.tool === "convert" || state.tool === "compress") {
    state.files = [];
    for (const f of arr) {
      const lower = f.name.toLowerCase();
      const isPdfFile = f.type === "application/pdf" || lower.endsWith(".pdf");
      const isImgFile =
        f.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/i.test(lower);
      if (state.tool === "compress" && !isPdfFile && !isImgFile) {
        setStatus("Target-KB Compress accepts PDF or Image files.");
        return STATUS_CANCELLED;
      }
      const b = new Uint8Array(await f.arrayBuffer());
      try {
        assertSafeDocumentBytes(b, f.name);
      } catch (err) {
        reportPillError();
        setStatus(err.message);
        return;
      }
      state.files.push({ name: f.name, bytes: b, type: f.type });
    }
    setStatus(
      state.tool === "compress"
        ? `Loaded ${state.files.length} file(s) for compression.`
        : `Loaded ${state.files.length} file(s) for conversion.`,
    );
    await renderCurrentTool();
    return;
  }

  const f = arr[0];
  const lower = f.name.toLowerCase();
  const isPdfFile = f.type === "application/pdf" || lower.endsWith(".pdf");
  const isImgFile =
    f.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/i.test(lower);
  if ((state.tool === "printsaver" || state.tool === "redact") && !isPdfFile) {
    setStatus("Please choose a .pdf file for this tool.");
    return STATUS_CANCELLED;
  }
  if (state.tool === "compress" && !isPdfFile && !isImgFile) {
    setStatus("Target-KB Compress accepts PDF or Image files.");
    return STATUS_CANCELLED;
  }
  const bytes = new Uint8Array(await f.arrayBuffer());
  try {
    assertSafeDocumentBytes(bytes, f.name);
  } catch (err) {
    reportPillError();
    setStatus(err.message);
    return;
  }
  const fileRec = { name: f.name, bytes, type: f.type };
  state.files = [fileRec];
  state.redactRects = {};
  state.readerStrokes = {};
  state.readerTexts = {};
  state.readerSigs = {};
  terminateOcrWorker();
  state.readerDrawerOpen = false;
  state.readerDrawerTab = "pages";
  state.readerFindOpen = false;
  state.readerFindQuery = "";
  state.readerFindMatches = [];
  state.readerFindIdx = 0;
  state.redactPage = 1;
  state.readerPage = 1;
  state.readerTextOut = "";
  await destroySharedPdf();
  if (state.tool === "redact" && isPdfFile) {
    try {
      state.redactPdfDoc = await openPdfDocSmart(fileRec);
    } catch (err) {
      if (!err?.isCancelled) reportPillError();
      setStatus(
        err?.isCancelled
          ? "Password required to redact locked PDF."
          : "Unable to load PDF.",
      );
    }
  }
  setStatus(`Loaded ${f.name} (${fmtSize(bytes.length)}) locally.`);
  await renderCurrentTool();
}

async function createReaderImagePreviewUrl(fileRecord) {
  const blob = new Blob([fileRecord.bytes], {
    type: fileRecord.type || "image/jpeg",
  });
  if (
    !state.lowRam ||
    typeof createImageBitmap !== "function" ||
    !["image/jpeg", "image/png", "image/webp"].includes(fileRecord.type)
  ) {
    return trackBlobUrl(URL.createObjectURL(blob));
  }

  const bitmap = await createImageBitmap(blob, {
    resizeWidth: 1600,
    resizeQuality: "medium",
  });
  const canvas = document.createElement("canvas");
  try {
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not create an image preview canvas.");
    if (fileRecord.type !== "image/png") {
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(bitmap, 0, 0);
    const previewBlob = await new Promise((resolve, reject) => {
      canvas.toBlob(
        (result) =>
          result
            ? resolve(result)
            : reject(new Error("Could not encode the image preview.")),
        fileRecord.type === "image/png" ? "image/png" : "image/jpeg",
        0.84,
      );
    });
    return trackBlobUrl(URL.createObjectURL(previewBlob));
  } finally {
    freeCanvas(canvas);
    bitmap.close();
  }
}

function generateSamplePdfBytes() {
  const binary = atob(SAMPLE_PDF_BASE64);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

document
  .getElementById("loadSampleBtn")
  ?.addEventListener("click", withStatusHandler(async () => {
    const bytes = await generateSamplePdfBytes();
    state.files = [
      {
        name: "Pannavic_Interactive_Sample.pdf",
        bytes,
        type: "application/pdf",
      },
    ];
    state.redactRects = {};
    state.readerStrokes = {};
    state.readerTexts = {};
    state.readerSigs = {};
    terminateOcrWorker();
    state.readerDrawerOpen = false;
    state.readerDrawerTab = "pages";
    state.readerFindOpen = false;
    state.readerFindQuery = "";
    state.readerFindMatches = [];
    state.readerFindIdx = 0;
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
    await renderCurrentTool();
  }));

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
const readerFullscreenBtn = document.getElementById("readerFullscreenBtn");
let readerResizeTimer = null;
let readerRenderGeneration = 0;

window.addEventListener("resize", () => {
  const readerFile = state.files[0];
  if (
    state.tool !== "reader" ||
    !readerFile ||
    !(readerFile.type === "application/pdf" || /\.pdf$/i.test(readerFile.name))
  ) {
    return;
  }
  clearTimeout(readerResizeTimer);
  readerResizeTimer = setTimeout(() => renderReader(), 160);
});

readerFullscreenBtn?.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await (workspaceStage || document.getElementById("studioView"))?.requestFullscreen();
    }
  } catch {
    setStatus("Full Screen is not supported or was blocked by this browser.");
  }
});

document.addEventListener("fullscreenchange", () => {
  if (!readerFullscreenBtn) return;
  const active = Boolean(document.fullscreenElement);
  readerFullscreenBtn.innerHTML = active
    ? "&times; Exit Full Screen"
    : "&#x26F6; Full Screen";
  readerFullscreenBtn.title = active ? "Exit Full Screen" : "Enter Full Screen";
  readerFullscreenBtn.setAttribute(
    "aria-label",
    active ? "Exit Full Screen" : "Enter Full Screen",
  );
  if (state.tool === "reader" && state.files.length > 0) {
    setTimeout(() => renderReader(), 80);
  }
});

function getDirtyToolsMap() {
  return {
    reader:
      (state.readerMarks?.length || 0) > 0 ||
      Object.keys(state.readerTextNotes || {}).length > 0,
    redact: Object.values(state.redactions || {}).some(
      (a) => Array.isArray(a) && a.length > 0,
    ),
    organize: state.orgPages?.some(
      (p) => p.rotate !== 0 || p.kind === "blank",
    ),
  };
}

function updateToolDirtyIndicators(hasLoadedOverride) {
  const dirty = getDirtyToolsMap();
  document.querySelectorAll(".nav-pill[data-tool]").forEach((pill) => {
    const t = pill.dataset.tool;
    pill.dataset.dirty = dirty[t] ? "true" : "false";
  });
  const statePill = document.getElementById("sessionStatePill");
  if (!statePill) return;
  const hasLoaded =
    typeof hasLoadedOverride === "boolean"
      ? hasLoadedOverride
      : state.files.length > 0 || state.orgPages.length > 0;
  if (!hasLoaded || !state.files.length) {
    statePill.hidden = true;
    return;
  }
  const dirtyEntries = Object.entries(dirty)
    .filter(([, isD]) => isD)
    .map(([k]) => (k === "organize" ? "Merge" : k[0].toUpperCase() + k.slice(1)));
  statePill.hidden = false;
  if (!dirtyEntries.length) {
    statePill.dataset.state = "clean";
    statePill.textContent = "Original file";
    statePill.title = "Working on unmodified original file";
  } else if (dirty[state.tool]) {
    statePill.dataset.state = "dirty";
    statePill.textContent = "Unsaved edits";
    statePill.title = "Unexported edits in this tool (original file is untouched until saved)";
  } else {
    statePill.dataset.state = "dirty";
    statePill.textContent = `Original file • Unsaved in ${dirtyEntries.join(", ")}`;
    statePill.title = "Tools do not overwrite each other; unsaved edits remain in the marked tab";
  }
}

if (workspaceStage && !workspaceStage.dataset.dirtyBound) {
  workspaceStage.dataset.dirtyBound = "1";
  workspaceStage.addEventListener("pointerup", () => {
    setTimeout(() => updateToolDirtyIndicators(), 40);
  });
  inspectorBody?.addEventListener("click", () => {
    setTimeout(() => updateToolDirtyIndicators(), 40);
  });
}

async function renderCurrentTool() {
  if (state.tool !== "reader") readerRenderGeneration++;
  revokeTransientUrls();
  const meta = TOOL_META[state.tool];
  toolHeading.textContent = meta.title;
  const fmtBadge = document.getElementById("loadedFormatBadge");
  if (fmtBadge) {
    const activeName = state.files[0]?.name || state.orgPages[0]?.label || "";
    const ext = activeName.toLowerCase().match(/\.([a-z0-9]+)(?:\s|$)/)?.[1] || "";
    if (!activeName || !ext) {
      fmtBadge.hidden = true;
    } else {
      fmtBadge.hidden = false;
      fmtBadge.textContent = ext.toUpperCase();
      fmtBadge.className = "format-badge " + (
        ext === "pdf" ? "fmt-pdf"
        : /^(xlsx|xlsm|xls|csv)$/.test(ext) ? "fmt-xlsx"
        : /^docx?$/.test(ext) ? "fmt-docx"
        : /^pptx?$/.test(ext) ? "fmt-pptx"
        : /^(png|jpe?g|webp|gif|bmp|heic|heif)$/.test(ext) ? "fmt-img"
        : ""
      );
    }
  }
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
  studioColumns?.classList.toggle("has-loaded", hasLoaded);
  studioView?.classList.toggle("has-loaded", hasLoaded);
  studioColumns?.classList.toggle(
    "reader-mode",
    state.tool === "reader" && hasLoaded,
  );
  updateToolDirtyIndicators(hasLoaded);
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
  if (readerFullscreenBtn) {
    readerFullscreenBtn.hidden = !(
      state.tool === "reader" &&
      state.files.length > 0 &&
      document.fullscreenEnabled
    );
  }
  const sampleBtn = document.getElementById("loadSampleBtn");
  if (sampleBtn) sampleBtn.hidden = state.tool !== "reader";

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
function buildFolioTopbar({ fileName, iconSvg, toggleBtnHtml = "", centerHtml = "", rightHtml = "" }) {
  return `
    <header class="folio-topbar">
      <div class="folio-topbar-left">
        <button class="folio-icon-btn" id="folioBackBtn" type="button" title="Back to All Tools" aria-label="Back to All Tools">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        ${toggleBtnHtml}
        <div class="folio-doc-meta">
          ${iconSvg}
          <span class="folio-doc-name" title="${escapeHtml(fileName)}">${escapeHtml(fileName)}</span>
          <span class="folio-offline-chip">Local file</span>
        </div>
        <label class="folio-open-chip" for="primaryFileInput" title="Open another file">+ Open</label>
      </div>
      <div class="folio-topbar-center">${centerHtml}</div>
      <div class="folio-topbar-right">${rightHtml}</div>
    </header>`;
}

async function renderReader() {
  const renderGeneration = ++readerRenderGeneration;
  const f = state.files[0];
  const lower = f ? f.name.toLowerCase() : "";
  const isPdf = f && (f.type === "application/pdf" || lower.endsWith(".pdf"));
  const isIwork = f && /\.(pages|numbers|key|keynote)$/i.test(lower);
  let iworkPreview = null;
  if (isIwork) {
    try {
      const archive = await extractZipArchive(f.bytes, false, true);
      const pdfEntries = Object.entries(archive.bin)
        .filter(([name, bytes]) =>
          /\.pdf$/i.test(name) &&
          bytes.length >= 5 &&
          String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-",
        )
        .sort(([nameA], [nameB]) => {
          const score = (name) =>
            /preview|quicklook/i.test(name) ? 0 :
            /pdf/i.test(name) ? 1 : 2;
          return score(nameA) - score(nameB);
        });
      if (pdfEntries.length) {
        iworkPreview = {
          name: pdfEntries[0][0],
          bytes: pdfEntries[0][1],
          type: "application/pdf",
        };
      }
    } catch {}
  }
  if (renderGeneration !== readerRenderGeneration) return;
  syncReaderImmersive();
  const effectivePdf = isPdf || iworkPreview;
  const pdfFile = iworkPreview || f;
  const isDocx = f && lower.endsWith(".docx");
  const isPptx = f && lower.endsWith(".pptx");
  const isXlsx = f && (lower.endsWith(".xlsx") || lower.endsWith(".xlsm"));
  const isLegacyXls = f && lower.endsWith(".xls");
  const isImg = f && f.type.startsWith("image/");
  const isCsv = f && lower.endsWith(".csv");
  const isJson = f && lower.endsWith(".json");
  const isTextLike =
    f && !isPdf && !isIwork && !isDocx && !isPptx && !isXlsx && !isLegacyXls && !isImg;

  state.readerCursorMode = state.readerCursorMode || "pan";
  state.readerFitMode = state.readerFitMode || "page";
  state.readerViewMode = state.readerViewMode || "scroll";
  state.readerInkColor = state.readerInkColor || "#0A66FF";
  state.readerInkWidth = state.readerInkWidth || 3;
  state.readerHiliteColor = state.readerHiliteColor || "rgba(250, 204, 21, 0.42)";
  state.readerHiliteWidth = state.readerHiliteWidth || 18;
  state.readerRotate = state.readerRotate || 0;
  state.readerStrokes = state.readerStrokes || {};
  state.readerTexts = state.readerTexts || {};
  state.readerSigs = state.readerSigs || {};
  state.readerDrawerTab = state.readerDrawerTab || "pages";
  const pillEl = document.getElementById("inspectorPill");
  if (pillEl) pillEl.textContent = f ? fmtSize(f.bytes.length) : "Ready";

  inspectorBody.innerHTML = `
    <div class="grouped-panel tool-file-summary">
      <span class="section-cap">DOCUMENT</span>
      <div class="stat-row"><span>Opened File</span><strong title="${f ? escapeHtml(f.name) : ""}">${f ? escapeHtml(f.name) : "None"}</strong></div>
      <div class="stat-row"><span>Size</span><strong>${f ? fmtSize(f.bytes.length) : "—"}</strong></div>
    </div>
    ${
      effectivePdf
        ? `
      <div class="grouped-panel" style="margin-top:10px;">
        <span class="section-cap">PAGE EXPORT, OCR &amp; FORMS</span>
        <button class="btn-secondary" id="rdExportPngBtn" type="button" style="width:100%;">Save Page ${state.readerPage} as PNG</button>
        <button class="btn-secondary" id="makeSearchablePdfBtn" type="button" style="width:100%;margin-top:6px;">Make Searchable PDF (OCR)</button>
        <div id="rdAcroFormBox" style="margin-top:8px;"></div>
      </div>
    `
        : isDocx || isPptx || isXlsx || isLegacyXls || isCsv || isTextLike
          ? `
      <button class="btn-primary" id="readerOfficeToPdfBtn" style="margin-top:10px;" type="button">Export Document as PDF</button>
    `
          : ""
    }
  `;

  if (!f) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Open a <strong>PDF, Word (.docx), PowerPoint (.pptx), Apple iWork file, CSV table, JSON, Markdown, or Photo</strong> above.</p>`;
    return;
  }

  if (isIwork && !iworkPreview) {
    workspaceStage.innerHTML = `
      <div class="stat-card">
        <strong>No readable PDF preview is embedded in ${escapeHtml(f.name)}.</strong>
        <p style="margin:6px 0 0;color:var(--muted);">Open this file in Pages, Numbers, or Keynote and export it as PDF. The exported PDF can be read, zoomed, marked, and annotated here entirely offline.</p>
      </div>`;
    setStatus("No embedded iWork PDF preview found.");
    return;
  }

  if (effectivePdf) {
    let pdfDoc;
    try {
      pdfDoc = await getSharedPdfDoc(pdfFile);
    } catch (err) {
      if (renderGeneration !== readerRenderGeneration) return;
      workspaceStage.innerHTML = `
        <div class="stat-card">
          <strong>${err?.isCancelled ? "Password required to open this locked PDF." : "Unable to open this PDF."}</strong>
          <button class="btn-primary" id="retryUnlockReaderBtn" type="button" style="width:auto;justify-self:start;padding:9px 16px;">Enter Password to Open</button>
        </div>`;
      document
        .getElementById("retryUnlockReaderBtn")
        ?.addEventListener("click", () => renderReader());
      if (!err?.isCancelled) reportPillError();
      setStatus(
        err?.isCancelled
          ? "Locked PDF waiting for password."
          : "Unable to decode PDF.",
      );
      return;
    }
    if (renderGeneration !== readerRenderGeneration) return;
    state.readerPage = Math.max(1, Math.min(pdfDoc.numPages, state.readerPage));
    setStatus(`Rendering reader page ${state.readerPage} of ${pdfDoc.numPages} locally...`);
    const pg = await pdfDoc.getPage(state.readerPage);
    if (renderGeneration !== readerRenderGeneration) return;
    const baseViewport = pg.getViewport({ scale: 1 });
    const stagePadding = window.innerWidth <= 760 ? 18 : 24;
    const viewportPadding =
      window.innerWidth <= 560
        ? 12
        : Math.max(16, Math.min(34, window.innerWidth * 0.03));
    const availableWidth = Math.max(
      1,
      workspaceStage.clientWidth -
        stagePadding * 2 -
        viewportPadding * 2 -
        4,
    );
    const fsActive = document.fullscreenElement === workspaceStage;
    const availableHeight = Math.max(
      240,
      window.innerHeight - (fsActive ? 72 : window.innerWidth <= 760 ? 150 : 96),
    );
    const fitWidthScale = availableWidth / baseViewport.width;
    const fitPageScale = Math.min(fitWidthScale, availableHeight / baseViewport.height);
    const fitScale =
      state.readerFitMode === "page"
        ? Math.min(2.0, fitPageScale)
        : Math.min(2.0, fitWidthScale);
    const renderScale = state.readerZoom * fitScale;
    const vp = pg.getViewport({ scale: renderScale });
    const maxCanvasPixels = state.lowRam || OS_PROFILE.isIOS ? 4_000_000 : 20_000_000;
    const maxCanvasSide = state.lowRam || OS_PROFILE.isIOS ? 4096 : 8192;
    const dprCap = state.lowRam ? 1 : 3.0;
    const baseDpr = state.lowRam ? 1 : Math.max(2.0, window.devicePixelRatio || 1);
    const dpr = Math.min(
      baseDpr,
      dprCap,
      Math.sqrt(maxCanvasPixels / (vp.width * vp.height)),
      maxCanvasSide / vp.width,
      maxCanvasSide / vp.height,
    );

    const baseCanvas = document.createElement("canvas");
    baseCanvas.width = Math.max(1, Math.round(vp.width * dpr));
    baseCanvas.height = Math.max(1, Math.round(vp.height * dpr));
    await pg.render({
      canvasContext: baseCanvas.getContext("2d"),
      viewport: vp,
      transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null,
    }).promise;
    if (renderGeneration !== readerRenderGeneration) return;
    setStatus(`Showing page ${state.readerPage} of ${pdfDoc.numPages}.`);

    const c = document.createElement("canvas");
    c.width = baseCanvas.width;
    c.height = baseCanvas.height;
    c.style.width = `${Math.round(vp.width)}px`;
    c.style.height = "auto";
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
        ctx.strokeStyle = s.color || (s.mode === "hilite" ? "rgba(250, 204, 21, 0.42)" : "#0A66FF");
        ctx.lineWidth = (s.width || (s.mode === "hilite" ? 18 : 3)) * dpr;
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
      for (const t of state.readerTexts[state.readerPage] || []) {
        ctx.save();
        const fontPx = Math.max(12, Math.round((t.size || 15) * dpr));
        ctx.font = `600 ${fontPx}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.fillStyle = t.color || "#0A66FF";
        ctx.textBaseline = "top";
        ctx.fillText(t.text, t.x * c.width, t.y * c.height);
        ctx.restore();
      }
      for (const sg of state.readerSigs[state.readerPage] || []) {
        if (!sg.img) continue;
        const sw = Math.max(40, c.width * (sg.w || 0.22));
        const sh = sw * (sg.img.naturalHeight / Math.max(1, sg.img.naturalWidth));
        ctx.drawImage(sg.img, sg.x * c.width - sw / 2, sg.y * c.height - sh / 2, sw, sh);
      }
    }
    repaintReaderCanvas();

    const dockSwatches = state.readerCursorMode === "hilite"
      ? [
          ["rgba(250, 204, 21, 0.42)", "#FFD60A", "Yellow highlight"],
          ["rgba(74, 222, 128, 0.38)", "#34C759", "Green highlight"],
          ["rgba(244, 114, 182, 0.38)", "#FF2D55", "Pink highlight"],
        ]
      : [
          ["#0A66FF", "#007AFF", "Blue ink"],
          ["#0F172A", "#0F172A", "Black ink"],
          ["#DC2626", "#FF2D55", "Red ink"],
          ["#16A34A", "#22C55E", "Green ink"],
          ["#9333EA", "#A855F7", "Purple ink"],
        ];

    workspaceStage.innerHTML = `
      <header class="folio-topbar">
        <div class="folio-topbar-left">
          <button class="folio-icon-btn" id="folioBackBtn" type="button" title="Back to All Tools" aria-label="Back to All Tools">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="folio-icon-btn ${state.readerDrawerOpen ? "active" : ""}" id="rdPagesToggle" type="button" title="Toggle Thumbnails & Chapters" aria-label="Toggle Thumbnails & Chapters">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
          </button>
          <div class="folio-doc-meta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            <span class="folio-doc-name" title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</span>
            <span class="folio-offline-chip">Local file</span>
          </div>
          <label class="folio-open-chip" for="primaryFileInput" title="Open another file">+ Open</label>
        </div>
        <div class="folio-topbar-center">
          <div class="folio-pill-group">
            <button class="folio-pill-btn" id="rdPrev" type="button" ${state.readerPage <= 1 ? "disabled" : ""} aria-label="Previous page">&lsaquo;</button>
            <label class="sr-only" for="rdPageJump">Jump to page number</label>
            <input class="folio-page-jump" id="rdPageJump" type="number" min="1" max="${pdfDoc.numPages}" value="${state.readerPage}" />
            <span class="folio-page-total">/ ${pdfDoc.numPages}</span>
            <button class="folio-pill-btn" id="rdNext" type="button" ${state.readerPage >= pdfDoc.numPages ? "disabled" : ""} aria-label="Next page">&rsaquo;</button>
          </div>
          <div class="folio-pill-group" aria-label="Page zoom controls">
            <button class="folio-pill-btn" id="rdZoomOut" type="button" aria-label="Zoom out">&minus;</button>
            <span class="folio-zoom-val" id="rdZoomValue">${Math.round(state.readerZoom * 100)}%</span>
            <button class="folio-pill-btn" id="rdZoomIn" type="button" aria-label="Zoom in">+</button>
          </div>
          <button class="folio-pill-action ${state.readerFitMode === "page" ? "active" : ""}" id="rdFitBtn" type="button" title="Toggle Fit Page / Fit Width">${state.readerFitMode === "page" ? "Fit Page" : "Fit Width"}</button>
          <div class="folio-pill-group" role="group" aria-label="Reading Mode">
            <button class="folio-pill-action ${state.readerViewMode === "single" ? "active" : ""}" data-rd-mode="single" type="button" title="Single Page">Single</button>
            <button class="folio-pill-action ${(state.readerViewMode || "scroll") === "scroll" ? "active" : ""}" data-rd-mode="scroll" type="button" title="Scroll Up &amp; Down">Scroll</button>
            <button class="folio-pill-action ${state.readerViewMode === "book" ? "active" : ""}" data-rd-mode="book" type="button" title="2-Page Book Flip">Book</button>
          </div>
        </div>
        <div class="folio-topbar-right">
          <button class="folio-pill-action ${state.readerDockHidden ? "" : "active"}" id="rdDockToggleBtn" type="button" title="Show/Hide Annotation Dock">Dock</button>
          <label class="sr-only" for="rdToneSelect">Page tone</label>
          <select class="folio-tone-select" id="rdToneSelect" title="Page reading tone">
            <option value="normal" ${state.readerTone === "normal" ? "selected" : ""}>Normal</option>
            <option value="sepia" ${state.readerTone === "sepia" ? "selected" : ""}>Sepia</option>
            <option value="night" ${state.readerTone === "night" ? "selected" : ""}>Night</option>
          </select>
          <button class="folio-pill-action" id="rdPresentBtn" type="button" title="Presentation slideshow mode">Present</button>
          <span id="readerFullscreenSlot"></span>
          <div class="folio-more-wrap">
            <button class="folio-icon-btn" id="folioMoreBtn" type="button" title="More Reader Tools" aria-haspopup="menu" aria-expanded="false" aria-label="More Reader Tools">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
            </button>
            <div class="folio-more-menu" id="folioMoreMenu" role="menu" hidden>
              <button class="folio-more-item" id="rdFindToggle" type="button" role="menuitem">Find in PDF (Ctrl+F)</button>
              <button class="folio-more-item" id="rdRotateBtn" type="button" role="menuitem">Rotate 90&deg; (${state.readerRotate}&deg;)</button>
              <button class="folio-more-item" id="folioExportPngBtn" type="button" role="menuitem">Save Page ${state.readerPage} as PNG</button>
              <button class="folio-more-item" id="rdSpeakBtn" type="button" role="menuitem">Read Page Aloud (Speech)</button>
              <button class="folio-more-item" id="folioOcrBtn" type="button" role="menuitem">Make Searchable PDF (OCR)</button>
              <button class="folio-more-item" id="folioForensicSaveBtn" type="button" role="menuitem">Forensic Clean Save (Purge Metadata)</button>
              <div class="folio-more-sep" aria-hidden="true"></div>
              <div class="folio-more-cap">OPEN CURRENT FILE IN</div>
              <button class="folio-more-item" data-handoff="compress" type="button" role="menuitem">Target-KB Compress &rarr;</button>
              <button class="folio-more-item" data-handoff="redact" type="button" role="menuitem">True Pixel Redaction &rarr;</button>
              <button class="folio-more-item" data-handoff="integrity" type="button" role="menuitem">AES-256 Lock &amp; SHA-256 &rarr;</button>
              <button class="folio-more-item" data-handoff="printsaver" type="button" role="menuitem">Print-Saver Filter &rarr;</button>
              <button class="folio-more-item" data-handoff="organize" type="button" role="menuitem">Merge / Split / Reorder &rarr;</button>
              <div class="folio-more-sep" aria-hidden="true"></div>
              <button class="folio-more-item" id="folioShortcutsBtn" type="button" role="menuitem">Keyboard Shortcuts (?)</button>
            </div>
          </div>
          <button class="folio-save-btn" id="saveAnnotatedPdfBtn" type="button">Save</button>
        </div>
      </header>
      <div class="folio-quickbar" role="toolbar" aria-label="Quick PDF actions">
        <button class="chip-btn" id="rdQuickFindBtn" type="button" title="Ctrl+F">Find</button>
        <button class="chip-btn" id="rdQuickRotateBtn" type="button">Rotate 90&deg;</button>
        <button class="chip-btn" data-handoff="compress" type="button">Compress KB</button>
        <button class="chip-btn" data-handoff="printsaver" type="button">Print-Saver</button>
        <button class="chip-btn" data-handoff="redact" type="button">Redact</button>
        <button class="chip-btn" data-handoff="organize" type="button">Split / Merge</button>
        <button class="chip-btn" data-handoff="integrity" type="button">AES-256 Lock</button>
      </div>
      ${state.readerFindOpen ? `
        <div class="reader-find-bar folio-subbar" role="search" aria-label="Find text in PDF">
          <label class="sr-only" for="rdFindInput">Search PDF text</label>
          <input id="rdFindInput" type="search" placeholder="Find word or phrase in PDF..." value="${escapeHtml(state.readerFindQuery || "")}" />
          <button class="chip-btn" id="rdFindGo" type="button">Search</button>
          <span id="rdFindCount" style="font-size:12px;font-weight:700;color:var(--muted);">${state.readerFindMatches?.length ? `${state.readerFindIdx + 1} / ${state.readerFindMatches.length} pages` : ""}</span>
          <button class="chip-btn" id="rdFindPrev" type="button" ${state.readerFindMatches?.length > 1 ? "" : "disabled"}>&uarr;</button>
          <button class="chip-btn" id="rdFindNext" type="button" ${state.readerFindMatches?.length > 1 ? "" : "disabled"}>&darr;</button>
        </div>
      ` : ""}
      ${state.readerCursorMode === "sign" ? `
        <div class="reader-style-bar folio-subbar" aria-label="Signature stamp pad">
          <span style="font-size:12px;font-weight:700;color:var(--muted);">Draw signature below, then click anywhere on the PDF page to stamp:</span>
          <canvas class="sig-pad-canvas" id="rdSigPad" width="380" height="110"></canvas>
          <button class="chip-btn" id="rdSigSave" type="button">Save Stamp</button>
          <button class="chip-btn" id="rdSigLoad" type="button">Load Saved</button>
          <button class="chip-btn" id="rdSigClear" type="button">Clear Pad</button>
        </div>
      ` : ""}
      <div class="reader-body-split folio-workspace ${state.readerDrawerOpen ? "has-drawer" : ""}">
        <aside class="reader-drawer folio-rail" id="rdDrawer" ${state.readerDrawerOpen ? "" : "hidden"} aria-label="PDF pages and bookmarks">
          <div class="reader-drawer-tabs">
            <button class="chip-btn ${state.readerDrawerTab === "pages" ? "active" : ""}" id="rdTabPages" type="button">Thumbnails</button>
            <button class="chip-btn ${state.readerDrawerTab === "outline" ? "active" : ""}" id="rdTabOutline" type="button">Chapters</button>
          </div>
          <div id="rdDrawerBody" style="display:flex;flex-direction:column;gap:8px;"></div>
        </aside>
        <div class="folio-stage-area">
          <div class="reader-viewport tone-${state.readerTone} ${state.readerCursorMode === "pan" ? "mode-pan" : "mode-draw"}" id="rdViewport">
            <div class="reader-canvas-wrap" id="rdCanvasHost" style="${state.readerRotate ? `transform:rotate(${state.readerRotate}deg);` : ""}"></div>
          </div>
          <aside class="folio-dock" ${state.readerDockHidden ? "hidden" : ""} role="toolbar" aria-label="Annotation tools">
            <button class="folio-tool-btn ${state.readerCursorMode === "pan" ? "active" : ""}" aria-pressed="${state.readerCursorMode === "pan"}" data-rcur="pan" type="button" title="Hand / Pan" aria-label="Hand tool">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.5L3.3 16a2 2 0 0 1 2.8-2.8L8 15"/></svg>
            </button>
            <button class="folio-tool-btn ${state.readerCursorMode === "hilite" ? "active" : ""}" aria-pressed="${state.readerCursorMode === "hilite"}" data-rcur="hilite" type="button" title="Highlight" aria-label="Highlight">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l-6 6v3h9l3-3"/><path d="M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>
            </button>
            <button class="folio-tool-btn ${state.readerCursorMode === "draw" ? "active" : ""}" aria-pressed="${state.readerCursorMode === "draw"}" data-rcur="draw" type="button" title="Ink Pen" aria-label="Ink pen">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>
            </button>
            <button class="folio-tool-btn ${state.readerCursorMode === "text" ? "active" : ""}" aria-pressed="${state.readerCursorMode === "text"}" data-rcur="text" type="button" title="Add Text Note" aria-label="Add text note">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
            </button>
            <button class="folio-tool-btn ${state.readerCursorMode === "sign" ? "active" : ""}" aria-pressed="${state.readerCursorMode === "sign"}" data-rcur="sign" type="button" title="Signature Stamp" aria-label="Signature stamp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17c4-6 6-6 7 0 1 5 3 1 5-2 1-2 2 2 4 1 1-.5 2-2 4-2"/><line x1="2" y1="21" x2="22" y2="21"/></svg>
            </button>
            <button class="folio-tool-btn ${state.readerCursorMode === "erase" ? "active" : ""}" aria-pressed="${state.readerCursorMode === "erase"}" data-rcur="erase" type="button" title="Eraser" aria-label="Eraser">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.4 2.8c.8-.8 2-.8 2.8 0l5 5c.8.8.8 2 0 2.8L11.8 20"/></svg>
            </button>
            <button class="folio-tool-btn" id="extractPageTxtBtn" type="button" title="Extract Text / Offline OCR" aria-label="Extract text">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>
            </button>
            <button class="folio-tool-btn ${state.readerShapeAssist ? "active" : ""}" aria-pressed="${state.readerShapeAssist}" id="rdShapeAssistBtn" type="button" title="Smart Shape Snap" aria-label="Smart shape snap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 3 21 19 3 19"/></svg>
            </button>
            <button class="folio-tool-btn" id="undoInkBtn" type="button" title="Undo (Ctrl+Z)" aria-label="Undo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>
            </button>
            <button class="folio-tool-btn" id="redoInkBtn" type="button" title="Redo (Ctrl+Y)" aria-label="Redo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/></svg>
            </button>
            <button class="folio-tool-btn danger" id="clearInkBtn" type="button" title="Clear Markings" aria-label="Clear markings">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
            </button>
            <div class="folio-dock-sep" aria-hidden="true"></div>
            <div class="folio-dock-dots" aria-label="Ink and highlight colors">
              ${dockSwatches.map(([val, bg, label]) => {
                const cur = state.readerCursorMode === "hilite" ? state.readerHiliteColor : state.readerInkColor;
                return `<button class="folio-color-dot ${cur === val ? "active" : ""}" type="button" data-ink-swatch="${val}" style="background:${bg};" aria-label="${label}" title="${label}"></button>`;
              }).join("")}
            </div>
            ${(state.readerCursorMode === "draw" || state.readerCursorMode === "hilite") ? `
              <div class="folio-dock-thickness" aria-label="Stroke thickness">
                <label class="sr-only" for="rdStrokeWidth">Stroke thickness</label>
                <input id="rdStrokeWidth" type="range"
                  min="${state.readerCursorMode === "hilite" ? 10 : 1}"
                  max="${state.readerCursorMode === "hilite" ? 32 : 12}"
                  value="${state.readerCursorMode === "hilite" ? state.readerHiliteWidth : state.readerInkWidth}" />
              </div>
            ` : ""}
          </aside>
        </div>
      </div>
      ${state.readerTextOut ? `<pre class="text-doc-view" style="margin:12px 24px;">${escapeHtml(state.readerTextOut)}</pre>` : ""}
    `;

    document.getElementById("folioBackBtn")?.addEventListener("click", openHub);
    const moreBtn = document.getElementById("folioMoreBtn");
    const moreMenu = document.getElementById("folioMoreMenu");
    moreBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!moreMenu) return;
      const nextHidden = !moreMenu.hidden;
      moreMenu.hidden = nextHidden;
      moreBtn.setAttribute("aria-expanded", String(!nextHidden));
    });
    document.getElementById("folioExportPngBtn")?.addEventListener("click", () => {
      if (moreMenu) moreMenu.hidden = true;
      document.getElementById("rdExportPngBtn")?.click();
    });
    document.getElementById("folioOcrBtn")?.addEventListener("click", () => {
      if (moreMenu) moreMenu.hidden = true;
      document.getElementById("makeSearchablePdfBtn")?.click();
    });
    document.getElementById("folioShortcutsBtn")?.addEventListener("click", () => {
      if (moreMenu) moreMenu.hidden = true;
      showToast("Shortcuts: ←/→ Page · +/- Zoom · Ctrl+F Find · Ctrl+Z Undo · Ctrl+K Switch Tool", "info");
    });
    workspaceStage.querySelectorAll("[data-handoff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (moreMenu) moreMenu.hidden = true;
        openToolWithCurrentFile(btn.dataset.handoff);
      });
    });

    const vpEl = document.getElementById("rdViewport");
    const canvasHost = document.getElementById("rdCanvasHost");
    if (state.readerViewMode === "scroll") {
      const stack = document.createElement("div");
      stack.className = "folio-scroll-stack";
      const pageW = Math.round(vp.width);
      const pageH = Math.round(vp.height);
      const lruOrder = [];
      const wrap1 = document.createElement("div");
      wrap1.className = "folio-scroll-page";
      wrap1.dataset.pageNum = String(state.readerPage);
      wrap1.style.width = `${pageW}px`;
      wrap1.style.minHeight = `${pageH}px`;
      wrap1.appendChild(c);
      lruOrder.push(wrap1);
      stack.appendChild(wrap1);
      canvasHost.appendChild(stack);
      const slots = [wrap1];
      for (let pNum = 1; pNum <= pdfDoc.numPages; pNum++) {
        if (pNum === state.readerPage) continue;
        const slot = document.createElement("div");
        slot.className = "folio-scroll-page";
        slot.dataset.pageNum = String(pNum);
        slot.style.width = `${pageW}px`;
        slot.style.minHeight = `${pageH}px`;
        if (pNum < state.readerPage) stack.insertBefore(slot, wrap1);
        else stack.appendChild(slot);
        slots.push(slot);
      }
      let ioReady = false;
      setTimeout(() => { ioReady = true; }, 140);
      const io = new IntersectionObserver((entries) => {
        if (renderGeneration !== readerRenderGeneration) { io.disconnect(); return; }
        for (const ent of entries) {
          const targetSlot = ent.target;
          const pageNo = Number(targetSlot.dataset.pageNum);
          if (!ent.isIntersecting) continue;
          const jumpInp = document.getElementById("rdPageJump");
          if (ioReady && ent.intersectionRatio > 0.35 && jumpInp && document.activeElement !== jumpInp) {
            jumpInp.value = String(pageNo);
            state.readerPage = pageNo;
          }
          if (targetSlot.firstElementChild) continue;
          (async () => {
            try {
              const pObj = await pdfDoc.getPage(pageNo);
              if (renderGeneration !== readerRenderGeneration) return;
              const pVp = pObj.getViewport({ scale: renderScale });
              const sc = document.createElement("canvas");
              sc.width = Math.max(1, Math.round(pVp.width * dpr));
              sc.height = Math.max(1, Math.round(pVp.height * dpr));
              sc.style.width = `${Math.round(pVp.width)}px`;
              sc.style.height = "auto";
              await pObj.render({ canvasContext: sc.getContext("2d"), viewport: pVp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
              if (renderGeneration !== readerRenderGeneration) return;
              targetSlot.replaceChildren(sc);
              lruOrder.push(targetSlot);
              while (lruOrder.length > 7) {
                const oldest = lruOrder.shift();
                if (oldest && oldest !== targetSlot && oldest.dataset.pageNum !== String(state.readerPage)) {
                  oldest.replaceChildren();
                }
              }
            } catch {}
          })();
        }
      }, { root: vpEl, rootMargin: "650px 0px", threshold: [0.01, 0.4] });
      slots.forEach((s) => io.observe(s));
      if (state.readerPage > 1) {
        requestAnimationFrame(() => wrap1.scrollIntoView({ block: "start", behavior: "auto" }));
      }
    } else if (state.readerViewMode === "book") {
      const spread = document.createElement("div");
      spread.className = `folio-book-spread ${state._bookFlipDir === "next" ? "flip-next" : state._bookFlipDir === "prev" ? "flip-prev" : ""}`;
      state._bookFlipDir = "";
      spread.appendChild(c);
      if (state.readerPage + 1 <= pdfDoc.numPages) {
        const rightSlot = document.createElement("div");
        rightSlot.className = "folio-scroll-page";
        spread.appendChild(rightSlot);
        (async () => {
          try {
            const p2 = await pdfDoc.getPage(state.readerPage + 1);
            if (renderGeneration !== readerRenderGeneration) return;
            const p2Vp = p2.getViewport({ scale: renderScale * 0.72 });
            c.style.width = `${Math.round(vp.width * 0.72)}px`;
            const c2 = document.createElement("canvas");
            c2.width = Math.max(1, Math.round(p2Vp.width * dpr));
            c2.height = Math.max(1, Math.round(p2Vp.height * dpr));
            c2.style.width = `${Math.round(p2Vp.width)}px`;
            c2.style.height = "auto";
            await p2.render({ canvasContext: c2.getContext("2d"), viewport: p2Vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
            if (renderGeneration === readerRenderGeneration) rightSlot.appendChild(c2);
          } catch {}
        })();
      }
      canvasHost.appendChild(spread);
    } else {
      canvasHost.appendChild(c);
    }
    workspaceStage.querySelectorAll("[data-rd-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.readerViewMode = btn.dataset.rdMode || "scroll";
        renderReader();
      });
    });
    document.getElementById("rdDockToggleBtn")?.addEventListener("click", () => {
      state.readerDockHidden = !state.readerDockHidden;
      renderReader();
    });
    document.getElementById("rdQuickFindBtn")?.addEventListener("click", () => document.getElementById("rdFindToggle")?.click());
    document.getElementById("rdQuickRotateBtn")?.addEventListener("click", () => document.getElementById("rdRotateBtn")?.click());
    let lastWheelZoomMs = 0;
    vpEl?.addEventListener("wheel", (ev) => {
      if (!ev.ctrlKey) return;
      ev.preventDefault();
      const now = Date.now();
      if (now - lastWheelZoomMs < 180) return;
      lastWheelZoomMs = now;
      if (ev.deltaY < 0) document.getElementById("rdZoomIn")?.click();
      else document.getElementById("rdZoomOut")?.click();
    }, { passive: false });
    if (readerFullscreenBtn)
      document
        .getElementById("readerFullscreenSlot")
        ?.appendChild(readerFullscreenBtn);

    workspaceStage.querySelectorAll("[data-rcur]").forEach((button) => {
      button.addEventListener("click", () => {
        state.readerCursorMode = button.dataset.rcur;
        renderReader();
      });
    });
    document.getElementById("rdToneSelect")?.addEventListener("change", (e) => {
      state.readerTone = e.target.value;
      try { localStorage.setItem("pannavic_pref_tone", state.readerTone); } catch {}
      renderReader();
    });
    workspaceStage.querySelectorAll("[data-rtone]").forEach((button) => {
      button.addEventListener("click", () => {
        state.readerTone = button.dataset.rtone;
        try { localStorage.setItem("pannavic_pref_tone", state.readerTone); } catch {}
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

    document.getElementById("rdPagesToggle")?.addEventListener("click", () => {
      state.readerDrawerOpen = !state.readerDrawerOpen;
      renderReader();
    });
    document.getElementById("rdFindToggle")?.addEventListener("click", () => {
      state.readerFindOpen = !state.readerFindOpen;
      renderReader();
    });
    document.getElementById("rdPresentBtn")?.addEventListener("click", async () => {
      try {
        workspaceStage?.classList.add("is-presenting");
        if (!document.fullscreenElement) await workspaceStage?.requestFullscreen();
      } catch {}
    });
    document.getElementById("rdTabPages")?.addEventListener("click", () => {
      state.readerDrawerTab = "pages";
      renderReader();
    });
    document.getElementById("rdTabOutline")?.addEventListener("click", () => {
      state.readerDrawerTab = "outline";
      renderReader();
    });

    // Populate Pages Thumbnails or Chapters Outline Drawer lazily
    if (state.readerDrawerOpen) {
      const drawerBody = document.getElementById("rdDrawerBody");
      if (drawerBody) {
        if (state.readerDrawerTab === "outline") {
          pdfDoc.getOutline().then(async outline => {
            if (!outline?.length) {
              drawerBody.innerHTML = `<p style="font-size:12px;color:var(--muted);margin:6px;">No embedded chapters in this PDF.</p>`;
              return;
            }
            drawerBody.innerHTML = "";
            for (const item of outline.slice(0, 60)) {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "reader-outline-btn";
              btn.textContent = item.title || "Section";
              btn.addEventListener("click", async () => {
                try {
                  let dest = item.dest;
                  if (typeof dest === "string") dest = await pdfDoc.getDestination(dest);
                  if (Array.isArray(dest) && dest[0]) {
                    const idx = await pdfDoc.getPageIndex(dest[0]);
                    state.readerPage = idx + 1;
                    renderReader();
                  }
                } catch {}
              });
              drawerBody.appendChild(btn);
            }
          }).catch(() => {
            drawerBody.innerHTML = `<p style="font-size:12px;color:var(--muted);margin:6px;">Unable to read outline.</p>`;
          });
        } else {
          (async () => {
            drawerBody.innerHTML = "";
            const limit = Math.min(pdfDoc.numPages, 40);
            for (let p = 1; p <= limit; p++) {
              if (renderGeneration !== readerRenderGeneration || !state.readerDrawerOpen) break;
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = `reader-thumb-btn ${p === state.readerPage ? "active" : ""}`;
              btn.innerHTML = `<span>Page ${p}</span>`;
              btn.addEventListener("click", () => { state.readerPage = p; renderReader(); });
              drawerBody.appendChild(btn);
              try {
                const tp = await pdfDoc.getPage(p);
                const tvp = tp.getViewport({ scale: 0.22 });
                const tc = document.createElement("canvas");
                tc.width = tvp.width; tc.height = tvp.height;
                await tp.render({ canvasContext: tc.getContext("2d"), viewport: tvp }).promise;
                const img = document.createElement("img");
                img.src = tc.toDataURL("image/jpeg", 0.65);
                img.alt = `Page ${p} thumbnail`;
                freeCanvas(tc);
                btn.prepend(img);
              } catch {}
              await yieldUi();
            }
          })();
        }
      }
    }

    // Find Text in PDF
    const runPdfSearch = async () => {
      const q = (document.getElementById("rdFindInput")?.value || "").trim().toLowerCase();
      state.readerFindQuery = q;
      if (!q) { state.readerFindMatches = []; renderReader(); return; }
      const matches = [];
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        try {
          const tp = await pdfDoc.getPage(p);
          const tc = await tp.getTextContent();
          const txt = tc.items.map(i => i.str).join(" ").toLowerCase();
          if (txt.includes(q)) matches.push(p);
        } catch {}
      }
      state.readerFindMatches = matches;
      state.readerFindIdx = 0;
      if (matches.length) {
        state.readerPage = matches[0];
        setStatus(`Found "${q}" on ${matches.length} page(s).`);
      } else {
        setStatus(`No matches for "${q}".`);
      }
      renderReader();
    };
    document.getElementById("rdFindGo")?.addEventListener("click", runPdfSearch);
    document.getElementById("rdFindInput")?.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); runPdfSearch(); }
    });
    document.getElementById("rdFindPrev")?.addEventListener("click", () => {
      if (!state.readerFindMatches?.length) return;
      state.readerFindIdx = (state.readerFindIdx - 1 + state.readerFindMatches.length) % state.readerFindMatches.length;
      state.readerPage = state.readerFindMatches[state.readerFindIdx];
      renderReader();
    });
    document.getElementById("rdFindNext")?.addEventListener("click", () => {
      if (!state.readerFindMatches?.length) return;
      state.readerFindIdx = (state.readerFindIdx + 1) % state.readerFindMatches.length;
      state.readerPage = state.readerFindMatches[state.readerFindIdx];
      renderReader();
    });

    // Quick Signature Pad
    const sigPad = document.getElementById("rdSigPad");
    if (sigPad) {
      const sctx = sigPad.getContext("2d");
      sctx.strokeStyle = "#0F172A";
      sctx.lineWidth = 2.6;
      sctx.lineCap = "round";
      let drawingSig = false;
      sigPad.addEventListener("pointerdown", e => {
        drawingSig = true;
        const r = sigPad.getBoundingClientRect();
        sctx.beginPath();
        sctx.moveTo((e.clientX - r.left) * (sigPad.width / r.width), (e.clientY - r.top) * (sigPad.height / r.height));
      });
      sigPad.addEventListener("pointermove", e => {
        if (!drawingSig) return;
        const r = sigPad.getBoundingClientRect();
        sctx.lineTo((e.clientX - r.left) * (sigPad.width / r.width), (e.clientY - r.top) * (sigPad.height / r.height));
        sctx.stroke();
      });
      sigPad.addEventListener("pointerup", () => {
        drawingSig = false;
        state.readerSigUrl = sigPad.toDataURL("image/png");
      });
      document.getElementById("rdSigSave")?.addEventListener("click", () => {
        const url = state.readerSigUrl || sigPad.toDataURL("image/png");
        state.readerSigUrl = url;
        setStoredPreference("localStorage", "pannavic_saved_signature_v1", url);
        showToast("Signature saved locally in this browser.", "success");
      });
      const loadSavedSig = (quiet = false) => {
        const saved = getStoredPreference("localStorage", "pannavic_saved_signature_v1");
        if (!saved) {
          if (!quiet) showToast("No saved signature yet. Draw and click Save Stamp.", "info");
          return;
        }
        const img = new Image();
        img.onload = () => {
          sctx.clearRect(0, 0, sigPad.width, sigPad.height);
          sctx.drawImage(img, 0, 0, sigPad.width, sigPad.height);
          state.readerSigUrl = saved;
          if (!quiet) showToast("Loaded saved signature stamp.", "success");
        };
        img.src = saved;
      };
      document.getElementById("rdSigLoad")?.addEventListener("click", () => loadSavedSig(false));
      if (!state.readerSigUrl) loadSavedSig(true);
      document.getElementById("rdSigClear")?.addEventListener("click", () => {
        sctx.clearRect(0, 0, sigPad.width, sigPad.height);
        state.readerSigUrl = "";
      });
    }

    document.getElementById("rdShapeAssistBtn")?.addEventListener("click", () => {
      state.readerShapeAssist = !state.readerShapeAssist;
      renderReader();
      showToast(`Smart Shape Snap ${state.readerShapeAssist ? "ON" : "OFF"}.`, "info");
    });
    document.getElementById("rdSpeakBtn")?.addEventListener("click", async () => {
      if (!("speechSynthesis" in window)) {
        showToast("Speech synthesis is not supported in this browser.", "info");
        return;
      }
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        showToast("Stopped reading aloud.", "info");
        return;
      }
      try {
        const pObj = await pdfDoc.getPage(state.readerPage);
        const tc = await pObj.getTextContent();
        const txt = (tc.items || []).map((it) => it.str || "").join(" ").replace(/\s+/g, " ").trim();
        if (!txt) { showToast("No selectable text on this page. Run OCR first.", "info"); return; }
        const utter = new SpeechSynthesisUtterance(txt);
        window.speechSynthesis.speak(utter);
        showToast(`Reading page ${state.readerPage} aloud...`, "info");
      } catch {}
    });

    document.getElementById("rdFitBtn")?.addEventListener("click", () => {
      state.readerFitMode = state.readerFitMode === "page" ? "width" : "page";
      state.readerZoom = 1;
      renderReader();
    });
    document.getElementById("rdRotateBtn")?.addEventListener("click", () => {
      state.readerRotate = (state.readerRotate + 90) % 360;
      renderReader();
    });
    document.getElementById("undoInkBtn")?.addEventListener("click", () => {
      const texts = state.readerTexts[state.readerPage];
      const strokes = state.readerStrokes[state.readerPage];
      if (state.readerCursorMode === "text" && texts?.length) {
        texts.pop();
        repaintReaderCanvas();
        setStatus(`Undid last text note on Page ${state.readerPage}.`);
      } else if (strokes?.length) {
        const popped = strokes.pop();
        state.readerRedoStrokes[state.readerPage] = state.readerRedoStrokes[state.readerPage] || [];
        state.readerRedoStrokes[state.readerPage].push(popped);
        repaintReaderCanvas();
        setStatus(`Undid last stroke on Page ${state.readerPage}.`);
      } else if (texts?.length) {
        texts.pop();
        repaintReaderCanvas();
        setStatus(`Undid last text note on Page ${state.readerPage}.`);
      }
    });
    document.getElementById("redoInkBtn")?.addEventListener("click", () => {
      const redoList = state.readerRedoStrokes?.[state.readerPage];
      if (redoList?.length) {
        const restored = redoList.pop();
        state.readerStrokes[state.readerPage] = state.readerStrokes[state.readerPage] || [];
        state.readerStrokes[state.readerPage].push(restored);
        repaintReaderCanvas();
        setStatus(`Redid stroke on Page ${state.readerPage}.`);
      }
    });
    workspaceStage.querySelectorAll("[data-ink-swatch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.readerCursorMode === "hilite") {
          state.readerHiliteColor = btn.dataset.inkSwatch;
        } else {
          state.readerInkColor = btn.dataset.inkSwatch;
          if (state.readerCursorMode === "pan" || state.readerCursorMode === "erase") {
            state.readerCursorMode = "draw";
          }
        }
        renderReader();
      });
    });
    document.getElementById("rdStrokeWidth")?.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (state.readerCursorMode === "hilite") state.readerHiliteWidth = val;
      else state.readerInkWidth = val;
      const dot = document.getElementById("rdStrokePreviewDot");
      if (dot) {
        const px = Math.min(20, Math.max(4, state.readerCursorMode === "hilite" ? val * 0.6 : val * 1.4));
        dot.style.width = `${px}px`;
        dot.style.height = `${px}px`;
      }
    });

    // Direct Cursor / Touch Panning, Eraser & Freehand Drawing
    let panStart = null;
    let dragTextNote = null;
    let activeStroke = null;
    let isErasing = false;
    const eraseAtPoint = (nx, ny) => {
      let changed = false;
      const list = state.readerStrokes[state.readerPage];
      if (list?.length) {
        const before = list.length;
        state.readerStrokes[state.readerPage] = list.filter(s =>
          !s.pts.some(pt => Math.hypot(pt.x - nx, pt.y - ny) < 0.025)
        );
        if (state.readerStrokes[state.readerPage].length !== before) changed = true;
      }
      const tList = state.readerTexts[state.readerPage];
      if (tList?.length) {
        const beforeT = tList.length;
        state.readerTexts[state.readerPage] = tList.filter(t => Math.hypot(t.x - nx, t.y - ny) > 0.05);
        if (state.readerTexts[state.readerPage].length !== beforeT) changed = true;
      }
      const sList = state.readerSigs[state.readerPage];
      if (sList?.length) {
        const beforeS = sList.length;
        state.readerSigs[state.readerPage] = sList.filter(sg => Math.hypot(sg.x - nx, sg.y - ny) > 0.08);
        if (state.readerSigs[state.readerPage].length !== beforeS) changed = true;
      }
      if (changed) repaintReaderCanvas();
    };
    c.addEventListener("pointerdown", (e) => {
      if (state.readerCursorMode === "sign") {
        if (!state.readerSigUrl) {
          setStatus("Draw a signature in the pad above first, then click the page to place it.");
          return;
        }
        const b = c.getBoundingClientRect();
        const nx = (e.clientX - b.left) / b.width;
        const ny = (e.clientY - b.top) / b.height;
        const img = new Image();
        img.onload = () => {
          state.readerSigs[state.readerPage] = state.readerSigs[state.readerPage] || [];
          state.readerSigs[state.readerPage].push({ x: nx, y: ny, w: 0.22, dataUrl: state.readerSigUrl, img });
          repaintReaderCanvas();
          setStatus(`Placed signature on Page ${state.readerPage}.`);
        };
        img.src = state.readerSigUrl;
      } else if (state.readerCursorMode === "pan") {
        const b = c.getBoundingClientRect();
        const nx = (e.clientX - b.left) / b.width;
        const ny = (e.clientY - b.top) / b.height;
        const hitTxt = (state.readerTexts[state.readerPage] || []).find((t) => Math.abs(nx - t.x) < 0.14 && Math.abs(ny - t.y) < 0.045);
        if (hitTxt) {
          dragTextNote = { item: hitTxt, dx: nx - hitTxt.x, dy: ny - hitTxt.y };
          c.setPointerCapture(e.pointerId);
          return;
        }
        panStart = {
          x: e.clientX,
          y: e.clientY,
          sl: vpEl.scrollLeft,
          st: vpEl.scrollTop,
        };
        c.setPointerCapture(e.pointerId);
      } else if (state.readerCursorMode === "text") {
        const b = c.getBoundingClientRect();
        const nx = Math.max(0.02, Math.min(0.92, (e.clientX - b.left) / b.width));
        const ny = Math.max(0.02, Math.min(0.94, (e.clientY - b.top) / b.height));
        const hitTxt = (state.readerTexts[state.readerPage] || []).find((t) => Math.abs(nx - t.x) < 0.14 && Math.abs(ny - t.y) < 0.045);
        if (hitTxt) {
          dragTextNote = { item: hitTxt, dx: nx - hitTxt.x, dy: ny - hitTxt.y };
          c.setPointerCapture(e.pointerId);
          return;
        }
        const host = document.getElementById("rdCanvasHost");
        if (!host) return;
        host.querySelector(".reader-text-float")?.remove();
        const inp = document.createElement("input");
        inp.type = "text";
        inp.className = "reader-text-float";
        inp.placeholder = "Type note & press Enter...";
        inp.setAttribute("aria-label", "Add PDF text annotation");
        inp.style.left = `${nx * 100}%`;
        inp.style.top = `${ny * 100}%`;
        inp.style.color = state.readerInkColor;
        host.appendChild(inp);
        setTimeout(() => inp.focus(), 10);
        let committed = false;
        const commitText = (save) => {
          if (committed) return;
          committed = true;
          const val = inp.value.trim();
          inp.remove();
          if (save && val) {
            state.readerTexts[state.readerPage] = state.readerTexts[state.readerPage] || [];
            state.readerTexts[state.readerPage].push({
              x: nx,
              y: ny,
              text: val,
              color: state.readerInkColor,
              size: Math.max(13, Math.round(state.readerInkWidth * 3.5)),
            });
            repaintReaderCanvas();
            setStatus(`Added text note on Page ${state.readerPage}.`);
          }
        };
        inp.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") { ev.preventDefault(); commitText(true); }
          else if (ev.key === "Escape") { ev.preventDefault(); commitText(false); }
        });
        inp.addEventListener("blur", () => commitText(true));
      } else if (state.readerCursorMode === "erase") {
        isErasing = true;
        const b = c.getBoundingClientRect();
        eraseAtPoint((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
        c.setPointerCapture(e.pointerId);
      } else {
        const b = c.getBoundingClientRect();
        activeStroke = {
          mode: state.readerCursorMode,
          color: state.readerCursorMode === "hilite" ? state.readerHiliteColor : state.readerInkColor,
          width: state.readerCursorMode === "hilite" ? state.readerHiliteWidth : state.readerInkWidth,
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
      if (dragTextNote) {
        const b = c.getBoundingClientRect();
        dragTextNote.item.x = Math.max(0.02, Math.min(0.92, (e.clientX - b.left) / b.width - dragTextNote.dx));
        dragTextNote.item.y = Math.max(0.02, Math.min(0.96, (e.clientY - b.top) / b.height - dragTextNote.dy));
        repaintReaderCanvas();
      } else if (panStart) {
        vpEl.scrollLeft = panStart.sl - (e.clientX - panStart.x);
        vpEl.scrollTop = panStart.st - (e.clientY - panStart.y);
      } else if (isErasing) {
        const b = c.getBoundingClientRect();
        eraseAtPoint((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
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
      if (dragTextNote) {
        dragTextNote = null;
        setStatus(`Moved text note on Page ${state.readerPage}.`);
        repaintReaderCanvas();
        return;
      }
      panStart = null;
      isErasing = false;
      if (activeStroke && activeStroke.pts.length > 1) {
        if (
          state.readerShapeAssist &&
          activeStroke.mode === "draw" &&
          window.VyuharaInkShapeRecognition?.recognizeShape
        ) {
          const snapped = window.VyuharaInkShapeRecognition.recognizeShape(activeStroke.pts);
          if (snapped?.points?.length > 1) {
            activeStroke.pts = snapped.points;
          }
        }
        state.readerStrokes[state.readerPage] =
          state.readerStrokes[state.readerPage] || [];
        state.readerStrokes[state.readerPage].push(activeStroke);
        if (state.readerRedoStrokes) {
          state.readerRedoStrokes[state.readerPage] = [];
        }
      }
      activeStroke = null;
      repaintReaderCanvas();
    });

    document.getElementById("rdExportPngBtn")?.addEventListener("click", async () => {
      const pngBytes = await canvasToBlobBytes(c, "image/png", 1);
      triggerDownload(pngBytes, `${pdfFile.name.replace(/\.pdf$/i, "")}_p${state.readerPage}.png`, "image/png");
    });

    // Detect & fill interactive PDF AcroForm fields locally
    (async () => {
      const formBox = document.getElementById("rdAcroFormBox");
      if (!formBox) return;
      try {
        await ensurePdfLib();
        const libDoc = await PDFDocument.load(pdfFile.bytes, { ignoreEncryption: true });
        const form = libDoc.getForm();
        const fields = form.getFields().slice(0, 15);
        if (!fields.length) return;
        formBox.innerHTML = `
          <span class="section-cap" style="margin-top:6px;">FILLABLE FORM (${fields.length})</span>
          <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px;">
            ${fields.map((fld, idx) => {
              const nm = fld.getName();
              const isChk = fld.constructor?.name === "PDFCheckBox";
              return isChk
                ? `<label style="font-size:12px;display:flex;align-items:center;gap:6px;"><input type="checkbox" data-ff-idx="${idx}" ${fld.isChecked?.() ? "checked" : ""} /> <span>${escapeHtml(nm)}</span></label>`
                : `<label style="font-size:11px;color:var(--muted);">${escapeHtml(nm)}<input type="text" data-ff-idx="${idx}" value="${escapeHtml(fld.getText?.() || "")}" style="width:100%;margin-top:2px;padding:6px 8px;border-radius:8px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text);font-size:12px;" /></label>`;
            }).join("")}
            <button class="btn-primary" id="rdSaveFormBtn" type="button" style="margin-top:4px;">Save Filled PDF</button>
          </div>`;
        document.getElementById("rdSaveFormBtn")?.addEventListener("click", async () => {
          fields.forEach((fld, idx) => {
            const el = formBox.querySelector(`[data-ff-idx="${idx}"]`);
            if (!el) return;
            try {
              if (el.type === "checkbox") { if (el.checked) fld.check(); else fld.uncheck(); }
              else fld.setText(el.value);
            } catch {}
          });
          const out = await libDoc.save();
          triggerDownload(out, pdfFile.name.replace(/\.pdf$/i, "") + "_filled.pdf");
          setStatus("Saved filled PDF form.");
        });
      } catch {}
    })();

    document.getElementById("rdPrev")?.addEventListener("click", () => {
      const step = state.readerViewMode === "book" ? 2 : 1;
      state.readerPage = Math.max(1, state.readerPage - step);
      state._bookFlipDir = "prev";
      state.readerTextOut = "";
      renderReader();
    });
    document.getElementById("rdNext")?.addEventListener("click", () => {
      const step = state.readerViewMode === "book" ? 2 : 1;
      state.readerPage = Math.min(pdfDoc.numPages, state.readerPage + step);
      state._bookFlipDir = "next";
      state.readerTextOut = "";
      renderReader();
    });
    document.getElementById("rdPageJump")?.addEventListener("change", (e) => {
      const target = Math.max(1, Math.min(pdfDoc.numPages, parseInt(e.target.value, 10) || state.readerPage));
      if (target !== state.readerPage) {
        state.readerPage = target;
        state.readerTextOut = "";
        renderReader();
      }
    });
    document.getElementById("clearInkBtn")?.addEventListener("click", () => {
      state.readerStrokes[state.readerPage] = [];
      state.readerTexts[state.readerPage] = [];
      state.readerSigs[state.readerPage] = [];
      repaintReaderCanvas();
      setStatus(`Cleared markings on Page ${state.readerPage}.`);
    });
    document
      .getElementById("extractPageTxtBtn")
      ?.addEventListener("click", async () => {
        const content = await pg.getTextContent();
        const direct = content.items
          .map((it) => it.str)
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
        if (direct.length >= 5) {
          state.readerTextOut = direct;
          renderReader();
          return;
        }
        try {
          setStatus(`Running offline OCR on Page ${state.readerPage}...`);
          const worker = await ensureOcrWorker();
          const res = await worker.recognize(baseCanvas);
          state.readerTextOut = (res?.data?.text || "").trim() || "(No text recognized on this page)";
          setStatus(`OCR extracted text from Page ${state.readerPage}.`);
        } catch (err) {
          state.readerTextOut = `OCR unavailable: ${err?.message || "unable to initialize"}`;
        }
        renderReader();
      });
    document
      .getElementById("makeSearchablePdfBtn")
      ?.addEventListener("click", async () => {
        try {
          setStatus("Initializing offline OCR engine...");
          const worker = await ensureOcrWorker();
          await ensurePdfLib();
          const outDoc = await PDFDocument.create();
          const ocrFont = await outDoc.embedFont(StandardFonts.Helvetica);
          for (let p = 1; p <= pdfDoc.numPages; p++) {
            setStatus(`OCR scanning page ${p} of ${pdfDoc.numPages}...`);
            const pageObj = await pdfDoc.getPage(p);
            const vpOcr = pageObj.getViewport({ scale: state.lowRam ? 1.3 : 1.7 });
            const oc = document.createElement("canvas");
            oc.width = vpOcr.width; oc.height = vpOcr.height;
            await pageObj.render({ canvasContext: oc.getContext("2d"), viewport: vpOcr }).promise;
            const res = await worker.recognize(oc);
            const jpg = await canvasToBlobBytes(oc, "image/jpeg", 0.88);
            freeCanvas(oc);
            const emb = await outDoc.embedJpg(jpg);
            const baseVp = pageObj.getViewport({ scale: 1 });
            const np = outDoc.addPage([baseVp.width, baseVp.height]);
            np.drawImage(emb, { x: 0, y: 0, width: baseVp.width, height: baseVp.height });
            const words = res?.data?.words || [];
            const sx = baseVp.width / Math.max(1, vpOcr.width);
            const sy = baseVp.height / Math.max(1, vpOcr.height);
            for (const w of words) {
              const txt = safeAscii(w.text || "").trim();
              if (!txt || !w.bbox) continue;
              const bx = w.bbox.x0 * sx;
              const by = baseVp.height - w.bbox.y1 * sy;
              const bh = Math.max(6, (w.bbox.y1 - w.bbox.y0) * sy);
              np.drawText(txt, { x: bx, y: by, size: bh * 0.85, font: ocrFont, color: rgb(0, 0, 0), opacity: 0 });
            }
            await yieldUi();
          }
          const saved = await outDoc.save();
          triggerDownload(saved, pdfFile.name.replace(/\.pdf$/i, "") + "_searchable.pdf");
          setStatus(`Exported searchable PDF (${fmtSize(saved.length)}).`);
        } catch (err) {
          setStatus(`Searchable PDF failed: ${err?.message || "OCR error"}`);
        }
      });
    const exportAnnotatedPdf = async (forensicClean = false) => {
      setStatus(forensicClean ? "Running Forensic Clean Save (flattening + metadata & history purge)..." : "Saving marked PDF offline...");
      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        const pageObj = await pdfDoc.getPage(p);
        const vpExp = pageObj.getViewport({ scale: state.lowRam ? 1.2 : 1.5 });
        const pc = document.createElement("canvas");
        pc.width = vpExp.width;
        pc.height = vpExp.height;
        const pctx = pc.getContext("2d");
        await pageObj.render({ canvasContext: pctx, viewport: vpExp }).promise;
        for (const s of state.readerStrokes[p] || []) {
          if (s.pts.length < 2) continue;
          pctx.save();
          pctx.lineCap = "round";
          pctx.lineJoin = "round";
          pctx.strokeStyle = s.color || (s.mode === "hilite" ? "rgba(250, 204, 21, 0.42)" : "#0A66FF");
          pctx.lineWidth = (s.width || (s.mode === "hilite" ? 18 : 3)) * (vpExp.scale / renderScale);
          pctx.beginPath();
          s.pts.forEach((pt, idx) => {
            if (idx === 0) pctx.moveTo(pt.x * pc.width, pt.y * pc.height);
            else pctx.lineTo(pt.x * pc.width, pt.y * pc.height);
          });
          pctx.stroke();
          pctx.restore();
        }
        for (const t of state.readerTexts[p] || []) {
          pctx.save();
          const fontPx = Math.max(12, Math.round((t.size || 15) * (vpExp.scale / renderScale)));
          pctx.font = `600 ${fontPx}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
          pctx.fillStyle = t.color || "#0A66FF";
          pctx.textBaseline = "top";
          pctx.fillText(t.text, t.x * pc.width, t.y * pc.height);
          pctx.restore();
        }
        for (const sg of state.readerSigs[p] || []) {
          if (!sg.img) continue;
          const sw = Math.max(40, pc.width * (sg.w || 0.22));
          const sh = sw * (sg.img.naturalHeight / Math.max(1, sg.img.naturalWidth));
          pctx.drawImage(sg.img, sg.x * pc.width - sw / 2, sg.y * pc.height - sh / 2, sw, sh);
        }
        const jpg = await canvasToBlobBytes(pc, "image/jpeg", 0.9);
        freeCanvas(pc);
        const emb = await outDoc.embedJpg(jpg);
        const baseVp = pageObj.getViewport({ scale: 1 });
        const np = outDoc.addPage([baseVp.width, baseVp.height]);
        np.drawImage(emb, { x: 0, y: 0, width: np.getWidth(), height: np.getHeight() });
        await yieldUi();
      }
      if (forensicClean) {
        outDoc.setTitle("");
        outDoc.setAuthor("");
        outDoc.setSubject("");
        outDoc.setKeywords([]);
        outDoc.setCreator("");
        outDoc.setProducer("");
      }
      let saved = await outDoc.save();
      if (forensicClean) {
        try {
          const qpdf = await createQpdfEngine();
          if (qpdf && typeof qpdf.run === "function") {
            qpdf.FS.writeFile("/in.pdf", saved);
            qpdf.run(["/in.pdf", "--linearize", "/out.pdf"]);
            saved = qpdf.FS.readFile("/out.pdf");
            try { qpdf.FS.unlink("/in.pdf"); qpdf.FS.unlink("/out.pdf"); } catch {}
          }
        } catch {}
      }
      triggerDownload(
        saved,
        f.name.replace(/\.pdf$/i, "") + (forensicClean ? "_clean.pdf" : "_annotated.pdf"),
      );
      setStatus(forensicClean ? "Downloaded Forensic Clean PDF (metadata & history purged)." : "Downloaded annotated PDF.");
    };
    document.getElementById("saveAnnotatedPdfBtn")?.addEventListener("click", () => exportAnnotatedPdf(false));
    document.getElementById("folioForensicSaveBtn")?.addEventListener("click", () => {
      if (moreMenu) moreMenu.hidden = true;
      exportAnnotatedPdf(true);
    });
    return;
  }

  if (isDocx) {
    try {
      const archive = await extractZipArchive(f.bytes, true);
      if (!archive.xml["word/document.xml"]) throw new Error("No document.xml found");
      const docHtml = buildDocxHtml(archive);
      state.readerDocxMode = state.readerDocxMode || "width";
      let docxRailOpen = state.readerDrawerOpen !== false;
      const paintDocx = () => {
        workspaceStage.innerHTML = `
          <div class="folio-office-shell">
            ${buildFolioTopbar({
              fileName: f.name,
              iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
              toggleBtnHtml: `<button class="folio-icon-btn ${docxRailOpen ? "active" : ""}" id="docxRailToggle" type="button" title="Toggle Headings Outline" aria-label="Toggle Headings Outline"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg></button>`,
              centerHtml: `
                <div class="folio-pill-group">
                  <button class="folio-pill-btn" id="docxZoomOut" type="button" aria-label="Zoom out">&minus;</button>
                  <span class="folio-zoom-val">${Math.round(state.readerZoom * 100)}%</span>
                  <button class="folio-pill-btn" id="docxZoomIn" type="button" aria-label="Zoom in">+</button>
                </div>
                <div class="folio-segmented" role="group" aria-label="Document width">
                  <button class="folio-seg-btn ${state.readerDocxMode === "width" ? "active" : ""}" data-docx-mode="width" type="button">Page Width</button>
                  <button class="folio-seg-btn ${state.readerDocxMode === "reading" ? "active" : ""}" data-docx-mode="reading" type="button">Reading</button>
                </div>`,
              rightHtml: `
                <select class="folio-tone-select" id="docxToneSelect" aria-label="Paper tone">
                  <option value="normal" ${state.readerTone === "normal" ? "selected" : ""}>Normal</option>
                  <option value="sepia" ${state.readerTone === "sepia" ? "selected" : ""}>Sepia</option>
                  <option value="night" ${state.readerTone === "night" ? "selected" : ""}>Night</option>
                </select>
                <button class="folio-save-btn" id="folioExportPdfBtn" type="button">Export PDF</button>`,
            })}
            <div class="folio-workspace">
              <aside class="folio-rail" id="docxOutlineRail" ${docxRailOpen ? "" : "hidden"} aria-label="Document outline">
                <div style="font-size:11px;font-weight:700;color:var(--muted);letter-spacing:0.06em;padding:4px 10px 8px;">HEADINGS</div>
                <nav id="docxOutlineList" style="display:flex;flex-direction:column;gap:2px;"></nav>
                <div class="folio-rail-stats" id="docxStats"></div>
              </aside>
              <div class="folio-doc-stage">
                <article class="folio-doc-paper docx-paper tone-${state.readerTone} ${state.readerDocxMode === "reading" ? "is-reading" : ""}" id="docxPaperEl" style="zoom:${state.readerZoom};">
                  ${docHtml}
                </article>
              </div>
            </div>
          </div>`;
        const paper = document.getElementById("docxPaperEl");
        const outlineList = document.getElementById("docxOutlineList");
        const statsEl = document.getElementById("docxStats");
        if (paper && outlineList) {
          const headings = Array.from(paper.querySelectorAll("h1, h2, h3")).slice(0, 50);
          if (!headings.length) {
            outlineList.innerHTML = `<span style="font-size:12px;color:var(--muted);padding:4px 10px;">No headings found.</span>`;
          } else {
            headings.forEach((h, i) => {
              h.id = h.id || `docx-h-${i}`;
              const a = document.createElement("a");
              a.href = `#${h.id}`;
              a.className = `folio-outline-link ${h.tagName === "H3" ? "is-sub" : ""}`;
              a.textContent = h.textContent.trim() || `Section ${i + 1}`;
              outlineList.appendChild(a);
            });
          }
          if (statsEl) {
            const words = (paper.textContent || "").trim().split(/\s+/).filter(Boolean).length;
            const paras = paper.querySelectorAll("p").length;
            const imgs = paper.querySelectorAll("img").length;
            statsEl.innerHTML = `<span>${words.toLocaleString()} words</span><span>${paras} paragraphs &middot; ${imgs} images</span>`;
          }
        }
        document.getElementById("folioBackBtn")?.addEventListener("click", openHub);
      document.getElementById("folioSpeakTextBtn")?.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          showToast("Stopped reading aloud.", "info");
          return;
        }
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(displayText.slice(0, 12000)));
        showToast("Reading document aloud...", "info");
      });
        document.getElementById("docxRailToggle")?.addEventListener("click", () => {
          docxRailOpen = !docxRailOpen;
          state.readerDrawerOpen = docxRailOpen;
          paintDocx();
        });
        document.getElementById("docxZoomOut")?.addEventListener("click", () => {
          state.readerZoom = Math.max(0.6, Number((state.readerZoom - 0.1).toFixed(2)));
          paintDocx();
        });
        document.getElementById("docxZoomIn")?.addEventListener("click", () => {
          state.readerZoom = Math.min(2.0, Number((state.readerZoom + 0.1).toFixed(2)));
          paintDocx();
        });
        workspaceStage.querySelectorAll("[data-docx-mode]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.readerDocxMode = btn.dataset.docxMode;
            paintDocx();
          });
        });
        document.getElementById("docxToneSelect")?.addEventListener("change", (e) => {
          state.readerTone = e.target.value;
          try { localStorage.setItem("pannavic_pref_tone", state.readerTone); } catch {}
          paintDocx();
        });
        document.getElementById("folioExportPdfBtn")?.addEventListener("click", withStatusHandler(async () => {
          setStatus(`Converting ${f.name} to PDF locally...`);
          const pdfBytes = await convertOfficeFileToPdf(f);
          triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
          setStatus(`Exported PDF (${fmtSize(pdfBytes.length)}).`);
        }));
      };
      paintDocx();
    } catch {
      reportPillError();
      workspaceStage.innerHTML = `<p style="color:var(--red);padding:24px;">Unable to decode this .docx archive cleanly in-browser.</p>`;
    }
    return;
  }

  if (isPptx) {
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

      const picUrls = {};
      if (s.bgMediaPath && archive.index[s.bgMediaPath]) {
        const bgMb = await decodeZipEntryBytes(f.bytes, archive.index[s.bgMediaPath]);
        if (bgMb) picUrls[s.bgMediaPath] = trackBlobUrl(URL.createObjectURL(new Blob([bgMb], { type: mediaMime(s.bgMediaPath) })));
      }
      for (const el of s.elements) {
        if (el.type === "pic" && el.mediaPath && !picUrls[el.mediaPath]) {
          const entryKey = findArchiveKeyCI(archive.index, el.mediaPath);
          const mb = entryKey ? await decodeZipEntryBytes(f.bytes, archive.index[entryKey]) : null;
          if (mb)
            picUrls[el.mediaPath] = trackBlobUrl(
              URL.createObjectURL(new Blob([mb], { type: mediaMime(el.mediaPath) })),
            );
        }
      }

      const toCqw = (pt) => `${((pt / Math.max(320, slidePtW)) * 100).toFixed(3)}cqw`;
      const stripOpen = state.readerDrawerOpen !== false;
      const slideThumbTitle = (sl) => {
        for (const el of sl.elements || []) {
          const txt = (el.paragraphs || []).map((p) => p.text || "").join(" ").trim();
          if (txt) return txt.slice(0, 42);
        }
        return `Slide ${sl.num}`;
      };

      workspaceStage.innerHTML = `
        <div class="folio-office-shell ${state.pptxPresenting ? "is-presenting" : ""}">
          ${buildFolioTopbar({
            fileName: f.name,
            iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
            toggleBtnHtml: `<button class="folio-icon-btn ${stripOpen ? "active" : ""}" id="pptxStripToggle" type="button" title="Toggle Slides Strip" aria-label="Toggle Slides Strip"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg></button>`,
            centerHtml: `
              <div class="folio-pill-group">
                <button class="folio-pill-btn" id="pptxPrevBtn" type="button" ${state.readerPage <= 1 ? "disabled" : ""} aria-label="Previous slide">&lsaquo;</button>
                <span class="folio-zoom-val">Slide ${s.num} / ${slides.length}</span>
                <button class="folio-pill-btn" id="pptxNextBtn" type="button" ${state.readerPage >= slides.length ? "disabled" : ""} aria-label="Next slide">&rsaquo;</button>
              </div>
              <div class="folio-pill-group">
                <button class="folio-pill-btn" id="pptxZoomOut" type="button" aria-label="Zoom out">&minus;</button>
                <span class="folio-zoom-val">${Math.round(state.readerZoom * 100)}%</span>
                <button class="folio-pill-btn" id="pptxZoomIn" type="button" aria-label="Zoom in">+</button>
              </div>`,
            rightHtml: `
              <button class="folio-pill-action ${state.pptxAutoplay ? "active" : ""}" id="pptxTopAutoplayBtn" type="button" title="Autoplay slideshow">${state.pptxAutoplay ? "Pause" : "Autoplay"}</button>
              <button class="folio-pill-action" id="pptxPresentBtn" type="button">Present</button>
              <button class="folio-save-btn" id="pptxExportPdfBtn" type="button">Export PDF</button>`,
          })}
          <div class="folio-workspace">
            <aside class="folio-slide-strip" id="pptxSlideStrip" ${stripOpen ? "" : "hidden"} aria-label="Slide thumbnails">
              ${slides.map((sl) => `
                <button class="folio-slide-thumb ${sl.num === s.num ? "active" : ""}" data-slide-jump="${sl.num}" type="button">
                  <span class="folio-slide-thumb-num">${String(sl.num).padStart(2, "0")}</span>
                  <div class="folio-slide-thumb-box" style="background:${safeCssBackground(sl.bgColor, "#ffffff")};">${escapeHtml(slideThumbTitle(sl))}</div>
                </button>`).join("")}
            </aside>
            <div class="folio-pptx-stage" id="pptxStageArea">
              <div class="pptx-slide-surface" id="pptxSlideSurface" style="aspect-ratio:${aspect.toFixed(4)};background:${s.bgMediaPath && picUrls[s.bgMediaPath] ? `url('${picUrls[s.bgMediaPath]}') center/cover no-repeat` : safeCssBackground(s.bgColor, "#ffffff")};width:min(100%, ${state.pptxPresenting ? "1180px" : `${Math.round(920 * state.readerZoom)}px`});">
                ${s.elements
                  .map((el) => {
                    const rotCss = el.rotDeg ? `transform:rotate(${el.rotDeg.toFixed(2)}deg);` : "";
                    const posStyle = `left:${(el.x * 100).toFixed(2)}%;top:${(el.y * 100).toFixed(2)}%;width:${(el.w * 100).toFixed(2)}%;height:${(el.h * 100).toFixed(2)}%;${rotCss}`;
                    if (el.type === "pic") {
                      const u = picUrls[el.mediaPath];
                      return u ? `<div class="pptx-layer-pic" style="${posStyle}"><img src="${u}" alt="Slide image" /></div>` : "";
                    }
                    if (el.type === "table") {
                      return `<div class="pptx-layer-shape" style="${posStyle};overflow:auto;background:rgba(255,255,255,0.94);padding:0.5%;"><table class="csv-table" style="font-size:${toCqw(11)};"><tbody>${el.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
                    }
                    const vAlign = el.anchor === "ctr" ? "justify-content:center;" : el.anchor === "b" ? "justify-content:flex-end;" : "justify-content:flex-start;";
                    const bgCss = el.bg !== "transparent" ? `background:${safeCssBackground(el.bg, "transparent")};` : "";
                    const brdCss = el.borderClr ? `border:1.5px solid ${safeCssColor(el.borderClr, "transparent")};` : "";
                    const radCss = el.rounded || bgCss || brdCss ? "border-radius:0.8cqw;" : "";
                    const inner = el.paragraphs
                      .map((p) => {
                        const align = p.algn === "ctr" ? "center" : p.algn === "r" ? "right" : "left";
                        const spans = p.runs && p.runs.length
                          ? p.runs.map((r) => r.br ? "<br/>" : `<span style="color:${safeCssColor(r.color, "#111827")};font-size:${toCqw(r.szPt)};font-weight:${r.bold ? 700 : 400};${r.italic ? "font-style:italic;" : ""}${r.underline ? "text-decoration:underline;" : ""}">${escapeHtml(r.text)}</span>`).join("")
                          : `<span style="color:${safeCssColor(p.color, "#111827")};font-size:${toCqw(p.szPt)};font-weight:${p.bold ? 700 : 400};">${escapeHtml(p.text)}</span>`;
                        return `<div style="text-align:${align};margin-bottom:0.25cqw;">${spans}</div>`;
                      })
                      .join("");
                    return `<div class="pptx-layer-shape" style="${posStyle}${vAlign}${bgCss}${brdCss}${radCss}">${inner}</div>`;
                  })
                  .join("")}
              </div>
              ${state.pptxPresenting ? `
                <div class="folio-presenter-hud" role="toolbar" aria-label="Presentation controls">
                  <button class="folio-pill-btn" id="pptxHudPrev" type="button" aria-label="Previous slide">&lsaquo;</button>
                  <span class="folio-zoom-val">Slide ${s.num} / ${slides.length}</span>
                  <button class="folio-pill-btn" id="pptxHudNext" type="button" aria-label="Next slide">&rsaquo;</button>
                  <button class="folio-pill-action ${state.pptxAutoplay ? "active" : ""}" id="pptxHudAutoplay" type="button">${state.pptxAutoplay ? "Pause" : "Autoplay"}</button>
                  <select class="folio-tone-select" id="pptxHudInterval" aria-label="Autoplay interval">
                    ${[3, 5, 10, 15].map((sec) => `<option value="${sec}" ${(state.pptxIntervalSec || 5) === sec ? "selected" : ""}>${sec}s</option>`).join("")}
                  </select>
                  <button class="folio-pill-action" id="pptxHudExit" type="button">Exit</button>
                </div>` : ""}
            </div>
          </div>
        </div>`;

      const startAutoplayTimer = () => {
        if (pptxAutoplayTimer !== null) clearInterval(pptxAutoplayTimer);
        const sec = Math.max(2, Number(state.pptxIntervalSec || 5));
        pptxAutoplayTimer = setInterval(() => {
          if (state.tool !== "reader" || !state.files.length) {
            stopPptxAutoplay();
            return;
          }
          state.readerPage = state.readerPage >= slides.length ? 1 : state.readerPage + 1;
          renderReader();
        }, sec * 1000);
      };
      const toggleAutoplay = () => {
        if (state.pptxAutoplay) {
          stopPptxAutoplay();
        } else {
          state.pptxAutoplay = true;
          startAutoplayTimer();
        }
        renderReader();
      };

      document.getElementById("folioBackBtn")?.addEventListener("click", openHub);
      document.getElementById("folioSpeakTextBtn")?.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          showToast("Stopped reading aloud.", "info");
          return;
        }
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(displayText.slice(0, 12000)));
        showToast("Reading document aloud...", "info");
      });
      document.getElementById("pptxStripToggle")?.addEventListener("click", () => {
        state.readerDrawerOpen = !stripOpen;
        renderReader();
      });
      document.getElementById("pptxPrevBtn")?.addEventListener("click", () => { state.readerPage--; renderReader(); });
      document.getElementById("pptxNextBtn")?.addEventListener("click", () => { state.readerPage++; renderReader(); });
      document.getElementById("pptxHudPrev")?.addEventListener("click", () => { state.readerPage = state.readerPage <= 1 ? slides.length : state.readerPage - 1; renderReader(); });
      document.getElementById("pptxHudNext")?.addEventListener("click", () => { state.readerPage = state.readerPage >= slides.length ? 1 : state.readerPage + 1; renderReader(); });
      document.getElementById("pptxTopAutoplayBtn")?.addEventListener("click", toggleAutoplay);
      document.getElementById("pptxHudAutoplay")?.addEventListener("click", toggleAutoplay);
      document.getElementById("pptxHudInterval")?.addEventListener("change", (e) => {
        state.pptxIntervalSec = Number(e.target.value) || 5;
        if (state.pptxAutoplay) startAutoplayTimer();
      });
      document.getElementById("pptxZoomOut")?.addEventListener("click", () => { state.readerZoom = Math.max(0.6, Number((state.readerZoom - 0.1).toFixed(2))); renderReader(); });
      document.getElementById("pptxZoomIn")?.addEventListener("click", () => { state.readerZoom = Math.min(1.6, Number((state.readerZoom + 0.1).toFixed(2))); renderReader(); });
      document.getElementById("pptxPresentBtn")?.addEventListener("click", async () => {
        state.pptxPresenting = true;
        renderReader();
        try {
          if (workspaceStage && !document.fullscreenElement) await workspaceStage.requestFullscreen();
        } catch {}
      });
      document.getElementById("pptxHudExit")?.addEventListener("click", async () => {
        state.pptxPresenting = false;
        stopPptxAutoplay();
        if (document.fullscreenElement) { try { await document.exitFullscreen(); } catch {} }
        renderReader();
      });
      if (state.pptxPresenting) {
        document.getElementById("pptxSlideSurface")?.addEventListener("click", () => {
          state.readerPage = state.readerPage >= slides.length ? 1 : state.readerPage + 1;
          renderReader();
        });
      }
      document.getElementById("pptxExportPdfBtn")?.addEventListener("click", withStatusHandler(async () => {
        setStatus(`Converting ${f.name} slides to PDF locally...`);
        const pdfBytes = await convertOfficeFileToPdf(f);
        triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
        setStatus(`Exported slides PDF (${fmtSize(pdfBytes.length)}).`);
      }));
      workspaceStage.querySelectorAll("[data-slide-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.readerPage = Number(btn.dataset.slideJump);
          renderReader();
        });
      });
      setStatus(`Showing Slide ${s.num} of ${slides.length}.`);
    } catch {
      reportPillError();
      workspaceStage.innerHTML = `<p style="color:var(--red);padding:24px;">Unable to decode this .pptx deck cleanly in-browser.</p>`;
    }
    return;
  }

  const renderFolioSpreadsheet = (sheets) => {
    let activeSheet = 0, sheetQuery = "", sortCol = -1, sortAsc = true, wrapText = false;
    let selectedCoord = "A1", selectedVal = "";
    const colLetter = (idx) => {
      let s = "", n = idx + 1;
      while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
      return s;
    };
    const buildGrid = () => {
      const sh = sheets[activeSheet] || { name: "Sheet1", rows: [] };
      const head = sh.rows[0] || [];
      let body = sh.rows.slice(1);
      const q = sheetQuery.trim().toLowerCase();
      if (q) body = body.filter((r) => r.some((c) => String(c).toLowerCase().includes(q)));
      if (sortCol >= 0) {
        body = [...body].sort((a, b) => {
          const av = String(a[sortCol] ?? ""), bv = String(b[sortCol] ?? "");
          const an = Number(av), bn = Number(bv);
          if (av !== "" && bv !== "" && !Number.isNaN(an) && !Number.isNaN(bn)) return sortAsc ? an - bn : bn - an;
          return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
        });
      }
      const gridHost = document.getElementById("folioGridHost");
      const statsEl = document.getElementById("folioSheetStats");
      if (statsEl) statsEl.textContent = `${body.length} rows × ${head.length} cols`;
      if (!gridHost) return;
      if (!head.length && !body.length) {
        gridHost.innerHTML = `<p style="padding:24px;color:var(--muted);">No worksheet data found.</p>`;
        return;
      }
      gridHost.innerHTML = `
        <table class="folio-grid-table ${wrapText ? "is-wrapped" : ""}">
          <thead>
            <tr>
              <th class="folio-row-num">#</th>
              ${head.map((c, ci) => `<th data-sort-col="${ci}" title="Click to sort">${colLetter(ci)} · ${escapeHtml(c)} ${sortCol === ci ? (sortAsc ? "&#9650;" : "&#9660;") : ""}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${body.map((r, ri) => `
              <tr>
                <td class="folio-row-num">${ri + 1}</td>
                ${head.map((_, ci) => {
                  const val = String(r[ci] ?? "");
                  const coord = `${colLetter(ci)}${ri + 2}`;
                  return `<td data-cell-coord="${coord}" data-cell-val="${escapeHtml(val)}" class="${selectedCoord === coord ? "is-selected-cell" : ""}">${escapeHtml(val)}</td>`;
                }).join("")}
              </tr>`).join("")}
          </tbody>
        </table>`;
      gridHost.querySelectorAll("[data-sort-col]").forEach((th) => {
        th.addEventListener("click", () => {
          const ci = Number(th.dataset.sortCol);
          if (sortCol === ci) sortAsc = !sortAsc;
          else { sortCol = ci; sortAsc = true; }
          buildGrid();
        });
      });
      gridHost.querySelectorAll("[data-cell-coord]").forEach((td) => {
        td.addEventListener("click", () => {
          gridHost.querySelector(".is-selected-cell")?.classList.remove("is-selected-cell");
          td.classList.add("is-selected-cell");
          selectedCoord = td.dataset.cellCoord;
          selectedVal = td.dataset.cellVal || "—";
          const coordEl = document.getElementById("folioFxCoord");
          const valEl = document.getElementById("folioFxVal");
          if (coordEl) coordEl.textContent = selectedCoord;
          if (valEl) valEl.textContent = selectedVal;
        });
      });
    };

    workspaceStage.innerHTML = `
      <div class="folio-office-shell">
        ${buildFolioTopbar({
          fileName: f.name,
          iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
          centerHtml: `
            <div class="folio-sheet-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
              <label class="sr-only" for="sheetSearchInput">Filter rows or search cells</label>
              <input id="sheetSearchInput" type="search" placeholder="Filter rows or search cells..." value="${escapeHtml(sheetQuery)}" />
            </div>`,
          rightHtml: `
            <button class="folio-pill-action ${wrapText ? "active" : ""}" id="folioWrapBtn" type="button">Wrap Text</button>
            <button class="folio-pill-action" id="folioExportCsvBtn" type="button">Export CSV</button>
            <button class="folio-save-btn" id="folioExportPdfBtn" type="button">Export PDF</button>`,
        })}
        <div class="folio-fx-bar">
          <div class="folio-fx-left">
            <span class="folio-fx-coord" id="folioFxCoord">${selectedCoord}</span>
            <span style="color:var(--primary);font-style:italic;font-weight:700;">fx</span>
            <span class="folio-fx-val" id="folioFxVal">${escapeHtml(selectedVal || "Click any cell to inspect")}</span>
          </div>
          <span class="folio-zoom-val" id="folioSheetStats"></span>
        </div>
        <div class="folio-grid-scroll" id="folioGridHost"></div>
        <div class="folio-sheet-tabs" role="tablist" aria-label="Workbook sheets">
          ${sheets.map((sh, i) => `<button class="folio-sheet-tab ${i === activeSheet ? "active" : ""}" data-sheet-tab="${i}" role="tab" aria-selected="${i === activeSheet}" type="button">${escapeHtml(sh.name || `Sheet ${i + 1}`)}</button>`).join("")}
        </div>
      </div>`;

    buildGrid();
    document.getElementById("folioBackBtn")?.addEventListener("click", openHub);
    document.getElementById("sheetSearchInput")?.addEventListener("input", (e) => { sheetQuery = e.target.value; buildGrid(); });
    document.getElementById("folioWrapBtn")?.addEventListener("click", (e) => {
      wrapText = !wrapText;
      e.currentTarget.classList.toggle("active", wrapText);
      buildGrid();
    });
    document.getElementById("folioExportCsvBtn")?.addEventListener("click", () => {
      const sh = sheets[activeSheet] || { name: "sheet", rows: [] };
      const csv = sh.rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
      triggerDownload(new TextEncoder().encode(csv), `${f.name.replace(/\.[^.]+$/, "")}-${sh.name || "sheet"}.csv`, "text/csv");
    });
    document.getElementById("folioExportPdfBtn")?.addEventListener("click", withStatusHandler(async () => {
      setStatus(`Converting ${f.name} to PDF locally...`);
      const pdfBytes = await convertOfficeFileToPdf(f);
      triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
      setStatus(`Exported PDF (${fmtSize(pdfBytes.length)}).`);
    }));
    workspaceStage.querySelectorAll("[data-sheet-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeSheet = Number(tab.dataset.sheetTab);
        sortCol = -1;
        workspaceStage.querySelectorAll("[data-sheet-tab]").forEach((t, idx) => {
          t.classList.toggle("active", idx === activeSheet);
          t.setAttribute("aria-selected", String(idx === activeSheet));
        });
        buildGrid();
      });
    });
  };

  if (isXlsx || isLegacyXls) {
    try {
      const sheets = isLegacyXls
        ? await parseXlsSheets(f.bytes)
        : parseXlsxSheets(await extractZipArchive(f.bytes, false));
      renderFolioSpreadsheet(sheets);
    } catch (err) {
      console.error("Excel decode error:", err);
      reportPillError();
      workspaceStage.innerHTML = `<p style="color:var(--red);padding:24px;">Unable to decode this Excel workbook cleanly in-browser (${escapeHtml(err?.message || "Invalid workbook")}).</p>`;
    }
    return;
  }

  if (isImg) {
    let url;
    try {
      url = await createReaderImagePreviewUrl(f);
    } catch (err) {
      if (renderGeneration !== readerRenderGeneration) return;
      reportPillError();
      workspaceStage.innerHTML = `<p style="color:var(--red);padding:24px;">Unable to create a safe image preview for this file.</p>`;
      setStatus(err?.message || "Unable to create an image preview.");
      return;
    }
    if (renderGeneration !== readerRenderGeneration) {
      URL.revokeObjectURL(url);
      transientBlobUrls.delete(url);
      return;
    }
    const paintImg = () => {
      workspaceStage.innerHTML = `
        <div class="folio-office-shell">
          ${buildFolioTopbar({
            fileName: f.name,
            iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
            centerHtml: `
              <div class="folio-pill-group">
                <button class="folio-pill-btn" id="imgZoomOut" type="button" aria-label="Zoom out">&minus;</button>
                <span class="folio-zoom-val">${Math.round(state.readerZoom * 100)}%</span>
                <button class="folio-pill-btn" id="imgZoomIn" type="button" aria-label="Zoom in">+</button>
              </div>
              <button class="folio-pill-action" id="imgRotateBtn" type="button">Rotate ${state.readerRotate}&deg;</button>`,
            rightHtml: `
              <button class="folio-pill-action" id="imgDownloadBtn" type="button">Download</button>
              <button class="folio-save-btn" id="imgToPdfBtn" type="button">Export PDF</button>`,
          })}
          <div class="folio-image-stage preview-box">
            <img src="${url}" alt="${escapeHtml(f.name)}" style="transform:scale(${state.readerZoom}) rotate(${state.readerRotate}deg);" />
            <aside class="folio-dock" role="toolbar" aria-label="Image tools">
              <button class="folio-tool-btn" id="dockImgZoomIn" type="button" title="Zoom in" aria-label="Zoom in"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg></button>
              <button class="folio-tool-btn" id="dockImgZoomOut" type="button" title="Zoom out" aria-label="Zoom out"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg></button>
              <button class="folio-tool-btn" id="dockImgRotate" type="button" title="Rotate 90 degrees" aria-label="Rotate"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg></button>
            </aside>
          </div>
        </div>`;
      document.getElementById("folioBackBtn")?.addEventListener("click", openHub);
      document.getElementById("folioSpeakTextBtn")?.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          showToast("Stopped reading aloud.", "info");
          return;
        }
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(displayText.slice(0, 12000)));
        showToast("Reading document aloud...", "info");
      });
      const zoomIn = () => { state.readerZoom = Math.min(3.0, Number((state.readerZoom + 0.2).toFixed(2))); paintImg(); };
      const zoomOut = () => { state.readerZoom = Math.max(0.4, Number((state.readerZoom - 0.2).toFixed(2))); paintImg(); };
      const rotate = () => { state.readerRotate = (state.readerRotate + 90) % 360; paintImg(); };
      document.getElementById("imgZoomIn")?.addEventListener("click", zoomIn);
      document.getElementById("dockImgZoomIn")?.addEventListener("click", zoomIn);
      document.getElementById("imgZoomOut")?.addEventListener("click", zoomOut);
      document.getElementById("dockImgZoomOut")?.addEventListener("click", zoomOut);
      document.getElementById("imgRotateBtn")?.addEventListener("click", rotate);
      document.getElementById("dockImgRotate")?.addEventListener("click", rotate);
      document.getElementById("imgDownloadBtn")?.addEventListener("click", () => triggerDownload(f.bytes, f.name, f.type || "image/png"));
      document.getElementById("imgToPdfBtn")?.addEventListener("click", withStatusHandler(async () => {
        setStatus(`Converting ${f.name} to PDF locally...`);
        const pdfBytes = await createImagePdfBytes(f);
        triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
        setStatus(`Exported PDF (${fmtSize(pdfBytes.length)}).`);
      }));
    };
    paintImg();
    return;
  }

  if (isTextLike) {
    const rawText = new TextDecoder().decode(f.bytes);
    if (isCsv) {
      const rows = rawText.split(/\r?\n/).filter(Boolean).slice(0, 500).map((r) => r.split(","));
      renderFolioSpreadsheet([{ name: f.name, rows }]);
      return;
    }
    let textMode = lower.endsWith(".md") ? "preview" : "raw";
    let displayText = rawText;
    if (isJson) {
      try { displayText = JSON.stringify(JSON.parse(rawText), null, 2); } catch {}
    }
    const mdHtml = lower.endsWith(".md")
      ? escapeHtml(rawText)
          .replace(
            /```mermaid\n([\s\S]*?)```/g,
            '<div class="folio-mermaid-card" style="border:1px solid var(--border);border-radius:10px;padding:12px;margin:10px 0;background:var(--surface-alt);"><div style="font-size:11px;font-weight:700;color:var(--primary);margin-bottom:6px;">MERMAID DIAGRAM</div><pre style="margin:0;font-family:monospace;white-space:pre-wrap;">$1</pre></div>',
          )
          .replace(/```[\w-]*\n([\s\S]*?)```/g, '<pre class="folio-md-code"><code>$1</code></pre>')
          .replace(
            /\$\$([^$]+)\$\$/g,
            '<div class="folio-math-block" style="font-family:Cambria Math,serif;font-style:italic;padding:8px 12px;margin:8px 0;border-left:3px solid var(--primary);background:var(--surface-alt);">$1</div>',
          )
          .replace(
            /\$([^$\n]+)\$/g,
            '<span class="folio-math-inline" style="font-family:Cambria Math,serif;font-style:italic;">$1</span>',
          )
          .replace(/((?:^\|.+\|\s*(?:\r?\n|$)){2,})/gm, (tbl) => {
            const lines = tbl
              .trim()
              .split(/\r?\n/)
              .filter((l) => !/^\|[\s:-]+\|$/.test(l.replace(/[^|\s:-]/g, "")));
            if (!lines.length) return tbl;
            const rowsHtml = lines
              .map((line, ri) => {
                const cells = line.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
                const tag = ri === 0 ? "th" : "td";
                return `<tr>${cells.map((c) => `<${tag}>${c}</${tag}>`).join("")}</tr>`;
              })
              .join("");
            return `<table class="folio-grid-table" style="margin:10px 0;">${rowsHtml}</table>`;
          })
          .replace(/^### (.+)$/gm, "<h3>$1</h3>")
          .replace(/^## (.+)$/gm, "<h2>$1</h2>")
          .replace(/^# (.+)$/gm, "<h1>$1</h1>")
          .replace(/^&gt; (.+)$/gm, "<blockquote>$1</blockquote>")
          .replace(/^- \[x\] (.+)$/gim, "<li>&#9745; $1</li>")
          .replace(/^- \[ \] (.+)$/gim, "<li>&#9744; $1</li>")
          .replace(/^- (.+)$/gm, "<li>$1</li>")
          .replace(/`([^`]+)`/g, "<code>$1</code>")
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(/\*([^*]+)\*/g, "<em>$1</em>")
          .replace(/~~([^~]+)~~/g, "<del>$1</del>")
          .replace(/\n{2,}/g, "<br/><br/>")
          .replace(/\n/g, "<br/>")
      : "";
    const paintText = () => {
      workspaceStage.innerHTML = `
        <div class="folio-office-shell">
          ${buildFolioTopbar({
            fileName: f.name,
            iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
            centerHtml: lower.endsWith(".md")
              ? `<div class="folio-segmented" role="group" aria-label="View mode">
                   <button class="folio-seg-btn ${textMode === "preview" ? "active" : ""}" data-txt-mode="preview" type="button">Preview</button>
                   <button class="folio-seg-btn ${textMode === "raw" ? "active" : ""}" data-txt-mode="raw" type="button">Raw</button>
                 </div>`
              : "",
            rightHtml: `
              <button class="folio-pill-action" id="folioSpeakTextBtn" type="button">Read Aloud</button>
              <button class="folio-pill-action" id="folioCopyTextBtn" type="button">Copy Text</button>
              <button class="folio-save-btn" id="folioTextExportPdfBtn" type="button">Export PDF</button>`,
          })}
          <div class="folio-code-stage">
            ${lower.endsWith(".md") && textMode === "preview"
              ? `<article class="folio-doc-paper docx-paper tone-${state.readerTone}">${mdHtml}</article>`
              : `<pre class="folio-code-card">${escapeHtml(displayText)}</pre>`}
          </div>
        </div>`;
      document.getElementById("folioBackBtn")?.addEventListener("click", openHub);
      document.getElementById("folioSpeakTextBtn")?.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          showToast("Stopped reading aloud.", "info");
          return;
        }
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(displayText.slice(0, 12000)));
        showToast("Reading document aloud...", "info");
      });
      workspaceStage.querySelectorAll("[data-txt-mode]").forEach((btn) => {
        btn.addEventListener("click", () => { textMode = btn.dataset.txtMode; paintText(); });
      });
      document.getElementById("folioCopyTextBtn")?.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(displayText); showToast("Copied to clipboard.", "success"); } catch {}
      });
      document.getElementById("folioTextExportPdfBtn")?.addEventListener("click", withStatusHandler(async () => {
        setStatus(`Converting ${f.name} to PDF locally...`);
        const pdfBytes = await convertOfficeFileToPdf(f);
        triggerDownload(pdfBytes, f.name.replace(/\.[^.]+$/, "") + ".pdf");
        setStatus(`Exported PDF (${fmtSize(pdfBytes.length)}).`);
      }));
    };
    paintText();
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
        : hasImgs
          ? `
      <div class="grouped-panel" style="margin-bottom:12px;">
        <span class="section-cap">SCAN &amp; CROP</span>
        <div class="preset-row">
          <button class="chip-btn ${state.convertScanBoost ? "active" : ""}" id="toggleScanBoostBtn" type="button">B&amp;W Scan Boost: ${state.convertScanBoost ? "ON" : "OFF"}</button>
          <button class="chip-btn ${state.convertFitA4 ? "active" : ""}" id="toggleConvertA4Btn" type="button">Fit A4: ${state.convertFitA4 ? "ON" : "OFF"}</button>
        </div>
        <div class="field-group" style="margin-top:8px;">
          <label for="convertTrimPct">Smart Edge Crop (${state.convertTrimPct || 0}%)</label>
          <input id="convertTrimPct" type="range" min="0" max="15" step="1" value="${state.convertTrimPct || 0}" />
        </div>
      </div>
    `
          : ""
    }
    <button class="btn-primary" id="runConvertBtn" type="button" ${state.files.length ? "" : "disabled"}>Convert &amp; Download</button>
    <button class="btn-secondary" id="abortConvertBtn" style="margin-top:8px;" type="button">Stop Running Job</button>
    ${
      !hasPdf && !hasImgs && /\.(docx|pptx|xlsx)$/i.test(first?.name || "")
        ? `<p class="tool-privacy-note">Office-to-PDF conversion may change fonts, tables, or layout. Review the exported file before using or sharing it.</p>`
        : ""
    }
  `;

  inspectorBody.querySelectorAll("[data-cfmt]").forEach((b) => {
    b.addEventListener("click", () => {
      state.convertOutFormat = b.dataset.cfmt;
      renderConvert();
    });
  });
  document.getElementById("toggleScanBoostBtn")?.addEventListener("click", () => {
    state.convertScanBoost = !state.convertScanBoost;
    renderConvert();
  });
  document.getElementById("toggleConvertA4Btn")?.addEventListener("click", () => {
    state.convertFitA4 = !state.convertFitA4;
    renderConvert();
  });
  document.getElementById("convertTrimPct")?.addEventListener("input", (e) => {
    state.convertTrimPct = Number(e.target.value) || 0;
  });
  document.getElementById("abortConvertBtn")?.addEventListener("click", () => {
    state.cancelRequested = true;
    setStatus("Cancellation requested.");
  });

  if (!state.files.length) {
    workspaceStage.innerHTML = `
      <p style="margin:0 0 12px;color:var(--muted);">Convert <strong>PDF &rarr; JPG/PNG pages</strong>, <strong>multiple Photos &rarr; PDF</strong>, or <strong>TXT / MD / CSV &rarr; clean A4 PDF</strong> locally — or write a quick memo below:</p>
      <div class="grouped-panel">
        <span class="section-cap">QUICK MEMO &rarr; CLEAN A4 PDF</span>
        <label class="sr-only" for="quickNoteTitle">Memo title</label>
        <input id="quickNoteTitle" type="text" placeholder="Note title (optional)" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text);font-size:13px;margin-bottom:8px;" />
        <label class="sr-only" for="quickNoteBody">Memo content</label>
        <textarea id="quickNoteBody" rows="6" placeholder="Type or paste notes here to export as a clean A4 PDF offline..." style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text);font-size:13px;resize:vertical;"></textarea>
        <button class="btn-primary" id="exportQuickNoteBtn" type="button" style="margin-top:8px;width:auto;">Export Note as A4 PDF</button>
      </div>`;
    document.getElementById("exportQuickNoteBtn")?.addEventListener("click", withStatusHandler(async () => {
      const title = (document.getElementById("quickNoteTitle")?.value || "").trim();
      const body = (document.getElementById("quickNoteBody")?.value || "").trim();
      if (!body && !title) { setStatus("Type some text first to export a PDF note."); return STATUS_CANCELLED; }
      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      const fBold = await outDoc.embedFont(StandardFonts.HelveticaBold);
      const fReg = await outDoc.embedFont(StandardFonts.Helvetica);
      let pg = outDoc.addPage([595, 842]);
      let y = 795;
      if (title) {
        pg.drawText(safeAscii(title), { x: 44, y, size: 16, font: fBold, color: rgb(0.06, 0.09, 0.16) });
        y -= 28;
      }
      for (const rawLine of body.split(/\r?\n/)) {
        const lines = rawLine.trim() ? wrapChars(rawLine, 84) : [""];
        for (const ln of lines) {
          if (y < 48) { pg = outDoc.addPage([595, 842]); y = 795; }
          pg.drawText(safeAscii(ln), { x: 44, y, size: 10.5, font: fReg, color: rgb(0.14, 0.17, 0.23) });
          y -= 15;
        }
      }
      const saved = await outDoc.save();
      triggerDownload(saved, (title || "pannavic_note").replace(/[^a-z0-9_-]+/gi, "_") + ".pdf");
    }));
    return;
  }

  workspaceStage.innerHTML = `
    <div class="stat-card">
      ${state.files.map((f) => `<div class="stat-row"><span>${escapeHtml(f.name)}</span><strong>${fmtSize(f.bytes.length)}</strong></div>`).join("")}
    </div>
  `;

  document
    .getElementById("runConvertBtn")
    ?.addEventListener("click", withStatusHandler(async () => {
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
            return STATUS_CANCELLED;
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
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = () => {
              URL.revokeObjectURL(url);
              reject(new Error("Unable to load the selected image."));
            };
            img.src = url;
          });
          const trim = (state.convertTrimPct || 0) / 100;
          const sx = Math.round(img.naturalWidth * trim);
          const sy = Math.round(img.naturalHeight * trim);
          const sw = Math.max(10, img.naturalWidth - sx * 2);
          const sh = Math.max(10, img.naturalHeight - sy * 2);
          const c = document.createElement("canvas");
          c.width = sw;
          c.height = sh;
          const cctx = c.getContext("2d");
          cctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
          if (state.convertScanBoost) {
            applyAdaptiveScanThreshold(cctx, sw, sh);
          }
          URL.revokeObjectURL(url);
          const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.9);
          freeCanvas(c);
          const emb = await outDoc.embedJpg(jpg);
          if (state.convertFitA4) {
            const pg = outDoc.addPage([595, 842]);
            const sc = Math.min(555 / emb.width, 802 / emb.height);
            const dw = emb.width * sc, dh = emb.height * sc;
            pg.drawImage(emb, { x: (595 - dw) / 2, y: (842 - dh) / 2, width: dw, height: dh });
          } else {
            const pg = outDoc.addPage([emb.width, emb.height]);
            pg.drawImage(emb, {
              x: 0,
              y: 0,
              width: emb.width,
              height: emb.height,
            });
          }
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
    }));
}

// Zero-dependency uncompressed (STORE) PKZIP builder for instant offline batch ZIP downloads
function crc32Bytes(u8) {
  let crc = 0xffffffff;
  for (let i = 0; i < u8.length; i++) {
    crc ^= u8[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipStore(entries) {
  const te = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const ent of entries) {
    const nameBytes = te.encode(String(ent.name || "file.bin").replace(/^\/+/, ""));
    const data = ent.bytes instanceof Uint8Array ? ent.bytes : new Uint8Array(ent.bytes);
    const crc = crc32Bytes(data);

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(8, 0, true); // STORE
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);
    localParts.push(lh, data);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centralParts.push(ch);

    offset += lh.length + data.length;
  }

  let cdSize = 0;
  for (const c of centralParts) cdSize += c.length;
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);

  const out = new Uint8Array(offset + cdSize + eocd.length);
  let p = 0;
  for (const part of localParts) { out.set(part, p); p += part.length; }
  for (const part of centralParts) { out.set(part, p); p += part.length; }
  out.set(eocd, p);
  return out;
}

// ---------------- 1. Target-KB Compression ----------------
async function compressSingleFileToTarget(fileRec, targetBytes, onProgress) {
  const isPdfFile =
    fileRec.type === "application/pdf" || fileRec.name.toLowerCase().endsWith(".pdf");
  if (!isPdfFile) {
    const url = URL.createObjectURL(new Blob([fileRec.bytes], { type: fileRec.type }));
    const img = new Image();
    await new Promise((res, reject) => {
      img.onload = res;
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(`Unable to load "${fileRec.name}".`));
      };
      img.src = url;
    });
    const scales = [1.0, 0.85, 0.7, 0.55, 0.4];
    let best = null;
    let smallest = null;
    const cropRatios = { passport: 35 / 45, visa: 1, signature: 7 / 3 };
    const cropAspect = cropRatios[state.compressCropPreset] || null;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (cropAspect && sw > 0 && sh > 0) {
      const srcAspect = sw / sh;
      if (srcAspect > cropAspect) {
        sw = Math.round(sh * cropAspect);
        sx = Math.round((img.naturalWidth - sw) / 2);
      } else {
        sh = Math.round(sw / cropAspect);
        sy = Math.round((img.naturalHeight - sh) / 2);
      }
    }
    for (const sc of scales) {
      const c = document.createElement("canvas");
      c.width = Math.max(200, Math.round(sw * sc));
      c.height = Math.max(120, Math.round(sh * sc));
      const ctx = c.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
      const highOut = await canvasToBlobBytes(c, "image/jpeg", 0.98);
      if (!smallest || highOut.length < smallest.length) smallest = highOut;
      if (highOut.length <= targetBytes) {
        best = highOut;
        if (sc === 1.0 && highOut.length < targetBytes * 0.85) {
          const maxOut = await canvasToBlobBytes(c, "image/jpeg", 1.0);
          if (maxOut.length <= targetBytes && maxOut.length > best.length) best = maxOut;
        }
      } else {
        let lo = 0.2, hi = 0.96;
        for (let step = 0; step < 6; step++) {
          const mid = (lo + hi) / 2;
          const out = await canvasToBlobBytes(c, "image/jpeg", mid);
          if (!smallest || out.length < smallest.length) smallest = out;
          if (out.length <= targetBytes) { best = out; lo = mid; }
          else hi = mid;
        }
      }
      freeCanvas(c);
      if (best && best.length <= targetBytes) break;
      await yieldUi();
    }
    URL.revokeObjectURL(url);
    const chosenImg = best || smallest || fileRec.bytes;
    const keepOrigImg =
      state.compressCropPreset === "none" &&
      fileRec.bytes.length <= targetBytes &&
      chosenImg.length > fileRec.bytes.length;
    return {
      bytes: keepOrigImg ? new Uint8Array(fileRec.bytes) : chosenImg,
      outputName: keepOrigImg
        ? fileRec.name
        : fileRec.name.replace(/\.[^.]+$/, "") + "_compressed.jpg",
      mime: keepOrigImg ? (fileRec.type || "image/jpeg") : "image/jpeg",
      keptOriginal: keepOrigImg,
    };
  }

  const srcDoc = await getSharedPdfDoc(fileRec);
  await ensurePdfLib();

  // 1) Try lossless vector-preserving rebuild first (keeps text 100% razor-sharp)
  try {
    const losslessDoc = await PDFDocument.load(fileRec.bytes, { ignoreEncryption: true });
    losslessDoc.setTitle("");
    losslessDoc.setAuthor("");
    losslessDoc.setSubject("");
    losslessDoc.setKeywords([]);
    losslessDoc.setCreator("Pannavic");
    losslessDoc.setProducer("Pannavic");
    const losslessBytes = await losslessDoc.save({ useObjectStreams: true });
    if (losslessBytes.length <= targetBytes) {
      return {
        bytes: losslessBytes,
        outputName: fileRec.name.replace(/\.pdf$/i, "") + "_compressed.pdf",
        mime: "application/pdf",
        keptOriginal: false,
        lossless: true,
      };
    }
  } catch {
    // Proceed to raster binary-search path if lossless load fails
  }

  // Warn clearly when target budget forces tight rasterization (< 25 KB/page)
  const kbPerPage = targetBytes / 1024 / Math.max(1, srcDoc.numPages);
  if (kbPerPage < 25) {
    setStatus(
      `Note: ~${Math.round(kbPerPage)} KB/page is very tight — rasterizing vector text may reduce sharpness.`,
    );
  }

  let bestPdf = null;
  let smallestPdf = null;
  const isLargeBudget = targetBytes >= 1536 * 1024;
  let scaleLow = isLargeBudget ? 1.0 : 0.65;
  let scaleHigh = isLargeBudget ? (state.lowRam ? 1.8 : 2.2) : (state.lowRam ? 1.4 : 1.85);
  let qualityLow = isLargeBudget ? 0.62 : 0.32;
  let qualityHigh = 0.96;

  for (let step = 1; step <= 5; step++) {
    // Keep resolution sharper on the first attempt before stepping down
    const scale = step === 1 ? (scaleLow + scaleHigh * 2) / 3 : (scaleLow + scaleHigh) / 2;
    const quality = (qualityLow + qualityHigh) / 2;
    const jpegBuffers = [];
    let saved = null;
    try {
      const outDoc = await PDFDocument.create();
      for (let p = 1; p <= srcDoc.numPages; p++) {
        if (state.cancelRequested) {
          if (bestPdf && bestPdf !== smallestPdf) bestPdf.fill(0);
          if (smallestPdf) smallestPdf.fill(0);
          return null;
        }
        if (onProgress) onProgress(step, p, srcDoc.numPages, scale, quality);
        const page = await srcDoc.getPage(p);
        const baseViewport = page.getViewport({ scale: 1 });
        const pixelLimit = state.lowRam ? 12_000_000 : 24_000_000;
        const sideLimit = 8192;
        const safeScale = Math.min(
          scale,
          Math.sqrt(pixelLimit / (baseViewport.width * baseViewport.height)),
          sideLimit / Math.max(baseViewport.width, baseViewport.height),
        );
        const vp = page.getViewport({ scale: safeScale });
        const c = document.createElement("canvas");
        c.width = Math.ceil(vp.width);
        c.height = Math.ceil(vp.height);
        try {
          await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
          const jpgBytes = await canvasToBlobBytes(c, "image/jpeg", quality);
          jpegBuffers.push(jpgBytes);
          const embedded = await outDoc.embedJpg(jpgBytes);
          const newP = outDoc.addPage([baseViewport.width, baseViewport.height]);
          newP.drawImage(embedded, { x: 0, y: 0, width: newP.getWidth(), height: newP.getHeight() });
          await yieldUi();
        } finally {
          freeCanvas(c);
          page.cleanup();
        }
      }
      saved = await outDoc.save();
    } finally {
      for (const buffer of jpegBuffers) buffer.fill(0);
    }

    if (!smallestPdf || saved.length < smallestPdf.length) {
      if (smallestPdf && smallestPdf !== bestPdf) smallestPdf.fill(0);
      smallestPdf = saved;
    }
    if (saved.length <= targetBytes) {
      if (bestPdf && bestPdf !== smallestPdf) bestPdf.fill(0);
      bestPdf = saved;
      scaleLow = scale;
      qualityLow = quality;
    } else {
      scaleHigh = scale;
      qualityHigh = quality;
    }
  }
  let finalPdf = bestPdf || smallestPdf;
  if (bestPdf && smallestPdf && bestPdf !== smallestPdf) smallestPdf.fill(0);
  const keepOrigPdf =
    fileRec.bytes.length <= targetBytes &&
    (!finalPdf || finalPdf.length > fileRec.bytes.length);
  if (keepOrigPdf && finalPdf) {
    finalPdf.fill(0);
    finalPdf = new Uint8Array(fileRec.bytes);
  }
  return {
    bytes: finalPdf,
    outputName: fileRec.name.replace(/\.pdf$/i, "") + "_compressed.pdf",
    mime: "application/pdf",
    keptOriginal: keepOrigPdf,
  };
}
async function renderCompress() {
  const f = state.files[0];
  const isMbUnit = state.targetUnit === "MB";
  const displayTargetVal = isMbUnit
    ? Number((state.targetKb / 1024).toFixed(2))
    : state.targetKb;
  const formatTargetLabel = (kb) =>
    kb >= 1024
      ? `Under ${(kb / 1024).toFixed(kb % 1024 ? 1 : 0)} MB`
      : `Under ${kb} KB`;

  inspectorBody.innerHTML = `
    <div class="grouped-panel">
      <span class="section-cap">TARGET SIZE</span>
      <p class="control-hint">Choose the upload limit your form requires (KB or MB).</p>
      <div class="preset-row">
        ${[20, 50, 200, 500, 1024, 2048, 5120]
          .map(
            (kb) => `
          <button class="chip-btn ${state.targetKb === kb ? "active" : ""}" aria-pressed="${state.targetKb === kb}" data-kb="${kb}" type="button">
            ${kb >= 1024 ? `${kb / 1024} MB` : kb === 20 ? "&lt; 20 KB Sig" : kb === 50 ? "&lt; 50 KB Photo" : `&lt; ${kb} KB`}
          </button>`,
          )
          .join("")}
      </div>
      <div class="field-group custom-target-field">
        <label for="customKbInput">Or enter a custom limit</label>
        <div style="display:flex;gap:8px;align-items:center;">
          <input id="customKbInput" type="number" min="${isMbUnit ? "0.1" : "10"}" max="${isMbUnit ? "50" : "51200"}" step="${isMbUnit ? "0.5" : "10"}" value="${displayTargetVal}" style="flex:1;" />
          <select id="customTargetUnit" aria-label="Target size unit" style="width:76px;padding:8px;border-radius:10px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text);font-weight:700;">
            <option value="KB" ${!isMbUnit ? "selected" : ""}>KB</option>
            <option value="MB" ${isMbUnit ? "selected" : ""}>MB</option>
          </select>
        </div>
      </div>
      <div class="field-group" style="margin-top:8px;">
        <span class="section-cap" style="display:block;margin-bottom:4px;">EXAM &amp; FORM CROP (IMAGES)</span>
        <div class="preset-row">
          ${[
            ["none", "Original Ratio"],
            ["passport", "Passport 35×45"],
            ["visa", "Visa 2×2\""],
            ["signature", "Signature Box"],
          ]
            .map(
              ([id, lbl]) => `
            <button class="chip-btn ${state.compressCropPreset === id ? "active" : ""}" data-crop-preset="${id}" type="button">${lbl}</button>`,
            )
            .join("")}
        </div>
      </div>
    </div>
    <div class="stat-card compression-file-summary tool-file-summary">
      <span class="section-cap">YOUR FILE${state.files.length > 1 ? `S (${state.files.length})` : ""}</span>
      <div class="stat-row"><span>Name</span><strong>${f ? escapeHtml(state.files.length > 1 ? `${f.name} + ${state.files.length - 1} more` : f.name) : "No file selected"}</strong></div>
      <div class="stat-row"><span>Current size</span><strong>${f ? fmtSize(state.files.reduce((s, x) => s + x.bytes.length, 0)) : "—"}</strong></div>
      <div class="stat-row"><span>Target</span><strong id="compressTargetValue">${formatTargetLabel(state.targetKb)}</strong></div>
    </div>
    <button class="btn-primary" id="runCompressBtn" type="button" disabled>Compress ${state.files.length > 1 ? `${state.files.length} files` : "file"}</button>
    <p class="tool-privacy-note">Files are processed in this browser; this tool does not send documents to Pannavic.</p>
  `;

  inspectorBody.querySelectorAll("[data-kb]").forEach((b) => {
    b.addEventListener("click", () => {
      state.targetKb = Number(b.dataset.kb);
      state.targetUnit = state.targetKb >= 1024 ? "MB" : "KB";
      try { localStorage.setItem("pannavic_pref_kb", String(state.targetKb)); } catch {}
      renderCompress();
    });
  });
  inspectorBody.querySelectorAll("[data-crop-preset]").forEach((b) => {
    b.addEventListener("click", () => {
      state.compressCropPreset = b.dataset.cropPreset || "none";
      if (state.compressCropPreset === "passport") { state.targetKb = 50; state.targetUnit = "KB"; }
      else if (state.compressCropPreset === "visa") { state.targetKb = 240; state.targetUnit = "KB"; }
      else if (state.compressCropPreset === "signature") { state.targetKb = 20; state.targetUnit = "KB"; }
      renderCompress();
    });
  });
  const syncCustomTarget = () => {
    const unitEl = document.getElementById("customTargetUnit");
    const inpEl = document.getElementById("customKbInput");
    const unit = unitEl?.value === "MB" ? "MB" : "KB";
    state.targetUnit = unit;
    const raw = Number(inpEl?.value);
    const kbVal = unit === "MB"
      ? Math.round((Number.isFinite(raw) && raw > 0 ? raw : 1) * 1024)
      : Math.round(Number.isFinite(raw) && raw > 0 ? raw : 200);
    state.targetKb = Math.min(51200, Math.max(10, kbVal));
    const targetLabel = formatTargetLabel(state.targetKb);
    const targetValue = document.getElementById("compressTargetValue");
    const targetBanner = document.getElementById("compressTargetBanner");
    if (targetValue) targetValue.textContent = targetLabel;
    if (targetBanner) targetBanner.textContent = targetLabel;
  };
  document.getElementById("customKbInput")?.addEventListener("input", syncCustomTarget);
  document.getElementById("customTargetUnit")?.addEventListener("change", () => {
    syncCustomTarget();
    renderCompress();
  });

  if (!f) {
    workspaceStage.innerHTML = `<div class="tool-empty-state"><span class="tool-empty-icon" aria-hidden="true">↓</span><h3>Ready when you are</h3><p>Choose a PDF or photo, then set the maximum size it needs to fit under.</p><span class="tool-empty-hint">Works offline after application assets are cached</span></div>`;
    return;
  }

  const isPdf =
    f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");
  workspaceStage.innerHTML = `
    <div class="compression-workspace">
      <div class="compression-workspace-heading">
        <div><span class="section-cap">BEFORE</span><h3>Original file</h3></div>
        <span class="compression-file-size">${fmtSize(f.bytes.length)}</span>
      </div>
      <div class="preview-box"><div id="compPreviewHost">Rendering preview...</div></div>
      <div class="compression-target-banner"><span>Target size</span><strong id="compressTargetBanner">Under ${state.targetKb} KB</strong></div>
    </div>`;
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

  const runCompressBtn = document.getElementById("runCompressBtn");
  runCompressBtn
    ?.addEventListener("click", withStatusHandler(async () => {
      state.cancelRequested = false;
      const targetBytes = state.targetKb * 1024;
      setStatus(`Running offline compression under ${formatTargetLabel(state.targetKb)}...`);

      if (state.files.length > 1) {
        const zipEntries = [];
        let totalOrig = 0;
        let totalOut = 0;
        for (let idx = 0; idx < state.files.length; idx++) {
          if (state.cancelRequested) {
            setStatus("Batch compression cancelled.");
            return STATUS_CANCELLED;
          }
          const item = state.files[idx];
          totalOrig += item.bytes.length;
          setStatus(`Compressing file ${idx + 1}/${state.files.length}: ${item.name}...`);
          const res = await compressSingleFileToTarget(item, targetBytes, (step, p, totalP) => {
            setStatus(`File ${idx + 1}/${state.files.length} (${item.name}) · step ${step}/5 · page ${p}/${totalP}...`);
          });
          if (!res) return STATUS_CANCELLED;
          zipEntries.push({ name: res.outputName, bytes: res.bytes });
          totalOut += res.bytes.length;
          await yieldUi();
        }
        const zipBytes = buildZipStore(zipEntries);
        const zipName = `pannavic_compressed_${zipEntries.length}files.zip`;
        triggerDownload(zipBytes, zipName, "application/zip");
        const metAll = zipEntries.every((e) => e.bytes.length <= targetBytes);
        showToolResult({
          title: metAll ? "Batch compression complete" : "Batch compressed (check sizes)",
          message: `Compressed ${zipEntries.length} files into one ZIP archive locally.`,
          filename: zipName,
          size: zipBytes.length,
          originalSize: totalOrig,
          targetBytes: targetBytes * zipEntries.length,
          details: `${zipEntries.length} files • ${fmtSize(totalOrig)} → ${fmtSize(totalOut)}`,
          backLabel: "Back to preview",
          onBack: renderCompress,
        });
        const resCard = workspaceStage.querySelector(".result-card");
        if (resCard) {
          const listEl = document.createElement("div");
          listEl.className = "stat-card";
          listEl.style.marginTop = "10px";
          for (let i = 0; i < zipEntries.length; i++) {
            const row = document.createElement("div");
            row.className = "stat-row";
            const nm = document.createElement("span");
            nm.textContent = zipEntries[i].name;
            const sz = document.createElement("strong");
            sz.textContent = `${fmtSize(state.files[i].bytes.length)} → ${fmtSize(zipEntries[i].bytes.length)}`;
            row.append(nm, sz);
            listEl.appendChild(row);
          }
          resCard.appendChild(listEl);
        }
        setStatus(`Exported ${zipName} (${zipEntries.length} files).`);
        return;
      }

      const res = await compressSingleFileToTarget(f, targetBytes, (step, p, numPages, scale, quality) => {
        setStatus(`Compressing candidate ${step}/5 (scale ${scale.toFixed(2)}, quality ${Math.round(quality * 100)}%) page ${p}/${numPages}...`);
      });
      if (!res) {
        setStatus("Compression cancelled.");
        return STATUS_CANCELLED;
      }

      const outBytes = res.bytes;
      const outputSize = outBytes.byteLength;
      const metTarget = outputSize <= targetBytes;
      const outputName = isPdf
        ? f.name.replace(/\.pdf$/i, "") + `_under${state.targetKb}kb.pdf`
        : res.outputName;

      if (!isPdf) {
        const origUrl = trackBlobUrl(URL.createObjectURL(new Blob([f.bytes], { type: f.type })));
        const compUrl = trackBlobUrl(URL.createObjectURL(new Blob([outBytes], { type: "image/jpeg" })));
        triggerDownload(outBytes, outputName, "image/jpeg");
        showToolResult({
          title: metTarget ? "Compression complete" : "Target size could not be reached",
          message: metTarget
            ? "Your file now meets the selected size limit."
            : "This is the smallest version found at the current quality settings, but it is still above your target.",
          filename: outputName,
          size: outputSize,
          originalSize: f.bytes.length,
          targetBytes,
          details: `Target: ${formatTargetLabel(state.targetKb)}`,
          backLabel: "Back to preview",
          onBack: renderCompress,
        });
        const resCard = workspaceStage.querySelector(".result-card");
        if (resCard) {
          const cmpEl = document.createElement("div");
          cmpEl.className = "split-grid";
          cmpEl.style.marginTop = "12px";
          cmpEl.innerHTML = `
            <div class="preview-box"><div class="preview-label"><span>Before</span><span>${fmtSize(f.bytes.length)}</span></div><img src="${origUrl}" alt="Original" /></div>
            <div class="preview-box"><div class="preview-label"><span>After</span><span>${fmtSize(outputSize)}</span></div><img src="${compUrl}" alt="Compressed" /></div>`;
          resCard.appendChild(cmpEl);
        }
        setStatus(`Saved ${fmtSize(outputSize)} (from ${fmtSize(f.bytes.length)}).`);
        return;
      }

      triggerDownload(outBytes, outputName);
      outBytes.fill(0);
      showToolResult({
        title: res.keptOriginal
          ? "Already under target size"
          : metTarget
            ? "Compression complete"
            : "Target size could not be reached",
        message: res.keptOriginal
          ? "Your original file was already smaller than the target limit, so the crisp original was kept instead of inflating it."
          : metTarget
            ? "Your file now meets the selected size limit."
            : "This is the smallest version found after five deterministic quality and resolution search steps, but it is still above your target.",
        filename: outputName,
        size: outputSize,
        originalSize: f.bytes.length,
        targetBytes,
        details: res.lossless
          ? `Target: ${formatTargetLabel(state.targetKb)} • Lossless vector rebuild`
          : `Target: ${formatTargetLabel(state.targetKb)} • 5 search steps`,
        backLabel: "Back to preview",
        onBack: renderCompress,
      });
      setStatus(`Exported ${fmtSize(outputSize)} (was ${fmtSize(f.bytes.length)}).`);
    }));
  if (f && runCompressBtn) runCompressBtn.disabled = false;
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
    <div class="grouped-panel" style="margin-top:10px;">
      <span class="section-cap">PAPER SAVER (SLIDES PER A4)</span>
      <div class="preset-row">
        ${[1, 2, 4].map(n => `<button class="chip-btn ${(state.printNup || 1) === n ? "active" : ""}" data-pnup="${n}" type="button">${n === 1 ? "1 / Page" : `${n}-Up A4`}</button>`).join("")}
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
  inspectorBody.querySelectorAll("[data-pnup]").forEach((b) => {
    b.addEventListener("click", () => {
      state.printNup = Number(b.dataset.pnup) || 1;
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
    ?.addEventListener("click", withStatusHandler(async () => {
      state.cancelRequested = false;
      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      const nup = state.printNup || 1;
      const sc = state.lowRam ? 1.15 : 1.5;
      const slots = nup === 4
        ? [[20, 431, 268, 391], [307, 431, 268, 391], [20, 20, 268, 391], [307, 20, 268, 391]]
        : nup === 2
          ? [[24, 431, 547, 391], [24, 20, 547, 391]]
          : null;
      let curSheet = null;
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        if (state.cancelRequested) return STATUS_CANCELLED;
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
        if (slots) {
          const slotIdx = (p - 1) % nup;
          if (slotIdx === 0) curSheet = outDoc.addPage([595, 842]);
          const [sx, sy, sw, sh] = slots[slotIdx];
          const fit = Math.min(sw / embedded.width, sh / embedded.height);
          const dw = embedded.width * fit, dh = embedded.height * fit;
          curSheet.drawImage(embedded, { x: sx + (sw - dw) / 2, y: sy + (sh - dh) / 2, width: dw, height: dh });
        } else {
          const baseVp = page.getViewport({ scale: 1 });
          const np = outDoc.addPage([baseVp.width, baseVp.height]);
          np.drawImage(embedded, {
            x: 0,
            y: 0,
            width: np.getWidth(),
            height: np.getHeight(),
          });
        }
        await yieldUi();
      }
      const saved = await outDoc.save();
      triggerDownload(saved, f.name.replace(/\.pdf$/i, "") + `_printsaver.pdf`);
      setStatus(`Exported Print-Saver PDF (${fmtSize(saved.length)}).`);
    }));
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
    ?.addEventListener("change", withStatusHandler(async (e) => {
      const f = e.target.files?.[0];
      if (f) {
        state.idFront = await fileToImage(f);
        renderIdCard();
      }
    }));
  document
    .getElementById("idBackInput")
    ?.addEventListener("change", withStatusHandler(async (e) => {
      const f = e.target.files?.[0];
      if (f) {
        state.idBack = await fileToImage(f);
        renderIdCard();
      }
    }));
  bindSlotDrop(slotF, withStatusHandler(async (files) => {
    if (files[0]?.type?.startsWith("image/")) {
      state.idFront = await fileToImage(files[0]);
      renderIdCard();
    }
  }));
  bindSlotDrop(slotB, withStatusHandler(async (files) => {
    if (files[0]?.type?.startsWith("image/")) {
      state.idBack = await fileToImage(files[0]);
      renderIdCard();
    }
  }));

  document
    .getElementById("exportIdA4Btn")
    ?.addEventListener("click", withStatusHandler(async () => {
      async function renderSlotJpeg(obj) {
        let sx = 0, sy = 0, sw = obj.img.naturalWidth, sh = obj.img.naturalHeight;
        if (wasmCore?.autoCropBounds && sw >= 32 && sh >= 32) {
          try {
            const probeW = Math.min(480, sw);
            const probeH = Math.max(16, Math.round((sh * probeW) / sw));
            const pc = document.createElement("canvas");
            pc.width = probeW;
            pc.height = probeH;
            const pctx = pc.getContext("2d");
            pctx.drawImage(obj.img, 0, 0, probeW, probeH);
            const imgData = pctx.getImageData(0, 0, probeW, probeH);
            const rect = wasmCore.autoCropBounds(imgData.data, probeW, probeH, 140);
            freeCanvas(pc);
            if (rect.w > probeW * 0.25 && rect.h > probeH * 0.25 && (rect.w < probeW * 0.94 || rect.h < probeH * 0.94)) {
              sx = Math.round((rect.x / probeW) * sw);
              sy = Math.round((rect.y / probeH) * sh);
              sw = Math.round((rect.w / probeW) * sw);
              sh = Math.round((rect.h / probeH) * sh);
            }
          } catch {
            // Keep full image bounds on any unexpected probe error
          }
        }
        const c = document.createElement("canvas");
        c.width = 1140;
        c.height = 720;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        const scale = Math.min(c.width / sw, c.height / sh);
        const dw = sw * scale;
        const dh = sh * scale;
        ctx.drawImage(obj.img, sx, sy, sw, sh, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
        const jpg = await canvasToBlobBytes(c, "image/jpeg", 0.9);
        freeCanvas(c);
        return jpg;
      }

      // Fast C++20 WASM zero-metadata A4 PDF writer path (with automatic pdf-lib fallback)
      if (state.idFront && state.idBack && wasmCore?.idCardToPdf) {
        try {
          const [frontJpg, backJpg] = await Promise.all([
            renderSlotJpeg(state.idFront),
            renderSlotJpeg(state.idBack),
          ]);
          const cppPdf = wasmCore.idCardToPdf(frontJpg, backJpg, {
            frontW: 1140,
            frontH: 720,
            backW: 1140,
            backH: 720,
            layout: 0,
          });
          triggerDownload(cppPdf, "pannavic_id_card_A4.pdf");
          setStatus("Downloaded A4 2-Side ID Card PDF (C++ WASM).");
          return;
        } catch {
          // Automatic Shadow-Mode fallback to pdf-lib below
        }
      }

      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      const page = outDoc.addPage([595, 842]);
      const cardW = 285,
        cardH = 180;
      const centerX = (595 - cardW) / 2;

      async function drawSlot(obj, yPos) {
        if (!obj) return;
        const jpg = await renderSlotJpeg(obj);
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
    }));
}

// ---------------- 4. True Pixel-Flattened Redaction + Stamp ----------------
async function renderRedact() {
  const f = state.files[0];
  const pdfDoc = state.redactPdfDoc;
  const totalPages = pdfDoc ? pdfDoc.numPages : 0;
  const pageBoxCount = state.redactRects[state.redactPage]?.length || 0;

  inspectorBody.innerHTML = `
    <div class="stat-card tool-file-summary">
      <span class="section-cap">SOURCE PDF</span>
      <div class="stat-row"><span>Name</span><strong>${f ? escapeHtml(f.name) : "No file selected"}</strong></div>
      <div class="stat-row"><span>Size</span><strong>${f ? fmtSize(f.bytes.length) : "—"}</strong></div>
      <div class="stat-row"><span>Pages</span><strong>${totalPages || "—"}</strong></div>
    </div>
    <div class="field-group">
      <label for="stampInput">Optional stamp on every page</label>
      <input id="stampInput" type="text" placeholder="e.g. CONFIDENTIAL" value="${escapeHtml(state.redactStampText)}" />
    </div>
    <button class="btn-secondary" id="undoRectBtn" type="button" ${pdfDoc && pageBoxCount ? "" : "disabled"}>Undo last box</button>
    <button class="btn-secondary" id="autoPiiRedactBtn" type="button" style="margin-top:6px;" ${pdfDoc ? "" : "disabled"}>Auto-Mark Emails &amp; Phones (Page)</button>
    <details class="redact-coordinate-controls" ${pdfDoc ? "" : "hidden"}>
      <summary>Keyboard / precise box controls</summary>
      <p>Enter the box position and size as percentages of this page.</p>
      <div class="redact-coordinate-grid">
        <label for="redactBoxLeft">Left (%)</label><input id="redactBoxLeft" type="number" min="0" max="99" step="1" value="10" />
        <label for="redactBoxTop">Top (%)</label><input id="redactBoxTop" type="number" min="0" max="99" step="1" value="10" />
        <label for="redactBoxWidth">Width (%)</label><input id="redactBoxWidth" type="number" min="1" max="100" step="1" value="30" />
        <label for="redactBoxHeight">Height (%)</label><input id="redactBoxHeight" type="number" min="1" max="100" step="1" value="8" />
      </div>
      <button class="btn-secondary" id="addCoordinateRedactionBtn" type="button" ${pdfDoc ? "" : "disabled"}>Add blackout box</button>
    </details>
    <button class="btn-primary" id="exportRedactBtn" type="button" ${pdfDoc ? "" : "disabled"}>Flatten &amp; download PDF</button>
    <p class="tool-privacy-note">Permanently blacks out selected areas and removes underlying text from the exported PDF.</p>
  `;

  document.getElementById("stampInput")?.addEventListener("input", (e) => {
    state.redactStampText = e.target.value;
  });
  document.getElementById("autoPiiRedactBtn")?.addEventListener("click", async () => {
    if (!pdfDoc) return;
    const pg = await pdfDoc.getPage(state.redactPage);
    const vp = pg.getViewport({ scale: 1 });
    const tc = await pg.getTextContent();
    const piiRe = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|(\+?\d[\d\s\-()]{7,}\d)/i;
    state.redactRects[state.redactPage] = state.redactRects[state.redactPage] || [];
    let added = 0;
    for (const item of tc.items || []) {
      if (!item.str || !piiRe.test(item.str)) continue;
      const [, , , , tx, ty] = item.transform;
      const x = Math.max(0, tx / vp.width);
      const y = Math.max(0, 1 - (ty + (item.height || 12)) / vp.height);
      const w = Math.min(1 - x, Math.max(0.06, (item.width || 60) / vp.width));
      const h = Math.min(1 - y, Math.max(0.025, ((item.height || 12) * 1.35) / vp.height));
      state.redactRects[state.redactPage].push({ x, y, w, h });
      added++;
    }
    showToast(added ? `Marked ${added} PII item(s) on Page ${state.redactPage}.` : "No email/phone patterns found on this page.", "info");
    if (added) renderRedact();
  });
  document.getElementById("undoRectBtn")?.addEventListener("click", () => {
    const list = state.redactRects[state.redactPage];
    if (list?.length) list.pop();
    renderRedact();
    setStatus("Last redaction box removed.");
  });
  document
    .getElementById("addCoordinateRedactionBtn")
    ?.addEventListener("click", () => {
      const values = [
        "redactBoxLeft",
        "redactBoxTop",
        "redactBoxWidth",
        "redactBoxHeight",
      ].map((id) => document.getElementById(id)?.valueAsNumber);
      if (values.some((value) => !Number.isFinite(value))) {
        setStatus("Enter valid numeric page coordinates for the blackout box.");
        return;
      }
      const [left, top, width, height] = values;
      if (
        left < 0 ||
        top < 0 ||
        width <= 0 ||
        height <= 0 ||
        left + width > 100 ||
        top + height > 100
      ) {
        setStatus("The blackout box must fit fully within the page.");
        return;
      }
      const boxes = (state.redactRects[state.redactPage] ||= []);
      boxes.push({
        x: left / 100,
        y: top / 100,
        w: width / 100,
        h: height / 100,
      });
      renderRedact();
      setStatus(`Keyboard-positioned blackout box added to page ${state.redactPage}.`);
    });

  if (!pdfDoc) {
    workspaceStage.innerHTML = `
      <div class="tool-empty-state">
        <span class="tool-empty-icon" aria-hidden="true">▰</span>
        <h3>Choose a PDF to redact</h3>
        <p>Mark sensitive areas with a box, review each page, then flatten and download a clean copy.</p>
        <span class="tool-empty-hint">Processing stays on this device</span>
      </div>`;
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

  workspaceStage.innerHTML = `
    <div class="workflow-heading">
      <div><span class="section-cap">STEP 2 OF 3</span><h3>Mark sensitive areas</h3></div>
      <p>Drag across text or details to cover them. Review every page before exporting.</p>
    </div>
    <div class="workflow-stepper" aria-label="Redaction workflow">
      <span class="is-complete"><b>1</b> Choose PDF</span>
      <span class="is-current"><b>2</b> Mark &amp; review</span>
      <span><b>3</b> Flatten &amp; export</span>
    </div>
    <div class="redact-page-toolbar">
      <div class="reader-page-controls">
        <button class="chip-btn" id="redPrev" type="button" ${state.redactPage <= 1 ? "disabled" : ""}>&larr; Prev</button>
        <strong>Page ${state.redactPage} of ${totalPages}</strong>
        <button class="chip-btn" id="redNext" type="button" ${state.redactPage >= totalPages ? "disabled" : ""}>Next &rarr;</button>
      </div>
      <span class="redact-box-count" id="redactBoxCount">${pageBoxCount} box${pageBoxCount === 1 ? "" : "es"} on this page</span>
    </div>
    <div class="redact-canvas-frame"><div class="interactive-canvas-wrap" id="redactWrap"></div></div>`;
  c.setAttribute("role", "img");
  c.setAttribute(
    "aria-label",
    `Preview of PDF page ${state.redactPage} of ${totalPages} with ${pageBoxCount} blackout boxes.`,
  );
  document.getElementById("redactWrap").appendChild(c);

  document.getElementById("redPrev")?.addEventListener("click", () => {
    state.redactPage--;
    renderRedact();
  });
  document.getElementById("redNext")?.addEventListener("click", () => {
    state.redactPage++;
    renderRedact();
  });

  let dragStart = null;
  let activeRedactEdit = null; // { mode: 'move' | 'resize', rect, dx, dy }
  function getNorm(ev) {
    const bounds = c.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (ev.clientX - bounds.left) / bounds.width)),
      y: Math.max(0, Math.min(1, (ev.clientY - bounds.top) / bounds.height)),
    };
  }
  c.addEventListener("pointerdown", (e) => {
    c.setPointerCapture(e.pointerId);
    const pt = getNorm(e);
    const list = state.redactRects[state.redactPage] || [];
    for (let i = list.length - 1; i >= 0; i--) {
      const r = list[i];
      if (Math.abs(pt.x - (r.x + r.w)) < 0.025 && Math.abs(pt.y - (r.y + r.h)) < 0.025) {
        activeRedactEdit = { mode: "resize", rect: r };
        return;
      }
      if (pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h) {
        activeRedactEdit = { mode: "move", rect: r, dx: pt.x - r.x, dy: pt.y - r.y };
        return;
      }
    }
    dragStart = pt;
  });
  c.addEventListener("pointermove", (e) => {
    const cur = getNorm(e);
    if (activeRedactEdit) {
      const r = activeRedactEdit.rect;
      if (activeRedactEdit.mode === "move") {
        r.x = Math.max(0, Math.min(1 - r.w, cur.x - activeRedactEdit.dx));
        r.y = Math.max(0, Math.min(1 - r.h, cur.y - activeRedactEdit.dy));
      } else {
        r.w = Math.max(0.02, Math.min(1 - r.x, cur.x - r.x));
        r.h = Math.max(0.015, Math.min(1 - r.y, cur.y - r.y));
      }
      redraw();
      return;
    }
    if (!dragStart) return;
    redraw({
      x: Math.min(dragStart.x, cur.x),
      y: Math.min(dragStart.y, cur.y),
      w: Math.abs(cur.x - dragStart.x),
      h: Math.abs(cur.y - dragStart.y),
    });
  });
  c.addEventListener("pointerup", (e) => {
    if (activeRedactEdit) {
      activeRedactEdit = null;
      setStatus("Updated redaction box position/size.");
      redraw();
      return;
    }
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
      const count = state.redactRects[state.redactPage].length;
      const counter = document.getElementById("redactBoxCount");
      if (counter)
        counter.textContent = `${count} box${count === 1 ? "" : "es"} on this page`;
      const undoButton = document.getElementById("undoRectBtn");
      if (undoButton) undoButton.disabled = false;
      setStatus(`Redaction box added on page ${state.redactPage}.`);
    }
    redraw();
  });

  document
    .getElementById("exportRedactBtn")
    ?.addEventListener("click", withStatusHandler(async () => {
      state.cancelRequested = false;
      const exportButton = document.getElementById("exportRedactBtn");
      const jpegBuffers = [];
      let outputBytes = null;
      if (exportButton) exportButton.disabled = true;
      try {
        await ensurePdfLib();
        await ensureWasmCore();
        const scale = 200 / 72;
        const maxCanvasSide = 8192;
        const maxCanvasPixels = state.lowRam ? 12_000_000 : 24_000_000;

        for (let pageNumber = 1; pageNumber <= pdfDoc.numPages; pageNumber++) {
          const page = await pdfDoc.getPage(pageNumber);
          const viewport = page.getViewport({ scale });
          const pixels = viewport.width * viewport.height;
          page.cleanup();
          if (
            viewport.width > maxCanvasSide ||
            viewport.height > maxCanvasSide ||
            pixels > maxCanvasPixels
          ) {
            throw new Error(
              `Page ${pageNumber} is too large to safely rasterize at 200 DPI in this browser. No output was created.`,
            );
          }
        }

        const outDoc = await PDFDocument.create();
        outDoc.setTitle("");
        outDoc.setAuthor("");
        outDoc.setSubject("");
        outDoc.setKeywords([]);
        outDoc.setCreator("");
        outDoc.setProducer("");

        for (let pageNumber = 1; pageNumber <= pdfDoc.numPages; pageNumber++) {
          if (state.cancelRequested) {
            setStatus("Redaction export cancelled.");
            return STATUS_CANCELLED;
          }
          setStatus(`Flattening redacted page ${pageNumber} / ${pdfDoc.numPages} at 200 DPI...`);
          const page = await pdfDoc.getPage(pageNumber);
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          const context = canvas.getContext("2d", { willReadFrequently: true });
          let jpgBytes = null;
          try {
            await page.render({ canvasContext: context, viewport }).promise;
            const pageBoxes = state.redactRects[pageNumber] || [];
            if (pageBoxes.length && wasmCore) {
              const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
              for (const rect of pageBoxes) {
                wasmCore.redactRect(
                  imageData.data,
                  canvas.width,
                  canvas.height,
                  Math.max(0, Math.floor(rect.x * canvas.width)),
                  Math.max(0, Math.floor(rect.y * canvas.height)),
                  Math.ceil(rect.w * canvas.width),
                  Math.ceil(rect.h * canvas.height),
                );
              }
              context.putImageData(imageData, 0, 0);
              imageData.data.fill(0);
            } else {
              context.fillStyle = "#000000";
              for (const rect of pageBoxes) {
                context.fillRect(
                  rect.x * canvas.width,
                  rect.y * canvas.height,
                  rect.w * canvas.width,
                  rect.h * canvas.height,
                );
              }
            }
            if (state.redactStampText.trim()) {
              context.font = `bold ${Math.round(canvas.width * 0.025)}px sans-serif`;
              context.fillStyle = "rgba(220, 38, 38, 0.78)";
              context.fillText(state.redactStampText.trim(), 28, 36);
            }

            jpgBytes = await canvasToBlobBytes(canvas, "image/jpeg", 0.92);
            const embeddedImage = await outDoc.embedJpg(jpgBytes);
            jpegBuffers.push(jpgBytes);
            const baseViewport = page.getViewport({ scale: 1 });
            const outputPage = outDoc.addPage([
              baseViewport.width,
              baseViewport.height,
            ]);
            outputPage.drawImage(embeddedImage, {
              x: 0,
              y: 0,
              width: outputPage.getWidth(),
              height: outputPage.getHeight(),
            });
          } finally {
            freeCanvas(canvas);
            page.cleanup();
          }
          await yieldUi();
        }

        outputBytes = await outDoc.save();
        await assertNoExtractablePdfText(outputBytes);
        const outputHash = await computeSha256Hex(outputBytes);
        const outputSize = outputBytes.byteLength;
        const outputName = f.name.replace(/\.pdf$/i, "") + "_redacted.pdf";
        triggerDownload(outputBytes, outputName);
        outputBytes.fill(0);
        outputBytes = null;
        const totalBoxes = Object.values(state.redactRects).reduce(
          (total, boxes) => total + boxes.length,
          0,
        );
        showToolResult({
          title: "Redacted PDF is ready",
          message:
            "The marked pages were rasterized at 200 DPI. Text extraction verified that no text remains in the output.",
          filename: outputName,
          size: outputSize,
          originalSize: f.bytes.length,
          details: `${totalBoxes} redaction box${totalBoxes === 1 ? "" : "es"} • ${pdfDoc.numPages} pages • SHA-256 ${outputHash}`,
          backLabel: "Back to redaction pages",
          onBack: renderRedact,
        });
        setStatus("Exported and verified pixel-flattened redacted PDF.");
      } catch (error) {
        reportPillError();
        console.error("Redaction export or verification failed.", error);
        setStatus(
          `Could not create or verify the redacted PDF: ${error?.message || "Unexpected error."}`,
        );
      } finally {
        for (const buffer of jpegBuffers) buffer.fill(0);
        if (outputBytes) outputBytes.fill(0);
        if (exportButton?.isConnected) exportButton.disabled = false;
      }
    }));
}

// ---------------- 5. Mixed Merge, Split & Rotate ----------------
function parsePageRangeList(expr, total) {
  const out = new Set();
  const clean = String(expr || "").trim().toLowerCase();
  if (clean === "odd") {
    for (let i = 1; i <= total; i += 2) out.add(i - 1);
    return out;
  }
  if (clean === "even") {
    for (let i = 2; i <= total; i += 2) out.add(i - 1);
    return out;
  }
  for (const part of clean.split(",")) {
    const m = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) continue;
    const a = Math.max(1, Math.min(total, Number(m[1])));
    const b = m[2] ? Math.max(1, Math.min(total, Number(m[2]))) : a;
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) out.add(i - 1);
  }
  return out;
}

function renderOrganize() {
  inspectorBody.innerHTML = `
    <div class="stat-card tool-file-summary">
      <span class="section-cap">MERGE QUEUE</span>
      <div class="stat-row"><span>Pages selected</span><strong>${state.orgPages.length}</strong></div>
      <p class="control-hint">Arrange, rotate, filter ranges, or stamp pages before exporting.</p>
    </div>
    ${state.orgPages.length ? `
      <div class="grouped-panel" style="margin:10px 0;">
        <span class="section-cap">QUICK RANGE &amp; PAGES</span>
        <label class="sr-only" for="orgRangeInput">Page range</label>
        <input id="orgRangeInput" type="text" placeholder="e.g. 1-3, 5, odd, even" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text);font-size:12.5px;" />
        <div class="preset-row" style="margin-top:6px;">
          <button class="chip-btn" id="orgKeepRangeBtn" type="button">Keep Only</button>
          <button class="chip-btn" id="orgDropRangeBtn" type="button">Remove</button>
          <button class="chip-btn" id="orgAddBlankBtn" type="button">+ Blank A4</button>
        </div>
      </div>
      <div class="grouped-panel" style="margin:10px 0;">
        <span class="section-cap">EXPORT OPTIONS</span>
        <div class="preset-row">
          <button class="chip-btn ${state.orgFitA4 ? "active" : ""}" id="orgFitA4Btn" type="button">Fit All A4</button>
          <button class="chip-btn ${state.orgPageNums ? "active" : ""}" id="orgPageNumsBtn" type="button">Page 1 of N</button>
        </div>
        <label class="sr-only" for="orgWatermarkInput">Watermark text</label>
        <input id="orgWatermarkInput" type="text" placeholder="Optional watermark (e.g. CONFIDENTIAL)" value="${escapeHtml(state.orgWatermark || "")}" style="width:100%;margin-top:8px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text);font-size:12.5px;" />
      </div>
    ` : ""}
    <button class="btn-primary" id="exportMergedBtn" type="button" ${state.orgPages.length ? "" : "disabled"}>Export ${state.orgPages.length || ""} page${state.orgPages.length === 1 ? "" : "s"} as PDF</button>
    ${state.orgPages.length > 1 ? `<button class="btn-secondary" id="reversePagesBtn" type="button">Reverse page order</button><button class="btn-secondary" id="orgRemoveBlankBtn" type="button" style="margin-top:6px;">Remove Blank Pages</button>` : ""}
    <p class="tool-privacy-note">Pages are assembled on this device. Nothing is uploaded.</p>
  `;

  if (!state.orgPages.length) {
    workspaceStage.innerHTML = `
      <div class="workflow-empty-state">
        <span class="section-cap">HOW IT WORKS</span>
        <ol class="workflow-step-list">
          <li><span>1</span><div><strong>Add files</strong><small>Choose PDFs or photos to make a page queue.</small></div></li>
          <li><span>2</span><div><strong>Arrange pages</strong><small>Reorder, rotate, or remove pages as needed.</small></div></li>
          <li><span>3</span><div><strong>Export PDF</strong><small>Review the order, then save the merged file.</small></div></li>
        </ol>
      </div>`;
    return;
  }

  workspaceStage.innerHTML = `
    <div class="workflow-heading">
      <div><span class="section-cap">STEP 2 OF 3</span><h3>Arrange your pages</h3></div>
      <p>Drag a page to reorder, or use its controls to rotate, move, or remove it.</p>
    </div>
    <div class="workflow-stepper" aria-label="Merge workflow">
      <span class="is-complete"><b>1</b> Add files</span>
      <span class="is-current"><b>2</b> Arrange</span>
      <span><b>3</b> Export</span>
    </div>
    <div class="page-grid" id="orgPageGrid">
      ${state.orgPages
        .map(
          (pg, idx) => `
        <div class="page-card" draggable="true" data-card-idx="${idx}" title="Drag to reorder or click #${idx + 1} to jump">
          <button class="page-pos-badge" type="button" data-pos-idx="${idx}" title="Click to change page position" aria-label="Page ${idx + 1}; enter a new position">#${idx + 1}</button>
          <img src="${pg.thumbUrl}" draggable="false" style="transform:rotate(${pg.rotate}deg);" alt="${escapeHtml(pg.label)}" />
          <span style="font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${escapeHtml(pg.label)}</span>
          <div class="page-card-actions">
            <button class="mini-btn" data-act="left" data-idx="${idx}" type="button" title="Move earlier" aria-label="Move page ${idx + 1} earlier">&larr;</button>
            <button class="mini-btn" data-act="rot" data-idx="${idx}" type="button" title="Rotate 90 degrees" aria-label="Rotate page ${idx + 1}">&olarr;</button>
            <button class="mini-btn" data-act="right" data-idx="${idx}" type="button" title="Move later" aria-label="Move page ${idx + 1} later">&rarr;</button>
            <button class="mini-btn danger" data-act="del" data-idx="${idx}" type="button" title="Remove page" aria-label="Remove page ${idx + 1}">&times;</button>
          </div>
        </div>
      `,
        )
        .join("")}
    </div>
  `;

  // Lazy-render placeholder thumbnails when 60+ pages are queued (keeps 900+ page uploads instant)
  const pendingCards = workspaceStage.querySelectorAll(".page-card");
  if ("IntersectionObserver" in window && state.orgPages.some((p) => p.pendingThumb)) {
    const thumbScale = state.lowRam ? 0.22 : 0.3;
    const io = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const card = entry.target;
        const idx = Number(card.dataset.cardIdx);
        const pg = state.orgPages[idx];
        obs.unobserve(card);
        if (!pg || !pg.pendingThumb || pg.kind !== "pdf") continue;
        pg.pendingThumb = false;
        const fileRec = state.files[pg.fileIdx];
        if (!fileRec) continue;
        getSharedPdfDoc(fileRec)
          .then((doc) => doc.getPage(pg.pageIdx + 1))
          .then(async (page) => {
            const vp = page.getViewport({ scale: thumbScale });
            const c = document.createElement("canvas");
            c.width = vp.width;
            c.height = vp.height;
            await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
            pg.thumbUrl = c.toDataURL("image/jpeg", 0.64);
            freeCanvas(c);
            page.cleanup();
            const img = card.querySelector("img");
            if (img) img.src = pg.thumbUrl;
          })
          .catch(() => {});
      }
    }, { rootMargin: "240px" });
    pendingCards.forEach((card) => {
      const pg = state.orgPages[Number(card.dataset.cardIdx)];
      if (pg?.pendingThumb) io.observe(card);
    });
  }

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
    setStatus("Page order updated.");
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
      if (act === "rot") setStatus(`Page ${i + 1} rotated.`);
      else if (act === "del") setStatus("Page removed from the merge queue.");
      else if (act === "left" || act === "right") setStatus("Page order updated.");
    });
  });

  document.getElementById("reversePagesBtn")?.addEventListener("click", () => {
    state.orgPages.reverse();
    renderOrganize();
  });
  document.getElementById("orgRemoveBlankBtn")?.addEventListener("click", withStatusHandler(async () => {
    const keep = [];
    let removed = 0;
    for (const pg of state.orgPages) {
      if (pg.kind === "blank") { keep.push(pg); continue; }
      try {
        const img = new Image();
        img.src = pg.thumbUrl;
        await new Promise((r, j) => { img.onload = r; img.onerror = j; });
        const c = document.createElement("canvas");
        c.width = 48; c.height = 64;
        const cx = c.getContext("2d");
        cx.drawImage(img, 0, 0, 48, 64);
        const px = cx.getImageData(0, 0, 48, 64).data;
        let darkCount = 0;
        for (let i = 0; i < px.length; i += 4) {
          if (px[i] < 242 || px[i + 1] < 242 || px[i + 2] < 242) darkCount++;
        }
        if (darkCount / (48 * 64) < 0.006) removed++;
        else keep.push(pg);
      } catch {
        reportPillError();
        keep.push(pg);
      }
    }
    state.orgPages = keep;
    renderOrganize();
    setStatus(removed ? `Removed ${removed} blank page(s).` : "No blank pages detected.");
  }));
  document.getElementById("orgKeepRangeBtn")?.addEventListener("click", () => {
    const set = parsePageRangeList(document.getElementById("orgRangeInput")?.value, state.orgPages.length);
    if (!set.size) { setStatus("Enter a valid range like 1-3, 5, odd, or even."); return; }
    state.orgPages = state.orgPages.filter((_, idx) => set.has(idx));
    renderOrganize();
    setStatus(`Kept ${state.orgPages.length} page(s).`);
  });
  document.getElementById("orgDropRangeBtn")?.addEventListener("click", () => {
    const set = parsePageRangeList(document.getElementById("orgRangeInput")?.value, state.orgPages.length);
    if (!set.size) { setStatus("Enter a valid range like 1-3, 5, odd, or even."); return; }
    state.orgPages = state.orgPages.filter((_, idx) => !set.has(idx));
    renderOrganize();
    setStatus(`Remaining ${state.orgPages.length} page(s).`);
  });
  document.getElementById("orgAddBlankBtn")?.addEventListener("click", () => {
    const c = document.createElement("canvas");
    c.width = 140; c.height = 198;
    const cx = c.getContext("2d");
    cx.fillStyle = "#ffffff"; cx.fillRect(0, 0, 140, 198);
    cx.strokeStyle = "#cbd5e1"; cx.strokeRect(1, 1, 138, 196);
    const thumbUrl = c.toDataURL("image/png");
    state.orgPages.push({ kind: "blank", fileIdx: -1, pageIdx: 0, rotate: 0, thumbUrl, label: "Blank A4 Page" });
    renderOrganize();
    setStatus("Added blank A4 page.");
  });
  document.getElementById("orgFitA4Btn")?.addEventListener("click", () => {
    state.orgFitA4 = !state.orgFitA4;
    renderOrganize();
  });
  document.getElementById("orgPageNumsBtn")?.addEventListener("click", () => {
    state.orgPageNums = !state.orgPageNums;
    renderOrganize();
  });
  document.getElementById("orgWatermarkInput")?.addEventListener("input", (e) => {
    state.orgWatermark = e.target.value;
  });

  document
    .getElementById("exportMergedBtn")
    ?.addEventListener("click", withStatusHandler(async () => {
      state.cancelRequested = false;
      setStatus(`Assembling ${state.orgPages.length} merged pages locally...`);
      await ensurePdfLib();
      const outDoc = await PDFDocument.create();
      const loadedPdfDocs = {};
      const total = state.orgPages.length;
      let processed = 0;

      const ensureLoadedPdf = async (fileIdx) => {
        if (loadedPdfDocs[fileIdx]) return loadedPdfDocs[fileIdx];
        const srcFile = state.files[fileIdx];
        try {
          loadedPdfDocs[fileIdx] = {
            kind: "lib",
            doc: await PDFDocument.load(srcFile.bytes, { ignoreEncryption: true }),
          };
        } catch {
          loadedPdfDocs[fileIdx] = {
            kind: "js",
            doc: await openPdfDocSmart(srcFile),
          };
        }
        return loadedPdfDocs[fileIdx];
      };

      for (let i = 0; i < total; ) {
        if (state.cancelRequested) {
          setStatus("Merge cancelled.");
          return STATUS_CANCELLED;
        }
        const pg = state.orgPages[i];
        if (pg.kind === "blank") {
          outDoc.addPage([595, 842]);
          i++;
          processed++;
          if (processed % 25 === 0) {
            setStatus(`Assembling pages ${processed}/${total}...`);
            await yieldUi();
          }
          continue;
        }
        if (pg.kind === "pdf") {
          const entry = await ensureLoadedPdf(pg.fileIdx);
          if (entry.kind === "lib") {
            // Batch contiguous pages from the same source PDF in one copyPages() call (avoids O(N^2) overhead)
            const batchMeta = [];
            while (
              i < total &&
              state.orgPages[i].kind === "pdf" &&
              state.orgPages[i].fileIdx === pg.fileIdx &&
              batchMeta.length < 150
            ) {
              batchMeta.push(state.orgPages[i]);
              i++;
            }
            const copiedPages = await outDoc.copyPages(
              entry.doc,
              batchMeta.map((m) => m.pageIdx),
            );
            for (let k = 0; k < copiedPages.length; k++) {
              const copied = copiedPages[k];
              const rot = batchMeta[k].rotate;
              if (rot) {
                copied.setRotation(
                  degrees((copied.getRotation().angle + rot) % 360),
                );
              }
              outDoc.addPage(copied);
            }
            processed += copiedPages.length;
            setStatus(`Assembling pages ${processed}/${total}...`);
            await yieldUi();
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
            pdfPg.cleanup();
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
            i++;
            processed++;
            setStatus(`Assembling pages ${processed}/${total}...`);
            await yieldUi();
          }
        } else {
          const imgEl = new Image();
          imgEl.src = pg.thumbUrl;
          await new Promise((res, rej) => {
            imgEl.onload = res;
            imgEl.onerror = () => rej(new Error("Failed to load image page."));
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
          i++;
          processed++;
          if (processed % 10 === 0) await yieldUi();
        }
      }
      if (state.orgFitA4) {
        const pages = outDoc.getPages();
        for (let pi = 0; pi < pages.length; pi++) {
          const p = pages[pi];
          const { width, height } = p.getSize();
          if (Math.abs(width - 595) > 6 || Math.abs(height - 842) > 6) {
            const embPg = await outDoc.embedPage(p);
            const sc = Math.min(555 / width, 802 / height);
            const dw = width * sc, dh = height * sc;
            p.setSize(595, 842);
            p.drawRectangle({ x: 0, y: 0, width: 595, height: 842, color: rgb(1, 1, 1) });
            p.drawPage(embPg, { x: (595 - dw) / 2, y: (842 - dh) / 2, width: dw, height: dh });
          }
        }
      }
      if (state.orgPageNums || (state.orgWatermark || "").trim()) {
        const wmText = safeAscii((state.orgWatermark || "").trim());
        const stampFont = await outDoc.embedFont(StandardFonts.HelveticaBold);
        const pages = outDoc.getPages();
        const total = pages.length;
        for (let pi = 0; pi < total; pi++) {
          const p = pages[pi];
          const { width, height } = p.getSize();
          if (wmText) {
            p.drawText(wmText, {
              x: Math.max(40, width * 0.22),
              y: height * 0.45,
              size: Math.min(48, Math.max(22, width * 0.065)),
              font: stampFont,
              color: rgb(0.45, 0.5, 0.6),
              opacity: 0.2,
              rotate: degrees(32),
            });
          }
          if (state.orgPageNums) {
            const label = `Page ${pi + 1} of ${total}`;
            const tw = stampFont.widthOfTextAtSize(label, 9.5);
            p.drawText(label, {
              x: (width - tw) / 2,
              y: 16,
              size: 9.5,
              font: stampFont,
              color: rgb(0.35, 0.4, 0.5),
            });
          }
        }
      }
      const saved = await outDoc.save();
      triggerDownload(saved, "pannavic_merged.pdf");
      showToolResult({
        title: "Merged PDF is ready",
        message: "Your pages were combined in the order shown and the download has started.",
        filename: "pannavic_merged.pdf",
        size: saved.length,
        details: `${state.orgPages.length} pages`,
        backLabel: "Back to page queue",
        onBack: renderOrganize,
      });
      setStatus(
        `Exported merged PDF (${state.orgPages.length} pages, ${fmtSize(saved.length)}).`,
      );
    }));
}

// ---------------- 6. Side-by-Side PDF Visual Compare ----------------
async function loadCompareFile(slot, f) {
  if (!f) return;
  const b = new Uint8Array(await f.arrayBuffer());
  try {
    assertSafeDocumentBytes(b, f.name);
  } catch (err) {
    reportPillError();
    setStatus(err.message);
    return;
  }
  const isPdf = f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    const text = new TextDecoder().decode(b);
    if (slot === "A") {
      if (state.compareA?.doc) { try { state.compareA.doc.destroy(); } catch {} }
      state.compareA = { name: f.name, text };
    } else {
      if (state.compareB?.doc) { try { state.compareB.doc.destroy(); } catch {} }
      state.compareB = { name: f.name, text };
    }
    setStatus(`Loaded ${f.name} into Slot ${slot}.`);
    await renderCompare();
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
    await renderCompare();
  } catch (err) {
    if (err?.isCancelled) {
      setStatus(`Locked PDF "${f.name}" requires password.`);
      return STATUS_CANCELLED;
    }
    reportPillError();
    setStatus(
      "Unable to load comparison PDF.",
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
      <button class="chip-btn ${state.compareDiffSlider ? "active" : ""}" id="toggleSliderDiffBtn" type="button" style="margin-top:6px;">
        Split Slider Overlay: ${state.compareDiffSlider ? "ON" : "OFF"}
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
  document.getElementById("toggleSliderDiffBtn")?.addEventListener("click", () => {
    state.compareDiffSlider = !state.compareDiffSlider;
    renderCompare();
  });

  workspaceStage.innerHTML = `
    <div class="id-slots" style="margin-bottom:14px;">
      <label class="id-slot" for="cmpInputA">
        <input class="hidden-input" id="cmpInputA" type="file" accept=".pdf,.txt,.md,.csv,.json,.log" />
        <strong>Document A (Original)</strong>
        <span style="font-size:12px;color:var(--muted);">${state.compareA ? escapeHtml(state.compareA.name) : "Drag &amp; drop or tap to choose PDF / Text A"}</span>
      </label>
      <label class="id-slot" for="cmpInputB">
        <input class="hidden-input" id="cmpInputB" type="file" accept=".pdf,.txt,.md,.csv,.json,.log" />
        <strong>Document B (Revised)</strong>
        <span style="font-size:12px;color:var(--muted);">${state.compareB ? escapeHtml(state.compareB.name) : "Drag &amp; drop or tap to choose PDF / Text B"}</span>
      </label>
    </div>
    <div class="split-grid" id="compareViews"></div>
  `;

  document.getElementById("cmpInputA")?.addEventListener("change", withStatusHandler((e) => {
    const f = e.target.files?.[0];
    if (f) return loadCompareFile("A", f);
  }));
  document.getElementById("cmpInputB")?.addEventListener("change", withStatusHandler((e) => {
    const f = e.target.files?.[0];
    if (f) return loadCompareFile("B", f);
  }));
  bindSlotDrop(document.querySelector('label[for="cmpInputA"]'), withStatusHandler((files) => {
    if (files[0]) return loadCompareFile("A", files[0]);
  }));
  bindSlotDrop(document.querySelector('label[for="cmpInputB"]'), withStatusHandler((files) => {
    if (files[0]) return loadCompareFile("B", files[0]);
  }));

  if (state.compareA && state.compareB) {
    const views = document.getElementById("compareViews");
    if (state.compareA.text !== undefined || state.compareB.text !== undefined) {
      const linesA = (state.compareA.text || "").split(/\r?\n/);
      const linesB = (state.compareB.text || "").split(/\r?\n/);
      const setA = new Set(linesA);
      const setB = new Set(linesB);
      views.innerHTML = `
        <div class="stat-card"><strong>Original (${escapeHtml(state.compareA.name)})</strong><pre class="text-doc-view" style="max-height:55dvh;overflow:auto;">${linesA.map(l => `<div style="${!setB.has(l) ? "background:rgba(220,38,38,0.12);color:var(--red);" : ""}">${escapeHtml(l || " ")}</div>`).join("")}</pre></div>
        <div class="stat-card"><strong>Revised (${escapeHtml(state.compareB.name)})</strong><pre class="text-doc-view" style="max-height:55dvh;overflow:auto;">${linesB.map(l => `<div style="${!setA.has(l) ? "background:rgba(22,163,74,0.14);color:var(--green);" : ""}">${escapeHtml(l || " ")}</div>`).join("")}</pre></div>`;
      return;
    }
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

    if (state.compareDiffSlider) {
      views.className = "";
      views.innerHTML = `
        <div class="preview-box" style="position:relative;">
          <div class="preview-label">
            <span>Split Diff Slider (Left: Doc A &bull; Right: Doc B)</span>
            <input id="cmpSplitRange" type="range" min="0" max="100" value="${state.compareSliderPct}" aria-label="Split diff position" style="width:160px;" />
          </div>
          <div id="cmpSplitStage" style="position:relative;display:inline-block;max-width:100%;overflow:hidden;"></div>
        </div>`;
      const stage = document.getElementById("cmpSplitStage");
      cA.style.display = "block";
      cA.style.maxWidth = "100%";
      cA.style.height = "auto";
      cB.style.position = "absolute";
      cB.style.inset = "0";
      cB.style.width = "100%";
      cB.style.height = "100%";
      cB.style.objectFit = "contain";
      const applyClip = (pct) => {
        cB.style.clipPath = `inset(0 0 0 ${pct}%)`;
      };
      applyClip(state.compareSliderPct);
      stage.append(cA, cB);
      document.getElementById("cmpSplitRange")?.addEventListener("input", (ev) => {
        state.compareSliderPct = Number(ev.target.value) || 0;
        applyClip(state.compareSliderPct);
      });
    } else {
      views.className = "split-grid";
      views.innerHTML = `
        <div class="preview-box"><div class="preview-label"><span>Document A</span><span>P${state.comparePage}</span></div></div>
        <div class="preview-box"><div class="preview-label"><span>Document B (Diff Overlay)</span><span>P${state.comparePage}</span></div></div>
      `;
      const bList = views.querySelectorAll(".preview-box");
      bList[0].appendChild(cA);
      bList[1].appendChild(cB);
    }
  }
}

// ---------------- 7. AES-256-GCM File Protection, PDF Sanitization & SHA-256 ----------------
async function renderSanitizedPdf(bytes) {
  const pj = await ensurePdfJs();
  await ensurePdfLib();
  const source = await pj.getDocument({
    data: bytes.slice(),
    enableXfa: false,
  }).promise;

  try {
    const output = await PDFDocument.create();
    for (let p = 1; p <= source.numPages; p++) {
      const page = await source.getPage(p);
      const baseViewport = page.getViewport({ scale: 1 });
      if (
        !Number.isFinite(baseViewport.width) ||
        !Number.isFinite(baseViewport.height) ||
        baseViewport.width <= 0 ||
        baseViewport.height <= 0
      ) {
        throw new Error(`Invalid page dimensions on page ${p}.`);
      }

      const maxCanvasSide = state.lowRam ? 2048 : 4096;
      const scale = Math.min(
        state.lowRam ? 1.5 : 2,
        maxCanvasSide / baseViewport.width,
        maxCanvasSide / baseViewport.height,
      );
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      try {
        await page.render({
          canvasContext: canvas.getContext("2d"),
          viewport,
        }).promise;
        const jpg = await canvasToBlobBytes(canvas, "image/jpeg", 0.94);
        const image = await output.embedJpg(jpg);
        const cleanPage = output.addPage([
          baseViewport.width,
          baseViewport.height,
        ]);
        cleanPage.drawImage(image, {
          x: 0,
          y: 0,
          width: cleanPage.getWidth(),
          height: cleanPage.getHeight(),
        });
      } finally {
        try {
          page.cleanup();
        } finally {
          freeCanvas(canvas);
        }
      }
      await yieldUi();
    }

    delete output.context.trailerInfo.Info;
    output.catalog.delete(PDFName.of("Metadata"));
    return await output.save({ updateMetadata: false });
  } finally {
    await source.destroy();
  }
}

async function createImagePdfBytes(file) {
  await ensurePdfLib();
  let objectUrl = "";
  let canvas = null;

  try {
    objectUrl = URL.createObjectURL(
      new Blob([file.bytes], { type: file.type || "application/octet-stream" }),
    );
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () =>
        reject(new Error("This image format cannot be decoded by this browser."));
      image.src = objectUrl;
    });

    if (!image.naturalWidth || !image.naturalHeight) {
      throw new Error("The selected image has invalid dimensions.");
    }

    const maxCanvasSide = state.lowRam ? 2048 : 4096;
    const scale = Math.min(
      1,
      maxCanvasSide / image.naturalWidth,
      maxCanvasSide / image.naturalHeight,
    );
    canvas = document.createElement("canvas");
    canvas.width = Math.ceil(image.naturalWidth * scale);
    canvas.height = Math.ceil(image.naturalHeight * scale);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not create an image conversion canvas.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const jpg = await canvasToBlobBytes(canvas, "image/jpeg", 0.94);
    const pdf = await PDFDocument.create();
    const embedded = await pdf.embedJpg(jpg);
    const pointsPerPixel = 842 / Math.max(embedded.width, embedded.height);
    const page = pdf.addPage([
      embedded.width * pointsPerPixel,
      embedded.height * pointsPerPixel,
    ]);
    page.drawImage(embedded, {
      x: 0,
      y: 0,
      width: page.getWidth(),
      height: page.getHeight(),
    });
    return await pdf.save({ updateMetadata: false });
  } finally {
    if (canvas) freeCanvas(canvas);
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }
}

function createPdfOwnerPassword() {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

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
    ? "Protect PDF with AES-256"
    : isPdf && isAlreadyLockedPdf
      ? "Unlock PDF -> Download .pdf"
      : isPdf
        ? "Encrypt PDF -> Download _locked.pdf"
        : isImg
          ? "Convert Photo & Encrypt PDF"
          : "Choose PDF or Photo";

  inspectorBody.innerHTML = `
    <div class="vault-lock-hero ${isAlreadyLockedPdf ? "is-locked" : "is-unlocked"}" id="vaultLockHero">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="color:${isAlreadyLockedPdf ? "var(--green)" : "var(--primary)"};flex:0 0 auto;">
        <path class="vault-shackle" d="M7 11V7a5 5 0 0 1 10 0v4"/>
        <rect x="3" y="11" width="18" height="11" rx="2"/>
      </svg>
      <div style="min-width:0;">
        <strong style="display:block;font-size:13px;" id="vaultLockTitle">${!f ? "AES-256 Vault Ready" : isAlreadyLockedPdf ? "Password Protected PDF" : "Ready to Encrypt (AES-256)"}</strong>
        <span style="font-size:11.5px;color:var(--muted);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f ? escapeHtml(f.name) : "Select a PDF or photo"}</span>
      </div>
    </div>
    <div class="field-group" style="margin-bottom:10px;">
      <label for="vaultPassInput">${isAlreadyLockedPdf ? "Enter PDF Password to Unlock" : "Set PDF Password (8+ characters)"}</label>
      <div class="pw-input-wrap">
        <input id="vaultPassInput" type="password" maxlength="127" placeholder="${isAlreadyLockedPdf ? "Enter PDF password..." : "Min 8 chars (letters, numbers, symbols)"}" autocomplete="${isAlreadyLockedPdf ? "current-password" : "new-password"}" />
        <button class="chip-btn" id="vaultPassToggleBtn" type="button" aria-label="Show password">Show</button>
        ${!isAlreadyLockedPdf ? `<button class="chip-btn" id="vaultPassGenBtn" type="button" title="Generate random strong password">Generate</button>` : ""}
      </div>
      ${
        !isAlreadyLockedPdf
          ? `<div class="pw-meter-wrap" id="pwMeterWrap">
               <div class="pw-meter-track" aria-hidden="true">
                 <span class="pw-meter-seg"></span>
                 <span class="pw-meter-seg"></span>
                 <span class="pw-meter-seg"></span>
                 <span class="pw-meter-seg"></span>
               </div>
               <div class="pw-meter-meta">
                 <span>Strength: <strong id="pwStrengthLabel">None</strong></span>
                 <span id="pwLengthLabel" style="color:var(--muted);">0 / 8+ chars</span>
               </div>
               <div class="pw-cond-list" id="pwCondList">
                 <span class="pw-cond-item" data-cond="len">&#9675; 8+ characters</span>
                 <span class="pw-cond-item" data-cond="case">&#9675; Upper &amp; Lower</span>
                 <span class="pw-cond-item" data-cond="num">&#9675; Number (0–9)</span>
                 <span class="pw-cond-item" data-cond="sym">&#9675; Symbol (!@#$)</span>
               </div>
             </div>`
          : ""
      }
    </div>
    <button class="btn-primary" id="pvaultActionBtn" type="button" ${f && (isPdf || isImg) ? "" : "disabled"}>
      ${actionLabel}
    </button>
    ${
      f && !isPdf && !isImg
        ? `<p class="muted" style="margin:8px 0 0;">Only PDFs and photos can be locked as standard encrypted PDFs. Convert other documents to PDF first.</p>`
        : ""
    }
    ${
      (isPdf && !isAlreadyLockedPdf) || isImg
        ? `
      <button class="btn-secondary" id="scrubMetaBtn" style="margin-top:8px;" type="button">${isPdf ? "Flatten PDF &amp; Remove Hidden Content" : "Remove Image Metadata &amp; Download Clean"}</button>
      ${isPdf ? `<button class="btn-secondary" id="purgePdfHistoryBtn" style="margin-top:6px;" type="button">Purge Deleted Objects &amp; History (QPDF)</button>` : ""}
    `
        : ""
    }
    <div class="grouped-panel" style="margin-top:12px;">
      <span class="section-cap">LOCAL PROCESSING &amp; SESSION</span>
      <div class="stat-row"><span>Document processing</span><strong style="color:var(--green);">In this browser</strong></div>
      <button class="btn-secondary" id="shredSessionBtn" style="margin-top:8px;width:100%;" type="button" ${f ? "" : "disabled"}>Shred Session RAM</button>
    </div>
    <p class="tool-privacy-note">Locks your PDF with a strong password right on your device.</p>
  `;

  if (!f) {
    workspaceStage.innerHTML = `<p style="margin:0;color:var(--muted);">Drop a <strong>PDF or photo</strong> to create a standard AES-256 password-protected <code>.pdf</code> that opens with a normal password prompt in a PDF reader. Use a unique passphrase of 16–127 UTF-8 bytes. Existing password-protected PDFs can be unlocked here. PDF sanitization creates an image-only copy that removes hidden attachments, forms, actions, scripts, and metadata.</p>`;
    return;
  }

  const sha = await computeSha256Hex(f.bytes);
  let metaHtml = "";
  let xrayHtml = "";
  let portalHtml = "";
  if (isPdf && !isAlreadyLockedPdf) {
    const rawStr = new TextDecoder("latin1").decode(f.bytes);
    const hasJs = /\/JS\b|\/JavaScript\b/i.test(rawStr);
    const hasOpenAct = /\/OpenAction\b|\/AA\b/i.test(rawStr);
    const hasAttach = /\/EmbeddedFiles\b/i.test(rawStr);
    const uriMatches = (rawStr.match(/\/URI\s*\(([^)]+)\)/gi) || []).length;
    xrayHtml = `
      <div class="stat-card" style="margin-top:12px;">
        <div style="font-weight:700;margin-bottom:6px;">PDF X-Ray Safety Scan</div>
        <div class="stat-row"><span>Embedded JavaScript</span><strong style="color:${hasJs ? "var(--red)" : "var(--green)"};">${hasJs ? "Detected" : "None"}</strong></div>
        <div class="stat-row"><span>Auto-Open Actions</span><strong style="color:${hasOpenAct ? "var(--red)" : "var(--green)"};">${hasOpenAct ? "Detected" : "None"}</strong></div>
        <div class="stat-row"><span>Hidden Attachments</span><strong>${hasAttach ? "Present" : "None"}</strong></div>
        <div class="stat-row"><span>External Links (/URI)</span><strong>${uriMatches}</strong></div>
      </div>`;
    try {
      await ensurePdfLib();
      const doc = await PDFDocument.load(f.bytes, {
        ignoreEncryption: true,
        updateMetadata: false,
      });
      const firstSz = doc.getPageCount() > 0 ? doc.getPage(0).getSize() : { width: 0, height: 0 };
      const isA4 = Math.abs(firstSz.width - 595) < 12 && Math.abs(firstSz.height - 842) < 12;
      const under200 = f.bytes.length <= 200 * 1024;
      portalHtml = `
        <div class="stat-card" style="margin-top:12px;">
          <div style="font-weight:700;margin-bottom:6px;">Portal Pre-Flight Check</div>
          <div class="stat-row"><span>Under 200 KB</span><strong style="color:${under200 ? "var(--green)" : "var(--muted)"};">${under200 ? "PASS" : fmtSize(f.bytes.length)}</strong></div>
          <div class="stat-row"><span>Unencrypted</span><strong style="color:var(--green);">PASS</strong></div>
          <div class="stat-row"><span>A4 Page Size</span><strong>${isA4 ? "PASS (A4)" : `${Math.round(firstSz.width)}x${Math.round(firstSz.height)} pt`}</strong></div>
          <div class="stat-row"><span>Page Count</span><strong>${doc.getPageCount()}</strong></div>
        </div>`;
      metaHtml = `
        <div class="stat-card" style="margin-top:12px;">
          <div style="font-weight:700;margin-bottom:6px;">PDF Metadata Editor</div>
          <div class="stat-row"><span>Creator / Producer</span><strong>${escapeHtml(doc.getCreator() || doc.getProducer() || "(empty)")}</strong></div>
          <div class="field-group" style="margin-top:8px;"><label for="metaTitleIn">Title</label><input id="metaTitleIn" type="text" value="${escapeHtml(doc.getTitle() || "")}" /></div>
          <div class="field-group" style="margin-top:6px;"><label for="metaAuthorIn">Author</label><input id="metaAuthorIn" type="text" value="${escapeHtml(doc.getAuthor() || "")}" /></div>
          <button class="btn-secondary" id="saveMetaEditBtn" type="button" style="margin-top:8px;width:100%;">Save Updated Metadata</button>
        </div>
      `;
    } catch {}
  }

  workspaceStage.innerHTML = `
    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-weight:700;">Local SHA-256 Checksum</span>
        <button class="chip-btn" id="downloadShaReceiptBtn" type="button">Download .sha256 Receipt</button>
      </div>
      <code style="word-break:break-all;">${sha}</code>
    </div>
    ${
      !isPdf && !isImg
        ? `<div class="stat-card" style="margin-top:12px;">Convert this document to PDF first to create a standard AES-256 encrypted PDF.</div>`
        : ""
    }
    ${xrayHtml}
    ${portalHtml}
    ${metaHtml}
  `;

  document.getElementById("shredSessionBtn")?.addEventListener("click", () => {
    const freed = f ? fmtSize(f.bytes.length) : "0 KB";
    wipeSessionMemory();
    if (primaryInput) primaryInput.value = "";
    renderCurrentTool();
    setStatus(`Shredded ${freed} from browser memory & terminated workers.`);
  });

  document.getElementById("downloadShaReceiptBtn")?.addEventListener("click", () => {
    const receipt = `Pannavic Web SHA-256 Integrity Receipt\nFile: ${f.name}\nSize: ${f.bytes.length} bytes (${fmtSize(f.bytes.length)})\nSHA-256: ${sha}\nTimestamp: ${new Date().toISOString()}\n`;
    triggerDownload(receipt, `${f.name}.sha256.txt`, "text/plain; charset=utf-8");
  });

  document.getElementById("purgePdfHistoryBtn")?.addEventListener("click", withStatusHandler(async () => {
    let qpdf;
    const rawIn = f.bytes.slice();
    try {
      setStatus("Purging incremental revisions & deleted PDF objects via QPDF...");
      qpdf = await createQpdfEngine();
      const out = await qpdf.linearize(rawIn);
      triggerDownload(out, f.name.replace(/\.pdf$/i, "") + "_purged.pdf");
      setStatus(`Purged PDF history (${fmtSize(out.length)}).`);
    } catch (err) {
      reportPillError();
      setStatus(err?.message || "Unable to purge PDF history.");
    } finally {
      rawIn.fill(0);
      try { qpdf?.destroy(); } catch {}
    }
  }));

  document.getElementById("saveMetaEditBtn")?.addEventListener("click", withStatusHandler(async () => {
    await ensurePdfLib();
    const doc = await PDFDocument.load(f.bytes, { ignoreEncryption: true });
    doc.setTitle(document.getElementById("metaTitleIn")?.value || "");
    doc.setAuthor(document.getElementById("metaAuthorIn")?.value || "");
    const out = await doc.save();
    triggerDownload(out, f.name.replace(/\.pdf$/i, "") + "_meta.pdf");
  }));

  const updatePasswordStrengthUi = () => {
    const inp = document.getElementById("vaultPassInput");
    const val = inp?.value || "";
    const len = Array.from(val.trim()).length;
    const hasCase = /[a-z]/.test(val) && /[A-Z]/.test(val);
    const hasNum = /\d/.test(val);
    const hasSym = /[^A-Za-z0-9\s]/.test(val);
    const conds = { len: len >= 8, case: hasCase, num: hasNum, sym: hasSym };

    document.querySelectorAll("#pwCondList .pw-cond-item").forEach((el) => {
      const k = el.dataset.cond;
      const met = Boolean(conds[k]);
      el.classList.toggle("is-met", met);
      const base = el.textContent.replace(/^[\u2713\u25CB]\s*/, "");
      el.textContent = `${met ? "\u2713" : "\u25CB"} ${base}`;
    });

    const lenLbl = document.getElementById("pwLengthLabel");
    if (lenLbl) lenLbl.textContent = `${len} / 8+ chars`;

    let level = 0;
    let label = "None";
    let color = "var(--border)";
    if (len > 0) {
      const variety = (hasCase ? 1 : 0) + (hasNum ? 1 : 0) + (hasSym ? 1 : 0);
      if (len < 8) { level = 1; label = "Weak (min 8)"; color = "#dc2626"; }
      else if (variety <= 1 && len < 12) { level = 1; label = "Easy"; color = "#d97706"; }
      else if (len < 12 || variety === 2) { level = 2; label = "Medium"; color = "#0284c7"; }
      else if (len < 16 || variety === 3) { level = 3; label = "Hard"; color = "#2563eb"; }
      else { level = 4; label = "Strong"; color = "#16a34a"; }
    }
    const strLbl = document.getElementById("pwStrengthLabel");
    if (strLbl) { strLbl.textContent = label; strLbl.style.color = len ? color : ""; }
    document.querySelectorAll("#pwMeterWrap .pw-meter-seg").forEach((seg, idx) => {
      seg.style.background = idx < level ? color : "var(--border)";
    });
  };

  document.getElementById("vaultPassInput")?.addEventListener("input", updatePasswordStrengthUi);
  document.getElementById("vaultPassToggleBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("vaultPassInput");
    const btn = document.getElementById("vaultPassToggleBtn");
    if (!inp || !btn) return;
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    btn.textContent = show ? "Hide" : "Show";
  });
  document.getElementById("vaultPassGenBtn")?.addEventListener("click", () => {
    const charset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
    const rand = new Uint32Array(12);
    crypto.getRandomValues(rand);
    let out = "";
    for (let i = 0; i < rand.length; i++) out += charset[rand[i] % charset.length];
    const inp = document.getElementById("vaultPassInput");
    const btn = document.getElementById("vaultPassToggleBtn");
    if (inp) {
      inp.value = out;
      inp.type = "text";
      if (btn) btn.textContent = "Hide";
      updatePasswordStrengthUi();
      showToast("Generated 12-char strong password — save it somewhere safe!", "info");
    }
  });
  updatePasswordStrengthUi();

  document
    .getElementById("pvaultActionBtn")
    ?.addEventListener("click", withStatusHandler(async () => {
      const passInput = document.getElementById("vaultPassInput");
      const pass = passInput?.value || "";

      if (isPdf && isAlreadyLockedPdf) {
        if (!pass) {
          setStatus("Enter the PDF password to unlock this file.");
          return STATUS_CANCELLED;
        }
        let qpdf;
        const decryptInput = f.bytes.slice();
        let decryptedOutput = null;
        try {
          document.getElementById("vaultLockHero")?.classList.add("is-busy");
          setStatus("Unlocking PDF locally...");
          qpdf = await createQpdfEngine();
          const { output, warnings } = await qpdf.decrypt(decryptInput, {
            password: pass,
            onProgress: (percent) =>
              setStatus(`Unlocking PDF locally... ${percent}%`),
          });
          decryptedOutput = output;
          const hero = document.getElementById("vaultLockHero");
          if (hero) {
            hero.classList.remove("is-busy", "is-locked");
            hero.classList.add("is-unlocked");
          }
          if (warnings.length) {
            console.warn("QPDF reported warnings while unlocking:", warnings);
          }
          triggerDownload(
            output,
            safeDownloadName(
              f.name.replace(/\.pdf$/i, "") + "_unlocked.pdf",
              "unlocked.pdf",
            ),
          );
          output.fill(0);
          decryptedOutput = null;
          setStatus(
            warnings.length
              ? "Unlocked PDF saved. QPDF reported warnings; verify the output before sharing."
              : "Unlocked PDF saved with its original text and page content preserved.",
          );
        } catch (error) {
          reportPillError();
          const hero = document.getElementById("vaultLockHero");
          if (hero) {
            hero.classList.remove("is-busy", "is-shake");
            void hero.offsetWidth;
            hero.classList.add("is-shake");
          }
          console.error("PDF unlock failed.", error);
          setStatus(
            error?.code === "INVALID_PASSWORD"
              ? "Incorrect PDF password."
              : `Could not unlock PDF: ${error?.message || "Unexpected error."}`,
          );
        } finally {
          if (decryptInput.byteLength) decryptInput.fill(0);
          if (decryptedOutput?.byteLength) decryptedOutput.fill(0);
          if (passInput) passInput.value = "";
          qpdf?.terminate();
        }
        return;
      }

      if (Array.from(pass.trim()).length < 8) {
        const hero = document.getElementById("vaultLockHero");
        if (hero) {
          hero.classList.remove("is-shake");
          void hero.offsetWidth;
          hero.classList.add("is-shake");
        }
        setStatus("Enter a PDF password at least 8 characters long.");
        return STATUS_CANCELLED;
      }
      if (new TextEncoder().encode(pass).length > 127) {
        setStatus("PDF passphrases cannot exceed 127 UTF-8 bytes.");
        return STATUS_CANCELLED;
      }
      if (!isPdf && !isImg) {
        setStatus("Choose a PDF or photo to create a standard encrypted PDF.");
        return STATUS_CANCELLED;
      }

      let qpdf;
      let generatedSource = null;
      let encryptInput = null;
      let encryptedOutput = null;
      try {
        document.getElementById("vaultLockHero")?.classList.add("is-busy");
        setStatus("Preparing a local AES-256 encrypted PDF...");
        const sourcePdf = isImg ? await createImagePdfBytes(f) : f.bytes;
        if (isImg) generatedSource = sourcePdf;
        encryptInput = sourcePdf.slice();
        qpdf = await createQpdfEngine();
        const { output, warnings } = await qpdf.encrypt(encryptInput, {
          userPassword: pass,
          ownerPassword: createPdfOwnerPassword(),
          bits: 256,
          onProgress: (percent) =>
            setStatus(`Encrypting PDF with AES-256... ${percent}%`),
        });
        encryptedOutput = output;
        const hero = document.getElementById("vaultLockHero");
        if (hero) {
          hero.classList.remove("is-busy", "is-unlocked");
          hero.classList.add("is-locked");
        }
        if (warnings.length) {
          console.warn("QPDF reported warnings while encrypting:", warnings);
        }
        setStatus("Inspecting encryption and metadata locally...");
        const inspection = await qpdf.info(output.slice(), { password: pass });
        const encryptionDictionary = new TextDecoder("latin1").decode(output);
        if (
          !inspection.encrypted ||
          !/\/V\s*5\b/.test(encryptionDictionary) ||
          !/\/R\s*6\b/.test(encryptionDictionary) ||
          /\/EncryptMetadata\s+false\b/i.test(encryptionDictionary)
        ) {
          throw new Error(
            "The output did not pass AES-256 revision and metadata inspection. No file was downloaded.",
          );
        }
        const outputHash = await computeSha256Hex(output);
        const outputSize = output.byteLength;
        const safeBaseName = f.name.replace(/\.[^.]+$/, "") || "document";
        const outputName = safeDownloadName(
          `${safeBaseName}_locked.pdf`,
          "locked.pdf",
        );
        triggerDownload(output, outputName);
        output.fill(0);
        encryptedOutput = null;
        showToolResult({
          title: "AES-256 PDF is ready",
          message:
            "QPDF inspection confirmed encrypted output with metadata encryption enabled.",
          filename: outputName,
          size: outputSize,
          details: `AES-256 (V=5, R=6) • Metadata encrypted • SHA-256 ${outputHash}`,
        });
        setStatus(
          warnings.length
            ? "AES-256 PDF saved. QPDF reported warnings; verify the output before sharing."
            : "Saved a standard AES-256 password-protected PDF.",
        );
      } catch (error) {
        reportPillError();
        console.error("AES-256 PDF encryption failed.", error);
        setStatus(
          `Could not create an AES-256 encrypted PDF: ${error?.message || "Unexpected error."}`,
        );
      } finally {
        if (encryptInput?.byteLength) encryptInput.fill(0);
        if (generatedSource) generatedSource.fill(0);
        if (encryptedOutput?.byteLength) encryptedOutput.fill(0);
        if (passInput) passInput.value = "";
        qpdf?.terminate();
      }
    }));

  document
    .getElementById("scrubMetaBtn")
    ?.addEventListener("click", withStatusHandler(async () => {
      if (isPdf) {
        try {
          setStatus("Flattening PDF pages and removing hidden content...");
          const clean = await renderSanitizedPdf(f.bytes);
          const baseClean = f.name
            .replace(/\.pdf$/i, "")
            .replace(/(_clean)+$/i, "");
          triggerDownload(clean, `${baseClean}_clean.pdf`);
          setStatus(
            "Downloaded sanitized, image-only PDF. Hidden attachments, forms, actions, scripts, and source metadata were not carried over; text is no longer selectable.",
          );
        } catch (error) {
          reportPillError();
          console.error("PDF sanitization failed.", error);
          setStatus(
            "Could not sanitize this PDF. No cleaned file was downloaded; check the browser console for details.",
          );
        }
      } else if (isImg) {
        const img = document.createElement("img");
        const scrubUrl = trackBlobUrl(
          URL.createObjectURL(new Blob([f.bytes], { type: f.type })),
        );
        img.src = scrubUrl;
        await new Promise((r, reject) => {
          img.onload = r;
          img.onerror = () =>
            reject(new Error("Unable to load the selected image."));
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
    }));
}

// ---------------- Desktop Quick Tool Switcher (Ctrl+K / Cmd+K, disabled on mobile view) ----------------
(() => {
  const modal = document.getElementById("cmdPaletteModal");
  const input = document.getElementById("cmdPaletteInput");
  const list = document.getElementById("cmdPaletteList");
  const triggerBtn = document.getElementById("cmdPaletteBtn");
  const closeBtn = document.getElementById("cmdPaletteClose");
  const hintEl = document.getElementById("cmdShortcutHint");
  if (!modal || !input || !list) return;

  if (hintEl && /Mac|iPhone|iPad/i.test(navigator.platform || "")) {
    hintEl.textContent = "⌘K";
  }

  const CMD_TOOLS = [
    { id: "hub", title: "All Tools (Home Hub)", sub: "Browse all offline tools" },
    ...Object.entries(TOOL_META).map(([id, m]) => ({ id, title: m.title, sub: m.dropSub || "" })),
  ];

  let activeIdx = 0;
  let filtered = CMD_TOOLS;

  function renderCmdList() {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? CMD_TOOLS.filter(t => t.title.toLowerCase().includes(q) || t.sub.toLowerCase().includes(q) || t.id.includes(q))
      : CMD_TOOLS;
    if (activeIdx >= filtered.length) activeIdx = 0;
    list.innerHTML = filtered.map((t, i) => `
      <button class="cmd-item ${i === activeIdx ? "active" : ""}" type="button" role="option" aria-selected="${i === activeIdx}" data-cmd-id="${t.id}">
        <strong>${escapeHtml(t.title)}</strong>
        <span>${escapeHtml(t.id === "hub" ? "Home" : t.id)}</span>
      </button>
    `).join("") || `<div style="padding:12px;color:var(--muted);font-size:13px;">No matching tools found.</div>`;

    list.querySelectorAll("[data-cmd-id]").forEach(btn => {
      btn.addEventListener("click", () => selectTool(btn.dataset.cmdId));
    });
  }

  const isMobileCmdBlocked = () =>
    !OS_PROFILE.isMac && !OS_PROFILE.isWindows && (OS_PROFILE.isCoarseTouch || window.innerWidth <= 768);

  function openCmd() {
    if (isMobileCmdBlocked()) return;
    modal.hidden = false;
    input.value = "";
    activeIdx = 0;
    renderCmdList();
    setTimeout(() => input.focus(), 20);
  }

  function closeCmd() {
    modal.hidden = true;
  }

  function selectTool(id) {
    closeCmd();
    if (id === "hub") openHub();
    else openTool(id);
  }

  triggerBtn?.addEventListener("click", openCmd);
  closeBtn?.addEventListener("click", closeCmd);
  modal.addEventListener("click", e => { if (e.target === modal) closeCmd(); });
  input.addEventListener("input", () => { activeIdx = 0; renderCmdList(); });
  input.addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); closeCmd(); }
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length) { activeIdx = (activeIdx + 1) % filtered.length; renderCmdList(); }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length) { activeIdx = (activeIdx - 1 + filtered.length) % filtered.length; renderCmdList(); }
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      selectTool(filtered[activeIdx].id);
    }
  });

  window.addEventListener("keydown", e => {
    if (isMobileCmdBlocked()) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.hidden) openCmd();
      else closeCmd();
    }
  });
})();

try {
  const savedTone = localStorage.getItem("pannavic_pref_tone");
  if (savedTone && ["normal", "sepia", "night"].includes(savedTone)) state.readerTone = savedTone;
  const savedKb = Number(localStorage.getItem("pannavic_pref_kb"));
  if (savedKb >= 10 && savedKb <= 51200) {
    state.targetKb = savedKb;
    state.targetUnit = savedKb >= 1024 ? "MB" : "KB";
  }
} catch {}

// OS "Open With Pannavic Web" PWA File Handler
if ("launchQueue" in window) {
  window.launchQueue.setConsumer(async (launchParams) => {
    if (!launchParams?.files?.length) return;
    const files = [];
    for (const handle of launchParams.files) {
      try {
        files.push(await handle.getFile());
      } catch {}
    }
    if (files.length) {
      openTool("reader");
      await handleIncomingFiles(files);
    }
  });
}

document.getElementById("hubBlankPadBtn")?.addEventListener("click", withStatusHandler(async () => {
  await ensurePdfLib();
  const doc = await PDFDocument.create();
  doc.addPage([595.28, 841.89]);
  const bytes = await doc.save();
  const padFile = new File([bytes], "Blank_Pen_Pad.pdf", { type: "application/pdf" });
  state.readerCursorMode = "draw";
  openTool("reader");
  await handleIncomingFiles([padFile]);
  showToast("Blank Pen Pad ready — draw with mouse, touch, or stylus.", "info");
}));

window.addEventListener("paste", async (e) => {
  const tag = (document.activeElement?.tagName || "").toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable) return;
  const items = Array.from(e.clipboardData?.items || []);
  const imgItem = items.find((it) => it.kind === "file" && it.type.startsWith("image/"));
  if (!imgItem) return;
  const file = imgItem.getAsFile();
  if (!file) return;
  e.preventDefault();
  if (!studioView || studioView.hidden) openTool("reader");
  await handleIncomingFiles([new File([file], `Pasted_${Date.now()}.png`, { type: file.type || "image/png" })]);
  showToast("Pasted image from clipboard.", "success");
});

window.addEventListener("keydown", (e) => {
  if (state.tool !== "reader" || studioView?.hidden) return;
  const tag = (document.activeElement?.tagName || "").toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
    const undoBtn = document.getElementById("undoInkBtn");
    if (undoBtn) { e.preventDefault(); undoBtn.click(); }
  } else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey))) {
    const redoBtn = document.getElementById("redoInkBtn");
    if (redoBtn) { e.preventDefault(); redoBtn.click(); }
  }
});

const initialToolParam = new URLSearchParams(location.search).get("tool");
if (initialToolParam && TOOL_META[initialToolParam]) {
  openTool(initialToolParam);
} else {
  openHub();
}
