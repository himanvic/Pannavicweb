const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
const fs = require("node:fs/promises");

const password = "student-private-passphrase";

async function createPdf(page, text = "Selectable text survives unlock") {
  await page.addScriptTag({ url: "/vendor/pdf-lib.min.js" });
  const bytes = await page.evaluate(async (contents) => {
    const doc = await PDFLib.PDFDocument.create();
    const pdfPage = doc.addPage([612, 792]);
    pdfPage.drawText(contents, { x: 72, y: 720, size: 18 });
    return Array.from(await doc.save());
  }, text);
  return Buffer.from(bytes);
}

async function createMultiPagePdf(page, pageCount) {
  await page.addScriptTag({ url: "/vendor/pdf-lib.min.js" });
  const bytes = await page.evaluate(async (count) => {
    const doc = await PDFLib.PDFDocument.create();
    for (let pageNumber = 1; pageNumber <= count; pageNumber++) {
      const pdfPage = doc.addPage([612, 792]);
      pdfPage.drawText(`Compression sample page ${pageNumber}`, {
        x: 48,
        y: 730,
        size: 18,
      });
      for (let row = 0; row < 24; row++) {
        pdfPage.drawText(`Selectable compression content row ${row + 1}`, {
          x: 48,
          y: 680 - row * 22,
          size: 11,
        });
      }
    }
    return Array.from(await doc.save());
  }, pageCount);
  return Buffer.from(bytes);
}

async function openTool(page, tool) {
  await page.locator(`.nav-pill[data-tool="${tool}"]`).click();
}

async function downloadAfterConfirm(page, buttonSelector) {
  await page.locator(buttonSelector).click();
  await expect(page.locator("#saveRenameModal")).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#saveRenameConfirm").click();
  const download = await downloadPromise;
  return fs.readFile(await download.path());
}

