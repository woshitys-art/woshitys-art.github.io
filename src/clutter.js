// The small things that make the rooms look used: cans of film, cables, maps, a coat left on a
// bench. All of them are dark and matt so the screens, the paintings and the books keep the eye.
// None answers a click, none throws a shadow map shadow, and each piece is one mesh per material.
import {
  AdditiveBlending, BoxGeometry, CircleGeometry, Color, CylinderGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RingGeometry, SphereGeometry, SRGBColorSpace, TextureLoader, TorusGeometry, Vector2,
} from 'three';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { kit, mat, tube } from './props.js';
import { canvasTex, contact, mulberry } from './textures.js';

const cache = {};
const own = (k, o) => (cache[k] ??= new MeshStandardMaterial(o));
const tin = () => own('tin', { color: 0x4a4d50, roughness: 0.55, metalness: 0.75 });
const paper = () => own('paper', { color: 0x9a8c70, roughness: 0.95 });
const rubber = () => own('rubber', { color: 0x0c0c0e, roughness: 0.85 });
const dullBrass = () => own('dullBrass', { color: 0x6d5430, roughness: 0.52, metalness: 0.85 });
const still = (g) => { g.traverse((o) => { if (o.isMesh) o.castShadow = false; }); return g; };
const lathe = (pts, seg = 32) => new LatheGeometry(pts.map((p) => new Vector2(...p)), seg);

/** A soft dark patch on the floor, so a thing without a shadow of its own still stands on it. */
export function ground(w, d = w, strength = 0.75) {
  const m = new Mesh(new PlaneGeometry(w, d).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: (cache.ground ??= contact([[0.5, 0.5, 0.5, 0.8], [0.5, 0.5, 0.32, 0.7]], 128)), transparent: true, opacity: strength, depthWrite: false }));
  m.position.y = 0.005; m.renderOrder = -1;
  return m;
}

// ---------- the projector room ----------
/** Cans of 16 mm film: a stack, and one leaning on it. */
export function makeCans() {
  const k = kit(), r = mulberry(31);
  let y = 0;
  const can = (R, x, y0, z, rx = 0, rz = 0) => {
    k.add(tin(), lathe([[0, 0], [R - 0.004, 0], [R, 0.004], [R, 0.02], [R + 0.004, 0.021], [R + 0.004, 0.036], [R - 0.004, 0.041], [R * 0.72, 0.041], [R * 0.7, 0.037], [0, 0.037]], 40), x, y0, z, rx, 0, rz);
  };
  for (let i = 0; i < 6; i++) {
    const R = i < 4 ? 0.17 : 0.125, x = (r() - 0.5) * 0.025, z = (r() - 0.5) * 0.025;
    can(R, x, y, z);
    // a strip of cloth tape with the reel number, long since rubbed off
    if (i % 2) k.add(paper(), new CylinderGeometry(R + 0.0048, R + 0.0048, 0.012, 10, 1, true, 0.3 + i * 0.2, 0.5), x, y + 0.029, z);
    y += 0.0425;
  }
  can(0.17, 0.215, 0.165, 0.05, 0, -1.32);
  const g = still(k.done()); g.add(ground(0.8)); return g;
}

/** Cable from the projector: a coil on the floor, then along to a socket. Points are on the floor. */
export function makeCable(path, coil, socket) {
  const k = kit(), R = 0.15, turns = [];
  for (let i = 0; i <= 90; i++) { const a = i * 0.22, r = R + 0.014 * Math.sin(i * 0.37); turns.push([coil[0] + Math.cos(a) * r, 0.012 + 0.0095 * (a / 6.283), coil[1] + Math.sin(a) * r]); }
  k.add(rubber(), tube(turns, 0.0085, 260, 5));
  k.add(rubber(), tube([...path.in.map(([x, z]) => [x, 0.01, z]), turns[0]], 0.0085, 60, 5));
  k.add(rubber(), tube([turns.at(-1), ...path.out.map(([x, z]) => [x, 0.01, z]), [socket[0] * 0.985, 0.05, socket[2] * 0.985], [socket[0] * 0.985, socket[1] - 0.05, socket[2] * 0.985]], 0.0085, 90, 5));
  const g = still(k.done()); const s = ground(0.62, 0.62, 0.6); s.position.set(coil[0], 0.005, coil[1]); g.add(s); return g;
}

