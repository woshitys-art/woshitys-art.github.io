// The still picture of the gallery's first view, shown at once when someone opens art.html
// directly, while the 3D hallway is built behind it. Serve the site, then:
//   node tools/gallery-still.mjs http://localhost:8082 && python3 tools/gallery-still.py
// It is blurred on purpose, so it still fits after the artworks change in the editor. Make it
// again if the hallway itself changes: the walls, the lamps, the window, the camera.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire('/')('playwright');

const site = process.argv[2];
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
await Promise.all([['hall-still', 1900, 900], ['hall-still-tall', 900, 1200]].map(async ([name, width, height]) => {
  const p = await b.newPage({ viewport: { width, height } });
  await p.addInitScript(() => {
    localStorage.setItem('guide-hall', '1');
    const get = HTMLCanvasElement.prototype.getContext;      // keep the picture so it can be read
    HTMLCanvasElement.prototype.getContext = function (k, o) { return get.call(this, k, { ...o, preserveDrawingBuffer: true }); };
    // the first picture the visitor sees is the one drawn just before the page says it is ready
    addEventListener('DOMContentLoaded', () => {
      const hall = document.getElementById('hall');
      new MutationObserver((_, mo) => {
        if (!hall.classList.contains('ready')) return;
        mo.disconnect(); window.still = document.getElementById('hall-canvas').toDataURL('image/png');
      }).observe(hall, { attributes: true });
    });
  });
  await p.goto(`${site}/art.html?quality=0`);
  await p.waitForFunction(() => window.still, null, { timeout: 120000 });
  const png = await p.evaluate(() => window.still);
  writeFileSync(`/tmp/${name}.png`, Buffer.from(png.split(',')[1], 'base64'));
}));
await b.close();