function contrastRatio(foreground, background) {
  const luminance = (color) => {
    const channels = color
      .match(/[\d.]+/g)
      .slice(0, 3)
      .map(Number);
    const linear = channels.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const seasonalDateCases = [
  ["2026-12-19", null, null, "none"],
  ["2026-12-20", "christmas", "🎄 Merry Christmas from Pannavic!", "Christmas"],
  ["2026-12-26", "christmas", "🎄 Merry Christmas from Pannavic!", "Christmas"],
  [
    "2026-12-27",
    "newyear",
    "🎉 Happy New Year 2027 from Pannavic!",
    "New Year 2027",
  ],
  [
    "2026-12-31",
    "newyear",
    "🎉 Happy New Year 2027 from Pannavic!",
    "New Year 2027",
  ],
  [
    "2027-01-01",
    "newyear",
    "🎉 Happy New Year 2027 from Pannavic!",
    "New Year 2027",
  ],
  [
    "2027-01-03",
    "newyear",
    "🎉 Happy New Year 2027 from Pannavic!",
    "New Year 2027",
  ],
  ["2027-01-04", null, null, "none"],
  ["2027-01-23", null, null, "none"],
  [
    "2027-01-24",
    "republic",
    "🇮🇳 Happy 78th Republic Day from Pannavic!",
    "Republic Day 78th",
  ],
  [
    "2027-01-26",
    "republic",
    "🇮🇳 Happy 78th Republic Day from Pannavic!",
    "Republic Day 78th",
  ],
  ["2027-01-27", null, null, "none"],
  [
    "2028-01-26",
    "republic",
    "🇮🇳 Happy 79th Republic Day from Pannavic!",
    "Republic Day 79th",
  ],
  [
    "2028-12-28",
    "newyear",
    "🎉 Happy New Year 2029 from Pannavic!",
    "New Year 2029",
  ],
];

for (const [date, theme, greeting, expected] of seasonalDateCases) {
  test(`seasonal date ${date} -> ${expected}`, async ({ browser }) => {
    const context = await browser.newContext(
      theme === "republic"
        ? { timezoneId: "Asia/Kolkata", locale: "en-IN" }
        : { timezoneId: "UTC", locale: "en-US" },
    );
    const page = await context.newPage();
    await page.goto(`/?date=${date}`);
    const banner = page.locator("#greetingBanner");
    if (!theme) {
      await expect(banner).toBeHidden();
      await expect(page.locator("html")).not.toHaveAttribute(
        "data-festive-theme",
      );
      await context.close();
      return;
    }
    await expect(page.locator("html")).toHaveAttribute(
      "data-festive-theme",
      theme,
    );
    await expect(banner).toBeVisible();
    await expect(page.locator("#greetingText")).toHaveText(greeting);
    await context.close();
  });
}

test("AES-256 encryption is revision 6; wrong passwords fail and unlock retains text", async ({
  page,
}) => {
  await page.goto("/");
  await openTool(page, "integrity");
  const sourcePdf = await createPdf(page);
  await page.locator("#primaryFileInput").setInputFiles({
    name: "sample.pdf",
    mimeType: "application/pdf",
    buffer: sourcePdf,
  });
  await expect(page.locator("#pvaultActionBtn")).toBeEnabled();
  await expect(page.locator("#vaultPassInput")).toBeVisible();
  await page.locator("#vaultPassInput").fill(password);
  const locked = await downloadAfterConfirm(page, "#pvaultActionBtn");
  expect(locked.toString("latin1")).toMatch(/\/R\s*6\b/);
  await expect(page.locator(".tool-result-file")).toContainText(
    "AES-256 (V=5, R=6)",
  );
  await expect(page.locator(".tool-result-file")).toContainText(
    "Metadata encrypted",
  );
  await expect(page.locator(".tool-result-file")).toContainText("SHA-256");

  await page.locator("#primaryFileInput").setInputFiles({
    name: "sample_locked.pdf",
    mimeType: "application/pdf",
    buffer: locked,
  });
  await expect(page.locator("#pvaultActionBtn")).toContainText("Unlock");
  await page.locator("#vaultPassInput").fill("wrong-password");
  await page.locator("#pvaultActionBtn").click();
  await expect(page.locator("#actionStatus")).toContainText(
    "Incorrect PDF password",
  );
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "error",
  );
  await expect(page.locator("#statusText")).toHaveText("Something went wrong");
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "idle",
    {
      timeout: 7000,
    },
  );

  await page.locator("#vaultPassInput").fill(password);
  const unlocked = await downloadAfterConfirm(page, "#pvaultActionBtn");
  const extracted = await page.evaluate(async (values) => {
    const pdfjs = await import("/vendor/pdf.min.mjs");
    const doc = await pdfjs.getDocument({ data: new Uint8Array(values) })
      .promise;
    const page = await doc.getPage(1);
    const result = await page.getTextContent();
    await doc.destroy();
    return result.items.map((item) => item.str).join(" ");
  }, Array.from(unlocked));
  expect(extracted).toContain("Selectable text survives unlock");
});

