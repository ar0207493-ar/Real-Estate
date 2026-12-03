import assert from 'node:assert/strict';import fs from 'node:fs/promises';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';
const origin=process.env.TEST_URL||'http://127.0.0.1:4180',checks=[],errors=[],b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{const p=await b.newPage();p.on('pageerror',e=>errors.push(e.message));
for(const width of[390,1440]){await p.setViewportSize({width,height:900});await p.goto(origin,{waitUntil:'domcontentloaded',timeout:60000});await p.mouse.move(width*.5,600);assert.equal(await p.locator('.drn-house-particles').count(),0);
const carousel=p.locator('.drn-testimonials-carousel');await carousel.scrollIntoViewIfNeeded();const height=(await carousel.boundingBox()).height;
await p.getByRole('button',{name:'Show story 2',exact:true}).click();
await p.waitForFunction(()=>{const e=document.querySelector('.drn-fast-review-current');return +getComputedStyle(e).opacity<.95&&+getComputedStyle(e).opacity>0});
await p.waitForFunction(()=>document.querySelector('.drn-fast-review-nav button:nth-child(2)').getAttribute('aria-current')==='true');
await p.waitForFunction(()=>{const e=document.querySelector('.drn-fast-review-current');return +getComputedStyle(e).opacity<.95&&+getComputedStyle(e).opacity>0});
await p.waitForTimeout(750);assert.ok(Math.abs((await carousel.boundingBox()).height-height)<1);
await p.getByRole('button',{name:'Show story 1',exact:true}).click();await p.waitForTimeout(800);assert.equal(await p.getByRole('button',{name:'Show story 1',exact:true}).getAttribute('aria-current'),'true');
await p.getByRole('button',{name:'Show story 4',exact:true}).click();await p.getByRole('button',{name:'Show story 3',exact:true}).click();await p.waitForTimeout(1600);assert.equal(await p.getByRole('button',{name:'Show story 3',exact:true}).getAttribute('aria-current'),'true');
checks.push({width,noParticles:true,outgoingAndIncomingOpacity:true,stableHeight:true,reverseAndRapidClicks:true})}
assert.deepEqual(errors,[]);console.log(JSON.stringify({checks,errors},null,2));
}finally{await b.close();await fs.writeFile(process.env.TEST_URL?'reports/live-review-transition-check.json':'reports/review-transition-check.json',JSON.stringify({origin,checks,errors},null,2)+'\n')}
