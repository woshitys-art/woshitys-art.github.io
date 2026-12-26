// Run after every build: node src/stamp.mjs
// Puts a fingerprint of each script and style file in the pages' links to it, so a browser
// that kept the old copy fetches the new one on the next refresh.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

for (const page of ['index.html', 'art.html', 'edit.html']) {
  const html = readFileSync(page, 'utf8');
  writeFileSync(page, html.replace(/"((?:js|css)\/[\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, f) =>
    `"${f}?v=${createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 8)}"`));
}
