// Sculpts the cats: soft blends of simple solids, meshed on a fine grid (surface nets).
// node tools/sculpt-cats.mjs models/cats.bin   -> four meshes, positions as 16-bit, indices as 16-bit
import fs from 'fs';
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
function head(p) {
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
function sitting(p) {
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
function lying(p) {
  let d = cap(p, V(.17, .064, -.02), V(-.02, .078, -.012), .068, .063);
  d = smin(d, ell(p, V(.178, .07, .006), V(.08, .072, .068)), .05);         // haunch
  d = smin(d, ell(p, V(-.055, .078, .0), V(.058, .06, .056)), .05);           // shoulder
  d = smin(d, cap(p, V(-.06, .095, .01), V(-.125, .125, .03), .044, .036), .05);
  d = smin(d, cap(p, V(.15, .016, .055), V(.085, .013, .074), .02, .0135), .02);     // back foot
  d = smin(d, cap(p, V(-.075, .05, .035), V(-.10, .018, .088), .023, .0165), .02);   // the paw that hangs
  d = smin(d, cap(p, V(-.10, .018, .088), V(-.107, -.075, .102), .0155, .0125), .014);
  d = smin(d, ell(p, V(-.107, -.088, .106), V(.0155, .019, .0155)), .01);
  d = smin(d, cap(p, V(-.10, .04, .03), V(-.165, .014, .072), .021, .0145), .02);    // the paw it leans on
  d = smin(d, ell(p, V(-.172, .012, .078), V(.017, .0125, .018)), .01);
  return smin(d, head(rot(p, V(-.150, .146, .062), -.12, .20, .07)), .022);
}
function mesh(f, lo, hi, s) {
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
const out = [];
const SIT = [[-.115, -.012, -.16], [.115, .455, .12]], LIE = [[-.225, -.125, -.105], [.27, .245, .145]];
// each body twice: as it is seen, and coarser for the layers of fur over it
for (const [f, lo, hi, s] of [[sitting, ...SIT, .0066], [lying, ...LIE, .007], [sitting, ...SIT, .0105], [lying, ...LIE, .0105]]) {
  const { P, T } = mesh(f, lo, hi, s); console.log(P.length, 'verts', T.length / 3, 'tris');
  const h = Buffer.alloc(8); h.writeUInt32LE(P.length, 0); h.writeUInt32LE(T.length, 4);
  const p = Buffer.alloc(P.length * 6); P.forEach((v, i) => v.forEach((x, k) => p.writeInt16LE(Math.round(x * 50000), i * 6 + k * 2)));
  const t = Buffer.alloc(T.length * 2 + (T.length % 2 ? 2 : 0)); T.forEach((x, i) => t.writeUInt16LE(x, i * 2));
  const pad = Buffer.alloc((4 - ((p.length) % 4)) % 4); out.push(h, p, pad, t);
}
fs.writeFileSync(process.argv[2], Buffer.concat(out)); console.log(Buffer.concat(out).length);
