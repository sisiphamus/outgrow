// node tools/site.mjs [--serve]: site-dist/ holds the web page with the playable game inside it, ready for GitHub Pages
import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
const D = 'site-dist'; fs.rmSync(D, { recursive: true, force: true }); fs.cpSync('site', D, { recursive: true }); fs.writeFileSync(D + '/.nojekyll', '');
const r = spawnSync('node', ['tools/build.mjs'], { stdio: 'inherit', env: { ...process.env, DIST: D + '/play' } }); if (r.status) process.exit(r.status);
if (process.argv.includes('--serve')) spawnSync('node', ['tools/build.mjs', '--only-serve', '--serve'], { stdio: 'inherit', env: { ...process.env, DIST: D, PORT: process.env.PORT || 4330 } });
