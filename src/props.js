// The objects that give the rooms their character: the cat, and keepsakes from the places and
// events in the books. Each is a small group with one mesh per material. The pictures of them in
// the library (img/keep) are photographs of these same models, taken by tools/shoot-props.html.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CapsuleGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, Euler,
  DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedBufferGeometry, LatheGeometry, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial,
  PlaneGeometry, Quaternion, RepeatWrapping, SphereGeometry, SRGBColorSpace, Shape, TextureLoader, TorusGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3,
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
const cats = () => once('cats', () => fetch('models/cats.bin').then((r) => { if (!r.ok) throw new Error('cats'); return r.arrayBuffer(); }).then((buf) => {
  const d = new DataView(buf), out = []; let o = 0;
  for (let m = 0; m < 4; m++) {
    const n = d.getUint32(o, true), t = d.getUint32(o + 4, true); o += 8;
    const p = new Int16Array(buf, o, n * 3); o += n * 6 + ((4 - ((n * 6) % 4)) % 4);
    const ix = new Uint16Array(buf, o, t); o += t * 2 + (t % 2 ? 2 : 0);
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(Float32Array.from(p, (v) => v / 50000), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2), 2));
    g.setIndex(new BufferAttribute(ix, 1));
    g.computeVertexNormals();
    out.push(g);
  }
  return { sitting: { skin: out[0], fur: out[2] }, lying: { skin: out[1], fur: out[3] } };
}));

