// The gallery's list of decorations, and which of them stands where. Every free stretch of wall gets
// one, so a longer gallery never looks empty. To add a decoration, model it in decor-floor.js or
// decor-wall.js: it joins the draw by itself.
import { FLOOR } from './decor-floor.js';
import { HIGH, LOW } from './decor-wall.js';
import { mulberry } from './textures.js';

const LISTS = { floor: FLOOR, low: LOW, high: HIGH };

/**
 * Draws decorations in a random order that is the same on every visit, so nothing moves about between
 * visits. None comes twice before all of its kind have been used.
 */
export function makeDraw(seed = 23) {
  const bags = {}, rnd = mulberry(seed);
  // each list has its own dice, so adding to one leaves the others alone
  for (const k of Object.keys(LISTS)) bags[k] = { dice: mulberry(Math.floor(rnd() * 1e9)), left: [] };
  return (kind) => {
    const bag = bags[kind];
    if (!bag.left.length) {
      bag.left = Object.values(LISTS[kind]);
      for (let i = bag.left.length - 1; i > 0; i--) { const j = Math.floor(bag.dice() * (i + 1)); [bag.left[i], bag.left[j]] = [bag.left[j], bag.left[i]]; }
    }
    return { it: bag.left.pop(), seed: Math.floor(bag.dice() * 1e9) };
  };
}

/** A light copy for afar and the full one for close by. `r` starts again for each, so they agree. */
export const copies = ({ it, seed }) => [false, true].map((full) => () => it.make(full, mulberry(seed)));

/**
 * The free stretches of a wall: `taken` holds [from, to] in metres along it. Returns [middle, length].
 */
export function freeStretches(taken, from, to, least) {
  const out = []; let at = from;
  for (const [a, b] of [...taken].sort((x, y) => x[0] - y[0])) { if (a - at >= least) out.push([(at + a) / 2, a - at]); at = Math.max(at, b); }
  if (to - at >= least) out.push([(at + to) / 2, to - at]);
  return out;
}
