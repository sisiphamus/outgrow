// node tools/shot.mjs <name> <w> <h> <touch 0|1> '<js run in page, may use G>' ... : real browser, screenshot after each script
import { chromium } from 'playwright-core'; import fs from 'node:fs';
const [name, w, h, touch, ...js] = process.argv.slice(2); fs.mkdirSync('shots', { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || process.env.HOME + '/.local/opt/browseruse-chrome/opt/google/chrome/chrome', headless: true, args: ['--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu', '--enable-webgl', '--ignore-gpu-blocklist', '--mute-audio'] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: touch === '1', isMobile: touch === '1', deviceScaleFactor: touch === '1' ? 2 : 1 }), p = await c.newPage();
p.on('pageerror', e => console.log('PAGEERROR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' '))); const seen = new Set(); p.on('console', m => { const k = m.text().slice(0, 60); if (['error', 'warning'].includes(m.type()) && !seen.has(k) && seen.add(k)) console.log(m.type(), m.text().slice(0, 700)); });
await p.goto(`http://localhost:${process.env.PORT || 4320}/?test&fix` + (touch === '1' ? '&touch' : '')); await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 25000 });
await p.waitForTimeout(700); await p.screenshot({ path: `shots/${name}-0.png` });
for (let i = 0; i < js.length; i++) { const r = await p.evaluate(s => (0, eval)('(async()=>{' + s + '})()'), js[i]); if (r !== undefined) console.log(i + 1, JSON.stringify(r)); await p.waitForTimeout(500); await p.screenshot({ path: `shots/${name}-${i + 1}.png` }); }
console.log(await p.evaluate(() => ({ ft: G.ft.toFixed(1), pr: G.pr, prog: G.prog, calls: G.info.render.calls, tris: G.info.render.triangles, gpu: (() => { const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e.UNMASKED_RENDERER_WEBGL); })() }))); await b.close();
