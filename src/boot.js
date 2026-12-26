// Runs first on both pages: puts the current words in place, and marks a preview as one.
import { content, isDraft } from './data.js';
import { renderPage } from './page.js';

renderPage(document, content);

if (isDraft) {
  const bar = document.createElement('div');
  bar.className = 'draft-bar';
  bar.append('Preview: only you can see this. ');
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = 'See the live site';
  b.addEventListener('click', () => { sessionStorage.removeItem('draft'); location.href = location.pathname; });
  bar.append(b);
  document.body.append(bar);
}
