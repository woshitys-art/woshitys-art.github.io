// The library: a full-screen room that opens when a book is pulled from the
// shelf. Three views, each one step deeper:
//   row      every book standing on a shelf, spine out; the chosen one turns
//            face-out. Arrow keys, wheel, drag or a click move along the row.
//   details  the chosen book on its own; drag it to turn it over. Text beside it.
//   open     the book opens; drag a page corner (or use the arrows) to turn
//            pages, and switch on the highlighter to mark a page.
// Built with CSS 3D so it stays light next to the WebGL well.
import { books as allBooks, shelves } from './data.js';
import { paintBindings } from './bindings.js';
import { sideways } from './turn.js';

let shelfId = shelves[0].id;
let books = allBooks.filter((b) => b.shelf === shelfId);
let moved = false;

// a phone on its side gives the open book the full height under the top bar
const PAGE_W = () => (sideways.matches ? Math.min(innerWidth * 0.3, (innerHeight - 78) / 1.42) : innerWidth < 700
  ? Math.min(160, (innerWidth - 48) / 2)
  : Math.min(420, innerWidth * 0.23, (innerHeight - 230) / 1.42));
const FILL = ['#2b2723', '#3a2f26', '#22303a', '#3b3a33', '#2e2a36', '#40291f', '#26352c', '#333'];

let dlg, rail, track, row, foot, footTitle, detail, tome, panel, tools, count, hiBtn, canvas, ctx, zoom;
let view = 'row', active = 0, onClose = null;
let leaves = [], turned = 0, spin = { x: -8, y: -24 }, strokes = new Map();

// deterministic sizes so the row never reshuffles
function dims(i) {
  const r = (n) => { const x = Math.sin((i + 1) * 91.7 + n * 12.9) * 43758.5; return x - Math.floor(x); };
  return { h: 1 + r(1) * 0.14, t: 0.15 + r(2) * 0.09 };
}

const kindOf = (b) => (shelves.find((s) => s.id === b.shelf)?.label || '').replace(/s$/, '');

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function coverFace(b, cls = 'face front') {
  const f = el('div', cls);
  f.style.setProperty('--c', b.color);
  if (b.cover) {
    const img = el('img'); img.src = b.cover; img.alt = ''; img.draggable = false;
    f.append(img);
  } else {
    f.append(el('span', 'kind', kindOf(b)), el('strong', '', b.title), el('span', 'yr', b.year));
  }
  return f;
}

// a closed book as a CSS box: front, back, spine, page edge, top
function box(b, i) {
  const d = dims(i);
  const w = el('div', 'b3');
  w.style.setProperty('--c', b.color);
  w.style.setProperty('--hk', d.h);
  w.style.setProperty('--tk', d.t);
  const spine = el('div', 'face spine');
  // light that changes as the row moves lies in sheets over the spine and only fades: nothing is repainted
  spine.append(el('i', 'rim'), el('i', 'rim far'), el('i', 'dim'), el('span', 'st', b.title), el('span', 'sy', b.year));
  // cloth and leather bindings alternate along the shelf
  w.classList.add(Math.abs(i) % 2 ? 'hide' : 'linen');
  w.append(coverFace(b), el('div', 'face back'), spine, el('div', 'face edge'), el('div', 'face top'));
  return w;
}

// what the polished shelf shows under a book: its spine upside down, fading out, and the
// thin dark line where it stands
function footing(b, i, plain) {
  const d = dims(i), r = el('div', 'refl'), c = el('div', 'contact');
  // a second pair, as wide as the cover, takes over while the book is chosen
  const all = plain ? [r, c] : [r, c, el('div', 'refl wide'), el('div', 'contact wide')];
  for (const e of all) { e.setAttribute('aria-hidden', 'true'); e.style.setProperty('--c', b.color); e.style.setProperty('--tk', d.t); }
  r.append(el('span', 'sy', b.year));
  return all;
}