/** A wall socket with a plug in it, and a brass pipe going up from it. Faces +z. */
export function makeSocket(up) {
  const k = kit();
  k.add(mat('iron'), new RoundedBoxGeometry(0.12, 0.12, 0.035, 2, 0.006), 0, 0, 0.018);
  k.add(rubber(), new CylinderGeometry(0.022, 0.026, 0.045, 14), 0, 0, 0.055, Math.PI / 2);
  k.add(dullBrass(), new CylinderGeometry(0.014, 0.014, up, 10), 0, up / 2 + 0.05, 0.022);
  for (let y = 0.4; y < up; y += 0.75) k.add(mat('iron'), new BoxGeometry(0.07, 0.022, 0.016), 0, y, 0.018);
  return still(k.done());
}
/** Brass conduit following the curved wall from one angle to another, clipped every so often. */
export function makeConduit(radius, from, to) {
  const k = kit(), arc = to - from;
  k.add(dullBrass(), new TorusGeometry(radius, 0.014, 6, 60, arc), 0, 0, 0, Math.PI / 2, -from);
  const n = Math.round((arc * radius) / 0.85);
  for (let i = 0; i <= n; i++) { const a = from + (arc * i) / n, box = i % 3 === 0; k.add(mat('iron'), box ? new RoundedBoxGeometry(0.05, 0.085, 0.085, 2, 0.006) : new BoxGeometry(0.03, 0.06, 0.02), Math.cos(a) * radius, 0, Math.sin(a) * radius, 0, -a); }
  return still(k.done());
}

/** A framed sheet: thin dark wood, no glass. */
export function makeMap(src, w, h) {
  const k = kit(), t = 0.022, wood = own('frame', { color: 0x1c130c, roughness: 0.6 });
  for (const s of [-1, 1]) { k.add(wood, new BoxGeometry(w + t * 2, t, 0.03), 0, s * (h + t) / 2, 0.015); k.add(wood, new BoxGeometry(t, h, 0.03), s * (w + t) / 2, 0, 0.015); }
  const g = still(k.done()), map = new TextureLoader().load(src); map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
  const m = new Mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({ map, color: 0xb8b0a0, roughness: 0.95, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.035 })); m.position.z = 0.008; g.add(m);
  return g;
}

/**
 * Instant photos and two notes pinned to the wall. `photos` are addresses of real pictures; call
 * fill() once the room is up, so they never hold up its first frame.
 */
export function makePolaroids(photos) {
  const n = photos.length, W = 512, H = 128, cell = 102, g = new Group();
  if (!n) return { group: g, fill() {} };
  let ctx;
  const map = canvasTex(W, H, (c) => { ctx = c; c.fillStyle = '#d2cab8'; c.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { c.fillStyle = '#23201c'; c.fillRect(i * cell + 13, 13, cell - 26, 76); } });
  const m = new MeshStandardMaterial({ map, color: 0xa9a296, roughness: 0.7, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.05 });
  const k = kit(), tape = own('tape', { color: 0x8d7c58, roughness: 0.9, transparent: true, opacity: 0.82 }), pin = own('pin', { color: 0x9a7434, roughness: 0.35, metalness: 0.9 });
  const soft = new MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(64, 64, (c, w) => { c.filter = 'blur(5px)'; c.fillStyle = 'rgba(0,0,0,.85)'; c.fillRect(11, 11, w - 22, w - 22); }) });
  // each hangs a little differently: its own height, a tilt of three to six degrees, tape or a tack
  const LIFT = [0.045, -0.075, 0.07, -0.03, 0.085], TILT = [-4.2, 3.4, -3.1, 5.6, -5], GAP = [0, 0.235, 0.44, 0.7, 0.925];
  const hang = (m, geo, x, y, z, tilt, h, taped) => {
    const t = (tilt * Math.PI) / 180, up = h / 2 - 0.012, tx = x - Math.sin(t) * up, ty = y + Math.cos(t) * up, w = geo.parameters.width;
    k.add(soft, new PlaneGeometry(w * 1.42, h * 1.36), x + 0.012, y - 0.016, z - 0.004, 0, 0, t);
    k.add(m, geo, x, y, z, 0, 0, t);
    if (taped) k.add(tape, new PlaneGeometry(0.075, 0.026), tx, ty + 0.006, z + 0.002, 0, 0, t + 0.12);
    else { k.add(pin, new CylinderGeometry(0.0085, 0.0085, 0.003, 12), tx, ty, z + 0.004, Math.PI / 2); k.add(pin, new SphereGeometry(0.0055, 10, 6), tx, ty, z + 0.007); }
  };
  const mid = GAP[n - 1] / 2;
  photos.forEach((_, i) => {
    const p = new PlaneGeometry(0.18, 0.226), uv = p.attributes.uv; for (let v = 0; v < 4; v++) uv.setX(v, ((i + uv.getX(v)) * cell) / W);
    hang(m, p, GAP[i] - mid, LIFT[i], 0.008 + i * 0.0012, TILT[i], 0.226, i % 2 === 0);
  });
  hang(paper(), new PlaneGeometry(0.13, 0.13), -mid - 0.2, -0.05, 0.008, 5.2, 0.13, false); hang(paper(), new PlaneGeometry(0.12, 0.14), mid + 0.19, -0.04, 0.008, -3.6, 0.14, true);
  g.add(still(k.done()));
  return {
    group: g,
    fill() {
      photos.forEach((src, i) => { const img = new Image(); img.onload = () => {
        const w = cell - 26, h = 76, s = Math.max(w / img.width, h / img.height), x = i * cell + 13;
        ctx.save(); ctx.beginPath(); ctx.rect(x, 13, w, h); ctx.clip(); ctx.filter = 'sepia(.35) brightness(.85)'; ctx.drawImage(img, x + (w - img.width * s) / 2, 13 + (h - img.height * s) * 0.3, img.width * s, img.height * s); ctx.restore(); map.needsUpdate = true;
      }; img.src = src; });
    },
  };
}

