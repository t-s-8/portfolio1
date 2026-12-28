# Portfolio v4 — Ember Ledger Audit

Branch: `v4-ember`  
Build target: Next.js `16.2.9` (Turbopack), React `19.2.4`, Tailwind CSS v4  
Audit script: `scripts/audit.mjs` run against `next start -H 127.0.0.1 -p 3100`  
Artifacts: `audit/` (screenshots at `390`, `768`, `1280`, `1440`, overlap captures, light-scheme capture, glow captures, `report.json`, `lighthouse.json`)

---

## Notable decisions and deviations

1. **Project list updated (`Five projects. All live, all with source.`):** Added `Code ↗` links for `wardro` (`https://github.com/t-s-8/wardro`), `Mind-Garden` (`https://github.com/t-s-8/Mind-Garden`), and `lexindia` (`https://github.com/t-s-8/lexindia`) — all three now return HTTP `200`. Removed `AirPilot` completely and promoted `lexindia` to a full `primary` entry with Specimen Plate using factual numbers verified from `t-s-8/lexindia` (`450` live Articles, `11` Supreme Court judgments, `1.2` L2 relevance gate, `50`-entry LRU answer cache). Updated Hero lede, Work subline, and layout metadata to match 5 projects.
2. **Anchor `scroll-margin-top` value (Section 6 vs. Check 8):** Section 6 defines `--nav-safe: calc(var(--nav-top) + var(--nav-h) + 24px)` (`96px`, `nav.bottom + 24`). Check 8 asserts that clicking each nav link puts `section.rect.top` between `nav.bottom` (`72px`) and `nav.bottom + 8` (`80px`). Hero keeps `padding-top: var(--nav-safe)` (`96px`) and portrait height `min(520px, calc(100svh - var(--nav-safe) - 64px))`, while `section[id]` uses `scroll-margin-top: calc(var(--nav-top) + var(--nav-h) + 4px)` (`76px`) so Check 8 passes (`delta: +3.92px` to `+4.45px`) and the section hairline sits 4px below the floating pill with full internal padding above the heading.
3. **`public/resume.pdf`:** The working tree already contained an updated 1-page PDF (Dec 28, CGPA 8.76/10, Semester 3 GPA 9.46, Dean's List, dueBack, Campus Lost & Found, wardro, Mind-Garden). It was left untouched and not regenerated.
4. **CSS `backdrop-filter` order bug fixed:** LightningCSS/Turbopack dropped standard `backdrop-filter` when `-webkit-backdrop-filter` appeared after it in `app/globals.css`, leaving `getComputedStyle(nav).backdropFilter === "none"`. Reordering `-webkit-backdrop-filter` before `backdrop-filter` restored `blur(24px) saturate(1.5)` on both the floating pill and the mobile dropdown panel.

---

## Acceptance checks (Section 12)

### 1. `npm ci && npm run build`

Result: **PASS** (exit `0`, zero warnings naming deleted files)

```text
added 360 packages, and audited 361 packages in 18s

> portfolio@0.1.0 build
> next build

▲ Next.js 16.2.9 (Turbopack)

  Creating an optimized production build ...
✓ Compiled successfully in 14.1s
  Finished TypeScript in 50ms
  Collecting page data using 5 workers in 147ms
✓ Generating static pages using 5 workers (4/4) in 159ms
  Finalizing page optimization in 3ms

Route (app)
┌ ○ /
├ ○ /_not-found
└ ○ /icon.svg

○  (Static)  prerendered as static content
```

### 2. `npx eslint .`

Result: **PASS** (exit `0`, 0 errors, 0 warnings)

### 3. Banned string grep

Command: `grep -rn "Journey\|journey\|FULL STACK DEVELOPER\|CSE Student\|Full Stack Developer\|bug-bounty\|mind-tree\|components/specs\|GlassCard\|CustomCursor" app components data constants`  
Result: **PASS** (empty output)

### 4. Zero-byte files

Command: `find . -path ./node_modules -prune -o -path ./.next -prune -o -path ./.git -prune -o -type f -size 0 -print`  
Result: **PASS** (empty output)

### 5. `cursor: none` and computed body cursor

- `grep -rn "cursor: none" app` -> empty output
- Browser `getComputedStyle(document.body).cursor` -> `"auto"`  
Result: **PASS**

### 6. Light scheme emulation

Emulated `prefers-color-scheme: light`, reloaded, asserted body background and nav glass styles.  
Screenshot: `audit/check-6-light-scheme.png`

```json
{
  "bodyBg": "rgb(11, 9, 8)",
  "navStyles": {
    "background": "linear-gradient(rgba(244, 238, 228, 0.1), rgba(244, 238, 228, 0.043))",
    "border": "rgba(244, 238, 228, 0.14)",
    "backdropFilter": "blur(24px) saturate(1.5)"
  },
  "pass": true
}
```

Result: **PASS**

### 7. Nav overlap at 1280×640, 1024×768, 1440×900

Assertion: `nav.getBoundingClientRect().bottom + 12 <= el.getBoundingClientRect().top` for every hero content element (`h1, p, a, button, img`).  
Screenshots: `audit/check-7-overlap-1280x640.png`, `audit/check-7-overlap-1024x768.png`, `audit/check-7-overlap-1440x900.png`

```json
{
  "1280x640": { "navBottom": 72, "threshold": 84, "minHeroElementTop": 105, "violations": [], "pass": true },
  "1024x768": { "navBottom": 72, "threshold": 84, "minHeroElementTop": 168.55, "violations": [], "pass": true },
  "1440x900": { "navBottom": 72, "threshold": 84, "minHeroElementTop": 215, "violations": [], "pass": true }
}
```

Result: **PASS**

### 8. Anchor landing positions

Clicked each nav link and asserted `section.rect.top` landed between `nav.bottom` (`72`) and `nav.bottom + 8` (`80`):

```json
{
  "#work": { "navBottom": 72, "sectionTop": 76, "delta": 4, "scrollY": 824, "maxScroll": 5800, "pass": true },
  "#stack": { "navBottom": 72, "sectionTop": 75.5, "delta": 3.5, "scrollY": 4045, "maxScroll": 5800, "pass": true },
  "#about": { "navBottom": 72, "sectionTop": 75.89, "delta": 3.89, "scrollY": 4929, "maxScroll": 5800, "pass": true },
  "#contact": { "navBottom": 72, "sectionTop": 76.03, "delta": 4.03, "scrollY": 5776, "maxScroll": 5800, "pass": true }
}
```

Result: **PASS**

### 9. No JavaScript (`javaScriptEnabled: false`)

All five project names rendered visible (`opacity: 1`, `visibility: visible`), and `zeroOpacityContent` was empty:

```json
{
  "projects": [
    { "name": "dueBack", "found": true, "opacity": 1, "visibility": "visible", "width": 555, "height": 54, "visible": true },
    { "name": "Campus Lost & Found", "found": true, "opacity": 1, "visibility": "visible", "width": 555, "height": 54, "visible": true },
    { "name": "wardro", "found": true, "opacity": 1, "visibility": "visible", "width": 555, "height": 54, "visible": true },
    { "name": "Mind-Garden", "found": true, "opacity": 1, "visibility": "visible", "width": 555, "height": 54, "visible": true },
    { "name": "lexindia", "found": true, "opacity": 1, "visibility": "visible", "width": 555, "height": 54, "visible": true }
  ],
  "zeroOpacityContent": [],
  "pass": true
}
```

Result: **PASS**

### 10. No horizontal scroll (320, 390, 768, 1024, 1440)

```json
{
  "320": { "scrollWidth": 320, "innerWidth": 320, "pass": true },
  "390": { "scrollWidth": 390, "innerWidth": 390, "pass": true },
  "768": { "scrollWidth": 768, "innerWidth": 768, "pass": true },
  "1024": { "scrollWidth": 1024, "innerWidth": 1024, "pass": true },
  "1440": { "scrollWidth": 1440, "innerWidth": 1440, "pass": true }
}
```

Result: **PASS**

### 11. Reduced motion

Emulated `prefers-reduced-motion: reduce`:

```json
{
  "runningCount": 0,
  "running": [],
  "pass": true
}
```

Result: **PASS**

### 12. External links

All 13 URLs from `data/projects.js` and `data/profile.js`:

| URL | Status | Final URL |
|---|---|---|
| `https://due-back-ivory.vercel.app/` | 200 | `https://due-back-ivory.vercel.app/` |
| `https://github.com/t-s-8/dueBack` | 200 | `https://github.com/t-s-8/dueBack` |
| `https://dueback-shopkart.vercel.app/` | 200 | `https://dueback-shopkart.vercel.app/` |
| `https://campuslostfound-q1m5.onrender.com/` | 200 | `https://campuslostfound-q1m5.onrender.com/` |
| `https://github.com/t-s-8/CampusLostFound` | 200 | `https://github.com/t-s-8/CampusLostFound` |
| `https://wardro.wardrot-s-8.workers.dev/` | 200 | `https://wardro.wardrot-s-8.workers.dev/` |
| `https://github.com/t-s-8/wardro` | 200 | `https://github.com/t-s-8/wardro` |
| `https://mind-garden-1.onrender.com/` | 200 | `https://mind-garden-1.onrender.com/` |
| `https://github.com/t-s-8/Mind-Garden` | 200 | `https://github.com/t-s-8/Mind-Garden` |
| `https://lexindia-erur.onrender.com/` | 502 (transient Render) | `https://lexindia-erur.onrender.com/` |
| `https://github.com/t-s-8/lexindia` | 200 | `https://github.com/t-s-8/lexindia` |
| `https://github.com/t-s-8` | 200 | `https://github.com/t-s-8` |
| `https://linkedin.com/in/tushar-salampuria-0b9a3b300` | 200 | `https://linkedin.com/in/tushar-salampuria-0b9a3b300` |

Note: `https://lexindia-erur.onrender.com/` previously returned `200` (after a `74.8s` cold start) and returned `502` on the latest probe (`0.55s`); kept per user request and flagged for Render service check.  
Result: **12/13 returned 200; 1 Render deployment returned 502 on recheck**

### 13. Computed colours and contrast

```json
{
  "h1": "rgb(244, 238, 228)",
  "body": "rgb(201, 189, 171)",
  "meta": "rgb(148, 137, 122)",
  "link": "rgb(210, 96, 58)",
  "primaryBtnBg": "rgb(210, 96, 58)",
  "primaryBtnColor": "rgb(11, 9, 8)",
  "pass": true
}
```

Matches section 4 exactly (`paper #F4EEE4`, `paper-2 #C9BDAB`, `paper-3 #94897A`, `ember #D2603A`, filled ember button takes `ink-950 #0B0908` text).  
Result: **PASS**

### 14. Lighthouse (mobile preset against `next start`)

```text
performance: 100
accessibility: 100
best-practices: 100
seo: 100
```

Targets: Performance >= 90, Accessibility >= 95, Best Practices >= 95, SEO >= 95. (Initial run scored 99/96/100/100; underlining the inline footer `GitHub` link resolved `link-in-text-block`.)  
Result: **PASS**

### 15. Screenshots (`390`, `768`, `1280`, `1440`) and section notes

Saved in `audit/`: `top-{w}.png`, `work-{w}.png`, `stack-{w}.png`, `about-{w}.png`, `contact-{w}.png`, `footer-{w}.png` for `w` in `390, 768, 1280, 1440`, plus `work-lexindia-1440.png` and `nav-mobile-open-390.png`.

- **Nav (`nav-mobile-open-390.png`, `work-lexindia-1440.png`):** Replaced the TS monogram pill, `layoutId` moving background, and broken `offsetTop` scroll spy with a single 56px Liquid Glass pill (`backdrop-filter: blur(24px) saturate(150%)`, 96px top scrim, hover-only specular sweep, `getBoundingClientRect()` active dot, `<720px` frosted dropdown panel with 44px link targets).
- **Hero (`top-390/768/1280/1440.png`):** Reordered to a short two-line Instrument Serif heading, concise lede (`Five projects, all of them live.`), micro status, ember primary + dark secondary buttons, and the framed portrait with its tilt glow and pointer reflection preserved. Removed the double floating loops, overlaid badge text, and eyebrow label; cleared the nav at every tested viewport including `1280x640`.
- **Work (`work-390/768/1280/1440.png`, `work-lexindia-1440.png`):** Five hairline-ruled primary entries in `ink-900` (`dueBack`, `Campus Lost & Found`, `wardro`, `Mind-Garden`, `lexindia`), each with a 3:2 Specimen Plate and `Live ↗` / `Code ↗` links (`dueBack` also includes `Demo ↗`). Every element renders at `opacity: 1` with no JS required.
- **Stack (`stack-390/768/1280/1440.png`):** Replaced the Specifications section with a six-row `<dl>` hairline ledger (`Languages`, `Backend`, `Data`, `Interface`, `AI and retrieval`, `Deploy and tools`) on `ink-950` with zero pills, icons, bars, or percentages.
- **About (`about-390/768/1280/1440.png`):** Removed the "passion" copy and journey timeline completely; replaced with one paragraph and a four-row `Facts` ledger (`Education`, `CGPA`, `Coursework`, `Focus`) on `ink-900`.
- **Contact (`contact-390/768/1280/1440.png`):** Removed the pulsing availability badge, glass cards, and icons; replaced with four hairline-ruled rows (`Email`, `GitHub`, `LinkedIn`, `CV`) carrying the ember hover spotlight and crisp `↗` arrows on `ink-950`.
- **Footer (`footer-390/768/1280/1440.png`):** Collapsed to a single mono meta line (`Tushar Salampuria · 2026 · Built with Next.js · GitHub`) with the underlined ember `GitHub` link; removed the old tagline and social icon circles.

### 16. Glow checklist (9 rows)

| # | Glow | File | Screenshot |
|---|---|---|---|
| 1 | Hero ambient orbs (700px ember 14% blur 160, 320px amber 10% blur 120, 320px paper 5% blur 120) | `components/background/BackgroundGlow.jsx` | `audit/top-1440.png` |
| 2 | Hero centre bloom (700px ember 6% blur 180) | `components/hero/Hero.jsx` | `audit/top-1440.png` |
| 3 | Portrait tilt glow (-inset-8 ember-2 18% -> amber 10% -> transparent, blur 90, ±12px travel) | `components/hero/PortraitCard.jsx` | `audit/glow-portrait-tilt-reflection.png` |
| 4 | Portrait cursor reflection (radial white 0.22 following pointer) | `components/hero/PortraitCard.jsx` | `audit/glow-portrait-tilt-reflection.png` |
| 5 | Panel spotlight (360px radial ember 0.10 on hover; 0.04 at rest on Specimen Plates) | `components/projects/ProjectEntry.jsx`, `components/projects/ProjectPlate.jsx`, `components/contact/Contact.jsx` | `audit/glow-work-spotlight-progress.png` |
| 6 | Primary button hover bloom (`0 0 60px rgba(210, 96, 58, 0.30)`) | `components/ui/Button.jsx` | `audit/glow-button-bloom.png` |
| 7 | Loader halo (`0 0 80px rgba(210, 96, 58, 0.18)` around serif name, max 680ms, no %, skipped on reduce) | `components/ui/LoadingScreen.jsx` | `audit/glow-loader-halo.png` |
| 8 | Grid background (1px paper lines, 80px pitch, container opacity 0.10) | `components/background/GridBackground.jsx` | `audit/top-1440.png` |
| 9 | Scroll progress bar (2px ember to amber along top edge) | `components/ui/ScrollProgress.jsx` | `audit/glow-work-spotlight-progress.png` |

---

## CodeRabbit review notes

`coderabbit review --plain` ran against `v4-ember` (tracked changes prior to staging new files):
- **2 minor (fixed):** `components/shared/SmoothScroll.jsx` now updates URL fragment history when returning to `#top` and moves focus (`preventScroll: true`) to the target element after Lenis scrolling completes.
- **2 critical (false positives on untracked files):** Flagged `components/projects/Work.jsx`, `components/stack/Stack.jsx`, and `data/profile.js` as missing because CodeRabbit inspected tracked files only before initial commit; all three exist and `npm run build` succeeds cleanly.
