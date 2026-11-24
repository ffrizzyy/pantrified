/**
 * Mobile Safari pass over the built site, using Playwright's WebKit and an
 * iPhone 13 profile. Catches what Chromium emulation misses: the real visible
 * viewport height, safe-area padding and WebKit-only rendering.
 *
 * Run from `app/` with the static export served:
 *   npx playwright install webkit      # once
 *   $env:BASE_URL='http://127.0.0.1:4174/'; node scripts/mobile-safari.mjs
 */
import { webkit, devices } from "@playwright/test";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:4174/";
const browser = await webkit.launch();
const page = await browser.newPage({ ...devices["iPhone 13"] });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

const results = [];
const ok = (name, pass, detail = "") => results.push(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);

async function overflow(tag) {
  const m = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    inner: window.innerWidth,
  }));
  ok(`no horizontal overflow (${tag})`, m.scroll <= m.inner, `${m.scroll}/${m.inner}`);
}

await page.goto(BASE, { waitUntil: "networkidle" });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "networkidle" });
if (await page.locator(".consent-bar").isVisible()) {
  await page.getByRole("button", { name: "Nanti saja" }).click();
  await page.waitForTimeout(200);
}

const highlight = await page.evaluate(async () => {
  const links = [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href);
  for (const href of links) {
    const text = await (await fetch(href)).text();
    const hit = text.match(/-webkit-tap-highlight-color:\s*([^;}]+)/);
    if (hit) return hit[1];
  }
  return "";
});
ok("tap highlight suppressed", highlight === "transparent", highlight || "missing from CSS");

const inset = await page.evaluate(() => {
  document.documentElement.style.setProperty("--safe-top", "47px");
  const el = document.querySelector(".screen-inner");
  return getComputedStyle(el).paddingTop;
});
ok("safe-area top is honoured", inset === "65px", inset);
await page.screenshot({ path: "shots/_wk-notch.png" });
await page.evaluate(() => document.documentElement.style.removeProperty("--safe-top"));

await overflow("home");
await page.locator(".sample-card").first().click();
await page.waitForTimeout(300);
await overflow("review");

const cta = await page.evaluate(() => {
  const el = document.querySelector(".sticky-cta");
  const r = el.getBoundingClientRect();
  return { bottom: Math.round(r.bottom), vh: window.innerHeight };
});
ok("sticky cta sits on the viewport edge", cta.bottom === cta.vh, `${cta.bottom}/${cta.vh}`);

await page.getByRole("button", { name: /lanjut atur budget/i }).click();
await page.waitForTimeout(300);
await overflow("constraints");
await page.getByRole("button", { name: /Buat 3 menu/i }).click();
await page.waitForTimeout(500);
await overflow("plans");
await page.screenshot({ path: "shots/_wk-plans.png" });

await page.locator(".plan-card").nth(1).locator(".plan-foot .btn").click();
await page.waitForTimeout(400);
await overflow("detail");
const note = await page.locator(".detail-body .fine").first().innerText();
ok("price note trimmed", note === "Estimasi 2 porsi.", note);
const backTop = await page.evaluate(() => {
  document.documentElement.style.setProperty("--safe-top", "47px");
  const top = Math.round(document.querySelector(".detail .icon-btn.on-photo").getBoundingClientRect().top);
  document.documentElement.style.removeProperty("--safe-top");
  return top;
});
ok("detail back button clears the notch", backTop >= 61, `${backTop}px`);

await page.getByRole("button", { name: /Belanja/ }).click();
await page.waitForTimeout(400);
await overflow("grocery");

await page.locator(".tabbar .tab", { hasText: "Akun" }).click();
await page.waitForTimeout(250);
await overflow("settings");
await page.getByRole("button", { name: "Gelap" }).click();
await page.waitForTimeout(300);
const darkBg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
ok("dark theme applies", darkBg === "#121a16", darkBg);
await page.screenshot({ path: "shots/_wk-dark-settings.png" });

ok("no console errors", errors.length === 0, errors.join(" | "));
console.log(results.join("\n"));
await browser.close();