test("redaction output is raster-only and contains no extractable text", async ({
  page,
}) => {
  await page.goto("/");
  await openTool(page, "redact");
  const sourcePdf = await createPdf(page, "TOP SECRET REDACTION CHECK");
  await page.locator("#primaryFileInput").setInputFiles({
    name: "secret.pdf",
    mimeType: "application/pdf",
    buffer: sourcePdf,
  });
  const canvas = page.locator("#redactWrap canvas");
  await expect(canvas).toBeVisible();
  const bounds = await canvas.boundingBox();
  await page.mouse.move(
    bounds.x + bounds.width * 0.1,
    bounds.y + bounds.height * 0.06,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width * 0.58,
    bounds.y + bounds.height * 0.16,
  );
  await page.mouse.up();
  await page.locator("#inspectorBody details summary").click();
  await page.locator("#redactBoxLeft").fill("60");
  await page.locator("#redactBoxTop").fill("60");
  await page.locator("#redactBoxWidth").fill("20");
  await page.locator("#redactBoxHeight").fill("10");
  await page.locator("#addCoordinateRedactionBtn").click();
  await expect(page.locator("#redactBoxCount")).toContainText("2 boxes");
  const redactA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(redactA11y.violations).toEqual([]);

  const redacted = await downloadAfterConfirm(page, "#exportRedactBtn");
  expect(redacted.toString("latin1")).not.toContain(
    "TOP SECRET REDACTION CHECK",
  );
  const extracted = await page.evaluate(async (values) => {
    const pdfjs = await import("/vendor/pdf.min.mjs");
    const doc = await pdfjs.getDocument({ data: new Uint8Array(values) })
      .promise;
    let count = 0;
    for (let index = 1; index <= doc.numPages; index++) {
      const page = await doc.getPage(index);
      const text = await page.getTextContent();
      count += text.items.filter((item) => item.str.trim()).length;
    }
    await doc.destroy();
    return count;
  }, Array.from(redacted));
  expect(extracted).toBe(0);
  const imageDpis = await page.evaluate(async (values) => {
    const pdfLib = window.PDFLib;
    const doc = await pdfLib.PDFDocument.load(new Uint8Array(values));
    const page = doc.getPages()[0];
    const images = [];
    for (const [, object] of doc.context.enumerateIndirectObjects()) {
      if (!(object instanceof pdfLib.PDFRawStream)) continue;
      const subtype = object.dict.get(pdfLib.PDFName.of("Subtype"));
      if (subtype?.toString() !== "/Image") continue;
      const width = object.dict.lookup(pdfLib.PDFName.of("Width")).asNumber();
      const height = object.dict.lookup(pdfLib.PDFName.of("Height")).asNumber();
      images.push([
        (width / page.getWidth()) * 72,
        (height / page.getHeight()) * 72,
      ]);
    }
    return images;
  }, Array.from(redacted));
  expect(imageDpis.length).toBeGreaterThan(0);
  for (const [horizontalDpi, verticalDpi] of imageDpis) {
    expect(horizontalDpi).toBeGreaterThanOrEqual(200);
    expect(verticalDpi).toBeGreaterThanOrEqual(200);
  }
});

async function createImageHeavyPdf(page) {
  await page.addScriptTag({ url: "/vendor/pdf-lib.min.js" });
  const bytes = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1200;
    const ctx = canvas.getContext("2d");
    const imgData = ctx.createImageData(canvas.width, canvas.height);
    // Deterministic high-entropy pattern so JPEG stays > 250 KB for lossless rebuild
    let seed = 0x12345678;
    for (let i = 0; i < imgData.data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      imgData.data[i] = seed & 255;
      imgData.data[i + 1] = (seed >>> 8) & 255;
      imgData.data[i + 2] = (seed >>> 16) & 255;
      imgData.data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    const b64 = dataUrl.split(",")[1];
    const bin = atob(b64);
    const jpgBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) jpgBytes[i] = bin.charCodeAt(i);

    const doc = await PDFLib.PDFDocument.create();
    const embedded = await doc.embedJpg(jpgBytes);
    const pdfPage = doc.addPage([612, 792]);
    pdfPage.drawImage(embedded, { x: 0, y: 0, width: 612, height: 792 });
    return Array.from(await doc.save());
  });
  return Buffer.from(bytes);
}

test("target-KB PDF compression uses lossless vector rebuild when it fits under the limit", async ({
  page,
}) => {
  const pageErrors = [];
  page.on("pageerror", (error) =>
    pageErrors.push(error.stack || error.message),
  );
  await page.goto("/");
  await expect
    .poll(() => pageErrors.length > 0 || page.locator(".nav-pill").count())
    .toBeTruthy();
  expect(pageErrors, pageErrors.join("\n")).toEqual([]);
  await openTool(page, "compress");
  await page.locator("#primaryFileInput").setInputFiles({
    name: "compress-me.pdf",
    mimeType: "application/pdf",
    buffer: await createMultiPagePdf(page, 10),
  });
  await expect(page.locator("#runCompressBtn")).toBeEnabled();
  await page.locator("#runCompressBtn").click();
  await expect
    .poll(
      async () =>
        pageErrors.length > 0 || page.locator("#saveRenameModal").isVisible(),
    )
    .toBe(true);
  expect(pageErrors).toEqual([]);
  await expect(page.locator("#saveRenameModal")).toBeVisible();
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "done",
  );
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#saveRenameConfirm").click();
  const download = await downloadPromise;
  const compressed = await fs.readFile(await download.path());
  expect(compressed.length).toBeLessThanOrEqual(200 * 1024);
  await expect(page.locator(".tool-result-file")).toContainText(
    "Lossless vector rebuild",
  );
});