// cloth, leather, paper and wood: painted ahead in small pieces, or all at once when a book cannot wait
const cloths = {}, painting = paintBindings(cloths);
function build() {
  dlg = el('dialog', 'library');
  while (!painting.next().done);
  for (const [k, v] of Object.entries(cloths)) dlg.style.setProperty(k, v);
  dlg.setAttribute('aria-label', 'Certificates and events');
  dlg.innerHTML = `
    <div class="lib-glow"></div><div class="lib-glow next"></div>
    <div class="lib-lamp" aria-hidden="true"></div>
    <div class="lib-top">
      <button class="lib-back" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Back to the well</span></button>
      <span class="lib-hint" aria-hidden="true"></span>
      <button class="icon-btn lib-close" type="button" aria-label="Close the library"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="lib-tabs" role="tablist" aria-label="Shelves"></div>
    <div class="lib-rail" aria-hidden="true"><div class="rail-in"></div></div>
    <div class="lib-row" role="listbox" aria-label="Books" tabindex="0"><div class="row-in"></div></div>
    <div class="lib-foot">
      <span class="lib-cur"></span>
      <div><button type="button" class="lib-act" data-act="open">Open book</button><button type="button" class="lib-act" data-act="details">Details</button></div>
    </div>
    <div class="lib-detail">
      <div class="tome-wrap"><div class="tome"></div><button type="button" class="open-pill">Open book</button></div>
      <div class="lib-panel">
        <p class="lab"></p>
        <h2></h2>
        <p class="note"></p>
        <p class="drag-tip">Drag the book to turn it over.</p>
      </div>
      <div class="lib-tools" hidden>
        <button class="icon-btn" type="button" data-turn="-1" aria-label="Previous page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <span class="lib-count"></span>
        <button class="icon-btn" type="button" data-turn="1" aria-label="Next page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        <button class="icon-btn hi" type="button" aria-pressed="false" aria-label="Highlighter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l6 6-9 9H5v-6z M4 21h7"/></svg></button>
        <button class="icon-btn" type="button" data-shut aria-label="Close the book"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
    </div>
    <button type="button" class="lib-zoom" hidden aria-label="Close the picture"><img alt=""><span></span></button>`;
  document.body.appendChild(dlg);
  zoom = dlg.querySelector('.lib-zoom');
  zoom.addEventListener('click', unzoom);
  rail = dlg.querySelector('.rail-in');
  row = dlg.querySelector('.lib-row');
  track = dlg.querySelector('.row-in');
  foot = dlg.querySelector('.lib-foot');
  footTitle = dlg.querySelector('.lib-cur');
  detail = dlg.querySelector('.lib-detail');
  tome = dlg.querySelector('.tome');
  panel = dlg.querySelector('.lib-panel');
  tools = dlg.querySelector('.lib-tools');
  count = dlg.querySelector('.lib-count');
  hiBtn = dlg.querySelector('.hi');

  shelves.forEach((sh) => {
    const t = el('button', 'lib-tab', sh.label);
    t.type = 'button'; t.dataset.shelf = sh.id;
    t.setAttribute('role', 'tab');
    t.addEventListener('click', () => { setShelf(sh.id); select(0); });
    dlg.querySelector('.lib-tabs').append(t);
  });

  dlg.querySelector('.lib-close').addEventListener('click', () => dlg.close());
  dlg.querySelector('.lib-back').addEventListener('click', back);
  dlg.querySelectorAll('.lib-act').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.act === 'open') openNow(); else setView('details');
  }));
  dlg.querySelector('.open-pill').addEventListener('click', openTome);
  dlg.querySelectorAll('[data-turn]').forEach((b) => b.addEventListener('click', () => turn(+b.dataset.turn)));
  dlg.querySelector('[data-shut]').addEventListener('click', shutTome);
  hiBtn.addEventListener('click', () => {
    const on = hiBtn.getAttribute('aria-pressed') !== 'true';
    hiBtn.setAttribute('aria-pressed', on);
    detail.classList.toggle('hi-on', on);
  });

  // Esc steps back one level instead of leaving at once
  dlg.addEventListener('cancel', (e) => {
    if (!zoom.hidden) { e.preventDefault(); unzoom(); } else if (view !== 'row') { e.preventDefault(); back(); }
  });
  dlg.addEventListener('close', () => {
    clearTimeout(opening);
    unzoom();
    document.documentElement.classList.remove('viewer-open');
    const cb = onClose; onClose = null; if (cb) cb();
  });
  dlg.addEventListener('keydown', (e) => {
    if (!zoom.hidden) return;
    if (view === 'row') {
      if (e.key === 'ArrowRight') { e.preventDefault(); select(active + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); select(active - 1); }
      if (e.key === 'Enter' && e.target === row) { e.preventDefault(); openNow(); }
    } else if (view === 'open') {
      if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); }
    } else if (e.key === 'Enter' && e.target === dlg) openTome();
  });

  // wheel and drag along the row
  let acc = 0, wheelT = 0, sx = 0, down = false;
  row.addEventListener('wheel', (e) => {
    e.preventDefault();
    acc += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const now = performance.now();
    if (Math.abs(acc) > 60 && now - wheelT > 140) { select(active + Math.sign(acc)); acc = 0; wheelT = now; }
  }, { passive: false });
  // the gold on the front cover answers to the mouse
  let foil = 0;
  row.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || foil || down) return;
    foil = requestAnimationFrame(() => { foil = 0; track.querySelector('.slot.active')?.style.setProperty('--foil', `${Math.round(15 + (e.clientX / innerWidth) * 70)}%`); });
  });
  row.addEventListener('pointerdown', (e) => { down = true; moved = false; sx = e.clientX; });
  addEventListener('pointermove', (e) => {
    if (!down || view !== 'row') return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 60) { select(active - Math.sign(dx)); sx = e.clientX; moved = true; }
  });
  addEventListener('pointerup', () => { down = false; setTimeout(() => { moved = false; }, 0); });

  setupTomeDrag();
  addEventListener('resize', () => { if (dlg.open) { layoutRow(); sizeTome(); } });
}

