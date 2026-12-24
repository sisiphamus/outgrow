// node tools/run.mjs <query> '<js>' : run a script in the real game without pictures
import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: process.env.CHROME || process.env.HOME + '/.local/opt/browseruse-chrome/opt/google/chrome/chrome', headless: true, args: ['--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu', '--enable-webgl', '--ignore-gpu-blocklist', '--mute-audio'] });
const p = await (await b.newContext({ viewport: { width: 480, height: 270 } })).newPage(); p.on('pageerror', e => console.log('PAGEERROR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => m.type() === 'log' && console.log(m.text()));
await p.goto(`http://localhost:${process.env.PORT || 4320}/?test&fix&bare&` + process.argv[2]); await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 40000 });
console.log(JSON.stringify(await p.evaluate(s => (0, eval)('(async()=>{document.getElementById("play").click();G.inp.had=false;document.exitPointerLock?.();' + s + '})()'), process.argv[3]))); await b.close();
