// A doorway you can look into. The opening is one flat pane, but each pixel follows the
// eye's line through it into a passage with real measurements: a thick wall, then a longer,
// wider corridor. The view shifts as you move, at the cost of a single draw.
import { BoxGeometry, Color, Mesh, NoBlending, ShaderMaterial, Vector2 } from 'three';

// base: walls, glow: light at the far end, lamp: light over the pictures, art: 1 hangs pictures
export function doorwayMat(w, h, { base, glow, lamp, art = 1, length = 8 }) {
  return new ShaderMaterial({
    blending: NoBlending,
    uniforms: {
      uHalf: { value: new Vector2(w / 2, h / 2) }, uLen: { value: length }, uArt: { value: art },
      uView: { value: null }, uMix: { value: 0 }, uSize: { value: new Vector2(1, 1) },      // a picture of the real room behind it, once there is one
      uBase: { value: new Color(base) }, uGlow: { value: new Color(glow) }, uLamp: { value: new Color(lamp) },
    },
    vertexShader: `varying vec3 vP, vEye;
      void main(){ vP = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vP, vEye;
      uniform sampler2D uView; uniform float uMix; uniform vec2 uSize;
      uniform vec2 uHalf; uniform float uLen, uArt; uniform vec3 uBase, uGlow, uLamp;
      const float WALL = 0.5, SIDE = 0.42, RISE = 0.3, BAY = 1.9;
      float box(vec2 p, vec2 b, float e){ vec2 d = abs(p) - b; return 1.0 - smoothstep(-e, e, max(d.x, d.y)); }
      float line(float x, float w, float e){ return 1.0 - smoothstep(w, w + e, abs(x)); }
      void main(){
        vec3 d = normalize(vP - vEye);
        d.z = min(d.z, -1e-3);
        vec3 a = max(abs(d), 1e-4);
        float far = WALL / a.z;
        float tx = (uHalf.x - vP.x * sign(d.x)) / a.x, ty = (uHalf.y - vP.y * sign(d.y)) / a.y;
        vec3 c;
        if (min(tx, ty) < far) {
          // the thickness of the wall: dark on our side, catching the light on the far edge
          bool side = tx < ty;
          vec3 q = vP + d * min(tx, ty);
          float u = -q.z / WALL;
          float lit = side ? 0.2 : (d.y < 0.0 ? 0.32 : 0.07);
          c = uBase * 0.22 + uGlow * lit * (0.1 + 0.9 * u * u) * (side ? 0.65 + 0.35 * smoothstep(uHalf.y, -uHalf.y, q.y) : 1.0);
          c *= 1.0 - 0.6 * line(u - 0.42, 0.018, 0.02);               // the rebate the door closes against
          c += uGlow * 0.08 * smoothstep(0.8, 1.0, u);                // bright arris
        } else {
          float hx = uHalf.x + SIDE, top = uHalf.y + RISE, end = WALL + uLen;
          tx = (hx - vP.x * sign(d.x)) / a.x;
          ty = d.y < 0.0 ? (uHalf.y + vP.y) / a.y : (top - vP.y) / a.y;
          float tz = end / a.z, t = min(tz, min(tx, ty));
          vec3 q = vP + d * t;
          float u = -q.z - WALL, k = clamp(u / uLen, 0.0, 1.0), e = 0.006 + 0.0025 * length(q - vEye);
          float cell = mod(u, BAY) - BAY * 0.5;
          float near = 0.02 + 0.95 * k * k;                           // light falls off from the far end
          float corner;
          if (t == tz) {
            // far wall, with a tall lit opening in it
            float g = length((q.xy - vec2(0.0, -0.1)) * vec2(1.1, 0.62));
            c = uBase * 0.8 + uGlow * (0.75 * exp(-g * g * 2.2));
            c = mix(c, uGlow * 1.25, box(q.xy - vec2(0.0, -0.3), vec2(0.42, uHalf.y - 0.3), e));
            corner = min(hx - abs(q.x), top - q.y);
          } else if (tx < ty) {
            c = uBase * (0.35 + near) + uGlow * 0.3 * k * k;
            float y = q.y + uHalf.y;
            c *= 1.0 - 0.3 * (1.0 - smoothstep(0.85 - e, 0.85 + e, y));                           // darker lower wall
            c += (uBase * 0.8 + uGlow * 0.12) * line(y - 0.87, 0.018, e) * (0.4 + k);             // its rail
            c *= 1.0 - 0.55 * line(abs(cell) - BAY * 0.5, 0.07, e);                               // piers between bays
            vec2 f = vec2(cell, q.y - 0.18);
            float pool = exp(-dot(f * vec2(1.25, 1.1) - vec2(0.0, 0.32), f * vec2(1.25, 1.1) - vec2(0.0, 0.32)) * 3.2);
            c += uLamp * pool * 0.34 * uArt;
            c = mix(c, uLamp * 0.42 * (0.6 + f.y), box(f, vec2(0.46, 0.4), e) * uArt);            // frame
            c = mix(c, uBase * 1.1 + uLamp * 0.16 * (0.7 + f.y), box(f, vec2(0.38, 0.32), e) * uArt);
            c += uLamp * 0.9 * box(f - vec2(0.0, 0.52), vec2(0.2, 0.014), e) * uArt;              // picture lamp
            corner = min(y, top - q.y);
          } else if (d.y < 0.0) {
            // polished floor: boards, the far light stretched towards us, lamp pools at the walls
            float board = line(mod(q.x + 10.0, 0.22) - 0.11, 0.004, e);
            c = uBase * (0.3 + near * 0.7) * (1.0 - 0.45 * board * (1.0 - k));
            c += uGlow * exp(-q.x * q.x * 5.5) * (0.12 + 0.75 * k);
            c += uLamp * uArt * 0.2 * exp(-cell * cell * 5.0) * smoothstep(0.35, hx, abs(q.x));
            c += uGlow * 0.16 * (1.0 - smoothstep(0.0, 0.5, u)) * step(abs(q.x), uHalf.x);
            corner = hx - abs(q.x);
          } else {
            c = uBase * (0.16 + 0.6 * k) + uGlow * 0.22 * k * k;
            c *= 1.0 - 0.6 * line(abs(cell) - BAY * 0.5, 0.09, e);                                // ceiling ribs
            corner = hx - abs(q.x);
          }
          c *= 0.45 + 0.55 * smoothstep(0.0, 0.42, corner);           // corners gather shade
          c = mix(c, uGlow * 0.5, 0.3 * k);                           // haze with distance
          if (uMix > 0.0) {
            vec3 v = texture2D(uView, gl_FragCoord.xy / uSize).rgb;   // drawn for this very view, so it lies pixel on pixel
            c = mix(c, mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(0.04045, v)), uMix);
          }
        }
        gl_FragColor = vec4(c, 0.0);                                  // 0: keep these colours, no tone mapping
      }`,
  });
}

// a stepped frame that stands out from the wall, with blocks at its feet and a worn step
export function doorCase(group, w, h, mat) {
  const add = (bw, bh, bd, x, y, z) => {
    const m = new Mesh(new BoxGeometry(bw, bh, bd), mat);
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; group.add(m);
  };
  for (const s of [-1, 1]) {
    add(0.07, h, 0.2, s * (w / 2 + 0.035), h / 2, 0.08);
    add(0.13, h + 0.07, 0.36, s * (w / 2 + 0.135), (h + 0.07) / 2, 0.12);
    add(0.17, 0.26, 0.42, s * (w / 2 + 0.135), 0.13, 0.13);
  }
  add(w + 0.14, 0.07, 0.2, 0, h + 0.035, 0.08);
  add(w + 0.4, 0.13, 0.36, 0, h + 0.135, 0.12);
  add(w + 0.52, 0.05, 0.46, 0, h + 0.225, 0.14);
  add(w, 0.035, 0.34, 0, 0.0175, 0.15);
}
