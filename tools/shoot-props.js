// Built only for tools/shoot-props.html: one warm lamp from above, as in the library.
import { ACESFilmicToneMapping, Box3, Color, DirectionalLight, HemisphereLight, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Vector3, WebGLRenderer } from 'three';
import * as P from '../src/props.js';
export async function shoot(into) {
  const cat = P.makeCat({ pose: 'sitting', tail: 'wrapped' }); await cat.ready; cat.group.rotation.y = 0.35;
  const globe = P.makeGlobe(); globe.group.rotation.y = -0.25; await new Promise((r) => setTimeout(r, 600));
  const hat = P.makeHat(); hat.rotation.set(0.95, 0, 0.1);
  const ship = P.makeShip(); ship.rotation.y = -0.42;
  const belt = P.makeBelt(); belt.rotation.y = -0.45;
  const trophy = P.makeTrophy(); trophy.rotation.y = 0.35;
  const things = { cat: cat.group, globe: globe.group, hat, ship, belt, trophy, brushes: P.makeBrushes() };
  for (const [id, o] of Object.entries(things)) {
    const r = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.shadowMap.enabled = true; r.setClearColor(0, 0);
    const s = new Scene(), env = new Scene(); env.background = new Color(0x0c0907);
    [[3, 1.4, 0, 3.4, 1.2, 7], [1.2, 2.4, -3.4, 1, 1, 2.2], [1.3, 2.4, 3.4, 0.6, 0.6, 1.3], [1.4, 2.6, -1.6, 0.2, 4, 3]].forEach(([w, h, x, y, z, p]) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(0xffc68a).multiplyScalar(p) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); });
    s.environment = new PMREMGenerator(r).fromScene(env, 0.03).texture; s.environmentIntensity = 0.55;
    s.add(new HemisphereLight(0x8a7a68, 0x2a1e14, 1.5)); const l = new DirectionalLight(0xffcf9a, 3.4); l.position.set(-0.5, 1.6, 1.1); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); Object.assign(l.shadow.camera, { left: -0.4, right: 0.4, top: 0.5, bottom: -0.4 }); l.shadow.normalBias = 0.002; s.add(l);
    s.add(o); const b = new Box3().setFromObject(o), c = b.getCenter(new Vector3());
    const cam = new PerspectiveCamera(12, 1, 0.1, 20), D = 3; cam.position.set(c.x, c.y + 0.32, c.z + D); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    // the tightest frame round it, as a view offset
    const v = new Vector3(); let x0 = 1, x1 = -1, y0 = 1, y1 = -1;
    o.updateMatrixWorld(true); o.traverse((m) => { const p = m.geometry?.attributes.position; if (p) for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } });
    const F = 2000, px = [(x0 * 0.5 + 0.5) * F - 8, (0.5 - y1 * 0.5) * F - 8, (x1 - x0) * F / 2 + 16, (y1 - y0) * F / 2 + 16], k = 512 / Math.max(px[2], px[3]);
    cam.setViewOffset(F, F, ...px); r.setSize(Math.round(px[2] * k), Math.round(px[3] * k)); r.render(s, cam);
    const el = r.domElement; el.id = id; el.dataset.h = ((px[3] - 16) / F * 2 * Math.tan(Math.PI / 30) * D).toFixed(3); into.append(el);
  }
}
