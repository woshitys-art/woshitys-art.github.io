// The poses the live cats move between, as rigs: a spine, ribs, haunches, shoulders, neck, legs and
// head, each with a place in every pose. tools/sculpt-cats.mjs walks each cat's own mesh from pose
// to pose along these, so a point of her coat stays the same point whatever she does.
const lerp = (a, b, t) => a + (b - a) * t, mixed = (a, b, t) => a.map((v, i) => (Array.isArray(v) ? mixed(v, b[i], t) : lerp(v, b[i], t)));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// ---------- turning: matrices by rows, and the shortest way between two ----------
export const turn = (yaw = 0, pitch = 0, roll = 0) => { // the same order as Euler 'YXZ' in three
  const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch), e = Math.cos(roll), f = Math.sin(roll);
  return [a * e + b * d * f, -a * f + b * d * e, b * c, c * f, c * e, -d, -b * e + a * d * f, b * f + a * d * e, a * c];
};
export const times = (a, b) => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]));
export const flip = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
export const by = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[3] * p[0] + m[4] * p[1] + m[5] * p[2], m[6] * p[0] + m[7] * p[1] + m[8] * p[2]];
export const quat = (m) => {
  const t = m[0] + m[4] + m[8]; let q;
  if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(m[7] - m[5]) / s, (m[2] - m[6]) / s, (m[3] - m[1]) / s, s / 4]; }
  else if (m[0] > m[4] && m[0] > m[8]) { const s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2; q = [s / 4, (m[1] + m[3]) / s, (m[2] + m[6]) / s, (m[7] - m[5]) / s]; }
  else if (m[4] > m[8]) { const s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2; q = [(m[1] + m[3]) / s, s / 4, (m[5] + m[7]) / s, (m[2] - m[6]) / s]; }
  else { const s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2; q = [(m[2] + m[6]) / s, (m[5] + m[7]) / s, s / 4, (m[3] - m[1]) / s]; }
  return q;
};
const unquat = ([x, y, z, w]) => [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)];
const between = (a, b, t) => { let p = quat(a), q = quat(b); if (p.reduce((s, v, i) => s + v * q[i], 0) < 0) q = q.map((v) => -v); const r = mixed(p, q, t), l = Math.hypot(...r); return unquat(r.map((v) => v / l)); };

