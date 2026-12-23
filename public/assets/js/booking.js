/* booking.js: the chosen package, batch and slot, shared by every page through localStorage. */
'use strict';
window.Booking = (function () {
  const KEY = CONFIG.storageKeys.booking, BATCHES = ["any", "morning", "afternoon", "weekend"], subs = [];
  const pack = (id) => PACKAGES.find((p) => p.id === id) || null;
  /* The next seven days, starting tomorrow. */
  const days = () => Array.from({ length: CONFIG.booking.maxAdvanceDays }, (_, i) => UI.addDays(new Date(), i + 1));
  const slot = (date, win) => { const d = UI.fromIso(date); return d ? SLOTS.find((s) => s.day === d.getDay() && s.window === win) || null : null; };
  const inBatch = (batch, date, win) => batch === "any" || (batch === "weekend" ? CONFIG.weekend.includes(UI.fromIso(date).getDay()) : batch === win);
  function status(date, win, batch) {
    const s = slot(date, win); if (!s) return { ok: false, text: "Closed" };
    const left = s.capacity - s.booked; if (left <= 0) return { ok: false, text: "Full" };
    if (!inBatch(batch || "any", date, win)) return { ok: false, text: "Other batch" };
    return { ok: true, text: left === 1 ? "1 seat" : left + " seats" };
  }
  function clean(v) {
    const o = { package: "", batch: "any", date: "", window: "" }; if (!v || typeof v !== "object") return o;
    if (pack(v.package)) o.package = v.package; if (BATCHES.includes(v.batch)) o.batch = v.batch;
    if (days().some((d) => UI.iso(d) === v.date) && status(v.date, v.window, o.batch).ok) { o.date = v.date; o.window = v.window; }
    return o;
  }
  let state = clean(UI.store.get(KEY, null));
  const save = () => { state = clean(state); UI.store.set(KEY, state); subs.forEach((f) => f(state)); };
  addEventListener("storage", (e) => { if (e.key === KEY) { state = clean(UI.store.get(KEY, null)); subs.forEach((f) => f(state)); } });
  return {
    pack, days, status, windows: WINDOWS, get details() { return Object.assign({}, state); },
    setPackage(id) { state.package = id; save(); }, setBatch(b) { state.batch = b; save(); }, setSlot(date, win) { state.date = date; state.window = win; save(); },
    reset() { state = clean(null); save(); }, onChange(f) { subs.push(f); f(state); },
    summary() { const p = pack(state.package), w = WINDOWS.find((x) => x.id === state.window); return { package: p, slotText: state.date ? UI.niceDate(state.date) + ", " + w.time : "", batch: state.batch }; },
    validate() { const e = []; if (!state.package) e.push(["pk-first", "Choose a package"]); if (!state.date) e.push(["slot-grid", "Choose a free slot"]); return e; }
  };
})();
