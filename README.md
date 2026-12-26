# plonqi.github.io

De startpagina met de twee apps van Plonqi: [Graadje](https://github.com/Plonqi/graadje) en [Knorrie](https://github.com/Plonqi/Knorrie).

Alles staat in `index.html`, met de plaatjes ernaast. Wat op `main` staat, komt meteen op https://plonqi.github.io/.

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

## Het menu

Elke pagina heeft hetzelfde menu bovenaan. Het uiterlijk staat in `menu.css`, de regel `<header class="menu">` in elke pagina zelf. Verander je het menu, doe dat dan op alle pagina's. De pagina waar je bent, krijgt `aria-current="page"`.
