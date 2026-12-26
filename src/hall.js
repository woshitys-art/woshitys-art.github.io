// The art hallway: a curved gallery passage. The centre of the curve is on the
// left; walking forward follows the curve. Paintings hang on both walls under
// warm picture lights. Click a painting to step up to it, click again to see
// it large.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, Group, PlaneGeometry,
  BoxGeometry, CylinderGeometry, RingGeometry, MeshBasicMaterial, MeshStandardMaterial,
  CanvasTexture, TextureLoader, SRGBColorSpace, Vector2, Vector3, Raycaster,
  AmbientLight, HemisphereLight, PointLight, AdditiveBlending, BackSide, FrontSide,
  DoubleSide, MathUtils, SpotLight, NeutralToneMapping, PCFSoftShadowMap, PMREMGenerator,
  RepeatWrapping, TorusGeometry, Object3D,
} from 'three';
import { RoomEnvironment } from 'three-addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { makePost } from './post.js';
import { artworks } from './data.js';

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
  dImg.src = a.src; dImg.alt = a.alt;
  dlg.querySelector('h2').textContent = a.title;
  dlg.querySelector('.large-stage').textContent = a.stage;
  dlg.showModal();
}
artworks.forEach((a, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'art-card';
  b.innerHTML = `<img src="${a.src}" alt="${a.alt}" width="${a.w}" height="${a.h}" loading="lazy"><h3>${a.title}</h3><p>${a.stage}</p>`;
  b.addEventListener('click', () => openLarge(i));
  cards.appendChild(b);
});
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > innerHeight - 70), { passive: true });
document.querySelectorAll('.hall-caption .mask').forEach((m, i) => m.style.setProperty('--i', i));

if (!root.classList.contains('no3d')) startHall();

