// Decorations that stand on the floor in the gaps between the paintings. Each one is built twice from
// the same numbers: in full for a visitor who is near, and light for everywhere else. They only use the
// two shared materials of pieces.js, so what looks like grain, glaze or gilding is colour in the shape.
import { BufferAttribute, BufferGeometry, BoxGeometry, CatmullRomCurve3, Color, ExtrudeGeometry, LineCurve3, MathUtils, Shape, SplineCurve, Vector2, Vector3 } from 'three';
import { piece } from './pieces.js';

const { cos, sin, PI, abs, max, min, hypot } = Math, TAU = PI * 2, FRONT = PI / 2;
const BRASS = 0x9a7638, OLD_BRASS = 0x6e5228, IRON = 0x33363c, WALNUT = 0x44332a, PAPER = 0x9a8a68, SOOT = 0x0e0c0c;
const mix = (a, b, t) => new Color(a).lerp(new Color(b), t);

// ---------- shapes ----------
/** A geometry from plain lists. The kit wants a uv on every shape, so there is an empty one. */
function raw(pos, nor, ix) {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos instanceof Float32Array ? pos : new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(nor instanceof Float32Array ? nor : new Float32Array(nor), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.setIndex(new BufferAttribute(new Uint16Array(ix), 1));
  return g;
}
/** Leaves out the points of an outline that change it by less than `tol`. */
function thin(pts, tol) {
  const [ax, ay] = pts[0], [bx, by] = pts.at(-1), l = hypot(bx - ax, by - ay);
  let far = 0, at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i], d = l ? abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / l : hypot(x - ax, y - ay);
    if (d > far) { far = d; at = i; }
  }
  return far > tol ? [...thin(pts.slice(0, at + 1), tol).slice(0, -1), ...thin(pts.slice(at), tol)] : [pts[0], pts.at(-1)];
}
/** Sharp corners get a small bevel to catch the light, or in a light copy just two separate normals. */
function corners(pts, bevel) {
  const out = [];
  pts.forEach((p, i) => {
    const a = pts[i - 1], b = pts[i + 1];
    if (!a || !b) return out.push(p);
    const la = hypot(p[0] - a[0], p[1] - a[1]), lb = hypot(b[0] - p[0], b[1] - p[1]);
    if (((p[0] - a[0]) * (b[0] - p[0]) + (p[1] - a[1]) * (b[1] - p[1])) / (la * lb || 1) > 0.7) return out.push(p);
    if (!bevel) return out.push(p, p);
    const ka = min(bevel / la, 0.35), kb = min(bevel / lb, 0.35);
    out.push([p[0] + (a[0] - p[0]) * ka, p[1] + (a[1] - p[1]) * ka], [p[0] + (b[0] - p[0]) * kb, p[1] + (b[1] - p[1]) * kb]);
  });
  return out;
}
/** Two points in one spot at every height where the colour changes, so a painted band has a crisp edge. */
function cut(pts, bands) {
  const ys = bands.flatMap(([a, b]) => [a - 1e-5, a + 1e-5, b - 1e-5, b + 1e-5]).sort((a, b) => a - b), out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    if (y1 > y0) for (const y of ys) if (y > y0 && y < y1) out.push([x0 + ((x1 - x0) * (y - y0)) / (y1 - y0), y]);
    out.push(pts[i]);
  }
  return out;
}
/** Something turned on a lathe. Points go up the outside, over the rim and down the inside: [radius, height]. */
function lathe(pts, seg, from = 0, arc = TAU, flute = null) {
  const n = pts.length, W = seg + 1, pos = new Float32Array(n * W * 3), nor = new Float32Array(n * W * 3), ix = [], spokes = [];
  for (let j = 0; j <= seg; j++) {
    const t = from + (arc * j) / seg, s = sin(t), c = cos(t), f = flute ? flute(t) : 1, k = flute ? (flute(t + 0.01) - flute(t - 0.01)) / 0.02 / f : 0, l = hypot(1, k);
    spokes.push([s * f, c * f, (s - k * c) / l, (c + k * s) / l]);
  }
  for (let i = 0, o = 0; i < n; i++) {
    const [r, y] = pts[i], a = pts[max(0, i - 1)], b = pts[min(n - 1, i + 1)], l = hypot(b[1] - a[1], a[0] - b[0]) || 1, nx = (b[1] - a[1]) / l, ny = (a[0] - b[0]) / l;
    for (let j = 0; j <= seg; j++, o += 3) {
      const [x, z, u, w] = spokes[j];
      pos[o] = x * r; pos[o + 1] = y; pos[o + 2] = z * r; nor[o] = u * nx; nor[o + 1] = ny; nor[o + 2] = w * nx;
    }
    if (!i || hypot(a[0] - r, a[1] - y) < 5e-5) continue;
    for (let j = 0; j < seg; j++) {
      const p = (i - 1) * W + j, u = i * W + j;
      if (a[0] > 1e-5) ix.push(p, p + 1, u + 1);
      if (r > 1e-5) ix.push(p, u + 1, u);
    }
  }
  return raw(pos, nor, ix);
}
/** A box with bevelled edges. Its faces keep flat normals, so a bevel shades softly from one to the next. */
function bevelled(w, h, d, b) {
  const pos = [], nor = [], ix = [], id = (sx, sy, sz, ax) => ((sx + 1) / 2) * 4 + (sy + 1) + (sz + 1) / 2 + ax * 8, S = [-1, 1];
  // three corners in one spot of the box, one for each face that meets there
  for (let ax = 0; ax < 3; ax++) for (const sx of S) for (const sy of S) for (const sz of S) {
    pos.push(sx * (w / 2 - (ax === 0 ? 0 : b)), sy * (h / 2 - (ax === 1 ? 0 : b)), sz * (d / 2 - (ax === 2 ? 0 : b)));
    nor.push(ax === 0 ? sx : 0, ax === 1 ? sy : 0, ax === 2 ? sz : 0);
  }
  const quad = (p, q, u, v, right) => (right ? ix.push(p, q, u, p, u, v) : ix.push(p, u, q, p, v, u));
  for (const s of S) {
    quad(id(s, -1, 1, 0), id(s, -1, -1, 0), id(s, 1, -1, 0), id(s, 1, 1, 0), s > 0);
    quad(id(-1, s, 1, 1), id(1, s, 1, 1), id(1, s, -1, 1), id(-1, s, -1, 1), s > 0);
    quad(id(-1, -1, s, 2), id(1, -1, s, 2), id(1, 1, s, 2), id(-1, 1, s, 2), s > 0);
    for (const t of S) {
      quad(id(s, -1, t, 2), id(s, -1, t, 0), id(s, 1, t, 0), id(s, 1, t, 2), s * t > 0);
      quad(id(-1, s, t, 2), id(1, s, t, 2), id(1, s, t, 1), id(-1, s, t, 1), s * t > 0);
      quad(id(s, t, -1, 1), id(s, t, 1, 1), id(s, t, 1, 0), id(s, t, -1, 0), s * t > 0);
      for (const u of S) { const c = [0, 1, 2].map((ax) => id(s, t, u, ax)); s * t * u > 0 ? ix.push(...c) : ix.push(c[0], c[2], c[1]); }
    }
  }
  return raw(pos, nor, ix);
}
const spline = (pts, n) => new SplineCurve(pts.map((p) => new Vector2(...p))).getPoints(n).map((p) => [p.x, p.y]);
const line = (pts) => (pts.length > 2 ? new CatmullRomCurve3(pts.map((p) => new Vector3(...p))) : new LineCurve3(...pts.map((p) => new Vector3(...p))));
/** A round bar through points, as thick along the way as `radii` says, closed at both ends. `flat` squashes it. */
function bar(pts, radii, seg, sides, flat = 1) {
  const c = line(pts), pos = [], nor = [], ix = [], P = new Vector3(), n = new Vector3(), W = sides + 1;
  c.arcLengthDivisions = max(12, seg * 2);
  const { tangents: T, normals: N, binormals: B } = c.computeFrenetFrames(seg, false);
  const rad = (t) => { const k = t * (radii.length - 1), i = min(radii.length - 2, Math.floor(k)); return radii.length > 1 ? MathUtils.lerp(radii[i], radii[i + 1], k - i) : radii[0]; };
  const ring = (i, end) => {
    const t = i / seg, r = rad(t); c.getPointAt(t, P);
    for (let j = 0; j <= sides; j++) {
      const a = (TAU * j) / sides, x = cos(a), y = sin(a) * flat;
      n.set(0, 0, 0).addScaledVector(N[i], x).addScaledVector(B[i], y);
      pos.push(P.x + n.x * r, P.y + n.y * r, P.z + n.z * r);
      if (end) n.copy(T[i]).multiplyScalar(end); else n.normalize();
      nor.push(n.x, n.y, n.z);
    }
  };
  for (let i = 0; i <= seg; i++) {
    ring(i);
    if (i) for (let j = 0; j < sides; j++) { const p = (i - 1) * W + j, u = i * W + j; ix.push(p, p + 1, u + 1, p, u + 1, u); }
  }
  for (const [i, e] of [[0, -1], [seg, 1]]) {
    const o = pos.length / 3; ring(i, e);
    for (let j = 1; j < sides - 1; j++) e > 0 ? ix.push(o, o + j, o + j + 1) : ix.push(o, o + j + 1, o + j);
  }
  return raw(pos, nor, ix);
}
/** A flat shape laid on something round, once for each spot [angle, height]. `at(height)` is the radius there, `edge` the outline. */
function onto(at, spots, edge, lift) {
  const pos = [], nor = [], ix = [], n = edge.length;
  spots.forEach(([a, y], k) => {
    for (const [u, v] of [[0, 0], ...edge]) { const R = at(y + v) + lift, t = a + u / R; pos.push(sin(t) * R, y + v, cos(t) * R); nor.push(sin(t), 0, cos(t)); }
    for (let i = 0, o = k * (n + 1); i < n; i++) ix.push(o, o + 1 + i, o + 1 + ((i + 1) % n));
  });
  return raw(pos, nor, ix);
}
const round = (n, f) => Array.from({ length: n }, (_, i) => f((TAU * i) / n, i));
/** Reads the radius of a turned outline at a height. */
const radius = (pts) => (y) => { for (let i = 1; i < pts.length; i++) if (pts[i][1] >= y) { const [a, b] = [pts[i - 1], pts[i]]; return MathUtils.lerp(a[0], b[0], MathUtils.clamp((y - a[1]) / (b[1] - a[1] || 1), 0, 1)); } return pts.at(-1)[0]; };
const blob = (n, r) => Array.from({ length: n }, (_, i) => { const a = (TAU * i) / n, R = r(a); return [cos(a) * R, sin(a) * R]; });
const sphere = (r, seg, rings) => lathe(Array.from({ length: rings + 1 }, (_, i) => [i % rings ? sin((PI * i) / rings) * r : 0, -cos((PI * i) / rings) * r]), seg);
const ball = (r, full, sx = 1, sy = 1, sz = 1) => sphere(r, full ? 14 : 6, full ? 10 : 4).scale(sx, sy, sz);
/** Narrows a shape towards its top. */
const taper = (g, k, kz = k) => {
  g.computeBoundingBox(); const P = g.attributes.position, { min: a, max: b } = g.boundingBox;
  for (let i = 0; i < P.count; i++) { const t = (P.getY(i) - a.y) / (b.y - a.y); P.setX(i, P.getX(i) * MathUtils.lerp(1, k, t)); P.setZ(i, P.getZ(i) * MathUtils.lerp(1, kz, t)); }
  return g;
};

