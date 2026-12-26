// Three small signs for the screens over the front wall: the date, the day and the time in
// Singapore, whatever the visitor's own time zone. Repainted only when one of them changes.
import { CanvasTexture, SRGBColorSpace } from 'three';

const part = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Singapore', hourCycle: 'h23',
  day: '2-digit', month: '2-digit', year: '2-digit', weekday: 'long', hour: '2-digit', minute: '2-digit',
});
export function singaporeNow(date = new Date()) {
  const p = Object.fromEntries(part.formatToParts(date).map((x) => [x.type, x.value]));
  return [`${p.day}/${p.month}/${p.year}`, p.weekday.toUpperCase(), `${p.hour}:${p.minute}`];
}

const W = 512, H = 288;
const LABELS = ['Date', 'Day', 'Singapore time'];
function paint(g, text, label) {
  g.fillStyle = '#0a0f17'; g.fillRect(0, 0, W, H);
  const l = g.createRadialGradient(W / 2, H * 0.5, 20, W / 2, H * 0.5, W * 0.62);
  l.addColorStop(0, 'rgba(242,163,58,.16)'); l.addColorStop(1, 'rgba(242,163,58,0)');
  g.fillStyle = l; g.fillRect(0, 0, W, H);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = 176;
  const font = () => { g.font = `700 ${size}px "Big Shoulders", "Arial Narrow", sans-serif`; };
  font();
  while (g.measureText(text).width > W * 0.84) { size -= 4; font(); }
  g.shadowColor = 'rgba(255,170,80,.55)'; g.shadowBlur = 16;
  g.fillStyle = '#ffd49a'; g.fillText(text, W / 2, H * 0.44);
  g.shadowBlur = 0;
  g.font = '500 27px "Plex", sans-serif'; g.fillStyle = 'rgba(255,212,154,.72)';
  g.fillText(label, W / 2, H * 0.85);
  // faint scan lines, like the other monitors
  g.fillStyle = 'rgba(0,0,0,.14)';
  for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 1);
}

export function makeClock() {
  const canvases = LABELS.map(() => Object.assign(document.createElement('canvas'), { width: W, height: H }));
  const textures = canvases.map((c) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; });
  let shown = [], minute = -1;
  const draw = () => singaporeNow().forEach((text, i) => {
    if (shown[i] === text) return;
    shown[i] = text; paint(canvases[i].getContext('2d'), text, LABELS[i]); textures[i].needsUpdate = true;
  });
  draw();
  document.fonts?.ready.then(() => { shown = []; draw(); });
  return {
    textures,
    step() { const m = Math.floor(Date.now() / 60000); if (m !== minute) { minute = m; draw(); } },
  };
}
