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

// 2. Knorrie huppelt van wens naar wens
const WENS = [['Sparen voor een ijsje', 'Saving for an ice cream'], ['Dan een koptelefoon', 'Then some headphones'], ['En dan die fiets!', 'And then that bike!'], ['Gelukt!', 'Did it!']];
const wensen = [...document.querySelectorAll('.wens')], PLEK = [.33, .6, .87], loper = Varken($('loper'), { stand: 'ok' });
wensen.forEach((w, i) => { w.style.left = `${PLEK[i] * 100}%`; });
let gehad = 0;
stuk('doel', (p) => {
  const u = deel(p, .04, .88), B = $('weg').clientWidth, b = $('loper').offsetWidth, x = u * Math.min(B * PLEK[2] - b * .5, B - b), hop = u * 12, h = Math.abs(Math.sin(hop * Math.PI));
  $('loper').style.transform = stil ? `translateX(${x}px)` : `translate(${x}px,${-h * 46}px) rotate(${Math.sin(hop * Math.PI) * 6}deg) scale(${1.05 - h * .05},${.94 + h * .08})`;
  let n = 0; wensen.forEach((w, i) => { const ja = x + b * .62 >= B * PLEK[i]; w.classList.toggle('klaar', ja); if (ja) n = i + 1; });
  if (n > gehad && !stil) strooi(wensen[n - 1], .4, 16);
  if (n !== gehad) { gehad = n; loper.zet(['ok', 'rich', 'rich', 'gold'][n]); }
  kreet($('doel').querySelector('.kreet'), WENS[n]);
});

// 3. De schermen van de app schuiven een voor een naar voren
const BIJ = [['Geld erin, geld eruit', 'Money in, money out'], ['Zie waar het bleef', 'See where it went'], ['Spaar voor meer dingen', 'Save for more things']], kaarten = [...$('waaier').children];
stuk('app', (p) => {
  const q = p * 2.5 - .25, i = Math.floor(q), voor = klem(i + zacht(deel(q - i, .25, .75)), 0, 2);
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
