// The editor: every word and picture on the site, in one page. Changes are kept as a draft in
// this browser until Publish, which saves them to the site's repository as one commit.
import { getItem, setItem, clearAll } from './draft.js';
import { renderPage } from './page.js';
import { OWNER, REPO, head, readText, checkKey, commit } from './github.js';

const $ = (s) => document.querySelector(s);
const main = $('#main'), state = $('.ed-state'), tabs = $('.ed-tabs'), toastBox = $('.ed-toast');
const KEY = 'editor-key';
const NEW_KEY = `https://github.com/settings/personal-access-tokens/new?${new URLSearchParams({ name: 'Portfolio editor', description: 'Lets the editor page publish my portfolio', target_name: OWNER, expires_in: 366, contents: 'write' })}`;

// ---------- small helpers ----------
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f);
    else if (k === 'class') e.className = v;
    else if (k in e) e[k] = v;
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kids.flat().filter((x) => x != null && x !== false));
  return e;
}
const stamp = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const text = (c) => `${JSON.stringify(c, null, 1)}\n`;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---------- what is being edited ----------
let live = null;                  // the content on the site
let base = null;                  // the commit it came from
let content = null;               // the content with this draft's changes
let files = {};                   // pictures not on the site yet: path -> Blob
let pending = {};                 // pictures published a moment ago that the site may not serve yet
let busy = false, saveFailed = false;
const urls = new Map();           // object URLs for those pictures
const open = new Set();           // which cards are unfolded
let tab = 'art';

const src = (path) => {
  const blob = files[path] ?? pending[path];
  if (!blob) return path;
  if (!urls.has(path)) urls.set(path, URL.createObjectURL(blob));
  return urls.get(path);
};
// every file the content points at
function paths(c) {
  const out = new Set();
  JSON.stringify(c, (k, v) => { if (typeof v === 'string' && /^(img|cv)\/\S+\.\w+$/.test(v)) out.add(v); return v; });
  return out;
}
const usedFiles = () => { const used = paths(content); return Object.fromEntries(Object.entries(files).filter(([p]) => used.has(p))); };
const dirty = () => !same(content, live) || Object.keys(usedFiles()).length > 0;

let timer = 0;
function changed() {
  showState();
  clearTimeout(timer);
  timer = setTimeout(save, 300);
}
async function save() {
  clearTimeout(timer);
  try {
    if (dirty()) await setItem('draft', { content, files: usedFiles(), base, live });
    else await clearAll();
    saveFailed = false;
  } catch { saveFailed = true; }
  showState();
}
addEventListener('beforeunload', (e) => { if (busy || (saveFailed && dirty())) e.preventDefault(); });

function counts() {
  const n = (k) => {
    const old = new Map(live[k].map((x) => [x.id, x]));
    return content[k].filter((x) => !same(old.get(x.id), x)).length + live[k].filter((x) => !content[k].some((y) => y.id === x.id)).length;
  };
  const words = Object.keys(content).filter((k) => !Array.isArray(content[k]) && !same(content[k], live[k])).length;
  return n('artworks') + n('books') + n('projects') + words;
}
function showState(msg) {
  const d = dirty();
  $('[data-act="publish"]').disabled = busy || !d;
  $('[data-act="preview"]').disabled = busy;
  state.textContent = msg ?? (saveFailed ? 'This browser could not keep your draft. Publish before closing.'
    : d ? `${plural(Math.max(1, counts()), 'change')} not published yet` : 'Everything is live');
  state.classList.toggle('warn', saveFailed);
}

