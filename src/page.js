// Writes content.json into the plain text of a page. The site runs it when a page opens, and the
// editor runs it on the page files before publishing, so the files always hold the current words.
const at = (o, path) => path.split('.').reduce((v, k) => v?.[k], o);

export function renderPage(doc, c) {
  const make = (tag, text, cls) => { const e = doc.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const list = (name, items, build) => {
    const box = doc.querySelector(`[data-list="${name}"]`);
    if (box) box.replaceChildren(...items.map(build));
  };
  doc.querySelectorAll('[data-text]').forEach((e) => {
    const v = String(at(c, e.dataset.text) ?? '');
    e.replaceChildren(...v.split('\n').flatMap((line, i) => (i ? [doc.createElement('br'), line] : [line])));
  });
  // a section with nothing in it goes away
  doc.querySelectorAll('[data-if]').forEach((e) => { const v = at(c, e.dataset.if); e.hidden = Array.isArray(v) ? !v.length : !v; });
  doc.querySelectorAll('[data-href]').forEach((e) => {
    const k = e.dataset.href;
    e.setAttribute('href', k === 'mail' ? `mailto:${c.contact.email}` : k === 'commission' ? `mailto:${c.contact.email}?subject=Art%20commission` : at(c, k) || '#');
  });
  doc.querySelectorAll('[data-meta]').forEach((e) => e.setAttribute('content', at(c, e.dataset.meta)));

  list('facts', c.about.facts, (f) => { const d = make('div'); d.append(make('dt', f.label), make('dd', f.value)); return d; });
  list('exposure', c.exposure.items, (x) => {
    const li = make('li'), d = make('div');
    d.append(make('h3', x.title), make('p', x.text)); li.append(make('span', x.when, 't-when'), d);
    return li;
  });
  list('highlights', c.highlights.items, (x) => { const a = make('article'); a.append(make('h3', x.title), make('p', x.text)); return a; });
  list('reels', c.projects.filter((p) => p.slides.length), (p) => {
    const b = make('button'), dot = make('i');
    b.type = 'button'; b.dataset.project = p.id; b.setAttribute('aria-pressed', 'false');
    dot.setAttribute('style', `--c:${p.color}`);
    b.append(dot, p.short || p.name);
    return b;
  });
  const art = c.artworks.filter((a) => a.src);
  list('thumbs', art.length > 1 ? [art[0], art.at(-1)] : art, (a) => {
    const im = make('img');
    // `loading` first: a picture given its address before that is fetched at once
    for (const [k, v] of Object.entries({ loading: 'lazy', src: a.src, alt: a.alt || a.title, width: a.w, height: a.h })) im.setAttribute(k, v);
    return im;
  });
}
