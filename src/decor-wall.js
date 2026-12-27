// Decorations for the long stretches between the paintings: LOW stands on the floor under a window
// and stays below its sill, HIGH hangs on a narrow strip of wall above the chair rail.
// Each is made twice from the same random numbers: make(true) for when the visitor is near, and
// make(false), with the same outline and colours, for when it is far. So every number is drawn from
// `r` before `full` is looked at, or the piece would change shape as it is swapped.
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, MathUtils, ShapeUtils, Vector2, Vector3 } from 'three';
import { piece } from './pieces.js';

const { PI, sin, cos, abs, min, max, sqrt, hypot } = Math, TAU = PI * 2;
const { lerp, smoothstep } = MathUtils;

// ---------- colours: dark and matt, so that the paintings stay the brightest things on the wall ----------
const OAK = 0x6d4a2d, WALNUT = 0x4a2f1e, PINE = 0x8a6a45, BRASS = 0x9a7638, OLDBRASS = 0x6b5230, IRON = 0x33363c;
const PAPER = 0x9c8c6c, LINEN = 0x8a8069, ROPE = 0x7d6845, WINE = 0x4c2320, NAVY = 0x26364f, INK = 0x14161b, SOIL = 0x1d150f;
const tone = new Color();
/** The same colour, lighter or darker. */
const shade = (c, k) => tone.set(c).multiplyScalar(k).getHex();

// ---------- shapes ----------
/** Points and triangles to a shape. The normals are worked out here, on plain numbers: these are made while someone walks. */
function solid(p, ix, n) {
  const g = new BufferGeometry(), P = new Float32Array(p);
  if (!n) {
    n = new Float32Array(P.length);
    for (let i = 0; i < ix.length; i += 3) {
      const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3;
      const ex = P[b] - P[a], ey = P[b + 1] - P[a + 1], ez = P[b + 2] - P[a + 2], fx = P[c] - P[a], fy = P[c + 1] - P[a + 1], fz = P[c + 2] - P[a + 2];
      const x = ey * fz - ez * fy, y = ez * fx - ex * fz, z = ex * fy - ey * fx;
      n[a] += x; n[a + 1] += y; n[a + 2] += z; n[b] += x; n[b + 1] += y; n[b + 2] += z; n[c] += x; n[c + 1] += y; n[c + 2] += z;
    }
    for (let i = 0; i < n.length; i += 3) { const l = sqrt(n[i] ** 2 + n[i + 1] ** 2 + n[i + 2] ** 2) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
  }
  g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(n), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array((P.length / 3) * 2), 2));
  g.setIndex(ix);
  return g;
}

/**
 * A surface through f(u, v) = [x, y, z], both from 0 to 1. It faces the way (along u) x (along v) points.
 * wrap: the last column is the first again. thick: a second layer behind it, so that it is seen from both sides.
 * from, to: the first or last row is a single point, which saves the triangles that would have no size.
 */
function sheet(nu, nv, f, { wrap = false, thick = 0, from = false, to = false } = {}) {
  const p = [], ix = [], n = wrap ? nv : nv + 1;
  for (let i = 0; i <= nu; i++) for (let j = 0; j < n; j++) { const q = f(i / nu, j / nv); p.push(q[0], q[1], q[2]); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * n + j, d = i * n + ((j + 1) % n), b = a + n, c = d + n;
    if (!to || i < nu - 1) ix.push(a, b, c);
    if (!from || i) ix.push(a, c, d);
  }
  const front = solid(p, ix);
  if (!thick) return front;
  const N = front.attributes.normal.array, count = p.length / 3, len = ix.length;
  for (let i = 0; i < count * 3; i++) p.push(p[i] - N[i] * thick);
  for (let i = 0; i < len; i += 3) ix.push(ix[i] + count, ix[i + 2] + count, ix[i + 1] + count);
  return solid(p, ix);
}

/**
 * A box. edge: how far its edges are planed off, so that they catch the light. For a light copy, instead,
 * the sides worth drawing: x X y Y z Z, small letters for the left, the underside and the back.
 * `top` narrows the upper end.
 */
function block(w, h, d, edge = 'xXyYzZ', top = 1) {
  const p = [], n = [], ix = [], H = [w / 2, h / 2, d / 2], b = edge;
  if (typeof edge === 'string') {
    for (const side of edge) {
      const a = 'xyz'.indexOf(side.toLowerCase()), s = side < 'a' ? 1 : -1, u = (a + 1) % 3, v = (a + 2) % 3, at = p.length / 3;
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const q = [0, 0, 0], m = [0, 0, 0]; q[a] = s * H[a]; q[u] = i * s * H[u]; q[v] = j * H[v]; m[a] = s;
        const k = q[1] > 0 ? top : 1; p.push(q[0] * k, q[1], q[2] * k); n.push(...m);
      }
      ix.push(at, at + 1, at + 2, at, at + 2, at + 3);
    }
    return solid(p, ix, n);
  }
  // three points at each corner, one for each side that meets there
  const id = (x, y, z, a) => (x * 4 + y * 2 + z) * 3 + a;
  for (let c = 0; c < 8; c++) for (let a = 0; a < 3; a++) {
    const s = [c & 4 ? 1 : -1, c & 2 ? 1 : -1, c & 1 ? 1 : -1], q = s.map((v, k) => v * (H[k] - (k === a ? 0 : b))), k = s[1] > 0 ? top : 1;
    p.push(q[0] * k, q[1], q[2] * k); n.push(...s.map((v, k2) => (k2 === a ? v : 0)));
  }
  const face = (...v) => {          // turned whichever way makes it look outwards
    const [A, B, C] = v.map((i) => p.slice(i * 3, i * 3 + 3)), e = B.map((x, i) => x - A[i]), f = C.map((x, i) => x - A[i]);
    const out = (e[1] * f[2] - e[2] * f[1]) * (A[0] + B[0] + C[0]) + (e[2] * f[0] - e[0] * f[2]) * (A[1] + B[1] + C[1]) + (e[0] * f[1] - e[1] * f[0]) * (A[2] + B[2] + C[2]);
    for (let i = 2; i < v.length; i++) out > 0 ? ix.push(v[0], v[i - 1], v[i]) : ix.push(v[0], v[i], v[i - 1]);
  };
  for (const s of [0, 1]) {
    face(id(s, 0, 0, 0), id(s, 1, 0, 0), id(s, 1, 1, 0), id(s, 0, 1, 0));
    face(id(0, s, 0, 1), id(1, s, 0, 1), id(1, s, 1, 1), id(0, s, 1, 1));
    face(id(0, 0, s, 2), id(1, 0, s, 2), id(1, 1, s, 2), id(0, 1, s, 2));
    for (const t of [0, 1]) {
      face(id(0, s, t, 1), id(1, s, t, 1), id(1, s, t, 2), id(0, s, t, 2));
      face(id(s, 0, t, 0), id(s, 1, t, 0), id(s, 1, t, 2), id(s, 0, t, 2));
      face(id(s, t, 0, 0), id(s, t, 1, 0), id(s, t, 1, 1), id(s, t, 0, 1));
      face(id(0, s, t, 0), id(0, s, t, 1), id(0, s, t, 2)); face(id(1, s, t, 0), id(1, s, t, 1), id(1, s, t, 2));
    }
  }
  return solid(p, ix, n);
}

/** Turned on a lathe: [distance from the middle, height], from the bottom up. */
const lathe = (pts, seg) => sheet(pts.length - 1, seg, (u, v) => {
  const [l, y] = pts[Math.round(u * (pts.length - 1))];
  return [-sin(v * TAU) * l, y, cos(v * TAU) * l];
}, { wrap: true, from: !pts[0][0], to: !pts[pts.length - 1][0] });

/** A round bar through the points. radius: a number, or a function of how far along it is (0 to 1). */
function sweep(pts, radius, seg, sides, { ends = true, flat = 1 } = {}) {
  const curve = new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), rad = typeof radius === 'number' ? () => radius : radius;
  const N = new Vector3(), B = new Vector3(), T = new Vector3(), rings = [];
  const C = Array.from({ length: seg + 1 }, (_, i) => (pts.length === 2 ? curve.points[0].clone().lerp(curve.points[1], i / seg) : curve.getPoint(i / seg)));
  C.forEach((c, i) => {
    T.subVectors(C[min(seg, i + 1)], C[max(0, i - 1)]).normalize();
    if (!i) N.set(abs(T.z) < 0.9 ? 0 : 1, 0, abs(T.z) < 0.9 ? 1 : 0);
    N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N);
    const ring = (r) => rings.push({ c, r, n: N.clone(), b: B.clone() });
    if (ends && !i) ring(0);
    ring(rad(i / seg));
    if (ends && i === seg) ring(0);
  });
  const last = rings.length - 1;
  return sheet(last, sides, (u, v) => {
    const { c, r, n, b } = rings[Math.round(u * last)], x = cos(v * TAU) * r * flat, y = -sin(v * TAU) * r;
    return [c.x + n.x * x + b.x * y, c.y + n.y * x + b.y * y, c.z + n.z * x + b.z * y];
  }, { wrap: true, from: ends, to: ends });
}

/** A flat shape with a worked edge: the outline, and its [drawn in by, height] steps from the back to the front. */
function relief(line, steps, back = true) {
  const n = line.length, p = [], ix = [], area = ShapeUtils.area(line.map(([x, y]) => ({ x, y })));
  if (area < 0) line = [...line].reverse();
  const inward = line.map(([x, y], i) => {
    const [ax, ay] = line[(i + n - 1) % n], [bx, by] = line[(i + 1) % n], la = hypot(x - ax, y - ay), lb = hypot(bx - x, by - y);
    let nx = -(y - ay) / la - (by - y) / lb, ny = (x - ax) / la + (bx - x) / lb; const l = hypot(nx, ny) || 1;
    nx /= l; ny /= l;
    const k = 1 / max(0.55, abs(-(y - ay) / la * nx + (x - ax) / la * ny));
    return [nx * k, ny * k];
  });
  const at = ([inset, z]) => line.forEach(([x, y], i) => p.push(x + inward[i][0] * inset, y + inward[i][1] * inset, z));
  steps.forEach(at);
  for (let s = 0; s < steps.length - 1; s++) for (let i = 0; i < n; i++) {
    const a = s * n + i, b = s * n + ((i + 1) % n);
    ix.push(a, b, b + n, a, b + n, a + n);
  }
  const lid = ShapeUtils.triangulateShape(line.map((q) => new Vector2(...q)), []), front = (steps.length - 1) * n, rear = steps.length * n;
  if (back) at(steps[0]);
  lid.forEach(([a, b, c]) => { ix.push(front + a, front + b, front + c); if (back) ix.push(rear + c, rear + b, rear + a); });
  return solid(p, ix);
}
/** A closed line drawn smoothly through a few points. */
const smooth = (pts, n) => new CatmullRomCurve3(pts.map(([x, y]) => new Vector3(x, y, 0)), true).getPoints(n).slice(0, -1).map((q) => [q.x, q.y]);
/** The outline of something that is the same left and right, from its half widths [half, height] upwards. */
const mirrored = (half) => [...half, ...half.map(([x, y]) => [-x, y]).reverse()];

/** A leaf that grows upwards and leans over to +z: from angle a to angle b with the vertical, seen from both sides. */
function leaf(len, wide, rows, cols, a, b, fold, sides, thick = 0.0012) {
  const c = [[0, 0]], ang = (t) => a + (b - a) * t;
  for (let i = 1; i <= 12; i++) { const t = ang((i - 0.5) / 12); c.push([c[i - 1][0] + cos(t) * len / 12, c[i - 1][1] + sin(t) * len / 12]); }
  return sheet(rows, cols, (t, v) => {
    const k = t * 12, i = min(11, Math.floor(k)), f = k - i, w = wide * max(0, sides(t)), s = v * 2 - 1, n = ang(t), up = fold * w * abs(s);
    return [s * w, lerp(c[i][0], c[i + 1][0], f) + sin(n) * up, lerp(c[i][1], c[i + 1][1], f) - cos(n) * up];
  }, { thick, to: true });
}

/** Parts that belong together: placed among each other first, then turned and moved as one. */
const group = (add, place) => (geo, colour, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, metal, foot } = {}) => {
  if (rx) geo.rotateX(rx); if (ry) geo.rotateY(ry); if (rz) geo.rotateZ(rz);
  return add(geo.translate(x, y, z), colour, { ...place, metal, foot });
};

