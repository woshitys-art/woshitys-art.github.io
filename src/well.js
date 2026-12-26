// The well: a shaft lined with screens that the visitor falls down while the
// page scrolls. Lit screens carry real project slides; the rest are dark
// monitors whose faint content scrolls faster the faster you fall. At the
// bottom a figure stands in amber light and a door on the left leads to the
// art hallway.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, FogExp2, Mesh, InstancedMesh,
  PlaneGeometry, BoxGeometry, CylinderGeometry, CircleGeometry, CapsuleGeometry,
  SphereGeometry, ConeGeometry, TorusGeometry, MeshBasicMaterial, MeshStandardMaterial,
  CanvasTexture, TextureLoader, SRGBColorSpace, Object3D, Vector2, Vector3,
  Quaternion, Raycaster, AmbientLight, HemisphereLight, SpotLight, PointLight,
  AdditiveBlending, BackSide, DoubleSide, MathUtils, RepeatWrapping,
} from 'three';
import { projects } from './data.js';
import { openProject } from './viewer.js';

// ---------- plain project list (works with or without the 3D well) ----------
const list = document.getElementById('project-list');
for (const p of projects) {
  const el = document.createElement('article');
  el.className = 'project';
  el.innerHTML = `
    <button class="project-media" type="button" aria-label="Open the ${p.slides.length} slides of ${p.name}">
      <img src="${p.slides[0].src}" alt="${p.slides[0].alt}" loading="lazy">
    </button>
    <div>
      <h3>${p.name}</h3>
      <p class="module">${p.module}</p>
      <p>${p.summary}</p>
      <button class="btn btn-line" type="button">See the ${p.slides.length} slides</button>
    </div>`;
  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => openProject(p.id)));
  list.appendChild(el);
}

const nav = document.querySelector('.nav');
const fall = document.getElementById('fall');
function navState() {
  const end = fall.offsetTop + fall.offsetHeight - innerHeight;
  nav.classList.toggle('solid', document.documentElement.classList.contains('no3d') ? scrollY > 40 : scrollY > end - 10);
}
addEventListener('scroll', navState, { passive: true });
navState();

const stage = document.querySelector('.stage');
document.querySelectorAll('.hero .mask').forEach((m, i) => m.style.setProperty('--i', i));

if (!document.documentElement.classList.contains('no3d')) startWell();

