import { chromium } from "@playwright/test";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:4173/";
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  permissions: ["clipboard-read", "clipboard-write"],
});
const page = await context.newPage();
const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(`${m.text()} @ ${m.location().url}`);
});
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

const check = (label, ok, extra = "") =>
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${extra ? ` — ${extra}` : ""}`);

await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(400);

// first-run consent
const consentVisible = await page.locator(".consent-bar").isVisible();
check("consent prompt appears on first visit", consentVisible);
await page.getByRole("button", { name: "Nanti saja" }).click();
await page.waitForTimeout(300);
check("consent prompt dismissed", !(await page.locator(".consent-bar").isVisible()));
const consentStored = await page.evaluate(() => {
  const raw = localStorage.getItem("pantrified.v1");
  return raw ? JSON.parse(raw).profile.consentDecided : null;
});
check("consent choice persists", consentStored === true, String(consentStored));

// skip link (fresh load so tab order starts at the top of the document)
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(300);
await page.keyboard.press("Tab");
await page.waitForTimeout(250);
await page
  .waitForFunction(() => (document.querySelector(".skip-link")?.getBoundingClientRect().top ?? -1) >= 0, { timeout: 2000 })
  .catch(() => {});
const skipLink = await page.evaluate(() => {
  const el = document.querySelector(".skip-link");
  const box = el?.getBoundingClientRect();
  return {
    focused: document.activeElement === el,
    top: Math.round(box?.top ?? -999),
    label: el?.textContent?.trim() ?? "",
  };
});
check("skip link is the first tab stop", skipLink.focused && skipLink.top >= 0, `${skipLink.label} @${skipLink.top}px`);
await page.keyboard.press("Enter");
await page.waitForTimeout(250);
const skippedTo = await page.evaluate(() => document.activeElement?.id ?? "");
check("skip link focuses main", skippedTo === "main", skippedTo || "nothing");

// legal pages
const legal = await context.newPage();
const legalErrors = [];
legal.on("pageerror", (e) => legalErrors.push(e.message));
const privacyRes = await legal.goto(`${BASE}privasi/`, { waitUntil: "networkidle" });
const privacyTitle = await legal.locator(".legal-title").textContent();
check("privacy page loads", privacyRes?.status() === 200 && privacyTitle === "Kebijakan privasi", privacyTitle ?? "");
const privacySections = await legal.locator(".legal-body section").count();
check("privacy page has sections", privacySections >= 6, `${privacySections} sections`);
check("legal eyebrow is visible", await legal.locator(".legal-eyebrow").isVisible());
await legal.getByRole("button", { name: "EN" }).click();
await legal.waitForTimeout(200);
check("legal page switches language", (await legal.locator(".legal-title").textContent()) === "Privacy policy");
await legal.getByRole("button", { name: "ID" }).click();
await legal.waitForTimeout(200);

await context.setOffline(true);
await legal.reload({ waitUntil: "domcontentloaded" });
await legal.waitForTimeout(300);
const offlineLegal = await legal.locator(".legal-title").textContent().catch(() => null);
check("legal page works offline after a visit", offlineLegal === "Kebijakan privasi", String(offlineLegal));
await context.setOffline(false);

for (const [path, title] of [
  ["syarat/", "Syarat layanan"],
  ["cookie/", "Kebijakan cookie"],
]) {
  await legal.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  const text = await legal.locator(".legal-title").textContent();
  check(`${path} page loads`, text === title, text ?? "");
}
check("legal pages have no page errors", legalErrors.length === 0, legalErrors.join("; "));
await legal.close();

// manifest + icons
const manifestHref = await page.getAttribute('link[rel="manifest"]', "href");
const manifest = await page.evaluate(async (href) => (await fetch(href)).json(), manifestHref);
check("manifest linked", Boolean(manifestHref), manifestHref);
check("manifest name", manifest.name === "Pantrified", manifest.name);
check("manifest display standalone", manifest.display === "standalone");
const iconStatuses = await page.evaluate(async (icons) => {
  const out = [];
  for (const icon of icons) {
    const res = await fetch(icon.src);
    out.push(`${icon.src}:${res.status}`);
  }
  return out;
}, manifest.icons);
check("manifest icons reachable", iconStatuses.every((s) => s.endsWith(":200")), iconStatuses.join(", "));

// service worker
const swReady = await page.evaluate(async () => {
  if (!("serviceWorker" in navigator)) return "unsupported";
  const reg = await navigator.serviceWorker.ready;
  return reg.active ? "active" : "pending";
});
check("service worker active", swReady === "active", swReady);

// offline reload
await context.setOffline(true);
await page.reload({ waitUntil: "domcontentloaded" });
const offlineTitle = await page.locator(".wordmark").textContent().catch(() => null);
check("offline reload renders shell", offlineTitle === "Pantrified", String(offlineTitle));
await context.setOffline(false);

// upload path
const buffer = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);
await page.reload({ waitUntil: "networkidle" });
await page.getByRole("button", { name: /Foto kulkas/ }).click();
await page.locator('input[type="file"]').setInputFiles({
  name: "kulkas.png",
  mimeType: "image/png",
  buffer,
});
await page.waitForTimeout(500);
const reviewTitle = await page.locator(".screen-title").textContent();
check("upload opens review", reviewTitle === "Cek bahan", String(reviewTitle));
const itemCount = await page.locator(".item-row").count();
check("detector returns items", itemCount > 0, `${itemCount} items`);
const label = await page.locator(".screen-sub strong").textContent();
check("upload label is file name", label === "kulkas.png", String(label));

// edit, toggle, add
await page.locator(".item-row").first().locator(".stepper button").last().click();
await page.locator(".item-row").nth(1).locator(".check").click();
const offCount = await page.locator(".item-row.is-off").count();
check("toggle excludes item", offCount === 1, `${offCount} off`);
await page.getByRole("button", { name: /Tambah bahan/ }).click();
await page.waitForTimeout(300);
await page.locator(".add-row").first().click();
await page.waitForTimeout(300);
const afterAdd = await page.locator(".item-row").count();
check("add ingredient works", afterAdd === itemCount + 1, `${afterAdd} items`);

await page.getByRole("button", { name: /Tambah bahan/ }).click();
await page.waitForTimeout(300);
await page.getByRole("searchbox").fill("chayote");
await page.waitForTimeout(200);
const aliasLabel = await page.locator(".add-row .add-name strong").first().textContent();
check("alias search finds labu siam", aliasLabel === "Labu siam", String(aliasLabel));
await page.keyboard.press("Escape");
await page.waitForTimeout(200);

// equipment sheet
await page.getByRole("button", { name: /lanjut atur budget/i }).click();
await page.waitForTimeout(300);
await page.getByRole("button", { name: /Alat masak/ }).click();
await page.waitForTimeout(300);
const sheetTitle = await page.locator(".sheet h2").textContent();
check("equipment sheet opens", sheetTitle === "Alat masak", String(sheetTitle));
const sheetFocused = await page.evaluate(() => document.activeElement?.closest(".sheet") !== null);
check("sheet takes focus on open", sheetFocused);
await page.keyboard.press("Shift+Tab");
await page.waitForTimeout(100);
const sheetTrapped = await page.evaluate(() => document.activeElement?.closest(".sheet") !== null);
check("sheet keeps tab focus inside", sheetTrapped);
await page.locator(".chip-grid .chip", { hasText: "oven" }).click();
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
const sheetOpener = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
check("focus returns to the sheet opener", sheetOpener.includes("Alat masak"), sheetOpener);

// budget formatting
const budget = page.locator("#budget");
await budget.fill("");
await budget.type("45000");
const budgetValue = await budget.inputValue();
check("budget formats with dots", budgetValue === "45.000", budgetValue);

// generate plans
await page.getByRole("button", { name: /Buat 3 menu/ }).click();
await page.waitForTimeout(500);
const plans = await page.locator(".plan-card").count();
check("three plans", plans === 3, `${plans} plans`);
const zeroMissing = await page.locator(".plan-card .pill", { hasText: "Kurang 0 bahan" }).count();
check("no empty 'kurang 0 bahan' pill", zeroMissing === 0, `${zeroMissing} found`);

// detail + steps
await page.locator(".plan-card").nth(1).locator(".plan-foot .btn").click();
await page.waitForTimeout(400);
await page.getByRole("tab", { name: "Cara masak" }).click();
const steps = await page.locator(".method li").count();
check("steps render", steps > 0, `${steps} steps`);
const priceNote = await page.locator(".detail-body .fine").count();
check("price note hidden on steps tab", priceNote === 0, `${priceNote} notes`);

// grocery + clipboard + csv
await page.getByRole("button", { name: /Belanja/ }).click();
await page.waitForTimeout(400);
await page.getByRole("button", { name: "Salin" }).click();
await page.waitForTimeout(500);
const clip = await page.evaluate(() => navigator.clipboard.readText());
check("clipboard has list", clip.includes("Daftar Belanja Pantrified"), `${clip.split("\n").length} lines`);

const download = page.waitForEvent("download");
await page.getByRole("button", { name: /Unduh CSV/ }).click();
const file = await download;
const csv = await (await file.createReadStream()).toArray();
check("csv download", file.suggestedFilename().endsWith(".csv"), file.suggestedFilename());
check("csv has header", Buffer.concat(csv).toString().startsWith('"bahan"'), "");

// persistence
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(400);
const resume = await page.locator(".hero .btn-ghost").count();
check("session resumes after reload", resume === 1, `${resume} resume button`);

// clear data
await page.locator(".tabbar .tab", { hasText: "Akun" }).click();
await page.waitForTimeout(300);
const legalLinks = await page.locator(".legal-links a").count();
check("settings links legal pages", legalLinks === 3, `${legalLinks} links`);
page.once("dialog", (d) => d.accept());
await page.getByRole("button", { name: /Hapus semua data/ }).click();
await page.waitForTimeout(400);
const cleared = await page.locator(".wordmark").count();
check("clear data returns home", cleared === 1);
const consentReturned = await page.locator(".consent-bar").isVisible();
check("consent returns after delete", consentReturned);
if (consentReturned) await page.getByRole("button", { name: "Nanti saja" }).click();

// low-confidence review state
await page.locator(".sample-card").first().click();
await page.waitForTimeout(400);
const checkRows = await page.locator(".item-row.is-check").count();
check("uncertain items are flagged", checkRows === 2, `${checkRows} flagged`);
const reviewSub = await page.locator(".screen-sub").textContent();
check("review counts items to check", /2 bahan perlu dicek/.test(reviewSub ?? ""), reviewSub ?? "");
const checkGlyph = await page.locator(".item-row.is-check .check").first().textContent();
check("uncertain item shows a question mark", checkGlyph?.trim() === "?", String(checkGlyph));

// ---------------------------------------------------------------- desktop
const deskContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const desk = await deskContext.newPage();
desk.on("console", (m) => {
  if (m.type() === "error") errors.push(`desktop: ${m.text()}`);
});
desk.on("pageerror", (e) => errors.push(`desktop pageerror: ${e.message}`));

await desk.goto(BASE, { waitUntil: "networkidle" });
await desk.waitForTimeout(500);
if (await desk.locator(".consent-bar").isVisible()) {
  await desk.getByRole("button", { name: "Nanti saja" }).click();
  await desk.waitForTimeout(200);
}

check("desktop sidebar visible", await desk.locator(".sidebar").isVisible());
check("desktop tab bar hidden", !(await desk.locator(".tabbar").isVisible()));
const sampleTiles = await desk.locator(".sample-card").count();
check("sample strip shows three fridges", sampleTiles === 3, `${sampleTiles} tiles`);
const howSteps = await desk.locator(".home-how .steps-list li").count();
check("how it works shows three steps", howSteps === 3, `${howSteps} steps`);
const scene = await desk.locator(".hero-scene canvas").boundingBox();
check("desktop 3d scene renders", Boolean(scene && scene.width > 200 && scene.height > 200), scene ? `${Math.round(scene.width)}x${Math.round(scene.height)}` : "none");

await desk.locator(".sample-card").first().click();
await desk.waitForTimeout(400);
await desk.getByRole("button", { name: /lanjut atur budget/i }).click();
await desk.waitForTimeout(300);
await desk.getByRole("button", { name: /Buat 3 menu/ }).click();
await desk.waitForTimeout(600);
check("desktop plans grid", (await desk.locator(".plan-card").count()) === 3);

await desk.locator(".plan-card").first().locator(".plan-foot .btn").click();
await desk.waitForTimeout(400);
check("desktop detail hero visible", await desk.locator(".detail-hero").isVisible());
await desk.locator(".sticky-cta .btn").click();
await desk.waitForTimeout(400);
await desk.getByRole("button", { name: /Kartu belanja/ }).click();
await desk.waitForTimeout(1400);

check("desktop share dialog opens", await desk.locator(".share-dialog").isVisible());
await desk.keyboard.press("Shift+Tab");
await desk.waitForTimeout(150);
const shareTrapped = await desk.evaluate(() => document.activeElement?.closest(".share-dialog") !== null);
check("share dialog keeps tab focus inside", shareTrapped);
const shareCanvas = await desk.locator(".share-canvas").evaluate((el) => ({ w: el.width, h: el.height }));
check("share card is 1080x1350", shareCanvas.w === 1080 && shareCanvas.h === 1350, `${shareCanvas.w}x${shareCanvas.h}`);

const pngDownload = desk.waitForEvent("download");
await desk.getByRole("button", { name: /Unduh PNG/ }).click();
const png = await pngDownload;
check("share card downloads", png.suggestedFilename().endsWith(".png"), png.suggestedFilename());

await desk.keyboard.press("Escape");
await desk.waitForTimeout(300);
check("escape closes share dialog", (await desk.locator(".share-dialog").count()) === 0);
const shareOpener = await desk.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
check("share dialog returns focus", shareOpener.includes("Kartu belanja"), shareOpener || "nothing");

await deskContext.close();

console.log("console errors:", errors.length ? errors : "none");
await browser.close();