// ---------- things that appear more than once ----------
/** A rolled chart, lying along x from its middle, with a ribbon round it. */
function chart(add, full, L, R, ribbon, colour = PAPER) {
  const seg = full ? 18 : 5;
  add(lathe(full ? [[R * 0.62, 0.03], [R * 0.62, 0], [R * 0.9, 0], [R, 0.002], [R, L - 0.002], [R * 0.9, L], [R * 0.62, L], [R * 0.62, L - 0.03]] : [[R * 0.6, 0], [R, 0], [R, L], [R * 0.6, L]], seg).translate(0, -L / 2, 0), colour, { rz: PI / 2 });
  // the dark inside, and the end of the paper standing off the roll
  const d = full ? 0.015 : 0.003; for (const s of [-1, 1]) add(lathe([[R * 0.66, 0], [0, 0.0005]], full ? 10 : 5), shade(colour, 0.22), { rz: -s * PI / 2, x: s * (L / 2 - d) });
  if (full) add(sheet(1, 5, (u, v) => { const a = 0.9 + v * 0.8, q = R * (1.01 + 0.12 * v); return [(u - 0.5) * L * 0.995, cos(a) * q, sin(a) * q]; }, { thick: 0.001 }), shade(colour, 1.12));
  add(lathe(full ? [[R, -0.011], [R * 1.05, -0.01], [R * 1.05, 0.01], [R, 0.011]] : [[R * 1.05, -0.011], [R * 1.05, 0.011]], seg), ribbon, { rz: PI / 2, x: L * 0.08 });
}

/** A paintbrush standing on its handle. */
function brush(add, full, L, R, colour, tip) {
  const s = full ? 7 : 3;
  add(lathe(full ? [[0, 0], [R * 0.45, 0.004], [R * 0.6, L * 0.3], [R, L * 0.62], [R * 0.75, L * 0.74]] : [[R * 0.5, 0], [R * 0.95, L * 0.74]], s), colour);
  add(lathe([[R * 0.8, L * 0.735], [R * 0.95, L * 0.865]], s), BRASS, { metal: true });
  add(lathe(full ? [[R * 0.9, L * 0.86], [R * 1.25, L * 0.91], [R * 0.8, L * 0.97], [0, L]] : [[R * 1.1, L * 0.86], [0, L]], s), tip);
}

/** Books lying on each other: covers with the pages set back between them. */
function books(add, full, list) {
  let y = 0;
  for (const [w, h, d, colour, turn] of list) {
    const put = group(add, { y, ry: turn }), t = 0.004;
    if (full) {
      put(block(w, t, d, 0.0012), colour, { y: t / 2 }); put(block(w, t, d, 0.0012), colour, { y: h - t / 2 });
      put(sheet(1, 6, (u, v) => { const a = -PI / 2 + v * PI; return [(0.5 - u) * w, h / 2 + sin(a) * h / 2, d / 2 - 0.004 + cos(a) * 0.012]; }, { thick: 0.002 }), shade(colour, 0.9));
      put(block(w - 0.012, h - t * 2, d - 0.012), PAPER, { y: h / 2, z: -0.001 });
    } else { put(block(w, h, d + 0.01, 'xXY'), colour, { y: h / 2 }); put(block(w, h, d + 0.01, 'Z'), shade(colour, 0.9), { y: h / 2 }); }
    y += h;
  }
}

/** A cushion: a box blown up from inside, thin at its seam. */
const cushion = (w, h, d, nu, nv) => sheet(nu, nv, (u, v) => {
  // u goes from the middle of the underside to the middle of the top, v round it
  const a = -v * TAU, k = u * 2 - 1, out = 1 - abs(k) ** 3.2, q = 0.32;
  const sq = (t) => Math.sign(t) * abs(t) ** q, x = sq(sin(a)) * out * w / 2, z = sq(cos(a)) * out * d / 2;
  const e = max(abs(x) / (w / 2), abs(z) / (d / 2)), y = Math.sign(k) * max(0, 1 - e ** 5) ** 0.42 * h / 2;
  return [x, y, z];
}, { wrap: true, from: true, to: true });

/** A cloth laid over an edge: lies back from z = 0, bends over a corner of radius c and hangs down. */
const drape = (w, lies, hangs, c, nu, nv, wave) => sheet(nu, nv, (u, v) => {
  const bend = c * PI / 2, s = v * (lies + bend + hangs), x = (0.5 - u) * w * (1 - 0.06 * max(0, v - 0.5));
  const f = wave * sin(u * 17 + 1) * smoothstep(s, lies * 0.7, lies + bend + hangs);
  if (s < lies) return [x, c + f * 0.3, s - lies];
  if (s < lies + bend) { const a = (s - lies) / c; return [x, cos(a) * (c + f * 0.5), sin(a) * (c + f * 0.5)]; }
  return [x, -(s - lies - bend), c + f];
}, { thick: nu > 5 ? 0.006 : 0 });

const pick = (r, list) => list[min(list.length - 1, Math.floor(r() * list.length))];
const draw = (r, n) => Array.from({ length: n }, r);

// ---------- under the windows ----------
function chest(full, r) {
  const { add: bare, done } = piece(), add = group(bare, { z: -0.037 }), q = (a, b) => (full ? a : b), v = draw(r, 40), wood = pick(r, [WALNUT, OAK, 0x3f3a30]);
  const W = 0.94, D = 0.44, H = 0.38, Z = 0.045, t = 0.024, b = q(0.005, 'xXYZ'), grain = (i) => shade(wood, 0.82 + v[i] * 0.4);
  const F = Z + D / 2, K = Z - D / 2;
  // boards, one above the other, in a dark carcass that shows in the joints
  for (let i = 0; i < 3; i++) {
    const h = (H - 0.05) / 3, y = 0.05 + h * (i + 0.5);
    add(block(W, h - 0.004, t, b), grain(i), { y, z: F - t / 2, foot: 0.12 });
    for (const s of [-1, 1]) add(block(t, h - 0.004, D - t * 2, q(0.005, 'xXY')), grain(3 + i), { x: s * (W / 2 - t / 2), y, z: Z });
  }
  add(block(W - 0.006, H - 0.055, t, 'YzZ'), shade(wood, 0.5), { y: 0.05 + (H - 0.05) / 2, z: K + t / 2 });
  if (full) add(block(W - 0.02, 0.2, D - 0.02), shade(wood, 0.2), { y: 0.155, z: Z });
  add(block(W + 0.026, 0.07, D + 0.026, q(0.012, 'xXYZ')), shade(wood, 0.7), { y: 0.035, z: Z, foot: 0.4 });

  // the lid: five staves in an arch, two rounded ends, open against the wall
  const lid = group(add, { y: H + 0.005, z: K + 0.004, rx: -1.36 }), rise = 0.085, arch = (z) => rise * sin(PI * (0.12 + 0.76 * z)) - 0.02;
  for (let i = 0; i < 5; i++) {
    const a = i / 5, c = (i + 1) / 5, z = (a + c) / 2, dy = arch(c) - arch(a);
    lid(block(W, 0.018, hypot(D / 5, dy) - 0.002, q(0.004, 'yY')), grain(8 + i), { y: (arch(a) + arch(c)) / 2, z: z * D, rx: -Math.atan2(dy, D / 5) });
  }
  const end = [[0, -0.03], [D, -0.03]]; for (let i = q(10, 4); i >= 0; i--) end.push([i / q(10, 4) * D, arch(i / q(10, 4)) + 0.006]);
  for (const s of [-1, 1]) lid(relief(end, q([[0.003, -0.012], [0, -0.009], [0, 0.009], [0.003, 0.012]], [[0, -0.012], [0, 0.012]])).rotateY(-PI / 2), grain(14), { x: s * (W / 2 - 0.013) });
  lid(block(W - 0.04, 0.03, 0.018, q(0.005, 'yYzZ')), grain(15), { y: -0.015, z: D - 0.009 });

  // iron: straps, corners, a lock with its hasp, nails
  for (const x of [-0.29, 0.29]) {
    add(block(0.04, H - 0.07, 0.007, q(0.002, 'Z')), IRON, { x, y: H / 2 + 0.034, z: F + 0.002, metal: true });
    lid(block(0.04, 0.007, D - 0.03, q(0.002, 'yZ')), IRON, { x, y: -0.002, z: D / 2, metal: true });
    if (full) for (const y of [0.1, 0.21, 0.33]) add(lathe([[0.008, 0], [0.006, 0.003], [0, 0.005]], 8), IRON, { x, y, z: F + 0.005, rx: PI / 2, metal: true });
  }
  for (const s of [-1, 1]) {
    for (const y of [H - 0.022, 0.092]) add(block(0.06, 0.044, 0.05, q(0.003, s > 0 ? 'XYZ' : 'xYZ')), IRON, { x: s * (W / 2 - 0.026), y, z: F - 0.021, metal: true });
    // rope handles, knotted through a wooden cleat
    add(block(0.022, 0.045, 0.2, b), shade(wood, 0.75), { x: s * (W / 2 + 0.008), y: 0.27, z: Z });
    add(sweep([[0, 0, -0.075], [s * 0.022, -0.05, -0.06], [s * 0.03, -0.085, 0], [s * 0.022, -0.05, 0.06], [0, 0, 0.075]], q((k) => 0.0095 + 0.0014 * sin(k * 90), 0.0095), q(40, 4), q(6, 3), { ends: full }), ROPE, { x: s * (W / 2 + 0.018), y: 0.265, z: Z });
  }
  add(relief(q(mirrored, (o) => [o[0], o[2], [-o[2][0], o[2][1]], [-o[0][0], o[0][1]]])([[0.026, -0.05], [0.042, -0.02], [0.042, 0.042]]), q([[0, 0], [0, 0.004], [0.003, 0.007]], [[0, 0], [0, 0.007]]), false), BRASS, { y: 0.27, z: F, metal: true });
  if (full) add(block(0.007, 0.018, 0.002), INK, { y: 0.265, z: F + 0.0074 });
  lid(block(0.034, 0.006, 0.075, q(0.002, 'yYz')), BRASS, { y: -0.035, z: D - 0.01, rx: 0.9, metal: true });

  // canvas at the bottom, charts and a spyglass on it, one leaning out
  add(sheet(q(22, 4), q(12, 2), (u, w) => [(u - 0.5) * (W - 0.05), 0.295 + 0.022 * sin(u * 9 + v[20] * 6) * cos(w * 5 + u * 4) - 0.03 * (2 * w - 1) ** 2, Z + (0.5 - w) * (D - 0.05)]), LINEN);
  const rolls = [[-0.14, 0.34, 0.1, 0.62, 0.034, 0.05, 0.02], [-0.06, 0.345, -0.02, 0.7, 0.03, -0.09, -0.03], [0.06, 0.40, 0.045, 0.66, 0.031, 0.14, 0.1]];
  rolls.forEach(([x, y, z, L, R, ry, rz], i) => chart(group(add, { x, y, z: Z + z, ry: ry + (v[21 + i] - 0.5) * 0.12, rz }), full, L, R, [WINE, NAVY, 0x3b4a33][i], shade(PAPER, 0.8 + v[25 + i] * 0.3)));
  chart(group(add, { x: 0.29, y: 0.46, z: Z - 0.05, rz: 1.02, ry: 0.1 }), full, 0.5, 0.036, WINE, shade(PAPER, 0.95));
  const glass = group(add, { x: 0.2, y: 0.4, z: Z + 0.165, rz: -PI / 2 + 0.2, ry: 0.12 }), s = q(18, 6);
  glass(lathe(q([[0, -0.1], [0.021, -0.1], [0.023, -0.09], [0.021, -0.08], [0.019, -0.078], [0.019, 0.02]], [[0, -0.1], [0.022, -0.1], [0.019, 0.02]]), s), OLDBRASS, { metal: true });
  glass(lathe([[0.024, 0.02], [0.024, 0.15]], s), 0x4a2417);
  if (full) glass(lathe([[0.019, 0.02], [0.027, 0.02], [0.027, 0.03], [0.024, 0.032]], s), BRASS, { metal: true });
  glass(lathe(q([[0.024, 0.148], [0.028, 0.15], [0.03, 0.172], [0.026, 0.176], [0.024, 0.168], [0, 0.166]], [[0.026, 0.148], [0.03, 0.174], [0, 0.17]]), s), BRASS, { metal: true });
  // a blue neckcloth over the edge
  add(drape(0.17, 0.09, 0.12, 0.018, q(14, 3), q(14, 4), 0.008), shade(NAVY, 0.9 + v[30] * 0.4), { x: -0.41 + 0.24, y: H - 0.008, z: F - 0.012 });
  return done();
}

