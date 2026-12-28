// The opening view that is shown while the 3D room is being built: a still picture, and a film of the
// harbour already on the move. Serve the site, then:
//   node tools/opening.mjs http://localhost:8082 && python3 tools/opening.py
// Do this again if the opening view changes: the camera, the lights, the harbour, or the slides near the top.
import { createRequire } from 'node:module';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire('/')('playwright');

const site = process.argv[2], FPS = 24, SECONDS = +(process.argv[3] ?? 12), HANDS = 3;     // HANDS: pages that share the filming
rmSync('/tmp/opening', { recursive: true, force: true }); mkdirSync('/tmp/opening');
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
async function open(width, height, from) {
  const p = await b.newPage({ viewport: { width, height } });
  // without the film grain, which would only cost space
  await p.route('**/js/*.js*', async (r) => { const a = await r.fetch(); r.fulfill({ response: a, body: (await a.text()).replace(/uGrain:\{value:0?\.026\}/, 'uGrain:{value:0}') }); });
  await p.addInitScript(() => {
    localStorage.setItem('guide', '1');
    HTMLMediaElement.prototype.play = () => Promise.reject(new Error('not while filming'));
    const get = HTMLCanvasElement.prototype.getContext;      // keep the picture so it can be read
    HTMLCanvasElement.prototype.getContext = function (k, o) { return get.call(this, k, { ...o, preserveDrawingBuffer: true }); };
    // once `hold` is called the page only moves when it is told to
    const real = requestAnimationFrame.bind(window), queue = []; let now = null;
    window.requestAnimationFrame = (f) => (now === null ? real((t) => (now === null ? f(t) : queue.push(f))) : queue.push(f));
    window.hold = () => { now = performance.now(); };
    window.step = (ms) => { now += ms; queue.splice(0).forEach((f) => f(now)); };
  });
  await p.route('**/art.html', (r) => r.abort());
  await p.goto(`${site}/index.html?quality=0&still=${from}`);
  await p.waitForSelector('.stage.ready', { state: 'attached', timeout: 90000 });
  await p.waitForTimeout(6000);                              // the slides, small and then full, and the cat
  await p.evaluate(() => window.hold()); await p.waitForTimeout(500);
  return p;
}
const shoot = (p, type, q) => p.evaluate(([type, q]) => document.getElementById('well').toDataURL(type, q), [type, q]).then((d) => Buffer.from(d.split(',')[1], 'base64'));
const still = async (name, w, h) => { const p = await open(w, h, 0.0001); await p.evaluate(() => window.step(1)); writeFileSync(`/tmp/${name}.png`, await shoot(p, 'image/png')); await p.close(); };
await Promise.all([still('opening', 1900, 900), still('opening-tall', 900, 1200)]);
const frames = Math.round(FPS * SECONDS);
await Promise.all(Array.from({ length: HANDS }, async (_, k) => {
  const p = await open(1600, 758, 0.0001);
  for (let i = k; i < frames; i += HANDS) {
    await p.evaluate((t) => { window.harbourAt(t); window.step(1); }, i / FPS);
    writeFileSync(`/tmp/opening/${String(i).padStart(4, '0')}.jpg`, await shoot(p, 'image/jpeg', 0.96));
  }
}));
await b.close();
