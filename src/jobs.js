// Three side jobs in every field, and the book of what you did there. Pure logic, tested.
const T = {
  fall: i => ({ n: 70 + i * 12, say: n => `Bring down ${n} pieces at once` }), over: i => ({ n: 14 + i * 2, say: n => `Break ${n} pieces with one overload` }), load: i => ({ n: 75 + i * 8, say: n => `Bring home ${n} pieces in one trip` }),
  cells: i => ({ n: 12 + i * 2, say: n => `Burst ${n} cells` }), chain: i => ({ n: i < 6 ? 4 : 8, say: n => `Set off ${n} cells in one chain` }), stomp: i => ({ n: 6 + i, say: n => `Break ${n} pieces with one landing` }), rival: () => ({ n: 1, say: () => 'Beat the other crab' }), bolt: () => ({ n: 3, say: n => `Catch ${n} lightning strikes` }),
};
const SET = [['load', 'cells', 'over'], ['fall', 'cells', 'stomp'], ['rival', 'fall', 'chain'], ['stomp', 'load', 'over'], ['rival', 'chain', 'fall'], ['bolt', 'over', 'load'], ['rival', 'stomp', 'fall'], ['bolt', 'chain', 'over'], ['rival', 'fall', 'load'], ['bolt', 'stomp', 'chain'], ['rival', 'over', 'fall'], ['bolt', 'fall', 'load']];
export const jobsFor = i => SET[i].map(k => { const t = T[k](i); return { k, n: t.n, say: t.say(t.n) }; });
export const book = (s, i) => (s.book[i] ||= { t: 0, big: 0, got: {}, have: {} });
// kind: which job this counts for. x: how much. best: keep the highest instead of adding up. Returns the job if this finished it.
export function count(s, i, kind, x, best) { const j = jobsFor(i).find(j => j.k === kind), b = book(s, i); if (!j || b.got[kind]) return null; b.have[kind] = best ? Math.max(b.have[kind] || 0, x) : (b.have[kind] || 0) + x; if (b.have[kind] < j.n) return null; b.got[kind] = 1; return j; }
export const stars = s => Object.values(s.book).reduce((a, b) => a + Object.keys(b.got || {}).length, 0);
export const open = (s, i) => jobsFor(i).filter(j => !book(s, i).got[j.k]).length;
export const shine = s => 1 + stars(s) * .03 + Math.min(36, s.old || 0) * .005; // every job makes the hearth 3% better, and a finished run leaves a little behind
