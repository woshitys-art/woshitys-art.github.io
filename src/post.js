// The finish every 3D room shares: ACES tone mapping, a light bloom, a soft vignette and
// fine film grain, plus a quality level that steps down when frames stay slow.
import './lean.js';
import { keepSides, share } from './plain.js';
import { HalfFloatType, MathUtils, Mesh, MeshBasicMaterial, NoBlending, PlaneGeometry, Scene, ShaderChunk, ShaderMaterial, Vector2, WebGLRenderTarget } from 'three';
import { FullScreenQuad } from 'three-addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three-addons/postprocessing/UnrealBloomPass.js';

// Seen exactly edge on, a surface with a fine relief can divide nothing by nothing. That is one
// broken pixel, and the glow then spreads it over the whole picture as a white flash.
ShaderChunk.bumpmap_pars_fragment = ShaderChunk.bumpmap_pars_fragment
  .replace('return normalize( abs( fDet ) * surf_norm - vGrad );', `vec3 bent = abs( fDet ) * surf_norm - vGrad;
		return dot( bent, bent ) > 1e-20 ? normalize( bent ) : surf_norm;`);
ShaderChunk.opaque_fragment = 'if ( ! ( dot( outgoingLight, vec3( 1.0 ) ) < 1000.0 ) ) outgoingLight = vec3( 0.0 );\n' + ShaderChunk.opaque_fragment;

// Bloom touches only what is brighter than a lit page (lens, LEDs, a highlighted slide).
// The alpha channel says what to tone map: the room writes 1; pictures write 0 and keep
// their exact colours, because ACES greys white pages.
const LEVELS = [{ px: 1, bloom: true }, { px: 0.8, bloom: true }, { px: 0.66, bloom: false }];

// Most browsers prepare shaders behind the scenes and say when they are done. Firefox does not: whatever is
// drawn then stands still until all of them are ready. It takes the whole list at once, though, and the
// page itself stays awake, so there it is all done while nothing on the screen moves.
export const preparesAlone = (renderer) => !renderer.extensions.has('KHR_parallel_shader_compile');