/** The kit plus the shapes above, at the detail that was asked for. */
function maker(full) {
  const { add: bake, done } = piece(), c = new Color();
  // without its bounds a shape can still be moved, and three.js does not measure it again each time
  const add = (g, colour, o) => { const out = bake(g, colour, o); out.boundingBox = null; return out; };
  const box = (w, h, d, colour, o, b = 0.006) => add(full ? bevelled(w, h, d, min(b, w / 2.5, h / 2.5, d / 2.5)) : new BoxGeometry(w, h, d), colour, o);
  // [segments in full, segments in the light copy], how coarse the light outline may be, painted bands [from, to, colour]
  const turn = (pts, colour, o, { seg = [32, 12], tol = 0.004, bevel = 0.003, bands, arc = [0, TAU], flute } = {}) => {
    let p = corners(full ? pts : thin(pts, tol), full ? bevel : 0);
    // the thinnest painted lines are lost at a distance anyway
    if (bands && !full) bands = bands.filter(([a, b]) => b - a > 0.0125);
    if (bands) p = cut(p, bands);
    const g = lathe(p, seg[full ? 0 : 1], ...arc, flute), y = Float32Array.from({ length: g.attributes.position.count }, (_, i) => g.attributes.position.getY(i));
    const out = add(g, colour, o);
    if (bands) paint(out, (i) => bands.find(([a, b]) => y[i] >= a && y[i] <= b)?.[2]);
    return out;
  };
  const rod = (pts, radii, colour, o, { seg = [12, 4], sides = [10, 5], flat } = {}) => add(bar(pts, [radii].flat(), pts.length > 2 || (full && [radii].flat().length > 2) ? seg[full ? 0 : 1] : 1, sides[full ? 0 : 1], flat), colour, o);
  /** A flat metal hoop round something turned: radius, height of its middle, half its width. */
  const strap = (q, y, h, colour, o, seg) => turn(full ? [[q - 0.004, y - h], [q + 0.003, y - h], [q + 0.0045, y], [q + 0.003, y + h], [q - 0.004, y + h]] : [[q + 0.005, y - h], [q + 0.005, y + h]], colour, { ...o, metal: true }, { seg, tol: 0.001 });
  /** Colours points one by one: `f(index)` gives a colour, or nothing to leave the point as it is. */
  const paint = (g, f) => { const C = g.attributes.color, n = C.count; for (let i = 0; i < n; i++) { const v = f(i); if (v !== undefined) { c.set(v); C.setXYZ(i, c.r, c.g, c.b); } } return g; };
  return { strap, add, done, box, turn, rod, paint };
}
/** Light and dark patches that hang together, so a big plain surface does not look like plastic. */
const wear = (g, k = 0.25, s = 9) => {
  const P = g.attributes.position, C = g.attributes.color.array;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i) * s, y = P.getY(i) * s, z = P.getZ(i) * s, f = 1 - k * (0.5 + 0.5 * sin(x * 1.7 + sin(y * 1.3) * 2) * sin(y * 1.1 + sin(z * 2.1 + x) * 1.6));
    for (let j = 0; j < 3; j++) C[i * 3 + j] *= f;
  }
  return g;
};
const leaf = (w, d) => { const e = [[-1.3, -1], [0.3, -0.7], [1.3, 1], [-0.3, 0.7]].map(([x, y]) => [x * w, y * w * d]); return d > 0 ? e : e.reverse(); };
const flower = (R) => (a) => R * (0.62 + 0.38 * abs(cos(a * 2.5)));

// ---------- the pieces ----------
/** An amphora with a pointed foot, hanging in an iron stand. */
function amphora(full, r) {
  const v = r(), turnBy = r() * 0.5 - 0.25, k = maker(full), clay = mix(0x8c6450, 0x80695a, v), paint = 0x2c1a18, cream = 0xa58862;
  const body = spline([[0.018, 0.075], [0.03, 0.12], [0.07, 0.23], [0.125, 0.4], [0.165, 0.58], [0.168, 0.7], [0.13, 0.82], [0.07, 0.89], [0.049, 0.95], [0.046, 1.04], [0.056, 1.095]], full ? 18 : 12);
  const pts = [...(full ? [[0, 0.07]] : []), ...body, [0.074, 1.105], [0.076, 1.14], [0.052, 1.145], [0.038, 1.1]];
  wear(k.turn(pts, clay, { ry: turnBy, foot: 0.35 }, { seg: [32, 11], tol: 0.007, bevel: 0.004, bands: [...(full ? [] : [[0.565, 0.62, mix(clay, paint, 0.38)], [0.728, 0.82, mix(clay, paint, 0.38)]]), [0.462, 0.5, paint], [0.51, 0.516, paint], [0.668, 0.674, paint], ...(full ? [[0.684, 0.7, cream]] : []), [0.86, 0.905, paint], [1.106, 1.139, paint]] }), 0.22);
  k.turn([[0.039, 1.1], [0, 1.1]], SOOT, {}, { seg: [16, 6] });
  // a row of rings round the belly, and tongues hanging from the shoulder. From afar both are only a darker band
  const at = radius(body);
  if (full) {
    k.add(onto(at, round(14, (a) => [turnBy + a, 0.592]), blob(12, (a) => 0.028 + 0.008 * cos(a - 0.8)), 0.0016), paint);
    k.add(onto(at, round(14, (a) => [turnBy + a + 0.05, 0.594]), blob(8, () => 0.012), 0.0028), clay);
    k.add(onto(at, round(14, (a) => [turnBy + a + 0.22, 0.775]), [[-0.011, 0.045], [-0.013, 0], [0, -0.05], [0.013, 0], [0.011, 0.045]], 0.0022), paint);
  }
  for (const s of [-1, 1]) k.rod([[s * 0.04, 1.045, 0], [s * 0.1, 1.062, 0], [s * 0.148, 1.0, 0], [s * 0.15, 0.89, 0], [s * 0.128, 0.8, 0]], [0.013, 0.012, 0.016], mix(clay, paint, 0.25), { ry: turnBy }, { seg: [16, 4], sides: [8, 3], flat: 1.5 });
  // the stand: two hoops and three legs that curl at the foot
  const hoop = (R, y, t) => k.turn(full ? [[R - t, y - t], [R + t, y - t], [R + t, y + t], [R - t, y + t], [R - t, y - t]] : [[R + t, y - t], [R + t, y + t], [R - t, y + t]], IRON, {}, { seg: [28, 9], tol: 0.001 });
  hoop(0.143, 0.42, 0.0075); hoop(0.082, 0.2, 0.0065);
  for (let i = 0; i < 3; i++) k.rod(full ? [[0.15, 0.44, 0], [0.128, 0.3, 0], [0.095, 0.2, 0], [0.122, 0.08, 0], [0.18, 0.0115, 0], [0.208, 0.026, 0], [0.198, 0.05, 0]] : [[0.15, 0.44, 0], [0.095, 0.2, 0], [0.125, 0.075, 0], [0.2, 0.009, 0]], full ? [0.009, 0.009, 0.008, 0.0095, 0.011, 0.009, 0.006] : 0.01, IRON, { ry: (TAU * i) / 3 + FRONT }, { seg: [20, 5], sides: [6, 3] });
  return k.done();
}

