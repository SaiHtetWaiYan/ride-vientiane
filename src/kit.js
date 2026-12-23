import * as THREE from 'three';
// A small construction kit: every part of a place is merged into one mesh per material.
const V2 = (x, y) => new THREE.Vector2(x, y);
export const facet = g => { const f = g.index ? g.toNonIndexed() : g; f.computeVertexNormals(); return f; };
let MATS;
function reliefMap() { // carved vine scrolls, 512 px for 4 m, repeats in both directions
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#a9a9a9'; g.fillRect(0, 0, 512, 512); g.lineCap = 'round';
  const curl = (x, y, r, d, a0) => { for (const [w, s] of [[13, '#7d7d7d'], [9, '#e2e2e2'], [4, '#ffffff']]) { g.strokeStyle = s; g.lineWidth = w * r / 46; g.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, a = a0 + d * t * 8.2, q = r * (1 - t * .9); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.stroke(); } for (let i = 0; i < 7; i++) { const a = a0 + d * i * .75, X = x + Math.cos(a) * r * 1.12, Y = y + Math.sin(a) * r * 1.12; g.save(); g.translate(X, Y); g.rotate(a + d * .9); g.fillStyle = '#7d7d7d'; g.beginPath(); g.ellipse(0, 0, r * .33, r * .16, 0, 0, 7); g.fill(); g.fillStyle = '#efefef'; g.beginPath(); g.ellipse(0, 0, r * .26, r * .1, 0, 0, 7); g.fill(); g.restore(); } };
  for (let j = -1; j < 5; j++) for (let i = -1; i < 5; i++) curl(i * 128 + (j & 1 ? 64 : 0) + 32, j * 128 + 48, 50, (i + j) & 1 ? 1 : -1, (i & 1) * 3.1);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function nicheMap() { // cloister wall: rows of small pointed niches, each with two seated Buddhas; 3 m x 3 m
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#d9b27c'; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = i * 85.3 + 42 + (j & 1 ? 21 : -21), y = 118 + j * 118; const n = (s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x - 24 * s, y); g.lineTo(x - 24 * s, y - 34 * s); g.quadraticCurveTo(x - 18 * s, y - 62 * s, x, y - 78 * s); g.quadraticCurveTo(x + 18 * s, y - 62 * s, x + 24 * s, y - 34 * s); g.lineTo(x + 24 * s, y); g.fill(); }; n(1.12, '#a87c50'); n(1, '#3f1f14'); for (const d of [-10, 10]) { g.fillStyle = '#8f7a4c'; g.beginPath(); g.ellipse(x + d, y - 5, 9, 5, 0, 0, 7); g.fill(); g.fillRect(x + d - 5, y - 22, 10, 17); g.beginPath(); g.arc(x + d, y - 28, 5, 0, 7); g.fill(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function materials(noise, ph) {
  if (MATS) return MATS; const relief = reliefMap();
  const worn = (o, w, key) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, ...o }); m.onBeforeCompile = s => { s.uniforms.uNoise = { value: noise }; s.uniforms.uPl = { value: ph.plaster }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNoise, uPl; varying vec3 vP;').replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 an = abs(normalize(cross(dFdx(vP), dFdy(vP)))); vec2 w = an.y > .6 ? vP.xz : vec2(an.x > an.z ? vP.z : vP.x, vP.y); float a = texture2D(uNoise, w * .045).r, b = texture2D(uNoise, w * .33).r, st = texture2D(uNoise, vec2(w.x * .4, w.y * .022)).r;
        float k = ${w.toFixed(2)}; diffuseColor.rgb *= mix(vec3(1.), pow(texture2D(uPl, w * .42).rgb / .45, vec3(1.4)), min(1., .3 + k * .7)); diffuseColor.rgb *= mix(1., (.62 + .7 * a) * (.84 + .32 * b), k); if (an.y < .6) diffuseColor.rgb *= mix(1., .7, smoothstep(.5, .74, st) * smoothstep(.35, .65, a) * k); }`); }; m.customProgramCacheKey = () => 'worn' + key; return m; };
  return MATS = {
    stone: worn({ roughness: .9 }, 1, 'a'), paint: worn({ roughness: .8 }, .35, 'b'),
    tile: worn({ map: ph.clay, normalMap: ph.clay_n, color: new THREE.Color(1.9, 1.9, 1.9), roughness: .85 }, .8, 'c'),
    relief: worn({ map: relief, bumpMap: relief, bumpScale: 1.4, roughness: .85 }, .7, 'd'),
    gilt: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, map: relief, bumpMap: relief, bumpScale: 1.4, roughness: .5, metalness: .3 }),
    gold: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .36, metalness: .6 }),
    niche: worn({ map: nicheMap(), roughness: .9 }, .5, 'e'),
    glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .12, metalness: .2 }),
    leaf: worn({ roughness: 1 }, 1, 'f'),
    lamp: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .4, emissive: '#fff2d8', emissiveIntensity: .35 })
  };
}
export class Kit {
  constructor(scene, x, z, ry, solids) { this.scene = scene; this.solids = solids; this.M = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z); this.root = this.M.clone(); this.inv = this.root.clone().invert(); this.g = {}; this.tris = 0; this.col = new Map(); }
  at(x, y, z, ry, fn) { const keep = this.M; this.M = keep.clone().multiply(new THREE.Matrix4().makeRotationY(ry || 0).setPosition(x, y, z)); fn(); this.M = keep; }
  add(mat, col, geo, x = 0, y = 0, z = 0, ry = 0, sc = 1) {
    const b = this.g[mat] ||= { p: [], n: [], u: [], c: [] }, g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, L = this.L ||= new THREE.Matrix4(), v = new THREE.Vector3(); // stored in the place's own frame
    L.makeRotationY(ry); if (sc !== 1) L.scale(v.setScalar(sc)); L.setPosition(x, y, z).premultiply(this.M).premultiply(this.inv); let k = this.col.get(col); if (!k) { const c = new THREE.Color(col); this.col.set(col, k = [c.r, c.g, c.b]); }
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(L); b.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).transformDirection(L); b.n.push(v.x, v.y, v.z); b.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); b.c.push(k[0], k[1], k[2]); }
  }
  box(mat, col, w, h, d, x, y, z, ry = 0) { // y is the underside
    const g = new THREE.BoxGeometry(w, h, d); if (mat === 'relief' || mat === 'gilt' || mat === 'niche') { const u = g.attributes.uv, s = mat === 'niche' ? 3 : 1.8; for (let i = 0; i < u.count; i++) { const f = i >> 2, W = f < 2 ? d : w, H = f === 2 || f === 3 ? d : h; u.setXY(i, u.getX(i) * W / s, u.getY(i) * H / s); } } this.add(mat, col, g, x, y + h / 2, z, ry);
  }
  cyl(mat, col, r1, r0, h, x, y, z, n = 10) { this.add(mat, col, new THREE.CylinderGeometry(r1, r0, h, n), x, y + h / 2, z); }
  lathe(mat, col, pts, x, y, z, n = 10, sc = 1, ry = 0) { const g = new THREE.LatheGeometry(pts.map(p => V2(p[0], p[1])), n); this.add(mat, col, n <= 4 ? facet(g.rotateY(Math.PI / 4)) : g, x, y, z, ry, sc); }
  ball(mat, col, r, x, y, z, sy = 1, n = 10) { this.add(mat, col, new THREE.SphereGeometry(r, n, Math.max(5, n * .7 | 0)).scale(1, sy, 1), x, y, z); }
  plate(mat, col, pts, depth, x = 0, y = 0, z = 0, ry = 0, holes = [], seg = 12) { const s = new THREE.Shape(pts.map(p => V2(p[0], p[1]))); s.holes = holes; const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: seg }); if (mat === 'relief' || mat === 'gilt') { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 1.8, u.getY(i) / 1.8); } this.add(mat, col, g, x, y, z, ry); }
  quad(mat, col, a, b, c, d, u = [0, 0, 1, 1]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([u[0], u[1], u[2], u[1], u[2], u[3], u[0], u[1], u[2], u[3], u[0], u[3]], 2)); g.computeVertexNormals(); this.add(mat, col, g); }
  // sloping ring between two rectangles [half x, half z] at two heights
  ring(mat, col, o, yo, i, yi, s = .28) { const D = Math.hypot(o[0] - i[0], yi - yo) * s, c = [[-1, 1], [1, 1], [1, -1], [-1, -1]]; for (let k = 0; k < 4; k++) { const [ax, az] = c[k], [bx, bz] = c[(k + 1) % 4], L = (k % 2 ? o[1] : o[0]) * 2 * s, m = (L - (k % 2 ? i[1] : i[0]) * 2 * s) / 2; const g = new THREE.BufferGeometry(), A = [ax * o[0], yo, az * o[1]], B = [bx * o[0], yo, bz * o[1]], C = [bx * i[0], yi, bz * i[1]], E = [ax * i[0], yi, az * i[1]]; g.setAttribute('position', new THREE.Float32BufferAttribute([...A, ...B, ...C, ...A, ...C, ...E], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, L, 0, L - m, D, 0, 0, L - m, D, m, D], 2)); g.computeVertexNormals(); this.add(mat, col, g); } }
  rim(mat, col, hx, hz, y, h, t) { for (const s of [1, -1]) { this.box(mat, col, hx * 2 + t, h, t, 0, y, s * hz); this.box(mat, col, t, h, hz * 2 - t, s * hx, y, 0); } }
  // things repeated along the edge of a rectangle; fn(x, z, facing, i)
  round(hx, hz, step, fn, corners = true) { for (const [L, D, a] of [[hx, hz, 0], [hz, hx, Math.PI / 2], [hx, hz, Math.PI], [hz, hx, -Math.PI / 2]]) { const n = Math.max(1, Math.round(L * 2 / step)); for (let i = corners ? 0 : .5; i < n; i++) { const t = -L + L * 2 * i / n; fn(t * Math.cos(a) + D * Math.sin(a), -t * Math.sin(a) + D * Math.cos(a), a, i); } } }
  world(x, z) { const v = new THREE.Vector3(x, 0, z).applyMatrix4(this.M); return [v.x, v.z]; }
  solid(...p) { this.solids.poly(p.map(q => this.world(...q))); }
  block(hx, hz, x = 0, z = 0) { this.solid([x - hx, z - hz], [x + hx, z - hz], [x + hx, z + hz], [x - hx, z + hz]); }
  wall(a, b) { this.solids.wall(this.world(...a), this.world(...b)); }
  done(mats, flat = []) { for (const k in this.g) { const b = this.g[k], g = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', b.p, 3], ['normal', b.n, 3], ['uv', b.u, 2], ['color', b.c, 3]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); g.computeBoundingSphere(); const m = new THREE.Mesh(g, mats[k]); m.applyMatrix4(this.root); m.castShadow = !flat.includes(k); m.receiveShadow = true; this.scene.add(m); this.tris += b.p.length / 9; } this.g = {}; return this.tris; }
}
export const flameShape = [[-.16, 0], [-.13, .3], [-.04, .65], [.2, 1.08], [.66, 1.45], [.38, .98], [.18, .62], [.12, .3], [.16, 0]];
// Lao roof: swept gable in overlapping tiers along z, above a hipped skirt
export function laoRoof(k, { hl, hw, y, H, tiers = [[1, 0], [.8, .55], [.58, 1.1]], tile, tile2 = tile, edge = '#7d2418', trim = '#c9973a', ped = '#b08a3c', pedMat = 'gilt', flame = '#d9a93c', horn = 1, spike = 0, inset = .7 }) {
  const up = [[0, 1], [.17, .73], [.37, .53], [.6, .4]], lo = [[.54, .43], [.75, .19], [1, 0]], F = new THREE.ExtrudeGeometry(new THREE.Shape(flameShape.map(p => V2(...p))), { depth: .14, bevelEnabled: false }).translate(0, 0, -.07).rotateY(-Math.PI / 2);
  for (const [kl, lift] of tiers) { const L = hl * kl, Y = y + lift, P = ([w, q], s, z, e = 0) => [s * w * hw, Y + q * H + e, z];
    for (const s of [1, -1]) for (const [prof, c, L2] of [[lo, tile2, L], [up, tile, L + .25]]) { let v = 0; for (let i = 1; i < prof.length; i++) { const a = prof[i - 1], b = prof[i], d = Math.hypot((a[0] - b[0]) * hw, (a[1] - b[1]) * H) * .28; k.quad('tile', c, P(b, s, -L2), P(b, s, L2), P(a, s, L2), P(a, s, -L2), [0, v, L2 * .56, v + d]); v += d;
      for (const m of [1, -1]) { const z = m * (L2 + .03), zi = m * (L2 - .22); k.quad('paint', edge, P(b, s, z, -.3), P(a, s, z, -.3), P(a, s, z, .1), P(b, s, z, .1)); k.quad('paint', edge, P(b, s, z, -.3), P(a, s, z, -.3), P(a, s, zi, -.3), P(b, s, zi, -.3)); k.quad('gold', trim, P(b, s, z, .1), P(a, s, z, .1), P(a, s, z, .24), P(b, s, z, .24)); k.quad('gold', trim, P(b, s, z, .24), P(a, s, z, .24), P(a, s, zi, .24), P(b, s, zi, .24)); } }
      k.box('paint', edge, .1, .2, L2 * 2, s * prof[prof.length - 1][0] * hw, Y + prof[prof.length - 1][1] * H - .22, 0); }
    for (const m of [1, -1]) { const z = m * (L - inset), pr = [...lo.slice(1).reverse(), ...up.slice().reverse()]; for (let i = 1; i < pr.length; i++) { const a = pr[i - 1], b = pr[i]; k.quad(pedMat, ped, [-a[0] * hw, Y + a[1] * H - .1, z], [a[0] * hw, Y + a[1] * H - .1, z], [b[0] * hw, Y + b[1] * H - .1, z], [-b[0] * hw, Y + b[1] * H - .1, z], [-a[0] * hw / 1.8, a[1] * H / 1.8, a[0] * hw / 1.8, b[1] * H / 1.8]); }
      const ry = m > 0 ? 0 : Math.PI, f = F.clone().rotateY(ry); k.add('gold', flame, f, 0, Y + H, m * L, 0, horn * 1.25); for (const s of [1, -1]) { k.add('gold', flame, f, s * hw, Y, m * L, 0, horn * .75); k.add('gold', flame, f, s * hw * .6, Y + H * .4, m * (L + .2), 0, horn * .6); } if (spike) k.cyl('gold', flame, .02, .07, spike, 0, Y + H + .3, m * (L + .1), 5); }
    k.box('tile', tile, .34, .26, L * 2 + .4, 0, Y + H - .06, 0); }
}
export { V2 };
