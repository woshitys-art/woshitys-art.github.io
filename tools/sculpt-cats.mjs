// Sculpts the cats: soft blends of simple solids, meshed on a fine grid (surface nets).
// node tools/sculpt-cats.mjs models/cats.bin   -> four meshes, positions as 16-bit, indices as 16-bit, then their poses
// Takes about four minutes.
import fs from 'fs';
import { fileURLToPath } from 'url';
import { POSES, bones, by, flip, holds, neighbours, quat, ring, shares, times, unit, walk } from './cat-poses.mjs';
const V = (x, y, z) => [x, y, z], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.hypot(...a);
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
const smax = (a, b, k) => -smin(-a, -b, k);
const ell = (p, c, r) => { const q = sub(p, c), k0 = Math.hypot(q[0] / r[0], q[1] / r[1], q[2] / r[2]), k1 = Math.hypot(q[0] / r[0] ** 2, q[1] / r[1] ** 2, q[2] / r[2] ** 2); return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
const cap = (p, a, b, ra, rb) => { const ba = sub(b, a), pa = sub(p, a), h = Math.min(1, Math.max(0, dot(pa, ba) / dot(ba, ba))); return len(sub(pa, ba.map((v) => v * h))) - (ra + (rb - ra) * h); };
const rot = (p, c, yaw, pitch = 0, roll = 0) => { // world point into a turned head's frame
  let [x, y, z] = sub(p, c); let s = Math.sin(-yaw), k = Math.cos(-yaw); [x, z] = [x * k + z * s, -x * s + z * k];
  s = Math.sin(-pitch); k = Math.cos(-pitch); [y, z] = [y * k - z * s, y * s + z * k];
  s = Math.sin(-roll); k = Math.cos(-roll); [x, y] = [x * k - y * s, x * s + y * k]; return [x, y, z]; };
// head around the origin, looking down +z
export function head(p) {
  const q = [Math.abs(p[0]), p[1], p[2]];
  let d = ell(p, V(0, 0, 0), V(.051, .044, .05));
  d = smin(d, ell(q, V(.024, -.014, .02), V(.026, .024, .028)), .02);          // cheeks
  d = smin(d, ell(p, V(0, .004, .032), V(.018, .022, .024)), .02);             // bridge
  d = smin(d, ell(q, V(.0095, -.0165, .046), V(.0125, .0105, .0125)), .009);   // whisker pads
  d = smin(d, ell(p, V(0, -.027, .038), V(.012, .008, .012)), .008);           // chin
  d = smin(d, ell(p, V(0, -.0085, .0575), V(.0062, .0042, .0045)), .004);      // nose
  d = smax(d, -ell(q, V(.0215, .0055, .0475), V(.0125, .0095, .0105)), .006);  // eye sockets
  // ears: a leaning cone, hollowed from the front
  const e = sub(q, V(.030, .030, -.006)), h = .048, t = Math.min(1, Math.max(0, e[1] / h));
  const cx = .009 * t, r = .0245 * (1 - t) ** .88 + .0016;
  let ear = (Math.hypot((e[0] - cx) / 1, (e[2] + .005 * t) / .5) - r) * .5;
  ear = smax(ear, Math.max(-e[1] - .012, e[1] - h), .004);
  const hol = (Math.hypot(e[0] - cx, (e[2] - .0105 * (1 - t) - .0025) / .5) - r * .8) * .5;
  ear = smax(ear, -Math.max(hol, -e[1] + .004), .003);
  return smin(d, ear, .012);
}
export function sitting(p) {
  const q = [Math.abs(p[0]), p[1], p[2]];
  let d = cap(p, V(0, .085, -.062), V(0, .215, .006), .08, .055);
  d = smin(d, ell(p, V(0, .19, .03), V(.047, .064, .042)), .05);               // chest
  d = smin(d, ell(q, V(.032, .192, .008), V(.026, .046, .036)), .035);         // shoulders
  d = smin(d, cap(p, V(0, .22, .008), V(0, .315, .03), .049, .036), .055);      // neck
  d = smin(d, ell(q, V(.047, .066, -.042), V(.042, .066, .076)), .04);          // haunches
  d = smin(d, cap(q, V(.03, .17, .035), V(.0245, .02, .062), .0225, .0125), .024);
  d = smin(d, ell(q, V(.0245, .0115, .074), V(.0155, .0125, .024)), .012);
  d = smin(d, ell(q, V(.058, .011, .028), V(.0165, .012, .034)), .014);
  d = smin(d, head(rot(p, V(0, .358, .043), 0, 0)), .022);
  return smax(d, -p[1], .003);
}
// lying along x on the edge of a shelf at y = 0, head to -x turned to the viewer, one paw over the edge (+z)
export function lying(p) {
  let d = cap(p, V(.17, .064, -.02), V(-.02, .078, -.012), .068, .063);
  d = smin(d, ell(p, V(.178, .07, .006), V(.08, .072, .068)), .05);         // haunch
  d = smin(d, ell(p, V(-.055, .078, .0), V(.058, .06, .056)), .05);           // shoulder
  d = smin(d, cap(p, V(-.06, .095, .01), V(-.125, .125, .03), .044, .036), .05);
  d = smin(d, cap(p, V(.15, .016, .055), V(.085, .013, .074), .02, .0135), .03);     // back foot: no hole left behind it, a poseable cat has to be one skin
  d = smin(d, cap(p, V(-.075, .05, .035), V(-.10, .018, .088), .023, .0165), .02);   // the paw that hangs
  d = smin(d, cap(p, V(-.10, .018, .088), V(-.107, -.075, .102), .0155, .0125), .014);
  d = smin(d, ell(p, V(-.107, -.088, .106), V(.0155, .019, .0155)), .01);
  d = smin(d, cap(p, V(-.10, .04, .03), V(-.165, .014, .072), .021, .0145), .02);    // the paw it leans on
  d = smin(d, ell(p, V(-.172, .012, .078), V(.017, .0125, .018)), .01);
  return smin(d, head(rot(p, V(-.150, .146, .062), -.12, .20, .07)), .022);
}
export function mesh(f, lo, hi, s) {
  const n = lo.map((l, i) => Math.ceil((hi[i] - l) / s) + 1), g = new Float32Array(n[0] * n[1] * n[2]);
  const id = (i, j, k) => i + n[0] * (j + n[1] * k);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) g[id(i, j, k)] = f([lo[0] + i * s, lo[1] + j * s, lo[2] + k * s]);
  const vid = new Map(), P = [], T = [];
  const C = [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]], E = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const c = C.map(([a, b, d]) => g[id(i + a, j + b, k + d)]); let m = 0, a = [0, 0, 0];
    for (const [u, v] of E) if ((c[u] < 0) !== (c[v] < 0)) { const t = c[u] / (c[u] - c[v]); for (let x = 0; x < 3; x++) a[x] += C[u][x] + (C[v][x] - C[u][x]) * t; m++; }
    if (m) { vid.set(id(i, j, k), P.length); P.push(a.map((v, x) => lo[x] + ([i, j, k][x] + v / m) * s)); }
  }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const a = g[id(i, j, k)] < 0;
    for (const [di, dj, dk, u, v] of [[1,0,0,[0,1,0],[0,0,1]],[0,1,0,[0,0,1],[1,0,0]],[0,0,1,[1,0,0],[0,1,0]]]) {
      if (a === (g[id(i + di, j + dj, k + dk)] < 0)) continue;
      const w = (x, y) => vid.get(id(i - x * u[0] - y * v[0], j - x * u[1] - y * v[1], k - x * u[2] - y * v[2]));
      const q = [w(0, 0), w(1, 0), w(1, 1), w(0, 1)]; if (!a) q.reverse();
      T.push(q[0], q[1], q[2], q[0], q[2], q[3]);
    }
  }
  for (let r = 0; r < 2; r++) for (const p of P) {
    const e = 5e-4, d = f(p), g = [0, 1, 2].map((x) => { const a = [...p], b = [...p]; a[x] += e; b[x] -= e; return (f(a) - f(b)) / (2 * e); }), l = dot(g, g);
    if (l > .05) for (let x = 0; x < 3; x++) p[x] -= Math.max(-s / 2, Math.min(s / 2, d * g[x] / l));
  }
  return { P, T };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