/** A blue and white jar with its lid, on a tall dark wood stand. */
function jar(full, r) {
  const v = r(), spin = r() * TAU, askew = r() * 0.1, k = maker(full), wood = mix(0x3a2621, 0x2f2523, v), blue = mix(0x1f3a74, 0x2a4674, v), white = 0xa3a9ab, H = 0.86;
  // the stand: a framed top, a carved apron, legs that bow out and turn in again, a low shelf
  k.box(0.38, 0.028, 0.38, wood, { y: H - 0.014 }, 0.008); k.box(0.31, 0.05, 0.31, wood, { y: H - 0.053, foot: 0.3 }, 0.006); k.box(0.34, 0.012, 0.34, mix(wood, 0x8a5a38, 0.3), { y: H - 0.082 }, 0.004);
  k.box(0.25, 0.018, 0.25, wood, { y: 0.2 }, 0.005);
  // the apron: a scalloped board between the legs, with a boss in the middle
  const apron = new Shape(); apron.moveTo(-0.13, 0); apron.lineTo(-0.13, -0.085);
  for (const q of [[-0.1, -0.03, -0.055, -0.045], [-0.02, -0.05, 0, -0.07], [0.02, -0.05, 0.055, -0.045], [0.1, -0.03, 0.13, -0.085]]) apron.quadraticCurveTo(...q);
  apron.lineTo(0.13, 0);
  const board = full && new ExtrudeGeometry(apron, { depth: 0.012, bevelEnabled: false, curveSegments: 3 });
  for (let i = 0; i < 4; i++) {
    const s = i % 2 ? 1 : -1, t = i < 2 ? 1 : -1, leg = (o, y) => [s * o, y, t * o];
    k.rod([leg(0.145, H - 0.08), leg(0.157, H - 0.17), leg(0.142, 0.5), leg(0.128, 0.2), leg(0.138, 0.055), leg(0.157, 0.012)], [0.027, 0.026, 0.019, 0.017, 0.018, 0.02], wood, { foot: 0.35 }, { seg: [12, 3], sides: [8, 4] });
    if (!full) continue;
    const a = (i * PI) / 2;
    k.add(board, wood, { x: sin(a) * 0.138, y: H - 0.086, z: cos(a) * 0.138, ry: a });
    k.add(sphere(0.011, 8, 6), mix(wood, 0x8a5a38, 0.4), { x: sin(a) * 0.151, y: H - 0.115, z: cos(a) * 0.151 });
  }
  if (!full) k.box(0.28, 0.045, 0.28, wood, { y: H - 0.105 });
  // the jar
  const body = spline([[0.077, 0.012], [0.083, 0.05], [0.112, 0.13], [0.145, 0.22], [0.15, 0.285], [0.122, 0.345], [0.078, 0.375], [0.066, 0.39]], full ? 16 : 9);
  const o = { y: H, foot: 0.22 };
  k.turn([[0.074, 0], ...body], white, o, { seg: [36, 15], tol: 0.005, bands: [...(full ? [] : [[0.04, 0.088, mix(white, blue, 0.5)]]), [0, 0.02, blue], [0.03, 0.034, blue], [0.096, 0.1, blue], [0.318, 0.323, blue], [0.331, 0.372, blue]] });
  k.turn([[0.079, 0.383], [0.082, 0.408], [0.079, 0.424], [0.062, 0.444], [0.03, 0.458], [0.012, 0.463], [0.009, 0.471], [0.018, 0.482], [0.016, 0.494], [0, 0.5]], white, { ...o, foot: 0, rz: askew * 0.35 }, { seg: [28, 9], tol: 0.006, bands: [...(full ? [] : [[0.411, 0.424, mix(white, blue, 0.6)]]), [0.384, 0.392, blue], [0.415, 0.421, blue], [0.471, 0.5, blue]] });
  const at = radius(body), lift = full ? 0.0015 : 0.0045;
  const put = (spots, edge, colour = blue, up = 1) => k.add(onto(at, spots, edge, lift * up).translate(0, H, 0), colour), four = (a, y) => round(4, (t) => [spin + t + a, y]);
  put(four(0, 0.215), blob(full ? 20 : 10, flower(0.052)));
  if (!full) put(four(0.785, 0.24), [[-0.034, -0.02], [0.01, -0.022], [0.036, 0.03], [-0.012, 0.016]]);
  else {
    put(four(0, 0.215), blob(20, flower(0.034)), 0x6c84a8, 1.7); put(four(0, 0.215), blob(8, () => 0.011), white, 2.4);
    put(round(16, (t) => [spin + t, 0.063]), [[-0.013, -0.024], [0.013, -0.024], [0.015, 0.006], [0, 0.026], [-0.015, 0.006]]);
    // a winding stem with leaves from one flower to the next, small ones up, large ones down
    for (const odd of [0, 1]) put([0, 1, 2, 3].filter((j) => !odd || j < 3).flatMap((j) => { const t = (j * 2 + odd) / 6; return four(0.36 + 0.85 * t, 0.235 + 0.04 * sin(t * TAU)); }), leaf(0.016 - 0.004 * odd, odd || -1));
    put(four(0.785, 0.165), blob(12, flower(0.02))); put(four(0.785, 0.292), blob(12, flower(0.014)));
  }
  return k.done();
}

/** A ship's wheel on an oak post. */
function wheel(full, r) {
  const v = r(), a0 = (r() - 0.5) * 0.5, k = maker(full), post = mix(0x44362c, 0x4b3c34, v), wood = mix(0x75593f, 0x68513f, v), Y = 0.86, Z = 0.1;
  // the post stands on a stepped foot, with a brass collar and a housing for the axle
  k.box(0.46, 0.05, 0.38, post, { y: 0.025, foot: 0.4 }, 0.01); k.box(0.36, 0.045, 0.3, post, { y: 0.072 }, 0.012);
  k.add(taper(full ? bevelled(0.21, 0.66, 0.19, 0.016) : new BoxGeometry(0.21, 0.66, 0.19), 0.68, 0.72), post, { y: 0.42, z: -0.03, foot: 0.4 });
  if (full) for (const [y, w, d] of [[0.125, 0.224, 0.204], [0.7, 0.166, 0.158]]) k.box(w, 0.022, d, OLD_BRASS, { y, z: -0.03, metal: true }, 0.005);
  k.turn([[0, -0.115], [0.098, -0.115], [0.108, -0.1], [0.108, 0.05], [0.098, 0.066], [0, 0.066]], post, { y: Y, z: -0.03, rx: FRONT }, { seg: [32, 10], tol: 0.02 });
  k.turn([[0.074, 0.06], [0.074, 0.075], [0.03, 0.08], [0.03, 0.12]], BRASS, { y: Y, z: -0.03, rx: FRONT, metal: true }, { seg: [24, 8] });
  // the rim is eight curved blocks, each cut from its own piece of wood, with a brass band let in
  const face = [[0.262, -0.02], [0.33, -0.02], [0.334, 0], [0.33, 0.02], [0.262, 0.02], [0.258, 0], [0.262, -0.02]];
  if (full) for (let i = 0; i < 8; i++) k.turn(face, mix(wood, 0x2c1a10, 0.1 + 0.28 * ((i * 5) % 8) / 8), { y: Y, z: Z, rx: FRONT }, { seg: [7, 3], arc: [a0 + ((i + 0.5) * TAU) / 8 + 0.004, TAU / 8 - 0.008], bevel: 0.006 });
  else k.turn(face, mix(wood, 0x2c1a10, 0.22), { y: Y, z: Z, rx: FRONT }, { seg: [32, 20], tol: 0.009 });
  for (const s of full ? [-1, 1] : [1]) k.turn(!full ? [[0.304, 0.023], [0.288, 0.023]] : s > 0 ? [[0.304, 0], [0.304, 0.0225], [0.288, 0.0225], [0.288, 0]] : [[0.288, 0], [0.288, -0.0225], [0.304, -0.0225], [0.304, 0]], BRASS, { y: Y, z: Z, rx: FRONT, metal: true }, { seg: [48, 20], tol: 0.001, bevel: 0 });
  // eight turned spokes that end in grips
  const spoke = [[0.017, 0.05], [0.017, 0.085], [0.011, 0.095], [0.019, 0.115], [0.021, 0.15], [0.014, 0.2], [0.012, 0.225], [0.019, 0.238], [0.019, 0.27], [0.015, 0.325], [0.011, 0.336], [0.017, 0.352], [0.0205, 0.385], [0.017, 0.412], [0.007, 0.421], [0, 0.422]];
  for (let i = 0; i < 8; i++) {
    const a = a0 + (i * TAU) / 8;
    k.turn(full ? spoke : [[0.017, 0.05], [0.0125, 0.336], [0.021, 0.375], [0.016, 0.418], [0, 0.422]], mix(wood, 0x8f6038, 0.25), { y: Y, z: Z, rz: -a }, { seg: [10, 4], tol: 0.001, bevel: 0 });
    if (full) k.add(sphere(0.006, 6, 4), BRASS, { x: sin(a + PI / 8) * 0.275, y: Y + cos(a + PI / 8) * 0.275, z: Z + 0.02, metal: true });
  }
  k.turn([[0, -0.034], [0.07, -0.034], [0.078, -0.02], [0.078, 0.02], [0.07, 0.034], [0, 0.034]], mix(wood, 0x2c1a10, 0.4), { y: Y, z: Z, rx: FRONT }, { seg: [32, 10] });
  k.turn([[0.056, 0.03], [0.056, 0.04], [0.036, 0.044], [0.03, 0.058], [0.014, 0.068], [0, 0.07]], BRASS, { y: Y, z: Z, rx: FRONT, metal: true }, { seg: [28, 10] });
  return k.done();
}