function startHall() {
  const RO = 14, RI = 9.4, H = 4.8;           // outer radius, inner radius, height
  const RC = (RO + RI) / 2;                 // walking line
  const TH_START = 0.22, TH_END = -0.9;    // walkable range (forward = decreasing angle)
  const WALL_A = 0.4, WALL_B = -1.32;       // the two end walls
  const PY = 1.75;                          // painting centre height
  const ART_H = 1.7;

  // hang plan: wall, angle
  const plan = [
    { art: 0, wall: 'outer', th: -0.2 },
    { art: 1, wall: 'inner', th: -0.3 },
    { art: 2, wall: 'outer', th: -0.66 },
    { art: -1, wall: 'inner', th: -0.78 },   // empty frame: commissions open
  ];

  const canvas = document.getElementById('hall-canvas');
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  scene.background = new Color(0x0d1426);
  scene.fog = new Fog(0x0d1426, 6, 26);
  const camera = new PerspectiveCamera(56, 1, 0.05, 80);
  scene.add(new AmbientLight(0x9fb0d8, 0.6));
  scene.add(new HemisphereLight(0x4a5f99, 0x1a1408, 0.45));
  {
    const pm = new PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.12;
    pm.dispose();
  }
  const post = makePost(renderer, scene, camera, { strength: 0.4, threshold: 1, vignette: 0.5 });

  const span = WALL_A - WALL_B;
  // three.js cylinders start at +z and turn towards +x; convert our angle (x = cos, z = sin)
  const cylStart = Math.PI / 2 - WALL_A;
  const wallTex = plasterTex();
  const wallMat = (side) => new MeshStandardMaterial({ color: 0xffffff, map: wallTex, roughness: 0.9, side });
  const outer = new Mesh(new CylinderGeometry(RO, RO, H, 120, 1, true, cylStart, span), wallMat(BackSide));
  outer.position.y = H / 2;
  const inner = new Mesh(new CylinderGeometry(RI, RI, H, 90, 1, true, cylStart, span), wallMat(FrontSide));
  inner.position.y = H / 2;
  outer.receiveShadow = inner.receiveShadow = true;
  scene.add(outer, inner);
  // skirting and picture rail mouldings along both walls
  const trim = new MeshStandardMaterial({ color: 0x2b2a2e, roughness: 0.45, metalness: 0.1 });
  const brassRail = new MeshStandardMaterial({ color: 0xb8924c, roughness: 0.3, metalness: 0.9 });
  for (const [rad, side] of [[RO - 0.03, BackSide], [RI + 0.03, FrontSide]]) {
    const skirt = new Mesh(new CylinderGeometry(rad, rad, 0.18, 120, 1, true, cylStart, span), trim.clone());
    skirt.material.side = side; skirt.position.y = 0.09; scene.add(skirt);
    const dado = new Mesh(new CylinderGeometry(rad, rad, 0.05, 120, 1, true, cylStart, span), trim.clone());
    dado.material.side = side; dado.position.y = 0.95; scene.add(dado);
    const rail = new Mesh(new CylinderGeometry(rad - 0.01, rad - 0.01, 0.025, 120, 1, true, cylStart, span), brassRail.clone());
    rail.material.side = side; rail.position.y = H - 0.55; scene.add(rail);
  }
  // a cove light running along the ceiling
  for (const rad of [RO - 0.25, RI + 0.25]) {
    const cove = new Mesh(new CylinderGeometry(rad, rad, 0.03, 120, 1, true, cylStart, span), new MeshBasicMaterial({ color: new Color(0xffd9a0).multiplyScalar(1.6), toneMapped: false, side: DoubleSide }));
    cove.position.y = H - 0.08; scene.add(cove);
  }

  const floorTex = parquetTex();
  const ringStart = WALL_B;  // with the y flip below, ring angle = our angle
  const floor = new Mesh(new RingGeometry(RI, RO, 120, 1, ringStart, span), new MeshStandardMaterial({ map: floorTex, roughness: 0.42, metalness: 0.05, color: 0xb0a090 }));
  floor.rotation.x = -Math.PI / 2;
  floor.scale.y = -1;  // flip so angles match x = cos, z = sin
  floor.material.side = DoubleSide;
  floor.receiveShadow = true;
  scene.add(floor);
  const ceil = new Mesh(new RingGeometry(RI, RO, 120, 1, ringStart, span), new MeshStandardMaterial({ color: 0x111a30, side: DoubleSide }));
  ceil.rotation.x = -Math.PI / 2; ceil.scale.y = -1; ceil.position.y = H;
  scene.add(ceil);

  // end walls
  function endWall(th, withDoor) {
    const g = new Group();
    const w = RO - RI + 0.4;
    const m = new Mesh(new PlaneGeometry(w, H), wallMat(DoubleSide));
    m.position.y = H / 2;
    g.add(m);
    if (withDoor) {
      const d = new Mesh(new PlaneGeometry(1.3, 2.5), new MeshBasicMaterial({ map: doorTex(), toneMapped: false, fog: false }));
      d.position.set(0, 1.25, 0.02);
      d.userData.door = true;
      g.add(d);
      const frame = new MeshStandardMaterial({ color: 0x8a6a2c, roughness: 0.5 });
      for (const x of [-0.71, 0.71]) { const j = new Mesh(new BoxGeometry(0.1, 2.6, 0.12), frame); j.position.set(x, 1.3, 0.04); g.add(j); }
      const l = new Mesh(new BoxGeometry(1.52, 0.1, 0.12), frame); l.position.set(0, 2.6, 0.04); g.add(l);
    }
    g.position.set(Math.cos(th) * RC, 0, Math.sin(th) * RC);
    // face along the passage
    g.lookAt(g.position.x - Math.sin(th) * Math.sign(TH_END - th), 0, g.position.z + Math.cos(th) * Math.sign(TH_END - th));
    scene.add(g);
    return g;
  }
  endWall(WALL_A, false);
  const far = endWall(WALL_B, true);
  const farDoor = far.children.find((c) => c.userData.door);
  const farLight = new PointLight(0xf2a33a, 6, 6, 1.6);
  farLight.position.set(Math.cos(WALL_B + 0.06) * RC, 1.4, Math.sin(WALL_B + 0.06) * RC);
  scene.add(farLight);

  // paintings
  const loader = new TextureLoader();
  const glowTex = tex(256, 512, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h * 0.32, 0, w / 2, h * 0.32, w * 0.62);
    r.addColorStop(0, 'rgba(255,205,130,0.85)');
    r.addColorStop(0.4, 'rgba(255,190,110,0.28)');
    r.addColorStop(1, 'rgba(255,190,110,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
    const fade = g.createLinearGradient(0, 0, 0, h);
    fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(0.5, 'rgba(0,0,0,0)'); fade.addColorStop(0.85, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = fade; g.fillRect(0, 0, w, h);
  });
  const frameMat = new MeshStandardMaterial({ color: 0xc19a4e, roughness: 0.32, metalness: 0.85, map: giltTex() });
  const lampMat = new MeshStandardMaterial({ color: 0x9c7a34, roughness: 0.3, metalness: 0.8 });
  const stepMat = new MeshStandardMaterial({ color: 0x1c1712, roughness: 0.5, metalness: 0.2 });
  const matMat = new MeshStandardMaterial({ color: 0xece4d4, roughness: 0.95 });
  const pickables = [];
  const loads = [];
  const stops = [];
  plan.forEach((p, idx) => {
    const a = p.art >= 0 ? artworks[p.art] : null;
    const aspect = a ? a.w / a.h : 0.78;
    const h = a ? Math.min(ART_H, 2.3 / aspect) : 1.5;
    const w = h * aspect;
    const g = new Group();
    const r = p.wall === 'outer' ? RO - 0.02 : RI + 0.02;
    g.position.set(Math.cos(p.th) * r, 0, Math.sin(p.th) * r);
    if (p.wall === 'outer') g.lookAt(0, 0, 0); else g.lookAt(g.position.x * 2, 0, g.position.z * 2);

    const glow = new Mesh(new PlaneGeometry(w * 1.9, h * 1.9), new MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.85 }));
    glow.position.set(0, PY + h * 0.2, 0.01);
    glow.visible = false;   // the spot light does this now
    g.add(glow);
    // moulded frame: outer gilt bar, a dark inner step, then a linen mat around the work
    const frame = new Mesh(new RoundedBoxGeometry(w + 0.3, h + 0.3, 0.09, 3, 0.03), frameMat);
    frame.position.set(0, PY, 0.045);
    frame.castShadow = true;
    g.add(frame);
    const step = new Mesh(new BoxGeometry(w + 0.2, h + 0.2, 0.1), stepMat);
    step.position.set(0, PY, 0.05);
    g.add(step);
    const mat = new Mesh(new PlaneGeometry(w + 0.16, h + 0.16), matMat);
    mat.position.set(0, PY, 0.101);
    g.add(mat);
    let face;
    if (a) {
      const t = loader.load(a.src);
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      loads.push(new Promise((res) => { const im = new Image(); im.onload = im.onerror = res; im.src = a.src; }));
      face = new Mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({ map: t, roughness: 0.75, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22 }));
    } else {
      face = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: commissionTex(), toneMapped: false }));
    }
    face.position.set(0, PY, 0.103);
    face.userData = { stop: idx };
    g.add(face);
    pickables.push(face);
    // picture light: wall plate, two arms, a brass hood with a glowing strip underneath
    const lampW = Math.min(w * 0.6, 0.9);
    const ly = PY + h / 2 + 0.28;
    const plateM = new Mesh(new BoxGeometry(0.12, 0.08, 0.02), lampMat); plateM.position.set(0, ly - 0.02, 0.01); g.add(plateM);
    for (const sx of [-0.25, 0.25]) {
      const arm = new Mesh(new CylinderGeometry(0.008, 0.008, 0.26, 8), lampMat);
      arm.rotation.x = Math.PI / 2 - 0.35; arm.position.set(sx * lampW, ly + 0.03, 0.13); g.add(arm);
    }
    const hood = new Mesh(new CylinderGeometry(0.045, 0.045, lampW, 24, 1, false, Math.PI, Math.PI), lampMat);
    hood.rotation.z = Math.PI / 2; hood.position.set(0, ly + 0.06, 0.26); g.add(hood);
    const strip = new Mesh(new PlaneGeometry(lampW * 0.95, 0.02), new MeshBasicMaterial({ color: new Color(0xffe0b0).multiplyScalar(2.2), toneMapped: false }));
    strip.rotation.x = Math.PI / 2; strip.position.set(0, ly + 0.035, 0.26); g.add(strip);
    scene.add(g);
    g.updateMatrixWorld(true);
    const sp = new SpotLight(0xffc98f, 15, 6, 0.6, 0.7, 1.6);
    sp.position.copy(g.localToWorld(new Vector3(0, ly + 0.02, 0.32)));
    sp.target.position.copy(g.localToWorld(new Vector3(0, PY - 0.2, 0)));
    sp.castShadow = true;
    sp.shadow.mapSize.set(512, 512);
    sp.shadow.bias = -0.0006; sp.shadow.normalBias = 0.02; sp.shadow.radius = 4;
    scene.add(sp, sp.target);
    stops.push({ th: p.th, wall: p.wall, title: a ? a.title : 'An empty frame: commissions are open', art: p.art });
  });

  // ---------- camera ----------
  const portrait = () => innerWidth < innerHeight;
  const walkPose = (th) => ({ th, r: RC, yaw: portrait() ? -0.16 : -0.2, y: 1.66, pitch: -0.04 });
  function focusPose(s) {
    const d = portrait() ? 4.4 : 3.2;
    return s.wall === 'outer'
      ? { th: s.th, r: RO - d, yaw: Math.PI / 2, y: PY - 0.05, pitch: 0 }
      : { th: s.th, r: RI + d, yaw: -Math.PI / 2, y: PY - 0.05, pitch: 0 };
  }
  // yaw 0 looks along the passage, +pi/2 at the outer wall (right), -pi/2 at the inner wall (left)
  function apply(p) {
    const pos = new Vector3(Math.cos(p.th) * p.r, p.y, Math.sin(p.th) * p.r);
    const t = new Vector3(Math.sin(p.th), 0, -Math.cos(p.th));
    const n = new Vector3(Math.cos(p.th), 0, Math.sin(p.th));
    const dir = t.multiplyScalar(Math.cos(p.yaw)).add(n.multiplyScalar(Math.sin(p.yaw)));
    camera.position.copy(pos);
    camera.lookAt(pos.x + dir.x, pos.y + dir.y + p.pitch, pos.z + dir.z);
  }

  let target = TH_START - 0.1, th = TH_START + 0.12;
  let mode = 'walk', focused = -1, glide = null;
  let pose = walkPose(th);

  function startGlide(to, dur = 950) { glide = { from: { ...pose }, to, t0: performance.now(), dur }; }
  function focus(i) {
    focused = i; mode = 'focus';
    startGlide(focusPose(stops[i]));
    ui();
  }
  function stepBack() {
    if (mode !== 'focus') return;
    mode = 'walk';
    target = th = MathUtils.clamp(pose.th + 0.12, TH_END, TH_START);
    startGlide(walkPose(th));
    focused = -1;
    ui();
  }

  // ---------- input ----------
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (mode === 'focus') { stepBack(); return; }
    const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    target = MathUtils.clamp(target - d * 0.0008, TH_END, TH_START);
  }, { passive: false });
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, t: target, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 6) { drag.moved = true; canvas.classList.add('dragging'); if (mode === 'focus') stepBack(); drag.t = target; drag.x = e.clientX; drag.y = e.clientY; }
      if (drag.moved && mode === 'walk') {
        const d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
        target = MathUtils.clamp(drag.t + d * (portrait() ? 0.0034 : 0.0018), TH_END, TH_START);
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
      const ahead = stops.map((s, k) => ({ k, dd: th - s.th })).filter((o) => (d > 0 ? o.dd > 0.03 : o.dd < -0.03));
      if (!ahead.length) return;
      i = d > 0 ? ahead[0].k : ahead[ahead.length - 1].k;
    }
    if (i < 0 || i >= stops.length) return;
    focus(i);
  }
  function openFocused() {
    const s = stops[focused];
    if (s.art >= 0) openLarge(s.art);
    else location.href = 'mailto:Tangys.25@ichat.sp.edu.sg?subject=Art%20commission';
  }

  const ray = new Raycaster();
  const ndc = new Vector2();
  function pick(x, y) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects([...pickables, farDoor], false)[0];
    return h && h.distance < 14 ? h.object : null;
  }

  function leave() {
    hall.classList.add('leaving');
    setTimeout(() => { location.href = 'index.html#fall-end'; }, 600);
  }
  document.querySelector('.back-link').addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); leave();
  });
  addEventListener('pageshow', (e) => { if (e.persisted) hall.classList.remove('leaving'); });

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
      hintA.textContent = 'Click the painting again to view it large.';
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
    let best = -1, bd = 0.22;
    stops.forEach((s, k) => { const d = th - s.th; if (d > -0.06 && d < bd) { bd = d; best = k; } });
    if (best === lastNear) return;
    lastNear = best;
    nowLabel.textContent = best >= 0 ? 'Passing' : '';
    nowTitle.textContent = best >= 0 ? stops[best].title : (th < TH_END + 0.05 ? 'The door back to the well' : '');
  }

  function resize() {
    const w = hall.clientWidth, h = hall.clientHeight;
    renderer.setSize(w, h, false);
    post.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = w < h ? 84 : 66;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden && scrollY < innerHeight) {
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
      }
      apply(pose);
      nearUI();
      post.render(now);
    }
    requestAnimationFrame(frame);
  }

  Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 4000))]).then(() => {
    target = TH_START;
    requestAnimationFrame((t) => { last = t; frame(t); hall.classList.add('ready'); });
  });

  // ---------- textures ----------
  function tex(w, h, paint) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    paint(c.getContext('2d'), w, h);
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  }
  function doorTex() {
    return tex(128, 256, (g, w, h) => {
      const l = g.createLinearGradient(0, 0, 0, h);
      l.addColorStop(0, '#1a1208'); l.addColorStop(0.55, '#6b4316'); l.addColorStop(1, '#f2a33a');
      g.fillStyle = l; g.fillRect(0, 0, w, h);
    });
  }
  function commissionTex() {
    const t = tex(512, 660, (g, w, h) => {
      g.fillStyle = '#16213c'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(237,230,216,0.35)'; g.lineWidth = 3; g.setLineDash([14, 10]);
      g.strokeRect(36, 36, w - 72, h - 72);
      g.setLineDash([]);
      g.fillStyle = '#ede6d8'; g.textAlign = 'center';
      g.font = '700 64px "Big Shoulders", sans-serif';
      g.fillText('THIS FRAME', w / 2, h / 2 - 50);
      g.fillText('IS EMPTY', w / 2, h / 2 + 14);
      g.font = '400 26px "Plex", sans-serif';
      g.fillStyle = 'rgba(237,230,216,0.75)';
      g.fillText('Commissions are open.', w / 2, h / 2 + 76);
      g.fillText('Click to email me.', w / 2, h / 2 + 112);
    });
    document.fonts.ready.then(() => {
      // redraw once the fonts have arrived
      const fresh = commissionTex.cache || null;
      if (!fresh) { commissionTex.cache = true; const n = commissionTex(); t.image = n.image; t.needsUpdate = true; }
    });
    return t;
  }
}

