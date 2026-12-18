import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const base = process.env.ATLAS_URL ?? 'http://localhost:3131';
const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH, headless: true, args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 }, reducedMotion: 'reduce', permissions: ['geolocation'], geolocation: { longitude: -78.879256, latitude: 42.8867082, accuracy: 25 } });
  // Test visits must not inflate the public counter or analytics reports.
  await context.route(/counterapi\.com|google-analytics|googletagmanager/, (route) => route.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  assert.equal((await page.goto(base, { waitUntil: 'domcontentloaded' })).status(), 200);
  assert.equal(await page.locator('.preview-banner').count(), 0);
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'index, follow');
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://www.wnyatlas.com');
  assert.equal(await page.locator('.discovery-desktop-nav .discovery-nav-group').count(), 6);
  const robots = await (await context.request.get(`${base}/robots.txt`)).text();
  assert.match(robots, /Allow: \//); assert(!robots.includes('Disallow: /'));
  await page.locator('.discovery-hero-actions a[href="#nearby"]').click();
  const input = page.locator('#nearby-address'); await input.fill('14202'); await input.press('Enter');
  await page.locator('.nearby-address-results button').first().click();
  assert.match(await page.locator('.nearby-active').innerText(), /ZIP 14202/);
  assert.match(await page.locator('.nearby-active').innerText(), /approximate ZIP-area center/);
  const counts = [];
  for (const radius of ['1', '5', '10']) {
    await page.locator('#nearby-radius').selectOption(radius);
    const count = Number((await page.locator('.nearby-active p').first().innerText()).match(/^\d+/)[0]); counts.push(count);
    const distances = (await page.locator('.map-site-list.is-nearby button > span:first-child').allTextContents()).filter((value) => /mi/.test(value)).map((value) => value.startsWith('<') ? 0 : Number.parseFloat(value));
    assert.deepEqual(distances, [...distances].sort((a, b) => a - b));
  }
  assert(counts[0] > 0 && counts[0] <= counts[1] && counts[1] <= counts[2]);
  await input.fill('65 Niagara Square Buffalo NY'); await input.press('Enter');
  await page.locator('.nearby-address-results button').first().click();
  assert.match(await page.locator('.nearby-active').innerText(), /Niagara Square/);
  assert(!page.url().includes('Niagara') && !page.url().includes('14202'));
  assert(!await page.evaluate(() => JSON.stringify({ history: history.state, local: { ...localStorage }, session: { ...sessionStorage } }).includes('Niagara Square')));
  await page.getByRole('button', { name: 'Use my location', exact: true }).click();
  await page.getByText('Within 10 miles of Your device location', { exact: true }).waitFor();
  await page.locator('#nearby-place').selectOption('canalside-north-aud-block');
  assert.match(await page.locator('.nearby-active').innerText(), /North Aud Block/);
  await page.getByRole('button', { name: 'Choose a point on map', exact: true }).click();
  const canvas = page.locator('.map-canvas'), box = await canvas.boundingBox();
  assert(box.height >= 360); await canvas.click({ position: { x: box.width / 2, y: box.height / 2 } });
  assert.match(await page.locator('.nearby-active').innerText(), /Chosen map point/);
  await page.getByRole('button', { name: 'Clear nearby search', exact: true }).click();
  assert.equal(await page.locator('.nearby-active').count(), 0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth + 1);
  for (const id of ['bethlehem-steel', 'canalside-north-aud-block', 'love-canal', 'leslie-street-asbestos-dump']) {
    assert.equal((await page.goto(`${base}/sites/${id}`, { waitUntil: 'domcontentloaded' })).status(), 200);
    assert.equal(await page.locator('.pilot-introduction').count(), 1);
    assert.equal(await page.locator('#sources').count(), 1);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  assert.deepEqual(errors, []);
  console.log(`Release checks passed at ${base}: production banner/indexing/canonical/robots, six navigation groups, live ZIP and address lookup, 1/5/10-mile nearest ordering, device/place/map origins, query privacy, clearing, mobile layout, four pilot pages and original source sections.`);
} finally { await browser.close(); }