function startWell() {
  // ---------- constants ----------
  const R = 6.5;                 // shaft radius
  const FLOOR = -54;             // floor height
  const SW = 1.9, SH = 1.07;     // screen size, 16:9
  const PER_RING = 16;
  const RING_GAP = 1.55;
  const EYE = 1.72;
  const DOOR_ANGLE = MathUtils.degToRad(212);

  const canvas = document.getElementById('well');
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  scene.background = new Color(0x07090d);
  scene.fog = new FogExp2(0x07090d, 0.052);

  const camera = new PerspectiveCamera(55, 1, 0.05, 140);

  scene.add(new AmbientLight(0x8a96a8, 0.35));
  scene.add(new HemisphereLight(0x33405a, 0x120c06, 0.4));

  // ---------- shaft ----------
  const shaftH = -FLOOR + 12;
  const wall = new Mesh(
    new CylinderGeometry(R + 0.06, R + 0.06, shaftH, 96, 1, true),
    new MeshStandardMaterial({ color: 0x121821, roughness: 0.95, side: BackSide }),
  );
  wall.position.y = FLOOR + shaftH / 2 - 0.5;
  scene.add(wall);

  const floor = new Mesh(new CircleGeometry(R + 0.1, 96), new MeshStandardMaterial({ color: 0x15171a, roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR;
  scene.add(floor);

  function gradientTex(w, h, paint) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    paint(c.getContext('2d'), w, h);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }

  // amber pool on the floor around the figure
  const poolTex = gradientTex(512, 512, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,176,80,0.9)');
    r.addColorStop(0.35, 'rgba(242,140,50,0.35)');
    r.addColorStop(1, 'rgba(242,140,50,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const pool = new Mesh(new PlaneGeometry(6, 6), new MeshBasicMaterial({ map: poolTex, transparent: true, blending: AdditiveBlending, depthWrite: false }));
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, FLOOR + 0.01, 0.2);
  scene.add(pool);

  // soft beam of light falling on the figure
  const beamTex = gradientTex(4, 256, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    l.addColorStop(0, 'rgba(255,170,70,0)');
    l.addColorStop(0.6, 'rgba(255,170,70,0.035)');
    l.addColorStop(1, 'rgba(255,170,70,0.09)');
    g.fillStyle = l; g.fillRect(0, 0, w, h);
  });
  const beam = new Mesh(
    new ConeGeometry(1.2, 9, 48, 1, true),
    new MeshBasicMaterial({ map: beamTex, transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false }),
  );
  beam.position.set(0, FLOOR + 4.5, 0.2);
  scene.add(beam);

  const spot = new SpotLight(0xffa64a, 70, 14, 0.45, 0.6, 1.6);
  spot.position.set(0, FLOOR + 8, -1.4);
  spot.target.position.set(0, FLOOR, 0.2);
  scene.add(spot, spot.target);

  // ---------- the figure, seen from behind ----------
  const figMat = new MeshStandardMaterial({ color: 0x0a0b0d, roughness: 1 });
  const figure = new Object3D();
  const part = (geo, x, y, z, rz = 0) => { const m = new Mesh(geo, figMat); m.position.set(x, y, z); m.rotation.z = rz; figure.add(m); };
  part(new CapsuleGeometry(0.085, 0.72, 6, 12), -0.1, 0.45, 0);
  part(new CapsuleGeometry(0.085, 0.72, 6, 12), 0.1, 0.45, 0);
  part(new CapsuleGeometry(0.2, 0.42, 8, 16), 0, 1.16, 0);
  part(new SphereGeometry(0.125, 20, 16), 0, 1.62, 0.01);
  part(new CapsuleGeometry(0.058, 0.56, 6, 10), -0.27, 1.08, 0, -0.08);
  part(new CapsuleGeometry(0.058, 0.56, 6, 10), 0.27, 1.08, 0, 0.08);
  figure.position.set(0, FLOOR, 0.2);
  scene.add(figure);

  // ---------- the door to the art hallway ----------
  const doorTex = gradientTex(128, 256, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    l.addColorStop(0, '#2a3a66'); l.addColorStop(0.6, '#5a6fae'); l.addColorStop(1, '#c9a24a');
    g.fillStyle = l; g.fillRect(0, 0, w, h);
    const r = g.createRadialGradient(w / 2, h * 0.92, 0, w / 2, h * 0.92, h * 0.5);
    r.addColorStop(0, 'rgba(255,214,140,0.7)'); r.addColorStop(1, 'rgba(255,214,140,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
  const door = new Object3D();
  const doorW = 1.35, doorH = 2.6;
  const doorway = new Mesh(new PlaneGeometry(doorW, doorH), new MeshBasicMaterial({ map: doorTex, toneMapped: false, fog: false }));
  doorway.position.y = doorH / 2;
  door.add(doorway);
  const jambMat = new MeshStandardMaterial({ color: 0x2a2116, roughness: 0.6 });
  for (const x of [-doorW / 2 - 0.06, doorW / 2 + 0.06]) {
    const j = new Mesh(new BoxGeometry(0.12, doorH + 0.12, 0.2), jambMat);
    j.position.set(x, doorH / 2, 0.02); door.add(j);
  }
  const lintel = new Mesh(new BoxGeometry(doorW + 0.24, 0.12, 0.2), jambMat);
  lintel.position.set(0, doorH + 0.06, 0.02); door.add(lintel);
  door.position.set(Math.cos(DOOR_ANGLE) * (R - 0.02), FLOOR, Math.sin(DOOR_ANGLE) * (R - 0.02));
  door.lookAt(0, FLOOR, 0);
  scene.add(door);
  const doorLight = new PointLight(0x8aa6ff, 10, 7, 1.6);
  doorLight.position.copy(door.position).multiplyScalar(0.86).setY(FLOOR + 1.4);
  scene.add(doorLight);

  // ---------- screens ----------
  const slots = [];
  const ringCount = Math.floor((-FLOOR - 1.6) / RING_GAP);
  for (let r = 0; r < ringCount; r++) {
    const y = FLOOR + 1.62 + r * RING_GAP;          // ring 0 sits at eye level on the floor
    const twist = (r % 2) * 0.5;
    for (let s = 0; s < PER_RING; s++) {
      const a = ((s + twist) / PER_RING) * Math.PI * 2;
      // keep the wall around the door clear on the two lowest rings
      if (r < 2) {
        const d = Math.atan2(Math.sin(a - DOOR_ANGLE), Math.cos(a - DOOR_ANGLE));
        if (Math.abs(d) < 0.3) continue;
      }
      slots.push({ ring: r, a, y });
    }
  }

  const allSlides = [];
  projects.forEach((p) => p.slides.forEach((s, i) => allSlides.push({ project: p.id, slide: i, src: s.src })));

  // lit slots: every slide once on the two lowest rings, facing the landing,
  // and twice more further up so the fall passes real work
  const rnd = mulberry(7);
  const lit = new Map();
  const low = slots.filter((s) => s.ring < 2);
  const lowSorted = low
    .map((s) => ({ s, d: Math.abs(Math.atan2(Math.sin(s.a + Math.PI / 2), Math.cos(s.a + Math.PI / 2))) }))
    .sort((a, b) => a.d - b.d)
    .map((o) => o.s);
  allSlides.forEach((sl, i) => lit.set(lowSorted[i], sl));
  const high = slots.filter((s) => s.ring >= 3);
  for (let copy = 0; copy < 2; copy++) {
    allSlides.forEach((sl) => {
      for (let tries = 0; tries < 40; tries++) {
        const s = high[Math.floor(rnd() * high.length)];
        if (lit.has(s)) continue;
        // spread copies of the same slide apart
        let clash = false;
        for (const [o, v] of lit) if (v.src === sl.src && Math.abs(o.y - s.y) < 12) { clash = true; break; }
        if (clash) continue;
        lit.set(s, sl); break;
      }
    });
  }

  const dummy = new Object3D();
  const place = (o, slot, inset = 0) => {
    const rr = R - inset;
    o.position.set(Math.cos(slot.a) * rr, slot.y, Math.sin(slot.a) * rr);
    o.lookAt(0, slot.y, 0);
  };

  // bezels behind every slot (one draw call)
  const bezels = new InstancedMesh(new BoxGeometry(SW + 0.1, SH + 0.1, 0.06), new MeshStandardMaterial({ color: 0x07090c, roughness: 0.5 }), slots.length);
  slots.forEach((s, i) => { place(dummy, s, 0.03); dummy.updateMatrix(); bezels.setMatrixAt(i, dummy.matrix); });
  scene.add(bezels);

  // dark monitors: faint page wireframes that scroll, four variants
  const darkTextures = [];
  const darkGroups = [[], [], [], []];
  slots.forEach((s) => { if (!lit.has(s)) darkGroups[Math.floor(rnd() * 4)].push(s); });
  darkGroups.forEach((group, k) => {
    const tex = gradientTex(256, 512, (g, w, h) => paintWireframe(g, w, h, mulberry(31 + k)));
    tex.wrapT = RepeatWrapping;
    tex.repeat.set(1, 0.5);
    tex.offset.y = k * 0.27;
    darkTextures.push(tex);
    const im = new InstancedMesh(new PlaneGeometry(SW, SH), new MeshBasicMaterial({ map: tex, toneMapped: false }), group.length);
    group.forEach((s, i) => { place(dummy, s, 0.065); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    scene.add(im);
  });

  // lit screens
  const loader = new TextureLoader();
  const texCache = new Map();
  const loads = [];
  const screenGeo = new PlaneGeometry(SW, SH);
  const litMeshes = [];
  for (const [slot, sl] of lit) {
    if (!texCache.has(sl.src)) {
      const t = loader.load(sl.src);
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      texCache.set(sl.src, t);
      loads.push(new Promise((res) => { const img = new Image(); img.onload = img.onerror = res; img.src = sl.src; }));
    }
    const m = new Mesh(screenGeo, new MeshBasicMaterial({ map: texCache.get(sl.src), color: 0xe6e2da, toneMapped: false }));
    place(m, slot, 0.065);
    m.userData = sl;
    scene.add(m);
    litMeshes.push(m);
  }

  // thin light strips every fourth ring give the fall a sense of speed
  const stripMat = new MeshBasicMaterial({ color: 0x6b4316, toneMapped: false });
  for (let r = 2; r < ringCount; r += 4) {
    const t = new Mesh(new TorusGeometry(R - 0.03, 0.014, 4, 120), stripMat);
    t.rotation.x = Math.PI / 2;
    t.position.y = FLOOR + 1.62 + r * RING_GAP + RING_GAP / 2;
    scene.add(t);
  }

  // ---------- camera path ----------
  const TOP = -1.2;
  const LAND_Y = FLOOR + EYE;
  const SPIN = Math.PI * 3;      // one and a half turns on the way down
  const portrait = () => innerWidth < innerHeight;

  function pose(p, out) {
    const f = MathUtils.smoothstep(p, 0, 0.84);           // the fall
    const l = MathUtils.smoothstep(p, 0.78, 1);           // the landing
    const phi = Math.PI / 2 + SPIN * (1 - easeInOut(f));
    const rad = MathUtils.lerp(2.1, 4.3, f);
    const y = MathUtils.lerp(TOP, LAND_Y + 1.4, easeInOutFall(f)) - 1.15 * l;
    const pitch = MathUtils.lerp(MathUtils.lerp(-1.05, -0.42, f), -0.09, l);
    const yawOff = portrait() ? 0 : -0.04 * l;
    const yaw = phi + Math.PI + yawOff;
    out.pos.set(Math.cos(phi) * rad, y, Math.sin(phi) * rad);
    out.dir.set(Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch), Math.sin(yaw) * Math.cos(pitch));
    out.roll = Math.sin(f * Math.PI) * 0.16 * (1 - l);
    return out;
  }

  const cur = { pos: new Vector3(), dir: new Vector3(), roll: 0 };
  let pTarget = 0, pShown = -1, speed = 0;
  let override = null;                  // door walk
  const fwd = new Vector3(0, 0, -1);
  const rollQ = new Quaternion();

  function applyPose() {
    camera.position.copy(cur.pos);
    camera.lookAt(cur.pos.x + cur.dir.x, cur.pos.y + cur.dir.y, cur.pos.z + cur.dir.z);
    rollQ.setFromAxisAngle(fwd, cur.roll);
    camera.quaternion.multiply(rollQ);
  }

  function readScroll() {
    const top = fall.offsetTop;
    const span = fall.offsetHeight - innerHeight;
    pTarget = MathUtils.clamp((scrollY - top) / span, 0, 1);
  }
  addEventListener('scroll', readScroll, { passive: true });

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 68 : 55;
    camera.updateProjectionMatrix();
    readScroll();
  }
  addEventListener('resize', resize);
  resize();

  // ---------- overlays ----------
  const hero = document.querySelector('.hero');
  const landing = document.querySelector('.landing');
  const pill = document.querySelector('.pull-pill');
  let landed = false;
  function overlays(p) {
    const h = 1 - MathUtils.smoothstep(p, 0.02, 0.12);
    hero.style.opacity = h;
    hero.style.transform = `translateY(${(1 - h) * -30}px)`;
    hero.style.visibility = h < 0.01 ? 'hidden' : '';
    const on = p > 0.95;
    if (on !== landed) {
      landed = on;
      landing.classList.toggle('on', on);
      landing.setAttribute('aria-hidden', String(!on));
      landing.querySelectorAll('a,button').forEach((el) => (on ? el.removeAttribute('tabindex') : el.setAttribute('tabindex', '-1')));
    }
  }
  landing.querySelectorAll('a,button').forEach((el) => el.setAttribute('tabindex', '-1'));
  landing.querySelectorAll('[data-project]').forEach((b) => b.addEventListener('click', () => openProject(b.dataset.project)));

  // ---------- picking ----------
  const ray = new Raycaster();
  const ndc = new Vector2();
  let hover = null, flying = null, down = null;
  function pick(x, y) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects([...litMeshes, doorway], false);
    const h = hits.find((o) => o.distance < 16);
    return h ? h.object : null;
  }
  canvas.addEventListener('pointermove', (e) => {
    if (flying || override) return;
    hover = pick(e.clientX, e.clientY);
    canvas.style.cursor = hover ? 'pointer' : '';
    pill.classList.toggle('on', !!hover && e.pointerType === 'mouse');
    pill.textContent = hover === doorway ? 'Enter the art hallway' : 'Open project';
    pill.style.left = e.clientX + 'px';
    pill.style.top = e.clientY + 'px';
  });
  canvas.addEventListener('pointerleave', () => pill.classList.remove('on'));
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) { down = null; return; }
    down = null;
    if (flying || override) return;
    const hit = pick(e.clientX, e.clientY);
    if (!hit) return;
    pill.classList.remove('on');
    if (hit === doorway) goThroughDoor();
    else pullScreen(hit);
  });

  // pull a screen off the wall, then open its slides
  const qA = new Quaternion(), qB = new Quaternion();
  function pullScreen(mesh) {
    const from = { pos: mesh.position.clone(), quat: mesh.quaternion.clone(), scale: 1 };
    const dist = 1.5;
    const vh = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * dist;
    const scale = Math.min((vh * 0.62) / SH, (vh * camera.aspect * 0.8) / SW);
    const to = {
      pos: camera.position.clone().add(new Vector3(0, 0, -dist).applyQuaternion(camera.quaternion)),
      quat: camera.quaternion.clone(),
      scale,
    };
    mesh.renderOrder = 10;
    mesh.material.depthTest = false;
    flying = { mesh, from, to, t0: performance.now(), dur: 620, back: false };
    flying.done = () => {
      openProject(mesh.userData.project, mesh.userData.slide, {
        closed: () => { flying = { mesh, from: to, to: from, t0: performance.now(), dur: 480, back: true }; },
      });
    };
  }
  function stepFlying(now) {
    if (!flying) return;
    const { mesh, from, to } = flying;
    const t = Math.min(1, (now - flying.t0) / flying.dur);
    const e = flying.back ? easeInOut(t) : 1 - Math.pow(1 - t, 3);
    mesh.position.lerpVectors(from.pos, to.pos, e);
    qA.copy(from.quat); qB.copy(to.quat);
    mesh.quaternion.slerpQuaternions(qA, qB, e);
    mesh.scale.setScalar(MathUtils.lerp(from.scale, to.scale, e));
    mesh.material.color.setHex(0xe6e2da).lerp(new Color(0xffffff), flying.back ? 1 - e : e);
    if (t === 1) {
      const f = flying; flying = null;
      if (f.back) { mesh.renderOrder = 0; mesh.material.depthTest = true; mesh.material.color.setHex(0xe6e2da); }
      else f.done();
    }
  }

  // walk to the door and through it
  function goThroughDoor() {
    const start = { pos: cur.pos.clone(), dir: cur.dir.clone() };
    const target = door.position.clone().setY(LAND_Y);
    const look = target.clone().sub(start.pos).normalize();
    override = { start, target, look, t0: performance.now(), dur: 1100 };
    stage.classList.add('leaving');
    setTimeout(() => { location.href = 'art.html'; }, 950);
  }
  document.querySelectorAll('[data-door]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (pShown > 0.9) goThroughDoor();
    else { stage.classList.add('leaving'); setTimeout(() => { location.href = 'art.html'; }, 600); }
  }));
  addEventListener('pageshow', (e) => { if (e.persisted) { override = null; stage.classList.remove('leaving'); } });

  // ---------- loop ----------
  let last = performance.now();
  const tmp = { pos: new Vector3(), dir: new Vector3(), roll: 0 };
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const visible = scrollY < fall.offsetTop + fall.offsetHeight;
    if (visible && !document.hidden) {
      const prev = pShown < 0 ? pTarget : pShown;
      pShown = pShown < 0 ? pTarget : pShown + (pTarget - pShown) * (1 - Math.exp(-dt / 0.22));
      const v = Math.abs(pShown - prev) / Math.max(dt, 1e-3);
      speed += (v - speed) * Math.min(1, dt * 6);
      if (override) {
        const t = Math.min(1, (now - override.t0) / override.dur);
        const e = easeInOut(t);
        cur.pos.lerpVectors(override.start.pos, override.target, e * 0.9);
        cur.dir.lerpVectors(override.start.dir, override.look, Math.min(1, e * 1.6)).normalize();
        cur.roll = 0;
      } else {
        pose(pShown, tmp);
        cur.pos.copy(tmp.pos); cur.dir.copy(tmp.dir); cur.roll = tmp.roll;
      }
      applyPose();
      overlays(pShown);
      // recordings speed up with the fall
      const s = 0.02 + speed * 1.6;
      darkTextures.forEach((t, k) => { t.offset.y = (t.offset.y + dt * s * (0.8 + k * 0.15)) % 1; });
      stepFlying(now);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  }

  // coming back from the art hallway: land at the bottom, by the door
  if (location.hash === '#fall-end') {
    history.replaceState(null, '', location.pathname);
    scrollTo(0, fall.offsetTop + fall.offsetHeight - innerHeight);
  }
  Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 4000))]).then(() => {
    readScroll();
    requestAnimationFrame((t) => { last = t; frame(t); stage.classList.add('ready'); });
  });
}

// ---------- helpers ----------
function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
// falls slowly at first, fastest in the middle, slows for the landing
function easeInOutFall(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function mulberry(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function paintWireframe(g, w, h, rnd) {
  g.fillStyle = '#0a0e13'; g.fillRect(0, 0, w, h);
  let y = 10;
  while (y < h - 10) {
    const kind = rnd();
    const warm = rnd() < 0.25;
    g.fillStyle = warm ? 'rgba(242,163,58,0.11)' : 'rgba(150,175,200,0.075)';
    if (kind < 0.25) { g.fillRect(14, y, w * (0.35 + rnd() * 0.4), 14); y += 26; }
    else if (kind < 0.55) { for (let i = 0; i < 3; i++) g.fillRect(14, y + i * 9, w * (0.5 + rnd() * 0.4), 4); y += 34; }
    else if (kind < 0.8) { const bw = (w - 40) / 3; for (let i = 0; i < 3; i++) g.fillRect(14 + i * (bw + 6), y, bw, 46); y += 58; }
    else { g.fillRect(14, y, w - 28, 70); y += 82; }
  }
}
