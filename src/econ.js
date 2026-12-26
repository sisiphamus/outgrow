// Growth maths. Every field doubles the world in length, so it holds eight times the mass. Pure logic, tested.
export const FIELDS = [
  { U: .25, name: 'The Drain', key: 'van', keyName: 'the delivery van', sky: 0, ground: 13, tint: 0xd8c6a4, fog: 0x8fa9b5 },
  { U: .5, name: 'The Slipway', key: 'tug', keyName: 'the tug', sky: 0, ground: 13, tint: 0xd2c2a6, fog: 0x8fa9b5 },
  { U: 1, name: 'The Quay', key: 'crane', keyName: 'the quay crane', sky: 0, ground: 12, tint: 0xd9c39c, fog: 0x9fb0b2 },
  { U: 2, name: 'The Harbour', key: 'light', keyName: 'the lighthouse', sky: 1, ground: 12, tint: 0xd6b98d, fog: 0xb5a48c },
  { U: 4, name: 'The Breakers', key: 'coaster', keyName: 'the coaster', sky: 1, ground: 11, tint: 0xd8bd90, fog: 0xb5a48c },
  { U: 8, name: 'The Rig Field', key: 'rig', keyName: 'the oil rig', sky: 1, ground: 11, tint: 0xcfae80, fog: 0xb39d80 },
  { U: 16, name: 'The Long Anchorage', key: 'boxship', keyName: 'the container ship', sky: 2, ground: 12, tint: 0xc9a585, fog: 0xad8f84 },
  { U: 32, name: 'The Strait', key: 'bridge', keyName: 'the bridge', sky: 2, ground: 13, tint: 0xc7a78a, fog: 0xa88c86 },
  { U: 64, name: 'The Drowned City', key: 'super', keyName: 'the Meridian tower', sky: 2, ground: 5, tint: 0xb9ab98, fog: 0x97858c },
  { U: 128, name: 'The Stacks', key: 'arco', keyName: 'the arcology', sky: 0, ground: 5, tint: 0xb8b0a2, fog: 0x8ba3b2 },
  { U: 256, name: 'The Launch Coast', key: 'spire', keyName: 'the sky spire', sky: 1, ground: 11, tint: 0xccb797, fog: 0xb8a588 },
  { U: 512, name: 'The Dam', key: 'dam', keyName: 'the dam', sky: 0, ground: 12, tint: 0xc9b795, fog: 0x8fabbb },
];
// how big the machine is on the screen at the start of each field; it grows by GROW more while you clear one
export const SIZE = i => 1 + .055 * i, GROW = .55;
// how much of the picture you fill: only ever goes up, straight through every sluice, from an eighth of its height to a good quarter
export const share = (i, p) => .108 + .132 * Math.min(1, (i + Math.max(0, Math.min(1, p))) / 12);
export const F = FIELDS.length, YIELD = 1000, NEED = .45, KEYNEED = .7, PRICE = 9.2; // prices climb faster than the fields do, because loads are worth more as the hearth improves
export const needOf = i => Math.min(.85, NEED + .035 * i); // later fields ask for more of themselves
export const fieldMass = i => YIELD * 8 ** i;
// n: levels expected in each field. m: strength for each level. at: first field where it can be built. c: cost, as a share of the field's mass.
export const NODES = [
  { id: 'claw', g: 'Claws', name: 'Crusher claw', say: 'Break bigger things in fewer blows.', n: 3, m: 1.32, at: 0, c: .009, base: 1.3, unit: 'J' },
  { id: 'reach', g: 'Claws', name: 'Long arm', say: 'Each blow lands on everything in a wider arc.', n: 2, m: 1.2, at: 0, c: .014, base: 2.3, unit: 'm' },
  { id: 'over', g: 'Claws', name: 'Overload', say: 'Pour your cell into one huge blow, then let go.', n: 1, m: 1.3, at: 0, c: .04, base: 4.2, unit: 'm' },
  { id: 'drill', g: 'Claws', name: 'Fault finder', say: 'Every third blow cracks straight through to the far side.', n: 1, m: 1.3, at: 2, c: .05, base: 7, unit: 'm' },
  { id: 'mag', g: 'Magnet', name: 'Pull range', say: 'Loose scrap flies to you from further away.', n: 2, m: 1.25, at: 0, c: .01, base: 5, unit: 'm' },
  { id: 'hold', g: 'Magnet', name: 'Cargo', say: 'Carry a bigger cloud of scrap.', n: 2, m: 1.42, at: 0, c: .012, base: 80, unit: '' },
  { id: 'storm', g: 'Magnet', name: 'Scrap storm', say: 'The cloud you carry spins and grinds whatever it touches.', n: 1, m: 1.5, at: 3, c: .07, base: 1, unit: 'J' },
  { id: 'cell', g: 'Cell', name: 'Bigger cell', say: 'Work longer before going back to charge.', n: 2, m: 1.22, at: 0, c: .013, base: 130, unit: 'C' },
  { id: 'dynamo', g: 'Cell', name: 'Fall dynamo', say: 'Things crashing down near you charge the cell.', n: 1, m: 1.35, at: 1, c: .05, base: 1, unit: 'C' },
  { id: 'arc', g: 'Cell', name: 'Arc chain', say: 'Struck cells leap to the next cell and set it off too.', n: 1, m: 1.3, at: 2, c: .05, base: 6, unit: 'm' },
  { id: 'legs', g: 'Legs', name: 'Drive legs', say: 'Cover ground faster.', n: 1, m: 1.12, at: 0, c: .03, base: 7.6, unit: 'm/s' },
  { id: 'leap', g: 'Legs', name: 'Leap', say: 'Jump. Landing shakes everything around you loose.', n: 1, m: 1.25, at: 1, c: .05, base: 4.6, unit: 'm' },
  { id: 'brood', g: 'Brood', name: 'Brood size', say: 'Copies of your old self haul scrap home.', n: 2, m: 1.27, at: 1, c: .03, base: 3, unit: '' },
  { id: 'chew', g: 'Brood', name: 'Hungry brood', say: 'The brood tears wrecks apart as well.', n: 1, m: 1.4, at: 4, c: .08, base: 1, unit: 'J' },
  { id: 'melt', g: 'Hearth', name: 'White heat', say: 'What the hearth gets out of each kilogram of scrap.', n: 1, m: 1.15, at: 0, c: .05, base: 1, unit: 'x' },
  { id: 'inhale', g: 'Hearth', name: 'Open throat', say: 'The hearth drags in scrap that lands near it.', n: 1, m: 1.3, at: 1, c: .045, base: 9, unit: 'm' },
  { id: 'casc', g: 'Hearth', name: 'Cascade', say: 'Bring down a lot at once and each kilogram counts for up to this much.', n: 1, m: 1.25, at: 1, c: .05, base: 1, unit: 'x' },
  { id: 'cutter', g: 'Tools', name: 'Sun cutter', say: 'A beam that slices legs and hulls from far off.', n: 1, m: 1.4, at: 1, c: .06, base: 5, unit: 'J', tool: 1 },
  { id: 'under', g: 'Tools', name: 'Undertow', say: 'Throw a whirlpool that drags wrecks into itself.', n: 1, m: 1.3, at: 4, c: .09, base: 7, unit: 'm', tool: 1 },
  { id: 'quake', g: 'Tools', name: 'Quake anchor', say: 'Drop it and the ground throws everything down.', n: 1, m: 1.25, at: 6, c: .1, base: 15, unit: 'm', tool: 1 },
  { id: 'ram', g: 'Legs', name: 'Battering run', say: 'Run straight through things instead of round them.', n: 1, m: 1.35, at: 5, c: .08, base: 1, unit: 'J' },
  { id: 'flash', g: 'Tools', name: 'Flashover', say: 'Sets off every cell around you, one after another.', n: 1, m: 1.2, at: 7, c: .1, base: 26, unit: 'm', tool: 1 },
  { id: 'lift', g: 'Tools', name: 'Lift field', say: 'The ground lets go. Everything rises, hangs, then slams down.', n: 1, m: 1.2, at: 8, c: .1, base: 13, unit: 'm', tool: 1 },
  { id: 'echo', g: 'Claws', name: 'Echo', say: 'Every overload lands twice. The second reaches this far.', n: 1, m: 1.15, at: 9, c: .1, base: 1.35, unit: 'x' },
  { id: 'sky', g: 'Tools', name: 'Skyfall', say: 'Calls down a dead satellite where you look.', n: 1, m: 1.2, at: 10, c: .12, base: 17, unit: 'm', tool: 1 },
];
export const byId = Object.fromEntries(NODES.map(n => [n.id, n]));
export const lvl = (s, id) => s.own[id] || 0;
const born = n => n.at * n.n; // levels nobody could have bought before it existed
export const capOf = (s, id) => { const n = byId[id]; return s.field < n.at ? 0 : n.n * (s.field - n.at + 1) + (n.n > 1 ? 1 : 0); };
export const costOf = (s, id) => { const n = byId[id], l = lvl(s, id); return Math.round(YIELD * n.c * PRICE ** (n.at + l / n.n) * 10) / 10; };
export const canBuy = (s, id) => lvl(s, id) < capOf(s, id) && s.mass >= costOf(s, id);
// a side payment is worth about one upgrade, in every field
export function pay(s, k = 1) { const c = NODES.filter(n => lvl(s, n.id) < capOf(s, n.id)).map(n => costOf(s, n.id)).sort((a, b) => a - b); return k * Math.min(c.length ? c[c.length >> 1] : 1e30, fieldMass(s.field) * .05); }
export function buy(s, id) { if (!canBuy(s, id)) return false; s.mass -= costOf(s, id); s.own[id] = lvl(s, id) + 1; if (byId[id].tool && !s.tool) s.tool = id; return true; }
// How strong an upgrade is against the field you stand in. The world doubles at every sluice, so standing still means falling behind.
export function rel(s, id, d = 0) { const n = byId[id], l = lvl(s, id) + d; if (!l && n.at) return 0; const r = l - n.n * (s.field - n.at) - (n.at ? 1 : 0); const lo = -1.5 * n.n; return n.base * n.m ** (r < lo ? lo + (r - lo) * .2 : Math.min(n.n * 1.5 + 1, r)); }
// The same strength in real metres, joules and so on: this is the number that explodes.
export function real(s, id, d = 0) {
  const n = byId[id], U = FIELDS[s.field].U, r = rel(s, id, d), l = lvl(s, id) + d;
  if (id === 'melt') return n.m ** l; if (id === 'casc') return l ? cascCap(l) : 1; if (id === 'brood') return broodN(l); if (id === 'hold') return r * 1.4 * U ** 3 * 64;
  if (n.unit === 'm' || n.unit === 'm/s') return r * U; if (n.unit === 'J') return r * 900 * (U * 4) ** 4; if (n.unit === 'C') return r * (U * 4) ** 3; return r;
}
export const broodN = l => l ? Math.min(140, Math.max(3 + l, Math.round(2 + 2 * 1.18 ** l))) : 0;
export const cascCap = l => 1.5 + l * .05; // big falls pay up to about double. It used to reach 7.5 on top of every other bonus, and money ran away
export const cascade = (n, l) => l ? Math.min(cascCap(l), 1 + Math.max(0, Math.log2(n / 25)) * .25) : 1;
const P = ['', 'k', 'M', 'G', 'T', 'P', 'E', 'Z', 'Y'];
export function si(x, u) { if (!(x > 0)) return '0 ' + u; let k = 0; while (x >= 999.5 && k < 8) { x /= 1000; k++; } return (x >= 99.5 ? Math.round(x) : x >= 9.95 ? x.toFixed(1) : x.toFixed(2)) .toString().replace(/\.0+$/, '') + ' ' + P[k] + u; }
const W = [['kg', 1], ['t', 1e3], ['kt', 1e6], ['Mt', 1e9], ['Gt', 1e12], ['Tt', 1e15]];
export function kg(x) { let i = 0; while (i < W.length - 1 && x >= W[i + 1][1]) i++; const v = x / W[i][1]; return (v >= 100 ? Math.round(v) : v >= 10 ? v.toFixed(1) : v.toFixed(i ? 2 : 1)).toString().replace(/\.0+$/, '') + ' ' + W[i][0]; }
export const len = m => m < 1 ? Math.round(m * 100) + ' cm' : m < 1000 ? (m < 10 ? m.toFixed(1) : Math.round(m)) + ' m' : (m / 1000).toFixed(1) + ' km';
export const fresh = () => ({ v: 2, field: 0, mass: 0, total: 0, own: {}, tool: '', gone: '', down: '', flat: '', keyGone: 0, time: 0, seen: {}, map: 2, eco: 2, tides: 0, best: 0, book: {}, beat: {}, foe: null, cell: 1, lay: '', at: null, ended: 0, old: 0, set: {} });
export const valid = t => { try { return JSON.parse(t)?.v === 2; } catch { return false; } };
export function load(t) { try { const d = JSON.parse(t); if (!d || d.v !== 2) return fresh(); const s = { ...fresh(), ...d, map: d.map || 1, eco: 2 }; if (d.eco !== 2) s.mass = Math.min(s.mass, 12 * fieldMass(Math.min(F - 1, s.field | 0))); /* money from before the bonuses were capped: enough for a whole board, not endless */ for (const k of ['field', 'mass', 'total', 'time', 'tides', 'best', 'keyGone', 'old']) if (!Number.isFinite(s[k]) || s[k] < 0) s[k] = 0; s.field = Math.min(F - 1, s.field | 0); for (const k of ['own', 'seen', 'set', 'book', 'beat']) if (!s[k] || typeof s[k] !== 'object') s[k] = {}; for (const k in s.own) if (!byId[k] || !Number.isInteger(s.own[k]) || s.own[k] < 0) delete s.own[k]; for (const k in s.book) { const b = s.book[k]; if (!b || typeof b !== 'object') delete s.book[k]; else s.book[k] = { t: +b.t || 0, big: +b.big || 0, got: b.got || {}, have: b.have || {} }; } if (!(s.cell >= 0 && s.cell <= 1)) s.cell = 1; if (s.foe && !(s.foe.hp > 0 && Number.isFinite(s.foe.x) && Number.isFinite(s.foe.z))) s.foe = null; if (typeof s.gone !== 'string') s.gone = ''; if (!Array.isArray(s.at) || !s.at.every(Number.isFinite) || s.at.length !== 2) s.at = null; return s; } catch { return fresh(); } }
// one bit for every part already taken, so a reload keeps the field as it was
export const pack = a => { const b = new Uint8Array(Math.ceil(a.length / 8)); a.forEach((x, i) => { if (x) b[i >> 3] |= 1 << (i & 7); }); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s); };
export const unpack = (t, n) => { const o = new Uint8Array(n); try { const s = atob(t); for (let i = 0; i < n; i++) o[i] = (s.charCodeAt(i >> 3) || 0) >> (i & 7) & 1; } catch { /* unreadable: nothing taken */ } return o; };
