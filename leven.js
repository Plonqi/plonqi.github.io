// Beweging voor alle pagina's van de site. Uitleg staat in README.md.
{
const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
const maak = (klas, html = '') => { const e = document.createElement('div'); e.className = klas; e.innerHTML = html; return e; };
const rnd = (a, b) => a + Math.random() * (b - a);

// Munten, hartjes en sterren spatten uit een element. hoog is waar: 0 is de bovenkant, 1 de onderkant.
const VORM = [
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#fcd34d" stroke="#d97706" stroke-width="1.6"/></svg>',
  '<svg viewBox="0 0 16 16"><path d="M8 14S1.5 10 1.5 5.500A3.3 3.3 0 0 1 8 4a3.3 3.3 0 0 1 6.5 1.5C14.500 10 8 14 8 14Z" fill="#ff5c93"/></svg>',
  '<svg viewBox="0 0 16 16"><path d="m8 1 2 4.6 5 .5-3.800 3.3 1.100 4.9L8 11.700l-4.300 2.6 1.100-4.9L1 6.100l5-.5Z" fill="#7dd3fc"/></svg>',
];
window.strooi = (el, hoog = .5, aantal = 14) => {
  if (stil) return;
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * hoog;
  for (let i = 0; i < aantal; i++) {
    const d = maak('deeltje', VORM[i % VORM.length]), a = rnd(-Math.PI, 0), v = rnd(70, 190), dx = Math.cos(a) * v, dy = Math.sin(a) * v;
    document.body.append(d);
    d.animate([
      { transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 1 },
      { transform: `translate(${x + dx * .8}px,${y + dy}px) scale(1.2) rotate(${rnd(-200, 200)}deg)`, opacity: 1, offset: .45, easing: 'ease-in' },
      { transform: `translate(${x + dx * 1.25}px,${y + dy + 210}px) scale(.8) rotate(${rnd(-500, 500)}deg)`, opacity: 0 },
    ], { duration: rnd(900, 1400), easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => d.remove();
  }
};

// Speelt een reeks plaatjes af op <canvas data-reeks="map" data-aantal="22">: heen, even wachten, terug.
const reeks = (c) => {
  const n = +c.dataset.aantal, b = [], g = c.getContext('2d');
  let bezig = false, zien = false, t0 = 0;
  const teken = (i) => { const p = b[i]; if (!p?.complete || !p.naturalWidth) return; if (c.width !== p.naturalWidth) { c.width = p.naturalWidth; c.height = p.naturalHeight; } g.clearRect(0, 0, c.width, c.height); g.drawImage(p, 0, 0); };
  const RUST = 1500, DUUR = n * 62, ROND = 2 * (RUST + DUUR);
  let vorig = -1;
  const tik = (t) => {
    if (!zien) { bezig = false; return; }
    t0 ||= t; const u = (t - t0) % ROND;
    const i = u < RUST ? 0 : u < RUST + DUUR ? Math.floor((u - RUST) / DUUR * n) : u < 2 * RUST + DUUR ? n - 1 : n - 1 - Math.floor((u - 2 * RUST - DUUR) / DUUR * n);
    if (i !== vorig) teken(vorig = Math.max(0, Math.min(n - 1, i)));
    requestAnimationFrame(tik);
  };
  const laad = () => Promise.all(Array.from({ length: n }, (_, i) => { const p = b[i] = new Image(); p.src = `${c.dataset.reeks}/${String(i).padStart(2, '0')}.webp`; return p.decode().catch(() => {}); }));
  let geladen = false;
  new IntersectionObserver(([e]) => {
    zien = e.isIntersecting && !stil; if (!e.isIntersecting || stil) return;
    if (!geladen) { geladen = true; laad().then(() => { c.parentElement.classList.add('speelt'); geladen = 'ja'; t0 = 0; if (zien && !bezig) { bezig = true; requestAnimationFrame(tik); } }); }
    else if (geladen === 'ja' && !bezig) { bezig = true; requestAnimationFrame(tik); }
  }, { rootMargin: '120px' }).observe(c);
};

// Wat er in de lucht (of het water) beweegt, per wereld.
const herhaal = (n, f) => Array.from({ length: n }, f).join('');
const sterren = (n, tot) => herhaal(n, () => `<div class="ster" style="left:${rnd(2, 98)}%;top:${rnd(2, tot)}%;--g:${rnd(2, 4)}px;animation-delay:${rnd(-3, 0)}s"></div>`);
const vuur = (n) => herhaal(n, () => `<div class="vuur" style="left:${rnd(5, 92)}%;top:${rnd(55, 92)}%;animation-delay:${rnd(-9, 0)}s,${rnd(-3, 0)}s"></div>`);
const munten = (n) => herhaal(n, () => `<div class="val" style="left:${rnd(2, 96)}%;--g:${rnd(12, 26)}px;animation-duration:${rnd(4, 9)}s;animation-delay:${rnd(-9, 0)}s"></div>`);
const WERELD = {
  light: () => [[8, .8, 46, -6], [26, .55, 64, -40], [15, 1, 54, -28]].map(([y, s, d, w]) => `<div class="wolk" style="top:${y}%;scale:${s};animation-duration:${d}s;animation-delay:${w}s"></div>`).join('')
    + '<div class="vlinder" style="left:12%;top:60%"></div><div class="vlinder" style="left:58%;top:46%;--k:#ffb84d;animation-duration:19s;animation-delay:-7s"></div><div class="vlinder" style="left:34%;top:74%;--k:#8b7bff;animation-duration:17s;animation-delay:-11s;scale:.7"></div>' + munten(9),
  dark: () => munten(8) + sterren(26, 48) + vuur(8) + '<div class="komeet"></div>',
  ocean: () => herhaal(20, () => `<div class="bel" style="left:${rnd(2, 97)}%;--g:${rnd(6, 26)}px;animation-duration:${rnd(5, 12)}s;animation-delay:${rnd(-12, 0)}s"></div>`),
  sunset: () => herhaal(5, (_, i) => `<div class="meeuw" style="top:${rnd(6, 34)}%;scale:${rnd(.5, 1.1)};animation-duration:${rnd(16, 28)}s;animation-delay:${-i * 5}s"></div>`) + vuur(6),
  galaxy: () => sterren(46, 80) + '<div class="komeet"></div><div class="komeet" style="top:34%;animation-delay:-4s"></div>',
};
// Een bui van munten over het hele scherm.
window.regen = (n = 44) => {
  if (stil) return;
  const r = maak('regen'); document.body.append(r);
  for (let i = 0; i < n; i++) {
    const m = maak('val'); m.style.cssText = `left:${rnd(0, 97)}%;--g:${rnd(18, 42)}px;animation:none`; r.append(m);
    m.animate([{ transform: 'none' }, { transform: `translateY(${innerHeight + 90}px) rotateY(${rnd(500, 1400)}deg) rotate(${rnd(-160, 160)}deg)` }], { duration: rnd(700, 1500), delay: rnd(0, 700), easing: 'cubic-bezier(.45,0,.9,.7)', fill: 'both' });
  }
  setTimeout(() => r.remove(), 2400);
};
window.lucht = (naam) => maak('lucht', WERELD[naam]());
const luchtBij = (vak) => {
  const l = maak('lucht', `<div class="dag">${WERELD.light()}</div><div class="nacht">${WERELD.dark()}</div>`); vak.after(l);
  new IntersectionObserver(([e]) => l.classList.toggle('pauze', !e.isIntersecting)).observe(l);
};

// Kom je van een andere pagina, dan vliegt de held al mee en hoeft hij niet nog eens binnen te vallen.
addEventListener('pagereveal', (e) => { if (e.viewTransition) document.documentElement.classList.add('komt'); });

const start = () => {
  document.querySelectorAll('canvas[data-reeks]').forEach(reeks);
  if (stil) return;
  document.querySelectorAll('[data-lucht]').forEach(luchtBij);
  document.body.append(maak('rol'));

  // Titels komen woord voor woord binnen
  for (const t of document.querySelectorAll('main h1, main h2, .held h1')) {
    if (t.children.length) continue;
    const zin = t.textContent.trim(); t.textContent = '';
    zin.split(/\s+/).forEach((w, i) => { const s = document.createElement('span'); s.className = 'woord'; s.textContent = w; if (i) t.append(' '); t.append(s); });
  }
  // Alles komt in beeld als je erlangs scrolt
  const EXTRA = 'section .in > *, section .in > * > *, .feit > li, .stap > li, .drie > li, .rang > li, dl > div, figure, .duo .t > *, .intro > *, .duo .lijst > li, .duo > div > .kop, .duo > div > p, .duo > div > .rij, .held .gr > div:first-child > *, .kop > *';
  const DOE = [
    [{ opacity: 0, transform: 'translateY(46px) scale(.96)' }, { opacity: 1, transform: 'none' }],
    [{ opacity: 0, transform: 'translateX(-50px)' }, { opacity: 1, transform: 'none' }],
    [{ opacity: 0, transform: 'translateX(50px)' }, { opacity: 1, transform: 'none' }],
    [{ opacity: 0, transform: 'scale(.7) rotate(-4deg)' }, { opacity: 1, transform: 'none' }],
  ];
  const alle = [...document.querySelectorAll(EXTRA)].filter((e) => !e.matches('.gr, .twee, .stap, .feit, .drie, .rang, dl, .in, .schuif, #podium, #paneel, #vlak, .scroll, .paar, .start, script') && !e.closest('[data-rustig]') && ![...e.querySelectorAll(EXTRA)].some((k) => k !== e && !k.matches('.kop > *')));
  const stoet = new Map();
  const io = new IntersectionObserver((lijst) => {
    let n = 0;
    for (const e of lijst.filter((x) => x.isIntersecting)) {
      const el = e.target, wacht = Math.min(n++, 7) * 75; io.unobserve(el); el.classList.remove('wacht');
      if (el.matches('h1, h2') && el.querySelector('.woord')) {
        [...el.querySelectorAll('.woord')].forEach((w, i) => w.animate([{ opacity: 0, transform: 'translateY(.8em) rotate(9deg)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: wacht + i * 55, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'backwards' }));
      } else {
        const s = el.matches('li, figure, .btn, .tel') ? 3 : el.matches('div, dl > div') ? 1 + (stoet.size % 2) : 0; stoet.set(el, 1);
        const eind = getComputedStyle(el).transform;
        el.animate([DOE[s][0], { opacity: 1, transform: eind }], { duration: 720, delay: wacht, easing: 'cubic-bezier(.2,1.25,.4,1)', fill: 'backwards' });
      }
    }
  }, { threshold: .12 });
  for (const e of alle) { e.classList.add('wacht'); io.observe(e); }

  // Knorrie wandelt onderaan elke pagina
  const voet = document.querySelector('footer');
  if (voet && window.Varken) {
    const w = maak('wandel', '<div><div><div></div></div></div>'); w.setAttribute('aria-hidden', 'true'); voet.before(w);
    const v = Varken(w.querySelector('div > div > div'), { stand: 'rich' }); v.vak.dataset.eet = 'nee';
    new IntersectionObserver(([e]) => w.classList.toggle('pauze', !e.isIntersecting)).observe(w);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.btn'); if (!b) return;
    strooi(b, .5, 10);
    // <a data-reis>: eerst springt alles even, dan pas naar de andere pagina
    if (b.dataset.reis === undefined || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault(); document.dispatchEvent(new CustomEvent('reis', { detail: b.dataset.reis }));
    setTimeout(() => { location.href = b.href; }, 750);
  });
};
document.addEventListener('DOMContentLoaded', start); // na taal.js, dus zet dat script erboven
}
