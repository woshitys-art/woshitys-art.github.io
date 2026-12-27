// The objects that give the rooms their character: the cat, and keepsakes from the places and
// events in the books. Each is a small group with one mesh per material. The pictures of them in
// the library (img/keep) are photographs of these same models, taken by tools/shoot-props.html.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CapsuleGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry,
  DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, LatheGeometry, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, SphereGeometry, SRGBColorSpace, Shape, TextureLoader, TorusGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { mulberry, canvasTex, wood, steel, leather, plaque } from './textures.js';

const shared = {};
const once = (k, make) => (shared[k] ??= make());
const mats = {
  brass: () => new MeshStandardMaterial({ color: 0xb08a48, roughness: 0.36, metalness: 0.92, bumpMap: once('steel', () => steel(256)).surf, bumpScale: 0.15 }),
  darkBrass: () => new MeshStandardMaterial({ color: 0x5a4526, roughness: 0.5, metalness: 0.85 }),
  oak: () => { const t = once('wood', () => wood(256)); return new MeshStandardMaterial({ color: 0xa58d78, map: t.map, bumpMap: t.surf, bumpScale: 1, roughnessMap: t.surf, roughness: 1 }); },
  pine: () => { const t = once('wood', () => wood(256)); return new MeshStandardMaterial({ color: new Color(0xf2d2a4).multiplyScalar(2.4), map: t.map, bumpMap: t.surf, bumpScale: 1.4, roughness: 0.85, emissive: 0x1c120a }); },
  iron: () => new MeshStandardMaterial({ color: 0x25272a, roughness: 0.55, metalness: 0.7 }),
  stone: () => new MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.34, metalness: 0.15 }),
  hide: () => { const t = once('leather', () => leather(256)).surf; return new MeshStandardMaterial({ color: 0x4d2116, bumpMap: t, bumpScale: 0.8, roughness: 0.52 }); },
};
const mat = (k) => once(`m-${k}`, mats[k]);

/** Collects shapes by material, then bakes one mesh for each. */
function kit() {
  const by = new Map();
  const add = (m, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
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
const tube = (pts, r, seg = 40, sides = 8) => new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), seg, r, sides);