// ---------- the rigs ----------
// Everything faces +z. s: the side of whoever looks at her (+1: she is seen from +x).
// spine: rump, loin, back, chest with a radius each. Solids: middle, radii, turn. Legs: from the
// body to the toes, a radius each. [0] is the leg on -x, [1] the one on +x.
const I = turn();
const pair = (f) => [f(-1), f(1)];
const loaf = (s) => ({
  spine: [[0, .08, -.088, .068], [0, .086, -.045, .071], [0, .09, .005, .071], [0, .088, .052, .06]],
  rib: [[0, .07, -.018], [.088, .07, .118], I],
  haunch: pair((x) => [[x * .056, .05, -.064], [.044, .052, .062], I]),
  shoulder: pair((x) => [[x * .042, .074, .052], [.038, .06, .046], I]),
  neck: [[0, .112, .052, .056], [s * .01, .158, .078, .046]],
  fore: pair((x) => [[x * .042, .075, .055, .024], [x * .048, .034, .06, .021], [x * .034, .021, .098, .0175], [x * .02, .019, .1, .016], [x * .012, .02, .08, .013]]),
  hind: pair((x) => [[x * .054, .056, -.066, .03], [x * .066, .034, -.016, .022], [x * .068, .016, -.056, .0145], [x * .072, .014, -.02, .0135], [x * .07, .013, .002, .0135]]),
  head: [[s * .018, .196, .096], turn(s * .8, .04, 0)],
});
// curled up she touches herself, so there the two ends of her are kept `apart`
const curl = (s, face) => {
  const at = (deg, y, r) => { const a = deg * Math.PI / 180; return [-s * .08 * Math.cos(a), y, .096 * Math.sin(a), r]; };
  const near = [[s * .035, .05, -.085], [.05, .05, .066], turn(s * -.5)], far = [[s * .0, .06, -.095], [.05, .055, .06], turn(s * -.3)];
  const legNear = [[s * .03, .05, -.09, .03], [s * .08, .034, -.05, .022], [s * .09, .016, -.09, .014], [s * .112, .014, -.05, .013], [s * .118, .013, -.028, .014]];
  const legFar = [[s * .02, .05, -.09, .03], [s * .06, .03, -.05, .022], [s * .06, .016, -.08, .014], [s * .08, .014, -.05, .013], [s * .09, .013, -.03, .014]];
  const armNear = [[s * .045, .045, .1, .022], [s * .08, .028, .092, .019], [s * .11, .018, .06, .0145], [s * .122, .016, .03, .014], [s * .124, .015, .012, .0155]];
  const armFar = [[s * .03, .04, .088, .022], [s * .056, .028, .078, .019], [s * .085, .018, .05, .0145], [s * .095, .016, .02, .014], [s * .098, .015, .004, .0155]];
  const order = (n, f) => (s > 0 ? [f, n] : [n, f]);
  return {
    apart: 1,
    spine: [at(-92, .058, .06), at(-34, .066, .066), at(28, .066, .063), at(86, .056, .05)],
    rib: [[-s * .05, .062, .005], [.06, .064, .095], I],
    haunch: order(near, far),
    shoulder: order([[s * .03, .055, .1], [.036, .046, .04], I], [[-s * .01, .065, .1], [.036, .05, .04], I]),
    neck: [[s * .015, .064, .1, .045], [s * .066, .066, .078, .038]],
    fore: order(armNear, armFar), hind: order(legNear, legFar),
    head: [[s * .096, .068, .042], turn(s * face, .3, s * .12)],
  };
};
const bow = (s) => ({
  spine: [[0, .185, -.105, .054], [0, .163, -.05, .056], [0, .115, .015, .054], [0, .072, .07, .048]],
  rib: [[0, .104, .035], [.046, .05, .075], turn(0, .62)],
  haunch: pair((x) => [[x * .034, .158, -.106], [.032, .062, .05], I]),
  shoulder: pair((x) => [[x * .034, .076, .074], [.026, .04, .038], I]),
  neck: [[0, .09, .08, .046], [s * .004, .128, .118, .042]],
  fore: pair((x) => [[x * .036, .07, .075, .024], [x * .042, .034, .112, .0185], [x * .038, .018, .185, .014], [x * .037, .015, .212, .0145], [x * .037, .014, .224, .0155]]),
  hind: pair((x) => [[x * .036, .15, -.108, .036], [x * .041, .1, -.078, .026], [x * .04, .056, -.138, .0145], [x * .04, .018, -.122, .0125], [x * .04, .0135, -.1, .0145]]),
  head: [[s * .01, .152, .146], turn(s * .45, -.1, 0)],
});
// today's two poses, as near as the rig comes to the solids they were first sculpted from
const sit = () => ({
  spine: [[0, .085, -.062, .08], [0, .128, -.039, .072], [0, .172, -.017, .064], [0, .215, .006, .055]],
  rib: [[0, .19, .03], [.047, .064, .042], I],
  haunch: pair((x) => [[x * .047, .066, -.042], [.042, .066, .076], I]),
  shoulder: pair((x) => [[x * .032, .192, .008], [.026, .046, .036], I]),
  neck: [[0, .22, .008, .049], [0, .315, .03, .036]],
  fore: pair((x) => [[x * .03, .17, .035, .0225], [x * .028, .12, .044, .019], [x * .0245, .03, .06, .0128], [x * .0245, .013, .066, .0135], [x * .0245, .012, .084, .0135]]),
  hind: pair((x) => [[x * .047, .066, -.042, .03], [x * .058, .04, .02, .02], [x * .058, .012, .008, .013], [x * .058, .012, .03, .014], [x * .058, .012, .046, .014]]),
  head: [[0, .358, .043], I],
});
const lie = () => {      // sculpted facing -x, so put into this frame first: x here is z there, z here is -x there
  const p = ([x, y, z, r]) => (r === undefined ? [z, y, -x] : [z, y, -x, r]);
  return {
    spine: [[.17, .064, -.02, .068], [.107, .069, -.017, .066], [.043, .073, -.015, .065], [-.02, .078, -.012, .063]].map(p),
    rib: [p([-.02, .078, -.006]), [.06, .064, .064], I],
    haunch: [[p([.17, .06, -.04]), [.045, .055, .07], I], [p([.178, .07, .006]), [.068, .072, .08], I]],
    shoulder: [[p([-.05, .078, -.02]), [.035, .05, .05], I], [p([-.055, .078, .0]), [.056, .06, .058], I]],
    neck: [p([-.06, .095, .01, .044]), p([-.125, .125, .03, .036])],
    fore: [[[-.10, .04, .03, .021], [-.13, .028, .05, .018], [-.16, .015, .069, .0148], [-.168, .013, .075, .0145], [-.176, .012, .081, .014]].map(p),
      [[-.075, .05, .035, .023], [-.1, .018, .088, .016], [-.106, -.06, .1, .0128], [-.107, -.078, .104, .0142], [-.107, -.092, .106, .0145]].map(p)],
    hind: [[[.17, .05, -.04, .03], [.13, .03, -.03, .022], [.15, .02, -.03, .014], [.12, .016, -.02, .013], [.105, .016, -.018, .013]].map(p),
      [[.17, .05, .02, .03], [.13, .035, .04, .022], [.15, .016, .055, .02], [.108, .014, .067, .0165], [.085, .013, .074, .0135]].map(p)],
    head: [p([-.150, .146, .062]), times(turn(Math.PI / 2), turn(-.12, .20, .07))],
  };
};
/** A rig carried somewhere else: turned about the upright, then moved. */
function placed(rig, yaw, [x, y, z]) {
  const m = turn(yaw), go = (p) => { const q = by(m, p); return [q[0] + x, q[1] + y, q[2] + z, ...p.slice(3)]; }, solid = ([c, r, t]) => [go(c), r, times(m, t)];
  return { apart: rig.apart, spine: rig.spine.map(go), rib: solid(rig.rib), haunch: rig.haunch.map(solid), shoulder: rig.shoulder.map(solid), neck: rig.neck.map(go), fore: rig.fore.map((l) => l.map(go)), hind: rig.hind.map((l) => l.map(go)), head: [go(rig.head[0]), times(m, rig.head[1])] };
}
// where each cat does it. The sill is seen from -x; the shelf from +z, and she faces -x there
export const POSES = {
  sitting: { base: sit(), loaf: placed(loaf(-1), 0, [0, 0, -.01]), curl: placed(curl(-1, 1.2), 0, [.005, 0, -.01]), stretch: placed(bow(-1), 0, [0, 0, -.02]) },
  lying: (() => { const q = -Math.PI / 2, on = (r, x, z) => placed(r, q, [x, 0, z]);
    return { base: on(lie(), 0, 0), loaf: on(loaf(1), .06, -.015), curl: on(curl(1, 1.95), .05, -.05), stretch: on(bow(1), .04, -.01) }; })(),
};
export const tween = (a, b, t) => {
  const solid = (p, q) => [mixed(p[0], q[0], t), mixed(p[1], q[1], t), between(p[2], q[2], t)];
  return { apart: lerp(a.apart ?? 0, b.apart ?? 0, t), floor: lerp(a.floor ?? 0, b.floor ?? 0, t), spine: mixed(a.spine, b.spine, t), rib: solid(a.rib, b.rib), haunch: a.haunch.map((h, i) => solid(h, b.haunch[i])), shoulder: a.shoulder.map((h, i) => solid(h, b.shoulder[i])), neck: mixed(a.neck, b.neck, t), fore: mixed(a.fore, b.fore, t), hind: mixed(a.hind, b.hind, t), head: [mixed(a.head[0], b.head[0], t), between(a.head[1], b.head[1], t)] };
};

