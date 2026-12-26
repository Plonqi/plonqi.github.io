# Pagina van Graadje

`index.html` is de pagina, op https://plonqi.github.io/telefoon/. De map heet niet `graadje`, want dat adres is al bezet door GitHub Pages van de repository `graadje`.

De draaibare telefoon komt uit de app zelf: `kijker.js` haalt het 3D-model uit de repository `graadje`, en `bouw.mjs` maakt daar `kijker.min.js` van.

Er staan met opzet maar drie toestellen op de pagina: het is een voorproefje, voor de rest is de app. Een ander toestel laten zien, of een nieuwe versie van de app? Haal `graadje` op, draai daar `npm install`, en daarna hier:

    node bron/bouw.mjs ../../graadje

Welke toestellen erin zitten, staat in `bron/bouw.mjs`. Hou `TOESTELLEN` in `index.html` daaraan gelijk, zet in `modellen/` een plaatje per toestel en pas het aantal "+68" aan (hier en op de startpagina). Het versienummer bij de downloadknop leest de pagina zelf uit `uitgave/versie.json`.
