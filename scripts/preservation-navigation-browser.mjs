import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const base = process.env.ATLAS_URL ?? 'http://127.0.0.1:3130';
const before = process.env.ATLAS_BEFORE_URL ?? 'http://localhost:3134';
const out = process.env.ATLAS_AUDIT_DIR ?? 'tmp/preservation/browser-results';
fs.mkdirSync(out, { recursive: true });
const evidence = { before: [], layouts: [], journeys: [], aerials: [], negativeControls: [], limitations: ['Headless Edge; no physical phone or screen-reader testing.', '720 CSS pixels models 200% reflow of a 1440-pixel window; it is not CSS zoom or a physical browser-zoom test.', 'External image availability is recorded separately from preservation of original image URLs.'] };
const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH, headless: true, args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const analytics = /counterapi|google-analytics|googletagmanager/;
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', hasTouch: true });
  await context.route(analytics, route => route.abort());
  const page = await context.newPage();
  for (const id of ['buffalo-river', 'cherry-farm']) {
    await page.goto(`${before}/sites/${id}#research`, { waitUntil: 'domcontentloaded' });
    const state = await page.evaluate(() => ({ target: Boolean(document.getElementById('research')), desktopLink: Boolean(document.querySelector('.record-jumps a[href="#research"]')) }));
    assert.equal(state.target, false);
    assert.equal(state.desktopLink, true);
    evidence.before.push({ id, ...state });
    await page.screenshot({ path: `${out}/before-${id}-390.png` });
  }
  await page.goto(before + '/sites/bethlehem-steel#aerials', { waitUntil: 'domcontentloaded' });
  await page.locator('.historical-aerial-years').scrollIntoViewIfNeeded();
  evidence.before.push({ id: 'bethlehem-steel', years: await page.locator('.historical-aerial-years').evaluate(e => ({ client: e.clientWidth, scroll: e.scrollWidth })) });
  await page.screenshot({ path: `${out}/before-aerials-390.png` });

  const routes = ['buffalo-river', 'cherry-farm', 'bethlehem-steel', 'canalside-north-aud-block', 'love-canal', 'leslie-street-asbestos-dump', 'mineral-springs-road-former-mgp'];
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const id of routes) {
      await page.goto(`${base}/sites/${id}`, { waitUntil: 'domcontentloaded' });
      await page.locator('h1').waitFor();
      const state = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        broken: [...document.querySelectorAll('.mobile-place-sections a, .record-jumps a, .pilot-jumps a, .story-section-nav a')].filter(a => a.hash && !document.getElementById(decodeURIComponent(a.hash.slice(1)))).map(a => a.hash),
      }));
      assert.equal(state.overflow, false, `${id} at ${width}`);
      assert.deepEqual(state.broken, [], id);
      if (width <= 768) {
        const menu = page.locator('.mobile-place-sections');
        await menu.locator('summary').click();
        const links = menu.locator('a');
        const last = links.last();
        await last.scrollIntoViewIfNeeded();
        assert(await last.isVisible());
        assert(await menu.locator('nav').evaluate(e => e.scrollHeight <= e.clientHeight + 1), 'No trapped inner scroll');
        assert((await links.allTextContents()).every(label => label.length <= 42), 'Concise section labels');
        state.menuLinks = await links.count();
        state.lastLabel = await last.innerText();
        if (id === 'canalside-north-aud-block' && width === 390) {
          await menu.scrollIntoViewIfNeeded();
          await page.screenshot({ path: `${out}/after-menu-390.png` });
          await last.evaluate(e => { e.style.display = 'none'; });
          assert.equal(await last.isVisible(), false);
          evidence.negativeControls.push('Hidden final mobile option detected as invisible');
          await last.evaluate(e => { e.style.display = ''; });
        }
      }
      evidence.layouts.push({ id, width, ...state });
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of ['buffalo-river', 'cherry-farm']) {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`${base}/sites/${id}#research`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.activeElement?.matches('#research > h2'));
    await page.screenshot({ path: `${out}/after-${id}-320.png` });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${base}/sites/${id}#research`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.activeElement?.matches('#research > h2'));
    assert(await page.locator('#research').isVisible());
    assert((await page.locator('#research').innerText()).length > 100);
    assert(await page.locator('#research a').count());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.activeElement?.matches('#research > h2'));
    await page.locator('.mobile-place-sections summary').click();
    await page.locator('.mobile-place-sections a[href="#sources"]').click();
    await page.waitForFunction(() => document.activeElement?.id === 'sources');
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.activeElement?.matches('#research > h2'));
    await page.goForward({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.activeElement?.id === 'sources');
    const box = await page.locator('#sources').boundingBox();
    assert(box && box.y >= 0 && box.y < 844, 'Destination in view');
    await page.goto(`${base}/sites/${id}#research`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.activeElement?.matches('#research > h2'));
    await page.screenshot({ path: `${out}/after-${id}-390.png` });
    evidence.journeys.push({ id, direct: true, refresh: true, click: true, back: true, forward: true, focused: true });
  }

  const source = JSON.parse(fs.readFileSync('tmp/preservation/C-source.json'));
  for (const [id, history] of Object.entries(source.aerials)) {
    await page.goto(`${base}/sites/${id}#aerials`, { waitUntil: 'domcontentloaded' });
    const years = page.locator('.historical-aerial-years');
    const buttons = years.locator('button');
    assert.equal(await buttons.count(), history.panels.length);
    assert(await years.evaluate(e => e.scrollWidth <= e.clientWidth + 1));
    for (let i = 0; i < history.panels.length; i++) {
      await buttons.nth(i).tap();
      await page.waitForFunction(index => document.querySelectorAll('.historical-aerial-years button')[index]?.getAttribute('aria-pressed') === 'true', i);
      const expected = history.panels[i];
      assert.equal(await page.locator('.historical-aerial-image').getAttribute('href'), expected.imageUrl);
      assert.equal(await page.locator('.historical-aerial-image img').getAttribute('alt'), expected.alt);
      evidence.aerials.push({ id, period: expected.period, imageUrl: expected.imageUrl, sourceUrl: expected.sourceUrl });
    }
    if (id === 'bethlehem-steel') {
      await years.scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${out}/after-aerials-390.png` });
    }
    await buttons.first().focus();
    await page.keyboard.press('Enter');
    assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true');
  }

  const plain = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce", viewport: { width: 320, height: 568 } });
  await plain.route(analytics, route => route.abort());
  const plainPage = await plain.newPage();
  for (const id of ['buffalo-river', 'cherry-farm', 'canalside-north-aud-block']) {
    await plainPage.goto(`${base}/sites/${id}#research`, { waitUntil: 'domcontentloaded' });
    await plainPage.locator('.mobile-place-sections summary').focus();
    await plainPage.keyboard.press('Enter');
    await plainPage.locator('.mobile-place-sections a[href="#sources"]').focus();
    await plainPage.keyboard.press('Enter');
    assert(await plainPage.locator('#sources').isVisible());
  }
  await plainPage.goto(base, { waitUntil: 'domcontentloaded' });
  await plainPage.locator('#map summary').first().click();
  assert.match(await plainPage.locator('#map').innerText(), /not contamination plumes/);
  evidence.journeys.push({ noJavaScript: true, mapCaveat: true, menuSources: true });
  await plain.close();
  await page.setViewportSize({ width: 720, height: 500 });
  await page.goto(base + '/sites/bethlehem-steel#aerials', { waitUntil: 'domcontentloaded' });
  assert(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1));
  await page.emulateMedia({ media: 'print' });
  assert(await page.locator('#sources').isVisible());
  await context.close();
  fs.writeFileSync(`${out}/navigation.json`, JSON.stringify(evidence, null, 2));
  console.log(`PASS navigation: ${evidence.layouts.length} layouts, ${evidence.aerials.length} aerial panels, direct/click/refresh/history, no-JS and print.`);
} finally { await browser.close(); }
