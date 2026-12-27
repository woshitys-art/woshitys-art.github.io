// Procedural surfaces for the well. Every texture is painted at load, 512 px at most.
// Each surface comes as { map, surf }: `map` is the colour, `surf` packs height in red
// and roughness in green, so one texture serves as both bumpMap and roughnessMap.
import { CanvasTexture, SRGBColorSpace, NoColorSpace, RepeatWrapping } from 'three';

export function mulberry(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// tileable Perlin noise, octaves summed, about -1 to 1. fx and fy are cells per tile.
export function perlin(size, fx, fy, octaves, seed) {
  const out = new Float32Array(size * size);
  const rnd = mulberry(seed);
  // per column: the cell, its neighbour, the offset and its fade, worked out once per octave
  const X0 = new Int32Array(size), X1 = new Int32Array(size), DX = new Float64Array(size), SX = new Float64Array(size);
  let amp = 1, total = 0;
  for (let o = 0; o < octaves; o++) {
    const nx = Math.min(size / 2, fx << o), ny = Math.min(size / 2, fy << o);
    const gx = new Float32Array(nx * ny), gy = new Float32Array(nx * ny);
    for (let i = 0; i < gx.length; i++) { const a = rnd() * Math.PI * 2; gx[i] = Math.cos(a); gy[i] = Math.sin(a); }
    for (let x = 0; x < size; x++) {
      const u = (x / size) * nx, x0 = Math.floor(u), dx = u - x0;
      X0[x] = x0; X1[x] = (x0 + 1) % nx; DX[x] = dx; SX[x] = dx * dx * dx * (dx * (dx * 6 - 15) + 10);
    }
    for (let y = 0; y < size; y++) {
      const v = (y / size) * ny, y0 = Math.floor(v), dy = v - y0, y1 = (y0 + 1) % ny;
      const sy = dy * dy * dy * (dy * (dy * 6 - 15) + 10), r0 = y0 * nx, r1 = y1 * nx, dy1 = dy - 1, row = y * size;
      for (let x = 0; x < size; x++) {
        const x0 = X0[x], x1 = X1[x], dx = DX[x], sx = SX[x];
        const a = r0 + x0, b = r0 + x1, c = r1 + x0, d = r1 + x1;
        const na = gx[a] * dx + gy[a] * dy, nb = gx[b] * (dx - 1) + gy[b] * dy;
        const nc = gx[c] * dx + gy[c] * dy1, nd = gx[d] * (dx - 1) + gy[d] * dy1;
        const top = na + (nb - na) * sx;
        out[row + x] += (top + (nc + (nd - nc) * sx - top) * sy) * amp;
      }
    }
    total += amp; amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] = (out[i] / total) * 1.6;
  return out;
}

export function canvasTex(w, h, paint, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c);
  t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
  t.anisotropy = 8;
  return t;
}