function treasures(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), v = draw(r, 30), wood = pick(r, [WALNUT, OAK, 0x57341f]), glaze = pick(r, [0x2c4560, 0x35524c, 0x54402c]);
  const W = 1.5, D = 0.4, T = 0.6, b = q(0.006, 'xXZ');
  add(block(W, 0.032, D, q(0.009, 'xXYZ')), shade(wood, 1.1), { y: T - 0.016 });
  add(block(W - 0.09, 0.09, D - 0.07, 'xXZ'), shade(wood, 0.72), { y: T - 0.077 });
  for (const x of [-0.45, 0, 0.45]) {
    add(block(0.4, 0.07, 0.014, q(0.004, 'Z')), shade(wood, 0.9 + v[0] * 0.25), { x, y: T - 0.077, z: D / 2 - 0.032 });
    add(lathe(q([[0.004, 0], [0.004, 0.008], [0.011, 0.014], [0.012, 0.019], [0.006, 0.024], [0, 0.0245]], [[0.012, 0.012], [0, 0.024]]), q(8, 3)), BRASS, { x, y: T - 0.077, z: D / 2 - 0.026, rx: PI / 2, metal: true });
  }
  // turned legs between square ends, and a shelf near the floor
  const leg = [[0.022, 0], [0.014, 0.015], [0.02, 0.03], [0.026, 0.09], [0.021, 0.2], [0.015, 0.25], [0.024, 0.262], [0.015, 0.275], [0.023, 0.29]];
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const at = { x: x * (W / 2 - 0.075), z: z * (D / 2 - 0.062) };
    if (!full) { add(lathe([[0.016, 0], [0.028, 0.045], [0.022, 0.3], [0.026, 0.55]], 4).rotateY(PI / 4), wood, { ...at, foot: 0.3 }); continue; }
    add(lathe(leg, 9), wood, { ...at, y: 0.185, foot: 0.15 });
    add(block(0.05, 0.08, 0.05, b), wood, { ...at, y: 0.145 }); add(block(0.05, 0.06, 0.05), wood, { ...at, y: 0.5 });
    add(lathe([[0, 0], [0.014, 0], [0.024, 0.02], [0.028, 0.045], [0.02, 0.075], [0.014, 0.08], [0.02, 0.106]], 9), wood, { ...at, foot: 0.4 });
  }
  add(block(W - 0.12, 0.022, D - 0.1, q(0.006, 'YZ')), shade(wood, 0.85), { y: 0.145, foot: 0.2 });

  // ----- a sextant on a low stand: a fan of brass, its arm, telescope and mirrors
  const X = -0.45, sx = group(add, { x: X, y: T + 0.265, ry: 0.22 }), R = 0.215, sp = 0.56, gold = { metal: true };
  add(block(0.24, 0.022, 0.12, q(0.005, 'xXYZ')), shade(WALNUT, 0.8), { x: X, y: T + 0.011, ry: 0.22 });
  const on = (a, l, z = 0) => [sin(a) * l, -cos(a) * l, z], arc = (l, a, c, n) => Array.from({ length: n }, (_, i) => on(lerp(a, c, i / (n - 1)), l));
  sx(relief([...arc(R + 0.013, -sp, sp, q(20, 5)), ...arc(R - 0.013, sp, -sp, q(20, 5))], q([[0, -0.004], [0, 0.003], [0.002, 0.005]], [[0, -0.004], [0, 0.005]]), full), BRASS, gold);
  if (full) sx(relief([...arc(R + 0.008, -sp + 0.03, sp - 0.03, 20), ...arc(R - 0.001, sp - 0.03, -sp + 0.03, 20)], [[0, 0.004], [0, 0.0058]], false), 0xa79a7a);
  for (const s of [-1, 1]) sx(sweep([on(0, 0), on(s * sp * 0.94, R)], 0.0065, 1, q(6, 3), { ends: full }), OLDBRASS, gold);
  sx(sweep([on(-sp * 0.75, R * 0.55), on(sp * 0.75, R * 0.55)], 0.005, 1, q(6, 3), { ends: full }), OLDBRASS, gold);
  if (full) { sx(sweep([on(-0.3, R * 0.57), on(-0.12, R * 0.97)], 0.004, 1, 5), OLDBRASS, gold); sx(sweep([on(0.3, R * 0.57), on(0.12, R * 0.97)], 0.004, 1, 5), OLDBRASS, gold); }
  const arm = 0.1 + (v[1] - 0.5) * 0.4;
  sx(sweep([on(arm, -0.02, 0.012), on(arm, R + 0.022, 0.012)], 0.008, 1, q(8, 3), { flat: 0.5, ends: full }), BRASS, gold);
  sx(lathe(q([[0.018, 0], [0.018, 0.012], [0.006, 0.016], [0, 0.016]], [[0.018, 0], [0, 0.016]]), q(18, 6)), BRASS, { rx: PI / 2, z: 0.004, metal: true });
  sx(block(0.034, 0.036, 0.006, q(0.002, 'zZ')), 0x2b3442, { y: 0.018, z: 0.026, ry: 0.5 });
  sx(block(0.026, 0.03, 0.006, q(0.002, 'zZ')), 0x2b3442, { x: -0.082, y: -0.07, z: 0.022, ry: -0.6 });
  sx(lathe(q([[0, -0.07], [0.015, -0.07], [0.012, -0.055], [0.0115, 0.02], [0.016, 0.026], [0.017, 0.06], [0.013, 0.062], [0, 0.056]], [[0.013, -0.07], [0.0115, 0.02], [0.017, 0.06], [0, 0.06]]), q(12, 4)), BRASS, { rz: PI / 2 + 0.08, x: 0.035, y: -0.066, z: 0.034, metal: true });
  if (full) for (const s of [-1, 1]) sx(sweep([on(s * 0.42, R - 0.005), on(s * 0.42, R + 0.034)], 0.007, 1, 6), OLDBRASS, gold);

  // ----- a compass in an open box
  const cx = group(add, { x: -0.09, y: T, z: 0.05, ry: -0.35 + v[2] * 0.3 });
  cx(block(0.15, 0.045, 0.15, q(0.005, 'xXYZ')), 0x54301c, { y: 0.0225 });
  cx(block(0.15, 0.15, 0.018, q(0.004, 'xXYZ')), 0x54301c, { y: 0.114, z: -0.092, rx: -0.22 });
  cx(lathe(q([[0.05, 0], [0.062, 0], [0.062, 0.006], [0.058, 0.01], [0.054, 0.006], [0.052, 0.003]], [[0.062, 0], [0.06, 0.01], [0.052, 0.003]]), q(24, 7)), BRASS, { y: 0.045, metal: true });
  cx(lathe([[0.054, 0.002], [0, 0.002]], q(24, 7)), PAPER, { y: 0.045 });
  for (const s of [0, 1]) cx(relief([[-0.006, 0], [0.006, 0], [0, 0.043]], [[0, 0], [0, 0.002]], false), s ? WINE : NAVY, { rx: -PI / 2, ry: 0.7 + s * PI, y: 0.0485 });
  if (full) cx(lathe([[0.006, 0], [0.004, 0.005], [0, 0.006]], 10), BRASS, { y: 0.0485, metal: true });

  // ----- a chambered shell, a scallop and a few small ones
  const turns = 2.35, grow = (a) => 0.074 * Math.exp(0.19 * (a - turns * TAU)), shell = pick(r, [0x9a8064, 0x94765c, 0x8f8674]);
  add(sheet(q(38, 13), q(10, 5), (u, w) => {
    const a = lerp(q(0, 1.1), turns, u) * TAU, s = grow(a), c = w * TAU, m = 1 + (full ? 0.03 * sin(a * 9) * smoothstep(u, 0.45, 0.6) : 0);
    const R2 = s * (0.98 + 0.62 * cos(c) * m), z = s * 0.66 * sin(c) * m;
    return [cos(a + 0.6) * R2, sin(a + 0.6) * R2, z];
  }, { wrap: true }), shell, { x: 0.18, y: T + 0.083, z: 0.02, ry: 0.35, foot: 0.45 });
  const mouth = turns * TAU + 0.6, ms = grow(turns * TAU);
  add(sheet(q(3, 1), q(10, 5), (u, w) => { const c = w * TAU, k = 1 - u, R2 = ms * (0.98 + 0.6 * cos(c) * k); return [cos(mouth - u * 0.5) * R2, sin(mouth - u * 0.5) * R2, ms * 0.64 * sin(c) * k]; }, { wrap: true, to: true }), 0x4d3527, { x: 0.18, y: T + 0.083, z: 0.02, ry: 0.35 });
  const fan = (n, m, size, colour, at) => add(sheet(n, m, (u, w) => {
    const a = (w - 0.5) * 2.5, l = size * u * (1 - 0.1 * (2 * w - 1) ** 2), rib = 1 + (full ? 0.05 * cos(w * 60) : 0);
    return [sin(a) * l, 0.006 + size * 0.42 * sin(PI * min(1, u * 0.93 + 0.04)) * cos(a * 0.95) ** 0.6 * rib, cos(a) * l];
  }, { from: true }), colour, at);
  fan(q(5, 2), q(28, 5), 0.075, 0x8a5f4c, { x: 0.3, y: T, z: 0.07, ry: 0.5 + v[4] });
  fan(q(4, 2), q(18, 3), 0.045, 0x978a78, { x: 0.07, y: T, z: 0.115, ry: -0.8 + v[5] });

  // ----- a lidded jar, with two pale lines in the glaze
  const jx = 0.54, jar = (p) => lathe(p, q(22, 7));
  add(jar(q([[0, 0], [0.058, 0], [0.06, 0.012], [0.07, 0.03], [0.09, 0.075], [0.104, 0.13], [0.102, 0.17], [0.08, 0.2], [0.056, 0.212], [0.054, 0.232]], [[0.058, 0], [0.074, 0.035], [0.104, 0.13], [0.102, 0.17], [0.055, 0.225]])), glaze, { x: jx, y: T, foot: 0.35 });
  for (const [R3, y] of q([[0.0955, 0.184], [0.0745, 0.037]], [[0.0955, 0.184]])) add(jar([[R3 - 0.0005, y - 0.003], [R3 - 0.0005 - (y > 0.1 ? 0.004 : -0.004), y + 0.003]]), LINEN, { x: jx, y: T });
  add(jar(q([[0.05, 0.226], [0.066, 0.228], [0.066, 0.24], [0.06, 0.256], [0.034, 0.27], [0.012, 0.276], [0.009, 0.286], [0.014, 0.296], [0.01, 0.305], [0, 0.308]], [[0.066, 0.23], [0.058, 0.258], [0, 0.295]])), shade(glaze, 0.85), { x: jx, y: T });

  // ----- on the shelf: books, and a coil of rope
  books(group(add, { x: -0.4, y: 0.156, ry: 0.06 }), full, [[0.34, 0.045, 0.23, 0x3c2a22, 0], [0.31, 0.035, 0.21, 0x33413a, 0.09], [0.27, 0.04, 0.19, WINE, -0.07 + v[6] * 0.15]]);
  const coil = 4 * TAU;
  const line = Array.from({ length: 49 }, (_, i) => { const a = i / 48 * coil, l = 0.098 + 0.007 * sin(a * 0.7); return [cos(a) * l, 0.013 + i / 48 * 0.078, sin(a) * l]; });
  if (full) add(sweep(line, 0.0128, 60, 5), ROPE, { x: 0.36, y: 0.156, foot: 0.35 });
  else {
    for (let i = 0; i < 3; i++) add(lathe([[0.106, i * 0.034], [0.113, i * 0.034 + 0.016], [0.1, i * 0.034 + 0.034]], 7), shade(ROPE, 0.7 + i * 0.12), { x: 0.36, y: 0.156 });
    add(lathe([[0.088, 0.1], [0.088, 0]], 7), shade(ROPE, 0.35), { x: 0.36, y: 0.156 });
  }
  return done();
}

/** A fern frond: narrow leaflets in pairs along a stem that arches over. In the light copy, a blade with a toothed edge. */
function frond(full, len, a, b, wide) {
  const n = full ? 13 : 5, p = [], ix = [], c = [[0, 0, a]];
  for (let i = 1; i <= n * 2; i++) { const t = a + (b - a) * (i - 0.5) / (n * 2), s = len / (n * 2); c.push([c[i - 1][0] + cos(t) * s, c[i - 1][1] + sin(t) * s, t]); }
  const put = (i, x, off, dy = 0) => { const [y, z, t] = c[i]; p.push(x, y + cos(t) * off + sin(t) * dy, z + sin(t) * off - cos(t) * dy); return p.length / 3 - 1; };
  const both = (...v) => { const at = p.length / 3; for (const i of v) p.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); for (let k = 2; k < v.length; k++) ix.push(v[0], v[k - 1], v[k], at, at + k, at + k - 1); };
  for (let k = 0; k < n; k++) {
    const u = (k + 0.5) / n, i = k * 2, w = wide * sin(PI * min(1, 0.13 + u * 0.87)) ** 0.75, step = len / n;
    for (const s of [-1, 1]) {
      const core = full ? 0 : -s * w * 0.22, near = put(i, core, 0), far = put(i + (full ? 1 : 2), core, full ? step * 0.3 : 0), tip = put(i + 1, s * w, step * 0.55, -w * 0.3);
      if (full) { const mid = put(i + 1, s * w * 0.55, step * 0.62, 0.002), low = put(i + 1, s * w * 0.5, -step * 0.12, -0.003); s > 0 ? both(near, low, tip, mid, far) : both(near, far, mid, tip, low); }
      else s > 0 ? both(near, tip, far) : both(near, far, tip);
    }
  }
  return solid(p, ix);
}