// ---------- the cat ----------
const cats = once('cats', () => fetch('models/cats.bin').then((r) => { if (!r.ok) throw new Error('cats'); return r.arrayBuffer(); }).then((buf) => {
  const d = new DataView(buf), out = []; let o = 0;
  for (let m = 0; m < 2; m++) {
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
  return { sitting: out[0], lying: out[1] };
}));

// where the head sits in each pose: the same numbers as in tools/sculpt-cats.mjs
const HEAD = { sitting: { at: [0, 0.358, 0.043], yaw: 0, pitch: 0, roll: 0 }, lying: { at: [-0.150, 0.146, 0.062], yaw: -0.12, pitch: 0.20, roll: 0.07 } };
const TAIL = {
  wrapped: [[0.03, 0.03, -0.13], [0.09, 0.022, -0.115], [0.115, 0.018, -0.03], [0.095, 0.016, 0.055], [0.045, 0.016, 0.098], [0.0, 0.02, 0.105]],
  hanging: [[0.235, 0.05, 0.0], [0.27, 0.03, 0.05], [0.275, -0.02, 0.095], [0.272, -0.11, 0.105], [0.27, -0.2, 0.105], [0.262, -0.27, 0.108], [0.235, -0.31, 0.112]],
  // seen from the side in the window: down over the sill
  sill: [[0, 0.04, -0.13], [-0.03, 0.022, -0.16], [-0.10, 0.016, -0.17], [-0.19, 0.008, -0.16], [-0.222, -0.03, -0.155], [-0.224, -0.11, -0.15], [-0.222, -0.2, -0.145], [-0.224, -0.26, -0.13], [-0.226, -0.285, -0.1]],
};

/**
 * A cat that breathes, blinks and moves its tail. bronze makes a still statue instead.
 * Returns at once; the body appears when its file has arrived. `ready` tells when.
 */
export function makeCat({ pose = 'sitting', tail = 'wrapped', bronze = false, rim = 0xffb876 } = {}) {
  const group = new Group(), body = new Group();
  group.add(body);
  const u = { uT: { value: 0 }, uSway: { value: bronze ? 0 : 1 } };
  const coat = bronze
    ? new MeshStandardMaterial({ color: 0x6b4a26, roughness: 0.38, metalness: 0.88 })
    : new MeshStandardMaterial({ color: 0x100e10, roughness: 0.62 });
  const alive = (withTail) => (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nuniform float uT, uSway;${withTail ? '\nattribute float along;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${withTail
        ? 'float bend = along * along; transformed.x += uSway * bend * (0.038 * sin(uT * 0.9 - along * 1.6) + 0.012 * sin(uT * 2.3)); transformed.y += uSway * bend * 0.012 * (1.0 + sin(uT * 0.9 - along * 1.6 + 1.2));'
        : 'transformed += objectNormal * uSway * 0.0016 * (0.5 + 0.5 * sin(uT * 1.7)) * smoothstep(0.3, 0.15, position.y);'}`);
    // light catching the edge of the fur
    if (!bronze) sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `
      float furEdge = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.6);
      outgoingLight += vec3(${new Color(rim).toArray().map((v) => v.toFixed(3)).join(', ')}) * furEdge * 0.16;
      #include <opaque_fragment>`);
  };
  coat.onBeforeCompile = alive(false); coat.customProgramCacheKey = () => `cat${bronze}${rim}`;
  const tailCoat = coat.clone(); tailCoat.onBeforeCompile = alive(true); tailCoat.customProgramCacheKey = () => `tail${bronze}${rim}`;

  const SEG = 48, SIDES = 10, tg = tube(TAIL[tail], 0.0135, SEG, SIDES);
  {
    const P = tg.attributes.position, along = [], curve = tg.parameters.path, c = new Vector3(), v = new Vector3();
    for (let i = 0; i < P.count; i++) {
      const s = Math.floor(i / (SIDES + 1)) / SEG; along.push(s);
      curve.getPointAt(s, c); v.fromBufferAttribute(P, i).sub(c).multiplyScalar(s > 0.97 ? 0.45 : 1.12 - 0.34 * s).add(c); P.setXYZ(i, v.x, v.y, v.z);
    }
    tg.setAttribute('along', new Float32BufferAttribute(along, 1));
  }
  body.add(new Mesh(tg, tailCoat));

  // the face: eyes with slit pupils, a nose, whiskers
  const H = HEAD[pose], face = new Group(), lids = [];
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
    trimK.add(gold, new TorusGeometry(0.0455, 0.0038, 10, 40), -0.118, 0.112, 0.032, 1.05, 0.62);
    trimK.add(gold, new CylinderGeometry(0.0095, 0.0095, 0.003, 20), -0.138, 0.083, 0.071, Math.PI / 2 - 0.2, 0.1);
  }
  body.add(trimK.done());
  body.traverse((o) => { if (o.isMesh && !o.material.isMeshBasicMaterial) { o.castShadow = true; o.receiveShadow = !bronze; } });
  body.visible = false;
  const ready = cats.then((g) => {
    const m = new Mesh(g[pose], coat); m.castShadow = true; m.receiveShadow = true; body.add(m); body.visible = true;
    return m;
  }).catch(() => null);

  let nextBlink = 2, joy = 0;
  return {
    group, ready,
    /** a stroke: the eyes close slowly and the tail quickens */
    pet(now) { joy = now / 1000 + 3.2; },
    step(now) {
      const t = now / 1000, happy = joy > t;
      u.uT.value = (u.uT.value + (happy ? 0.034 : 0.0166)) % 3600;
      let open = 1;
      if (happy) open = 1 - Math.min(1, MathUtils.smoothstep(joy - t, 0, 0.5) * MathUtils.smoothstep(3.2 - (joy - t), 0, 0.6)) * 0.93;
      else if (t > nextBlink) { const k = (t - nextBlink) / 0.24; open = k < 1 ? Math.abs(k * 2 - 1) : 1; if (k > 1) nextBlink = t + 2.5 + ((t * 7.3) % 4); }
      lids.forEach((e) => { e.scale.y = 0.86 * Math.max(0.05, open); });
    },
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
  const box = new MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), rnd = mulberry(8);
  const cols = ['#c8662c', '#2f6f73', '#d9b46a', '#355a92', '#a63a32', '#cfc8ba', '#41724e'].map((c) => new Color(c));
  for (let x = 0; x < 8; x++) for (let z = 0; z < 4; z++) for (let y = 0; y < 3 + (x % 3 === 1 ? 1 : 0) - (x > 6 ? 1 : 0); y++) {
    const g = new BoxGeometry(0.0305, 0.0118, 0.0128).toNonIndexed(), c = cols[Math.floor(rnd() * cols.length)], a = [];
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
    const c = Math.cos(turn), n = Math.sin(turn), put = (g, px, py, pz) => { g.rotateY(turn); k.add(pine, g, x + px * c + pz * n, y + py, z - px * n + pz * c); };
    const rnd = mulberry(seed), slat = s / 5, t = s * 0.036;
    const uv = (g, u) => { const a = g.attributes.uv; const ox = rnd(), oy = rnd(); for (let i = 0; i < a.count; i++) a.setXY(i, ox + a.getX(i) * u, oy + a.getY(i) * 0.12); return g; };
    put(uv(new BoxGeometry(s * 0.95, s * 0.98, s * 0.95), 0.1), 0, s / 2, 0);
    for (let i = 0; i < 5; i++) for (const f of [0, 1]) for (const e of [-1, 1]) {
      const g = uv(new BoxGeometry(f ? t : s, slat * 0.93, f ? s : t), 0.8);
      put(g, f ? e * s / 2 : 0, slat * (i + 0.5), f ? 0 : e * s / 2);
    }
    for (let i = 0; i < 5; i++) put(uv(new BoxGeometry(s * 1.03, t, slat * 0.93), 0.8), 0, s, -s / 2 + slat * (i + 0.5));
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const f of [0, 1]) put(uv(new BoxGeometry(f ? t : slat * 0.8, s, f ? slat * 0.8 : t), 0.5), f ? a * (s / 2 + t) : a * (s / 2 - slat * 0.4), s / 2, f ? b * (s / 2 - slat * 0.4) : b * (s / 2 + t));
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
  const a = ink(names[0], 'THIS SIDE UP', 0.34), b = ink(names[1] || names[0], 'HANDLE WITH CARE', 0.22);
  a.position.set(Math.sin(0.32) * 0.293, 0.28, Math.cos(0.32) * 0.293); a.rotation.y = 0.32;
  b.position.set(0.05 + Math.sin(-0.18) * 0.183, 0.75, -0.02 + Math.cos(-0.18) * 0.183); b.rotation.y = -0.18;
  g.add(a, b);
  return g;
}

