import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';
const origin=process.env.TEST_URL||'http://127.0.0.1:4180',checks=[],errors=[],external=[];
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
await fs.mkdir('reports/screenshots',{recursive:true});
try{
 const c=await b.newContext(),p=await c.newPage();
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{const u=new URL(r.url());if(/^https?:$/.test(u.protocol)&&u.origin!==origin)external.push(u.href)});
 for(const width of[390,768,1440]){
  await p.setViewportSize({width,height:900});await p.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});
  const section=p.locator('.drn-why-us-root'),video=section.locator('video');
  assert.equal(await video.getAttribute('src'),null,'Offscreen film should defer loading');
  await video.scrollIntoViewIfNeeded();
  await p.waitForFunction(()=>{const v=document.querySelector('.drn-home-about-film video');return v.readyState>=2&&!v.paused&&v.currentTime>0},{timeout:20000});
  const frame=await p.locator('.drn-home-about-film').boundingBox();assert.ok(frame.height>=200);
  const before=await video.evaluate(v=>v.currentTime);await p.waitForTimeout(250);assert.ok(await video.evaluate(v=>v.currentTime)>before);
  assert.equal(await section.locator('[data-darna-video-toggle],button').count(),0);
  await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForFunction(()=>document.querySelector('.drn-home-about-film video').paused);await video.scrollIntoViewIfNeeded();await p.waitForFunction(()=>!document.querySelector('.drn-home-about-film video').paused);
  await section.evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY-100,behavior:'instant'}));await p.waitForTimeout(1000);
  assert.equal(await p.getByRole('link',{name:'About our approach'}).getAttribute('href'),'/about');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.screenshot({path:`reports/screenshots/home-about-${width}.png`});
  checks.push({width,playing:true,noOverlayButton:true,viewportPauseResume:true,stableFrameHeight:Math.round(frame.height)});
 }
 const reduced=await b.newContext({reducedMotion:'reduce'}),q=await reduced.newPage();
 await q.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});await q.locator('.drn-home-about-film').scrollIntoViewIfNeeded();await q.waitForTimeout(350);
 assert.equal(await q.locator('.drn-home-about-film video').evaluate(v=>v.paused),true);assert.equal(await q.locator('.drn-home-about-film video').evaluate(v=>v.controls),true);await q.locator('.drn-home-about-film video').evaluate(v=>v.play());await q.waitForFunction(()=>!document.querySelector('.drn-home-about-film video').paused);
 checks.push({reducedMotionWaitsForManualPlay:true});
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log(JSON.stringify({checks,errors,external},null,2));
}finally{await b.close();await fs.writeFile('reports/home-about-check.json',JSON.stringify({origin,checks,errors,external},null,2)+'\n')}
