// The well: a shaft lined with screens that the visitor falls down while the
// page scrolls. Lit screens carry real project slides; the rest are dark
// monitors whose faint content scrolls faster the faster you fall. At the
// bottom a film projector throws slides onto the wall and a door on the left leads to the
// art hallway.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, FogExp2, Mesh, InstancedMesh,
  PlaneGeometry, BoxGeometry, CylinderGeometry, CircleGeometry, SphereGeometry, TorusGeometry, LatheGeometry,
  TubeGeometry, ExtrudeGeometry, BufferGeometry, MeshBasicMaterial, MeshStandardMaterial,
  SpriteMaterial, Sprite, CanvasTexture, TextureLoader, SRGBColorSpace, Object3D, Vector2, Vector3, Euler,
  Quaternion, Matrix4, Raycaster, HemisphereLight, SpotLight, PointLight, Float32BufferAttribute,
  AdditiveBlending, CatmullRomCurve3, Shape, Path, ACESFilmicToneMapping, PCFShadowMap, PMREMGenerator,
  BackSide, DoubleSide, MathUtils, RepeatWrapping, Plane, ShaderChunk, Texture, Box3,
} from 'three';
import { doorCase, doorwayMat } from './doorway.js';
import { RoundedBoxGeometry } from 'three-addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';
import { makeFinish, preparesAlone, screenMat } from './post.js';
import { behind, gather, indexed, stillShadows } from './lean.js';
import { repeated } from './plain.js';
import { makeShaft, makeDust, ADD_LIGHT } from './shaft.js';
import { mulberry, canvasTex, plaster, concrete, wood as woodTex, steel, leather, paperEdge, hazeNoise, plaque, fillerSpines, FILLER_SPINES, contact } from './textures.js';
import { makeCat, makeCrates, makeGlobe, makeHat, makePalm, makeRug, makeShip } from './props.js';
import { makeBookend, makeCable, makeCans, makeConduit, makeLamp, makeMap, makePolaroids, makeRolls, makeSocket, makeStool } from './clutter.js';
import './boot.js';
import { artworks, projects, books } from './data.js';
import { visitors } from './visitors.js';
import { SMALL } from './small.js';
import { makeClock } from './clock.js';
import { keepsakesAhead, openBook, readyLibrary } from './book.js';
import { openProject } from './viewer.js';
import { ask, behindStill, FADE, fetchAhead, glimpse, go, isBuilding, isCovered, prepare, seamless, sideways, takeNote, turnFirst, whileCalm } from './turn.js';
import { makeGait } from './gait.js';
import { makeQuay } from './quay.js';

const TAPE_R = 0.185;           // radius of a project's film reel
const MAX_REELS = 12;           // reels the shelf can hold; later projects open from their button

// ---------- plain project list (works with or without the 3D well) ----------
const list = document.getElementById('project-list');
for (const p of projects) {
  const el = document.createElement('article');
  el.className = 'project';
  el.innerHTML = `
    <button class="project-media" type="button"><img loading="lazy"></button>
    <div>
      <h3></h3>
      <p class="module"></p>
      <p></p>
      <p class="project-result"></p>
      <button class="btn btn-line" type="button"></button>
    </div>`;
  const n = p.slides.length, slides = n === 1 ? 'slide' : `${n} slides`;
  const [title, module, summary, result] = el.querySelectorAll('h3, p');
  title.textContent = p.name; module.textContent = p.module; summary.textContent = p.summary;
  result.textContent = p.result || ''; result.hidden = !p.result;
  Object.assign(el.querySelector('img'), { src: p.slides[0].src, alt: p.slides[0].alt || p.slides[0].caption });
  el.querySelector('.project-media').setAttribute('aria-label', `Open the ${slides} of ${p.name}`);
  el.querySelector('.btn').textContent = `See the ${slides}`;
  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => openProject(p.id)));
  list.appendChild(el);
}

const nav = document.querySelector('.nav');
const fall = document.getElementById('fall');
function navState() {
  const root = document.documentElement.classList;
  if (root.contains('is3d')) { nav.classList.add('solid'); return; }
  const end = fall.offsetTop + fall.offsetHeight - innerHeight;
  nav.classList.toggle('solid', document.documentElement.classList.contains('no3d') ? scrollY > 40 : scrollY > end - 10);
}
addEventListener('scroll', navState, { passive: true });
navState();

const stage = document.querySelector('.stage');

if (!document.documentElement.classList.contains('no3d')) startWell();

