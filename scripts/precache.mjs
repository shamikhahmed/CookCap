// Runs after `next build`: writes the list of every program file into out/sw.js, so the first visit is enough to work offline.
// Without it, parts loaded before the service worker started were never saved, and the book failed to open offline.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const OUT = 'out';
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const files = [...walk(join(OUT, '_next/static')), ...walk(join(OUT, 'assets'))]
  .map((f) => `/${relative(OUT, f).split('\\').join('/')}`)
  .filter((f) => !f.endsWith('.map'))
  .sort();
const sw = readFileSync(join(OUT, 'sw.js'), 'utf8');
const release = JSON.parse(readFileSync('VERSION.json', 'utf8'));
const copy = JSON.parse(readFileSync('public/VERSION.json', 'utf8'));
const app = readFileSync('src/lib/version.ts', 'utf8');
if (copy.version !== release.version || !app.includes(`'${release.version}'`) || !app.includes(`'${release.swCache}'`) || !sw.includes(`'${release.swCache}'`))
  throw new Error('VERSION.json, src/lib/version.ts and public/sw.js name different versions');
if (!sw.includes('const PRECACHE = [];')) throw new Error('sw.js has no empty PRECACHE list to fill');
writeFileSync(join(OUT, 'sw.js'), sw.replace('const PRECACHE = [];', `const PRECACHE = ${JSON.stringify(files)};`));
console.log(`precache: ${files.length} files`);