test("target-KB PDF compression executes the five-step search for image-heavy PDFs", async ({
  page,
}) => {
  const pageErrors = [];
  page.on("pageerror", (error) =>
    pageErrors.push(error.stack || error.message),
  );
  await page.goto("/");
  await expect
    .poll(() => pageErrors.length > 0 || page.locator(".nav-pill").count())
    .toBeTruthy();
  expect(pageErrors, pageErrors.join("\n")).toEqual([]);
  await openTool(page, "compress");
  await page.locator("#primaryFileInput").setInputFiles({
    name: "heavy-scan.pdf",
    mimeType: "application/pdf",
    buffer: await createImageHeavyPdf(page),
  });
  await expect(page.locator("#runCompressBtn")).toBeEnabled();
  await page.locator("#runCompressBtn").click();
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "processing",
  );
  await expect
    .poll(
      async () =>
        pageErrors.length > 0 || page.locator("#saveRenameModal").isVisible(),
    )
    .toBe(true);
  expect(pageErrors).toEqual([]);
  await expect(page.locator("#saveRenameModal")).toBeVisible();
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "done",
  );
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#saveRenameConfirm").click();
  const download = await downloadPromise;
  const compressed = await fs.readFile(await download.path());
  expect(compressed.length).toBeLessThanOrEqual(200 * 1024);
  await expect(page.locator(".tool-result-file")).toContainText(
    "5 search steps",
  );
});

test("failed image conversion reports an error and returns from processing", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('.hub-card[data-tool="convert"]').click();
  await page.locator("#primaryFileInput").setInputFiles({
    name: "broken.png",
    mimeType: "image/png",
    buffer: Buffer.from("not an image"),
  });
  await expect(page.locator("#runConvertBtn")).toBeVisible();
  await page.locator("#runConvertBtn").click();
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "error",
  );
  await expect(page.locator("#statusText")).toHaveText("Something went wrong");
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "idle",
    {
      timeout: 7000,
    },
  );
});

test("interactive sample opens offline with searchable text on both pages", async ({
  page,
}) => {
  await page.goto("/?date=2026-12-20");
  await page.locator("#hubSampleBtn").click();
  await expect(page.locator("#rdPageJump")).toHaveAttribute("max", "2");
  await expect(page.locator("#statusPill")).toHaveAttribute(
    "data-state",
    "done",
  );

  await page.locator("#folioMoreBtn").click();
  await page.locator("#rdFindToggle").click();
  await page.locator("#rdFindInput").fill("Pannavic");
  await page.locator("#rdFindGo").click();
  await expect(page.locator("#rdFindCount")).toContainText("1 / 1 pages");

  await page.locator("#rdFindInput").fill("Compress");
  await page.locator("#rdFindGo").click();
  await expect(page.locator("#rdPageJump")).toHaveValue("2");

  const readerBackground = await page
    .locator("#rdViewport")
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  await page.locator("html").evaluate((element) => {
    element.removeAttribute("data-festive-theme");
  });
  await expect(page.locator("#rdViewport")).toHaveCSS(
    "background-color",
    readerBackground,
  );
});

test("theme preview, greeting dismissal, and user toggle work together", async ({
  page,
}) => {
  await page.goto("/?tool=compress");
  await expect(page).toHaveTitle(/Target-KB Compress — Pannavic Web/);
  await expect(page.locator("#toolHeading")).toHaveText("Target-KB Compress");
  await expect(page.locator("#customTargetUnit")).toBeAttached();

  await page.goto("/?date=2026-12-19&theme=christmas");
  await expect(page.locator("#greetingText")).toHaveText(
    "🎄 Merry Christmas from Pannavic!",
  );

  await page.locator("#greetingDismissBtn").click();
  await expect(page.locator("#greetingBanner")).toBeHidden();
  await page.reload();
  await expect(page.locator("#greetingBanner")).toBeHidden();
  await page.evaluate(() =>
    sessionStorage.removeItem("pannavic_greeting_dismissed"),
  );
  await page.reload();
  await expect(page.locator("#greetingBanner")).toBeVisible();

  await expect(page.locator("#festiveThemeToggle")).toBeHidden();
  await expect(page.locator("html")).toHaveAttribute(
    "data-festive-theme",
    "christmas",
  );

  await page.goto("/?date=2026-12-19&theme=unknown");
  await expect(page.locator("#greetingBanner")).toBeHidden();
  await expect(page.locator("html")).not.toHaveAttribute("data-festive-theme");
});