// ---------- messages, with undo ----------
let toastTimer = 0;
function toast(msg, action) {
  clearTimeout(toastTimer);
  toastBox.replaceChildren(h('span', {}, msg));
  if (action) toastBox.append(h('button', { type: 'button', on: { click: () => { toastBox.hidden = true; action.run(); } } }, action.label));
  toastBox.hidden = false;
  toastTimer = setTimeout(() => { toastBox.hidden = true; }, action ? 9000 : 6000);
}
function remove(list, i, what) {
  const before = structuredClone(content);
  list.splice(i, 1);
  changed(); render();
  toast(`${what} removed.`, { label: 'Undo', run: () => { content = before; changed(); render(); } });
}
function move(list, i, d) {
  const j = i + d;
  if (j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  changed(); render();
}

// ---------- pictures ----------
// scaled to a sensible size and re-encoded, which also drops the location a phone hides in a photo
async function shrink(file, max) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), hh = Math.max(1, Math.round(bmp.height * k));
  const c = document.createElement('canvas'); c.width = w; c.height = hh;
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(bmp, 0, 0, w, hh); bmp.close();
  const as = (type) => new Promise((res) => c.toBlob(res, type, 0.88));
  let blob = await as('image/webp');
  if (blob?.type !== 'image/webp') {       // Safari cannot write WebP
    g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, w, hh);
    blob = await as('image/jpeg');
  }
  return { blob, w, h: hh };
}
async function addPictures(list, folder, max, use) {
  const bad = [];
  for (const f of list) {
    try {
      const p = await shrink(f, max);
      const path = `${folder}/${stamp()}.${p.blob.type === 'image/webp' ? 'webp' : 'jpg'}`;
      files[path] = p.blob;
      use({ src: path, w: p.w, h: p.h, name: f.name });
    } catch { bad.push(f.name); }
  }
  changed(); render();
  if (bad.length) toast(`Could not read ${bad.join(', ')}. Save it as a JPG or PNG first. For a PDF, take a screenshot of the page.`);
}
function picker(label, multiple, take, cls = 'btn btn-line') {
  const input = h('input', { type: 'file', accept: 'image/*', multiple, hidden: true, on: { change: () => { const l = [...input.files]; input.value = ''; if (l.length) take(l); } } });
  return h('span', { class: 'ed-pick' }, h('button', { type: 'button', class: cls, on: { click: () => input.click() } }, label), input);
}
function dropZone(el, take) {
  el.addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); el.classList.add('over'); } });
  el.addEventListener('dragleave', () => el.classList.remove('over'));
  el.addEventListener('drop', (e) => { el.classList.remove('over'); const l = [...e.dataTransfer.files]; if (l.length) { e.preventDefault(); take(l); } });
  return el;
}
// a file dropped beside a drop area must not replace the page
for (const ev of ['dragover', 'drop']) addEventListener(ev, (e) => { if (e.dataTransfer?.types.includes('Files')) e.preventDefault(); });

// ---------- form pieces ----------
function field(label, obj, key, { area, hint, type = 'text', max, after } = {}) {
  const input = h(area ? 'textarea' : 'input', {
    value: obj[key] ?? '', ...(area ? { rows: area } : { type }), ...(max && { maxLength: max }),
    on: { input: () => { obj[key] = input.value; after?.(input.value); changed(); } },
  });
  return h('label', { class: `ed-field${type === 'color' ? ' tint' : ''}` }, h('span', {}, label), input, hint && h('small', {}, hint));
}
// one of a few fixed answers; the first is what applies when nothing was chosen
function choice(label, obj, key, options, hint) {
  const input = h('select', { on: { change: () => { if (input.value) obj[key] = input.value; else delete obj[key]; changed(); } } },
    options.map(([value, text]) => h('option', { value, selected: (obj[key] || '') === value }, text)));
  return h('label', { class: 'ed-field' }, h('span', {}, label), input, hint && h('small', {}, hint));
}
const iconBtn = (label, glyph, run, disabled = false) => h('button', { type: 'button', class: 'ed-icon', 'aria-label': label, title: label, disabled, on: { click: run } }, glyph);
const order = (list, i, what) => [
  iconBtn(`Move ${what} earlier`, '↑', () => move(list, i, -1), i === 0),
  iconBtn(`Move ${what} later`, '↓', () => move(list, i, 1), i === list.length - 1),
];