// Keepsakes stand beside the books they belong to, each at most once. The height is a share of a book's.
// The pictures are taken from the models in props.js by tools/shoot-props.html
const KEEP = [
  ['hat', /vietnam/i, 0.46, 512 / 452], ['ship', /maritime|logistics|supply|shipping/i, 0.34, 512 / 284],
  ['belt', /taekwondo|karate|judo|belt/i, 0.27, 512 / 341], ['trophy', /place|competition|award|champion/i, 0.44, 415 / 512],
  ['globe', /asean|diplomacy|international/i, 0.62, 361 / 512], ['brushes', /portfolio|design|art\b/i, 0.46, 212 / 512],
];
const LABEL = { cat: 'Bastet', hat: 'Vietnam', ship: 'Logistics', belt: 'Martial arts', trophy: 'Awards', globe: 'World', brushes: 'Portfolio' };
const brassLabel = (text) => { const l = el('div', 'lip', text); l.setAttribute('aria-hidden', 'true'); return l; };

// fetched while the visitor is still in the room, so they stand on the shelf when it opens
const ready = [];
export function keepsakesAhead() {
  if (ready.length || navigator.connection?.saveData) return;
  const ids = KEEP.filter(([, about]) => books.some((b) => about.test(b.title))).map(([id]) => id);
  for (const id of ['cat', 'cat-ear', 'cat-shut', 'stack1', 'stack2', ...ids]) {
    const i = new Image(); i.src = `img/keep/${id}.webp`; i.decode().catch(() => {}); ready.push(i);
  }
}