/** A nón lá, the palm-leaf hat of Vietnam. */
export function makeHat() {
  const k = kit(), palm = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.75, color: 0xffffff, emissive: 0x1c1206, map: canvasTex(512, 256, (g, w, h) => {
    const r = mulberry(3); g.fillStyle = '#d9c08a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,238,190' : '120,86,40'},${0.05 + r() * 0.16})`; g.fillRect(r() * w, 0, 1 + r() * 5, h); }
    for (let i = 1; i < 15; i++) { g.fillStyle = 'rgba(92,62,28,.55)'; g.fillRect(0, (i / 15) * h, w, 1.6); g.fillStyle = 'rgba(255,240,200,.35)'; g.fillRect(0, (i / 15) * h + 2, w, 1.2); }
  }) });
  k.add(palm, new CylinderGeometry(0.004, 0.2, 0.15, 64, 6, true), 0, 0.075, 0);
  k.add(mat('darkBrass'), new TorusGeometry(0.2, 0.0028, 6, 64), 0, 0, 0, Math.PI / 2);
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
  const k = kit(), clay = new MeshStandardMaterial({ color: 0x2f5a5c, roughness: 0.28 }), r = mulberry(12);
  k.add(clay, new LatheGeometry([[0, 0.002], [0.034, 0], [0.041, 0.02], [0.04, 0.07], [0.034, 0.088], [0.037, 0.096], [0.033, 0.096], [0.031, 0.088], [0.035, 0.07], [0.034, 0.02], [0, 0.01]].map((p) => new Vector2(...p)), 36));
  const paint = ['#c8662c', '#355a92', '#d9b46a', '#a63a32', '#41724e', '#ded6c4'].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.55 }));
  const hair = new MeshStandardMaterial({ color: 0x3a2414, roughness: 0.9 });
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
    g.fillStyle = '#ecd9a8'; g.font = '800 34px "Big Shoulders", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    ['N', 'E', 'S', 'W'].forEach((t, i) => { const a = (i * Math.PI) / 2; g.fillText(t, c + Math.sin(a) * (R - 48), c - Math.cos(a) * (R - 48)); });
    // the weave, and years of feet
    const r = mulberry(21); for (let y = 0; y < S; y += 2) { g.fillStyle = `rgba(0,0,0,${0.1 + r() * 0.12})`; g.fillRect(0, y, S, 1); } for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,220,170' : '0,0,0'},${r() * 0.07})`; g.fillRect(r() * S, r() * S, 2 + r() * 16, 1); }
  });
  const weave = canvasTex(64, 64, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#aaa' : '#555'; g.fillRect(x * 4, y * 4, 4, 4); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x * 4 + 1, y * 4 + 1, 2, 2); } }, false);
  weave.wrapS = weave.wrapT = 1000; weave.repeat.set(18, 18);
  const m = new Mesh(new CircleGeometry(radius, 96).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map, bumpMap: weave, bumpScale: 0.9, roughness: 0.95 }));
  const edge = new Mesh(new TorusGeometry(radius - 0.004, 0.008, 6, 96).rotateX(Math.PI / 2), new MeshStandardMaterial({ color: 0x2a100d, roughness: 1 }));
  m.position.y = 0.011; edge.position.y = 0.006; m.receiveShadow = edge.receiveShadow = true;
  const g = new Group(); g.add(m, edge); return g;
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
  const plate = new Mesh(new PlaneGeometry(0.2, 0.0375), new MeshStandardMaterial({ map, bumpMap: surf, bumpScale: 1.6, roughnessMap: surf, roughness: 1, metalness: 0.8, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.18 }));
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

