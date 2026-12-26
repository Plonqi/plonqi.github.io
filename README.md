# plonqi.github.io

De startpagina met de twee apps van Plonqi: [Graadje](https://github.com/Plonqi/graadje) en [Knorrie](https://github.com/Plonqi/Knorrie).

Alles staat in `index.html`, met de plaatjes ernaast. Wat op `main` staat, komt meteen op https://plonqi.github.io/.

## Nederlands en Engels

Elke pagina werkt in beide talen via `taal.js`. Het Nederlands staat gewoon in de pagina, het Engels ernaast in een `data-en`:

```html
<script src="/taal.js"></script>            <!-- in de head -->
<button type="button" data-taalknop hidden></button>   <!-- de taalknop, in het menu -->

<h2 data-en="Hello">Hallo</h2>
<img src="x.webp" alt="Een varken" data-en-alt="A pig">
```

- `data-en` vervangt alle tekst in het element. Zet hem dus op het binnenste element en niet op iets met een link of `<b>` erin; splits zo'n zin met `<span>`.
- Attributen: `data-en-alt`, `data-en-aria-label`, `data-en-content`, `data-en-href` en `data-en-title`. De `<title>` krijgt een gewone `data-en`.
- Maakt een script teksten? Gebruik `tekst('Hallo', 'Hello')` en teken opnieuw bij `document.addEventListener('taal', ...)`.
- De taal is die van een link met `?taal=en` of `?taal=nl`, anders de laatste keuze (die geldt voor de hele site), anders die van de browser: Nederlands of anders Engels.
- Nieuwe tekst? Schrijf hem altijd in beide talen.