// a second row of books standing in the dark behind the first
let behindPic = '';
const STACK1 = 512 / 257, STACK2 = 512 / 205;
function behind() {
  paintBehind();
  const d = el('div', 'behind'); d.style.backgroundImage = behindPic; d.setAttribute('aria-hidden', 'true');
  return d;
}
function paintBehind() {
  if (!behindPic) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), r = (n) => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
    c.width = 1024; c.height = 256; g.filter = 'blur(1.6px)';
    for (let x = 0, i = 1; x < 1024; i++) {
      const w = Math.min(1024 - x, 22 + r(i) * 26), h = 170 + r(i + 50) * 70, hue = [14, 28, 205, 150, 350][Math.floor(r(i + 90) * 5)];
      if (r(i + 200) > 0.12) {
        const l = g.createLinearGradient(x, 0, x + w, 0);
        l.addColorStop(0, `hsl(${hue} 26% 4%)`); l.addColorStop(0.45, `hsl(${hue} 26% ${11 + r(i + 7) * 5}%)`); l.addColorStop(1, `hsl(${hue} 26% 4%)`);
        g.fillStyle = l; g.fillRect(x + 1, 256 - h, w - 2, h);
        g.fillStyle = 'rgba(190,150,86,.22)'; g.fillRect(x + 3, 256 - h + 16, w - 6, 2); g.fillRect(x + 3, 226, w - 6, 2);
      }
      x += w;
    }
    behindPic = `url(${c.toDataURL('image/webp', 0.8)})`;
  }
}

function keepsake(id, tall, ratio) {
  const s = el('div', 'slot prop');
  s.setAttribute('aria-hidden', 'true');
  s.dataset.w = tall * ratio;
  s.style.setProperty('--ph-k', tall);
  s.append(...['', 'mirror'].map((c) => { const i = el('img', c); i.src = `img/keep/${id}.webp`; i.alt = ''; i.draggable = false; return i; }), el('div', 'contact'));
  // she is a photograph here, so she idles by changing pictures: an ear, then a slow blink
  if (id === 'cat') { s.classList.add('cat'); s.firstChild.classList.add('rest'); s.firstChild.after(...['ear', 'shut'].map((c) => { const i = el('img', c); i.src = `img/keep/cat-${c}.webp`; i.alt = ''; i.draggable = false; return i; })); }
  if (LABEL[id]) s.append(brassLabel(LABEL[id]));
  return s;
}

// lay the chosen shelf's books (and plain fillers) into the row and the title rail
function fillShelf() {
  rail.replaceChildren();
  track.replaceChildren();
  row.querySelectorAll('.plank, .behind').forEach((e) => e.remove());
  const left = [...KEEP];
  if (books.length) track.append(keepsake('cat', 0.8, 277 / 512));
  books.forEach((b, i) => {
    const t = el('button', 'rail-t', b.title);
    t.type = 'button'; t.tabIndex = -1;
    t.addEventListener('click', () => select(i));
    rail.append(t);
    const slot = el('div', 'slot');
    slot.setAttribute('role', 'option');
    slot.setAttribute('aria-label', `${b.title}, ${b.year}`);
    slot.append(...footing(b, i), box(b, i));
    // the row runs A to Z: a brass holder on the shelf's edge marks each new letter
    if (b.title[0] !== books[i - 1]?.title[0]) slot.append(brassLabel(b.title[0].toUpperCase()));
    slot.addEventListener('click', () => { if (moved) return; i === active ? openNow() : select(i); });
    track.append(slot);
    const k = left.findIndex(([, about]) => about.test(b.title));
    if (k >= 0) { const [id, , tall, ratio] = left.splice(k, 1)[0]; track.append(keepsake(id, tall, ratio)); }
    // now and then a few books lie flat, which breaks up the row of upright spines
    else if (i % 5 === 2) track.append(i % 2 ? keepsake('stack2', 0.23, STACK2) : keepsake('stack1', 0.31, STACK1));
  });
  // plain books either side so the row reads as a full shelf
  const filler = (k) => {
    const f = el('div', 'slot filler');
    f.setAttribute('aria-hidden', 'true');
    f.dataset.k = k;
    const plain = { title: '', year: '', color: FILL[Math.abs(k) % FILL.length] };
    f.append(...footing(plain, 20 + k, true), box(plain, 20 + k));
    return f;
  };
  for (let k = 1; k <= 9; k++) { track.prepend(filler(-k)); track.append(filler(k)); }
  row.prepend(behind(), el('div', 'plank'));
  dlg.querySelectorAll('.lib-tab').forEach((t) => t.setAttribute('aria-selected', t.dataset.shelf === shelfId));
}

