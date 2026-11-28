import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:4173/";
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const errors = [];
let failed = 0;

const browser = await chromium.launch();

async function audit(target, label) {
  const result = await new AxeBuilder({ page: target }).withTags(TAGS).analyze();
  const blocking = result.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
  const ok = blocking.length === 0;
  if (!ok) failed += blocking.length;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${label} — ${result.violations.length} violation(s), ${blocking.length} critical/serious`,
  );
  for (const v of blocking) {
    console.log(`      ${v.impact}  ${v.id}  (${v.nodes.length} node${v.nodes.length === 1 ? "" : "s"})  ${v.help}`);
    for (const node of v.nodes.slice(0, 3)) {
      const summary = node.failureSummary?.split("\n").filter(Boolean).slice(1).join(" ") ?? "";
      console.log(`        ${node.target.join(" ")}${summary ? ` :: ${summary}` : ""}`);
    }
  }
}

const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();
page.on("console", (m) => {
  if (m.type() === "error") errors.push(`${m.text()} @ ${m.location().url}`);
});
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
if (await page.locator(".consent-bar").isVisible()) {
  await page.getByRole("button", { name: "Nanti saja" }).click();
  await page.waitForTimeout(250);
}

await audit(page, "home light");

await page.locator(".sample-card").first().click();
await page.waitForTimeout(450);
await audit(page, "review");

await page.getByRole("button", { name: /lanjut atur budget/i }).click();
await page.waitForTimeout(350);
await page.getByRole("button", { name: /Alat masak/ }).click();
await page.waitForTimeout(350);
await audit(page, "equipment sheet");
await page.keyboard.press("Escape");
await page.waitForTimeout(250);

await page.locator("#budget").fill("");
await page.locator("#budget").type("45000");
await page.getByRole("button", { name: /Buat 3 menu/ }).click();
await page.waitForTimeout(700);
await audit(page, "plans");

await page.locator(".plan-card").nth(1).locator(".plan-foot .btn").click();
await page.waitForTimeout(500);
await audit(page, "plan detail");

await page.locator(".icon-btn.on-photo").click();
await page.waitForTimeout(400);
await page.locator(".tabbar .tab", { hasText: "Belanja" }).click();
await page.waitForTimeout(400);
await audit(page, "grocery");

await page.getByRole("button", { name: /Kartu belanja/ }).click();
await page.waitForTimeout(400);
await audit(page, "share dialog");
await page.keyboard.press("Escape");
await page.waitForTimeout(300);

await page.locator(".tabbar .tab", { hasText: "Akun" }).click();
await page.waitForTimeout(400);
await audit(page, "settings light");

await page.getByRole("button", { name: "Gelap" }).click();
await page.waitForTimeout(350);
await audit(page, "settings dark");

await page.getByRole("button", { name: "English" }).click();
await page.waitForTimeout(350);
await audit(page, "settings English dark");

await page.getByRole("button", { name: "Light" }).click();
await page.waitForTimeout(350);
await audit(page, "settings English light");

await page.locator(".legal-links a").first().click();
await page.waitForTimeout(600);
await audit(page, "privacy page");

await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
await audit(page, "home English light");

// desktop shell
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
  await desk.waitForTimeout(250);
}
await audit(desk, "desktop home");

await browser.close();

if (errors.length) {
  console.log(`\n${errors.length} console/page error(s):`);
  for (const e of errors) console.log(`  ${e}`);
}

const passed = failed === 0 && errors.length === 0;
console.log(passed ? "\nAccessibility gate passed." : "\nAccessibility gate failed.");
process.exit(passed ? 0 : 1);
