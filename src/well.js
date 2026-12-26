// The well: a shaft lined with screens that the visitor falls down while the
// page scrolls. Lit screens carry real project slides; the rest are dark
// monitors whose faint content scrolls faster the faster you fall. At the
// bottom a film projector throws slides onto the wall and a door on the left leads to the
// art hallway.
import {
  WebGLRenderer, WebGLRenderTarget, Scene, PerspectiveCamera, Color, FogExp2, Mesh, InstancedMesh,
  PlaneGeometry, BoxGeometry, CylinderGeometry, CircleGeometry, SphereGeometry, TorusGeometry, LatheGeometry,
  TubeGeometry, ExtrudeGeometry, BufferGeometry, MeshBasicMaterial, MeshStandardMaterial, MeshPhysicalMaterial,
  SpriteMaterial, Sprite, CanvasTexture, TextureLoader, SRGBColorSpace, Object3D, Vector2, Vector3, Euler,
  Quaternion, Matrix4, Raycaster, HemisphereLight, SpotLight, PointLight, Float32BufferAttribute,
  AdditiveBlending, NoBlending, CatmullRomCurve3, Shape, Path, ACESFilmicToneMapping, PCFShadowMap, PMREMGenerator,
  BackSide, HalfFloatType, MathUtils, RepeatWrapping, Plane, ShaderChunk,
} from 'three';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three-addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three-addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three-addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three-addons/postprocessing/ShaderPass.js';
import { makeShaft, makeDust, ADD_LIGHT } from './shaft.js';
import { mulberry, canvasTex, plaster, concrete, wood as woodTex, steel, leather, paperEdge, hazeNoise, plaque, fillerSpines, FILLER_SPINES, contact } from './textures.js';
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
  const PIXELS = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(PIXELS);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;      // three r182+ folded PCFSoftShadowMap into this one
  const small = Math.min(innerWidth, innerHeight) < 600;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TEX = small ? 256 : 512;

  const scene = new Scene();
  scene.background = new Color(0x05070b);
  scene.fog = new FogExp2(0x060a11, 0.05);

  const camera = new PerspectiveCamera(55, 1, 0.05, 140);
  scene.environment = roomReflections(renderer);
  scene.environmentIntensity = 0.55;

  // Post: bloom on what is brighter than a lit page (lens, LEDs, a highlighted slide), then
  // one last pass for vignette, ACES and grain. The alpha channel says what to tone map:
  // the room writes 1; slides write 0 and keep their exact colours, because ACES greys white pages.
  const composer = new EffectComposer(renderer, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: small || PIXELS > 1.4 ? 2 : 4 }));
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(256, 256), 0.35, 0.55, 0.85);
  Object.assign(bloom.blendMaterial, ADD_LIGHT);
  composer.addPass(bloom);
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.62 }, uGrain: { value: 0.026 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain; varying vec2 vUv;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 q = (vUv - 0.5) * vec2(1.0, 0.9);
        vec3 raw = max(c.rgb, 0.0) * (1.0 - uVig * smoothstep(0.26, 0.78, length(q)));
        vec3 room = raw;
        #ifdef TONE_MAPPING
          room = toneMapping(raw);
        #endif
        gl_FragColor = vec4(mix(min(raw, 1.0), room, clamp(c.a, 0.0, 1.0)), 1.0);
        #include <colorspace_fragment>
        float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        float g = h(gl_FragCoord.xy + fract(uTime) * 517.0) + h(gl_FragCoord.xy * 0.71 + fract(uTime * 1.3) * 311.0) - 1.0;
        gl_FragColor.rgb += g * uGrain * (1.0 - 0.75 * lum);
      }`,
  });
  composer.addPass(grade);
  // unlit pages: slides, dark monitors and the doorway
  const screenMat = (map, color = 0xffffff, fog = true) => {
    const m = new MeshBasicMaterial({ map, color, fog, blending: NoBlending });
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.a = 0.0;'); };
    m.customProgramCacheKey = () => 'screen';
    return m;
  };

  // deep, cool ambient fill; the warm and cold lights below do the modelling
  scene.add(new HemisphereLight(0x3d5075, 0x1a120b, 0.85));

  // ---------- shaft ----------
  const shaftH = -FLOOR + 12;
  const plasterTex = plaster(TEX);
  plasterTex.map.repeat.set(12, 19); plasterTex.surf.repeat.set(12, 19);
  const wall = new Mesh(
    new CylinderGeometry(R + 0.06, R + 0.06, shaftH, 96, 1, true),
    new MeshStandardMaterial({ color: 0x7d838e, map: plasterTex.map, bumpMap: plasterTex.surf, bumpScale: 1.5, roughnessMap: plasterTex.surf, roughness: 1, side: BackSide }),
  );
  wall.position.y = FLOOR + shaftH / 2 - 0.5;
  wall.receiveShadow = true;
  scene.add(wall);

  function gradientTex(w, h, paint) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    paint(c.getContext('2d'), w, h);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }

  const PJ = new Vector3(-1.45, FLOOR, 0.8);   // where the projector stands
  const SHELF_AT = new Vector3(2.25, FLOOR, 0.5);

  // Polished concrete. Reflections come from a small picture of the lit wall that each floor
  // pixel looks up along its mirrored view ray, so they cost one texture read, not a second render.
  const STRIP = { a0: -2.97, a1: -1.05, h: 4.6 };
  const strip = document.createElement('canvas'); strip.width = 512; strip.height = 256;
  const stripTex = new CanvasTexture(strip); stripTex.colorSpace = SRGBColorSpace;
  const floorU = {
    uStrip: { value: stripTex }, uGlow: { value: 1 },
    uPJ: { value: new Vector2(PJ.x, PJ.z) }, uShelf: { value: new Vector2(SHELF_AT.x, SHELF_AT.z) },
  };
  const floorTex = concrete(TEX);
  floorTex.map.repeat.set(4, 4); floorTex.surf.repeat.set(4, 4);
  const floorMat = new MeshStandardMaterial({ color: 0x6f6a64, map: floorTex.map, bumpMap: floorTex.surf, bumpScale: 0.3, roughnessMap: floorTex.surf, roughness: 1, metalness: 0 });
  floorMat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, floorU);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFl;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvFl = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vFl; uniform sampler2D uStrip; uniform vec2 uPJ, uShelf; uniform float uGlow;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        // light dies where the floor meets the wall
        diffuseColor.rgb *= mix(0.3, 1.0, smoothstep(${R.toFixed(2)}, ${(R - 1.1).toFixed(2)}, length(vFl.xz)));
        // shadows are crisp at the feet of things and soften with distance from them
        float away = min(distance(vFl.xz, uPJ), distance(vFl.xz, uShelf) - 0.4);
        float penumbra = mix(0.5, 3.2, smoothstep(0.3, 2.2, away));`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        // worn smooth around the projector and under the screens
        float worn = smoothstep(5.2, 1.2, distance(vFl.xz, uPJ + vec2(0.4, -1.8)));
        roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.55, worn);`)
      .replace('#include <lights_fragment_begin>', ShaderChunk.lights_fragment_begin.replace('spotLightShadow.shadowRadius', 'spotLightShadow.shadowRadius * penumbra'))
      .replace('#include <opaque_fragment>', `
        vec3 eye = normalize(vFl - cameraPosition);
        vec3 up = normalize(mix(vec3(0.0, 1.0, 0.0), inverseTransformDirection(normal, viewMatrix), 0.22));
        vec3 rr = reflect(eye, up);
        float fa = dot(rr.xz, rr.xz), fb = dot(vFl.xz, rr.xz), fc = dot(vFl.xz, vFl.xz) - ${(R * R).toFixed(2)};
        float ft = (-fb + sqrt(max(0.0, fb * fb - fa * fc))) / max(fa, 1e-5);
        vec3 hit = vFl + rr * ft;
        vec2 suv = vec2((atan(hit.z, hit.x) - (${STRIP.a0.toFixed(3)})) / ${(STRIP.a1 - STRIP.a0).toFixed(3)}, (hit.y - (${FLOOR.toFixed(1)})) / ${STRIP.h.toFixed(1)});
        vec2 inS = smoothstep(vec2(0.0), vec2(0.04), suv) * smoothstep(vec2(1.0), vec2(0.96), suv);
        vec3 mirrored = textureLod(uStrip, suv, clamp(1.4 + roughnessFactor * 3.4 + ft * 0.16, 0.0, 6.0)).rgb;
        float fres = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(-eye, up)), 5.0);
        outgoingLight += mirrored * (inS.x * inS.y * fres * uGlow * 1.15 * (1.0 - 0.8 * roughnessFactor));
        #include <opaque_fragment>`);
  };
  const floor = new Mesh(new CircleGeometry(R + 0.1, 96), floorMat);
  floor.receiveShadow = true;
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR;
  scene.add(floor);
  // a dark steel skirting closes the joint between wall and floor, open at the door
  {
    const gap = 0.13, start = Math.PI / 2 - DOOR_ANGLE + gap;
    const skirt = new Mesh(new CylinderGeometry(R - 0.02, R - 0.02, 0.16, 96, 1, true, start, Math.PI * 2 - gap * 2),
      new MeshStandardMaterial({ color: 0x14171b, roughness: 0.5, metalness: 0.6, side: BackSide }));
    skirt.position.y = FLOOR + 0.08;
    scene.add(skirt);
  }

  // key light: tungsten from high on the left, so the tripod's shadow falls across the open floor
  const spot = new SpotLight(0xffb87a, 80, 12, 0.5, 1, 1.6);
  spot.position.set(PJ.x - 2.5, FLOOR + 5.4, PJ.z - 1.5);
  spot.target.position.copy(PJ).add(new Vector3(0.35, 0.3, 0.2));
  spot.castShadow = true;
  spot.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  spot.shadow.camera.near = 2; spot.shadow.camera.far = 13;
  spot.shadow.bias = -0.0004; spot.shadow.normalBias = 0.02;
  spot.shadow.radius = 4;
  spot.shadow.autoUpdate = false; spot.shadow.needsUpdate = true;
  scene.add(spot, spot.target);

  // ---------- the door to the art hallway ----------
  // Cool moonlight against the warm room: navy at the top, teal where it pools
  const doorTex = gradientTex(256, 512, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    l.addColorStop(0, '#0a1830'); l.addColorStop(0.45, '#143c5c'); l.addColorStop(0.8, '#1f6777'); l.addColorStop(1, '#123743');
    g.fillStyle = l; g.fillRect(0, 0, w, h);
    // the hallway beyond, just suggested: a vanishing floor and two walls
    g.fillStyle = 'rgba(3,10,20,.42)';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.36, h * 0.3); g.lineTo(w * 0.36, h * 0.72); g.lineTo(0, h); g.fill();
    g.fillStyle = 'rgba(3,10,20,.28)';
    g.beginPath(); g.moveTo(w, 0); g.lineTo(w * 0.68, h * 0.3); g.lineTo(w * 0.68, h * 0.72); g.lineTo(w, h); g.fill();
    const m = g.createRadialGradient(w * 0.52, h * 0.46, 0, w * 0.52, h * 0.46, h * 0.42);
    m.addColorStop(0, 'rgba(176,226,236,.75)'); m.addColorStop(0.35, 'rgba(96,170,196,.32)'); m.addColorStop(1, 'rgba(60,130,160,0)');
    g.fillStyle = m; g.fillRect(0, 0, w, h);
    const f = g.createLinearGradient(0, h * 0.72, 0, h);
    f.addColorStop(0, 'rgba(150,214,224,.38)'); f.addColorStop(1, 'rgba(150,214,224,0)');
    g.fillStyle = f; g.beginPath(); g.moveTo(w * 0.36, h * 0.72); g.lineTo(w * 0.68, h * 0.72); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  });
  const door = new Object3D();
  const doorW = 1.35, doorH = 2.6;
  const doorway = new Mesh(new PlaneGeometry(doorW, doorH), screenMat(doorTex, 0xffffff, false));
  doorway.position.y = doorH / 2;
  door.add(doorway);
  const jambMat = new MeshStandardMaterial({ color: 0x23272c, roughness: 0.55, metalness: 0.5 });
  for (const x of [-doorW / 2 - 0.07, doorW / 2 + 0.07]) {
    const j = new Mesh(new BoxGeometry(0.14, doorH + 0.14, 0.3), jambMat);
    j.position.set(x, doorH / 2 + 0.07, 0.06); door.add(j);
  }
  const lintel = new Mesh(new BoxGeometry(doorW + 0.36, 0.14, 0.34), jambMat);
  lintel.position.set(0, doorH + 0.07, 0.07); door.add(lintel);
  const sill = new Mesh(new BoxGeometry(doorW, 0.03, 0.3), jambMat);
  sill.position.set(0, 0.015, 0.08); door.add(sill);
  const doorDir = new Vector3(Math.cos(DOOR_ANGLE), 0, Math.sin(DOOR_ANGLE));
  door.position.copy(doorDir).multiplyScalar(R - 0.02).setY(FLOOR);
  door.lookAt(0, FLOOR, 0);
  scene.add(door);
  door.updateMatrixWorld(true);
  // the moon stands outside: it throws the shape of the doorway across the floor and
  // puts a cold edge on the projector
  const moon = new SpotLight(0x6fb4d6, 95, 16, 0.42, 0.6, 1.5);
  moon.position.copy(doorDir).multiplyScalar(R + 3).setY(FLOOR + 4.3);
  moon.target.position.copy(doorDir).multiplyScalar(R - 2.5).setY(FLOOR);
  moon.map = gradientTex(256, 256, (g, w) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, w);
    g.filter = 'blur(7px)'; g.fillStyle = '#fff'; g.fillRect(w * 0.27, w * 0.1, w * 0.46, w * 0.84);
  });
  scene.add(moon, moon.target);
  const doorLight = new PointLight(0x4f97b8, 2.4, 4.5, 1.8);
  doorLight.position.copy(doorDir).multiplyScalar(R - 0.7).setY(FLOOR + 1.5);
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
  const bezels = new InstancedMesh(new BoxGeometry(SW + 0.1, SH + 0.1, 0.06), new MeshStandardMaterial({ color: 0x0b0d10, roughness: 0.42, metalness: 0.4 }), slots.length);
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
    const im = new InstancedMesh(new PlaneGeometry(SW, SH), screenMat(tex), group.length);
    group.forEach((s, i) => { place(dummy, s, 0.065); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    scene.add(im);
  });

  // lit screens: warm lamp white, held just under the bloom threshold until highlighted
  const BASE = 0xeadfca, DIM = 0x8f8672, HOT = new Color(0.96, 0.92, 0.84);
  const loader = new TextureLoader();
  const texCache = new Map();
  const loads = [];
  const screenGeo = new PlaneGeometry(SW, SH);
  const litMeshes = [];
  for (const [slot, sl] of lit) {
    if (!texCache.has(sl.src)) {
      const t = loader.load(sl.src, () => paintStrip());
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      texCache.set(sl.src, t);
      loads.push(new Promise((res) => { const img = new Image(); img.onload = img.onerror = res; img.src = sl.src; }));
    }
    const m = new Mesh(screenGeo, screenMat(texCache.get(sl.src), BASE));
    place(m, slot, 0.065);
    m.userData = sl;
    scene.add(m);
    litMeshes.push(m);
  }

  // ---------- the front wall: the screens the projector plays on ----------
  const getTex = (src) => {
    if (!texCache.has(src)) { const t = loader.load(src, () => paintStrip()); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; texCache.set(src, t); }
    return texCache.get(src);
  };
  const front = lowSorted.map((slot, i) => {
    const m = new Mesh(screenGeo, screenMat(darkTextures[i % 4], BASE));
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
    paintStrip();
  }
  // redraw what the floor reflects: the doorway and the lit slides, at their place on the wall
  function paintStrip() {
    const g = strip.getContext('2d'), W = strip.width, H = strip.height;
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    const put = (img, a, y, w, h) => {
      const px = (w / R / (STRIP.a1 - STRIP.a0)) * W, x = ((a - STRIP.a0) / (STRIP.a1 - STRIP.a0)) * W;
      g.drawImage(img, x - px / 2, H - ((y + h / 2) / STRIP.h) * H, px, (h / STRIP.h) * H);
    };
    put(doorTex.image, DOOR_ANGLE - Math.PI * 2, doorH / 2, doorW, doorH);
    front.forEach((m, i) => {
      const img = m.material.map.image;
      if (i < 6 && m.userData.src && img?.width) put(img, Math.atan2(m.base.z, m.base.x), m.base.y - FLOOR, SW, SH);
    });
    stripTex.needsUpdate = true;
  }
  showOnFront(mixed);

  // ---------- the film projector and its reels ----------
  const proj = buildProjector(PJ, TEX, scene.environment);
  scene.add(proj.group);
  const broad = { target: new Vector3(Math.cos(FRONT_A) * (R - 0.1), FLOOR + 2.4, Math.sin(FRONT_A) * (R - 0.1)), w: 3.4, h: 1.55 };
  {
    const t = new Vector3(-Math.sin(FRONT_A), 0, Math.cos(FRONT_A));
    broad.corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([u, v]) =>
      broad.target.clone().addScaledVector(t, u * broad.w).add(new Vector3(0, v * broad.h, 0)));
  }
  const beamNow = { corners: broad.corners.map((c) => c.clone()) };
  const hoverCorners = [0, 1, 2, 3].map(() => new Vector3());
  const HC = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  let flick = 0, focus = 0;
  // a small fill so the back panel reads from where the visitor stands
  const fill = new PointLight(0xe6e4e0, 2.4, 2.8, 1.6);
  fill.position.copy(PJ).add(new Vector3(0.7, 1.5, 1.3));
  scene.add(fill);
  // the lit wall throws warm light back into the room
  const BOUNCE = 11;
  const bounce = new PointLight(0xffbf80, BOUNCE, 8.5, 1.6);
  bounce.position.set(Math.cos(FRONT_A) * (R - 1.9), FLOOR + 2.3, Math.sin(FRONT_A) * (R - 1.9));
  scene.add(bounce);

  // ---------- light you can see: the beam, its dust, and moonlight through the door ----------
  const noise = hazeNoise(256);
  const BEAM = 0.4;
  const beam = makeShaft({ noise, color: 0xffbd78, power: BEAM, falloff: 3.4, core: 6, mouth: 0.022, soft: [0.8, 0.16], haze: 0.72, streaks: 0.6, steps: small ? 6 : 9, radius: R - 0.02, floorY: FLOOR });
  scene.add(beam.mesh);
  const moonbeam = makeShaft({ noise, color: 0x5fb0cc, power: 0.1, falloff: 1.2, mouth: 0.02, soft: [0.5, 0.45], haze: 0.8, streaks: 0.7, steps: small ? 4 : 5, radius: R - 0.05, floorY: FLOOR });
  moonbeam.set(moon.position, [[-1, 1], [1, 1], [1, 0], [-1, 0]].map(([x, y]) =>
    door.localToWorld(new Vector3(x * doorW / 2, y * doorH, 0)).sub(moon.position).multiplyScalar(1.75).add(moon.position)), 1.1);
  scene.add(moonbeam.mesh);
  const dust = makeDust(beam, small ? 170 : 380, mulberry(41), 0.013);
  dust.material.uniforms.uGain.value = 1.4;
  scene.add(dust);
  // the lens flares softly round the edge of the barrel
  const halo = new Sprite(new SpriteMaterial({
    ...ADD_LIGHT, fog: false, color: new Color(0xffc07a).multiplyScalar(2.2),
    map: gradientTex(128, 128, (g, w) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, w, w);
      const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      r.addColorStop(0, '#fff'); r.addColorStop(0.12, '#9a8a72'); r.addColorStop(0.4, '#1d1710'); r.addColorStop(1, '#000');
      g.fillStyle = r; g.fillRect(0, 0, w, w);
    }),
  }));
  halo.scale.setScalar(0.62);
  scene.add(halo);

  // ---------- the bookshelf: certificates and events ----------
  const shelf = new Object3D();
  const grain = woodTex(TEX);
  const wood = new MeshStandardMaterial({ color: 0x8d8078, map: grain.map, bumpMap: grain.surf, bumpScale: 1.4, roughnessMap: grain.surf, roughness: 1, metalness: 0 });
  const SHW = 1.7, SHH = 2.32, SHD = 0.36;
  const levels = [0.3, 0.95, 1.6, 2.28];
  {
    const brnd = mulberry(17);
    const parts = [];
    // each board shows its own stretch of the grain, running along its length
    const board = (w, h, d, x, y, z) => {
      const g = new BoxGeometry(w, h, d), uv = g.attributes.uv;
      const faces = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      faces.forEach(([a, b], f) => {
        const ox = brnd(), oy = brnd();
        for (let i = f * 4; i < f * 4 + 4; i++) {
          const u = uv.getX(i) * a, v = uv.getY(i) * b;
          uv.setXY(i, ox + (b > a ? v : u) * 0.75, oy + (b > a ? u : v) * 1.1);
        }
      });
      g.translate(x, y, z);
      parts.push(g);
    };
    board(0.05, SHH, SHD, -SHW / 2, SHH / 2, 0);
    board(0.05, SHH, SHD, SHW / 2, SHH / 2, 0);
    board(SHW, SHH, 0.02, 0, SHH / 2, -SHD / 2);                     // back panel
    board(SHW + 0.08, 0.13, SHD + 0.04, 0, 0.065, 0.005);            // plinth
    board(SHW + 0.06, 0.02, SHD + 0.03, 0, 0.14, 0.005);
    board(SHW + 0.1, 0.035, SHD + 0.06, 0, SHH + 0.012, 0.01);       // cornice
    board(SHW + 0.07, 0.03, SHD + 0.035, 0, SHH - 0.02, 0.006);
    for (const x of [-SHW / 2, SHW / 2]) board(0.07, SHH - 0.18, 0.02, x, SHH / 2 + 0.05, SHD / 2 + 0.005);   // face frame
    levels.forEach((y) => board(SHW + 0.02, 0.04, SHD, 0, y, 0));
    shelf.add(new Mesh(mergeGeometries(parts), wood));
  }

  const bookMeshes = [];
  const hide = leather(256).surf;
  hide.repeat.set(1.5, 5);
  const fillerHide = hide.clone(); fillerHide.repeat.set(9, 4);
  const pageTex = paperEdge(128);
  const pageMat = new MeshStandardMaterial({ color: 0xcfc6b4, map: pageTex, roughness: 0.95 });
  const fillerMat = new MeshStandardMaterial({ map: fillerSpines(TEX), bumpMap: fillerHide, bumpScale: 0.8, roughnessMap: fillerHide, roughness: 1, vertexColors: true });
  const fillLeather = [], fillPaper = [];
  const frnd = mulberry(99);

  // a book with a rounded spine on its +z face
  const bookGeo = (t, h, d) => {
    const g = new BoxGeometry(t, h, d, 6, 1, 1), P = g.attributes.position, N = g.attributes.normal, bulge = Math.min(0.02, t * 0.2);
    for (let i = 0; i < P.count; i++) {
      if (P.getZ(i) < d / 2 - 1e-4) continue;
      const k = (P.getX(i) * 2) / t;
      P.setZ(i, d / 2 - bulge * k * k);
      if (N.getZ(i) > 0.5) { const nx = (4 * bulge * k) / t, l = Math.hypot(nx, 1); N.setXYZ(i, nx / l, 0, 1 / l); }
    }
    return g;
  };
  // one face of a book as its own geometry: 0 and 1 covers, 2 and 3 top and bottom, 4 spine, 5 fore edge
  const face = (g, f) => {
    const { start, count } = g.groups[f], out = new BufferGeometry(), idx = g.index.array.slice(start, start + count);
    for (const k of ['position', 'normal', 'uv']) {
      const a = g.attributes[k], v = new Float32Array(count * a.itemSize);
      idx.forEach((j, i) => { for (let c = 0; c < a.itemSize; c++) v[i * a.itemSize + c] = a.array[j * a.itemSize + c]; });
      out.setAttribute(k, new Float32BufferAttribute(v, a.itemSize));
    }
    return out;
  };
  // unnamed books are baked into two meshes, one of leather and one of paper
  const bakeFiller = (t, h, m4) => {
    const g = bookGeo(t, h, 0.25), k = Math.floor(frnd() * FILLER_SPINES), shade = 0.6 + frnd() * 0.5;
    for (let f = 0; f < 6; f++) {
      const part = face(g, f), leatherFace = f < 2 || f === 4;
      if (leatherFace) {
        const uv = part.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setX(i, (k + (f === 4 ? 0.03 + uv.getX(i) * 0.94 : 0.4 + uv.getX(i) * 0.2)) / FILLER_SPINES);
        part.setAttribute('color', new Float32BufferAttribute(new Float32Array(uv.count * 3).fill(shade), 3));
      }
      (leatherFace ? fillLeather : fillPaper).push(part.applyMatrix4(m4));
    }
  };
  // stand books side by side from x0, each leaning a little; positive lean tips the top to the left
  const standRow = (level, specs, x0, x1, put) => {
    let foot = x0, last = null;
    for (const b of specs) {
      const tan = Math.tan(b.lean);
      if (last) { const H = Math.min(last.h, b.h), lt = Math.tan(last.lean); foot = Math.max(foot, foot + H * (tan - lt)); }
      if (foot + b.t + Math.max(0, -tan * b.h) > x1) break;
      const c = Math.cos(b.lean), n = Math.sin(b.lean);
      // centre of the tilted box whose lowest corner rests on the board
      const pos = new Vector3(foot + (b.t / 2) * c - (b.h / 2) * n, levels[level] + 0.021 + (b.h / 2) * c + (b.t / 2) * Math.abs(n), b.z);
      put(b, pos, new Euler(0, b.turn, b.lean));
      foot += b.t / c + 0.003;
      last = b;
    }
    return foot;
  };
  const m4 = new Matrix4(), one = new Vector3(1, 1, 1);
  const bakeAt = (b, pos, rot) => bakeFiller(b.t, b.h, m4.compose(pos, new Quaternion().setFromEuler(rot), one));
  const fillerSpec = (lean) => ({ h: 0.33 + frnd() * 0.2, t: 0.032 + frnd() * 0.05, lean, turn: (frnd() - 0.5) * 0.06, z: 0.005 + frnd() * 0.03 });
  // fillers slump in small groups, the way a loosely packed shelf does
  const fillerRun = (n, first) => { const out = [fillerSpec(first), fillerSpec(first)]; while (out.length < n) { const lean = frnd() < 0.45 ? 0.012 * (frnd() - 0.5) : (frnd() - 0.35) * 0.2; for (let k = 1 + Math.floor(frnd() * 4); k > 0 && out.length < n; k--) out.push(fillerSpec(lean + (frnd() - 0.5) * 0.015)); } return out; };

  // two rows of experiences in A to Z order (four each), unnamed books fill the rest;
  // the bottom row holds the project reels
  const nameplate = (text, y) => {
    const { map, surf } = plaque(text);
    const brass = new MeshStandardMaterial({ map, bumpMap: surf, bumpScale: 1.6, roughnessMap: surf, roughness: 1, metalness: 0.85, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.14 });
    const edge = new MeshStandardMaterial({ color: 0x6d5832, roughness: 0.45, metalness: 0.9 });
    const m = new Mesh(new BoxGeometry(0.5, 0.094, 0.01), [edge, edge, edge, edge, brass, edge]);
    m.position.set(0, y, SHD / 2 + 0.02);
    shelf.add(m);
  };
  nameplate('Experiences', levels[3] - 0.062);
  nameplate('Projects', levels[1] - 0.062);
  const LEAN = [0.012, 0.05, 0.044, -0.01, -0.012, 0.035, 0.04, 0.01];
  [2, 1].forEach((row, r) => {
    const mine = books.slice(r * 4, r * 4 + 4).map((b, n) => {
      const i = r * 4 + n;
      return { b, h: 0.42 + ((i * 37) % 7) * 0.016, t: 0.084 + ((i * 13) % 4) * 0.012, lean: LEAN[i], turn: ((i * 29) % 5 - 2) * 0.012, z: 0.018 + ((i * 17) % 4) * 0.007 };
    });
    const stack = r === 1 ? 0.47 : 0;           // room for a few books lying flat
    const end = standRow(row, [...mine, ...fillerRun(30, LEAN[r * 4 + 3])], -SHW / 2 + 0.035, SHW / 2 - 0.035 - stack, (it, pos, rot) => {
      if (!it.b) { bakeAt(it, pos, rot); return; }
      const skin = { bumpMap: hide, bumpScale: 0.7, roughnessMap: hide, roughness: 0.95 };
      const spine = new MeshStandardMaterial({ map: spineTex(it.b), ...skin });
      const cover = new MeshStandardMaterial({ map: coverTex(it.b), ...skin });
      const plain = new MeshStandardMaterial({ color: new Color(it.b.color).multiplyScalar(0.6), ...skin });
      const m = new Mesh(bookGeo(it.t, it.h, 0.28), [cover, plain, pageMat, pageMat, spine, pageMat]);
      m.position.copy(pos); m.rotation.copy(rot);
      m.userData = { book: it.b.id, slot: pos.clone(), rot: rot.clone(), pop: 0 };
      shelf.add(m); bookMeshes.push(m);
    });
    if (stack) {
      let y = levels[row] + 0.021;
      const x = Math.min(SHW / 2 - 0.26, end + 0.24);
      for (let k = 0; k < 4; k++) {
        const b = fillerSpec(0); b.h = 0.36 + frnd() * 0.06;
        bakeAt(b, new Vector3(x + (frnd() - 0.5) * 0.03, y + b.t / 2, b.z), new Euler(0, (frnd() - 0.5) * 0.12, Math.PI / 2, 'YXZ'));
        y += b.t + 0.001;
      }
    }
  });
  // a few on the bottom shelf, propped against the right side beside the reels
  standRow(0, Array.from({ length: 7 }, (_, i) => fillerSpec(-0.02 - 0.012 * i)), SHW / 2 - 0.4, SHW / 2 - 0.03, bakeAt);
  shelf.add(new Mesh(mergeGeometries(fillLeather), fillerMat), new Mesh(mergeGeometries(fillPaper), pageMat));

  shelf.position.copy(SHELF_AT);
  shelf.rotation.y = -1.05;        // front faces left, toward the projector
  scene.add(shelf);
  shelf.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  // the dark line where the plinth meets the floor
  {
    const c = canvasTex(256, 128, (g, w, h) => { g.filter = 'blur(13px)'; g.fillStyle = 'rgba(0,0,0,.95)'; g.fillRect(w * 0.12, h * 0.26, w * 0.76, h * 0.48); });
    const m = new Mesh(new PlaneGeometry(SHW * 1.34, SHD * 2.5), new MeshBasicMaterial({ map: c, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.006; m.renderOrder = -1;
    shelf.add(m);
  }
  shelf.updateMatrixWorld(true);
  // a warm reading light over the shelf, casting the books' shadows
  const shelfSpot = new SpotLight(0xffb876, 26, 7, 0.56, 0.9, 1.5);
  shelfSpot.position.copy(shelf.position).add(new Vector3(-1.9, 3.3, 1.5));
  shelfSpot.target.position.copy(shelf.position).setY(FLOOR + 1.05);
  shelfSpot.castShadow = true;
  shelfSpot.shadow.mapSize.set(1024, 1024);
  shelfSpot.shadow.bias = -0.0005; shelfSpot.shadow.normalBias = 0.012; shelfSpot.shadow.radius = 3;
  shelfSpot.shadow.autoUpdate = false; shelfSpot.shadow.needsUpdate = true;
  scene.add(shelfSpot, shelfSpot.target);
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
      const to = hover === m ? 1 : 0;
      if (Math.abs(to - m.userData.pop) < 0.002) return;
      m.userData.pop += (to - m.userData.pop) * (1 - Math.exp(-0.016 / 0.08));
      shelfSpot.shadow.needsUpdate = true;
      m.position.z = m.userData.slot.z + 0.12 * m.userData.pop;
    });
    if (!bookFly) return;
    shelfSpot.shadow.needsUpdate = true;
    const f = bookFly;
    const k = Math.min(1, (performance.now() - f.t0) / f.dur), e = f.back ? easeInOut(k) : 1 - Math.pow(1 - k, 3);
    f.m.position.lerpVectors(f.from.pos, f.to.pos, e);
    f.m.quaternion.slerpQuaternions(f.from.quat, f.to.quat, e);
    if (k < 1) return;
    bookFly = null;
    if (f.back) {
      shelf.attach(f.m);
      f.m.position.copy(f.m.userData.slot);
      f.m.rotation.copy(f.m.userData.rot);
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
    Object.assign(t.userData, { project: p.id, home, homeQ: null });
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
    tape.userData.tail.visible = true;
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
      f.tape.userData.tail.visible = false;      // the loose end is threaded now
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
  const stripMat = new MeshBasicMaterial({ color: 0x8a5218 });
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

  // after landing the camera drifts a few centimetres with the mouse, always looking at the
  // same place on the far wall; it holds still while something is being dragged or opened
  const mouse = { x: 0, y: 0 }, drift = { x: 0, y: 0 };
  if (!reduce) addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  const side = new Vector3(), look = new Vector3();
  function applyPose(dt) {
    const on = MathUtils.smoothstep(pShown, 0.94, 1) * (override ? 0 : 1);
    if (!drag && !flying && !bookFly) {
      const k = 1 - Math.exp(-dt / 0.45);
      drift.x += (mouse.x * on - drift.x) * k;
      drift.y += (mouse.y * on - drift.y) * k;
    }
    side.set(-cur.dir.z, 0, cur.dir.x).normalize();
    camera.position.copy(cur.pos).addScaledVector(side, drift.x * 0.16);
    camera.position.y -= drift.y * 0.07;
    look.copy(cur.pos).addScaledVector(cur.dir, 7);
    camera.lookAt(look);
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

  // Quality steps down once if frames stay slow, and never back up, so it cannot flicker.
  const QUALITY = [
    { px: 1, bloom: true, steps: small ? 6 : 9, live: true },
    { px: 0.75, bloom: true, steps: 6, live: false },
    { px: 0.55, bloom: false, steps: 4, live: false },
  ];
  // ?quality=0, 1 or 2 pins a level, for checking how each one looks
  const pinned = new URLSearchParams(location.search).get('quality');
  let quality = pinned ? MathUtils.clamp(+pinned || 0, 0, 2) : 0;
  const pace = { sum: 0, n: 0, hold: 0 };
  function setQuality(q) {
    quality = q;
    bloom.enabled = QUALITY[q].bloom;
    beam.material.defines.STEPS = QUALITY[q].steps; beam.material.needsUpdate = true;
    resize();
  }
  function watchPace(ms, now) {
    if (pinned || quality === 2 || ms > 1500) return;      // a long gap is a hidden tab, not a slow frame
    if (!pace.hold) pace.hold = now + 1500;                // let the first uploads finish
    if (now < pace.hold) return;
    pace.sum += ms; pace.n++;
    if (pace.n < 45 && (pace.sum < 2000 || pace.n < 4)) return;
    const avg = pace.sum / pace.n;
    pace.sum = pace.n = 0;
    if (avg > 21) { setQuality(quality + 1); pace.hold = now + 1000; }
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    // very large windows are drawn a little under full sharpness: 4.5 million pixels is plenty
    renderer.setPixelRatio(Math.min(PIXELS, Math.sqrt(4.5e6 / (w * h))) * QUALITY[quality].px);
    renderer.setSize(w, h, false);
    const pr = renderer.getPixelRatio();
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    bloom.setSize((w * pr) / 2, (h * pr) / 2);      // glow is soft anyway, so work at half size
    dust.material.uniforms.uPx.value = (h * pr) / 2 / Math.tan(MathUtils.degToRad(camera.fov / 2));
    camera.aspect = w / h;
    camera.fov = w < h ? 68 : 55;
    camera.updateProjectionMatrix();
    readScroll();
  }
  addEventListener('resize', resize);
  setQuality(quality);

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
    mesh.material.transparent = true;       // drawn after the beam, so no haze over it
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
    mesh.material.color.setHex(BASE).lerp(new Color(0xffffff), flying.back ? 1 - e : e);
    if (t === 1) {
      const f = flying; flying = null;
      if (f.back) { mesh.renderOrder = 0; mesh.material.depthTest = true; mesh.material.transparent = false; mesh.material.color.setHex(BASE); }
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
  let last = performance.now(), beat = 0;
  const tmp = { pos: new Vector3(), dir: new Vector3(), roll: 0, fov: 55 };
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    const before = last;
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
      applyPose(dt);
      overlays(pShown);
      // recordings speed up with the fall
      const s = 0.02 + speed * 1.6;
      darkTextures.forEach((t, k) => { t.offset.y = (t.offset.y + dt * s * (0.8 + k * 0.15)) % 1; });
      // projector: reels turn faster as you fall, LEDs blink
      const spin = 1.4 + speed * 40 + (loaded ? 2 : 0);
      proj.reels.forEach((r) => { r.rotation.x -= dt * spin; });
      beat++;
      const tt = now / 1000;
      proj.leds[0].material.color.setHex(Math.sin(tt * 3.1) > 0 ? 0xff3b30 : 0x3a0b08);
      proj.leds[1].material.color.setHex(loaded ? 0xf2a33a : (Math.sin(tt * 0.9) > 0 ? 0xf2a33a : 0x3a2608));
      proj.leds[2].material.color.setHex(loaded ? 0x34d058 : 0x0b2a12);
      proj.leds.forEach((m) => m.material.color.multiplyScalar(4));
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
      const turned = aimProjector(proj, beamNow, dt);
      beam.set(_from, beamNow.corners, 1.2 - 0.15 * focus);
      beam.uniforms.uSoft.value[1] = 0.36 - 0.21 * focus;      // broad light feathers out, a slide gets a clean edge
      // the lamp breathes with the shutter: small and quick, so it is felt more than seen
      const lamp = flick > 0 ? 0.35 + Math.random() * 0.4
        : reduce ? 1 : 1 - 0.035 * (0.5 + 0.5 * Math.sin(proj.reels[0].rotation.x * 5)) - 0.03 * (0.5 + 0.5 * Math.sin(tt * 23.1) * Math.sin(tt * 7.7));
      // a narrow beam is a brighter one: aimed at a single slide the light visibly reaches it
      focus += ((aimAt ? 1 : 0) - focus) * kk;
      beam.uniforms.uPower.value = BEAM * lamp * (1 + 0.7 * focus);
      beam.uniforms.uFalloff.value = 3.4 - 0.9 * focus;
      bounce.intensity = BOUNCE * lamp;
      floorU.uGlow.value = lamp;
      halo.position.copy(_from); halo.material.opacity = 1; halo.scale.setScalar(0.62 * (0.94 + 0.06 * lamp));
      beam.uniforms.uTime.value = moonbeam.uniforms.uTime.value = tt % 10000;
      // shadows are redrawn only when something that casts them has moved
      const moving = tapeFly || drag || flick > 0 || tapes.some((t) => t.userData.fly);
      if (moving) shelfSpot.shadow.needsUpdate = true;
      if (moving || turned || (QUALITY[quality].live && pShown > 0.6 && beat % 2 === 0)) spot.shadow.needsUpdate = true;
      front.forEach((m) => {
        if (flying?.mesh === m) return;
        // the hovered screen comes forward off the wall
        m.pop += ((aimAt === m ? 1 : 0) - m.pop) * (1 - Math.exp(-dt / 0.1));
        // grow in place and lift just off the wall, never move up or down
        m.position.set(m.base.x * (1 - 0.012 * m.pop), m.base.y, m.base.z * (1 - 0.012 * m.pop));
        m.scale.setScalar(1 + 0.16 * m.pop);
        const hi = !aimAt || aimAt === m;
        m.material.color.setHex(flick > 0 ? DIM : hi ? BASE : DIM);
        if (hi && m.userData.src) m.material.color.lerp(HOT, m.pop);     // the chosen slide glows
      });
      stepTapes(now);
      stepBook(now);
      stepFlying(now);
      grade.uniforms.uTime.value = (now % 10000) / 1000;
      composer.render();
      watchPace(now - before, now);
    }
    requestAnimationFrame(frame);
  }

  // coming back from the art hallway: land at the bottom, by the door
  if (location.hash === '#fall-end') {
    history.replaceState(null, '', location.pathname);
    pTarget = 1; pShown = 1;
    document.documentElement.classList.add('falling');
  }
  // build every shader before the first frame, so nothing stalls halfway down the fall
  renderer.setRenderTarget(composer.readBuffer);
  loads.push(renderer.compileAsync(scene, camera).catch(() => {}));
  renderer.setRenderTarget(null);
  Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 4000))]).then(() => {
    readScroll();
    requestAnimationFrame((t) => { last = t; frame(t); stage.classList.add('ready'); });
  });
}

