import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';

const origin=process.env.TEST_URL||'http://127.0.0.1:4180';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const errors=[],external=[],checks=[],videoRequests=[];
await fs.mkdir('reports/screenshots',{recursive:true});
try{
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 const page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 page.on('request',r=>{const u=new URL(r.url());if(/^https?:$/.test(u.protocol)&&u.origin!==origin)external.push(u.href);if(u.pathname.startsWith('/perf/media/'))videoRequests.push(u.href)});
 async function open(path){await page.goto(origin+path,{waitUntil:'networkidle'});assert.equal(await page.locator('script[src]').count(),1);assert.equal(await page.locator('link[rel=stylesheet]').count(),1)}
 await open('/search');
 await page.getByLabel('Property status',{exact:true}).selectOption('For Rent');
 assert.equal(await page.locator('.darna-collection-card').count(),4);
 await page.getByLabel('Sort properties',{exact:true}).selectOption('Price: low to high');
 await page.locator('.darna-collection-image').first().click();
 const property=page.getByRole('dialog',{name:'Property details'});await property.waitFor({state:'visible'});
 const photo=await property.locator('img').getAttribute('src');
 await property.getByRole('button',{name:'Next property photo'}).click();
 assert.notEqual(await property.locator('img').getAttribute('src'),photo);
 await property.getByRole('button',{name:'Close property details'}).click();
 await page.getByLabel('Search the collection',{exact:true}).fill('zz-no-property');
 await page.getByRole('heading',{name:'No matching homes'}).waitFor();
 checks.push('Property filtering, sorting, photo gallery and empty results');

 await open('/agents');
 const featured=page.locator('#darna-featured-agents');
 await featured.locator('.darna-agent-tile').first().click();
 await page.locator('.darna-agent-profile[open]').waitFor({state:'visible'});
 await page.getByRole('button',{name:'Close agent profile'}).first().click();
 await page.getByLabel('Search Darna advisors').fill('zz-no-advisor');
 await featured.getByRole('heading',{name:'No matching profiles'}).waitFor();
 await featured.getByRole('button',{name:'Clear filters'}).click();
 assert.ok(await featured.locator('.darna-agent-tile').count()>0);
 checks.push('Advisor search, clear filters and profile modal');

 await open('/blog');
 await page.getByRole('button',{name:'Next article page',exact:true}).click();
 await page.getByRole('button',{name:'Article page 2',exact:true}).getAttribute('aria-current').then(v=>assert.equal(v,'page'));
 const article=page.locator('.darna-blog-story h3 a').first(),title=await article.textContent();
 await article.click();await page.waitForLoadState('networkidle');
 assert.ok((await page.locator('h1').innerText()).includes(title.trim()));
 checks.push('Blog pagination and full article navigation');

 await open('/press-and-media');
 await page.locator('.darna-press-feature-image').first().click();
 await page.locator('.darna-press-article[open]').waitFor({state:'visible'});
 assert.ok((await page.locator('.darna-press-article-body').innerText()).length>100);
 await page.getByRole('button',{name:'Close article',exact:true}).click();
 checks.push('Press article modal');

 await open('/neighborhoods');
 await page.getByLabel('Search neighborhood guides').fill('zz-no-guide');
 await page.getByRole('heading',{name:'No matching guides'}).waitFor();
 await page.getByRole('button',{name:'Show all guides'}).click();
 await page.locator('.darna-places-card h3 a').first().click();
 await page.waitForLoadState('networkidle');
 assert.match(new URL(page.url()).pathname,/^\/neighborhoods\//);
 checks.push('Neighborhood search, reset and guide navigation');

 await open('/about');
 const videoInfo=await page.locator('video').evaluateAll(v=>v.map(e=>({src:e.getAttribute('src'),data:e.dataset.src,autoplay:e.autoplay})));
 assert.ok(videoInfo.length>0);assert.ok(videoInfo.every(v=>(v.src===null||v.src===v.data)&&!v.autoplay&&v.data.startsWith('/perf/media/')));
 assert.deepEqual(videoRequests,[],'Reduced-motion videos must wait for manual play');
 assert.equal(new Set(videoInfo.map(v=>v.data)).size,1);
 const viewport=page.locator('.darna-native-carousel').first();
 await viewport.scrollIntoViewIfNeeded();
 const slider=page.locator('.darna-progress-slider-progress-slider').first();
 await slider.getByRole('button',{name:'Next team members'}).click();
 await page.waitForFunction(()=>document.querySelector('.darna-native-carousel').scrollLeft>10);
 const film=await fetch(origin+videoInfo[0].data,{headers:{Range:'bytes=0-127'}});
 assert.equal(film.status,206);assert.match(film.headers.get('content-type'),/video\/webm/);
 assert.match(film.headers.get('cache-control'),/immutable/);assert.equal((await film.arrayBuffer()).byteLength,128);
 checks.push('Team carousel; deferred, shared, cacheable video with byte ranges');

 await open('/services');
 const stories=page.locator('.darna-stories-pagination-item');
 await stories.nth(1).click();
 assert.equal(await page.locator('.darna-stories-story').nth(1).getAttribute('aria-hidden'),'false');
 checks.push('Services story tabs');

 for(const path of ['/about','/services','/agents','/search','/blog','/press-and-media','/neighborhoods','/contact']){
  await open(path);
  for(const width of [390,1440]){
   await page.setViewportSize({width,height:900});await page.evaluate(()=>document.fonts.ready);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' overflow '+width);
   await page.screenshot({path:`reports/screenshots/pages-${path.slice(1)}-${width}.png`});
  }
  await page.getByRole('button',{name:'Open navigation',exact:true}).click();
  await page.getByRole('dialog',{name:'Site menu',exact:true}).waitFor({state:'visible'});
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.darna-top-navigation-panel').getAttribute('aria-hidden'),'true');
 }
 checks.push('Eight page types at mobile/desktop widths, header menu and Escape');
 await page.locator('footer input[type=email]').fill('preview@example.com');
 await page.getByRole('button',{name:'Subscribe to Darna updates'}).click();
 await page.locator('#darna-newsletter-notice[open]').waitFor({state:'visible'});
 checks.push('Newsletter preview notice');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log(JSON.stringify({origin,checks,errors,external},null,2));
}finally{await fs.writeFile('reports/pages-regression.json',JSON.stringify({origin,checks,errors,external},null,2));await browser.close()}