function setShelf(id) {
  if (id === shelfId && track.children.length) return;
  shelfId = id;
  books = allBooks.filter((b) => b.shelf === shelfId);
  active = 0;
  fillShelf();
}

// ---------- row ----------
function layoutRow() {
  const H = sideways.matches ? (innerHeight - 100) * 0.72 : PAGE_W() * 1.05 * 1.42, W = H / 1.42;
  dlg.style.setProperty('--W', `${W}px`);
  dlg.style.setProperty('--H', `${H}px`);
  const gap = 4;
  let x = 0, cx = 0;
  const mid = [];
  let bi = 0;
  [...track.children].forEach((s) => {
    const isProp = s.classList.contains('prop'), isBook = !isProp && !s.classList.contains('filler');
    const i = isBook ? bi++ : 20 + +(s.dataset.k || 0);
    const d = dims(i);
    const face = isBook && i === active;
    // what the book takes up in the row, and the width of the thing itself, which never changes: only
    // its place does, so the graphics card can move the whole row without a new layout
    const sw = isProp ? H * s.dataset.w + 26 : face ? W + 34 : W * d.t, own = isProp ? sw : W * d.t;
    s.style.width = `${own}px`;
    s.classList.toggle('active', face);
    if (isBook) s.setAttribute('aria-selected', face);
    if (face) cx = x + sw / 2;
    mid.push(x + sw / 2);
    x += sw + gap;
  });
  // the lamp hangs over the chosen book: light falls away with distance from it, and each
  // spine catches it on the side that faces it
  const reach = Math.max(W * 1.15, row.clientWidth * 0.27);
  // only what can be seen on the way from the old place to the new one takes part
  const half = row.clientWidth / 2 + W;
  [...track.children].forEach((s, k) => {
    const to = mid[k] - cx, was = s.at ?? to; s.at = to;
    s.classList.toggle('away', (to < -half && was < -half) || (to > half && was > half));
    s.style.transform = `translateX(${mid[k] - parseFloat(s.style.width) / 2}px)`;
    const d = (mid[k] - cx) / reach;
    s.style.setProperty('--lit', (1 / (1 + Math.pow(Math.abs(d), 2.6))).toFixed(3));
    s.style.setProperty('--side', Math.max(-1, Math.min(1, d * 1.6)).toFixed(3));
  });
  row.querySelector('.behind').style.transform = `translateX(${-cx * 0.35 - 40}px)`;
  track.style.transform = `translateX(${row.clientWidth / 2 - cx}px)`;
  // the title rail keeps the chosen title in the middle
  const t = rail.children[active];
  rail.style.transform = `translateX(${rail.parentElement.clientWidth / 2 - (t.offsetLeft + t.offsetWidth / 2)}px)`;
  [...rail.children].forEach((r, i) => r.classList.toggle('on', i === active));
  const b = books[active];
  if (!b) return;
  footTitle.textContent = `${b.title} · ${b.year}`;
  tintSoon(b.color);
}

// The room takes on the colour of the chosen book: two sheets of light, one fading over the other,
// once the row has stopped being scrolled.
let tint = '', tintT = 0;
function tintSoon(color) {
  const [under, next] = dlg.querySelectorAll('.lib-glow');
  clearTimeout(tintT);
  if (!tint) { tint = color; under.style.setProperty('--tint', color); next.style.setProperty('--tint', color); return; }
  tintT = setTimeout(() => {
    if (tint === color) return;
    tint = color;
    const showing = next.classList.contains('on');
    (showing ? under : next).style.setProperty('--tint', color);
    next.classList.toggle('on', !showing);
  }, 130);
}