function planter(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), v = draw(r, 24), paint = pick(r, [0x31443f, 0x3a4456, 0x4d3c2c]);
  const W = 1.3, H = 0.27, D = 0.3, y0 = 0.09, green = [0x3f5a34, 0x34512f, 0x4b6238], b = q(0.004, 'xXYZ');
  // a wooden trough: boards between posts, a brass line under the rim, on short feet
  for (let i = 0; i < 2; i++) {
    const h = H / 2, y = y0 + h * (i + 0.5);
    for (const s of q([-1, 1], [1])) add(block(W - 0.04, h - 0.004, 0.02, q(0.004, 'Z')), shade(paint, 0.88 + v[i] * 0.25), { y, z: s * (D / 2 - 0.012), foot: 0.2 });
    for (const s of [-1, 1]) add(block(0.02, h - 0.004, D - 0.04, q(0.004, s > 0 ? 'X' : 'x')), shade(paint, 0.88 + v[i] * 0.25), { x: s * (W / 2 - 0.012), y, foot: 0.2 });
  }
  add(block(W - 0.05, H - 0.04, D - 0.05, q('xXYZ', 'YZ')), SOIL, { y: y0 + H / 2 });
  for (const x of [-1, 0, 1]) for (const z of [-1, 1]) add(block(0.048, H + y0 + 0.004, 0.048, b), shade(paint, 0.82), { x: x * (W / 2 - 0.024), y: (H + y0 + 0.004) / 2, z: z * (D / 2 - 0.016), foot: 0.35 });
  for (const s of [-1, 1]) { add(block(W + 0.03, 0.022, 0.05, q(0.006, 'xXYzZ')), shade(paint, 1.15), { y: y0 + H + 0.013, z: s * (D / 2 - 0.008) }); add(block(0.05, 0.022, D - 0.06, q(0.006, 'xXY')), shade(paint, 1.15), { x: s * (W / 2 - 0.01), y: y0 + H + 0.013 }); }
  add(block(W - 0.02, 0.012, 0.006, q('YZy', 'Z')), OLDBRASS, { y: y0 + H - 0.035, z: D / 2 + 0.009, metal: true });
  const top = y0 + H - 0.02;
  // snake plants at both ends: stiff blades, each with a pale edge
  const blade = (t) => (t < 0.62 ? 0.62 + 0.38 * sin(t / 0.62 * PI / 2) : sqrt(max(0, 1 - ((t - 0.62) / 0.38) ** 1.7)));
  for (let i = 0; i < 16; i++) {
    const [a, l, g, w, tip] = draw(r, 5), side = i % 2 ? 1 : -1, L = 0.385 + l * 0.2 + (i < 6 ? 0.03 : -0.05), turn = i * 2.4 + a, out = (i < 4 ? 0.012 : 0.05) + 0.02 * w;
    const at = { x: side * 0.44 + sin(turn) * out * 1.5, y: top - 0.01, z: cos(turn) * out, ry: turn + (a - 0.5) }, wide = 0.021 + w * 0.009, lean = 0.05 + g * 0.09 + (i < 4 ? 0 : 0.08);
    add(leaf(L, wide * 1.13, q(7, 3), q(2, 1), lean, lean * 0.4 + tip * 0.1, 0.34, blade), q(0x7d7f4b, shade(green[i % 3], 1.35)), { ...at, foot: 0.45 });
    if (full) {         // the dark middle, on both faces of the blade
      const c = leaf(L * 0.982, wide * 0.84, 7, 2, lean, lean * 0.4 + tip * 0.1, 0.34, blade), P = c.attributes.position, N = c.attributes.normal;
      for (let k = 0; k < P.count; k++) P.setXYZ(k, P.getX(k) + N.getX(k) * 0.0014, P.getY(k) + N.getY(k) * 0.0014, P.getZ(k) + N.getZ(k) * 0.0014);
      add(c, green[i % 3], { ...at, foot: 0.45 });
    }
  }
  // two ferns between them, low at the front so that they spill over the rim
  for (let i = 0; i < 20; i++) {
    const [a, l, g, w] = draw(r, 4), side = i % 2 ? 1 : -1, turn = i * 2.4 + a * 0.8, L = (0.27 + 0.11 * l) * (1 - 0.24 * cos(turn) ** 2);
    const inner = i < 8; add(frond(full, L, inner ? 0.08 + g * 0.2 : 0.35 + g * 0.2, inner ? 0.9 + w * 0.6 : 1.9 + w * 0.6, 0.042 + 0.014 * w), shade([0x4a6a36, 0x3f6034, 0x587340][i % 3], 0.85 + g * 0.35), { x: side * 0.15 + sin(turn) * 0.03, y: top, z: cos(turn) * 0.03, ry: turn, foot: 0.4 });
  }
  return done();
}

function stools(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), v = draw(r, 20), wood = pick(r, [PINE, OAK, 0x7a5636]);
  // two round stools, their legs splayed and tied by rungs
  [[-0.42, 0.06, 0.45, 0.3], [0.45, 0.08, 0.39, 1.2]].forEach(([x, z, H, turn], n) => {
    const s = group(add, { x, z, ry: turn + v[n] }), k = shade(wood, 0.9 + v[2 + n] * 0.25), R = 0.165;
    s(lathe(q([[0, H - 0.036], [R - 0.03, H - 0.036], [R - 0.006, H - 0.026], [R, H - 0.014], [R - 0.004, H - 0.004], [R - 0.016, H], [R * 0.7, H - 0.005], [0, H - 0.008]], [[R - 0.015, H - 0.036], [R, H - 0.014], [R - 0.016, H], [0, H - 0.007]]), q(36, 12)), k);
    const foot = (a, y) => { const l = lerp(0.182, 0.105, y / (H - 0.03)); return [sin(a) * l, y, cos(a) * l]; };
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2;
      s(sweep([foot(a, 0.009), foot(a, H - 0.028)], q((t) => 0.0125 + 0.0055 * sin(PI * min(1, t * 1.15) ** 0.8), 0.016), q(6, 1), q(10, 4), { ends: full }), shade(wood, 0.8), { foot: 0.35 });
      const y = i % 2 ? 0.13 : 0.18; s(sweep([foot(a, y), foot(a + PI / 2, y)], q((t) => 0.0075 + 0.0035 * sin(PI * t), 0.0095), q(5, 1), q(7, 3), { ends: false }), shade(wood, 0.72));
    }
  });
  // drawing boards leaning on the wall: battens across the back of one, a clip and blank sheets on the other
  const lean = -0.13, board = group(add, { x: -0.04, y: 0.014, z: -0.12, rx: lean, rz: 0.02 });
  for (let i = 0; i < 4; i++) board(block(0.158, 0.76, 0.018, q(0.003, 'xXYZ')), shade(PINE, 0.62 + v[5 + i] * 0.3), { x: (i - 1.5) * 0.16, y: 0.38, foot: 0.2 });
  for (const y of [0.13, 0.63]) board(block(0.6, 0.05, 0.018, q(0.004, 'xXYZ')), shade(PINE, 0.6), { y, z: 0.018 });
  if (full) for (const y of [0.13, 0.63]) for (let i = 0; i < 4; i++) board(lathe([[0.006, 0], [0.004, 0.002], [0, 0.0025]], 8), IRON, { x: (i - 1.5) * 0.16, y, z: 0.027, rx: PI / 2, metal: true });
  const small = group(add, { x: 0.13 + v[10] * 0.05, y: 0.013, z: -0.02, rx: lean - 0.1, rz: -0.045 });
  small(block(0.44, 0.56, 0.014, q(0.003, 'xXYZ')), shade(OAK, 1.1), { y: 0.28, foot: 0.2 });
  // two loose sheets under the clip, crooked and curling at the foot, so that nobody takes them for a picture
  const page = (w, h, c, rz, z, curl) => small(sheet(q(4, 1), q(10, 2), (u, t) => [(0.5 - u) * w, -t * h, z + curl * t ** 4 * (1.4 - u)], { thick: q(0.001, 0) }), c, { x: 0.004, y: 0.53, rz });
  page(0.3, 0.42, shade(PAPER, 0.42), 0.09, 0.0085, 0.004); page(0.29, 0.38, shade(PAPER, 0.58), -0.04, 0.0105, 0.03);
  small(block(0.09, 0.028, 0.014, q(0.003, 'xXYZ')), IRON, { y: 0.525, z: 0.016, metal: true });
  small(sweep([[-0.028, 0.53, 0.016], [-0.02, 0.572, 0.012], [0.02, 0.572, 0.012], [0.028, 0.53, 0.016]], 0.0026, q(12, 3), q(6, 3), { ends: false }), IRON, { metal: true });
  // a cloth folder tied with tape, beside them
  const folder = group(add, { x: -0.31, y: 0.012, z: -0.055, rx: lean - 0.05, rz: 0.05 });
  folder(block(0.34, 0.5, 0.008, q(0.002, 'xXY')), 0x33302f, { y: 0.25, foot: 0.2 }); folder(block(0.33, 0.488, 0.01, 'xXY'), shade(PAPER, 0.8), { y: 0.25, z: 0.009 }); folder(block(0.34, 0.5, 0.008, q(0.002, 'xXYZ')), NAVY, { y: 0.25, z: 0.018, foot: 0.25 });
  folder(block(0.05, 0.502, 0.0095, 'YZ'), WINE, { x: -0.146, y: 0.25, z: 0.0185, foot: 0.25 });
  if (full) folder(sweep([[0.168, 0.3, 0.02], [0.182, 0.25, 0.03], [0.174, 0.2, 0.03], [0.186, 0.15, 0.035]], 0.0028, 12, 5), LINEN);
  // on the left stool a jar of brushes; on the right a sketchbook and a pencil
  const pot = group(add, { x: -0.38, y: 0.443, z: 0.07 }), s = q(22, 8);
  pot(lathe(q([[0, 0], [0.036, 0], [0.041, 0.006], [0.043, 0.05], [0.04, 0.088], [0.043, 0.096], [0.038, 0.097], [0.036, 0.088], [0.036, 0.075], [0, 0.074]], [[0.038, 0], [0.043, 0.05], [0.042, 0.096], [0, 0.074]]), s), 0x6a5a4a, { foot: 0.3 });
  pot(lathe([[0.0437, 0.032], [0.0437, 0.058]], s), NAVY);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + v[12 + i % 6]; brush(group(pot, { x: cos(a) * 0.012, y: 0.02, z: sin(a) * 0.012, rz: -cos(a) * 0.2, rx: sin(a) * 0.2 }), full, 0.2 + v[12 + i] * 0.06, 0.0062, [WINE, OAK, 0x35463a, INK, PINE, NAVY][i], [0x4a3626, 0x7c6a50, 0x2b221b][i % 3]); }
  books(group(add, { x: 0.45, y: 0.386, z: 0.08, ry: 0.35 }), full, [[0.22, 0.018, 0.16, 0x2d2b30, 0], [0.17, 0.014, 0.12, 0x4a5a4c, -0.3 + v[18] * 0.3]]);
  add(sweep([[-0.07, 0, 0], [0.07, 0, 0.0001]], q((t) => 0.0038 * min(1, (1 - t) * 9 + 0.1), 0.0038), q(12, 1), q(6, 3)), 0x7a5a28, { x: 0.45, y: 0.4225, z: 0.09, ry: 0.9 });
  return done();
}

