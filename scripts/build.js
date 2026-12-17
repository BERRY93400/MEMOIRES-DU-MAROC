import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const out = path.join(root, 'dist');
fs.rmSync(out, {recursive:true, force:true});
fs.mkdirSync(out, {recursive:true});
for (const name of ['index.html','manifest.webmanifest','sw.js','manus-routes.json','SOURCES.md','ASSETS.md','robots.txt','sitemap.xml']) fs.copyFileSync(path.join(root,name), path.join(out,name));
for (const name of ['src','icons','histoires','actualites']) fs.cpSync(path.join(root,name), path.join(out,name), {recursive:true});
console.log('Public static build written to dist/');