// ---------- the body as one soft solid ----------
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
function ell(x, y, z, [c, r, m]) {
  const X = x - c[0], Y = y - c[1], Z = z - c[2], a = m[0] * X + m[3] * Y + m[6] * Z, b = m[1] * X + m[4] * Y + m[7] * Z, d = m[2] * X + m[5] * Y + m[8] * Z;
  const k0 = Math.hypot(a / r[0], b / r[1], d / r[2]), k1 = Math.hypot(a / (r[0] * r[0]), b / (r[1] * r[1]), d / (r[2] * r[2]));
  return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1;
}
function cap(x, y, z, a, b) {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], X = x - a[0], Y = y - a[1], Z = z - a[2], h = Math.min(1, Math.max(0, (X * bx + Y * by + Z * bz) / (bx * bx + by * by + bz * bz || 1e-9)));
  return Math.hypot(X - bx * h, Y - by * h, Z - bz * h) - (a[3] + (b[3] - a[3]) * h);
}
const leg = (x, y, z, l) => { let d = cap(x, y, z, l[0], l[1]); for (let i = 1; i < 4; i++) d = smin(d, cap(x, y, z, l[i], l[i + 1]), .008); return d; };
/**
 * How far a point is from her, or from one piece of her: 'torso', 'fore' or 'hind' (that end, with its
 * legs), or a single leg. Where she lies against herself the pieces stay bodies that touch instead of
 * melting into one.
 */
