import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {parse} from 'parse5';
import postcss from 'postcss';

const manifest=JSON.parse(await fs.readFile('site/manifest.json','utf8'));
const issues=[],classes=new Set(),resources=new Set(),cssFiles=new Set(),scriptFiles=new Set();
const get=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
function visit(n,fn){fn(n);for(const c of n.childNodes||[])visit(c,fn)}
async function resource(raw,context){
 if(!raw||raw.startsWith('data:')||raw.startsWith('#'))return;
 if(/^(?:https?:)?\/\//i.test(raw)){issues.push({context,issue:'Remote display dependency',url:raw});return}
 const url=new URL(raw,'http://local.invalid'+context).pathname;resources.add(url);
 if(url.startsWith('/perf/')){try{await fs.access(path.join('public',url))}catch{issues.push({context,issue:'Missing generated asset',url})}}
 else if(!manifest.files[url])issues.push({context,issue:'Missing local asset alias',url});
}
for(const file of await fs.readdir('public/rendered')){
 const doc=parse(await fs.readFile('public/rendered/'+file,'utf8')),nodes=[];visit(doc,n=>nodes.push(n));
 for(const n of nodes){
  for(const c of(get(n,'class')||'').split(/\s+/).filter(Boolean)){classes.add(c);if(!c.startsWith('drn-'))issues.push({file,issue:'Old class namespace',class:c})}
  for(const key of n.tagName==='img'?['src']:n.tagName==='video'?['poster','data-poster','src','data-src']:n.tagName==='source'?['src']:n.tagName==='script'?['src']:[]){
   const value=get(n,key);if(n.tagName==='img'&&!value)issues.push({file,issue:'Image has no source',alt:get(n,'alt')});await resource(value,'/'+file);
  }
  const srcset=get(n,'srcset');if(srcset)for(const candidate of srcset.split(','))await resource(candidate.trim().split(/\s+/)[0],'/'+file);
  if(n.tagName==='link'&&['stylesheet','modulepreload','preload','icon','manifest'].includes(get(n,'rel'))){const value=get(n,'href');await resource(value,'/'+file);if(get(n,'rel')==='stylesheet')cssFiles.add(value);if(get(n,'rel')==='modulepreload')scriptFiles.add(value);const candidates=get(n,'imagesrcset');if(candidates)for(const c of candidates.split(','))await resource(c.trim().split(/\s+/)[0],'/'+file)}
  if(n.tagName==='script'&&get(n,'src'))scriptFiles.add(get(n,'src'));
  if(n.tagName==='style'){
   const css=(n.childNodes||[]).map(n=>n.value||'').join('');for(const m of css.matchAll(/url\(["']?([^\s"')]+)["']?\)/g))await resource(m[1],'/'+file);
  }
 }
}
for(const file of cssFiles){
 const css=await fs.readFile('public'+file,'utf8');
 postcss.parse(css).walkAtRules('import',rule=>issues.push({file,issue:'Unexpected stylesheet import',value:rule.params}));
 for(const m of css.matchAll(/url\(["']?([^\s"')]+)["']?\)/g))await resource(m[1],file);
}
const result={namespace:'drn-',pages:Object.keys(manifest.pages).length,classes:classes.size,localDisplayResources:resources.size,stylesheets:cssFiles.size,entryAndSharedModules:scriptFiles.size,issues};
await fs.writeFile('reports/local-assets-check.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));assert.deepEqual(issues,[]);
