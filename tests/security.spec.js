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

test("AES-256 encryption is revision 6; wrong passwords fail and unlock retains text", async ({ page }) => {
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
  await expect(page.locator(".tool-result-file")).toContainText("AES-256 (V=5, R=6)");
  await expect(page.locator(".tool-result-file")).toContainText("Metadata encrypted");
  await expect(page.locator(".tool-result-file")).toContainText("SHA-256");

  await page.locator("#primaryFileInput").setInputFiles({
    name: "sample_locked.pdf",
    mimeType: "application/pdf",
    buffer: locked,
  });
  await expect(page.locator("#pvaultActionBtn")).toContainText("Unlock");
  await page.locator("#vaultPassInput").fill("wrong-password");
  await page.locator("#pvaultActionBtn").click();
  await expect(page.locator("#actionStatus")).toContainText("Incorrect PDF password");

  await page.locator("#vaultPassInput").fill(password);
  const unlocked = await downloadAfterConfirm(page, "#pvaultActionBtn");
  const extracted = await page.evaluate(async (values) => {
    const pdfjs = await import("/vendor/pdf.min.mjs");
    const doc = await pdfjs.getDocument({ data: new Uint8Array(values) }).promise;
    const page = await doc.getPage(1);
    const result = await page.getTextContent();
    await doc.destroy();
    return result.items.map((item) => item.str).join(" ");
  }, Array.from(unlocked));
  expect(extracted).toContain("Selectable text survives unlock");
});

test("redaction output is raster-only and contains no extractable text", async ({ page }) => {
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
  await page.mouse.move(bounds.x + bounds.width * 0.1, bounds.y + bounds.height * 0.06);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width * 0.58, bounds.y + bounds.height * 0.16);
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
  expect(redacted.toString("latin1")).not.toContain("TOP SECRET REDACTION CHECK");
  const extracted = await page.evaluate(async (values) => {
    const pdfjs = await import("/vendor/pdf.min.mjs");
    const doc = await pdfjs.getDocument({ data: new Uint8Array(values) }).promise;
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

test("target-KB PDF compression executes the five-step search and meets its limit", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("/");
  await openTool(page, "compress");
  await page.locator("#primaryFileInput").setInputFiles({
    name: "compress-me.pdf",
    mimeType: "application/pdf",
    buffer: await createPdf(page, "Compression quality search"),
  });
  await expect(page.locator("#runCompressBtn")).toBeEnabled();
  await page.locator("#runCompressBtn").click();
  await expect
    .poll(async () => pageErrors.length > 0 || page.locator("#saveRenameModal").isVisible())
    .toBe(true);
  expect(pageErrors).toEqual([]);
  await expect(page.locator("#saveRenameModal")).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#saveRenameConfirm").click();
  const download = await downloadPromise;
  const compressed = await fs.readFile(await download.path());
  expect(compressed.length).toBeLessThanOrEqual(200 * 1024);
  await expect(page.locator(".tool-result-file")).toContainText("5 search steps");
});

test("offline PWA loads, runs QPDF encryption, and reports no CSP violations", async ({ context, page }) => {
  const cspViolations = [];
  const failedRequests = [];
  page.on("console", (message) => {
    if (/content security policy|violat(?:es|ion)/i.test(message.text())) cspViolations.push(message.text());
  });
  page.on("requestfailed", (request) => failedRequests.push(`${request.url()}: ${request.failure()?.errorText}`));

  await page.goto("/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".nav-pill[data-tool='integrity']")).toBeVisible();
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
  await page.mouse.move(bounds.x + bounds.width * 0.1, bounds.y + bounds.height * 0.06);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width * 0.58, bounds.y + bounds.height * 0.16);
  await page.mouse.up();
  const redacted = await downloadAfterConfirm(page, "#exportRedactBtn");
  expect(redacted.toString("latin1")).not.toContain("Offline worker redaction");
  expect(cspViolations).toEqual([]);
  expect(failedRequests).toEqual([]);
  await context.setOffline(false);
});

test("home and modal workflows pass WCAG 2.1 AA automated checks", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const homeResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(homeResults.violations).toEqual([]);

  await page.evaluate(() => localStorage.setItem("pannavicweb_theme", "dark"));
  await page.reload();
  await expect
    .poll(() => page.locator("body").evaluate((body) => getComputedStyle(body).color))
    .toBe("rgb(239, 244, 252)");
  await expect(page.locator("#offlineStatusText")).toHaveCSS(
    "color",
    "rgb(167, 181, 202)",
  );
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
  expect(await page.evaluate(() => document.activeElement.id)).toBe("saveRenameConfirm");
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => document.activeElement.id)).toBe("saveRenameInput");
  const modalResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(modalResults.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(page.locator("#saveRenameModal")).toBeHidden();
  await openTool(page, "organize");
  const secondPdf = await createPdf(page, "Second page");
  await page.locator("#primaryFileInput").setInputFiles([
    { name: "first.pdf", mimeType: "application/pdf", buffer: await createPdf(page, "First page") },
    { name: "second.pdf", mimeType: "application/pdf", buffer: secondPdf },
  ]);
  await expect(page.locator(".page-card")).toHaveCount(2);
  const firstLabel = await page.locator(".page-card img").nth(0).getAttribute("alt");
  const secondLabel = await page.locator(".page-card img").nth(1).getAttribute("alt");
  await page.getByRole("button", { name: "Move page 2 earlier" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".page-card img").nth(0)).toHaveAttribute("alt", secondLabel);
  await expect(page.locator(".page-card img").nth(1)).toHaveAttribute("alt", firstLabel);
  const mergeA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(mergeA11y.violations).toEqual([]);
});

test("tool workspace fits mobile and tablet widths and follows system theme", async ({ page }) => {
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
  await page.locator('[data-theme-choice="light"]').click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
  await page.locator("#themeMenuBtn").click();
  await page.locator('[data-theme-choice="system"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect
    .poll(() => page.evaluate(() => document.documentElement.hasAttribute("data-theme")))
    .toBe(false);
});

test("mobile reader uses a low-memory profile and downsizes image previews", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "maxTouchPoints", { configurable: true, value: 5 });
    Object.defineProperty(navigator, "deviceMemory", { configurable: true, value: 8 });
    Object.defineProperty(navigator, "hardwareConcurrency", { configurable: true, value: 8 });
    Object.defineProperty(window, "devicePixelRatio", { configurable: true, value: 3 });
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
  expect(canvasDimensions.width * canvasDimensions.height).toBeLessThanOrEqual(4_000_000);
  expect(canvasDimensions.width).toBeLessThanOrEqual(canvasDimensions.cssWidth + 1);

  const largeImage = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 3000;
    canvas.height = 2000;
    canvas.getContext("2d").fillRect(0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg"));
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
