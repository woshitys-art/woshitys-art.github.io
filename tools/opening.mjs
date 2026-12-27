// The still picture of the opening view that is shown while the 3D room is being built.
// Serve a build of the site with `uGrain` set to 0 in js/well.js, then:
//   node tools/opening.mjs http://localhost:8082 && python3 tools/opening.py
// Do this again if the opening view changes: the camera, the lights, or the slides near the top.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire('/')('playwright');

const site = process.argv[2];
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
await Promise.all([['opening', 1900, 900], ['opening-tall', 900, 1200]].map(async ([name, width, height]) => {
  const p = await b.newPage({ viewport: { width, height } });
  await p.addInitScript(() => {
    localStorage.setItem('guide-seen', '1');
    const get = HTMLCanvasElement.prototype.getContext;      // keep the picture so it can be read
    HTMLCanvasElement.prototype.getContext = function (k, o) { return get.call(this, k, { ...o, preserveDrawingBuffer: true }); };
  });
  await p.goto(`${site}/index.html?quality=0&still=0`);
  await p.waitForSelector('.stage.ready', { state: 'attached', timeout: 90000 });
  await p.waitForTimeout(12000);                             // the slides, small and then full
  const png = await p.evaluate(() => document.getElementById('well').toDataURL('image/png'));
  writeFileSync(`/tmp/${name}.png`, Buffer.from(png.split(',')[1], 'base64'));
}));
await b.close();