// fill a canvas pixel by pixel; fn writes [r, g, b] in 0..255
function pixels(size, fn, srgb, over) {
  const t = canvasTex(size, size, (g) => {
    const img = g.createImageData(size, size), px = img.data, c = [0, 0, 0];
    for (let i = 0, j = 0; i < size * size; i++, j += 4) {
      fn(i, c);
      px[j] = c[0]; px[j + 1] = c[1]; px[j + 2] = c[2]; px[j + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    over?.(g, size);
  }, srgb);
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// matte plaster over concrete: trowel sweeps, pits and a few hairline cracks
export function plaster(size) {
  const broad = perlin(size, 3, 3, 4, 101), sweep = perlin(size, 4, 14, 3, 102), fine = perlin(size, 48, 48, 2, 103);
  const cracks = (alpha) => (g, s) => {
    const rnd = mulberry(104);
    for (let i = 0; i < 5; i++) {
      let x = rnd() * s, y = rnd() * s, a = rnd() * 6.28;
      g.strokeStyle = `rgba(0,30,0,${alpha})`; g.lineWidth = 0.8 * (s / 512);
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 14; k++) { a += (rnd() - 0.5) * 1.1; x += Math.cos(a) * s * 0.02; y += Math.sin(a) * s * 0.02; g.lineTo(x, y); }
      g.stroke();
    }
  };
  return {
    map: pixels(size, (i, c) => {
      const v = 150 + broad[i] * 62 + sweep[i] * 26 + fine[i] * 14;
      c[0] = v * 0.97; c[1] = v; c[2] = v * 1.05;
    }, true, cracks(0.35)),
    surf: pixels(size, (i, c) => {
      const pit = fine[i] > 0.42 ? -0.35 : 0;
      c[0] = 255 * clamp01(0.5 + sweep[i] * 0.3 + broad[i] * 0.22 + fine[i] * 0.12 + pit);
      c[1] = 255 * clamp01(0.9 + broad[i] * 0.12 - sweep[i] * 0.06); c[2] = 255;
    }, false, cracks(0.6)),
  };
}

// old polished concrete: worn, glossier patches between dull ones, with cast joints
export function concrete(size) {
  const broad = perlin(size, 3, 3, 4, 111), mid = perlin(size, 9, 9, 3, 112), fine = perlin(size, 64, 64, 2, 113);
  const rnd = mulberry(114);
  const joints = (style, w) => (g, s) => {
    g.strokeStyle = style; g.lineWidth = w * (s / 512);
    g.beginPath(); g.moveTo(0, s / 2); g.lineTo(s, s / 2); g.moveTo(s / 2, 0); g.lineTo(s / 2, s); g.stroke();
  };
  return {
    map: pixels(size, (i, c) => {
      const v = 128 + broad[i] * 58 + mid[i] * 26 + fine[i] * 16 + (rnd() - 0.5) * 12;
      c[0] = v * 1.01; c[1] = v; c[2] = v * 0.98;
    }, true, joints('rgba(14,14,16,.7)', 2.4)),
    surf: pixels(size, (i, c) => {
      const worn = clamp01(0.5 + broad[i] * 0.9 + mid[i] * 0.35);
      c[0] = 255 * clamp01(0.55 + mid[i] * 0.16 + fine[i] * 0.14);
      c[1] = 255 * clamp01(0.42 + worn * 0.42 + fine[i] * 0.1); c[2] = 255;
    }, false, joints('rgba(20,240,0,.8)', 3)),
  };
}

// walnut boards, grain running along u
export function wood(size) {
  const warp = perlin(size, 2, 4, 3, 121), grain = perlin(size, 3, 64, 3, 122), pore = perlin(size, 8, 128, 1, 123), wear = perlin(size, 4, 4, 3, 124);
  const ring = new Float32Array(size * size);
  for (let i = 0; i < ring.length; i++) {
    const y = Math.floor(i / size) / size;
    ring[i] = 0.5 + 0.5 * Math.sin((y * 9 + warp[i] * 1.5) * Math.PI * 2);
  }
  return {
    map: pixels(size, (i, c) => {
      const t = clamp01(0.42 + ring[i] * 0.3 + grain[i] * 0.4 + wear[i] * 0.12 - (pore[i] > 0.3 ? 0.18 : 0));
      c[0] = 48 + t * 84; c[1] = 33 + t * 60; c[2] = 24 + t * 42;
    }, true),
    surf: pixels(size, (i, c) => {
      c[0] = 255 * clamp01(0.6 + grain[i] * 0.35 - (pore[i] > 0.3 ? 0.35 : 0));
      c[1] = 255 * clamp01(0.55 + wear[i] * 0.34 - ring[i] * 0.12 + (pore[i] > 0.3 ? 0.18 : 0)); c[2] = 255;
    }, false),
  };
}

// brushed dark steel with handling scratches and greasy smudges
export function steel(size) {
  const brush = perlin(size, 2, 128, 2, 131), smudge = perlin(size, 4, 4, 3, 132), hair = perlin(size, 6, 200, 1, 133);
  const scratches = (light) => (g, s) => {
    const rnd = mulberry(134);
    for (let i = 0; i < 95; i++) {
      const x = rnd() * s, y = rnd() * s, deep = rnd() < 0.16, a = (rnd() - 0.5) * (deep ? 2.4 : 0.9);
      const len = s * (deep ? 0.04 + rnd() * 0.12 : 0.05 + rnd() * 0.3);
      g.strokeStyle = light ? `rgba(255,252,244,${deep ? 0.5 : 0.06 + rnd() * 0.16})` : `rgba(${deep ? 0 : 60},${deep ? 40 : 90},0,${deep ? 0.8 : 0.25})`;
      g.lineWidth = (deep ? 1.3 : 0.7) * (s / 512);
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
    }
  };
  return {
    map: pixels(size, (i, c) => {
      const v = 190 + brush[i] * 20 + hair[i] * 12 - Math.max(0, smudge[i]) * 60;
      c[0] = v; c[1] = v; c[2] = v * 0.99;
    }, true, scratches(true)),
    surf: pixels(size, (i, c) => {
      c[0] = 255 * clamp01(0.6 + brush[i] * 0.2 + hair[i] * 0.1);
      c[1] = 255 * clamp01(0.56 + smudge[i] * 0.42 + brush[i] * 0.14); c[2] = 255;
    }, false, scratches(false)),
  };
}

// pebbled leather, roughness only varies a little
export function leather(size) {
  const cell = perlin(size, 40, 40, 2, 141), rub = perlin(size, 3, 3, 3, 142);
  return {
    surf: pixels(size, (i, c) => {
      const p = 1 - Math.min(1, Math.abs(cell[i]) * 2.4);
      c[0] = 255 * clamp01(0.85 - p * 0.6);
      c[1] = 255 * clamp01(0.62 + rub[i] * 0.4 + p * 0.14); c[2] = 255;
    }, false),
  };
}

// the edge of a block of paper: hundreds of thin leaves
export function paperEdge(size) {
  const lines = perlin(size, 2, size / 2, 1, 151), age = perlin(size, 2, 2, 3, 152);
  return pixels(size, (i, c) => {
    const v = 0.8 + lines[i] * 0.28 + age[i] * 0.16;
    c[0] = 224 * v; c[1] = 209 * v; c[2] = 180 * v;
  }, true);
}

// two separate noise fields for the light shafts: haze in red, streaks in green
export function hazeNoise(size) {
  const a = perlin(size, 4, 4, 4, 161), b = perlin(size, 9, 9, 3, 162);
  return pixels(size, (i, c) => {
    c[0] = 255 * clamp01(0.5 + a[i] * 0.75); c[1] = 255 * clamp01(0.5 + b[i] * 0.8); c[2] = 0;
  }, false);
}

// a satin brass plaque with lettering filled in black enamel: the letters are neither metal nor
// shiny, so no reflection washes them out. Redrawn when the fonts arrive.
export function plaque(text) {
  const W = 512, H = 96;
  const rnd = mulberry(171);
  const streaks = Array.from({ length: 240 }, () => [rnd() * H, rnd() * W, 60 + rnd() * 300, rnd()]);
  const size = text.length > 9 ? 62 : 66;
  const letters = (g, style, dy = 0) => {
    g.fillStyle = style; g.font = `800 ${size}px "Big Shoulders", "Arial Narrow", sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '5px';
    g.fillText(text.toUpperCase(), W / 2, H / 2 + 3 + dy);
  };
  const screws = (g, face, slot) => {
    for (const x of [30, W - 30]) {
      g.fillStyle = face; g.beginPath(); g.arc(x, H / 2, 9, 0, 7); g.fill();
      g.strokeStyle = slot; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 6, H / 2 - 4); g.lineTo(x + 6, H / 2 + 4); g.stroke();
    }
  };
  const colour = (g) => {
    const l = g.createLinearGradient(0, 0, W, H);
    l.addColorStop(0, '#a88a4e'); l.addColorStop(0.45, '#c2a566'); l.addColorStop(1, '#977b45');
    g.fillStyle = l; g.fillRect(0, 0, W, H);
    streaks.forEach(([y, x, len, k]) => { g.fillStyle = k > 0.5 ? 'rgba(214,190,134,.10)' : 'rgba(38,28,10,.13)'; g.fillRect(x - len / 2, y, len, 1); });
    g.strokeStyle = 'rgba(34,24,8,.65)'; g.lineWidth = 3; g.strokeRect(9, 9, W - 18, H - 18);
    letters(g, 'rgba(255,238,190,.6)', 2); letters(g, '#0b0703');
    screws(g, '#8d7748', '#2a1f0c');
  };
  const height = (g) => {
    g.fillStyle = 'rgb(170,100,255)'; g.fillRect(0, 0, W, H);
    streaks.forEach(([y, x, len, k]) => { g.fillStyle = `rgba(${k > 0.5 ? 190 : 150},${k > 0.5 ? 85 : 135},255,.4)`; g.fillRect(x - len / 2, y, len, 1); });
    g.strokeStyle = 'rgb(70,170,255)'; g.lineWidth = 3; g.strokeRect(9, 9, W - 18, H - 18);
    letters(g, 'rgb(110,240,0)');
    screws(g, 'rgb(230,90,255)', 'rgb(60,200,255)');
  };
  const map = canvasTex(W, H, colour), surf = canvasTex(W, H, height, false);
  document.fonts?.ready.then(() => { colour(map.image.getContext('2d')); height(surf.image.getContext('2d')); map.needsUpdate = surf.needsUpdate = true; });
  return { map, surf };
}

// eight old spines side by side for the unnamed books: worn cloth, gilt rules, raised bands
export const FILLER_SPINES = 8;
export function fillerSpines(size) {
  const cols = ['#2c261d', '#1f2833', '#3a2122', '#222e27', '#40341f', '#2b2436', '#473a2a', '#1a252d'];
  const rnd = mulberry(181), w = size / FILLER_SPINES;
  return canvasTex(size, size, (g) => {
    cols.forEach((col, k) => {
      const x = k * w;
      g.fillStyle = col; g.fillRect(x, 0, w, size);
      const l = g.createLinearGradient(x, 0, x + w, 0);
      l.addColorStop(0, 'rgba(0,0,0,.5)'); l.addColorStop(0.3, 'rgba(255,240,215,.10)'); l.addColorStop(0.7, 'rgba(0,0,0,0)'); l.addColorStop(1, 'rgba(0,0,0,.55)');
      g.fillStyle = l; g.fillRect(x, 0, w, size);
      for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '235,215,180'},${rnd() * 0.10})`; g.fillRect(x + rnd() * w, rnd() * size, 1 + rnd() * 3, 1 + rnd() * 12); }
      const gilt = `rgba(176,146,88,${0.35 + rnd() * 0.3})`;
      const bands = 2 + Math.floor(rnd() * 4);
      for (let b = 0; b < bands; b++) {
        const y = size * (0.1 + (b / Math.max(1, bands - 1)) * 0.8);
        g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x, y + 3 * size / 512, w, 5 * size / 512);
        g.fillStyle = gilt; g.fillRect(x + 1, y, w - 2, 2 * size / 512);
      }
      if (k % 3 !== 1) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + w * 0.12, size * 0.24, w * 0.76, size * 0.16); g.strokeStyle = gilt; g.lineWidth = 1.2; g.strokeRect(x + w * 0.16, size * 0.25, w * 0.68, size * 0.14); }
      // rubbed ends
      const e = g.createLinearGradient(0, 0, 0, size);
      e.addColorStop(0, 'rgba(210,190,150,.22)'); e.addColorStop(0.03, 'rgba(0,0,0,0)'); e.addColorStop(0.97, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,.5)');
      g.fillStyle = e; g.fillRect(x, 0, w, size);
    });
  });
}

