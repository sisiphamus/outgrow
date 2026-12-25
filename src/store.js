// Where progress is kept. In the phone app: a real file, written by the app itself (Shell). In a browser: localStorage.
// Only the newest open copy of the game may write, so an old copy left behind never puts its old progress back.
export function keep(web, shell, me = Date.now().toString(36) + Math.random().toString(36).slice(2)) {
  const own = 'outgrow_by', app = shell?.get && shell?.put, raw = k => { if (app) { const x = shell.get(k); if (x) return x; } try { return web?.getItem(k) ?? null; } catch { return null; } };
  const put = (k, x) => { if (app) shell.put(k, x); else web?.setItem(k, x); };
  put(own, me);
  return { mine: () => raw(own) === me, getItem: raw, setItem(k, x) { if (raw(own) !== me) return false; put(k, x); return true; }, removeItem(k) { if (raw(own) !== me) return false; if (app) shell.put(k, ''); web?.removeItem(k); return true; } };
}
