// Nederlands en Engels voor alle pagina's van de site, vanzelf gekozen. Uitleg staat in README.md.
{
// De taal van de browser telt: Nederlands, en anders Engels. Een link met ?taal=nl of ?taal=en gaat voor.
const link = new URLSearchParams(location.search).get('taal');
const taal = link === 'nl' || link === 'en' ? link : /^nl\b/i.test(navigator.language || 'nl') ? 'nl' : 'en';
document.documentElement.lang = taal;

// Een iPhone of iPad (die laatste doet zich voor als Mac) krijgt de klasse 'ios'. menu.css toont dan alleen-ios en verbergt geen-ios.
if (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1))
  document.documentElement.classList.add('ios');

// Voor teksten die een script maakt: tekst('Hallo', 'Hello').
window.tekst = (nl, en) => (taal === 'en' ? en : nl);

// Het Nederlands staat in de pagina zelf; voor Engels komt data-en ervoor in de plaats.
const pasToe = () => {
  if (taal === 'en') {
    document.querySelectorAll('[data-en]').forEach((el) => { el.textContent = el.dataset.en; });
    for (const a of ['alt', 'aria-label', 'content', 'href', 'title'])
      document.querySelectorAll(`[data-en-${a}]`).forEach((el) => el.setAttribute(a, el.getAttribute(`data-en-${a}`)));
  }
  document.dispatchEvent(new CustomEvent('taal', { detail: taal }));
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasToe); else pasToe();
}
