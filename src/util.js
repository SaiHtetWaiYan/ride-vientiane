import * as THREE from 'three';
export const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i] / 10, a[i + 1] / 10]); return o; };
export const inside = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
export const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
export const triangulate = p => THREE.ShapeUtils.triangulateShape(p.map(q => new THREE.Vector2(q[0], -q[1])), []);

// Collects quads and triangles into one buffer geometry
export class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  vert(x, y, z, nx, ny, nz, u, v, c) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); this.c.push(c[0], c[1], c[2]); return this.p.length / 3 - 1; }
  // a b c d counter-clockwise seen from the front; uv = [u0, v0, u1, v1] with a at (u0, v0)
  quad(a, b, c, d, uv, col) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const k = this.vert(...a, nx, ny, nz, uv[0], uv[1], col); this.vert(...b, nx, ny, nz, uv[2], uv[1], col); this.vert(...c, nx, ny, nz, uv[2], uv[3], col); this.vert(...d, nx, ny, nz, uv[0], uv[3], col);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  tri(a, b, c, uv, col) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const k = this.vert(...a, nx, ny, nz, uv[0], uv[1], col); this.vert(...b, nx, ny, nz, uv[2], uv[3], col); this.vert(...c, nx, ny, nz, uv[4], uv[5], col); this.i.push(k, k + 1, k + 2);
  }
  // Box between y0 and y1, standing on the oriented rectangle: centre, unit axis, half sizes
  box(cx, cz, ax, az, hl, hw, y0, y1, uv, col) {
    const q = [[-hl, hw], [hl, hw], [hl, -hw], [-hl, -hw]].map(([l, w]) => [cx + ax * l - az * w, cz + az * l + ax * w]);
    for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; this.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], uv, col); }
    this.quad(...q.map(c => [c[0], y1, c[1]]), uv, col); this.quad(...q.map(c => [c[0], y0, c[1]]).reverse(), uv, col);
  }
  get empty() { return !this.i.length; }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i);
    g.computeBoundingSphere(); return g;
  }
}
// Smallest enclosing rectangle aligned with one of the edges
export function obb(p) {
  let best = null;
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .5) return;
    const ax = (b[0] - a[0]) / l, az = (b[1] - a[1]) / l; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const q of p) { const u = q[0] * ax + q[1] * az, v = -q[0] * az + q[1] * ax; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const s = (u1 - u0) * (v1 - v0);
    if (!best || s < best.s) { const u = (u0 + u1) / 2, v = (v0 + v1) / 2; best = { s, cx: u * ax - v * az, cz: u * az + v * ax, ax, az, hl: (u1 - u0) / 2, hw: (v1 - v0) / 2 }; }
  });
  if (best && best.hw > best.hl) best = { ...best, ax: -best.az, az: best.ax, hl: best.hw, hw: best.hl };
  return best;
}
export const mergeGeos = list => { // non-indexed merge of coloured THREE geometries: [geometry, color]
  const p = [], n = [], c = [];
  for (const [g0, col] of list) { const g = g0.index ? g0.toNonIndexed() : g0; const k = new THREE.Color(col); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(k.r, k.g, k.b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeBoundingSphere(); return g;
};

// Solid things the rider bumps into
export class Solids {
  constructor() { this.m = new Map(); this.C = 12; }
  put(x, z, o) { if (this.tag) o.tag = this.tag; /* what it is: wall, tree, parked car... */ const k = Math.floor(x / this.C) * 100003 + Math.floor(z / this.C); let l = this.m.get(k); if (!l) this.m.set(k, l = []); if (l[l.length - 1] !== o) l.push(o); }
  wall(a, b) { const o = [a[0], a[1], b[0], b[1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) || 1; for (let i = 0; i <= n; i++) this.put(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, o); return o; }
  removeWall(wall) {
    const cells = new Set();
    const steps = Math.ceil(Math.hypot(wall[2]-wall[0], wall[3]-wall[1]) / 4) || 1;
    for (let i = 0; i <= steps; i++) {
      const x = wall[0] + (wall[2]-wall[0])*i/steps;
      const z = wall[1] + (wall[3]-wall[1])*i/steps;
      cells.add(Math.floor(x/this.C)*100003 + Math.floor(z/this.C));
    }
    for (const key of cells) this.m.set(key, this.m.get(key).filter(item => item !== wall));
  }
  poly(p) { p.forEach((a, i) => this.wall(a, p[(i + 1) % p.length])); }
  post(x, z, r) { this.put(x, z, [x, z, x, z, r]); }
  push(q, r) { // moves q = {x, z} out of everything; returns how hard it was hit
    let hit = 0; const cx = Math.floor(q.x / this.C), cz = Math.floor(q.z / this.C);
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of this.m.get((cx + i) * 100003 + cz + j) || []) {
      const dx = s[2] - s[0], dz = s[3] - s[1], l = dx * dx + dz * dz || 1; const t = Math.max(0, Math.min(1, ((q.x - s[0]) * dx + (q.z - s[1]) * dz) / l));
      const ex = q.x - s[0] - t * dx, ez = q.z - s[1] - t * dz, d = Math.hypot(ex, ez), R = r + (s[4] || 0);
      if (d < R && d > 1e-6) { q.x += ex / d * (R - d); q.z += ez / d * (R - d); hit = Math.max(hit, R - d); this.last = s; }
    }
    return hit;
  }
}
export function roadIndex(roads) {
  const C = 40, m = new Map();
  roads.forEach(r => { for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], s = [a, b, r], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20) || 1; let last; for (let j = 0; j <= n; j++) { const k = Math.floor((a[0] + (b[0] - a[0]) * j / n) / C) * 100003 + Math.floor((a[1] + (b[1] - a[1]) * j / n) / C); if (k === last) continue; last = k; if (!m.has(k)) m.set(k, []); m.get(k).push(s); } } });
  return (x, z, test) => { // nearest road: { d: distance to its edge, r, x, z, dx, dz }
    const cx = Math.floor(x / C), cz = Math.floor(z / C); let best = null;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [a, b, r] of m.get((cx + i) * 100003 + cz + j) || []) {
      if (test && !test(r)) continue; const dx = b[0] - a[0], dz = b[1] - a[1], l = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l));
      const px = a[0] + t * dx, pz = a[1] + t * dz, d = Math.hypot(x - px, z - pz) - r.w / 2; if (!best || d < best.d) { const L = Math.sqrt(l); best = { d, r, x: px, z: pz, dx: dx / L, dz: dz / L }; }
    }
    return best;
  };
}

// Draws only the instances near the camera. `all` holds [x, z, matrix, colour?].
export function nearOnly(im, all, reach) {
  let lx = 1e9, lz = 1e9, high = null; im.frustumCulled = false;
  return (x, z, h = 0, skip, force) => { const up = h > 25; if (!force && up === high && Math.hypot(x - lx, z - lz) < 12) return; lx = x; lz = z; high = up; let n = 0; for (const o of all) { if (!up && Math.hypot(o[0] - x, o[1] - z) > reach || skip && skip(o)) continue; im.setMatrixAt(n, o[2]); if (o[3]) im.setColorAt(n, o[3]); n++; } im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; };
}
// True when something is far enough outside the view that neither it nor its shadow shows
export const behind = (dx, dz, d, a) => a !== null && a !== undefined && d > 9 && dx * Math.sin(a) + dz * Math.cos(a) < d * .15;
