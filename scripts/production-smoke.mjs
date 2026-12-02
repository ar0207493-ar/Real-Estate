import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';

const origin = process.env.TEST_URL || 'https://darna-real-estate-amber.vercel.app';
const manifest = JSON.parse(await fs.readFile('site/manifest.json', 'utf8'));
const result = {origin, checkedAt: new Date().toISOString(), pages: 0};
for (const route of Object.keys(manifest.pages)) {
  const response = await fetch(origin + route);
  assert.equal(response.status, 200, route);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.ok(!(await response.text()).includes('Internal server error'), route);
  result.pages++;
}
for (const file of ['robots.txt', 'sitemap.xml']) {
  const response = await fetch(origin + '/' + file);
  assert.equal(response.status, 200, file);
  assert.ok((await response.text()).includes(origin));
  result[file] = true;
}
const rsc = await fetch(origin + '/blog', {headers: {RSC: '1'}});
assert.equal(rsc.status, 200);
assert.match(rsc.headers.get('content-type'), /text\/html/);
result.legacyFrameworkRemoved = true;
const rentals = await fetch(origin + '/api/properties?Type=rent').then(r => r.json());
assert.equal(rentals.TOTAL_COUNT, 4);
result.rentalCount = rentals.TOTAL_COUNT;

const browser = await chromium.launch({executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true});
try {
  const context = await browser.newContext({viewport: {width: 390, height: 900}, reducedMotion: 'reduce'});
  const page = await context.newPage();
  const errors = [], remote = [];
  page.on('pageerror', e => errors.push(e.message));
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (/^https?:$/.test(url.protocol) && url.origin !== origin) {
      remote.push(url.href);
      return route.abort();
    }
    return route.continue();
  });
  await page.goto(origin, {waitUntil: 'networkidle'});
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('script[src]').count(), 1);
  assert.ok(await page.locator('h1').isVisible());
  const carousel = page.locator('.drn-testimonials-carousel');
  await carousel.scrollIntoViewIfNeeded();
  const before = (await carousel.boundingBox()).height;
  await page.getByRole('button', {name: 'Show story 4', exact: true}).click();
  await page.waitForFunction(() => document.querySelector('.drn-fast-review-nav button:nth-child(4)').getAttribute('aria-current') === 'true');
  const after = (await carousel.boundingBox()).height;
  assert.ok(Math.abs(before - after) < 1, `Story height changed: ${before} to ${after}`);
  result.reducedMotionAndStableStoryHeight = true;

  await page.goto(origin + '/contact', {waitUntil: 'networkidle'});
  const form = page.locator('.drn-contact-form');
  assert.equal(await form.evaluate(e => e.checkValidity()), false);
  await form.getByLabel('Full name').fill('Darna Preview Check');
  await form.getByLabel('Email address').fill('preview@example.com');
  await form.getByLabel('How can we help?').selectOption('Buying a home');
  await form.getByLabel('Your message').fill('A preview enquiry to check the property presentation form.');
  await form.getByRole('button', {name: 'Submit enquiry'}).click();
  await page.getByRole('status').filter({hasText: 'No email has been sent.'}).waitFor();
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('darna.enquiries.v1'))[0].email), 'preview@example.com');
  await page.reload({waitUntil: 'networkidle'});
  assert.ok(await page.getByRole('heading', {name: 'Let’s talk about your next move.'}).isVisible());
  result.contactValidationStorageAndRefresh = true;
  assert.deepEqual(remote, []);
  assert.deepEqual(errors, []);
  result.remoteRequests = remote;
  result.browserErrors = errors;
} finally {
  await browser.close();
}
await fs.writeFile('reports/final-route-check.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
