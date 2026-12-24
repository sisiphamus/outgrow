// Which parts of a wreck are still held up? Pure logic, tested in test/.
export function link(parts, gap = 0.1) {
  // sweep on x so big wreck sets stay cheap
  const s = [...parts].sort((a, b) => a.min[0] - b.min[0]);
  for (const p of parts) p.near = [];
  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    for (let j = i + 1; j < s.length; j++) {
      const b = s[j];
      if (b.min[0] > a.max[0] + gap) break;
      if (a.min[1] <= b.max[1] + gap && b.min[1] <= a.max[1] + gap &&
          a.min[2] <= b.max[2] + gap && b.min[2] <= a.max[2] + gap) { a.near.push(b); b.near.push(a); }
    }
  }
  for (const p of parts) p.anchor = p.min[1] < 0.22;
}
let mark = 0;
// Starting from the neighbours of what just broke, return every standing part with no path to the ground.
export function unsupported(from) {
  const out = [], base = mark + 1;
  for (const start of from) {
    if (!start.up || start.mark >= base) continue;
    const id = ++mark, comp = [start]; start.mark = id;
    let held = false;
    for (let i = 0; i < comp.length; i++) {
      const p = comp[i];
      if (p.anchor) held = true;
      for (const n of p.near) if (n.up && n.mark !== id) { n.mark = id; comp.push(n); }
    }
    if (!held) out.push(...comp);
  }
  return out;
}
