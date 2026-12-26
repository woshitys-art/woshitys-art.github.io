// Saving to the site's repository through GitHub's own API: one commit per publish.
export const OWNER = 'woshitys-art', REPO = 'woshitys-art.github.io', BRANCH = 'main';
const API = `https://api.github.com/repos/${OWNER}/${REPO}`;

export class GitHubError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
async function call(key, path, { method = 'GET', body, raw } = {}) {
  const r = await fetch(API + path, {
    method, cache: 'no-store',
    headers: {
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      ...(key && { Authorization: `Bearer ${key}` }),
    },
    body: body && JSON.stringify(body),
  });
  if (!r.ok) throw new GitHubError(r.status, (await r.json().catch(() => ({}))).message || r.statusText);
  return raw ? r.text() : r.json();
}

export const head = async (key) => (await call(key, `/git/ref/heads/${BRANCH}`)).object.sha;
export const readText = (key, path, sha) => call(key, `/contents/${path}?ref=${sha}`, { raw: true });

// making an empty object proves the key may write, and leaves nothing behind on the site
export const checkKey = (key) => call(key, '/git/blobs', { method: 'POST', body: { content: '', encoding: 'utf-8' } });

const base64 = (blob) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(r.result.slice(r.result.indexOf(',') + 1));
  r.onerror = () => rej(r.error);
  r.readAsDataURL(blob);
});

// texts: { path: string }, files: { path: Blob }, remove: [path]; parent is the commit they are based on
export async function commit(key, { parent, texts, files, remove, message, progress }) {
  const { tree } = await call(key, `/git/commits/${parent}`);
  const now = await call(key, `/git/trees/${tree.sha}?recursive=1`);
  const there = new Set(now.tree.map((x) => x.path));
  const entry = (path, more) => ({ path, mode: '100644', type: 'blob', ...more });
  const entries = Object.entries(texts).map(([path, content]) => entry(path, { content }));
  const list = Object.entries(files);
  for (const [i, [path, blob]] of list.entries()) {
    progress?.(i + 1, list.length);
    const { sha } = await call(key, '/git/blobs', { method: 'POST', body: { content: await base64(blob), encoding: 'base64' } });
    entries.push(entry(path, { sha }));
  }
  for (const path of remove) if (there.has(path)) entries.push(entry(path, { sha: null }));
  const made = await call(key, '/git/trees', { method: 'POST', body: { base_tree: tree.sha, tree: entries } });
  const c = await call(key, '/git/commits', { method: 'POST', body: { message, tree: made.sha, parents: [parent] } });
  // never forced: if someone else published in between, GitHub refuses and nothing is lost
  await call(key, `/git/refs/heads/${BRANCH}`, { method: 'PATCH', body: { sha: c.sha, force: false } });
  return c.sha;
}
