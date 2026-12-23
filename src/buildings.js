import {night} from './weather.js';
import * as THREE from 'three';
import { Geo, area, inside, obb, rng, triangulate } from './util.js';
import { F, BAYS, band, facades, signAtlas } from './textures.js';
const C = (h, s, l) => { const c = new THREE.Color().setHSL(h, s, l); return [c.r, c.g, c.b]; }, hex = s => { const c = new THREE.Color(s); return [c.r, c.g, c.b]; };
const WALLS = ['#d8cfbc', '#dcd8cf', '#d1bd95', '#cfc3a9', '#bfc4bb', '#c9ae8c', '#b3bcba', '#d6c69e', '#bfab9b', '#d2cfc6', '#b5b1a6', '#c49d76', '#afb9a5', '#dcd6c9', '#a8a399'].map(hex);
const TILE = ['#8a4a37', '#74402f', '#93553f', '#623a2e', '#594539', '#7d4e3d'].map(hex), METAL = ['#8d9aa0', '#a9adab', '#5f7f93', '#7f9a86', '#9a5b48', '#b7b2a6', '#4f6f86'].map(hex);
const AWN = ['#33543f', '#7d352b', '#33506b', '#ad8a45', '#b9b4a6', '#5f3a4c', '#9c5c36'].map(hex), white = [1, 1, 1];
const TEMPLE = [[hex('#8e3b24'), hex('#36563f')], [hex('#97502f'), hex('#a87533')], [hex('#7a3125'), hex('#a26c31')]];

