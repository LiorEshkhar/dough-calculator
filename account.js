/* Optional account: the same recipes on every device.
   The device stays in charge. Everything is saved here first, as without an account, and works offline. store.js marks
   what changed; this file sends the marked recipes and fetches what other devices sent. Where two devices changed the
   same recipe, the later change wins. */
const config = window.DOUGH_FIREBASE, store = window.doughStore, $ = id => document.getElementById(id);
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const META = 'dough-sync', same = (a, b) => JSON.stringify(sorted({ icon: '', ...a, at: 0 })) === JSON.stringify(sorted({ icon: '', ...b, at: 0 }));
const sorted = x => Array.isArray(x) ? x.map(sorted) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, sorted(x[k])])) : x;
const newId = () => 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
// Name and address are kept on the device, so the greeting does not have to wait for the sign-in
const ME = 'dough-me', me = () => get(ME, null);
const know = p => { p ? set(ME, p) : localStorage.removeItem(ME); dispatchEvent(new Event('dough-me')) };
let cloud = null, user, running = null, again = false, timer, state = '';

const load = async () => cloud ||= await import('./vendor/firebase.js').then(m => { const c = m.connect(config); c.onUser(u => { user = u; know(u && { name: u.name || '', email: u.email }); draw(); if (u) sync() }); return c });
const parse = r => { if (r.del) return null; try { const v = JSON.parse(r.v); return v && typeof v === 'object' ? v : null } catch { return null } };

// The first time an account meets this device: nothing is lost on either side, and nothing appears twice
function join(all) {
  const here = store.all(), marks = {}, now = Date.now(), old = get(META, null);
  const synced = old && old.uid !== user.uid ? old.known || {} : {}, waiting = store.marks();
  const there = new Map(all.map(r => [r.id, r])), values = all.map(parse).filter(Boolean);
  // A recipe the app itself put on this device and nobody changed; earlier versions started with more of them
  const untouched = (id, v) => id.startsWith('start-') && [...window.STARTER_RECIPES || [], ...window.DOUGH_LIBRARY || []].map(({ kind, ...r }) => r).some(s => Object.keys(s).every(k => k === 'mix' && !v.mix?.length || k === 'name' && v.name === 'Sourdough loaf' && s.name === 'Sourdough bread' || k === 'sunit' && v.sunit === 'g' && v.sg === 100 || JSON.stringify(sorted(s[k])) === JSON.stringify(sorted(v[k]))));
  for (const [id, v] of Object.entries(here)) {
    const r = there.get(id), w = r && parse(r);
    // Recipes of the account that was signed in before stay in that account
    if (synced[id] && !waiting[id]) { store.apply(id, null); continue }
    if (values.some(x => same(x, v)) || all.length && untouched(id, v)) { if (!w) store.apply(id, null); continue }
    if (r) { const copy = newId(); store.apply(copy, { ...v, name: w && w.name === v.name ? `${v.name} (this device)`.slice(0, 60) : v.name }); store.apply(id, null); marks[copy] = now }
    else marks[id] = now;
  }
  store.setMarks(marks);
}
async function round() {
  let meta = get(META, null);
  const first = !meta || meta.uid !== user.uid || !meta.joined, got = await cloud.pull(user.uid, first ? null : meta.cursor);
  if (first) { join(got); meta = { uid: user.uid, joined: true, cursor: null, known: {} } }
  for (const r of got) {
    const mark = store.marks()[r.id];
    if (!(mark > r.u)) { if (r.del || parse(r)) store.apply(r.id, parse(r)); store.unmark(r.id, mark) }
    meta.cursor = r.s; if (r.del) delete meta.known[r.id]; else meta.known[r.id] = 1;
  }
  set(META, meta);
  for (const [id, u] of Object.entries(store.marks())) {
    const v = store.all()[id];
    await cloud.push(user.uid, id, { v: v ? JSON.stringify(v) : '', del: !v, u });
    store.unmark(id, u); if (v) meta.known[id] = 1; else delete meta.known[id]; set(META, meta);
  }
}
function sync() {
  if (!user || !cloud) return;
  if (running) { again = true; return running }
  state = 'busy'; draw();
  const who = user.uid;
  return running = (navigator.locks ? navigator.locks.request('dough-sync', () => user?.uid === who && round()) : round())
    .then(() => { state = 'ok ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); dispatchEvent(new Event('dough-synced')) })
    .catch(e => { console.warn('Sync', e); state = navigator.onLine === false || /network|unavailable|fetch/i.test(e?.code + e?.message) ? 'offline' : /permission/i.test(e?.code) ? 'denied' : 'error' })
    .finally(() => { running = null; draw(); if (again) { again = false; sync() } });
}
const soon = () => { clearTimeout(timer); timer = setTimeout(sync, 1200) };

function draw() {
  // Until the sign-in has loaded, the page shows who was signed in last time
  const p = user === undefined ? me() : user && (me() || user), on = !!p;
  $('signin').hidden = on; $('accin').hidden = on; $('accon').hidden = $('accend').hidden = !on;
  $('accgo').disabled = $('accout').disabled = $('accdel').disabled = !cloud;
  if (!on) { $('accwipe').hidden = true; return }
  $('accname').textContent = p.name || 'Signed in'; $('accmail').textContent = p.email;
  $('accava').textContent = (p.name || p.email || '?').trim()[0].toUpperCase();
  $('accstate').textContent = state === 'busy' ? 'Syncing…' : state.startsWith('ok') ? `Synced at ${state.slice(3)}` : state === 'offline' ? 'You are offline. Changes are kept on this device and sent later.' : state === 'denied' ? 'The account does not have access right now. Your recipes are safe on this device.' : state ? 'Syncing did not work. Your recipes are safe on this device; it will try again.' : 'Connecting…';
}
const say = t => $('accmsg').textContent = t;
const why = e => /popup-closed|cancelled/.test(e?.code) ? '' : /popup-blocked/.test(e?.code) ? 'The browser blocked the sign-in window. Allow pop-ups for this page and try again.' : /unauthorized-domain/.test(e?.code) ? 'Sign-in is not switched on for this address yet.' : /network/.test(e?.code) ? 'No connection. Try again when you are online.' : 'That did not work. Please try again.';

if (config?.apiKey && store) {
  const open = () => { say(''); $('accwipe').hidden = true; draw(); load().then(draw, () => say('The sign-in could not be loaded. Check your connection.')) };
  $('acct').hidden = false; draw();
  addEventListener('dough-page', e => { if (e.detail === 'set') open() });
  if (!$('p-set').hidden) open();
  $('accgo').onclick = () => { say(''); cloud.signIn().catch(e => say(why(e))) };
  $('accout').onclick = async () => { say(''); await running; await cloud.signOut(); state = '' };
  $('accdel').onclick = () => { $('accwipe').hidden = !$('accwipe').hidden };
  $('accyes').onclick = async () => { say(''); const was = user, uid = was.uid; await running; try { user = null; await cloud.erase(uid); localStorage.removeItem(META); state = ''; know(null); draw(); say('Your account and its recipes online are deleted. The recipes on this device are still here.') } catch (e) { user = was; draw(); say(why(e)) } };
  store.onMark = () => { if (user) soon() };
  addEventListener('online', () => sync());
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (Object.keys(store.marks()).length) sync() } else sync() });
  setInterval(() => { if (!document.hidden && navigator.onLine !== false) sync() }, 60000);
  if (get(META, null)?.uid) load().catch(() => {});
}
