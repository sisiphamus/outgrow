import { test } from 'node:test'; import assert from 'node:assert/strict'; import { keep } from '../src/store.js';
const web = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, x) => m.set(k, String(x)), removeItem: k => m.delete(k) }; };
const shell = () => { const m = new Map(); return { get: k => m.get(k) || '', put: (k, x) => m.set(k, x) }; };
for (const [name, mk] of [['browser', () => [web()]], ['app', () => [web(), shell()]]]) {
  test(name + ': an old copy of the game cannot overwrite newer progress', () => { const s = mk(), old = keep(...s); old.setItem('g', 'early'); const now = keep(...s); assert.equal(now.getItem('g'), 'early'); assert.equal(now.setItem('g', 'later'), true); assert.equal(old.setItem('g', 'early'), false); assert.equal(old.mine(), false); assert.equal(keep(...s).getItem('g'), 'later'); });
  test(name + ': erase really erases', () => { const s = mk(), a = keep(...s); a.setItem('g', 'x'); a.removeItem('g'); assert.equal(keep(...s).getItem('g'), null); });
}
test('app: progress from before the app kept its own file is still found', () => { const w = web(); w.setItem('g', 'before'); const a = keep(w, shell()); assert.equal(a.getItem('g'), 'before'); a.setItem('g', 'after'); assert.equal(a.getItem('g'), 'after'); });
import { wake } from '../src/store.js'; import { valid } from '../src/econ.js';
const good = '{"v":2,"field":3,"total":5}';
test('a damaged save falls back to the last good one and is kept aside', () => { const s = keep(web()); s.setItem('g', good); assert.equal(wake(s, 'g', valid), good); s.setItem('g', good.slice(0, 12)); assert.equal(wake(s, 'g', valid), good); assert.equal(s.getItem('g_bad'), good.slice(0, 12)); });
test('no save at all is a new game, even with a last good one from before an erase', () => { const s = keep(web()); s.setItem('g_prev', good); assert.equal(wake(s, 'g', valid), null); });
test('full or blocked storage never stops the game or restarts it', () => { const full = { getItem: () => null, setItem() { throw new Error('full'); }, removeItem() {} }; for (const w of [full, null]) { const s = keep(w); assert.equal(s.mine(), true); assert.equal(s.setItem('g', 'x'), null); assert.equal(s.removeItem('g'), true); } });
test('app: the browser copy goes only once the file is really there', () => { const w = web(), sh = shell(); let filed = false; sh.has = () => filed; w.setItem('g', 'before'); const s = keep(w, sh); s.setItem('g', 'a'); assert.equal(w.getItem('g'), 'before'); filed = true; s.setItem('g', 'b'); assert.equal(w.getItem('g'), null); });