const OWN = [[-117, 188, 25], [51, 255, 12], [41, 100, 8], [2, 96, 6], [56, 81, 5], [27, 89, 5], [28, 118, 5], [57, 111, 5], [772.1, 798.1, 3], [773.6, 805.8, 3]];
export function buildBuildings(scene, city, solids, noise, ph) {
  const weather = (m, wall) => { m.onBeforeCompile = s => { s.uniforms.uNight=night;
    if(wall) s.fragmentShader='uniform float uNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      float pane=1.-smoothstep(.17,.61,texture2D(roughnessMap,vRoughnessMapUv).g);
      float room=fract(sin(dot(floor(vMapUv*vec2(${BAYS}.0,16.)),vec2(39.5,17.4)))*178.23);
      totalEmissiveRadiance+=uNight*pane*step(.45,room)*vec3(1.,.54,.18)*(.42+sampledDiffuseColor.r*3.);
    `);
    s.uniforms.uNoise = { value: noise }; s.uniforms.uPl = { value: ph.plaster }; s.uniforms.uPn = { value: ph.plaster_n }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNoise, uPl, uPn; varying vec3 vP; float plm = 0.;').replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 an = abs(normalize(cross(dFdx(vP), dFdy(vP)))); vec2 w = an.y > .6 ? vP.xz : vec2(vP.x * an.z + vP.z * an.x, vP.y); float a = texture2D(uNoise, w * .045).r, b = texture2D(uNoise, w * .33).r, st = texture2D(uNoise, vec2(w.x * .4, w.y * .022)).r;
        diffuseColor.rgb *= (.66 + .62 * a) * (.86 + .28 * b); ${wall ? 'plm = smoothstep(.16, .42, sampledDiffuseColor.g) * step(an.y, .6); diffuseColor.rgb *= mix(vec3(1.), pow(texture2D(uPl, w * .42).rgb / .45, vec3(1.7)), plm);' : ''} if (an.y < .6) { diffuseColor.rgb *= mix(1., .68, smoothstep(.5, .72, st)); float gd = 1. - smoothstep(0., .5 + 1.5 * b, vP.y); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.5, .43, .34), gd * .75); } }`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      ${wall ? 'if (plm > .01) { vec3 gn = normalize(cross(dFdx(vP), dFdy(vP))), an = abs(gn); vec2 w = vec2(vP.x * an.z + vP.z * an.x, vP.y), nn = texture2D(uPn, w * .42).xy * 2. - 1.; vec3 tg = normalize(cross(vec3(0., 1., 0.), gn)); normal = normalize(normal + (viewMatrix * vec4(tg * nn.x + vec3(0., nn.y, 0.), 0.)).xyz * plm * .8); }' : ''}`); }; m.customProgramCacheKey = () => 'weather' + !!wall; return m; };
  const { map, rough } = facades(), wallM = weather(new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: .09, roughnessMap: rough, vertexColors: true, side: THREE.DoubleSide }), true), tileM = weather(new THREE.MeshStandardMaterial({ map: ph.clay, normalMap: ph.clay_n, color: new THREE.Color(1.9, 1.9, 1.9), vertexColors: true, roughness: .85, side: THREE.DoubleSide })), metM = weather(new THREE.MeshStandardMaterial({ map: ph.iron, normalMap: ph.iron_n, normalScale: new THREE.Vector2(1.5, 1.5), color: new THREE.Color(1.7, 1.7, 1.7), vertexColors: true, roughness: .55, metalness: .3, side: THREE.DoubleSide }));
  const goldM = new THREE.MeshStandardMaterial({ color: '#d9a136', roughness: .32, metalness: .75, side: THREE.DoubleSide, vertexColors: true });
  city.shelters=[];
  const chunks = new Map(), CH = 200, tanks = [], signs = [];
  const chunk = (x, z) => { const k = Math.floor(x / CH) + ',' + Math.floor(z / CH); let c = chunks.get(k); if (!c) chunks.set(k, c = { w: new Geo(), t: new Geo(), m: new Geo(), g: new Geo(), s: [] }); return c; };

  const hip = (g, o, y, over, pitch, gable, col, wall, wcol, scale = .28) => {
    const L = o.hl + over, W = o.hw + over, H = W * pitch, R = gable ? L : Math.max(.01, L - W), at = (l, w, yy) => [o.cx + o.ax * l - o.az * w, yy, o.cz + o.az * l + o.ax * w];
    const e = y - over * pitch * .6, sl = Math.hypot(W, H) * scale;
    g.quad(at(-L, W, e), at(L, W, e), at(R, 0, e + H), at(-R, 0, e + H), [0, 0, L * 2 * scale, sl], col); g.quad(at(L, -W, e), at(-L, -W, e), at(-R, 0, e + H), at(R, 0, e + H), [0, 0, L * 2 * scale, sl], col);
    if (!gable) for (const s of [1, -1]) g.tri(at(s * L, s * W, e), at(s * L, -s * W, e), at(s * R, 0, e + H), [0, 0, W * 2 * scale, 0, W * scale, sl], col);
    else { const [v0, v1] = band(gable === 2 ? F.GOLD : F.BLANK), h2 = (o.hw) * pitch; for (const s of [1, -1]) wall.tri(at(s * o.hl, s * o.hw, y), at(s * o.hl, -s * o.hw, y), at(s * o.hl, 0, y + h2), [0, v0, .25, v0, .12, v1], wcol); }
    return e + H;
  };
  // Lao temple: stacked, swept roofs with gilded flames on the ridge
  const temple = (c, b, o, h, r) => {
    const cols = TEMPLE[b.r % 3], big = Math.min(1.25, o.hw / 7 + .35), at = (l, w, y) => [o.cx + o.ax * l - o.az * w, y, o.cz + o.az * l + o.ax * w];
    const tiers = [[1, 1, 0], [.8, .8, .16], [.6, .6, .32]]; let top = 0; const steep = 1.25;
    for (const [kl, , lift] of tiers) {
      const L = o.hl * kl + 1.1, W = o.hw + 1.4, y0 = h - .7 + lift * o.hw * .55, H = o.hw * steep, prof = [[1, 0], [.62, .26], [.34, .55], [0, 1]]; // curved slope
      for (const s of [1, -1]) for (let i = 0; i < 3; i++) { const [w0, q0] = prof[i], [w1, q1] = prof[i + 1], a = at(-L * s, W * w0 * s, y0 + H * q0), bb = at(L * s, W * w0 * s, y0 + H * q0), cc = at(L * s, W * w1 * s, y0 + H * q1), d = at(-L * s, W * w1 * s, y0 + H * q1); c.t.quad(a, bb, cc, d, [0, q0 * 3, L * .7, q1 * 3], i === 0 ? cols[1] : cols[0]); }
      for (const s of [1, -1]) { // gable, gilded edge, and finials
        const l = s * (L - .35), [v0, v1] = band(F.GOLD); for (let i = 0; i < 3; i++) { const [w0, q0] = prof[i], [w1, q1] = prof[i + 1]; const P = [at(l, -s * -W * .93 * w0, y0 + H * q0 * .97), at(l, -s * W * .93 * w0, y0 + H * q0 * .97), at(l, -s * W * .93 * w1, y0 + H * q1 * .97), at(l, s * W * .93 * w1, y0 + H * q1 * .97)]; c.w.quad(...P, [0, v0 + (v1 - v0) * q0, .5 * w0 + .01, v0 + (v1 - v0) * q1], white); }
        for (const m of [1, -1]) for (let i = 0; i < 3; i++) { const [w0, q0] = prof[i], [w1, q1] = prof[i + 1], e = s * (L + .06); c.g.quad(at(e, m * W * w0, y0 + H * q0 - .12), at(e, m * W * w1, y0 + H * q1 - .12), at(e, m * W * w1, y0 + H * q1 + .22), at(e, m * W * w0, y0 + H * q0 + .22), [0, 0, 1, 1], white); }
        const flame = (w, y, k) => { c.g.tri(at(s * (L - .25), w, y - .1), at(s * (L + .25), w, y - .1), at(s * (L + .95 * k), w, y + 1.5 * k), [0, 0, 1, 0, 1, 1], white); }; flame(0, y0 + H, big * 1.3); for (const m of [1, -1]) flame(m * W, y0, big * .8);
      } top = y0 + H;
    }
    const n = 7; for (let i = 0; i < n; i++) { const k = 1 - Math.abs(i - 3) / 4.2, l = (i - 3) * .55 * big; c.g.box(...[at(l, 0, 0)[0], at(l, 0, 0)[2]], o.ax, o.az, .09, .09, top, top + .5 + 2.1 * k * big, [0, 0, 1, 1], white); }
    // Colonnade
    const [v0, v1] = band(F.WHITE), gold = hex('#c99a3a'); for (const m of [1, -1]) { const N = Math.max(3, Math.round(o.hl / 1.9)); for (let i = 0; i <= N; i++) { const p = at(-o.hl + o.hl * 2 * i / N, m * (o.hw + .9), 0); c.w.box(p[0], p[2], o.ax, o.az, .22, .22, 0, h - .3, [0, v0, .1, v1], white); c.w.box(p[0], p[2], o.ax, o.az, .29, .29, h - 1.1, h - .5, [0, v0, .1, v1], gold); } }
    c.w.box(o.cx, o.cz, o.ax, o.az, o.hl + 1.5, o.hw + 1.5, 0, .45, [0, v0, 1, v1], hex('#d8cfbc'));
  };

  const names = []; for (const b of city.buildings) for (const g of b.g || []) if (names.length < 504) { g.i = names.length; names.push(g); }
  const atlases = []; for (let i = 0; i < names.length; i += 168) atlases.push(new THREE.MeshStandardMaterial({ map: signAtlas(names.slice(i, i + 168)), roughness: .6, color: '#c9c6be' }));

  for (const b of city.buildings) {
    const p = b.p, n = p.length, A = area(p), R = rng(b.r * 7919 + n), o = obb(p); if (!o || o.hw < .8) continue;
    b.o = o; b.A = A; if (OWN.some(q => Math.hypot(q[0] - o.cx, q[1] - o.cz) < q[2])) continue; // modelled in places.js
    const c = chunk(o.cx, o.cz), h = b.h, col = b.s === 3 ? white : b.s === 5 ? hex('#fbf7ec') : b.s === 4 ? hex('#f0e6cf') : WALLS[R() * WALLS.length | 0], s = b.s;
    const fl = Math.max(1, Math.round(h / 3.4)), fh = s === 3 || s === 5 ? h : h / fl, upper = s === 2 ? [F.GLASS, F.STRIP, F.STRIP, F.PLAIN][R() * 4 | 0] : s === 1 ? [F.BALC, F.WOOD, F.PLAIN, F.BALC, F.PLAIN][R() * 5 | 0] : [F.PLAIN, F.WOOD, F.BALC, F.PLAIN][R() * 4 | 0];
    const boxy = A / (4 * o.hl * o.hw) > .86, flatRoof = s !== 3 && s !== 4 && (s === 2 || !boxy || (s === 1 && R() < .5) || o.hw > 13), par = flatRoof && h > 3 ? .9 : 0; const uo = (R() * BAYS | 0) / BAYS;
    for (let i = 0; i < n; i++) {
      const a = p[i], q = p[(i + 1) % n], l = Math.hypot(q[0] - a[0], q[1] - a[1]), u = Math.max(l < 2.2 ? l / 3.6 : 1, Math.round(l / 3.6)) / BAYS, front = i === b.f, blank = s === 1 && !front && R() < .65 || l < 2.2;
      for (let k = 0; k < (s === 3 || s === 5 ? 1 : fl); k++) {
        let f = k ? (blank ? F.BLANK : upper) : s === 1 ? (front || !blank && R() < .3 ? (b.g ? F.SHOP : [F.SHUT, F.SHOP, F.SHUT][R() * 3 | 0]) : F.BLANK) : s === 2 ? (front ? F.LOBBY : upper) : s === 3 ? F.TEMPLE : s === 4 ? F.PLAIN : F.VILLA;
        if (s === 5) { for (let q2 = 0; q2 < 2; q2++) { const [v0, v1] = band(F.WOOD); c.w.quad([a[0], q2 * h / 2, a[1]], [q[0], q2 * h / 2, q[1]], [q[0], (q2 + 1) * h / 2, q[1]], [a[0], (q2 + 1) * h / 2, a[1]], [uo, v0, uo + u, v1], col); } continue; }
        if (blank && !k && s !== 1) f = F.BLANK; const [v0, v1] = band(f); c.w.quad([a[0], k * fh, a[1]], [q[0], k * fh, q[1]], [q[0], (k + 1) * fh, q[1]], [a[0], (k + 1) * fh, a[1]], [uo, v0, uo + u, v1], col);
      }
      const [w0, w1] = band(F.BLANK); if (par) c.w.quad([a[0], h, a[1]], [q[0], h, q[1]], [q[0], h + par, q[1]], [a[0], h + par, a[1]], [uo, w1 - .015, uo + u, w1], col);
      const dx = (q[0] - a[0]) / l, dz = (q[1] - a[1]) / l, nx = -dz, nz = dx, mx = (a[0] + q[0]) / 2, mz = (a[1] + q[1]) / 2, [b0, b1] = band(F.WHITE);
      if (front && s === 1 && l > 2.5) {
        if (fl > 1) for (let k = 1; k <= fl; k++) if (upper === F.BALC || k === 1 || k === fl) c.w.box(mx + nx * .5, mz + nz * .5, dx, dz, l / 2, .5, k * fh - .16, k * fh, [0, b0, .2, b1], col);
        if (upper === F.BALC) for (let k = 1; k < fl; k++) { const y = k * fh, e = 1; c.w.box(mx + nx * e, mz + nz * e, dx, dz, l / 2, .03, y + .88, y + .95, [0, b0, .1, b1], col); for (let j = 0; j <= l / .45; j++) { const t = -l / 2 + j * .45; c.w.box(mx + nx * e + dx * t, mz + nz * e + dz * t, dx, dz, .02, .02, y, y + .9, [0, b0, .1, b1], col); } }
        if (R() < .6) { const ac = AWN[R() * AWN.length | 0], y = Math.min(fh, 3.4) - .75, d = 1.9, e = .12;
          if(y>=2.42)for(let t=-l/2+.95;t<l/2-.45;t+=1.55){
            city.shelters.push({x:mx+dx*t+nx,z:mz+dz*t+nz});
          }
          const at = (t, w, yy) => [mx + dx * t + nx * w, yy, mz + dz * t + nz * w]; c.w.quad(at(-l / 2, d, y - .45), at(l / 2, d, y - .45), at(l / 2, e, y + .15), at(-l / 2, e, y + .15), [0, b0, .2, b1], ac); c.w.quad(at(-l / 2, d, y - .7), at(l / 2, d, y - .7), at(l / 2, d, y - .45), at(-l / 2, d, y - .45), [0, b0, .2, b1], ac); }
        (b.g || []).forEach((g, k, all) => { if (g.i === undefined) return; const w = Math.min(4.8, l / all.length * .92), hh = w * 96 / 512, y = Math.min(fh, 3.6) - .32, t = (k + .5) / all.length * l - l / 2, e = 1.12; c.s.push([g.i, mx + dx * t + nx * e, y, mz + dz * t + nz * e, dx, dz, w / 2, hh]); });
      }
      if (s === 5 && l > 8) { const N = Math.round(l / 3); for (let k = 0; k <= N; k++) c.w.box(a[0] + dx * l * k / N + nx * .5, a[1] + dz * l * k / N + nz * .5, dx, dz, .32, .32, 0, h, [0, b0, .1, b1], white); c.w.box(mx + nx * .4, mz + nz * .4, dx, dz, l / 2 + .8, .9, h - .8, h, [0, b0, .5, b1], white); }
    }
    if (s === 3) temple(c, b, o, h, R);
    else if (flatRoof) {
      const k = c.w.p.length / 3, [v0, v1] = band(F.BLANK), g = .5 + R() * .25; p.forEach(q => c.w.vert(q[0], h, q[1], 0, 1, 0, (q[0] - o.cx) * .02, (v0 + v1) / 2 + ((q[1] - o.cz) * .0003), [g, g * .98, g * .94])); for (const t of triangulate(p)) c.w.i.push(k + t[0], k + t[1], k + t[2]);
      if (A > 40 && R() < .55) { const x = o.cx + (R() - .5) * o.hl * .8 * o.ax, z = o.cz + (R() - .5) * o.hl * .8 * o.az; if (inside(x, z, p)) tanks.push([x, h, z, R()]); }
      if (s === 2 && A > 200) c.w.box(o.cx, o.cz, o.ax, o.az, Math.min(4, o.hl * .3), Math.min(3, o.hw * .3), h, h + 3, [0, band(F.BLANK)[0], 1, band(F.BLANK)[1]], col);
    } else { const metal = s !== 4 && s !== 5 && R() < (A < 60 ? .8 : .42); hip(metal ? c.m : c.t, o, h, s === 5 ? 1.4 : .75, metal ? .3 : s === 5 ? .45 : .55, metal || R() < .35 ? 1 : 0, (metal ? METAL : TILE)[R() * (metal ? METAL : TILE).length | 0], c.w, col); }
    solids.poly(p);
  }
  const blocks = []; let tris = 0; const add = (g, m, cast = true) => { if (g.empty) return; const o = new THREE.Mesh(g.build(), m); o.castShadow = cast; o.receiveShadow = true; tris += g.i.length / 3; o.geometry.computeBoundingSphere(); blocks.push(o); scene.add(o); };
  for (const c of chunks.values()) {
    add(c.w, wallM); add(c.t, tileM); add(c.m, metM); add(c.g, goldM);
    atlases.forEach((m, a) => { const g = new Geo(); for (const [i, x, y, z, dx, dz, w, h] of c.s) if (i / 168 >> 0 === a) { const j = i % 168, u = (j % 4) / 4, v = 1 - (j / 4 | 0) / 42; g.quad([x - dx * w, y, z - dz * w], [x + dx * w, y, z + dz * w], [x + dx * w, y + h, z + dz * w], [x - dx * w, y + h, z - dz * w], [u, v - 1 / 42, u + .25, v], white); g.quad([x + dx * w + dz * .1, y, z + dz * w - dx * .1], [x - dx * w + dz * .1, y, z - dz * w - dx * .1], [x - dx * w + dz * .1, y + h, z - dz * w - dx * .1], [x + dx * w + dz * .1, y + h, z + dz * w - dx * .1], [u + .002, v - .0225, u + .004, v - .022], white); } add(g, m); });
  }
  const tk = new THREE.InstancedMesh(new THREE.CylinderGeometry(.6, .6, 1.5, 12).translate(0, 1.6, 0), new THREE.MeshStandardMaterial({ roughness: .35, metalness: .4 }), tanks.length), M = new THREE.Matrix4(), col = new THREE.Color();
  tanks.forEach((t, i) => { tk.setMatrixAt(i, M.makeTranslation(t[0], t[1], t[2])); tk.setColorAt(i, col.set(t[3] < .4 ? '#b9c0c4' : t[3] < .75 ? '#3f6f9f' : '#c98a3a')); }); scene.add(tk);
  for(const m of atlases){m.emissiveMap=m.map;m.emissive.set(0xffe3be);}
  return { lighting:()=>{for(const m of atlases)m.emissiveIntensity=night.value*.82;}, tris, show: (x, z, h, reach) => { for (const o of blocks) { const b = o.geometry.boundingSphere; o.visible = h > 20 || Math.hypot(b.center.x - x, b.center.z - z) - b.radius < reach; } } };
}
