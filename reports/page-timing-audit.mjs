import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';

const origin='https://darna-real-estate-amber.vercel.app';
const manifest=JSON.parse(await fs.readFile('site/manifest.json','utf8'));
const main=['/','/about','/services','/agents','/search','/join','/blog','/press-and-media','/neighborhoods','/contact'];
const report={origin,date:'2026-12-01',startedAt:new Date().toISOString(),method:'Fresh temporary browser context (empty HTTP cache) for each navigation. Desktop 1440×900 and mobile viewport 390×844, normal motion, this connection without synthetic throttling. Main pages sampled three times per viewport; remaining routes once on desktop. Initial images ready means visible image elements decoded plus fonts ready, not below-fold media or animation completion. Full-page image audit scrolls the document and allows up to 10 seconds for remaining images. Missing sources are failures, not excluded from ready checks.',samples:[],scrollAudit:[],external:[],errors:[]};
const median=a=>{a=[...a].sort((a,b)=>a-b);return a[Math.floor(a.length/2)]};
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
await fs.mkdir('reports/screenshots',{recursive:true});
async function sample(route,device,run,scroll=false){
 const context=await browser.newContext({viewport:device==='Desktop'?{width:1440,height:900}:{width:390,height:844}});
 const page=await context.newPage(),requests=[],failed=[];
 page.on('pageerror',e=>report.errors.push({route,device,message:e.message}));
 page.on('request',r=>{const u=new URL(r.url());if(/^https?:$/.test(u.protocol)){requests.push({url:r.url(),type:r.resourceType()});if(u.origin!==origin)report.external.push({route,url:r.url()})}});
 page.on('response',r=>{if(r.status()>=400)failed.push({url:r.url(),status:r.status()})});
 await page.addInitScript(()=>{
  window.__darnaLCP=0;
  try{new PerformanceObserver(list=>{for(const e of list.getEntries())window.__darnaLCP=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch{}
 });
 const row={route,device,run};
 try{
  const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:45000});row.status=response.status();
  await page.waitForFunction(()=>{
   const candidates=[...document.images].filter(e=>{const r=e.getBoundingClientRect();return r.width>5&&r.height>5&&r.top<innerHeight&&r.bottom>0&&r.left<innerWidth&&r.right>0&&!e.closest('[aria-hidden="true"],dialog:not([open]),[hidden]')});
   return document.fonts.status==='loaded'&&candidates.every(e=>e.complete&&e.naturalWidth>0);
  },null,{timeout:15000}).then(()=>row.initialImagesAndFontsReadyMs=null).catch(()=>row.initialImagesAndFontsTimeout=true);
  if(!row.initialImagesAndFontsTimeout)row.initialImagesAndFontsReadyMs=await page.evaluate(()=>Math.round(performance.now()));
  await page.waitForTimeout(150);
  Object.assign(row,await page.evaluate(()=>{
   const n=performance.getEntriesByType('navigation')[0];
   return{ttfbMs:Math.round(n.responseStart),domContentLoadedMs:Math.round(n.domContentLoadedEventEnd),loadEventMs:n.loadEventEnd?Math.round(n.loadEventEnd):null,observedLCPMs:Math.round(window.__darnaLCP),title:document.title};
  }));
  row.scripts=requests.filter(r=>r.type==='script').length;row.stylesheets=requests.filter(r=>r.type==='stylesheet').length;
  row.requestFailures=failed;
  if(scroll){
   for(let top=0;top<await page.evaluate(()=>document.documentElement.scrollHeight);top+=700){await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),top);await page.waitForTimeout(130)}
   await page.waitForFunction(()=>[...document.images].filter(e=>!e.closest('header,footer,dialog,[hidden]')&&e.getBoundingClientRect().width>5).every(e=>e.complete),null,{timeout:10000}).catch(()=>{});
   const audit=await page.locator('main img').evaluateAll(images=>images.filter(e=>!e.closest('dialog,[hidden]')&&e.getBoundingClientRect().width>5).map(e=>({alt:e.alt,src:e.getAttribute('src'),currentSrc:e.currentSrc,complete:e.complete,naturalWidth:e.naturalWidth,box:{width:Math.round(e.getBoundingClientRect().width),height:Math.round(e.getBoundingClientRect().height)}})));
   const broken=audit.filter(i=>!i.currentSrc||!i.complete||!i.naturalWidth);
   report.scrollAudit.push({route,images:audit.length,broken,requestFailures:failed});
   console.log('SCROLL',route,'images',audit.length,'broken',broken.length);
   if(route==='/'){
    const target=page.locator('.darna-latest-posts-item').first();await target.scrollIntoViewIfNeeded();await page.screenshot({path:'reports/screenshots/home-article-images-2026-12-01.png'});
   }
  }
 }catch(e){row.error=e.message.split('\n')[0]}
 finally{report.samples.push(row);console.log(JSON.stringify(row));await context.close();await fs.writeFile('reports/page-timing-diagnosis.json',JSON.stringify(report,null,2))}
}
try{
 // First desktop pass also checks every image after scrolling.
 for(const route of main)await sample(route,'Desktop',1,true);
 for(let run=2;run<=3;run++)for(const route of main)await sample(route,'Desktop',run);
 for(let run=1;run<=3;run++)for(const route of main)await sample(route,'Mobile',run);
 for(const route of Object.keys(manifest.pages).filter(p=>!main.includes(p)))await sample(route,'Desktop',1);
}finally{
 await browser.close();report.finishedAt=new Date().toISOString();
 report.summary=main.map(route=>({route,...Object.fromEntries(['Desktop','Mobile'].map(device=>{
  const s=report.samples.filter(s=>s.route===route&&s.device===device&&!s.error);
  return[device,{runs:s.length,medianDomMs:median(s.map(x=>x.domContentLoadedMs)),rangeDomMs:[Math.min(...s.map(x=>x.domContentLoadedMs)),Math.max(...s.map(x=>x.domContentLoadedMs))],medianInitialImagesMs:median(s.filter(x=>!x.initialImagesAndFontsTimeout).map(x=>x.initialImagesAndFontsReadyMs)),timeouts:s.filter(x=>x.initialImagesAndFontsTimeout).length}];
 }))}));
 await fs.writeFile('reports/page-timing-diagnosis.json',JSON.stringify(report,null,2));
 const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
 const columns=['route','device','run','status','ttfbMs','domContentLoadedMs','initialImagesAndFontsReadyMs','loadEventMs','observedLCPMs','error'];
 await fs.writeFile('reports/page-timing-2026-12-01.csv',[columns.join(','),...report.samples.map(s=>columns.map(c=>quote(s[c])).join(','))].join('\n')+'\n');
 console.log('SUMMARY',JSON.stringify(report.summary));
}
