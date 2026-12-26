// Runs in the page: plays field F hard with everything built, and checks that every piece is in one place at a time and pays once.
const f = F; await G.enter(f, null, true); G.S.own = {}; for (const n of G.E.NODES) if (n.at <= f) G.S.own[n.id] = n.n * (f - n.at) + 1; G.S.seen.hit = 1; G.S.beat = {}; await G.enter(f, null, true);
const fd = G.field, ids = new Map(), bad = {}, paid = new Map(), tools = G.E.NODES.filter(n => n.tool && n.at <= f).map(n => n.id); let worst = 0, prev = G.S.total, max = 0;
const drop = fd.pool.drop.bind(fd.pool); fd.pool.drop = p => { if (p.share !== undefined && p.o) paid.set(p, (paid.get(p) || 0) + 1); return drop(p); };
for (let i = 0; i < N; i++) {
  if (i % 40 === 0) { const o = fd.objs[Math.random() * fd.objs.length | 0]; if (i % 160 === 0) { G.me.x = 3; G.me.z = 14; } else if (o.up) { G.me.x = o.x; G.me.z = o.z + o.r + 1; } G.face(Math.random() * .4 - .2, .1); if (tools.length) G.S.tool = tools[Math.random() * tools.length | 0]; G.charge = G.cap(); G.inp.tool = true; G.inp.leap = true; G.inp.over = Math.random() < .5; }
  G.inp.hit = true; G.inp.pull = i % 80 > 40; G.inp.k = { KeyW: Math.random() < .7 }; G.sim(6);
  const at = new Map(), put = (l, k) => { for (const p of l) { const w = at.get(p); if (w) { const q = w + '+' + k; bad[q] = (bad[q] || 0) + 1; } else at.set(p, k); } };
  put(fd.rest, 'rest'); put(fd.fly, 'fly'); put(G.held, 'held'); for (const b of G.brood) put(b.load, 'brood'); put(G.rival.load, 'rival');
  for (const p of fd.rest) if (p.st !== 4) bad['rest is ' + p.st] = (bad['rest is ' + p.st] || 0) + 1; for (const p of fd.fly) if (p.st !== 3) bad['fly is ' + p.st] = (bad['fly is ' + p.st] || 0) + 1;
  if (G.mode !== 'play') break;
}
const twice = [...paid.values()].filter(n => n > 1); return { field: f + 1, prog: +G.prog.toFixed(3), gone: fd.parts.filter(p => p.st === 0).length, parts: fd.parts.length, twice: twice.length, most: Math.max(0, ...twice), total: G.S.total / G.E.fieldMass(f), bad };
