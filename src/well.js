// The well: a shaft lined with screens that the visitor falls down while the
// page scrolls. Lit screens carry real project slides; the rest are dark
// monitors whose faint content scrolls faster the faster you fall. At the
// bottom a film projector throws slides onto the wall and a door on the left leads to the
// art hallway.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, FogExp2, Mesh, InstancedMesh,
  PlaneGeometry, BoxGeometry, CylinderGeometry, CircleGeometry,
  SphereGeometry, TorusGeometry, MeshBasicMaterial, MeshStandardMaterial,
  CanvasTexture, TextureLoader, SRGBColorSpace, Object3D, Vector2, Vector3,
  Quaternion, Raycaster, AmbientLight, HemisphereLight, SpotLight, PointLight,
  AdditiveBlending, BufferGeometry, LatheGeometry, TubeGeometry, CatmullRomCurve3, MeshPhysicalMaterial,
  Shape, Path, ExtrudeGeometry, NeutralToneMapping, PCFSoftShadowMap, PMREMGenerator, Points, PointsMaterial, Float32BufferAttribute, BackSide, DoubleSide, MathUtils, RepeatWrapping, Plane,
} from 'three';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three-addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three-addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three-addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three-addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three-addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three-addons/postprocessing/OutputPass.js';
import { projects, books } from './data.js';
import { openBook } from './book.js';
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
  const FRONT_A = -Math.PI / 2 - 0.4;   // centre of the screens the projector plays on, a little left

  const canvas = document.getElementById('well');
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const small = Math.min(innerWidth, innerHeight) < 600;

  const scene = new Scene();
  scene.background = new Color(0x07090d);
  scene.fog = new FogExp2(0x07090d, 0.052);

  const camera = new PerspectiveCamera(55, 1, 0.05, 140);
  // faint studio reflections so chrome and lacquer read as metal, not plastic
  {
    const pm = new PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.12;
    pm.dispose();
  }
  // post: bloom on the bright bits (LEDs, lens, door), then a soft vignette and film grain
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(256, 256), 0.45, 0.5, 1.0);
  composer.addPass(bloom);
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.55 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uVig; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 q = vUv - 0.5;
        float v = smoothstep(0.85, 0.2, length(q * vec2(1.0, 1.15)));
        c.rgb *= mix(1.0 - uVig, 1.0, v);
        c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.018;
        gl_FragColor = c;
      }`,
  });
  composer.addPass(grade);
  composer.addPass(new OutputPass());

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

  const floorTex = concreteTex();
  const floor = new Mesh(new CircleGeometry(R + 0.1, 96), new MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.92, metalness: 0, map: floorTex }));
  floor.receiveShadow = true;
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

  // amber pool on the floor under the projector
  const poolTex = gradientTex(512, 512, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,176,80,0.9)');
    r.addColorStop(0.35, 'rgba(242,140,50,0.35)');
    r.addColorStop(1, 'rgba(242,140,50,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const pool = new Mesh(new PlaneGeometry(6, 6), new MeshBasicMaterial({ map: poolTex, transparent: true, opacity: 0.45, blending: AdditiveBlending, depthWrite: false }));
  pool.rotation.x = -Math.PI / 2;
  scene.add(pool);

  const PJ = new Vector3(-1.45, FLOOR, 0.8);   // where the projector stands
  pool.position.set(PJ.x, FLOOR + 0.01, PJ.z - 0.3);
  const spot = new SpotLight(0xffa64a, 60, 12, 0.42, 0.6, 1.6);
  spot.position.set(PJ.x - 0.4, FLOOR + 6.5, PJ.z + 2.4);
  spot.target.position.copy(PJ);
  spot.castShadow = true;
  spot.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  spot.shadow.camera.near = 2; spot.shadow.camera.far = 13;
  spot.shadow.bias = -0.0004; spot.shadow.normalBias = 0.02;
  spot.shadow.radius = 5;
  scene.add(spot, spot.target);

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
  const doorLight = new PointLight(0x8aa6ff, 6, 6, 1.8);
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
    .map((s) => ({ s, d: Math.abs(Math.atan2(Math.sin(s.a - FRONT_A), Math.cos(s.a - FRONT_A))) }))
    .sort((a, b) => a.d - b.d)
    .map((o) => o.s);
  // mix the projects so every one shows up front, not just the first
  const byProject = projects.map((p) => allSlides.filter((x) => x.project === p.id));
  const mixed = [];
  for (let i = 0; mixed.length < allSlides.length; i++) byProject.forEach((g) => { if (g[i]) mixed.push(g[i]); });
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
  slots.forEach((s) => { if (!lit.has(s) && s.ring >= 2) darkGroups[Math.floor(rnd() * 4)].push(s); });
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

  // ---------- the front wall: the screens the projector plays on ----------
  const getTex = (src) => {
    if (!texCache.has(src)) { const t = loader.load(src); t.colorSpace = SRGBColorSpace; texCache.set(src, t); }
    return texCache.get(src);
  };
  const BASE = 0xe6e2da, DIM = 0x9a968e;
  const front = lowSorted.map((slot, i) => {
    const m = new Mesh(screenGeo, new MeshBasicMaterial({ map: darkTextures[i % 4], color: BASE, toneMapped: false }));
    place(m, slot, 0.065);
    m.userData = {};
    m.base = m.position.clone();
    m.pop = 0;
    scene.add(m);
    return m;
  });
  function showOnFront(list) {
    // only the six screens between the door and the shelf light up; the viewer has every slide
    front.forEach((m, i) => {
      const sl = i < 6 ? list[i] : null;
      m.material.map = sl ? getTex(sl.src) : darkTextures[i % 4];
      m.userData = sl || {};
    });
  }
  showOnFront(mixed);

  // ---------- the film projector and its reels ----------
  const proj = buildProjector(PJ);
  scene.add(proj.group, proj.beam);
  const broad = { target: new Vector3(Math.cos(FRONT_A) * (R - 0.1), FLOOR + 2.4, Math.sin(FRONT_A) * (R - 0.1)), w: 3.4, h: 1.55 };
  {
    const t = new Vector3(-Math.sin(FRONT_A), 0, Math.cos(FRONT_A));
    broad.corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([u, v]) =>
      broad.target.clone().addScaledVector(t, u * broad.w).add(new Vector3(0, v * broad.h, 0)));
  }
  const beamNow = { corners: broad.corners.map((c) => c.clone()) };
  const hoverCorners = [0, 1, 2, 3].map(() => new Vector3());
  const HC = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  let flick = 0;
  // a soft fill so the projector's body reads from the visitor's side
  const fill = new PointLight(0xffe2bf, 2.2, 3, 1.6);
  fill.position.copy(PJ).add(new Vector3(0.6, 1.4, -1.2));
  scene.add(fill);
  // dust drifting through the beam: each mote keeps a place in the cone (depth, across, up)
  const DUST = small ? 140 : 280;
  const dustSeed = mulberry(41);
  const dustP = Array.from({ length: DUST }, () => [0.15 + dustSeed() * 0.8, dustSeed(), dustSeed(), dustSeed() * 6.28]);
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new Float32BufferAttribute(new Float32Array(DUST * 3), 3));
  const dustTex = gradientTex(32, 32, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,240,215,1)'); r.addColorStop(1, 'rgba(255,240,215,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const dust = new Points(dustGeo, new PointsMaterial({ map: dustTex, size: 0.022, transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
  dust.frustumCulled = false;
  scene.add(dust);
  const _q = [new Vector3(), new Vector3(), new Vector3()];
  function stepDust(t) {
    const pos = dustGeo.attributes.position;
    const c = beamNow.corners;
    dustP.forEach(([d, u, v, ph], i) => {
      const uu = (u + Math.sin(t * 0.07 + ph) * 0.05 + 1) % 1, vv = (v + t * 0.01 + Math.cos(t * 0.05 + ph) * 0.03) % 1;
      // bilinear point on the lit rectangle, then back toward the lens
      _q[0].copy(c[0]).lerp(c[1], uu); _q[1].copy(c[3]).lerp(c[2], uu); _q[2].copy(_q[0]).lerp(_q[1], vv);
      _q[2].lerp(_from, 1 - d);
      pos.setXYZ(i, _q[2].x, _q[2].y, _q[2].z);
    });
    pos.needsUpdate = true;
  }

  // ---------- the bookshelf: certificates and events ----------
  const shelf = new Object3D();
  const woodTex = woodGrainTex();
  const wood = new MeshStandardMaterial({ color: 0x6a4a30, roughness: 0.55, metalness: 0.02, map: woodTex });
  const SHW = 1.7, SHH = 2.32, SHD = 0.36;
  const board = (w, h, d, x, y, z) => { const m = new Mesh(new BoxGeometry(w, h, d), wood); m.position.set(x, y, z); shelf.add(m); return m; };
  board(0.05, SHH, SHD, -SHW / 2, SHH / 2, 0);
  board(0.05, SHH, SHD, SHW / 2, SHH / 2, 0);
  board(SHW, SHH, 0.02, 0, SHH / 2, -SHD / 2);           // back panel
  board(SHW + 0.06, 0.12, SHD + 0.02, 0, 0.06, 0.005);   // plinth
  const levels = [0.3, 0.95, 1.6, 2.28];
  levels.forEach((y) => board(SHW + 0.04, 0.04, SHD, 0, y, 0));
  const bookMeshes = [];
  const pageMat = new MeshStandardMaterial({ color: 0xe8dfcc, roughness: 0.9 });
  const fillerCols = [0x3b3328, 0x2b3542, 0x4a2c2c, 0x2f3d33, 0x51432c, 0x3a3046, 0x5a4a36, 0x23303a];
  const frnd = mulberry(99);
  // two rows of experiences in A to Z order (four each), ordinary books fill the rest;
  // the bottom row holds the project reels
  shelf.add(shelfLabel('Projects', levels[1] - 0.055, SHD / 2 + 0.012));
  [2, 1].forEach((row, r) => {
    let cx = -SHW / 2 + 0.05;
    const mine = books.slice(r * 4, r * 4 + 4);
    shelf.add(shelfLabel('Experiences', levels[row + 1] - 0.055, SHD / 2 + 0.012));
    let n = 0;
    while (cx < SHW / 2 - 0.1) {
      const b = mine[n];
      const h = b ? 0.44 + ((n * 37) % 5) * 0.02 : 0.34 + frnd() * 0.16;
      const t = b ? 0.085 + ((n * 13) % 3) * 0.015 : 0.035 + frnd() * 0.05;
      if (cx + t > SHW / 2 - 0.04) break;
      let m;
      if (b) {
        const spine = new MeshStandardMaterial({ map: spineTex(b), roughness: 0.6 });
        const cover = new MeshStandardMaterial({ map: coverTex(b), roughness: 0.6 });
        const plain = new MeshStandardMaterial({ color: new Color(b.color), roughness: 0.6 });
        // faces: +x, -x, +y, -y, +z (spine, faces the room), -z
        m = new Mesh(new BoxGeometry(t, h, 0.28), [cover, plain, pageMat, pageMat, spine, pageMat]);
      } else {
        const col = new MeshStandardMaterial({ color: fillerCols[Math.floor(frnd() * fillerCols.length)], roughness: 0.7 });
        m = new Mesh(new BoxGeometry(t, h, 0.26), [col, col, pageMat, pageMat, col, pageMat]);
      }
      m.position.set(cx + t / 2, levels[row] + 0.02 + h / 2, 0.02);
      shelf.add(m);
      if (b) { m.userData = { book: b.id, slot: m.position.clone(), rz: 0, pop: 0 }; bookMeshes.push(m); }
      cx += t + 0.006;
      n++;
    }
  });
  // a few ordinary books on the bottom shelf, beside the reels
  { let cx = SHW / 2 - 0.05; for (let j = 0; j < 6; j++) {
    const h = 0.32 + frnd() * 0.14, t = 0.04 + frnd() * 0.05;
    const col = new MeshStandardMaterial({ color: fillerCols[Math.floor(frnd() * fillerCols.length)], roughness: 0.7 });
    const m = new Mesh(new BoxGeometry(t, h, 0.26), [col, col, pageMat, pageMat, col, pageMat]);
    m.position.set(cx - t / 2, levels[0] + 0.02 + h / 2, 0.02); shelf.add(m); cx -= t + 0.006;
  } }
  shelf.position.set(2.25, FLOOR, 0.5);
  shelf.rotation.y = -1.05;        // front faces left, toward the projector
  scene.add(shelf);
  shelf.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  shelf.updateMatrixWorld(true);
  // a warm reading light over the shelf, casting the books' shadows
  const shelfSpot = new SpotLight(0xffc98a, 13, 7, 0.55, 0.75, 1.5);
  shelfSpot.position.copy(shelf.position).add(new Vector3(-1.4, 3.4, 1.6));
  shelfSpot.target.position.copy(shelf.position).setY(FLOOR + 1.1);
  shelfSpot.castShadow = true;
  shelfSpot.shadow.mapSize.set(1024, 1024);
  shelfSpot.shadow.bias = -0.0005; shelfSpot.shadow.normalBias = 0.015; shelfSpot.shadow.radius = 4;
  scene.add(shelfSpot, shelfSpot.target);
  const shelfLight = new PointLight(0xffc27a, 3, 4, 1.6);
  shelfLight.position.set(1.0, FLOOR + 2.1, 2.2);
  scene.add(shelfLight);
  let bookFly = null;
  function pullBook(m) {
    if (bookFly) return;
    scene.attach(m);
    const from = { pos: m.position.clone(), quat: m.quaternion.clone() };
    const to = {
      pos: camera.position.clone().add(new Vector3(0, -0.05, -1.1).applyQuaternion(camera.quaternion)),
      // turn the cover (+x) to face the visitor
      quat: camera.quaternion.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -Math.PI / 2)),
    };
    bookFly = { m, from, to, t0: performance.now(), dur: reduce ? 1 : 700, back: false };
  }
  function stepBook(now) {
    bookMeshes.forEach((m) => {
      if (bookFly?.m === m || m.parent !== shelf) return;
      m.userData.pop += ((hover === m ? 1 : 0) - m.userData.pop) * (1 - Math.exp(-0.016 / 0.08));
      m.position.z = m.userData.slot.z + 0.12 * m.userData.pop;
    });
    if (!bookFly) return;
    const f = bookFly;
    const k = Math.min(1, (performance.now() - f.t0) / f.dur), e = f.back ? easeInOut(k) : 1 - Math.pow(1 - k, 3);
    f.m.position.lerpVectors(f.from.pos, f.to.pos, e);
    f.m.quaternion.slerpQuaternions(f.from.quat, f.to.quat, e);
    if (k < 1) return;
    bookFly = null;
    if (f.back) {
      shelf.attach(f.m);
      f.m.position.copy(f.m.userData.slot);
      f.m.rotation.set(0, 0, 0);
      f.m.userData.pop = 1;
    } else {
      openBook(f.m.userData.book, { closed: () => { bookFly = { m: f.m, from: f.to, to: f.from, t0: performance.now(), dur: reduce ? 1 : 550, back: true }; } });
    }
  }
  document.querySelector('[data-shelf]').addEventListener('click', () => openBook(null));

  const REEL_COLORS = { epd: '#f2a33a', wfp: '#3fb6a8', delta: '#7d95ff' };
  const REEL_TEXT = { epd: ['SPED', 'process map'], wfp: ['FOOD', 'price dashboard'], delta: ['MINDS', 'stock research'] };
  const tapes = projects.map((p, i) => {
    const t = buildTape(REEL_COLORS[p.id], REEL_TEXT[p.id]);
    const home = new Vector3(-SHW / 2 + 0.3 + i * 0.4, levels[0] + 0.02 + 0.19, 0.1).applyMatrix4(shelf.matrixWorld);
    t.position.copy(home);
    t.userData = { project: p.id, home, homeQ: null };
    scene.add(t);
    return t;
  });
  const lean = [0.3, 0.2, 0.1];
  tapes.forEach((t, i) => {
    t.quaternion.copy(shelf.quaternion);
    t.rotateY(lean[i]);             // turned so the edge and both plates show
    t.rotateX(-0.08);               // leaning back against the shelf
    t.userData.homeQ = t.quaternion.clone();
  });
  let loaded = null, tapeFly = null;
  const hint = document.querySelector('.landing-hint');
  const reelButtons = document.querySelectorAll('[data-project]');

  function loadTape(tape) {
    if (tapeFly || loaded === tape) return;
    const mount = proj.reels[0];
    proj.group.updateMatrixWorld(true);
    const endPos = new Vector3(); mount.getWorldPosition(endPos);
    const endQ = new Quaternion(); mount.getWorldQuaternion(endQ);
    endQ.multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2));
    const prev = loaded;
    if (prev) { scene.attach(prev); flyHome(prev); }
    if (tape.parent !== scene) scene.attach(tape);
    tapeFly = { tape, from: tape.position.clone(), fromQ: tape.quaternion.clone(), to: endPos, toQ: endQ, t0: performance.now(), dur: reduce ? 1 : 800, home: false };
    hint.textContent = 'Loading the reel…';
  }
  function flyHome(tape) {
    tape.userData.fly = { from: tape.position.clone(), fromQ: tape.quaternion.clone(), t0: performance.now(), dur: reduce ? 1 : 650 };
  }
  function stepTapes(now) {
    tapes.forEach((t) => {
      const f = t.userData.fly;
      if (!f) return;
      const k = Math.min(1, (now - f.t0) / f.dur), e = easeInOut(k);
      t.position.lerpVectors(f.from, t.userData.home, e);
      t.position.y += Math.sin(k * Math.PI) * 0.25;
      t.quaternion.slerpQuaternions(f.fromQ, t.userData.homeQ, e);
      if (k === 1) t.userData.fly = null;
    });
    if (!tapeFly) return;
    const f = tapeFly;
    const k = Math.min(1, (now - f.t0) / f.dur), e = easeInOut(k);
    f.tape.position.lerpVectors(f.from, f.to, e);
    f.tape.position.y += Math.sin(k * Math.PI) * 0.45;
    f.tape.quaternion.slerpQuaternions(f.fromQ, f.toQ, e);
    if (k === 1) {
      tapeFly = null;
      const mount = proj.reels[0];
      mount.children.forEach((c) => { c.visible = false; });
      mount.attach(f.tape);
      f.tape.position.set(0, 0, 0);
      f.tape.quaternion.setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2);
      f.tape.scale.setScalar(1.12);
      loaded = f.tape;
      const p = projects.find((x) => x.id === f.tape.userData.project);
      showOnFront(p.slides.map((sl, i) => ({ project: p.id, slide: i, src: sl.src })));
      flick = 0.35;
      hint.textContent = `Now playing: ${p.name}. Click a screen to read it.`;
      reelButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.project === p.id)));
    }
  }
  function unloadMount() {
    proj.reels[0].children.forEach((c) => { c.visible = true; });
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
    // phones stand further back with a wider lens so the projector and shelf fit
    const rad = MathUtils.lerp(2.1, portrait() ? 6.0 : 4.3, f);
    const y = MathUtils.lerp(TOP, LAND_Y + 1.4, easeInOutFall(f)) - 1.05 * l;
    const pitch = MathUtils.lerp(MathUtils.lerp(-1.05, -0.42, f), portrait() ? -0.16 : -0.09, l);
    const yawOff = portrait() ? 0 : -0.04 * l;
    const yaw = phi + Math.PI + yawOff;
    out.pos.set(Math.cos(phi) * rad, y, Math.sin(phi) * rad);
    out.dir.set(Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch), Math.sin(yaw) * Math.cos(pitch));
    out.roll = Math.sin(f * Math.PI) * 0.16 * (1 - l);
    out.fov = portrait() ? MathUtils.lerp(68, 88, l) : 55;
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

  // the fall plays by itself once started: a click on the button, the scene, a key,
  // or the first scroll down at the top of the page
  let intro = null;               // { t0 } while the fall plays
  const FALL_MS = 4600;
  function startFall() {
    if (intro || pTarget > 0) return;
    intro = { t0: performance.now() };
    document.documentElement.classList.add('falling');
  }
  function readScroll() {
    if (intro) pTarget = Math.min(1, (performance.now() - intro.t0) / FALL_MS);
  }
  document.querySelector('[data-start]')?.addEventListener('click', startFall);
  canvas.addEventListener('click', () => { if (pTarget === 0) startFall(); });
  addEventListener('wheel', (e) => {
    if (pTarget === 0 && scrollY < 4 && e.deltaY > 0) { e.preventDefault(); startFall(); }
  }, { passive: false });
  addEventListener('keydown', (e) => {
    if (pTarget === 0 && scrollY < 4 && ['ArrowDown', 'PageDown', ' '].includes(e.key) && e.target === document.body) { e.preventDefault(); startFall(); }
  });
  let touchY = null;
  addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (pTarget === 0 && scrollY < 4 && touchY != null && touchY - e.touches[0].clientY > 30) { startFall(); touchY = null; }
  }, { passive: true });

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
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
  landing.querySelectorAll('[data-project]').forEach((b) => b.addEventListener('click', () => {
    const t = tapes.find((x) => x.userData.project === b.dataset.project);
    if (loaded === t) openProject(b.dataset.project); else loadTape(t);
  }));

  // ---------- picking ----------
  const tapeOf = (o) => { while (o) { if (tapes.includes(o)) return o; o = o.parent; } return null; };
  const ray = new Raycaster();
  const ndc = new Vector2();
  let hover = null, flying = null, down = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pick(x, y) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects([...litMeshes, ...front, doorway, ...tapes, ...bookMeshes], true);
    const h = hits.find((o) => o.distance < 16 && (o.object === doorway || o.object.userData.src || o.object.userData.book || tapeOf(o.object)));
    if (!h) return null;
    return tapeOf(h.object) || h.object;
  }
  let drag = null;
  const dragPlane = new Plane();
  const hitPoint = new Vector3();
  canvas.addEventListener('pointermove', (e) => {
    if (drag) {
      if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
      if (drag.moved) {
        const r = canvas.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        if (ray.ray.intersectPlane(dragPlane, hitPoint)) drag.tape.position.copy(hitPoint);
      }
      return;
    }
    if (flying || override) return;
    hover = pick(e.clientX, e.clientY);
    canvas.style.cursor = hover ? (tapes.includes(hover) ? 'grab' : 'pointer') : '';
    pill.classList.toggle('on', !!hover && e.pointerType === 'mouse');
    pill.textContent = hover === doorway ? 'Enter the art hallway'
      : tapes.includes(hover) ? `Drag onto the projector: ${projects.find((p) => p.id === hover.userData.project).name}`
      : hover?.userData.book ? `Open: ${books.find((b) => b.id === hover.userData.book).title}`
      : 'Open this slide';
    pill.style.left = e.clientX + 'px';
    pill.style.top = e.clientY + 'px';
  });
  canvas.addEventListener('pointerleave', () => { pill.classList.remove('on'); hover = null; });
  canvas.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY };
    if (flying || override || tapeFly) return;
    const hit = pick(e.clientX, e.clientY);
    if (hit && tapes.includes(hit) && hit !== loaded) {
      drag = { tape: hit, x: e.clientX, y: e.clientY, moved: false };
      const n = new Vector3(); camera.getWorldDirection(n);
      dragPlane.setFromNormalAndCoplanarPoint(n.negate(), hit.position);
      hit.userData.fly = null;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
      pill.classList.remove('on');
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (drag) {
      const d = drag; drag = null; down = null;
      canvas.style.cursor = '';
      if (!d.moved) { loadTape(d.tape); return; }
      const mount = new Vector3(); proj.reels[0].getWorldPosition(mount);
      const a = mount.clone().project(camera), b = d.tape.position.clone().project(camera);
      const px = Math.hypot((a.x - b.x) * innerWidth / 2, (a.y - b.y) * innerHeight / 2);
      if (px < 220) loadTape(d.tape); else flyHome(d.tape);
      return;
    }
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) { down = null; return; }
    down = null;
    if (flying || override) return;
    const hit = pick(e.clientX, e.clientY);
    if (!hit) return;
    pill.classList.remove('on');
    if (hit === doorway) goThroughDoor();
    else if (tapes.includes(hit)) loadTape(hit);
    else if (hit.userData.book) pullBook(hit);
    else pullScreen(hit);
  });

  // pull a screen off the wall, then open its slides
  const qA = new Quaternion(), qB = new Quaternion();
  function pullScreen(mesh) {
    const from = { pos: mesh.position.clone(), quat: mesh.quaternion.clone(), scale: mesh.scale.x };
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
      if (f.back) { mesh.renderOrder = 0; mesh.material.depthTest = true; mesh.material.color.setHex(BASE); }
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
  const tmp = { pos: new Vector3(), dir: new Vector3(), roll: 0, fov: 55 };
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    const dtp = Math.min(0.25, (now - last) / 1000);   // the fall keeps time even on slow frames
    last = now;
    const visible = scrollY < fall.offsetTop + fall.offsetHeight;
    if (visible && !document.hidden) {
      readScroll();
      const prev = pShown < 0 ? pTarget : pShown;
      pShown = pShown < 0 ? pTarget : pShown + (pTarget - pShown) * (1 - Math.exp(-dtp / 0.5));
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
        if (Math.abs(camera.fov - tmp.fov) > 0.01) { camera.fov = tmp.fov; camera.updateProjectionMatrix(); }
      }
      applyPose();
      overlays(pShown);
      // recordings speed up with the fall
      const s = 0.02 + speed * 1.6;
      darkTextures.forEach((t, k) => { t.offset.y = (t.offset.y + dt * s * (0.8 + k * 0.15)) % 1; });
      // projector: reels turn faster as you fall, LEDs blink
      const spin = 1.4 + speed * 40 + (loaded ? 2 : 0);
      proj.reels.forEach((r) => { r.rotation.x -= dt * spin; });
      const tt = now / 1000;
      proj.leds[0].material.color.setHex(Math.sin(tt * 3.1) > 0 ? 0xff3b30 : 0x3a0b08);
      proj.leds[1].material.color.setHex(loaded ? 0xf2a33a : (Math.sin(tt * 0.9) > 0 ? 0xf2a33a : 0x3a2608));
      proj.leds[2].material.color.setHex(loaded ? 0x34d058 : 0x0b2a12);
      proj.leds.forEach((m) => m.material.color.multiplyScalar(3));
      flick = Math.max(0, flick - dt);
      const lvl = Math.min(proj.levels.length, Math.round(1 + speed * 60 + (loaded ? 2 : 0) + Math.abs(Math.sin(tt * 7)) * 1.5 + flick * 12));
      proj.levels.forEach((m, i) => m.material.color.setHex(i < lvl ? m.userData.on : 0x15181c).multiplyScalar(i < lvl ? 2.4 : 1));
      // the beam covers the front wall, or follows the screen under the mouse
      const aimAt = hover && hover.userData.src ? hover : null;
      let want = broad.corners;
      if (aimAt) {
        // the screen's real corners, including its hover growth, plus a hair of spill
        aimAt.updateMatrixWorld();
        HC.forEach(([u, v], i) => aimAt.localToWorld(hoverCorners[i].set(u * SW * 0.53, v * SH * 0.54, 0.01)));
        want = hoverCorners;
      }
      const kk = 1 - Math.exp(-dt / 0.1);
      beamNow.corners.forEach((c, i) => c.lerp(want[i], kk));
      aimProjector(proj, beamNow, dt);
      stepDust(now / 1000);
      proj.beam.material.opacity = flick > 0 ? 0.3 + Math.random() * 0.4 : 0.9 + Math.random() * 0.1;
      front.forEach((m) => {
        if (flying?.mesh === m) return;
        // the hovered screen comes forward off the wall
        m.pop += ((aimAt === m ? 1 : 0) - m.pop) * (1 - Math.exp(-dt / 0.1));
        // grow in place and lift just off the wall, never move up or down
        m.position.set(m.base.x * (1 - 0.012 * m.pop), m.base.y, m.base.z * (1 - 0.012 * m.pop));
        m.scale.setScalar(1 + 0.16 * m.pop);
        const hi = !aimAt || aimAt === m;
        m.material.color.setHex(flick > 0 ? DIM : hi ? BASE : DIM);
      });
      stepTapes(now);
      stepBook(now);
      stepFlying(now);
      grade.uniforms.uTime.value = (now % 10000) / 1000;
      composer.render();
    }
    requestAnimationFrame(frame);
  }

  // coming back from the art hallway: land at the bottom, by the door
  if (location.hash === '#fall-end') {
    history.replaceState(null, '', location.pathname);
    pTarget = 1; pShown = 1;
    document.documentElement.classList.add('falling');
  }
  Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 4000))]).then(() => {
    readScroll();
    requestAnimationFrame((t) => { last = t; frame(t); stage.classList.add('ready'); });
  });
}

// ---------- helpers ----------
function spineTex(b) {
  const c = document.createElement('canvas'); c.width = 96; c.height = 512;
  const g = c.getContext('2d');
  const draw = () => {
    g.fillStyle = b.color; g.fillRect(0, 0, 96, 512);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 28, 96, 6); g.fillRect(0, 478, 96, 6);
    g.save(); g.translate(56, 456); g.rotate(-Math.PI / 2);
    g.fillStyle = '#f3ecdf'; g.font = '700 34px "Big Shoulders", "Arial Narrow", sans-serif';
    let t = b.title.toUpperCase();
    while (g.measureText(t).width > 380 && t.length > 4) t = t.slice(0, -2);
    if (t !== b.title.toUpperCase()) t = t.trim() + '…';
    g.fillText(t, 0, 0);
    g.restore();
    g.fillStyle = 'rgba(243,236,223,.8)'; g.font = '500 20px "Plex", sans-serif'; g.textAlign = 'center';
    g.fillText(b.year, 48, 504);
  };
  draw();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  document.fonts?.ready.then(() => { draw(); t.needsUpdate = true; });
  return t;
}
function coverTex(b) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 400;
  const g = c.getContext('2d');
  const draw = () => {
    g.fillStyle = b.color; g.fillRect(0, 0, 512, 400);
    g.strokeStyle = 'rgba(243,236,223,.4)'; g.lineWidth = 4; g.strokeRect(24, 24, 464, 352);
    g.fillStyle = '#f3ecdf'; g.font = '800 44px "Big Shoulders", "Arial Narrow", sans-serif';
    const words = b.title.toUpperCase().split(' ');
    let line = '', y = 120;
    for (const w of words) {
      if (g.measureText(line + w).width > 420) { g.fillText(line.trim(), 48, y); y += 48; line = ''; }
      line += w + ' ';
    }
    g.fillText(line.trim(), 48, y);
    g.font = '500 24px "Plex", sans-serif'; g.fillText(b.year, 48, 340);
  };
  draw();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  // the cover image is a certificate when one is given
  if (b.cover) new TextureLoader().load(b.cover, (img) => { t.image = img.image; t.needsUpdate = true; });
  document.fonts?.ready.then(() => { if (!b.cover) { draw(); t.needsUpdate = true; } });
  // the box's +x face is the depth by height; rotate the canvas onto it
  t.center.set(0.5, 0.5);
  return t;
}

function buildProjector(base) {
  const group = new Object3D();
  // a 16 mm projector: two-tone cast body, chrome trim, knurled lens barrel
  const body = new MeshStandardMaterial({ color: 0x55665d, roughness: 0.42, metalness: 0.55, map: hammerTex() });
  const cover = new MeshStandardMaterial({ color: 0x232a28, roughness: 0.35, metalness: 0.6 });
  const dark = new MeshStandardMaterial({ color: 0x121416, roughness: 0.55, metalness: 0.45 });
  const rubber = new MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.9, metalness: 0 });
  const chrome = new MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.24, metalness: 1 });
  const brass = new MeshStandardMaterial({ color: 0xb08a4a, roughness: 0.3, metalness: 0.9 });
  const add = (parent, geo, mat, x, y, z) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
  const along = (from, to, r, mat, parent = group) => {
    const len = from.distanceTo(to);
    const m = add(parent, new CylinderGeometry(r, r, len, 12), mat, (from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2);
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), to.clone().sub(from).normalize());
    return m;
  };

  // tripod: telescoping legs with rubber feet, a centre column and a pan head
  const plateY = 0.62;
  add(group, new CylinderGeometry(0.16, 0.18, 0.035, 32), dark, 0, plateY, 0);
  add(group, new CylinderGeometry(0.19, 0.19, 0.012, 32), chrome, 0, plateY - 0.022, 0);
  add(group, new CylinderGeometry(0.028, 0.028, 0.32, 16), chrome, 0, plateY - 0.18, 0);
  add(group, new CylinderGeometry(0.05, 0.05, 0.06, 16), dark, 0, plateY - 0.3, 0);
  const crank = add(group, new BoxGeometry(0.1, 0.012, 0.012), chrome, 0.06, plateY - 0.3, 0);
  add(crank, new CylinderGeometry(0.012, 0.012, 0.03, 10), rubber, 0.05, 0.015, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    const top = new Vector3(Math.cos(a) * 0.04, plateY - 0.3, Math.sin(a) * 0.04);
    const knee = new Vector3(Math.cos(a) * 0.22, 0.2, Math.sin(a) * 0.22);
    const foot = new Vector3(Math.cos(a) * 0.4, 0.02, Math.sin(a) * 0.4);
    along(top, knee, 0.016, dark);
    along(knee, foot, 0.011, chrome);
    add(group, new CylinderGeometry(0.02, 0.02, 0.03, 12), chrome, knee.x, knee.y, knee.z);
    add(group, new SphereGeometry(0.024, 12, 8), rubber, foot.x, 0.02, foot.z);
    // brace from the column to each leg
    along(new Vector3(0, plateY - 0.42, 0), top.clone().lerp(knee, 0.55), 0.006, chrome);
  }

  // body, tilted to aim the lens
  const head = new Object3D();
  head.position.y = plateY + 0.015;
  group.add(head);
  const bodyH = 0.34, bodyD = 0.62, bodyW = 0.44;
  const shell = add(head, new RoundedBoxGeometry(bodyW, bodyH * 0.72, bodyD, 4, 0.035), body, 0, bodyH * 0.36, 0);
  add(head, new RoundedBoxGeometry(bodyW - 0.03, bodyH * 0.32, bodyD - 0.05, 4, 0.04), cover, 0, bodyH * 0.84, -0.01);
  // chrome belt line and corner trims
  add(head, new BoxGeometry(bodyW + 0.006, 0.012, bodyD + 0.006), chrome, 0, bodyH * 0.72, 0);
  for (const sx of [-1, 1]) add(head, new BoxGeometry(0.008, bodyH * 0.6, 0.012), chrome, sx * (bodyW / 2 + 0.002), bodyH * 0.37, bodyD / 2 - 0.03);
  // carry handle
  const handle = add(head, new TorusGeometry(0.09, 0.012, 10, 24, Math.PI), dark, 0, bodyH + 0.0, -0.06);
  handle.rotation.y = Math.PI / 2;
  for (const z of [-0.15, 0.03]) add(head, new CylinderGeometry(0.018, 0.022, 0.02, 12), chrome, 0, bodyH, z);
  // side vent grille: slats in a recessed frame, on both sides
  for (const sx of [-1, 1]) {
    add(head, new BoxGeometry(0.01, 0.13, 0.26), dark, sx * (bodyW / 2 + 0.002), bodyH * 0.38, -0.08);
    for (let i = 0; i < 8; i++) add(head, new BoxGeometry(0.014, 0.006, 0.24), chrome, sx * (bodyW / 2 + 0.004), bodyH * 0.38 - 0.052 + i * 0.015, -0.08);
  }
  // knobs and a toggle on the left side (the side the visitor sees)
  for (const [z, r] of [[0.13, 0.03], [0.2, 0.022]]) {
    const k = add(head, new CylinderGeometry(r, r, 0.03, 24), dark, -bodyW / 2 - 0.016, bodyH * 0.42, z);
    k.rotation.z = Math.PI / 2;
    const kr = add(head, new CylinderGeometry(r * 0.55, r * 0.55, 0.034, 16), chrome, -bodyW / 2 - 0.018, bodyH * 0.42, z);
    kr.rotation.z = Math.PI / 2;
  }
  const tog = add(head, new CylinderGeometry(0.004, 0.006, 0.04, 8), chrome, -bodyW / 2 - 0.02, bodyH * 0.2, 0.17);
  tog.rotation.z = Math.PI / 2 + 0.4;
  // maker's plate
  const plate = add(head, new PlaneGeometry(0.16, 0.045), new MeshStandardMaterial({ map: badgeTex(), roughness: 0.3, metalness: 0.8 }), -bodyW / 2 - 0.003, bodyH * 0.18, -0.08);
  plate.rotation.y = -Math.PI / 2;

  // lens: a turned barrel with a knurled focus ring and a hood
  const lensH = bodyH * 0.55;
  const prof = [[0.0, 0.0], [0.09, 0.0], [0.09, 0.02], [0.078, 0.03], [0.078, 0.1], [0.082, 0.1], [0.082, 0.16], [0.074, 0.165], [0.074, 0.23], [0.09, 0.25], [0.094, 0.28], [0.07, 0.28]]
    .map(([r, y]) => new Vector2(r, y));
  const barrel = add(head, new LatheGeometry(prof, 40), dark, 0, lensH, bodyD / 2 - 0.01);
  barrel.rotation.x = Math.PI / 2;
  const knurl = add(head, new CylinderGeometry(0.085, 0.085, 0.055, 64, 1, true), new MeshStandardMaterial({ color: 0x1a1c1f, roughness: 0.5, metalness: 0.7, map: knurlTex() }), 0, lensH, bodyD / 2 + 0.12);
  knurl.rotation.x = Math.PI / 2;
  for (const z of [0.02, 0.2]) { const c = add(head, new TorusGeometry(0.08, 0.004, 8, 40), chrome, 0, lensH, bodyD / 2 + z); }
  add(head, new CircleGeometry(0.068, 32), new MeshPhysicalMaterial({ color: 0x0c1418, roughness: 0.05, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }), 0, lensH, bodyD / 2 + 0.262);
  const glass = add(head, new CircleGeometry(0.05, 32), new MeshBasicMaterial({ color: new Color(0xfff1d6).multiplyScalar(3), toneMapped: false }), 0, lensH, bodyD / 2 + 0.264);
  // the bulb glow seen through the vents
  const glow = add(head, new PlaneGeometry(0.24, 0.1), new MeshBasicMaterial({ color: new Color(0xffb35c).multiplyScalar(0.9), transparent: true, opacity: 0.5, blending: AdditiveBlending, depthWrite: false }), bodyW / 2 + 0.006, bodyH * 0.38, -0.08);
  glow.rotation.y = Math.PI / 2;

  // reels on arms, with spoked plates and wound film; a film path runs to the gate
  const reels = [];
  const filmMat = new MeshStandardMaterial({ color: 0x2a1d12, roughness: 0.35, metalness: 0.2 });
  for (const [z, r] of [[0.17, 0.2], [-0.2, 0.22]]) {
    along(new Vector3(-0.04, bodyH - 0.01, z), new Vector3(-0.06, bodyH + 0.24, z), 0.012, chrome, head);
    add(head, new CylinderGeometry(0.02, 0.02, 0.03, 12), dark, -0.04, bodyH + 0.005, z);
    const reel = new Object3D();
    reel.position.set(-0.07, bodyH + 0.24 + r - 0.12, z);
    head.add(reel);
    const plateGeo = reelPlate(r);
    for (const x of [0.02, -0.02]) { const d = add(reel, plateGeo, chrome, x, 0, 0); d.rotation.y = Math.PI / 2; }
    const film = add(reel, new CylinderGeometry(r * 0.74, r * 0.74, 0.03, 48), filmMat, 0, 0, 0); film.rotation.z = Math.PI / 2;
    const hub = add(reel, new CylinderGeometry(0.03, 0.03, 0.06, 16), dark, 0, 0, 0); hub.rotation.z = Math.PI / 2;
    reels.push(reel);
  }
  // film from each reel down to sprocket rollers at the gate
  const rollers = [[-0.07, bodyH + 0.02, 0.08], [-0.07, bodyH + 0.02, -0.1]];
  rollers.forEach(([x, y, z]) => { const c = add(head, new CylinderGeometry(0.022, 0.022, 0.04, 16), chrome, x, y, z); c.rotation.z = Math.PI / 2; });
  [[0.17, 0.2, 0], [-0.2, 0.22, 1]].forEach(([z, r, k]) => {
    const cy = bodyH + 0.24 + r - 0.12;
    const pts = [new Vector3(-0.07, cy - r * 0.74, z + (k ? 0.04 : -0.04)), new Vector3(-0.07, (cy + rollers[k][1]) / 2, (z + rollers[k][2]) / 2), new Vector3(...rollers[k]).add(new Vector3(0, 0.022, 0))];
    const tube = add(head, new TubeGeometry(new CatmullRomCurve3(pts), 16, 0.004, 4), filmMat, 0, 0, 0);
    tube.scale.x = 2.5;
  });

  // power cord to the floor
  const cord = new TubeGeometry(new CatmullRomCurve3([
    new Vector3(0.12, plateY + 0.08, -0.32), new Vector3(0.18, plateY - 0.05, -0.42), new Vector3(0.22, 0.04, -0.55),
    new Vector3(0.5, 0.012, -0.8), new Vector3(1.1, 0.012, -0.9),
  ]), 48, 0.009, 6);
  add(group, cord, rubber, 0, 0, 0);

  // back panel LEDs, facing the visitor
  const backZ = -bodyD / 2 - 0.004;
  add(head, new RoundedBoxGeometry(0.32, 0.18, 0.016, 2, 0.006), chrome, 0, 0.17, backZ + 0.004);
  add(head, new BoxGeometry(0.3, 0.16, 0.01), new MeshStandardMaterial({ color: 0x07080a, roughness: 0.25, metalness: 0.3 }), 0, 0.17, backZ - 0.002);
  const leds = [0xff3b30, 0xf2a33a, 0x34d058].map((c, i) => {
    add(head, new TorusGeometry(0.017, 0.004, 8, 20), chrome, -0.09 + i * 0.05, 0.215, backZ - 0.008);
    return add(head, new SphereGeometry(0.013, 16, 10), new MeshBasicMaterial({ color: c, toneMapped: false }), -0.09 + i * 0.05, 0.215, backZ - 0.008);
  });
  const levels = [];
  for (let i = 0; i < 7; i++) {
    const on = i < 4 ? 0x34d058 : i < 6 ? 0xf2a33a : 0xff3b30;
    const m = add(head, new BoxGeometry(0.026, 0.014, 0.006), new MeshBasicMaterial({ color: on, toneMapped: false }), -0.105 + i * 0.035, 0.13, backZ - 0.008);
    m.userData.on = on;
    levels.push(m);
  }
  group.traverse((o) => { if (o.isMesh && o !== glass && o !== glow) { o.castShadow = true; o.receiveShadow = true; } });

  group.position.copy(base);
  group.scale.setScalar(1.15);

  // beam: a soft rectangular cone of unit size, stretched each frame towards its target
  // four quads from a small rectangle at the lens to the four corners of the lit area;
  // the vertices are rewritten every frame so the light lands exactly on its target
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(new Float32Array(16 * 3), 3));
  const uvs = [], idx = [];
  for (let f = 0; f < 4; f++) {
    uvs.push(0, 0, 1, 0, 1, 1, 0, 1);
    const o = f * 4; idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const g = c.getContext('2d');
  const lg = g.createLinearGradient(0, 0, 0, 256);
  lg.addColorStop(0, 'rgba(255,240,210,0.30)'); lg.addColorStop(0.5, 'rgba(255,240,210,0.09)'); lg.addColorStop(1, 'rgba(255,240,210,0.05)');
  g.fillStyle = lg; g.fillRect(0, 0, 4, 256);
  const bt = new CanvasTexture(c); bt.colorSpace = SRGBColorSpace;
  bt.flipY = false;
  const beam = new Mesh(geo, new MeshBasicMaterial({ map: bt, transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false }));
  const lensY = (plateY + 0.015 + bodyH * 0.55) * 1.15;
  return { group, head, glass, beam, reels, leds, levels, lensY };
}

const _from = new Vector3(), _ctr = new Vector3(), _a = new Vector3(), _b = new Vector3();
// aim.corners: four world points (going round the rectangle) that the light should fill
function aimProjector(proj, aim, dt) {
  const { group, head, glass, beam, lensY } = proj;
  aim.target = _ctr.set(0, 0, 0);
  aim.corners.forEach((c) => _ctr.add(c));
  _ctr.multiplyScalar(0.25);
  const dx = aim.target.x - group.position.x, dz = aim.target.z - group.position.z;
  const yaw = Math.atan2(dx, dz);
  const pitch = -Math.atan2(aim.target.y - (group.position.y + lensY), Math.hypot(dx, dz));
  const k = 1 - Math.exp(-dt / 0.12);
  const dy = Math.atan2(Math.sin(yaw - group.rotation.y), Math.cos(yaw - group.rotation.y));
  group.rotation.y += dy * k;
  head.rotation.x += (pitch - head.rotation.x) * k;
  group.updateMatrixWorld(true);
  glass.getWorldPosition(_from);
  const pos = beam.geometry.attributes.position;
  for (let f = 0; f < 4; f++) {
    const c0 = aim.corners[f], c1 = aim.corners[(f + 1) % 4];
    // the lens end is a small copy of the far rectangle, so the cone has a mouth
    _a.copy(c0).sub(_ctr).multiplyScalar(0.025).add(_from);
    _b.copy(c1).sub(_ctr).multiplyScalar(0.025).add(_from);
    pos.setXYZ(f * 4, _a.x, _a.y, _a.z);
    pos.setXYZ(f * 4 + 1, _b.x, _b.y, _b.z);
    pos.setXYZ(f * 4 + 2, c1.x, c1.y, c1.z);
    pos.setXYZ(f * 4 + 3, c0.x, c0.y, c0.z);
  }
  pos.needsUpdate = true;
  beam.geometry.computeBoundingSphere();
}

// a small brass plate with the row's name, hung under the board above it
function shelfLabel(text, y, z) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96;
  const g = c.getContext('2d');
  const lg = g.createLinearGradient(0, 0, 0, 96);
  lg.addColorStop(0, '#d9b46a'); lg.addColorStop(1, '#a5813f');
  g.fillStyle = lg; g.fillRect(0, 0, 512, 96);
  g.strokeStyle = 'rgba(60,40,10,.6)'; g.lineWidth = 4; g.strokeRect(8, 8, 496, 80);
  g.fillStyle = '#2a1c08'; g.font = '700 56px "Big Shoulders", "Arial Narrow", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text.toUpperCase(), 256, 52);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  const m = new Mesh(new PlaneGeometry(0.62, 0.116), new MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.5 }));
  m.position.set(0, y, z);
  // fonts may still be loading; redraw once they are ready
  document.fonts?.ready.then(() => { g.fillStyle = lg; g.fillRect(0, 0, 512, 96); g.strokeRect(8, 8, 496, 80); g.fillStyle = '#2a1c08'; g.fillText(text.toUpperCase(), 256, 52); t.needsUpdate = true; });
  return m;
}

// cast concrete, swirled and speckled, tiling
function concreteTex() {
  const rnd = mulberry(11);
  const t = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#7d7d7d'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 70, v = 100 + Math.floor(rnd() * 70);
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${v},${v},${v},0.18)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 5000; i++) { const v = Math.floor(rnd() * 255); g.fillStyle = `rgba(${v},${v},${v},0.12)`; g.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); }
    // expansion joints
    g.strokeStyle = 'rgba(20,20,20,.5)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
  });
  t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(4, 4); t.anisotropy = 8;
  return t;
}
// long wood grain for the shelf boards
function woodGrainTex() {
  const rnd = mulberry(23);
  const t = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#8a6440'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 1) {
      const v = Math.sin(y * 0.09 + Math.sin(y * 0.013) * 6) * 0.5 + 0.5;
      g.fillStyle = `rgba(50,28,12,${0.08 + v * 0.22})`; g.fillRect(0, y, w, 1);
    }
    for (let i = 0; i < 90; i++) {
      const y = rnd() * h, len = 60 + rnd() * 300, x = rnd() * w;
      g.strokeStyle = `rgba(40,20,8,${0.1 + rnd() * 0.25})`; g.lineWidth = 0.6 + rnd() * 1.4;
      g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len * 0.3, y + rnd() * 6 - 3, x + len * 0.7, y + rnd() * 6 - 3, x + len, y); g.stroke();
    }
  });
  t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8;
  return t;
}

// ---------- small canvas textures for the projector ----------
function canvasTex(w, h, paint, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c);
  if (srgb) t.colorSpace = SRGBColorSpace;
  return t;
}
// hammer-tone paint: soft mottling over the base colour
function hammerTex() {
  const rnd = mulberry(5);
  const t = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w, y = rnd() * h, r = 2 + rnd() * 7;
      const v = 200 + Math.floor(rnd() * 55);
      g.fillStyle = `rgba(${v},${v},${v},0.5)`;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
  });
  t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(2, 2);
  return t;
}
function knurlTex() {
  const t = canvasTex(256, 32, (g, w, h) => {
    g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4) { g.fillStyle = '#3a3a3a'; g.fillRect(x, 0, 2, h); }
    g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, w, 3); g.fillRect(0, h - 3, w, 3);
  });
  t.wrapS = RepeatWrapping; t.repeat.set(4, 1);
  return t;
}
function badgeTex() {
  return canvasTex(256, 72, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#e9cf8f'); l.addColorStop(1, '#a8823f');
    g.fillStyle = l; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#5a4318'; g.lineWidth = 3; g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = '#2a1c08'; g.font = '700 34px "Big Shoulders", "Arial Narrow", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LUMEN 16', w / 2, h / 2 + 2);
  });
}
// a reel plate with five windows cut out of it
function reelPlate(r) {
  const sh = new Shape(); sh.absarc(0, 0, r, 0, Math.PI * 2, false);
  for (let i = 0; i < 5; i++) {
    const a0 = (i / 5) * Math.PI * 2 + 0.18, a1 = a0 + (Math.PI * 2) / 5 - 0.36;
    const hole = new Path();
    hole.absarc(0, 0, r * 0.86, a0, a1, false);
    hole.absarc(0, 0, r * 0.3, a1, a0, true);
    sh.holes.push(hole);
  }
  const g = new ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 1, curveSegments: 40 });
  g.translate(0, 0, -0.003);
  return g;
}

function buildTape(color, [big, small]) {
  const t = new Object3D();
  const r = 0.17;
  const plate = new MeshStandardMaterial({ color: 0x1d2026, roughness: 0.45, metalness: 0.6 });
  const film = new MeshStandardMaterial({ color: 0x3b2a1a, roughness: 0.5 });
  for (const z of [-0.04, 0.04]) {
    const d = new Mesh(new CylinderGeometry(r, r, 0.01, 40), plate);
    d.rotation.x = Math.PI / 2; d.position.z = z; t.add(d);
  }
  const f = new Mesh(new CylinderGeometry(r * 0.8, r * 0.8, 0.07, 40), film);
  f.rotation.x = Math.PI / 2; t.add(f);
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = color; g.beginPath(); g.arc(128, 128, 126, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#0b0f14'; g.beginPath(); g.arc(128, 128, 104, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ede6d8'; g.textAlign = 'center';
  g.font = '800 64px "Big Shoulders", "Arial Narrow", sans-serif'; g.fillText(big, 128, 130);
  g.font = '500 24px "Plex", sans-serif'; g.fillStyle = color; g.fillText(small, 128, 168);
  g.fillStyle = '#c9c4ba'; g.beginPath(); g.arc(128, 64, 11, 0, Math.PI * 2); g.fill();
  const tx = new CanvasTexture(c); tx.colorSpace = SRGBColorSpace;
  document.fonts?.ready.then(() => {
    g.fillStyle = '#0b0f14'; g.beginPath(); g.arc(128, 128, 104, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ede6d8'; g.font = '800 64px "Big Shoulders", "Arial Narrow", sans-serif'; g.fillText(big, 128, 130);
    g.font = '500 24px "Plex", sans-serif'; g.fillStyle = color; g.fillText(small, 128, 168);
    g.fillStyle = '#c9c4ba'; g.beginPath(); g.arc(128, 64, 11, 0, Math.PI * 2); g.fill();
    tx.needsUpdate = true;
  });
  const label = new Mesh(new CircleGeometry(r * 0.98, 40), new MeshBasicMaterial({ map: tx, toneMapped: false }));
  label.position.z = 0.0455; t.add(label);
  const back = label.clone(); back.rotation.y = Math.PI; back.position.z = -0.0455; t.add(back);
  // a strip of film trailing off the reel
  const tail = new Mesh(new BoxGeometry(0.06, 0.004, 0.26), film);
  tail.position.set(0, -r * 0.82, 0.0); tail.rotation.y = Math.PI / 2; tail.position.x = 0.12; t.add(tail);
  return t;
}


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