// one foldable card for an artwork, book or project
function card(item, { thumb, title, meta, warn, tools = [], body }) {
  const t = h('b', {}, title() || 'Untitled'), m = h('small', {}, meta());
  const d = h('details', { class: 'ed-card', open: open.has(item.id), on: { toggle: () => (d.open ? open.add(item.id) : open.delete(item.id)) } },
    h('summary', {}, thumb ? h('img', { src: src(thumb), alt: '', loading: 'lazy' }) : h('i', { class: 'ed-blank' }), h('span', {}, t, m, warn && h('em', {}, warn))),
    h('div', { class: 'ed-body' }, body(() => { t.textContent = title() || 'Untitled'; m.textContent = meta(); })));
  return h('div', { class: 'ed-wrap' }, d, tools.length ? h('div', { class: 'ed-tools' }, tools) : null);
}
const section = (title, note, ...kids) => h('section', { class: 'ed-sec' }, h('h2', {}, title), note && h('p', { class: 'ed-note' }, note), ...kids);
const removeBtn = (list, i, what) => h('button', { type: 'button', class: 'ed-remove', on: { click: () => remove(list, i, what) } }, `Remove this ${what.toLowerCase()}`);

// a grid of captioned pictures
function pictures(list, { cap = 'Caption', extra } = {}) {
  return h('ul', { class: 'ed-pics' }, list.map((p, i) => h('li', {},
    h('img', { src: src(p.src), alt: p.alt || p.caption || '', loading: 'lazy' }),
    field(cap, p, 'caption', { area: 2 }),
    h('div', { class: 'ed-row' }, order(list, i, 'picture'), extra?.(p, i), iconBtn('Remove picture', '×', () => remove(list, i, 'Picture'))))));
}