/** A low stool with a mug and a notebook left open on it. */
export function makeStool() {
  const k = kit(), oak = mat('oak'), h = 0.46, mug = own('mug', { color: 0x31424a, roughness: 0.4 });
  k.add(oak, new CylinderGeometry(0.17, 0.16, 0.032, 32), 0, h, 0);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6, c = Math.cos(a), s = Math.sin(a); k.add(oak, tube([[c * 0.11, h - 0.01, s * 0.11], [c * 0.165, 0, s * 0.165]], 0.013, 1, 8)); }
  k.add(oak, new TorusGeometry(0.142, 0.008, 6, 28), 0, 0.17, 0, Math.PI / 2);
  k.add(mug, lathe([[0, 0.006], [0.03, 0], [0.036, 0.006], [0.037, 0.085], [0.034, 0.085], [0.033, 0.012], [0, 0.012]], 24), 0.075, h + 0.016, 0.02);
  k.add(mug, new TorusGeometry(0.022, 0.0055, 8, 16, Math.PI), 0.075, h + 0.06, 0.056, 0, -Math.PI / 2, -Math.PI / 2);
  k.add(own('coffee', { color: 0x1a0d06, roughness: 0.15 }), new CircleGeometry(0.0335, 20), 0.075, h + 0.088, 0.02, -Math.PI / 2);
  k.add(mat('hide'), new BoxGeometry(0.2, 0.006, 0.14), -0.055, h + 0.02, 0, 0, 0.35);
  k.add(paper(), new BoxGeometry(0.092, 0.012, 0.13), -0.1, h + 0.028, 0.0165, 0, 0.35, 0.05); k.add(paper(), new BoxGeometry(0.092, 0.01, 0.13), -0.01, h + 0.027, -0.0165, 0, 0.35, -0.04);
  k.add(mat('iron'), new CylinderGeometry(0.0035, 0.0035, 0.13, 6), -0.01, h + 0.036, -0.01, Math.PI / 2, 0.9);
  const g = still(k.done()); g.add(ground(0.62)); return g;
}