function select(i) {
  active = Math.max(0, Math.min(books.length - 1, i));
  layoutRow();
}

// ---------- details and the open book ----------
function faces(b) {
  const list = [{ kind: 'cover' }, { kind: 'inside' }];
  (b.certs || []).forEach((c) => list.push({ kind: 'photo', items: [c] }));
  // landscape pictures next to each other share a page, one above the other
  for (let i = 0; i < b.photos.length; i++) {
    const p = b.photos[i], q = b.photos[i + 1];
    if (p.wide && q?.wide) { list.push({ kind: 'photo', items: [p, q] }); i++; } else list.push({ kind: 'photo', items: [p] });
  }
  if (list.length === 2) for (let n = 1; n <= 4; n++) list.push({ kind: 'empty', n });
  if (list.length % 2) list.push({ kind: 'end' });
  return list;
}

function pageFace(b, p, side) {
  if (p.kind === 'cover') return coverFace(b, 'pg cover');
  const f = el('div', `pg ${side}`);
  f.style.setProperty('--c', b.color);
  if (p.kind === 'inside') {
    f.classList.add('inside');
    f.append(el('span', 'kind', kindOf(b)), el('strong', '', b.title), el('p', '', b.note), el('span', 'yr', b.year));
  } else if (p.kind === 'photo') {
    f.classList.add('paper');
    for (const it of p.items) {
      const fig = el('figure'), img = el('img');
      img.src = it.src; img.alt = it.caption || b.title; img.draggable = false;
      fig.append(img, el('figcaption', 'cap', it.caption || ''));
      f.append(fig);
    }
  } else if (p.kind === 'empty') {
    f.classList.add('paper');
    const s = el('div', 'slot');
    s.append(el('span', '', `Photo ${p.n}`), el('small', '', `img/books/${b.id}/${p.n}.webp`));
    f.append(s, el('p', 'cap', 'Caption for this photo'));
  } else f.classList.add('end');
  return f;
}

function buildTome() {
  const b = books[active];
  const list = faces(b);
  tome.replaceChildren();
  tome.style.setProperty('--c', b.color);
  const board = el('div', 'board');
  const spine = el('div', 'tspine');
  spine.append(el('span', 'st', b.title));
  tome.classList.toggle('hide', active % 2 === 1);
  tome.append(board, spine, el('div', 'wad fore'), el('div', 'wad head'), el('div', 'wad tail'));
  leaves = [];
  for (let i = 0; i < list.length; i += 2) {
    const leaf = el('div', 'leaf');
    leaf.append(pageFace(b, list[i], 'r'), pageFace(b, list[i + 1], 'l'));
    leaf.lastChild.classList.add('backside');
    const shade = el('div', 'shade');
    leaf.append(shade);
    tome.append(leaf);
    leaves.push(leaf);
  }
  turned = 0;
  strokes = new Map();
  canvas = el('canvas', 'ink');
  tome.append(canvas);
  ctx = canvas.getContext('2d');
  sizeTome();
  placeLeaves();
}

function sizeTome() {
  if (!canvas) return;
  const W = PAGE_W(), H = W * 1.42;
  dlg.style.setProperty('--pw', `${W}px`);
  dlg.style.setProperty('--ph', `${H}px`);
  canvas.width = W * 2 * devicePixelRatio; canvas.height = H * devicePixelRatio;
  redraw();
}