// ---------- the tabs ----------
const VIEWS = {
  art: ['Art', () => {
    const list = content.artworks;
    const add = (l) => addPictures(l, 'img/art', 2048, (p) => {
      const id = `art-${stamp()}`;
      list.push({ id, src: p.src, w: p.w, h: p.h, title: p.name.replace(/\.\w+$/, '').replace(/[-_]+/g, ' '), stage: 'Finished · digital painting', alt: '' });
      open.add(id);
    });
    return section('Art', `${plural(list.length, 'piece')} on the walls, in walking order on each wall. The hallway gets longer or shorter to fit.`,
      dropZone(h('div', { class: 'ed-drop' }, picker('Add art', true, add, 'btn btn-solid'), h('span', {}, 'or drop pictures here')), add),
      list.map((a, i) => card(a, {
        thumb: a.src, title: () => a.title, meta: () => a.stage, tools: order(list, i, 'artwork'),
        body: (fresh) => [
          h('img', { class: 'ed-big', src: src(a.src), alt: a.alt || a.title, loading: 'lazy' }),
          h('div', { class: 'ed-form' },
            field('Title', a, 'title', { after: fresh }),
            field('Status and medium', a, 'stage', { after: fresh, hint: 'For example: In progress · line work' }),
            choice('Wall', a, 'side', [['', 'Whichever has room'], ['left', 'Left'], ['right', 'Right']], 'As seen when walking in.'),
            field('Description', a, 'alt', { area: 3, hint: 'What the picture shows, for people who cannot see it.' }),
            picker('Replace picture', false, (l) => addPictures(l, 'img/art', 2048, (p) => Object.assign(a, { src: p.src, w: p.w, h: p.h }))),
            removeBtn(list, i, 'Artwork')),
        ],
      })),
      h('label', { class: 'ed-check' }, h('input', { type: 'checkbox', checked: content.gallery.commissions, on: { change: (e) => { content.gallery.commissions = e.target.checked; changed(); } } }),
        'Commissions are open (hangs an empty frame that emails you)'));
  }],

  books: ['Books', () => {
    const list = content.books;
    const add = () => {
      const id = `book-${stamp()}`;
      const colors = ['#1f4e79', '#7a3b1d', '#5b1f2e', '#24503f', '#3d3f7a', '#8a6a1d', '#6b2d6b', '#1b5c66'];
      list.unshift({ id, title: '', year: String(new Date().getFullYear()), color: colors[list.length % colors.length], note: '', certs: [], photos: [] });
      open.add(id); changed(); render();
      main.querySelector('.ed-card input')?.focus();
    };
    const sorted = [...list].sort((a, b) => !!a.title - !!b.title || a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));
    return section('Books', `${plural(list.length, 'book')} on the shelf, always in A to Z order. The shelf makes room by itself.`,
      h('div', { class: 'ed-drop plain' }, h('button', { type: 'button', class: 'btn btn-solid', on: { click: add } }, 'Add a book')),
      sorted.map((b) => {
        const pics = (l, kind) => addPictures(l, `img/books/${b.id}`, 1600, (p) => b[kind].push({ src: p.src, caption: '', ...(p.w > p.h * 1.1 && { wide: true }) }));
        const block = (kind, label, other, to) => dropZone(h('div', { class: 'ed-set' },
          h('h3', {}, label), b[kind].length ? pictures(b[kind], {
            extra: (p, i) => h('button', { type: 'button', class: 'ed-swap', on: { click: () => { b[kind].splice(i, 1); b[other].push(p); changed(); render(); } } }, to),
          }) : null,
          picker(`Add ${label.toLowerCase()}`, true, (l) => pics(l, kind))), (l) => pics(l, kind));
        return card(b, {
          thumb: b.photos[0]?.src ?? b.certs[0]?.src, title: () => b.title,
          meta: () => [b.year, plural(b.certs.length, 'certificate'), plural(b.photos.length, 'photo')].filter(Boolean).join(' · '),
          warn: !b.certs.length && !b.photos.length && 'No pictures yet, so its pages are empty',
          body: (fresh) => [
            h('div', { class: 'ed-form' },
              field('Title', b, 'title', { after: fresh, hint: 'The spine has room for about 20 letters.' }),
              h('div', { class: 'ed-pair' }, field('Year', b, 'year', { after: fresh, max: 9 }), field('Cover colour', b, 'color', { type: 'color' })),
              field('First page', b, 'note', { area: 3, hint: 'What it was and what you did, in a sentence or two.' })),
            block('certs', 'Certificates', 'photos', 'Make it a photo'), block('photos', 'Photos', 'certs', 'Make it a certificate'),
            removeBtn(list, list.indexOf(b), 'Book'),
          ],
        });
      }));
  }],

  projects: ['Projects', () => {
    const list = content.projects;
    const add = () => {
      const id = `project-${stamp()}`;
      const colors = ['#f2a33a', '#3fb6a8', '#7d95ff', '#e0685a', '#b98ae0', '#8fc15a'];
      list.push({ id, name: '', module: '', summary: '', result: '', short: '', color: colors[list.length % colors.length], reel: ['NEW', 'project'], slides: [] });
      open.add(id); changed(); render();
      const cards = main.querySelectorAll('.ed-card'); cards[cards.length - 1].querySelector('.ed-form input')?.focus();
    };
    return section('Projects', `${plural(list.length, 'film reel')} on the bottom shelf. The first picture is the one the plain page shows.`,
      h('div', { class: 'ed-drop plain' }, h('button', { type: 'button', class: 'btn btn-solid', on: { click: add } }, 'Add a project')),
      list.map((p, i) => {
        const take = (l) => addPictures(l, `img/projects/${p.id}`, 1920, (x) => p.slides.push({ src: x.src, alt: '', caption: '' }));
        return card(p, {
          thumb: p.slides[0]?.src, title: () => p.name, meta: () => plural(p.slides.length, 'picture'),
          warn: !p.slides.length && 'Hidden until it has a picture', tools: order(list, i, 'project'),
          body: (fresh) => [
            h('div', { class: 'ed-form' },
              field('Name', p, 'name', { after: fresh }),
              field('Module and type', p, 'module', { hint: 'For example: EPD, CA1 · team presentation' }),
              field('Summary', p, 'summary', { area: 4, hint: 'The problem and what you did.' }),
              field('Result', p, 'result', { area: 3, hint: 'One line: what you found or what changed. Shown under every slide. Leave empty to hide it.' }),
              field('Short name', p, 'short', { max: 26, hint: 'For the button on phones.' }),
              h('div', { class: 'ed-pair three' }, field('Reel label', p.reel, 0, { max: 7 }), field('Reel small print', p.reel, 1, { max: 20, hint: 'Two words' }), field('Reel colour', p, 'color', { type: 'color' }))),
            dropZone(h('div', { class: 'ed-set' }, h('h3', {}, 'Slides'), p.slides.length ? pictures(p.slides) : null, picker('Add slides', true, take)), take),
            removeBtn(list, i, 'Project'),
          ],
        });
      }));
  }],

  words: ['Words', () => {
    const c = content;
    const rows = (list, fields, what, blank) => h('div', { class: 'ed-list' },
      list.map((x, i) => h('div', { class: 'ed-item' }, h('div', { class: 'ed-form' }, fields.map(([label, key, o]) => field(label, x, key, o))),
        h('div', { class: 'ed-row' }, order(list, i, what.toLowerCase()), iconBtn(`Remove ${what.toLowerCase()}`, '×', () => remove(list, i, what))))),
      h('button', { type: 'button', class: 'btn btn-line', on: { click: () => { list.push({ ...blank }); changed(); render(); } } }, `Add ${what.toLowerCase()}`));
    const cv = h('input', { type: 'file', accept: 'application/pdf', hidden: true, on: { change: () => {
      const f = cv.files[0]; if (!f) return;
      if (f.type !== 'application/pdf') { toast('The CV has to be a PDF.'); return; }
      files[c.site.cv] = f; changed(); render();
      toast('New CV added. Anyone can download it, so check it has no phone number or address.');
    } } });
    return h('div', {},
      section('Opening', null, h('div', { class: 'ed-form' },
        h('div', { class: 'ed-pair' }, field('Big name, first line', c.site, 'first'), field('Big name, second line', c.site, 'last')),
        field('Full name', c.site, 'name'), field('What you do', c.site, 'role'), field('Availability', c.site, 'availability'),
        field('Search result text', c.site, 'description', { area: 2, hint: 'What Google shows under your name.' }))),
      section('CV', files[c.site.cv] ? `New file ready: ${files[c.site.cv].name || 'CV'}` : 'The PDF behind every Download CV button.',
        h('span', { class: 'ed-pick' }, h('button', { type: 'button', class: 'btn btn-line', on: { click: () => cv.click() } }, 'Replace the CV'), cv)),
      section('About', null, h('div', { class: 'ed-form' }, field('Introduction', c.about, 'text', { area: 4 })),
        rows(c.about.facts, [['Label', 'label'], ['Text', 'value']], 'Fact', { label: '', value: '' })),
      section('Story', 'Leave the title empty to hide this part.', h('div', { class: 'ed-form' }, field('Title', c.story, 'title'), field('Text', c.story, 'text', { area: 5 }), field('Side note', c.story, 'note', { area: 2 }))),
      section('Experience', null, h('div', { class: 'ed-form' }, field('Heading', c.exposure, 'title')),
        rows(c.exposure.items, [['When', 'when'], ['Title', 'title'], ['Text', 'text', { area: 3 }]], 'Entry', { when: '', title: '', text: '' })),
      section('Highlights', null, h('div', { class: 'ed-form' }, field('Heading', c.highlights, 'title')),
        rows(c.highlights.items, [['Title', 'title'], ['Text', 'text', { area: 3 }]], 'Highlight', { title: '', text: '' })),
      section('Art page', null, h('div', { class: 'ed-form' }, field('Heading on the plain page', c.gallery, 'teaserTitle'), field('Text on the plain page', c.gallery, 'teaser', { area: 2 }), field('Text above the list of pieces', c.gallery, 'text', { area: 2 }))),
      section('Contact', 'These are public. Leave out your phone number.', h('div', { class: 'ed-form' }, field('Heading', c.contact, 'title'), field('Text', c.contact, 'text', { area: 2 }),
        field('Email', c.contact, 'email', { type: 'email' }), field('LinkedIn address', c.contact, 'linkedin', { type: 'url' }), field('Bluesky address', c.contact, 'bluesky', { type: 'url' }))));
  }],

  key: ['Publishing key', () => {
    const key = localStorage.getItem(KEY);
    if (key) {
      return section('Publishing key', 'This browser can publish to your site.',
        h('p', { class: 'ed-note' }, 'The key lives only in this browser. Forget it on any computer that is not yours. It lasts a year; when it runs out, make a new one here.'),
        h('button', { type: 'button', class: 'btn btn-line', on: { click: () => { localStorage.removeItem(KEY); render(); toast('Key forgotten on this browser.'); } } }, 'Forget the key'));
    }
    const input = h('input', { type: 'password', autocomplete: 'off', spellcheck: false, placeholder: 'github_pat_…' });
    const go = h('button', { type: 'submit', class: 'btn btn-solid' }, 'Save the key');
    return section('Publishing key', 'You can edit and preview without this. Publishing needs a key, so that only you can change the site. You do this once on each device.',
      h('ol', { class: 'ed-steps' },
        h('li', {}, h('a', { href: NEW_KEY, target: '_blank', rel: 'noopener' }, 'Open the new key page on GitHub'), '. The name, the one year limit and the permission are filled in for you.'),
        h('li', {}, 'Under Repository access choose ', h('b', {}, 'Only select repositories'), ' and pick ', h('b', {}, REPO), '.'),
        h('li', {}, 'Check that Permissions lists ', h('b', {}, 'Contents: Read and write'), ', then press Generate token and copy it.'),
        h('li', {}, 'Paste it here. Do not send it to anyone, and not to Claude either.')),
      h('form', { class: 'ed-form', on: { submit: async (e) => {
        e.preventDefault();
        const k = input.value.trim(); if (!k) return;
        go.disabled = true;
        try { await checkKey(k); localStorage.setItem(KEY, k); render(); toast('Key works. You can publish now.'); }
        catch (err) { go.disabled = false; toast(explain(err)); }
      } } }, h('label', { class: 'ed-field' }, h('span', {}, 'Key'), input), go));
  }],
};

