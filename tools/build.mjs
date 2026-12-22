// Fills in the offline file list and version in sw.js. Run after every change: node tools/build.mjs
import fs from 'fs'; import path from 'path'; import crypto from 'crypto';
const root = path.resolve(import.meta.dirname, '..'), files = ['index.html', 'manifest.webmanifest'];
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).forEach((f) => f.isDirectory() ? walk(`${d}/${f.name}`) : files.push(`${d}/${f.name}`));
['app', 'content', 'shared'].forEach(walk); files.sort();
const p = path.join(root, 'sw.js'), sw = fs.readFileSync(p, 'utf8'), body = sw.split('\n').slice(2).join('\n');
const h = crypto.createHash('sha256').update(body); for (const f of files) h.update(f).update(fs.readFileSync(path.join(root, f)));
const v = h.digest('hex').slice(0, 12);
fs.writeFileSync(p, sw.replace(/^const VERSION = '.*?', FILES = \[.*?\], CACHE/m, () => `const VERSION = '${v}', FILES = ${JSON.stringify(files)}, CACHE`)); console.log(`${files.length} files, version ${v}`);
