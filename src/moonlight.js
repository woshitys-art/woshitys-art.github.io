// Tall arched windows in the outer wall of the hallway, one between each two paintings, and the
// moonlight that comes through them. No real lights are added: the wall is cut, the floor works out for each pixel
// whether it can see the moon through a pane, and the paintings are never touched.
import {
  BoxGeometry, BufferGeometry, Color, DstAlphaFactor, ExtrudeGeometry, Float32BufferAttribute, InstancedMesh, MathUtils,
  MeshStandardMaterial, Object3D, Path, PlaneGeometry, ShaderMaterial, Shape, Vector3,
} from 'three';
import { behind } from './lean.js';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';
import { makeShaft, makeDust } from './shaft.js';
import { canvasTex, hazeNoise } from './textures.js';

// one window, in metres. The opening narrows from the wall to the glass, so the glass shows
// even from well to the side. Both arches share the same centre, at SPRING.
const OPEN = 1.1, GLASS = 0.95, SPRING = 3.0, SILL = 1.15, GLASS_SILL = 1.25, DEPTH = 0.36;
const BARS = [1.83, 2.415, SPRING];       // heights of the cross bars
const FAN = GLASS / 2;                    // side bars, and the small arch they carry in the round top
const BAR = 0.015;                        // half the thickness of a bar
// where the light goes for every metre it falls: along the wall towards the entrance, and
// out across the floor. The flat angle ends the pool short of the opposite wall.
const ALONG = 0.36, ACROSS = 0.98;
const MOON = 0x8cb4f0;

/** The middle of each free stretch between two neighbouring frames that has room for a window. */
export function findBays(frames, radius) {
  const need = 2 * OPEN + 2 * 0.45;
  return frames.slice(1).flatMap((b, i) => {
    const a = frames[i], from = a.th - (a.w / 2 + 0.27) / radius, to = b.th + (b.w / 2 + 0.27) / radius;
    return (from - to) * radius >= need ? [(from + to) / 2] : [];
  });
}

const glsl = (n) => n.toFixed(4);

/** Where the cat sits on the first window's sill, in that window's own frame, and how large. */
export const CAT = { x: -0.42, y: SILL + 0.003, z: -0.09, scale: 1.2 };