test("invalid date overrides are ignored and storage failures do not break controls", async ({
  page,
}) => {
  await page.goto("/");
  const baseline = await page
    .locator("#greetingBanner")
    .evaluate((element) => ({
      hidden: element.hidden,
      text: document.getElementById("greetingText").textContent,
      theme: document.documentElement.getAttribute("data-festive-theme"),
    }));
  await page.goto("/?date=2027-02-30");
  await expect(page.locator("#greetingBanner")).toHaveJSProperty(
    "hidden",
    baseline.hidden,
  );
  await expect(page.locator("#greetingText")).toHaveText(baseline.text);
  if (baseline.theme) {
    await expect(page.locator("html")).toHaveAttribute(
      "data-festive-theme",
      baseline.theme,
    );
  } else {
    await expect(page.locator("html")).not.toHaveAttribute(
      "data-festive-theme",
    );
  }

  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    const fail = () => {
      throw new DOMException("Storage is unavailable", "SecurityError");
    };
    for (const method of ["getItem", "setItem", "removeItem"]) {
      Object.defineProperty(Storage.prototype, method, {
        configurable: true,
        value: fail,
      });
    }
  });
  await page.goto("/?date=2026-12-20");
  await expect(page.locator("#greetingBanner")).toBeVisible();
  await expect(page.locator("#festiveThemeToggle")).toBeHidden();
  await page.locator("#themeMenuBtn").click();
  expect(errors).toEqual([]);
});

test("seasonal colors meet contrast and responsive checks in all 12 layouts", async ({
  page,
}) => {
  await page.goto("/");
  const statusDotColor = await page
    .locator("#statusPill .dot")
    .evaluate((element) => getComputedStyle(element).backgroundColor);

  for (const theme of ["christmas", "newyear", "republic"]) {
    for (const mode of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: mode });
      await page.evaluate(
        (value) => localStorage.setItem("pannavicweb_theme", value),
        mode,
      );
      for (const viewport of [
        { width: 1280, height: 900 },
        { width: 390, height: 844 },
      ]) {
        await page.setViewportSize(viewport);
        await page.goto(`/?date=2026-12-19&theme=${theme}`);
        await expect(page.locator("html")).toHaveAttribute(
          "data-festive-theme",
          theme,
        );
        const colors = await page
          .locator("#greetingBanner")
          .evaluate((element) => ({
            foreground: getComputedStyle(element).color,
            background: getComputedStyle(element).backgroundColor,
          }));
        expect(
          contrastRatio(colors.foreground, colors.background),
        ).toBeGreaterThanOrEqual(4.5);
        expect(
          await page
            .locator("#statusPill .dot")
            .evaluate((element) => getComputedStyle(element).backgroundColor),
        ).toBe(statusDotColor);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
          `${theme}, ${mode}, ${viewport.width}px`,
        ).toBe(true);
      }
    }
  }

  await page.evaluate(() => localStorage.removeItem("pannavicweb_theme"));
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/?tool=compress");
  await expect(page).toHaveTitle(/Target-KB Compress — Pannavic Web/);
  await expect(page.locator("#toolHeading")).toHaveText("Target-KB Compress");
  await expect(page.locator("#customTargetUnit")).toBeAttached();

  await page.goto("/?date=2026-12-19&theme=christmas");
  const lightBannerColor = await page
    .locator("#greetingBanner")
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute(
    "data-festive-theme",
    "christmas",
  );
  const darkBannerColor = await page
    .locator("#greetingBanner")
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(darkBannerColor).not.toBe(lightBannerColor);
});

