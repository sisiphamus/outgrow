import { test } from 'node:test'; import assert from 'node:assert/strict'; import { keep } from '../src/store.js';
const web = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, x) => m.set(k, String(x)), removeItem: k => m.delete(k) }; };
const shell = () => { const m = new Map(); return { get: k => m.get(k) || '', put: (k, x) => m.set(k, x) }; };
for (const [name, mk] of [['browser', () => [web()]], ['app', () => [web(), shell()]]]) {
  test(name + ': an old copy of the game cannot overwrite newer progress', () => { const s = mk(), old = keep(...s); old.setItem('g', 'early'); const now = keep(...s); assert.equal(now.getItem('g'), 'early'); assert.equal(now.setItem('g', 'later'), true); assert.equal(old.setItem('g', 'early'), false); assert.equal(old.mine(), false); assert.equal(keep(...s).getItem('g'), 'later'); });
  test(name + ': erase really erases', () => { const s = mk(), a = keep(...s); a.setItem('g', 'x'); a.removeItem('g'); assert.equal(keep(...s).getItem('g'), null); });
}
test('app: progress from before the app kept its own file is still found', () => { const w = web(); w.setItem('g', 'before'); const a = keep(w, shell()); assert.equal(a.getItem('g'), 'before'); a.setItem('g', 'after'); assert.equal(a.getItem('g'), 'after'); });
