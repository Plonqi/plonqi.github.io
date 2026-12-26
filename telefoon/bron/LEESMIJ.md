# Pagina van Graadje

`index.html` is de pagina, op https://plonqi.github.io/telefoon/. De map heet niet `graadje`, want dat adres is al bezet door GitHub Pages van de repository `graadje`.

De draaibare telefoon komt uit de app zelf: `kijker.js` haalt het 3D-model uit de repository `graadje`, en `bouw.mjs` maakt daar `kijker.min.js` van.

Er staan met opzet maar drie toestellen op de pagina: het is een voorproefje, voor de rest is de app. Een ander toestel laten zien, of een nieuwe versie van de app? Haal `graadje` op, draai daar `npm install`, en daarna hier:

    node bron/bouw.mjs ../../graadje

Welke toestellen erin zitten, staat in `bron/bouw.mjs`. Hou `TOESTELLEN` in `index.html` daaraan gelijk, en zet in `modellen/` een plaatje per toestel. Op de site staat met opzet geen exact aantal toestellen maar "50+" (hier en op de startpagina). Het versienummer bij de downloadknop leest de pagina zelf uit `uitgave/versie.json`.

## Het glas

De knoppen en panelen zijn van hetzelfde vloeibare glas als in de app: `src/glass.js` uit de repository `graadje`, met dezelfde instellingen. Het wordt in de 3D-weergave getekend, die daarom het hele werkblad vult (`#doek`). `bouw.mjs` past één ding aan: plekken tellen vanaf het doek, omdat de pagina scrolt. Klasse `glas` geeft het matglas dat je ziet zolang de 3D-weergave er nog niet is; `vloei()` in `index.html` zegt welke stukken echt glas worden.

## De telefoon die uit elkaar zweeft

`zweef.js` haalt het binnenwerk van de Galaxy S26 Ultra uit elkaar terwijl je scrolt. `DELEN` zegt waar elk deel heen zweeft en wanneer, `STUK` welk stuk uit `pieces` in `inside-s26-ultra.js` bij welk deel hoort. Verandert dat bestand in de app, dan klopt `STUK` misschien niet meer: het script stopt dan en de pagina verbergt dit stuk. De teksten en het scrollen staan in `zweven()` in `index.html`.

## De bewegende plaatjes

`reeks.mjs` maakt de plaatjes in `reeks/` van een telefoon die opengaat: `node bron/reeks.mjs ../../graadje`.
