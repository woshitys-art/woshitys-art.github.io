// Phones held upright. The room is built wide, so on a phone it is meant to be seen sideways.
// Android can be turned from a tap: the page goes full screen and locks to landscape. iPhones
// do not allow that, so they get a card asking for it. Laptops and tablets never see any of this.
const root = document.documentElement;
const phone = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;
const upright = matchMedia('(orientation: portrait)');
/** A phone on its side: little height, so the layout goes to the edges. Same query as in the CSS. */
export const sideways = matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
// Browsers disagree about how tall a phone held sideways is, above all in full screen, and a page that is too
// tall loses its bottom edge. So the CSS goes by the height that is really there, looked at again once
// the turn has settled.
if (phone) {
  let tall = 0, settle;
  const measure = () => {
    if (innerHeight === tall) return false;
    tall = innerHeight; root.style.setProperty('--tall', `${tall}px`); return true;
  };
  const again = () => { measure(); clearTimeout(settle); settle = setTimeout(() => { if (measure()) dispatchEvent(new Event('resize')); }, 350); };
  measure();
  addEventListener('resize', again); document.addEventListener('fullscreenchange', again);
}
let refused = false;               // some in-app browsers offer the lock, then say no
const canTurn = () => phone && !refused && document.fullscreenEnabled && typeof screen.orientation?.lock === 'function';

// "Stay upright" is remembered until the tab closes
const KEY = 'upright';
let stay = false;
try { stay = !!sessionStorage.getItem(KEY); } catch { /* private mode: ask again */ }
function stayUpright() { stay = true; try { sessionStorage.setItem(KEY, '1'); } catch { /* fine */ } }

// the other page, open on top of this one (see `go`), or `spare` while it loads out of sight
let over = null, spare = null, back = null, home = '', title = '';
let peek = null, doze = null, hurry = false;   // draws the page out of sight as seen through the door; stops it; someone is on the way there
let loaded = false, raise = null;          // the page out of sight is built; call `raise` to start it
let still = false, busy = () => false;     // nothing on this page moves yet, only a picture shows; something here is on the move
// (shown inside someone else's page, asking about the parent is refused with an error)
const inside = (() => { try { return window !== parent && typeof parent.closeOver === 'function'; } catch { return false; } })();
let ours = false;                 // this page is full screen because of us
async function turn() {
  try {
    await root.requestFullscreen({ navigationUI: 'hide' });
    ours = true;
    await screen.orientation.lock('landscape');
  } catch {
    refused = true;
    release();
    return false;
  }
  // the lock answers before the page has its new shape
  if (upright.matches) await Promise.race([
    new Promise((ok) => upright.addEventListener('change', ok, { once: true })),
    new Promise((ok) => setTimeout(ok, 900)),
  ]);
  return !upright.matches;
}
function release() {
  ours = false;
  const doc = (inside ? parent : window).document;
  if (doc.fullscreenElement) doc.exitFullscreen().catch(() => {});
}
// leaving full screen by hand is an answer too; a page change is not
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement || !ours) return;
  ours = false;
  setTimeout(() => { if (!document.hidden && (over || !document.querySelector('.leaving'))) stayUpright(); }, 300);
});

