// Turns data/osm.json into public/city.json.
// Output units: decimetres, x = east, z = south, origin near the Presidential Palace end of Lane Xang Avenue.
import fs from 'fs';
const els = JSON.parse(fs.readFileSync('data/osm.json', 'utf8')).elements;
const LAT0 = 17.964, LON0 = 102.611, KX = 105890, KY = 110680;
const P = g => g && [(g.lon - LON0) * KX, -(g.lat - LAT0) * KY];
const dm = pts => pts.flatMap(p => [Math.round(p[0] * 10), Math.round(p[1] * 10)]);
const hash = n => { let h = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const ring = g => { // closed OSM ring -> open ring, counter-clockwise seen from above (north up)
  if (!g || g.length < 4 || g.some(q => !q)) return null;
  let p = g.map(P); p.pop();
  p = p.filter((q, i) => { const r = p[(i + 1) % p.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > .15; });
  if (p.length < 3) return null;
  if (area(p) > 0) p.reverse();
  return p;
};
const centre = p => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
const inside = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = dx * dx + dz * dz || 1e-9; const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l)); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); };
const byId = id => els.find(e => e.id === id);

// The riverside: the boardwalk is the edge of the city, the river polygon gives the low-water line.
let quay = byId(202255831).geometry.filter(Boolean).map(P);
quay = quay.map((q, i) => { const a = quay[Math.max(0, i - 2)], b = quay[Math.min(quay.length - 1, i + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [q[0] - (b[1] - a[1]) / l * 9, q[1] + (b[0] - a[0]) / l * 9]; }); // railing stands on the river side of the walk
quay.unshift([-2600, -760]); quay.push([520, 1640], [1000, 2700]);
const river = byId(215650);
let bank = [];
for (const m of river.members) { const g = (m.geometry || []).filter(Boolean).map(P); if (m.role === 'outer' && g.length > 1 && g.some(q => Math.hypot(q[0] + 1004, q[1] - 516) < 2)) bank = bank.concat(g); }
bank = bank.filter((q, i) => bank.findIndex(r => Math.hypot(r[0] - q[0], r[1] - q[1]) < 1) === i).sort((a, b) => a[0] - b[0]);
bank.unshift([-2700, 60]); bank.push([420, 2700]);
const landPoly = [...quay, [5000, 2700], [5000, -5000], [-5000, -5000], [-5000, -760]];
const onLand = q => inside(q[0], q[1], landPoly);

const W = { trunk: 9.6, primary: 10, secondary: 9, tertiary: 8, trunk_link: 6, primary_link: 6, secondary_link: 6, tertiary_link: 6, residential: 6, unclassified: 6, service: 4, pedestrian: 5, track: 3, footway: 2.4, path: 1.6, steps: 2.2 };
const RANK = { trunk: 5, primary: 4, secondary: 4, tertiary: 3, residential: 2, unclassified: 2, service: 1 };
const roads = [];
for (const e of els) {
  const t = e.tags || {}; if (e.type !== 'way' || !t.highway || !W[t.highway] || t.area === 'yes' || t.tunnel) continue;
  let run = []; const runs = [run];
  for (const g of e.geometry) { const q = P(g); if (q && (onLand(q) || e.id === 202255831)) run.push(q); else if (run.length) runs.push(run = []); }
  const lo = t['name:lo'] || (/[\u0e80-\u0eff]/.test(t.name || '') ? t.name : ''), en = t['name:en'] || (/^[\x20-\u024f]+$/.test(t.name || '') ? t.name : '');
  for (const p of runs) if (p.length > 1) roads.push({ p, w: +t.width && +t.width < 20 ? +t.width : t.oneway === 'yes' && t.highway === 'tertiary' ? 7 : W[t.highway], k: RANK[t.highway] || (/_link/.test(t.highway) ? 3 : 0), lo, en, o: t.oneway === 'yes' ? 1 : 0, u: /unpaved|dirt|gravel|ground|compacted/.test(t.surface || '') ? 1 : 0 });
}
const CELL = 40, grid = new Map();
roads.forEach(r => { if (r.k < 1) return; for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20); for (let s = 0; s <= n; s++) { const k = Math.floor((a[0] + (b[0] - a[0]) * s / n) / CELL) + ',' + Math.floor((a[1] + (b[1] - a[1]) * s / n) / CELL); if (!grid.has(k)) grid.set(k, new Set()); grid.get(k).add([r, a, b]); } } });
const nearRoad = (x, z, min = 1) => { let best = [99, null]; const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [r, a, b] of grid.get((cx + i) + ',' + (cz + j)) || []) { if (r.k < min) continue; const d = segD(x, z, a, b) - r.w / 2; if (d < best[0]) best = [d, r]; } return best; };

