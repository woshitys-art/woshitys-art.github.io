// Built only for tools/shoot-props.html: one warm lamp from above, as in the library.
import { ACESFilmicToneMapping, Box3, Color, DirectionalLight, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Vector3, WebGLRenderer } from 'three';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { leather } from '../src/textures.js';
import * as P from '../src/props.js';

// a few plain books lying flat, spines to the front
function makeStack(covers) {
  const k = P.kit(), page = new MeshStandardMaterial({ color: 0xb9a985, roughness: 0.95 }), gilt = new MeshStandardMaterial({ color: 0xb08a48, roughness: 0.4, metalness: 0.8 });
  const hide = leather(256).surf; hide.wrapS = hide.wrapT = 1000; hide.repeat.set(3, 1);
  let y = 0;
  covers.forEach(([color, w, t, x, turn]) => {
    const skin = new MeshStandardMaterial({ color, roughness: turn > 0 ? 0.62 : 0.95, bumpMap: hide, bumpScale: turn > 0 ? 1.4 : 0.6 }), put = (m, g, px, py, pz) => k.add(m, g.translate(px, py, pz).rotateY(turn), x, y, 0);
    put(page, new RoundedBoxGeometry(w - 0.012, t - 0.01, 0.17, 1, 0.002), 0, t / 2, -0.006);
    for (const h of [0.0025, t - 0.0025]) put(skin, new RoundedBoxGeometry(w, 0.005, 0.18, 2, 0.002), 0, h, 0);
    put(skin, new RoundedBoxGeometry(w, t, 0.016, 4, 0.007), 0, t / 2, 0.088);
    for (const s of [-0.38, -0.33, 0.33, 0.38]) put(gilt, new RoundedBoxGeometry(0.002, t * 0.94, 0.001, 1, 0.0004), s * w, t / 2, 0.0965);
    y += t;
  });
  return k.done();
}
export async function shoot(into) {
  const cat = P.makeCat({ pose: 'sitting', tail: 'wrapped' }); await cat.ready; cat.group.rotation.y = 0.35;
  const globe = P.makeGlobe(); globe.group.rotation.y = -0.25; await new Promise((r) => setTimeout(r, 600));
  const hat = P.makeHat(); hat.rotation.set(0.95, 0, 0.1);
  const ship = P.makeShip(); ship.rotation.y = -0.42;
  const belt = P.makeBelt(); belt.rotation.y = -0.45;
  const trophy = P.makeTrophy(); trophy.rotation.y = 0.35;
  const things = { cat: cat.group, 'cat-ear': cat.group, 'cat-shut': cat.group, globe: globe.group, hat, ship, belt, trophy, brushes: P.makeBrushes(),
    stack1: makeStack([[0x3a1c18, 0.27, 0.046, 0, 0.03], [0x1c2f33, 0.25, 0.034, -0.008, -0.05], [0x4a3a1e, 0.22, 0.04, 0.012, 0.09]]),
    stack2: makeStack([[0x1f2a3e, 0.26, 0.038, 0, -0.04], [0x3c2c1c, 0.24, 0.05, 0.01, 0.05]]) };
  for (const [id, o] of Object.entries(things)) {
    const r = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.shadowMap.enabled = true; r.setClearColor(0, 0);
    const s = new Scene(), env = new Scene(); env.background = new Color(0x0c0907);
    [[3, 1.4, 0, 3.4, 1.2, 7], [1.2, 2.4, -3.4, 1, 1, 2.2], [1.3, 2.4, 3.4, 0.6, 0.6, 1.3], [1.4, 2.6, -1.6, 0.2, 4, 3]].forEach(([w, h, x, y, z, p]) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(0xffc68a).multiplyScalar(p) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); });
    s.environment = new PMREMGenerator(r).fromScene(env, 0.03).texture; s.environmentIntensity = 0.55;
    s.add(new HemisphereLight(0x8a7a68, 0x2a1e14, 1.5)); const l = new DirectionalLight(0xffcf9a, 3.4); l.position.set(-0.5, 1.6, 1.1); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); Object.assign(l.shadow.camera, { left: -0.4, right: 0.4, top: 0.5, bottom: -0.4 }); l.shadow.normalBias = 0.002; s.add(l);
    // the cat sits for three: at rest, an ear turned, and eyes closed
    if (o === cat.group) cat.hold({ ear: id === 'cat-ear' ? 0.42 : 0, open: id === 'cat-shut' ? 0 : 1 });
    const fur = o === cat.group ? 14 : 0;
    s.add(o); const b = new Box3().setFromObject(o), c = b.getCenter(new Vector3());
    const cam = new PerspectiveCamera(12, 1, 0.1, 20), D = 3; cam.position.set(c.x, c.y + 0.32, c.z + D); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    // the tightest frame round it, as a view offset
    const v = new Vector3(); let x0 = 1, x1 = -1, y0 = 1, y1 = -1;
    o.updateMatrixWorld(true); o.traverse((m) => { const p = m.geometry?.attributes.position; if (p) for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } });
    const F = 2000, px = [(x0 * 0.5 + 0.5) * F - 8 - fur, (0.5 - y1 * 0.5) * F - 8 - fur, (x1 - x0) * F / 2 + 16 + fur * 2, (y1 - y0) * F / 2 + 9 + fur], k = 512 / Math.max(px[2], px[3]);
    cam.setViewOffset(F, F, ...px); r.setSize(Math.round(px[2] * k), Math.round(px[3] * k)); r.render(s, cam);
    const el = r.domElement; el.id = id; el.dataset.h = ((px[3] - 9) / F * 2 * Math.tan(Math.PI / 30) * D).toFixed(3); into.append(el);
  }
}
