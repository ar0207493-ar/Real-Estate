import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';
const origin=process.env.TEST_URL||'http://127.0.0.1:4180',checks=[],errors=[],b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 for(const width of[1024,1440]){
  const c=await b.newContext({viewport:{width,height:900}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
  await p.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});
  const house=p.locator('.drn-top-banner-foreground');await house.locator('img').evaluate(e=>e.decode());await p.waitForTimeout(1000);
  assert.equal(await p.locator('.drn-house-particles').count(),0,'Canvas allocated before interaction');
  const box=await house.boundingBox(),x=box.x+box.width*.5,y=box.y+box.height*.6;
  await p.mouse.move(x,y);await p.waitForFunction(()=>document.querySelector('.drn-top-banner-foreground').dataset.darnaParticlesActive==='true');
  assert.ok(await house.evaluate(e=>Number(e.dataset.darnaParticleCount)>0));
  const alpha=await p.locator('.drn-house-particles').evaluate(e=>{const d=e.getContext('2d').getImageData(0,0,e.width,e.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n});assert.ok(alpha>100);
  await p.screenshot({path:`reports/screenshots/house-scatter-${width}.png`});
  await p.mouse.move(0,0);await p.waitForFunction(()=>!document.querySelector('.drn-top-banner-foreground').dataset.darnaParticlesActive,{timeout:10000});
  assert.equal(await house.getAttribute('data-darna-particle-count'),'0');
  await p.mouse.move(x+20,y);await p.waitForTimeout(40);await p.setViewportSize({width:width-40,height:850});await p.waitForTimeout(150);assert.equal(await p.locator('.drn-house-particles').count(),0);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await c.close();checks.push({width,photoPixelsSampled:true,scatterRendered:true,returnsToOrigin:true,idleLoopStops:true,resizeReset:true});
 }
 for(const options of[{reducedMotion:'reduce'},{hasTouch:true,isMobile:true,viewport:{width:390,height:844}}]){
  const c=await b.newContext(options),p=await c.newPage();await p.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});await p.mouse.move(500,600);await p.waitForTimeout(150);assert.equal(await p.locator('.drn-house-particles').count(),0);await c.close();
 }
 checks.push({reducedMotionAndTouchSkipParticles:true});assert.deepEqual(errors,[]);console.log(JSON.stringify({checks,errors},null,2));
}finally{await b.close();await fs.writeFile(process.env.TEST_URL?'reports/live-house-particles-check.json':'reports/house-particles-check.json',JSON.stringify({origin,checks,errors},null,2)+'\n')}