function seat(full, r) {
  const { add: bare, done } = piece(), add = group(bare, { z: -0.02 }), q = (a, b) => (full ? a : b), v = draw(r, 20), wood = pick(r, [WALNUT, 0x33414f, 0x3d4a40]), cloth = pick(r, [0x3c4d63, 0x5a3230, 0x4a5240]), wool = pick(r, [0x7a6a50, 0x6d4a3a, 0x566068]);
  const W = 1.66, D = 0.5, H = 0.36;
  add(block(W - 0.06, 0.06, D - 0.06, 'xXZ'), shade(wood, 0.4), { y: 0.03, z: -0.02 });
  add(block(W - 0.02, H - 0.08, D - 0.03, 'xXzZ'), shade(wood, 0.7), { y: 0.06 + (H - 0.08) / 2, z: -0.008, foot: 0.15 });
  add(block(W, 0.026, D, q(0.008, 'xXYZ')), shade(wood, 1.15), { y: H - 0.013 }); add(block(W, 0.022, D, q(0.007, 'xXYZ')), wood, { y: 0.062, foot: 0.2 });
  // three deep drawers, each a framed panel with a cup handle
  for (const x of [-0.535, 0, 0.535]) {
    add(block(0.5, 0.225, 0.016, q(0.005, 'Z')), wood, { x, y: 0.203, z: D / 2 - 0.016, foot: 0.12 });
    for (const s of [-1, 1]) { add(block(0.5, 0.028, 0.012, q(0.004, 'YZ')), shade(wood, 1.12), { x, y: 0.203 + s * 0.099, z: D / 2 - 0.006 }); add(block(0.028, 0.17, 0.012, q(0.004, 'Z')), shade(wood, 1.12), { x: x + s * 0.236, y: 0.203, z: D / 2 - 0.006 }); }
    add(sheet(q(12, 4), q(6, 2), (u, w) => { const a = u * PI, c = w * PI / 2; return [cos(a) * 0.043, sin(a) * 0.026 * cos(c), sin(a) * 0.02 * sin(c)]; }, { thick: q(0.002, 0) }), BRASS, { x, y: 0.207, z: D / 2 - 0.007, metal: true });
  }
  // the seat cushion, buttoned, with a cord along its seams
  const T = 0.1, buttons = [-0.6, -0.2, 0.2, 0.6].flatMap((x) => [-0.09, 0.1].map((z) => [x, z]));
  const dent = (x, z) => { let d = 0; for (const [a, c] of buttons) d += 0.016 * Math.exp(-((x - a) ** 2 + (z - c) ** 2) / 0.0035); return d; };
  add(block(W - 0.07, T, D - 0.06, 0.024), shade(cloth, 0.85), { y: H + T / 2 - 0.004, z: -0.005, foot: 0.4 });
  add(sheet(q(34, 6), q(12, 3), (u, w) => { const x = (u - 0.5), z = (0.5 - w), e = max(abs(x), abs(z)) * 2, X = x * (W - 0.12), Z = z * (D - 0.11); return [X, 0.018 * (1 - e ** 4) - (full ? dent(X, Z) : 0) - 0.004 * (e > 0.99), Z]; }), cloth, { y: H + T, z: -0.005 });
  if (full) {
    const loop = (y) => { const x = W / 2 - 0.058, z = D / 2 - 0.054, c = 0.02; return [[-x + c, y, z], [0, y, z], [x - c, y, z], [x, y, z - c], [x, y, 0], [x, y, -z + c], [x - c, y, -z], [0, y, -z], [-x + c, y, -z], [-x, y, -z + c], [-x, y, 0], [-x, y, z - c], [-x + c, y, z]]; };
    add(sweep(loop(H + T - 0.003), 0.005, 44, 5), shade(cloth, 1.35), { z: -0.005 });
    for (const [x, z] of buttons) add(lathe([[0.012, 0], [0.01, 0.004], [0, 0.006]], 10), shade(cloth, 1.35), { x, y: H + T - 0.002, z: z - 0.005 });
  }
  // a pillow or two against the end, a blanket over the edge
  const pillow = (w, c, at) => { add(cushion(w, 0.13, w * 0.92, q(10, 6), q(24, 12)), c, { rx: PI / 2 - 0.3, ...at, foot: 0.25 }); };
  pillow(0.36, shade(wool, 0.85), { x: 0.6, y: H + T + 0.155, z: -0.14, rz: 0.06 }); pillow(0.29, shade(LINEN, 0.75), { x: 0.4, y: H + T + 0.13, z: -0.06, rz: -0.12 });
  const bands = [1, 1, 0.5, 1.25, 0.5, 1, 1], n = bands.length, bw = 0.46 / n, hang = 0.2 + v[1] * 0.05, bx = -0.56 + v[2] * 0.06;
  bands.forEach((k, i) => {          // woven in stripes: each a strip of the same cloth
    const nu = q(4, 1), nv = q(17, 6), bend = 0.03 * PI / 2, L = 0.33 + bend + hang;
    add(sheet(nu, nv, (u, w) => {
      const g = (i + 1 - u) / n, s = w * L, x = (g - 0.5) * 0.46, f = 0.011 * sin(g * 15 + 1) * smoothstep(s, 0.2, L), c = 0.03;
      if (s < 0.33) return [x, c + 0.004 * sin(g * 11 + s * 14), s - 0.33];
      if (s < 0.33 + bend) { const a = (s - 0.33) / c; return [x, cos(a) * c + f * 0.3, sin(a) * c + f * 0.6]; }
      return [x * (1 - 0.1 * (s - 0.33)), -(s - 0.33 - bend), c + f + 0.008 * smoothstep(s, 0.4, L)];
    }), shade(wool, k), { x: bx, y: H + T - 0.008, z: D / 2 - 0.01, foot: 0.15 });
    if (full) for (let j = 0; j < 4; j++) { const g = (i + (j + 0.5) / 4) / n, x = bx + (g - 0.5) * 0.46 * 0.975, z = D / 2 - 0.01 + 0.03 + 0.011 * sin(g * 15 + 1) + 0.006, y = H + T - 0.008 - hang; add(sweep([[x, y + 0.004, z], [x + 0.003 * sin(j * 5 + i), y - 0.034, z + 0.001]], 0.0032, 1, 4), shade(wool, k * 0.95)); }
  });
  // an open sketchbook with a pencil in the fold
  const book = group(add, { x: 0.05, y: H + T + 0.014, z: 0.06, ry: 0.22 + v[3] * 0.25 });
  book(block(0.41, 0.005, 0.255, q(0.0015, 'xXYZ')), 0x2a2320, { y: 0.003 });
  for (const s of [-1, 1]) book(sheet(q(12, 4), 1, (u, w) => { const x = s > 0 ? u : 1 - u; return [s * (0.002 + x * 0.194), 0.007 + 0.02 * sin(PI * min(1, x * 1.05 + 0.04) ** 0.55) * (1 - x * 0.45), (0.5 - w) * 0.24]; }, { thick: q(0.012, 0) }), shade(PAPER, s > 0 ? 0.95 : 0.86));
  if (full) [[0.04, 0.05, 0.03], [0.055, -0.03, 0.05], [0.05, 0.02, -0.06]].forEach(([x, z, w], i) => book(sweep([[x, 0.0268, z], [x + 0.03, 0.0262, z + w * 0.5], [x + 0.07, 0.0238, z - w * 0.4], [x + 0.1, 0.0208, z + w * 0.2]], 0.0013, 10, 4), 0x4a443c, { z: i * 0.004 }));
  book(sweep([[-0.13, 0.028, 0.05], [-0.02, 0.031, -0.07]], q((t) => 0.004 * min(1, (1 - t) * 8 + 0.1), 0.004), q(10, 1), q(6, 3)), 0x7a5a28);
  return done();
}

// ---------- on the wall ----------
/** Something turned on the lathe that looks out of the wall. */
const facing = (pts, seg) => lathe(pts, seg).rotateX(PI / 2);

function barometer(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), [n1, n2, lift] = draw(r, 3), wood = pick(r, [0x5a3420, WALNUT, 0x6a4428]), y = 1.62;
  // the case: a long neck that swells into a round body
  const half = q([[0, -0.2], [0.03, -0.197], [0.045, -0.172], [0.1, -0.148], [0.145, -0.1], [0.166, -0.04], [0.168, 0.02], [0.15, 0.08], [0.112, 0.128], [0.074, 0.166], [0.056, 0.215], [0.053, 0.3], [0.062, 0.38], [0.078, 0.42], [0.088, 0.455], [0.074, 0.486], [0.058, 0.5], [0.075, 0.515], [0.08, 0.53]], [[0.03, -0.2], [0.1, -0.148], [0.166, -0.045], [0.16, 0.05], [0.112, 0.128], [0.056, 0.215], [0.053, 0.3], [0.088, 0.455], [0.058, 0.5], [0.08, 0.53]]);
  add(relief(mirrored(half[0][0] ? half : half.slice(1)), q([[0, 0], [0, 0.026], [0.003, 0.034], [0.009, 0.038], [0.013, 0.038]], [[0, 0], [0, 0.03], [0.01, 0.038]])), wood, { y, foot: 0.25 });
  add(block(0.19, 0.022, 0.056, q(0.006, 'xXyYZ')), shade(wood, 1.2), { y: y + 0.54, z: 0.028 }); add(block(0.16, 0.018, 0.046, q(0.005, 'xXyYZ')), shade(wood, 0.8), { y: y + 0.56, z: 0.024 });
  for (const s of [-1, 1]) add(sweep([[s * 0.075, 0.565, 0.02], [s * 0.05, 0.605, 0.02], [s * 0.022, 0.612, 0.02], [s * 0.026, 0.59, 0.02]], (t) => 0.012 - 0.005 * t, q(16, 4), q(9, 4)), wood, { y });
  add(lathe(q([[0, 0], [0.009, 0], [0.006, 0.01], [0.014, 0.024], [0.012, 0.036], [0.003, 0.05], [0, 0.06]], [[0.007, 0], [0.014, 0.026], [0, 0.06]]), q(14, 5)), BRASS, { y: y + 0.568, z: 0.022, metal: true });
  // the large dial: brass rim, pale face, a dark ring of marks and two hands
  const s = q(48, 16);
  add(facing(q([[0.128, 0], [0.13, 0.014], [0.126, 0.022], [0.119, 0.025], [0.112, 0.021], [0.108, 0.01]], [[0.13, 0.004], [0.126, 0.022], [0.108, 0.01]]), s), BRASS, { y, z: 0.034, metal: true });
  add(facing([[0.111, 0.012], [0, 0.012]], s), PAPER, { y, z: 0.034 });
  for (const R of q([0.1, 0.074], [0.1])) add(facing([[R + 0.0016, 0], [R - 0.0016, 0]], s), 0x3a3026, { y, z: 0.0472 });
  for (let i = 0, n = q(40, 12); i < n; i++) { const a = (i / n - 0.5) * 5.2, l = i % 5 && full ? 0.01 : 0.018; add(block(q(0.0026, 0.004), l, 0.001, 'Z'), 0x3a3026, { x: sin(a) * (0.099 - l / 2), y: y + cos(a) * (0.099 - l / 2), z: 0.0472, rz: -a }); }
  const hand = (a, L, c, z, metal) => add(relief([[-0.0035, -0.035], [0.0035, -0.035], [0.002, 0.01], [0.006, L * 0.7], [0, L], [-0.006, L * 0.7], [-0.002, 0.01]], [[0, 0], [0, 0.0018]], false), c, { y, z, rz: a, metal });
  hand(-1.3 + n1 * 1.6, 0.082, INK, 0.049); hand(0.4 + n2, 0.076, BRASS, 0.0525, true);
  add(facing(q([[0.009, 0], [0.009, 0.004], [0.005, 0.008], [0, 0.009]], [[0.009, 0], [0, 0.009]]), q(14, 6)), BRASS, { y, z: 0.0525, metal: true });
  // a thermometer in the neck, a small round level below the dial
  add(relief(mirrored([[0.026, 0.2], [0.026, 0.385], [0.016, 0.403]]), q([[0, 0], [0, 0.004], [0.002, 0.006]], [[0, 0], [0, 0.006]])), OLDBRASS, { y, z: 0.037, metal: true });
  add(block(0.034, 0.17, 0.002, 'Z'), PAPER, { y: y + 0.292, z: 0.0437 });
  add(block(0.0045, 0.14, 0.003), 0x55585a, { y: y + 0.295, z: 0.0455 }); add(block(0.0048, 0.05 + lift * 0.04, 0.0034), WINE, { y: y + 0.225 + (0.05 + lift * 0.04) / 2, z: 0.0456 });
  if (full) { for (let i = 0; i < 12; i++) add(block(i % 3 ? 0.005 : 0.009, 0.0014, 0.001, 'Z'), 0x3a3026, { x: 0.0095, y: y + 0.232 + i * 0.011, z: 0.0449 }); add(lathe([[0, -0.006], [0.0045, -0.004], [0.0055, 0], [0.004, 0.005], [0, 0.007]], 10), WINE, { y: y + 0.222, z: 0.046 }); }
  add(facing(q([[0.027, 0], [0.027, 0.006], [0.023, 0.009], [0.019, 0.005], [0, 0.004]], [[0.027, 0], [0.024, 0.008], [0, 0.004]]), q(24, 8)), BRASS, { y: y - 0.15, z: 0.036, metal: true });
  return done();
}

