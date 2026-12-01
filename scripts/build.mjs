import fs from 'node:fs/promises';import path from 'node:path';
const manifest=JSON.parse(await fs.readFile('site/manifest.json','utf8'));
await fs.mkdir('public',{recursive:true});let count=0;
for(const entry of new Map(Object.values(manifest.files).map(e=>[e.file,e])).values()){
 if(/text\/html|text\/x-component/.test(entry.type))continue;
 const destination=path.join('public',entry.file);await fs.mkdir(path.dirname(destination),{recursive:true});await fs.copyFile(path.join('site',entry.file),destination);count++;
}
console.log(`Prepared ${count} static assets and ${Object.keys(manifest.pages).length} pages for Vercel.`);
await import('./optimize.mjs');
await import('./namespace.mjs');