const compounds = [], buildings = [], green = [], water = [], trees = [], pois = [];
for (const e of els) {
  const t = e.tags || {};
  if (e.type === 'node') {
    const q = P(e); if (!onLand(q)) continue;
    if (t.natural === 'tree') trees.push(q);
    else if (t.name && (t.shop || t.amenity || t.tourism)) pois.push({ q, n: (t['name:en'] || t.name).slice(0, 30), lo: /[\u0e80-\u0eff]/.test(t.name) ? t.name.slice(0, 30) : '' });
    continue;
  }
  if (e.type !== 'way' || t.building || t.highway) continue;
  const p = ring(e.geometry); if (!p || !onLand(centre(p))) continue;
  if (t.amenity === 'place_of_worship') compounds.push(p);
  if (t.natural === 'water') water.push(p);
  else if (t.natural === 'sand') green.push({ k: 2, p });
  else if (t.landuse === 'forest' || t.natural === 'wood' || t.natural === 'scrub') green.push({ k: 1, p });
  else if (t.leisure || t.landuse === 'grass' || t.natural === 'grassland') green.push({ k: 0, p });
}
const SKIP = new Set([41566774, 651007059]); // Patuxai and That Dam are modelled by hand
for (const e of els) {
  const t = e.tags || {}; if (!t.building || t.building === 'roof' || t.building === 'construction' || SKIP.has(e.id)) continue;
  if (e.type === 'relation') {
    const rings = e.members.map(m => [m.role, ring(m.geometry)]).filter(x => x[1]);
    if (e.id === 946799) { // Wat Si Saket: a cloister of four wings round the ordination hall
      const [out, inn, sim] = rings.map(x => x[1]);
      out.forEach((a, i) => { const b = out[(i + 1) % 4]; const near = q => inn.reduce((m, r) => Math.hypot(r[0] - q[0], r[1] - q[1]) < Math.hypot(m[0] - q[0], m[1] - q[1]) ? r : m); buildings.push({ id: e.id + i, p: [a, b, near(b), near(a)], s: 4, h: 4 }); });
      buildings.push({ id: e.id, p: sim, s: 3, h: 7 });
    } else for (const [r, p] of rings) if (r === 'outer') buildings.push({ id: e.id, p, t });
    continue;
  }
  const p = ring(e.geometry); if (p && Math.abs(area(p)) > 9) buildings.push({ id: e.id, p, t });
}
let out = [];
for (const b of buildings) {
  const c = centre(b.p); if (!onLand(c)) continue;
  b.c = c; b.a = Math.abs(area(b.p)); const t = b.t || {}, r = hash(b.id), nm = (t['name:en'] || '') + ' ' + (t.name || '');
  const [d, rd] = nearRoad(c[0], c[1], 2); b.comp = compounds.findIndex(q => inside(c[0], c[1], q));
  // Front: the longest edge among those closest to a street
  let best = 1e9; b.f = 0;
  b.p.forEach((a, i) => { const q = b.p[(i + 1) % b.p.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); if (l < 3) return; const nx = -(q[1] - a[1]) / l, nz = (q[0] - a[0]) / l; const s = nearRoad((a[0] + q[0]) / 2 + nx * 2, (a[1] + q[1]) / 2 + nz * 2)[0] - Math.min(l, 14) * .25; if (s < best) { best = s; b.f = i; } });
  if (b.s === undefined) {
    if (b.id === 37886432) { b.s = 5; b.h = 13; }
    else if (/(^|\s)(wat|vat|ho phra|ວັດ)/i.test(nm) || t.building === 'temple') { b.s = 3; b.h = b.a > 500 ? 8 : 6.5; }
    else if (b.comp >= 0) { b.s = 4; b.h = b.a > 150 ? 6.4 : 3.6; }
    else {
      const lv = parseFloat(t['building:levels']);
      const main = rd && rd.k >= 3 && d < 22;
      let fl = lv || (b.a < 45 ? 1 : b.a < 420 ? (main ? 2 + Math.floor(r * 2.6) : 1 + Math.floor(r * 2.3)) : b.a < 1400 ? 2 + Math.floor(r * 3.2) : 3 + Math.floor(r * 3));
      if (!lv && /warehouse|industrial|garage|service/.test(t.building)) fl = 1;
      b.h = +parseFloat(t.height) || fl * 3.4;
      b.s = b.a > 700 || fl > 5 ? 2 : d < 13 && b.a > 25 ? 1 : 0; // 2 modern, 1 shophouse, 0 villa
    }
  }
  out.push(b);
}
// The largest hall of a compound that has no named temple becomes the temple
compounds.forEach((_, i) => { const m = out.filter(b => b.comp === i); if (m.length && !m.some(b => b.s === 3)) { const g = m.reduce((x, y) => x.a > y.a ? x : y); g.s = 3; g.h = 7; } });
let signs = 0;
for (const o of pois) {
  let best = null, bd = 16;
  for (const b of out) { if (Math.abs(b.c[0] - o.q[0]) > 60 || Math.abs(b.c[1] - o.q[1]) > 60 || b.s > 2) continue; let d = inside(o.q[0], o.q[1], b.p) ? 0 : 1e9; if (d) b.p.forEach((a, i) => d = Math.min(d, segD(o.q[0], o.q[1], a, b.p[(i + 1) % b.p.length]))); if (d < bd) { bd = d; best = b; } }
  if (!best) continue;
  const a = best.p[best.f], q = best.p[(best.f + 1) % best.p.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]);
  best.g ||= []; if (best.g.length < Math.max(1, Math.floor(l / 4.5))) { best.g.push([o.n, o.lo === o.n ? '' : o.lo]); signs++; }
  if (best.s === 0) best.s = 1;
}
const box = q => q[0] > -1700 && q[0] < 1800 && q[1] > -1560 && q[1] < 1700;
out = out.filter(b => box(b.c));
const city = {
  buildings: out.map(b => ({ p: dm(b.p), h: Math.round(b.h * 10), s: b.s, f: b.f, r: Math.round(hash(b.id + 7) * 1000), ...(b.g && { g: b.g }) })),
  roads: roads.map(r => ({ p: dm(r.p), w: Math.round(r.w * 10), k: r.k, ...(r.lo && { lo: r.lo }), ...(r.en && { en: r.en }), ...(r.o && { o: 1 }), ...(r.u && { u: 1 }) })),
  trees: dm(trees), green: green.map(g => ({ k: g.k, p: dm(g.p) })), water: water.map(dm), compounds: compounds.map(dm), quay: dm(quay), bank: dm(bank)
};
fs.writeFileSync('public/city.json', JSON.stringify(city));
const n = {}; out.forEach(b => n[b.s] = (n[b.s] || 0) + 1);
console.log({ buildings: out.length, styles: n, roads: roads.length, green: green.length, water: water.length, signs, trees: trees.length, compounds: compounds.length, bank: bank.length, kB: fs.statSync('public/city.json').size >> 10 });