// ---------- surface textures ----------
function rand(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function surface(w, h, paint, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
  return t;
}
// deep blue plaster over dark panelling, wrapped once round the curve
function plasterTex() {
  const r = rand(3);
  return surface(2048, 512, (g, w, h) => {
    const dado = h * (1 - 0.95 / 4.8);
    g.fillStyle = '#263559'; g.fillRect(0, 0, w, dado);
    for (let i = 0; i < 1800; i++) {
      const x = r() * w, y = r() * dado, s = 6 + r() * 30;
      g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '0,0,0'},${0.015 + r() * 0.03})`;
      g.beginPath(); g.ellipse(x, y, s, s * 0.6, r() * 3, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#18213a'; g.fillRect(0, dado, w, h - dado);
    for (let x = 0; x < w; x += 128) {
      g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 2; g.strokeRect(x + 14, dado + 14, 100, h - dado - 34);
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.strokeRect(x + 16, dado + 16, 100, h - dado - 34);
    }
  }, 3, 1);
}
// oak parquet in a herringbone
function parquetTex() {
  const r = rand(9);
  return surface(512, 512, (g, w, h) => {
    g.fillStyle = '#5a3f26'; g.fillRect(0, 0, w, h);
    const L = 128, W = 32;
    for (let row = -4; row < 20; row++) {
      for (let col = -2; col < 12; col++) {
        const x = col * W * 2 + (row % 2) * 0, y = row * W;
        for (const dir of [0, 1]) {
          g.save();
          g.translate(x + (dir ? W : 0), y + col * W);
          g.rotate(dir ? -Math.PI / 4 : Math.PI / 4);
          const v = 70 + Math.floor(r() * 40);
          g.fillStyle = `rgb(${v + 40},${v + 12},${v - 20})`;
          g.fillRect(0, 0, L, W - 2);
          for (let k = 0; k < 5; k++) { g.fillStyle = `rgba(40,20,8,${0.08 + r() * 0.12})`; g.fillRect(0, 3 + r() * (W - 8), L, 1); }
          g.restore();
        }
      }
    }
  }, 14, 3);
}
function giltTex() {
  const r = rand(17);
  return surface(128, 128, (g, w, h) => {
    g.fillStyle = '#d8b46a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,240,200' : '80,50,10'},${r() * 0.18})`; g.fillRect(r() * w, r() * h, 2 + r() * 4, 1 + r() * 2); }
  }, 2, 2);
}