test("offline PWA loads, runs QPDF encryption, and reports no CSP violations", async ({
  context,
  page,
}) => {
  const cspViolations = [];
  const failedRequests = [];
  page.on("console", (message) => {
    if (/content security policy|violat(?:es|ion)/i.test(message.text()))
      cspViolations.push(message.text());
  });
  page.on("requestfailed", (request) =>
    failedRequests.push(`${request.url()}: ${request.failure()?.errorText}`),
  );

  await page.goto("/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await expect
    .poll(() =>
      page.evaluate(() => Boolean(navigator.serviceWorker.controller)),
    )
    .toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".nav-pill[data-tool='integrity']")).toBeVisible();
  await page.locator("#hubSampleBtn").click();
  await expect(page.locator("#rdPageJump")).toHaveAttribute("max", "2");
  await page.locator("#folioMoreBtn").click();
  await page.locator("#rdFindToggle").click();
  await page.locator("#rdFindInput").fill("Pannavic");
  await page.locator("#rdFindGo").click();
  await expect(page.locator("#rdFindCount")).toContainText("1 / 1 pages");
  await page.reload();
  await openTool(page, "integrity");
  const sourcePdf = await createPdf(page);
  await page.locator("#primaryFileInput").setInputFiles({
    name: "offline.pdf",
    mimeType: "application/pdf",
    buffer: sourcePdf,
  });
  await expect(page.locator("#pvaultActionBtn")).toBeEnabled();
  await expect(page.locator("#vaultPassInput")).toBeVisible();
  await page.locator("#vaultPassInput").fill(password);
  const locked = await downloadAfterConfirm(page, "#pvaultActionBtn");
  expect(locked.toString("latin1")).toMatch(/\/R\s*6\b/);

  await openTool(page, "redact");
  await page.locator("#primaryFileInput").setInputFiles({
    name: "offline-redaction.pdf",
    mimeType: "application/pdf",
    buffer: await createPdf(page, "Offline worker redaction"),
  });
  const canvas = page.locator("#redactWrap canvas");
  await expect(canvas).toBeVisible();
  const bounds = await canvas.boundingBox();
  await page.mouse.move(
    bounds.x + bounds.width * 0.1,
    bounds.y + bounds.height * 0.06,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width * 0.58,
    bounds.y + bounds.height * 0.16,
  );
  await page.mouse.up();
  const redacted = await downloadAfterConfirm(page, "#exportRedactBtn");
  expect(redacted.toString("latin1")).not.toContain("Offline worker redaction");
  expect(cspViolations).toEqual([]);
  expect(failedRequests).toEqual([]);
  await context.setOffline(false);
});

test("home and modal workflows pass WCAG 2.1 AA automated checks", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const homeResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(homeResults.violations).toEqual([]);

  await page.evaluate(() => localStorage.setItem("pannavicweb_theme", "dark"));
  await page.reload();
  await expect
    .poll(() =>
      page.locator("body").evaluate((body) => getComputedStyle(body).color),
    )
    .toBe("rgb(239, 244, 252)");
  await expect(page.locator("#statusText")).toHaveCSS(
    "color",
    "rgb(167, 181, 202)",
  );
  await page.locator("#statusPill").evaluate((pill) => {
    pill.dataset.state = "processing";
  });
  await expect(page.locator("#statusPill .dot")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.locator("#statusPill").evaluate((pill) => {
    pill.dataset.state = "idle";
  });
  const darkResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(darkResults.violations).toEqual([]);

  await openTool(page, "integrity");
  await page.locator("#primaryFileInput").setInputFiles({
    name: "sample.pdf",
    mimeType: "application/pdf",
    buffer: await createPdf(page),
  });
  await expect(page.locator("#pvaultActionBtn")).toBeEnabled();
  await expect(page.locator("#vaultPassInput")).toBeVisible();
  await page.locator("#vaultPassInput").fill(password);
  await page.locator("#pvaultActionBtn").click();
  await expect(page.locator("#saveRenameModal")).toBeVisible();
  await page.keyboard.press("Shift+Tab");
  expect(await page.evaluate(() => document.activeElement.id)).toBe(
    "saveRenameConfirm",
  );
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => document.activeElement.id)).toBe(
    "saveRenameInput",
  );
  const modalResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(modalResults.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(page.locator("#saveRenameModal")).toBeHidden();
  await openTool(page, "organize");
  const secondPdf = await createPdf(page, "Second page");
  await page.locator("#primaryFileInput").setInputFiles([
    {
      name: "first.pdf",
      mimeType: "application/pdf",
      buffer: await createPdf(page, "First page"),
    },
    { name: "second.pdf", mimeType: "application/pdf", buffer: secondPdf },
  ]);
  await expect(page.locator(".page-card")).toHaveCount(2);
  const firstLabel = await page
    .locator(".page-card img")
    .nth(0)
    .getAttribute("alt");
  const secondLabel = await page
    .locator(".page-card img")
    .nth(1)
    .getAttribute("alt");
  await page.getByRole("button", { name: "Move page 2 earlier" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".page-card img").nth(0)).toHaveAttribute(
    "alt",
    secondLabel,
  );
  await expect(page.locator(".page-card img").nth(1)).toHaveAttribute(
    "alt",
    firstLabel,
  );
  const mergeA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(mergeA11y.violations).toEqual([]);
});