const out = [], put = (b) => out.push(b, Buffer.alloc((4 - (b.length % 4)) % 4));
const SIT = [[-.115, -.012, -.16], [.115, .455, .12]], LIE = [[-.225, -.125, -.105], [.27, .245, .145]];
// each body twice: as it is seen, and coarser for the layers of fur over it
const meshes = [[sitting, ...SIT, .0066], [lying, ...LIE, .007], [sitting, ...SIT, .0105], [lying, ...LIE, .0105]].map((a) => mesh(...a));
for (const { P, T } of meshes) {
  console.log(P.length, 'verts', T.length / 3, 'tris');
  const h = Buffer.alloc(8); h.writeUInt32LE(P.length, 0); h.writeUInt32LE(T.length, 4); out.push(h);
  put(Buffer.from(Int16Array.from(P.flat(), (x) => Math.round(x * 50000)).buffer)); put(Buffer.from(Uint16Array.from(T).buffer));
}
// Then how each of them moves (src/props.js puts it back together). A point follows three bones: hips,
// chest and head, one byte each for the hips and the head and the chest has the rest. What the bones
// alone get wrong is kept for each pose, with the way the coat faces there. The head is rigid and needs none.
const NAMES = ['loaf', 'curl', 'stretch'], COLLAR = { sitting: [[0, .3, .026], [0, .971, .238]], lying: [[-.1, .113, .022], [-.874, .404, .269]] }, HIGH = { sitting: 1.05, lying: .75 };      // and how far up the neck when she is down
const square = (v, n) => { const k = dot(v, n); return unit(v.map((x, i) => x - n[i] * k)); }, frame = (a, b) => { const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; return [0, 1, 2].flatMap((i) => [a[i], b[i], c[i]]); };
const moves = (a, b) => { const r = times(b[1], flip(a[1])), o = by(r, a[0]); return (p) => by(r, p).map((v, i) => v + b[0][i] - o[i]); };
const facing = (n) => { const l = Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]); let [x, y] = [n[0] / l, n[1] / l]; if (n[2] < 0) [x, y] = [(1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1)]; return Math.round((x * .5 + .5) * 255) * 256 + Math.round((y * .5 + .5) * 255) - 32768; };
const rigs = [];
meshes.forEach(({ P, T }, m) => {
  const cat = m % 2 ? 'lying' : 'sitting', rig = POSES[cat], from = bones(rig.base); if (m % 2) rig.base.floor = -.14;      // that paw hangs below the shelf
  const own = shares(P, T, rig.base, head), hold = holds(P, T, rig.base, own, cat === 'sitting'), near = neighbours(P, T), rest = P.map((p, i) => near[i].reduce((s, j) => s + len(sub(p, P[j])), 0) / near[i].length);
  const share = own.map((w) => { const a = Math.round(w[0] * 255), b = Math.round(w[2] * 255); return [a, b]; }), soft = share.flatMap((w, i) => (w[1] < 255 ? [i] : []));
  const n = Buffer.alloc(4); n.writeUInt32LE(soft.length, 0); out.push(n); put(Buffer.from(share.map((w) => w[0]))); put(Buffer.from(share.map((w) => w[1])));
  const [mid, axis] = COLLAR[cat], [heart, girth] = ring(rig.base, mid, axis), mean = (L) => L.reduce((s, p) => s.map((v, k) => v + p[k] / L.length), [0, 0, 0]);
  const w = mean(P.flatMap((p, i) => { const d = sub(p, mid), a = dot(d, axis), r = Math.sqrt(dot(d, d) - a * a); return Math.abs(a) < .012 && r < .065 ? [own[i]] : []; })), numbers = [...from.flatMap(([c, r]) => [...c, ...quat(r)]), 0, 0, 0, 1, 0, 0, 0, 1];
  for (const name of NAMES) {
    const to = bones(rig[name]), go = from.map((b, k) => moves(b, to[k])), got = process.argv[3] ? null : walk(P, T, rig.base, rig[name], head, own, hold, rest);
    const carried = (p, a) => go.map((g) => g(p)).reduce((s, q, k) => s.map((v, j) => v + q[j] * a[k]), [0, 0, 0]);
    if (got) put(Buffer.from(Int16Array.from(soft.flatMap((i) => { const [a, b] = share[i], at = carried(P[i].map((x) => Math.round(x * 50000) / 50000), [a / 255, 1 - (a + b) / 255, b / 255]); return [...sub(got.P[i], at).map((v) => Math.round(v * 50000)), facing(got.N[i])]; })).buffer));
    // the collar lies square to the neck with its tag under her chin. Curled up it is lost in her fur
    const [n0, n1] = rig[name].neck, dir = unit(sub(n1, n0).slice(0, 3)), [c, r] = ring(rig[name], n0.slice(0, 3).map((v, k) => v + (n1[k] - v) * HIGH[cat]), dir), tag = square([...by(rig[name].head[1], [0, -.4, 1])], dir), turned = times(frame(dir, tag), flip(frame(unit(axis), square(cat === 'sitting' ? [0, 0, 1] : [-.3, -1, .7], unit(axis))))), q = quat(turned);
    numbers.push(...to.flatMap(([o, t]) => [...o, ...quat(t)]), ...sub(c.map((v, k) => v + by(turned, sub(mid, heart))[k]), carried(mid, w)), Math.min(1.2, r / girth) * (name === 'curl' ? .5 : 1), ...q);
    console.log(cat, m, name);
  }
  if (m < 2) rigs.push(...numbers, ...w);
});
out.push(Buffer.from(Float32Array.from(rigs).buffer));
const all = Buffer.concat(out);
// with a second word the poses stay as they are in the file, and only the bones and the collars are written again
if (process.argv[3]) { const old = fs.readFileSync(process.argv[2]), end = out.at(-1); end.copy(old, old.length - end.length); fs.writeFileSync(process.argv[2], old); } else fs.writeFileSync(process.argv[2], all);
console.log(all.length);
}
