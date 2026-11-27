// Builds every entry as a small IIFE bundle. React comes from WordPress (wp.element),
// so nothing heavy is bundled. Also writes build/<entry>.asset.php with the script deps.
import { build } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const watch = process.argv.includes('--watch');

// import id -> [window global, WordPress script handle]
const WP = {
  '@wordpress/blocks': ['wp.blocks', 'wp-blocks'],
  '@wordpress/block-editor': ['wp.blockEditor', 'wp-block-editor'],
  '@wordpress/components': ['wp.components', 'wp-components'],
  '@wordpress/element': ['wp.element', 'wp-element'],
  '@wordpress/i18n': ['wp.i18n', 'wp-i18n'],
  '@wordpress/api-fetch': ['wp.apiFetch', 'wp-api-fetch'],
  '@wordpress/data': ['wp.data', 'wp-data'],
};
const ENTRIES = { editor: 'src/editor.jsx', admin: 'src/admin.jsx', view: 'src/view.js' };

const globals = Object.fromEntries(Object.entries(WP).map(([k, v]) => [k, v[0]]));
fs.mkdirSync(path.join(root, 'build'), { recursive: true });

function writeAsset(name) {
  const file = path.join(root, 'build', name + '.js');
  if (!fs.existsSync(file)) return;
  const code = fs.readFileSync(file, 'utf8');
  const deps = Object.values(WP).filter(([g]) => new RegExp(g.replace('.', '\\.') + '(?![\\w$])').test(code)).map(([, h]) => h);
  const version = crypto.createHash('md5').update(code).digest('hex').slice(0, 10);
  fs.writeFileSync(path.join(root, 'build', name + '.asset.php'),
    `<?php return array( 'dependencies' => array( ${[...new Set(deps)].map((d) => `'${d}'`).join(', ')} ), 'version' => '${version}' );\n`);
}

function copyBlockJson() {
  const dir = path.join(root, 'src/blocks');
  for (const b of fs.readdirSync(dir)) {
    const src = path.join(dir, b, 'block.json');
    if (!fs.existsSync(src)) continue;
    const dest = path.join(root, 'build/blocks', b);
    fs.mkdirSync(dest, { recursive: true });
    fs.copyFileSync(src, path.join(dest, 'block.json'));
  }
}

for (const [name, entry] of Object.entries(ENTRIES)) {
  await build({
    root,
    configFile: false,
    logLevel: 'warn',
    esbuild: { jsx: 'transform', jsxFactory: 'wp.element.createElement', jsxFragment: 'wp.element.Fragment' },
    define: { 'process.env.NODE_ENV': JSON.stringify(watch ? 'development' : 'production') },
    build: {
      outDir: 'build',
      emptyOutDir: false,
      minify: !watch,
      sourcemap: watch,
      watch: watch ? {} : null,
      lib: { entry: path.join(root, entry), name: 'MGP_' + name, formats: ['iife'], fileName: () => name + '.js', cssFileName: name },
      rollupOptions: {
        external: Object.keys(WP),
        output: { globals, assetFileNames: name + '[extname]' },
      },
    },
  }).then((r) => {
    if (!watch) writeAsset(name);
    else if (r && r.on) r.on('event', (e) => { if (e.code === 'END') writeAsset(name); });
  });
}
copyBlockJson();
if (!watch) console.log('Build complete: build/');
