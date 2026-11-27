// Creates dist/<slug>.zip with only what WordPress needs (no node_modules, no src).
import archiver from 'archiver';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const slug = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).name;
const include = [`${slug}.php`, 'includes', 'build', 'languages', 'readme.txt', 'LICENSE'];
if (!fs.existsSync(path.join(root, 'build/editor.js'))) {
  console.error('build/ is missing. Run "npm run build" first (or just "npm run package").');
  process.exit(1);
}
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const out = path.join(root, 'dist', `${slug}.zip`);
const zip = archiver('zip', { zlib: { level: 9 } });
const stream = fs.createWriteStream(out);
zip.pipe(stream);
for (const item of include) {
  const p = path.join(root, item);
  if (!fs.existsSync(p)) continue;
  fs.statSync(p).isDirectory() ? zip.directory(p, `${slug}/${item}`, (e) => (/\.map$/.test(e.name) ? false : e)) : zip.file(p, { name: `${slug}/${item}` });
}
await zip.finalize();
stream.on('close', () => console.log(`Created ${path.relative(root, out)} (${(zip.pointer() / 1024).toFixed(1)} KB)`));
