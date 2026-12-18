import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const base = process.env.ATLAS_URL ?? 'http://localhost:3130';
const slugs = ['buffalo','hamburg','lackawanna','town-of-tonawanda','city-of-tonawanda','niagara-falls','cheektowaga'];
const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH, headless: true, args: ['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const errors = [], results = [];
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await context.route(/counterapi\.com|google-analytics|googletagmanager/, (route) => route.abort());
  const page = await context.newPage(); page.on('pageerror', (error) => errors.push(error.message));
  const requests = []; page.on('request', (request) => requests.push(request.url()));
  for (const width of [1440,390,320,768]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ['/', '/communities', ...slugs.map((slug) => `/communities/${slug}`)]) {
      assert.equal((await page.goto(base + route, { waitUntil: 'domcontentloaded' })).status(), 200);
      await page.waitForTimeout(100);
      const state = await page.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return { overflow: document.documentElement.scrollWidth > innerWidth + 1, h1: document.querySelectorAll('h1').length, duplicates: ids.filter((id,i) => ids.indexOf(id) !== i), broken: [...document.querySelectorAll('.record-jumps a')].filter((a) => !document.getElementById(a.hash.slice(1))).map((a) => a.hash) }; });
      assert(!state.overflow, `${route} overflow at ${width}`); assert.equal(state.h1, 1); assert.deepEqual(state.duplicates, []); assert.deepEqual(state.broken, []);
      if (route.startsWith('/communities/') && [1440,390].includes(width)) await page.screenshot({ path: `tmp/communities/${route.split('/').at(-1)}-${width}.png` });
      results.push({ route, width, ...state });
    }
    console.log(`Checked nine community/home layouts at ${width}px`);
  }
  assert(!requests.some((url) => url.startsWith('https://tile.openstreetmap.org/')), 'Basemap requests must wait for an explicit map opening');
  await page.goto(base + '/communities/town-of-tonawanda');
  assert.equal(await page.locator('main').getAttribute('data-community-id'), '3602975000');
  assert.equal(await page.locator('#local-records [data-site-id="tonawanda-coke"]').count(), 1);
  assert.equal(await page.locator('#local-records [data-site-id="spaulding-fibre-tonawanda"]').count(), 0);
  assert.equal(await page.locator('#local-records [data-site-id="5565-river-road"]').count(), 1);
  await page.getByRole('link', { name: 'Open City of Tonawanda →', exact: true }).click(); await page.waitForURL('**/communities/city-of-tonawanda');
  assert.equal(await page.locator('main').getAttribute('data-community-id'), '3602974166');
  assert.equal(await page.locator('#local-records [data-site-id="spaulding-fibre-tonawanda"]').count(), 1);
  assert.equal(await page.locator('#local-records [data-site-id="tonawanda-coke"]').count(), 0);
  assert.equal(await page.locator('#local-records [data-site-id="5565-river-road"]').count(), 0);
  assert.match(await page.locator('#community-sources').innerText(), /county parcel and municipal layers agree/);
  await page.getByRole('button', { name: 'Open interactive map', exact: true }).click();
  await page.locator('.community-pin').first().waitFor();
  const hidden = await page.locator('.community-pin.is-nearby').evaluateAll((elements) => elements.every((e) => e.style.display === 'none')); assert(hidden);
  await page.getByRole('checkbox', { name: 'Show nearby points outside the boundary' }).check();
  await page.waitForFunction(() => [...document.querySelectorAll('.community-pin.is-nearby')].every((e) => e.style.display !== 'none'));
  assert(await page.locator('.community-pin.is-nearby').count() > 0);
  await page.getByRole('button', { name: 'Reset to boundary' }).click();
  await page.getByRole('button', { name: 'Return to location overview' }).click();
  assert(await page.locator('.community-overview svg').isVisible());
  await page.goto(base + '/search?q=Tonawanda');
  assert(await page.locator('h2').filter({ hasText: /^Communities$/ }).count() === 1);
  assert(await page.locator('a[href="/communities/town-of-tonawanda"]').count() > 0);
  assert(await page.locator('a[href="/communities/city-of-tonawanda"]').count() > 0);
  assert.equal((await context.request.get(base + '/communities/not-a-community')).status(), 404);
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width:390, height:844 } });
  const plain = await noJs.newPage();
  for (const slug of slugs) {
    await plain.goto(`${base}/communities/${slug}`);
    assert(await plain.locator('.community-overview svg').isVisible());
    assert(await plain.locator('#local-records a[href^="/sites/"]').count() > 0);
    await plain.locator('.community-nearby > summary').click();
    assert(await plain.locator('.community-nearby a').first().isVisible());
    assert(await plain.locator('#community-sources').isVisible());
  }
  await noJs.close();
  await page.goto(base + '/communities/hamburg');
  await page.pdf({ path:'tmp/communities/hamburg-print.pdf', format:'A4', printBackground:true });
  assert.deepEqual(errors, []);
  console.log('Community browser checks passed: 36 layouts, Town/City navigation and point separation, location-conflict disclosure, deferred interactive boundary map and nearby toggle, return to overview, community search, unknown-slug 404, no-JavaScript maps/lists/sources and printing.');
} finally { fs.writeFileSync('tmp/communities/browser-results.json', JSON.stringify({ results, errors }, null, 2)); await browser.close(); }