/** One heavy iron bookend. */
export function makeBookend() {
  const k = kit(), iron = mat('iron');
  k.add(iron, new RoundedBoxGeometry(0.012, 0.19, 0.13, 2, 0.004), 0, 0.095, 0); k.add(iron, new BoxGeometry(0.1, 0.008, 0.13), 0.05, 0.004, 0);
  k.add(dullBrass(), new SphereGeometry(0.032, 20, 14), 0.045, 0.04, 0);
  return still(k.done());
}
/** Two drawings rolled up and tied. They lie along x. */
export function makeRolls() {
  const k = kit(), blue = own('blueprint', { color: 0x2a4256, roughness: 0.9, side: 2 });
  const roll = (m, l, r, x, y, z, turn) => {
    const g = new CylinderGeometry(r, r, l, 20, 1, true); k.add(m, g, x, y, z, 0, turn, Math.PI / 2);
    for (const q of [0.45, 0.75]) k.add(m, new CylinderGeometry(r * q, r * q, l * 0.996, 16, 1, true), x, y, z, 0, turn, Math.PI / 2);
    k.add(mat('hide'), new CylinderGeometry(r + 0.0015, r + 0.0015, 0.008, 20, 1, true), x, y, z, 0, turn, Math.PI / 2);
  };
  roll(blue, 0.34, 0.024, 0, 0.024, 0.03, 0.08); roll(own('tracing', { color: 0x9a8c70, roughness: 0.95, side: 2 }), 0.3, 0.02, 0.01, 0.02, -0.025, -0.05);
  return still(k.done());
}
/** A small brass desk lamp. Its light is painted: a glow on the board and the backs, no real lamp. */
export function makeLamp() {
  const k = kit(), brass = dullBrass();
  k.add(brass, lathe([[0, 0], [0.055, 0], [0.055, 0.006], [0.045, 0.014], [0.012, 0.02], [0, 0.02]]), 0, 0, 0);
  k.add(brass, tube([[0, 0.015, 0], [0, 0.14, -0.01], [0.004, 0.235, 0.01], [0.02, 0.265, 0.045]], 0.0048, 24, 8));
  k.add(own('shade', { color: 0x1d3a30, roughness: 0.35, metalness: 0.3, side: 2 }), lathe([[0.012, 0.045], [0.022, 0.04], [0.052, 0]], 28), 0.022, 0.222, 0.05);
  const g = still(k.done());
  const bulb = new Mesh(new SphereGeometry(0.014, 12, 8), new MeshBasicMaterial({ color: new Color(1.5, 0.95, 0.5) })); bulb.position.set(0.022, 0.228, 0.05); g.add(bulb);
  const glow = (cache.glow ??= canvasTex(64, 64, (c, w) => { const r = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, '#ffb465'); r.addColorStop(0.4, '#7a4a1e'); r.addColorStop(1, '#000'); c.fillStyle = r; c.fillRect(0, 0, w, w); }));
  const light = (w, d, o) => { const m = new Mesh(new PlaneGeometry(w, d), new MeshBasicMaterial({ map: glow, transparent: true, opacity: o, blending: AdditiveBlending, depthWrite: false, fog: false })); g.add(m); return m; };
  const pool = light(0.34, 0.28, 0.5); pool.rotation.x = -Math.PI / 2; pool.position.set(0.02, 0.003, 0.05);
  light(0.42, 0.42, 0.22).position.set(0.02, 0.13, -0.13);
  return g;
}