function render() {
  const y = scrollY;
  tabs.replaceChildren(...Object.entries(VIEWS).map(([id, [label]]) =>
    h('button', { type: 'button', 'aria-current': id === tab ? 'page' : null, on: { click: () => { tab = id; history.replaceState(null, '', `#${id}`); render(); scrollTo(0, 0); } } }, label)));
  main.replaceChildren(VIEWS[tab][1]());
  scrollTo(0, y);
}

// ---------- publishing ----------
function explain(e) {
  if (e.status === 401) return 'GitHub does not accept this key. It may have run out or been copied only in part.';
  if (e.status === 403 || e.status === 404) return 'This key may not change the site. Check that it covers this repository with Contents: Read and write.';
  if (e.status === 409 || e.status === 422) return 'The site changed while you were publishing. Nothing was lost. Try again.';
  if (e.status) return `GitHub answered: ${e.message}`;
  return 'No connection to GitHub. Your draft is safe. Try again in a moment.';
}
async function publish(over = false) {
  const key = localStorage.getItem(KEY);
  if (!key) { tab = 'key'; render(); scrollTo(0, 0); toast('One step first: a key, so that only you can publish.'); return; }
  busy = true; main.inert = true; showState('Publishing…');
  let done = false;
  try {
    const parent = await head(key);
    // another device may have published since this draft was started
    if (parent !== base && !over) {
      const theirs = JSON.parse(await readText(key, 'content.json', parent));
      if (!same(theirs, live)) {
        toast('The site was changed somewhere else after you started this draft.', { label: 'Publish mine over it', run: () => publish(true) });
        return;
      }
    }
    const out = text(content), texts = { 'content.json': out };
    for (const page of ['index.html', 'art.html']) {
      const doc = new DOMParser().parseFromString(await readText(key, page, parent), 'text/html');
      renderPage(doc, content);
      texts[page] = `<!doctype html>\n${doc.documentElement.outerHTML}\n`;
    }
    const now = paths(content), gone = [...paths(live)].filter((p) => p.startsWith('img/') && !now.has(p));
    const sha = await commit(key, {
      parent, texts, files: usedFiles(), remove: gone, message: 'Update content from the editor',
      progress: (i, n) => showState(`Uploading picture ${i} of ${n}…`),
    });
    live = structuredClone(content); base = sha; done = true;
    pending = { ...pending, ...usedFiles() }; files = {};
    await clearAll().catch(() => {});
    toast('Saved. The site updates in about a minute.');
    watch(out);
  } catch (e) {
    if (e.status === 401) localStorage.removeItem(KEY);
    toast(explain(e));
  } finally {
    busy = false; main.inert = false; showState(done ? 'Saved. Going live…' : undefined);
    if (done) render();
  }
}
async function watch(want) {
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 8000));
    if (dirty()) return;                    // already editing again
    const got = await fetch('content.json', { cache: 'no-store' }).then((r) => r.text()).catch(() => '');
    if (got === want) { showState('Everything is live'); toast('Your changes are live.', { label: 'Open the site', run: () => window.open('index.html', '_blank', 'noopener') }); return; }
  }
  showState('Saved, but not live yet. Check back in a few minutes.');
}

