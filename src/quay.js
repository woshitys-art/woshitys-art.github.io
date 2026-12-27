// Where the visitor arrives: a quay in Singapore's harbour at night, with the mouth of the well in the
// ground. The city, the port cranes and a container ship stand across the water, the same ones the
// hallway's windows look out on (harbour.js). No real lights are added, so nothing in the room below
// changes: the light of two lamps, the moon and the well is worked out here, once for the things
// that stand on the quay and per pixel for its wet concrete.
import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CanvasTexture, Color, CylinderGeometry, Float32BufferAttribute, Group, LatheGeometry,
  Mesh, MeshBasicMaterial, Path, PlaneGeometry, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, Sprite, SpriteMaterial,
  SRGBColorSpace, Texture, TextureLoader, TorusGeometry, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';
import { behind } from './lean.js';
import { SHORE } from './harbour.js';
import { canvasTex, mulberry } from './textures.js';

const EDGE = 8.4;                                  // how far from the middle of the well the quay ends
const LAMPS = [[-6.2, 4.3, 5.4], [8.6, 4.3, 6.2]]; // to the right and left of the view, metres above the quay
const MOON_AZ = 15, MOON_EL = 11.5;                // degrees to the right of straight ahead, and up
const rad = Math.PI / 180;
const MOON = new Vector3(-Math.sin(MOON_AZ * rad) * Math.cos(MOON_EL * rad), Math.sin(MOON_EL * rad), Math.cos(MOON_AZ * rad) * Math.cos(MOON_EL * rad));
const v3 = (a) => `vec3(${[...a].map((n) => n.toFixed(4)).join(', ')})`;

