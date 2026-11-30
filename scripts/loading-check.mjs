import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs';

const origin=process.env.TEST_URL||'https://darna-real-estate-amber.vercel.app';
const results=[],errors=[],external=[];
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 for(const path of ['/','/about','/services','/agents','/search','/blog','/neighborhoods','/contact']){
  // A new temporary context per route gives each page an empty HTTP cache.
  const context=await browser.newContext({viewport:{width:1440,height:900}}),page=await context.newPage(),requests=[];
  page.on('pageerror',e=>errors.push({path,message:e.message}));
  page.on('request',r=>{const u=new URL(r.url());if(!/^https?:$/.test(u.protocol))return;requests.push({url:u.href,type:r.resourceType()});if(u.origin!==origin)external.push(u.href)});
  await page.goto(origin+path,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForTimeout(2500);
  const timing=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return{domContentLoadedMs:Math.round(n.domContentLoadedEventEnd),beforeRequestMs:Math.round(n.requestStart),htmlResponseMs:Math.round(n.responseEnd-n.requestStart),resourceBytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.decodedBodySize,0)}});
  const row={path,...timing,observedRequests:requests.length,scripts:requests.filter(r=>r.type==='script').length,stylesheets:requests.filter(r=>r.type==='stylesheet').length,oldFrameworkRequests:requests.filter(r=>r.url.includes('/_next/static/')&&r.type==='script').length};
  assert.equal(row.oldFrameworkRequests,0);assert.equal(row.scripts,path==='/'?1:2);assert.equal(row.stylesheets,path==='/'?0:1);
  results.push(row);console.log(JSON.stringify(row));await context.close();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
}finally{await browser.close();await fs.writeFile('reports/loading-verification.json',JSON.stringify({origin,checkedAt:new Date().toISOString(),method:'1440×900; fresh browser context and empty HTTP cache per route; normal motion; observe through DOMContentLoaded + 2.5 seconds; no external-domain blocking. Timings include this test connection and are not a Lighthouse score.',results,errors,external},null,2))}
