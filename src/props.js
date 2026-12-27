// The objects that give the rooms their character: the cat, and keepsakes from the places and
// events in the books. Each is a small group with one mesh per material. The pictures of them in
// the library (img/keep) are photographs of these same models, taken by tools/shoot-props.html.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CapsuleGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, Euler,
  DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedBufferGeometry, LatheGeometry, MathUtils, Matrix3, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NoBlending,
  PlaneGeometry, Quaternion, RepeatWrapping, SphereGeometry, SRGBColorSpace, Shape, TextureLoader, TorusGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3, Vector4,
} from 'three';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { mulberry, canvasTex, wood, steel, leather, plaque } from './textures.js';
import { indexed } from './lean.js';

const shared = {};
const once = (k, make) => (shared[k] ??= make());
const mats = {
  brass: () => new MeshStandardMaterial({ color: 0xb08a48, roughness: 0.36, metalness: 0.92, bumpMap: once('steel', () => steel(256)).surf, bumpScale: 0.15 }),
  darkBrass: () => new MeshStandardMaterial({ color: 0x5a4526, roughness: 0.5, metalness: 0.85 }),
  oak: () => { const t = once('wood', () => wood(256)); return new MeshStandardMaterial({ color: 0xa58d78, map: t.map, bumpMap: t.surf, bumpScale: 1, roughnessMap: t.surf, roughness: 1 }); },
  pine: () => { const t = once('wood', () => wood(256)); return new MeshStandardMaterial({ color: new Color(0xf2d2a4).multiplyScalar(2.4), map: t.map, bumpMap: t.surf, bumpScale: 1.4, roughness: 0.85, emissive: 0x1c120a }); },
  pineDark: () => { const m = mat('pine').clone(); m.color.multiplyScalar(0.74); m.emissive.set(0x120b06); return m; },
  iron: () => new MeshStandardMaterial({ color: 0x25272a, roughness: 0.55, metalness: 0.7 }),
  stone: () => new MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.34, metalness: 0.15 }),
  hide: () => { const t = once('leather', () => leather(256)).surf; return new MeshStandardMaterial({ color: 0x4d2116, bumpMap: t, bumpScale: 0.8, roughness: 0.52 }); },
};
export const mat = (k) => once(`m-${k}`, mats[k]);

/** Collects shapes by material, then bakes one mesh for each. */
export function kit() {
  const by = new Map();
  const add = (m, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const g = indexed(geo);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz);
    g.translate(x, y, z);
    if (!by.has(m)) by.set(m, []);
    by.get(m).push(g);
    return g;
  };
  const done = () => {
    const out = new Group();
    by.forEach((list, m) => { const o = new Mesh(mergeGeometries(list), m); o.castShadow = o.receiveShadow = true; out.add(o); });
    return out;
  };
  return { add, done };
}
export const tube = (pts, r, seg = 40, sides = 8) => new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), seg, r, sides);

// ---------- the cat ----------
// models/cats.bin is written by tools/sculpt-cats.mjs: her body in two poses, each fine for the skin and
// coarse for the fur, and then how each of them moves into three more. Read in short turns, because
// the page is moving while it arrives.
const POSES = ['base', 'loaf', 'curl', 'stretch'], BONES = 29;        // numbers to a pose: three bones, and the collar
const pause = () => new Promise((r) => setTimeout(r));
const file = (cache) => fetch('models/cats.bin', { cache }).then((r) => { if (!r.ok) throw new Error('cats'); return r.arrayBuffer(); });
const cats = () => once('cats', () => file('default').then((buf) => (buf.byteLength < 5e5 ? file('reload') : buf)).then(async (buf) => {     // a browser may still keep the file from before she had poses
  const d = new DataView(buf), out = []; let o = 0;
  const take = (Kind, n) => { const a = new Kind(buf, o, n); o += Math.ceil(a.byteLength / 4) * 4; return a; }, count = () => d.getUint32((o += 4) - 4, true);
  for (let m = 0; m < 4; m++) {
    const n = count(), t = count(), p = take(Int16Array, n * 3), ix = take(Uint16Array, t), g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(Float32Array.from(p, (v) => v / 50000), 3));
    g.setIndex(new BufferAttribute(ix, 1));
    g.computeVertexNormals();
    out.push({ g }); await pause();
  }
  for (const m of out) {
    const n = m.g.attributes.position.count, soft = count(), hips = take(Uint8Array, n), head = take(Uint8Array, n);
    m.moves = { hips, head, keys: [1, 2, 3].map(() => take(Int16Array, soft * 4)) };
  }
  const rigs = [0, 1].map(() => take(Float32Array, 4 * BONES + 3));
  return { sitting: { skin: out[0], fur: out[2], rig: rigs[0] }, lying: { skin: out[1], fur: out[3], rig: rigs[1] } };
}));

// where the head sits in each pose: the same numbers as in tools/sculpt-cats.mjs
const HEAD = { sitting: { at: [0, 0.358, 0.043], yaw: 0, pitch: 0, roll: 0 }, lying: { at: [-0.150, 0.146, 0.062], yaw: -0.12, pitch: 0.20, roll: 0.07 } };
const TAIL = {
  wrapped: [[0.03, 0.03, -0.13], [0.09, 0.022, -0.115], [0.115, 0.018, -0.03], [0.095, 0.016, 0.055], [0.045, 0.016, 0.098], [0.0, 0.02, 0.105]],
  hanging: [[0.2, 0.075, -0.012], [0.262, 0.06, -0.006], [0.284, 0.034, 0.045], [0.278, -0.02, 0.095], [0.272, -0.11, 0.105], [0.27, -0.2, 0.105], [0.262, -0.27, 0.108], [0.235, -0.31, 0.112]],
  // seen from the side in the window: down over the sill
  sill: [[0, 0.04, -0.13], [-0.03, 0.022, -0.16], [-0.10, 0.016, -0.17], [-0.19, 0.008, -0.16], [-0.222, -0.03, -0.155], [-0.224, -0.11, -0.15], [-0.222, -0.2, -0.145], [-0.224, -0.26, -0.13], [-0.226, -0.285, -0.1]],
};
// and in her other poses: over the edge still, round her to the nose, and out behind
const TAILS = {
  sill: {
    loaf: [[0, 0.05, -0.15], [-0.03, 0.03, -0.19], [-0.1, 0.018, -0.2], [-0.19, 0.01, -0.18], [-0.222, -0.03, -0.17], [-0.224, -0.11, -0.165], [-0.222, -0.2, -0.155], [-0.224, -0.25, -0.135], [-0.226, -0.27, -0.105]],
    curl: [[0.01, 0.05, -0.15], [-0.05, 0.028, -0.18], [-0.12, 0.02, -0.15], [-0.158, 0.018, -0.08], [-0.166, 0.018, 0], [-0.142, 0.018, 0.07], [-0.1, 0.019, 0.11]],
    stretch: [[0, 0.195, -0.155], [0, 0.216, -0.21], [-0.004, 0.244, -0.26], [-0.01, 0.28, -0.31], [-0.016, 0.32, -0.345], [-0.02, 0.36, -0.365]],
  },
  hanging: {
    loaf: [[0.195, 0.055, -0.012], [0.255, 0.045, -0.004], [0.28, 0.03, 0.045], [0.276, -0.02, 0.095], [0.272, -0.11, 0.105], [0.27, -0.2, 0.105], [0.262, -0.27, 0.108], [0.235, -0.31, 0.112]],
    curl: [[0.19, 0.05, -0.05], [0.225, 0.028, 0.005], [0.19, 0.02, 0.07], [0.12, 0.018, 0.1], [0.04, 0.018, 0.104], [-0.03, 0.018, 0.08], [-0.07, 0.019, 0.04]],
    stretch: [[0.195, 0.195, -0.01], [0.245, 0.222, -0.006], [0.285, 0.258, 0.002], [0.315, 0.305, 0.012], [0.33, 0.355, 0.022], [0.325, 0.4, 0.03]],
  },
};

