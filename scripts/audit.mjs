import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    try {
      return require("playwright-core");
    } catch {
      const scratchPath = path.join(os.homedir(), ".cache", "pw-audit", "node_modules", "playwright-core");
      if (fs.existsSync(scratchPath)) return require(scratchPath);
      throw new Error(
        "Playwright not found. Install playwright-core in a temp folder or run with NODE_PATH pointing to playwright-core."
      );
    }
  }
}

function findChromeExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const macChrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  if (fs.existsSync(macChrome)) return macChrome;

  const pwCache = path.join(os.homedir(), "Library", "Caches", "ms-playwright");
  if (fs.existsSync(pwCache)) {
    const dirs = fs.readdirSync(pwCache).filter((d) => d.startsWith("chromium-")).sort().reverse();
    for (const d of dirs) {
      const candidates = [
        path.join(pwCache, d, "chrome-mac-arm64", "Google Chrome for Testing.app", "Contents", "MacOS", "Google Chrome for Testing"),
        path.join(pwCache, d, "chrome-mac", "Chromium.app", "Contents", "MacOS", "Chromium"),
      ];
      for (const c of candidates) {
        if (fs.existsSync(c)) return c;
      }
    }
  }
  return undefined;
}

const BASE_URL = process.env.AUDIT_URL || "http://127.0.0.1:3000";
const OUT_DIR = path.resolve("audit");
const SECTION_IDS = ["top", "work", "stack", "about", "contact"];
const NAV_LINKS = ["#work", "#stack", "#about", "#contact"];
const EXPECTED_PROJECTS = [
  "dueBack",
  "Campus Lost & Found",
  "wardro",
  "Mind-Garden",
  "lexindia",
  "AirPilot",
];