function placeLeaves(moving = -1, angle = 0) {
  const n = leaves.length;
  const shut = turned === 0 && moving < 0 ? 13 : 0;      // a closed book has a block of pages under its cover
  leaves.forEach((l, i) => {
    let a = i < turned ? -180 : 0;
    let z = (i < turned ? i * 0.6 : (n - i) * 0.6) + shut;
    if (i === moving) { a = angle; z = n * 0.6 + 2; }
    l.style.transform = `translateZ(${z}px) rotateY(${a}deg)`;
    l.style.setProperty('--s', Math.abs(Math.sin((a * Math.PI) / 180)).toFixed(3));
    l.classList.toggle('moving', i === moving);
  });
  const open = turned > 0 || moving >= 0;
  tome.classList.toggle('is-open', open);
  // closed: the cover sits in the middle; open: the spread does
  tome.style.setProperty('--shift', open ? '0px' : 'calc(var(--pw) * -0.5)');
  count.textContent = turned === 0 ? 'Cover' : turned >= n ? 'Back cover' : `Pages ${turned * 2 - 1}–${turned * 2} of ${n * 2 - 2}`;
  dlg.querySelector('[data-turn="-1"]').disabled = turned === 0;
  dlg.querySelector('[data-turn="1"]').disabled = turned >= n - 1;
  redraw();
}

function setSpin() {
  tome.style.setProperty('--rx', `${view === 'open' ? 4 : spin.x}deg`);
  tome.style.setProperty('--ry', `${view === 'open' ? 0 : spin.y}deg`);
  // the sheen slides across the gold as the book turns under the lamp
  tome.style.setProperty('--foil', `${Math.round(62 + spin.y * 1.3 + spin.x * 0.6)}%`);
}

// straight from the shelf to the open pages, and closing it goes straight back to the shelf
let direct = false, opening = 0;
function openNow() {
  if (view !== 'row') return;
  setView('details');
  direct = true;
  opening = setTimeout(openTome, 380);
}

function openTome() {
  if (view === 'row') setView('details');
  view = 'open';
  dlg.dataset.view = 'open';
  tools.hidden = false;
  setSpin();
  labels();
  if (turned === 0) setTimeout(() => turn(1), 260);
  dlg.querySelector('[data-turn="1"]').focus({ preventScroll: true });
}

function shutTome() {
  turned = 0;
  hiBtn.setAttribute('aria-pressed', 'false');
  detail.classList.remove('hi-on');
  placeLeaves();
  view = 'details';
  dlg.dataset.view = 'details';
  tools.hidden = true;
  spin = { x: -8, y: -24 };
  setSpin();
  labels();
  if (direct) opening = setTimeout(() => setView('row'), 420);     // let the cover close first
}

function turn(d) {
  const n = turned + d;
  if (n < 0 || n > leaves.length - 1) return;
  turned = n;
  placeLeaves();
}

function setupTomeDrag() {
  let drag = null;
  tome.addEventListener('pointerdown', (e) => {
    if (view === 'open' && detail.classList.contains('hi-on')) { startInk(e); return; }
    const r = tome.getBoundingClientRect();
    drag = { pic: e.target.closest?.('figure img'), x: e.clientX, y: e.clientY, sx: spin.x, sy: spin.y, right: e.clientX > r.left + r.width / 2, a: 0, live: false };
    tome.setPointerCapture(e.pointerId);
  });
  tome.addEventListener('pointermove', (e) => {
    if (inking) { ink(e); return; }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (view === 'details') {
      // turn the closed book over in the hand
      spin.y = drag.sy + dx * 0.5;
      spin.x = Math.max(-50, Math.min(50, drag.sx - dy * 0.3));
      setSpin();
      return;
    }
    const W = PAGE_W();
    if (drag.right && turned < leaves.length - 1) {
      drag.a = Math.max(-180, Math.min(0, (dx / (W * 1.6)) * 180));
      drag.live = true;
      placeLeaves(turned, drag.a);
    } else if (!drag.right && turned > 0) {
      drag.a = Math.max(-180, Math.min(0, -180 + (dx / (W * 1.6)) * 180));
      drag.live = true;
      placeLeaves(turned - 1, drag.a);
    }
  });
  const end = () => {
    if (inking) { inking = false; return; }
    if (!drag) return;
    if (view === 'open') {
      if (drag.live) {
        if (drag.right && drag.a < -60) turned++;
        else if (!drag.right && drag.a > -120) turned--;
        placeLeaves();
      } else if (drag.pic) {
        enlarge(drag.pic);
      } else {
        // a plain click on a page turns it
        turn(drag.right ? 1 : -1);
      }
    } else if (view === 'details' && Math.abs(spin.y - drag.sy) < 3 && Math.abs(spin.x - drag.sx) < 3) {
      openTome();
    }
    drag = null;
  };
  tome.addEventListener('pointerup', end);
  tome.addEventListener('pointercancel', end);
}