// ---------- her coat ----------
// Sheen for the soft bloom of fur, a strand texture for the grain, and a few thin shells of strand
// tips over the body so the outline itself is fuzzy. All of it is one extra draw call per cat.
// `bloom` holds the sheen down: at full strength it paints a black cat the colour of the lamp.
const COATS = {
  lamp: { sheenColor: 0xffd4a3, sheen: 0.95, bloom: 0.09, roughness: 0.92, rim: 0xffd4a3, rimGain: 0.1, rimEdge: 2.6 },
  moon: { sheenColor: 0xb8d0ff, sheen: 0.9, bloom: 0.22, roughness: 0.93, rim: 0xb8d0ff, rimGain: 0.1, rimEdge: 3.0 },
};
const SHELLS = globalThis.matchMedia?.('(pointer: coarse)').matches ? 3 : 4;
// strands lying along v: red is how far each one reaches
const strandTex = () => once('strands', () => {
  const t = canvasTex(256, 256, (g, w) => {
    const r = mulberry(31);
    g.fillStyle = '#6a6a6a'; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 5200; i++) {
      const x = r() * w, y = r() * w, l = 10 + r() * 22, lean = (r() - 0.5) * 7, v = Math.round(255 * r());
      g.strokeStyle = `rgba(${v},${v},${v},.75)`; g.lineWidth = 0.7 + r() * 1.0;
      for (const [dx, dy] of [[0, 0], [w, 0], [-w, 0], [0, -w]]) { g.beginPath(); g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + lean * 0.2, y + dy + l / 2, x + dx + lean, y + dy + l); g.stroke(); }
    }
  }, false);
  t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 4;
  return t;
});
const FUR_VERT = `
attribute vec4 aLife;      // how much each point follows the head, an ear (sign: which), the ribs, the tail
attribute vec2 aFur;       // length of the coat here, and whether it lies down the body instead of along it
uniform float uBreath, uHead, uShells;
uniform vec2 uEar, uTail;
uniform vec3 uChest, uNeck, uEarAt, uSway, uCurl, uFlow;
varying vec3 vFurP, vFurN; varying float vShell; varying vec2 vFurL;
attribute float aShell;
void live(inout vec3 p, inout vec3 n) {
  p += (p - uChest) * vec3(0.7, 1.0, 1.0) * uBreath * aLife.z;
  float flick = aLife.y > 0.0 ? uEar.x : uEar.y;
  if (abs(aLife.y * flick) > 0.0001) {
    float a = -flick * aLife.y, s = sin(a), c = cos(a);
    vec3 at = vec3(uNeck.x + sign(aLife.y) * uEarAt.x, uNeck.y + uEarAt.y, uNeck.z + uEarAt.z), q = p - at;
    p = at + vec3(q.x * c - q.y * s, q.x * s + q.y * c, q.z - abs(a) * q.y * 0.5);
  }
  float a = uHead * aLife.x, s = sin(a), c = cos(a);
  vec3 q = p - uNeck; p = uNeck + vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s);
  n = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s);
  float l = aLife.w;
  p += uSway * l * l * (sin(uTail.x - l * 2.4) + 0.25 * sin(uTail.x * 2.0 - l * 5.0)) + uCurl * l * l * l * l * (0.5 + 0.5 * sin(uTail.x - 2.6));
}
// Her other poses. Three bones carry each point (hips, chest, head) and what they cannot do is added
// from the pose itself, so the head never shrinks on its way. uMix: how much of each pose there is at
// the hips, the chest and the head, which set off one after another. On the tail the bones do
// nothing: its middle line is blended and then given its thickness back.
attribute vec4 aOwn, aLoaf, aCurl, aStretch;
uniform float uMoved, uShut;
uniform vec4 uMix[3], uTurn[3];
uniform vec3 uMove[3];
uniform mat3 uFace;
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 facing(float w) {
  float a = floor((w + 32768.0) / 256.0), b = w + 32768.0 - a * 256.0;
  vec2 f = vec2(a, b) / 127.5 - 1.0; vec3 n = vec3(f, 1.0 - abs(f.x) - abs(f.y));
  float t = max(-n.z, 0.0); n.xy += vec2(n.x >= 0.0 ? -t : t, n.y >= 0.0 ? -t : t);
  return normalize(n);
}
void pose(inout vec3 p, inout vec3 n, inout vec3 flow) {
  vec3 w = vec3(aOwn.x, 1.0 - aOwn.x - aOwn.y, aOwn.y);
  vec4 k = uMix[0] * w.x + uMix[1] * w.y + uMix[2] * w.z;
  vec3 d = (aLoaf.xyz * k.y + aCurl.xyz * k.z + aStretch.xyz * k.w) / 50000.0;
  vec3 m = n * k.x + facing(aLoaf.w) * k.y + facing(aCurl.w) * k.z + facing(aStretch.w) * k.w;
  float r = aOwn.z * 0.025;
  if (r > 0.0) { n = normalize(m); p = (position - normal * r) * k.x + d + n * r + p - position; return; }
  vec3 at = d, to = vec3(0.0), lie = vec3(0.0);
  for (int i = 0; i < 3; i++) { at += w[i] * (turned(uTurn[i], p) + uMove[i]); to += w[i] * turned(uTurn[i], n); lie += w[i] * turned(uTurn[i], flow); }
  p = at; n = normalize(mix(m, to, w.z)); flow = lie;
}`;
const FUR_FRAG = `
uniform float uTips, uAlong;
uniform sampler2D tStrand;
uniform vec3 uRim; uniform float uRimEdge;
varying vec3 vFurP, vFurN; varying float vShell; varying vec2 vFurL;
float strand(vec3 p, vec3 n) {
  vec3 w = pow(abs(n), vec3(6.0)); w /= w.x + w.y + w.z; p *= 6.5;
  float down = texture2D(tStrand, p.zy).r * w.x + texture2D(tStrand, p.xz).r * w.y + texture2D(tStrand, p.xy).r * w.z;
  if (uAlong < 0.5) return down;
  return mix(texture2D(tStrand, p.zy).r * w.x + texture2D(tStrand, p.zx).r * w.y + texture2D(tStrand, p.yx).r * w.z, down, vFurL.y);
}`;

/** One geometry for body and tail, with what each point needs to know to move. */
function furry(body, tail, pose) {
  const g = mergeGeometries([body, tail].map((s) => { const c = new BufferGeometry(); c.setAttribute('position', s.attributes.position); c.setAttribute('normal', s.attributes.normal); c.setIndex(s.index); return c; }));
  const P = g.attributes.position, nb = body.attributes.position.count, life = new Float32Array(P.count * 4), fur = new Float32Array(P.count * 2);
  const H = HEAD[pose], turn = new Matrix4().makeRotationFromEuler(new Euler(H.pitch, H.yaw, H.roll, 'YXZ')).invert(), at = new Vector3(...H.at), v = new Vector3(), S = MathUtils.smoothstep;
  for (let i = 0; i < P.count; i++) {
    if (i >= nb) { const l = tail.attributes.along.array[i - nb]; life[i * 4 + 3] = l; fur[i * 2] = 0.0085 * S(l, 0.02, 0.2); fur[i * 2 + 1] = S(l, 0.25, 0.4); continue; }
    v.fromBufferAttribute(P, i); const y = v.y, d = v.distanceTo(at);
    v.sub(at).applyMatrix4(turn);
    const ear = S(v.y, 0.03, 0.05) * S(Math.abs(v.x), 0.008, 0.018), head = 1 - S(d - Math.max(0, v.y) * 0.8, 0.05, 0.088);
    life[i * 4] = head; life[i * 4 + 1] = ear * Math.sign(v.x);
    life[i * 4 + 2] = S(y, 0.02, 0.09) * (1 - Math.min(1, head * 1.6)) * (1 - ear);
    // short on the face, ears and feet, none round the eyes and nose
    const eye = Math.hypot(Math.abs(v.x) - 0.0212, v.y - 0.0055, (v.z - 0.045) * 0.7), nose = Math.hypot(v.x, v.y + 0.008, v.z - 0.06);
    fur[i * 2 + 1] = Math.max(S(head, 0.4, 0.9), (1 - S(y, 0.005, 0.045)) * (1 - S(v.x, 0.12, 0.16)));
    fur[i * 2] = MathUtils.lerp(0.0075 * (0.35 + 0.65 * S(y, 0.01, 0.06)), 0.0042, head) * (1 - 0.35 * ear) * S(eye, 0.0125, 0.024) * S(nose, 0.007, 0.02);
  }
  g.setAttribute('aLife', new BufferAttribute(life, 4)); g.setAttribute('aFur', new BufferAttribute(fur, 2));
  return g;
}

/** Adds what the shader needs to put her in her other poses. */
function poseable(g, { hips, head, keys }, tail, tails) {
  const n = g.attributes.position.count, nb = hips.length, own = new Uint8Array(n * 4), all = keys.map(() => new Int16Array(n * 4));
  for (let i = 0, j = 0; i < nb; i++) { own[i * 4] = hips[i]; own[i * 4 + 1] = head[i]; if (head[i] < 255) { for (let k = 0; k < 3; k++) for (let c = 0; c < 4; c++) all[k][i * 4 + c] = keys[k][j * 4 + c]; j++; } }
  // The tail: the same rings along another line, each turned the shortest way from where it was, so
  // that no point crosses over when one is blended into the other.
  const N = tail.attributes.normal, { path, tubularSegments: seg, radialSegments: sides } = tail.parameters, r = tail.attributes.thick.array, c = new Vector3(), t = new Vector3(), was = [], v = new Vector3(), q = new Quaternion();
  for (let s = 0; s <= seg; s++) was.push(path.getTangentAt(s / seg));
  for (let i = nb; i < n; i++) { own[i * 4] = 255; own[i * 4 + 2] = Math.round(r[i - nb] / 0.025 * 255); }
  tails.forEach((points, k) => {
    const line = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
    for (let s = 0; s <= seg; s++) {
      line.getPointAt(s / seg, c); line.getTangentAt(s / seg, t); q.setFromUnitVectors(was[s], t);
      for (let e = 0; e <= sides; e++) {
        const i = s * (sides + 1) + e, o = (nb + i) * 4; v.fromBufferAttribute(N, i).applyQuaternion(q);
        const a = all[k], l = Math.abs(v.x) + Math.abs(v.y) + Math.abs(v.z); let x = v.x / l, y = v.y / l;
        if (v.z < 0) { const h = x; x = (1 - Math.abs(y)) * (h < 0 ? -1 : 1); y = (1 - Math.abs(h)) * (y < 0 ? -1 : 1); }
        a[o] = c.x * 50000; a[o + 1] = c.y * 50000; a[o + 2] = c.z * 50000; a[o + 3] = Math.round((x * 0.5 + 0.5) * 255) * 256 + Math.round((y * 0.5 + 0.5) * 255) - 32768;
      }
    }
  });
  g.setAttribute('aOwn', new BufferAttribute(own, 4, true));
  ['aLoaf', 'aCurl', 'aStretch'].forEach((k, i) => g.setAttribute(k, new BufferAttribute(all[i], 4)));
  return g;
}

/** The tail: thick where it leaves the body, tapering to a rounded tip. */
function makeTail(points, SEG = 56, SIDES = 12) {
  const g = tube(points, 1, SEG, SIDES), P = g.attributes.position, curve = g.parameters.path, along = [], thick = [], c = new Vector3(), v = new Vector3();
  for (let i = 0; i < P.count; i++) {
    const s = Math.floor(i / (SIDES + 1)) / SEG, tip = Math.min(1, (1 - s) / 0.035); along.push(s);
    const r = MathUtils.lerp(0.0205, 0.0125, MathUtils.smoothstep(s, 0, 0.3)) * (1 - 0.3 * s) * Math.sqrt(Math.max(0.0004, 1 - (1 - tip) ** 2));
    thick.push(r); if (i % (SIDES + 1) === 0) curve.getPointAt(s, c); v.fromBufferAttribute(P, i).sub(c).multiplyScalar(r).add(c); P.setXYZ(i, v.x, v.y, v.z);
  }
  g.setAttribute('along', new Float32BufferAttribute(along, 1)); g.setAttribute('thick', new Float32BufferAttribute(thick, 1));
  return g;
}

