// Slide viewer shared by the 3D well and the plain project list.
import { projects } from './data.js';

let dlg, img, cap, count, title, sub, result, prevBtn, nextBtn;
let current = null, index = 0, onClose = null, returnFocus = null;

function build() {
  dlg = document.createElement('dialog');
  dlg.className = 'viewer';
  dlg.setAttribute('aria-labelledby', 'viewer-title');
  dlg.innerHTML = `
    <div class="viewer-head">
      <div><h2 id="viewer-title"></h2><p class="viewer-sub"></p></div>
      <button class="icon-btn viewer-close" type="button" aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="viewer-tabs" role="group" aria-label="Projects"></div>
    <figure class="viewer-fig">
      <img alt="" decoding="async">
      <figcaption><p class="viewer-result"></p><span class="viewer-cap"></span><span class="viewer-count"></span></figcaption>
    </figure>
    <div class="viewer-nav">
      <button class="icon-btn viewer-prev" type="button" aria-label="Previous slide">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <button class="icon-btn viewer-next" type="button" aria-label="Next slide">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>`;
  document.body.appendChild(dlg);
  img = dlg.querySelector('img');
  cap = dlg.querySelector('.viewer-cap');
  count = dlg.querySelector('.viewer-count');
  title = dlg.querySelector('h2');
  sub = dlg.querySelector('.viewer-sub');
  result = dlg.querySelector('.viewer-result');
  prevBtn = dlg.querySelector('.viewer-prev');
  nextBtn = dlg.querySelector('.viewer-next');
  const tabs = dlg.querySelector('.viewer-tabs');
  projects.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = p.name; b.dataset.id = p.id;
    b.addEventListener('click', () => show(p.id, 0));
    tabs.appendChild(b);
  });
  dlg.querySelector('.viewer-close').addEventListener('click', () => dlg.close());
  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  let sx = null;
  img.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  img.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  });
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('viewer-open');
    const cb = onClose; onClose = null;
    if (cb) cb();
    if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
  });
}

function render() {
  const s = current.slides[index];
  img.src = s.src;
  img.alt = s.alt || s.caption;
  cap.textContent = s.caption;
  count.textContent = `${index + 1} of ${current.slides.length}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === current.slides.length - 1;
  // warm the next slide so flipping never shows a blank frame
  const n = current.slides[index + 1];
  if (n) { const pre = new Image(); pre.src = n.src; }
}

function go(d) {
  const i = index + d;
  if (i < 0 || i >= current.slides.length) return;
  index = i;
  render();
}

function show(id, slide) {
  current = projects.find((p) => p.id === id);
  index = Math.max(0, Math.min(slide, current.slides.length - 1));
  title.textContent = current.name;
  sub.textContent = current.module;
  result.textContent = current.result || ''; result.hidden = !current.result;
  dlg.querySelectorAll('.viewer-tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
  render();
}

export function openProject(id, slide = 0, { closed } = {}) {
  if (!dlg) build();
  if (!projects.some((p) => p.id === id)) return;
  show(id, slide);
  onClose = closed || null;
  returnFocus = document.activeElement;
  document.documentElement.classList.add('viewer-open');
  dlg.showModal();
  nextBtn.focus({ preventScroll: true });
}
