// The art hallway: a curved gallery passage. The centre of the curve is on the
// left; walking forward follows the curve. Paintings hang on both walls under
// warm picture lights. Click a painting to step up to it, click again to see
// it large.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, Group, Object3D, Matrix4, BufferGeometry,
  PlaneGeometry, BoxGeometry, CylinderGeometry, CircleGeometry, RingGeometry, LatheGeometry, ExtrudeGeometry, Shape,
  Float32BufferAttribute, MeshBasicMaterial, MeshStandardMaterial, CanvasTexture, Texture, SRGBColorSpace,
  Vector2, Vector3, Raycaster, HemisphereLight, PointLight, SpotLight, BackSide, FrontSide, DoubleSide, MathUtils,
  ACESFilmicToneMapping, PCFShadowMap, PMREMGenerator,
} from 'three';
import { doorCase, doorwayMat } from './doorway.js';
import { makeFinish, screenMat } from './post.js';
import { behind } from './lean.js';
import { repeated } from './plain.js';
import { makeShaft, makeDust } from './shaft.js';
import { CAT, findBays, makeMoonlight } from './moonlight.js';
import { mulberry, canvasTex, plaster, panelling, herringbone, steel, leather, contact as contactTex } from './textures.js';
import { copies, freeStretches, makeDraw } from './decor.js';
import { makeBench, makeCat, makeEasel, makePalm, makeStatue } from './props.js';
import { ground, makeBelongings, makeBrochures, makeInlay, makeNumber, makeRope } from './clutter.js';
import './boot.js';
import { artworks, contact, commissions } from './data.js';
import { ask, breathe, curtain, go, isCovered, isAwaited, isInside, rest } from './turn.js';
import { makeGait } from './gait.js';
import { makeFloorArrow } from './arrow.js';

const root = document.documentElement;
const hall = document.getElementById('hall');
const nav = document.querySelector('.nav');

// ---------- list view (always built) ----------
const cards = document.getElementById('art-cards');
const dlg = document.querySelector('.art-large');
const dImg = dlg.querySelector('img');
dlg.querySelector('.large-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
function openLarge(i) {
  const a = artworks[i];
  dImg.src = a.src; dImg.alt = a.alt || a.title;
  dlg.querySelector('h2').textContent = a.title;
  dlg.querySelector('.large-stage').textContent = a.stage;
  dlg.showModal();
}
artworks.forEach((a, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'art-card';
  b.innerHTML = '<img loading="lazy"><h3></h3><p></p>';
  Object.assign(b.firstChild, { src: a.src, alt: a.alt || a.title, width: a.w, height: a.h });
  b.children[1].textContent = a.title; b.children[2].textContent = a.stage;
  b.addEventListener('click', () => openLarge(i));
  cards.appendChild(b);
});
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > innerHeight - 70), { passive: true });
document.querySelectorAll('.hall-caption .mask').forEach((m, i) => m.style.setProperty('--i', i));

if (!root.classList.contains('no3d')) startHall();