/** A brass telescope on a wooden tripod, tipped up at the moon. */
function telescope(full, r) {
  const v = r(), yaw = -0.24 + (r() - 0.5) * 0.14, tip = 0.36 + r() * 0.1, k = maker(full), wood = mix(0x66503c, 0x554438, v), brass = mix(BRASS, 0x86683a, v), hide = 0x33211a, top = 1.12, dz = -0.075;
  for (let i = 0; i < 3; i++) {
    // two bars side by side run down into one brass shoe
    const a = PI + (i * TAU) / 3, R = [sin(a), cos(a)], S = [cos(a), -sin(a)], at = (d, y, s = 0) => [R[0] * d + S[0] * s, y, R[1] * d + S[1] * s + dz + 0.08];
    for (const s of full ? [-1, 1] : [0]) k.rod([at(0.045, top - 0.02, s * 0.03), at(0.215, 0.33, s * 0.012)], full ? 0.0095 : [0.024, 0.017], wood);
    k.rod([at(0.21, 0.35), at(0.27, 0.05)], [0.016, 0.0115], wood);
    k.rod([at(0.263, 0.08), at(0.279, 0.004)], [0.0145, 0.007], brass, { metal: true });
    if (!full) continue;
    k.rod([at(0.206, 0.372), at(0.217, 0.318)], 0.0205, brass, { metal: true });
    k.rod([at(0.046, top - 0.02, -0.043), at(0.046, top - 0.02, 0.043)], 0.008, brass, { metal: true });
    k.rod([at(0.02, 0.555), at(0.09, 0.565), at(0.163, 0.575)], 0.0032, brass, { metal: true }, { seg: [2, 1], sides: [5, 3] });
  }
  if (full) k.turn([[0, 0.548], [0.028, 0.548], [0.028, 0.56], [0, 0.56]], brass, { z: dz + 0.08, metal: true }, { seg: [18, 6] });
  // the head: a plate, a pillar and a fork that holds the tube
  const o = { z: dz + 0.08, metal: true };
  k.turn([[0, top - 0.045], [0.055, top - 0.045], [0.066, top - 0.03], [0.066, top - 0.008], [0.03, top], [0.02, top + 0.02], [0.018, top + 0.075], [0.032, top + 0.09], [0.022, top + 0.105], [0, top + 0.108]], brass, o, { seg: [28, 8] });
  const Y = top + 0.18;
  for (const s of [-1, 1]) k.rod([[0, top + 0.09, 0], [0, top + 0.1, s * 0.044], [0, top + 0.135, s * 0.058], [0, Y + 0.02, s * 0.056]], [0.01, 0.01, 0.009], brass, { ry: yaw, ...o }, { seg: [12, 3], sides: [8, 4] });
  if (full) for (const s of [-1, 1]) k.turn([[0, 0], [0.018, 0], [0.018, 0.012], [0, 0.014]], brass, { rx: s * FRONT, y: 0, z: s * 0.058, metal: true }, { seg: [16, 6] }).rotateY(yaw).translate(0, Y, dz + 0.08);
  // the tube is turned upright, then laid over
  const tube = (pts, colour, metal, opt) => k.turn(pts, colour, { rz: -(FRONT - tip), x: -0.055 * cos(tip), y: -0.055 * sin(tip), metal }, opt).rotateY(yaw).translate(0, Y, dz + 0.08), seg = [30, 10];
  tube([[0.047, -0.14], [0.047, 0.4]], hide, false, { seg });
  tube([[0.034, -0.158], [0.05, -0.158], [0.0515, -0.15], [0.0515, -0.125], [0.047, -0.12]], brass, true, { seg });
  tube([[0.047, 0.385], [0.052, 0.392], [0.052, 0.405], [0.055, 0.41], [0.058, 0.52], [0.061, 0.524], [0.061, 0.535], [0.052, 0.535], [0.052, 0.47]], brass, true, { seg });
  tube([[0.052, 0.5], [0, 0.506]], 0x2a3644, true, { seg: [24, 8] });
  tube([[0.03, -0.29], [0.036, -0.29], [0.037, -0.283], [0.037, -0.27], [0.034, -0.266], [0.034, -0.158]], brass, true, { seg: [26, 8] });
  tube([[0, -0.425], [0.015, -0.425], [0.026, -0.42], [0.028, -0.41], [0.026, -0.4], [0.02, -0.392], [0.024, -0.385], [0.024, -0.29]], brass, true, { seg: [24, 8] });
  if (full) { tube([[0.047, 0.02], [0.05, 0.022], [0.05, 0.05], [0.047, 0.052]], brass, true, { seg }); tube([[0.047, -0.05], [0.05, -0.048], [0.05, -0.022], [0.047, -0.02]], brass, true, { seg }); }
  return k.done();
}

/** A tall case clock, stopped a little before or after ten. */
function clock(full, r) {
  const v = r(), when = 9.4 + r() * 1.3, swing = (r() - 0.5) * 0.12, k = maker(full), wood = mix(WALNUT, 0x4a3029, v), light = mix(wood, 0x86684c, 0.35), dark = mix(wood, SOOT, 0.55);
  // foot, plinth, waist and hood, each parted from the next by a moulding
  k.box(0.46, 0.07, 0.27, wood, { y: 0.035, foot: 0.4 }, 0.012); k.box(0.42, 0.3, 0.24, wood, { y: 0.215, foot: 0.3 }, 0.008);
  k.box(0.32, 0.72, 0.17, wood, { y: 0.77, z: -0.03 }, 0.006); k.box(0.42, 0.42, 0.225, wood, { y: 1.37, z: -0.005 }, 0.006);
  for (const [y, w, d, h] of [[0.375, 0.45, 0.255, 0.024], [0.398, 0.4, 0.225, 0.024], [1.112, 0.38, 0.215, 0.024], [1.142, 0.43, 0.245, 0.036]]) if (full || h > 0.03 || y === 0.375) k.box(w, h, d, y === 0.375 || h > 0.03 ? light : wood, { y, z: -0.005 }, 0.008);
  if (full) { k.box(0.32, 0.21, 0.014, light, { y: 0.215, z: 0.118 }, 0.006); k.box(0.27, 0.16, 0.012, wood, { y: 0.215, z: 0.125 }, 0.006); }
  // the door in the waist: a frame round a dark window, with the pendulum behind it
  const zf = 0.062;
  k.box(0.2, 0.56, 0.006, dark, { y: 0.77, z: zf - 0.007 }, 0.001);
  for (const s of [-1, 1]) { k.box(0.034, 0.6, 0.024, light, { x: s * 0.105, y: 0.77, z: zf }, 0.005); k.box(0.19, 0.036, 0.022, light, { y: 0.77 + s * 0.282, z: zf }, 0.005); }
  const px = sin(swing) * 0.34, py = 1.04 - cos(swing) * 0.34;
  k.rod([[0, 1.04, zf + 0.001], [px, py, zf + 0.001]], full ? 0.0035 : 0.005, BRASS, { metal: true }, { sides: [6, 3] });
  k.turn([[0.05, 0], [0.05, 0.005], [0.042, 0.009], [0, 0.011]], BRASS, { x: px, y: py, z: zf - 0.002, rx: FRONT, metal: true }, { seg: [28, 10], tol: 0.002 });
  // the hood: an arched top over the dial, a small pillar at each side
  const arch = (w, y0, rise, shoulder) => { const s = new Shape(), q = w / 2 - shoulder; s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, y0); s.lineTo(q, y0); s.absellipse(0, y0, q, rise, 0, PI, false); s.lineTo(-w / 2, y0); return s; };
  const slab = (s, depth, colour, o, b = 0.004) => k.add(new ExtrudeGeometry(s, { depth, curveSegments: full ? 16 : 6, bevelEnabled: full, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1 }), colour, o);
  slab(arch(0.45, 0.028, 0.105, 0.05), 0.225, wood, { y: 1.575, z: -0.118 }); slab(arch(0.47, 0.018, 0.1, 0.045), 0.02, light, { y: 1.575, z: 0.104 });
  slab(arch(0.27, 0.27, 0.095, 0.03), 0.006, light, { y: 1.24, z: 0.108 }, 0.003);
  const Y = 1.38, Z = 0.116;
  slab(arch(0.236, 0.232, 0.084, 0.03), 0.004, 0x6b532c, { y: 1.258, z: Z - 0.002, metal: true }, 0.001);
  k.turn(full ? [[0.104, 0.002], [0.104, 0.007], [0.07, 0.007], [0.07, 0.002]] : [[0.104, 0.006], [0.07, 0.006]], 0x9b978a, { y: Y, z: Z, rx: FRONT }, { seg: [44, 16], tol: 0.001, bevel: 0.001 });
  if (full) k.turn([[0.062, 0.002], [0.062, 0.005], [0, 0.006]], 0x7a5f32, { y: Y, z: Z, rx: FRONT, metal: true }, { seg: [32, 8] });
  for (let i = 0; i < 12; i++) if (full || i % 3 === 0) { const a = (i * TAU) / 12, big = i % 3 === 0; k.add(new BoxGeometry(big ? 0.009 : 0.005, big ? 0.026 : 0.02, 0.003), 0x1c1a1c, { y: 0 }).translate(0, 0.087, 0).rotateZ(-a).translate(0, Y, Z + 0.008); }
  for (const [a, l, w] of [[(when / 12) * TAU, 0.056, 0.011], [(when % 1) * TAU, 0.086, 0.007]]) k.add(new BoxGeometry(w, l, 0.003), 0x14141a, {}).translate(0, l / 2 - 0.008, 0).rotateZ(-a).translate(0, Y, Z + 0.012 + (l > 0.06 ? 0.003 : 0));
  if (full) k.turn([[0.009, 0], [0.008, 0.007], [0, 0.009]], BRASS, { y: Y, z: Z + 0.012, rx: FRONT, metal: true }, { seg: [12, 6] });
  // a moon in the arch above the dial
  const my = 1.522;
  k.turn([[0.044, 0], [0.043, 0.004], [0, 0.005]], 0x1e2f52, { y: my, z: Z, rx: FRONT }, { seg: [28, 10], tol: 0.006 });
  k.turn([[0.021, 0.003], [0.019, 0.009], [0, 0.011]], 0xb3a88a, { x: 0.012, y: my + 0.006, z: Z, rx: FRONT }, { seg: [20, 8], tol: 0.007 });
  if (full) for (const [x, y] of [[-0.024, 0.014], [-0.018, -0.014], [-0.032, -0.002]]) k.add(sphere(0.0022, 5, 3), 0xb3a88a, { x, y: my + y, z: Z + 0.005 });
  for (const s of [-1, 1]) {
    k.turn(full ? [[0.016, 0], [0.016, 0.02], [0.011, 0.028], [0.0125, 0.15], [0.0105, 0.33], [0.016, 0.34], [0.016, 0.36]] : [[0.013, 0], [0.011, 0.36]], light, { x: s * 0.19, y: 1.18, z: 0.113 }, { seg: [12, 5] });
    k.turn([[0.012, 0], [0.012, 0.018], [0.006, 0.024], [0.018, 0.045], [0.016, 0.056], [0.005, 0.066], [0, 0.085]], BRASS, { x: s * 0.198, y: 1.6, metal: true }, { seg: [14, 5], tol: 0.007 });
  }
  if (full) { k.turn([[0.007, 0], [0.007, 0.006], [0, 0.009]], BRASS, { x: 0.105, y: 0.8, z: zf + 0.011, rx: FRONT, metal: true }, { seg: [12, 6] }); k.box(0.012, 0.03, 0.004, OLD_BRASS, { x: 0.105, y: 0.775, z: zf + 0.013, metal: true }, 0.001); }
  k.turn([[0.014, 0], [0.014, 0.012], [0.007, 0.018], [0.019, 0.04], [0.017, 0.05], [0.005, 0.058], [0, 0.07]], BRASS, { y: 1.68, metal: true }, { seg: [14, 5], tol: 0.007 });
  return k.done();
}

