import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';

const origin = process.env.TEST_URL || 'http://127.0.0.1:4180';
const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const errors = [], checks = [];
let failure;
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await fs.mkdir('reports/screenshots',{recursive:true});
  for (const width of [390,1440]) {
    await page.setViewportSize({width,height:900});
    await page.goto(origin,{waitUntil:'domcontentloaded'});
    await page.locator('.darna-banner-char').first().waitFor({state:'attached'});
    assert.equal(await page.locator('.darna-banner-char').count(),11);
    await page.waitForTimeout(180);
    await page.screenshot({path:`reports/screenshots/banner-characters-${width}.png`});
    await page.waitForTimeout(850);
    assert.equal(await page.locator('.darna-banner-char').count(),0);
    assert.equal(await page.locator('h1').getAttribute('aria-label'),'Darna Living');
    const photo = page.locator('.darna-arrows-section-arrow img').first();
    await photo.scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>document.querySelector('.darna-arrows-section-arrow img').dataset.darnaImagePlayed==='true');
    await page.waitForTimeout(120);
    const during = await photo.evaluate(e=>({clip:getComputedStyle(e).clipPath,opacity:getComputedStyle(e).opacity,transform:getComputedStyle(e).transform,natural:e.naturalWidth}));
    assert.equal(during.opacity,'1');
    assert.equal(during.transform,'none');
    assert.ok(during.natural>0);
    assert.ok(!during.clip.includes('100% 100%, 0px 100%'),during.clip);
    await page.waitForTimeout(1350);
    const full = await photo.evaluate(e=>getComputedStyle(e).clipPath);
    assert.match(full,/100% 100%/);
    await page.screenshot({path:`reports/screenshots/image-reveal-${width}.png`});
    await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    await photo.scrollIntoViewIfNeeded();
    assert.equal(await photo.evaluate(e=>getComputedStyle(e).clipPath),full);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    checks.push({width,characters:11,restoredText:true,imageReveal:true,replay:false});
  }
  await page.goto(origin,{waitUntil:'domcontentloaded'});
  await page.locator('.darna-banner-char').first().waitFor({state:'attached'});
  await page.setViewportSize({width:768,height:900});
  await page.waitForTimeout(400);
  assert.equal(await page.locator('.darna-banner-char').count(),0);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  checks.push({resizeDuringHeading:true});
  for (const path of ['/about','/services','/agents','/blog','/press-and-media','/neighborhoods','/contact']) {
    await page.goto(origin+path,{waitUntil:'domcontentloaded'});
    await page.locator('main .darna-motion-image').first().waitFor({state:'attached'});
    assert.ok(await page.locator('main .darna-motion-image').count()>0,path);
    const candidates = page.locator('main .darna-motion-image');
    const indices = await candidates.evaluateAll(es=>es.flatMap((e,i)=>{
      const r=e.getBoundingClientRect();
      return r.width>=100&&r.height>=100&&getComputedStyle(e).visibility==='visible'?[i]:[];
    }));
    assert.ok(indices.length>0,path);
    const photo = candidates.nth(indices[Math.min(1,indices.length-1)]);
    await photo.scrollIntoViewIfNeeded();
    await page.waitForFunction(e=>e.complete&&e.naturalWidth>0,await photo.elementHandle());
    await page.waitForTimeout(1400);
    assert.equal(await photo.evaluate(e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})),true,path);
    assert.match(await photo.evaluate(e=>getComputedStyle(e).clipPath),/100% 100%/);
    if (path === '/services') {
      const legacy = page.locator('.darna-discover-card-image img').first();
      await legacy.scrollIntoViewIfNeeded();
      await page.waitForFunction(e=>e.complete&&e.naturalWidth>0,await legacy.elementHandle());
      await page.waitForTimeout(1400);
      assert.equal(await legacy.getAttribute('data-darna-motion-image'),'true');
      assert.equal(await legacy.evaluate(e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})),true);
      assert.match(await legacy.evaluate(e=>getComputedStyle(e).clipPath),/100% 100%/);
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path);
    checks.push({path,imageMotion:true});
  }
  await page.goto(origin+'/blog',{waitUntil:'domcontentloaded'});
  await page.locator('.darna-blog-photo-base[data-darna-motion-image]').first().waitFor({state:'attached'});
  await page.getByRole('button',{name:'Next featured story',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('[data-darna-photo-index]')?.dataset.darnaPhotoIndex==='1');
  assert.equal(await page.locator('.darna-blog-photo-layer').evaluate(e=>e.classList.contains('darna-motion-image')),false);
  checks.push({blogDirectionalSliderPreserved:true});

  const delayed = await browser.newContext({viewport:{width:390,height:900}});
  let release;
  const gate = new Promise(resolve=>{release=resolve});
  await delayed.route('**/perf/images/**',async route=>{await gate;await route.continue()});
  const loading = await delayed.newPage();
  await loading.goto(origin,{waitUntil:'domcontentloaded'});
  const pending = loading.locator('.darna-arrows-section-arrow img').first();
  await pending.scrollIntoViewIfNeeded();
  assert.equal(await pending.evaluate(e=>e.naturalWidth),0);
  assert.match(await pending.evaluate(e=>getComputedStyle(e).clipPath),/100% 100%/);
  release();
  await loading.waitForFunction(()=>document.querySelector('.darna-arrows-section-arrow img').dataset.darnaImagePlayed==='true');
  await loading.waitForTimeout(1400);
  assert.match(await pending.evaluate(e=>getComputedStyle(e).clipPath),/100% 100%/);
  await delayed.close();
  checks.push({slowPhotoNeverStuckHidden:true});
  const held = await browser.newContext({viewport:{width:768,height:900}});
  let finishImages;
  const heldImages = new Promise(resolve=>{finishImages=resolve});
  await held.route('**/*',async route=>{
    if(route.request().resourceType()==='image') await heldImages;
    await route.continue();
  });
  const subpage = await held.newPage();
  await subpage.goto(origin+'/agents',{waitUntil:'domcontentloaded'});
  await subpage.locator('main .darna-motion-image').first().waitFor({state:'attached'});
  assert.notEqual(await subpage.evaluate(()=>document.readyState),'complete');
  finishImages();
  await subpage.waitForLoadState('load');
  await held.close();
  checks.push({reactPhotosDoNotWaitForAllMedia:true});
  const reduced = await browser.newContext({reducedMotion:'reduce',viewport:{width:390,height:900}});
  const quiet = await reduced.newPage();
  await quiet.goto(origin,{waitUntil:'load'});
  const image = quiet.locator('.darna-arrows-section-arrow img').first();
  await image.scrollIntoViewIfNeeded();
  assert.equal(await quiet.locator('.darna-banner-char').count(),0);
  assert.equal(await image.evaluate(e=>getComputedStyle(e).clipPath),'none');
  checks.push({reducedMotion:true});
  assert.deepEqual(errors,[]);
} catch (error) {
  failure = error.message;
  throw error;
} finally {
  await browser.close();
  await fs.writeFile('reports/motion-check.json',JSON.stringify({origin,checks,errors,...(failure?{failure}:{})},null,2));
}
console.log(JSON.stringify({checks,errors},null,2));