function halfhull(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), wood = pick(r, [WALNUT, 0x5a3420, OAK]), looks = [[0x24352f, 0x6b2f24], [0x202c40, 0x7a5232], [0x3f2620, 0x35493f]], first = Math.floor(r() * 2.99);
  // Two shipyard models: half a hull each, flat side to the board. The planking is one surface, painted in bands along the waterline.
  const hull = (y, L, B, H, [upper, lower], old) => {
    const put = group(add, { y, z: 0.018 }), sheer = (u) => 0.5 * H + H * (old ? 0.34 * (u - 0.42) ** 2 * 3 : 0.55 * (u - 0.4) ** 2), stem = (t) => (old ? 0.13 : 0.2) * t ** 2.2, stern = (t) => (old ? 0.05 : 0.17) * t ** 1.4;
    const rise = (u) => H * (old ? 0.2 : 0.3) * abs((u - 0.46) / 0.54) ** (old ? 5 : 3.5);
    const breadth = (u) => B * max(0, 1 - abs((u - 0.48) / (u > 0.48 ? 0.52 : 0.5)) ** (u > 0.48 ? 2.2 : old ? 5 : 3)) ** 0.8;
    const f = (u, t) => {            // u from stern to bow, t from the rail down to the keel
      const wide = max(0, breadth(u)), end = smoothstep(abs(u - 0.47), 0.12, 0.5), full2 = lerp(2.7, 1.05, end), z = wide * max(0, 1 - t ** full2) ** lerp(0.72, 1, end);
      return [lerp(-0.5 + stern(t), 0.5 - stem(t), u) * L, lerp(sheer(u), rise(u) - 0.5 * H, t), z];
    };
    const water = -0.08 * H, down = (u) => (sheer(u) - water) / (sheer(u) + 0.5 * H - rise(u)), nu = q(34, 9);
    const band = (a, b, n, c, out = 0) => put(sheet(nu, n, (u, w) => { const e = 1 - u, k = down(e), p = f(e, lerp(a(k), b(k), w)); return [p[0], p[1], p[2] + out]; }), c);
    band(() => 0.0, (k) => k * 0.2, q(2, 1), shade(wood, 1.5), 0.0015);
    band((k) => k * 0.2, (k) => k * 0.93, q(7, 2), upper);
    band((k) => k * 0.93, (k) => k * 1.05, 1, LINEN, 0.0008);
    band((k) => k * 1.05, () => 1, q(9, 3), lower);
    put(sheet(nu, 1, (u, w) => { const p = f(u, 0.01); return [p[0], p[1], p[2] * (1 - w)]; }), shade(PINE, 0.9));
    // stem, keel, rudder and the stump of a bowsprit
    put(block(L * (old ? 0.66 : 0.46), 0.009, 0.01, q(0.002, 'xXyYZ')), shade(wood, 0.8), { x: old ? -0.02 * L : 0, y: -0.5 * H + 0.002, z: 0.005 });
    put(relief([[-0.5 * L + stern(1) * L - 0.018, rise(0) - 0.5 * H], [-0.5 * L + stern(1) * L + 0.012, rise(0) - 0.5 * H], [-0.5 * L + stern(0.35) * L + 0.004, 0.1 * H], [-0.5 * L + stern(0.35) * L - 0.012, 0.1 * H]], [[0, 0], [0, 0.007]]), shade(wood, 0.8));
    if (old) put(sweep([[0.485 * L, sheer(1) - 0.008, 0.006], [0.525 * L, sheer(1) + 0.012, 0.006]], 0.0055, 1, q(8, 4)), shade(PINE, 0.9));
  };
  const board = (y, w, h) => {
    const e = q(0.012, 0), o = [[-w / 2, y - h / 2 + e], [-w / 2 + e, y - h / 2], [w / 2 - e, y - h / 2], [w / 2, y - h / 2 + e], [w / 2, y + h / 2 - e], [w / 2 - e, y + h / 2], [-w / 2 + e, y + h / 2], [-w / 2, y + h / 2 - e]];
    add(relief(q(o, [o[0], o[2], o[4], o[6]]), q([[0, 0], [0, 0.01], [0.004, 0.014], [0.009, 0.015], [0.011, 0.018]], [[0, 0], [0, 0.012], [0.01, 0.018]])), wood, { foot: 0.15 });
    if (full) for (const x of [-1, 1]) add(facing([[0.006, 0], [0.005, 0.003], [0, 0.004]], 10), BRASS, { x: x * (w / 2 - 0.024), y: y + h / 2 - 0.024, z: 0.018, metal: true });
    add(block(0.075, 0.016, 0.003, 0), OLDBRASS, { y: y - h / 2 + 0.026, z: 0.0195, metal: true });
  };
  board(1.93, 0.6, 0.235); hull(1.945, 0.535, 0.074, 0.12, looks[first], true);
  board(1.655, 0.6, 0.215); hull(1.672, 0.525, 0.06, 0.1, looks[(first + 1) % 3], false);
  return done();
}

function porthole(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), y = 1.85, s = q(56, 28), turn = draw(r, 2);
  add(facing(q([[0.21, 0], [0.282, 0], [0.284, 0.012], [0.28, 0.018], [0.236, 0.022], [0.228, 0.03], [0.222, 0.045], [0.2, 0.046], [0.196, 0.03]], [[0.284, 0], [0.282, 0.017], [0.226, 0.024], [0.216, 0.05]]), s), OLDBRASS, { y, metal: true });
  // the window itself, a second ring on a hinge
  add(facing(q([[0.218, 0.046], [0.22, 0.056], [0.214, 0.064], [0.198, 0.066], [0.19, 0.06], [0.184, 0.046], [0.182, 0.036]], [[0.22, 0.05], [0.206, 0.067], [0.182, 0.036]]), s), BRASS, { y, metal: true });
  // dark glass, a little paler at the top where the moon would lie on it
  add(facing(q([[0.186, 0.038], [0.17, 0.04], [0.12, 0.045], [0.06, 0.048], [0, 0.049]], [[0.186, 0.038], [0.1, 0.046], [0, 0.049]]), q(40, 14)), 0x24344c, { y, foot: 0.86 });
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * TAU; add(facing(q([[0.0135, 0], [0.013, 0.005], [0.009, 0.009], [0, 0.011]], [[0.0135, 0], [0, 0.011]]), q(12, 6)), BRASS, { x: cos(a) * 0.258, y: y + sin(a) * 0.258, z: 0.0195, metal: true }); }
  for (const d of [-1, 1]) add(block(0.05, 0.03, 0.03, q(0.006, 'xXyYZ')), OLDBRASS, { x: -0.232, y: y + d * 0.034, z: 0.045, metal: true });
  add(lathe([[0, -0.062], [0.009, -0.06], [0.009, 0.06], [0, 0.062]], q(12, 5)), BRASS, { x: -0.247, y, z: 0.056, metal: true });
  // two screws with wings hold it shut
  [0.72, -0.72].forEach((a, i) => {
    const k = group(add, { x: cos(a) * 0.229, y: y + sin(a) * 0.229, z: 0.04, rz: a });
    k(block(0.07, 0.024, 0.014, q(0.004, 'xXyYZ')), OLDBRASS, { z: 0.024, metal: true });
    k(facing(q([[0.011, 0], [0.011, 0.045], [0.007, 0.052], [0, 0.052]], [[0.011, 0.02], [0, 0.052]]), q(12, 5)), BRASS, { metal: true });
    const w = group(k, { z: 0.046, rz: turn[i] * 3 });
    for (const d of [-1, 1]) w(relief(smooth([[0.004, -0.006], [0.02, -0.013], [0.034, -0.008], [0.034, 0.008], [0.02, 0.013], [0.004, 0.006]].map(([a2, b2]) => [a2 * d, b2]), q(16, 5)), q([[0.002, -0.004], [0, -0.002], [0, 0.002], [0.002, 0.004]], [[0, -0.004], [0, 0.004]]), full), BRASS, { metal: true });
  });
  return done();
}

function plaque(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), stone = pick(r, [0x6a5a42, 0x6f5e46, 0x62584c]), fur = pick(r, [0x2f3a3d, 0x3a2f28, 0x2c3444]), y = 1.42, W = 0.47, H = 0.68;
  // a slab with a standing edge, and the curved cornice of a temple door on top
  add(block(W, H, 0.036, q(0.006, 'xXyYZ')), stone, { y: y + H / 2, z: 0.018, foot: 0.18 });
  for (const s of [-1, 1]) add(block(0.03, H - 0.012, 0.018, q(0.006, 'xXyYZ')), shade(stone, 1.1), { x: s * (W / 2 - 0.021), y: y + H / 2, z: 0.043, foot: 0.15 });
  add(block(W - 0.012, 0.045, 0.024, q(0.006, 'xXyYZ')), shade(stone, 1.05), { y: y + 0.03, z: 0.046, foot: 0.2 });
  const cove = Array.from({ length: q(9, 4) }, (_, i, n = q(8, 3)) => { const a = i / n * PI / 2; return [0.04 + 0.035 * (1 - cos(a)), 0.062 * sin(a)]; });
  add(relief([[0, 0], ...cove, [0.077, 0.082], [0, 0.082]], [[0, -W / 2 - 0.018], [0, W / 2 + 0.018]]).rotateY(-PI / 2), shade(stone, 1.1), { y: y + H });
  add(sweep([[-W / 2 - 0.004, y + H - 0.006, 0.043], [W / 2 + 0.004, y + H - 0.006, 0.043]], 0.0115, 1, q(12, 5), { ends: full }), shade(stone, 0.95));
  for (let i = 0; i < 17; i++) add(block(0.014, 0.05, 0.006, q(0.002, 'Z')), i % 2 ? 0x3f4a50 : 0x6b3f2c, { x: (i - 8) * 0.0275, y: y + H + 0.037, z: 0.052, rx: 0.42 });

  // the cat, sitting, seen from the side
  const S = 0.52, X = 0.002, by = y + 0.052, line = (pts, n) => smooth(pts.map(([a, b]) => [a * S + X, b * S]), n);
  const deep = (z, d) => q([[0, z], [0, z + d * 0.35], [0.0018, z + d * 0.68], [0.005, z + d * 0.9], [0.0095, z + d]], [[0, z], [0.001, z + d * 0.5], [0.006, z + d]]);
  add(relief(line([[-0.32, 0], [-0.1, 0], [0.1, 0], [0.26, 0.002], [0.32, 0.07], [0.33, 0.18], [0.3, 0.31], [0.235, 0.44], [0.165, 0.55], [0.115, 0.65], [0.098, 0.74], [0.1, 0.8], [0.098, 0.88], [0.07, 0.985], [0.045, 0.985], [0.005, 0.9], [-0.03, 0.865], [-0.09, 0.835], [-0.142, 0.785], [-0.15, 0.752], [-0.125, 0.725], [-0.06, 0.7], [-0.042, 0.65], [-0.066, 0.57], [-0.105, 0.47], [-0.122, 0.36], [-0.125, 0.22], [-0.13, 0.1], [-0.16, 0.058], [-0.25, 0.05], [-0.318, 0.035]], q(100, 32)), deep(0.036, 0.022), false), fur, { y: by, foot: 0.12 });
  const over = shade(fur, 1.3);
  add(relief(line([[-0.02, 0.012], [0.18, 0.012], [0.285, 0.06], [0.3, 0.17], [0.262, 0.28], [0.18, 0.325], [0.09, 0.28], [0.045, 0.18], [0.03, 0.085], [-0.03, 0.065], [-0.06, 0.035]], q(48, 14)), deep(0.052, 0.015), false), over, { y: by });
  add(relief(line([[-0.24, 0.012], [-0.045, 0.012], [-0.03, 0.12], [0.0, 0.26], [0.055, 0.4], [0.05, 0.5], [-0.01, 0.5], [-0.07, 0.4], [-0.098, 0.25], [-0.1, 0.12], [-0.13, 0.055], [-0.22, 0.045]], q(48, 14)), deep(0.052, 0.01), false), shade(fur, 1.15), { y: by });
  add(relief(line([[0.05, 0.955], [0.012, 0.865], [0.045, 0.835], [0.08, 0.86], [0.084, 0.9]], q(20, 6)), deep(0.052, 0.009), false), over, { y: by });
  add(sweep([[0.24, 0.02, 0.05], [0.335, 0.045, 0.048], [0.378, 0.13, 0.043], [0.374, 0.24, 0.042], [0.342, 0.34, 0.042], [0.336, 0.41, 0.042], [0.362, 0.45, 0.042]].map(([a, b, z]) => [a * S + X, b * S, z]), (t) => 0.0125 - 0.004 * t, q(26, 9), q(9, 5)), fur, { y: by });
  // gold: a wide collar, an earring, the rim of the eye
  const neck = (a, c, z, k) => add(sweep([[-0.05, 0.655 + a], [0.012, 0.61 + a], [0.07, 0.615 + a], [0.122, 0.65 + a]].map(([x, h]) => [x * S + X, h * S, z]), k, q(14, 4), q(7, 3), { ends: full }), c, { y: by, metal: true });
  neck(0.022, BRASS, 0.057, 0.005); neck(-0.006, 0x3d5560, 0.058, 0.005); neck(-0.034, BRASS, 0.058, 0.0055);
  add(relief(smooth([[-0.012, 0], [0, -0.0055], [0.013, 0.001], [0, 0.006]], q(16, 6)), [[0, 0], [0.001, 0.004]], false), BRASS, { x: X - 0.056 * S, y: by + 0.79 * S, z: 0.0565, metal: true });
  add(relief(smooth([[-0.005, 0], [0, -0.004], [0.005, 0], [0, 0.004]], q(10, 4)), [[0, 0], [0, 0.0015]], false), INK, { x: X - 0.001 - 0.056 * S, y: by + 0.79 * S, z: 0.0603 });
  if (full) add(sweep(Array.from({ length: 9 }, (_, i) => [cos(i / 8 * TAU) * 0.0085, sin(i / 8 * TAU) * 0.0085, 0]), 0.0018, 16, 6), BRASS, { x: X + 0.094 * S, y: by + 0.855 * S, z: 0.06, metal: true });
  // a lotus standing before her
  const lx = -0.166, stem = 0x4f5d42;
  add(sweep([[lx + 0.012, 0.0, 0.037], [lx - 0.006, 0.14, 0.037], [lx + 0.004, 0.29, 0.037]], 0.005, q(12, 3), q(7, 3), { ends: full }), stem, { y: by });
  for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.42; add(relief(smooth([[0, 0], [0.012, 0.035], [0, 0.074 - abs(i - 2) * 0.004], [-0.012, 0.035]], q(18, 4)), q([[0, 0], [0.001, 0.005], [0.004, 0.009]], [[0, 0], [0.003, 0.009]]), false), i % 2 ? 0x46606a : 0x8a7a5c, { x: lx + 0.004, y: by + 0.284, z: 0.036 + (i % 2 ? 0 : 0.002), rz: -a }); }
  return done();
}

