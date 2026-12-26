// Alles waar je op de Knorrie-pagina mee kunt spelen.
{
const $ = (i) => document.getElementById(i), stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kiesUit = (l) => l[Math.floor(Math.random() * l.length)];
const euro = (n) => tekst('€ ', '€') + Math.round(n).toLocaleString(tekst('nl-NL', 'en-GB'));

// 1. Het speelveld: munten naar Knorrie slepen of erop tikken
const v = Varken($('dier'), { stand: 'low' });
// Dezelfde grenzen als in de app
const stand = (b) => (b <= 0 ? 'broke' : b < 5 ? 'low' : b < 50 ? 'ok' : b < 100 ? 'rich' : b < 1000 ? 'gold' : 'galaxy');
const ZIN = {
  broke: [['Mijn buik is leeg...', 'My tummy is empty...'], ['Heb je een muntje?', 'Got a coin for me?']],
  low: [['Ik lust er nog wel een!', 'I could eat another one!'], ['Sleep een munt naar me toe!', 'Drag a coin to me!']],
  ok: [['Mmm, lekker!', 'Mmm, tasty!'], ['Knor knor!', 'Oink oink!'], ['Nog eentje?', 'One more?']],
  rich: [['Kijk, een kroon!', 'Look, a crown!'], ['Ik voel me rijk!', 'I feel rich!']],
  gold: [['Ik ben van goud!', 'I’m made of gold!'], ['Glim ik een beetje?', 'Am I shiny?']],
  galaxy: [['Ik ben een sterrenstelsel!', 'I’m a galaxy!'], ['Wauw, tot aan de maan!', 'Wow, to the moon!']],
};
let b = 3, laat = 3, loop = 0, aangeraakt = false;
const zeg = (nl, en) => { const z = $('zeg'); z.textContent = tekst(nl, en); z.classList.remove('pop'); void z.offsetWidth; z.classList.add('pop'); };
const tel = () => {
  cancelAnimationFrame(loop); if (stil) { laat = b; $('saldo').textContent = euro(b); return; }
  const van = laat, t0 = performance.now(), g = $('geld'); g.classList.remove('tik'); void g.offsetWidth; g.classList.add('tik');
  const stap = (t) => { const u = Math.min(1, Math.max(0, (t - t0) / 700)); laat = van + (b - van) * (1 - (1 - u) ** 3); $('saldo').textContent = euro(laat); if (u < 1) loop = requestAnimationFrame(stap); };
  loop = requestAnimationFrame(stap);
};
const hap = (c) => {
  const was = stand(b); b = Math.min(b + c, 99999); const nu = stand(b);
  v.rig.classList.add('is-fed'); setTimeout(() => v.rig.classList.remove('is-fed'), 600); tel();
  if (nu !== was) {
    v.zet(nu); setTimeout(() => { v.spring(); strooi(v.vak, .3, 24); if (nu === 'gold' || nu === 'galaxy') regen(nu === 'galaxy' ? 90 : 44); }, 250);
    if (nu === 'galaxy') wereld('galaxy');
    zeg(...ZIN[nu][0]);
  } else { v.eet(c === 1 ? 1 : c === 5 ? 2 : 4); zeg(...kiesUit(ZIN[nu])); }
};
// De munt die je pakt vliegt naar de gleuf; er ligt meteen weer een nieuwe klaar.
const vlieg = (k, dx, dy) => {
  const a = k.getBoundingClientRect(), d = $('dier').getBoundingClientRect(), c = +k.dataset.c;
  k.style.translate = '';
  if (stil) { hap(c); return; }
  const kop = k.cloneNode(true); kop.classList.add('vast'); kop.setAttribute('aria-hidden', 'true'); kop.tabIndex = -1;
  kop.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;margin:0;scale:1;animation:none`; $('la').append(kop);
  const x = d.left + d.width / 2 - a.left - a.width / 2, y = d.top + d.height * .25 - a.top - a.height / 2;
  kop.animate([{ transform: 'none' }, { transform: `translate(${x * .7}px,${y - 90}px) rotateY(360deg)`, offset: .55, easing: 'ease-in' }, { transform: `translate(${x}px,${y}px) rotateY(720deg) scale(.3)` }], { duration: dy < -60 ? 380 : 620, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' }).onfinish = () => { kop.remove(); hap(c); };
  k.animate([{ transform: 'translateY(90px) scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.3,1.7,.5,1)' });
};
for (const k of $('la').querySelectorAll('button')) {
  let s = null;
  k.addEventListener('pointerdown', (e) => { aangeraakt = true; s = { x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; k.setPointerCapture(e.pointerId); k.classList.add('vast'); v.schrik(); });
  k.addEventListener('pointermove', (e) => { if (!s) return; s.dx = e.clientX - s.x; s.dy = e.clientY - s.y; k.style.translate = `${s.dx}px ${s.dy}px`; });
  const los = (weg) => {
    if (!s) return; const { dx, dy } = s, d = $('dier').getBoundingClientRect(), a = k.getBoundingClientRect(), mx = a.left + a.width / 2, my = a.top + a.height / 2; s = null; k.classList.remove('vast');
    const raak = mx > d.left - 40 && mx < d.right + 40 && my > d.top - 60 && my < d.bottom + 30;
    if (!weg && (raak || Math.hypot(dx, dy) < 9)) { vlieg(k, dx, dy); return; }
    k.style.translate = ''; if (!stil) k.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 520, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    if (!weg) zeg('Hé, hier is mijn mond!', 'Hey, my mouth is over here!');
  };
  k.addEventListener('pointerup', () => los(false)); k.addEventListener('pointercancel', () => los(true));
  k.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aangeraakt = true; vlieg(k, 0, 0); } });
}
$('leeg').addEventListener('click', () => { aangeraakt = true; if (!b) { v.wiebel(); return; } strooi(v.vak, .3, 30); b = 0; v.zet('broke'); v.schrik(); tel(); zeg(...ZIN.broke[0]); });
$('dier').addEventListener('pointerdown', () => zeg(...kiesUit([['Hihi, dat kietelt!', 'Hee hee, that tickles!'], ['Knor!', 'Oink!'], ...ZIN[stand(b)]])));

// 2. Werelden: een nieuwe rolt als een cirkel over de oude heen
const WERELDEN = { light: ['Weide', 'Meadow', '#7fd3ff,#8fe3b0'], dark: ['Maannacht', 'Moonlit night', '#2a2f7a,#f7ebc6'], ocean: ['Onder water', 'Under water', '#27c3cf,#f6d9a0'], sunset: ['Zonsondergang', 'Sunset', '#ff8f7a,#ffd27a'], galaxy: ['Heelal', 'Space', '#1c0859,#b45cff'] };
let nu = '';
const wereld = (naam, bij) => {
  if (naam === nu) return; nu = naam;
  const w = document.createElement('div'); w.className = 'wereld';
  w.innerHTML = `<svg aria-hidden="true"><use href="#scene-${naam}"/></svg>`; if (!stil) w.append(lucht(naam));
  const vak = $('wereld'), oud = [...vak.children]; vak.append(w);
  $('speel').classList.toggle('donker', naam === 'dark' || naam === 'galaxy');
  for (const k of $('kies').children) k.setAttribute('aria-pressed', k.dataset.w === naam);
  const weg = () => oud.forEach((o) => o.remove());
  if (!oud.length || stil) { weg(); return; }
  const r = vak.getBoundingClientRect(), p = bij?.getBoundingClientRect(), x = p ? p.left + 22 - r.left : r.width / 2, y = p ? p.top + 22 - r.top : r.height / 2;
  w.animate([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(r.width, r.height)}px at ${x}px ${y}px)` }], { duration: 950, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = weg;
};
$('kies').innerHTML = Object.entries(WERELDEN).map(([w, [nl, en, k]]) => `<button data-w="${w}" aria-label="${tekst(nl, en)}" title="${tekst(nl, en)}" style="--k:linear-gradient(${k})"></button>`).join('');
$('kies').addEventListener('click', (e) => { const k = e.target.closest('button'); if (!k) return; aangeraakt = true; wereld(k.dataset.w, k); v.spring(); });
wereld(getComputedStyle(document.documentElement).colorScheme === 'dark' || (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
new IntersectionObserver(([e]) => $('wereld').classList.toggle('pauze', !e.isIntersecting)).observe($('speel'));
zeg('Sleep een munt naar me toe!', 'Drag a coin to me!');
if (!stil) { v.zwaai(); setTimeout(() => { if (!aangeraakt && scrollY < 200) vlieg($('la').children[1], 0, 0); }, 3200); }

// 3. Sparen: kies iets en Knorrie loopt ernaartoe
const WENS = [4, 80, 250], loper = Varken($('loper'), { stand: 'ok' });
let w = 1, gang = null;
const ga = () => {
  const per = +$('week').value, n = Math.ceil(WENS[w] / per);
  $('pw').textContent = tekst(`${euro(per)} per week, voor ${euro(WENS[w])}`, `${euro(per)} a week, to reach ${euro(WENS[w])}`);
  $('duur').textContent = n === 1 ? tekst('Al na 1 week!', 'In just 1 week!') : tekst(`Over ${n} weken`, `In ${n} weeks`);
  const ver = $('weg').clientWidth - $('loper').offsetWidth - $('prijs').offsetWidth * .8, hops = Math.max(2, Math.min(9, Math.round(n / 3) + 1));
  gang?.cancel(); if (stil) { $('loper').style.transform = `translateX(${ver}px)`; return; }
  const f = []; for (let i = 0; i <= hops; i++) { f.push({ transform: `translate(${ver * i / hops}px,0) scale(1.06,.92)` }); if (i < hops) f.push({ transform: `translate(${ver * (i + .5) / hops}px,-46px) rotate(${i % 2 ? 6 : -6}deg)` }); }
  gang = $('loper').animate(f, { duration: 260 * hops + 500, fill: 'forwards' });
  gang.onfinish = () => { loper.spring(); strooi($('prijs'), .4, 18); $('prijs').animate([{ transform: 'none' }, { transform: 'scale(1.35) rotate(12deg)' }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.3,1.7,.5,1)' }); };
};
const wens = (i) => { w = i; for (const k of $('wens').children) k.setAttribute('aria-pressed', +k.dataset.w === i); $('prijs').innerHTML = $('wens').children[i].innerHTML; $('week').max = i ? 25 : 4; if (!i) $('week').value = 1; else if (+$('week').value < 5) $('week').value = 5; ga(); };
$('wens').addEventListener('click', (e) => { const k = e.target.closest('button'); if (k) wens(+k.dataset.w); });
$('week').addEventListener('input', ga);
wens(1); gang?.cancel();
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); ga(); } }, { threshold: .6 }).observe($('weg'));

