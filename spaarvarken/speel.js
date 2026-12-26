// De Knorrie-pagina: alles beweegt mee met het scrollen, vooruit en ook weer terug.
{
const $ = (i) => document.getElementById(i), stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
const klem = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), zacht = (x) => x * x * (3 - 2 * x), deel = (x, a, b) => klem((x - a) / (b - a));
const euro = (n) => tekst('€ ', '€') + Math.round(n).toLocaleString(tekst('nl-NL', 'en-GB'));
const kreet = (el, [nl, en]) => { const t = tekst(nl, en); if (el.textContent === t) return; el.textContent = t; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };

// Een stuk dat blijft staan: teken(p) krijgt 0 (bovenaan) tot 1 (voorbij). Het loopt iets achter je vinger aan, dat oogt soepel.
const stukken = [];
const stuk = (id, teken) => stukken.push({ el: $(id), teken, p: null });
let loopt = false;
const stap = () => {
  loopt = false;
  for (const s of stukken) {
    const r = s.el.getBoundingClientRect(), doel = klem(-r.top / (r.height - innerHeight));
    if (s.p !== null && (r.bottom < -200 || r.top > innerHeight + 200) && s.p === doel) continue;
    const nu = s.p === null || stil ? doel : s.p + (doel - s.p) * .16, klaar = Math.abs(doel - nu) < .0004;
    if (s.p === doel) continue;
    s.p = klaar ? doel : nu; s.teken(s.p); if (!klaar) loopt = true;
  }
  if (loopt) requestAnimationFrame(stap);
};
const wek = () => { if (!loopt) { loopt = true; requestAnimationFrame(stap); } };

// 1. Knorrie groeit. Per halte: bedrag, stand (zelfde grenzen als in de app), wereld en tekst.
const HALTES = [
  [3, 'low', 'light', ['Hoi, ik ben Knorrie!', 'Hi, I’m Knorrie!']],
  [20, 'ok', 'ocean', ['Mmm, muntjes!', 'Mmm, coins!']],
  [63, 'rich', 'sunset', ['Kijk, een kroon!', 'Look, a crown!']],
  [250, 'gold', 'dark', ['Ik ben van goud!', 'I’m made of gold!']],
  [1200, 'galaxy', 'galaxy', ['Tot aan de sterren!', 'To the stars!']],
];
const plak = $('groei').firstElementChild, titel = plak.querySelector('.kreet'), v = Varken($('dier'), { stand: 'low' }), N = HALTES.length - 1;
const werelden = HALTES.map(([, , naam]) => {
  const w = document.createElement('div'); w.className = 'wereld'; w.innerHTML = `<svg aria-hidden="true"><use href="#scene-${naam}"/></svg>`;
  if (!stil) w.append(lucht(naam)); $('wereld').append(w); return w;
});
const PER = 7, munten = stil ? [] : Array.from({ length: PER }, () => { const m = document.createElement('div'); m.className = 'munt'; plak.append(m); return m; });
let halte = 0, geland = 0;
stuk('groei', (p) => {
  const q = Math.min(N, p * (N + .35)), k = Math.min(N - 1, Math.floor(q)), f = q - k, W = plak.clientWidth, H = plak.clientHeight;
  // de nieuwe wereld groeit als een cirkel vanuit Knorrie
  const open = zacht(deel(f, .5, .95)), straal = open * Math.hypot(W / 2, H * .65);
  werelden.forEach((w, i) => {
    const aan = i === k + 1 ? open > 0 : i === k && open < 1;
    w.style.display = aan ? '' : 'none';
    w.style.clipPath = i === k + 1 && open < 1 ? (stil ? 'none' : `circle(${straal}px at 50% 55%)`) : '';
  });
  $('geld').textContent = euro(HALTES[k][0] + (HALTES[k + 1][0] - HALTES[k][0]) * zacht(deel(f, .12, .72)));
  const nu = f > .68 ? k + 1 : k;
  if (nu !== halte) { const hoger = nu > halte; halte = nu; v.zet(HALTES[nu][1]); if (hoger && !stil) { v.spring(); strooi(v.vak, .3, 22); } }
  kreet(titel, HALTES[nu][3]);
  plak.classList.toggle('donker', nu > 2); $('pijl').style.opacity = p > .02 ? 0 : 1;
  // de munten vallen in de gleuf
  const d = $('dier'), gy = d.offsetTop + d.offsetHeight * .17; let n = 0;
  munten.forEach((m, i) => {
    const u = deel(f, .04 + i * .065, .28 + i * .065); if (u === 1) n++;
    m.style.visibility = u > 0 && u < 1 ? 'visible' : 'hidden'; if (!(u > 0 && u < 1)) return;
    const x = W / 2 + ((i * 37 % PER) / (PER - 1) - .5) * Math.min(W * .8, 700) * (1 - u ** 1.6), b = m.offsetWidth;
    m.style.transform = `translate(${x - b / 2}px,${-b + (gy + b * .5) * u ** 1.5}px) rotateY(${u * 900}deg) scale(${1 - .55 * deel(u, .85, 1)})`;
  });
  if (n > geland) { v.rig.classList.add('is-fed'); setTimeout(() => v.rig.classList.remove('is-fed'), 600); } geland = n;
  if (!stil) d.style.transform = `rotate(${Math.sin(q * Math.PI * 4) * 4}deg) scale(${.86 + .14 * q / N})`;
});
new IntersectionObserver(([e]) => $('wereld').classList.toggle('pauze', !e.isIntersecting)).observe($('groei'));

