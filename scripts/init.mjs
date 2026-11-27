// One-time rename: npm run init -- --slug acme-tools --name "Acme Tools" [--author "Jane"] [--uri https://...]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > -1 ? process.argv[i + 1] : d; };
const slug = arg('slug'); const name = arg('name');
if (!slug || !name || !/^[a-z][a-z0-9-]+$/.test(slug)) {
  console.error('Usage: npm run init -- --slug my-plugin --name "My Plugin" [--author "Name"] [--uri https://example.com]\nThe slug must be lowercase letters, numbers and dashes.');
  process.exit(1);
}
const OLD = { slug: 'my-glass-plugin', name: 'My Glass Plugin' };
const under = slug.replace(/-/g, '_'); const upper = under.toUpperCase();
const author = arg('author'); const uri = arg('uri');
const skip = new Set(['node_modules', 'build', 'dist', '.git', 'scripts']);
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    if (skip.has(f)) continue;
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(php|jsx?|json|css|md|txt)$/.test(f)) continue;
    let s = fs.readFileSync(p, 'utf8');
    s = s.replaceAll('MY_GLASS_PLUGIN', upper).replaceAll('my_glass_plugin', under).replaceAll(OLD.slug, slug).replaceAll(OLD.name, name);
    if (author && f.endsWith('.php') && s.includes('Plugin Name:')) {
      s = s.replace(/(\* Author:\s+).*/, `$1${author}`);
      if (uri) s = s.replace(/(\* Author URI:\s+).*/, `$1${uri}`);
    }
    fs.writeFileSync(p, s);
  }
}
walk(root);
fs.renameSync(path.join(root, OLD.slug + '.php'), path.join(root, slug + '.php'));
const pkgPath = path.join(root, 'package.json');
fs.writeFileSync(pkgPath, fs.readFileSync(pkgPath, 'utf8').replace(OLD.slug, slug));
console.log(`Renamed to "${name}" (${slug}). Run: npm run package`);
