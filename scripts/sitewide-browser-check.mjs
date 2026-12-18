import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const base = process.env.ATLAS_URL ?? 'http://localhost:3130';
const manifest = JSON.parse(fs.readFileSync('tmp/sitewide/baseline.json', 'utf8'));
const pages = manifest.pages.filter((page) => page.status === 200 && page.url.startsWith('/') && !/[.?]/.test(page.url));
const templates = fs.readdirSync('src/app', { recursive: true }).filter((file) => file.replaceAll('\\', '/').endsWith('page.tsx')).map((file) => '/' + file.replaceAll('\\', '/').replace(/\/?page\.tsx$/, ''));
const preferred = { '/accountability/[id]': '/accountability/love-canal-disclosure', '/chemicals/[id]': '/chemicals/pfas' };
const routes = [...new Set(templates.map((template) => preferred[template] ?? pages.find((page) => (!template.includes('[') || !templates.includes(page.url)) && new RegExp('^' + template.replace(/\[[^\]]+\]/g, '[^/]+') + '/?$').test(page.url))?.url).filter(Boolean).concat(['/sites/tonawanda-coke', '/sites/canalside-north-aud-block', '/sites/love-canal', '/sites/leslie-street-asbestos-dump']))];
fs.mkdirSync('tmp/sitewide', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH, headless: true, args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [], layouts = [], failures = [];
const interactionsOnly = process.argv.includes('--interactions-only');
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await context.route(/counterapi\.com|google-analytics|googletagmanager/, (route) => route.abort());
  const page = await context.newPage(); page.on('pageerror', (error) => errors.push({ url: page.url(), error: error.message }));
  for (const width of interactionsOnly ? [] : [1440, 390, 320, 768]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      if (response.status() !== 200) { failures.push(`${route}: HTTP ${response.status()}`); continue; }
      if (route !== '/') await page.locator('.page-reading-tools').waitFor();
      await page.waitForTimeout(100);
      const state = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
        return { overflow: document.documentElement.scrollWidth > innerWidth + 1, h1: document.querySelectorAll('h1').length, duplicates: ids.filter((id, index) => ids.indexOf(id) !== index), brokenContents: [...document.querySelectorAll('.reading-contents a')].filter((link) => !document.getElementById(link.hash.slice(1))).map((link) => link.hash) };
      });
      layouts.push({ route, width, ...state });
      if (state.overflow || state.h1 !== 1 || state.duplicates.length || state.brokenContents.length) failures.push(`${route} at ${width}: ${JSON.stringify(state)}`);
      if ([1440, 390].includes(width) && ['/sites/tonawanda-coke', '/research/early-industry', '/accountability/love-canal-disclosure', '/chemicals/pfas', '/places'].includes(route)) await page.screenshot({ path: `tmp/sitewide/${route.replaceAll('/', '_')}-${width}.png` });
    }
    console.log(`Checked ${routes.length} route families at ${width}px`);
  }
  await page.goto(base + '/methodology');
  const contents = page.locator('.reading-contents'); await contents.locator('summary').click();
  await contents.locator('a').first().focus(); await page.keyboard.press('Escape');
  assert.equal(await contents.getAttribute('open'), null);
  assert(await contents.locator('summary').evaluate((element) => element === document.activeElement));
  await contents.locator('summary').click(); await contents.locator('a').first().click();
  assert.match(page.url(), /#reading-section-/);
  await page.waitForFunction(() => document.activeElement.id === location.hash.slice(1));
  await page.reload(); await page.waitForTimeout(200);
  assert(await page.evaluate(() => document.getElementById(location.hash.slice(1)) !== null));
  await page.locator('.reading-tool-links a[href="/places"]').click(); await page.waitForURL('**/places');
  await page.locator('.reading-tool-links a[href="/#map"]').click(); await page.waitForURL('**/#map');
  await page.locator('.atlas-native-marker').first().waitFor();
  assert.equal(await page.locator('.atlas-native-marker').count(), 235);
  await page.goto(base + '/sites/tonawanda-coke#cleanup');
  await page.locator('#cleanup').waitFor();
  assert(await page.locator('#cleanup').isVisible());
  await page.pdf({ path: 'tmp/sitewide/tonawanda-coke-print.pdf', format: 'A4', printBackground: true });
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const plain = await noJs.newPage();
  for (const route of ['/sites/tonawanda-coke', '/sites/3800-highland-avenue-sanitizer-removal', '/research/early-industry', '/accountability/love-canal-disclosure', '/chemicals/pfas']) {
    await plain.goto(base + route); assert.equal(await plain.locator('h1').count(), 1);
    if (route.startsWith('/sites/')) { assert(await plain.locator('#full-research-record').isVisible()); assert(await plain.locator('#sources').isVisible()); }
    assert((await plain.locator('main').innerText()).length > 1000);
  }
  await noJs.close();
  assert.deepEqual(errors, []); assert.deepEqual(failures, []);
  console.log(interactionsOnly ? 'Interaction checks passed: contents links and Escape/focus, deep-link reload, client navigation back to all 235 map markers, original deep links, no-JavaScript research and print generation.' : `Sitewide checks passed: ${layouts.length} layouts across ${routes.length} route families, unique headings/IDs, working contents links and Escape/focus, original deep links, no-JavaScript research and print generation.`);
} finally {
  fs.writeFileSync(`tmp/sitewide/${interactionsOnly ? 'browser-interaction-results' : 'browser-results'}.json`, JSON.stringify({ routes, layouts, failures, errors }, null, 2));
  await browser.close();
}