function startWell() {
  // ---------- constants ----------
  const R = 6.5;                 // shaft radius
  const FLOOR = -54;             // floor height
  const SW = 1.9, SH = 1.07;     // screen size, 16:9
  const PER_RING = 16;
  const RING_GAP = 1.55;
  const EYE = 1.72;
  const MAX_LINING = 24;         // different slides shown on the way down
  const DOOR_ANGLE = MathUtils.degToRad(212);
  const FRONT_A = -Math.PI / 2 - 0.4;   // centre of the screens the projector plays on, a little left

  const canvas = document.getElementById('well');
  // the room is smoothed in the finish's own multisampled target; the screen itself only ever gets
  // one flat picture, so smoothing it again, or a depth of its own, would cost memory and time for nothing
  const renderer = new WebGLRenderer({ canvas, antialias: false, depth: false, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;       // asking after each one makes the page wait for it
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

  // deep, cool ambient fill; the warm and cold lights below do the modelling
  scene.add(new HemisphereLight(0x3d5075, 0x1a120b, 0.85));

  // ---------- shaft ----------
  // the ground outside lies just above the last ring of screens
  const DECK = FLOOR + 1.62 + RING_GAP * 31.5, HOLE = 2.9;
  const shaftH = DECK - FLOOR + 0.5;
  const plasterTex = plaster(TEX);
  plasterTex.map.repeat.set(12, shaftH * 0.288); plasterTex.surf.repeat.set(12, shaftH * 0.288);
  const wall = new Mesh(
    new CylinderGeometry(R + 0.06, R + 0.06, shaftH, 96, 1, true),
    new MeshStandardMaterial({ color: 0x7d838e, map: plasterTex.map, bumpMap: plasterTex.surf, bumpScale: 1.5, roughnessMap: plasterTex.surf, roughness: 1, side: BackSide }),
  );
  wall.position.y = FLOOR + shaftH / 2 - 0.5;
  wall.receiveShadow = true;
  scene.add(behind(wall, 'wall'));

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
  floorMat.customised = true;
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
  scene.add(behind(floor, 'floor'));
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
  // Cool moonlight against the warm room. This flat picture is only for the floor's reflection;
  // the doorway itself is drawn with real depth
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
  const doorway = new Mesh(new PlaneGeometry(doorW, doorH), doorwayMat(doorW, doorH, { base: 0x1b4a68, glow: 0x7cc6d8, lamp: 0xffb066, views: 7 }));
  doorway.position.y = doorH / 2;
  door.add(doorway);
  const jambMat = new MeshStandardMaterial({ color: 0x23272c, roughness: 0.55, metalness: 0.5 });
  doorCase(door, doorW, doorH, jambMat);
  // a brass sign over the door, the same make as the plaques on the shelf
  const sign = new Object3D();
  {
    const { map, surf } = plaque('Art gallery');
    const face = new MeshStandardMaterial({ map, bumpMap: surf, bumpScale: 1.6, roughnessMap: surf, roughness: 1, metalnessMap: surf, metalness: 0.7, emissive: 0xffd9a0, emissiveMap: map, emissiveIntensity: 0.55 });
    const brass = new MeshStandardMaterial({ color: 0x8a7040, roughness: 0.45, metalness: 0.9 });
    const board = gather(new Mesh(new BoxGeometry(1.36, 0.255, 0.035), [brass, brass, brass, brass, face, brass]));
    sign.add(board);
    // a hooded lamp above it, on two short arms
    const hood = new Mesh(new CylinderGeometry(0.035, 0.035, 0.8, 20, 1, false, Math.PI, Math.PI), jambMat); hood.rotation.z = Math.PI / 2; hood.position.set(0, 0.2, 0.14); sign.add(hood);
    const bulb = new Mesh(new BoxGeometry(0.72, 0.012, 0.03), new MeshBasicMaterial({ color: new Color(1.1, 0.72, 0.38) })); bulb.position.set(0, 0.186, 0.14); sign.add(bulb);
    for (const x of [-0.28, 0.28]) { const arm = new Mesh(new BoxGeometry(0.014, 0.014, 0.15), jambMat); arm.position.set(x, 0.2, 0.07); sign.add(arm); }
    sign.position.set(0, doorH + 0.43, 0.09);
    door.add(sign);
  }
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
  // with a lot of work, a fair mix of it lines the shaft; every slide is a picture to load and keep
  const lining = allSlides.length > MAX_LINING ? mixed.slice(0, MAX_LINING) : allSlides;
  for (let copy = 0; copy < 2; copy++) {
    lining.forEach((sl) => {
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

  // The top ring would stand above the ground, so it goes. A slide hangs on the far side of the
  // shaft, where it shows through its mouth from the quay and stays clear of the words
  for (let i = slots.length; i--;) if (slots[i].ring === ringCount - 1) { lit.delete(slots[i]); slots.splice(i, 1); }
  [[2, 5.5]].forEach(([r, s]) => {
    const slot = slots.find((o) => o.ring === ringCount - r && Math.abs(o.a - (s / PER_RING) * Math.PI * 2) < 0.21 && !lit.has(o));
    // not a slide that already hangs in sight
    const near = [...lit].filter(([o]) => o.ring > ringCount - 7).map(([, v]) => v.src);
    const sl = lining.find((v) => !near.includes(v.src)) || lining[0];
    if (slot && sl) lit.set(slot, sl);
  });

  const dummy = new Object3D();
  const place = (o, slot, inset = 0) => {
    const rr = R - inset;
    o.position.set(Math.cos(slot.a) * rr, slot.y, Math.sin(slot.a) * rr);
    o.lookAt(0, slot.y, 0);
  };

  // bezels behind every slot (one draw call)
  const bezels = new Mesh(repeated(new BoxGeometry(SW + 0.1, SH + 0.1, 0.06), slots.map((s) => { place(dummy, s, 0.03); dummy.updateMatrix(); return dummy.matrix.clone(); })),
    new MeshStandardMaterial({ color: 0x0b0d10, roughness: 0.42, metalness: 0.4 }));
  scene.add(behind(bezels, 'bezel'));

  // dark monitors: faint page wireframes that scroll, four variants
  const darkTextures = [];
  const darkGroups = [[], [], [], []];
  // three screens over the front wall tell the date, the day and the time in Singapore
  const off = (s) => Math.atan2(Math.sin(s.a + Math.PI / 2), Math.cos(s.a + Math.PI / 2));     // from straight ahead
  const clockSlots = slots.filter((s) => s.ring === 2).sort((a, b) => Math.abs(off(a)) - Math.abs(off(b))).slice(0, 3).sort((a, b) => off(a) - off(b));
  slots.forEach((s) => { if (!lit.has(s) && s.ring >= 2) { const k = Math.floor(rnd() * 4); if (!clockSlots.includes(s)) darkGroups[k].push(s); } });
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
  // Someone who starts at the top waits only for the slides nearest the opening view. The others
  // are asked for once that view is up, so they do not hold it back on a slow connection.
  const atTop = location.hash !== '#fall-end' && !takeNote('land');
  // In a browser that cannot prepare shaders behind the scenes (see `preparesAlone`) both rooms are made
  // ready behind the still picture of the opening. It takes a moment longer to come alive, and then nothing stops it.
  const upFront = atTop && preparesAlone(renderer);
  if (upFront) behindStill(true);
  // Then the screens the projector plays on, then the rest. All come as small copies first, about an
  // eighth of the size, and are swapped for the full slides once every screen has something to show.
  const NEAR = 5, waiting = new Map(), full = new Map();
  let slidesIn = null;
  const slidesFirst = atTop && !upFront ? new Promise((r) => { slidesIn = r; }) : null;
  const loads = [];
  const screenGeo = new PlaneGeometry(SW, SH);
  const litMeshes = [];
  for (const [slot, sl] of [...lit].sort(([a], [b]) => b.y - a.y)) {
    if (!texCache.has(sl.src)) {
      const t = new Texture();
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const first = atTop && texCache.size < NEAR;
      const fetchPic = (src) => {
        const img = new Image(); if (first) img.fetchPriority = 'high'; img.src = src;
        return img.decode().then(() => { t.dispose(); t.image = img; t.needsUpdate = true; paintStrip(); renderer.initTexture(t); }, () => {});
      };
      const small = atTop && SMALL.has(sl.src) ? sl.src.replace('img/', 'img/small/') : null;
      if (small) full.set(sl.src, () => fetchPic(sl.src));
      const get = () => fetchPic(small || sl.src);
      if (atTop && texCache.size >= NEAR) waiting.set(sl.src, get); else loads.push(get());
      texCache.set(sl.src, t);
    }
    const m = new Mesh(screenGeo, screenMat(texCache.get(sl.src), BASE));
    place(m, slot, 0.065);
    m.userData = sl;
    scene.add(m);
    litMeshes.push(m);
  }

  async function otherSlides() {
    const take = (from, list) => Promise.all(list.map((src) => { const get = from.get(src); from.delete(src); return get?.(); }));
    const onWall = mixed.slice(0, 6).map((s) => s.src);
    await take(waiting, onWall);
    await take(waiting, [...waiting.keys()]);
    await take(full, onWall);
    slidesIn?.();                          // now the cat may come
    for (const src of [...full.keys()]) await take(full, [src]);
  }

  const clock = makeClock();
  clockSlots.forEach((slot, i) => {
    const m = new Mesh(screenGeo, screenMat(clock.textures[i]));
    place(m, slot, 0.065);
    scene.add(m);
  });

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
  // at rest the beam covers every lit screen: the smallest rectangle, seen from the lens,
  // that holds all of their corners
  const broad = { corners: [0, 1, 2, 3].map(() => new Vector3()), glow: new Vector3() };
  function coverLit() {
    const pts = [];
    front.forEach((m) => {
      if (!m.userData.src) return;
      const n = new Vector3(m.base.x, 0, m.base.z).normalize(), side = new Vector3(-n.z, 0, n.x);
      for (const u of [-1, 1]) for (const v of [-1, 1]) pts.push(m.base.clone().addScaledVector(side, u * SW * 0.54).add(new Vector3(0, v * SH * 0.56, 0)));
    });
    if (!pts.length) return;
    const lens = PJ.clone().setY(FLOOR + 1.4);
    const axis = pts.reduce((s, p) => s.add(p.clone().sub(lens).normalize()), new Vector3()).normalize();
    const right = new Vector3().crossVectors(axis, new Vector3(0, 1, 0)).normalize(), up = new Vector3().crossVectors(right, axis);
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9, depth = 0;
    pts.forEach((p) => {
      const d = p.clone().sub(lens), z = d.dot(axis), x = d.dot(right) / z, y = d.dot(up) / z;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); depth = Math.max(depth, z);
    });
    [[x0, y1], [x1, y1], [x1, y0], [x0, y0]].forEach(([x, y], i) =>
      broad.corners[i].copy(lens).addScaledVector(axis, depth).addScaledVector(right, x * depth).addScaledVector(up, y * depth));
    const mid = pts.reduce((s, p) => s.add(p), new Vector3()).divideScalar(pts.length);
    broad.glow.set(mid.x, 0, mid.z).setLength(R - 2.1).setY(mid.y);
  }
  function showOnFront(list) {
    // only the six screens between the door and the shelf light up; the viewer has every slide
    front.forEach((m, i) => {
      const sl = i < 6 ? list[i] : null;
      m.material.map = sl ? getTex(sl.src) : darkTextures[i % 4];
      m.userData = sl || {};
    });
    coverLit();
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
  const keyShadow = stillShadows(renderer, spot, scene, proj.group, proj.head, proj.reels);
  const beamNow = { corners: broad.corners.map((c) => c.clone()) };
  const hoverCorners = [0, 1, 2, 3].map(() => new Vector3());
  const HC = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  let flick = 0, focus = 0;
  // a small fill so the back panel reads from where the visitor stands
  const fill = new PointLight(0xe6e4e0, 2.4, 2.8, 1.6);
  fill.position.copy(PJ).add(new Vector3(0.7, 1.5, 1.3));
  scene.add(fill);
  // the lit wall throws warm light back into the room
  const BOUNCE = 14;
  const bounce = new PointLight(0xffbf80, BOUNCE, 8.5, 1.6);
  bounce.position.copy(broad.glow);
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
    shelf.add(behind(new Mesh(mergeGeometries(parts), wood), 'shelf'));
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

  // two rows of experiences in A to Z order, split evenly, unnamed books fill the rest;
  // the bottom row holds the project reels
  const nameplate = (text, y) => {
    const { map, surf } = plaque(text);
    const brass = new MeshStandardMaterial({ map, bumpMap: surf, bumpScale: 1.6, roughnessMap: surf, roughness: 1, metalnessMap: surf, metalness: 0.7, emissive: 0xffe2b0, emissiveMap: map, emissiveIntensity: 0.34 });
    const edge = new MeshStandardMaterial({ color: 0x6d5832, roughness: 0.45, metalness: 0.9 });
    const m = gather(new Mesh(new BoxGeometry(0.5, 0.094, 0.01), [edge, edge, edge, edge, brass, edge]));
    m.position.set(0, y, SHD / 2 + 0.02);
    shelf.add(m);
  };
  nameplate('Experiences', levels[3] - 0.062);
  nameplate('Projects', levels[1] - 0.062);
  const LEAN = [0.012, 0.05, 0.044, -0.01, -0.012, 0.035, 0.04, 0.01];
  const clutter = [];             // [thing, x, y, z] on the shelf, put in place further down
  let pile = null;                // the top of the flat stack, when there is one
  const PER_ROW = Math.ceil(books.length / 2);
  const ROW_W = SHW - 0.07;
  [2, 1].forEach((row, r) => {
    const mine = books.slice(r * PER_ROW, (r + 1) * PER_ROW).map((b, n) => {
      const i = r * PER_ROW + n;
      return { b, h: 0.42 + ((i * 37) % 7) * 0.016, t: 0.084 + ((i * 13) % 4) * 0.012, lean: LEAN[i % LEAN.length], turn: ((i * 29) % 5 - 2) * 0.012, z: 0.018 + ((i * 17) % 4) * 0.007 };
    });
    // as books are added the shelf makes room: first the pile lying flat goes, then books get slimmer
    const need = mine.reduce((s, b) => s + b.t + 0.012, 0);
    const stack = r === 1 && need < ROW_W - 0.54 ? 0.54 : 0;
    const lampRoom = r === 0 && need < ROW_W - 0.36 ? 0.36 : 0;
    if (need > ROW_W - 0.06) {
      const k = (ROW_W - 0.06 - mine.length * 0.005) / mine.reduce((s, b) => s + b.t, 0);
      mine.forEach((b) => { b.t *= k; b.lean = 0.012; });
    }
    const end = standRow(row, [...mine, ...fillerRun(30, mine.at(-1)?.lean ?? 0.02)], -SHW / 2 + 0.035, SHW / 2 - 0.035 - stack - lampRoom, (it, pos, rot) => {
      if (!it.b) { bakeAt(it, pos, rot); return; }
      const skin = { bumpMap: hide, bumpScale: 0.7, roughnessMap: hide, roughness: 0.95 };
      const spine = new MeshStandardMaterial({ map: spineTex(it.b), ...skin });
      const cover = new MeshStandardMaterial({ map: coverTex(it.b), ...skin });
      const plain = new MeshStandardMaterial({ color: new Color(it.b.color).multiplyScalar(0.6), ...skin });
      const m = gather(new Mesh(bookGeo(it.t, it.h, 0.28), [cover, plain, pageMat, pageMat, spine, pageMat]));
      m.position.copy(pos); m.rotation.copy(rot);
      m.userData = { book: it.b.id, slot: pos.clone(), rot: rot.clone(), pop: 0 };
      shelf.add(m); bookMeshes.push(m);
    });
    if (lampRoom) clutter.push([makeBookend(), end + 0.01, levels[row] + 0.021, 0.03], [makeLamp(), Math.max(end + 0.17, SHW / 2 - 0.2), levels[row] + 0.021, 0.02]);
    if (stack) {
      clutter.push([makeBookend(), end + 0.01, levels[row] + 0.021, 0.0]);
      let y = levels[row] + 0.021;
      const x = Math.min(SHW / 2 - 0.25, end + 0.3);
      for (let k = 0; k < 4; k++) {
        const b = fillerSpec(0); b.h = 0.36 + frnd() * 0.06;
        bakeAt(b, new Vector3(x + (frnd() - 0.5) * 0.03, y + b.t / 2, b.z), new Euler(0, (frnd() - 0.5) * 0.12, Math.PI / 2, 'YXZ'));
        y += b.t + 0.001;
      }
      pile = { x, y };
    }
  });
  // a few on the bottom shelf, propped against the right side beside the reels
  const onShelf = projects.slice(0, MAX_REELS);
  if (onShelf.length <= 3) standRow(0, Array.from({ length: 7 }, (_, i) => fillerSpec(-0.02 - 0.012 * i)), SHW / 2 - 0.4, SHW / 2 - 0.03, bakeAt);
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
  const shelfLight = shelfSpot.intensity;
  shelfSpot.castShadow = true;
  shelfSpot.shadow.mapSize.set(1024, 1024);
  shelfSpot.shadow.bias = -0.0005; shelfSpot.shadow.normalBias = 0.012; shelfSpot.shadow.radius = 3;
  shelfSpot.shadow.autoUpdate = false; shelfSpot.shadow.needsUpdate = true;
  scene.add(shelfSpot, shelfSpot.target);

  // ---------- signs of life: the cat, and things brought back from the trips in the books ----------
  const toys = [];                // a hidden box round each thing that answers a click
  const toy = (parent, size, at, act) => {
    const m = new Mesh(new BoxGeometry(...size)); m.position.set(...at); m.visible = false;
    m.userData.toy = act; parent.add(m); toys.push(m);
  };
  const setDown = (o, x, z, turn, scale = 1, shade = 0, strength = 0.8) => {
    o.position.set(x, FLOOR, z); o.rotation.y = turn; o.scale.setScalar(scale); scene.add(o);
    if (!shade) return;
    const m = new Mesh(new PlaneGeometry(shade, shade), new MeshBasicMaterial({ map: contact([[0.5, 0.5, 0.5, strength], [0.5, 0.5, 0.3, strength]]), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, FLOOR + 0.007, z); m.renderOrder = -1; scene.add(m);
  };
  const cat = makeCat({ pose: 'lying', tail: 'hanging', after: slidesFirst });
  cat.group.position.set(0.4, SHH + 0.031, 0.075); cat.group.scale.setScalar(1.3);
  shelf.add(cat.group);
  toy(shelf, [0.68, 0.32, 0.3], [0.4, SHH + 0.17, 0.08], () => cat.pet(performance.now()));
  const globe = makeGlobe(), globeHome = globe.ball.rotation.y;
  globe.group.position.set(-0.56, SHH + 0.03, 0.02); globe.group.rotation.y = 0.55; globe.group.scale.setScalar(1.1);
  shelf.add(globe.group);
  // A click spins the globe. As it comes to rest it grows a little and the number of visitors shows on it,
  // turned towards whoever is looking, until it sinks back in.
  const WHIRL = 4200, SHOWN = 14000;
  let spun = -1e9, tally = null;
  function spinGlobe() {
    if (performance.now() - spun < 3000) return;
    spun = performance.now(); tally = null;
    const mine = spun;
    visitors().then((n) => { if (mine === spun && n !== null) { globe.write(n); tally = Math.max(performance.now(), spun + WHIRL * (reduce ? 0 : 0.86)); } });
  }
  toy(shelf, [0.3, 0.4, 0.3], [-0.56, SHH + 0.23, 0.02], spinGlobe);
  if (pile) { const ship = makeShip(); ship.position.set(pile.x, pile.y, 0.03); ship.rotation.y = 0.1; shelf.add(ship); }
  setDown(makeRug(1.15), 0.3, -0.45, 0);
  const crates = makeCrates(['Singapore', 'Da Nang']), hat = makeHat();
  hat.position.set(0.05, 0.945, -0.02); hat.rotation.set(0.05, 0.4, -0.06); crates.add(hat);
  setDown(crates, 1.6, -3.1, -0.3, 0.95, 1.4);
  const palm = makePalm();
  setDown(palm.group, Math.cos(DOOR_ANGLE - 0.2) * (R - 0.75), Math.sin(DOOR_ANGLE - 0.2) * (R - 0.75), 0.6, 0.95, 0.9);
  // ---------- the clutter of a room in use, along the edges and under the screens ----------
  clutter.push([makeRolls(), -0.2, SHH + 0.031, 0.02]);
  clutter.forEach(([o, x, y, z]) => { o.position.set(x, y, z); shelf.add(o); });
  const onFloor = (o, x, z, turn) => { o.position.set(x, FLOOR, z); o.rotation.y = turn; scene.add(o); return o; };
  const onWall = (o, a, y, off) => { o.position.set(Math.cos(a) * (R - off), FLOOR + y, Math.sin(a) * (R - off)); o.lookAt(0, FLOOR + y, 0); scene.add(o); return o; };
  onFloor(makeCans(), -2.52, 0.3, 2.4);
  onFloor(makeStool(), -3.2, -1.15, 0.4);
  const SOCKET = MathUtils.degToRad(223.5), PIPE_Y = 0.94;
  onWall(makeSocket(4.6), SOCKET, 0.36, 0.01);
  const cable = makeCable({ in: [[-2.7, 1.85], [-3.35, 1.2], [-3.2, 0.5]], out: [[-3.45, -0.5], [-3.75, -1.7], [-4.2, -2.8], [-4.4, -3.8]] }, [-3.2, 0.0], [Math.cos(SOCKET) * R, 0.36, Math.sin(SOCKET) * R]);
  cable.position.y = FLOOR; scene.add(cable);
  const conduit = makeConduit(R - 0.03, SOCKET, MathUtils.degToRad(312)); conduit.position.y = FLOOR + PIPE_Y; scene.add(conduit);
  onWall(makeMap('img/map-sea.webp', 0.42, 0.56), MathUtils.degToRad(228), 1.82, 0.015);
  onWall(makeMap('img/map-world.webp', 0.72, 0.414), MathUtils.degToRad(234.3), 1.82, 0.02);
  // instant photos: real ones, from the books, the trips first
  const trip = (b) => (/vietnam|batam|asean|maritime|logistics/i.test(b.title) ? 0 : 1);
  const polaroids = makePolaroids(books.filter((b) => b.photos?.length).sort((a, b) => trip(a) - trip(b)).slice(0, 5).map((b) => b.photos[0].src));
  onWall(polaroids.group, MathUtils.degToRad(279.6), 0.6, 0.045);

  function stepLife(now) {
    const k = (now - spun) / WHIRL;
    if (k < 1.1) { globe.ball.rotation.y = globeHome + (reduce ? 0 : Math.PI * 6 * (1 - Math.pow(1 - Math.min(1, k), 3))); }
    if (tally !== null) {
      const on = MathUtils.smoothstep(now, tally, tally + 700) * (1 - MathUtils.smoothstep(now, tally + SHOWN, tally + SHOWN + 900));
      if (on) globe.count.lookAt(camera.position);
      globe.show(on); globe.group.scale.setScalar(1.1 * (1 + 0.55 * on));
      if (now > tally + SHOWN + 900) tally = null;
    } else if (globe.count.visible) { globe.show(0); globe.group.scale.setScalar(1.1); }
    if (!reduce) { if (cat.step(now)) shelfSpot.shadow.needsUpdate = true; palm.step(now); }       // she lies differently now
  }

  let bookFly = null;
  function pullBook(m) {
    guide.off();
    if (bookFly || override) return;
    const eye = walkToShelf(m);
    scene.attach(m);
    const from = { pos: m.position.clone(), quat: m.quaternion.clone() };
    const to = {
      pos: eye.pos.clone().add(new Vector3(0, -0.04, -0.95).applyQuaternion(eye.quat)),
      // turn the cover (+x) to face the visitor
      quat: eye.quat.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), -Math.PI / 2)),
    };
    bookFly = { m, from, to, t0: performance.now() + eye.dur - 300, dur: 900, back: false };    // taken as you arrive
  }
  // walk up to the shelf, to the chosen book if there is one; the library is made ready on the way
  function walkToShelf(m, then) {
    const x = m ? MathUtils.clamp(m.userData.slot.x, -0.5, 0.5) : 0, y = m ? m.userData.slot.y : 1.25;
    const pos = shelf.localToWorld(new Vector3(x * 0.8, 0, 1.75)).setY(LAND_Y - 0.12), at = shelf.localToWorld(new Vector3(x, y, 0));
    const quat = new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(pos, at, new Vector3(0, 1, 0)));
    const dur = walk({ pos, dir: at.clone().sub(pos).normalize() }, PACE, { then, shelf: true, look: at });
    pill.classList.remove('on'); hover = null; canvas.style.cursor = '';
    setTimeout(readyLibrary, 0);
    return { pos, quat, dur };
  }
  function fromShelf() {
    const to = pose(1, { pos: new Vector3(), dir: new Vector3() });
    walk(to, PACE * 1.5, { then: () => { override = null; } });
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
    const k = MathUtils.clamp((performance.now() - f.t0) / f.dur, 0, 1), e = f.back ? easeInOut(k) : 1 - Math.pow(1 - k, 3);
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
      openBook(f.m.userData.book, { closed: () => { fromShelf(); bookFly = { m: f.m, from: f.to, to: f.from, t0: performance.now(), dur: reduce ? 1 : 550, back: true }; } });
    }
  }
  document.querySelector('[data-shelf]').addEventListener('click', () => {
    guide.off();
    if (pShown < 0.95) { openBook(null); return; }
    if (!override && !bookFly) walkToShelf(null, () => openBook(null, { closed: fromShelf }));
  });

  // up to three reels stand face on; more of them close up and turn edge on, like records in a rack
  const reelGap = Math.min(0.4, 1.14 / Math.max(1, onShelf.length - 1));
  const reelTurn = reelGap > 0.37 ? 0 : Math.asin(Math.min(0.97, 0.105 / reelGap)) + 0.06;
  const tapes = onShelf.map((p, i) => {
    const t = buildTape(p.color, p.reel, proj.steel, scene.environment);
    const home = new Vector3(-SHW / 2 + 0.3 + i * reelGap, levels[0] + 0.02 + 0.194, 0.09).applyMatrix4(shelf.matrixWorld);
    t.position.copy(home);
    Object.assign(t.userData, { project: p.id, home, homeQ: null });
    scene.add(t);
    return t;
  });
  const lean = [0.42, 0.36, 0.3];
  tapes.forEach((t, i) => {
    t.quaternion.copy(shelf.quaternion);
    t.rotateY(Math.max(lean[i] ?? 0.3, reelTurn));             // turned so the edge and both plates show
    t.rotateX(-0.08);               // leaning back against the shelf
    t.userData.homeQ = t.quaternion.clone();
  });
  let loaded = null, tapeFly = null;
  const hint = document.querySelector('.landing-hint');
  const reelButtons = document.querySelectorAll('[data-project]');

  // Changing a reel, start to finish: the motor runs down and the lamp dims, the old reel
  // slides off, the new one swings in and lines up with the spindle, is pushed home with a
  // clunk, its leader runs down to the gate, then motor and lamp come up on the new slides.
  const mount = proj.reels[0];
  const Q90 = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2);
  const ON = 1.12;                                // size on the spindle, inside the projector's own scale
  const HANG = 0.32;                              // how far out it lines up before going on
  const shelfOut = new Vector3(0, 0, 1).transformDirection(shelf.matrixWorld);
  const UP = new Vector3(0, 1, 0);
  // the projector starts with an empty reel on; it waits in whichever shelf space is free
  const spare = new Object3D();
  while (mount.children.length) spare.add(mount.children[0]);
  mount.add(spare);
  const spindleOut = (v) => v.set(-1, 0, 0).transformDirection(mount.matrixWorld);
  const spindleQ = (q) => mount.getWorldQuaternion(q).multiply(Q90);
  const LENS = proj.glass.material.color.clone();
  const run = { motor: 1, lamp: 1, bump: 0 };
  const headY = proj.head.position.y;
  const smooth = (t) => t * t * t * (t * (6 * t - 15) + 10);
  const clamp01 = (t) => Math.min(1, Math.max(0, t));
  const c1 = new Vector3(), c2 = new Vector3(), gp = new Vector3(), gq = new Quaternion(), vv = new Vector3(), rollZ = new Quaternion();
  const Z = new Vector3(0, 0, 1);

  // one curved flight. goal(p, q) is asked again each frame, because the projector may turn.
  // leave and arrive are the directions of travel at either end; roll is whole turns on the way
  function launch(o, { goal, size, leave, arrive, dur, delay = 0, roll = 0 }) {
    if (o.parent !== scene) scene.attach(o);
    o.userData.fly = { p0: o.position.clone(), q0: o.quaternion.clone(), s0: o.scale.x, goal, size, leave, arrive, roll, t0: performance.now() + delay, dur: reduce ? 1 : dur };
  }
  function stepFlight(o, now) {
    const f = o.userData.fly, k = clamp01((now - f.t0) / f.dur), e = smooth(k), i = 1 - e;
    f.goal(gp, gq);
    c1.copy(f.p0).add(f.leave); c2.copy(gp).add(f.arrive);
    o.position.set(0, 0, 0).addScaledVector(f.p0, i * i * i).addScaledVector(c1, 3 * i * i * e).addScaledVector(c2, 3 * i * e * e).addScaledVector(gp, e * e * e);
    o.quaternion.slerpQuaternions(f.q0, gq, smooth(clamp01(k * 1.15)));
    if (f.roll) o.quaternion.multiply(rollZ.setFromAxisAngle(Z, f.roll * Math.PI * 2 * e));
    o.scale.setScalar(f.s0 + (f.size - f.s0) * e);
    if (k === 1) o.userData.fly = null;
    return k === 1;
  }
  const toShelf = (home) => (p, q) => { p.copy(home.userData.home); q.copy(home.userData.homeQ); };
  const intoShelf = () => shelfOut.clone().multiplyScalar(0.5).addScaledVector(UP, 0.12);

  function loadTape(tape) {
    if (tapeFly || loaded === tape) return;
    guide.off();
    proj.group.updateMatrixWorld(true);
    const out = spindleOut(new Vector3());
    const offSpindle = out.clone().multiplyScalar(0.55);
    // the empty reel takes the space this one leaves
    launch(spare, {
      goal: (p, q) => { p.copy(tape.userData.home); q.copy(tape.userData.homeQ).multiply(rollZ.copy(Q90).invert()); },
      size: TAPE_R / 0.2, dur: 1150, delay: loaded ? 0 : 60,
      leave: loaded ? shelfOut.clone().multiplyScalar(0.4) : offSpindle.clone().addScaledVector(UP, -0.1), arrive: intoShelf(),
    });
    if (loaded) {
      loaded.userData.tail.visible = true;
      launch(loaded, { goal: toShelf(loaded), size: 1, dur: 1150, leave: offSpindle.clone().addScaledVector(UP, -0.05), arrive: intoShelf(), roll: 1 });
      loaded = null;
    }
    proj.leader.visible = false;
    // dropped close to the projector it has less far to go; from the shelf it is drawn out first
    mount.getWorldPosition(gp);
    const far = clamp01(tape.position.distanceTo(gp) / 3), fromShelf = tape.position.distanceTo(tape.userData.home) < 0.3;
    launch(tape, {
      goal: (p, q) => { mount.getWorldPosition(p).addScaledVector(spindleOut(vv), HANG); spindleQ(q); },
      size: ON * proj.group.scale.x, dur: 520 + 680 * far,
      leave: fromShelf ? shelfOut.clone().multiplyScalar(0.7).addScaledVector(UP, 0.45) : new Vector3(0, 0.12, 0),
      arrive: out.clone().multiplyScalar(0.35).addScaledVector(UP, 0.4 * far), roll: fromShelf ? -1 : 0,
    });
    tapeFly = { tape, stage: 'fly', t0: 0 };
    hint.textContent = 'Loading the reel…';
    hint.classList.add('status');
  }
  function flyHome(tape) {
    launch(tape, { goal: toShelf(tape), size: 1, dur: 800, leave: new Vector3(0, 0.1, 0), arrive: intoShelf() });
  }

  let tapeT = 0;
  function stepTapes(now) {
    const dt = Math.min(0.05, (now - tapeT) / 1000); tapeT = now;
    const f = tapeFly;
    if (spare.userData.fly) stepFlight(spare, now);
    tapes.forEach((t) => {
      if (t.userData.fly) {
        if (stepFlight(t, now) && f?.tape === t) { f.stage = 'seat'; f.t0 = now; }
        return;
      }
      if (t === loaded || f?.tape === t) return;
      if (drag?.tape === t) { if (drag.moved) carry(t, dt); return; }
      // on the shelf: the one under the mouse slides forward and turns to show its label
      const u = t.userData, want = hover === t ? 1 : 0;
      u.out = (u.out || 0) + (want - (u.out || 0)) * (1 - Math.exp(-dt / 0.11));
      if (Math.abs(u.out - want) < 0.001) u.out = want;
      t.position.copy(u.home).addScaledVector(shelfOut, 0.11 * u.out);
      t.quaternion.copy(u.homeQ).multiply(rollZ.setFromAxisAngle(Z, -0.22 * u.out));
    });

    // motor, lamp and the knock of the reel going home
    const busy = !!f;
    run.motor += ((busy ? 0 : 1) - run.motor) * (1 - Math.exp(-dt / (busy ? 0.16 : 0.5)));
    run.lamp += ((busy ? 0.12 : 1) - run.lamp) * (1 - Math.exp(-dt / (busy ? 0.2 : 0.28)));
    run.bump = Math.max(0, run.bump - dt);
    const b = 0.45 - run.bump;
    proj.head.position.y = headY - (run.bump > 0 ? 0.012 * Math.exp(-b * 11) * Math.cos(b * 46) : 0);
    if (!f || f.stage === 'fly') return;

    const p = projects.find((x) => x.id === f.tape.userData.project);
    if (f.stage === 'seat') {
      // a short wait in line with the spindle, then one firm push
      const k = reduce ? 1 : clamp01((now - f.t0 - 70) / 260), e = k * k * (2.2 - 1.2 * k);
      mount.getWorldPosition(f.tape.position).addScaledVector(spindleOut(vv), HANG * (1 - e));
      spindleQ(f.tape.quaternion);
      if (k < 1) return;
      mount.attach(f.tape);
      f.tape.position.set(0, 0, 0); f.tape.quaternion.copy(Q90); f.tape.scale.setScalar(ON);
      f.tape.userData.tail.visible = false;       // the loose end becomes the leader
      if (!reduce) run.bump = 0.45;
      const L = proj.leader;
      L.material.color.set(p.color);
      L.geometry.setDrawRange(0, 0); L.visible = true;
      f.stage = 'thread'; f.t0 = now;
      return;
    }
    // the leader runs down to the gate while the reel pays out a third of a turn
    const k = reduce ? 1 : clamp01((now - f.t0 - 120) / 420), e = smooth(k);
    const L = proj.leader.geometry, all = L.index.count;
    L.setDrawRange(0, Math.floor((all * e) / 36) * 36);
    mount.rotation.x -= (e - (f.paid || 0)) * 2.1; f.paid = e;
    if (k < 1) return;
    tapeFly = null;
    loaded = f.tape;
    showOnFront(p.slides.map((sl, i) => ({ project: p.id, slide: i, src: sl.src })));
    if (!reduce) flick = 0.28;
    hint.classList.add('status');
    hint.textContent = `Now playing: ${p.name}. Click a screen to read it.`;
    reelButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.project === p.id)));
  }
  // in the hand: it trails the mouse a little, tips with the movement, and lines itself up
  // with the spindle as it gets near
  function carry(t, dt) {
    const k = 1 - Math.exp(-dt / 0.055);
    vv.copy(drag.at).sub(t.position);
    t.position.addScaledVector(vv, k);
    drag.near = (drag.near || 0) + ((nearSpindle(drag.at) < 220 ? 1 : 0) - (drag.near || 0)) * (1 - Math.exp(-dt / 0.13));
    spindleQ(gq);
    gq.slerpQuaternions(t.userData.homeQ, gq, smooth(drag.near) * 0.85);
    gq.multiply(rollZ.setFromAxisAngle(Z, MathUtils.clamp(-vv.dot(shelfOut) * 0.8, -0.5, 0.5)));
    t.quaternion.slerp(gq, 1 - Math.exp(-dt / 0.09));
  }
  // distance on screen, in pixels, from a point to the spindle
  function nearSpindle(at) {
    const a = mount.getWorldPosition(new Vector3()).project(camera), b = at.clone().project(camera);
    return Math.hypot((a.x - b.x) * innerWidth / 2, (a.y - b.y) * innerHeight / 2);
  }

  // thin light strips every fourth ring give the fall a sense of speed
  const stripMat = new MeshBasicMaterial({ color: 0x8a5218 });
  for (let r = 2; r < ringCount; r += 4) {
    const t = new Mesh(new TorusGeometry(R - 0.03, 0.014, 4, 120), stripMat);
    t.rotation.x = Math.PI / 2;
    t.position.y = FLOOR + 1.62 + r * RING_GAP + RING_GAP / 2;
    scene.add(t);
  }

  // ---------- the quay round the mouth of the well ----------
  const frozen = new URLSearchParams(location.search).get('still');      // ?still=12 holds the harbour at 12 seconds, for tools/opening.mjs
  const quay = makeQuay({ y: DECK, hole: HOLE, concrete: floorTex, noise, small, from: +frozen || 0, ready: (t) => renderer.initTexture(t) });
  scene.add(quay.group);
  if (frozen !== null) window.harbourAt = quay.at;
  {
    const steel = new MeshStandardMaterial({ color: 0x23272c, roughness: 0.5, metalness: 0.6, side: BackSide });
    const lip = new Mesh(new CylinderGeometry(HOLE, HOLE, 0.34, 96, 1, true), steel);
    lip.position.y = DECK - 0.17;
    const line = new Mesh(new TorusGeometry(HOLE - 0.01, 0.014, 4, 120), stripMat);
    line.rotation.x = Math.PI / 2; line.position.y = DECK - 0.03;
    scene.add(lip, line);
  }

  // ---------- camera path ----------
  const TOP = DECK + EYE;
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
  // Before the fall the visitor stands on the quay: some steps back from the hole, then a walk up
  // to the edge, a look straight down, and over. `edge` is how far along that is, from 0 to 1.
  const WALK_MS = 3300, LOOK_MS = 1300, STEP_MS = WALK_MS + LOOK_MS;
  const BACK = 5.75, BRINK = HOLE + 0.2;   // metres from the middle: where the walk starts and ends
  const walked = () => stroll(Math.min(1, edge * STEP_MS / WALK_MS));
  function stand(p) {
    const h = 1 - MathUtils.smoothstep(p, 0, 0.15), d = cur.dir;
    const w = walked(), down = MathUtils.smootherstep(edge * STEP_MS, WALK_MS * 0.86, STEP_MS - 150);
    // the head comes forward over the edge as it looks down
    const r = MathUtils.lerp(BACK, BRINK, w) - 0.35 * down;
    const flat = Math.hypot(d.x, d.z), x = d.x / flat, z = d.z / flat;
    // the eyes follow the hole as it comes nearer
    const gaze = MathUtils.lerp(MathUtils.lerp(-0.155, -0.5, w), -1.32, down);
    const pitch = MathUtils.lerp(Math.atan2(d.y, flat), gaze, h);
    cur.pos.x = MathUtils.lerp(cur.pos.x, -x * r, h); cur.pos.z = MathUtils.lerp(cur.pos.z, -z * r, h);
    d.set(x * Math.cos(pitch), Math.sin(pitch), z * Math.cos(pitch));
  }
  let pTarget = 0, pShown = -1, speed = 0;
  const PACE = 1.2;                        // metres a second: calm, one foot after the other
  const LONGEST = 5500, CALM = 1.7;        // milliseconds for the longest walk; steps a second
  // A walk across the room: { from, to, k, dur, until, then }. If `until` says that what waits at the
  // end is not ready, the last steps slow down. A walk `through` a door keeps its pace to the end and
  // looks straight ahead, at `to.dir`, as it comes to it. With `look`, the eyes turn to that spot at the
  // start and stay on it all the way. The view stays at the end until something else is set.
  let override = null, near = 0;           // near: how far the visitor has come up to the shelf
  const here = () => ({ pos: cur.pos.clone(), dir: cur.dir.clone() });
  function walk(to, pace, { then, until, shelf, through, look } = {}) {
    const from = here(), far = from.pos.distanceTo(to.pos), rests = 1 - START * (through ? 0.5 : 1);
    const dur = MathUtils.clamp((far / pace / rests) * 1000, 1200, LONGEST);
    // a longer way takes longer steps, not quicker ones
    const stride = Math.max(0.75, far / (dur / 1000) / rests / CALM);
    override = { from, to, k: 0, dur, stride, then, until, shelf, through, look, pace: 1, speed: far / (dur / 1000) / rests };
    return dur;
  }
  // how far along the way at time k: sets off, keeps one even pace, comes to a stop
  const START = 0.2;                       // the share of the time spent setting off, and again stopping
  function stroll(k) {
    if (k > 0.5) return 1 - stroll(1 - k);
    return k < START ? (k * k) / (2 * START * (1 - START)) : (k - START / 2) / (1 - START);
  }
  const onward = (k) => (k < START ? (k * k) / (2 * START) : k - START / 2) / (1 - START / 2);      // the same, without the stop
  const gaze = new Vector3();
  function stepWalk(ms) {
    const o = override, way = o.through ? onward : stroll, before = way(o.k);
    if (o.k < 1) {
      const free = !o.then || !o.until || o.until(), stop = 0.93;
      const pace = free ? 1 : MathUtils.clamp((stop - o.k) / 0.35, 0.02, 1);
      o.pace += (pace - o.pace) * (1 - Math.exp(-ms / 250));           // the feet slow down and set off again gently
      o.k = Math.min(free ? 1 : Math.max(o.k, stop), o.k + (Math.min(ms, 100) / o.dur) * o.pace);
    }
    const e = way(o.k);
    cur.pos.lerpVectors(o.from.pos, o.to.pos, e);
    gait.step(o.from.pos.distanceTo(o.to.pos) * (e - before), ms / 1000, { stride: o.stride, most: o.through ? 1 : Math.min(1, (1 - o.k) * 5) });
    if (o.through) cur.dir.lerpVectors(o.from.dir, o.through, MathUtils.smootherstep(o.k, 0, 0.45)).lerp(o.to.dir, MathUtils.smootherstep(o.k, 0.4, 0.95)).normalize();
    else if (o.look) cur.dir.lerpVectors(o.from.dir, gaze.subVectors(o.look, cur.pos).normalize(), MathUtils.smootherstep(o.k, 0, 0.36)).normalize();
    else cur.dir.lerpVectors(o.from.dir, o.to.dir, MathUtils.smootherstep(o.k, 0, 0.6)).normalize();
    cur.roll = 0;
    if (o.k === 1 && o.then) { const f = o.then; o.then = null; f(); }
  }
  const fwd = new Vector3(0, 0, -1);
  const rollQ = new Quaternion();
  const gait = makeGait({ off: reduce });
  let stepped = 0;                // how much of the walk to the edge the feet have done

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
    gait.shift(camera, side);
    look.copy(cur.pos).addScaledVector(cur.dir, 7);
    camera.lookAt(look);
    rollQ.setFromAxisAngle(fwd, cur.roll);
    camera.quaternion.multiply(rollQ);
    gait.tilt(camera);
  }

  // the fall plays by itself once started: a click on the button, the scene, a key,
  // or the first scroll down at the top of the page
  let roomReady = false, pace = 1, edge = 0;      // edge: how far along the walk to the hole is
  let intro = null;               // { t0 } while the fall plays
  const FALL_MS = 4600;
  let up = false, wanted = false;          // up: the opening is alive. wanted: it was asked for before that
  function startFall() {
    if (intro || pTarget > 0) return;
    if (!up) { wanted = true; document.documentElement.classList.add('going'); return; }
    document.documentElement.classList.remove('going');
    intro = { step: edge, p: 0, at: performance.now() };
    document.documentElement.classList.add('falling');
  }
  // on a phone the first tap also turns the screen sideways, and the fall waits for that
  let turning = false;
  async function begin() {
    if (turning || intro || pTarget > 0) return;
    turning = true;
    await turnFirst();
    turning = false;
    startFall();
  }
  // and the way back: the same path in reverse, quicker, ending on the opening page
  let rise = null;                // { t0, from } while climbing
  const RISE_MS = 2400;
  let backed = 0;                 // when the last step back from the edge was drawn
  function startRise() {
    if (rise || override || pTarget === 0) return;
    intro = null;
    rise = { t0: performance.now(), from: pTarget };
    edge = 1;                     // up through the hole, then back from the edge
    if (reduce) { rise.t0 -= RISE_MS; pShown = 0; }
  }
  document.querySelector('[data-rise]').addEventListener('click', startRise);
  // the name in the corner means the opening page too
  document.querySelector('.brand').addEventListener('click', startRise);
  function readScroll() {
    if (rise) {
      const t = Math.min(1, (performance.now() - rise.t0) / RISE_MS);
      pTarget = rise.from * (1 - easeInOut(t));
      if (t === 1) {
        rise = null; pTarget = 0; backed = performance.now();
        if (reduce) edge = 0;
        document.documentElement.classList.remove('falling');
      }
    }
    if (!intro && !rise && pTarget === 0 && edge > 0) {
      const now = performance.now();
      if (pShown < 0.004) edge = Math.max(0, edge - Math.min(now - backed, 100) / (STEP_MS * 0.6));
      backed = now;
    }
    if (intro) {
      // the fall eases off halfway if the room below is still being prepared
      const now = performance.now(), dt = now - intro.at;
      if (intro.step < 1) {
        edge = intro.step = Math.min(1, intro.step + Math.min(dt, 100) / STEP_MS);
        intro.at = now;
        return;
      }
      pace = roomReady ? Math.min(1, pace + dt / 500) : MathUtils.clamp((0.42 - intro.p) / 0.12, 0, 1);
      intro.p += (dt / FALL_MS) * pace; intro.at = now;
      pTarget = Math.min(1, intro.p);
    }
  }
  document.querySelector('[data-start]')?.addEventListener('click', begin);
  // pressed before this script was here. A phone may only turn itself straight after a tap, so there it has to be recent
  window.wellUp = true;
  document.documentElement.classList.remove('going');
  if (window.goEarly && (!matchMedia('(pointer: coarse)').matches || navigator.userActivation?.isActive)) begin();
  canvas.addEventListener('click', () => { if (pTarget === 0) begin(); });
  addEventListener('wheel', (e) => {
    if (pTarget === 0 && scrollY < 4 && e.deltaY > 0) { e.preventDefault(); startFall(); }
  }, { passive: false });
  addEventListener('keydown', (e) => {
    if (pTarget === 0 && scrollY < 4 && ['ArrowDown', 'PageDown', ' '].includes(e.key) && e.target === document.body) { e.preventDefault(); startFall(); }
  });
  let touchY = null;
  addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (pTarget === 0 && scrollY < 4 && touchY != null && touchY - e.touches[0].clientY > 30) { begin(); touchY = null; }
  }, { passive: true });

  const finish = makeFinish(renderer, scene, camera, {
    small,
    onLevel(q) { beam.uniforms.uSteps.value = q === 0 && !small ? 9 : q < 2 ? 6 : 4; },
    onResize(w, h, px) {
      camera.aspect = w / h;
      camera.fov = w < h ? 68 : 55;
      camera.updateProjectionMatrix();
      dust.material.uniforms.uPx.value = px / 2 / Math.tan(MathUtils.degToRad(camera.fov / 2));
    },
  });
  function resize() {
    if (!stage.clientWidth) return;               // the plain version is showing
    finish.resize(stage.clientWidth, stage.clientHeight);
    readScroll();
  }
  window.sharpness = () => finish.level;          // the gallery starts out with the same (src/hall.js)
  addEventListener('resize', resize);
  finish.start(stage.clientWidth || innerWidth, stage.clientHeight || innerHeight);
  readScroll();

  // ---------- overlays ----------
  const hero = document.querySelector('.hero');
  const landing = document.querySelector('.landing');
  const pill = document.querySelector('.pull-pill');
  let landed = false;
  // ---------- first visit: what there is to do here ----------
  // short labels on the real things, and a strip of film with a reel running along it from the
  // shelf to the projector. It stays until the first thing is opened, then fades; "?" brings it back.
  const guide = (() => {
    const box = document.querySelector('.guide'), btn = document.querySelector('[data-guide]');
    const [film, holesA, holesB, tip] = box.querySelectorAll('.guide-path > path'), reel = box.querySelector('.g-reel');
    const notes = [...box.querySelectorAll('p')];
    const touch = matchMedia('(hover: none)').matches;
    if (touch) hint.textContent = 'Tap a film to play it, or tap any lit screen.';
    if (touch) notes.forEach((n) => { n.firstChild.textContent = n.firstChild.textContent.replace(/^(Click|Drag)/, 'Tap'); if (n.dataset.at === 'reel') n.lastChild.textContent = ' to play that project'; });
    let on = false, seen = false, t0 = 0, timer = 0;
    // the labels show by themselves once, on the first visit; after that only the button brings them back
    try { seen = !!localStorage.getItem('guide'); } catch { /* private mode: show it again */ }
    const set = (v) => {
      if (v === on) return;
      on = v; if (v) t0 = performance.now(); else clearTimeout(timer);
      box.classList.toggle('on', v); landing.classList.toggle('guided', v); btn.classList.toggle('open', v);
      btn.lastElementChild.textContent = v ? 'Hide instructions' : 'Show instructions';
      // a short pulse as the labels fade, so it is clear where they went
      if (!v && landed) { btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse'); }
    };
    btn.addEventListener('click', () => { clearTimeout(timer); set(!on); });
    // the lit screen nearest the middle of the lower row
    const GUIDE_SCREEN = front.slice(0, 6).reduce((best, m, i) => (m.base.y < front[best].base.y - 0.1 || (Math.abs(m.base.y - front[best].base.y) < 0.1 && Math.abs(m.base.x + 0.4) < Math.abs(front[best].base.x + 0.4)) ? i : best), 0);
    const at = new Vector3();
    const place = (v) => { at.copy(v).project(camera); return [(at.x * 0.5 + 0.5) * stage.clientWidth, (0.5 - at.y * 0.5) * stage.clientHeight]; };
    const book = new Vector3(), doorMid = door.localToWorld(new Vector3(0, doorH * 0.5, 0)), hub = new Vector3();
    return {
      off() { set(false); },
      arrive() {
        if (seen) return;
        seen = true; try { localStorage.setItem('guide', '1'); } catch { /* fine */ }
        set(true); timer = setTimeout(() => set(false), 8000);
      },
      leave() { set(false); },
      step(now) {
        if (!on) return;
        const W = stage.clientWidth, wide = W > 820 || sideways.matches;
        const a = place(tapes[0]?.userData.home ?? SHELF_AT), b = place(mount.getWorldPosition(hub));
        const spots = {
          reel: [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) - 26],
          screen: (() => { const p = place(at.copy(front[GUIDE_SCREEN].base).setY(front[GUIDE_SCREEN].base.y - SH * 0.62)); return p; })(),
          book: place((bookMeshes[5] ?? bookMeshes.at(-1) ?? shelf).getWorldPosition(book)),
          door: place(doorMid),
        };
        notes.forEach((n) => {
          const [x, y] = spots[n.dataset.at];
          const show = x > 60 && x < W - 40 && (wide || n.dataset.at === 'screen');
          n.hidden = !show;
          if (show) { const half = n.offsetWidth / 2 + 12; n.style.transform = `translate(${MathUtils.clamp(x, half, W - half)}px, ${y}px) translate(-50%, 0)`; }
        });
        box.classList.toggle('narrow', !wide);
        if (!wide) return;
        // the strip leaves the shelf, dips across the floor and rises to the spindle
        const p0 = [a[0] - 46, a[1] - 6], p3 = [b[0] + 74, b[1] + 20];
        const d = `M${p0} C${p0[0] - 210},${p0[1] - 120} ${p3[0] + 250},${p3[1] + 70} ${p3}`;
        [film, holesA, holesB].forEach((p) => p.setAttribute('d', d));
        const len = film.getTotalLength(), end = film.getPointAtLength(len), pre = film.getPointAtLength(len - 12);
        tip.setAttribute('transform', `translate(${end.x} ${end.y}) rotate(${MathUtils.radToDeg(Math.atan2(end.y - pre.y, end.x - pre.x))})`);
        const k = reduce ? 0.5 : (((now - t0) / 3400) % 1), e = easeInOut(Math.min(1, k / 0.72));
        const p = film.getPointAtLength(len * e);
        reel.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${-e * 540})`);
        reel.style.opacity = reduce ? 1 : Math.min(1, k * 9, (1 - k) * 7);
      },
    };
  })();
  function overlays(p) {
    const h = (1 - MathUtils.smoothstep(p, 0.02, 0.12)) * (p < 0.2 && intro ? 1 - MathUtils.smoothstep(edge, 0.01, 0.2) : 1);
    hero.style.opacity = h;
    hero.style.transform = `translateY(${(1 - h) * -30}px)`;
    hero.style.visibility = h < 0.01 ? 'hidden' : '';
    const on = p > 0.95;
    if (on !== landed) {
      landed = on;
      landing.classList.toggle('on', on);
      if (on && !landing.dataset.seen) { landing.dataset.seen = '1'; polaroids.fill(); }
      if (on) guide.arrive(); else guide.leave();
      landing.setAttribute('aria-hidden', String(!on));
      landing.querySelectorAll('a,button').forEach((el) => (on ? el.removeAttribute('tabindex') : el.setAttribute('tabindex', '-1')));
    }
  }
  landing.querySelectorAll('a,button').forEach((el) => el.setAttribute('tabindex', '-1'));
  landing.querySelectorAll('[data-project]').forEach((b) => b.addEventListener('click', () => {
    const t = tapes.find((x) => x.userData.project === b.dataset.project);
    if (!t || loaded === t) openProject(b.dataset.project); else loadTape(t);
  }));

  // ---------- picking ----------
  const tapeOf = (o) => { while (o) { if (tapes.includes(o)) return o; o = o.parent; } return null; };
  const ray = new Raycaster();
  const ndc = new Vector2();
  let hover = null, flying = null, down = null, quiet = 0;       // quiet: when the visitor last did something
  // on a phone the reels are smaller than a fingertip, so a near miss still counts
  function tapeNear(x, y, r) {
    let best = null, reach = 26;
    tapes.forEach((t) => {
      const p = t.getWorldPosition(new Vector3()).project(camera);
      const d = Math.hypot((p.x * 0.5 + 0.5) * r.width - x, (0.5 - p.y * 0.5) * r.height - y);
      if (d < reach) { reach = d; best = t; }
    });
    return best;
  }
  function pick(x, y, touch = false) {
    if (pShown < 0.95) return null;           // on the way down there is nothing to open: a click only starts the walk
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects([...litMeshes, ...front, doorway, sign.children[0], ...tapes, ...bookMeshes, ...toys], true);
    const h = hits.find((o) => o.distance < 16 && (o.object === doorway || o.object === sign.children[0] || o.object.userData.src || o.object.userData.book || o.object.userData.toy || tapeOf(o.object)));
    if (!h) return touch ? tapeNear(x - r.left, y - r.top, r) : null;
    if (h.object === sign.children[0]) return doorway;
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
        if (ray.ray.intersectPlane(dragPlane, hitPoint)) drag.at.copy(hitPoint);
      }
      return;
    }
    if (flying || override) return;
    hover = pick(e.clientX, e.clientY);
    quiet = performance.now();
    if (hover === doorway) prepare('art.html');
    canvas.style.cursor = hover ? (tapes.includes(hover) ? 'grab' : 'pointer') : '';
    pill.classList.toggle('on', !!hover && !hover.userData.toy && e.pointerType === 'mouse');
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
    const hit = pick(e.clientX, e.clientY, e.pointerType === 'touch');
    if (hit && tapes.includes(hit) && hit !== loaded) {
      drag = { tape: hit, x: e.clientX, y: e.clientY, moved: false, at: hit.position.clone() };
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
      if (nearSpindle(d.at) < 220) loadTape(d.tape); else flyHome(d.tape);
      return;
    }
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) { down = null; return; }
    down = null;
    if (flying || override) return;
    const hit = pick(e.clientX, e.clientY);
    if (!hit) return;
    pill.classList.remove('on');
    quiet = performance.now();
    if (hit === doorway) goThroughDoor();
    else if (tapes.includes(hit)) loadTape(hit);
    else if (hit.userData.toy) hit.userData.toy();
    else if (hit.userData.book) pullBook(hit);
    else pullScreen(hit);
  });

  // pull a screen off the wall, then open its slides
  const qA = new Quaternion(), qB = new Quaternion();
  function pullScreen(mesh) {
    guide.off();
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

  // back from the hallway without a page load: stand where the door walk began
  function roomAgain() {
    if (renderer.getContext().isContextLost()) { location.href = 'index.html#fall-end'; location.reload(); return; }
    override = null; stage.classList.remove('leaving', 'through'); 
  }
  // The gallery through the doorway. Drawing both rooms for every step is too much for smooth walking, so its
  // page draws it once from each of a few spots on the way to the door, beforehand, and the doorway puts
  // those pictures together (doorway.js). The last spot is the sill itself. Positions are told from the
  // middle of the doorway: x to the right, y up from the floor, z in through the door.
  const inDoor = (v) => { v.transformDirection(door.matrixWorld.clone().invert()); return v.set(v.x, v.y, -v.z); };
  const atDoor = (v) => { door.worldToLocal(v); return v.set(v.x, v.y, -v.z); };
  const SHORT = 0.1;                                              // the walk ends this far before the opening, which fills the view from there
  // Until those are ready, and wherever the gallery opens as a page of its own, ordinary pictures of the first
  // few stand in, so the doorway never shows anything else. tools/door-still.mjs takes them and prints DOOR.
  const DOOR = [
    { d: 9.40173, at: [-3.64661, 2.07, -8.75865], dir: [0.37242, -0.07353, 0.92515], fov: 20.49871, ring: [11.7, 9.4, 14, 5.675] },
    { d: 3.4, at: [-1.31874, 1.84657, -3.23128], dir: [0.34685, -0.13061, 0.92878], fov: 53.1301, ring: [11.7, 9.4, 14, 5.675] },
    { d: 2.1, at: [-0.81452, 1.79818, -2.03402], dir: [0.3242, -0.17839, 0.92902], fov: 65, ring: [11.7, 9.4, 14, 5.675] },
  ];
  const spots = [], hung = { size: '', stamp: 0, job: 0 };        // spots: metres to go. hung: for which window, and when
  const sizeNow = () => `${stage.clientWidth} ${stage.clientHeight}`;
  const picturesHang = () => seamless() && !!hung.size;
  const eye = new PerspectiveCamera(), tan = (deg) => Math.tan(MathUtils.degToRad(deg / 2));
  function lookFrom(i, at, dir, fov, aspect) {
    eye.fov = fov; eye.aspect = aspect; eye.position.set(at.x, at.y, -at.z); eye.updateProjectionMatrix();
    eye.lookAt(at.x + dir.x, at.y + dir.y, -at.z - dir.z); eye.updateMatrixWorld();
    doorway.material.uniforms.uFrom.value[i].multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
  }
  const doorStills = Promise.all(DOOR.map((_, i) => new TextureLoader().loadAsync(`img/door-${i}.webp`))).then((all) => {
    if (hung.size) return;
    all.forEach((t, i) => {
      const { d, at, dir, fov } = DOOR[i], u = doorway.material.uniforms;
      if (u.uView.value[i]) return;                              // the real one was quicker
      t.wide = t.image.width; t.high = t.image.height; t.fine = (t.high / tan(fov)) / (finish.size.height / tan(camera.fov));
      u.uView.value[i] = t; renderer.initTexture(t);
      lookFrom(i, new Vector3(...at), new Vector3(...dir), fov, 1); u.uRing.value.set(...DOOR[i].ring); spots[i] = d;
    });
    if (!up) doorway.material.uniforms.uMix.value = 1;
  }).catch(() => {});
  async function hangPictures(pause) {
    if (!seamless()) return;
    const job = ++hung.job, u = doorway.material.uniforms, wanted = sizeNow(), stamp = performance.now(), at = new Vector3(), dir = new Vector3();
    pose(1, tmp); door.updateWorldMatrix(true, false);
    const from = atDoor(tmp.pos.clone()), to = atDoor(door.position.clone().setY(LAND_Y)).setZ(-SHORT), far = from.distanceTo(to);
    const list = [far, ...[3.4, 2.1, 1.25, 0.65, 0.25].filter((d) => d < far - 0.5), 0];
    // They are a little wider than the walker's own view, which sways, and a little larger to make up for it.
    const w = stage.clientWidth, h = stage.clientHeight, more = small ? 1.1 : 1.35;
    for (const [i, d] of list.entries()) {
      at.lerpVectors(to, from, d / far);
      const apart = d > 1.9, wide = Math.min(camera.fov + 10, apart ? MathUtils.radToDeg(2 * Math.atan(1.7 / d)) : 180);    // from afar only the door matters
      if (apart) dir.set(0, 1.35, 0.3).sub(at); else dir.set(0, -0.04, 1);
      const seen = glimpse({ at, dir: dir.normalize(), up: new Vector3(0, 1, 0), fov: wide, size: [Math.round((apart ? Math.min(w, h) : w) * more), Math.round(h * more)], now: stamp });
      if (!seen) return;
      const { width, height } = seen.canvas;
      let t = u.uView.value[i];
      if (t?.image !== seen.canvas || t.wide !== width || t.high !== height) {
        t?.dispose(); t = u.uView.value[i] = new CanvasTexture(seen.canvas); t.wide = width; t.high = height;
      }
      t.fine = (height / tan(wide)) / (finish.size.height / tan(camera.fov));
      t.needsUpdate = true; renderer.initTexture(t);
      window.doorStill?.(seen.canvas, { d, at: at.toArray(), dir: dir.toArray(), fov: wide, ring: seen.ring });
      lookFrom(i, at, dir, wide, width / height); u.uRing.value.set(...seen.ring);
      await pause();
      if (job !== hung.job) return;                                // the window has changed meanwhile
    }
    glimpse(null);
    spots.length = 0; spots.push(...list); Object.assign(hung, { size: wanted, stamp });
  }
  function throughDoor(dt) {
    const u = doorway.material.uniforms;
    if (isCovered() || !spots.length) return;
    if (pShown < 0.5) { u.uMix.value = 1; return; }               // still on the way down: it is there before anyone sees the door
    const left = Math.max(0, -SHORT - atDoor(cur.pos.clone()).z);
    let i = spots.findIndex((d) => d <= left); if (i < 0) i = spots.length - 1;
    const share = i ? MathUtils.smoothstep((spots[i - 1] - left) / (spots[i - 1] - spots[i]), 0, 1) : 1;
    // the others only fill in what these two do not show
    u.uShare.value.forEach((_, k, all) => { all[k] = k === i ? Math.max(share, 1e-4) : k === i - 1 ? Math.max(1 - share, 1e-4) : k < spots.length ? 1e-4 : 0; });
    u.uFine.value.forEach((_, k, all) => { if (k < spots.length) all[k] = Math.max(0, Math.log2(u.uView.value[k].fine * (left + 3) / (spots[k] + 3))); });
    u.uMix.value = up ? Math.min(1, u.uMix.value + dt / 0.9) : 1;
  }
  // walk to the door and through it
  let atTheDoor = false;
  async function goThroughDoor() {
    guide.off();
    if (override || atTheDoor) return;
    prepare('art.html', true);
    const late = performance.now() + 9000, set = () => picturesHang() || (!isBuilding() && !seamless()) || performance.now() > late;
    // Where building the gallery would freeze the walk, the visitor stands still for that moment instead.
    // Elsewhere it is built on the way there, and the last steps wait for it (9 seconds at most).
    if (finish.alone && !set()) {
      atTheDoor = true; hint.classList.add('status'); const said = hint.textContent; hint.textContent = 'Opening the gallery…';
      while (!set()) await new Promise((r) => setTimeout(r, 30));
      atTheDoor = false; hint.textContent = said;
      if (override || flying || bookFly || tapeFly || document.querySelector('dialog[open]')) return;
    }
    stage.classList.add('through');
    const start = here(), target = door.position.clone().setY(LAND_Y);
    const dir = target.clone().sub(start.pos).normalize();
    const seen = doorway.material.uniforms.uMix;
    // The gallery shows in the doorway (`throughDoor`), so at the sill the other page takes over the same view in mid-stride.
    walk({ pos: target.addScaledVector(doorDir, -SHORT), dir: doorDir }, PACE, { until: () => set() && (!picturesHang() || seen.value > 0.95), through: dir, then: () => {
      const { amp, phase } = gait.now, way = { pace: override.speed * override.pace, amp, phase, fov: camera.fov, at: atDoor(cur.pos.clone()), dir: inDoor(cur.dir.clone()), stamp: hung.stamp };
      if (picturesHang() && seen.value) { go('art.html', roomAgain, way); return; }
      stage.classList.add('leaving');
      setTimeout(() => go('art.html', roomAgain, way), FADE);
    } });
  }
  document.querySelectorAll('[data-door]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (pShown > 0.9) goThroughDoor();
    else { stage.classList.add('leaving'); setTimeout(() => go('art.html', roomAgain), 600); }
  }));
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    if (takeNote('land')) land();
    roomAgain();
  });

  // ---------- loop ----------
  let last = performance.now(), alive = Infinity, beat = 0, covered = 0, aimed = 0, fetched = false;
  const tmp = { pos: new Vector3(), dir: new Vector3(), roll: 0, fov: 55 };
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    const dtp = Math.min(0.25, (now - last) / 1000);   // the fall keeps time even on slow frames
    last = now;
    const visible = scrollY < fall.offsetTop + fall.offsetHeight;
    // an open library covers the room completely, so leave the graphics card to it
    const library = document.querySelector('dialog.library[open]');
    covered = library ? covered || now : 0;
    if (visible && !document.hidden && !isCovered() && !(covered && now - covered > 700)) {
      readScroll();
      const prev = pShown < 0 ? pTarget : pShown;
      pShown = pShown < 0 ? pTarget : pShown + (pTarget - pShown) * (1 - Math.exp(-dtp / 0.5));
      const v = Math.abs(pShown - prev) / Math.max(dt, 1e-3);
      speed += (v - speed) * Math.min(1, dt * 6);
      if (override) {
        stepWalk(dtp * 1000);
      } else {
        const at = (BACK - BRINK) * walked();
        gait.step(at - stepped, dtp, { stride: 0.66, most: Math.min(1, Math.max(0, 1 - edge * STEP_MS / WALK_MS) * 5) });    // at rest before the look down
        stepped = at;
        pose(pShown, tmp);
        cur.pos.copy(tmp.pos); cur.dir.copy(tmp.dir); cur.roll = tmp.roll;
        if (pShown < 0.15) stand(pShown);
        if (Math.abs(camera.fov - tmp.fov) > 0.01) { camera.fov = tmp.fov; camera.updateProjectionMatrix(); }
      }
      applyPose(dt);
      overlays(pShown);
      if (quay.group.visible = pShown < 0.3 || !stage.classList.contains('ready')) quay.step(frozen === null ? dt : 0);
      // recordings speed up with the fall
      const s = 0.02 + speed * 1.6;
      darkTextures.forEach((t, k) => { t.offset.y = (t.offset.y + dt * s * (0.8 + k * 0.15)) % 1; });
      // projector: reels turn faster as you fall, LEDs blink
      const spin = 1.4 + speed * 40 + (loaded ? 2 : 0);
      proj.reels.forEach((r) => { r.rotation.x -= dt * spin * run.motor; });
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
      beam.set(_from, beamNow.corners, 1.14 - 0.09 * focus);
      beam.uniforms.uSoft.value[1] = 0.24 - 0.09 * focus;      // broad light feathers out, a slide gets a clean edge
      // the lamp breathes with the shutter: small and quick, so it is felt more than seen
      const shutter = flick > 0 ? 0.35 + Math.random() * 0.4
        : reduce ? 1 : 1 - 0.035 * (0.5 + 0.5 * Math.sin(proj.reels[0].rotation.x * 5)) - 0.03 * (0.5 + 0.5 * Math.sin(tt * 23.1) * Math.sin(tt * 7.7));
      const lamp = shutter * run.lamp;
      // a narrow beam is a brighter one: aimed at a single slide the light visibly reaches it
      focus += ((aimAt ? 1 : 0) - focus) * kk;
      // from the edge of the well the room is out of sight in the dark, its light included
      const seen = edge > 0 ? MathUtils.smoothstep(pShown, 0.1, 0.24) : 1;
      dust.visible = seen > 0;
      beam.uniforms.uPower.value = seen * BEAM * lamp * (0.72 + 0.98 * focus);
      beam.uniforms.uFalloff.value = 2.1 + 0.4 * focus;
      bounce.intensity = BOUNCE * lamp;
      bounce.position.lerp(broad.glow, kk);
      floorU.uGlow.value = lamp;
      halo.position.copy(_from); halo.material.opacity = run.lamp * seen;
      proj.glass.material.color.copy(LENS).multiplyScalar(0.15 + 0.85 * run.lamp); halo.scale.setScalar(0.62 * (0.94 + 0.06 * lamp));
      beam.uniforms.uTime.value = moonbeam.uniforms.uTime.value = tt % 10000;
      // shadows are redrawn only when something that casts them has moved
      const moving = tapeFly || drag || flick > 0 || run.bump > 0 || spare.userData.fly || tapes.some((t) => t.userData.fly || (t.userData.out > 0 && t.userData.out < 1));
      if (moving) shelfSpot.shadow.needsUpdate = true;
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
        if (m.userData.src) m.material.color.multiplyScalar(0.3 + 0.7 * run.lamp);
      });
      stepTapes(now);
      guide.step(now);
      clock.step();
      stepLife(now);
      stepBook(now);
      // the lamp over the shelf glares off its brass sign from close by, so it is turned down on the way
      const close = override?.shelf ? 1 : 0;
      if (near !== close) { near += (close - near) * (1 - Math.exp(-dt / 0.3)); if (Math.abs(close - near) < 0.002) near = close; shelfSpot.intensity = shelfLight * (1 - 0.6 * near); }
      stepFlying(now);
      // in a still room only the projector's reels turn; a book sliding out or the last hair of a
      // turn of the projector means the still part of the shadow is out of date too
      const aim = proj.group.rotation.y + proj.head.rotation.x;
      if (shelfSpot.shadow.needsUpdate || Math.abs(aim - aimed) > 2e-5) { keyShadow.stale(); aimed = aim; }
      if (moving || turned) keyShadow.redraw(false);
      else if (finish.level === 0 && pShown > 0.6 && beat % 2 === 0 && !override?.through) keyShadow.redraw(true);
      throughDoor(dt);
      finish.hold(!!override || isBuilding());
      finish.render(now);
      // while nothing is going on, make the library and then the gallery ready
      if (pTarget === 0 && pShown < 0.002 && edge === 0 && roomReady && now - alive > 1500) prepare('art.html');
      if (pShown > 0.98 && roomReady && !flying && !bookFly && !override && !drag && !tapeFly) {
        quiet ||= performance.now();
        const still = performance.now() - quiet;
        if (still > 700 && finish.level === 0) readyLibrary();
        if (still > 1300) prepare('art.html');
      }
      if (!fetched && pShown > 0.98) { fetched = true; keepsakesAhead(); setTimeout(fetchAhead, 1500, 'art.html', artworks.slice(0, 6).map((a) => a.src)); }
    } else finish.pause();
    requestAnimationFrame(frame);
  }

  // coming back from the art hallway: land at the bottom, by the door
  function land() {
    intro = rise = null;
    pTarget = 1; pShown = 1;
    document.documentElement.classList.add('falling');
    ask();
  }
  if (!atTop) {
    history.replaceState(null, '', location.pathname);
    land();
  }
  // The cat is far below the opening view, so she may arrive after it.
  cat.group.visible = false;
  // Preparing the light on everything takes a graphics card seconds the first time. The room at
  // the bottom is lost in the dark from the top, so the opening goes first and the room follows.
  const below = [], above = [], size = new Box3();
  if (atTop && !upFront) {
    scene.updateMatrixWorld(true);
    scene.traverse((o) => { if (o.material) (size.setFromObject(o).max.y < FLOOR + 4.5 ? below : above).push([o, o.layers.mask]); });
    below.forEach(([o]) => { o.layers.mask = 0; });
  }
  const opening = finish.compile(atTop && !upFront ? above.map(([o]) => o) : null);
  loads.push(opening);
  // not before the opening is up: the graphics card would work on both and show neither
  let prepareRoom = null;
  const roomIn = !atTop || upFront ? opening : new Promise((r) => { prepareRoom = () => setTimeout(r, 60); }).then(() => finish.compile()).then(() => {
    below.forEach(([o, mask]) => { o.layers.mask = mask; });
    shelfSpot.shadow.needsUpdate = true; keyShadow.redraw(false); finish.joined();
  });
  roomIn.then(() => { roomReady = true; });
  const catIn = Promise.all([cat.ready, roomIn]).then(() => finish.compile()).then(() => { cat.group.visible = true; shelfSpot.shadow.needsUpdate = true; keyShadow.redraw(false); finish.joined(); }).catch(() => {});
  if (!atTop || upFront) loads.push(catIn);
  // the gallery: its pictures for the doorway are taken as soon as it is built, and again for a new window size
  let hangNow = null;
  const galleryIn = new Promise((r) => { hangNow = r; });
  const unhurried = () => new Promise((r) => setTimeout(r, upFront && !up ? 0 : 50));
  addEventListener('gallery', () => { if (hung.size !== sizeNow()) hangPictures(unhurried).then(hangNow); });
  let resized = 0;
  addEventListener('resize', () => { clearTimeout(resized); resized = setTimeout(() => { if (hung.size && hung.size !== sizeNow() && !override && !isCovered()) hangPictures(unhurried); }, 500); });
  whileCalm(() => (pShown > 0.002 && pShown < 0.98) || !!(rise || override || flying || bookFly || tapeFly || drag));
  if (upFront) prepare('art.html');
  // Until then a film of this very view plays (`.still` in index.html). The harbour goes on from where it has got to.
  function takeOver() {
    const film = document.querySelector('.still video');
    if (!film?.classList.contains('on') || frozen !== null) return;
    quay.at(film.currentTime);
    setTimeout(() => film.remove(), 1500);
  }
  // at the top a slow connection does not hold the view back: screens light up as slides arrive
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // but the city across the water has to be there; the still picture stands in for it meanwhile
  const shore = atTop ? Promise.race([quay.loaded, wait(15000)]) : null;
  shore?.then(quay.catComes);
  const enough = upFront ? [opening.then(() => wait(2500)), wait(15000)] : [atTop ? opening.then(() => wait(250)) : wait(4000), wait(4000)];
  Promise.all([shore, Promise.race([Promise.all(loads), ...enough])]).then(async () => {
    readScroll();
    if (upFront) {
      finish.render(performance.now()); await finish.settled();      // sends the whole room to the graphics card
      if ((isBuilding() || seamless()) && !picturesHang()) await Promise.race([galleryIn, wait(5000)]);
      behindStill(false);
    }
    requestAnimationFrame((t) => { last = alive = t; up = true; takeOver(); frame(t); stage.classList.add('ready'); prepareRoom?.(); Promise.all(loads).then(otherSlides); if (wanted) begin(); });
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
      const g = indexed(o.geometry);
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
  add(head, new CircleGeometry(0.068, 32), new MeshStandardMaterial({ color: 0x0c1418, roughness: 0.05, metalness: 0.2 }), 0, lensH, bodyD / 2 + 0.262);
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
  let leader;
  // film from each reel down to sprocket rollers at the gate
  const rollers = [[-0.07, bodyH + 0.02, 0.08], [-0.07, bodyH + 0.02, -0.1]];
  rollers.forEach(([x, y, z]) => { const c = add(head, new CylinderGeometry(0.022, 0.022, 0.04, 16), chrome, x, y, z); c.rotation.z = Math.PI / 2; });
  [[0.17, 0.2, 0], [-0.2, 0.22, 1]].forEach(([z, r, k]) => {
    const cy = bodyH + 0.24 + r - 0.12;
    const pts = [new Vector3(0, cy - r * 0.74, z + (k ? 0.04 : -0.04)), new Vector3(0, (cy + rollers[k][1]) / 2, (z + rollers[k][2]) / 2), new Vector3(0, rollers[k][1] + 0.022, rollers[k][2])];
    const tube = add(head, new TubeGeometry(new CatmullRomCurve3(pts), 16, 0.004, 4), filmMat, -0.07, 0, 0);
    tube.scale.x = 2.5;
    if (!k) {
      // the coloured leader that is drawn through when a project's reel goes on
      leader = add(head, new TubeGeometry(new CatmullRomCurve3(pts), 40, 0.0052, 6), new MeshStandardMaterial({ roughness: 0.35, metalness: 0.1 }), -0.07, 0, 0);
      leader.scale.x = 2.7; leader.visible = false;
    }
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
  bake(head, new Set([...reels, ...leds, ...levels, glass, glow, leader]));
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
  return { group, head, glass, reels, leds, levels, lensY, leader, steel: st };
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
function reelPlate(r, inner = 0.3) {
  const sh = new Shape(); sh.absarc(0, 0, r, 0, Math.PI * 2, false);
  for (let i = 0; i < 5; i++) {
    const a0 = (i / 5) * Math.PI * 2 + 0.18, a1 = a0 + (Math.PI * 2) / 5 - 0.36;
    const hole = new Path();
    hole.absarc(0, 0, r * 0.86, a0, a1, false);
    hole.absarc(0, 0, r * inner, a1, a0, true);
    sh.holes.push(hole);
  }
  const g = new ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 1, curveSegments: 40 });
  g.translate(0, 0, -0.003);
  return g;
}

// a project's film reel: the same five-window steel plates as the projector, an enamelled rim
// in the project's colour, film wound turn on turn, and a printed label round the spindle hole
function buildTape(color, [big, small], st, env) {
  const t = new Object3D(), r = TAPE_R, half = 0.042;
  const worn = (o) => new MeshStandardMaterial({ map: st.map, roughnessMap: st.surf, envMap: env, envMapIntensity: 1.5, ...o });
  const plate = worn({ color: 0xb4bac0, roughness: 0.62, metalness: 0.68 });
  const chrome = worn({ color: 0xa9adb2, roughness: 0.5, metalness: 1 });
  const enamel = new MeshStandardMaterial({ color: new Color(color).multiplyScalar(0.8), roughness: 0.3, metalness: 0.25, envMap: env, envMapIntensity: 1.2, emissive: color, emissiveIntensity: 0.07 });
  const film = new MeshStandardMaterial({ color: 0x6b4526, roughness: 0.36, metalness: 0.2, envMap: env, side: DoubleSide });
  const dark = new MeshStandardMaterial({ color: 0x08090a, roughness: 0.8 });
  const add = (geo, mat, x, y, z, flat = false) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); if (flat) m.rotation.x = Math.PI / 2; t.add(m); return m; };

  // the wound film: a stepped side, so each turn catches its own line of light
  const pack = [], turns = 13, inner = r * 0.3, outer = r * 0.8;
  for (let k = 0; k <= turns * 2; k++) pack.push(new Vector2(inner + ((outer - inner) * k) / (turns * 2), half - 0.009 - (k % 2) * 0.0022));
  const edge = pack.map((p) => new Vector2(p.x, -p.y)).reverse();
  add(new LatheGeometry([...edge, ...pack, edge[0]], 56), film, 0, 0, 0, true);

  const face = reelPlate(r, 0.64);
  for (const s of [-1, 1]) {
    add(face, plate, 0, 0, s * half);
    add(new TorusGeometry(r, 0.0078, 10, 72), enamel, 0, 0, s * half);
    add(new CylinderGeometry(r * 0.645, r * 0.665, 0.006, 56), chrome, 0, 0, s * (half + 0.006), true);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;                    // a rivet on each spoke
      add(new SphereGeometry(0.0058, 10, 6), chrome, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, s * (half + 0.004));
    }
    add(new TorusGeometry(0.0165, 0.0042, 8, 28), chrome, 0, 0, s * (half + 0.0105));
    add(new CircleGeometry(0.0155, 24), dark, 0, 0, s * (half + 0.0112)).rotation.y = s < 0 ? Math.PI : 0;
  }

  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const tx = new CanvasTexture(c); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 8;
  const print = () => {
    g.fillStyle = color; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#0d1116'; g.beginPath(); g.arc(128, 128, 119, 0, Math.PI * 2); g.fill();
    g.strokeStyle = color; g.globalAlpha = 0.5; g.lineWidth = 2; g.beginPath(); g.arc(128, 128, 107, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1;
    g.textAlign = 'center';
    g.fillStyle = '#ede6d8'; g.font = '800 72px "Big Shoulders", "Arial Narrow", sans-serif'; g.fillText(big, 128, 99, 176);
    g.fillStyle = color; g.font = '600 29px "Plex", sans-serif';
    small.split(' ').slice(0, 2).forEach((w, k) => g.fillText(w, 128, 177 + k * 29, 124));
    tx.needsUpdate = true;
  };
  print(); document.fonts?.ready.then(print);
  const label = new MeshStandardMaterial({ map: tx, roughness: 0.55, metalness: 0.1, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.16 });
  for (const s of [-1, 1]) add(new CircleGeometry(r * 0.63, 56), label, 0, 0, s * (half + 0.0094)).rotation.y = s < 0 ? Math.PI : 0;
  bake(t);

  // the loose end: a strip with sprocket holes that leaves the pack and curls on the shelf
  const curl = new CatmullRomCurve3([[-0.02, -0.146], [0.05, -0.155], [0.12, -0.166], [0.19, -0.172], [0.235, -0.15], [0.225, -0.118], [0.2, -0.122]].map(([x, y]) => new Vector3(x, y, 0)));
  const N = 40, wide = 0.056, pos = [], uv = [], idx = [];
  curl.getSpacedPoints(N).forEach((p, k) => {
    pos.push(p.x, p.y, -wide / 2, p.x, p.y, wide / 2); uv.push(k / 2, 0, k / 2, 1);
    if (k < N) idx.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2);
  });
  const strip = new BufferGeometry();
  strip.setAttribute('position', new Float32BufferAttribute(pos, 3)); strip.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  strip.setIndex(idx); strip.computeVertexNormals();
  const holes = canvasTex(32, 128, (h) => {
    h.fillStyle = '#fff'; h.fillRect(0, 0, 32, 128); h.fillStyle = '#000';
    h.fillRect(9, 8, 14, 14); h.fillRect(9, 106, 14, 14);
  });
  holes.wrapS = RepeatWrapping;
  const tail = new Mesh(strip, new MeshStandardMaterial({ color: 0x5a3a20, roughness: 0.3, metalness: 0.2, envMap: env, side: DoubleSide, alphaMap: holes, transparent: true }));
  t.add(tail);
  t.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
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