async function waitFrames(page, count = 3) {
  await page.evaluate(
    (n) =>
      new Promise((resolve) => {
        let i = 0;
        const step = () => {
          if (++i >= n) resolve();
          else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    count
  );
}

async function waitForLoaderGone(page) {
  try {
    await page.waitForSelector("[data-loader-overlay]", { state: "detached", timeout: 2500 });
  } catch {
    // Already gone or absent
  }
  await waitFrames(page, 3);
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const { chromium } = loadPlaywright();
  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  const report = {};

  try {
    // ------------------------------------------------------------------
    // CHECK 5 (browser part): body computed cursor is "auto"
    // ------------------------------------------------------------------
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
      // Capture loader halo screenshot early before it disappears (Glow #7)
      await page.waitForTimeout(80);
      const loaderPresent = await page.locator("[data-loader-overlay]").count();
      if (loaderPresent > 0) {
        await page.screenshot({ path: path.join(OUT_DIR, "glow-loader-halo.png") });
      }
      await page.waitForLoadState("networkidle");
      await waitForLoaderGone(page);
      const cursor = await page.evaluate(() => getComputedStyle(document.body).cursor);
      report.cursor = { value: cursor, pass: cursor === "auto" };
      await ctx.close();
    }

    // ------------------------------------------------------------------
    // CHECK 6: Light scheme emulation
    // ------------------------------------------------------------------
    {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        colorScheme: "light",
      });
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "networkidle" });
      await waitForLoaderGone(page);
      const bodyBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      const navStyles = await page.evaluate(() => {
        const nav = document.querySelector("nav");
        if (!nav) return null;
        const s = getComputedStyle(nav);
        return { background: s.backgroundImage || s.backgroundColor, border: s.borderColor, backdropFilter: s.backdropFilter };
      });
      await page.screenshot({ path: path.join(OUT_DIR, "check-6-light-scheme.png"), fullPage: false });
      report.lightScheme = {
        bodyBg,
        navStyles,
        pass: bodyBg === "rgb(11, 9, 8)" && Boolean(navStyles?.backdropFilter?.includes("blur(24px)")),
      };
      await ctx.close();
    }

    // ------------------------------------------------------------------
    // CHECK 7: Nav overlap at 1280x640, 1024x768, 1440x900
    // ------------------------------------------------------------------
    {
      const sizes = [
        [1280, 640],
        [1024, 768],
        [1440, 900],
      ];
      report.overlap = {};
      for (const [width, height] of sizes) {
        const ctx = await browser.newContext({ viewport: { width, height } });
        const page = await ctx.newPage();
        await page.goto(BASE_URL, { waitUntil: "networkidle" });
        await waitForLoaderGone(page);
        const result = await page.evaluate(() => {
          const nav = document.querySelector("nav");
          const hero = document.querySelector("section#top");
          if (!nav || !hero) return { pass: false, reason: "Missing nav or hero#top" };
          const navBottom = nav.getBoundingClientRect().bottom;
          const threshold = navBottom + 12;
          const items = Array.from(
            hero.querySelectorAll("h1, p, a, button, img")
          ).filter((el) => !el.closest("[data-hero-bg]") && !el.closest("[aria-hidden='true']"));
          const violations = [];
          let minTop = Infinity;
          for (const el of items) {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.top < minTop) minTop = rect.top;
            if (rect.top < threshold) {
              violations.push({
                tag: el.tagName.toLowerCase(),
                text: (el.textContent || el.getAttribute("alt") || "").trim().slice(0, 40),
                top: Math.round(rect.top * 100) / 100,
                threshold: Math.round(threshold * 100) / 100,
              });
            }
          }
          return {
            navBottom: Math.round(navBottom * 100) / 100,
            threshold: Math.round(threshold * 100) / 100,
            minHeroElementTop: minTop === Infinity ? null : Math.round(minTop * 100) / 100,
            violations,
            pass: violations.length === 0 && items.length > 0,
          };
        });
        await page.screenshot({ path: path.join(OUT_DIR, `check-7-overlap-${width}x${height}.png`) });
        report.overlap[`${width}x${height}`] = result;
        await ctx.close();
      }
    }

    // ------------------------------------------------------------------
    // CHECK 8: Anchors — rect.top between nav.bottom and nav.bottom + 8
    // ------------------------------------------------------------------
    {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: "reduce",
      });
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "networkidle" });
      await waitForLoaderGone(page);
      report.anchors = {};
      for (const href of NAV_LINKS) {
        await page.click(`nav a[href="${href}"]`);
        await page.waitForTimeout(300);
        await waitFrames(page, 3);
        const res = await page.evaluate((target) => {
          const nav = document.querySelector("nav");
          const sec = document.querySelector(target);
          if (!nav || !sec) return { pass: false, reason: "missing element" };
          const navBottom = nav.getBoundingClientRect().bottom;
          const secTop = sec.getBoundingClientRect().top;
          const delta = secTop - navBottom;
          return {
            navBottom: Math.round(navBottom * 100) / 100,
            sectionTop: Math.round(secTop * 100) / 100,
            delta: Math.round(delta * 100) / 100,
            scrollY: Math.round(window.scrollY),
            maxScroll: Math.round(document.documentElement.scrollHeight - window.innerHeight),
            pass: delta >= -1 && delta <= 8,
          };
        }, href);
        report.anchors[href] = res;
      }
      await ctx.close();
    }

    // ------------------------------------------------------------------
    // CHECK 9: No JS — all 6 project names visible, nothing important opacity: 0
    // ------------------------------------------------------------------
    {
      const ctx = await browser.newContext({
        viewport: { width: 1280, height: 800 },
        javaScriptEnabled: false,
      });
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "load" });
      const res = await page.evaluate((names) => {
        const results = names.map((name) => {
          const els = Array.from(document.querySelectorAll("h1,h2,h3,h4,p,a,span,li,dt,dd")).filter(
            (el) => el.textContent.trim() === name
          );
          if (els.length === 0) return { name, found: false, visible: false };
          const el = els[0];
          let opacity = 1;
          let cur = el;
          while (cur && cur !== document.documentElement) {
            opacity *= parseFloat(getComputedStyle(cur).opacity || "1");
            cur = cur.parentElement;
          }
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return {
            name,
            found: true,
            opacity: Math.round(opacity * 100) / 100,
            visibility: style.visibility,
            display: style.display,
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            visible: opacity > 0 && style.visibility !== "hidden" && style.display !== "none" && rect.width > 0,
          };
        });
        const zeroOpacityContent = Array.from(document.querySelectorAll("main h1, main h2, main h3, main p, main li, main dt, main dd"))
          .filter((el) => parseFloat(getComputedStyle(el).opacity || "1") === 0)
          .map((el) => ({ tag: el.tagName, text: el.textContent.trim().slice(0, 40) }));
        return {
          projects: results,
          zeroOpacityContent,
          pass: results.every((r) => r.visible) && zeroOpacityContent.length === 0,
        };
      }, EXPECTED_PROJECTS);
      report.noJs = res;
      await ctx.close();
    }

    // ------------------------------------------------------------------
    // CHECK 10: No horizontal scroll at 320, 390, 768, 1024, 1440
    // ------------------------------------------------------------------
    {
      const widths = [320, 390, 768, 1024, 1440];
      report.horizontalScroll = {};
      for (const width of widths) {
        const ctx = await browser.newContext({ viewport: { width, height: 844 } });
        const page = await ctx.newPage();
        await page.goto(BASE_URL, { waitUntil: "networkidle" });
        await waitForLoaderGone(page);
        const res = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          pass: document.documentElement.scrollWidth === window.innerWidth,
        }));
        report.horizontalScroll[width] = res;
        await ctx.close();
      }
    }

    // ------------------------------------------------------------------
    // CHECK 11: Reduced motion — 0 running animations
    // ------------------------------------------------------------------
    {
      const ctx = await browser.newContext({
        viewport: { width: 1280, height: 800 },
        reducedMotion: "reduce",
      });
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "networkidle" });
      await page.waitForTimeout(300);
      const running = await page.evaluate(() =>
        document
          .getAnimations()
          .filter((a) => a.playState === "running")
          .map((a) => ({ id: a.id, target: a.effect?.target?.tagName || "unknown" }))
      );
      report.reducedMotion = {
        runningCount: running.length,
        running,
        pass: running.length === 0,
      };
      await ctx.close();
    }

    // ------------------------------------------------------------------
    // CHECK 13: Contrast / exact computed colors
    // ------------------------------------------------------------------
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "networkidle" });
      await waitForLoaderGone(page);
      const colors = await page.evaluate(() => {
        const h1 = document.querySelector("h1");
        const bodyP = document.querySelector("#about p.text-body") || document.querySelector("main p");
        const meta = document.querySelector("#work .text-meta") || document.querySelector(".text-meta");
        const link = document.querySelector("#work a[href^='http']") || document.querySelector("main a");
        return {
          h1: h1 ? getComputedStyle(h1).color : null,
          body: bodyP ? getComputedStyle(bodyP).color : null,
          meta: meta ? getComputedStyle(meta).color : null,
          link: link ? getComputedStyle(link).color : null,
          primaryBtnBg: document.querySelector("main a[href='#work']") ? getComputedStyle(document.querySelector("main a[href='#work']")).backgroundColor : null,
          primaryBtnColor: document.querySelector("main a[href='#work']") ? getComputedStyle(document.querySelector("main a[href='#work']")).color : null,
        };
      });
      report.colors = {
        ...colors,
        expected: {
          h1: "rgb(244, 238, 228)",
          body: "rgb(201, 189, 171)",
          meta: "rgb(148, 137, 122)",
          link: "rgb(210, 96, 58)",
        },
        pass:
          colors.h1 === "rgb(244, 238, 228)" &&
          colors.body === "rgb(201, 189, 171)" &&
          colors.meta === "rgb(148, 137, 122)" &&
          colors.link === "rgb(210, 96, 58)",
      };
      await ctx.close();
    }

    // ------------------------------------------------------------------
    // CHECK 15: Section screenshots at 390, 768, 1280, 1440 + interactive glows
    // ------------------------------------------------------------------
    {
      const viewports = [
        [390, 844],
        [768, 1024],
        [1280, 800],
        [1440, 900],
      ];
      report.screenshots = [];
      for (const [width, height] of viewports) {
        const ctx = await browser.newContext({
          viewport: { width, height },
          reducedMotion: "reduce",
        });
        const page = await ctx.newPage();
        await page.goto(BASE_URL, { waitUntil: "networkidle" });
        await waitForLoaderGone(page);
        for (const id of SECTION_IDS) {
          const el = page.locator(`#${id}`);
          if ((await el.count()) === 0) continue;
          if (id === "top") {
            await page.evaluate(() => window.scrollTo(0, 0));
          } else {
            await page.evaluate((secId) => {
              const target = document.getElementById(secId);
              if (target) {
                const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76);
                window.scrollTo(0, top);
              }
            }, id);
          }
          await page.waitForTimeout(120);
          await waitFrames(page, 2);
          const file = `${id}-${width}.png`;
          await page.screenshot({ path: path.join(OUT_DIR, file) });
          report.screenshots.push(file);
        }
        // Footer screenshot
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(120);
        const footerFile = `footer-${width}.png`;
        await page.screenshot({ path: path.join(OUT_DIR, footerFile) });
        report.screenshots.push(footerFile);
        await ctx.close();
      }

      // Hover glow screenshots at 1440x900
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "networkidle" });
      await waitForLoaderGone(page);

      // Glow #3 & #4: portrait tilt + reflection hover
      const portrait = page.locator("section#top img").first();
      const pBox = await portrait.boundingBox();
      if (pBox) {
        await page.mouse.move(pBox.x + pBox.width * 0.68, pBox.y + pBox.height * 0.32);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(OUT_DIR, "glow-portrait-tilt-reflection.png") });
        report.screenshots.push("glow-portrait-tilt-reflection.png");
      }

      // Glow #6: primary button hover bloom
      const btn = page.locator("main a[href='#work']").first();
      const bBox = await btn.boundingBox();
      if (bBox) {
        await page.mouse.move(bBox.x + bBox.width / 2, bBox.y + bBox.height / 2);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(OUT_DIR, "glow-button-bloom.png") });
        report.screenshots.push("glow-button-bloom.png");
      }

      // Glow #5 & #9: scrolled Work row hover spotlight + scroll progress bar
      await page.evaluate(() => {
        const target = document.getElementById("work");
        if (target) {
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76);
          window.scrollTo(0, top);
        }
      });
      await page.waitForTimeout(200);
      const workRow = page.locator("#work article").first();
      const wBox = await workRow.boundingBox();
      if (wBox) {
        await page.mouse.move(wBox.x + wBox.width * 0.35, wBox.y + wBox.height * 0.45);
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(OUT_DIR, "glow-work-spotlight-progress.png") });
        report.screenshots.push("glow-work-spotlight-progress.png");
      }

      // Compact Work rows screenshot (lexindia + AirPilot) using reduced-motion context (no Lenis lag)
      const cCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
      const cPage = await cCtx.newPage();
      await cPage.goto(BASE_URL, { waitUntil: "networkidle" });
      await cPage.evaluate(() => {
        const articles = document.querySelectorAll("#work article");
        const fifth = articles[4];
        if (fifth) {
          const top = Math.max(0, fifth.getBoundingClientRect().top + window.scrollY - 220);
          window.scrollTo({ top, behavior: "instant" });
        }
      });
      await cPage.waitForTimeout(150);
      await cPage.screenshot({ path: path.join(OUT_DIR, "work-compact-1440.png") });
      report.screenshots.push("work-compact-1440.png");
      await cCtx.close();

      // Also check mobile menu drawer screenshot at 390
      await ctx.close();
      const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const mPage = await mCtx.newPage();
      await mPage.goto(BASE_URL, { waitUntil: "networkidle" });
      await waitForLoaderGone(mPage);
      const menuBtn = mPage.locator("nav button[aria-expanded]");
      if ((await menuBtn.count()) > 0) {
        await menuBtn.click();
        await mPage.waitForTimeout(250);
        await mPage.screenshot({ path: path.join(OUT_DIR, "nav-mobile-open-390.png") });
        report.screenshots.push("nav-mobile-open-390.png");
      }
      await mCtx.close();
    }

    // ------------------------------------------------------------------
    // CHECK 12: External links return 200 after redirects
    // ------------------------------------------------------------------
    {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      await page.goto(BASE_URL, { waitUntil: "networkidle" });
      const urls = await page.evaluate(() => {
        const set = new Set();
        document.querySelectorAll("a[href^='http']").forEach((a) => set.add(a.href));
        return Array.from(set);
      });
      await ctx.close();

      report.links = [];
      for (const u of urls) {
        try {
          const r = await fetch(u, {
            redirect: "follow",
            signal: AbortSignal.timeout(45000),
            headers: { "user-agent": "Mozilla/5.0" },
          });
          report.links.push({ url: u, status: r.status, finalUrl: r.url, pass: r.status === 200 });
        } catch (err) {
          report.links.push({ url: u, status: "ERR", error: err.message, pass: false });
        }
      }
    }

    fs.writeFileSync(path.join(OUT_DIR, "report.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