export function makeMoonlight({ scene, bays, radius, inner, small, plaster, trim, seeds, start }) {
  const windows = [...bays], NB = windows.length;

  // shared by the wall and the floor: which window a point belongs to, and the shape of its panes
  const SHAPE = `
    const float MOON_AT[${NB}] = float[${NB}](${windows.map(glsl).join(', ')});
    float moonAngle(vec2 p) { return mod(atan(p.y, p.x) - (${glsl(start)}) + 0.3, 6.28319) - 0.3 + (${glsl(start)}); }
    float moonBay(float a) {
      float best = MOON_AT[0];
      for (int i = 1; i < ${NB}; i++) if (abs(a - MOON_AT[i]) < abs(a - best)) best = MOON_AT[i];
      return best;
    }
    float moonArch(vec2 p, float w, float sill) {
      return p.y > ${glsl(SPRING)} ? length(p - vec2(0.0, ${glsl(SPRING)})) - w : max(abs(p.x) - w, sill - p.y);
    }`;

  // ---------- the hole in the wall ----------
  function cutWall(mat) {
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWall;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvWall = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWall;${SHAPE}`)
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          float wa = moonAngle(vWall.xz);
          float wx = (wa - moonBay(wa)) * ${glsl(radius)};
          if (moonArch(vec2(wx, vWall.y), ${glsl(OPEN + 0.012)}, ${glsl(SILL - 0.012)}) < 0.0) discard;`);
    };
  }

  // ---------- moonlight on the floor ----------
  const uMoon = { value: 1 };
  function lightFloor(sh) {
    sh.uniforms.uMoon = uMoon;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uMoon;${SHAPE}
        vec3 moonDir;
        float limb(vec2 p, vec2 a, vec2 b, float r) { p -= a; b -= a; return length(p - b * clamp(dot(p, b) / dot(b, b), 0.0, 1.0)) - r; }
        // the outline of the sitting cat, seen from the side
        float catShape(vec2 p) {
          float d = limb(p, vec2(-0.055, 0.09), vec2(-0.03, 0.12), 0.105);
          d = min(d, limb(p, vec2(-0.02, 0.15), vec2(0.025, 0.29), 0.062));
          d = min(d, limb(p, vec2(0.075, 0.0), vec2(0.045, 0.2), 0.026));
          d = min(d, limb(p, vec2(0.04, 0.362), vec2(0.068, 0.35), 0.05));
          return min(d, limb(p, vec2(0.035, 0.39), vec2(0.022, 0.436), 0.011));
        }
        // how much moon reaches this point of the floor: 1 inside a pane, 0 in the shadow of a bar
        float moonPool(vec3 p) {
          float a = moonAngle(p.xz), bay = moonBay(a - 0.7 / ${glsl(radius)});
          vec2 c = vec2(cos(bay), sin(bay));
          vec2 q = vec2(dot(p.xz, vec2(-c.y, c.x)), ${glsl(radius)} - dot(p.xz, c));
          float y = (q.y + ${glsl(DEPTH)}) / ${glsl(ACROSS)};
          vec2 w = vec2(q.x - y * ${glsl(ALONG)}, y);
          moonDir = normalize(vec3(-c.x * -${glsl(ACROSS)} + c.y * ${glsl(ALONG)}, 1.0, -c.y * -${glsl(ACROSS)} - c.x * ${glsl(ALONG)}));
          // the edge softens a little with the distance the light has travelled, never below a pixel
          vec2 e = max(fwidth(q) * 0.75, vec2(0.004 + 0.0022 * y));
          float b = max(e.x, e.y);
          float d = moonArch(w, ${glsl(GLASS)}, ${glsl(SILL + DEPTH / ACROSS)});
          float lit = 1.0 - smoothstep(-b, b, d);
          float thin = ${glsl(BAR)};
          #define MOON_BAR(d) smoothstep(thin - b, thin + b, abs(d))
          float bars = MOON_BAR(w.x);
          vec2 f = vec2(abs(w.x), w.y - ${glsl(SPRING)});
          if (f.y < 0.0) bars *= MOON_BAR(f.x - ${glsl(FAN)});
          else {
            bars *= MOON_BAR(length(f) - ${glsl(FAN)});
            if (length(f) > ${glsl(FAN)}) bars *= MOON_BAR((f.x - f.y) * 0.7071);
          }
          ${BARS.map((y) => `bars *= MOON_BAR(w.y - ${glsl(y)});`).join('\n          ')}
          if (abs(bay - MOON_AT[0]) < 0.001) {
            float yc = (q.y - (${glsl(CAT.z)})) / ${glsl(ACROSS)};
            // drawn larger than life and lifted clear of the sill, whose own shadow would hide all but the ears
            vec2 k = (vec2(q.x - yc * ${glsl(ALONG)}, yc) - vec2(${glsl(CAT.x + 0.2)}, 1.3)) / 2.7;
            bars *= smoothstep(-b, b, catShape(k));
          }
          return lit * bars * mix(1.0, 0.72, smoothstep(1.4, 4.0, y));
        }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float moonlit = moonPool(vFl) * uMoon;
        roughnessFactor *= mix(1.0, 0.62, moonlit);     // the wax looks glossier where the sky lies on it`)
      .replace('#include <opaque_fragment>', `
        {
          vec3 cool = vec3(${new Color(MOON).toArray().map(glsl).join(', ')});
          float wood = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          outgoingLight += moonlit * cool * (mix(diffuseColor.rgb, vec3(wood), 0.7) * 2.2
            + 0.5 * pow(max(0.0, dot(rr, moonDir)), 14.0) + mirrored * fres * 0.8);
        }
        #include <opaque_fragment>`);
  }

  // ---------- the windows themselves ----------
  const place = (count, geo, mat, angles) => {
    const m = new InstancedMesh(geo, mat, count), o = new Object3D();
    angles.forEach((th, i) => {
      o.position.set(Math.cos(th) * radius, 0, Math.sin(th) * radius);
      o.lookAt(0, 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    });
    scene.add(m);
    return m;
  };
  // outline from the lower left corner, over the arch, to the lower right one
  const outline = (w, sill, n = 40) => [[-w, sill], ...Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI - (i / n) * Math.PI; return [Math.cos(a) * w, SPRING + Math.sin(a) * w];
  }), [w, sill]];
  const arch = (Kind, w, sill) => { const s = new Kind(); outline(w, sill).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
  const band = (outer, sillOut, inner, sillIn, depth, z) => {
    const s = arch(Shape, outer, sillOut); s.holes.push(arch(Path, inner, sillIn));
    return new ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, z);
  };

  // the sides of the opening: the same plaster, turned inwards, silvered towards the glass
  const reveal = new BufferGeometry();
  {
    const a = outline(OPEN, SILL), b = outline(GLASS + 0.02, GLASS_SILL - 0.02), pos = [], uv = [], n = a.length;
    for (let i = 0; i < n; i++) {                       // the last step closes the sill
      const j = (i + 1) % n, u0 = i === n - 1 ? 0.88 : (i / (n - 1)) * 0.86, u1 = i === n - 1 ? 1 : ((i + 1) / (n - 1)) * 0.86;
      pos.push(...a[i], 0.004, ...a[j], 0.004, ...b[j], -DEPTH, ...a[i], 0.004, ...b[j], -DEPTH, ...b[i], -DEPTH);
      uv.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1);
    }
    reveal.setAttribute('position', new Float32BufferAttribute(pos, 3));
    reveal.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    reveal.computeVertexNormals();
  }
  plaster.emissive.set(MOON);
  plaster.emissiveIntensity = 0.24;
  // left to right: the shaded side, the arch, the side the moon strikes, the sill. Down to up: wall to glass
  plaster.emissiveMap = canvasTex(64, 64, (g, w, h) => {
    const across = g.createLinearGradient(0, 0, w, 0);
    [[0, 0.3], [0.05, 0.22], [0.45, 0.12], [0.8, 0.6], [0.86, 0.75], [0.88, 1], [1, 1]].forEach(([x, v]) => across.addColorStop(x, `rgb(${v * 255},${v * 255},${v * 255})`));
    g.fillStyle = across; g.fillRect(0, 0, w, h);
    const deep = g.createLinearGradient(0, 0, 0, h);
    deep.addColorStop(0, 'rgba(0,0,0,0)'); deep.addColorStop(1, 'rgba(0,0,0,.82)');
    g.fillStyle = deep; g.fillRect(0, 0, w, h);
  });
  place(windows.length, reveal, plaster, windows);

  // a slim surround and sill on the wall, in the same painted wood as the chair rail
  place(windows.length, mergeGeometries([
    band(OPEN + 0.05, SILL - 0.05, OPEN, SILL, 0.034, 0),
    new BoxGeometry(2 * OPEN + 0.18, 0.04, 0.1).toNonIndexed().translate(0, SILL - 0.045, 0.04),
  ]), trim, windows);

  // dark brushed brass bars
  const metal = new MeshStandardMaterial({ color: 0x40362a, roughness: 0.62, metalness: 0.75 });
  const bar = (w, h, x, y) => new BoxGeometry(w, h, 0.045).toNonIndexed().translate(x, y, -DEPTH + 0.02);
  place(windows.length, mergeGeometries([
    band(GLASS + 0.03, GLASS_SILL - 0.03, GLASS - 0.012, GLASS_SILL + 0.012, 0.06, -DEPTH - 0.01),
    bar(BAR * 2, SPRING + GLASS - GLASS_SILL, 0, (SPRING + GLASS + GLASS_SILL) / 2),
    ...BARS.map((y) => bar(GLASS * 2, BAR * 2, 0, y)),
    ...[-1, 1].map((s) => bar(BAR * 2, SPRING - GLASS_SILL, s * FAN, (SPRING + GLASS_SILL) / 2)),
    // the fan in the round top: a small arch, and a ray to each side of the middle bar
    band(FAN + BAR, SPRING, FAN - BAR, SPRING + 0.001, 0.045, -DEPTH - 0.0025),
    ...[-1, 1].map((s) => new BoxGeometry(BAR * 2, GLASS - FAN, 0.045).toNonIndexed().translate(0, (GLASS + FAN) / 2, 0).rotateZ(-s * Math.PI / 4).translate(0, SPRING, -DEPTH + 0.02)),
  ]), metal, windows);

  // The night outside, through clear glass: Singapore's harbour, with the city, port cranes and a
  // container ship on the horizon. Everything far off is placed by direction, so it stands still at a
  // distance while the frame slides past it. The moon is the exception: it drifts only a little with
  // the walk, so it is in the panes from the entrance on, and it stays under the level that blooms.
  const sky = new ShaderMaterial({
    vertexShader: `varying vec3 vP, vEye;
      void main(){ vP = position; vEye = (inverse(modelMatrix * instanceMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vP, vEye; uniform sampler2D uNoise;
      float px;                                   // one pixel, in degrees
      float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
      float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float fill(float d) { return 1.0 - smoothstep(-px * 0.6, px * 0.6, d); }
      float box(vec2 p, vec2 a, vec2 b) { vec2 q = max(a - p, p - b); return fill(max(q.x, q.y)); }
      float line(vec2 p, vec2 a, vec2 b, float w) { p -= a; b -= a; return fill(length(p - b * clamp(dot(p, b) / dot(b, b), 0.0, 1.0)) - w); }
      float lamp(vec2 p, vec2 at, float r) { float d = length(p - at) / max(r, px * 0.7); return exp(-d * d * 1.6); }
      // a row of buildings: how much of it covers this point, and its lit rooms
      vec2 row(vec2 p, float wide, float low, float high, float seed) {
        float n = floor(p.x / wide), x = fract(p.x / wide) * wide, k = hash(n + seed);
        float body = box(vec2(x, p.y), vec2(wide * 0.04 * k, -1.0), vec2(wide * (0.86 + 0.14 * hash(n + seed + 7.0)), low + (high - low) * k * k));
        vec2 room = vec2(x, p.y) / vec2(0.12, 0.16), f = fract(room) - 0.5;
        float lit = step(0.8, hash2(floor(room) + n * 17.0 + seed)) * smoothstep(0.42, 0.2, max(abs(f.x), abs(f.y)));
        return vec2(body, body * lit * step(0.1, p.y));
      }
      vec2 crane(vec2 p) {                        // a ship-to-shore crane, boom over the water
        float m = max(max(line(p, vec2(-0.45, 0.0), vec2(-0.32, 2.5), 0.05), line(p, vec2(0.45, 0.0), vec2(0.32, 2.5), 0.05)), line(p, vec2(-0.42, 0.95), vec2(0.42, 0.95), 0.04));
        m = max(m, max(line(p, vec2(-1.0, 1.75), vec2(2.3, 1.75), 0.055), line(p, vec2(0.0, 2.95), vec2(2.1, 1.8), 0.02)));
        m = max(m, max(line(p, vec2(-0.32, 2.4), vec2(0.0, 2.95), 0.04), max(line(p, vec2(0.32, 2.4), vec2(0.0, 2.95), 0.04), line(p, vec2(0.0, 2.95), vec2(-0.95, 1.8), 0.02))));
        return vec2(max(m, box(p, vec2(-0.9, 1.6), vec2(-0.5, 1.95))), lamp(p, vec2(0.0, 3.02), 0.07));
      }
      // the far shore. p is in degrees, x along the horizon and y above it
      void shore(vec2 p, vec3 haze, inout vec3 c) {
        vec3 warm = vec3(0.62, 0.40, 0.17);
        vec2 far = row(p, 0.95, 0.5, 2.7, 3.0); c = mix(c, haze * 0.62, far.x); c += warm * 0.55 * far.y;
        // the three towers with the long deck across them
        vec2 q = p - vec2(-9.0, 0.0); float t = 0.0, w = 0.0;
        for (int i = 0; i < 3; i++) { vec2 r = q - vec2(float(i) * 1.15, 0.0); r.x += r.y * 0.05; float b = box(r, vec2(-0.32, 0.0), vec2(0.32, 2.9)); t = max(t, b); vec2 k = r / vec2(0.09, 0.125), f = fract(k) - 0.5; w = max(w, b * step(0.5, hash2(floor(k))) * (0.35 + 0.65 * hash2(floor(k) + 9.0)) * smoothstep(0.5, 0.22, max(abs(f.x), abs(f.y))) * step(0.12, r.y)); }
        t = max(t, line(q, vec2(-0.62, 3.03), vec2(3.0, 3.07), 0.1));
        c = mix(c, haze * 0.42, t); c += warm * 0.7 * w; c += warm * 0.35 * line(q, vec2(-0.6, 2.95), vec2(2.9, 2.98), 0.02);
        vec2 near = row(p + 31.0, 1.5, 0.25, 1.25, 11.0); c = mix(c, haze * 0.34, near.x); c += warm * 0.5 * near.y;
        // the port
        for (int i = 0; i < 3; i++) { vec2 k = crane((p - vec2(5.0 + float(i) * 3.3, 0.0)) * 1.05); c = mix(c, haze * 0.16, k.x); c += vec3(0.75, 0.09, 0.05) * k.y; }
        // a loaded container ship, going out
        q = p - vec2(-1.2, -0.42);
        float hull = max(box(q, vec2(-2.3, 0.0), vec2(2.25, 0.42)), fill(max(abs(q.y - 0.24) - 0.2, max(q.x - 2.25 - q.y * 0.9, 2.0 - q.x))));
        vec2 b = vec2((q.x + 1.5) / 0.36, (q.y - 0.42) / 0.17), id = floor(b);
        float stack = step(0.0, b.x) * step(b.x, 9.0) * step(0.0, b.y) * step(b.y, 2.0 + floor(hash(id.x + 5.0) * 2.99));
        float gap = smoothstep(0.03, 0.1, min(fract(b.x), 1.0 - fract(b.x))) * smoothstep(0.04, 0.16, fract(b.y));
        float pick = hash2(id + 3.0);
        vec3 paint = pick < 0.34 ? vec3(0.16, 0.05, 0.04) : pick < 0.67 ? vec3(0.03, 0.08, 0.15) : vec3(0.13, 0.10, 0.05);
        float bridge = box(q, vec2(-2.15, 0.4), vec2(-1.65, 1.25));
        c = mix(c, haze * 0.14, max(hull, bridge)); c = mix(c, (paint * 0.7 + haze * 0.1) * (0.4 + 0.6 * gap), stack);
        c += warm * 0.9 * box(q, vec2(-2.05, 1.02), vec2(-1.75, 1.1)) + vec3(0.8, 0.75, 0.6) * (lamp(q, vec2(-1.9, 1.42), 0.06) + lamp(q, vec2(2.3, 0.72), 0.05));
      }
      void main(){
        vec2 g = mix(vP.xy, vEye.xy, (vP.z + ${glsl(DEPTH)}) / (vP.z - vEye.z));      // on the glass
        vec2 s = g + (vP.xy - g) * 0.12;
        vec3 d = vP - vEye;
        vec2 p = degrees(vec2(atan(d.x, -d.z), atan(d.y, length(d.xz))));
        px = max(fwidth(p.y), 0.004);
        p.x = mod(p.x + 14.0, 34.0) - 14.0;                    // the shore repeats beyond the view
        vec2 m = s - vec2(0.235, 2.7);
        // measured on the screen, so it is a round moon from every side
        vec2 sx = dFdx(s), sy = dFdy(s); m = vec2(m.x * sy.y - m.y * sy.x, m.y * sx.x - m.x * sx.y) / (sx.x * sy.y - sx.y * sy.x) * length(sy);
        float r = length(m);
        // sky: clear and deep above, paler where it meets the sea
        vec3 haze = vec3(0.036, 0.064, 0.165);
        vec3 c = mix(haze, vec3(0.006, 0.011, 0.048), smoothstep(0.0, 24.0, p.y));
        if (p.y > 0.0) {
          vec2 cell = p * 1.15, at = floor(cell); float k = hash2(at);
          vec2 star = fract(cell) - vec2(0.2 + 0.6 * hash2(at + 7.0), 0.2 + 0.6 * hash2(at + 19.0));
          c += vec3(0.62, 0.72, 0.95) * step(0.74, k) * (0.12 + 0.88 * pow((k - 0.74) / 0.26, 3.0)) * exp(-dot(star, star) / pow(max(0.036, px * 0.75), 2.0)) * smoothstep(2.0, 9.0, p.y) * smoothstep(0.16, 0.5, r);
          float cloud = smoothstep(0.52, 0.74, texture2D(uNoise, s * vec2(0.17, 0.62) + vec2(0.1, 0.0)).r) * smoothstep(3.0, 9.0, p.y);
          c += vec3(0.40, 0.56, 0.92) * (0.20 * exp(-r * r * 16.0) + 0.075 * exp(-r * 2.0));
          // the moon, with its darker seas
          float face = 0.80 - 0.24 * smoothstep(0.45, 0.7, texture2D(uNoise, m * 2.3 + 0.37).r), edge = fwidth(r);
          c = mix(c, vec3(0.90, 0.94, 1.0) * face, 1.0 - smoothstep(0.105 - edge, 0.105 + edge, r));
          c = mix(c, vec3(0.05, 0.078, 0.17) + vec3(0.20, 0.27, 0.42) * exp(-r * 4.5), cloud * 0.55);
        } else {
          // the sea: ripples that close up towards the horizon, and the moon's road across them
          float deep = -p.y, z = 1.0 / (deep + 0.35);
          float ripple = texture2D(uNoise, vec2(p.x * 0.020 * (1.0 + z), z * 2.6)).r * 0.45 + texture2D(uNoise, vec2(p.x * 0.05, z * 9.0 + deep * 0.16)).r * 0.55;
          c = mix(haze * 0.72, vec3(0.012, 0.024, 0.075), smoothstep(0.0, 22.0, deep)) * (0.72 + 0.56 * ripple);
          float road = exp(-pow((s.x - 0.235) / (0.05 + deep * 0.012), 2.0));
          c += vec3(0.42, 0.55, 0.80) * road * smoothstep(0.47, 0.62, ripple) * 0.6 * exp(-deep * 0.05);
          // lights of the shore, drawn out on the water
          float lane = hash(floor(p.x / 0.6) + 2.0);
          c += vec3(0.50, 0.31, 0.13) * step(0.55, lane) * exp(-pow((fract(p.x / 0.6) - 0.5) * 5.0, 2.0)) * exp(-deep * 0.75) * smoothstep(0.42, 0.6, ripple) * 0.5;
        }
        if (p.y > -1.2 && p.y < 4.2) shore(p, haze, c);
        gl_FragColor = vec4(c, 1.0);
      }`,
    uniforms: { uNoise: { value: null } },
  });
  const noise = hazeNoise(small ? 128 : 256);
  sky.uniforms.uNoise.value = noise;
  // drawn after the walls, so only what shows through the panes is worked out
  behind(place(NB, new PlaneGeometry(8, 5).translate(0, 2.7, -1.05), sky, windows), 'outside');

  // ---------- faint beams with dust, only for the windows nearest the visitor ----------
  const POWER = 0.055, beams = Array.from({ length: Math.min(2, NB) }, () => {
    const cone = makeShaft({ noise, color: MOON, power: 0, falloff: 0.7, mouth: 1, soft: [0.6, 0.5], haze: 0.18, streaks: 0.5, steps: small ? 4 : 6, radius, floorY: 0, inner });
    // pictures carry alpha 0, so scaling by it keeps the beam off them, however it crosses the view
    cone.material.blendSrc = DstAlphaFactor;
    const motes = makeDust(cone, small ? 24 : 52, seeds, 0.0052);
    motes.material.uniforms.uGain.value = 0;
    scene.add(cone.mesh, motes);
    return { at: null, cone, motes };
  });
  function aim({ cone }, th) {
    const cx = Math.cos(th), cz = Math.sin(th);
    const at = (x, y, z) => new Vector3(cx * (radius - z) - cz * x, y, cz * (radius - z) + cx * x);
    const mid = (GLASS_SILL + SPRING + GLASS) / 2, tall = (SPRING + GLASS - GLASS_SILL) / 2, fall = 3.7;
    cone.set(at(0, mid, -0.12), [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([x, y]) => at(fall * ALONG + x * GLASS * 1.04, mid - fall + y * tall, -0.12 + fall * ACROSS)), 1);
  }
  function serve(at, scale) {
    const near = windows.map((th) => ({ th, d: Math.abs(at - 0.25 * scale - th) })).sort((a, b) => a.d - b.d);
    const mine = near.slice(0, beams.length), edge = near[beams.length]?.d ?? Infinity;
    const free = beams.filter((b) => !mine.some((m) => m.th === b.at));
    mine.forEach(({ th, d }) => {
      let b = beams.find((x) => x.at === th);
      if (!b) { b = free.pop(); b.at = th; aim(b, th); }
      const on = MathUtils.smoothstep(edge - d, 0, 0.12 * scale);
      b.cone.uniforms.uPower.value = POWER * on;
      b.cone.mesh.visible = on > 0;
      b.motes.material.uniforms.uGain.value = 0.8 * on;
    });
  }

  // the windows in the small copy of the wall that the floor mirrors
  function paint(g, X, Y, mx) {
    windows.forEach((th) => {
      const x = X(th), w = GLASS * mx;
      const l = g.createLinearGradient(0, Y(SPRING + GLASS), 0, Y(GLASS_SILL));
      l.addColorStop(0, '#5f7fb8'); l.addColorStop(0.35, '#7f9fd6'); l.addColorStop(1, '#25365f');
      g.fillStyle = l; g.fillRect(x - w, Y(SPRING + GLASS * 0.7), w * 2, Y(GLASS_SILL) - Y(SPRING + GLASS * 0.7));
    });
  }
  return { cutWall, lightFloor, serve, paint, motes: beams };
}
