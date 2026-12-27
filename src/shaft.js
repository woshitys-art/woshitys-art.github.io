// Volumetric light: a four-sided shaft from a point to a rectangle, integrated along each
// view ray in one pass. Soft edges, exponential falloff from the source, and drifting
// noise. The projector's beam and the moonlight through the door both use it.
import {
  AddEquation, BackSide, BufferGeometry, Color, CustomBlending, Float32BufferAttribute, FrontSide,
  Matrix3, Mesh, OneFactor, Points, ShaderMaterial, Vector3, ZeroFactor,
} from 'three';

// adds light but leaves the alpha channel alone: alpha tells the final pass what to tone map
export const ADD_LIGHT = {
  transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation,
  blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
};

const PLACE = `
  uniform vec3 uA, uU, uV, uC; uniform float uMouth;
  vec3 place(vec2 uv, float z) { float h = uMouth + z * (1.0 - uMouth); return uA + z * uC + uv.x * h * uU + uv.y * h * uV; }`;

export function makeShaft({ noise, color, power, falloff = 3, core = 0, mouth = 0.03, soft = [0.6, 0.2], haze = 0.7, streaks = 0.5, steps = 8, radius, floorY, inner = 0 }) {
  const u = {
    uA: { value: new Vector3() }, uU: { value: new Vector3() }, uV: { value: new Vector3() }, uC: { value: new Vector3() },
    uInv: { value: new Matrix3() }, uMouth: { value: mouth }, uTime: { value: 0 }, uPower: { value: power },
    uColor: { value: new Color(color) }, uFalloff: { value: falloff }, uCore: { value: core },
    uSoft: { value: soft }, uHaze: { value: haze }, uStreaks: { value: streaks }, uNoise: { value: noise },
    uR: { value: radius }, uFloor: { value: floorY }, uSteps: { value: steps },
  };
  // a unit box; the vertex shader stretches it onto the shaft
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0, -1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1], 3));
  geo.setIndex([0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 3, 7, 6, 3, 6, 2, 0, 4, 7, 0, 7, 3, 1, 2, 6, 1, 6, 5]);
  const mat = new ShaderMaterial({
    ...ADD_LIGHT,
    // in the ring-shaped hallway the walls and floor end the light by sums, not by the depth test:
    // the box reaches through them, and a hidden face would cut the beam off with a hard edge
    defines: inner ? { INNER: inner.toFixed(3) } : {},
    depthTest: !inner,
    uniforms: u,
    vertexShader: `${PLACE}
      varying vec3 vW;
      void main() { vW = place(position.xy, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: `
      uniform vec3 uA, uColor; uniform int uSteps; uniform mat3 uInv; uniform vec2 uSoft; uniform sampler2D uNoise;
      uniform float uMouth, uTime, uPower, uFalloff, uCore, uHaze, uStreaks, uR, uFloor;
      varying vec3 vW;
      // keep the part of the ray where n + d * s <= 0
      void cut(float n, float d, inout vec2 s) {
        if (abs(d) < 1e-6) { if (n > 0.0) s.y = -1.0; return; }
        float t = -n / d;
        if (d > 0.0) s.y = min(s.y, t); else s.x = max(s.x, t);
      }
      void main() {
        vec3 ro = cameraPosition, rd = normalize(vW - ro);
        vec3 o = uInv * (ro - uA), d = uInv * rd;
        float k = 1.0 - uMouth;
        vec2 s = vec2(0.0, 1e4);
        cut(o.x - uMouth - k * o.z, d.x - k * d.z, s); cut(-o.x - uMouth - k * o.z, -d.x - k * d.z, s);
        cut(o.y - uMouth - k * o.z, d.y - k * d.z, s); cut(-o.y - uMouth - k * o.z, -d.y - k * d.z, s);
        cut(-o.z, -d.z, s); cut(o.z - 1.0, d.z, s);
        cut(uFloor - ro.y, -rd.y, s);
        // the round wall ends the light too
        float a = dot(rd.xz, rd.xz), b = dot(ro.xz, rd.xz), c = dot(ro.xz, ro.xz) - uR * uR;
        s.y = min(s.y, (-b + sqrt(max(0.0, b * b - a * c))) / max(a, 1e-5));
        #ifdef INNER
          float ci = dot(ro.xz, ro.xz) - INNER * INNER, di = b * b - a * ci;
          if (di > 0.0 && b < 0.0) s.y = min(s.y, (-b - sqrt(di)) / max(a, 1e-5));
        #endif
        if (s.y <= s.x) discard;
        float ds = (s.y - s.x) / float(uSteps);
        float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * floor(mod(uTime * 60.0, 64.0)), vec2(0.06711056, 0.00583715))));
        float sum = 0.0;
        for (int i = 0; i < uSteps; i++) {
          float t = s.x + ds * (float(i) + jit);
          vec3 q = o + d * t, p = ro + rd * t;
          vec2 uv = q.xy / (uMouth + k * q.z);
          float w = mix(uSoft.x, uSoft.y, q.z);
          vec2 e2 = smoothstep(vec2(1.0), vec2(1.0 - w), abs(uv));
          // round at the lens, square at the screen
          float edge = mix(smoothstep(1.0, 0.1, length(uv)), e2.x * e2.y, smoothstep(0.02, 0.4, q.z));
          // thins out again just before it lands, so what it lands on stays readable
          float dens = (exp(-uFalloff * q.z) + uCore * exp(-14.0 * q.z)) * (1.0 - 0.88 * smoothstep(0.45, 0.95, q.z));
          float n = texture2D(uNoise, p.xz * 0.21 + vec2(p.y * 0.37 + uTime * 0.011, uTime * -0.007 - p.y * 0.18)).r;
          float r = texture2D(uNoise, uv * 0.22 + vec2(uTime * 0.006, 0.31)).g;
          sum += edge * dens * mix(1.0, n * n * 3.2, uHaze) * mix(1.0, r * r * 3.4, uStreaks);
        }
        gl_FragColor = vec4(uColor * (sum * ds * uPower), 0.0);
      }`,
  });
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;
  const m = new Matrix3();
  // corners: top left, top right, bottom right, bottom left of the lit rectangle.
  // spread > 1 puts the soft edge just outside it, so the rectangle itself is fully lit
  function set(from, c, spread = 1.06) {
    u.uA.value.copy(from);
    u.uU.value.copy(c[1]).add(c[2]).sub(c[0]).sub(c[3]).multiplyScalar(0.25 * spread);
    u.uV.value.copy(c[0]).add(c[1]).sub(c[2]).sub(c[3]).multiplyScalar(0.25 * spread);
    u.uC.value.copy(c[0]).add(c[1]).add(c[2]).add(c[3]).multiplyScalar(0.25).sub(from);
    const U = u.uU.value, V = u.uV.value, C = u.uC.value;
    m.set(U.x, V.x, C.x, U.y, V.y, C.y, U.z, V.z, C.z);
    // where visitors walk into the light, draw the faces turned away from them, or it would vanish
    mat.side = (m.determinant() > 0) !== !!inner ? FrontSide : BackSide;
    u.uInv.value.copy(m).invert();
  }
  return { mesh, uniforms: u, material: mat, set };
}

// dust that exists only inside a shaft: each mote is a fixed place in the light,
// drifting slowly, bright near the lens and gone at the edges
export function makeDust(shaft, count, rnd, size) {
  const seed = [], extra = [];
  for (let i = 0; i < count; i++) { seed.push(Math.pow(rnd(), 0.75), rnd(), rnd()); extra.push(rnd(), rnd() * 6.283); }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(seed, 3));
  geo.setAttribute('extra', new Float32BufferAttribute(extra, 2));
  const { uA, uU, uV, uC, uMouth, uTime, uColor } = shaft.uniforms;
  const mat = new ShaderMaterial({
    ...ADD_LIGHT,
    uniforms: { uA, uU, uV, uC, uMouth, uTime, uColor, uPx: { value: 800 }, uSize: { value: size }, uGain: { value: 1 } },
    vertexShader: `${PLACE}
      attribute vec2 extra; uniform float uTime, uPx, uSize; varying float vB;
      void main() {
        float z = 0.05 + 0.9 * fract(position.x + uTime * 0.0035 * (0.4 + extra.x));
        vec2 uv = fract(position.yz + vec2(sin(uTime * 0.11 + extra.y) * 0.05, uTime * 0.006 + cos(uTime * 0.09 + extra.y) * 0.04)) * 2.0 - 1.0;
        vec2 e = smoothstep(vec2(1.0), vec2(0.6), abs(uv));
        vec4 mv = viewMatrix * vec4(place(uv * 0.92, z), 1.0);
        float big = step(0.94, extra.x);                         // a few motes drift out of focus
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uSize * mix(0.5 + extra.x, 4.5, big) * uPx / -mv.z, 1.0, 16.0);
        float twinkle = 0.55 + 0.45 * sin(uTime * (0.5 + extra.x * 1.3) + extra.y * 3.0);
        vB = e.x * e.y * (0.1 + 1.1 * exp(-3.2 * z)) * twinkle * mix(1.0, 0.13, big);
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform float uGain; varying float vB;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(uColor * (vB * uGain * smoothstep(1.0, 0.15, d)), 0.0);
      }`,
  });
  const points = new Points(geo, mat);
  points.frustumCulled = false;
  return points;
}
