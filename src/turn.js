// Phones held upright. The room is built wide, so on a phone it is meant to be seen sideways.
// Android can be turned from a tap: the page goes full screen and locks to landscape. iPhones
// do not allow that, so they get a card asking for it. Laptops and tablets never see any of this.
const root = document.documentElement;
const phone = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;
const upright = matchMedia('(orientation: portrait)');
/** A phone on its side: little height, so the layout goes to the edges. Same query as in the CSS. */
export const sideways = matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
let refused = false;               // some in-app browsers offer the lock, then say no
const canTurn = () => phone && !refused && document.fullscreenEnabled && typeof screen.orientation?.lock === 'function';

// "Stay upright" is remembered until the tab closes
const KEY = 'upright';
let stay = false;
try { stay = !!sessionStorage.getItem(KEY); } catch { /* private mode: ask again */ }
function stayUpright() { stay = true; try { sessionStorage.setItem(KEY, '1'); } catch { /* fine */ } }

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
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
// leaving full screen by hand is an answer too; a page change is not
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement || !ours) return;
  ours = false;
  setTimeout(() => { if (!document.hidden && !document.querySelector('.leaving')) stayUpright(); }, 300);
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

// the plain version is an ordinary upright page
if (phone) addEventListener('hashchange', () => {
  if (root.classList.contains('plain-open')) { closeCard(); release(); }
  else if (root.classList.contains('falling')) ask();
});