async function startHall() {
  // The hall is as long as the collection. Works alternate between the outer and the inner wall,
  // a pair every PAIR radians. A ring can only hold so many, so once the passage would close on
  // itself the curve opens out instead: a wider ring, the same distance between paintings.
  const PAIR = 0.46, WIDTH = 4.6, H = 4.8;
  // Each work hangs on the wall chosen for it in the editor (`side`), or else on the emptier one.
  const onRight = [], onLeft = [];
  artworks.forEach((a, i) => { if (a.side) (a.side === 'left' ? onLeft : onRight).push(i); });
  artworks.forEach((a, i) => { if (!a.side) (onRight.length <= onLeft.length ? onRight : onLeft).push(i); });
  if (commissions || !artworks.length) (artworks.length && onLeft.length <= onRight.length ? onLeft : onRight).push(-1);     // the empty frame: commissions open
  const pairs = Math.max(2, onRight.length, onLeft.length);
  const BEFORE = 0.71, AFTER = 0.55;        // from the first wall to the first pair, from the last pair to the door
  const k1 = Math.min(1, 5.3 / (BEFORE + (pairs - 1) * PAIR + AFTER));      // 1 until about 20 works, then smaller
  const RC = 11.7 / k1, RO = RC + WIDTH / 2, RI = RC - WIDTH / 2;           // walking line, outer and inner radius
  const WALL_A = 0.4;
  const along = (d) => WALL_A - d * k1;     // angle at a distance down the passage (forward = decreasing angle)
  const LAST = BEFORE + (pairs - 1) * PAIR;
  const TH_START = along(0.18), TH_END = along(LAST + 0.13), WALL_B = along(LAST + AFTER);
  const PY = 1.75;                          // painting centre height
  const ART_H = 1.7;

  // hang plan: wall, angle
  const plan = Array.from({ length: pairs }, (_, i) => [['outer', onRight[i], BEFORE - 0.11], ['inner', onLeft[i], BEFORE]]
    .filter(([, art]) => art !== undefined).map(([wall, art, at]) => ({ art, wall, th: along(at + i * PAIR) }))).flat();
  // the numbers on the wall follow the walk
  plan.filter((p) => p.art >= 0).forEach((p, i) => { p.number = i + 1; });

  const sizeOf = (a) => {
    const aspect = a ? a.w / a.h : 0.78, h = a ? Math.min(ART_H, 2.3 / aspect) : 1.5;
    return { w: h * aspect, h };
  };

  const canvas = document.getElementById('hall-canvas');
  const small = Math.min(innerWidth, innerHeight) < 600;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TEX = small ? 256 : 512;
  await breathe();
  const renderer = new WebGLRenderer({ canvas, antialias: false, depth: false, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;       // asking after each one makes the page wait for it
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  await breathe();
  const scene = new Scene();
  scene.background = new Color(0x070b14);
  scene.fog = new Fog(0x070b14, 7, 30);
  const camera = new PerspectiveCamera(56, 1, 0.05, 80);
  scene.environment = hallReflections(renderer);
  await breathe();
  scene.environmentIntensity = 0.6;
  scene.add(new HemisphereLight(0x5571a6, 0x3a2a1c, 1.7));

  const span = WALL_A - WALL_B, SEG = Math.round(120 * Math.max(1, span / 1.72));
  const LONG = (RC * span) / 20.1;            // how many times the length of the smallest hall
  // three.js cylinders start at +z and turn towards +x; convert our angle (x = cos, z = sin)
  const cylStart = Math.PI / 2 - WALL_A;
  const DADO = 0.95;                          // height of the panelled lower wall
  const ring = (r, h, y, mat, seg = SEG) => {
    const m = new Mesh(new CylinderGeometry(r, r, h, seg, 1, true, cylStart, span), mat);
    m.position.y = y; scene.add(m); return m;
  };
  // a moulding swept along the wall: points are [distance from the wall, height]
  const moulding = (wallR, into, pts, mat) => {
    const m = new Mesh(new LatheGeometry(pts.map(([d, y]) => new Vector2(wallR + into * d, y)), SEG, cylStart, span), mat);
    scene.add(m); return m;
  };

  await breathe();
  // ---------- walls: plaster above, panelling below, mouldings between ----------
  const plasterSet = plaster(TEX);
  await breathe();
  const panelSet = panelling(TEX);
  await breathe();
  const tiled = (set, x, y) => { const o = { map: set.map.clone(), surf: set.surf.clone() }; o.map.repeat.set(x, y); o.surf.repeat.set(x, y); return o; };
  const plasterMat = (x, y, side) => { const t = tiled(plasterSet, x, y); return new MeshStandardMaterial({ color: 0x7c93bd, map: t.map, bumpMap: t.surf, bumpScale: 1.3, roughnessMap: t.surf, roughness: 1, side }); };
  const panelMat = (x, side) => { const t = tiled(panelSet, x, 1); return new MeshStandardMaterial({ color: 0x5d73a0, map: t.map, bumpMap: t.surf, bumpScale: 3, roughnessMap: t.surf, roughness: 1, side }); };
  const trim = new MeshStandardMaterial({ color: 0x1a2136, emissive: 0x0b0806, roughness: 0.42, side: DoubleSide });
  const railMat = new MeshStandardMaterial({ color: 0xb98a45, roughness: 0.34, metalness: 0.95, side: DoubleSide });
  const plate = new MeshBasicMaterial({ color: 0x24170c });   // unlit: it sits right under the lamp and would burn out
  const goldLine = new MeshBasicMaterial({ color: new Color(0.62, 0.33, 0.11), side: DoubleSide });
  // moonlit windows, in the free wall between neighbouring paintings on the right
  const seeds = mulberry(77);
  // (where the right wall has fewer works than the left, the windows carry on past them)
  const bays = findBays(Array.from({ length: pairs }, (_, i) => ({ th: along(BEFORE - 0.11 + i * PAIR), w: i < onRight.length ? sizeOf(artworks[onRight[i]]).w : 1 })), RO);
  const moon = bays.length ? makeMoonlight({ scene, bays, radius: RO, inner: RI, small, plaster: plasterMat(0.5, 1, DoubleSide), trim, seeds: mulberry(41), start: WALL_B }) : null;
  for (const [r, into, side] of [[RO, -1, BackSide], [RI, 1, FrontSide]]) {
    await rest();
    const len = r * span;
    const skin = plasterMat(Math.round(len / 3.2), 1.2, side);
    if (r === RO) moon?.cutWall(skin);
    const place = r === RO ? 'wall' : 'inner';
    behind(ring(r, H - DADO, (H + DADO) / 2, skin), place).receiveShadow = true;
    behind(ring(r + into * 0.02, DADO, DADO / 2, panelMat(Math.round(len / 1.15), side)), place).receiveShadow = true;
    moulding(r, into, [[0, 0.2], [0.05, 0.18], [0.06, 0.14], [0.075, 0.12], [0.075, 0]], trim);                                   // skirting
    moulding(r, into, [[0, DADO + 0.05], [0.05, DADO + 0.035], [0.07, DADO], [0.045, DADO - 0.03], [0.02, DADO - 0.06]], trim);   // chair rail
    moulding(r, into, [[0, H - 0.3], [0.05, H - 0.27], [0.07, H - 0.2], [0.2, H - 0.14], [0.24, H - 0.08], [0.24, H - 0.03], [0, H]], trim);  // cornice
    moulding(r, into, [[0.004, H - 0.62], [0.02, H - 0.61], [0.02, H - 0.59], [0.004, H - 0.58]], railMat);                        // picture rail
    ring(r + into * 0.247, 0.034, H - 0.055, goldLine);                                                                              // cove light
  }

  await breathe();
  // ---------- a vaulted ceiling, lit only where the cove light reaches ----------
  const RISE = 1.25, HALF = (RO - RI) / 2;
  const vaultAt = (k, out = 0) => [RC + (HALF + out) * Math.cos(k), H + (RISE + out) * Math.sin(k)];
  const vaultPts = Array.from({ length: 25 }, (_, i) => new Vector2(...vaultAt((i / 24) * Math.PI)));
  const vaultSkin = tiled(plasterSet, Math.round(7 * LONG), 1.6);
  const vault = new Mesh(new LatheGeometry(vaultPts, SEG, cylStart, span), new MeshStandardMaterial({
    color: 0x2b3f68, map: vaultSkin.map, bumpMap: vaultSkin.surf, bumpScale: 1.2, roughness: 0.95, side: DoubleSide,
    emissive: 0xffffff, emissiveIntensity: 0.55,
    // v runs from the outer wall over the crown to the inner wall
    emissiveMap: canvasTex(4, 256, (g, w, h) => {
      const l = g.createLinearGradient(0, 0, 0, h);
      for (const [at, c] of [[0, '#8a5a2a'], [0.05, '#5e3d20'], [0.14, '#2b2119'], [0.3, '#121a2b'], [0.5, '#0a1120']]) { l.addColorStop(at, c); l.addColorStop(1 - at, c); }
      g.fillStyle = l; g.fillRect(0, 0, w, h);
    }),
  }));
  scene.add(behind(vault, 'ceiling'));
  // plaster ribs crossing the vault, each on a small bracket
  {
    const sh = new Shape();
    for (let i = 0; i <= 20; i++) { const [x, y] = vaultAt((i / 20) * Math.PI, 0.02); i ? sh.lineTo(x, y) : sh.moveTo(x, y); }
    for (let i = 20; i >= 0; i--) sh.lineTo(...vaultAt((i / 20) * Math.PI, -0.1));
    const rib = new ExtrudeGeometry(sh, { depth: 0.13, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1, steps: 1 });
    rib.translate(0, 0, -0.065);
    const N = Math.round(11 * LONG), places = Array.from({ length: N }, (_, i) => new Matrix4().makeRotationY(-(WALL_B + (span * (i + 0.5)) / N)));
    const ribs = new Mesh(repeated(rib, places), new MeshStandardMaterial({ color: 0x2a3654, roughness: 0.75 }));
    ribs.frustumCulled = false;
    scene.add(ribs);
  }

  await breathe();
  // ---------- floor: waxed oak herringbone that mirrors the walls ----------
  // Each floor pixel follows its mirrored view ray to whichever wall it meets and looks that spot
  // up in a small painted copy of the wall: one or two texture reads instead of a second render.
  const STRIP_H = 6;
  const strips = ['outer', 'inner'].map(() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  });
  const oak = herringbone(TEX);
  await breathe();
  for (const t of [oak.map, oak.surf]) { t.repeat.set((12 * RO) / 14, (12 * RO) / 14); t.rotation = Math.PI / 4; }
  const floorMat = new MeshStandardMaterial({ color: 0xc9b39a, map: oak.map, bumpMap: oak.surf, bumpScale: 0.22, roughnessMap: oak.surf, roughness: 1, side: DoubleSide });
  floorMat.customised = true;
  floorMat.onBeforeCompile = (sh) => {
    sh.uniforms.uOuter = { value: strips[0] }; sh.uniforms.uInner = { value: strips[1] };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFl;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvFl = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vFl; uniform sampler2D uOuter, uInner;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        // light dies in the corner between floor and skirting
        float rad = length(vFl.xz);
        diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.0, 0.55, min(${RO.toFixed(2)} - rad, rad - ${RI.toFixed(2)})));`)
      .replace('#include <opaque_fragment>', `
        vec3 eye = normalize(vFl - cameraPosition);
        vec3 nW = inverseTransformDirection(normal, viewMatrix);
        vec3 up = normalize(mix(vec3(0.0, 1.0, 0.0), nW * sign(nW.y), 0.3));
        vec3 rr = reflect(eye, up);
        float fa = max(dot(rr.xz, rr.xz), 1e-5), fb = dot(vFl.xz, rr.xz), rr2 = dot(vFl.xz, vFl.xz);
        float dO = fb * fb - fa * (rr2 - ${(RO * RO).toFixed(2)}), dI = fb * fb - fa * (rr2 - ${(RI * RI).toFixed(2)});
        float tO = (-fb + sqrt(max(0.0, dO))) / fa, tI = dI > 0.0 ? (-fb - sqrt(dI)) / fa : -1.0;
        bool onInner = tI > 0.0 && tI < tO;
        float ft = onInner ? tI : tO;
        vec3 hit = vFl + rr * ft;
        // measured round from the far wall, so a hall longer than half a ring does not wrap
        vec2 suv = vec2((mod(atan(hit.z, hit.x) - (${WALL_B.toFixed(3)}) + 0.3, 6.28319) - 0.3) / ${span.toFixed(3)}, hit.y / ${STRIP_H.toFixed(1)});
        // a ray skimming the inner wall sweeps past many paintings at once and would only sparkle
        float skim = onInner ? 1.0 - smoothstep(0.0, 0.3, sqrt(max(0.0, dI)) / (${RI.toFixed(2)} * sqrt(fa))) : 0.0;
        float lod = clamp(0.8 + roughnessFactor * 3.6 + ft * 0.14 - ${Math.log2(LONG).toFixed(2)}, 0.0, 6.0);
        // wax smears reflections along the line of sight, so average three heights
        vec3 mirrored = vec3(0.0);
        for (int i = -1; i <= 1; i++) {
          vec2 p = clamp(suv + vec2(0.0, float(i) * 0.05 * (0.4 + roughnessFactor)), vec2(0.01), vec2(0.99));
          mirrored += (onInner ? textureLod(uInner, p, lod).rgb : textureLod(uOuter, p, lod).rgb) / 3.0;
        }
        float fres = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(-eye, up)), 5.0);
        outgoingLight += mirrored * (1.0 - skim) * (fres * 1.3 * (1.0 - 0.7 * roughnessFactor));
        #include <opaque_fragment>`);
    moon?.lightFloor(sh);
  };
  const floor = new Mesh(new RingGeometry(RI, RO, SEG, 1, WALL_B, span), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.scale.y = -1;  // flip so angles match x = cos, z = sin
  floor.receiveShadow = true;
  scene.add(behind(floor, 'floor'));

  await breathe();
  // ---------- end walls ----------
  function endWall(th, withDoor) {
    const g = new Group();
    const w = RO - RI + 0.4;
    const m = new Mesh(new PlaneGeometry(w, H + RISE + 0.1), plasterMat(1.6, 1.9, DoubleSide));
    m.position.y = (H + RISE + 0.1) / 2;
    m.receiveShadow = true;
    g.add(behind(m, 'wall'));
    if (withDoor) {
      const d = new Mesh(new PlaneGeometry(1.3, 2.5), doorwayMat(1.3, 2.5, { base: 0x4a2a12, glow: 0xffb566, lamp: 0xffc27a, art: 0, length: 6 }));
      d.position.set(0, 1.25, 0.02);
      d.userData.door = true;
      g.add(d);
      doorCase(g, 1.3, 2.5, new MeshStandardMaterial({ color: 0x2a2320, roughness: 0.5, metalness: 0.35 }));
    }
    g.position.set(Math.cos(th) * RC, 0, Math.sin(th) * RC);
    // face along the passage
    g.lookAt(g.position.x - Math.sin(th) * Math.sign(TH_END - th), 0, g.position.z + Math.cos(th) * Math.sign(TH_END - th));
    scene.add(g);
    return g;
  }
  const behindUs = endWall(WALL_A, false);
  const far = endWall(WALL_B, true);
  const farDoor = far.children.find((c) => c.userData.door);
  // the projector room's lamplight spills back in through the door
  const farLight = new PointLight(0xffb066, 5, 6, 1.6);
  farLight.position.set(Math.cos(WALL_B + 0.08 * k1) * RC, 1.3, Math.sin(WALL_B + 0.08 * k1) * RC);
  scene.add(farLight);

  await breathe();
  // ---------- paintings ----------
  const metal = steel(TEX);
  await breathe();
  const gilt = new MeshStandardMaterial({ color: 0xe0b260, map: metal.map, bumpMap: metal.surf, bumpScale: 0.35, roughnessMap: metal.surf, roughness: 0.72, metalness: 0.92, side: DoubleSide });
  const slip = new MeshStandardMaterial({ color: 0x15110d, roughness: 0.55, metalness: 0.1 });
  const lampMat = new MeshStandardMaterial({ color: 0x9a7436, map: metal.map, roughnessMap: metal.surf, roughness: 0.6, metalness: 0.95, side: DoubleSide });
  const linen = leather(256).surf; linen.repeat.set(5, 5);
  const matMat = new MeshStandardMaterial({ color: 0x9a917f, bumpMap: linen, bumpScale: 0.3, roughness: 0.95 });
  // Paintings keep their own colours. The picture light is worked out per pixel: warm, a little
  // stronger near the lamp, and capped under the bloom threshold, so white paper never burns out.
  function museum(sh) {
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `
      float side = abs(vMapUv.x - 0.5) * 2.0;
      float wash = mix(0.6, 0.8, smoothstep(0.0, 1.0, vMapUv.y)) * (1.0 - 0.14 * side * side);
      // the frame's lip shades the very top edge
      wash *= mix(0.72, 1.0, smoothstep(1.0, 0.975, vMapUv.y));
      outgoingLight *= wash * vec3(1.0, 0.955, 0.875);
      #include <opaque_fragment>`);
  }
  const LAMPS = 4;
  const blank = canvasTex(4, 4, (g, w, h) => { g.fillStyle = '#1a2136'; g.fillRect(0, 0, w, h); });
  const pickables = [], loads = [], stops = [], dusts = [], hung = [];
  for (const [idx, p] of plan.entries()) {
    await rest();
    const a = p.art >= 0 ? artworks[p.art] : null;
    const { w, h } = sizeOf(a);
    const g = new Group();
    // the wall curves towards us on the right, and its chair rail stands out: a tall work is hung
    // far enough forward that the rail passes behind it, never through the picture
    const edge = w / 2 + 0.1, forward = p.wall === 'outer' && PY - h / 2 - 0.27 < DADO + 0.05 ? 0.045 + (edge * edge) / (2 * RO) : 0;
    const r = p.wall === 'outer' ? RO - 0.02 - forward : RI + 0.02;
    g.position.set(Math.cos(p.th) * r, 0, Math.sin(p.th) * r);
    if (p.wall === 'outer') g.lookAt(0, 0, 0); else g.lookAt(g.position.x * 2, 0, g.position.z * 2);
    const part = (geo, mat, x, y, z, shadow = false) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; g.add(m); return m; };

    // carved gilt moulding, a dark slip inside it, then a linen mat around the work
    part(frameGeo(w + 0.2, h + 0.2), gilt, 0, PY, 0, true).receiveShadow = true;
    part(new BoxGeometry(w + 0.21, h + 0.21, 0.05), slip, 0, PY, 0.03);
    part(new PlaneGeometry(w + 0.17, h + 0.17), matMat, 0, PY, 0.056).receiveShadow = true;
    let map;
    if (a) {
      map = blank;        // the picture itself is fetched when the visitor is near enough to see it
    } else map = commissionTex();
    const face = part(new PlaneGeometry(w, h), screenMat(map, 0xffffff, true, museum), 0, PY, 0.059);
    face.userData = { stop: idx };
    pickables.push(face);

    // picture light: wall plate, two arms, a brass hood with a soft strip underneath
    const lampW = Math.min(w * 0.6, 0.9);
    const ly = PY + h / 2 + 0.3;
    part(new BoxGeometry(0.14, 0.09, 0.02), plate, 0, ly - 0.02, 0.01);
    for (const sx of [-0.25, 0.25]) part(new CylinderGeometry(0.008, 0.008, 0.26, 8), lampMat, sx * lampW, ly + 0.03, 0.13).rotation.x = Math.PI / 2 - 0.35;
    part(new CylinderGeometry(0.045, 0.045, lampW, 24, 1, false, Math.PI, Math.PI), lampMat, 0, ly + 0.06, 0.26).rotation.z = Math.PI / 2;
    part(new PlaneGeometry(lampW * 0.92, 0.05), new MeshBasicMaterial({ color: new Color(1.05, 0.78, 0.48) }), 0, ly + 0.05, 0.268).rotation.x = Math.PI / 2 - 0.55;
    scene.add(g);
    g.updateMatrixWorld(true);
    // The lamp's light is thrown from a little further out than the lamp itself: at the real
    // distance the top of the frame would burn white
    const from = g.localToWorld(new Vector3(0, ly + 0.45, 1.15)), to = g.localToWorld(new Vector3(0, PY - 0.35, 0));
    // dust, only in the cone below the lamp
    const cone = makeShaft({ noise: null, color: 0xffc78c, power: 0, mouth: 0.3, radius: RO, floorY: 0 });
    cone.set(g.localToWorld(new Vector3(0, ly + 0.03, 0.27)),
      [[-1, 0.12], [1, 0.12], [1, 1.25], [-1, 1.25]].map(([x, z]) => g.localToWorld(new Vector3(x * w * 0.62, 0.55, z))), 1);
    const motes = makeDust(cone, small ? 34 : 70, seeds, 0.0062);
    motes.material.uniforms.uGain.value = 1.5;
    scene.add(motes);
    dusts.push({ cone, motes });
    hung.push({ p, w, h, forward, map, ly, g, face, motes, from, to, a });
    stops.push({ th: p.th, wall: p.wall, title: a ? a.title : 'An empty frame: commissions are open', art: p.art });
  }

  if (moon) dusts.push(...moon.motes);

  await breathe();
  // ---------- signs of life: the cat, her statue, a bench and the artist's own corner ----------
  // None of them brings a light of its own, so the paintings look exactly as they do without them.
  const life = [], toys = [];
  const stand = (o, at, r, w = 0, d = w) => {
    o.position.set(Math.cos(at) * r, 0, Math.sin(at) * r);
    scene.add(o); life.push({ o, th: at });
    if (!w) return;
    const m = new Mesh(new PlaneGeometry(w, d), new MeshBasicMaterial({ map: contactTex([[0.5, 0.5, 0.5, 0.75], [0.5, 0.5, 0.36, 0.7]]), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.006; m.renderOrder = -1; o.add(m);
  };
  const inner = plan.filter((p) => p.wall === 'inner');
  if (inner.length > 1) {
    const s = makeStatue('Bastet'), at = (inner[0].th + inner[1].th) / 2;
    stand(s, at, RI + 0.36, 0.8); s.lookAt(s.position.x * 2, 0, s.position.z * 2);
    await rest();
  }
  for (const [i, at] of bays.entries()) {
    if (i % 2) continue;
    const b = makeBench(); stand(b, at, RO - 0.5, 2.3, 0.95); b.lookAt(0, 0, 0);
    await rest();
    if (i) continue;
    const left = makeBelongings(); left.position.set(-0.3, 0.485, 0); b.add(left);
    await rest();
  }
  // a plant past the far end of the bench, kept below the sill
  let plant = null;
  if (bays.length) { plant = makePalm(9); plant.group.scale.setScalar(0.56); plant.group.add(ground(1.05, 1.05, 1)); stand(plant.group, bays[0] - 1.38 / RO, RO - 0.42); }
  await rest();
  // low ropes before the first two works on the right
  for (const o of hung.filter((o) => o.p.wall === 'outer' && o.a).slice(0, 2)) { const r = makeRope(o.w + 0.35); stand(r, o.p.th, RO - 0.85); r.lookAt(0, 0, 0); await rest(); }
  // a raised brass number beside each work, set flush to the curve of the wall
  for (const o of hung) {
    if (!o.a) continue;
    await rest();
    const out = o.p.wall === 'outer', x = o.w / 2 + 0.34, bend = out ? -1 / RO : 1 / RI, m = makeNumber(o.p.number);
    m.position.set(x, Math.max(PY - o.h / 2 + 0.06, DADO + 0.24), (-x * x * bend) / 2 + (out ? -0.012 - o.forward : -0.014)); m.rotation.y = x * bend; o.g.add(m);
  }
  await rest();
  {
    const b = makeBrochures(), at = along(LAST + 0.44), eye = along(LAST + 0.05);
    stand(b, at, RC - 1.3); b.lookAt(Math.cos(eye) * RC, 0, Math.sin(eye) * RC);
  }
  await rest();
  scene.add(makeInlay(RI, RO, WALL_B, span, inner.map((p) => [p.th, RI + 0.38])));
  await rest();
  {
    const e = makeEasel(), at = along(LAST + 0.33);
    stand(e, at, RO - 1.0, 1.7);
    const eye = along(LAST - 0.05); e.lookAt(Math.cos(eye) * (RC - 0.4), 0, Math.sin(eye) * (RC - 0.4));
  }
  await rest();
  // ---------- decorations on every stretch of wall that is still free ----------
  // A light copy stands there first. The full one takes its place while the visitor is near and
  // steps back again behind them. Both are made and sent ahead, so changing over costs nothing.
  const decor = [];
  {
    const draw = makeDraw(), CLEAR = 0.3;
    const put = async (choice, wall, m) => {
      const R0 = wall === 'outer' ? RO : RI, sign = wall === 'outer' ? -1 : 1, hangsUp = choice.it.y0 !== undefined, { w, d } = choice.it;
      // on the curve of the right wall the corners at the back touch first, on the left wall the middle does
      const off = (wall === 'outer' ? (w * w) / (8 * RO) : 0) + (hangsUp ? 0.012 : 0.09 + d / 2), r = R0 + sign * off, th = WALL_A - m / R0, g = new Group();
      for (const make of copies(choice)) { g.add(make()); await rest(); }
      stand(g, th, r, hangsUp ? 0 : w * 1.35, d * 1.9);
      if (wall === 'outer') g.lookAt(0, 0, 0); else g.lookAt(g.position.x * 2, 0, g.position.z * 2);
      const [light, full] = g.children;
      for (const o of [g, light, full]) o.userData.ahead = true;
      decor.push({ th, light, full });
      await rest();
    };
    for (const wall of ['outer', 'inner']) {
      const R0 = wall === 'outer' ? RO : RI, at = (th) => (WALL_A - th) * R0;
      // the frames with their numbers; the windows; the statue; and at the far end the easel and the brochures
      const taken = hung.filter((o) => o.p.wall === wall).map((o) => [at(o.p.th) - o.w / 2 - 0.5, at(o.p.th) + o.w / 2 + 0.5]);
      if (wall === 'outer') bays.forEach((th) => taken.push([at(th) - 1.3, at(th) + 1.3]));
      else if (inner.length > 1) { const m = at((inner[0].th + inner[1].th) / 2); taken.push([m - 0.6, m + 0.6]); }
      const end = at(along(LAST + 0.2));
      for (const [middle, long] of freeStretches(taken, 1.1, end, 0.9)) {
        // a long stretch takes several, standing and hanging by turns, with the wall showing in between
        const n = Math.max(1, Math.round(long / 2.1));
        for (let i = 0; i < n; i++) {
          const choice = draw(i % 2 ? 'high' : 'floor');
          if (choice.it.w + CLEAR < long / n) await put(choice, wall, middle + ((i + 0.5) / n - 0.5) * long);
        }
      }
      // every second window has a bench below it, the others something else
      if (wall === 'outer') for (const [i, th] of bays.entries()) if (i % 2) await put(draw('low'), wall, at(th));
    }
  }
  let cat = null;
  if (moon) {
    const sill = new Object3D(); stand(sill, bays[0], RO); sill.lookAt(0, 0, 0);
    cat = makeCat({ pose: 'sitting', tail: 'sill', light: 'moon' });
    cat.group.position.set(CAT.x, CAT.y, CAT.z); cat.group.rotation.y = Math.PI / 2 - 0.12; cat.group.scale.setScalar(CAT.scale);
    sill.add(cat.group); moon.cast(cat.mix);
    const box = new Mesh(new BoxGeometry(0.42, 0.56, 0.3)); box.visible = false; box.userData.pet = true;
    box.position.set(CAT.x, CAT.y + 0.27, CAT.z); sill.add(box); toys.push(box);
  }

  // Lamps cost the same however many paintings there are: a few real lights serve the nearest works.
  // One moves on only while it is dark, so walking up to a painting looks like its lamp waking up.
  const lamps = Array.from({ length: Math.min(LAMPS, hung.length) }, () => {
    const sp = new SpotLight(0xffab62, 0, 7.5, 0.86, 1, 1.3);
    sp.castShadow = true;
    sp.shadow.mapSize.set(512, 512);
    sp.shadow.bias = -0.0006; sp.shadow.normalBias = 0.015; sp.shadow.radius = 5;
    sp.shadow.autoUpdate = false;
    scene.add(sp, sp.target);
    return { sp, at: null };
  });
  // how far round the curve anything can still be seen past the inner wall
  const SEEN = Math.acos(RI / RC) + Math.acos(RI / RO) + 0.12 * k1;
  // Every work hangs as a small copy first. The full picture takes its place shortly before the visitor
  // comes near and goes again once it is out of sight behind them, so only a few are ever held in full.
  const SMALL = 320, sharpest = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const picture = (t) => { t.colorSpace = SRGBColorSpace; t.anisotropy = sharpest; return t; };
  // unpacked away from the page, which a plain <img> is not
  const unpack = async (o, how) => { o.file ??= fetch(o.a.src).then((r) => r.blob()); return createImageBitmap(await o.file, how); };
  const flips = (async () => {               // an old browser may leave a picture upside down without saying so
    try {
      const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1; c.height = 2; g.fillRect(0, 0, 1, 1);
      const b = await createImageBitmap(c, { imageOrientation: 'flipY' }); g.clearRect(0, 0, 1, 2); g.drawImage(b, 0, 0);
      return g.getImageData(0, 0, 1, 1).data[3] === 0;
    } catch { return false; }
  })();
  async function load(o) {
    if (!o.a || o.asked) return;
    o.asked = true;
    let img = await flips && await unpack(o).catch(() => null);
    if (!img) { img = o.img = new Image(); img.src = o.a.src; try { await img.decode(); } catch { return; } }
    const c = document.createElement('canvas'), k = Math.min(1, SMALL / Math.max(img.width, img.height)), g = c.getContext('2d');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height); img.close?.();
    o.map = o.low = picture(new CanvasTexture(c)); o.face.material.map = o.low;
  }
  // the full picture goes to the graphics card by itself, never two in a row
  let sending = false, sent = 0;
  async function sharpen(o) {
    if (sending || !o.low || o.full || performance.now() - sent < 60) return;
    sending = true;
    try {
      const bits = o.img ? null : await unpack(o, { imageOrientation: 'flipY' }), t = picture(new Texture(bits || o.img));
      t.flipY = !bits; t.needsUpdate = true;
      await rest();
      renderer.initTexture(t); bits?.close();
      o.full = t; o.face.material.map = t;
    } catch { o.full = o.low; }
    sending = false; sent = performance.now();
  }
  function soften(o) {
    if (o.full !== o.low) o.full.dispose();
    o.full = null; o.face.material.map = o.low;
  }
  let motesOn = true;
  function serve(at) {
    hung.forEach((o) => {
      const ahead = at - o.p.th;             // positive in front of the visitor
      if (ahead < SEEN + 0.1 * k1 && ahead > -0.7 * k1) sharpen(o); else if (o.full && (ahead < -1.1 * k1 || ahead > SEEN + 0.6 * k1)) soften(o);
      o.g.visible = ahead < SEEN && ahead > -0.6 * k1;
      o.motes.visible = motesOn && o.g.visible;
    });
    moon?.serve(at, k1);
    // the full copy within about five metres
    decor.forEach((o) => { const near = Math.abs(at - 0.15 * k1 - o.th) * RC < (small ? 3.2 : 5); o.full.visible = near; o.light.visible = !near; });
    life.forEach((l) => { const ahead = at - l.th; l.o.visible = ahead < SEEN && ahead > -0.6 * k1; });
    const near = hung.map((o) => ({ o, d: Math.abs(at - 0.3 * k1 - o.p.th) })).sort((x, y) => x.d - y.d);
    const edge = near[lamps.length]?.d ?? Infinity, mine = near.slice(0, lamps.length);
    const free = lamps.filter((l) => !mine.some((n) => n.o === l.at));
    mine.forEach(({ o, d }) => {
      let l = lamps.find((x) => x.at === o);
      if (!l) {
        l = free.pop(); l.at = o;
        l.sp.position.copy(o.from); l.sp.target.position.copy(o.to); l.sp.target.updateMatrixWorld();
        l.sp.shadow.needsUpdate = true;
      }
      l.sp.intensity = 19 * MathUtils.smoothstep(edge - d, 0, 0.16 * k1);
    });
  }

  // what the floor mirrors: each wall unrolled, with its lamps, paintings and gold line
  function paintStrips() {
    ['outer', 'inner'].forEach((wall, k) => {
      const c = strips[k].image, g = c.getContext('2d'), W = c.width, Hh = c.height, r = k ? RI : RO;
      const X = (th) => ((th - WALL_B) / span) * W, Y = (y) => Hh - (y / STRIP_H) * Hh, mx = W / (r * span), my = Hh / STRIP_H;
      const l = g.createLinearGradient(0, 0, 0, Hh);
      l.addColorStop(0, '#0a0e18'); l.addColorStop(1 - H / STRIP_H, '#3a2817'); l.addColorStop(1 - H / STRIP_H + 0.08, '#101a2e'); l.addColorStop(0.8, '#0e1628'); l.addColorStop(1, '#05070c');
      g.fillStyle = l; g.fillRect(0, 0, W, Hh);
      hung.filter((o) => o.p.wall === wall).forEach(({ p, w, h, map, ly }) => {
        if (!map) return;
        const x = X(p.th), pool = g.createRadialGradient(0, 0, 0, 0, 0, 1);
        pool.addColorStop(0, 'rgba(226,150,84,.62)'); pool.addColorStop(0.5, 'rgba(150,96,56,.26)'); pool.addColorStop(1, 'rgba(120,80,50,0)');
        g.save(); g.translate(x, Y(PY + 0.35)); g.scale(w * mx * 1.05, h * my * 1.1); g.fillStyle = pool; g.fillRect(-1, -1, 2, 2); g.restore();
        g.fillStyle = '#8a642c'; g.fillRect(x - ((w + 0.5) / 2) * mx, Y(PY + (h + 0.5) / 2), (w + 0.5) * mx, (h + 0.5) * my);
        if (map.image?.width) {
          // on the inner wall, left to right runs against our angle
          g.save(); g.translate(x, Y(PY)); g.scale(wall === 'inner' ? -1 : 1, 1); g.globalAlpha = 0.85;
          g.drawImage(map.image, (-w / 2) * mx, (-h / 2) * my, w * mx, h * my); g.restore();
        }
        g.fillStyle = '#ffd9a0'; g.fillRect(x - 0.4 * mx, Y(ly + 0.06), 0.8 * mx, 3);
      });
      if (wall === 'outer') moon?.paint(g, X, Y, mx);
      // the cove light, fainter in a long hall, where this picture is read more sharply
      g.globalAlpha = 1 / (LONG * LONG); g.fillStyle = '#ffcf8a'; g.fillRect(0, Y(H - 0.02), W, 4); g.globalAlpha = 1;
      // the lit door at the far end
      const d = g.createLinearGradient(0, 0, (W * 0.07) / LONG, 0);
      d.addColorStop(0, 'rgba(255,170,90,.55)'); d.addColorStop(1, 'rgba(255,170,90,0)');
      g.fillStyle = d; g.fillRect(0, Y(2.6), (W * 0.07) / LONG, Hh - Y(2.6));
      strips[k].needsUpdate = true;
    });
  }
  const arrow = makeFloorArrow(RC); scene.add(arrow.mesh);
  await rest();
  // the works in sight from the door come first, the others follow without holding anything up
  const nearest = hung.filter((o) => TH_START - o.p.th < SEEN + 0.3 * k1), others = hung.filter((o) => !nearest.includes(o));
  loads.push(Promise.all(nearest.map(load)).then(async () => {
    await rest(); paintStrips();
    for (const o of nearest) { while (o.low && !o.full) { sent = 0; await sharpen(o); if (sending) await new Promise((r) => setTimeout(r, 4)); } }
  }));
  const rests = loads[loads.length - 1].then(async () => { for (const o of others) { await load(o); await rest(); } if (others.length) paintStrips(); });
  if (isInside) loads.push(rests);

  await breathe();
  // ---------- camera ----------
  const portrait = () => innerWidth < innerHeight;
  const walkPose = (th) => ({ th, r: RC, yaw: portrait() ? -0.16 : -0.2, y: 1.66, pitch: -0.04 });
  function focusPose(s) {
    const d = portrait() ? 4.4 : 3.2;
    return s.wall === 'outer'
      ? { th: s.th, r: RO - d, yaw: Math.PI / 2, y: PY - 0.05, pitch: 0 }
      : { th: s.th, r: RI + d, yaw: -Math.PI / 2, y: PY - 0.05, pitch: 0 };
  }
  const mouse = { x: 0, y: 0 }, drift = { x: 0, y: 0 }, side = new Vector3();
  const gait = makeGait({ off: reduce });
  if (!reduce) addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  // yaw 0 looks along the passage, +pi/2 at the outer wall (right), -pi/2 at the inner wall (left)
  function apply(p) {
    const pos = new Vector3(Math.cos(p.th) * p.r, p.y, Math.sin(p.th) * p.r);
    const t = new Vector3(Math.sin(p.th), 0, -Math.cos(p.th));
    const n = new Vector3(Math.cos(p.th), 0, Math.sin(p.th));
    const dir = t.multiplyScalar(Math.cos(p.yaw)).add(n.multiplyScalar(Math.sin(p.yaw)));
    // a few centimetres of drift with the mouse, always looking at the same point
    side.set(-dir.z, 0, dir.x);
    camera.position.copy(pos).addScaledVector(side, drift.x * 0.12);
    camera.position.y -= drift.y * 0.05;
    gait.shift(camera, side);
    camera.lookAt(pos.x + dir.x * 5, pos.y + (dir.y + p.pitch) * 5, pos.z + dir.z * 5);
    gait.tilt(camera);
  }

  const ARRIVE = 1.4;                        // metres from the door to where the visitor comes to rest
  let arrive = null;                         // { pace, t, from, far, fov }: walking in
  let wide = 66;                             // the usual angle of view
  let target = TH_START - 0.1 * k1, th = TH_START + ARRIVE / RC;
  let mode = 'walk', focused = -1, glide = null;
  let pose = walkPose(th);
  serve(th);

  function startGlide(to, dur = 950) { glide = { from: { ...pose }, to, t0: performance.now(), dur }; }
  function focus(i) {
    focused = i; mode = 'focus'; arrive = null;
    startGlide(focusPose(stops[i]));
    ui();
  }
  function stepBack() {
    if (mode !== 'focus') return;
    mode = 'walk';
    target = th = MathUtils.clamp(pose.th + 0.12 * k1, TH_END, TH_START);
    startGlide(walkPose(th));
    focused = -1;
    ui();
  }

  // ---------- input ----------
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (mode === 'focus') { stepBack(); return; }
    const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    target = MathUtils.clamp(target - d * 0.0008 * k1, TH_END, TH_START);
  }, { passive: false });
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, t: target, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 6) { drag.moved = true; canvas.classList.add('dragging'); if (mode === 'focus') stepBack(); drag.t = target; drag.x = e.clientX; drag.y = e.clientY; }
      if (drag.moved && mode === 'walk') {
        const d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
        target = MathUtils.clamp(drag.t + d * (portrait() ? 0.0034 : 0.0018) * k1, TH_END, TH_START);
      }
      return;
    }
    const hit = pick(e.clientX, e.clientY);
    canvas.style.cursor = hit ? 'pointer' : '';
  });
  canvas.addEventListener('pointerup', (e) => {
    const was = drag; drag = null; canvas.classList.remove('dragging');
    if (!was || was.moved) return;
    const hit = pick(e.clientX, e.clientY);
    if (!hit) { stepBack(); return; }
    if (hit.userData.door) { leave(); return; }
    if (hit.userData.pet) { cat.pet(performance.now()); return; }
    const i = hit.userData.stop;
    if (mode === 'focus' && focused === i) openFocused();
    else focus(i);
  });
  addEventListener('keydown', (e) => {
    if (dlg.open) return;
    if (e.key === 'Escape') stepBack();
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
  });
  document.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => step(+b.dataset.step)));

  function step(d) {
    // go to the next painting along the passage
    let i;
    if (mode === 'focus') i = focused + d;
    else {
      const ahead = stops.map((s, k) => ({ k, dd: th - s.th })).filter((o) => (d > 0 ? o.dd > 0.03 * k1 : o.dd < -0.03 * k1));
      if (!ahead.length) return;
      i = d > 0 ? ahead[0].k : ahead[ahead.length - 1].k;
    }
    if (i < 0 || i >= stops.length) return;
    focus(i);
  }
  function openFocused() {
    const s = stops[focused];
    if (s.art >= 0) openLarge(s.art);
    else if (commissions) location.href = `mailto:${contact.email}?subject=Art%20commission`;
  }

  const ray = new Raycaster();
  const ndc = new Vector2();
  function pick(x, y) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects([...pickables, farDoor, ...toys.filter((t) => t.parent.visible)], false)[0];
    return h && h.distance < 14 ? h.object : null;
  }

  function leave() {
    if (isInside) { go('index.html#fall-end'); return; }       // the room is waiting underneath
    hall.classList.add('leaving');
    setTimeout(() => go('index.html#fall-end', () => hall.classList.remove('leaving')), 600);
  }
  document.querySelector('.back-link').addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); leave();
  });
  addEventListener('pageshow', (e) => { if (e.persisted) hall.classList.remove('leaving'); });

  // ---------- instructions: an arrow on the floor and the written hint ----------
  // They show by themselves on the first visit and go at the first click; the "?" brings them back.
  const guide = (() => {
    const btn = document.querySelector('[data-guide]');
    let on = false, seen = false;
    try { seen = !!localStorage.getItem('guide-hall'); } catch { /* private mode: show it again */ }
    const set = (v) => {
      if (v === on) return;
      on = v;
      if (v) arrow.show(Math.max(th - 2.3 / RC, WALL_B + (arrow.length + 0.5) / RC)); else arrow.hide();
      hall.classList.toggle('guided', v); btn.classList.toggle('open', v);
      btn.lastElementChild.textContent = v ? 'Hide instructions' : 'Show instructions';
      if (!v) { btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse'); }
    };
    btn.addEventListener('click', () => { const v = !on; if (v) stepBack(); set(v); });
    addEventListener('pointerdown', (e) => { if (!btn.contains(e.target)) set(false); }, true);
    addEventListener('keydown', (e) => { if (!btn.contains(e.target)) set(false); }, true);
    return {
      off() { set(false); },
      arrive() {
        if (seen) return;
        seen = true; try { localStorage.setItem('guide-hall', '1'); } catch { /* fine */ }
        set(true);
      },
      // walked past it: it has done its work
      step(now, dt) { if (on && th < arrow.end) set(false); arrow.step(now, dt, reduce); },
    };
  })();

  // ---------- UI text ----------
  const nowTitle = document.querySelector('.now-title');
  const nowLabel = document.querySelector('.now-label');
  const openBtn = document.querySelector('.open-large');
  const hintA = document.querySelector('.hint-a'), hintB = document.querySelector('.hint-b');
  openBtn.addEventListener('click', openFocused);
  let lastNear = -2;
  function ui() {
    hall.classList.toggle('focused', mode === 'focus');
    if (mode === 'focus') {
      const s = stops[focused];
      nowLabel.textContent = 'Looking at';
      nowTitle.textContent = s.title;
      openBtn.hidden = false;
      openBtn.textContent = s.art >= 0 ? 'View it large' : 'Email me about a commission';
      hintA.textContent = s.art >= 0 ? 'Click the painting again to view it large.' : 'Click the frame again to email me.';
      hintB.textContent = 'Esc or click away to step back.';
      lastNear = -2;
    } else {
      openBtn.hidden = true;
      hintA.textContent = 'Scroll or drag to walk.';
      hintB.textContent = 'Click a painting to step up to it.';
    }
  }
  function nearUI() {
    if (mode !== 'walk') return;
    let best = -1, bd = 0.22 * k1;
    stops.forEach((s, k) => { const d = th - s.th; if (d > -0.06 * k1 && d < bd) { bd = d; best = k; } });
    if (best === lastNear) return;
    lastNear = best;
    nowLabel.textContent = best >= 0 ? 'Passing' : '';
    nowTitle.textContent = best >= 0 ? stops[best].title : (th < TH_END + 0.05 * k1 ? 'The door back to the well' : '');
  }

  // specks of dust keep their size in the air, whatever the window or the lens
  const lens = (px) => dusts.forEach(({ motes }) => { motes.material.uniforms.uPx.value = px / 2 / Math.tan(MathUtils.degToRad(camera.fov / 2)); });
  const finish = makeFinish(renderer, scene, camera, {
    small, vignette: 0.55,
    onLevel(q) { motesOn = q < 2; moon?.motes.forEach((m) => { m.motes.visible = motesOn; }); },
    onResize(w, h, px) {
      camera.aspect = w / h;
      camera.fov = wide = w < h ? 84 : 66;
      camera.updateProjectionMatrix();
      lens(px);
    },
  });
  addEventListener('resize', () => finish.resize(hall.clientWidth, hall.clientHeight));
  finish.start(hall.clientWidth, hall.clientHeight, isInside ? parent.sharpness?.() : 0);
  await breathe();
  const shaders = () => (isInside ? finish.compileInTurn(breathe, () => (isAwaited() ? 4 : 1)) : finish.compile());
  const inTurn = shaders(); loads.push(inTurn);       // the cat's own shaders follow when she has arrived
  loads.push(Promise.resolve(cat?.ready).then(() => { lamps.forEach((l) => { l.sp.shadow.needsUpdate = true; }); return inTurn; }).then(shaders));

  // what moves by itself. `lag`: how long the hall stood still between its pictures in the doorway and now
  let lag = 0, due = 0;       // due: lamps that have yet to draw the cat's new shadow, one to a picture
  function alive(now) {
    now -= lag;
    dusts.forEach(({ cone }) => { cone.uniforms.uTime.value = (now / 1000) % 10000; });
    if (!reduce) { if (cat?.step(now)) due = lamps.length; plant?.step(now); }
    if (due) lamps[--due].sp.shadow.needsUpdate = true;
  }

  // Seen from the room of screens, through its door. The two doors are one and the same place, so what
  // that visitor sees through the opening is drawn from where they stand. In `at` and `dir`, x is to the
  // right of the middle of the door, y up from the floor and z in through the door, which is as deep as SILL.
  const SILL = 0.5;
  const ahead = new Vector3(Math.sin(WALL_A), 0, -Math.cos(WALL_A)), right = new Vector3(Math.cos(WALL_A), 0, Math.sin(WALL_A));
  const turned = (v, out) => out.copy(ahead).multiplyScalar(v.z).addScaledVector(right, v.x).setY(v.y);
  const placed = (v, out) => turned(v, out).addScaledVector(ahead, -SILL).addScaledVector(right, RC);
  const aim = new Vector3();
  const fitWindow = () => finish.fit(hall.clientWidth, hall.clientHeight);
  // `size`: of the picture, in the window's own pixels. No view at all ends it.
  function lookIn(view) {
    if (!view) { fitWindow(); return null; }
    const { at, dir, up, fov, size, now } = view;
    behindUs.visible = false;
    finish.fit(...size);
    camera.fov = fov; camera.updateProjectionMatrix(); lens(finish.size.height);
    placed(at, camera.position); turned(dir, aim).add(camera.position); turned(up, camera.up);
    camera.lookAt(aim); camera.up.set(0, 1, 0);
    lag = 0; alive(now); serve(WALL_A);
    finish.glimpse(true); finish.render(now); finish.pause();
    return { canvas, ring: [RC, RI, RO, H + RISE * 0.7] };
  }
  // through it: the same place and view, in this passage's own terms
  function stepIn({ pace, at, dir, fov, stamp }) {
    lag = stamp ? performance.now() - stamp : 0;
    placed(at, aim);
    const th = Math.atan2(aim.z, aim.x), r = Math.hypot(aim.x, aim.z);
    turned(dir, aim);
    const on = aim.x * Math.sin(th) - aim.z * Math.cos(th), out = aim.x * Math.cos(th) + aim.z * Math.sin(th);
    return { pace, t: 0, fov, far: (th - TH_START) * RC, from: { r, y: at.y, yaw: Math.atan2(out, on), pitch: aim.y / Math.hypot(on, out) } };
  }

  let last = performance.now();
  let awake = false;                         // false while the visitor is in the other room
  function frame(now) {
    if (!awake) { finish.pause(); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden && !isCovered() && scrollY < innerHeight) {
      const from = pose.th;
      if (glide) {
        const t = reduce ? 1 : Math.min(1, (now - glide.t0) / glide.dur);
        const e4 = 1 - Math.pow(1 - t, 4), e2 = 1 - Math.pow(1 - t, 2), e3 = 1 - Math.pow(1 - t, 3);
        pose = {
          th: MathUtils.lerp(glide.from.th, glide.to.th, e4),
          yaw: MathUtils.lerp(glide.from.yaw, glide.to.yaw, e2),
          r: MathUtils.lerp(glide.from.r, glide.to.r, e3),
          y: MathUtils.lerp(glide.from.y, glide.to.y, e3),
          pitch: MathUtils.lerp(glide.from.pitch, glide.to.pitch, e3),
        };
        if (t === 1) glide = null;
      } else if (mode === 'walk') {
        th = reduce ? target : th + (target - th) * (1 - Math.exp(-dt / 0.55));
        pose = walkPose(th);
        if (arrive) {
          // the first steps carry on from the walk to the door and come to rest, while the eyes come
          // round to the way ahead. Walking on meanwhile simply adds to it
          const { from: a, far } = arrive, t = arrive.t = reduce ? 1 : Math.min(1, arrive.t + (dt * arrive.pace) / (2 * far)), e = MathUtils.smootherstep(t, 0, 0.8);
          pose.th += (far / RC) * (1 - t) ** 2;
          for (const k of ['r', 'y', 'yaw', 'pitch']) pose[k] = MathUtils.lerp(a[k], pose[k], e);
          if (arrive.fov) { camera.fov = MathUtils.lerp(arrive.fov, wide, e); camera.updateProjectionMatrix(); lens(finish.size.height); }
          if (t === 1) arrive = null;
        }
      }
      if (!arrive && camera.fov !== wide) { camera.fov += MathUtils.clamp(wide - camera.fov, -40 * dt, 40 * dt); camera.updateProjectionMatrix(); }
      behindUs.visible = !arrive?.fov;
      gait.step((pose.th - from) * pose.r, dt, { still: mode === 'focus' });    // steady in front of a picture
      if (!drag) {
        const k = 1 - Math.exp(-dt / 0.45);
        drift.x += (mouse.x - drift.x) * k; drift.y += (mouse.y - drift.y) * k;
      }
      alive(now);
      apply(pose);
      serve(pose.th);
      if (!arrive) guide.arrive();
      guide.step(now, dt);
      nearUI();
      finish.render(now);
    } else finish.pause();
    requestAnimationFrame(frame);
  }

  // The first picture sends everything to the graphics card. Built out of sight, that is done here,
  // a piece at a time while the visitor is still walking to the door, so the first step inside is free.
  async function firstPicture() {
    if (!isInside) return;
    const sheets = new Set();
    scene.traverse((o) => [o.material].flat().forEach((m) => m && Object.values(m).forEach((v) => v?.isTexture && !v.isRenderTargetTexture && v.image && sheets.add(v))));
    let since = performance.now();
    for (const t of sheets) {
      renderer.initTexture(t);
      if (performance.now() - since > 6) { await breathe(); since = performance.now(); }
    }
    apply(pose);
    await finish.firstPicture(breathe);
    finish.render(performance.now()); finish.pause();
    hall.classList.add('lit');
  }
  // the visitor comes in, for the first time or again
  function enter(walk) {
    awake = true; mode = 'walk'; focused = -1; glide = drag = null;
    target = th = TH_START; pose = walkPose(th);
    finish.glimpse(false); fitWindow(); camera.fov = wide; camera.updateProjectionMatrix(); lens(finish.size.height);
    arrive = walk?.at ? stepIn(walk) : { pace: 1.2, t: 0, far: ARRIVE, from: walkPose(TH_START) };
    gait.follow(walk);
    ui();
    requestAnimationFrame((t) => { last = t; frame(t); hall.classList.add('ready'); ask(); });
  }
  // and has left: nothing is drawn until the next visit
  function sleep() {
    awake = false; guide.off(); if (dlg.open) dlg.close();
    setTimeout(() => { if (!awake) hall.classList.remove('ready'); }, 600);
    wait();
  }
  const wait = () => Promise.resolve(curtain(lookIn, sleep)).then(enter);
  Promise.race([Promise.all(loads), new Promise((r) => { if (!isInside) setTimeout(r, 4000); })]).then(firstPicture).then(wait);

  // ---------- textures ----------
  function commissionTex() {
    const t = canvasTex(400, 512, (g, w, h) => {
      g.fillStyle = '#16213c'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(237,230,216,0.35)'; g.lineWidth = 3; g.setLineDash([14, 10]);
      g.strokeRect(28, 28, w - 56, h - 56);
      g.setLineDash([]);
      g.fillStyle = '#ede6d8'; g.textAlign = 'center';
      g.font = '700 50px "Big Shoulders", sans-serif';
      g.fillText('THIS FRAME', w / 2, h / 2 - 40);
      g.fillText('IS EMPTY', w / 2, h / 2 + 12);
      g.font = '400 21px "Plex", sans-serif';
      g.fillStyle = 'rgba(237,230,216,0.75)';
      g.fillText('Commissions are open.', w / 2, h / 2 + 60);
      g.fillText('Click to email me.', w / 2, h / 2 + 88);
    });
    document.fonts.ready.then(() => {
      // redraw once the fonts have arrived
      const fresh = commissionTex.cache || null;
      if (!fresh) { commissionTex.cache = true; const n = commissionTex(); t.image = n.image; t.needsUpdate = true; }
    });
    return t;
  }
}

