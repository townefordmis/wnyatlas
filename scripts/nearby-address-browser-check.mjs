import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH, headless: true, args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const base = process.env.ATLAS_URL ?? 'http://localhost:3130';
const feature = (p, coordinates = [-78.879256, 42.8867082]) => ({ geometry: { type: 'Point', coordinates }, properties: { countrycode: 'US', state: 'New York', city: 'Buffalo', ...p } });
const zip = feature({ name: '14202', osm_key: 'place', osm_value: 'postcode' });
const address = feature({ name: 'Buffalo City Hall', housenumber: '65', street: 'Niagara Square', postcode: '14202' });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 }, reducedMotion: 'reduce' });
  const queries = [], errors = [];
  await context.route('https://photon.komoot.io/api/**', async (route) => {
    const query = new URL(route.request().url()).searchParams.get('q'); queries.push(query);
    if (query === 'failure') return route.fulfill({ status: 503, body: '' });
    if (query === 'delayed') await new Promise((resolve) => setTimeout(resolve, 900));
    await route.fulfill({ json: { features: query === 'nomatch' ? [] : query === '14202' ? [zip] : [address] } }).catch(() => {});
  });
  const page = await context.newPage(); page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(`${base}/#nearby`, { waitUntil: 'domcontentloaded' });
  const input = page.locator('#nearby-address'), submit = page.getByRole('button', { name: 'Find address or ZIP', exact: true });
  await input.fill('14202'); await page.waitForTimeout(200); assert.equal(queries.length, 0, 'Typing must not send addresses');
  await input.press('Enter'); await page.getByRole('list', { name: 'Address matches' }).waitFor();
  assert.equal(await page.locator('.nearby-active').count(), 0, 'Require an explicit match choice');
  await page.locator('.nearby-address-results button').first().click();
  await page.locator('.nearby-active').waitFor();
  assert.match(await page.locator('.nearby-active').innerText(), /approximate ZIP-area center, not your address/);
  await page.locator('#nearby-radius').selectOption('1'); assert.match(await page.locator('.nearby-active').innerText(), /Within 1 mile/);
  assert(!page.url().includes('14202'));
  await input.fill('65 Niagara Square, Buffalo, NY'); await submit.click();
  await page.locator('.nearby-address-results button').first().click();
  assert.match(await page.locator('.nearby-active').innerText(), /Buffalo City Hall/);
  assert(!await page.evaluate(() => JSON.stringify(history.state).includes('Niagara Square')));
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  await input.fill('14202-1234'); await submit.click(); await page.locator('.nearby-address-results button').first().click();
  assert.equal(queries.at(-1), '14202');
  await input.fill('nomatch'); await submit.click(); await page.getByText('No Western New York matches found.', { exact: false }).waitFor();
  assert.match(await page.locator('.nearby-active').innerText(), /ZIP 14202/, 'Unsuccessful lookup preserves the current origin');
  await page.waitForTimeout(1250); await input.fill('failure'); await submit.click(); await page.getByText('Address lookup is unavailable or timed out.', { exact: false }).waitFor();
  await page.waitForTimeout(1250); await input.fill('delayed'); await submit.click();
  await page.locator('#nearby-place').selectOption('canalside-north-aud-block'); await page.waitForTimeout(1100);
  assert.equal(await page.locator('.nearby-address-results').count(), 0);
  assert.match(await page.locator('.nearby-active').innerText(), /North Aud Block/);
  for (const width of [320, 390, 768]) { await page.setViewportSize({ width, height: 900 }); await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth + 1); }
  await page.locator('#nearby').screenshot({ path: 'tmp/redesign/nearby-address-mobile.png' });
  await page.reload(); await input.waitFor(); assert.equal(await input.inputValue(), ''); assert.equal(await page.locator('.nearby-active').count(), 0);
  assert.deepEqual(errors, []); await context.close();
  // A real browser request verifies live provider CORS and both kinds of lookup.
  const live = await browser.newPage(); await live.goto(base);
  for (const query of ['14202', '65 Niagara Square Buffalo NY']) {
    const result = await live.evaluate(async (q) => { const url = new URL('https://photon.komoot.io/api/'); url.search = new URLSearchParams({ q, limit: '5', lang: 'en', bbox: '-80,41.8,-77,43.8', countrycode: 'US' }); const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer' }); return { status: response.status, data: await response.json() }; }, query);
    assert.equal(result.status, 200); assert(result.data.features.some((f) => f.properties.city === 'Buffalo'));
    await live.waitForTimeout(1300);
  }
  console.log('Address browser checks passed: submitted lookup only, explicit match selection, ZIP center/radius, address match, ZIP+4 normalization, empty/error fallback, cancellation on manual choice, private URL/history/storage, mobile reflow, reload clearing, and live Photon address/ZIP CORS.');
} finally { await browser.close(); }