// how she idles in each place: the tail's direction and period, how far the head drifts, and a
// starting point in the cycle so that no two cats move together
const IDLE = {
  sill: { sway: [0, 0, 0.03], curl: [-0.02, 0.05, 0.012], period: 9, head: 0.105, from: 0 },
  hanging: { sway: [0.04, 0, 0], curl: [-0.012, 0.03, 0], period: 12, head: 0.07, from: 2.1 },
  wrapped: { sway: [0, 0, 0], curl: [0, 0, 0], period: 10, head: 0, from: 0 },
};

// What she does with her time. Mostly nothing: `stay` is how many seconds she keeps a pose, `take` how
// long she needs to get into it. Next to that, how much of her idling is left in each pose: the wander
// of the head, how far the eyes open, and the depth and pace of her breath.
const HABITS = {
  base: { stay: [25, 50], take: 3.2, head: 1, eyes: 1, breath: 0.02, pace: 1.4 },
  loaf: { stay: [30, 60], take: 3.4, head: 0.9, eyes: 0.42, breath: 0.022, pace: 1.2 },
  curl: { stay: [40, 60], take: 4, head: 0.1, eyes: 0, breath: 0.03, pace: 0.9 },
  stretch: { stay: [2.6, 3.8], take: 2.8, head: 0.4, eyes: 0.1, breath: 0.012, pace: 1.4 },
};
// the tail's sway and the lift of its tip in the poses where it no longer hangs
const SWAYS = { sill: { curl: [[0, 0, 0], [0, 0.012, 0]], stretch: [[0.03, 0, 0], [0, 0.02, 0]] }, hanging: { curl: [[0, 0, 0], [0, 0.012, 0]], stretch: [[0, 0, 0.03], [0, 0.02, 0]] } };

/**
 * Carries her from pose to pose. `rig` is her part of models/cats.bin. set(from, to, s) places everything
 * for a moment on the way: the head leaves first, then the chest, and the hips follow.
 */
function mover(rig, u, face, trim) {
  const at = (p, b) => p * BONES + b * 7, V = (o) => new Vector3().fromArray(rig, o), Q = (o) => new Quaternion().fromArray(rig, o).normalize();
  const bones = POSES.map((_, p) => [0, 1, 2].map((b) => ({ p: V(at(p, b)), q: Q(at(p, b) + 3) })));
  // the head hangs from the chest, so that it swings round with it instead of cutting through
  const heads = bones.map(([, c, h]) => { const i = c.q.clone().invert(); return { p: h.p.clone().sub(c.p).applyQuaternion(i), q: i.multiply(h.q) }; });
  const back = bones[0].map((b) => b.q.clone().invert()), rings = POSES.map((_, p) => ({ p: V(at(p, 3)), k: rig[at(p, 3) + 3], q: rig.subarray(at(p, 3) + 4, at(p, 3) + 8) }));
  const w = [0, 1, 2].map((i) => rig[4 * BONES + i]), mid = trim.userData.mid, own = face.quaternion.clone(), now = [0, 1, 2].map(() => ({ p: new Vector3(), q: new Quaternion() }));
  const v = new Vector3(), nod = new Quaternion(), X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), ease = (x) => MathUtils.smootherstep(x, 0, 1);
  const mix = u.uMix.value, turn = u.uTurn.value, move = u.uMove.value;
  return {
    set(from, to, s, lift = 0) {
      const e2 = ease(s / 0.8), e1 = ease((s - 0.08) / 0.82), e0 = ease((s - 0.18) / 0.82), A = bones[from], B = bones[to];
      for (let i = 0; i < 3; i++) { const e = i === 0 ? e0 : i === 1 ? e1 : e2; mix[i].set(0, 0, 0, 0); mix[i].setComponent(from, 1 - e); mix[i].setComponent(to, mix[i].getComponent(to) + e); }
      now[0].p.lerpVectors(A[0].p, B[0].p, e0); now[0].q.slerpQuaternions(A[0].q, B[0].q, e0);
      now[1].p.lerpVectors(A[1].p, B[1].p, e1); now[1].q.slerpQuaternions(A[1].q, B[1].q, e1);
      const h = now[2], dip = 0.16 * Math.sin(Math.PI * Math.min(1, s / 0.9));       // she looks where she is about to lie
      h.p.lerpVectors(heads[from].p, heads[to].p, e2).applyQuaternion(now[1].q).add(now[1].p); h.p.y += lift * 0.034;
      h.q.slerpQuaternions(heads[from].q, heads[to].q, e2).premultiply(now[1].q).multiply(nod.setFromAxisAngle(X, (from === to ? 0 : dip) - lift * 0.42));
      for (let i = 0; i < 3; i++) { turn[i].copy(now[i].q).multiply(back[i]); move[i].copy(now[i].p).sub(v.copy(bones[0][i].p).applyQuaternion(turn[i])); }
      face.position.copy(h.p);
      // the collar goes where the skin under it goes
      const p = trim.position.set(0, 0, 0), q = trim.quaternion.set(0, 0, 0, 0); let k = 0;
      for (let i = 0; i < 3; i++) p.addScaledVector(v.copy(mid).applyQuaternion(turn[i]).add(move[i]), w[i]);
      for (let j = 0; j < 4; j++) { const m = mix[0].getComponent(j) * w[0] + mix[1].getComponent(j) * w[1] + mix[2].getComponent(j) * w[2]; p.addScaledVector(rings[j].p, m); k += rings[j].k * m; q.set(q.x + rings[j].q[0] * m, q.y + rings[j].q[1] * m, q.z + rings[j].q[2] * m, q.w + rings[j].q[3] * m); }
      q.normalize(); trim.scale.setScalar(k); p.sub(v.copy(mid).multiplyScalar(k).applyQuaternion(q));
      u.uMoved.value = from === 0 && to === 0 && !lift ? 0 : 1;
    },
    /** the head's slow wander, on top of where the pose holds it */
    look(drift) { face.quaternion.copy(turn[2]).multiply(nod.setFromAxisAngle(Y, drift)).multiply(own); },
    bones, back,
  };
}

/**
 * Her shadow in the other poses. The shadow's own shader knows nothing of poses, so the coarse body is
 * placed in each of them once, here, behind the skin in the same buffers, and the shadow draws that part.
 */
async function castPoses(g, coarse, { bones, back }) {
  const n = g.attributes.position.count, m = coarse.attributes.position.count, P = coarse.attributes.position, O = coarse.attributes.aOwn.array, t = coarse.index.count, T = g.index.count;
  const pos = new Float32Array((n + 3 * m) * 3), ix = new Uint16Array(T + 3 * t), v = new Vector3(), a = new Vector3(), q = new Quaternion();
  pos.set(g.attributes.position.array); ix.set(g.index.array);
  for (const [k, name] of ['aLoaf', 'aCurl', 'aStretch'].entries()) {
    await pause();
    const D = coarse.attributes[name].array, to = bones[k + 1].map((b, i) => new Matrix4().compose(b.p, q.copy(b.q).multiply(back[i]), new Vector3(1, 1, 1)).multiply(new Matrix4().makeTranslation(bones[0][i].p.clone().negate())));
    for (let i = 0; i < m; i++) {
      v.set(D[i * 4], D[i * 4 + 1], D[i * 4 + 2]).divideScalar(50000);
      if (!O[i * 4 + 2]) { const x = O[i * 4] / 255, y = O[i * 4 + 1] / 255, w = [x, 1 - x - y, y]; for (let b = 0; b < 3; b++) if (w[b] > 0) v.addScaledVector(a.fromBufferAttribute(P, i).applyMatrix4(to[b]), w[b]); }
      v.toArray(pos, (n + k * m + i) * 3);
    }
    for (let i = 0; i < t; i++) ix[T + k * t + i] = coarse.index.array[i] + n + k * m;
  }
  await pause();
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setIndex(new BufferAttribute(ix, 1)); g.setDrawRange(0, T);
  g.computeBoundingSphere(); coarse.boundingSphere = g.boundingSphere;
  return (k) => (k ? g.setDrawRange(T + (k - 1) * t, t) : g.setDrawRange(0, T));
}

/**
 * A cat that breathes, blinks, flicks an ear, looks about and moves its tail, and now and then loafs,
 * curls up to sleep or has a stretch (with the tails `sill` and `hanging`). bronze makes a still
 * statue instead. light: 'lamp' or 'moon', what falls on her coat. Returns at once; the body
 * appears when its file has arrived. `ready` tells when.
 */