// 2. Knorrie huppelt door de winkelstraat, van wens naar wens. Wat hij heeft, zweeft met hem mee. Aan het eind wordt het avond, met vuurwerk.
const WENS = [['Sparen voor een ijsje', 'Saving for an ice cream'], ['Dan een koptelefoon', 'Then some headphones'], ['En dan die fiets!', 'And then that bike!'], ['Gelukt!', 'Did it!']];
const wensen = [...document.querySelectorAll('.wens')], loper = Varken($('loper'), { stand: 'ok' }), straat = $('weg'), dplak = $('doel').firstElementChild, dtitel = dplak.querySelector('.kreet');
straat.insertAdjacentHTML('afterbegin', Straat().join(''));
const lagen = [...straat.querySelectorAll('.laag')], VAN = 60, TOT = 2080, LIGT = WINKEL_X.map((x) => x - 215), BREED = 190;
if (!stil) { $('lucht2').insertBefore(lucht('light'), $('nacht')); $('nacht').append(lucht('galaxy')); }
new IntersectionObserver(([e]) => { $('lucht2').classList.toggle('pauze', !e.isIntersecting); straat.classList.toggle('pauze', !e.isIntersecting); }).observe($('doel'));
let gehad = 0, feest = false;
stuk('doel', (p) => {
  const W = dplak.clientWidth, H = dplak.clientHeight, k = Math.max(Math.min(1.25, H * .68 / 520), W * 1.25 / 2400), u = deel(p, .02, .8), x = VAN + u * (TOT - VAN - BREED);
  const kijk = klem((x + BREED / 2) * k - W * (.34 + .2 * deel(u, .9, 1)), 0, 2400 * k - W) / k, avond = zacht(deel(p, .78, .9));
  straat.style.transform = `scale(${k}) translateX(${-kijk}px)`;
  lagen[0].style.transform = `translateX(${kijk * .72}px)`; lagen[1].style.transform = `translateX(${kijk * .45}px)`;
  const hop = u * 22, h = u < 1 ? Math.abs(Math.sin(hop * Math.PI)) : 0;
  $('loper').style.transform = stil ? `translateX(${x}px)` : `translate(${x}px,${-h * 44}px) rotate(${u < 1 ? Math.sin(hop * Math.PI) * 6 : 0}deg) scale(${1.05 - h * .05},${.94 + h * .08})`;
  let n = 0;
  wensen.forEach((w, i) => {
    // van de stoep in een boog naar zijn plek boven Knorrie
    const bij = (LIGT[i] - 185 - VAN) / (TOT - VAN - BREED), f = zacht(deel(u, bij, bij + .055)), golf = stil ? 0 : Math.sin(u * 40 + i * 2) * 7;
    const px = x + BREED / 2 - 52 + (i - 1) * 92, py = -BREED - 34 - (i === 1 ? 44 : 0) + golf;
    w.style.transform = `translate(${LIGT[i] + (px - LIGT[i]) * f}px,${py * f - Math.sin(f * Math.PI) * 90}px) rotate(${(i - 1) * 12 * f + Math.sin(f * Math.PI) * 200 * (stil ? 0 : 1)}deg) scale(${1 - .14 * f})`;
    if (f > .5) n = i + 1;
  });
  const klaar = p > .83 && n === 3;
  if (n > gehad && !stil) { loper.rig.classList.add('is-excited'); setTimeout(() => loper.rig.classList.remove('is-excited'), 800); strooi(wensen[n - 1], .5, 18); }
  if (n !== gehad) { gehad = n; loper.zet(['ok', 'rich', 'rich', 'gold'][n]); }
  $('nacht').style.opacity = avond; $('schemer').style.opacity = avond * .55;
  dplak.classList.toggle('donker', avond > .5); dplak.style.color = avond > .5 ? '#fff' : ''; straat.classList.toggle('avond', avond > .4);
  if (klaar !== feest) { feest = klaar; if (feest && !stil) { loper.spring(); regen(60); vuurwerk(); } }
  kreet(dtitel, WENS[n === 3 && !klaar ? 2 : n]);
});
// Vuurpijlen zolang het feest is en je ernaar kijkt
let ziet = false, pijlen = 0;
new IntersectionObserver(([e]) => { ziet = e.isIntersecting; if (ziet && feest && !stil) vuurwerk(); }).observe(dplak);
function vuurwerk() {
  clearTimeout(pijlen); if (!feest || !ziet || document.hidden) return;
  const W = dplak.clientWidth, H = dplak.clientHeight, x = W * (.12 + Math.random() * .76), y = H * (.14 + Math.random() * .26), kleur = ['#ffd34d', '#ff7eb6', '#7dd3fc', '#a7f3d0', '#c4b5fd'], a = kleur[Math.floor(Math.random() * 5)], b = kleur[Math.floor(Math.random() * 5)], R = Math.min(W, H) * (.16 + Math.random() * .12);
  const vonk = (c, stappen, opties) => { const v = document.createElement('div'); v.className = 'vonk'; v.style.cssText = `background:${c};box-shadow:0 0 8px 2px ${c}`; $('lucht2').append(v); v.animate(stappen, { fill: 'both', ...opties }).onfinish = () => v.remove(); };
  vonk('#fff6d0', [{ transform: `translate(${x + (Math.random() - .5) * 80}px,${H * .75}px) scaleY(3)`, opacity: .9 }, { transform: `translate(${x}px,${y}px) scaleY(1)`, opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.1,.7,.5,1)' });
  for (let i = 0; i < 26; i++) {
    const h = i / 26 * Math.PI * 2, r = i % 2 ? R : R * .62;
    vonk(i % 2 ? a : b, [{ transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 1 }, { transform: `translate(${x + Math.cos(h) * r}px,${y + Math.sin(h) * r}px) scale(1)`, opacity: 1, offset: .55 }, { transform: `translate(${x + Math.cos(h) * r * 1.1}px,${y + Math.sin(h) * r * 1.1 + 46}px) scale(.2)`, opacity: 0 }], { duration: 1250, delay: 500, fill: 'forwards', easing: 'cubic-bezier(.1,.7,.4,1)' });
  }
  pijlen = setTimeout(vuurwerk, 480 + Math.random() * 420);
}
document.addEventListener('visibilitychange', () => { if (feest && !stil) vuurwerk(); });

// 3. De schermen van de app schuiven een voor een naar voren en leven: geld erin, de grafiek tekent zich, de doelen lopen vol.
// In de plaatjes is alles wat beweegt weggehaald; dat staat hier in een SVG eroverheen, in de maten van het plaatje (640 bij 1385).
const BIJ = [['Geld erin, geld eruit', 'Money in, money out'], ['Zie waar het bleef', 'See where it went'], ['Spaar voor meer dingen', 'Save for more things']], kaarten = [...$('waaier').children];
const cent = (n) => tekst('€ ', '€') + n.toLocaleString(tekst('nl-NL', 'en-GB'), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const regel = (id, x, y, o = '') => `<text id="${id}" x="${x}" y="${y}" font-size="21" font-weight="500" fill="#4d6b72" ${o}></text>`, RECHTS = 'text-anchor="end"', GROEN = 'text-anchor="end" style="font-weight:700;fill:#0a6b4f;font-size:22.5px"';
const balk = (id, x, y, b, h = 16) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${h / 2}" fill="#8fa5ad" fill-opacity=".34"/><svg x="${x}" y="${y}" width="${b}" height="${h}"><rect id="${id}" height="${h}" rx="${h / 2}" fill="url(#balk)"/></svg>`;
const LIJN = [[88, 649], [140, 605], [191, 615], [243, 555], [293, 543], [345, 537], [397, 524], [449, 533], [501, 509], [551, 496]], pad = 'M' + LIJN.map((q) => q.join(' ')).join('L');
[
  `<defs><linearGradient id="geldkleur" gradientUnits="userSpaceOnUse" x1="178" x2="392" y1="0" y2="0"><stop stop-color="#0b8a62"/><stop offset=".5" stop-color="#1287ad"/><stop offset="1" stop-color="#4a6cf0"/></linearGradient><linearGradient id="balk" gradientUnits="userSpaceOnUse" x1="0" x2="480" y1="0" y2="0"><stop stop-color="#12b886"/><stop offset=".55" stop-color="#22c1ee"/><stop offset="1" stop-color="#8b7cf6"/></linearGradient></defs>
   <text id="s-geld" x="391" y="592" text-anchor="end" font-size="62" font-weight="800" letter-spacing="-2.4" fill="url(#geldkleur)"></text>
   ${regel('s-pct', 563, 663, GROEN)}${balk('s-balk', 76, 681, 488)}${regel('s-in', 76, 729)}${regel('s-nog', 564, 729, RECHTS)}
   <circle id="s-tik" cx="527" cy="1130" fill="#10b981"/>${[0, 1].map((i) => `<g id="s-munt${i}"><circle r="19" fill="#fcd34d" stroke="#d97706" stroke-width="4"/><path d="M0-8v16" stroke="#b45309" stroke-width="5" stroke-linecap="round"/></g>`).join('')}`,
  `<defs><linearGradient id="vlakje" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5cd3f5" stop-opacity=".55"/><stop offset="1" stop-color="#5cd3f5" stop-opacity="0"/></linearGradient><clipPath id="tot"><rect id="s-tot" y="460" height="230"/></clipPath></defs>
   <g clip-path="url(#tot)"><path d="${pad}V670H88Z" fill="url(#vlakje)"/></g><path id="s-lijn" d="${pad}" fill="none" stroke="#10b288" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><g id="s-punt"><circle id="s-ring" fill="#10b288" fill-opacity=".22"/><circle r="7" fill="#10b288"/></g>`,
  `${regel('s-p1', 550, 940, GROEN)}${balk('s-b1', 89, 957, 462)}${regel('s-t1', 89, 1004)}${regel('s-klaar', 551, 1004, RECHTS)}${regel('s-p2', 550, 1086, GROEN)}${balk('s-b2', 89, 1103, 462)}${regel('s-t2', 89, 1150)}`,
].forEach((s, i) => kaarten[i].insertAdjacentHTML('beforeend', `<svg viewBox="0 0 640 1385" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${s}</svg>`));
const zeg = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; }, lijn = $('s-lijn'), LANG = lijn.getTotalLength(); lijn.style.strokeDasharray = LANG;
$('s-klaar').textContent = tekst('Doel bereikt! 🎉', 'Goal reached! 🎉');
let bereikt = false;
const SCHERM = [
  (u) => { // twee keer tikken op + € 10
    let geld = 43, tik = 0;
    [0, 1].forEach((i) => {
      const a = .1 + i * .4, t = deel(u, a, a + .1), val = deel(u, a + .06, a + .22), m = $(`s-munt${i}`); geld += 10 * zacht(deel(u, a + .2, a + .32));
      if (t > 0 && t < 1) tik = t;
      m.style.display = val > 0 && val < 1 ? '' : 'none'; m.setAttribute('transform', `translate(${527 + (320 - 527) * val} ${1130 + (278 - 1130) * val - Math.sin(val * Math.PI) * 130}) scale(${Math.max(.08, Math.abs(Math.cos(val * 9)))} 1) scale(${1.5 - val * .8})`);
    });
    $('s-tik').setAttribute('r', 20 + tik * 62); $('s-tik').style.opacity = tik ? .5 * (1 - tik) : 0;
    zeg('s-geld', cent(geld)); zeg('s-pct', `${Math.round(geld / .8)}%`); $('s-balk').setAttribute('width', 488 * geld / 80); zeg('s-in', `${cent(geld)} ${tekst('gespaard', 'saved')}`); zeg('s-nog', tekst(`Nog ${cent(80 - geld)} te gaan`, `${cent(80 - geld)} to go`));
  },
  (u) => {
    const t = zacht(deel(u, .05, .85)), q = lijn.getPointAtLength(LANG * t); lijn.style.strokeDashoffset = LANG * (1 - t); $('s-tot').setAttribute('width', q.x);
    $('s-punt').setAttribute('transform', `translate(${q.x} ${q.y})`); $('s-ring').setAttribute('r', 16 + 9 * Math.abs(Math.sin(u * 14)));
  },
  (u) => {
    const a = zacht(deel(u, .05, .5)), b = zacht(deel(u, .55, .85)), ja = a === 1;
    $('s-b1').setAttribute('width', Math.max(16 * Math.min(1, a * 9), 462 * a)); zeg('s-p1', `${Math.round(a * 100)}%`); zeg('s-t1', `${cent(50 * a)} ${tekst('van', 'of')} ${cent(50)}`); $('s-klaar').style.opacity = ja ? 1 : 0;
    $('s-b2').setAttribute('width', Math.max(16 * Math.min(1, b * 9), 462 * b * 13 / 150)); zeg('s-p2', `${Math.floor(b * 1300 / 150)}%`); zeg('s-t2', `${cent(13 * b)} ${tekst('van', 'of')} ${cent(150)}`);
    if (ja !== bereikt) { bereikt = ja; if (ja && !stil) strooi(kaarten[2], .69, 22); }
  },
];
stuk('app', (p) => {
  // Elk scherm staat even vooraan en speelt dan zijn stukje; daarna schuift het volgende ervoor
  const q = p * 4.3, voor = zacht(deel(q, 1.2, 1.7)) + zacht(deel(q, 2.7, 3.2));
  SCHERM.forEach((f, i) => f(stil ? 1 : deel(q, i * 1.5 - (i ? .1 : 0), i * 1.5 + 1.15)));
  kaarten.forEach((k, j) => {
    const a = j - voor, ver = Math.abs(a);
    k.style.transform = `translate(${klem(a, -1.6, 1.6) * 78}%,${ver * 5}%) rotate(${a * 8}deg) scale(${1 - ver * .13})`;
    k.style.zIndex = 9 - Math.round(ver * 2); k.style.filter = ver > .02 ? `brightness(${1 - Math.min(ver, 1) * .2})` : '';
  });
  kreet($('app').querySelector('.kreet'), BIJ[Math.round(voor)]);
});

addEventListener('scroll', wek, { passive: true }); addEventListener('resize', () => { for (const s of stukken) s.p = null; wek(); });
stap(); if (!stil) v.zwaai();

// 4. Filmpje en beelden in de goede taal
const t = tekst('nl', 'en');
for (const i of document.querySelectorAll('[data-beeld]')) i.src = `${i.dataset.beeld}-${t}.webp`;
$('video').src = `film-${t}.mp4`; $('video').poster = `poster-${t}.webp`;
const kijker = Varken($('kijker'), { stand: 'gold' });
$('video').addEventListener('play', () => kijker.spring()); $('video').addEventListener('ended', () => regen());
}
