import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';

const origin=process.env.TEST_URL||'http://127.0.0.1:4180',checks=[],errors=[];
let failure;
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 const context=await browser.newContext(),page=await context.newPage();page.setDefaultNavigationTimeout(process.env.TEST_URL?60000:30000);page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});await page.goto(origin,{waitUntil:'domcontentloaded'});
  const intro=page.locator('.drn-why-us-text');
  await intro.scrollIntoViewIfNeeded();
  await intro.locator('.drn-motion-word').first().waitFor({state:'attached'});
  const moving=await intro.locator('.drn-motion-word').first().evaluate(e=>({opacity:Number(getComputedStyle(e).opacity),transform:getComputedStyle(e).transform}));
  assert.ok(moving.opacity<1);assert.notEqual(moving.transform,'none');
  await page.waitForTimeout(1050);assert.equal(await intro.locator('.drn-motion-word').count(),0);
  const row=page.locator('.drn-rewired-list-item').first(),text=row.locator('span').first();
  const before=await row.boundingBox();const original=await text.innerText();
  await row.scrollIntoViewIfNeeded();await text.locator('.drn-motion-word').first().waitFor({state:'attached'});
  assert.equal(await row.locator('.drn-motion-rule').count(),1);
  await page.screenshot({path:`reports/screenshots/steps-moving-${width}.png`});
  await page.waitForTimeout(1050);assert.equal(await text.innerText(),original);
  assert.ok(Math.abs((await row.boundingBox()).height-before.height)<1,'Step height changed after splitting');
  const color=await row.evaluate(e=>getComputedStyle(e,'::before').color);assert.equal(color,'rgb(51, 161, 224)');
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await row.scrollIntoViewIfNeeded();await page.waitForTimeout(80);
  assert.equal(await row.locator('.drn-motion-word').count(),0,'Text entrance replayed');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  checks.push({width,domContentLoadedMs:await page.evaluate(()=>Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)),introGsap:true,stepsGsap:true,accentRule:true,stableHeight:true,once:true});
 }
 const reduced=await browser.newContext({reducedMotion:'reduce'}),p=await reduced.newPage();
 await p.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});await p.locator('.drn-rewired-list-item').first().scrollIntoViewIfNeeded();
 assert.equal(await p.locator('.drn-motion-word').count(),0);assert.equal(await p.locator('.drn-motion-rule').count(),0);
 checks.push({reducedMotion:true});
 assert.deepEqual(errors,[]);console.log(JSON.stringify({checks,errors},null,2));
}catch(error){failure=error.message;throw error}finally{await browser.close();await fs.writeFile(process.env.TEST_URL?'reports/live-section-motion-check.json':'reports/section-motion-check.json',JSON.stringify({origin,checks,errors,failure:failure||null},null,2)+'\n')}
