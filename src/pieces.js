// What every decoration in the gallery is made with. A piece is at most two meshes, one matt and one
// metal, coloured point by point. All pieces share these two materials, so a new kind of decoration
// never needs a new shader or a picture of its own, only a shape.
import { BufferAttribute, Color, Group, MathUtils, Mesh, MeshStandardMaterial } from 'three';
import { mergeGeometries } from 'three-addons/utils/BufferGeometryUtils.js';
import { indexed } from './lean.js';

const matt = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, vertexColors: true });
const metal = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.9, vertexColors: true });
const tint = new Color(), dark = new Color();

/**
 * Collects coloured shapes and bakes them into one piece.
 * `add(shape, colour, { x, y, z, rx, ry, rz, metal, foot })`: turned first (x, then y, then z), then moved.
 * `foot` (0 to 1) is how much darker its lowest points are than its highest, which stands in for shade.
 */
export function piece() {
  const lists = [[], []];
  const add = (geo, colour, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, metal: shiny = false, foot = 0 } = {}) => {
    const g = indexed(geo);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz);
    g.translate(x, y, z); g.computeBoundingBox();
    const P = g.attributes.position, { min, max } = g.boundingBox, c = new Uint8Array(P.count * 3);
    tint.set(colour);
    for (let i = 0; i < P.count; i++) {
      dark.copy(tint).multiplyScalar(1 - foot * (1 - MathUtils.smoothstep(P.getY(i), min.y, max.y)));
      c[i * 3] = dark.r * 255; c[i * 3 + 1] = dark.g * 255; c[i * 3 + 2] = dark.b * 255;
    }
    g.setAttribute('color', new BufferAttribute(c, 3, true));
    lists[shiny ? 1 : 0].push(g);
    return g;
  };
  const done = () => {
    const out = new Group();
    lists.forEach((list, k) => {
      if (!list.length) return;
      const m = new Mesh(mergeGeometries(list), k ? metal : matt);
      list.forEach((g) => g.dispose());
      m.castShadow = m.receiveShadow = true; out.add(m);
    });
    return out;
  };
  return { add, done };
}
