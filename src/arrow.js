// A see-through arrow on the gallery floor that shows the way. It bends with the passage, fades in
// from the visitor's feet and drifts gently forward. Hidden, it costs nothing.
import { BufferAttribute, BufferGeometry, Color, Mesh, MeshBasicMaterial } from 'three';
import { canvasTex } from './textures.js';

const LONG = 3.3, WIDE = 1.05, STEPS = 24;       // metres, and pieces along the bend

const paint = () => canvasTex(128, 512, (g, w, h) => {
  // the tip is at the top; three strokes of tail lead up to it
  const cx = w / 2, band = (y, up, half, thick) => { g.beginPath(); g.moveTo(cx, y - up); g.lineTo(cx + half, y); g.lineTo(cx + half, y + thick); g.lineTo(cx, y - up + thick); g.lineTo(cx - half, y + thick); g.lineTo(cx - half, y); g.closePath(); };
  const l = g.createLinearGradient(0, 0, 0, h);
  l.addColorStop(0, 'rgba(255,255,255,1)'); l.addColorStop(0.45, 'rgba(255,255,255,.8)'); l.addColorStop(1, 'rgba(255,255,255,.12)');
  g.fillStyle = l; g.strokeStyle = l; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(cx, 14); g.lineTo(w - 10, 142); g.lineTo(cx + 21, 124); g.lineTo(cx + 21, 236); g.lineTo(cx, 218); g.lineTo(cx - 21, 236); g.lineTo(cx - 21, 124); g.lineTo(10, 142); g.closePath();
  g.globalAlpha = 0.55; g.fill(); g.globalAlpha = 1; g.lineWidth = 5; g.stroke();
  for (const y of [284, 356, 428]) { band(y, 18, 21, 46); g.globalAlpha = 0.55; g.fill(); g.globalAlpha = 1; g.lineWidth = 4; g.stroke(); }
});

/** `radius` is the walking line; forward is towards a smaller angle, as everywhere in the passage. */
export function makeFloorArrow(radius) {
  const pos = [], uv = [], ix = [];
  for (let i = 0; i <= STEPS; i++) for (const s of [-1, 1]) {
    const a = -(i / STEPS) * (LONG / radius), r = radius + (s * WIDE) / 2;
    pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); uv.push(s / 2 + 0.5, i / STEPS);
    if (i && s > 0) { const k = i * 2; ix.push(k - 2, k - 1, k, k, k - 1, k + 1); }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); geo.setIndex(ix);
  const mat = new MeshBasicMaterial({ color: new Color(0xf2a33a), map: paint(), transparent: true, opacity: 0, depthWrite: false, side: 2 });
  const mesh = new Mesh(geo, mat); mesh.position.y = 0.014; mesh.visible = false;
  let on = false, from = 0, end = 0;
  return {
    mesh, length: LONG,
    /** the angle where the tail starts */
    show(th) { on = true; from = th; end = th - LONG / radius; },
    hide() { on = false; },
    /** true while there is something to see */
    step(now, dt, still) {
      const to = on ? 0.62 : 0;
      mat.opacity += (to - mat.opacity) * (1 - Math.exp(-dt / (on ? 0.5 : 0.12)));
      mesh.visible = mat.opacity > 0.01;
      if (!mesh.visible) return;
      const k = still ? 0.5 : 0.5 - 0.5 * Math.cos((now / 1000) * 2.1);
      mesh.rotation.y = -(from - (k * 0.22) / radius);
    },
    get end() { return end; },
  };
}