/** A stand full of rolled sea charts, with an umbrella and a stick put in among them. */
function charts(full, r) {
  const v = r(), spin = r(), tilt = r(), k = maker(full), skin = mix(0x4a2a20, 0x2f3a38, v), H = 0.52, R = 0.15;
  wear(k.turn([[0.128, 0], [0.142, 0.006], [0.142, 0.03], [0.134, 0.04], [0.146, 0.3], [R, H], [R - 0.012, H], [R - 0.014, H - 0.12]], skin, { foot: 0.4 }, { seg: [36, 15], tol: 0.006 }), 0.2);
  k.turn([[R - 0.013, H - 0.09], [0, H - 0.09]], SOOT, {}, { seg: [16, 8] });
  for (const [y, q] of [[0.018, 0.142], [H - 0.07, 0.149], [H - 0.006, R]]) k.strap(q, y, 0.013, OLD_BRASS, {}, [36, 15]);
  if (full) for (let i = 0; i < 12; i++) k.add(sphere(0.0055, 6, 4), BRASS, { x: sin((i * TAU) / 12) * 0.147, y: H - 0.1, z: cos((i * TAU) / 12) * 0.147, metal: true });
  /** A rolled sheet: a paper wall, the dark inside, and the end of the sheet curling in. Leans by (rx, rz). */
  const roll = (q, len, colour, o, tie) => {
    wear(k.turn([[q * 0.96, 0], [q, 0.01], [q, len], [q - 0.004, len], [q - 0.005, len - 0.05]], colour, { ...o, foot: 0.2 }, { seg: [16, 7], tol: 0.0045, bevel: 0.0015, ...(tie && { bands: [[tie, tie + 0.014, 0x5a231f]] }) }), 0.15, 14);
    const lay = (g) => { g.rotateX(o.rx || 0); g.rotateZ(o.rz || 0); g.translate(o.x || 0, o.y || 0, o.z || 0); return g; };
    k.add(lay(lathe([[q - 0.004, len - 0.03], [0, len - 0.03]], full ? 14 : 7)), mix(colour, SOOT, 0.72));
    if (full) k.add(lay(lathe([[q * 0.56, len - 0.032], [q * 0.56, len - 0.006], [q * 0.44, len - 0.006], [q * 0.44, len - 0.032]], 14)), mix(colour, SOOT, 0.12));
  };
  const y = 0.34, P = [PAPER, 0x857a62, 0x9c8e74, 0x6f7a7c];
  roll(0.032, 0.56, P[0], { x: -0.055, y, z: 0.03, rx: 0.1, rz: 0.1 + tilt * 0.08 }, 0.42);
  roll(0.026, 0.5, P[3], { x: 0.02, y, z: 0.055, rx: 0.16, rz: -0.05 }, 0.33);
  roll(0.036, 0.64, P[2], { x: -0.01, y, z: -0.045, rx: -0.05, rz: 0.06 }, 0.5);
  roll(0.028, 0.44, P[1], { x: 0.078, y, z: 0.03, rx: 0.05, rz: -0.16 - tilt * 0.08 }, 0.3);
  if (full) roll(0.022, 0.4, P[0], { x: -0.095, y, z: -0.03, rx: -0.04, rz: 0.16 }, 0);
  // a tightly furled umbrella with a cane crook
  const lean = (g) => g.rotateZ(-0.13 - spin * 0.05).translate(0.052, 0.3, -0.055), navy = 0x1c2434;
  lean(k.turn([[0.03, 0], [0.033, 0.2], [0.024, 0.38], [0.012, 0.47], [0.007, 0.475]], navy, {}, { seg: [24, 6], flute: full ? (a) => 1 + 0.12 * cos(a * 6) : null }));
  lean(k.rod([[0, 0.46, 0], [0, 0.6, 0], [0, 0.645, 0], [0.022, 0.682, 0], [0.055, 0.68, 0], [0.072, 0.645, 0], [0.071, 0.62, 0]], 0.0095, 0x7a5230, {}, { seg: [22, 9], sides: [8, 4] }));
  if (full) { lean(k.turn([[0.0275, 0.33], [0.0285, 0.34], [0.0265, 0.352]], 0x10141e, {}, { seg: [20, 6] })); lean(k.turn([[0.0105, 0.585], [0.0125, 0.59], [0.0125, 0.605], [0.0105, 0.61]], BRASS, { metal: true }, { seg: [12, 5] })); }
  // one long roll has been left on the floor, leaning on the stand
  roll(0.027, 0.66, P[1], { x: -0.255, y: 0.012, z: 0.06, rx: -0.06, rz: -0.2 }, 0.3);
  return k.done();
}

