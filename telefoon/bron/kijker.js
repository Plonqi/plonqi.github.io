// De draaibare telefoon op de pagina van Graadje: hetzelfde 3D-model, hetzelfde glas en dezelfde werkbladen als in de app.
// Bouwen: zie LEESMIJ.md hiernaast.
import { Stage } from 'graadje/src/stage.js';
import { PHONES, phoneById } from 'graadje/src/phones.js';
import { GROUNDS, groundById } from 'graadje/src/grounds.js';
import { paintMat } from 'graadje/src/mat.js';
import { glass, watchGlass } from 'graadje/src/glass.js';
import { how } from 'graadje/src/how.js';
import { Zweef } from './zweef.js';

window.Kijker = { Stage, PHONES, phoneById, GROUNDS, groundById, paintMat, glass, watchGlass, how, Zweef };