// soft dark blob for contact shadows; `spots` are [x, y, radius, strength] in 0..1
export function contact(spots, size = 256) {
  return canvasTex(size, size, (g) => {
    for (const [x, y, r, a] of spots) {
      const gr = g.createRadialGradient(x * size, y * size, 0, x * size, y * size, r * size);
      gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(0.45, `rgba(0,0,0,${a * 0.45})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, size, size);
    }
  });
}

// one painted wall panel per tile: a flat field inside a raised moulding
export function panelling(size) {
  const broad = perlin(size, 3, 3, 3, 191), brush = perlin(size, 48, 3, 2, 192);
  const surfAt = (i) => {
    const x = (i % size) / size, y = Math.floor(i / size) / size;
    const e = Math.min(x, 1 - x, y * 1.1, (1 - y) * 0.9);     // distance to the tile's edge
    const t = (e - 0.1) / 0.05;                                // the moulding sits here
    return t < 0 ? 0.62 : t > 1 ? 0.5 : 0.62 + Math.sin(t * Math.PI) * 0.3 - t * 0.12;
  };
  return {
    map: pixels(size, (i, c) => {
      const s = surfAt(i), v = 138 + broad[i] * 30 + brush[i] * 12 + (s - 0.56) * 90;
      c[0] = v * 0.97; c[1] = v; c[2] = v * 1.04;
    }, true),
    surf: pixels(size, (i, c) => {
      c[0] = 255 * clamp01(surfAt(i) + brush[i] * 0.03); c[1] = 255 * clamp01(0.52 + broad[i] * 0.2 + brush[i] * 0.1); c[2] = 255;
    }, false),
  };
}

// oak blocks in a herringbone, waxed: every block its own tone, thin dark joints
export function herringbone(size) {
  const K = 4, CELLS = 16, cell = size / CELLS;                // a block is 4 cells long, 1 wide
  const grain = perlin(size, 4, 96, 3, 201), wear = perlin(size, 3, 3, 3, 202), rnd = mulberry(203);
  const tone = Float32Array.from({ length: CELLS * CELLS * 2 }, () => rnd());
  const at = (i) => {
    const px = i % size, py = Math.floor(i / size), x = Math.floor(px / cell), y = Math.floor(py / cell);
    const d = ((x - y) % (2 * K) + 2 * K) % (2 * K);
    const flat = d < K;                                         // lies along x, otherwise along y
    const x0 = flat ? (x - d + CELLS) % CELLS : x, y0 = flat ? y : (y - (2 * K - 1 - d) + CELLS) % CELLS;
    const along = flat ? d * cell + (px % cell) : (2 * K - 1 - d) * cell + (py % cell), across = flat ? py % cell : px % cell;
    const joint = Math.min(across, cell - 1 - across, along, K * cell - 1 - along);
    const id = (y0 * CELLS + x0) * 2 + (flat ? 0 : 1);
    // slide the grain about so no two blocks share it
    const gx = Math.floor(along + tone[id] * size) % size, gy = Math.floor(across * 1.4 + tone[(id + 7) % tone.length] * size) % size;
    return [tone[id], joint / (size / 512), grain[gy * size + gx]];
  };
  return {
    map: pixels(size, (i, c) => {
      const [t, j, g] = at(i), v = (0.62 + t * 0.34 + g * 0.3 + wear[i] * 0.1) * (j < 1 ? 0.45 : j < 2 ? 0.82 : 1);
      c[0] = 138 * v; c[1] = 108 * v; c[2] = 78 * v;
    }, true),
    surf: pixels(size, (i, c) => {
      const [t, j, g] = at(i);
      c[0] = 255 * clamp01(0.6 + (t - 0.5) * 0.12 + g * 0.2 - (j < 1.5 ? 0.35 : 0));
      c[1] = 255 * clamp01(0.3 + wear[i] * 0.2 + t * 0.08 - g * 0.12 + (j < 1.5 ? 0.35 : 0)); c[2] = 255;
    }, false),
  };
}
