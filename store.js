// Keeps each person's recipes on their own device, in the browser's storage. Nothing is sent anywhere
// unless the person signs in; see account.js.
{
const KEY = 'dough-db', subs = [];
let mem = null;
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || mem } catch { return mem } };
const save = all => { mem = all; localStorage.setItem(KEY, JSON.stringify(all)); tell() };
const doc = (id, data) => ({ id, exists: data !== undefined, data: () => data, metadata: { fromCache: false } });
const list = col => { const c = (read() || {})[col] || {}; return { docs: Object.keys(c).map(id => doc(id, c[id])), metadata: { fromCache: false } } };
const one = (col, id) => doc(id, ((read() || {})[col] || {})[id]);
const tell = () => setTimeout(() => subs.forEach(f => f()));
const MARKS = 'dough-marks';
const marks = () => { try { return JSON.parse(localStorage.getItem(MARKS)) || {} } catch { return {} } };
const setMarks = m => { try { localStorage.setItem(MARKS, JSON.stringify(m)) } catch {} };
// apply: a change that came from the account, so it is not sent back
const change = async (col, id, fn, apply) => {
  const all = structuredClone(read() || {});
  all[col] ||= {};
  const v = fn(all[col][id]);
  if (v === undefined) delete all[col][id]; else all[col][id] = v;
  save(all);
  if (!apply && col === 'defaults') { setMarks({ ...marks(), [id]: Date.now() }); window.doughStore.onMark?.() }
};
const ref = (col, id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)) => ({
  id,
  set: data => change(col, id, () => structuredClone(data)),
  update: data => change(col, id, old => ({ ...old, ...data })),
  delete: () => change(col, id, () => undefined),
  onSnapshot: next => { const f = () => next(one(col, id)); subs.push(f); setTimeout(f) },
});
// Recipes that are there but cannot be read are kept aside, never overwritten
let broken = false, volatile = false;
try { const raw = localStorage.getItem(KEY); if (raw && !read()) { broken = true; localStorage.setItem(KEY + '-broken', raw) } } catch {}
// First visit: start with the recipes in recipes.js
if (!read()) {
  const defaults = {};
  window.STARTER_RECIPES.forEach((r, i) => { defaults['start-' + i] = { ...r, at: i + 1 } });
  mem = { defaults };
  try { localStorage.setItem(KEY, JSON.stringify(mem)) } catch { volatile = true }
}
addEventListener('storage', e => { if (e.key === KEY) tell() });
// Ask the browser not to clear the recipes when space runs low
navigator.storage?.persist?.().catch(() => {});
window.doughStore = {
  broken, volatile,
  all: () => (read() || {}).defaults || {},
  apply: (id, v) => change('defaults', id, () => v ?? undefined, true),
  marks, setMarks,
  unmark: (id, at) => { const m = marks(); if (m[id] === at) { delete m[id]; setMarks(m) } },
  doc: path => ref(...path.split('/')),
  collection: col => ({ doc: id => ref(col, id), onSnapshot: next => { const f = () => next(list(col)); subs.push(f); setTimeout(f) } }),
};
}
