// Work that never reaches the screen, left out. Nothing in here changes a pixel.
import { Mesh, BufferGeometry, Float32BufferAttribute, MeshBasicMaterial, ShaderChunk } from 'three';

// ---------- lights ----------
// three.js works out the full shine of every light on every pixel, also where the light is out of
// reach, behind the surface or wholly in shadow, and then adds nothing. Ask first instead.
// (A clear coat has a surface direction of its own, so it only gets the reach and shadow tests.)
ShaderChunk.lights_fragment_begin = ShaderChunk.lights_fragment_begin
  .replace(/get(Point|Spot|Directional)LightInfo\([^;]*;/g, `$&
		#ifndef USE_CLEARCOAT
		directLight.visible = directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0;
		#endif`)
  .replace(/RE_Direct\( directLight/g, 'if ( directLight.visible && directLight.color != vec3( 0.0 ) ) RE_Direct( directLight');

// ---------- order ----------
// What stands in front is drawn first, so the part of a wall it hides is never worked out.
// The higher the number, the further back: 0 is everything that is not named here.
export const BACK = { shelf: 1, bezel: 2, inner: 2, floor: 3, wall: 4, ceiling: 5, outside: 6 };
export const behind = (mesh, place) => { mesh.renderOrder = BACK[place]; return mesh; };

// ---------- shapes ----------
/** A copy whose corners are stored, and worked out, once for all the triangles that share them. */
export function indexed(geo) {
  const g = geo.clone();
  if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
  return g;
}
/** A box whose sides share a material draws those sides in one go. */
export function gather(mesh) {
  const { geometry: g, material: mats } = mesh, kinds = [...new Set(mats)], ix = [];
  const groups = kinds.map((m, k) => {
    const start = ix.length;
    g.groups.forEach((o) => { if (mats[o.materialIndex] === m) for (let i = 0; i < o.count; i++) ix.push(g.index.array[o.start + i]); });
    return [start, ix.length - start, k];
  });
  g.setIndex(ix); g.clearGroups(); groups.forEach((o) => g.addGroup(...o));
  mesh.material = kinds;
  return mesh;
}

// ---------- shadows ----------
// The projector's reels never stop, so the key light's shadow is redrawn all the time, and with it
// the shadow of every still thing in the room. Keep a copy of the still part and draw only the
// reels over it.
const MOVING = 1;               // the layer of the things that keep moving
export function stillShadows(renderer, light, scene, group, head, movers) {
  const gl = renderer.getContext(), layers = light.shadow.camera.layers, size = light.shadow.mapSize;
  const fbo = (target) => renderer.properties.get(target).__webglFramebuffer;
  let copy = null, fresh = false, saving = false;
  // a triangle without a size: it is there to be reached between the still things and the moving ones
  const mark = new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(new Float32Array(9), 3)), new MeshBasicMaterial());
  mark.layers.set(MOVING); mark.castShadow = true; mark.frustumCulled = false;
  mark.onBeforeShadow = () => {
    const map = fbo(light.shadow.map), kept = fbo(copy);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, saving ? map : kept);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, saving ? kept : map);
    gl.blitFramebuffer(0, 0, size.x, size.y, 0, 0, size.x, size.y, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, map);
  };
  head.add(mark);
  return {
    /** Redraw the shadow. `still` says that only the movers have moved since the last time. */
    redraw(still) {
      light.shadow.needsUpdate = true;
      if (!still || !light.shadow.map) { fresh = false; layers.set(0); return; }
      saving = !fresh;
      if (saving) {
        if (!copy) { copy = light.shadow.map.clone(); renderer.initRenderTarget(copy); }
        // shadows are drawn in the order of the scene: still things, the mark, the movers
        scene.add(group); group.add(head); head.add(mark, ...movers);
        movers.forEach((m) => m.traverse((o) => o.layers.enable(MOVING)));
        layers.enable(MOVING); layers.enable(0);
      } else layers.set(MOVING);
      fresh = true;
    },
    /** Something else that casts a shadow has moved. */
    stale() { fresh = false; },
  };
}
