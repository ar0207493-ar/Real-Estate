import fs from 'node:fs/promises';
import path from 'node:path';
import {resetProjectDirectory} from './clean-directory.mjs';

// Allowlisted project files only. Never package credentials, browser profiles,
// deployment identity, Git history, reports or installed build dependencies.
const destination=path.resolve('deliverables/DARNA-Offline-2026-12-02');
await resetProjectDirectory(path.relative(process.cwd(),destination));
for(const file of ['api','authoring','scripts','site','dev.mjs','package.json','package-lock.json','README.md']){
 await fs.cp(path.resolve(file),path.join(destination,file),{recursive:true});
}
for(const file of ['rendered','perf','robots.txt','sitemap.xml']){
 await fs.cp(path.resolve('public',file),path.join(destination,'public',file),{recursive:true});
}
await fs.writeFile(path.join(destination,'Start-Darna.cmd'),'@echo off\r\ncd /d "%~dp0"\r\necho Darna local preview: http://127.0.0.1:4180/\r\nnode dev.mjs\r\npause\r\n');
await fs.writeFile(path.join(destination,'OFFLINE-README.txt'),`DARNA | دارنا — ready-built offline project\n\n1. Unzip this folder. Node.js 24 must already be installed.\n2. Double-click Start-Darna.cmd (or run: node dev.mjs).\n3. Open http://127.0.0.1:4180/ in your browser. Keep the command window running.\n\nNo npm install or internet connection is needed to RUN this prepared build.\nAll images, videos, fonts, scripts, styles and presentation data are included.\nPage, class and asset updates are already compiled in public/.\n\nThe authoring/ and scripts/ folders are included for further editing. Rebuilding\nsource requires the package.json build dependencies; running does not.\n\nDo not open an HTML file by double-clicking it: use the local server above.\nContact enquiries stay on the browser device; no email is sent.\nAll property and contact details are illustrative presentation content.\n`);
console.log(destination);