export function makeCat({ pose = 'sitting', tail = 'wrapped', bronze = false, light = 'lamp', after = null } = {}) {
  const group = new Group(), body = new Group(), H = HEAD[pose], idle = IDLE[tail], look = COATS[light];
  group.add(body);
  const u = {
    uBreath: { value: 0 }, uHead: { value: 0 }, uEar: { value: new Vector2() }, uTail: { value: new Vector2(idle.from, 0) },
    uChest: { value: new Vector3(...(pose === 'sitting' ? [0, 0.03, -0.03] : [0.08, 0, -0.01])) }, uNeck: { value: new Vector3(...H.at) }, uEarAt: { value: new Vector3(0.03, 0.034, -0.006) },
    uSway: { value: new Vector3(...idle.sway) }, uCurl: { value: new Vector3(...idle.curl) }, uFlow: { value: new Vector3(...(pose === 'sitting' ? [0, -0.9, -0.2] : [0.8, -0.4, 0])) },
    uMoved: { value: 0 }, uShut: { value: 0 }, uFace: { value: new Matrix3() }, uMix: { value: [0, 1, 2].map(() => new Vector4(1, 0, 0, 0)) }, uTurn: { value: [0, 1, 2].map(() => new Quaternion()) }, uMove: { value: [0, 1, 2].map(() => new Vector3()) }, uAlong: { value: pose === 'lying' ? 1 : 0 },
    uRim: { value: new Color(look.rim).multiplyScalar(look.rimGain) }, uRimEdge: { value: look.rimEdge }, tStrand: { value: bronze ? null : strandTex() },
  };
  const fur = (shell) => {
    const m = new MeshPhysicalMaterial({ color: 0x141114, roughness: look.roughness, sheen: look.sheen, sheenRoughness: 0.65, sheenColor: new Color(look.sheenColor).multiplyScalar(look.bloom), specularIntensity: 0.5 });
    // the coat and the strand tips share one shader, and so do both cats; `aShell` is 0 on the coat
    if (shell) { m.transparent = true; m.depthWrite = false; } else m.blending = NoBlending;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u, { uTips: { value: shell ? 1 : 0 } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>${FUR_VERT}`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          vec3 furAt = position; vFurP = position; vFurN = normal; vFurL = aFur; vShell = 0.0;
          vShell = aShell; vec3 flow = uFlow;
          live(furAt, objectNormal);
          // with the eyes shut the coat closes over them
          vec3 eye = (position - uNeck) * uFace; eye.x = abs(eye.x) - 0.0212; eye.y -= 0.0055;
          vFurL.x = max(vFurL.x, 0.0045 * uShut * aOwn.y * smoothstep(0.034, 0.02, length(eye.xy)) * smoothstep(0.02, 0.03, eye.z));
          if (uMoved > 0.5) pose(furAt, objectNormal, flow);
          furAt += (objectNormal + flow * aShell) * vFurL.x * aShell;`)
        .replace('#include <begin_vertex>', 'vec3 transformed = furAt;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>${FUR_FRAG}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float hairs = strand(vFurP, normalize(vFurN));
          diffuseColor.rgb *= 0.55 + 0.9 * hairs;
          if (uTips > 0.5) {
          // wider steps when the strands are too small to see, so she never shimmers
          float soft = 0.16 + 0.3 * smoothstep(0.0004, 0.003, length(fwidth(vFurP)));
          diffuseColor.a = smoothstep(-soft, soft, hairs - 0.12 - vShell * 0.62) * (1.0 - 0.45 * vShell) * smoothstep(0.0, 0.0016, vFurL.x);
          if (diffuseColor.a < 0.02) discard;
          }`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { vec3 px = dFdx(vViewPosition), py = dFdy(vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px);
            float det = dot(px, r1); vec2 dh = vec2(dFdx(hairs), dFdy(hairs)) * 0.0011;
            normal = normalize(abs(det) * normal + sign(det) * (dh.x * r1 + dh.y * r2)); }`)
        .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
          material.sheenColor *= 0.25 + 2.6 * hairs * hairs;`)
        .replace('#include <opaque_fragment>', `
          float furEdge = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), uRimEdge);
          outgoingLight += uRim * furEdge * (0.35 + 1.1 * hairs) * (0.7 + 0.6 * vShell);
          #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'fur';
    return m;
  };

  // the face: eyes with slit pupils, a nose, whiskers
  const face = new Group(), lids = [];
  face.position.set(...H.at); face.rotation.set(H.pitch, H.yaw, H.roll, 'YXZ');
  u.uFace.value.setFromMatrix4(new Matrix4().makeRotationFromEuler(face.rotation));     // times a row vector: into the face's own frame
  if (!bronze) {
    const iris = new MeshBasicMaterial({ map: once('iris', () => canvasTex(64, 64, (g, w) => {
      const r = g.createRadialGradient(w / 2, w / 2, 3, w / 2, w / 2, w / 2);
      r.addColorStop(0, '#ffe08a'); r.addColorStop(0.5, '#f2a33a'); r.addColorStop(0.85, '#8a4a10'); r.addColorStop(1, '#1a0c04');
      g.fillStyle = r; g.fillRect(0, 0, w, w);
      g.fillStyle = '#050302'; g.beginPath(); g.ellipse(w / 2, w / 2, w * 0.13, w * 0.36, 0, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(w * 0.62, w * 0.34, 3.4, 0, 7); g.fill();
    })) });
    for (const s of [-1, 1]) {
      const eye = new Mesh(new CircleGeometry(0.0108, 24), iris);
      eye.position.set(s * 0.0212, 0.0055, 0.0452); eye.rotation.set(-0.08, s * 0.38, s * 0.12); eye.scale.y = 0.86;
      face.add(eye); lids.push(eye);
    }
    const nose = new Mesh(new SphereGeometry(0.0052, 10, 8), new MeshStandardMaterial({ color: 0x3a2322, roughness: 0.4 }));
    nose.position.set(0, -0.0075, 0.0598); nose.scale.set(1.1, 0.7, 0.6); face.add(nose);
    const w = kit(), hair = new MeshBasicMaterial({ color: 0x5a5350 });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) w.add(hair, tube([[s * 0.013, -0.014 - i * 0.003, 0.054], [s * 0.034, -0.012 - i * 0.006, 0.055], [s * 0.056, -0.017 - i * 0.010, 0.046]], 0.00042, 8, 3));
    face.add(w.done());
  }
  body.add(face);
  // a collar with a tag, or the gold a temple cat wears
  const gold = new MeshStandardMaterial({ color: bronze ? 0xe0b45c : 0xc8963c, roughness: 0.3, metalness: 0.95, emissive: 0x3a2408 });
  const trimK = kit();
  if (pose === 'sitting') {
    trimK.add(gold, new TorusGeometry(bronze ? 0.047 : 0.0445, bronze ? 0.006 : 0.0038, 10, 40), 0, 0.3, 0.026, Math.PI / 2 + 0.24);
    if (bronze) { trimK.add(gold, new TorusGeometry(0.056, 0.0042, 8, 40), 0, 0.28, 0.027, Math.PI / 2 + 0.26); trimK.add(gold, new TorusGeometry(0.0085, 0.0017, 8, 20), 0.047, 0.388, 0.036, 0, 0.4); }
    trimK.add(gold, new CylinderGeometry(0.009, 0.009, 0.003, 20), 0, 0.284, 0.079, Math.PI / 2 - 0.3);
  } else {
    // round the neck, square to it, with the tag at the throat
    const along = new Vector3(-0.874, 0.404, 0.269), mid = new Vector3(-0.1, 0.113, 0.022), low = new Vector3(-0.3, -1, 0.7).projectOnPlane(along).normalize();
    trimK.add(gold, new TorusGeometry(0.0505, 0.0036, 10, 40).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), along)), ...mid.toArray());
    trimK.add(gold, new CylinderGeometry(0.0095, 0.0095, 0.003, 20).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(-0.35, 0.1, 0.93).normalize())), ...mid.addScaledVector(low, 0.062).toArray());
  }
  const trim = trimK.done(); trim.userData.mid = pose === 'sitting' ? new Vector3(0, 0.3, 0.026) : new Vector3(-0.1, 0.113, 0.022); body.add(trim);
  body.traverse((o) => { if (o.isMesh && !o.material.isMeshBasicMaterial) { o.castShadow = true; o.receiveShadow = !bronze; } });
  body.visible = false;
  let go = null, cast = 0;         // the mover, once there is something to move; the pose her shadow was last drawn in
  const ready = Promise.resolve(after).then(cats).then(async (g) => {       // `after`: files that matter more
    const poses = !bronze && TAILS[tail] && Object.values(TAILS[tail]);
    const dress = async (part, seg, sides) => { const t = makeTail(TAIL[tail], seg, sides), f = furry(part.g, t, pose); if (!poses) return f; await pause(); return poseable(f, part.moves, t, poses); };
    const shape = await dress(g[pose].skin);
    const m = new Mesh(shape, bronze ? new MeshStandardMaterial({ color: 0x6b4a26, roughness: 0.38, metalness: 0.88 }) : fur(false));
    m.castShadow = m.receiveShadow = true; body.add(m);
    if (!bronze) {
      await pause();
      const coarse = await dress(g[pose].fur, 32, 8), layers = new InstancedBufferGeometry(); layers.setIndex(coarse.index);
      for (const k of Object.keys(coarse.attributes)) layers.setAttribute(k, coarse.attributes[k]);
      layers.setAttribute('aShell', new InstancedBufferAttribute(Float32Array.from({ length: SHELLS }, (_, i) => (i + 1) / SHELLS), 1));
      layers.instanceCount = SHELLS;
      const tips = new Mesh(layers, fur(true)); tips.receiveShadow = true;
      if (poses) {
        await pause();
        go = mover(g[pose].rig, u, face, trim);
        const show = await castPoses(shape, coarse, go); layers.boundingSphere = shape.boundingSphere;
        m.onBeforeShadow = () => show(cast); m.onAfterShadow = () => show(0);
      }
      body.add(tips);
    }
    body.visible = true;
    return m;
  }).catch(() => null);

  let was = 0, joy = 0, phase = idle.from, air = idle.from;
  let blink = 2, slow = false, flick = 3 + Math.random() * 4, side = 1;
  // from and to: numbers into POSES. `s` runs from 0 to 1 on the way, and `left` is the rest until she moves again
  const any = ([a, b]) => a + Math.random() * (b - a);
  let from = 0, to = 0, s = 1, take = 1, left = any(HABITS.base.stay), came = 0, lift = 0, held = false;
  const sways = [0, 1, 2, 3].map((i) => (SWAYS[tail]?.[POSES[i]] ?? [idle.sway, idle.curl]).map((v) => new Vector3(...v))), habits = POSES.map((p) => HABITS[p]);
  const chest = u.uMix.value[1], heads = u.uMix.value[2], hips = u.uMix.value[0];
  const now4 = (w, k) => w.x * habits[0][k] + w.y * habits[1][k] + w.z * habits[2][k] + w.w * habits[3][k];
  // Loaf is the pose between all the others, and her limbs only ever cross to and from it: she lies down
  // before she curls up, wakes through it into a stretch, and gathers herself in it before she sits up.
  const next = () => { const r = Math.random(); return to !== 1 ? 1 : came === 2 && r < 0.8 ? 3 : came === 3 ? (r < 0.7 ? 0 : 2) : r < 0.5 ? 2 : r < 0.8 ? 3 : 0; };
  function sway() {
    u.uSway.value.set(0, 0, 0); u.uCurl.value.set(0, 0, 0);
    for (let i = 0; i < 4; i++) { const k = hips.getComponent(i); u.uSway.value.addScaledVector(sways[i][0], k); u.uCurl.value.addScaledVector(sways[i][1], k); }
  }
  return {
    group, ready,
    /** how much of each pose she is in just now, x to w: her own, loaf, curl, stretch */
    mix: chest,
    /** a stroke: the eyes close slowly and the tail quickens. Asleep, she lifts her head to see who it is */
    pet(now) { joy = now / 1000 + 3.2; },
    /** One picture on. True when she has settled into another shape, so the lamps should draw her shadow again. */
    step(now) {
      const t = now / 1000, dt = Math.min(0.1, Math.max(0, t - was)), happy = joy > t; was = t;
      let settled = held; held = false;
      if (go) {
        if (s < 1) {
          s = Math.min(1, s + dt / take);
          if (cast !== to && s > 0.55) { cast = to; settled = true; }
          if (s === 1) { settled = true; came = from; from = to; left = any(habits[to].stay); if (to === 1 && came > 1 && Math.random() < 0.8) left = 1 + Math.random() * 2; }
        } else if (!happy && lift < 0.01 && (left -= dt) < 0) { to = next(); s = 0; take = habits[to].take * (0.9 + Math.random() * 0.25); }
        const up = happy && s === 1 && to === 2 ? 1 : 0, before = lift; lift += (up - lift) * (1 - Math.exp(-dt * (up ? 3.2 : 1.6))); if (!up && lift < 0.004) lift = 0;
        if (s < 1 || settled || lift !== before) { go.set(from, to, s, lift * lift * (3 - 2 * lift)); sway(); }
      }
      air = (air + dt * now4(chest, 'pace')) % (Math.PI * 2);
      u.uBreath.value = now4(chest, 'breath') * Math.sin(air);
      phase = (phase + dt * (Math.PI * 2 / idle.period) * (happy ? 2.2 : 1)) % (Math.PI * 2); u.uTail.value.x = phase;
      // two slow waves that rarely agree, so the head wanders and never repeats itself
      const drift = idle.head * now4(heads, 'head') * (0.65 * Math.sin(t * 0.23 + idle.from) + 0.35 * Math.sin(t * 0.61));
      u.uHead.value = drift; if (go) go.look(drift); else face.rotation.y = H.yaw + drift;
      const f = (t - flick) / 0.42;
      if (f > 1) { flick = t + 5 + Math.random() * 5; side = Math.random() < 0.5 ? 0 : 1; }
      const e = f > 0 && f < 1 ? 0.5 * Math.sin(f * Math.PI) * Math.abs(Math.cos(f * Math.PI * 1.5)) : 0;
      u.uEar.value.set(side ? e : 0, side ? 0 : e);
      let open = 1;
      if (happy) open = 1 - Math.min(1, MathUtils.smoothstep(joy - t, 0, 0.5) * MathUtils.smoothstep(3.2 - (joy - t), 0, 0.6)) * 0.93;
      else if (t > blink) { const k = (t - blink) / (slow ? 1.8 : 0.24); open = k < 1 ? MathUtils.smoothstep(Math.abs(k * 2 - 1), 0, slow ? 0.8 : 1) : 1; if (k > 1) { blink = t + 2.5 + Math.random() * 4; slow = Math.random() < 0.3; } }
      eyes(Math.max(open * now4(heads, 'eyes'), 0.55 * lift));
      return settled;
    },
    /**
     * Hold her still, for the photographs in the library and for tests: an ear turned, the eyes partly shut,
     * or a pose by its name ('base', 'loaf', 'curl', 'stretch'), or a moment `at` (0 to 1) on the way `to` another.
     */
    hold({ ear = 0, open = null, pose: a = 'base', to: b = a, at = 0, lift: up = 0 } = {}) {
      u.uEar.value.set(ear, 0);
      if (go) { from = POSES.indexOf(a); to = POSES.indexOf(b); s = from === to ? 1 : at; take = habits[to].take; left = any(habits[to].stay); cast = s > 0.55 ? to : from; held = true; go.set(from, to, s, up); go.look(0); sway(); }
      eyes(open ?? now4(heads, 'eyes'));
    },
  };
  // shut altogether there is nothing of the eye to see
  function eyes(open) { for (const l of lids) { l.visible = open > 0.03; l.scale.y = 0.86 * Math.max(0.05, open); } if (go) u.uShut.value = MathUtils.smoothstep(0.12 - open, 0, 0.12); }
}