export function solid(rig, head, piece = null) {
  const { spine: S, rib, haunch, shoulder, neck, fore, hind } = rig, F = piece !== 'hind', B = piece !== 'fore', limbs = piece !== 'torso', H = flip(rig.head[1]), hc = rig.head[0];
  const floor = (d, y) => -smin(-d, y - (rig.floor ?? 0), .003);
  const one = /^(fore|hind)([01])$/.exec(piece); if (one) return (x, y, z) => floor(leg(x, y, z, rig[one[1]][one[2]]), y);
  const off = (rig.apart ?? 0) * .06, f = F ? 0 : off, b = B ? 0 : off;           // how far the other end is held away
  return (x, y, z) => {
    let d = cap(x, y, z, S[1], S[2]);
    d = smin(d, cap(x, y, z, S[0], S[1]) + b, .004);
    d = smin(d, cap(x, y, z, S[2], S[3]) + f, .004);
    d = smin(d, ell(x, y, z, rib), .05);
    for (const s of shoulder) d = smin(d, ell(x, y, z, s) + f, .035);
    if (F) d = smin(d, cap(x, y, z, neck[0], neck[1]), .05);
    for (const s of haunch) d = smin(d, ell(x, y, z, s) + b, .04);
    if (F && limbs) for (const l of fore) d = smin(d, leg(x, y, z, l), .02);
    if (B && limbs) for (const l of hind) d = smin(d, leg(x, y, z, l), .015);
    if (F && limbs && head) d = smin(d, head(by(H, [x - hc[0], y - hc[1], z - hc[2]])), .022);
    return floor(d, y);
  };
}

