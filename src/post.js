// Shared finishing pass for both 3D rooms: neutral tone mapping, a light bloom on
// the brightest things, a soft vignette and fine film grain.
import { Vector2 } from 'three';
import { EffectComposer } from 'three-addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three-addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three-addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three-addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three-addons/postprocessing/OutputPass.js';

export function makePost(renderer, scene, camera, { strength = 0.45, radius = 0.5, threshold = 1, vignette = 0.55 } = {}) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(256, 256), strength, radius, threshold);
  composer.addPass(bloom);
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: vignette } },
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
  return {
    setSize(w, h) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); },
    render(now) { grade.uniforms.uTime.value = (now % 10000) / 1000; composer.render(); },
  };
}