function hanging(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), clay = pick(r, [0x6a4433, 0x3f5360, 0x6d6250]), y = 2.16, Z = 0.118, iron = { metal: true };
  // an iron arm with a curl at its end
  add(relief(mirrored([[0.012, 2.56], [0.02, 2.585], [0.02, 2.8], [0.012, 2.825]]), q([[0, 0], [0, 0.006], [0.003, 0.009]], [[0, 0], [0, 0.009]])), IRON, iron);
  add(sweep([[0, 2.79, 0.006], [0, 2.8, 0.06], [0, 2.79, Z], [0, 2.8, 0.17], [0, 2.826, 0.196], [0, 2.845, 0.178], [0, 2.832, 0.162]], 0.0062, q(32, 8), q(7, 4)), IRON, iron);
  add(sweep([[0, 2.6, 0.006], [0, 2.64, 0.05], [0, 2.73, 0.075], [0, 2.792, 0.1]], 0.005, q(14, 3), q(7, 3), { ends: false }), IRON, iron);
  if (full) add(sweep([[0, 2.79, Z], [0, 2.77, Z + 0.008], [0, 2.75, Z]], 0.003, 8, 6), IRON, iron);
  // the pot, held in three cords
  const s = q(28, 9), R = 0.092;
  add(lathe(q([[0, 0], [0.045, 0], [0.052, 0.006], [0.074, 0.04], [0.088, 0.09], [R - 0.004, 0.118], [R, 0.121], [R, 0.136], [R - 0.004, 0.14], [0.082, 0.138], [0.08, 0.122], [0, 0.124]], [[0, 0], [0.048, 0], [0.074, 0.04], [0.09, 0.11], [R, 0.138], [0, 0.132]]), s), clay, { y, z: Z, foot: 0.35 });
  add(lathe([[0.083, 0.068], [0.0868, 0.082]], s), shade(clay, 1.7), { y, z: Z });
  if (full) add(lathe([[0.082, 0.128], [0.04, 0.136], [0, 0.138]], 16), SOIL, { y, z: Z });
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.5; add(sweep([[sin(a) * R * 0.99, y + 0.13, Z + cos(a) * R * 0.99], [0, 2.755, Z]], 0.0028, 1, q(5, 3), { ends: false }), ROPE); }
  add(lathe([[0, 0], [0.008, 0.005], [0.007, 0.02], [0, 0.026]], q(10, 3)), ROPE, { y: 2.735, z: Z });
  // Trailing stems. They leave the pot all round but fall in front of the wall, never into it.
  const heart = (t) => (t < 0.28 ? 0.72 + 0.28 * sin(t / 0.28 * PI / 2) : 1 - ((t - 0.28) / 0.72) ** 1.5);
  for (let i = 0; i < 10; i++) {
    const [a, l, g, w] = draw(r, 4), turn = -1.7 + i * 0.37 + a * 0.2, len = (0.24 + l * 0.36) * (i % 2 ? 1 : 0.72), sx = sin(turn), sz = max(-0.4, cos(turn));
    const p = [[sx * 0.05, y + 0.13, Z + sz * 0.05], [sx * 0.098, y + 0.15, Z + sz * 0.084], [sx * 0.122, y + 0.06, Z + sz * 0.088], [sx * (0.12 + g * 0.04), y + 0.14 - len * 0.6, Z + sz * 0.06], [sx * (0.11 + g * 0.08), y + 0.14 - len, Z + sz * 0.05]];
    add(sweep(p, 0.002, q(12, 3), q(4, 3), { ends: false }), 0x46552f);
    const curve = new CatmullRomCurve3(p.map((c) => new Vector3(...c)));
    // the leaves hang with their faces to the room, so the light copy has no backs
    for (let k = 0; k < 8; k++) {
      const t = 0.22 + k * 0.111, c = curve.getPoint(min(1, t)), side = k % 2 ? 1 : -1, size = (0.074 - 0.03 * t) * (0.85 + 0.35 * ((w * 7 + k * 0.37) % 1));
      add(leaf(size, size * 0.46, q(4, 2), q(2, 1), 2.35, 2.95, 0.3, heart, q(0.0012, 0)), shade([0x46603a, 0x3a5438, 0x526a44][(i + k) % 3], 0.68 + 0.45 * ((g * 5 + k * 0.29) % 1)), { x: c.x, y: c.y + 0.006, z: min(c.z, 0.205 - size * 0.4), ry: turn * 0.35 + side * 0.4, rz: side * 0.55 });
    }
  }
  // a tuft on top
  for (let i = 0; i < 9; i++) { const [a, l] = draw(r, 2), turn = i * 2.4 + a; add(leaf(0.075 + l * 0.03, 0.024, q(5, 2), q(2, 1), 0.15 + a * 0.3, 1.5, 0.3, heart, q(0.0012, 0)), shade(0x4f6c39, 0.85 + l * 0.4), { x: sin(turn) * 0.022, y: y + 0.13, z: Z + cos(turn) * 0.022 - 0.01, ry: turn, foot: 0.3 }); }
  return done();
}

function oar(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), [tilt] = draw(r, 1), wood = pick(r, [PINE, 0x75553a, OAK]), paint = pick(r, [WINE, NAVY, 0x35493f]), Z = 0.058, s = q(16, 6);
  const y0 = 1.16, y1 = 2.86, grip = 0.13, neck = 2.24;
  const lean = (tilt - 0.5) * 0.02, put = group(add, { rz: lean, x: lean * 1.8 });   // turned about its middle
  put(lathe(q([[0, y0], [0.014, y0 + 0.002], [0.019, y0 + 0.012], [0.016, y0 + 0.03], [0.0155, y0 + grip - 0.02], [0.018, y0 + grip]], [[0.018, y0], [0.016, y0 + 0.03], [0.018, y0 + grip]]), s), shade(wood, 0.7), { z: Z });
  put(lathe([[0.018, y0 + grip], [0.0235, y0 + grip + 0.02], [0.0235, 1.9], [0.0195, neck]], s), wood, { z: Z });
  // the blade: the shaft flattens and widens, bare at first and then painted to the tip
  const wide = (t) => lerp(0.0195, 0.081, smoothstep(t, 0, 0.42)) * (t > 0.93 ? sqrt(max(0, 1 - ((t - 0.93) / 0.07) ** 2 * 0.75)) : 1), deep = (t) => lerp(0.0195, 0.0055, smoothstep(t, 0, 0.5));
  const part = (a, b, n, c, fat = 0) => put(sheet(n, q(16, 8), (u, v) => { const t = lerp(a, b, u), k = v * TAU, rib = 0.007 * max(0, cos(k + PI / 2)) ** 10 * (1 - t); return [cos(k) * (wide(t) + fat), lerp(neck, y1, t), Z - sin(k) * (deep(t) + fat + rib)]; }, { wrap: true }), c);
  part(0, 0.5, q(14, 4), wood); part(0.5, 0.6, q(3, 1), LINEN, 0.0006); part(0.6, 0.66, q(2, 1), paint, 0.0006); part(0.66, 0.7, 1, LINEN, 0.0006); part(0.7, 1, q(12, 4), paint, 0.0006);
  put(sheet(1, q(16, 8), (u, v) => { const k = v * TAU, m = (1 - u); return [cos(k) * wide(1) * m, y1, Z - sin(k) * deep(1) * m]; }, { wrap: true, to: true }), paint);
  // leather where it rubbed, nailed on, with its thick ring
  put(lathe([[0.0238, 1.66], [0.0262, 1.663], [0.0262, 1.857], [0.0238, 1.86]], s), 0x45281a, { z: Z });
  put(lathe(q([[0.025, 1.64], [0.033, 1.644], [0.036, 1.654], [0.033, 1.664], [0.025, 1.668]], [[0.025, 1.64], [0.036, 1.654], [0.025, 1.668]]), s), 0x3a2115, { z: Z });
  if (full) for (let i = 0; i < 7; i++) put(facing([[0.0035, 0], [0, 0.0018]], 6), BRASS, { x: 0.004, y: 1.69 + i * 0.024, z: Z + 0.0258, metal: true });
  // a line wound round the shaft, its end hanging free
  const n = 96, wound = 6;
  put(full ? sweep(Array.from({ length: n + 1 }, (_, i) => { const a = i / n * wound * TAU; return [sin(a) * 0.0265, 1.46 + i / n * 0.05, Z + cos(a) * 0.0265]; }), 0.0045, n, 5, { ends: false }) : lathe([[0.024, 1.455], [0.031, 1.458], [0.031, 1.512], [0.024, 1.515]], s).translate(0, 0, Z), ROPE);
  put(sweep([[0.024, 1.462, Z + 0.012], [0.042, 1.43, Z + 0.014], [0.034, 1.36, Z + 0.012], [0.044, 1.3, Z + 0.012]], q((t) => 0.0045 + 0.0025 * smoothstep(t, 0.93, 1), 0.0045), q(20, 5), q(6, 4)), ROPE);
  // it rests in two brass hooks
  for (const y of [1.36, 2.16]) {
    add(relief(mirrored([[0.02, y - 0.05], [0.032, y - 0.035], [0.032, y + 0.035], [0.02, y + 0.05]]), q([[0, 0], [0, 0.007], [0.003, 0.01]], [[0, 0], [0, 0.01]])), OLDBRASS, { metal: true });
    add(sweep([[-0.026, y, 0.008], [-0.036, y, 0.035], [-0.034, y, 0.068], [-0.016, y, 0.089], [0.012, y, 0.09], [0.032, y, 0.078], [0.041, y, 0.082]], q((t) => 0.0062 + 0.003 * smoothstep(t, 0.94, 1), 0.0062), q(24, 7), q(8, 3)), BRASS, { metal: true });
  }
  return done();
}