// ---------- keepsakes ----------
/** A desk globe in a brass meridian. `ball` turns. */
export function makeGlobe() {
  const k = kit(), g = new Group(), brass = mat('brass');
  k.add(mat('oak'), new LatheGeometry([[0, 0], [0.085, 0], [0.088, 0.012], [0.07, 0.022], [0.03, 0.032], [0.016, 0.05], [0, 0.05]].map((p) => new Vector2(...p)), 40));
  k.add(brass, new CylinderGeometry(0.008, 0.011, 0.05, 16), 0, 0.07, 0);
  k.add(brass, new TorusGeometry(0.131, 0.0045, 8, 64, Math.PI * 1.06), 0, 0.222, 0, 0, 0, -Math.PI / 2 - 0.41 - 0.095);
  g.add(k.done());
  const map = new TextureLoader().load('img/globe.webp'); map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
  const tilt = new Group(); tilt.position.y = 0.222; tilt.rotation.z = -0.41;
  const ball = new Mesh(new SphereGeometry(0.12, 48, 32), new MeshStandardMaterial({ map, roughness: 0.42, metalness: 0.05, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.12 }));
  ball.castShadow = ball.receiveShadow = true; ball.rotation.y = -3.4;       // South East Asia to the front
  const pins = kit(); for (const s of [-1, 1]) pins.add(brass, new CylinderGeometry(0.005, 0.005, 0.02, 12), 0, s * 0.127, 0);
  // a red pin in Singapore
  const at = (lon, lat, up) => { const a = MathUtils.degToRad(lon + 180), b = MathUtils.degToRad(lat); return new Vector3(-Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)).multiplyScalar(up); };
  const pin = new Mesh(new SphereGeometry(0.0052, 12, 10), new MeshStandardMaterial({ color: 0xd8372b, roughness: 0.3, emissive: 0x4a0a06 })); pin.position.copy(at(103.8, 1.3, 0.123)); ball.add(pin);
  tilt.add(ball, pins.done()); g.add(tilt);
  // The visitor counter: a patch of a slightly larger ball, so the figures bend with the globe. It is
  // measured in degrees round the ball, and the number is made to fit that, so it fits whatever its size.
  const WIDE = 1.75, HIGH = 0.98, W = 512, Hh = Math.round((W * HIGH) / WIDE);
  const face = canvasTex(W, Hh, () => {}), count = new Group(); count.position.y = 0.222; count.visible = false;
  const ink = new MeshBasicMaterial({ map: face, transparent: true, opacity: 0, depthWrite: false });
  count.add(new Mesh(new SphereGeometry(0.1218, 32, 16, Math.PI / 2 - WIDE / 2, WIDE, Math.PI / 2 - HIGH / 2, HIGH), ink));
  g.add(count);
  function write(n) {
    const c = face.image, p = c.getContext('2d'), text = n.toLocaleString('en');
    p.clearRect(0, 0, W, Hh);
    p.beginPath(); p.roundRect(5, 5, W - 10, Hh - 10, 46); p.fillStyle = 'rgba(16,20,26,.94)'; p.fill(); p.lineWidth = 7; p.strokeStyle = '#d9a24a'; p.stroke();
    p.textAlign = 'center'; p.textBaseline = 'alphabetic'; p.fillStyle = '#ffc266';
    let size = 158; const font = () => { p.font = `800 ${size}px "Big Shoulders", "Arial Narrow", sans-serif`; };
    for (font(); p.measureText(text).width > W - 70 && size > 30; size -= 4, font());
    p.fillText(text, W / 2, 92 + size * 0.36);
    p.font = '700 74px "Big Shoulders", "Arial Narrow", sans-serif'; p.letterSpacing = '5px'; p.fillStyle = '#ede6d8'; p.fillText(n === 1 ? 'VISITOR' : 'VISITORS', W / 2 + 2, Hh - 34);
    face.needsUpdate = true;
  }
  return { group: g, ball, count, write, show(k) { ink.opacity = k; count.visible = k > 0.004; } };
}

