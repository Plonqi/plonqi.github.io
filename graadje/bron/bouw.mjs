// Maakt kijker.min.js en ververst de foto's. Gebruik: node bron/bouw.mjs <map met de repository graadje>
import { createRequire } from 'node:module';
import { cp, mkdir, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const app = resolve(process.argv[2] ?? '../../graadje'), page = fileURLToPath(new URL('..', import.meta.url));
const { build } = createRequire(`${app}/`)('esbuild');
await build({
  entryPoints: [`${page}/bron/kijker.js`], outfile: `${page}/kijker.min.js`, alias: { graadje: app },
  bundle: true, minify: true, format: 'iife', target: ['chrome80', 'safari15'], loader: { '.webp': 'dataurl' }, charset: 'utf8', legalComments: 'eof',
});
await mkdir(`${page}/mat`, { recursive: true });
for (const f of await readdir(`${app}/web/mat`)) await cp(`${app}/web/mat/${f}`, `${page}/mat/${f}`);
for (const f of await readdir(`${app}/web/thumbs`)) if (f !== 'standaard.webp') await cp(`${app}/web/thumbs/${f}`, `${page}/modellen/${f}`, { recursive: true });
console.log('Klaar');
