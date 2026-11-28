import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
const manifest=JSON.parse(await fs.readFile('site/manifest.json','utf8')),root=path.resolve('site');
for(const file of new Set(Object.values(manifest.files).map(e=>e.file))){const resolved=path.resolve(root,file);assert.ok(resolved.startsWith(root+path.sep));await fs.access(resolved)}
for(const [route,page]of Object.entries(manifest.pages)){assert.ok(manifest.files[page.html]);assert.ok(manifest.files[page.rsc]);const text=await fs.readFile(path.join('site',manifest.files[page.html].file),'utf8');assert.ok(text.includes('darna-'),route);assert.ok(!/Internal server error/.test(text.replace(/<script[\s\S]*?<\/script>/g,'')),route)}
assert.ok(manifest.pages['/contact']);assert.equal(JSON.parse(await fs.readFile('site/data/saved-listings.json','utf8')).length,12);console.log(`Checked ${Object.keys(manifest.pages).length} complete pages and all runtime files.`);