/** A container ship on a stand, as shipping lines keep in their lobbies. */
export function makeShip() {
  const k = kit(), hull = new MeshStandardMaterial({ color: 0x8c2f22, roughness: 0.45 }), navy = new MeshStandardMaterial({ color: 0x18283c, roughness: 0.42 }), white = new MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.5 });
  const deck = (l, w) => { const s = new Shape(); s.moveTo(-l, -w); s.lineTo(l * 0.72, -w); s.quadraticCurveTo(l * 0.95, -w * 0.7, l * 1.06, 0); s.quadraticCurveTo(l * 0.95, w * 0.7, l * 0.72, w); s.lineTo(-l, w); s.closePath(); return s; };
  const slab = (m, l, w, h, y) => k.add(m, new ExtrudeGeometry(deck(l, w), { depth: h, bevelEnabled: false, curveSegments: 10 }), 0, y, 0, -Math.PI / 2);
  slab(hull, 0.186, 0.026, 0.014, 0.05); slab(navy, 0.194, 0.0295, 0.026, 0.064); slab(white, 0.194, 0.0298, 0.0022, 0.09);
  const ribs = (srgb) => canvasTex(128, 32, (g, w, h) => {      // corrugated steel, with a darker frame round each box
    g.fillStyle = srgb ? '#e6e6e6' : '#999'; g.fillRect(0, 0, w, h);
    for (let x = 6; x < w - 6; x += 9) { g.fillStyle = srgb ? 'rgba(0,0,0,.42)' : '#111'; g.fillRect(x, 3, 3, h - 6); g.fillStyle = srgb ? 'rgba(255,255,255,.5)' : '#fff'; g.fillRect(x + 4, 3, 3, h - 6); }
    g.strokeStyle = srgb ? 'rgba(0,0,0,.6)' : '#333'; g.lineWidth = 3; g.strokeRect(1, 1, w - 2, h - 2);
  }, srgb);
  const box = new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, map: ribs(true), bumpMap: ribs(false), bumpScale: 0.8 }), rnd = mulberry(8);
  const cols = ['#c8662c', '#2f6f73', '#d9b46a', '#355a92', '#a63a32', '#cfc8ba', '#41724e'].map((c) => new Color(c));
  for (let x = 0; x < 8; x++) for (let z = 0; z < 4; z++) for (let y = 0; y < 3 + (x % 3 === 1 ? 1 : 0) - (x > 6 ? 1 : 0); y++) {
    const g = new BoxGeometry(0.0305, 0.0118, 0.0128), c = cols[Math.floor(rnd() * cols.length)], a = [];
    for (let i = 0; i < g.attributes.position.count; i++) a.push(c.r, c.g, c.b);
    g.setAttribute('color', new Float32BufferAttribute(a, 3));
    k.add(box, g, -0.098 + x * 0.0318, 0.0985 + y * 0.0123, -0.0202 + z * 0.0135);
  }
  k.add(white, new BoxGeometry(0.022, 0.062, 0.05), -0.15, 0.122, 0); k.add(white, new BoxGeometry(0.018, 0.009, 0.066), -0.149, 0.157, 0);
  k.add(navy, new BoxGeometry(0.0225, 0.007, 0.0505), -0.1498, 0.145, 0); k.add(hull, new BoxGeometry(0.016, 0.032, 0.02), -0.176, 0.118, 0);
  k.add(mat('darkBrass'), new CylinderGeometry(0.0012, 0.0012, 0.03, 6), -0.15, 0.176, 0);
  k.add(mat('oak'), new BoxGeometry(0.3, 0.018, 0.075), 0, 0.009, 0);
  for (const x of [-0.09, 0.09]) k.add(mat('brass'), new CylinderGeometry(0.005, 0.007, 0.036, 12), x, 0.035, 0);
  return k.done();
}

/** Shipping crates, stencilled with the places the books go to. */
export function makeCrates(names) {
  const k = kit(), pine = mat('pine');
  const crate = (s, x, y, z, turn, seed) => {
    const c = Math.cos(turn), n = Math.sin(turn), put = (g, px, py, pz, m = pine) => { g.rotateY(turn); k.add(m, g, x + px * c + pz * n, y + py, z - px * n + pz * c); };
    const rnd = mulberry(seed), slat = s / 5, t = s * 0.03, B = (w, h, d) => new RoundedBoxGeometry(w, h, d, 1, s * 0.006);
    const uv = (g, along) => {       // each board shows its own stretch of the grain, running along it
      const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, ox = rnd(), oy = rnd();
      for (let i = 0; i < U.count; i++) {
        const l = [P.getX(i), P.getY(i), P.getZ(i)], a = [0, 1, 2].filter((c) => c !== along).sort((c, d) => Math.abs(N.getComponent(i, c)) - Math.abs(N.getComponent(i, d)))[0];
        U.setXY(i, ox + l[along] * 1.4, oy + l[a] * 1.6);
      }
      return g;
    };
    const dark = mat('pineDark');
    put(new BoxGeometry(s * 0.86, s * 0.94, s * 0.86), 0, s / 2, 0, mat('iron'));
    // boards set back between the posts and rails, with a gap to the dark between them
    for (let i = 0; i < 5; i++) for (const e of [-1, 1]) {
      put(uv(B(s * 0.86, slat * 0.9, t), 0), 0, slat * (i + 0.5), e * s * 0.45, dark);
      put(uv(B(t, slat * 0.9, s * 0.86), 2), e * s * 0.45, slat * (i + 0.5), 0, dark);
    }
    for (const e of [-1, 1]) for (const y of [0.065, 0.935]) {
      put(uv(B(s * 0.86, s * 0.12, s * 0.05), 0), 0, s * y, e * s * 0.478);
      put(uv(B(s * 0.05, s * 0.12, s * 0.86), 2), e * s * 0.478, s * y, 0);
    }
    for (const a of [-1, 1]) for (const c2 of [-1, 1]) put(uv(B(s * 0.1, s, s * 0.1), 1), a * s * 0.462, s / 2, c2 * s * 0.462);
    for (let i = 0; i < 5; i++) put(uv(B(s * 1.03, s * 0.036, slat * 0.92), 0), 0, s, -s / 2 + slat * (i + 0.5));
  };
  crate(0.56, 0, 0, 0, 0.32, 5); crate(0.35, 0.05, 0.575, -0.02, -0.18, 9);
  const g = k.done();
  // ink stencilled on the front of each
  const inkTex = (text, sub) => canvasTex(256, 128, (c) => {
    c.fillStyle = 'rgba(246,232,204,.95)'; c.textAlign = 'center'; c.font = '800 58px "Big Shoulders", sans-serif'; c.fillText(text.toUpperCase(), 128, 62, 236);
    c.font = '600 21px "Big Shoulders", sans-serif'; c.fillText(sub, 128, 98, 236); c.fillRect(20, 74, 216, 3);
    c.globalCompositeOperation = 'destination-out'; const r = mulberry(text.length); for (let i = 0; i < 260; i++) { c.globalAlpha = r() * 0.6; c.fillRect(r() * 256, r() * 128, 1 + r() * 5, 1 + r() * 2); }
  });
  const ink = (text, sub, w) => new Mesh(new PlaneGeometry(w, w * 0.5), new MeshStandardMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, roughness: 1, emissive: 0xffffff, emissiveIntensity: 0.16, emissiveMap: inkTex(text, sub), map: inkTex(text, sub) }));
  const a = ink(names[0], 'THIS SIDE UP', 0.36), b = ink(names[1] || names[0], 'HANDLE WITH CARE', 0.22);
  a.position.set(Math.sin(0.32) * 0.2635, 0.28, Math.cos(0.32) * 0.2635); a.rotation.y = 0.32;
  b.position.set(0.05 + Math.sin(-0.18) * 0.166, 0.75, -0.02 + Math.cos(-0.18) * 0.166); b.rotation.y = -0.18;
  g.add(a, b);
  return g;
}

// three strands plaited over one another, as a strip that repeats along x
const braid = (light, mid, dark, srgb = true) => {
  const t = canvasTex(64, 32, (g) => {
    g.fillStyle = dark; g.fillRect(0, 0, 64, 32);
    for (let i = -1; i < 5; i++) for (const up of [0, 1]) {
      const x = i * 16 + up * 8; g.save(); g.translate(x + 8, up ? 23 : 9); g.rotate(up ? -0.62 : 0.62);
      g.fillStyle = mid; g.beginPath(); g.ellipse(0, 0, 12, 5.4, 0, 0, 7); g.fill();
      g.fillStyle = light; for (const y of [-2.6, 0, 2.6]) g.fillRect(-8, y - 0.6, 16, 1.2); g.restore();
    }
  }, srgb);
  t.wrapS = t.wrapT = 1000; return t;
};