// ---------- walking a mesh from one pose to the next ----------
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** The three bones the page itself turns: hips and chest along the spine, and the head. */
export function bones(rig) {
  const S = rig.spine, along = (a, b) => { const f = unit(sub(b, a)), x = unit(cross([0, 1, 0], f)), y = cross(f, x); return [x[0], y[0], f[0], x[1], y[1], f[1], x[2], y[2], f[2]]; };
  return [[S[0].slice(0, 3), along(S[0], S[1])], [S[3].slice(0, 3), along(S[2], S[3])], rig.head];
}
// every part of a rig that a point can hang on, and which end of her it belongs to
const parts = (r) => [
  ['cap', 'hind', r.spine[0], r.spine[1]], ['cap', null, r.spine[1], r.spine[2]], ['cap', 'fore', r.spine[2], r.spine[3]], ['cap', 'fore', r.neck[0], r.neck[1]],
  ['ell', null, r.rib], ...r.shoulder.map((s) => ['ell', 'fore', s]), ...r.haunch.map((s) => ['ell', 'hind', s]),
  ...['fore', 'hind'].flatMap((end) => r[end].flatMap((l, n) => [0, 1, 2, 3].map((i) => ['cap', end, l[i], l[i + 1], end + n]))),
];
const far = (part, p) => (part[0] === 'cap' ? cap(...p, part[2], part[3]) : ell(...p, part[2]));
function carry(a, b, p) {                       // where a point fixed to a part goes when the part moves
  if (a[0] === 'ell') { const [c, r, m] = a[2], [d, q, n] = b[2], l = by(flip(m), sub(p, c)); return by(n, l.map((v, i) => v * q[i] / r[i])).map((v, i) => v + d[i]); }
  const A = a[2], B = a[3], C = b[2], D = b[3], u = sub(B, A), v = sub(D, C), h = Math.min(1, Math.max(0, dot(sub(p, A), u) / (dot(u, u) || 1e-9)));
  const off = [0, 1, 2].map((i) => p[i] - A[i] - u[i] * h), grow = (C[3] + (D[3] - C[3]) * h) / (A[3] + (B[3] - A[3]) * h);
  // the shortest turn from one axis to the other
  const x = unit(u), y = unit(v), k = cross(x, y), c = dot(x, y), t = cross(k, off), w = dot(k, off) / (1 + c);
  return [0, 1, 2].map((i) => C[i] + v[i] * h + (off[i] * c + t[i] + k[i] * w) * grow);
}
/** What of each point belongs to the hips, the chest and the head: smooth over the coat, whole on the face. */
export function shares(P, T, rig, head) {
  const list = parts(rig), H = flip(rig.head[1]), near = neighbours(P, T);
  const face = P.map((p) => 1 - smooth(head(by(H, sub(p, rig.head[0]))), .004, .045));
  let hip = P.map((p) => { let f = 1, b = 1; list.forEach((q) => { if (!q[1]) return; const d = far(q, p); if (q[1] === 'fore') f = Math.min(f, d); else b = Math.min(b, d); }); return smooth(f - b, -.02, .02); });
  for (let k = 0; k < 60; k++) hip = hip.map((h, i) => lerp(h, near[i].reduce((s, j) => s + hip[j], 0) / near[i].length, .5));
  return P.map((p, i) => [hip[i] * (1 - face[i]), (1 - hip[i]) * (1 - face[i]), face[i]]);
}
export function neighbours(P, T) {
  const near = P.map(() => new Set());
  for (let i = 0; i < T.length; i += 3) for (let k = 0; k < 3; k++) { const a = T[i + k], b = T[i + (k + 1) % 3]; near[a].add(b); near[b].add(a); }
  return near.map((s) => [...s]);
}
/**
 * Which pieces each point is held to on the way, and how firmly: the waist to the torso, and with `legsApart`
 * each leg to itself, so that it can fold in under her. Without, legs stay part of the one skin.
 */
