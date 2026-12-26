// Nederlands en Engels voor alle pagina's van de site. Uitleg staat in README.md.
{
const SLEUTEL = 'plonqi-taal';
const geldig = (t) => t === 'nl' || t === 'en';
const bewaard = () => { try { return localStorage.getItem(SLEUTEL); } catch { return null; } };
const kies = () => {
  const link = new URLSearchParams(location.search).get('taal');
  if (geldig(link)) return link;
  const eerder = bewaard();
  if (geldig(eerder)) return eerder;
  return /^nl\b/i.test(navigator.language || 'nl') ? 'nl' : 'en';
};
let nu = kies();
const ATTRIBUTEN = ['alt', 'aria-label', 'content', 'href', 'title'];
const origineel = new WeakMap();

// Zet één element om. Het Nederlands staat in de pagina zelf en wordt hier onthouden.
const zet = (el) => {
  if (!origineel.has(el)) origineel.set(el, { tekst: el.textContent, attr: Object.fromEntries(ATTRIBUTEN.map((a) => [a, el.getAttribute(a)])) });
  const nl = origineel.get(el);
  if (el.dataset.en !== undefined) el.textContent = nu === 'en' ? el.dataset.en : nl.tekst;
  for (const a of ATTRIBUTEN) {
    const en = el.getAttribute(`data-en-${a}`);
    if (en !== null) el.setAttribute(a, nu === 'en' ? en : nl.attr[a]);
  }
};
const pasToe = () => {
  document.documentElement.lang = nu;
  document.querySelectorAll(['[data-en]', ...ATTRIBUTEN.map((a) => `[data-en-${a}]`)].join()).forEach(zet);
  document.querySelectorAll('[data-taalknop]').forEach((k) => {
    k.textContent = nu === 'en' ? 'Nederlands' : 'English';
    k.lang = nu === 'en' ? 'nl' : 'en';
    k.hidden = false;
  });
  document.dispatchEvent(new CustomEvent('taal', { detail: nu }));
};

// Voor teksten die een script maakt: tekst('Hallo', 'Hello').
window.tekst = (nl, en) => (nu === 'en' ? en : nl);

document.documentElement.lang = nu;
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-taalknop]')) return;
  nu = nu === 'en' ? 'nl' : 'en';
  try { localStorage.setItem(SLEUTEL, nu); } catch {}
  const u = new URL(location.href);
  if (u.searchParams.has('taal')) { u.searchParams.delete('taal'); history.replaceState(null, '', u); }
  pasToe();
});
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasToe); else pasToe();
}