$('[data-act="publish"]').addEventListener('click', () => {
  const hidden = content.projects.filter((p) => !p.slides.length).length, blank = content.books.filter((b) => !b.title.trim()).length;
  if (blank) { tab = 'books'; render(); scrollTo(0, 0); toast('Give every book a title before publishing.'); return; }
  if (hidden) toast(`${plural(hidden, 'project')} without pictures will stay hidden.`);
  publish();
});
$('[data-act="preview"]').addEventListener('click', async () => {
  // the tab has to open during the click, or the browser blocks it
  const w = window.open('', '_blank');
  await save();
  const page = tab === 'art' ? 'art.html?preview' : tab === 'words' ? 'index.html?preview#about' : 'index.html?preview#fall-end';
  if (w) w.location.href = new URL(page, location.href); else location.href = page;
});

// ---------- start ----------
async function start() {
  const key = localStorage.getItem(KEY);
  try {
    base = await head(key);
    live = JSON.parse(await readText(key, 'content.json', base));
  } catch {
    // no key and too many visits, or no connection to GitHub: read the site itself
    live = await (await fetch('content.json', { cache: 'no-cache' })).json();
  }
  content = structuredClone(live);
  const d = await getItem('draft').catch(() => null);
  if (d) { content = d.content; files = d.files; base = d.base; live = d.live; }
  if (VIEWS[location.hash.slice(1)]) tab = location.hash.slice(1);
  render(); showState();
  if (d) toast('Picked up your unpublished draft.', { label: 'Discard it', run: async () => { await clearAll(); location.reload(); } });
}
start().catch(() => { main.replaceChildren(h('p', { class: 'ed-note' }, 'Could not load the site. Check your connection and reload.')); });
