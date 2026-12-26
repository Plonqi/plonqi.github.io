// Maakt kijker.min.js en ververst de foto's. Gebruik: node bron/bouw.mjs <map met de repository graadje>
import { createRequire } from 'node:module';
import { cp, mkdir, readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// De pagina is een voorproefje: alleen deze toestellen zitten erin. Hou de lijst gelijk aan TOESTELLEN in index.html.
const TOESTELLEN = ['iphone-17-pro', 's26-ultra', 'nothing-3'];
const BINNENWERK = ['iphone17pro', 's26-ultra', 'nothing3'];

const app = resolve(process.argv[2] ?? '../../graadje'), page = fileURLToPath(new URL('..', import.meta.url));
const { build } = createRequire(`${app}/`)('esbuild');
const alleenDeze = {
  name: 'alleen-deze-toestellen',
  setup(b) {
    b.onResolve({ filter: /\/inside-[\w-]+\.js$/ }, (a) => {
      const naam = a.path.match(/inside-([\w-]+)\.js$/)[1];
      return a.importer.endsWith('phone3d.js') && !naam.endsWith('kit') && !BINNENWERK.includes(naam) ? { path: naam, namespace: 'leeg' } : undefined;
    });
    b.onLoad({ filter: /.*/, namespace: 'leeg' }, () => ({ contents: 'module.exports = {}', loader: 'js' }));
  },
};
// In de app vult de 3D-weergave het hele scherm. Hier scrolt hij mee met de pagina, dus reken plekken vanaf het doek.
const glasOpDePagina = {
  name: 'glas-op-de-pagina',
  setup(b) {
    b.onLoad({ filter: /\/src\/glass\.js$/ }, async ({ path }) => {
      const bron = await readFile(path, 'utf8'), kop = '  draw(w, h) {\n', plek = /([\w.]+)\.getBoundingClientRect\(\)/g;
      if (bron.split(kop).length !== 2 || bron.match(plek)?.length !== 2) throw new Error('glass.js in de app is veranderd; kijk of dit nog klopt');
      const vanafDoek = 'const vlak = (e) => { const a = e.getBoundingClientRect(), o = this.renderer.domElement.getBoundingClientRect(); return { left: a.left - o.left, top: a.top - o.top, width: a.width, height: a.height }; };\n';
      return { contents: bron.replace(plek, 'vlak($1)').replace(kop, kop + vanafDoek), loader: 'js' };
    });
  },
};
await build({
  entryPoints: [`${page}/bron/kijker.js`], outfile: `${page}/kijker.min.js`, alias: { graadje: app }, nodePaths: [`${app}/node_modules`], plugins: [alleenDeze, glasOpDePagina],
  bundle: true, minify: true, format: 'iife', target: ['chrome80', 'safari15'], loader: { '.webp': 'dataurl' }, charset: 'utf8', legalComments: 'eof', logLevel: 'error',
});
await mkdir(`${page}/mat`, { recursive: true });
for (const f of await readdir(`${app}/web/mat`)) await cp(`${app}/web/mat/${f}`, `${page}/mat/${f}`);
for (const id of TOESTELLEN) await cp(`${app}/web/thumbs/${id}.webp`, `${page}/modellen/${id}.webp`, { recursive: true });
console.log('Klaar');
