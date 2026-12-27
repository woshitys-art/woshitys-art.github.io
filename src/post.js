// The finish every 3D room shares: ACES tone mapping, a light bloom, a soft vignette and
// fine film grain, plus a quality level that steps down when frames stay slow.
import { HalfFloatType, MathUtils, MeshBasicMaterial, NoBlending, Vector2, WebGLRenderTarget } from 'three';
import { EffectComposer } from 'three-addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three-addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three-addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three-addons/postprocessing/ShaderPass.js';
import { ADD_LIGHT } from './shaft.js';

// Bloom touches only what is brighter than a lit page (lens, LEDs, a highlighted slide).
// The alpha channel says what to tone map: the room writes 1; pictures write 0 and keep
// their exact colours, because ACES greys white pages.
const LEVELS = [{ px: 1, bloom: true }, { px: 0.8, bloom: true }, { px: 0.66, bloom: false }];

export function makeFinish(renderer, scene, camera, { small, vignette = 0.62, onLevel = () => {}, onResize = () => {} }) {
  const PIXELS = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(PIXELS);
  const composer = new EffectComposer(renderer, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: small || PIXELS > 1.4 ? 2 : 4 }));
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(256, 256), 0.35, 0.55, 0.85);
  Object.assign(bloom.blendMaterial, ADD_LIGHT);
  composer.addPass(bloom);
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: vignette }, uGrain: { value: 0.026 } },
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

  // ?quality=0, 1 or 2 pins a level, for checking how each one looks
  const pinned = new URLSearchParams(location.search).get('quality');
  let level = pinned ? MathUtils.clamp(+pinned || 0, 0, 2) : 0;
  let W = 4, H = 4, last = 0;
  const pace = { sum: 0, n: 0, hold: 0, first: 0, done: false };
  const rest = () => { last = 0; pace.sum = pace.n = pace.hold = 0; };

  function resize(w = W, h = H) {
    W = w; H = h;
    // very large windows are drawn a little under full sharpness: 4.5 million pixels is plenty
    // and it never drops below 0.8 of a pixel, where the picture starts to look out of focus
    const full = Math.min(PIXELS, Math.sqrt(4.5e6 / (w * h)));
    const pr = Math.max(full * LEVELS[level].px, Math.min(full, 0.8));
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    bloom.setSize((w * pr) / 2, (h * pr) / 2);      // glow is soft anyway, so work at half size
    onResize(w, h, h * pr);
  }
  // Steps down if frames stay slow. If neither step makes frames faster, sharpness was not the
  // cause (battery saver, a busy computer), so full quality comes back for good.
  function setLevel(q) {
    level = q;
    bloom.enabled = LEVELS[q].bloom;
    onLevel(q);
    resize();
  }
  function watchPace(ms, now) {
    if (pinned || pace.done || ms > 1500) return;        // a long gap is a hidden tab, not a slow frame
    if (!pace.hold) pace.hold = now + 1500;                // let the first uploads finish
    if (now < pace.hold) return;
    pace.sum += ms; pace.n++;
    if (pace.n < 45 && (pace.sum < 2000 || pace.n < 4)) return;
    const avg = pace.sum / pace.n;
    pace.sum = pace.n = 0;
    if (level === 2) {
      pace.done = true;
      if (avg > pace.first * 0.85) setLevel(0);
    } else if (avg > 21) {
      if (level === 0) pace.first = avg;
      setLevel(level + 1); pace.hold = now + 1000;
    }
  }

  return {
    get level() { return level; },
    resize,
    start(w, h) { W = w; H = h; setLevel(level); },
    // build every shader before the first frame, so nothing stalls on the way
    compile() {
      renderer.setRenderTarget(composer.readBuffer);
      const done = renderer.compileAsync(scene, camera).catch(() => {});
      renderer.setRenderTarget(null);
      return done;
    },
    render(now) {
      grade.uniforms.uTime.value = (now % 10000) / 1000;
      composer.render();
      // an open dialog slows the page for its own reasons: do not judge the room by it
      if (document.querySelector('dialog[open]')) { rest(); return; }
      if (last) watchPace(now - last, now);
      last = now;
    },
    pause: rest,
  };
}

// a picture that keeps its own colours: slides, dark monitors, doorways, paintings
export function screenMat(map, color = 0xffffff, fog = true, patch = null) {
  const m = new MeshBasicMaterial({ map, color, fog, blending: NoBlending });
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.a = 0.0;');
    patch?.(sh);
  };
  m.customProgramCacheKey = () => (patch ? `screen-${patch.name}` : 'screen');
  return m;
}

// Phones and tablets with a 120 Hz screen draw every other frame, a steady 60 a second: the room
// looks the same and the phone does half the work, so it runs cooler and its battery lasts longer.
// Laptops and screens up to 90 Hz draw every frame, as before.
export function makePacer() {
  if (!matchMedia('(pointer: coarse)').matches) return () => true;
  let prev = 0, gap = 16.7, odd = false;
  return (now) => {
    const d = now - prev; prev = now;
    if (d > 0 && d < 50) gap += (d - gap) * 0.05;     // the screen's own rhythm, smoothed
    if (gap >= 10) return true;
    odd = !odd;
    return odd;
  };
}
