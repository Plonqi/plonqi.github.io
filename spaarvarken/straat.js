// De winkelstraat achter de spaardoelen: Straat() geeft drie lagen terug, van ver naar dichtbij. Maten: 2400 bij 520, de stoep ligt op 440.
{
const reeks = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const boom = (x, s = 1, k = '#4fcb8c') => `<g transform="translate(${x} 432) scale(${s})"><path d="M0 0v-70" stroke="#8a6a4a" stroke-width="12" stroke-linecap="round"/><g class="wuif"><circle cy="-104" r="46" fill="${k}"/><circle cx="-26" cy="-78" r="28" fill="${k}"/><circle cx="28" cy="-80" r="26" fill="${k}"/><circle cx="-14" cy="-118" r="20" fill="#fff" opacity=".22"/></g></g>`;
const lamp = (x) => `<g transform="translate(${x} 436)"><path d="M0 0v-168" stroke="#37506a" stroke-width="7" stroke-linecap="round"/><path d="M-11 0h22" stroke="#37506a" stroke-width="9" stroke-linecap="round"/><circle class="gloed" cy="-184" r="46" fill="#ffe27a"/><circle cy="-184" r="17" fill="#fff3b8" stroke="#37506a" stroke-width="5"/></g>`;
const bloem = (x, y, k) => `<g transform="translate(${x} ${y})"><path d="M0 0v18" stroke="#3aa76d" stroke-width="3"/><g fill="${k}"><circle cy="-6" r="5"/><circle cx="6" r="5"/><circle cx="-6" r="5"/><circle cy="6" r="5"/></g><circle r="4" fill="#ffd34d"/></g>`;
const bank = (x) => `<g transform="translate(${x} 436)" stroke-linecap="round"><path d="M-44 0v-30M44 0v-30" stroke="#37506a" stroke-width="7"/><path d="M-56-32H56M-54-54H54" stroke="#d98a4a" stroke-width="11"/></g>`;
// Een winkel: gevel, dak, gestreepte luifel, etalage met spullen, deur
const winkel = (x, { muur, donker, streep, dak, uithang, etalage }) => `<g transform="translate(${x} 440)">
  <ellipse cy="2" rx="190" ry="10" fill="#0b3324" opacity=".16"/>
  <path d="M-160 0V-262H160V0Z" fill="${muur}"/><path d="M120 0V-262H160V0Z" fill="${donker}" opacity=".35"/>
  <path d="M-176-262 -140-312H140L176-262Z" fill="${dak}"/><path d="M-176-262H176v12H-176Z" fill="${donker}"/>
  <g class="uithang" transform="translate(0 -312)">${uithang}</g>
  <rect x="-140" y="-168" width="168" height="124" rx="10" fill="#fff"/><rect x="-132" y="-160" width="152" height="108" rx="6" fill="#bfeaff"/><path d="M-132-110 -82-160h34l-84 84Z" fill="#fff" opacity=".5"/>
  <g transform="translate(-56 -52)">${etalage}</g><rect x="-146" y="-46" width="180" height="12" rx="6" fill="${donker}"/>
  <rect x="52" y="-168" width="84" height="168" rx="10" fill="${donker}"/><rect x="62" y="-158" width="64" height="86" rx="7" fill="#d9f4ff"/><circle cx="66" cy="-52" r="6" fill="#ffd34d"/>
  ${reeks(8, (i) => `<path d="M${-168 + i * 42}-232h42v36a21 21 0 0 1-42 0Z" fill="${i % 2 ? '#fff' : streep}"/>`)}<path d="M-168-232h336v7h-336Z" fill="#0b3324" opacity=".12"/></g>`;

const hoorn = '<path d="M-26-46h52L0 14Z" fill="#e8a04a"/><path d="m-17-42 26 34M17-42-9-8" stroke="#b9752a" stroke-width="4"/><circle cx="-18" cy="-62" r="24" fill="#ff9cc2"/><circle cx="18" cy="-62" r="24" fill="#fff3c4"/><circle cy="-88" r="24" fill="#8ee0c0"/><circle cx="6" cy="-114" r="8" fill="#e2304f"/>';
const noot = '<path d="M-22 0v-66l50-14v64" fill="none" stroke="#ffd34d" stroke-width="10" stroke-linejoin="round"/><ellipse cx="-34" cy="0" rx="16" ry="12" fill="#ffd34d"/><ellipse cx="16" cy="-14" rx="16" ry="12" fill="#ffd34d"/>';
const wiel = `<g class="draai"><circle cy="-46" r="42" fill="#fff" stroke="#17324d" stroke-width="10"/>${reeks(6, (i) => `<path d="M0-46v-38" stroke="#17324d" stroke-width="4" transform="rotate(${i * 60} 0 -46)"/>`)}<circle cy="-46" r="9" fill="#ff5c93"/></g>`;
const WINKELS = [
  [640, { muur: '#ffd3e2', donker: '#e0648f', streep: '#ff8fb5', dak: '#ff9cc2', uithang: hoorn, etalage: reeks(3, (i) => `<g transform="translate(${-46 + i * 46} -6) scale(.42)">${hoorn}</g>`) }],
  [1260, { muur: '#cdbcff', donker: '#5b3bd6', streep: '#7c5cf0', dak: '#7c5cf0', uithang: `<path d="M-14 6h26" stroke="#5b3bd6" stroke-width="10"/>${noot}`, etalage: '<g fill="#3b2a80"><rect x="-62" y="-70" width="38" height="70" rx="6"/><rect x="26" y="-70" width="38" height="70" rx="6"/></g><g fill="#cdbcff"><circle cx="-43" cy="-50" r="8"/><circle cx="-43" cy="-22" r="13"/><circle cx="45" cy="-50" r="8"/><circle cx="45" cy="-22" r="13"/></g><rect x="-14" y="-32" width="30" height="32" rx="5" fill="#ff5c93"/>' }],
  [1880, { muur: '#bfe6ff', donker: '#1f7fc4', streep: '#38a8ee', dak: '#38a8ee', uithang: wiel, etalage: '<g fill="none" stroke="#17324d" stroke-width="6"><circle cx="-34" cy="-24" r="20"/><circle cx="36" cy="-24" r="20"/><path d="M-34-24-14-62h34L-6-24h-28M20-62l16 38" stroke="#ffb020"/></g>' }],
];
window.WINKEL_X = WINKELS.map(([x]) => x);
const vak = (inhoud, klas) => `<svg class="laag ${klas}" viewBox="0 0 2400 520" preserveAspectRatio="none" aria-hidden="true">${inhoud}</svg>`;
const huisje = (x, h, k) => `<g transform="translate(${x} 350)"><path d="M-30 0v-${h}l30-28 30 28V0Z" fill="${k}"/><g class="raam" fill="#fff" opacity=".75"><rect x="-17" y="-${h - 10}" width="12" height="14" rx="2"/><rect x="5" y="-${h - 10}" width="12" height="14" rx="2"/><rect x="-17" y="-${h - 34}" width="12" height="14" rx="2"/><rect x="5" y="-${h - 34}" width="12" height="14" rx="2"/></g></g>`;
window.Straat = () => [
  vak('<path d="M0 330C200 220 380 240 560 300S900 200 1120 280 1500 190 1720 280 2160 210 2400 290V520H0Z" fill="#b4f0cc"/>', 'ver'),
  vak(`${reeks(15, (i) => huisje(80 + i * 164 + (i * 53) % 50, 70 + (i * 37) % 56, ['#ffd9a8', '#ffc4d6', '#c9d8ff', '#fff0b3', '#c6f0e4'][i % 5]))}<path d="M0 340C160 300 320 356 520 338S880 300 1080 344 1500 306 1720 342 2180 312 2400 340V520H0Z" fill="#8fe6b4"/>${reeks(12, (i) => `<g transform="translate(${190 + i * 190} ${352 + (i * 31) % 14}) scale(.42)"><path d="M0 0v-60" stroke="#7a8a5a" stroke-width="12"/><circle cy="-88" r="42" fill="#5fd49a"/></g>`)}`, 'midden'),
  vak(`<path d="M0 410C300 392 520 404 800 402S1500 396 1800 404 2200 398 2400 406V520H0Z" fill="#6fdc9f"/>
    ${boom(110, 1.25)}${lamp(330)}${boom(420, .95, '#5fd49a')}${WINKELS.map(([x, w]) => winkel(x, w)).join('')}${boom(900, 1.15)}${bank(1000)}${lamp(1050)}${boom(1520, 1.2, '#5fd49a')}${bank(1610)}${lamp(1680)}${boom(2110, 1)}${lamp(2200)}${boom(2310, 1.3)}
    <path d="M0 436H2400V478H0Z" fill="#f3e6cf"/><path d="M0 436H2400v6H0Z" fill="#fff" opacity=".7"/><path d="M0 474H2400v8H0Z" fill="#d9c7a6"/>${reeks(40, (i) => `<path d="M${i * 60} 442l-10 32" stroke="#d9c7a6" stroke-width="3"/>`)}
    <path d="M0 482H2400v38H0Z" fill="#58c98b"/>${reeks(34, (i) => bloem(36 + i * 71 + (i * 29) % 30, 494 + (i * 17) % 12, ['#fff', '#ff9cc2', '#cdbcff', '#fff'][i % 4]))}`, 'dichtbij'),
];
}
