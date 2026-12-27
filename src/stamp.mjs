// Run after every build: node src/stamp.mjs
// Puts a fingerprint of each script and style file in the pages' links to it, so a browser
// that kept the old copy fetches the new one on the next refresh.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';

// What the room and the hallway share, three.js most of all, is one file with its own fingerprint
// in its name. The pages ask for it at once instead of finding it inside the scripts.
const shared = readFileSync('js/well.js', 'utf8').match(/shared-\w+\.js/)[0];
for (const f of readdirSync('js')) if (/^shared-/.test(f) && f !== shared) unlinkSync('js/' + f);

for (const page of ['index.html', 'art.html', 'edit.html']) {
  const html = readFileSync(page, 'utf8').replace(/shared-\w+\.js/g, shared);
  writeFileSync(page, html.replace(/"((?:js|css)\/(?!shared-)[\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, f) =>
    `"${f}?v=${createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 8)}"`));
}