let card, answered;
function closeCard() {
  card?.classList.remove('on');
  const done = answered; answered = null;
  done?.();
}
/** Show the card. Resolves once the phone is sideways or the visitor chose to stay upright. */
export function ask() {
  if (!phone || stay || !upright.matches || root.classList.contains('plain-open')) return Promise.resolve();
  if (!card) {
    card = document.createElement('div');
    card.className = 'turn';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-labelledby', 'turn-title');
    card.innerHTML = `
      <svg viewBox="0 0 120 120" aria-hidden="true"><rect x="38" y="16" width="44" height="88" rx="8"/><path d="M54 95h12"/></svg>
      <h2 id="turn-title">Turn your phone sideways</h2>
      <p></p>
      <button type="button" class="btn btn-solid" data-turn-now>Turn it for me</button>
      <button type="button" class="btn btn-line" data-stay>Stay upright</button>`;
    document.body.append(card);
    card.querySelector('[data-turn-now]').addEventListener('click', async (e) => {
      if (await turn()) closeCard();
      else { e.target.hidden = true; card.querySelector('p').textContent = BY_HAND; }
    });
    card.querySelector('[data-stay]').addEventListener('click', () => { stayUpright(); closeCard(); });
    upright.addEventListener('change', () => { if (!upright.matches) closeCard(); });
  }
  card.querySelector('[data-turn-now]').hidden = !canTurn();
  card.querySelector('p').textContent = canTurn() ? 'This room is built wide.' : BY_HAND;
  card.classList.add('on');
  return new Promise((ok) => { const before = answered; answered = () => { before?.(); ok(); }; });
}
const BY_HAND = 'This room is built wide. If nothing happens when you turn it, switch off rotation lock.';

/** Call straight from a tap: turns the phone if it can, or else asks. */
export async function turnFirst() {
  if (!phone || stay) return;
  if (canTurn() && await turn()) return;
  await ask();
}

// ---------- between the room and the hallway ----------
// A page change always ends full screen, and the phone would flip upright and have to ask again.
// So while the screen is held sideways, the other page opens on top of this one instead, and
// going back only takes it away. Computers do the same, because then the other page can be built
// while the visitor walks to the door. Everywhere else this is an ordinary link.
const covers = () => (ours ? !!document.fullscreenElement : matchMedia('(pointer: fine)').matches);
const pageOf = (url) => url.pathname.split('/').pop() || 'index.html';
// Notes one page leaves for the next: `door`, the hallway was entered from the room; `land`, put
// the visitor by the door. Each is read once.
const leaveNote = (key) => { try { sessionStorage.setItem(key, '1'); } catch { /* the ordinary way still works */ } };
export const takeNote = (key) => { try { const was = !!sessionStorage.getItem(key); sessionStorage.removeItem(key); return was; } catch { return false; } };
const byDoor = takeNote('door'), steps = history.length;
export const FADE = 450;          // milliseconds for the dark to close, when the other page is not ready
/** Go to the other page. `onBack` puts this one right again if it was only covered.
    `walk` hands over a walk in progress ({ pace, amp, phase }), so the feet do not stop between the pages. */
export function go(href, onBack, walk) {
  const url = new URL(href, location.href);
  if (inside) { parent.closeOver(url.hash); return; }
  if (over) return;
  if (!covers() || pageOf(url) !== 'art.html') {
    // The browser usually still holds the room just as it was left, so going back to it is
    // instant, where following the link builds it all again.
    if (byDoor && history.length === steps) { leaveNote('land'); history.back(); return; }
    if (pageOf(url) === 'art.html' && !root.classList.contains('plain-open')) leaveNote('door');
    location.href = href;
    return;
  }
  back = onBack;
  prepare(href);
  over = spare; spare = null;
  over.classList.remove('waiting', 'gone'); over.inert = false;
  if (loaded) over.contentWindow.focus(); else over.addEventListener('load', () => over?.contentWindow.focus());
  raise?.(walk); raise = null;
  home = location.href; title = document.title; document.title = 'The art hallway | ' + title;
  history.pushState({ over: true }, '', url.pathname);        // so the browser's back button comes back here
}
/** Load the other page out of sight, ready to be shown by `go`. It takes its time, so that this page
    keeps running smoothly, unless the visitor is `soon` at the door. */