export function makeQuay({ y, hole, concrete, noise, small, from = 0 }) {
  const group = new Group(), uTime = { value: from };
  group.position.y = y;

  // ---------- sky, city and sea ----------
  // everything is placed by direction, so it stands still in the distance while the visitor walks
  const sky = new Mesh(new SphereGeometry(90, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), new ShaderMaterial({
    side: 1, depthWrite: false, uniforms: { uNoise: { value: noise }, uTime },
    vertexShader: 'varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
    fragmentShader: `varying vec3 vW; uniform sampler2D uNoise; uniform float uTime;

      #define FOOT 0.0
      #define ALIVE uTime
      ${SHORE}
      void main(){
        vec3 d = normalize(vW - cameraPosition);
        vec2 a = degrees(vec2(atan(-d.x, d.z), asin(clamp(d.y, -1.0, 1.0))));       // to the right of straight ahead, and up
        float one = max(fwidth(a.y), 0.004);
        vec2 p = vec2((a.x - 11.0) * 0.46, a.y * 0.46);            // the far shore is nearer than it is from the hallway
        px = one * 0.46;
        p.x = mod(p.x + 14.0, 34.0) - 14.0;
        vec3 haze = vec3(0.040, 0.068, 0.165);
        vec3 c = mix(haze * 0.85, vec3(0.004, 0.008, 0.030), smoothstep(0.0, 24.0, a.y));
        c += vec3(0.060, 0.034, 0.016) * exp(-max(a.y, 0.0) * 0.22);       // the glow of the city on the air
        vec2 m = vec2((a.x - ${MOON_AZ.toFixed(1)}) * cos(radians(a.y)), a.y - ${MOON_EL.toFixed(1)}) * 0.07;
        // measured on the screen, so the moon is round wherever it stands in the view
        vec2 mx = dFdx(m), my = dFdy(m); m = vec2(m.x * my.y - m.y * my.x, m.y * mx.x - m.x * mx.y) / (mx.x * my.y - mx.y * my.x) * length(my);
        float r = length(m);
        if (a.y > 0.0) {
          vec2 cell = a * 0.62, at = floor(cell); float k = hash2(at);
          vec2 star = fract(cell) - vec2(0.2 + 0.6 * hash2(at + 7.0), 0.2 + 0.6 * hash2(at + 19.0));
          c += vec3(0.62, 0.72, 0.95) * step(0.74, k) * (0.12 + 0.88 * pow(max(k - 0.74, 0.0) / 0.26, 3.0)) * exp(-dot(star, star) / pow(max(0.034, one * 0.45), 2.0)) * smoothstep(4.0, 14.0, a.y) * smoothstep(0.16, 0.5, r)
            * (0.72 + 0.28 * sin(uTime * (1.2 + 2.6 * hash2(at + 3.0)) + k * 90.0));
          // an aeroplane on its way to Changi: a steady red light, and a white one that flashes
          vec2 fly = a - vec2(mod(uTime * 1.15 + 74.0, 140.0) - 70.0, 0.0); fly.y -= 14.6 - 0.030 * (a.x + 70.0);
          float blip = max(one * 0.8, 0.045), beat = fract(uTime * 0.8);
          c += vec3(0.8, 0.12, 0.08) * exp(-dot(fly, fly) / (blip * blip)) + vec3(1.0) * exp(-dot(fly - vec2(0.16, 0.0), fly - vec2(0.16, 0.0)) / (blip * blip)) * smoothstep(0.12, 0.0, abs(beat - 0.12));
          float cloud = smoothstep(0.50, 0.76, texture2D(uNoise, a * vec2(0.0085, 0.034) + vec2(0.13 + uTime * 0.0013, 0.41)).r) * smoothstep(4.0, 11.0, a.y);
          c += vec3(0.40, 0.56, 0.92) * (0.20 * exp(-r * r * 16.0) + 0.075 * exp(-r * 2.0));
          float face = 0.80 - 0.24 * smoothstep(0.45, 0.7, texture2D(uNoise, m * 2.3 + 0.37).r), e = one * 0.07;
          c = mix(c, vec3(0.90, 0.94, 1.0) * face, 1.0 - smoothstep(0.105 - e, 0.105 + e, r));
          c = mix(c, vec3(0.05, 0.078, 0.17) + vec3(0.20, 0.27, 0.42) * exp(-r * 4.5), cloud * 0.6);
        } else {
          // the sea: ripples that close up towards the horizon, the moon's road, the lights of the shore drawn out
          float deep = -a.y, z = 1.0 / (deep + 0.35), t = uTime * 0.03;
          float ripple = texture2D(uNoise, vec2(a.x * 0.010 * (1.0 + z) + t * 0.4, z * 2.6 + t)).r * 0.45 + texture2D(uNoise, vec2(a.x * 0.026 - t * 0.6, z * 9.0 + deep * 0.16 - t)).r * 0.55;
          c = mix(haze * 0.72, vec3(0.012, 0.024, 0.075), smoothstep(0.0, 22.0, deep)) * (0.72 + 0.56 * ripple);
          float road = (a.x - ${MOON_AZ.toFixed(1)}) / (1.1 + deep * 0.34); road = exp(-road * road);
          c += vec3(0.42, 0.55, 0.80) * road * smoothstep(0.45, 0.62, ripple) * 0.75 * exp(-deep * 0.05);
          float lane = hash(floor(p.x / 0.6) + 2.0), across = (fract(p.x / 0.6) - 0.5) * 5.0;
          c += vec3(0.50, 0.31, 0.13) * step(0.5, lane) * exp(-across * across) * exp(-deep * 0.42) * smoothstep(0.40, 0.6, ripple) * 0.75;
        }
        if (a.y < 0.0) {
          // a small boat crosses nearer by, and a buoy blinks; both rock on the swell
          vec2 b = a - vec2(34.0 - mod(uTime * 0.62 + 20.0, 80.0), -2.55 + 0.035 * sin(uTime * 1.1));
          b.y -= b.x * 0.03 * sin(uTime * 0.9);
          float one2 = px; px = one;
          float hull = max(fill(max(abs(b.y - 0.13) - 0.13, abs(b.x) - 0.85 - b.y * 0.5)), max(box(b, vec2(-0.1, 0.2), vec2(0.55, 0.52)), line(b, vec2(0.2, 0.5), vec2(0.2, 0.95), 0.018)));
          c += vec3(0.95, 0.52, 0.2) * 0.5 * exp(-b.x * b.x * 9.0) * smoothstep(0.02, -0.05, b.y) * exp(min(b.y, 0.0) * 1.5) * (0.35 + 0.65 * smoothstep(-0.3, 0.6, sin(b.y * 26.0 + uTime * 2.4 + sin(b.x * 9.0))));
          c = mix(c, vec3(0.008, 0.012, 0.028), hull);
          c += vec3(1.0, 0.62, 0.28) * (box(b, vec2(0.0, 0.31), vec2(0.4, 0.43)) * 0.8 + lamp(b, vec2(0.2, 0.98), 0.07));
          vec2 u = a - vec2(1.5, -3.5 + 0.05 * sin(uTime * 1.3 + 1.0));
          float on = smoothstep(0.55, 0.95, sin(uTime * 1.9));
          c = mix(c, vec3(0.010, 0.012, 0.024), max(fill(max(abs(u.y - 0.12) - 0.12, abs(u.x) - 0.2 + u.y * 0.35)), line(u, vec2(0.0, 0.2), vec2(0.0, 0.5), 0.03)));
          c += vec3(1.0, 0.13, 0.07) * on * (lamp(u, vec2(0.0, 0.56), 0.08) + 0.13 * lamp(u, vec2(0.0, 0.56), 0.55) + 0.4 * exp(-u.x * u.x * 60.0) * smoothstep(0.0, -0.1, u.y) * exp(min(u.y, 0.0) * 2.0) * smoothstep(-0.2, 0.7, sin(u.y * 24.0 + uTime * 2.2)));
          px = one2;
        }
        c = mix(c, haze * 0.12, box(p, vec2(-99.0, 0.0), vec2(99.0, 0.09)));      // the far quays
        if (p.y > -1.2 && p.y < 4.2) shore(p, haze, c);
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  group.add(behind(sky, 'outside'));

  // ---------- the wet concrete ----------
  const flat = new Shape(); flat.moveTo(-30, -20); flat.lineTo(30, -20); flat.lineTo(30, EDGE); flat.lineTo(-30, EDGE); flat.closePath();
  const mouth = new Path(); mouth.absarc(0, 0, hole, 0, Math.PI * 2, true); flat.holes.push(mouth);
  const ground = new Mesh(new ShapeGeometry(flat, 96), new ShaderMaterial({
    side: 2, uniforms: { uMap: { value: concrete.map }, uSurf: { value: concrete.surf }, uNoise: { value: noise }, uTime },
    vertexShader: 'varying vec3 vW; varying vec2 vP; void main(){ vP = position.xy; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
    fragmentShader: `varying vec3 vW; varying vec2 vP; uniform sampler2D uMap, uSurf, uNoise; uniform float uTime;
      void main(){
        vec3 eye = normalize(vW - cameraPosition), P = vec3(vP.x, 0.0, vP.y);
        float r = length(vP);
        vec3 stone = texture2D(uMap, vP * 0.155 + 0.5).rgb * 0.62;
        vec2 grit = texture2D(uSurf, vP * 0.62).rg;
        stone *= 0.72 + 0.5 * grit.r;
        // rain that has not dried: broad shallow puddles, and damp round them
        float n = texture2D(uNoise, vP * 0.061 + vec2(0.31, 0.12)).r + 0.16 * (texture2D(uNoise, vP * 0.33).r - 0.5);
        float damp = smoothstep(0.36, 0.60, n), pool = smoothstep(0.565, 0.655, n) * smoothstep(${(hole + 0.1).toFixed(2)}, ${(hole + 0.7).toFixed(2)}, r);
        // a worn safety line round the mouth, and one along the edge
        float wear = smoothstep(0.30, 0.52, texture2D(uNoise, vP * 0.9).r + 0.25 * grit.r - 0.08), w = fwidth(r), wy = fwidth(vP.y);
        float line = max(1.0 - smoothstep(0.045 - w, 0.045 + w, abs(r - ${(hole + 0.46).toFixed(2)})), 1.0 - smoothstep(0.06 - wy, 0.06 + wy, abs(vP.y - ${(EDGE - 0.75).toFixed(2)})));
        stone = mix(stone, vec3(0.62, 0.36, 0.07), line * wear * 0.85);
        stone *= mix(1.0, 0.55, damp);
        vec2 tilt = (texture2D(uNoise, vP * 1.7).rg - 0.5) * mix(0.16, 0.012, pool);
        tilt += (texture2D(uNoise, vP * 0.8 + vec2(uTime * 0.021, -uTime * 0.016)).rg - 0.5) * 0.022 * pool;      // a breath of wind on the puddles
        vec3 up = normalize(vec3(tilt.x, 1.0, tilt.y)), rr = reflect(eye, up);
        float gloss = mix(14.0, 420.0, pool), shine = mix(0.10 + 0.25 * damp, 1.0, pool);
        float fres = 0.03 + 0.97 * pow(clamp(1.0 + dot(eye, up), 0.0, 1.0), 5.0);
        vec3 c = stone * vec3(0.030, 0.043, 0.085);                             // the sky
        c += stone * vec3(0.10, 0.15, 0.27) * ${MOON.y.toFixed(3)} * 1.6;
        vec3 mirror = mix(vec3(0.050, 0.070, 0.15), vec3(0.008, 0.013, 0.045), smoothstep(0.0, 0.55, rr.y)) + vec3(0.09, 0.05, 0.022) * exp(-max(rr.y, 0.0) * 16.0);
        {                                                                       // lit windows across the water, drawn out
          float a = degrees(atan(-rr.x, rr.z)) * 0.77, lane = floor(a), s = fract(sin(lane * 91.345) * 47453.5453), k = (fract(a) - 0.5) * 4.0;
          mirror += vec3(0.62, 0.38, 0.16) * step(0.45, s) * exp(-k * k) * exp(-max(rr.y, 0.0) * mix(5.0, 11.0, s)) * pool;
        }
        mirror += vec3(0.55, 0.68, 0.95) * pow(max(0.0, dot(rr, ${v3(MOON)})), gloss) * 1.4;
        ${LAMPS.map((l) => `{ vec3 to = ${v3(l)} - P; float d2 = dot(to, to); vec3 L = to / sqrt(d2);
          c += stone * vec3(1.0, 0.56, 0.22) * 9.0 * L.y * L.y / d2;
          mirror += vec3(1.0, 0.60, 0.26) * pow(max(0.0, dot(rr, L)), gloss * 1.6) * 2.2; }`).join('\n        ')}
        c += mirror * fres * shine;
        // the light strip under the lip of the well spills over the edge
        float out_ = r - ${hole.toFixed(2)};
        c += stone * vec3(1.0, 0.50, 0.16) * (0.95 * exp(-out_ / 0.2) + 0.34 * exp(-out_ / 0.95));
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  ground.rotation.x = Math.PI / 2;                 // the shape's own x and y are then the world's x and z
  group.add(ground);

  // ---------- what stands on it, with its light painted on ----------
  const n = new Vector3(), at = new Vector3(), to = new Vector3(), LAMP = new Color(1, 0.56, 0.22);
  function lit(geo, paint, shine = 1) {
    const P = geo.attributes.position, N = geo.attributes.normal, base = new Color(paint), out = [];
    for (let i = 0; i < P.count; i++) {
      at.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i);
      const sky = 0.55 + 0.45 * n.y, moon = Math.max(0, n.dot(MOON)) * shine;
      let R = 0.026 * sky + 0.26 * moon, G = 0.038 * sky + 0.35 * moon, B = 0.078 * sky + 0.56 * moon;
      for (const l of LAMPS) {
        to.set(...l).sub(at); const d2 = Math.max(0.25, to.lengthSq()), k = (5.2 * Math.max(0, to.dot(n) / Math.sqrt(d2))) / d2;
        R += k * LAMP.r; G += k * LAMP.g; B += k * LAMP.b;
      }
      const low = 0.45 + 0.55 * Math.min(1, at.y / 0.5);                       // darker where things meet the ground
      out.push(base.r * R * low, base.g * G * low, base.b * B * low);
    }
    geo.setAttribute('color', new Float32BufferAttribute(out, 3));
    return geo.index ? geo.toNonIndexed() : geo;
  }

  // containers: twenty feet long, ribbed, in the ship's faded colours
  const ribs = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#dcdcdc'; g.fillRect(0, 0, w, h);
    for (let x = 14; x < w - 14; x += 22) {
      const l = g.createLinearGradient(x, 0, x + 22, 0);
      [[0, '#fff'], [0.36, '#f0f0f0'], [0.46, '#6e6e6e'], [0.62, '#8a8a8a'], [0.9, '#a6a6a6'], [1, '#fff']].forEach(([k, c]) => l.addColorStop(k, c));
      g.fillStyle = l; g.fillRect(x, 0, 22, h);
    }
    const rnd = mulberry(21);
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(40,24,14,${rnd() * 0.22})`; g.fillRect(rnd() * w, h * (0.1 + rnd() * 0.5), 1 + rnd() * 3, h * rnd() * 0.5); }
    g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, w, 13); g.fillRect(0, h - 15, w, 15); g.fillRect(0, 0, 13, h); g.fillRect(w - 13, 0, 13, h);
    g.fillStyle = 'rgba(0,0,0,.75)'; g.fillRect(0, 13, w, 3); g.fillRect(0, h - 18, w, 3); g.fillRect(0, 0, w, 2); g.fillRect(0, h - 2, w, 2);
    for (const [x, y] of [[0, 0], [w - 13, 0], [0, h - 15], [w - 13, h - 15]]) { g.fillStyle = '#5a5a5a'; g.fillRect(x, y, 13, 15); g.fillStyle = '#111'; g.fillRect(x + 4, y + 4, 5, 7); }
  });
  ribs.anisotropy = 8;
  const box = (x, z, level, turn, paint) => {
    const g = new BoxGeometry(6.06, 2.58, 2.44, 10, 4, 4);
    g.rotateY(turn); g.translate(x, 1.3 + level * 2.6, z);
    return lit(g, paint);
  };
  const RUST = '#9c5236', TEAL = '#336a6c', SAND = '#b8985f', BLUE = '#3a5680', RED = '#8c4038', GREY = '#a9a498';
  const stacks = new Mesh(mergeGeometries([
    box(-11.0, 6.9, 0, 0.05, TEAL), box(-11.2, 6.95, 1, 0.03, RUST),
    box(-14.6, 3.6, 0, 0.02, BLUE), box(-14.5, 3.6, 1, 0.04, SAND), box(-14.7, 3.5, 2, 0.02, RED),
    box(-17.4, 6.9, 0, 0.0, RED), box(-17.5, 6.9, 1, 0.02, GREY), box(-17.4, 6.9, 2, 0.0, TEAL),
    box(14.0, 6.8, 0, -0.04, RUST), box(14.1, 6.8, 1, -0.02, BLUE), box(20.3, 6.8, 0, 0, GREY), box(20.3, 6.8, 1, 0, TEAL),
  ]), new MeshBasicMaterial({ map: ribs, vertexColors: true }));
  group.add(stacks);

  // kerb, bollards and lamp posts
  const parts = [];
  const put = (g, x, py, z, paint, shine) => parts.push(lit(g.translate(x, py, z), paint, shine));
  for (let x = -28; x < 28; x += 2) put(new BoxGeometry(2, 0.2, 0.42, 4, 1, 1), x + 1, 0.1, EDGE - 0.2, '#8f8a80');
  const bollard = [[0, 0.56], [0.2, 0.555], [0.255, 0.52], [0.265, 0.46], [0.24, 0.4], [0.15, 0.35], [0.135, 0.2], [0.17, 0.06], [0.27, 0.03], [0.28, 0]].reverse().map(([x, h]) => new Vector2(x, h));
  const POSTS = [-9.2, -4.1, 1.0, 6.1, 11.2];
  for (const x of POSTS) put(new LatheGeometry(bollard, small ? 14 : 24), x, 0, EDGE - 1.25, '#4a4d52', 1.5);
  // a mooring rope lies round two of them
  for (const x of [POSTS[1], POSTS[3]]) for (let i = 0; i < 3; i++) put(new TorusGeometry(0.175 + 0.01 * (i % 2), 0.026, 5, 20).rotateX(Math.PI / 2 + 0.05 * (i - 1)), x, 0.13 + i * 0.05, EDGE - 1.25, '#a08a62');
  const shade = [[0.03, 0.16], [0.06, 0.13], [0.2, 0.02], [0.21, 0]].reverse().map(([x, h]) => new Vector2(x, h));
  LAMPS.forEach(([x, h, z]) => {
    const s = Math.sign(x), post = x + s * 0.75;
    put(new CylinderGeometry(0.045, 0.065, h + 0.35, 10), post, (h + 0.35) / 2, z, '#3b3f45', 1.5);
    put(new CylinderGeometry(0.13, 0.15, 0.3, 12), post, 0.15, z, '#3b3f45', 1.5);
    put(new CylinderGeometry(0.025, 0.025, 0.78, 8).rotateZ(Math.PI / 2), x + s * 0.38, h + 0.3, z, '#3b3f45', 1.5);
    put(new LatheGeometry(shade, 20), x, h + 0.08, z, '#3b3f45', 1.5);
  });
  group.add(new Mesh(mergeGeometries(parts.map((g) => { const o = new BufferGeometry(); for (const k of ['position', 'color']) o.setAttribute(k, g.getAttribute(k)); return o; })), new MeshBasicMaterial({ vertexColors: true, side: 2 })));

  const bulbs = new MeshBasicMaterial({ color: new Color(3.2, 1.9, 0.85), fog: false });
  const c = document.createElement('canvas'); c.width = c.height = 128;
  { const g = c.getContext('2d'), l = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    [[0, 'rgba(255,214,150,.85)'], [0.07, 'rgba(255,190,112,.36)'], [0.18, 'rgba(255,165,84,.13)'], [0.4, 'rgba(255,150,66,.045)'], [0.7, 'rgba(255,145,58,.012)'], [1, 'rgba(255,140,50,0)']].forEach(([k, s]) => l.addColorStop(k, s));
    g.fillStyle = l; g.fillRect(0, 0, 128, 128); }
  const light = new CanvasTexture(c); light.colorSpace = SRGBColorSpace;
  const halo = new SpriteMaterial({ map: light, blending: AdditiveBlending, transparent: true, depthWrite: false, fog: false });
  LAMPS.forEach(([x, h, z]) => {
    const b = new Mesh(new SphereGeometry(0.085, 14, 10), bulbs); b.position.set(x, h + 0.05, z);
    const s = new Sprite(halo); s.position.set(x, h + 0.03, z); s.scale.setScalar(4.2);
    group.add(b, s);
  });

  // Bastet keeps watch on a bollard. Her picture is fetched when the opening is up
  const coat = new MeshBasicMaterial({ transparent: true, alphaTest: 0.4, map: new Texture(), color: new Color(0.34, 0.33, 0.4), fog: false });
  const cat = new Mesh(new PlaneGeometry(1, 1), coat);
  cat.visible = false;
  let sits = null, ear = null, tall = 1;
  function catComes() {
    const get = (name, then) => new TextureLoader().load(`img/keep/${name}.webp`, (t) => { t.colorSpace = SRGBColorSpace; then(t); });
    get('cat-ear', (t) => { ear = t; });
    get('cat', (t) => {
      sits = coat.map = t;
      const h = 0.62; tall = h; cat.scale.set((h * t.image.width) / t.image.height, h, 1);
      cat.position.set(POSTS[1], 0.55 + h / 2, EDGE - 1.27); cat.rotation.y = Math.PI; cat.visible = true;
    });
  }
  group.add(cat);

  return { group, catComes, step(dt) {
    const t = uTime.value += dt;
    if (!sits) return;
    // she breathes, and flicks an ear, as she does on the shelf
    cat.scale.y = tall * (1 + 0.012 * Math.sin(t * 1.4)); cat.position.y = 0.55 + cat.scale.y / 2;
    const m = t % 8.7; coat.map = ear && ((m > 6 && m < 6.18) || (m > 6.4 && m < 6.6)) ? ear : sits;
  } };
}
