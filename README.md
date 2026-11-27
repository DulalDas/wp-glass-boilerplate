# WP Glass Plugin Boilerplate

A modern starter for WordPress plugins: **Vite + React blocks + a React settings screen + iPhone-style glass UI components**, and a **one-command zip**.

Created by [Dulal Das](https://www.facebook.com/share/1CJkZsQtna/).

## Screenshots
![bp admin](docs/bp_admin.png)

![bp front](docs/bp_front.png)

## Why this one
- **React without the weight.** JSX compiles against WordPress's own `wp.element`, so React is not bundled. The whole demo (2 blocks and an admin app) is under 10 KB of JS.
- **Correct script dependencies, automatically.** The build writes `build/*.asset.php` by detecting which `wp.*` packages each bundle really uses.
- **Glass components included**: `GlassCard`, `GlassButton`, `GlassInput`, `GlassSwitch` (iOS style, keyboard accessible), `GlassStage`, plus design tokens in `src/styles/glass.css`. Light and dark. Respects `prefers-reduced-motion`. All CSS is scoped under `.mgp`, so it never leaks into the theme or wp-admin.
- **One command to ship**: `npm run package` builds and creates `dist/<slug>.zip` with only runtime files (no `node_modules`, no `src`, no source maps).
- **One command to make it yours**: `npm run init` renames the slug, name, PHP prefixes, constants, text domain and block names.
- **Both block kinds**: a static block (`glass-card`) and a server-rendered block (`glass-hello`) that reads settings.
- **Settings done properly**: REST route with capability checks and sanitisation, consumed by a React admin page via `apiFetch`.
- No tracking, no CDN, no runtime dependencies.

## Quick start
```bash
git clone <this repo> my-plugin && cd my-plugin
npm ci
npm run init -- --slug acme-tools --name "Acme Tools" --author "Jane Doe" --uri https://example.com
npm run package          # creates dist/acme-tools.zip
```
Upload the zip in Plugins > Add New > Upload.

For development: `npm run dev` rebuilds on every change. Symlink the folder into `wp-content/plugins`.

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Watch mode with source maps |
| `npm run build` | Production build into `build/` |
| `npm run zip` | Zip an existing build into `dist/` |
| `npm run package` | Build, then zip |
| `npm run init -- --slug x --name "X"` | One-time rename |

## Layout
```
my-glass-plugin.php      plugin header and bootstrap
includes/                assets, blocks, settings (REST), admin page
src/editor.jsx           registers all blocks
src/admin.jsx            React settings app
src/view.js              front-end script (card tilt)
src/blocks/<name>/       block.json + index.jsx (copied to build/blocks by the build)
src/components/          glass UI components
src/styles/glass.css     design tokens and components
scripts/                 build, zip, init (plain Node, no extra tooling)
```
To add a block: create `src/blocks/<name>/block.json` and `index.jsx`, then import it in `src/editor.jsx`. It is registered automatically.

## Tested
A clean `npm ci`, `npm run init`, `npm run package` produces a working zip. The zip was installed on a real WordPress 7.1: both blocks insert and validate, the static block and the PHP-rendered block render on the front end, the settings page saves through the REST route.

## Licenses
- This boilerplate: GPL-2.0-or-later (see `LICENSE`).
- Dev tools only, never shipped in the zip: Vite (MIT), archiver (MIT).
