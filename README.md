# plonqi.github.io

De startpagina met de twee apps van Plonqi: [Graadje](https://github.com/Plonqi/graadje) en [Knorrie](https://github.com/Plonqi/Knorrie).

De startpagina is `index.html`, de pagina over Graadje staat in `telefoon/` (zie `telefoon/bron/LEESMIJ.md`). Wat op `main` staat, komt meteen op https://plonqi.github.io/.

De pagina over Knorrie is `spaarvarken/index.html` (https://plonqi.github.io/spaarvarken/). De schermbeelden en het filmpje staan daar in twee talen: `naam-nl` en `naam-en`. De map heet niet `knorrie`, omdat de app zelf op `/Knorrie/` staat.

De privacypagina is `privacy.html` en de installatie-uitleg is `installeren.html`. Verandert er in een app iets aan gegevens, rechten of internetverkeer? Pas dan ook `privacy.html` aan.

## Nederlands en Engels

Elke pagina werkt in beide talen via `taal.js`. Het Nederlands staat gewoon in de pagina, het Engels ernaast in een `data-en`:

```html
<script src="/taal.js"></script>            <!-- in de head -->

<h2 data-en="Hello">Hallo</h2>
<img src="x.webp" alt="Een varken" data-en-alt="A pig">
```

- `data-en` vervangt alle tekst in het element. Zet hem dus op het binnenste element en niet op iets met een link of `<b>` erin; splits zo'n zin met `<span>`.
- Attributen: `data-en-alt`, `data-en-aria-label`, `data-en-content`, `data-en-href` en `data-en-title`. De `<title>` krijgt een gewone `data-en`.
- Maakt een script teksten? Gebruik `tekst('Hallo', 'Hello')`.
- De taal gaat vanzelf, zonder knop: die van de browser, Nederlands of anders Engels. Een link met `?taal=en` of `?taal=nl` gaat voor, handig om te delen of te testen.
- Nieuwe tekst? Schrijf hem altijd in beide talen.

## iPhone en iPad

Op een iPhone of iPad zet `taal.js` de klasse `ios` op de pagina. Wat `class="alleen-ios"` heeft, zie je alleen daar; `class="geen-ios"` juist alleen op andere toestellen. Gebruik dat voor downloadknoppen, want een APK werkt niet op een iPhone. Knorrie zet je er op je beginscherm (`installeren.html#iphone`); Graadje is er alleen voor Android.

## Het menu

Elke pagina heeft hetzelfde menu bovenaan. Het uiterlijk staat in `menu.css`, de regel `<header class="menu">` in elke pagina zelf. De kleur kies je met `data-kleur` (staat in `menu.css`); zet `theme-color` in de `<head>` op dezelfde kleur, dan kleurt de balk van de browser mee. De plaatjes staan in `menu/` en horen bij het adres van de link. Verander je het menu, doe dat dan op alle pagina's. De pagina waar je bent, krijgt `aria-current="page"`.

## Beweging

De site hoort te leven: veel animaties en dingen om aan te raken, weinig tekst. Elke pagina laadt daarom in deze volgorde `taal.js`, `varken.js` en `leven.js`, met `varken.css` en `leven.css`.

- `varken.js`: de levende Knorrie uit de app. `Varken(element, { stand: 'ok' })` geeft een varken dat kan `spring`en, `zwaai`en, `eet`en en `schrik`ken; `zet('gold')` verandert hem. Standen: broke, low, ok, rich, gold en galaxy. In december draagt hij vanzelf een kerstmuts.
- `leven.js`: laat onderdelen binnenkomen bij het scrollen (`data-rustig` zet dat uit voor een stuk), `strooi(element, hoogte, aantal)` gooit munten uit een element, `regen(aantal)` laat munten over het hele scherm vallen en `lucht(naam)` maakt wolken, sterren of bellen.
- `<canvas data-reeks="/reeks/nothing-3" data-aantal="36">` speelt de plaatjes `00.webp` tot `35.webp` af. Ze zijn gemaakt met het 3D-model uit de repository `graadje`, door `telefoon/bron/reeks.mjs`.
- `data-reis="knorrie"` of `data-reis="telefoon"` op een knop: eerst de animatie, dan pas naar de pagina. Wat op beide pagina's `reis-knorrie` of `reis-telefoon` heet, vliegt mee. Browsers die dat niet kennen, gaan gewoon naar de pagina.
- Heeft iemand op zijn toestel animaties uitgezet, dan staat alles stil en blijft alles werken.
- Op de startpagina vallen de munten vanzelf in Knorrie (`VANZELF` in `index.html`), tot iemand op een knop of op Knorrie tikt. Buiten beeld en bij verminderde beweging gebeurt er niets.
- De Knorrie-pagina (`spaarvarken/speel.js`) beweegt mee met het scrollen, zonder knoppen. Drie stukken blijven staan (`.vast` met `.plak` erin) en krijgen van `stuk(id, teken)` een getal van 0 tot 1 mee. Haltes, bedragen en teksten staan in `HALTES`, `WENS` en `BIJ`. De winkelstraat achter de spaardoelen wordt getekend in `spaarvarken/straat.js` (drie lagen die elk met een eigen snelheid schuiven). In de schermbeelden `thuis`, `overzicht` en `doelen` zijn bedragen, balken en grafieklijn weggehaald: `speel.js` tekent ze er bewegend overheen, in de maten van het plaatje (640 bij 1385). Maak je nieuwe schermbeelden, haal die plekken dan weer leeg.

## Voor elke commit

Draai `python3 versies.py`. Dat zet achter elk script en elke stijl een code (`?v=...`), zodat niemand een nieuwe pagina met een oud script krijgt. Browsers bewaren bestanden namelijk tien minuten.
