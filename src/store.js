// Where progress is kept. In the phone app: a real file, written by the app itself (Shell). In a browser: localStorage.
// Only the newest open copy of the game may write, so an old copy left behind never puts its old progress back.
// setItem answers true (kept), false (another copy has taken over) or null (nowhere to keep it, play on).
export function keep(web, shell, me = Date.now().toString(36) + Math.random().toString(36).slice(2)) {
  const own = 'outgrow_by', app = !!(shell?.get && shell?.put), mem = new Map(); let ok = true;
  const raw = k => { if (app) { const x = shell.get(k); if (x) return x; } try { return web?.getItem(k) ?? mem.get(k) ?? null; } catch { return null; } };
  const put = (k, x) => { if (app) { shell.put(k, x); return true; } try { if (!web) throw 0; web.setItem(k, x); return true; } catch { return false; } };
  ok = put(own, me); const mine = () => !ok || raw(own) === me;
  return { mine, getItem: raw,
    setItem(k, x) { if (!mine()) return false; if (!ok) return null; if (!put(k, x)) return null; if (app && shell.has?.(k)) try { web?.removeItem(k); } catch { /* the old browser copy may stay */ } return true; },
    removeItem(k) { if (!mine()) return false; if (app) shell.put(k, ''); try { web?.removeItem(k); } catch { /* nothing kept */ } return true; } };
}
// The save, or the last good one if the save is damaged. A damaged save is set aside, never written over.
export function wake(store, key, good) { const now = store.getItem(key); if (good(now)) { store.setItem(key + '_prev', now); return now; } const old = store.getItem(key + '_prev'); if (now) store.setItem(key + '_bad', now); return good(old) && now ? old : null; }
