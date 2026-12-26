// De Galaxy S26 Ultra die tijdens het scrollen uit elkaar zweeft. Zelfde 3D-model als in de app, maar elk onderdeel krijgt een eigen plek in de lucht.
// zet(p): 0 is dicht, halverwege is alles los, 1 is weer dicht.
import * as THREE from 'three';
import { Stage } from 'graadje/src/stage.js';
import { phoneById } from 'graadje/src/phones.js';
import { s26ultra as model } from 'graadje/src/inside-s26-ultra.js';
import { canvasTexture } from 'graadje/src/shapes.js';

const klem = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), deel = (x, a, b) => klem((x - a) / (b - a));
const zacht = (x) => x * x * (3 - 2 * x), veer = (x) => 1 + 2.1 * (x - 1) ** 3 + 1.1 * (x - 1) ** 2; // schiet een klein stukje door
const tussen = (a, b, t) => a + (b - a) * t;

// Waar elk deel heen zweeft: [x, y, hoogte] in mm, de draaiing [x, y, z], en wanneer het loskomt en terugkomt (0 tot 1 van die stap).
const DELEN = {
  accu: [[0, -3, 26], [0, 0, 0], 0.62],
  print: [[9, 5, 40], [0, 0, 0], 0.5],
  onder: [[0, -14, 40], [0, 0, 0], 0.56],
  camera: [[-13, 9, 62], [0, 0, 0], 0.36],
  kabel: [[3, -2, 74], [0, 0, 0], 0.24],
  draad: [[-6, -6, 90], [0, 0, 0], 0.18],
  luid: [[8, -9, 70], [0, 0, 0], 0.12],
  kap: [[1, 17, 100], [0, 0, 0], 0.06],
};
// Welk stuk uit de lijst `pieces` van het model bij welk deel hoort.
const STUK = ['print', 'print', 'accu', 'onder', 'onder', 'onder', 'onder', 'onder', 'camera', 'camera', 'camera', 'camera', 'camera', 'camera', 'print', 'print', 'print', 'kap', 'kap', 'print',
  'kabel', 'kabel', 'kabel', 'kabel', 'kabel', 'draad', 'draad', 'print', 'print', 'print', 'onder', 'onder', 'kabel', 'kabel', 'kabel', 'luid', 'luid'];

export class Zweef extends Stage {
  constructor(canvas, opties) {
    super(canvas, opties);
    this.doel = this.p = 0; this.tijd = 0; this.zien = false;
    this.heatTex.image.data.fill(0); this.heatTex.needsUpdate = true;
    const ph = phoneById('s26-ultra'); this.setPhone(ph, ph.colors[0]); this.view = 'inside';
    this.verdeel(); this.klaar = true; this.zet(0, true);
  }
  controls() {} // hier draait het scrollen de telefoon

