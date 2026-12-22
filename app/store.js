/* The saved game. It lives on the iPad, kept twice (IndexedDB and localStorage) so that losing one does not
   lose the progress. Every save names the version it was based on; if another tab saved in between, we take that copy. */
window.STORE = (function () {
  const KEY = 'missing-marvels-app';
  const db = new Promise((ok) => {
    try { const r = indexedDB.open('missing-marvels', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch { ok(null); }
    setTimeout(() => ok(null), 3000);
  });
  const idb = async (mode, fn) => { const d = await db; if (!d) return null; return new Promise((ok) => { try { const t = d.transaction('kv', mode), q = fn(t.objectStore('kv')); t.oncomplete = () => ok(q.result ?? null); t.onerror = t.onabort = () => ok(null); } catch { ok(null); } }); };
  const quick = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const own = {
    async load() { const a = quick(), b = await idb('readonly', (s) => s.get('game')); return [a, b].filter((x) => x?.state).sort((x, y) => y.rev - x.rev)[0] || { rev: 0, state: null }; },
    async save(rev, state) {
      const now = quick(); if (now?.state && now.rev > rev) return { ok: false, ...now };
      const g = { rev: rev + 1, state }; try { localStorage.setItem(KEY, JSON.stringify(g)); } catch {}
      await idb('readwrite', (s) => s.put(g, 'game')); return { ok: true, rev: g.rev };
    }
  };
  const back = own;
  let rev = 0, timer, dirty = null, chain = Promise.resolve();
  const api = { onChange() {}, load, save, refresh, flush };
  async function load() { const r = await back.load(); rev = r.rev; return r.state; }
  function flush() {
    return chain = chain.then(async () => {
      clearTimeout(timer); if (!dirty) return;
      const s = dirty; dirty = null;
      let r; try { r = await back.save(rev, s); } catch { dirty ||= s; timer = setTimeout(flush, 4000); return; }
      rev = r.rev; if (!r.ok) { dirty = null; api.onChange(r.state); }
    });
  }
  function save(s) { dirty = s; clearTimeout(timer); timer = setTimeout(flush, 250); }
  async function refresh() {
    await flush(); if (dirty) return;
    try { const r = await back.load(); if (r.rev !== rev && !dirty) { rev = r.rev; api.onChange(r.state); } } catch {}
  }
  document.addEventListener('visibilitychange', () => document.hidden ? flush() : refresh());
  addEventListener('focus', refresh); addEventListener('pagehide', flush);
  return api;
})();
