// The open book: cover first, then one photo per page. Shared by the 3D shelf
// and the shelf list for phones.
import { books } from './data.js';

let dlg, stage, title, counter, prev, next, picker, current = null, page = 0, onClose = null;

function build() {
  dlg = document.createElement('dialog');
  dlg.className = 'book-dlg';
  dlg.setAttribute('aria-labelledby', 'book-title');
  dlg.innerHTML = `
    <div class="book-head">
      <h2 id="book-title"></h2>
      <button class="icon-btn book-close" type="button" aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="book-picker" role="list"></div>
    <div class="book-stage"></div>
    <div class="book-foot">
      <span class="book-count"></span>
      <div>
        <button class="icon-btn book-prev" type="button" aria-label="Previous page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="icon-btn book-next" type="button" aria-label="Next page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
    </div>`;
  document.body.appendChild(dlg);
  stage = dlg.querySelector('.book-stage');
  title = dlg.querySelector('h2');
  counter = dlg.querySelector('.book-count');
  prev = dlg.querySelector('.book-prev');
  next = dlg.querySelector('.book-next');
  picker = dlg.querySelector('.book-picker');
  books.forEach((b) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'book-pick';
    el.setAttribute('role', 'listitem');
    el.style.setProperty('--c', b.color);
    el.innerHTML = `<span class="spine"></span><span class="t"></span><span class="y"></span>`;
    el.querySelector('.t').textContent = b.title;
    el.querySelector('.y').textContent = b.year;
    el.addEventListener('click', () => show(b.id));
    picker.appendChild(el);
  });
  dlg.querySelector('.book-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  prev.addEventListener('click', () => turn(-1));
  next.addEventListener('click', () => turn(1));
  dlg.addEventListener('keydown', (e) => {
    if (!current) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); }
  });
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('viewer-open');
    const cb = onClose; onClose = null; if (cb) cb();
  });
}

function pages(b) {
  const list = [{ kind: 'cover' }];
  if (b.photos.length) b.photos.forEach((p) => list.push({ kind: 'photo', ...p }));
  else for (let i = 1; i <= 3; i++) list.push({ kind: 'empty', n: i });
  return list;
}

function pageEl(b, p) {
  const el = document.createElement('div');
  el.className = 'book-page';
  if (p.kind === 'cover') {
    el.classList.add('cover');
    el.style.setProperty('--c', b.color);
    if (b.cover) {
      const img = document.createElement('img');
      img.src = b.cover; img.alt = `Certificate: ${b.title}`;
      el.appendChild(img);
    } else {
      el.innerHTML = '<div class="cloth"><strong></strong><span class="yr"></span><span class="ph">Certificate scan goes here</span></div>';
      el.querySelector('strong').textContent = b.title;
      el.querySelector('.yr').textContent = b.year;
    }
    const note = document.createElement('p');
    note.className = 'note';
    note.textContent = b.note;
    el.appendChild(note);
  } else if (p.kind === 'photo') {
    const img = document.createElement('img');
    img.src = p.src; img.alt = p.caption || b.title;
    const cap = document.createElement('p');
    cap.textContent = p.caption || '';
    el.append(img, cap);
  } else {
    el.classList.add('empty');
    el.innerHTML = '<div class="slot"><span>Photo <b></b></span><small></small></div><p>Caption for this photo</p>';
    el.querySelector('b').textContent = p.n;
    el.querySelector('small').textContent = `img/books/${b.id}/${p.n}.jpg`;
  }
  return el;
}

function render(dir = 0) {
  const list = pages(current);
  const el = pageEl(current, list[page]);
  if (dir) el.classList.add(dir > 0 ? 'from-right' : 'from-left');
  stage.replaceChildren(el);
  counter.textContent = page === 0 ? 'Cover' : `Page ${page} of ${list.length - 1}`;
  prev.disabled = page === 0;
  next.disabled = page === list.length - 1;
}

function turn(d) {
  const n = page + d;
  if (n < 0 || n >= pages(current).length) return;
  page = n;
  render(d);
}

function show(id) {
  current = books.find((b) => b.id === id);
  page = 0;
  dlg.classList.add('reading');
  title.textContent = current.title;
  render();
  next.focus({ preventScroll: true });
}

export function openBook(id, { closed } = {}) {
  if (!dlg) build();
  onClose = closed || null;
  if (id) show(id);
  else { current = null; dlg.classList.remove('reading'); title.textContent = 'Certificates and events'; }
  document.documentElement.classList.add('viewer-open');
  dlg.showModal();
}
