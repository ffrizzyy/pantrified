# Pantrified

**A fridge photo in, three budget-fit Indonesian meal plans out — plus a shopping list for only what is actually missing.**

Pantrified is a mobile-first PWA for students and young professionals who open the fridge, feel stuck, and end up ordering delivery. It reads the ingredients you already have, fits three meals to a daily budget in rupiah, and costs only the top-up shop. It ships in Indonesian and English, with light and dark themes.

**Live demo:** <https://ffrizzyy.github.io/pantrified/> — installable, offline-capable, no account.

[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PWA](https://img.shields.io/badge/PWA-offline--ready-5a0fc8)](https://web.dev/progressive-web-apps)
[![Deploy](https://github.com/ffrizzyy/pantrified/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ffrizzyy/pantrified/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-2f6b4f)](LICENSE)

![Pantrified desktop home screen](docs/screenshots/desktop-home.png)

## The problem

Deciding what to eat is a small decision made several times a day, and it is expensive in both time and money. Recipe apps assume an empty pantry and a Western supermarket. Delivery apps are fast but costly. Nothing starts from *what is already in the fridge*, *what the day's budget is*, and *what the smallest possible top-up shop looks like*.

Pantrified does exactly that, in Indonesian or English, with Jakarta price data.

## How it works

1. **Snap the fridge.** Take a photo or pick one, then review the detected ingredients. Quantities are editable, uncertain items are flagged for a human check, and anything wrong can be removed.
2. **Set the constraint.** Daily budget in IDR, meals per day, calories, diet, maximum cook time, and the equipment you actually own.
3. **Pick a plan.** Three ranked recipes with cost per portion, calories, cook time, pantry utilisation, and the missing-ingredient count.
4. **Shop the gap.** The grocery list contains only what is missing, rounded to real pack sizes, with a total and the price date. Copy it to WhatsApp, download CSV, or export a share card.

## Screens

| Mobile | | | |
| :---: | :---: | :---: | :---: |
| [<img src="docs/screenshots/mobile-home.png" width="200" alt="Home screen" />](docs/screenshots/mobile-home.png) | [<img src="docs/screenshots/mobile-review.png" width="200" alt="Ingredient review with flagged items" />](docs/screenshots/mobile-review.png) | [<img src="docs/screenshots/mobile-plans.png" width="200" alt="Three meal plans" />](docs/screenshots/mobile-plans.png) | [<img src="docs/screenshots/mobile-grocery.png" width="200" alt="Grocery list" />](docs/screenshots/mobile-grocery.png) |
| Home | Review | Plans | Grocery |

| Desktop | |
| :---: | :---: |
| [<img src="docs/screenshots/desktop-plans.png" width="420" alt="Desktop plans" />](docs/screenshots/desktop-plans.png) | [<img src="docs/screenshots/desktop-grocery.png" width="420" alt="Desktop grocery list" />](docs/screenshots/desktop-grocery.png) |
| Plans | Grocery |

| Appearance & language | |
| :---: | :---: |
| [<img src="docs/screenshots/mobile-settings.png" width="200" alt="Appearance and language controls in Settings" />](docs/screenshots/mobile-settings.png) | [<img src="docs/screenshots/mobile-dark-en.png" width="200" alt="Dark mode with the English interface" />](docs/screenshots/mobile-dark-en.png) |
| Theme and language controls | Dark mode, English UI |

| Consent & policies | |
| :---: | :---: |
| [<img src="docs/screenshots/mobile-consent.png" width="200" alt="First-run consent bar on the home screen" />](docs/screenshots/mobile-consent.png) | [<img src="docs/screenshots/mobile-privacy.png" width="200" alt="Privacy policy page in Indonesian" />](docs/screenshots/mobile-privacy.png) |
| Analytics off until you allow it | Privacy, terms, and cookies in-app |

## Highlights

- **Budget as a hard constraint.** The planner scores recipes on pantry fit, cost, calories, diet, cook time, and equipment, then shows the three best options. Pack rounding and missing-only costing keep the total honest.
- **Human in the loop.** The detector never silently decides. Low-confidence rows get an amber `?`, a "perlu dicek" tag, and a count in the header.
- **Light and dark, Indonesian or English.** Light mode is the default for everyone. Both preferences live in Settings and persist on the device; the English interface translates UI copy only, while recipe and ingredient names stay Indonesian.
- **Local-first and offline-ready.** No account, no backend, no upload. State lives in `localStorage`; the service worker keeps the shell usable offline.
- **Consent before anything is recorded.** Activity history is off until the user allows it in a first-run prompt or Settings, and the toggle says plainly that events stay on the device. Privacy, terms, and cookie pages ship in both languages at `/privasi/`, `/syarat/`, and `/cookie/`.
- **Designed for Indonesian kitchens.** Indonesian copy, rupiah formatting, local dishes and ingredients, and a calm market visual language: warm bone paper, deep sea green, tomato, and saffron in light mode; deep forest, sea-glass green, and coral in dark mode, Newsreader headings, Manrope UI.
- **Two real layouts.** A 390px-first mobile flow with a tab bar and sticky CTAs, and a desktop shell from 1024px with a sidebar, rails, a three.js pantry still-life, and a two- or three-column plan grid.
- **Finishing touches that ship.** The app icon doubles as the in-page logo, a 1200×630 link-preview card carries the same palette into shared links, sample fridges use emoji cards, and exports cover WhatsApp text, CSV, a 1080×1350 fabric.js share card, analytics consent, data export, and delete-everything.

## Knowledge base

The app ships with its own Indonesian food data, not a scraped recipe dump:

- **150 ingredients**: the 50 frozen detector classes plus 100 pantry extras, each with Indonesian names, search aliases (`tempeh`, `chayote`, `scallion`), categories, allergens, and kcal per 100 g.
- **150 recipes** across vegetables, eggs, tempe, tofu, chicken, fish, beef, rice, noodles, and breakfast, each with servings, cook time, equipment, diet tags, steps, and nutrition. Every detector class appears in at least 8 recipes.
- **150 dated Jakarta price rows** with pack sizes, so the grocery list rounds to what a shop actually sells.
- **A validator** that runs before every production build: unique IDs and titles, valid units and equipment, real quantities, known ingredients, price math, dated prices, and ingredient coverage.

```bash
npm run validate:data
```

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, static export (`output: "export"`) |
| UI | React 19, TypeScript 7, hand-written CSS with design tokens for light and dark themes (no Tailwind) |
| Motion | CSS transitions on transform/opacity, `prefers-reduced-motion` guards |
| 3D hero | three.js, desktop only, lazy-loaded, pauses offscreen |
| Share card | fabric.js, drawn locally at 1080×1350 and exported as PNG |
| Persistence | `localStorage` (`pantrified.v1`, plus theme and locale keys), service worker, web app manifest |
| Hosting | GitHub Pages via GitHub Actions, built with `/pantrified` base path |
| QA | Data validator before every build, 56 Playwright flow/offline/PWA/consent checks, an axe-core WCAG 2.1 A/AA audit with zero critical issues, a WebKit iPhone pass, responsive audit at 320–1200px |

There are no runtime environment variables, API keys, or servers. Any static host works; installability needs HTTPS or `localhost`.

## Run it

```bash
git clone https://github.com/ffrizzyy/pantrified.git
cd pantrified/app
npm install
npm run dev
```

Open <http://localhost:3000> and use the device toolbar at a phone width. The desktop layout starts at 1024px.

Production build:

```bash
npm run build          # writes app/out/
npm run preview        # serves out/ at http://127.0.0.1:4173/
```

## Checks

```bash
cd app
npm run validate:data  # ingredients, prices, recipes: IDs, units, price math, coverage
npm run check          # 56 Playwright checks: PWA, offline, upload, alias search, plans, CSV, share card, consent, legal pages, desktop
npm run a11y           # axe-core WCAG 2.1 A/AA audit on every screen, theme and locale; fails on critical or serious
npm run shots          # mobile screenshots of every screen, fails on console errors
node scripts/shot-desktop.mjs   # desktop flow incl. 3D hero and share card
npm run responsive     # 320/360/768/1024/1200 audit: overflow, labels, tap targets
npm run safari         # iPhone 13 WebKit pass: safe-area, viewport height, tap targets
```

All scripts accept `BASE_URL` (default `http://127.0.0.1:4173/`). Run them one at a time; the bundled Python preview server is single-threaded.

## Deploy

Every push to `main` runs `.github/workflows/deploy-pages.yml`: install, validate the data, build the static export with `NEXT_PUBLIC_BASE_PATH=/pantrified`, and publish `app/out` to GitHub Pages. Pull requests and local builds stay at the root path.

To reproduce the Pages build locally:

```bash
cd app
NEXT_PUBLIC_BASE_PATH=/pantrified npm run build
```

The app, manifest, and service worker all derive their URLs from that one value, so the same export works at a domain root or a subpath. The service worker scope and offline shell follow the deployment path instead of assuming `/`.

## Project layout

```
Pantrified/
  app/                  Next.js PWA (see app/README.md for the full map)
    app/                layout, page, legal routes (/privasi, /syarat, /cookie),
                        global styles and design tokens
    components/         shell, screens, consent bar, legal page, share card, icons,
                        illustrations, three.js scene
    lib/                copy (ID/EN dictionaries), legal text, ui provider, types,
                        recipe data, ingredient search, detector, planner, storage
    public/             manifest, service worker, icons
    scripts/            Playwright QA and screenshot scripts
  .github/workflows/    GitHub Pages build and deploy
  docs/screenshots/     README images
  PRD.md                product requirements, design system, architecture, roadmap
  PANTRIFIED_SPEC.md    build spec and phased plan
  RECIPE-DATA-PLAN.md   recipe and price data plan
  VISION-EVALUATION.md  design and product critique
```

## Status and limits

This is a working portfolio MVP, not a launched product.

- **Ingredient detection is simulated.** `lib/detect.ts` hashes the uploaded file and replays a seeded fridge scene. The image never leaves the device. The interface already consumes a `DetectionResult`, so a real model can replace it without touching the rest of the app.
- **The recipe set is complete for M2:** 150 recipes and 150 dated price rows. Prices are a single sample table dated 2026-10-27, not a live feed.
- **Only the 50 detector classes can come from a photo.** The other 100 pantry ingredients are searchable and usable in plans, but the simulated detector never returns them.
- **No accounts, sync, or push notifications.** Data is per device and can be exported or deleted from Settings. Activity history stays off until consent is given, and delete-all returns the consent prompt.
- **English translates the interface, not the recipe content.** Ingredient and dish names remain Indonesian so prices and market data stay consistent.
- **Mobile Safari and Chrome are the targets.** The 3D hero is decorative and desktop-only; the app is fully usable without it.

The roadmap in [PRD.md](PRD.md) covers the real detector (FastAPI + ONNX), a larger Indonesian recipe set, and live price sourcing. Theme and language switching are implemented.

## Documentation

- [PRD.md](PRD.md) — problem, users, scope, design system, architecture, data model, security, testing, deployment, costs, and risks.
- [PANTRIFIED_SPEC.md](PANTRIFIED_SPEC.md) — the phased build spec the app was implemented from.
- [RECIPE-DATA-PLAN.md](RECIPE-DATA-PLAN.md) — how recipe and price data is structured and expanded.
- [VISION-EVALUATION.md](VISION-EVALUATION.md) — an outside-in critique of the product and visual direction.
- [app/README.md](app/README.md) — developer notes, copy rules, and per-screen implementation details.

## License

[MIT](LICENSE) © 2026 ffrizzyy
