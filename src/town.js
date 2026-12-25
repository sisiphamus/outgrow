// Small familiar things all round your feet: cans, then cars, then houses, then whole streets of towers. You walk through them.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { patch } from './look.js';
import { rng, TX } from './lib.js';
const box = (w, h, d, x, y, z, c) => paint(new T.BoxGeometry(w, h, d).translate(x, y, z), c), cone = (r, h, n, y, c, t = 0) => paint(new T.CylinderGeometry(t, r, h, n).translate(0, y, 0), c);
function paint(g, c) { const q = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; }
const gable = (w, h, d, y, c) => { const g = new T.CylinderGeometry(.5774, .5774, 1, 3).rotateX(Math.PI / 2).rotateZ(Math.PI); g.computeBoundingBox(); const b = g.boundingBox; g.translate(0, -b.min.y, 0).scale(w / (b.max.x - b.min.x), h / (b.max.y - b.min.y), d).translate(0, y, 0); return paint(g, c); };
const tower = (w, d, h, cap) => [box(w, h, d, 0, h / 2, 0, 0xffffff), box(w * .62, cap, d * .62, 0, h + cap / 2, 0, 0xb9b4aa), box(w * 1.12, h * .06, d * 1.12, 0, h * .03, 0, 0x9d978c)];
// name: [height in metres, footprint, texture, texture size, colours, shape]
const KIND = {
  can: [.12, .1, 'paint', .1, [0xb5362a, 0x2b6a8a, 0xd69a2d, 0xe6e3da], () => [cone(.034, .12, 10, .06, 0xffffff, .034), cone(.03, .008, 10, .124, 0xcccccc, .03)]],
  bottle: [.26, .12, 'glass', .3, [0x4f7a4c, 0x7a5a30, 0x6f97a0], () => [cone(.04, .17, 9, .085, 0xffffff, .04), cone(.04, .05, 9, .195, 0xffffff, .015), cone(.015, .05, 9, .24, 0xffffff, .015)]],
  crate: [.42, .7, 'wood', .8, [0xffffff, 0xd8b98c, 0xb98f62], () => [box(.6, .4, .45, 0, .2, 0, 0xffffff), box(.63, .06, .48, 0, .38, 0, 0xdddddd)]],
  cone: [.75, .6, 'paint', 1, [0xe2672a], () => [cone(.18, .7, 10, .38, 0xffffff, .03), box(.42, .05, .42, 0, .025, 0, 0x555555)]],
  drum: [.9, .8, 'paint', 1.4, [0x2b6a8a, 0xb5362a, 0xd69a2d], () => [cone(.29, .88, 12, .44, 0xffffff, .29)]],
  car: [1.5, 4.8, 'paint', 3, [0xb5362a, 0xe6e3da, 0x2b4a66, 0xd69a2d, 0x3c807c], () => [box(1.75, .6, 4.3, 0, .62, 0, 0xffffff), box(1.5, .55, 2.1, 0, 1.18, -.2, 0x39454a), box(1.8, .5, .7, 0, .33, 1.35, 0x222222), box(1.8, .5, .7, 0, .33, -1.35, 0x222222)]],
  tank20: [2.6, 6.6, 'corr', 2.4, [0xb5362a, 0x2b4a66, 0x3c807c, 0xcf6426], () => [box(2.4, 2.6, 6, 0, 1.3, 0, 0xffffff)]],
  tree: [8, 6, 'verd', 5, [0x6f8f4a, 0x8a9a50, 0x5a7c48], () => [cone(.35, 3, 6, 1.5, 0x7a5a3a, .25), cone(2.7, 3.6, 8, 4, 0xffffff, .9), cone(1.9, 3, 8, 6.4, 0xffffff, .1)]],
  house: [7.4, 10, 'brick', 4, [0xffffff, 0xe6d6bb, 0xd9b9a0, 0xcfd6d6], () => [box(7, 4.8, 8.6, 0, 2.4, 0, 0xffffff), gable(8, 2.7, 9.4, 4.8, 0xb0563e), box(.9, 2, .9, 1.9, 7, 2, 0x9a5a48)]],
  flats: [21, 26, 'brick', 9, [0xffffff, 0xe0d3bd, 0xc9d2d4], () => [box(13, 20, 21, 0, 10, 0, 0xffffff), box(3.4, 3, 4, 2, 21.4, 3, 0xb9b4aa)]],
  block: [58, 34, 'glass', 16, [0xffffff, 0xdce8ea, 0xe9d9c4], () => tower(22, 24, 54, 5)],
  high: [135, 52, 'glass', 30, [0xffffff, 0xcfe3e6, 0xe6d8c4], () => tower(34, 36, 126, 12)],
  sky: [240, 80, 'glass', 48, [0xffffff, 0xd6e6ea, 0xe9dcc8], () => [...tower(50, 50, 214, 22), box(3, 40, 3, 0, 250, 0, 0xc4bfb4)]],
};
const M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), S = new T.Vector3(), UP = new T.Vector3(0, 1, 0), COL = new T.Color();
export class Town {
  constructor(scene) { this.scene = scene; this.meshes = []; this.all = []; this.grid = new Map(); }
  clear() { for (const m of this.meshes) { this.scene.remove(m); m.geometry.dispose(); m.material.dispose(); m.dispose(); } this.meshes = []; this.all = []; this.grid.clear(); }
  // free(x, z): may something stand here? down: which ones were already flat in the save
  build(i, U, target, h, free, down) {
    this.clear(); const r = rng(4100 + i), kinds = Object.keys(KIND).filter(k => { const s = KIND[k][0] / U; return s > .11 && s < .95; }), by = Object.fromEntries(kinds.map(k => [k, []])); if (!kinds.length) return;
    for (let tries = 0; this.all.length < target && tries < 900; tries++) { const a = r() * 6.283, d = 9 + Math.sqrt(r()) * 57, cx = Math.cos(a) * d, cz = Math.sin(a) * d, yaw = r() * 6.283, c = Math.cos(yaw), s = Math.sin(yaw), k = kinds[r() * kinds.length | 0], gap = KIND[k][1] / U * (i < 3 ? 1.9 : 1.3), n = 3 + (r() * 4 | 0);
      for (let q = 0; q < n * n && this.all.length < target; q++) { const R = [r(), r(), r(), r(), r(), r(), r(), r(), r()]; if (R[0] < .18) continue; const kk = R[1] < .72 ? k : kinds[R[2] * kinds.length | 0], j = i < 3 ? .5 : .08, gx = (q % n - n / 2 + (R[3] - .5) * j) * gap + (i > 2 && q % n >= n / 2 ? gap * .55 : 0), gz = ((q / n | 0) - n / 2 + (R[4] - .5) * j) * gap, x = cx + gx * c - gz * s, z = cz + gx * s + gz * c, w = KIND[kk][1] / U * .5; if (!free(x, z, w) || this.near(x, z, w * 1.7).length) continue; const o = { k: kk, x, z, y: h(x, z) - .02, w, a: i < 3 ? R[5] * 6.283 : -yaw + (R[6] < .5 ? 0 : Math.PI / 2), s: .82 + R[7] * .4, c: KIND[kk][4][R[8] * KIND[kk][4].length | 0], id: this.all.length, up: true }; this.all.push(o); by[kk].push(o); const key = this.key(x, z); (this.grid.get(key) || this.grid.set(key, []).get(key)).push(o); } }
    for (const k of kinds) { const l = by[k]; if (!l.length) continue; const D = KIND[k], g = mergeGeometries(D[5]()).scale(1 / U, 1 / U, 1 / U), f = (1 / (D[3] / U)).toFixed(3), mat = patch(new T.MeshStandardMaterial({ roughness: .9, vertexColors: true }), { key: 'town' + k + U, vp: 'varying vec3 vT; varying vec3 vO;', v: 'vT=position; vO=normal;', fp: 'varying vec3 vT; varying vec3 vO;', color: `vec3 ao=abs(vO); vec2 tu=ao.y>.6?vT.xz:ao.x>ao.z?vT.zy:vT.xy; diffuseColor.rgb*=texture(uC,vec3(tu*${f},ao.y>.6?5.:${TX[D[2]]}.)).rgb*1.45; diffuseColor.rgb*=.72+.28*smoothstep(0.,${(D[0] / U * .3).toFixed(3)},vT.y);` }), m = new T.InstancedMesh(g, mat, l.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; l.forEach((o, n) => { o.m = m; o.n = n; if (down?.[o.id]) o.up = false; this.put(o); m.setColorAt(n, COL.set(o.c).multiplyScalar(o.up ? 1 : .55)); }); this.meshes.push(m); this.scene.add(m); } }
  key(x, z) { return (Math.floor(x / 2) + 64) * 256 + Math.floor(z / 2) + 64; }
  near(x, z, r) { const o = [], a = Math.floor((x - r - 1) / 2), b = Math.floor((x + r + 1) / 2), c = Math.floor((z - r - 1) / 2), d = Math.floor((z + r + 1) / 2); for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) for (const q of this.grid.get((i + 64) * 256 + j + 64) || []) if (q.up !== null && Math.hypot(q.x - x, q.z - z) < r + q.w) o.push(q); return o; }
  put(o) { const s = o.s; M.compose(P.set(o.x, o.y, o.z), Q.setFromAxisAngle(UP, o.a), o.up ? S.set(s, s, s) : S.set(s * 1.25, s * .07, s * 1.25)); o.m.setMatrixAt(o.n, M); o.m.instanceMatrix.needsUpdate = true; }
  // flatten everything within r of here; says what went
  crush(x, z, r) { const hit = this.near(x, z, r).filter(o => o.up); for (const o of hit) { o.up = false; this.put(o); o.m.setColorAt(o.n, COL.set(o.c).multiplyScalar(.55)); o.m.instanceColor.needsUpdate = true; } return hit; }
  flat() { return this.all.map(o => !o.up); }
}
