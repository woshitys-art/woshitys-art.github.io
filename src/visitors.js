// How many people have been here. The site has no server of its own, so a free public counter keeps the
// one number (abacus.jasoncameron.dev). Each browser is counted once, and nothing about it is sent along.
const AT = 'https://abacus.jasoncameron.dev', NAME = 'globe-7f3kq2/visitors', KEY = 'counted';
const live = location.hostname.endsWith('.github.io') && !/[?&]preview/.test(location.search);        // trying the site out elsewhere does not count
const ask = (what) => fetch(`${AT}/${what}/${NAME}`, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout?.(8000) })
  .then((r) => { if (!r.ok) throw new Error(`counter: ${r.status}`); return r.json(); }).then((d) => d.value);

let known = null;
/** The number of visitors, or null when the counter does not answer. A new one is counted on the way. */
export function visitors() {
  return (known ??= (async () => {
    let been = false;
    try { been = !!localStorage.getItem(KEY); } catch { /* storage is off */ }
    const n = await ask(live && !been ? 'hit' : 'get');
    if (live && !been) try { localStorage.setItem(KEY, '1'); } catch { /* counted again next time */ }
    return n;
  })().catch(() => { known = null; return null; }));
}
// everyone counts, also those who never touch the globe; once the page has had time to open
if (live) setTimeout(visitors, 6000);