  verdeel() {
    const { internals: { children: [internals] }, size: { W, H } } = this.phone, alle = [...internals.children], n = model.pieces.length;
    const schroeven = model.screws.reduce((s, q) => s + (q[3] ? 3 : 2), 0), rest = model.sockets.length + model.tubes.length * 2 + (model.prisms?.length ?? 0) + model.chips.length + 2 + schroeven;
    const bak = alle.slice(0, alle.length - n - rest), rij = alle.slice(bak.length);
    if (STUK.length !== n || bak.length < 1) throw new Error('inside-s26-ultra.js is veranderd; kijk of STUK nog klopt');
    this.groep = {}; for (const k in DELEN) { this.groep[k] = new THREE.Group(); internals.add(this.groep[k]); }
    const naar = (k, m) => this.groep[k].add(m), pak = (aantal) => rij.splice(0, aantal);
    pak(n).forEach((m, i) => naar(STUK[i], m));
    pak(model.sockets.length).forEach((m) => naar('print', m));
    pak(model.tubes.length * 2 + (model.prisms?.length ?? 0)).forEach((m) => naar('camera', m));
    pak(model.chips.length).forEach((m, i) => naar(model.chips[i][4] === 'top' ? 'print' : 'onder', m));
    for (const m of pak(2)) { // de weerstandjes zitten in één keer op beide printplaten
      const mt = new THREE.Matrix4(), kleur = new THREE.Color(), op = { print: [], onder: [] };
      for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, mt); op[mt.elements[13] > H / 2 - 141 ? 'print' : 'onder'].push(i); }
      for (const [k, lijst] of Object.entries(op)) {
        const c = new THREE.InstancedMesh(m.geometry, m.material, lijst.length);
        lijst.forEach((i, j) => { m.getMatrixAt(i, mt); c.setMatrixAt(j, mt); if (m.instanceColor) { m.getColorAt(i, kleur); c.setColorAt(j, kleur); } }); c.frustumCulled = false; naar(k, c);
      }
      m.removeFromParent();
    }
    this.schroef = [];
    model.screws.forEach(([x, y, h, vast], i) => {
      const s = pak(vast ? 3 : 2);
      if (!vast) { for (const m of s) naar(y > 140 ? (h > 2 ? 'luid' : 'onder') : h > 2 ? 'kap' : x < 20 ? 'camera' : 'print', m); return; }
      const g = new THREE.Group(); g.position.copy(s[0].position); for (const m of s) { m.position.sub(g.position); g.add(m); } internals.add(g);
      this.schroef.push({ g, thuis: g.position.clone(), kant: [Math.sin(i * 2.4) * 22, Math.cos(i * 1.7) * 16] });
    });
    // Onder een onderdeel dat wegzweeft hoort geen plaatje van datzelfde onderdeel te staan
    const vorm = (g, k, s) => { g.beginPath(); s.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * k, y * k)); g.closePath(); };
    const kuil = (g, k, s, col) => {
      vorm(g, k, s); g.fillStyle = col; g.fill();
      g.save(); g.clip(); g.shadowColor = '#000'; g.shadowBlur = 2.2 * k; g.shadowOffsetX = 0.5 * k; g.shadowOffsetY = 0.8 * k; g.lineWidth = 0.9 * k; g.strokeStyle = '#15171b'; vorm(g, k, s); g.stroke(); g.restore();
      vorm(g, k, s); g.lineWidth = 0.16 * k; g.strokeStyle = 'rgba(255,255,255,.3)'; g.stroke();
    };
    const K = 10, bodem = canvasTexture(Math.round(W * K), Math.round(H * K), (g, w, h) => {
      const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#7d818a'); q.addColorStop(0.5, '#666a73'); q.addColorStop(1, '#575b64'); g.fillStyle = q; g.fillRect(0, 0, w, h);
      g.globalAlpha = 0.05; for (let y = 0; y < h; y += 2) { g.fillStyle = (y * 7919) % 5 > 2 ? '#fff' : '#000'; g.fillRect(0, y, w, 1); } g.globalAlpha = 1;
      const s = (i) => model.pieces[i][0];
      for (const i of [17, 0, 5, 35]) kuil(g, K, s(i), '#4a4e57');
      kuil(g, K, s(8), '#43474f'); for (const i of [9, 10, 11, 13]) kuil(g, K, s(i), '#2b2e35');
      kuil(g, K, s(2), '#383b43'); kuil(g, K, s(4), '#33363d');
      g.fillStyle = '#c9ccd2'; for (const [x, y] of model.screws) { g.beginPath(); g.arc(x * K, y * K, 0.95 * K, 0, 7); g.fill(); } g.fillStyle = '#17191d'; for (const [x, y] of model.screws) { g.beginPath(); g.arc(x * K, y * K, 0.5 * K, 0, 7); g.fill(); }
    });
    for (const b of bak) b.traverse((m) => { if (m.isMesh && m.material.map) m.material.map = bodem; });
  }

  /** Naar een plek in het verhaal; meteen, of er soepel achteraan. */
  zet(p, meteen = false) { this.doel = p; if (meteen) { this.p = p; this.plaats(); this.kick(true); } else this.kick(); }

  tick(dt) {
    const d = this.doel - this.p, ver = Math.abs(d) > 0.0002;
    this.p = ver ? this.p + d * (1 - Math.exp(-dt * 9)) : this.doel;
    const drijft = this.zien && !this.calm && this.los > 0.02; if (drijft) this.tijd += dt;
    this.plaats(); return ver || drijft;
  }

  plaats() {
    if (!this.klaar) return;
    const { p } = this, heen = deel(p, 0.2, 0.52), terug = deel(p, 0.66, 0.88), af = zacht(deel(p, 0.05, 0.27)) * (1 - zacht(deel(p, 0.83, 0.93)));
    this.los = zacht(heen) * (1 - zacht(terug)); this.af = af;
    let i = 0;
    for (const [k, [[x, y, z], [rx, ry, rz], wanneer]] of Object.entries(DELEN)) {
      const uit = veer(deel(heen, wanneer * 0.8, wanneer * 0.8 + 0.45)), weer = zacht(deel(terug, (0.62 - wanneer) * 0.8, (0.62 - wanneer) * 0.8 + 0.5)), t = Math.max(0, uit) * (1 - weer), g = this.groep[k], golf = Math.sin(this.tijd * 1.1 + i++ * 1.3);
      g.position.set(x * t, y * t + golf * 0.5 * t, z * t + golf * 1.8 * t); g.rotation.set(rx * t + golf * 0.012 * t, ry * t - golf * 0.014 * t, rz * t);
    }
    this.schroef.forEach(({ g, thuis, kant }, n) => {
      const a = n / this.schroef.length, uit = zacht(deel(heen, a * 0.22, a * 0.22 + 0.42)), weer = zacht(deel(terug, 0.48 + a * 0.2, 0.8 + a * 0.2)), t = uit * (1 - weer);
      g.position.set(thuis.x + kant[0] * t * t, thuis.y + kant[1] * t * t, thuis.z + 112 * t + Math.sin(this.tijd * 1.4 + n) * 2.2 * t); g.scale.setScalar(1 + 0.9 * t); g.rotation.set(t * t * kant[1] * 0.05, t * t * kant[0] * 0.04, t * 16);
    });
    // Eerst kijkt hij schuin, dan draait hij langzaam langs je heen, en aan het eind maakt hij een rondje
    const schuin = zacht(deel(p, 0.06, 0.42)) * (1 - zacht(deel(p, 0.7, 0.9))), langs = zacht(deel(p, 0.36, 0.74)), rond = zacht(deel(p, 0.9, 1));
    const breed = deel(this.camera.aspect, 0.7, 1.5); // op een breed scherm is er opzij meer plek
    this.now.yaw = -0.22 + schuin * tussen(-0.42 - 0.34 * breed, 0.84 + 0.36 * breed, langs) + rond * Math.PI * 2; this.now.pitch = 0.08 + schuin * 0.5; this.now.open = af > 0.001 ? 1 : 0;
    this.zoomuit = 1 + (0.36 - 0.09 * breed) * schuin; this.aim();
  }

  aim() {
    super.aim(); if (!this.zoomuit) return;
    // De losse onderdelen hangen voor de telefoon; kijk naar het midden van het geheel
    const { yaw, pitch } = this.now, z = 50 * this.los;
    this.camera.position.set(Math.sin(yaw) * z, -Math.sin(pitch) * Math.cos(yaw) * z, this.dist * this.zoomuit); this.camera.updateProjectionMatrix();
  }
  lift(lid) { // de achterkant klapt open en vliegt opzij weg, in plaats van te vervagen
    const a = this.af, weg = 100 + 125 * this.camera.aspect; lid.visible = a < 0.995;
    lid.position.set(-weg * a ** 2.4, 34 * a * a, 26 * Math.sin(Math.min(1, a * 1.4) * Math.PI / 2) + 12 * a); lid.rotation.set(-0.2 * a, -0.75 * a * a, 0.3 * a * a);
  }
  castShade() { super.castShade(); for (const s of this.shades) s.material.opacity *= 1 - 0.35 * this.los; }
}
