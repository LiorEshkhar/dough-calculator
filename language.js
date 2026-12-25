/* Languages. The app is written in English. In German this file puts the text from de.js over it: everything the app
   writes into the page passes through here before it is shown. Recipes keep the English names of the standard flours,
   steps and ingredients, so the same recipe reads right in both languages. */
{
const DE = window.DOUGH_DE || {}, asked = (() => { try { return localStorage.getItem('dough-lang') } catch {} })();
const mine = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
const lang = ['en', 'de'].includes(asked) ? asked : mine.map(l => l.slice(0, 2).toLowerCase()).find(l => l === 'de' || l === 'en') || 'en';
const german = lang === 'de', zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const swiss = german && (mine.some(l => /-(CH|LI)$/i.test(l)) || !mine.some(l => /^de-/i.test(l)) && /Zurich|Vaduz|Busingen/.test(zone));
const spell = t => swiss ? t.replace(/ß/g, 'ss').replace('Walnüsse', 'Baumnüsse') : t;
// Whole texts, and texts with changing parts ({0}; {0#} is a number, {0-} has no comma in it); the ones with more fixed words go first
const exact = new Map(), parts = [], back = new Map();
for (const [en, de] of Object.entries(DE)) {
  if (!/\{\d[#-]?\}/.test(en)) { exact.set(en, spell(de)); if (!back.has(de.toLowerCase())) { back.set(de.toLowerCase(), en); back.set(de.toLowerCase().replace(/ß/g, 'ss'), en) } continue }
  parts.push({ re: new RegExp('^' + en.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d#\}/g, '([\\d.,:]+)').replace(/\{\d-\}/g, '([^,]+?)').replace(/\{\d\}/g, '(.+?)').replace(/ /g, '[ \\u00a0]') + '$'), de: spell(de), n: en.replace(/\{\d[#-]?\}/g, x => x[2] === '#' ? '#'.repeat(9) : '').length, long: /[.!?] /.test(en) });
}
parts.sort((a, b) => b.n - a.n);
// 1,303.5 is 1’303.5 in Switzerland and 1.303,5 in Germany. Version numbers stay as they are
const numbers = t => !/\d[.,]\d/.test(t) || /\d\.\d+\.\d/.test(t) ? t : t.replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+/g, x => swiss ? x.replace(/,/g, '’') : x.replace(/[.,]/g, c => c === ',' ? '.' : ','));
const known = new Map(), missing = new Set();
function put(t) {
  if (exact.has(t)) return exact.get(t);
  if (!/[A-Za-z]{2}/.test(t)) return numbers(t);
  // Several sentences are taken one by one, unless they belong together
  const many = /[.!?] /.test(t);
  for (const { re, de, long } of parts) { if (many && !long) continue; const m = re.exec(t); if (m) return de.replace(/\{(\d)\}/g, (_, i) => tr(m[+i + 1])) }
  for (const [cut, join] of [[/(?<=[.!?]) +/, ' '], [/, /, ', '], [/: /, ': ']]) { const a = t.split(cut); if (a.length > 1 && a.every(x => x)) return a.map(tr).join(join) }
  const m = /^(\D+?) (\d.*)$/.exec(t); if (m) return tr(m[1]) + ' ' + tr(m[2]);
  if (!/^(g|h|min|×|[A-Z]?[a-z]{1,3}\.|[\d\s.,:×%°C–→~]|and|und)+$/.test(t)) missing.add(t);
  return numbers(t);
}
function tr(t) {
  if (!german || !t) return t;
  let r = known.get(t); if (r !== undefined) return r;
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(t); r = m[2] ? m[1] + put(m[2]) + m[3] : t;
  if (known.size > 4000) known.clear(); known.set(t, r); return r;
}
if (german) {
  document.documentElement.lang = swiss ? 'de-CH' : 'de';
  const last = new WeakMap(), ATTR = ['placeholder', 'aria-label', 'title'];
  const text = n => { const v = n.nodeValue; if (last.get(n) === v || n.parentElement?.closest('[data-own]') || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(n.parentNode?.nodeName)) return; const t = n.parentNode?.dataset?.de || tr(v); last.set(n, t); if (t !== v) n.nodeValue = t };
  const attr = (e, a) => { const v = e.getAttribute(a); if (!v) return; let l = last.get(e); if (!l) last.set(e, l = {}); if (l[a] === v) return; l[a] = tr(v); if (l[a] !== v) e.setAttribute(a, l[a]) };
  const all = root => {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1) return;
    for (const a of ATTR) attr(root, a);
    const w = document.createTreeWalker(root, 5); let n; while (n = w.nextNode()) n.nodeType === 3 ? text(n) : ATTR.forEach(a => attr(n, a));
  };
  all(document.body);
  // Runs before the next picture is drawn, so nobody sees the English text
  new MutationObserver(L => { for (const m of L) m.type === 'childList' ? m.addedNodes.forEach(all) : m.type === 'characterData' ? text(m.target) : attr(m.target, m.attributeName) })
    .observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
}
window.doughLang = {
  lang, asked: asked || '', locale: swiss ? 'de-CH' : german ? 'de-DE' : 'en-GB', missing, tr,
  // For fields: the German name of a standard thing, and back again. Everything else stays as it was typed
  word: t => german && exact.get(t) || t,
  plain: t => german && back.get(t.trim().toLowerCase()) || t,
  spell,
  // For the search, which finds both languages
  other: t => DE[t] || '',
  set(l) { try { l ? localStorage.setItem('dough-lang', l) : localStorage.removeItem('dough-lang') } catch {} location.reload() },
};
}
