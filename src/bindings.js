// Book-cloth, leather, page edges and shelf wood for the library, painted once and handed to
// the stylesheet as images. The library is built from page elements, which cannot be bump
// mapped, so each tile has its relief already lit from above: mid grey means flat, lighter
// catches the lamp, darker faces away. The stylesheet lays it over any colour with `overlay`.
import { perlin, wood } from './textures.js';

function tile(size, fn, type = 'image/jpeg') {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), img = g.createImageData(size, size), px = img.data, out = [0, 0, 0];
  for (let i = 0, j = 0; i < size * size; i++, j += 4) { fn(i, out); px[j] = out[0]; px[j + 1] = out[1]; px[j + 2] = out[2]; px[j + 3] = 255; }
  g.putImageData(img, 0, 0);
  return `url(${c.toDataURL(type, 0.86)})`;
}
// light a height field from the upper left
function relief(size, height, strength) {
  const h = new Float32Array(size * size);
  for (let i = 0; i < h.length; i++) h[i] = height(i % size, Math.floor(i / size), i);
  return tile(size, (i, c) => {
    const x = i % size, y = Math.floor(i / size);
    const d = h[i] - h[((y + size - 1) % size) * size + ((x + size - 1) % size)];
    c[0] = c[1] = c[2] = 128 + d * strength;
  });
}

/**
 * Paints them one after another into `into`, by the name of the stylesheet's variable. It stops
 * after each piece of work, so the page can draw a frame before asking for the next.
 */
export function* paintBindings(into) {
  const S = 256;
  const slub = perlin(S, 6, 64, 2, 301), slub2 = perlin(S, 64, 6, 2, 302); yield;
  // plain weave: threads four pixels wide passing over and under each other
  into['--linen'] = relief(S, (x, y, i) => {
    const T = 4, over = ((Math.floor(x / T) + Math.floor(y / T)) & 1) === 0;
    const across = Math.sin((((over ? y : x) % T) + 0.5) / T * Math.PI), along = Math.sin((((over ? x : y) % T) + 0.5) / T * Math.PI);
    return across * (0.55 + 0.45 * along) * (0.8 + (over ? slub[i] : slub2[i]) * 0.9);
  }, 62); yield;
  // pebbled leather with worn, smoother patches
  const cell = perlin(S, 36, 36, 2, 303), rub = perlin(S, 3, 3, 3, 304); yield;
  into['--hide'] = relief(S, (x, y, i) => Math.min(1, Math.abs(cell[i]) * 2.6) * (0.75 + rub[i] * 0.5), 105); yield;
  // leaves of paper seen edge on: [horizontal, vertical]
  const P = 128, leaf = perlin(P, 2, P / 2, 1, 305), age = perlin(P, 2, 2, 3, 306);
  const paper = (turn) => tile(P, (i, c) => {
    const k = turn ? (i % P) * P + Math.floor(i / P) : i, v = 0.86 + leaf[k] * 0.34 + age[i] * 0.1;
    c[0] = 236 * v; c[1] = 221 * v; c[2] = 190 * v;
  });
  into['--stack-h'] = paper(false); yield;
  into['--stack-v'] = paper(true); yield;
  const planks = wood(S).map.image; yield;
  into['--walnut'] = `url(${planks.toDataURL('image/jpeg', 0.84)})`;
}
