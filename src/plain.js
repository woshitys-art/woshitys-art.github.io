// One shader for every plain material. three.js writes a separate shader for each mix of pictures
// (colour, relief, shine, glow), sides and shapes, and a graphics card needs about 160 ms to prepare
// each one. Firefox stands still meanwhile, so the two dozen of a room froze it for four seconds.
// Here every plain material is given all the pictures, blank where it has none, and asks for both
// sides, while the graphics card still leaves out the side that is not wanted. It looks the same.
import { BackSide, BufferAttribute, BufferGeometry, DataTexture, DoubleSide, FrontSide, NoBlending } from 'three';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';

const BLANK = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
BLANK.needsUpdate = true;
const PICTURES = ['map', 'bumpMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap'];
const NO = { value: 0 }, YES = { value: 1 };

/** Gives a material its true sides back after `bothSides`: call once for each renderer. */
export function keepSides(renderer) {
  const { state } = renderer, gl = renderer.getContext(), set = state.setMaterial;
  state.setMaterial = (m, flipped) => {
    const only = m.userData.only;
    set(m, flipped);
    if (only === undefined) return;
    state.enable(gl.CULL_FACE);
    state.setFlipSided((only === BackSide) !== !!flipped);
  };
}
function bothSides(m) {
  m.forceSinglePass = true;
  if (m.side === DoubleSide) return;
  m.userData.only = m.side;
  m.shadowSide ??= m.side === FrontSide ? BackSide : FrontSide;       // what the shadows already used
  if (m.side === BackSide) m.bumpScale *= -1;                         // seen from behind, a relief is read the other way round
  m.side = DoubleSide;
}

// Shapes without colours of their own are white. One long list of white serves all of them.
let white = new BufferAttribute(new Uint8Array(0), 3, true);
function whiten(geometries) {
  const bare = [...geometries].filter((g) => !g.attributes.color), most = Math.max(0, ...bare.map((g) => g.attributes.position.count));
  if (most > white.count) white = new BufferAttribute(new Uint8Array(most * 3).fill(255), 3, true);
  bare.forEach((g) => g.setAttribute('color', white));
}

const done = new WeakSet();
/** Gives every plain material in the scene the same shader. Call before the first is prepared. */
export function share(scene) {
  const shapes = new Set();
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    for (const m of [o.material].flat()) {
      if (m.type !== 'MeshStandardMaterial' || m.customised) continue;
      shapes.add(o.geometry);
      if (done.has(m)) continue;
      done.add(m);
      for (const k of PICTURES) m[k] ??= BLANK;
      bothSides(m);
      m.vertexColors = true;
      const uSolid = m.transparent ? NO : YES, uBehind = m.userData.only === BackSide ? YES : NO, uSway = m.userData.sway || NO;
      if (!m.transparent) m.blending = NoBlending;
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, { uSolid, uBehind, uSway });
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uSway, uBehind;')
          .replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\ntransformedNormal *= 1.0 - 2.0 * uBehind;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            if (uSway > 0.0) {                 // leaves stir, more towards the tip
              float lift = max(0.0, position.y - 0.4);
              transformed.x += lift * 0.02 * sin(uSway * 0.7 + position.z * 5.0);
              transformed.z += lift * 0.016 * sin(uSway * 0.9 + position.x * 6.0);
            }`);
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSolid;')
          .replace('#include <opaque_fragment>', 'diffuseColor.a = max(diffuseColor.a, uSolid);\n#include <opaque_fragment>');
      };
      m.customProgramCacheKey = () => 'plain';
    }
  });
  whiten(shapes);
}

/** One shape repeated at each of the places (matrices), as a single ordinary shape. */
export function repeated(geo, places) {
  const one = new BufferGeometry();
  for (const k of ['position', 'normal', 'uv']) if (geo.attributes[k]) one.setAttribute(k, geo.attributes[k]);
  if (geo.index) one.setIndex(geo.index);
  return mergeGeometries(places.map((m) => one.clone().applyMatrix4(m)));
}