// where the head sits in each pose: the same numbers as in tools/sculpt-cats.mjs
const HEAD = { sitting: { at: [0, 0.358, 0.043], yaw: 0, pitch: 0, roll: 0 }, lying: { at: [-0.150, 0.146, 0.062], yaw: -0.12, pitch: 0.20, roll: 0.07 } };
const TAIL = {
  wrapped: [[0.03, 0.03, -0.13], [0.09, 0.022, -0.115], [0.115, 0.018, -0.03], [0.095, 0.016, 0.055], [0.045, 0.016, 0.098], [0.0, 0.02, 0.105]],
  hanging: [[0.2, 0.075, -0.012], [0.262, 0.06, -0.006], [0.284, 0.034, 0.045], [0.278, -0.02, 0.095], [0.272, -0.11, 0.105], [0.27, -0.2, 0.105], [0.262, -0.27, 0.108], [0.235, -0.31, 0.112]],
  // seen from the side in the window: down over the sill
  sill: [[0, 0.04, -0.13], [-0.03, 0.022, -0.16], [-0.10, 0.016, -0.17], [-0.19, 0.008, -0.16], [-0.222, -0.03, -0.155], [-0.224, -0.11, -0.15], [-0.222, -0.2, -0.145], [-0.224, -0.26, -0.13], [-0.226, -0.285, -0.1]],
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
#ifdef FUR_SHELL
attribute float aShell;
#endif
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
}`;
const FUR_FRAG = `
uniform sampler2D tStrand;
uniform vec3 uRim; uniform float uRimEdge;
varying vec3 vFurP, vFurN; varying float vShell; varying vec2 vFurL;
float strand(vec3 p, vec3 n) {
  vec3 w = pow(abs(n), vec3(6.0)); w /= w.x + w.y + w.z; p *= 6.5;
  float down = texture2D(tStrand, p.zy).r * w.x + texture2D(tStrand, p.xz).r * w.y + texture2D(tStrand, p.xy).r * w.z;
  #ifdef FUR_ALONG_X
  return mix(texture2D(tStrand, p.zy).r * w.x + texture2D(tStrand, p.zx).r * w.y + texture2D(tStrand, p.yx).r * w.z, down, vFurL.y);
  #else
  return down;
  #endif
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

/** The tail: thick where it leaves the body, tapering to a rounded tip. */
function makeTail(points, SEG = 56, SIDES = 12) {
  const g = tube(points, 1, SEG, SIDES), P = g.attributes.position, curve = g.parameters.path, along = [], c = new Vector3(), v = new Vector3();
  for (let i = 0; i < P.count; i++) {
    const s = Math.floor(i / (SIDES + 1)) / SEG, tip = Math.min(1, (1 - s) / 0.035); along.push(s);
    const r = MathUtils.lerp(0.0205, 0.0125, MathUtils.smoothstep(s, 0, 0.3)) * (1 - 0.3 * s) * Math.sqrt(Math.max(0.0004, 1 - (1 - tip) ** 2));
    curve.getPointAt(s, c); v.fromBufferAttribute(P, i).sub(c).multiplyScalar(r).add(c); P.setXYZ(i, v.x, v.y, v.z);
  }
  g.setAttribute('along', new Float32BufferAttribute(along, 1));
  return g;
}

// how she idles in each place: the tail's direction and period, how far the head drifts, and a
// starting point in the cycle so that no two cats move together
const IDLE = {
  sill: { sway: [0, 0, 0.03], curl: [-0.02, 0.05, 0.012], period: 9, head: 0.105, from: 0 },
  hanging: { sway: [0.04, 0, 0], curl: [-0.012, 0.03, 0], period: 12, head: 0.07, from: 2.1 },
  wrapped: { sway: [0, 0, 0], curl: [0, 0, 0], period: 10, head: 0, from: 0 },
};

/**
 * A cat that breathes, blinks, flicks an ear, looks about and moves its tail. bronze makes a still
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
    uRim: { value: new Color(look.rim).multiplyScalar(look.rimGain) }, uRimEdge: { value: look.rimEdge }, tStrand: { value: bronze ? null : strandTex() },
  };
  const fur = (shell) => {
    const m = new MeshPhysicalMaterial({ color: 0x141114, roughness: look.roughness, sheen: look.sheen, sheenRoughness: 0.65, sheenColor: new Color(look.sheenColor).multiplyScalar(look.bloom), specularIntensity: 0.5 });
    m.defines = { ...m.defines, ...(shell && { FUR_SHELL: '' }), ...(pose === 'lying' && { FUR_ALONG_X: '' }) };
    if (shell) { m.transparent = true; m.depthWrite = false; }
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>${FUR_VERT}`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          vec3 furAt = position; vFurP = position; vFurN = normal; vFurL = aFur; vShell = 0.0;
          #ifdef FUR_SHELL
          vShell = aShell; furAt += (normal + uFlow * aShell) * aFur.x * aShell;
          #endif
          live(furAt, objectNormal);`)
        .replace('#include <begin_vertex>', 'vec3 transformed = furAt;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>${FUR_FRAG}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float hairs = strand(vFurP, normalize(vFurN));
          diffuseColor.rgb *= 0.55 + 0.9 * hairs;
          #ifdef FUR_SHELL
          // wider steps when the strands are too small to see, so she never shimmers
          float soft = 0.16 + 0.3 * smoothstep(0.0004, 0.003, length(fwidth(vFurP)));
          diffuseColor.a = smoothstep(-soft, soft, hairs - 0.12 - vShell * 0.62) * (1.0 - 0.45 * vShell) * smoothstep(0.0, 0.0016, vFurL.x);
          if (diffuseColor.a < 0.02) discard;
          #endif`)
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
    m.customProgramCacheKey = () => `fur${pose}${shell}`;
    return m;
  };

  // the face: eyes with slit pupils, a nose, whiskers
  const face = new Group(), lids = [];
  face.position.set(...H.at); face.rotation.set(H.pitch, H.yaw, H.roll, 'YXZ');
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
  body.add(trimK.done());
  body.traverse((o) => { if (o.isMesh && !o.material.isMeshBasicMaterial) { o.castShadow = true; o.receiveShadow = !bronze; } });
  body.visible = false;
  const ready = Promise.resolve(after).then(cats).then((g) => {       // `after`: files that matter more
    const shape = furry(g[pose].skin, makeTail(TAIL[tail]), pose);
    const m = new Mesh(shape, bronze ? new MeshStandardMaterial({ color: 0x6b4a26, roughness: 0.38, metalness: 0.88 }) : fur(false));
    m.castShadow = m.receiveShadow = true; body.add(m);
    if (!bronze) {
      const coarse = furry(g[pose].fur, makeTail(TAIL[tail], 32, 8), pose), layers = new InstancedBufferGeometry(); layers.setIndex(coarse.index);
      for (const k of Object.keys(coarse.attributes)) layers.setAttribute(k, coarse.attributes[k]);
      layers.setAttribute('aShell', new InstancedBufferAttribute(Float32Array.from({ length: SHELLS }, (_, i) => (i + 1) / SHELLS), 1));
      layers.instanceCount = SHELLS;
      const tips = new Mesh(layers, fur(true)); tips.receiveShadow = true; body.add(tips);
    }
    body.visible = true;
    return m;
  }).catch(() => null);

  let was = 0, joy = 0, phase = idle.from;
  let blink = 2, slow = false, flick = 3 + Math.random() * 4, side = 1;
  return {
    group, ready,
    /** a stroke: the eyes close slowly and the tail quickens */
    pet(now) { joy = now / 1000 + 3.2; },
    step(now) {
      const t = now / 1000, dt = Math.min(0.1, Math.max(0, t - was)), happy = joy > t; was = t;
      u.uBreath.value = 0.02 * Math.sin(t * 1.4 + idle.from);
      phase = (phase + dt * (Math.PI * 2 / idle.period) * (happy ? 2.2 : 1)) % (Math.PI * 2); u.uTail.value.x = phase;
      // two slow waves that rarely agree, so the head wanders and never repeats itself
      const drift = idle.head * (0.65 * Math.sin(t * 0.23 + idle.from) + 0.35 * Math.sin(t * 0.61));
      u.uHead.value = drift; face.rotation.y = H.yaw + drift;
      const f = (t - flick) / 0.42;
      if (f > 1) { flick = t + 5 + Math.random() * 5; side = Math.random() < 0.5 ? 0 : 1; }
      const e = f > 0 && f < 1 ? 0.5 * Math.sin(f * Math.PI) * Math.abs(Math.cos(f * Math.PI * 1.5)) : 0;
      u.uEar.value.set(side ? e : 0, side ? 0 : e);
      let open = 1;
      if (happy) open = 1 - Math.min(1, MathUtils.smoothstep(joy - t, 0, 0.5) * MathUtils.smoothstep(3.2 - (joy - t), 0, 0.6)) * 0.93;
      else if (t > blink) { const k = (t - blink) / (slow ? 1.8 : 0.24); open = k < 1 ? MathUtils.smoothstep(Math.abs(k * 2 - 1), 0, slow ? 0.8 : 1) : 1; if (k > 1) { blink = t + 2.5 + Math.random() * 4; slow = Math.random() < 0.3; } }
      lids.forEach((l) => { l.scale.y = 0.86 * Math.max(0.05, open); });
    },
    /** For the photographs in the library: hold her still with an ear turned or the eyes partly shut. */
    hold({ ear = 0, open = 1 } = {}) { u.uEar.value.set(ear, 0); lids.forEach((l) => { l.scale.y = 0.86 * Math.max(0.05, open); }); },
  };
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
  return { group: g, ball };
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
  const k = kit(), r = mulberry(seed), u = { value: 0 };
  k.add(mat('stone'), new LatheGeometry([[0, 0], [0.13, 0], [0.17, 0.05], [0.19, 0.27], [0.2, 0.3], [0.18, 0.3], [0.17, 0.26], [0, 0.25]].map((p) => new Vector2(...p)), 40));
  k.add(mat('brass'), new TorusGeometry(0.186, 0.006, 8, 48), 0, 0.22, 0, Math.PI / 2);
  k.add(new MeshStandardMaterial({ color: 0x120c08, roughness: 1 }), new CircleGeometry(0.172, 24), 0, 0.262, 0, -Math.PI / 2);
  const leaf = new MeshStandardMaterial({ color: 0x4f7d4a, roughness: 0.55, side: DoubleSide, emissive: 0x040a05 }), stem = new MeshStandardMaterial({ color: 0x4a5a34, roughness: 0.8 });
  leaf.onBeforeCompile = (sh) => { sh.uniforms.uT = u; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat lift = max(0.0, position.y - 0.4); transformed.x += lift * 0.02 * sin(uT * 0.7 + position.z * 5.0); transformed.z += lift * 0.016 * sin(uT * 0.9 + position.x * 6.0);'); };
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
  return { group: k.done(), step: (now) => { u.value = (now / 1000) % 3600; } };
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
