// The editor's unpublished work, kept in this browser only. The editor writes it; the site
// reads it when it is opened from the editor's Preview button.
const open = () => new Promise((res, rej) => {
  const r = indexedDB.open('portfolio-editor', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});
async function tx(mode, run) {
  const db = await open();
  try {
    return await new Promise((res, rej) => {
      const t = db.transaction('kv', mode), out = run(t.objectStore('kv'));
      t.oncomplete = () => res(out?.result);
      t.onerror = t.onabort = () => rej(t.error);
    });
  } finally { db.close(); }
}
export const getItem = (k) => tx('readonly', (s) => s.get(k));
export const setItem = (k, v) => tx('readwrite', (s) => { s.put(v, k); });
export const clearAll = () => tx('readwrite', (s) => { s.clear(); });

// swap every path that points at a file not uploaded yet for the file itself
export async function draftContent() {
  const d = await getItem('draft');
  if (!d) return null;
  const urls = new Map(Object.entries(d.files).map(([path, blob]) => [path, URL.createObjectURL(blob)]));
  const walk = (v) => typeof v === 'string' ? urls.get(v) ?? v
    : Array.isArray(v) ? v.map(walk)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v;
  return walk(d.content);
}
