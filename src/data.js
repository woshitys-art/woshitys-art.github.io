// Everything the rooms, the viewer and the plain page show comes from content.json, which the
// editor (edit.html) writes. It is read when the page opens, so new content needs no rebuild.
import { draftContent } from './draft.js';

export let isDraft = false;       // showing the editor's unpublished work, in this tab only

async function load() {
  let draft = false;
  try {
    if (new URLSearchParams(location.search).has('preview')) sessionStorage.setItem('draft', '1');
    draft = !!sessionStorage.getItem('draft');
  } catch { /* storage is off */ }
  if (draft) {
    const d = await draftContent().catch(() => null);
    if (d) { isDraft = true; return d; }
  }
  const read = (r) => { if (!r.ok) throw new Error(`content.json: ${r.status}`); return r.json(); };
  const get = () => fetch('content.json', { cache: 'no-cache' }).then(read);
  // the page asks for it before this script has arrived (see its head); one more try before giving up
  return (window.early ? window.early.then(read) : get()).catch(get);
}

export let content;
try {
  content = await load();
} catch (e) {
  // the page's own text still stands without it, so show the plain version
  document.documentElement.classList.remove('is3d', 'plain-open');
  document.documentElement.classList.add('no3d');
  throw e;
}

// a project needs a slide and an artwork needs its picture before it can be shown
export const projects = content.projects.filter((p) => p.slides.length);
export const artworks = content.artworks.filter((a) => a.src);
export const contact = content.contact;
export const commissions = content.gallery.commissions;
export const shelves = [{ id: 'experience', label: 'Experiences' }];
// books stand in A to Z order by title, whatever order they are listed in
export const books = content.books
  .map((b) => ({ ...b, shelf: 'experience' }))
  .sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));