// ---------- one picture, flat and full size ----------
function enlarge(img) {
  zoom.querySelector('img').src = img.src;
  zoom.querySelector('img').alt = img.alt;
  zoom.querySelector('span').textContent = img.alt;
  zoom.hidden = false;
  zoom.focus({ preventScroll: true });
}
function unzoom() { if (zoom) zoom.hidden = true; }

// ---------- highlighter ----------
let inking = false, stroke = null;
function inkPoint(e) {
  const r = canvas.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
}
function startInk(e) {
  inking = true;
  tome.setPointerCapture(e.pointerId);
  stroke = [inkPoint(e)];
  if (!strokes.has(turned)) strokes.set(turned, []);
  strokes.get(turned).push(stroke);
}
function ink(e) { stroke.push(inkPoint(e)); redraw(); }
function redraw() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const list = strokes.get(turned) || [];
  ctx.globalCompositeOperation = 'multiply';
  ctx.strokeStyle = 'rgba(255, 214, 10, 0.55)';
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.lineWidth = canvas.height * 0.03;
  list.forEach((s) => {
    ctx.beginPath();
    s.forEach(([x, y], i) => (i ? ctx.lineTo(x * canvas.width, y * canvas.height) : ctx.moveTo(x * canvas.width, y * canvas.height)));
    ctx.stroke();
  });
}

// ---------- views ----------
function setView(v) {
  clearTimeout(opening);
  direct = false;
  if (v === 'details' && view === 'row') {
    buildTome();
    const b = books[active];
    panel.querySelector('.lab').textContent = `${kindOf(b)} · ${b.year}`;
    panel.querySelector('h2').textContent = b.title;
    panel.querySelector('.note').textContent = b.note;
    spin = { x: -8, y: -24 };
  }
  view = v;
  dlg.dataset.view = v;
  tools.hidden = v !== 'open';
  setSpin();
  labels();
  if (v === 'row') { layoutRow(); row.focus({ preventScroll: true }); }
}

function labels() {
  dlg.querySelector('.lib-back span').textContent = view === 'row' ? 'Back to the well' : view === 'details' ? 'Back to the shelf' : 'Close the book';
  dlg.querySelector('.lib-hint').textContent = view === 'row'
    ? 'Scroll, drag or use the arrow keys to look along the shelf. Click the front book to open it.'
    : view === 'details' ? 'Click the book to open it, or drag to turn it over.' : 'Click a picture to see it full size. Drag a page or use the arrows to turn it.';
}

function back() {
  if (view === 'open') { shutTome(); return; }
  if (view === 'details') { setView('row'); return; }
  dlg.close();
}

/** Build the library out of sight, so opening it later is instant: a little between one frame and the next. */
let readying = false;
export async function readyLibrary() {
  if (dlg || readying) return;
  readying = true;
  const pause = () => new Promise((ok) => setTimeout(ok, 25));
  while (!painting.next().done) await pause();
  paintBehind(); await pause();
  if (dlg) return;             // a book was opened meanwhile
  build(); await pause();
  setShelf(shelfId);
}
export function openBook(id, { closed } = {}) {
  if (!dlg) build();
  onClose = closed || null;
  const want = allBooks.find((b) => b.id === id);
  setShelf(want ? want.shelf : shelfId);
  const i = books.findIndex((b) => b.id === id);
  active = i < 0 ? 0 : i;
  view = 'row';
  document.documentElement.classList.add('viewer-open');
  dlg.showModal();
  setView('row');
}