/** Three pieces of old luggage, stacked. */
function trunks(full, r) {
  const v = r(), t1 = (r() - 0.5) * 0.14, t2 = (r() - 0.5) * 0.3, side = r() < 0.5 ? -1 : 1, k = maker(full), canvas = mix(0x34403e, 0x2c3448, v), hide = mix(0x60463a, 0x524038, v), slat = 0x6a5644;
  // the trunk: canvas, wooden slats, brass on every corner
  const W = 0.86, H = 0.4, D = 0.46, B = 0.03;
  for (const x of [-1, 1]) for (const z of [-1, 1]) if (full) k.box(0.07, B, 0.07, slat, { x: x * 0.36, y: B / 2, z: z * 0.17 });
  if (!full) k.box(0.78, B, 0.4, 0x2c2018, { y: B / 2 });
  const mid = B + H * 0.68, body = { y: B + (H * 0.68) / 2, foot: 0.35 };
  wear(k.box(W, H * 0.68 - 0.003, D, canvas, body, 0.012), 0.18); wear(k.box(W, H * 0.32 - 0.003, D, canvas, { y: mid + H * 0.16 }, 0.012), 0.18);
  for (const x of [-0.27, 0, 0.27]) {
    if (full || x) k.box(0.05, 0.012, D + 0.02, slat, { x, y: B + H + 0.004 }, 0.004);
    k.box(0.05, H * 0.68 - 0.03, 0.014, slat, { x, y: B + H * 0.34, z: D / 2 + 0.004 }, 0.004);
    if (full || x) k.box(0.05, H * 0.32 - 0.02, 0.014, slat, { x, y: mid + H * 0.16, z: D / 2 + 0.004 }, 0.004);
    if (full) for (const y of [B + 0.03, mid - 0.03, mid + 0.03, B + H - 0.03]) k.add(sphere(0.0065, 6, 4), BRASS, { x, y, z: D / 2 + 0.011, metal: true });
  }
  for (const y of [B + 0.013, mid - 0.013, mid + 0.013, B + H - 0.013]) if (full) k.box(W + 0.006, 0.02, 0.012, OLD_BRASS, { y, z: D / 2 + 0.001, metal: true }, 0.003);
  if (!full) for (const y of [B + 0.01, mid, B + H - 0.01]) k.box(W + 0.004, y === mid ? 0.036 : 0.022, 0.014, OLD_BRASS, { y, z: D / 2, metal: true });
  for (const x of [-1, 1]) for (const y of [B + 0.032, B + H - 0.032]) for (const z of full ? [-1, 1] : [1]) k.box(...(full ? [0.072, 0.07, 0.072] : [0.062, 0.062, 0.071]), BRASS, { x: x * (W / 2 - 0.031), y, z: z * (D / 2 - 0.031), metal: true }, 0.014);
  k.box(0.075, 0.085, 0.014, BRASS, { y: mid - 0.004, z: D / 2 + 0.013, metal: true }, 0.004);
  if (full) {
    k.turn([[0.014, 0], [0.013, 0.004], [0, 0.005]], OLD_BRASS, { y: mid - 0.02, z: D / 2 + 0.02, rx: FRONT, metal: true }, { seg: [14, 6] });
    for (const x of [-1, 1]) {
      k.box(0.036, 0.06, 0.012, BRASS, { x: x * 0.2, y: mid, z: D / 2 + 0.006, metal: true }, 0.004);
      k.rod([[x * (W / 2 + 0.002), mid - 0.07, -0.08], [x * (W / 2 + 0.022), mid - 0.085, -0.05], [x * (W / 2 + 0.026), mid - 0.09, 0], [x * (W / 2 + 0.022), mid - 0.085, 0.05], [x * (W / 2 + 0.002), mid - 0.07, 0.08]], 0.009, 0x3f2618, {}, { sides: [8, 4] });
    }
  }
  // a suitcase laid on it a little askew: seams, two straps, a handle on the near side, faded labels
  const y1 = B + H + 0.011, w = 0.64, h = 0.18, d = 0.4, put = (g) => g.rotateY(t1).translate(side * -0.05, y1, 0);
  wear(put(k.box(w, h * 0.6, d, hide, { y: h * 0.3, foot: 0.25 }, 0.022)), 0.25); wear(put(k.box(w, h * 0.4 - 0.002, d, hide, { y: h * 0.8 }, 0.022)), 0.25);
  for (const x of [-0.19, 0.19]) {
    put(k.box(0.034, h + 0.008, d + 0.01, mix(hide, SOOT, 0.55), { x, y: h / 2 }, 0.004));
    if (full) { put(k.box(0.046, 0.034, 0.008, BRASS, { x, y: h * 0.55, z: d / 2 + 0.007, metal: true }, 0.003)); put(k.box(0.026, 0.018, 0.01, mix(hide, SOOT, 0.55), { x, y: h * 0.55, z: d / 2 + 0.0085 }, 0.002)); }
  }
  put(k.rod([[-0.065, h * 0.6, d / 2], [-0.05, h * 0.62, d / 2 + 0.026], [0.05, h * 0.62, d / 2 + 0.026], [0.065, h * 0.6, d / 2]], 0.0085, mix(hide, SOOT, 0.5), {}, { sides: [8, 4], seg: [14, 3] }));
  if (!full) { put(k.box(w + 0.002, 0.006, d + 0.002, mix(hide, SOOT, 0.7), { y: h * 0.6 })); for (const x of [-1, 1]) k.box(0.036, 0.06, 0.012, BRASS, { x: x * 0.2, y: mid, z: D / 2 + 0.006, metal: true }); }
  const label = (x, y, edge, colour) => { const g = raw(edge.flatMap(([a, b]) => [a, b, 0]), edge.flatMap(() => [0, 0, 1]), edge.slice(2).flatMap((_, i) => [0, i + 1, i + 2])); put(k.add(g, colour, { x, y, z: d / 2 + 0.002 })); };
  label(0.265, 0.062, blob(full ? 18 : 8, () => 0.034), 0x8a7a55); label(-0.262, 0.055, [[-0.042, -0.026], [0.038, -0.032], [0.042, 0.02], [-0.038, 0.026]], 0x5f7480);
  if (full) { const g = raw(blob(14, () => 0.022).flatMap(([a, b]) => [a, b, 0]), blob(14, () => 0).flatMap(() => [0, 0, 1]), Array.from({ length: 12 }, (_, i) => [0, i + 1, i + 2]).flat()); put(k.add(g, 0x7a3a2c, { x: 0.265, y: 0.062, z: d / 2 + 0.0035 })); }
  // and a round hat box with a ribbon
  const R = 0.15, y2 = y1 + h + 0.004, o = { x: side * 0.09, y: y2, z: -0.01, ry: t2 }, card = mix(0x55606c, 0x6a5a62, v), silk = 0x8b7a5a;
  k.turn([[R - 0.003, 0], [R - 0.003, 0.12], [R + 0.004, 0.121], [R + 0.004, 0.158], [R - 0.004, 0.165], [0, 0.166]], card, { ...o, foot: 0.2 }, { seg: [40, 14] });
  k.box(0.03, 0.0045, (R + 0.004) * 2, silk, { ...o, y: y2 + 0.167 }, 0.001);
  if (full) { for (const s of [-1, 1]) { const a = t2 + (s < 0 ? PI : 0); k.box(0.03, 0.162, 0.004, silk, { x: o.x + sin(a) * (R + 0.003), y: y2 + 0.085, z: o.z + cos(a) * (R + 0.003), ry: a }, 0.001); }
    for (const s of [-1, 1]) k.rod([[0, 0, 0], [s * 0.03, 0.02, 0.008], [s * 0.058, 0.014, 0.004], [s * 0.034, 0.004, -0.004], [0, 0.002, 0]], 0.0045, silk, { x: o.x, y: y2 + 0.172, z: o.z, ry: t2 }, { seg: [14, 4], sides: [6, 3] });
    k.add(sphere(0.01, 8, 6), silk, { x: o.x, y: y2 + 0.177, z: o.z }); }
  return k.done();
}

