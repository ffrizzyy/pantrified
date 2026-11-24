/**
 * Render `public/og.png` (1200x630) for link previews.
 *
 * Run from `app/` after `npm run build`: node scripts/make_og.mjs
 *
 * It reuses the latin woff2 files Next emits, inlined as data URIs, so the card
 * keeps the real Newsreader and Manrope rather than a fallback serif.
 */
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import path from "node:path";

const chunks = path.resolve("out/_next/static/chunks");
const css = readdirSync(chunks)
  .filter((name) => name.endsWith(".css"))
  .map((name) => readFileSync(path.join(chunks, name), "utf8"))
  .join("\n");

const faces = [...css.matchAll(/@font-face\{([^}]*)\}/g)].map((m) => m[1]);

function latinFace(family) {
  const face = faces.find(
    (f) => f.includes(`font-family:${family};`) && /-s\.p\./.test(f),
  );
  if (!face) return "";
  const url = face.match(/url\(([^)]+)\)/)?.[1];
  if (!url) return "";
  const file = path.resolve(chunks, url);
  return `@font-face{font-family:"${family}";font-style:normal;font-weight:100 900;src:url(data:font/woff2;base64,${readFileSync(file).toString("base64")}) format("woff2");}`;
}

const fontCss = `${latinFace("Newsreader")}\n${latinFace("Manrope")}`;

const bowl = `<svg class="bowl" viewBox="0 0 120 90" aria-hidden="true">
  <g fill="none" stroke="#fbf7ee" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M26 52h68a34 34 0 0 1-68 0z"/>
    <path d="M40 38c0-5 4-8 8-8M60 34c0-6 4-9 9-9M80 38c0-5 4-8 8-8"/>
  </g>
</svg>`;

const mark = `<svg class="mark" viewBox="0 0 512 512" aria-hidden="true">
  <rect width="512" height="512" rx="112" fill="#1e5c4f"/>
  <path d="M130 235h252a126 126 0 0 1-252 0z" fill="#fbf7ee"/>
  <rect x="116" y="222" width="280" height="34" rx="17" fill="#fbf7ee"/>
  <circle cx="186" cy="180" r="13" fill="#9fc4b4"/>
  <circle cx="256" cy="160" r="15" fill="#9fc4b4"/>
  <circle cx="326" cy="180" r="13" fill="#9fc4b4"/>
  <circle cx="318" cy="278" r="20" fill="#d2502f"/>
</svg>`;

const html = `<!doctype html>
<meta charset="utf-8">
<style>
  ${fontCss}
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;background:#f7f1e7;color:#1f2a24;
    font-family:Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
  .card{position:relative;display:flex;align-items:center;gap:52px;
    width:1200px;height:630px;padding:0 72px}
  .glow{position:absolute;right:-160px;top:-190px;width:620px;height:620px;border-radius:50%;
    background:radial-gradient(circle, rgba(30,92,79,.1), rgba(30,92,79,0) 68%)}
  .left{position:relative;flex:1;min-width:0}
  .brand{display:flex;align-items:center;gap:14px}
  .mark{width:54px;height:54px}
  .brand span{font-family:Newsreader,Georgia,serif;font-weight:700;font-size:34px;
    letter-spacing:-0.02em;color:#1e5c4f}
  .eyebrow{margin-top:34px;font-size:16px;font-weight:700;letter-spacing:.16em;
    text-transform:uppercase;color:#b23f26}
  h1{margin-top:12px;font-family:Newsreader,Georgia,serif;font-weight:600;font-size:92px;
    line-height:.97;letter-spacing:-0.022em;max-width:640px}
  .sub{margin-top:22px;font-size:25px;font-weight:500;line-height:1.4;color:#5f6b62;max-width:560px}
  .pills{display:flex;gap:10px;margin-top:28px}
  .pills span{padding:9px 18px;border-radius:999px;background:#dde9e2;color:#1e5c4f;
    font-size:17px;font-weight:600;letter-spacing:-0.01em}
  .plan{position:relative;flex:none;width:392px;height:424px;border-radius:30px;padding:30px 32px;
    display:flex;flex-direction:column;color:#fbf7ee;
    background:linear-gradient(158deg,#1e5c4f 0%,#123d34 100%);
    box-shadow:0 28px 56px rgba(15,38,31,.22)}
  .plan-label{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
    color:rgba(251,247,238,.66)}
  .bowl{width:190px;height:143px;margin:26px auto 0;display:block;opacity:.95}
  .plan strong{margin-top:24px;font-family:Newsreader,Georgia,serif;font-weight:600;font-size:37px;
    line-height:1.1;letter-spacing:-0.012em}
  .plan-meta{margin-top:8px;font-size:16px;font-weight:500;color:rgba(251,247,238,.72)}
  .bar{margin-top:auto;height:8px;border-radius:999px;background:rgba(251,247,238,.18);overflow:hidden}
  .bar i{display:block;width:64%;height:100%;border-radius:999px;background:#e7a63c}
</style>
<div class="card">
  <div class="glow"></div>
  <div class="left">
    <div class="brand">${mark}<span>Pantrified</span></div>
    <p class="eyebrow">Demo dapur</p>
    <h1>Masak dari isi kulkas.</h1>
    <p class="sub">Tiga menu dan satu daftar belanja.</p>
    <div class="pills"><span>Sesuai budget</span><span>Tanpa akun</span></div>
  </div>
  <div class="plan">
    <span class="plan-label">Menu hari ini</span>
    ${bowl}
    <strong>Tumis kangkung</strong>
    <span class="plan-meta">Rp 9.000 / porsi · 15 mnt</span>
    <div class="bar"><i></i></div>
  </div>
</div>`;

const file = path.resolve("out/_og.html");
writeFileSync(file, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(`file:///${file.replace(/\\/g, "/")}`, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
rmSync(file);

console.log("og.png written");