test("tool workspace fits mobile and tablet widths and follows system theme", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await openTool(page, "compress");
  await page.locator("#primaryFileInput").setInputFiles({
    name: "responsive-layout.pdf",
    mimeType: "application/pdf",
    buffer: await createPdf(page, "Responsive tool layout"),
  });
  await expect(page.locator("#workspaceStage")).toBeVisible();
  await expect(page.locator("#runCompressBtn")).toBeEnabled();

  for (const viewport of [
    { width: 360, height: 800 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1280, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    await expect(page.locator("#studioView")).toBeVisible();
    await expect(page.locator(".brand-logo").first()).toBeVisible();
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow, `viewport ${viewport.width}px`).toBe(false);
  }

  await page.locator("#themeMenuBtn").click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
  await page.locator("#themeMenuBtn").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.evaluate(() => localStorage.removeItem("pannavicweb_theme"));
  await page.emulateMedia({ colorScheme: "light" });
  await page.reload();
  await expect
    .poll(() =>
      page.evaluate(() => document.documentElement.hasAttribute("data-theme")),
    )
    .toBe(false);
});

test("mobile reader uses a low-memory profile and downsizes image previews", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "maxTouchPoints", {
      configurable: true,
      value: 5,
    });
    Object.defineProperty(navigator, "deviceMemory", {
      configurable: true,
      value: 8,
    });
    Object.defineProperty(navigator, "hardwareConcurrency", {
      configurable: true,
      value: 8,
    });
    Object.defineProperty(window, "devicePixelRatio", {
      configurable: true,
      value: 3,
    });
  });
  await page.goto("/");
  await page.locator('.hub-card[data-tool="reader"]').click();
  await expect(page.locator("#lowRamToggle")).toBeChecked();

  await page.locator("#primaryFileInput").setInputFiles({
    name: "mobile-reader.pdf",
    mimeType: "application/pdf",
    buffer: await createPdf(page),
  });
  const readerCanvas = page.locator("#rdCanvasHost canvas");
  await expect(readerCanvas).toBeVisible();
  const canvasDimensions = await readerCanvas.evaluate((canvas) => ({
    width: canvas.width,
    height: canvas.height,
    cssWidth: Number.parseFloat(canvas.style.width),
  }));
  expect(canvasDimensions.width * canvasDimensions.height).toBeLessThanOrEqual(
    4_000_000,
  );
  expect(canvasDimensions.width).toBeLessThanOrEqual(
    canvasDimensions.cssWidth + 1,
  );

  const largeImage = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 3000;
    canvas.height = 2000;
    canvas.getContext("2d").fillRect(0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg"),
    );
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });
  await page.locator("#primaryFileInput").setInputFiles({
    name: "mobile-photo.jpg",
    mimeType: "image/jpeg",
    buffer: Buffer.from(largeImage),
  });
  const preview = page.locator(".preview-box img");
  await expect(preview).toBeVisible();
  await expect
    .poll(() => preview.evaluate((image) => image.naturalWidth))
    .toBeLessThanOrEqual(1600);
});