// 4. Schermen van de app
const BIJ = [['Tik geld erin of eruit', 'Tap money in or out'], ['Zie waar het bleef', 'See where it went'], ['Spaar voor meer dingen tegelijk', 'Save for several things at once']];
const kaarten = [...$('waaier').children];
let voor = 0, wissel = 0;
const draai = (i) => { voor = i; kaarten.forEach((k, j) => { k.dataset.p = (j - i + 3) % 3; }); $('bij').textContent = tekst(...BIJ[i]); };
$('waaier').addEventListener('click', (e) => { const k = e.target.closest('button'); if (!k) return; clearInterval(wissel); wissel = -1; const i = kaarten.indexOf(k); draai(i === voor ? (i + 1) % 3 : i); });
draai(0);
if (!stil) new IntersectionObserver(([e]) => { if (wissel === -1) return; clearInterval(wissel); if (e.isIntersecting) wissel = setInterval(() => draai((voor + 1) % 3), 2600); }, { threshold: .4 }).observe($('waaier'));

// 5. Filmpje en beelden in de goede taal
const t = tekst('nl', 'en');
for (const i of document.querySelectorAll('[data-beeld]')) i.src = `${i.dataset.beeld}-${t}.webp`;
$('video').src = `film-${t}.mp4`; $('video').poster = `poster-${t}.webp`;
const kijker = Varken($('kijker'), { stand: 'gold' });
$('video').addEventListener('play', () => kijker.spring()); $('video').addEventListener('ended', () => regen());
}