// ---------- the hallway ----------
/** Two low posts and a velvet rope, `w` apart. */
export function makeRope(w) {
  const k = kit(), brass = dullBrass(), H = 0.62;
  for (const s of [-1, 1]) {
    k.add(brass, lathe([[0, 0], [0.11, 0], [0.11, 0.01], [0.03, 0.026], [0.013, 0.05], [0.013, H], [0.02, H + 0.004], [0.022, H + 0.02], [0.012, H + 0.036], [0, H + 0.04]], 24), s * w / 2, 0, 0);
    const c = ground(0.42, 0.42, 1); c.position.x = s * w / 2; k.shade = [...(k.shade || []), c];
  }
  const pts = Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1; return [u * (w / 2 - 0.016), H - 0.03 - 0.2 * (1 - u * u), 0]; });
  k.add(own('velvet', { color: 0x3c0f18, roughness: 1 }), tube(pts, 0.016, 30, 8));
  const g = still(k.done()); g.add(...k.shade); return g;
}
/** A slim lectern holding a few folded guides. */
export function makeBrochures() {
  const k = kit(), iron = mat('iron');
  k.add(iron, new CylinderGeometry(0.15, 0.16, 0.014, 28), 0, 0.007, 0); k.add(iron, new CylinderGeometry(0.012, 0.012, 0.98, 12), 0, 0.5, 0);
  k.add(mat('oak'), new BoxGeometry(0.34, 0.016, 0.25), 0, 1.0, 0, 0.5); k.add(mat('oak'), new BoxGeometry(0.34, 0.035, 0.014), 0, 0.952, 0.112, 0.5);
  const g = still(k.done());
  const map = canvasTex(256, 128, (c) => { for (const x of [0, 128]) { c.fillStyle = '#8f8570'; c.fillRect(x, 0, 128, 128); c.fillStyle = '#18233c'; c.fillRect(x + 6, 6, 116, 74); c.fillStyle = '#c9a468'; c.textAlign = 'center'; c.font = '800 25px "Big Shoulders", sans-serif'; c.fillText('THE ART', x + 64, 40); c.fillText('HALLWAY', x + 64, 66); c.fillStyle = '#4a4232'; for (let i = 0; i < 4; i++) c.fillRect(x + 18, 90 + i * 8, 92 - i * 9, 2); } });
  const b = kit(), m = new MeshStandardMaterial({ map, roughness: 0.9 });
  [[-0.078, 0], [0.078, 0.06]].forEach(([x, t]) => b.add(m, new PlaneGeometry(0.135, 0.19).rotateZ(t), x, 1.012, 0.005, 0.5 - Math.PI / 2));
  const s = b.done(); s.traverse((o) => { if (!o.isMesh) return; const uv = o.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) / 2 + (i < uv.count / 2 ? 0 : 0.5)); });
  g.add(still(s), ground(0.5)); return g;
}
/** Thin brass lines let into the floor near each wall, and dark iron air vents. */
export function makeInlay(inner, outer, start, span, vents) {
  const g = new Group(), k = kit(), line = own('inlay', { color: 0x5c4526, roughness: 0.5, metalness: 0.8, side: 2 });
  for (const r of [inner + 0.62, inner + 0.68, outer - 0.68, outer - 0.62]) k.add(line, new RingGeometry(r - 0.008, r + 0.008, 120, 1, start, span), 0, 0, 0, Math.PI / 2);
  const lines = k.done(); lines.position.y = 0.003; g.add(still(lines));
  const slots = own('vent', { roughness: 0.7, metalness: 0.5, map: canvasTex(128, 32, (c, w, h) => { c.fillStyle = '#2b2d31'; c.fillRect(0, 0, w, h); c.fillStyle = '#050506'; for (let x = 6; x < w - 6; x += 7) c.fillRect(x, 5, 4, h - 10); }) });
  const v = kit();
  vents.forEach(([a, r]) => v.add(slots, new PlaneGeometry(0.62, 0.15).rotateX(-Math.PI / 2), Math.cos(a) * r, 0.004, Math.sin(a) * r, 0, Math.PI / 2 - a));
  if (vents.length) g.add(still(v.done()));
  return g;
}
/** Left on the bench: a dark coat, folded once, and a leather sketchbook with its pencil. */
export function makeBelongings() {
  const k = kit(), wool = own('wool', { color: 0x15171d, roughness: 1 });
  // the coat is a soft slab whose top sinks and wrinkles, its hem falling over the front edge
  const slab = (w, h, d, x, y, z, turn, seed) => {
    const geo = new RoundedBoxGeometry(w, h, d, 6, h * 0.46), p = geo.attributes.position, r = seed * 1.7;
    for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i), up = p.getY(i) > 0 ? 1 : 0.2; p.setY(i, p.getY(i) + up * (0.007 * Math.sin(X * 34 + r + Z * 9) + 0.006 * Math.sin(Z * 41 + X * 13 + r)) ); }
    geo.computeVertexNormals(); k.add(wool, geo, x, y, z, 0, turn);
  };
  slab(0.46, 0.05, 0.34, 0, 0.022, 0, 0.12, 1); slab(0.42, 0.042, 0.29, 0.015, 0.062, -0.01, 0.06, 2); slab(0.2, 0.03, 0.27, -0.09, 0.09, 0, 0.2, 3);
  k.add(wool, tube([[0.1, 0.085, 0.1], [0.13, 0.075, 0.18], [0.14, 0.0, 0.235], [0.145, -0.12, 0.24]], 0.03, 16, 8));     // a sleeve hanging down
  k.add(mat('hide'), new RoundedBoxGeometry(0.17, 0.02, 0.23, 2, 0.004), 0.44, 0.012, 0.03, 0, -0.3); k.add(paper(), new BoxGeometry(0.163, 0.013, 0.224), 0.4425, 0.012, 0.031, 0, -0.3);
  k.add(mat('iron'), new CylinderGeometry(0.0035, 0.0035, 0.16, 6), 0.44, 0.0265, 0.03, Math.PI / 2, 0.5);
  return still(k.done());
}
/** A brass plate with a raised number. */
export function makeNumber(n) {
  const map = canvasTex(128, 80, (c, w, h) => {
    c.fillStyle = '#b3935a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#5a431f'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 58px "Big Shoulders", sans-serif'; c.fillStyle = 'rgba(255,238,190,.6)'; c.fillText(n, w / 2, h / 2 + 6); c.fillStyle = '#0b0703'; c.fillText(n, w / 2, h / 2 + 4);
  });
  const m = new Mesh(new BoxGeometry(0.16, 0.1, 0.008), [0, 0, 0, 0, 1, 0].map((f) => (f ? new MeshStandardMaterial({ map, roughness: 0.55, metalness: 0.55, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.2 }) : dullBrass())));
  m.position.z = 0.004; return m;
}