// ---------- shared pieces ----------
// what the gilt sees: dark walls, warm lamps on both sides, a gold line high up
function hallReflections(renderer) {
  const s = new Scene();
  s.background = new Color(0x060a14);
  const panel = (w, h, color, power, a, y, r = 5) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }));
    m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.lookAt(0, y * 0.5, 0); s.add(m);
  };
  for (let i = 0; i < 6; i++) { panel(1.5, 1, 0xffc68a, 2.6, i * 1.05, 0.9); panel(2.4, 0.12, 0xffd39a, 4, i * 1.05 + 0.5, 3.2); }
  const floor = new Mesh(new CircleGeometry(5, 24), new MeshBasicMaterial({ color: 0x24160c }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.3; s.add(floor);
  const pm = new PMREMGenerator(renderer);
  const t = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return t;
}

// a mitred picture frame: one carved profile swept round the rectangle w by h
function frameGeo(w, h) {
  // [distance outwards from the opening, height off the wall]
  const P = [[0, 0.05], [0.012, 0.072], [0.03, 0.066], [0.045, 0.074], [0.075, 0.108], [0.1, 0.118], [0.122, 0.108], [0.135, 0.084], [0.15, 0.078], [0.162, 0.05], [0.165, 0]];
  const pos = [], uv = [];
  const corner = (i, d) => { const x = i === 0 || i === 3 ? -1 : 1, y = i < 2 ? 1 : -1; return [x * (w / 2 + d), y * (h / 2 + d)]; };
  for (let s = 0; s < 4; s++) {
    for (let k = 0; k < P.length - 1; k++) {
      const [d0, z0] = P[k], [d1, z1] = P[k + 1];
      const a = corner(s, d0), b = corner((s + 1) % 4, d0), c = corner((s + 1) % 4, d1), d = corner(s, d1);
      const len = s % 2 ? h : w, v0 = k / P.length, v1 = (k + 1) / P.length;
      pos.push(...a, z0, ...c, z1, ...b, z0, ...a, z0, ...d, z1, ...c, z1);
      uv.push(0, v0, len, v1, len, v0, 0, v0, 0, v1, len, v1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}