export function holds(P, T, rig, own, legsApart) {
  const names = ['fore0', 'fore1', 'hind0', 'hind1'], legs = names.map((n) => solid(rig, null, n)), torso = solid(rig, null, 'torso');
  const hip = own.map((w) => w[0] / (w[0] + w[1] || 1));
  return P.map((p, i) => {
    if (own[i][2] === 1) return null;
    const d = legs.map((f) => f(...p)), low = Math.min(...d), n = d.indexOf(low), l = legsApart && own[i][2] === 0 ? smooth(torso(...p) - low, .006, .018) : 0;
    const end = hip[i] > .5 ? 'hind' : 'fore', w = l > .5 ? 1 : smooth(Math.abs(hip[i] * 2 - 1), .3, .9);
    return { end, leg: l > .5 ? names[n] : null, by: [[names[n], l], [end, (1 - l) * w], ['torso', (1 - l) * (1 - w)]].filter((x) => x[1] > .001) };
  });
}
/** Follows a mesh from rig a to rig b in small steps, held to her surface and evened out as it goes. */
export function walk(P, T, a, b, head, own, hold, rest, steps = 60, ease = .16) {
  const near = neighbours(P, T), start = flip(a.head[1]), local = P.map((p) => by(start, sub(p, a.head[0])));
  const round = P.map(() => []); for (let i = 0; i < T.length; i += 3) for (let k = 0; k < 3; k++) round[T[i + k]].push([T[i + (k + 1) % 3], T[i + (k + 2) % 3]]);
  let X = P.map((p) => [...p]), was = a, fields = null;
  const gap = (i, x, y, z) => { let d = 0; for (const [n, w] of hold[i].by) d += w * fields[n](x, y, z); return d; };
  const slope = (i, [x, y, z]) => { const e = 4e-4; return unit([gap(i, x + e, y, z) - gap(i, x - e, y, z), gap(i, x, y + e, z) - gap(i, x, y - e, z), gap(i, x, y, z + e) - gap(i, x, y, z - e)]); };
  for (let s = 1; s <= steps; s++) {
    const now = s === steps ? b : tween(a, b, s / steps), A = parts(was), B = parts(now);
    fields = {}; for (const n of ['fore0', 'fore1', 'hind0', 'hind1', 'torso', 'fore', 'hind']) fields[n] = solid(now, head, n);
    X = X.map((p, i) => {
      const onHead = by(now.head[1], local[i]).map((v, k) => v + now.head[0][k]), h = hold[i]; if (!h) return onHead;
      const d = A.map((q) => (h.leg ? q[4] !== h.leg : q[1] && q[1] !== h.end) ? 9 : far(q, p)), low = Math.min(...d); let sum = 0; const to = [0, 0, 0];
      d.forEach((v, k) => { if (v - low > .03) return; const w = Math.exp((low - v) / .006), c = carry(A[k], B[k], p); sum += w; for (let j = 0; j < 3; j++) to[j] += c[j] * w; });
      return to.map((v, k) => lerp(v / sum, onHead[k], own[i][2]));
    });
    let bent = new Set();
    for (let again = 0; again < (s < steps ? 4 : 24); again++) {
      const next = new Set();
      X = X.map((p, i) => {
        if (!hold[i]) return p;
        const n = slope(i, p), g = [0, 0, 0];
        // where the coat has folded over, everything is pulled straight
        const over = round[i].some(([u, v]) => dot(cross(sub(X[u], p), sub(X[v], p)), n) < 0), folded = over || bent.has(i);
        if (over) { next.add(i); near[i].forEach((j) => next.add(j)); }
        for (const j of near[i]) { const e = sub(X[j], p), w = Math.hypot(...e) > rest[i] * 1.5 || folded ? 1 : ease; for (let k = 0; k < 3; k++) g[k] += e[k] * w; }
        const along = dot(g, n), q = p.map((v, k) => v + .5 * (g[k] - n[k] * along) / near[i].length), d = Math.max(-.006, Math.min(.006, gap(i, ...q)));
        return q.map((v, k) => v - n[k] * d);
      });
      bent = next;
    }
    was = now;
  }
  return { P: X, N: X.map((p, i) => hold[i] && slope(i, p)) };
}
/** Where a collar sits: the middle of the neck and how thick it is there, looking along `axis`. */
export function ring(rig, mid, axis) {
  const f = solid(rig, null, 'fore'), side = unit(cross(axis, Math.abs(axis[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), up = cross(axis, side); let r = 0;
  for (let again = 0; again < 3; again++) {
    const c = [0, 0, 0]; r = 0;
    for (let k = 0; k < 32; k++) { const a = k * Math.PI / 16, d = side.map((v, i) => v * Math.cos(a) + up[i] * Math.sin(a)); let t = 0; while (t < .075 && f(...mid.map((v, i) => v + d[i] * t)) < 0) t += .001; r += t / 32; d.forEach((v, i) => { c[i] += v * t / 32; }); }
    mid = mid.map((v, i) => v + c[i]);
  }
  return [mid, r];
}