/** An obelisk of dark granite with a gilded tip, and reliefs up its front: a sun, water, a lotus, a beetle. */
function obelisk(full, r) {
  const v = r(), chip = r(), k = maker(full), stone = mix(0x6a4d45, 0x54545c, v), pale = mix(stone, 0xb09a80, 0.3), gilt = 0x8a6c38;
  wear(k.box(0.44, 0.08, 0.44, stone, { y: 0.04, foot: 0.3 }, 0.01), 0.3, 14); wear(k.box(0.37, 0.07, 0.37, stone, { y: 0.115 }, 0.01), 0.3, 14);
  wear(k.add(taper(full ? bevelled(0.3, 0.2, 0.3, 0.008) : new BoxGeometry(0.3, 0.2, 0.3), 0.92), stone, { y: 0.25, foot: 0.25 }), 0.3, 14);
  k.box(0.31, 0.03, 0.31, pale, { y: 0.364 }, 0.01);
  // the shaft is cut in rings so the patches in the stone have points to live on
  const Y0 = 0.379, H = 0.94, w0 = 0.115, w1 = 0.078, c = full ? 0.006 : 0, rows = full ? 14 : 3, half = (y) => MathUtils.lerp(w0, w1, (y - Y0) / H);
  const pos = [], nor = [], ix = [];
  for (let s = 0; s < 4; s++) for (let i = 0; i <= rows; i++) {
    const y = Y0 + (H * i) / rows, q = half(y), a = (s * PI) / 2;
    // each face runs over its bevels; their outer points lean halfway to the next face
    for (const [x, lean] of full ? [[-q + c / 2, -0.7], [-q + c, 0], [0, 0], [q - c, 0], [q - c / 2, 0.7]] : [[-q, 0], [q, 0]]) {
      const z = lean ? q - c / 2 : q, nx = lean, nz = 1; pos.push(x * cos(a) + z * sin(a), y, z * cos(a) - x * sin(a));
      const l = hypot(nx, nz, 0.04); nor.push((nx * cos(a) + nz * sin(a)) / l, 0.04 / l, (nz * cos(a) - nx * sin(a)) / l);
    }
  }
  const N = full ? 5 : 2;
  for (let s = 0; s < 4; s++) for (let i = 0; i < rows; i++) for (let j = 0; j < N - 1; j++) { const p = (s * (rows + 1) + i) * N + j; ix.push(p, p + 1, p + N + 1, p, p + N + 1, p + N); }
  wear(k.add(raw(pos, nor, ix), stone, { foot: 0.25 }), 0.3, 14);
  // the tip: a small pyramid of brass, in flat faces
  const T = Y0 + H, tip = lathe([[(w1 + 0.004) * 1.41421, 0], [(w1 + 0.004) * 1.41421, 0.012], [(w1 + 0.004) * 1.41421, 0.012], [0, 0.165]], 4, PI / 4).toNonIndexed();
  tip.computeVertexNormals(); k.add(tip, 0x6a4e26, { y: T - 0.002, metal: true });
  // reliefs: thin shapes laid against the leaning front, each a little prouder than the stone
  const relief = (y, edge, colour = gilt, up = 0.004, x = 0) => {
    const lean = Math.atan((w0 - w1) / H), g = new ExtrudeGeometry(new Shape(edge.map(([a, b]) => new Vector2(a, b))), { depth: up, bevelEnabled: false });
    g.rotateX(-lean); k.add(g, colour, { x, y, z: half(y) - (full ? 0.0005 : 0.0015) });
  };
  const flat = (y, edge, colour = gilt, x = 0, up = 0.004) => { if (full) return relief(y, edge, colour, up, x); const at = half(y) + up - 0.001; k.add(raw(edge.flatMap(([a, b]) => [a, b, -b * 0.04]), edge.flatMap(() => [0, 0, 1]), edge.slice(2).flatMap((_, i) => [0, i + 1, i + 2])), colour, { x, y, z: at }); };
  flat(1.215, blob(full ? 24 : 10, () => 0.032));                                            // the sun
  flat(1.215, blob(full ? 20 : 8, () => 0.021), 0x7a3c26, 0, 0.0065);
  const wing = (s) => { const e = [[0.036, 0.012], [0.066, 0.02], [0.064, 0.006], [0.056, -0.006], [0.036, -0.01]].map(([x, y]) => [x * s, y]); return s < 0 ? e : e.reverse(); };
  for (const s of [-1, 1]) flat(1.215, wing(s));
  for (let i = 0; i < (full ? 3 : 2); i++) {                                                  // water
    const y = 1.12 - i * 0.026, n = full ? 6 : 3, up = [], dn = [];
    for (let j = 0; j <= n * 2; j++) { const x = -0.06 + (0.12 * j) / (n * 2), q = j % 2 ? 0.004 : -0.004; dn.push([x, q - 0.0045]); up.unshift([x, q + 0.0045]); }
    if (full) relief(y, [...dn, ...up], 0x3a5a66); else flat(y - 0.012 * i, [[-0.06, -0.006], [0.06, -0.006], [0.06, 0.006], [-0.06, 0.006]], 0x3a5a66);
  }
  const petal = (a, l, w) => [[0, 0], [w, l * 0.5], [0, l], [-w, l * 0.5]].map(([x, y]) => [x * cos(a) + y * sin(a), y * cos(a) - x * sin(a)]);
  for (const a of full ? [-1.05, -0.53, 0, 0.53, 1.05] : [-0.85, 0, 0.85]) flat(0.935, petal(a, 0.078, full ? 0.012 : 0.018));  // a lotus on its stem
  flat(0.935, [[-0.004, -0.085], [0.004, -0.085], [0.004, 0.005], [-0.004, 0.005]], 0x4a6248);
  if (full) for (const s of [-1, 1]) relief(0.87, petal(s * 0.9, 0.06, 0.01), 0x4a6248);
  flat(0.735, blob(full ? 20 : 8, (a) => 0.036 + 0.01 * abs(sin(a))), 0x3a5a66);              // a beetle
  if (full) {
    relief(0.735, [[-0.0015, -0.044], [0.0015, -0.044], [0.0015, 0.016], [-0.0015, 0.016]], gilt, 0.0055); relief(0.752, [[-0.034, -0.0015], [0.034, -0.0015], [0.034, 0.0015], [-0.034, 0.0015]], gilt, 0.0055);
    relief(0.785, blob(12, () => 0.016), 0x3a5a66, 0.0045);
  }
  for (const s of [-1, 1]) for (const [y, a] of [[0.755, 0.6], [0.735, 1.6], [0.715, 2.5]]) flat(y, petal(s * a, 0.066, 0.004), gilt, 0, 0.003);
  for (const y of full ? [0.64, 0.625, 1.02, 1.29] : [0.632, 1.02, 1.29]) flat(y, [[-half(y) + 0.012, -0.004], [half(y) - 0.012, -0.004], [half(y) - 0.012, 0.004], [-half(y) + 0.012, 0.004]]);
  for (let i = 0; i < 3; i++) flat(0.52, petal(0, 0.09, 0.014), i === 1 ? gilt : 0x3a5a66, (i - 1) * 0.05);  // reeds along the foot
  // a flake that came off the foot long ago
  if (full) k.add(sphere(0.02, 5, 4).scale(1.3, 0.35, 0.9), stone, { x: 0.17 - chip * 0.3, y: 0.087, z: 0.196, ry: chip * 3 });
  return k.done();
}

/** The jointed wooden figure every painter owns, on a fluted column, holding up a brush. */
function mannequin(full, r) {
  const v = r(), turnBy = (r() - 0.5) * 0.7, nod = (r() - 0.5) * 0.35, k = maker(full), stone = mix(0x5d6068, 0x6b645c, v), wood = mix(0x927659, 0x866a52, v), joint = mix(wood, 0x3a2415, 0.45);
  // the column
  k.box(0.36, 0.055, 0.36, stone, { y: 0.0275, foot: 0.3 }, 0.008);
  k.turn([[0.165, 0.055], [0.172, 0.07], [0.165, 0.088], [0.145, 0.095], [0.143, 0.104], [0.152, 0.115], [0.148, 0.128], [0.134, 0.134]], stone, {}, { seg: [28, 10], tol: 0.008 });
  const flutes = (a) => 1.01 - 0.085 * abs(sin(a * 8)) ** 0.8;
  k.turn(full ? [[0.133, 0.13], [0.131, 0.42], [0.119, 0.74]] : [[0.133, 0.13], [0.119, 0.74]], full ? stone : mix(stone, SOOT, 0.12), { foot: 0.3 }, { seg: [80, 24], tol: 0.01, bevel: 0, flute: full ? flutes : (a) => 0.985 });
  k.turn([[0.12, 0.735], [0.128, 0.742], [0.12, 0.752], [0.125, 0.762], [0.158, 0.79], [0.162, 0.8]], stone, {}, { seg: [28, 10], tol: 0.012 });
  k.box(0.35, 0.045, 0.35, stone, { y: 0.822 }, 0.008);
  // the figure, on its own small round foot, held up by a rod
  const Y = 0.844, set = (g) => g.rotateY(turnBy).translate(0, Y, 0), S = 1.08;
  set(k.turn([[0.1, 0], [0.1, 0.014], [0.092, 0.022], [0, 0.022]], joint, {}, { seg: [36, 12] }));
  set(k.rod([[0, 0.02, -0.045], [0, 0.24, -0.045], [0, 0.29, -0.02]], 0.004, 0x5c5f64, { metal: true }, { seg: [10, 2], sides: [6, 3] }));
  const at = ([x, y, z]) => [x * S, 0.022 + y * S, z * S];
  const part = (g, colour, p, o = {}) => { const [x, y, z] = at(p); return set(k.add(g.scale(S, S, S), colour, { ...o, x, y, z })); };
  // limbs swell in the middle, as they come off the lathe, and leave the ball of each joint showing
  const limb = (a, b, w0, w1, colour = wood) => { const gap = 0.05, m = (t) => [0, 1, 2].map((i) => at(a)[i] + (at(b)[i] - at(a)[i]) * t); set(k.rod(full ? [m(gap), m(1 - gap)] : [m(0), m(1)], full ? [w0 * 0.62, w0 * 0.97, w0 * 1.03, (w0 + w1) / 2, w1 * 1.02, w1 * 0.95, w1 * 0.65] : [w0, w1], colour, {}, { seg: [6, 1], sides: [10, 5] })); };
  const knob = (p, q) => { if (full) part(sphere(q, 8, 6), joint, p); };
  part(ball(0.036, full, 1.15, 0.95, 0.8), wood, [0, 0.29, 0], { rz: -0.1 });
  knob([0.002, 0.335, 0], 0.022); knob([0.004, 0.45, 0.002], 0.015);
  part(taper(full ? sphere(0.05, 18, 12).scale(1, 1.05, 0.62) : sphere(0.05, 7, 4).scale(1, 1.05, 0.62), 1.15), wood, [0.004, 0.392, 0], { rz: 0.08 });
  if (!full) limb([0.002, 0.3, 0], [0.004, 0.47, 0.002], 0.015, 0.012, joint);
  part(full ? sphere(0.036, 16, 12).scale(0.86, 1.22, 0.95) : sphere(0.036, 7, 5).scale(0.86, 1.22, 0.95), wood, [0.008, 0.502, 0.004], { rx: -0.1, rz: -nod, ry: nod });
  // she stands on one leg, the other set out to the side
  const J = { hipR: [0.03, 0.272, 0], kneeR: [0.034, 0.152, 0.006], footR: [0.032, 0.032, -0.006], hipL: [-0.03, 0.268, 0], kneeL: [-0.05, 0.155, 0.032], footL: [-0.062, 0.034, 0.004], shR: [0.064, 0.432, 0], elR: [0.128, 0.462, 0.028], haR: [0.142, 0.555, 0.05], shL: [-0.058, 0.424, 0], elL: [-0.112, 0.348, -0.018], haL: [-0.05, 0.302, 0.03] };
  limb(J.hipR, J.kneeR, 0.021, 0.0155); limb(J.kneeR, J.footR, 0.0165, 0.0105); limb(J.hipL, J.kneeL, 0.021, 0.0155); limb(J.kneeL, J.footL, 0.0165, 0.0105);
  limb(J.shR, J.elR, 0.0145, 0.0115); limb(J.elR, J.haR, 0.0125, 0.0085); limb(J.shL, J.elL, 0.0145, 0.0115); limb(J.elL, J.haL, 0.0125, 0.0085);
  for (const [p, q] of [['hipR', 0.019], ['hipL', 0.019], ['kneeR', 0.0155], ['kneeL', 0.0155], ['shR', 0.0165], ['shL', 0.0165], ['elR', 0.0125], ['elL', 0.0125], ['footR', 0.0115], ['footL', 0.0115], ['haR', 0.0095], ['haL', 0.0095]]) knob(J[p], q);
  for (const [p, ry] of [[[0.034, 0.012, 0.018], 0.12], [[-0.07, 0.012, 0.03], -0.35]]) part(full ? sphere(0.03, 12, 8).scale(0.58, 0.42, 1.15) : new BoxGeometry(0.028, 0.022, 0.06), wood, p, { ry });
  part(ball(0.017, full, 0.7, 1.25, 0.6), wood, [0.145, 0.576, 0.055], { rz: -0.1 }); part(ball(0.016, full, 1.2, 0.7, 0.8), wood, [-0.04, 0.297, 0.036]);
  // the brush
  const b0 = [0.085, 0.535, 0.075], b1 = [0.215, 0.622, 0.055], on = (t) => at(b0.map((q, i) => q + (b1[i] - q) * t));
  set(k.rod([on(0), on(0.72)], [0.0022, 0.0045], 0x5a2320, {}, { sides: [6, 3] })); set(k.rod([on(0.72), on(0.86)], 0.0052, BRASS, { metal: true }, { sides: [8, 3] })); set(k.rod([on(0.86), on(1.02)], [0.0058, 0.001], 0x2c4a72, {}, { sides: [8, 3] }));
  return k.done();
}

