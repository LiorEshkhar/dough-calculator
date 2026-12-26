/* Languages. The app is written in English. In another language the text from de.js, es.js, fr.js or it.js is put over it:
   everything the app writes into the page passes through here before it is shown. Recipes keep the English names of the
   standard flours, steps and ingredients, so the same recipe reads right in every language. */
{
const ALL = ['en', 'de', 'es', 'fr', 'it'], asked = (() => { try { return localStorage.getItem('dough-lang') } catch {} })();
const mine = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'], short = l => l.slice(0, 2).toLowerCase();
const lang = ALL.includes(asked) ? asked : mine.map(short).find(l => ALL.includes(l)) || 'en', zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const alps = /Zurich|Vaduz|Busingen/.test(zone), own = mine.find(l => short(l) === lang && /-[A-Z]{2}$/i.test(l));
// The country decides how numbers look: 1’303.5 in Zurich and Lugano, 1.303,5 in Berlin and Rome, 1 303,5 in Paris
const locale = lang === 'en' ? 'en-GB' : lang === 'de' && (mine.some(l => /-(CH|LI)$/i.test(l)) || !own && alps) ? 'de-CH' : own || (alps && lang !== 'es' ? lang + '-CH' : { de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT' }[lang]);
const spell = t => locale === 'de-CH' || locale === 'de-LI' ? t.replace(/ß/g, 'ss').replace('Walnüsse', 'Baumnüsse') : t;
// Whole texts, and texts with changing parts ({0}; {0#} is a number, {0-} has no comma in it); the ones with more fixed words go first
const exact = new Map(), parts = [], back = new Map(), files = {}, known = new Map(), missing = new Set();
// Version numbers stay as they are
const numbers = t => lang === 'en' || !/\d[.,]\d/.test(t) || /\d\.\d+\.\d/.test(t) ? t : t.replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+/g, x => { const d = (x.split('.')[1] || '').length; return (+x.replace(/,/g, '')).toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d }) });
function put(t) {
  if (exact.has(t)) return exact.get(t);
  // Where the app keeps a number and its unit on one line, so does the translation
  const loose = t.replace(/\u00a0/g, ' '); if (loose !== t && exact.has(loose)) return exact.get(loose).replace(/(\d) (?=(?:°C|%|g|cm)(?!\w))/g, '$1\u00a0');
  if (!/[A-Za-z]{2}/.test(t)) return numbers(t);
  // Several sentences are taken one by one, unless they belong together
  const many = /[.!?] /.test(t);
  for (const { re, to, long } of parts) { if (many && !long) continue; const m = re.exec(t); if (m) return to.replace(/\{(\d)\}/g, (_, i) => tr(m[+i + 1])) }
  for (const [cut, join] of [[/(?<=[.!?]) +/, ' '], [/, /, ', '], [/: /, ': ']]) { const a = t.split(cut); if (a.length > 1 && a.every(x => x)) return a.map(tr).join(join) }
  const m = /^(\D+?) (\d.*)$/.exec(t); if (m) return tr(m[1]) + ' ' + tr(m[2]);
  if (!/^(g|cm|h|min|×|[A-Z]?[a-z]{1,3}\.|[\d\s.,:×%°C–→~]|and)+$/.test(t)) missing.add(t);
  return numbers(t);
}
function tr(t) {
  if (lang === 'en' || !t || !exact.size) return t;
  let r = known.get(t); if (r !== undefined) return r;
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(t); r = m[2] ? m[1] + put(m[2]) + m[3] : t;
  if (known.size > 4000) known.clear(); known.set(t, r); return r;
}
function start({ words, hello }) {
  for (const [en, x] of Object.entries(words)) {
    const to = spell(x);
    if (!/\{\d[#-]?\}/.test(en)) { exact.set(en, to); for (const k of [x, to]) if (!back.has(k.toLowerCase()) && !en.includes(':')) back.set(k.toLowerCase(), en); continue }
    parts.push({ re: new RegExp('^' + en.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d#\}/g, '([\\d.,:]+)').replace(/\{\d-\}/g, '([^,]+?)').replace(/\{\d\}/g, '(.+?)').replace(/ /g, '[ \\u00a0]') + '$'), to, n: en.replace(/\{\d[#-]?\}/g, x => x[2] === '#' ? '#'.repeat(9) : '').length, long: /[.!?] /.test(en) });
  }
  parts.sort((a, b) => b.n - a.n);
  window.DOUGH_HELLO = hello;
  document.documentElement.lang = locale;
  const last = new WeakMap(), ATTR = ['placeholder', 'aria-label', 'title'];
  const text = n => { const v = n.nodeValue; if (last.get(n) === v || n.parentElement?.closest('[data-own]') || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(n.parentNode?.nodeName)) return; const s = n.parentNode?.dataset?.short, t = s && exact.get('short:' + s) || tr(v); last.set(n, t); if (t !== v) n.nodeValue = t };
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
// Every language file hands its words in here
window.doughWords = (l, file) => { files[l] = file; if (l === lang) start(file) };
window.doughLang = {
  lang, asked: ALL.includes(asked) ? asked : '', locale, missing, tr,
  // For fields: the name of a standard thing in this language, and back again. Everything else stays as it was typed
  word: t => exact.get(t) || t,
  plain: t => back.get(t.trim().toLowerCase()) || t,
  spell,
  // For the search, which finds the words of every language
  other: t => Object.values(files).map(f => f.words[t] || '').join(' '),
  set(l) { try { l ? localStorage.setItem('dough-lang', l) : localStorage.removeItem('dough-lang') } catch {} location.reload() },
};
// The language in use comes first and at once; the others only serve the search and can wait
if (lang !== 'en') document.write(`<script src="${lang}.js"><\/script>`);
addEventListener('load', () => (window.requestIdleCallback || setTimeout)(() => ALL.filter(l => l !== 'en' && !files[l]).forEach(l => { const s = document.createElement('script'); s.src = l + '.js'; document.head.append(s) })));
}
