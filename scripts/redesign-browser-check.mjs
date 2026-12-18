import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH, headless: true, args: ["--enable-webgl", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const base = process.env.ATLAS_URL ?? "http://localhost:3130";
const baseline = process.argv.includes("--baseline");
const root = "tmp/redesign";
fs.mkdirSync(root, { recursive: true });
const pilots = ["bethlehem-steel", "canalside-north-aud-block", "love-canal", "leslie-street-asbestos-dump"];
const errors = [];
const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 1050 } });
await context.route(/google-analytics|googletagmanager/, (route) => route.abort());
const page = await context.newPage();
page.on("pageerror", (error) => errors.push(error.message));
const go = async (url) => { const response = await page.goto(base + url, { waitUntil: "domcontentloaded" }); assert.equal(response.status(), 200, url); };
const overflow = async (label) => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Horizontal overflow: ${label}`);

try {
  if (baseline) {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of ["/", ...pilots.map((id) => `/sites/${id}`)]) {
        await go(route);
        await page.screenshot({ path: `${root}/before-${route === "/" ? "home" : route.split("/").at(-1)}-${width}.png` });
      }
    }
    console.log("Saved desktop/mobile baseline screenshots for homepage and four pilots.");
  } else {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of ["/", ...pilots.map((id) => `/sites/${id}`)]) {
        await go(route); await overflow(`${route} at ${width}`);
        assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1, `Single H1: ${route}`);
        const duplicates = await page.evaluate(() => { const ids = [...document.querySelectorAll("[id]")].map((element) => element.id); return ids.filter((id, index) => ids.indexOf(id) !== index); });
        assert.deepEqual(duplicates, [], `Duplicate IDs: ${route}`);
        await page.screenshot({ path: `${root}/after-${route === "/" ? "home" : route.split("/").at(-1)}-${width}.png` });
      }
    }
    await page.setViewportSize({ width: 1440, height: 1050 });
    const requests = [];
    const requestListener = (request) => requests.push(request.url());
    page.on("request", requestListener);
    await go("/"); await page.waitForTimeout(1200);
    assert(!requests.some((url) => /tile\.openstreetmap|FeatureServer|maps\.buffalosewer/.test(url)), "Default homepage must defer map requests");
    page.off("request", requestListener);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, follow');
    assert.equal(await page.locator('script[src*="googletagmanager"]').count(), 0);
    assert(!requests.some((url) => /counterapi\.com/.test(url)), "Preview must not increment the live visitor counter");
    assert.equal(await page.locator('.discovery-desktop-nav > details').count(), 6);
    await page.locator('.discovery-desktop-nav > details > summary').first().click();
    await page.keyboard.press("Escape");
    assert.equal(await page.locator('.discovery-desktop-nav > details[open]').count(), 0);
    assert.equal(await page.locator('.discovery-desktop-nav > details > summary').first().evaluate((element) => element === document.activeElement), true);
    for (const [query, id] of [["C915406", "canalside-north-aud-block"], ["Bethlehem Steel", "bethlehem-steel"], ["Hazorb", "hazsorb"]]) {
      await page.getByPlaceholder("Try Hamburg, Love Canal or C915406").fill(query);
      await page.locator(`.discovery-results a[href="/sites/${id}"]`).waitFor();
      assert.equal(await page.locator('.discovery-results a').first().getAttribute('href'), `/sites/${id}`);
    }
    await go("/search?q=Trails"); assert(await page.locator('a[href="/trails"]').count() > 0);
    await go("/search?q=Enforcement"); assert(await page.locator('a[href="/enforcement"]').count() > 0);
    await go("/search?q=zzzznotanactualplace"); assert.match(await page.locator('main').innerText(), /Missing coverage does not establish/);
    await page.setViewportSize({ width: 390, height: 844 }); await go("/");
    await page.locator('.discovery-mobile-nav > summary').click(); await page.locator('.discovery-mobile-nav .discovery-nav-group > summary').first().click();
    await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
    assert.equal(await page.locator('.discovery-mobile-nav[open]').count(), 0);
    assert(await page.locator('.discovery-mobile-nav > summary').evaluate((element) => element === document.activeElement));
    await go('/sites/canalside-north-aud-block#impacts');
    assert(await page.locator('#impacts').isVisible());
    assert.match(await page.locator('.pilot-lede').innerText(), /11,400/);
    await page.evaluate(() => history.back());
    await go('/?map=canalside#map'); await page.locator('.atlas-native-marker').first().waitFor();
    assert.equal(await page.locator('.atlas-native-marker').count(), 235);
    assert(await page.locator('input[type="checkbox"]').count() >= 2);
    const outfalls = page.locator('input[type="checkbox"]').nth(1);
    await outfalls.uncheck(); assert.equal(await outfalls.isChecked(), false);
    await outfalls.check(); assert.equal(await outfalls.isChecked(), true);
    const reflow = await browser.newContext({ viewport: { width: 720, height: 500 }, deviceScaleFactor: 2 });
    const zoomed = await reflow.newPage();
    for (const route of ['/', '/sites/canalside-north-aud-block']) { await zoomed.goto(base + route, { waitUntil: 'domcontentloaded' }); assert(await zoomed.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '200%-equivalent reflow'); }
    await reflow.close();
    await go('/sites/love-canal');
    await page.pdf({ path: `${root}/love-canal-print.pdf`, format: 'A4', printBackground: true });
    const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const plain = await noJs.newPage();
    for (const id of pilots) {
      await plain.goto(`${base}/sites/${id}#sources`, { waitUntil: 'domcontentloaded' });
      assert(await plain.locator('#sources').isVisible());
      assert(await plain.locator('article').first().innerText());
    }
    await plain.goto(base, { waitUntil: 'domcontentloaded' });
    await plain.getByPlaceholder('Try Hamburg, Love Canal or C915406').fill('C915406');
    await plain.locator('.discovery-search-prominent button').click();
    await plain.locator('a[href="/sites/canalside-north-aud-block"]').first().waitFor();
    await noJs.close();
    assert.deepEqual(errors, []);
    console.log('Preview browser checks passed: 320/390/768/1440 layouts, original anchors, six menus, Escape/focus, grouped search, aliases, no-JS research/search, deferred map, 235 markers and print generation.');
  }
} finally { await browser.close(); }