export function prepare(href, soon = false) {
  hurry ||= soon;
  if (inside || over || spare || !covers()) return;
  loaded = false; raise = null;
  spare = document.createElement('iframe');
  spare.className = 'over waiting'; spare.allow = 'fullscreen'; spare.title = 'Art gallery'; spare.inert = true;
  spare.src = href;
  document.body.append(spare);
}
/** While `on`, this page shows a still picture, so the page out of sight may be built at full speed. */
export const behindStill = (on) => { still = on; };
/** The page out of sight is left alone while `moving()` is true, unless someone is at its door. */
export const whileCalm = (moving) => { busy = moving; };
/** True while the other page is being built out of sight. */
export const isBuilding = () => !!spare && !loaded;
/** True when `go` can show the other page at once, with no dark in between. */
export const seamless = () => !!spare && loaded;
/** The other page as it looks through the door from here: returns its canvas, or nothing if it is not ready. */
export const glimpse = (view) => (spare && loaded && peek ? peek(view) : null);
window.inNoHurry = () => !hurry && !still;
window.breather = () => (still ? 0 : hurry ? 12 : busy() ? -1 : 40);
window.overLoaded = (look, sleep) => { loaded = true; peek = look; doze = sleep; dispatchEvent(new Event('gallery')); return over && !raise ? null : new Promise((ok) => { raise = ok; }); };
/** On the page out of sight: resolves when it is shown, with the walk to carry on. Everywhere else, at once.
    `sleep` is called when the visitor has left again: draw nothing until the next time. */
export const curtain = (look, sleep) => (inside ? parent.overLoaded?.(look, sleep) : null);
/** Lets the page underneath draw a frame, so building this one out of sight never holds it up. */
export const breathe = () => (inside ? new Promise((ok) => {
  const go = () => { const ms = parent.breather?.() ?? 12; if (ms < 0) setTimeout(go, 120); else setTimeout(ok, ms); };
  go();
}) : null);
/** The same between small jobs, but only once they have added up to half a frame. */
let since = 0;
export async function rest() {
  if (!inside || performance.now() - since < 8) return;
  await breathe(); since = performance.now();
}
/** On the page out of sight: someone is on the way here. */
export const isAwaited = () => inside && !parent.inNoHurry?.();
/** Fetch the other page's files while the visitor looks around, so the door opens without a wait. */
export async function fetchAhead(href, pictures = []) {
  if (navigator.connection?.saveData) return;
  const get = (file, as = 'arrayBuffer') => fetch(file, { priority: 'low' }).then((r) => r[as]()).catch(() => '');
  const page = new DOMParser().parseFromString(await get(href, 'text'), 'text/html');
  page.querySelectorAll('link[rel="modulepreload"], link[rel="stylesheet"]').forEach((l) => get(l.getAttribute('href')));
  pictures.forEach((src) => get(src));
}
/** True while the other page covers this one completely: nothing here needs drawing. */
export const isCovered = () => !!over;
/** True on a page that is open on top of the other one. */
export const isInside = inside;
window.closeOver = (hash = '') => {
  if (!over) return;
  hurry = false;
  const old = over, keep = !phone && doze; over = null;         // it fades away over the page below
  old.inert = true; old.classList.add('gone');
  // Kept out of sight on a computer, so the next visit costs nothing. A phone needs the memory back.
  if (keep) { spare = old; loaded = false; keep(); }
  setTimeout(() => { if (over === old) return; if (keep) { old.classList.add('waiting'); old.classList.remove('gone'); } else old.remove(); }, 500);
  if (history.state?.over) history.replaceState(null, '', home);
  document.title = title; window.focus();
  back?.(); back = null;
  if (hash && hash !== '#fall-end') location.hash = hash;
};
addEventListener('popstate', () => { if (over && !history.state?.over) window.closeOver(); });
// ordinary links between the two pages follow the same rule, and links out leave both behind
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute('download')) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin) { if (inside && url.protocol.startsWith('http')) a.target = '_top'; return; }
  if (!['index.html', 'art.html'].includes(pageOf(url)) || pageOf(url) === pageOf(location)) return;
  if (inside || (ours && covers())) { e.preventDefault(); go(a.href); }
});

// the plain version is an ordinary upright page
if (phone) addEventListener('hashchange', () => {
  if (root.classList.contains('plain-open')) { closeCard(); release(); }
  else if (root.classList.contains('falling')) ask();
});
