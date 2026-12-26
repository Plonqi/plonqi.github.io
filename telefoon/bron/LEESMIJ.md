# Pagina van Graadje

`index.html` is de pagina, op https://plonqi.github.io/telefoon/. De map heet niet `graadje`, want dat adres is al bezet door GitHub Pages van de repository `graadje`.

 De draaibare telefoon komt uit de app zelf: `kijker.js` haalt het 3D-model uit de repository `graadje`, en `bouw.mjs` maakt daar `kijker.min.js` van.

Nieuwe toestellen in de app? Haal `graadje` op, draai daar `npm install`, en daarna hier:

    node bron/bouw.mjs ../../graadje

Zet de nieuwe toestellen ook in de lijst `MERKEN` onderaan `index.html`, en pas het aantal in de tekst aan. Het versienummer bij de downloadknop leest de pagina zelf uit `uitgave/versie.json`.
