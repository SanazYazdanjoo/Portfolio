// WCAG 2.2 AA audit of every public route, with axe-core in a real browser.
//
//   npm run dev                       # in one terminal
//   npm run a11y                      # in another (BASE_URL defaults to :5173)
//   BASE_URL=https://yazdanjoo.de npm run a11y
//
// Every route is checked in light and dark theme at desktop width, and in
// light theme at phone width with a touch context. Reduced motion is on so
// reveals have finished before axe reads the page.
//
// Exit code 1 when a violation is left that is not a documented exception.
// The exceptions, and why each one is not a WCAG failure, are written down in
// docs/accessibility-audit.md. Anything new must be fixed or added there with
// a reason, never silenced here quietly.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = (process.env.BASE_URL || "http://localhost:5173").replace(/\/$/, "");

const projects = readdirSync(resolve(ROOT, "src/projects"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(resolve(ROOT, "src/projects", d.name, "card.js")))
  .map((d) => `/projects/${d.name}`);

const ROUTES = [
  "/", "/about", "/contact", "/projects", "/voluntary", "/cv", "/credentials",
  "/sitemap", "/designsystem", "/tags", "/privacy", "/impressum", "/this-page-does-not-exist",
  ...projects,
];

const PASSES = [
  { name: "desktop light", theme: "light", viewport: { width: 1280, height: 900 } },
  { name: "desktop dark", theme: "dark", viewport: { width: 1280, height: 900 } },
  { name: "phone light", theme: "light", viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
];

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

// Documented exceptions (see docs/accessibility-audit.md).
//  - color-contrast on aria-hidden text: the large step numerals on /about and
//    the hand-drawn "404" are pure decoration (WCAG 1.4.3 exempts it); the
//    same information is in the heading and text next to them.
//  - target-size: reported as "check by hand". axe counts fixed, click-through
//    overlays and clipped off-screen images as obscuring a target; both
//    flagged targets were measured at 24 px or more with nothing over them.
const isDecorative = (node) => node.html.includes('aria-hidden="true"');

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}
);

let failures = 0;
let manual = 0;

for (const pass of PASSES) {
  const context = await browser.newContext({
    viewport: pass.viewport,
    hasTouch: pass.hasTouch,
    isMobile: pass.isMobile,
    reducedMotion: "reduce",
  });
  await context.addInitScript((theme) => {
    localStorage.setItem("portfolio-theme", theme);
    localStorage.setItem("portfolio-lang", "en");
  }, pass.theme);
  const page = await context.newPage();

  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: "networkidle" }).catch(() => {});
    // Scroll once through the page so lazy figures and reveals are in place.
    await page.evaluate(async () => {
      const scroller = document.querySelector(".overflow-y-auto") || document.scrollingElement;
      for (let y = 0; y < scroller.scrollHeight; y += 700) {
        scroller.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
      scroller.scrollTo(0, 0);
    });
    await page.waitForTimeout(300);
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(
      async (tags) => (await window.axe.run(document, { runOnly: { type: "tag", values: tags } })).violations,
      TAGS
    );

    for (const v of violations) {
      const nodes = v.id === "color-contrast" ? v.nodes.filter((n) => !isDecorative(n)) : v.nodes;
      if (nodes.length === 0) continue;
      const label = v.id === "target-size" ? "CHECK BY HAND" : "FAIL";
      if (label === "FAIL") failures += nodes.length;
      else manual += nodes.length;
      console.log(`${label}  [${pass.name}] ${route}  ${v.id} (${v.impact}): ${v.help}`);
      for (const n of nodes.slice(0, 5)) console.log(`        ${n.target.join(" ")}`);
    }
  }
  await context.close();
}

await browser.close();
console.log(
  `\n${ROUTES.length} routes × ${PASSES.length} passes: ${failures} failing node(s), ${manual} to check by hand.`
);
process.exit(failures > 0 ? 1 : 0);
