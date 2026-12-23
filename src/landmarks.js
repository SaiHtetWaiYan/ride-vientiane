import * as THREE from 'three';
import { Geo, area, inside, mergeGeos, rng } from './util.js';
const std = o => new THREE.MeshStandardMaterial(o);
function surface(kind) { // stone textures in world size, 4 m across
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), R = rng(kind.length); const base = kind === 'brick' ? '#5a5046' : '#b9ad98'; g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  if (kind === 'brick') for (let y = 0; y < 32; y++) for (let x = -1; x < 9; x++) { const v = R(); g.fillStyle = v < .2 ? '#4b5138' : v < .45 ? '#54493f' : v < .8 ? '#76685a' : '#8a7562'; g.fillRect(x * 64 + (y % 2) * 32 + 1, y * 16 + 1, 62, 14); }
  else { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.strokeStyle = '#a99c8433'; g.lineWidth = 2; g.strokeRect(x * 64, y * 64, 64, 64); g.fillStyle = `rgba(120,100,75,${R() * .1})`; g.fillRect(x * 64, y * 64, 64, 64); } for (let i = 0; i < 24; i++) { const y = R() * 512, x = R() * 512, l = g.createLinearGradient(0, y, 0, y + 180); l.addColorStop(0, 'rgba(70,62,52,.22)'); l.addColorStop(1, 'rgba(70,62,52,0)'); g.fillStyle = l; g.fillRect(x, y, 5 + R() * 24, 180); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.repeat.set(.25, .25); return t;
}
const mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };

export function buildLandmarks(scene, city, solids) {
  // ---- That Dam, the Black Stupa ----
  const T = new THREE.Group(); T.position.set(16, 0, -215); scene.add(T); const br = surface('brick'); br.repeat.set(10, 4); const brick = std({ map: br, roughness: 1 }), moss = std({ color: '#3a4224', roughness: 1 });
  let y = 0; for (const [r, h] of [[9, 1.2], [7.9, 1.3], [7, 1.6], [6.3, 1.2], [5.7, 1]]) { mesh(new THREE.CylinderGeometry(r * .97, r, h, 8), brick, T, 0, y + h / 2, 0); y += h; }
  mesh(new THREE.LatheGeometry([[5.2, 0], [5.4, 1], [5.1, 3], [4.3, 5.2], [3.1, 7.2], [2.4, 8.4], [2.6, 9], [2.1, 9.6], [1.7, 11.5], [1.1, 14], [.5, 16.5], [0, 18]].map(p => new THREE.Vector2(...p)), 16), brick, T, 0, y, 0);
  const R = rng(4); for (let i = 0; i < 60; i++) { const a = R() * 6.28, l = [[8.6, 1.25], [7.6, 2.55], [6.8, 4.2], [6, 5.35]][R() * 4 | 0]; mesh(new THREE.IcosahedronGeometry(.2 + R() * .35, 2).scale(1.5, .3, 1.5), moss, T, Math.cos(a) * l[0] * .97, l[1], Math.sin(a) * l[0] * .97); } solids.post(16, -215, 9);
  // ---- Small stupas and white walls of the temple compounds ----
  const st = mergeGeos([[new THREE.BoxGeometry(1.7, .7, 1.7).translate(0, .35, 0), '#e9e2d2'], [new THREE.BoxGeometry(1.25, .8, 1.25).translate(0, 1.1, 0), '#f3eee2'], [new THREE.LatheGeometry([[.6, 0], [.68, .3], [.5, .9], [.26, 1.4], [.2, 2], [0, 3.2]].map(p => new THREE.Vector2(...p)), 8).translate(0, 1.5, 0), '#c99a3a']]);
  const pos = [], inB = (x, z) => city.buildings.some(b => b.o && Math.abs(b.o.cx - x) < 45 && Math.abs(b.o.cz - z) < 45 && (Math.hypot(b.o.cx - x, b.o.cz - z) < 3 || inside(x, z, b.p) || b.p.some(q => Math.hypot(q[0] - x, q[1] - z) < 2)));
  const wall = new Geo(), w1 = [1, .97, .9], w2 = [.62, .2, .13];
  for (const c of city.compounds) { if (area(c) < 250) continue; const xs = c.map(q => q[0]), zs = c.map(q => q[1]); for (let i = 0, n = 0; i < 80 && n < Math.min(12, area(c) / 350); i++) { const x = Math.min(...xs) + R() * (Math.max(...xs) - Math.min(...xs)), z = Math.min(...zs) + R() * (Math.max(...zs) - Math.min(...zs)); if (inside(x, z, c) && !inB(x, z) && !(city.near(x, z)?.d < 2)) { pos.push([x, z, .8 + R() * .8]); solids.post(x, z, 1.1); n++; } }
    c.forEach((a, i) => { const b = c[(i + 1) % c.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, gate = l > 14 ? l / 2 : -99; for (let s = 0; s < l; s += 2) { const e = Math.min(l, s + 2), m = (s + e) / 2, x = a[0] + dx * m, z = a[1] + dz * m; if (Math.abs(m - gate) < 3 || city.near(x, z)?.d < 1.2 || inB(x, z)) continue; wall.box(x, z, dx, dz, (e - s) / 2, .13, 0, 1.55, [0, 0, 1, 1], w1); wall.box(x, z, dx, dz, (e - s) / 2, .22, 1.55, 1.7, [0, 0, 1, 1], w2); solids.wall([a[0] + dx * s, a[1] + dz * s], [a[0] + dx * e, a[1] + dz * e]); } }); }
  if (!wall.empty) mesh(wall.build(), std({ vertexColors: true, roughness: .85 }), scene);
  const im = new THREE.InstancedMesh(st, std({ vertexColors: true, roughness: .6 }), pos.length), M = new THREE.Matrix4(); pos.forEach((p, i) => im.setMatrixAt(i, M.makeScale(p[2], p[2], p[2]).setPosition(p[0], 0, p[1]))); im.castShadow = im.receiveShadow = true; scene.add(im);
}
