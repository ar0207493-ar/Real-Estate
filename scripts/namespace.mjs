import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {parse as parseJS} from 'acorn';
import * as walk from 'acorn-walk';
import MagicString from 'magic-string';
import {parse,serialize} from 'parse5';

// Rename DOM/CSS identifiers, including dynamic class prefixes, while retaining
// asset paths, data attributes, custom properties, branding and public URLs.
const rename=text=>text.replace(/(?<![\w/\-])darna-/g,'drn-');
const hash=text=>createHash('sha256').update(text).digest('hex').slice(0,12);
const root=path.resolve('public'),outputs=new Map(),working=new Set(),classes=new Set();
const get=(node,key)=>node.attrs?.find(a=>a.name===key)?.value;
const set=(node,key,value)=>{node.attrs.find(a=>a.name===key).value=value};
const visit=(node,fn)=>{fn(node);for(const child of node.childNodes||[])visit(child,fn)};

async function compile(file){
 if(outputs.has(file))return outputs.get(file);
 if(working.has(file))throw Error('Cyclic generated module: '+file);
 if(!file.startsWith('/perf/')||file.includes('..'))throw Error('Unexpected runtime path: '+file);
 working.add(file);
 let code=rename(await fs.readFile(path.join(root,file),'utf8'));
 if(file.endsWith('.js')){
  const imports=[];
  walk.simple(parseJS(code,{ecmaVersion:'latest',sourceType:'module'}),{
   ImportDeclaration:n=>imports.push(n.source),
   ExportNamedDeclaration:n=>{if(n.source)imports.push(n.source)},
   ExportAllDeclaration:n=>imports.push(n.source),
   ImportExpression:n=>{if(n.source.type!=='Literal')throw Error('Unresolved dynamic import');imports.push(n.source)},
  });
  const edit=new MagicString(code);
  for(const source of imports){
   if(!source.value.startsWith('.'))throw Error('Non-local module import: '+source.value);
   const dependency=path.posix.normalize(path.posix.join(path.posix.dirname(file),source.value));
   const target=await compile(dependency);
   edit.overwrite(source.start,source.end,JSON.stringify('./'+path.posix.relative(path.posix.dirname(file),target)));
  }
  code=edit.toString();
 }
 const extension=path.posix.extname(file),stem=path.posix.basename(file,extension).replace(/-(?:[a-f\d]{12}|[A-Z\d]{8})$/,'');
 const target=path.posix.join(path.posix.dirname(file),stem+'-'+hash(code)+extension);
 await fs.writeFile(path.join(root,target),code);
 outputs.set(file,target);working.delete(file);return target;
}

for(const file of await fs.readdir(path.join(root,'rendered'))){
 const filename=path.join(root,'rendered',file),source=await fs.readFile(filename,'utf8');
 visit(parse(source),node=>{for(const name of(get(node,'class')||'').split(/\s+/).filter(Boolean))classes.add(name)});
 const doc=parse(rename(source)),nodes=[];visit(doc,node=>nodes.push(node));
 for(const node of nodes){
  const attr=node.tagName==='script'?'src':node.tagName==='link'&&['stylesheet','modulepreload'].includes(get(node,'rel'))?'href':null;
  const source=attr&&get(node,attr);
  if(source?.startsWith('/perf/'))set(node,attr,await compile(source));
 }
 await fs.writeFile(filename,serialize(doc));
}
await fs.writeFile('reports/class-migration.json',JSON.stringify({namespace:'drn-',classes:classes.size,mapping:Object.fromEntries([...classes].sort().map(c=>[c,rename(c)])),runtimeFiles:outputs.size},null,2)+'\n');
const performance=JSON.parse(await fs.readFile('reports/performance-build.json','utf8'));
performance.outputNamespace='drn-';
for(const page of performance.home)if(page.entry)page.entry=outputs.get(page.entry)||page.entry;
await fs.writeFile('reports/performance-build.json',JSON.stringify(performance,null,2)+'\n');
const liveFiles=new Set(outputs.values()),pruned=[];
async function prune(directory){
 for(const entry of await fs.readdir(directory,{withFileTypes:true})){
  const file=path.join(directory,entry.name);
  if(entry.isDirectory())await prune(file);
  else if(/\.(?:js|css)$/.test(file)){
   const url='/'+path.relative(root,file).replaceAll('\\','/');
   if(!liveFiles.has(url)){pruned.push({file:url,bytes:(await fs.stat(file)).size});await fs.unlink(file)}
  }
 }
}
await prune(path.join(root,'perf'));
await fs.writeFile('reports/build-cleanup.json',JSON.stringify({intermediateFilesRemoved:pruned.length,bytesRemoved:pruned.reduce((n,e)=>n+e.bytes,0)},null,2)+'\n');
console.log('Renamed',classes.size,'rendered classes with matching CSS/JavaScript; rehashed',outputs.size,'runtime files.');
