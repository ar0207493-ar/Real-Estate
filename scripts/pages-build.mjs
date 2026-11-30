import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {build,transform} from 'esbuild';
import {parse} from 'acorn';
import * as walk from 'acorn-walk';
import MagicString from 'magic-string';
import * as html from 'parse5';
import postcss from 'postcss';
import {imageProps} from './responsive-image.js';

const groups={
 'brand-top':['top.jsx','createDarnaTop'],
 'demo-ui':['ui.jsx','createDemo','__DARNA_PROPERTIES__','listings.json'],
 'agents-ui':['ui.jsx','createAgents','__DARNA_AGENT_DATA__','agents.json'],
 'blog-ui':['ui.jsx','createBlog','__DARNA_BLOG_DATA__','articles.json'],
 'press-ui':['ui.jsx','createPress','__DARNA_PRESS_DATA__','press.json'],
 'neighborhoods-ui':['ui.jsx','createNeighborhoods','__DARNA_NEIGHBORHOODS__','guides.json'],
};
const get=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const set=(n,k,v)=>{n.attrs||=[];const a=n.attrs.find(a=>a.name===k);if(a)a.value=String(v);else n.attrs.push({name:k,value:String(v)})};
const remove=(n,...keys)=>n.attrs=(n.attrs||[]).filter(a=>!keys.includes(a.name));
const visit=(n,fn)=>{fn(n);for(const c of n.childNodes||[])visit(c,fn)};
const unlink=n=>{if(n.parentNode)n.parentNode.childNodes=n.parentNode.childNodes.filter(c=>c!==n)};
const append=(n,markup)=>{const nodes=html.parseFragment(markup).childNodes;nodes.forEach(x=>x.parentNode=n);n.childNodes.push(...nodes)};
function replace(n,markup){const parent=n.parentNode,nodes=html.parseFragment(markup).childNodes;nodes.forEach(x=>x.parentNode=parent);parent.childNodes.splice(parent.childNodes.indexOf(n),1,...nodes)}