/** An easel with a primed canvas, a stool, and the jar of brushes: someone has just stepped away. */
export function makeEasel() {
  const k = kit(), oak = mat('oak'), g = new Group();
  const leg = (a, b, w = 0.022) => { const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), box = new BoxGeometry(w * 1.7, d.length(), w); const m = new Mesh(box); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); m.updateMatrix(); k.add(oak, box.applyMatrix4(m.matrix)); };
  leg([-0.36, 0, 0.1], [-0.06, 1.82, -0.14]); leg([0.36, 0, 0.1], [0.06, 1.82, -0.14]); leg([0, 0, -0.62], [0, 1.72, -0.15]);
  leg([-0.31, 0.42, 0.05], [0.31, 0.42, 0.05]); leg([-0.36, 0.7, 0.06], [0.36, 0.7, 0.06], 0.03); leg([0, 0.4, 0.05], [0, 1.95, -0.15]);
  k.add(oak, new BoxGeometry(0.76, 0.022, 0.085), 0, 0.725, 0.07);
  const linen = new MeshStandardMaterial({ color: 0xb9ae98, roughness: 0.95 });
  k.add(linen, new BoxGeometry(0.72, 0.9, 0.028), 0, 1.185, 0.0, -0.13);
  g.add(k.done());
  // only the first pencil lines and a few tried colours: the picture itself is still to come
  const face = new Mesh(new PlaneGeometry(0.72, 0.9), new MeshStandardMaterial({ roughness: 0.95, color: new Color(1.5, 1.42, 1.3), map: canvasTex(410, 512, (c, w, h) => {
    c.fillStyle = '#cfc5b0'; c.fillRect(0, 0, w, h);
    const r = mulberry(6); for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${r() > 0.5 ? '255,250,235' : '90,76,54'},${r() * 0.09})`; c.fillRect(r() * w, r() * h, r() > 0.5 ? 9 : 1, r() > 0.5 ? 1 : 9); }
    const pencil = (fn, n = 3, a = 0.5) => { for (let i = 0; i < n; i++) { c.save(); c.translate((r() - 0.5) * 4, (r() - 0.5) * 4); c.strokeStyle = `rgba(58,48,42,${a * (0.5 + r() * 0.5)})`; c.lineWidth = 1.5; c.beginPath(); fn(); c.stroke(); c.restore(); } };
    pencil(() => c.ellipse(205, 210, 92, 82, 0, 0, 7)); pencil(() => { c.moveTo(205, 110); c.quadraticCurveTo(216, 220, 205, 320); }, 2, 0.3); pencil(() => { c.moveTo(108, 218); c.quadraticCurveTo(205, 236, 302, 218); }, 2, 0.3);
    pencil(() => { c.moveTo(128, 158); c.lineTo(122, 78); c.lineTo(182, 130); }); pencil(() => { c.moveTo(282, 158); c.lineTo(290, 78); c.lineTo(228, 130); });
    pencil(() => c.ellipse(168, 215, 20, 13, 0.1, 0, 7), 2); pencil(() => c.ellipse(242, 215, 20, 13, -0.1, 0, 7), 2); pencil(() => { c.moveTo(140, 282); c.quadraticCurveTo(110, 380, 96, 470); c.moveTo(270, 282); c.quadraticCurveTo(312, 380, 322, 470); }, 3, 0.4);
    [['#f2a33a', 338, 448], ['#355a92', 366, 440], ['#a63a32', 352, 472]].forEach(([col, x, y]) => { c.fillStyle = col; for (let i = 0; i < 16; i++) { c.globalAlpha = 0.35; c.beginPath(); c.ellipse(x + (r() - 0.5) * 14, y + (r() - 0.5) * 8, 9 + r() * 7, 4 + r() * 4, r(), 0, 7); c.fill(); } c.globalAlpha = 1; });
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