function bell(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), [swing, tail] = draw(r, 2), wood = pick(r, [WALNUT, 0x5a3420, OAK]), Z = 0.118, s = q(36, 14), Y = 1.93;
  add(relief(q(smooth(mirrored([[0.03, 1.8], [0.075, 1.83], [0.08, 1.9], [0.08, 2.18], [0.06, 2.25], [0.02, 2.285]]), 56), mirrored([[0.03, 1.795], [0.077, 1.83], [0.08, 2.18], [0.06, 2.25], [0.02, 2.285]])), q([[0, 0], [0, 0.012], [0.004, 0.018], [0.012, 0.02]], [[0, 0], [0, 0.014], [0.01, 0.02]]), full), wood, { foot: 0.2 });
  for (const y of [1.865, 2.21]) add(facing(q([[0.009, 0], [0.008, 0.004], [0, 0.006]], [[0.009, 0], [0, 0.006]]), q(10, 5)), BRASS, { y, z: 0.0195, metal: true });
  // a cast arm that curls over the bell
  add(sweep([[0, 2.06, 0.016], [0, 2.15, 0.028], [0, 2.206, 0.07], [0, 2.2, Z], [0, 2.17, 0.146], [0, 2.148, 0.128]], (t) => 0.0105 - 0.004 * t, q(32, 8), q(10, 5)), OLDBRASS, { metal: true });
  add(sweep([[0, 2.0, 0.016], [0, 2.045, 0.042], [0, 2.1, 0.03]], 0.007, q(12, 3), q(8, 4)), OLDBRASS, { metal: true });
  add(facing(q([[0.026, 0], [0.026, 0.006], [0.02, 0.01], [0, 0.011]], [[0.026, 0], [0, 0.011]]), q(20, 7)), OLDBRASS, { y: 2.055, z: 0.0195, metal: true });
  const b = group(add, { y: Y, z: Z, rz: (swing - 0.5) * 0.06 });
  b(lathe(q([[0.082, 0.004], [0.086, 0.006], [0.096, 0], [0.0985, 0.004], [0.097, 0.012], [0.086, 0.034], [0.074, 0.062], [0.066, 0.095], [0.0625, 0.128], [0.058, 0.15], [0.046, 0.168], [0.026, 0.178], [0.014, 0.182], [0.014, 0.19], [0.018, 0.196], [0.012, 0.204], [0, 0.206]], [[0.086, 0.004], [0.0985, 0.002], [0.086, 0.034], [0.067, 0.09], [0.06, 0.148], [0.04, 0.172], [0.015, 0.182], [0.015, 0.2], [0, 0.206]]), s), BRASS, { metal: true, foot: 0.25 });
  // lines turned into the bronze, and the dark inside
  for (const [R, y] of q([[0.0795, 0.048], [0.0765, 0.055], [0.0635, 0.121], [0.0625, 0.13]], [[0.078, 0.052], [0.063, 0.126]])) b(lathe(q([[R - 0.003, y - 0.0028], [R + 0.0018, y - 0.001], [R + 0.0018, y + 0.001], [R - 0.003, y + 0.0028]], [[R + 0.003, y - 0.003], [R + 0.0015, y + 0.003]]), s), OLDBRASS, { metal: true });
  b(lathe([[0.084, 0.004], [0, 0.12]].reverse(), q(24, 12)), 0x1c1610);
  if (full) b(sweep([[0, 0.198, -0.012], [0, 0.216, -0.009], [0, 0.222, 0], [0, 0.216, 0.009], [0, 0.198, 0.012]], 0.0036, 14, 8), OLDBRASS, { metal: true });
  // the clapper and its plaited cord, ending in a knot and a tassel
  b(lathe([[0, -0.02], [0.012, -0.014], [0.015, -0.002], [0.008, 0.014], [0.005, 0.06], [0, 0.06]], q(14, 5)), IRON, { metal: true });
  const L = 0.24 + tail * 0.06, bump = (t) => 0.007 + 0.0016 * sin(t * 80);
  b(sweep([[0, -0.016, 0], [0.004, -0.1, 0.002], [-0.003, -L, 0]], q(bump, 0.0072), q(40, 2), q(7, 4), { ends: false }), ROPE);
  for (const [y, R] of [[-0.03, 0.014], [-L * 0.55, 0.013], [-L, 0.0165]]) b(lathe(q([[0, -0.9], [0.62, -0.72], [1, -0.2], [0.95, 0.35], [0.55, 0.8], [0, 0.9]], [[0, -0.9], [1, 0], [0, 0.9]]).map(([x, h]) => [x * R, h * R]), q(14, 6)), shade(ROPE, 0.9), { y, x: y < -0.2 ? -0.003 : 0.002 });
  b(lathe([[0, -0.062], [0.017, -0.06], [0.012, -0.03], [0.006, -0.01]], q(14, 6)), ROPE, { x: -0.003, y: -L, foot: 0.3 });
  return done();
}

function shelf(full, r) {
  const { add, done } = piece(), q = (a, b) => (full ? a : b), v = draw(r, 30), wood = pick(r, [OAK, WALNUT, PINE]), W = 0.58, D = 0.165, y0 = 1.42, y1 = 1.76, b = q(0.004, 'yYZ'), s = q(20, 6);
  // two boards between shaped sides, and a rail with pegs underneath
  for (const y of [y0, y1]) add(block(W - 0.02, 0.018, D, b), shade(wood, 0.95 + v[0] * 0.2), { y, z: D / 2 });
  const side = [[0, 1.32], [0.03, 1.325], [0.06, 1.35], [0.09, 1.385], [D + 0.006, 1.405], [D + 0.006, 1.45], [0.13, 1.5], [0.108, 1.58], [0.115, 1.67], [D + 0.004, 1.73], [D + 0.006, 1.79], [0.13, 1.835], [0.07, 1.86], [0.03, 1.895], [0, 1.9]];
  for (const x of [-1, 1]) add(relief(q(side, [0, 3, 4, 5, 7, 9, 10, 14].map((i) => side[i])), q([[0.002, -0.009], [0, -0.007], [0, 0.007], [0.002, 0.009]], [[0, -0.009], [0, 0.009]])).rotateY(-PI / 2), shade(wood, 0.8), { x: x * (W / 2 - 0.009), foot: 0.15 });
  for (const y of [y0 - 0.047, y1 + 0.037]) add(block(W - 0.02, 0.055, 0.014, b), shade(wood, 0.72), { y, z: 0.007 });
  for (const x of [-0.18, 0, 0.18]) add(lathe(q([[0.006, 0], [0.005, 0.03], [0.009, 0.036], [0.008, 0.043], [0, 0.045]], [[0.007, 0], [0, 0.045]]), q(9, 4)), shade(wood, 1.1), { x, y: y0 - 0.05, z: 0.012, rx: PI / 2 - 0.2 });
  // a rag and a flat brush hang from the pegs
  add(sheet(q(12, 4), q(10, 2), (u, t) => { const f = lerp(0.12, 1, sqrt(t)); return [(0.5 - u) * 0.11 * f, -t * 0.16 + 0.012 * abs(u - 0.5), 0.012 * sin(u * 13) * f]; }, { thick: q(0.004, 0) }), shade(LINEN, 0.75), { x: -0.18, y: y0 - 0.045, z: 0.048 });
  const flat = group(add, { x: 0.18, y: y0 - 0.215, z: 0.042 });
  flat(relief(mirrored([[0.012, 0.075], [0.007, 0.11], [0.009, 0.15], [0.006, 0.18]]), q([[0.001, -0.004], [0, 0], [0.001, 0.004]], [[0, -0.004], [0, 0.004]]), full), WINE); flat(block(0.034, 0.03, 0.013, q(0.002, 'xXyYZ')), OLDBRASS, { y: 0.062, metal: true }); flat(block(0.032, 0.05, 0.01, 'xXyZ', 1.05), 0x3f3024, { y: 0.026 });

  // above: a jar of brushes, a little succulent, a small bowl
  const T = y1 + 0.009, jug = group(add, { x: -0.18, y: T, z: 0.086 });
  jug(lathe(q([[0, 0], [0.032, 0], [0.037, 0.005], [0.041, 0.035], [0.037, 0.078], [0.04, 0.09], [0.036, 0.091], [0.033, 0.08], [0, 0.07]], [[0.034, 0], [0.041, 0.035], [0.039, 0.091], [0, 0.07]]), s), 0x54636a, { foot: 0.3 });
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + v[1 + i]; brush(group(jug, { x: cos(a) * 0.011, y: 0.015, z: sin(a) * 0.009, rz: -cos(a) * 0.24, rx: sin(a) * 0.13 }), full, 0.17 + v[7 + i] * 0.06, 0.0058, [WINE, OAK, 0x35463a, INK, PINE, NAVY][i], [0x4a3626, 0x7c6a50, 0x2b221b][i % 3]); }
  const pot = group(add, { x: 0.0, y: T, z: 0.085 });
  pot(lathe(q([[0, 0], [0.026, 0], [0.036, 0.042], [0.041, 0.043], [0.042, 0.056], [0.037, 0.058], [0.035, 0.05], [0, 0.05]], [[0.026, 0], [0.036, 0.042], [0.042, 0.043], [0.041, 0.058], [0, 0.05]]), s), 0x6a4433, { foot: 0.25 });
  for (let i = 0; i < 12; i++) { const out = i / 12, a = i * 2.4 + v[13]; pot(leaf(0.036 + 0.024 * out, 0.0125, q(5, 2), q(2, 1), 0.1 + out * 0.8, 0.5 + out * 0.75, 0.5, (t) => sin(PI * (0.12 + 0.88 * t) ** 0.7)), shade(0x55705a, 0.8 + 0.4 * out), { x: sin(a) * 0.007, y: 0.049, z: cos(a) * 0.007, ry: a, foot: 0.3 }); }
  const bowl = lathe(q([[0, 0], [0.022, 0], [0.024, 0.006], [0.045, 0.024], [0.054, 0.046], [0.051, 0.047], [0.042, 0.028], [0, 0.014]], [[0.022, 0], [0.045, 0.024], [0.054, 0.047], [0, 0.02]]), s); add(bowl, 0x6f6757, { x: 0.18, y: T, z: 0.086, foot: 0.3 });
  if (full) add(lathe([[0.041, 0.027], [0.02, 0.031], [0, 0.032]], 16), 0x2f4a6b, { x: 0.18, y: T, z: 0.086 });

  // below: pigments in stoppered jars, and an ink bottle
  const hues = [0x5e3d22, 0x2c405a, 0x522723, 0x3f4a2f, 0x66532f], y = y0 + 0.009;
  hues.forEach((c, i) => {
    const h = 0.07 + 0.022 * v[14 + i], R = 0.026 + 0.004 * v[20 + i], at = { x: -0.225 + i * 0.082, y, z: 0.078 + 0.03 * (v[25 + i % 5] - 0.4) };
    add(lathe(q([[0, 0], [R - 0.003, 0], [R, 0.004], [R, h - 0.012], [R - 0.003, h - 0.004], [R * 0.72, h], [R * 0.72, h + 0.006]], [[R, 0], [R, h - 0.008], [R * 0.6, h + 0.004]]), s), c, { ...at, foot: 0.3 });
    add(lathe(q([[R * 0.64, h + 0.004], [R * 0.7, h + 0.022], [R * 0.62, h + 0.025], [0, h + 0.025]], [[R * 0.7, h], [R * 0.68, h + 0.025], [0, h + 0.025]]), q(14, 5)), PINE, at);
    add(lathe([[R + 0.0008, h * 0.3], [R + 0.0008, h * 0.62]], s), shade(PAPER, 0.7), at);
  });
  const ink = { x: 0.208, y, z: 0.08, ry: 0.3 + v[19] * 0.4 };
  add(block(0.056, 0.045, 0.05, q(0.008, 'xXYZ')), 0x1f2c3a, { ...ink, y: y + 0.0225 }); add(lathe(q([[0.013, 0.044], [0.013, 0.056], [0.017, 0.058], [0.017, 0.07], [0, 0.072]], [[0.015, 0.044], [0.017, 0.07], [0, 0.072]]), q(16, 6)), OLDBRASS, { ...ink, metal: true });
  return done();
}

export const LOW = {
  chest: { name: 'Sea chest with charts', w: 1.06, d: 0.49, h: 0.83, make: chest },
  treasures: { name: 'Console with a sextant and shells', w: 1.5, d: 0.4, h: 0.91, make: treasures },
  planter: { name: 'Planter with ferns and snake plants', w: 1.33, d: 0.57, h: 0.95, make: planter },
  stools: { name: 'Two stools and drawing boards', w: 1.3, d: 0.56, h: 0.78, make: stools },
  seat: { name: 'Window seat with a blanket', w: 1.66, d: 0.55, h: 0.79, make: seat },
};
export const HIGH = {
  barometer: { name: 'Round barometer', w: 0.34, d: 0.065, h: 0.83, y0: 1.42, make: barometer },
  halfhull: { name: 'Two half-hull ship models', w: 0.6, d: 0.095, h: 0.53, y0: 1.54, make: halfhull },
  porthole: { name: 'Brass porthole', w: 0.57, d: 0.095, h: 0.58, y0: 1.56, make: porthole },
  plaque: { name: 'Relief of a sitting cat', w: 0.51, d: 0.08, h: 0.77, y0: 1.415, make: plaque },
  hanging: { name: 'Hanging pot with trailing leaves', w: 0.45, d: 0.22, h: 1.19, y0: 1.67, make: hanging },
  oar: { name: 'Oar on brass hooks', w: 0.19, d: 0.1, h: 1.71, y0: 1.155, make: oar },
  bell: { name: "Ship's bell", w: 0.2, d: 0.22, h: 0.73, y0: 1.565, make: bell },
  shelf: { name: 'Shelf with pots and brushes', w: 0.585, d: 0.175, h: 0.82, y0: 1.2, make: shelf },
};