/** A nón lá, the palm-leaf hat of Vietnam. */
export function makeHat() {
  const k = kit(), palm = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.75, color: 0xffffff, emissive: 0x1c1206, map: canvasTex(512, 256, (g, w, h) => {
    const r = mulberry(3); g.fillStyle = '#d9c08a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,238,190' : '120,86,40'},${0.05 + r() * 0.16})`; g.fillRect(r() * w, 0, 1 + r() * 5, h); }
    for (let i = 1; i < 15; i++) { g.fillStyle = 'rgba(92,62,28,.55)'; g.fillRect(0, (i / 15) * h, w, 1.6); g.fillStyle = 'rgba(255,240,200,.35)'; g.fillRect(0, (i / 15) * h + 2, w, 1.2); }
  }), bumpScale: 1.6, bumpMap: canvasTex(512, 256, (g, w, h) => {
    // palm leaves laid from the tip outwards, stitched over bamboo hoops
    const r = mulberry(5); g.fillStyle = '#777'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4) { g.fillStyle = `rgba(255,255,255,${0.1 + r() * 0.35})`; g.fillRect(x, 0, 2, h); g.fillStyle = `rgba(0,0,0,${0.2 + r() * 0.35})`; g.fillRect(x + 3, 0, 1, h); }
    for (let i = 1; i < 16; i++) { const y = (i / 16) * h; g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(0, y - 2, w, 3); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, y + 1, w, 2); for (let x = i % 2 ? 0 : 4; x < w; x += 8) { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x, y - 2, 3, 3); } }
  }, false) });
  k.add(palm, new CylinderGeometry(0.004, 0.2, 0.15, 64, 6, true), 0, 0.075, 0);
  const cane = braid('#c79a5a', '#8f6630', '#2c1a0a'), caneBump = braid('#fff', '#999', '#222', false); cane.repeat.set(26, 1); caneBump.repeat.set(26, 1);
  k.add(new MeshStandardMaterial({ map: cane, bumpMap: caneBump, bumpScale: 1.5, roughness: 0.7 }), new TorusGeometry(0.2, 0.0056, 8, 72), 0, 0, 0, Math.PI / 2);
  const silk = new MeshStandardMaterial({ color: 0xa63a4a, roughness: 0.6, side: DoubleSide });
  k.add(silk, tube([[-0.13, 0.045, 0.02], [-0.09, -0.05, 0.08], [-0.02, -0.1, 0.1], [0.06, -0.06, 0.08], [0.13, 0.045, 0.02]], 0.004, 30, 5));
  return k.done();
}

/** A folded black belt with one gold bar: first Dan. */
export function makeBelt() {
  const k = kit(), black = new MeshStandardMaterial({ color: 0x1d1c1f, roughness: 0.7 }), gold = new MeshStandardMaterial({ color: 0xd9a83c, roughness: 0.55, metalness: 0.2 });
  // a flat band wound into a roll, its end lying in front
  const strip = (pts, w, m) => {
    const p = [], q = [], n = pts.length, t = 0.0021;
    // the side of the band at each point, shared by the pieces that meet there so the roll reads as round
    const N = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(n - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [-(c[1] - a[1]) / l, (c[0] - a[0]) / l]; });
    const at = (i, s, z, nz) => { p.push(pts[i][0] + N[i][0] * t * s, pts[i][1] + N[i][1] * t * s, z); q.push(...(nz ? [0, 0, nz] : [N[i][0] * s, N[i][1] * s, 0])); };
    for (let i = 0; i < n - 1; i++) {
      for (const s of [1, -1]) for (const [j, e] of s > 0 ? [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]] : [[0, -1], [1, 1], [0, 1], [0, -1], [1, -1], [1, 1]]) at(i + j, s, e * w);
      for (const z of [1, -1]) for (const [j, e] of z > 0 ? [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]] : [[0, -1], [1, 1], [1, -1], [0, -1], [0, 1], [1, 1]]) at(i + j, e, z * w, z);
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('normal', new Float32BufferAttribute(q, 3)); g.setAttribute('uv', new Float32BufferAttribute(new Float32Array((p.length / 3) * 2), 2)); k.add(m, g);
  };
  const roll = []; for (let i = 0; i <= 230; i++) { const a = i * 0.16, r = 0.012 + a * 0.00125; roll.push([Math.sin(a) * r, 0.062 - Math.cos(a) * r]); }
  strip(roll, 0.021, black);
  strip([[0, 0.0045], [0.05, 0.004], [0.105, 0.0042], [0.12, 0.0042]], 0.021, black); strip([[0.12, 0.0043], [0.136, 0.0043]], 0.0212, gold); strip([[0.136, 0.0042], [0.16, 0.0042]], 0.021, black);
  return k.done();
}

export function makeTrophy() {
  const k = kit(), silver = new MeshStandardMaterial({ color: 0xb9bcc2, roughness: 0.24, metalness: 0.96 });
  k.add(mat('stone'), new RoundedBoxGeometry(0.09, 0.045, 0.09, 3, 0.004), 0, 0.0225, 0); k.add(mat('brass'), new BoxGeometry(0.05, 0.018, 0.002), 0, 0.022, 0.0455);
  k.add(silver, new LatheGeometry([[0, 0.045], [0.032, 0.046], [0.03, 0.054], [0.011, 0.064], [0.008, 0.09], [0.013, 0.1], [0.02, 0.106], [0.046, 0.135], [0.056, 0.175], [0.06, 0.215], [0.063, 0.218], [0.058, 0.217], [0.052, 0.176], [0.04, 0.137], [0, 0.118]].map((p) => new Vector2(...p)), 48));
  for (const s of [-1, 1]) k.add(silver, tube([[s * 0.052, 0.2, 0], [s * 0.088, 0.205, 0], [s * 0.09, 0.165, 0], [s * 0.045, 0.135, 0]], 0.0042, 24, 8));
  return k.done();
}

/** A jar of brushes and pencils. */
export function makeBrushes() {
  const speck = canvasTex(128, 128, (g) => { const q = mulberry(4); g.fillStyle = '#888'; g.fillRect(0, 0, 128, 128); for (let y = 0; y < 128; y += 3) { g.fillStyle = `rgba(${q() > 0.5 ? '255,255,255' : '0,0,0'},${q() * 0.2})`; g.fillRect(0, y, 128, 2); } for (let i = 0; i < 700; i++) { g.fillStyle = q() > 0.5 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.4)'; g.fillRect(q() * 128, q() * 128, 1 + q() * 2, 1); } }, false);
  const k = kit(), clay = new MeshStandardMaterial({ color: 0x4b7470, roughness: 0.97, bumpMap: speck, bumpScale: 1.4 }), r = mulberry(12);
  k.add(clay, new LatheGeometry([[0, 0.002], [0.034, 0], [0.041, 0.02], [0.04, 0.07], [0.034, 0.088], [0.037, 0.096], [0.033, 0.096], [0.031, 0.088], [0.035, 0.07], [0.034, 0.02], [0, 0.01]].map((p) => new Vector2(...p)), 36));
  const paint = ['#c8662c', '#355a92', '#d9b46a', '#a63a32', '#41724e', '#ded6c4'].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.22 }));      // lacquered handles
  const hair = new MeshStandardMaterial({ color: 0x4a2f1a, roughness: 1 });
  for (let i = 0; i < 9; i++) {
    const a = i * 0.7 + r(), lean = 0.13 + r() * 0.14, l = 0.13 + r() * 0.06;
    const at = (g, m, y) => { g.translate(0, y, 0); g.rotateZ(-lean); g.rotateY(a); g.translate(Math.cos(a) * 0.006, 0.02, -Math.sin(a) * 0.006); k.add(m, g); };
    at(new CylinderGeometry(0.0032, 0.0022, l, 8), paint[i % 6], l / 2);
    if (i % 3) { at(new CylinderGeometry(0.0042, 0.0036, 0.02, 10), mat('brass'), l + 0.01); at(new CapsuleGeometry(0.0046, 0.012, 3, 8).scale(1, 1, 0.7), hair, l + 0.028); }
    else at(new ConeGeometry(0.0032, 0.013, 8), mat('pine'), l + 0.0065);
  }
  return k.done();
}

/** A fan palm in a brass-bound pot. Its leaves stir a little. */
export function makePalm(seed = 4) {
  const k = kit(), r = mulberry(seed), u = { value: 0.001 };
  k.add(mat('stone'), new LatheGeometry([[0, 0], [0.13, 0], [0.17, 0.05], [0.19, 0.27], [0.2, 0.3], [0.18, 0.3], [0.17, 0.26], [0, 0.25]].map((p) => new Vector2(...p)), 40));
  k.add(mat('brass'), new TorusGeometry(0.186, 0.006, 8, 48), 0, 0.22, 0, Math.PI / 2);
  k.add(new MeshStandardMaterial({ color: 0x120c08, roughness: 1 }), new CircleGeometry(0.172, 24), 0, 0.262, 0, -Math.PI / 2);
  const leaf = new MeshStandardMaterial({ color: 0x4f7d4a, roughness: 0.55, side: DoubleSide, emissive: 0x040a05 }), stem = new MeshStandardMaterial({ color: 0x4a5a34, roughness: 0.8 });
  leaf.userData.sway = u;            // see `share` in plain.js
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4 + r() * 0.5, h = 0.55 + r() * 0.75, out = 0.14 + r() * 0.24, tip = [Math.cos(a) * out, 0.26 + h, Math.sin(a) * out];
    k.add(stem, tube([[Math.cos(a) * 0.03, 0.25, Math.sin(a) * 0.03], [Math.cos(a) * out * 0.35, 0.25 + h * 0.6, Math.sin(a) * out * 0.35], tip], 0.0055, 12, 6));
    // a fan of narrow blades, each folded and drooping at the end
    const N = 13, size = 0.22 + r() * 0.1, tilt = 0.55 + r() * 0.5;
    for (let b = 0; b < N; b++) {
      const f = (b / (N - 1) - 0.5) * 3.5, l = size * (0.72 + 0.28 * Math.cos(f)), w = 0.017, p = [];
      const pts = [0, 0.35, 0.7, 1].map((s) => [Math.sin(f) * l * s, Math.cos(f) * l * s, -0.35 * l * s * s, w * (s === 0 ? 0.25 : s === 1 ? 0.02 : s < 0.5 ? 1 : 0.75)]);
      for (let s = 0; s < 3; s++) { const [x0, y0, z0, w0] = pts[s], [x1, y1, z1, w1] = pts[s + 1], cx = Math.cos(f), sx = Math.sin(f);
        for (const e of [-1, 1]) { const A = [x0, y0, z0], B = [x1, y1, z1], C = [x1 + cx * w1 * e, y1 - sx * w1 * e, z1 + w1 * 0.6], D = [x0 + cx * w0 * e, y0 - sx * w0 * e, z0 + w0 * 0.6]; p.push(...(e > 0 ? [A, C, B, A, D, C] : [A, B, C, A, C, D]).flat()); } }
      const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(new Float32Array((p.length / 3) * 2), 2)); g.computeVertexNormals();
      g.rotateX(tilt); g.rotateY(Math.PI / 2 - a); g.translate(...tip); k.add(leaf, g);
    }
  }
  return { group: k.done(), step: (now) => { u.value = 0.001 + (now / 1000) % 3600; } };
}

/** A round rug woven as a compass rose. */
export function makeRug(radius) {
  const S = 512, map = canvasTex(S, S, (g) => {
    const c = S / 2, R = c - 4, ring = (r, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); };
    g.fillStyle = '#3a1512'; g.beginPath(); g.arc(c, c, R, 0, 7); g.fill();
    ring(R - 10, '#b98a45', 5); ring(R - 24, '#16202f', 16); ring(R - 38, '#b98a45', 3);
    g.fillStyle = '#c9a05c'; for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; g.save(); g.translate(c + Math.cos(a) * (R - 24), c + Math.sin(a) * (R - 24)); g.rotate(a + Math.PI / 4); const s = i % 6 ? 3 : 7; g.fillRect(-s / 2, -s / 2, s, s); g.restore(); }
    g.fillStyle = '#1b2a3c'; g.beginPath(); g.arc(c, c, R - 62, 0, 7); g.fill(); ring(R - 62, '#b98a45', 3); ring(R - 112, 'rgba(201,160,92,.45)', 1.5);
    const star = (n, off, long, wide, a1, a2) => { for (let i = 0; i < n; i++) { const a = off + (i / n) * Math.PI * 2, tip = [c + Math.sin(a) * long, c - Math.cos(a) * long];
      [[1, a1], [-1, a2]].forEach(([s, col]) => { g.fillStyle = col; g.beginPath(); g.moveTo(c, c); g.lineTo(...tip); g.lineTo(c + Math.sin(a + s * Math.PI / n) * wide, c - Math.cos(a + s * Math.PI / n) * wide); g.fill(); }); } };
    star(8, Math.PI / 8, R - 118, 40, '#6d2a20', '#4a1a16'); star(4, Math.PI / 4, R - 92, 46, '#9a7236', '#5d4420'); star(4, 0, R - 68, 42, '#ecd9a8', '#b98a45');
    g.fillStyle = '#3a1512'; g.beginPath(); g.arc(c, c, 13, 0, 7); g.fill(); ring(13, '#ecd9a8', 3);
    g.fillStyle = '#ecd9a8'; g.font = '900 44px "Big Shoulders", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    ['N', 'E', 'S', 'W'].forEach((t, i) => { const a = (i * Math.PI) / 2; g.fillText(t, c + Math.sin(a) * (R - 48), c - Math.cos(a) * (R - 48)); });
    // Woven, not printed: the drawing is taken up yarn by yarn, so its lines come out a little
    // ragged and every tuft has its own shade
    const src = g.getImageData(0, 0, S, S), out = g.createImageData(S, S), r = mulberry(21), A = src.data, D = out.data;
    for (let y = 0; y < S; y += 3) for (let x = 0; x < S; x += 2) {
      const sx = Math.min(S - 1, Math.max(0, x + Math.round((r() - 0.5) * 2.2))), sy = Math.min(S - 1, Math.max(0, y + Math.round((r() - 0.5) * 2.2))), q = (sy * S + sx) * 4, v = 0.54 + r() * 0.3;
      const grey = (A[q] * 0.3 + A[q + 1] * 0.55 + A[q + 2] * 0.15) * 0.3;
      for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) { if (y + j >= S) continue; const o = ((y + j) * S + x + i) * 4, e = v * (j === 2 ? 0.7 : 1); for (let c = 0; c < 3; c++) D[o + c] = (A[q + c] * 0.7 + grey) * e; D[o + 3] = 255; }
    }
    g.putImageData(out, 0, 0);
  });
  const pile = canvasTex(128, 128, (g) => {
    const r = mulberry(8);
    for (let y = 0; y < 128; y += 8) for (let x = 0; x < 128; x += 8) { const v = 90 + r() * 70, o = (y / 8) % 2 ? 4 : 0; g.fillStyle = '#1c1c1c'; g.fillRect(x, y, 8, 8); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(x + 4, y + 4, (x + o) % 16 ? 3.8 : 3, 3.4, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 2, y + 2, 3, 2); }
  }, false);
  pile.wrapS = pile.wrapT = 1000; pile.repeat.set(14, 14);
  const THICK = 0.014, BAND = 0.03, inner = radius - BAND;
  const m = new Mesh(new CircleGeometry(inner, 96).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map, bumpMap: pile, bumpScale: 2.2, roughness: 0.94 }));
  m.position.y = THICK;
  // a plaited edge, a touch higher than the pile and rounded down to the floor
  const rope = braid('#7d4c2c', '#4a2013', '#120705'), ropeBump = braid('#fff', '#999', '#111', false); rope.repeat.set(58, 2); ropeBump.repeat.set(58, 2);
  const edge = new Mesh(new TorusGeometry(inner + BAND / 2, BAND * 0.62, 10, 160).rotateX(Math.PI / 2).scale(1, 0.5, 1), new MeshStandardMaterial({ map: rope, bumpMap: ropeBump, bumpScale: 2, roughness: 0.92 }));
  edge.position.y = 0.0085; m.receiveShadow = edge.receiveShadow = true;
  // the floor darkens where the edge meets it
  const W = radius * 2.3, shade = new Mesh(new PlaneGeometry(W, W).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(256, 256, (g, w) => {
    const e = (radius / W) * w, l = g.createRadialGradient(w / 2, w / 2, e * 0.9, w / 2, w / 2, e * 1.13);
    l.addColorStop(0, 'rgba(0,0,0,.9)'); l.addColorStop(0.45, 'rgba(0,0,0,.8)'); l.addColorStop(0.62, 'rgba(0,0,0,.38)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, w, w);
  }) }));
  shade.position.set(0.012, 0.003, 0.02); shade.renderOrder = -1;
  const g = new Group(); g.add(shade, m, edge); return g;
}

// ---------- the hallway ----------
/** The cat goddess in bronze, on a dark stone plinth with a brass plate. */
export function makeStatue(name) {
  const g = new Group(), k = kit();
  k.add(mat('stone'), new RoundedBoxGeometry(0.4, 0.05, 0.4, 3, 0.008), 0, 0.025, 0);
  k.add(mat('stone'), new RoundedBoxGeometry(0.32, 0.9, 0.32, 3, 0.008), 0, 0.5, 0);
  k.add(mat('stone'), new RoundedBoxGeometry(0.38, 0.045, 0.38, 3, 0.008), 0, 0.972, 0);
  k.add(mat('brass'), new BoxGeometry(0.325, 0.008, 0.325), 0, 0.945, 0);
  g.add(k.done());
  const { map, surf } = plaque(name);
  const plate = new Mesh(new PlaneGeometry(0.2, 0.0375), new MeshStandardMaterial({ map, bumpMap: surf, bumpScale: 1.6, roughnessMap: surf, roughness: 1, metalnessMap: surf, metalness: 0.7, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.26 }));
  plate.position.set(0, 0.82, 0.1625); g.add(plate);
  const cat = makeCat({ bronze: true });
  cat.group.scale.setScalar(1.45); cat.group.position.y = 0.995; g.add(cat.group);
  return g;
}

export function makeBench() {
  const k = kit(), hide = mat('hide'), L = 1.7;
  k.add(hide, new RoundedBoxGeometry(L, 0.13, 0.46, 5, 0.045), 0, 0.42, 0);
  for (let i = 0; i < 8; i++) for (const z of [-0.1, 0.1]) k.add(mat('darkBrass'), new SphereGeometry(0.009, 10, 6).scale(1, 0.5, 1), -L / 2 + (L / 8) * (i + 0.5), 0.485, z);
  k.add(mat('oak'), new BoxGeometry(L - 0.04, 0.05, 0.42), 0, 0.335, 0);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { k.add(mat('oak'), new CylinderGeometry(0.026, 0.015, 0.31, 14), x * (L / 2 - 0.1), 0.165, z * 0.16); k.add(mat('brass'), new CylinderGeometry(0.017, 0.015, 0.04, 14), x * (L / 2 - 0.1), 0.02, z * 0.16); }
  return k.done();
}

/** An easel with a blank linen canvas, a stool, and the jar of brushes. */
export function makeEasel() {
  const k = kit(), oak = mat('oak'), g = new Group();
  const leg = (a, b, w = 0.022) => { const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), box = new BoxGeometry(w * 1.7, d.length(), w); const m = new Mesh(box); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); m.updateMatrix(); k.add(oak, box.applyMatrix4(m.matrix)); };
  leg([-0.36, 0, 0.1], [-0.06, 1.82, -0.14]); leg([0.36, 0, 0.1], [0.06, 1.82, -0.14]); leg([0, 0, -0.62], [0, 1.72, -0.15]);
  leg([-0.31, 0.42, 0.05], [0.31, 0.42, 0.05]); leg([-0.36, 0.7, 0.06], [0.36, 0.7, 0.06], 0.03); leg([0, 0.4, 0.05], [0, 1.95, -0.15]);
  k.add(oak, new BoxGeometry(0.76, 0.022, 0.085), 0, 0.725, 0.07);
  const linen = new MeshStandardMaterial({ color: 0xb9ae98, roughness: 0.95 });
  k.add(linen, new BoxGeometry(0.72, 0.9, 0.028), 0, 1.185, 0.0, -0.13);
  g.add(k.done());
  // bare primed linen: nothing drawn, so nothing here can be mistaken for the artist's work
  const face = new Mesh(new PlaneGeometry(0.72, 0.9), new MeshStandardMaterial({ roughness: 0.95, color: new Color(1.3, 1.24, 1.14), map: canvasTex(256, 320, (c, w, h) => {
    c.fillStyle = '#c4b99f'; c.fillRect(0, 0, w, h);
    const r = mulberry(6);
    // the weave: threads of uneven thickness, over and under
    for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(74,58,36,${0.06 + r() * 0.13})`; c.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(74,58,36,${0.05 + r() * 0.12})`; c.fillRect(x, 0, 1, h); }
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r() > 0.5 ? '250,240,214' : '80,62,38'},${0.08 + r() * 0.14})`; const up = r() > 0.5; c.fillRect(r() * w, r() * h, up ? 1 : 6 + r() * 14, up ? 6 + r() * 14 : 1); }
    const e = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.66); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(60,42,20,.28)'); c.fillStyle = e; c.fillRect(0, 0, w, h);
  }) }));
  face.position.set(0, 1.187, 0.0155); face.rotation.x = -0.13; face.receiveShadow = true; g.add(face);
  const s = kit();
  s.add(oak, new CylinderGeometry(0.16, 0.15, 0.035, 36), 0.62, 0.5, 0.16);
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; const b = new CylinderGeometry(0.013, 0.017, 0.5, 10); b.translate(0, 0, 0); b.rotateZ(-0.16); b.rotateY(a); s.add(oak, b, 0.62 + Math.cos(a) * 0.12, 0.243, 0.16 - Math.sin(a) * 0.12); }
  g.add(s.done());
  const jar = makeBrushes(); jar.position.set(0.58, 0.518, 0.14); g.add(jar);
  const pots = kit(); [['#f2a33a', 0.68, 0.2], ['#355a92', 0.7, 0.12], ['#a63a32', 0.64, 0.24]].forEach(([c, x, z]) => { pots.add(mat('iron'), new CylinderGeometry(0.02, 0.019, 0.03, 20), x, 0.533, z); pots.add(new MeshStandardMaterial({ color: c, roughness: 0.25 }), new CircleGeometry(0.0175, 20), x, 0.5485, z, -Math.PI / 2); });
  g.add(pots.done());
  return g;
}