// ---------- helpers ----------
function spineTex(b) {
  const W = 128, H = 512;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const draw = () => {
    const rnd = mulberry(b.title.length * 97 + b.title.charCodeAt(0));
    g.fillStyle = b.color; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(22,15,9,.44)'; g.fillRect(0, 0, W, H);           // aged down from the flat colour
    for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${rnd() < 0.55 ? '0,0,0' : '240,220,185'},${rnd() * 0.07})`; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 2 + rnd() * 16); }
    // rounded spine: light down the middle, dark where it turns into the joint
    const l = g.createLinearGradient(0, 0, W, 0);
    l.addColorStop(0, 'rgba(0,0,0,.6)'); l.addColorStop(0.16, 'rgba(0,0,0,.12)'); l.addColorStop(0.42, 'rgba(255,238,210,.14)'); l.addColorStop(0.8, 'rgba(0,0,0,.12)'); l.addColorStop(1, 'rgba(0,0,0,.6)');
    g.fillStyle = l; g.fillRect(0, 0, W, H);
    for (const y of [34, 58, 446, 470]) {
      g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, y + 4, W, 4);
      g.fillStyle = 'rgba(201,170,108,.75)'; g.fillRect(4, y, W - 8, 2.5);
    }
    g.save(); g.translate(W * 0.62, 434); g.rotate(-Math.PI / 2);
    g.font = '700 42px "Big Shoulders", "Arial Narrow", sans-serif'; g.letterSpacing = '1px';
    let t = b.title.toUpperCase();
    while (g.measureText(t).width > 360 && t.length > 4) t = t.slice(0, -2);
    if (t !== b.title.toUpperCase()) t = t.trim() + '…';
    g.fillStyle = 'rgba(0,0,0,.55)'; g.fillText(t, 1.5, 2);
    g.fillStyle = '#ecdcb8'; g.fillText(t, 0, 0);
    g.restore();
    g.fillStyle = '#d3b980'; g.font = '500 23px "Plex", sans-serif'; g.textAlign = 'center';
    g.fillText(b.year, W / 2, 498); g.textAlign = 'left';
    // rubbed head and tail
    const e = g.createLinearGradient(0, 0, 0, H);
    e.addColorStop(0, 'rgba(220,196,150,.3)'); e.addColorStop(0.025, 'rgba(0,0,0,0)'); e.addColorStop(0.97, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,.55)');
    g.fillStyle = e; g.fillRect(0, 0, W, H);
  };
  draw();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  document.fonts?.ready.then(() => { draw(); t.needsUpdate = true; });
  return t;
}
function coverTex(b) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 400;
  const g = c.getContext('2d');
  const draw = () => {
    g.fillStyle = b.color; g.fillRect(0, 0, 512, 400);
    g.fillStyle = 'rgba(22,15,9,.36)'; g.fillRect(0, 0, 512, 400);
    const v = g.createRadialGradient(256, 180, 60, 256, 200, 340);
    v.addColorStop(0, 'rgba(255,238,210,.12)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)');
    g.fillStyle = v; g.fillRect(0, 0, 512, 400);
    g.strokeStyle = 'rgba(201,170,108,.7)'; g.lineWidth = 3; g.strokeRect(24, 24, 464, 352);
    g.lineWidth = 1; g.strokeRect(32, 32, 448, 336);
    g.fillStyle = '#ecdcb8'; g.font = '800 44px "Big Shoulders", "Arial Narrow", sans-serif';
    const words = b.title.toUpperCase().split(' ');
    let line = '', y = 120;
    for (const w of words) {
      if (g.measureText(line + w).width > 400) { g.fillText(line.trim(), 56, y); y += 48; line = ''; }
      line += w + ' ';
    }
    g.fillText(line.trim(), 56, y);
    g.fillStyle = '#d3b980'; g.font = '500 24px "Plex", sans-serif'; g.fillText(b.year, 56, 338);
  };
  draw();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  // the cover image is a certificate when one is given
  if (b.cover) new TextureLoader().load(b.cover, (img) => { t.image = img.image; t.needsUpdate = true; });
  document.fonts?.ready.then(() => { if (!b.cover) { draw(); t.needsUpdate = true; } });
  return t;
}

// The room as polished metal sees it: a warm lit wall in front, a cold door on the left,
// one soft lamp overhead, and darkness everywhere else.
function roomReflections(renderer) {
  const s = new Scene();
  s.background = new Color(0x04060a);
  const panel = (w, h, color, power, a, y, r = 6) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power) }));
    m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.lookAt(0, y * 0.4, 0); s.add(m);
  };
  const front = -Math.PI / 2 - 0.4;
  for (const [da, y] of [[-0.42, 0.7], [0, 0.7], [0.42, 0.7], [-0.42, 2.3], [0, 2.3], [0.42, 2.3]]) panel(2, 1.1, 0xffd9a6, 3.2, front + da, y);
  panel(1.4, 2.6, 0x58a6c4, 3, (212 * Math.PI) / 180, 0.4);
  panel(3, 1.2, 0xffb26a, 1.5, Math.PI * 0.62, 5, 4);
  panel(7, 0.7, 0x3a5876, 0.9, Math.PI * 0.95, 2.2);
  const floor = new Mesh(new CircleGeometry(6, 24), new MeshBasicMaterial({ color: 0x1c130b }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.2; s.add(floor);
  const pm = new PMREMGenerator(renderer);
  const t = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return t;
}

// bake every mesh under `root` into one mesh per material, leaving `keep` and what is under it alone
function bake(root, keep = new Set()) {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), byMat = new Map(), old = [];
  (function walk(o) {
    if (keep.has(o)) return;
    if (o.isMesh) {
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      g.applyMatrix4(new Matrix4().multiplyMatrices(inv, o.matrixWorld));
      if (!byMat.has(o.material)) byMat.set(o.material, []);
      byMat.get(o.material).push(g); old.push(o);
    }
    o.children.forEach(walk);
  })(root);
  old.forEach((o) => { o.removeFromParent(); o.geometry.dispose(); });
  byMat.forEach((list, mat) => root.add(new Mesh(mergeGeometries(list), mat)));
}

function buildProjector(base, texSize, env) {
  const group = new Object3D();
  // a 16 mm projector in brushed, scratched dark steel with worn bare-metal trim
  const st = steel(texSize);
  const worn = (o) => new MeshStandardMaterial({ map: st.map, bumpMap: st.surf, roughnessMap: st.surf, bumpScale: 0.3, envMap: env, envMapIntensity: 1.5, ...o });
  const body = worn({ color: 0x59636c, roughness: 0.85, metalness: 0.9 });
  const cover = worn({ color: 0x4a545d, roughness: 0.75, metalness: 0.85 });
  const dark = worn({ color: 0x1d2023, roughness: 0.95, metalness: 0.65 });
  const rubber = new MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.92, metalness: 0 });
  const chrome = worn({ color: 0x8f9499, roughness: 0.62, metalness: 1, bumpScale: 0.2 });
  const plates = worn({ color: 0x7b828a, roughness: 0.7, metalness: 0.95 });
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
  const plate = add(head, new PlaneGeometry(0.16, 0.045), new MeshStandardMaterial({ map: badgeTex(), color: 0xb8a98a, roughness: 0.42, metalness: 0.8 }), -bodyW / 2 - 0.003, bodyH * 0.18, -0.08);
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
  const glass = add(head, new CircleGeometry(0.05, 32), new MeshBasicMaterial({ color: new Color(0xffe2b4).multiplyScalar(4) }), 0, lensH, bodyD / 2 + 0.264);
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
    for (const x of [0.02, -0.02]) { const d = add(reel, plateGeo, plates, x, 0, 0); d.rotation.y = Math.PI / 2; }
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
    return add(head, new SphereGeometry(0.013, 16, 10), new MeshBasicMaterial({ color: c }), -0.09 + i * 0.05, 0.215, backZ - 0.008);
  });
  const levels = [];
  for (let i = 0; i < 7; i++) {
    const on = i < 4 ? 0x34d058 : i < 6 ? 0xf2a33a : 0xff3b30;
    const m = add(head, new BoxGeometry(0.026, 0.014, 0.006), new MeshBasicMaterial({ color: on }), -0.105 + i * 0.035, 0.13, backZ - 0.008);
    m.userData.on = on;
    levels.push(m);
  }
  // the projector is some 150 small parts; bake them so it draws in a handful of calls
  reels.forEach((r) => bake(r));
  bake(head, new Set([...reels, ...leds, ...levels, glass, glow]));
  bake(group, new Set([head]));
  group.traverse((o) => { if (o.isMesh && o !== glass && o !== glow) { o.castShadow = true; o.receiveShadow = true; } });

  group.position.copy(base);
  group.scale.setScalar(1.15);

  // contact shadow: three dark points under the feet and a wide, faint one under the body
  const P = 1.7, spots = [[0.5, 0.5, 0.46, 0.5]];
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; spots.push([0.5 + (Math.cos(a) * 0.4) / P, 0.5 + (Math.sin(a) * 0.4) / P, 0.075, 0.95], [0.5 + (Math.cos(a) * 0.4) / P, 0.5 + (Math.sin(a) * 0.4) / P, 0.03, 0.9]); }
  const under = new Mesh(new PlaneGeometry(P, P), new MeshBasicMaterial({ map: contact(spots), transparent: true, depthWrite: false }));
  under.rotation.x = -Math.PI / 2; under.position.y = 0.005; under.renderOrder = -1;
  group.add(under);
  const lensY = (plateY + 0.015 + bodyH * 0.55) * 1.15;
  return { group, head, glass, reels, leds, levels, lensY };
}

const _from = new Vector3(), _ctr = new Vector3();
// aim.corners: four world points (going round the rectangle) that the light should fill
function aimProjector(proj, aim, dt) {
  const { group, head, glass, lensY } = proj;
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
  // tells the caller whether the shadow needs redrawing
  return Math.abs(dy) > 0.002 || Math.abs(pitch - head.rotation.x) > 0.002;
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
  const plate = new MeshStandardMaterial({ color: 0x3a3e43, roughness: 0.42, metalness: 0.85 });
  const film = new MeshStandardMaterial({ color: 0x2b1d12, roughness: 0.38, metalness: 0.1 });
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
  const label = new Mesh(new CircleGeometry(r * 0.98, 40), new MeshStandardMaterial({ map: tx, roughness: 0.5, metalness: 0.15, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.16 }));
  label.position.z = 0.0455; t.add(label);
  const back = label.clone(); back.rotation.y = Math.PI; back.position.z = -0.0455; t.add(back);
  // a strip of film trailing off the reel
  const tail = new Mesh(new BoxGeometry(0.06, 0.004, 0.26), film);
  tail.position.set(0, -r * 0.82, 0.0); tail.rotation.y = Math.PI / 2; tail.position.x = 0.12; t.add(tail);
  t.userData.tail = tail;
  return t;
}


function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
// falls slowly at first, fastest in the middle, slows for the landing
function easeInOutFall(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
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