export function makeFinish(renderer, scene, camera, { small, vignette = 0.62, onLevel = () => {}, onResize = () => {} }) {
  const PIXELS = Math.min(devicePixelRatio, 2);
  keepSides(renderer);
  renderer.setPixelRatio(PIXELS);
  // only the colours are wanted afterwards, so the smoothed depth is thrown away, not copied
  const room = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: small || PIXELS > 1.4 ? 2 : 4, resolveDepthBuffer: false });
  const bloom = new UnrealBloomPass(new Vector2(256, 256), 0.35, 0.55, 0.85), quad = new FullScreenQuad();
  const paint = (target, material) => { renderer.setRenderTarget(target); quad.material = material; quad.render(renderer); };
  // The glow, left in a small picture of its own for the last pass to add. (The pass that comes
  // with three.js adds it to the room first, which smooths every pixel of the room a second time.)
  function glow() {
    const { highPassUniforms, materialHighPassFilter, renderTargetBright, separableBlurMaterials, renderTargetsHorizontal: across, renderTargetsVertical: down, compositeMaterial } = bloom;
    highPassUniforms.tDiffuse.value = room.texture;
    paint(renderTargetBright, materialHighPassFilter);
    let from = renderTargetBright;
    separableBlurMaterials.forEach((m, i) => {
      m.uniforms.colorTexture.value = from.texture; m.uniforms.direction.value = UnrealBloomPass.BlurDirectionX; paint(across[i], m);
      m.uniforms.colorTexture.value = across[i].texture; m.uniforms.direction.value = UnrealBloomPass.BlurDirectionY; paint(down[i], m);
      from = down[i];
    });
    compositeMaterial.uniforms.bloomStrength.value = bloom.strength;
    compositeMaterial.uniforms.bloomRadius.value = bloom.radius;
    paint(across[0], compositeMaterial);
  }
  const grade = new ShaderMaterial({
    uniforms: { tDiffuse: { value: room.texture }, tGlow: { value: bloom.renderTargetsHorizontal[0].texture }, uGlow: { value: 1 }, uTime: { value: 0 }, uVig: { value: vignette }, uGrain: { value: 0.026 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse, tGlow; uniform float uTime, uVig, uGrain, uGlow; varying vec2 vUv;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        if (uGlow > 0.5) c.rgb += texture2D(tGlow, vUv).rgb;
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
    room.setSize(Math.floor(w * pr), Math.floor(h * pr));
    bloom.setSize((w * pr) / 2, (h * pr) / 2);      // glow is soft anyway, so work at half size
    onResize(w, h, h * pr);
  }
  // Steps down if frames stay slow. If neither step makes frames faster, sharpness was not the
  // cause (battery saver, a busy computer), so full quality comes back for good.
  function setLevel(q) {
    level = q;
    grade.uniforms.uGlow.value = LEVELS[q].bloom ? 1 : 0;
    onLevel(q);
    resize();
  }
  // A new size empties the canvas, so it waits for the start of the next picture: no blank one in between.
  let next = -1;
  let steady = false;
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
      if (avg > pace.first * 0.85) next = 0;
    } else if (avg > 21) {
      if (level === 0) pace.first = avg;
      next = level + 1; pace.hold = now + 1000;
    }
  }

  // The first picture also draws what is out of view. It looks the same, but every shape and
  // texture is on the graphics card before the visitor moves, so none is sent halfway there.
  let warm = false;
  const known = new Set();           // shaders built so far, by `compileInTurn`
  function drawAll() {
    const seen = [], off = [];
    // `ahead` marks what is only out of sight for now
    scene.traverse((o) => { if (o.frustumCulled) { seen.push(o); o.frustumCulled = false; } if (!o.visible && o.userData.ahead) { off.push(o); o.visible = true; } });
    renderer.render(scene, camera);
    seen.forEach((o) => { o.frustumCulled = true; }); off.forEach((o) => { o.visible = false; });
  }

  const alone = preparesAlone(renderer);
  // the graphics card has caught up with everything asked of it
  async function settled() {
    const gl = renderer.getContext(), mark = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    while (mark && gl.getSyncParameter(mark, gl.SYNC_STATUS) !== gl.SIGNALED && !gl.isContextLost()) await new Promise((r) => setTimeout(r, 15));
    gl.deleteSync(mark);
  }

  return {
    get level() { return level; },
    alone, settled,
    resize,
    // `q`: the sharpness the other room already settled on
    start(w, h, q = 0) { W = w; H = h; setLevel(pinned ? level : q); },
    // build every shader before it is first drawn, so nothing stalls on the way; `only` names some
    // of the room's meshes, for when not all of it is needed yet
    compile(only) {
      share(scene);
      const flat = new PlaneGeometry(2, 2).deleteAttribute('normal'), build = (target, what) => { renderer.setRenderTarget(target); return renderer.compileAsync(what, camera, what === part ? scene : null).catch(() => {}); };
      const part = only && { traverse: (f) => only.forEach(f), traverseVisible() {} };
      const sheets = (...list) => { const s = new Scene(); list.forEach((m) => s.add(new Mesh(flat, m))); return s; };
      const all = [build(room, part || scene), build(bloom.renderTargetBright, sheets(bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial)), build(null, sheets(grade))];
      renderer.setRenderTarget(null);
      return Promise.all(all).then(alone ? settled : undefined);
    },
    // The same, one shader after another. All at once is quicker, but it keeps the graphics card and
    // every core busy, and a page that is on the screen meanwhile stands still for a second or two.
    async compileInTurn(pause, atOnce = () => 1) {
      if (alone && atOnce() > 1) return this.compile();
      share(scene);
      const queue = [], built = renderer.info.programs;
      let going = [];
      scene.traverse((o) => { if (o.material) queue.push(o); });
      for (const o of queue) {
        const key = [o.material].flat().map((m) => m.uuid).join() + !!o.isInstancedMesh + !!o.receiveShadow, before = built.length;
        if (known.has(key)) continue;
        known.add(key);
        renderer.setRenderTarget(room);
        const one = renderer.compileAsync({ traverse: (f) => f(o), traverseVisible() {} }, camera, scene).catch(() => {});
        if (built.length === before) continue;               // it shares a shader with something else
        if (going.push(one) < atOnce()) continue;
        await Promise.all(going); going = [];
        if (alone) await settled();
        await pause();
      }
      await Promise.all(going);
      const flat = new PlaneGeometry(2, 2).deleteAttribute('normal');
      if (!known.has(grade)) for (const [target, m] of [[bloom.renderTargetBright, bloom.materialHighPassFilter], ...bloom.separableBlurMaterials.map((b) => [bloom.renderTargetBright, b]), [bloom.renderTargetBright, bloom.compositeMaterial], [null, grade]]) {
        renderer.setRenderTarget(target);
        await renderer.compileAsync(new Scene().add(new Mesh(flat, m)), camera).catch(() => {});
        if (alone) await settled();
        await pause();
      }
      known.add(grade);
      renderer.setRenderTarget(null);
    },
    // A picture for another page to show in a doorway: the dark corners and the grain are left for that page to add.
    glimpse(on) { grade.uniforms.uVig.value = on ? 0 : vignette; grade.uniforms.uGrain.value = on ? 0 : 0.026; },
    // the size to draw at, where it may well be right already
    fit(w, h) { if (w !== W || h !== H) resize(w, h); },
    get size() { return room; },
    // The first picture, a few pieces at a time with `pause()` in between, for a room that is built
    // while something else is on the screen.
    async firstPicture(pause, share = 3) {
      const all = [], lights = [];
      scene.traverse((o) => { if (o.isLight) { if (o.castShadow) lights.push(o); } else if (o.material) all.push(o); });
      const layers = all.map((o) => o.layers.mask), culled = all.map((o) => o.frustumCulled);
      const only = (from, to) => all.forEach((o, i) => { o.layers.mask = i >= from && i < to ? layers[i] : 0; });
      const { width, height } = room;
      room.viewport.set(0, 0, 32, 32); room.scissor.set(0, 0, 32, 32); room.scissorTest = true;      // a stamp is enough to send it all
      for (let i = 0; i < all.length; i += share) {
        only(i, i + share);
        all.slice(i, i + share).forEach((o) => { o.frustumCulled = false; });
        renderer.setRenderTarget(room); renderer.render(scene, camera);
        all.forEach((o, k) => { o.layers.mask = layers[k]; o.frustumCulled = culled[k]; });     // nothing is left half hidden
        await pause();
      }
      room.viewport.set(0, 0, width, height); room.scissor.set(0, 0, width, height); room.scissorTest = false;
      lights.forEach((l) => { l.shadow.needsUpdate = true; });
      warm = true;
    },
    // something new has joined the room: send it to the graphics card with the next picture
    joined() { warm = false; },
    // While `on`, the sharpness stays as it is: a change shows as a jolt in the middle of a walk, and
    // frames slowed down by building the other room say nothing about this one.
    hold(on) { if (on !== steady) { steady = on; rest(); } },
    render(now) {
      if (next >= 0 && !steady) { setLevel(next); next = -1; }
      grade.uniforms.uTime.value = (now % 10000) / 1000;
      renderer.setRenderTarget(room);
      if (warm) renderer.render(scene, camera); else { warm = true; drawAll(); }
      if (LEVELS[level].bloom) glow();
      paint(null, grade);
      // an open dialog slows the page for its own reasons: do not judge the room by it
      if (document.querySelector('dialog[open]')) { rest(); return; }
      if (last && !steady) watchPace(now - last, now);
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
