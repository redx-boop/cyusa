/**
 * Responsive QA checker — verifies zero horizontal overflow across device
 * widths and exercises the mobile drawer. Uses puppeteer-core + your
 * installed Chrome (no browser download needed).
 *
 * Usage:
 *   npm i -D puppeteer-core
 *   npm run check:responsive
 */
import { launch } from "puppeteer-core";
import { existsSync } from "node:fs";

const URL = process.env.URL || "http://localhost:4173";
const WIDTHS = [320, 375, 390, 414, 480, 768, 1024, 1366, 1440, 1920, 2560];

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  process.env.LOCALAPPDATA ? `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe` : null,
]
  .filter(Boolean)
  .filter(existsSync);

if (!candidates.length) {
  console.error("Chrome not found. Set CHROME_PATH to your Chrome executable.");
  process.exit(1);
}

const browser = await launch({
  executablePath: candidates[0],
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage();

const consoleErrors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text());
});
page.on("pageerror", (err) => consoleErrors.push(String(err)));

const results = [];

for (const width of WIDTHS) {
  await page.setViewport({ width, height: Math.max(720, Math.round((width * 9) / 16)), deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "load" });
  // Let the branded loading screen finish (~1.5s) + exit animation
  await new Promise((r) => setTimeout(r, 2600));

  const metrics = await page.evaluate(() => {
    const iw = window.innerWidth;
    const de = document.documentElement;
    // Skip elements clipped by a scroll container ancestor (they can't
    // expand the document) — but NOT html/body (the thing we're testing).
    const clippedByAncestor = (el) => {
      let cur = el.parentElement;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        const st = window.getComputedStyle(cur);
        if (["auto", "scroll", "hidden", "clip"].includes(st.overflowX)) return true;
        cur = cur.parentElement;
      }
      return false;
    };
    const overflows = [];
    for (const el of document.querySelectorAll("body *")) {
      const style = window.getComputedStyle(el);
      if (style.position === "fixed") continue; // fixed overlays can't create scrollbars
      if (style.pointerEvents === "none") continue; // decorative layers
      if (clippedByAncestor(el)) continue; // inside an overflow container
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.right > iw + 1 || r.left < -1) {
        const cls = String(el.className).split(" ").slice(0, 3).join(".");
        overflows.push(`${el.tagName.toLowerCase()}.${cls} [left=${Math.round(r.left)}, right=${Math.round(r.right)}]`);
      }
    }
    overflows.sort((a, b) => {
      const ra = Number(/right=(-?\d+)/.exec(a)?.[1] ?? "0");
      const rb = Number(/right=(-?\d+)/.exec(b)?.[1] ?? "0");
      return rb - ra;
    });
    return {
      innerWidth: iw,
      htmlScrollWidth: de.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      overflowCount: overflows.length,
      overflows: overflows.slice(0, 8),
    };
  });

  results.push({
    width,
    pass: metrics.htmlScrollWidth <= width + 1 && metrics.bodyScrollWidth <= width + 1 && metrics.overflowCount === 0,
    ...metrics,
  });
}

// ---- Mobile drawer test @ 320px ----
await page.setViewport({ width: 320, height: 720 });
await page.goto(URL, { waitUntil: "load" });
await new Promise((r) => setTimeout(r, 2600));

const drawerTest = {};
try {
  const btn = await page.$('button[aria-controls="mobile-drawer"]');
  drawerTest.hamburgerVisible = !!btn;
  if (btn) {
    await btn.click();
    await new Promise((r) => setTimeout(r, 700));
    drawerTest.opened = await page.evaluate(() => {
      const el = document.getElementById("mobile-drawer");
      if (!el) return { present: false };
      const r = el.getBoundingClientRect();
      return { present: true, left: Math.round(r.left), right: Math.round(r.right), visible: r.right > 0 };
    });
    const link = await page.$('#mobile-drawer a[href="#skills"]');
    if (link) {
      await link.click();
      await new Promise((r) => setTimeout(r, 700));
      drawerTest.closedAfterLinkClick = await page.evaluate(() => {
        const el = document.getElementById("mobile-drawer");
        if (!el) return { present: false, closed: true };
        const r = el.getBoundingClientRect();
        return { present: true, left: Math.round(r.left), closed: r.left >= window.innerWidth };
      });
    } else {
      drawerTest.closedAfterLinkClick = { error: "drawer link not found" };
    }
  }
} catch (e) {
  drawerTest.error = String(e);
}

const failed = results.filter((r) => !r.pass);
console.log(JSON.stringify({ summary: { widthsChecked: results.length, failed: failed.length, consoleErrors: consoleErrors.slice(0, 10) }, results, drawerTest }, null, 2));
await browser.close();
process.exit(failed.length ? 1 : 0);
