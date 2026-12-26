// Maakt kijker.min.js en ververst de foto's. Gebruik: node bron/bouw.mjs <map met de repository graadje>
import { createRequire } from 'node:module';
import { cp, mkdir, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// De pagina is een voorproefje: alleen deze toestellen zitten erin. Hou de lijst gelijk aan TOESTELLEN in index.html.
const TOESTELLEN = ['s26-ultra', 'pixel-10-pro', 'z-fold8'];
const BINNENWERK = ['s26-ultra', 'pixel10-pro', 'z-fold8'];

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
await build({
  entryPoints: [`${page}/bron/kijker.js`], outfile: `${page}/kijker.min.js`, alias: { graadje: app }, plugins: [alleenDeze],
  bundle: true, minify: true, format: 'iife', target: ['chrome80', 'safari15'], loader: { '.webp': 'dataurl' }, charset: 'utf8', legalComments: 'eof', logLevel: 'error',
});
await mkdir(`${page}/mat`, { recursive: true });
for (const f of await readdir(`${app}/web/mat`)) await cp(`${app}/web/mat/${f}`, `${page}/mat/${f}`);
for (const id of TOESTELLEN) await cp(`${app}/web/thumbs/${id}.webp`, `${page}/modellen/${id}.webp`, { recursive: true });
console.log('Klaar');
