// Maakt de plaatjes in reeks/: een telefoon die opengaat, voor <canvas data-reeks>.
// Gebruik: node bron/reeks.mjs <map met de repository graadje> [toestel, ...]. Heeft Playwright nodig.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const AANTAL = 36, TOESTELLEN = { 'iphone-17-pro': [360, 720], 's26-ultra': [440, 880], 'nothing-3': [360, 720] };
const app = resolve(process.argv[2] ?? '../../graadje'), uit = fileURLToPath(new URL('../../reeks', import.meta.url)), nodig = createRequire(`${app}/`);
let pw; try { pw = nodig('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const { outputFiles: [js] } = await nodig('esbuild').build({ stdin: { resolveDir: app, contents: `import { Stage } from './src/stage.js'; import { phoneById } from './src/phones.js'; window.lab = { Stage, phoneById };` }, bundle: true, write: false, format: 'iife', loader: { '.webp': 'dataurl' } });
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const kies = process.argv.slice(3);
await Promise.all(Object.entries(TOESTELLEN).filter(([id]) => !kies.length || kies.includes(id)).map(async ([id, [w, h]]) => {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(`<style>body{margin:0}div{width:${w}px;height:${h}px}canvas{width:100%;height:100%}</style><div><canvas></canvas></div>`);
  await page.addScriptTag({ content: js.text }); await mkdir(`${uit}/${id}`, { recursive: true });
  // De iPhone gaat aan de schermkant open en draait dus eerst om
  const om = id.startsWith('iphone');
  const klein = await page.evaluate(async ([id, n, om]) => {
    const zacht = (x) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); }, tussen = (a, b, t) => a + (b - a) * t, alle = [];
    const st = new window.lab.Stage(document.querySelector('canvas'), { reducedMotion: true }), ph = window.lab.phoneById(id);
    st.heatTex.image.data.fill(0); st.heatTex.needsUpdate = true; st.setPhone(ph, ph.colors[0]);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), open = om ? zacht((t - 0.45) / 0.55) : zacht(t * 1.05);
      st.view = open ? 'inside' : 'outside';
      const stand = { open, yaw: om ? tussen(-0.34, Math.PI - 0.3, zacht(t / 0.75)) : tussen(-0.4, -0.12, zacht(t)), pitch: 0.1 };
      Object.assign(st.now, stand); Object.assign(st.to, stand); st.fresh = true; alle.push(st.snapshot('image/webp', 0.76));
    }
    return alle;
  }, [id, AANTAL, om]);
  await Promise.all(klein.map((u, i) => writeFile(`${uit}/${id}/${String(i).padStart(2, '0')}.webp`, Buffer.from(u.split(',')[1], 'base64'))));
  console.log(id, 'klaar');
}));
await browser.close();