/** An iron quay bollard with a mooring rope coiled at its foot, and a ship's lantern that is out. */
function mooring(full, r) {
  const v = r(), turnBy = r(), side = r() < 0.5 ? -1 : 1, k = maker(full), iron = mix(0x2e3238, 0x3c2f2a, v), rope = mix(0x857560, 0x736852, v), dark = mix(rope, 0x2a2018, 0.55), X = -0.14 * side, L = 0.27 * side;
  wear(k.turn([[0.17, 0], [0.17, 0.018], [0.14, 0.03], [0.105, 0.05], [0.09, 0.09], [0.083, 0.26], [0.09, 0.32], [0.128, 0.352], [0.142, 0.38], [0.134, 0.408], [0.095, 0.43], [0, 0.442]], iron, { x: X }, { seg: [32, 10], tol: 0.012 }), 0.35, 14);
  if (full) for (let i = 0; i < 6; i++) k.turn([[0.014, 0], [0.012, 0.007], [0, 0.009]], iron, { x: X + sin(i * TAU / 6 + 0.4) * 0.152, y: 0.023, z: cos(i * TAU / 6 + 0.4) * 0.152 }, { seg: [6, 4] });
  // the coil: rounds laid on one another, twisted from three strands. In the light copy it is a turned
  // shape with the same bulges, since nobody can follow a strand from there.
  const q = 0.0165, Y = 0.031, R = (t) => 0.221 - 0.007 * t, end = [[X + side * 0.47, q, 0.17], [X + side * 0.36, q, 0.215], [X + side * 0.22, q, 0.232], ...(full ? [] : [[X + side * 0.05, q, 0.23]])];
  if (full) {
    // one long line: in from the floor, up round the coil, then across to two turns on the neck
    const pts = [...end], n = 88;
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * 7, a = side * (0.35 - t * TAU), up = MathUtils.smoothstep(t, 4.55, 5.1), d = R(min(t, 4.6)) * (1 - up) + 0.102 * up;
      pts.push([X + sin(a) * d, q + Y * MathUtils.smoothstep(t, 0, 1) * min(t, 4.6) * (1 - up) + up * (0.13 + Y * 1.03 * (t - 4)), cos(a) * d]);
    }
    k.paint(k.rod(pts, q, rope, {}, { seg: [250, 0], sides: [7, 0] }), (i) => (cos(((TAU * (i % 8)) / 7) * 3 - Math.floor(i / 8) * 1.05) < -0.45 ? dark : undefined));
  } else {
    const bumps = [[0.236, 0]]; for (let i = 0; i < 5; i++) bumps.push([R(i) + q, Y * i + 0.02], [R(i) + 0.006, Y * (i + 1)]);
    bumps.push([0.16, Y * 5]);
    const ring = (i) => Math.floor(i / 15);
    k.paint(k.turn(bumps, mix(rope, dark, 0.3), { x: X }, { seg: [0, 14], tol: 0 }), (i) => (ring(i) % 2 ? undefined : mix(rope, dark, 0.75)));
    k.turn([[0.113, 0.205], [0.117, 0.262], [0.085, 0.275]], mix(rope, dark, 0.4), { x: X }, { seg: [0, 9], tol: 0.001 });
    k.rod(end, q, mix(rope, dark, 0.35), {}, { seg: [0, 4], sides: [0, 3] });
  }
  // the lantern: a pan, a cage of bars round dark glass, a cowl and a carrying loop
  const o = { x: L, metal: true }, seg = [28, 8], tin = OLD_BRASS;
  k.turn([[0.088, 0], [0.09, 0.012], [0.084, 0.05], [0.09, 0.056], [0.09, 0.066], [0.06, 0.07]], tin, o, { seg, tol: 0.008 });
  k.turn([[0.058, 0.064], [0.064, 0.1], [0.064, 0.17], [0.054, 0.215]], 0x2a3a42, o, { seg: [28, 10] });
  k.turn([[0.05, 0.206], [0.085, 0.206], [0.088, 0.212], [0.085, 0.222], [0.055, 0.25], [0.045, 0.256], [0.045, 0.276], [0.058, 0.28], [0.056, 0.29], [0.03, 0.306], [0, 0.31]], tin, o, { seg, tol: 0.009 });
  const bars = full ? 6 : 4;
  for (let i = 0; i < bars; i++) { const a = (i * TAU) / bars + 0.5, s = [L + sin(a) * 0.077, cos(a) * 0.077]; k.rod([[s[0], 0.06, s[1]], [s[0], 0.21, s[1]]], full ? 0.0038 : 0.005, tin, { metal: true }, { sides: [6, 3] }); }
  if (full) for (const y of [0.112, 0.16]) k.turn([[0.075, y - 0.003], [0.081, y - 0.003], [0.081, y + 0.003], [0.075, y + 0.003], [0.075, y - 0.003]], tin, o, { seg, bevel: 0 });
  const loop = Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * PI; return [cos(a) * 0.07, 0.262 + sin(a) * 0.125, sin(a) * 0.012]; });
  k.rod(loop, 0.0038, IRON, { x: L, ry: 0.3 * side + turnBy, metal: true }, { seg: [24, 6], sides: [6, 3] });
  if (full) k.rod([[-0.028, 0.387, 0.012], [0.028, 0.387, 0.012]], 0.0085, 0x4a2f1e, { x: L, ry: 0.3 * side + turnBy }, { sides: [10, 4] });
  return k.done();
}

/** Every piece by its name, with the room it takes: width, depth and height in metres. */
export const FLOOR = {
  amphora: { name: 'Amphora on a stand', w: 0.42, d: 0.44, h: 1.15, make: amphora },
  jar: { name: 'Blue and white jar on a stand', w: 0.38, d: 0.38, h: 1.36, make: jar },
  wheel: { name: 'Ship\'s wheel', w: 0.86, d: 0.38, h: 1.29, make: wheel },
  telescope: { name: 'Brass telescope on a tripod', w: 0.94, d: 0.57, h: 1.58, make: telescope },
  clock: { name: 'Tall case clock', w: 0.47, d: 0.28, h: 1.75, make: clock },
  charts: { name: 'Stand of rolled charts', w: 0.56, d: 0.32, h: 0.99, make: charts },
  trunks: { name: 'Stack of travel trunks', w: 0.94, d: 0.52, h: 0.83, make: trunks },
  obelisk: { name: 'Granite obelisk', w: 0.44, d: 0.44, h: 1.49, make: obelisk },
  mannequin: { name: 'Wooden figure on a column', w: 0.5, d: 0.36, h: 1.55, make: mannequin },
  mooring: { name: 'Bollard, rope and lantern', w: 0.8, d: 0.5, h: 0.45, make: mooring },
};
