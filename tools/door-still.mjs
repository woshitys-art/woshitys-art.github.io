// The pictures of the gallery that show in the doorway until the real gallery behind it is ready.
// Serve the site, then:   node tools/door-still.mjs http://localhost:8082
// It writes img/door-0..2.webp and prints DOOR for src/well.js. Do it again when the gallery's
// start changes: the first artworks and their walls, the decorations, the lamps, the window.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire('/')('playwright');

const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 900, height: 560 } });
await p.addInitScript(() => {
  if (window !== top) return;
  localStorage.setItem('guide', '1'); localStorage.setItem('guide-hall', '1');
  // without a graphics card the room takes all the time there is, so it draws seldom once it stands
  const soon = requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (f) => (document.querySelector('.stage.ready') ? setTimeout(() => soon(f), 1500) : soon(f));
  window.taken = [];
  window.doorStill = (canvas, spot) => {
    if (taken.length === 3) return;
    const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
    c.getContext('2d').drawImage(canvas, 0, 0);
    taken.push({ spot, webp: c.toDataURL('image/webp', 0.86) });
  };
});
await p.goto(`${process.argv[2]}/index.html?quality=0#fall-end`);
await p.waitForFunction(() => window.taken.length === 3, null, { timeout: 90000 });
const round = (v) => (Array.isArray(v) ? v.map(round) : +v.toFixed(5));
for (const [i, { spot, webp }] of (await p.evaluate(() => window.taken)).entries()) {
  writeFileSync(new URL(`../img/door-${i}.webp`, import.meta.url), Buffer.from(webp.split(',')[1], 'base64'));
  console.log(`    { ${Object.entries(spot).map(([k, v]) => `${k}: ${JSON.stringify(round(v)).replaceAll(',', ', ')}`).join(', ')} },`);
}
await b.close();