export async function preparePages({manifest,imageMap,metaMap,save,hash,sourceFile}){
 const imageData={};
 for(const [url,entry]of Object.entries(manifest.files)){
  const variants=imageMap[entry.file],meta=metaMap[entry.file];
  if(!variants||!meta)continue;
  imageData[url]={src:(variants.find(v=>v.width>=1280)||variants.at(-1)).path,srcSet:variants.map(v=>v.path+' '+v.width+'w').join(', '),...meta};
 }
 const sources={},factories={},dynamicClasses=new Set();
 const classMap=JSON.parse(await fs.readFile('authoring/brand-top/class-names.json','utf8'));delete classMap.webp;delete classMap.woff2;
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const rename=value=>{for(const [from,to]of Object.entries(classMap).sort((a,b)=>b[0].length-a[0].length))value=value.replace(new RegExp('(?<![\\w-])'+escape(from)+'(?![\\w-])','g'),to);return value};
 for(const [group,[file,factory,placeholder,data]]of Object.entries(groups)){
  let source=await fs.readFile('authoring/'+group+'/'+file,'utf8');
  if(placeholder)source=source.replace(placeholder,await fs.readFile('authoring/demo-ui/'+data,'utf8'));
  source=source.replace(/<img(?=\s|>)/g,'<DarnaImage');
  let {code}=await transform(source,{loader:'jsx',format:'esm',target:'es2020',jsxFactory:'React.createElement',jsxFragment:'React.Fragment'});
  if(group==='brand-top'){
   const output=new MagicString(code);
   walk.simple(parse(code,{ecmaVersion:'latest',sourceType:'module'}),{Literal(n){if(typeof n.value==='string'){const next=rename(n.value);if(next!==n.value)output.overwrite(n.start,n.end,JSON.stringify(next))}},TemplateElement(n){const next=rename(n.value.raw);if(next!==n.value.raw)output.overwrite(n.start,n.end,next)}});
   code=output.toString();
  }
  sources[group]=code;
  for(const m of code.matchAll(/darna-[\w-]+/g))dynamicClasses.add(m[0]);
  const wrapped=await transform(code,{format:'iife',globalName:'Factory',target:'es2020'});
  const fn=Function('DarnaImage',wrapped.code+';return Factory.'+factory)(props=>React.createElement('img',imageProps(props,imageData)));
  factories[group]=fn(id=>id===12115?React:{});
 }
 const entries={
  static:`boot({});`,
  demo:`const p=createDemo(runtime);boot(p);`,
  agents:`const p=createAgents(runtime);boot(p);`,
  blog:`boot({Page:createBlog(runtime)});`,
  press:`boot({Page:createPress(runtime)});`,
  places:`boot({Page:createNeighborhoods(runtime)});`,
 };
 const entryGroup={demo:'demo-ui',agents:'agents-ui',blog:'blog-ui',press:'press-ui',places:'neighborhoods-ui'};
 const plugin={name:'authored-pages',setup(b){
  b.onResolve({filter:/^darna:/},args=>({path:args.path,namespace:'darna'}));
  b.onLoad({filter:/.*/,namespace:'darna'},args=>{
   const key=args.path.slice('darna:'.length);
   if(key==='images')return{contents:`import React from 'react';import{imageProps}from'./responsive-image.js';const images=${JSON.stringify(imageData)};export const DarnaImage=props=>React.createElement('img',imageProps(props,images));`,resolveDir:path.resolve('scripts'),loader:'js'};
   if(key.startsWith('factory/'))return{contents:`import{DarnaImage}from'darna:images';\n`+sources[key.slice(8)],resolveDir:process.cwd(),loader:'js'};
   const name=key.slice(6),group=entryGroup[name];
   return{contents:`import{boot,runtime}from'./fast-client.js';${group?`import{${groups[group][1]}}from'darna:factory/${group}';`:''}${entries[name]}`,resolveDir:path.resolve('scripts'),loader:'js'};
  });
 }};
 const result=await build({entryPoints:Object.fromEntries(Object.keys(entries).map(k=>[k,'darna:entry/'+k])),outdir:path.resolve('public/perf/site'),entryNames:'[name]-[hash]',chunkNames:'shared-[hash]',bundle:true,splitting:true,format:'esm',platform:'browser',write:false,metafile:true,minify:true,target:'es2020',define:{'process.env.NODE_ENV':'"production"'},plugins:[plugin]});
 const scripts={};
 for(const file of result.outputFiles){const relative=path.relative(path.resolve('public'),file.path).replaceAll('\\','/');await save(relative,file.contents);for(const name of Object.keys(entries))if(path.basename(file.path).startsWith(name+'-'))scripts[name]='/'+relative;}
 const moduleDependencies=entry=>{
  const found=new Set();
  function traverse(file){const key=Object.keys(result.metafile.outputs).find(k=>path.resolve(k)===path.resolve('public'+file));if(!key)return;for(const item of result.metafile.outputs[key].imports){if(item.external)continue;const url='/'+path.relative(path.resolve('public'),path.resolve(item.path)).replaceAll('\\','/');if(!found.has(url)){found.add(url);traverse(url)}}}
  traverse(entry);return [...found];
 };
 const passive=JSON.parse(await fs.readFile('authoring/passive-pages.json','utf8'));
 const extraCSS=await fs.readFile('scripts/fast-pages.css','utf8');
 const render=(component,props)=>renderToString(React.createElement(component,props));
 function componentPlan(route){
  if(route==='/agents')return{entry:'agents',items:[['Hero',factories['agents-ui'].Hero,'.darna-agents-intro'],['Featured',factories['agents-ui'].Featured,'#darna-featured-agents'],['More',factories['agents-ui'].More,'#darna-more-agents']]};
  const demo={'/contact':['Contact','.darna-contact'],'/join':['Join','.darna-careers'],'/search':['Search','.darna-collection']}[route];
  if(demo)return{entry:'demo',items:[[demo[0],factories['demo-ui'][demo[0]],demo[1]]]};
  if(route==='/blog'||route.startsWith('/blog/'))return{entry:'blog',items:[['Page',factories['blog-ui'],route==='/blog'?'.darna-blog-page':'.darna-blog-single',{articleSlug:route==='/blog'?undefined:route.slice(6)}]]};
  if(route==='/press-and-media')return{entry:'press',items:[['Page',factories['press-ui'],'.darna-press-page']]};
  if(route.startsWith('/neighborhoods'))return{entry:'places',items:[['Page',factories['neighborhoods-ui'],'.darna-places-page',{guidePath:route}]]};
  return{entry:'static',items:[]};
 }
 return async function enhance(doc,route,styles){
  let nodes=[];visit(doc,n=>nodes.push(n));const head=nodes.find(n=>n.tagName==='head'),body=nodes.find(n=>n.tagName==='body'),main=nodes.find(n=>n.tagName==='main');
  const matches=(n,selector)=>selector.startsWith('#')?get(n,'id')===selector.slice(1):(get(n,'class')||'').split(/\s+/).includes(selector.slice(1));
  for(const n of nodes){if(n.tagName==='script')unlink(n);if(n.tagName==='link'&&get(n,'rel')==='stylesheet')unlink(n)}
  const header=nodes.find(n=>matches(n,'.darna-top-header')),panel=nodes.find(n=>matches(n,'.darna-top-navigation-panel'));
  if(panel)unlink(panel);
  if(!header)throw Error('Missing header '+route);
  replace(header,`<div id="darna-navigation">${render(factories['brand-top'].Header,{color:'transparent'})}</div>`);
  if(passive[route]){main.childNodes=[];append(main,passive[route]);}
  nodes=[];visit(doc,n=>nodes.push(n));
  const plan=componentPlan(route),islands=[];
  for(const [name,component,selector,props={}]of plan.items){
   const target=nodes.find(n=>matches(n,selector));if(!target)throw Error('Missing island '+route+' '+selector);
   const id='darna-island-'+name.toLowerCase();
   let markup=render(component,props);
   markup=markup.replace(/<link\b[^>]*\brel="preload"[^>]*>/g,link=>{append(head,link);return ''});
   replace(target,`<div id="${id}" data-darna-root>${markup}</div>`);islands.push({id,name,props});
  }
  nodes=[];visit(doc,n=>nodes.push(n));
  const managed=node=>{for(let p=node;p;p=p.parentNode)if(get(p,'data-darna-root')!==undefined||get(p,'id')==='darna-navigation')return true;return false};
  for(const n of nodes){
   if(managed(n))continue;
   if(n.nodeName==='#comment')unlink(n);
   const style=get(n,'style');
   // Captured SplitText masks are animation artifacts, not page content.
   // Flatten its measured lines so paragraphs reflow naturally on mobile.
   if(style?.includes('inset: 10% -1% -10% 0px')&&style.includes('position: absolute')){unlink(n);continue}
   if(style?.includes('width: fit-content')&&style.includes('text-align: start')&&get(n,'aria-hidden')==='true'){
    const parent=n.parentNode;if(parent){const children=[...n.childNodes,{nodeName:'#text',value:' '}];children.forEach(c=>c.parentNode=parent);parent.childNodes.splice(parent.childNodes.indexOf(n),1,...children);remove(parent,'aria-label')}continue;
   }
   if(style&&n.tagName!=='svg')set(n,'style',style.replace(/(?:^|;)\s*(?:opacity|visibility|clip-path|--darna-image-clip)\s*:[^;]*/g,'').replace(/(?:^|;)\s*transform\s*:[^;]*(?:translate|matrix|scale)[^;]*/g,''));
   remove(n,'data-darna-image-played','data-darna-motion-image');
   const classes=get(n,'class');if(classes)set(n,'class',classes.split(/\s+/).filter(c=>c!=='darna-motion-image').join(' '));
   if(n.tagName==='img'&&!plan.items.some(item=>{let p=n;while(p){if(get(p,'data-darna-root')!==undefined)return true;p=p.parentNode}return false})){
    const src=get(n,'src'),file=sourceFile(src),v=imageMap[file],meta=metaMap[file];
    if(v){set(n,'src',(v.find(x=>x.width>=1280)||v.at(-1)).path);set(n,'srcset',v.map(x=>x.path+' '+x.width+'w').join(', '));set(n,'sizes',get(n,'sizes')||'(max-width:768px)100vw,70vw');set(n,'width',meta.width);set(n,'height',meta.height);set(n,'decoding','async')}
    else if(src?.startsWith('/_next/image')){const original=new URL(src,'http://local').searchParams.get('url');const entry=manifest.files[manifest.images[original]?.path||original];if(entry)set(n,'src','/'+entry.file);remove(n,'srcset')}
   }
  }
  const known=new Set([...dynamicClasses,...nodes.flatMap(n=>(get(n,'class')||'').split(/\s+/))]);
  let combined=(await Promise.all(styles.map(f=>fs.readFile('site/'+f,'utf8')))).join('\n');const before=Buffer.byteLength(combined),css=postcss.parse(combined),rules=[];
  css.walkRules(rule=>{if(rule.parent.type==='atrule'&&/keyframes$/.test(rule.parent.name))return;const keep=rule.selectors.filter(selector=>[...selector.matchAll(/\.([a-zA-Z_][\w-]*)/g)].every(m=>known.has(m[1])||m[1].startsWith('darna-top-')));if(!keep.length)rule.remove();else{rule.selectors=keep;rules.push(rule)}});
  const seen=new Set();for(const rule of rules.reverse()){const parents=[];let p=rule.parent;while(p&&p.type!=='root'){parents.push(p.name+':'+p.params);p=p.parent}const key=parents.join('|')+rule.toString();if(seen.has(key))rule.remove();else seen.add(key)}
  css.walkAtRules(rule=>{if(rule.nodes&&!rule.nodes.length)rule.remove()});
  css.walkAtRules('font-face',rule=>{if(!rule.toString().includes('Darna Top'))rule.remove()});
  css.walkDecls('font-family',decl=>{if(/geist/i.test(decl.value))decl.value="'Darna Top Jost',sans-serif"});
  const output=(await transform(css.toString()+extraCSS,{loader:'css',minify:true})).code,file='perf/site/style-'+hash(output)+'.css';await save(file,output);append(head,`<link rel="stylesheet" href="/${file}">`);
  const entry=scripts[plan.entry];for(const dep of moduleDependencies(entry))append(head,`<link rel="modulepreload" href="${dep}">`);
  append(body,`<script type="application/json" id="darna-page-data">${JSON.stringify(islands).replaceAll('<','\\u003c')}</script><script type="module" src="${entry}"></script>`);
  return{route,scriptsAfter:1,cssBefore:before,cssAfter:Buffer.byteLength(output),entry,modules:moduleDependencies(entry).length+1};
 };
}
