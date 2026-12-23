import {wind} from './weather.js';
import * as THREE from 'three';
import { phone } from './device.js';
import { area, inside, rng } from './util.js';
import { leaves } from './textures.js';
const R0 = rng(77);
function cards(list) { // list of [center, size, normalFrom]
  const p = [], n = [], u = [], ix = [], vc = []; let rx = 0, y0 = 1e9, y1 = -1e9; for (const [c] of list) rx = Math.max(rx, Math.hypot(c.x, c.z)), y0 = Math.min(y0, c.y), y1 = Math.max(y1, c.y); const X = new THREE.Vector3(), Y = new THREE.Vector3(), N = new THREE.Vector3(), q = new THREE.Vector3();
  for (const [c, s, o] of list) { X.set(R0() - .5, R0() - .5, R0() - .5).normalize(); Y.set(R0() - .5, R0() - .5, R0() - .5).cross(X).normalize(); const k = p.length / 3; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { q.copy(c).addScaledVector(X, a * s).addScaledVector(Y, b * s); p.push(q.x, q.y, q.z); N.copy(q).sub(o).normalize(); N.y += .35; N.normalize(); n.push(N.x, N.y, N.z); u.push((a + 1) / 2, (b + 1) / 2); const o2 = Math.hypot(Math.hypot(q.x, q.z) / rx, (q.y - (y0 + y1) / 2) / (y1 - y0) * 1.7), k2 = Math.min(1.15, .22 + .7 * o2 * o2) * (.62 + .48 * (q.y - y0) / (y1 - y0)); vc.push(k2, k2, k2); }); ix.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(vc, 3)); g.setIndex(ix); return g;
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function limbs(segs) { // tapered branches: [from, to, r0, r1]
  const p = [], n = [], ix = []; const d = V(), a = V(), b = V();
  for (const [f, t, r0, r1] of segs) { d.copy(t).sub(f).normalize(); a.set(1, 0, 0); if (Math.abs(d.x) > .9) a.set(0, 0, 1); a.cross(d).normalize(); b.copy(d).cross(a); const k = p.length / 3, S = 7; for (let i = 0; i <= S; i++) { const w = i / S * Math.PI * 2, nx = a.x * Math.cos(w) + b.x * Math.sin(w), ny = a.y * Math.cos(w) + b.y * Math.sin(w), nz = a.z * Math.cos(w) + b.z * Math.sin(w); p.push(f.x + nx * r0, f.y + ny * r0, f.z + nz * r0, t.x + nx * r1, t.y + ny * r1, t.z + nz * r1); n.push(nx, ny, nz, nx, ny, nz); if (i) ix.push(k + i * 2 - 2, k + i * 2, k + i * 2 - 1, k + i * 2 - 1, k + i * 2, k + i * 2 + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
}
function crown(rx, ry, cy, n, size, blobs = 1) { const l = []; for (let i = 0; i < n; i++) { const a = R0() * 6.283, h = R0() * 1.7 - .7, r = Math.sqrt(1 - Math.min(1, h * h)) * (.62 + R0() * .4), bump = 1 + .22 * Math.sin(a * 3 + blobs) + .15 * Math.sin(a * 5); l.push([V(Math.cos(a) * r * rx * bump, cy + h * ry, Math.sin(a) * r * rx * bump), size * (.75 + R0() * .5), V(0, cy - ry * .5, 0)]); } return l; }
function palmFronds(n, seg) { const p = [], nn = [], u = [], ix = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 * 1.6 + i * .2, up = .9 - (i % 4) * .42, L = 3.3 + R0() * .7; let x = 0, y = 8, el = up; const w = .62; const dx = Math.cos(a), dz = Math.sin(a); for (let s = 0; s <= seg; s++) { const k = p.length / 3; for (const m of [-1, 1]) { p.push(dx * x - dz * w * m, y - .18, dz * x + dx * w * m); nn.push(dx * .3, .9, dz * .3); u.push(s / seg, (m + 1) / 2); } if (s) ix.push(k - 2, k - 1, k, k, k - 1, k + 1); x += Math.cos(el) * L / seg; y += Math.sin(el) * L / seg; el -= 1.5 / seg; } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; }

export function buildTrees(scene, city, solids, near, blocked, noise, ph) {
  const lm = kind => { const m = new THREE.MeshStandardMaterial({ map: leaves(kind), alphaTest: .33, side: THREE.DoubleSide, roughness: 1, envMapIntensity: .55, vertexColors: kind !== 'palm' }); m.onBeforeCompile = s => {
    s.uniforms.uWind=wind;
    s.vertexShader='uniform vec2 uWind;\n'+s.vertexShader.replace('#include <project_vertex>',`
      vec2 worldXZ = (instanceMatrix * vec4(transformed,1.)).xz;
      float sway = uWind.y * min(1.,position.y*.14) * (.12*sin(uWind.x*2.+worldXZ.x*.45)+.04*sin(uWind.x*4.+worldXZ.y));
      transformed += transpose(mat3(instanceMatrix)) * vec3(sway,0.,sway*.36);
      #include <project_vertex>
    `);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);').replace('#include <opaque_fragment>', `#if NUM_DIR_LIGHTS > 0
      { float bk = pow(max(0., dot(normalize(vViewPosition), -directionalLights[0].direction)), 3.); outgoingLight += diffuseColor.rgb * vec3(1.25, 1.3, .55) * directionalLights[0].color * (.035 + .3 * bk); }
      #endif
      #include <opaque_fragment>`); }; return m; };
  const barkMat = c => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 1 }); m.onBeforeCompile = s => { s.uniforms.uNoise = { value: ph.bark }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNoise; varying vec3 vP;').replace('#include <color_fragment>', '#include <color_fragment>\nvec3 bn = abs(cross(dFdx(vP), dFdy(vP))); diffuseColor.rgb *= 1.15 * mix(texture2D(uNoise, vP.xy * .55).rgb, texture2D(uNoise, vP.zy * .55 + .37).rgb, smoothstep(.3, .7, bn.x / (bn.x + bn.z + 1e-9))) / .45;'); }; return m; }, bark = barkMat('#6a5d4e'), barkP = barkMat('#8b7f6d');
  const green = lm('leaf'), flower = lm('flower'), pink = lm('pink'), palm = lm('palm');
  const T = [ // [near leaves, far leaves, trunk, leaf material, bark, trunk radius]
    [cards(crown(4.6, 2.9, 6.5, 210, 1.1)), cards(crown(4.3, 2.7, 6.5, 30, 2.3)), limbs([[V(0, 0, 0), V(.15, 3.2, 0), .34, .24], [V(.15, 3.2, 0), V(2.2, 6, .8), .18, .06], [V(.15, 3.2, 0), V(-1.9, 6, 1), .17, .06], [V(.15, 3.2, 0), V(.2, 6.8, -1.7), .18, .05]]), green, bark, .4],
    [cards(crown(2.9, 3.4, 5.8, 165, .92, 2)), cards(crown(2.8, 3, 5.8, 24, 1.9)), limbs([[V(0, 0, 0), V(0, 3.4, 0), .22, .15], [V(0, 3.4, 0), V(.2, 6.6, .1), .15, .03], [V(0, 2.6, 0), V(1.4, 5, .4), .1, .04], [V(0, 3, 0), V(-1.2, 5.4, -.6), .1, .04]]), green, bark, .3],
    [palmFronds(24, 6), palmFronds(12, 3), limbs([[V(.5, 0, 0), V(.25, 2.6, 0), .2, .15], [V(.25, 2.6, 0), V(.06, 5.4, 0), .15, .13], [V(.06, 5.4, 0), V(0, 8, 0), .13, .11]]), palm, barkP, .25],
    [cards(crown(2.2, 1.4, 3.4, 80, .72)), cards(crown(2.1, 1.3, 3.4, 12, 1.5)), limbs([[V(0, 0, 0), V(0, 1.4, 0), .16, .13], [V(0, 1.4, 0), V(1.2, 3, .3), .1, .05], [V(0, 1.4, 0), V(-1, 3, .7), .1, .05], [V(0, 1.4, 0), V(0, 3.1, -1.1), .1, .05]]), flower, barkP, .22],
    [cards(crown(1.3, .9, 1.1, 48, .52)), cards(crown(1.2, .8, 1.1, 8, 1.1)), null, pink, null, 0]
  ];
  const list = [], R = rng(31), taken = new Set();
  const put = (x, z, t, s, sure) => { const k = Math.round(x / 3) + ',' + Math.round(z / 3); if (taken.has(k) || city.kept(x, z)) return; if (!sure) { if (blocked(x, z)) return; const r = near(x, z, r => r.k > 0); if (r && r.d < (t === 4 ? 1 : .7)) return; } else { const r = near(x, z, r => r.k > 0); if (r && r.d < .1) return; } taken.add(k); list.push([x, z, t, s * (.8 + R() * .45), R() * 6.28]); if (T[t][5]) solids.post(x, z, T[t][5] * s); };
  for (const [x, z, t, s] of city.plant || []) { list.push([x, z, t, s, R() * 6.28]); solids.post(x, z, T[t][5] * s); }
  for (const q of city.trees) put(q[0], q[1], R() < .25 ? 2 : R() < .7 ? 0 : 1, 1, true);
  for (const r of city.roads) { // street trees; rows of palms along the big avenues
    if (r.k < 2 || r.u) continue; const big = r.k === 5, step = big ? 13 : r.k >= 3 ? 17 : 27; let run = R() * step;
    for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; while (run < l) { const x = a[0] + dx * run, z = a[1] + dz * run; for (const s of [1, -1]) if (R() < (r.k >= 3 ? .72 : .4)) { const o = s * (r.w / 2 + 1.35); put(x - dz * o, z + dx * o, big ? (s === -1 ? 2 : 0) : R() < .5 ? 1 : R() < .3 ? 3 : R() < .3 ? 2 : 0, big ? 1.05 : .8); } run += step; } run -= l; }
  }
  const scatter = (p, per, kinds, max) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of p) x0 = Math.min(x0, q[0]), x1 = Math.max(x1, q[0]), z0 = Math.min(z0, q[1]), z1 = Math.max(z1, q[1]); const n = Math.min(max, area(p) / per), f = (x1 - x0) * (z1 - z0) / area(p); for (let i = 0; i < n * f; i++) { const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0); if (inside(x, z, p)) put(x, z, kinds[R() * kinds.length | 0], .95); } };
  for (const g of city.green) scatter(g.p, g.k === 1 ? 70 : g.k === 0 ? 260 : 1e5, g.k === 1 ? [0, 0, 1, 1, 2] : [0, 1, 2, 3, 4, 4], 260);
  for (const c of city.compounds) scatter(c, 260, [3, 3, 2, 0], 40);
  for (const b of city.buildings) if (b.o && b.s === 0 && R() < .62) for (let i = 0; i < 2; i++) { const a = R() * 6.28, d = b.o.hl + 2.5 + R() * 4; put(b.o.cx + Math.cos(a) * d, b.o.cz + Math.sin(a) * d, [0, 1, 1, 2, 3, 4, 4][R() * 7 | 0], .72); }
  // Beyond the mapped streets: a loose belt of trees that fades into the haze
  for (let i = 0; i < 2600; i++) { const a = R() * 6.28, d = 1650 + R() * 1500, x = Math.cos(a) * d, z = Math.sin(a) * d; if (inside(x, z, city.land)) list.push([x, z, R() < .5 ? 0 : 1, 1.3 + R(), 0]); }

  const CH = 130, ch = new Map(); for (const t of list) { const k = Math.floor(t[0] / CH) + ',' + Math.floor(t[1] / CH); if (!ch.has(k)) ch.set(k, { x: (Math.floor(t[0] / CH) + .5) * CH, z: (Math.floor(t[1] / CH) + .5) * CH, t: [] }); ch.get(k).t.push(t); }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = V(), P = V(), Y = V(0, 1, 0), col = new THREE.Color(), all = [...ch.values()];
  for (const c of all) { c.near = new THREE.Group(); c.far = new THREE.Group(); T.forEach(([gn, gf, tr, m, bk], k) => { const l = c.t.filter(t => t[2] === k); if (!l.length) return; for (const [g, mat, grp, cast] of [[gn, m, c.near, 1], [gf, m, c.far, 0], [tr, bk, c.near, 1]]) { if (!g) continue; const im = new THREE.InstancedMesh(g, mat, l.length); l.forEach((t, i) => { im.setMatrixAt(i, M.compose(P.set(t[0], 0, t[1]), Q.setFromAxisAngle(Y, t[4]), S.setScalar(t[3]))); const v = 1.35 + (t[4] % 1) * .55, w = (t[4] * 7) % 1; if (mat === m) im.setColorAt(i, col.setRGB(v * (.92 + w * .3), v, v * (.72 + w * .1))); }); im.castShadow = !!cast; im.receiveShadow = !!cast; im.computeBoundingSphere(); grp.add(im); } }); scene.add(c.near, c.far); }
  return { list, count: list.length, update: (x, z, h) => { for (const c of all) { const n = Math.hypot(c.x - x, c.z - z) + h * .6, on = n < (phone ? 78 : 118); c.near.visible = on; c.far.visible = !on && (h > 20 || n < (phone ? 750 : 1300)); } } };
}
