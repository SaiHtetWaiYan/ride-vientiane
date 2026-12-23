import {junctions} from './junctions.js';
import {wet} from './weather.js';
import * as THREE from 'three';
import { Geo, triangulate } from './util.js';

const noiseGLSL = `
uniform sampler2D uNoise; varying vec2 vW;`;
// Flat layers at y = 0 are painted one over the other without depth test, so they never flicker.
let photos;
const time={value:0};
export function flat(noise, order, a, b, kind, rough = .95) {
  const ph = kind === 'asphalt' ? 'asphalt' : kind === 'paving' ? 'paving' : kind === 'kerb' ? 'plaster' : 'ground', sc = kind === 'asphalt' ? '.31' : kind === 'paving' ? '.5' : '.23';
  const m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: rough, envMapIntensity: .6 });
  if (order > 0) m.depthTest = false, m.depthWrite = false;
  m.onBeforeCompile = s => {
    if(kind==='asphalt') s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float puddle=uWet*smoothstep(.4,.62,n2.r*.68+n3.r*.32);
      roughnessFactor=mix(roughnessFactor,.49,uWet)-.31*puddle;
      diffuseColor.rgb*=1.-.34*uWet-.28*puddle;
    `);
    s.uniforms.uClock=time; s.uniforms.uWet=wet; s.uniforms.uNoise = { value: noise }; s.uniforms.uD = { value: photos[ph] }; s.uniforms.uN = { value: photos[ph + '_n'] }; s.uniforms.uA = { value: new THREE.Color(a) }; s.uniforms.uB = { value: new THREE.Color(b) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uA, uB; uniform float uWet,uClock; uniform sampler2D uD, uN;' + noiseGLSL).replace('#include <color_fragment>', `
      vec4 n1 = texture2D(uNoise, vW * .007), n2 = texture2D(uNoise, vW * .061 + .3), n3 = texture2D(uNoise, vW * .73);
      vec3 col = mix(uA, uB, smoothstep(.3, .7, n1.r * .55 + n2.r * .45));
      col *= .74 + .52 * n3.r; col *= .8 + .4 * texture2D(uNoise, vW * .21 + .7).r; float gr = texture2D(uNoise, vW * .47).g; col *= .8 + .4 * gr;
      ${kind === 'asphalt' ? `float cr = texture2D(uNoise, vW * .13).b, cm = smoothstep(.5, .62, texture2D(uNoise, vW * .017 + .4).r); col *= mix(1., mix(.5, 1., smoothstep(0., .55, cr)), cm);
      float oil = smoothstep(.66, .8, texture2D(uNoise, vW * .19 + .13).r); col *= 1. - .4 * oil; col = mix(col, vec3(.3, .25, .18), smoothstep(.5, .72, n2.r) * .22);` : ''}
      vec2 pu = vec2(vW.x, -vW.y) * ${sc}; ${kind === 'paving' ? 'pu = mat2(.707, .707, -.707, .707) * pu;' : ''} vec3 p1 = texture2D(uD, pu).rgb / .45; ${kind === 'paving' ? 'col *= mix(vec3(1.), p1, .95);' : 'vec3 p2 = texture2D(uD, mat2(.8, .6, -.6, .8) * pu * .37 + .3).rgb / .45; col *= mix(p1, p2, .45) * mix(vec3(1.), p1, .35);'}
      ${kind === 'grass' ? 'col *= .72 + .56 * texture2D(uNoise, vW * 2.1).g; col = mix(col, vec3(.29, .2, .11), smoothstep(.62, .78, n2.r) * .5);' : ''}
      diffuseColor.rgb = col;`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec2 pu = vec2(vW.x, -vW.y) * ${sc}; ${kind === 'paving' ? 'pu = mat2(.707, .707, -.707, .707) * pu;' : ''} vec2 nn = texture2D(uN, pu).xy * 2. - 1.; ${kind === 'paving' ? 'nn = vec2(nn.x + nn.y, nn.y - nn.x) * .707;' : ''} normal = normalize(normal + (viewMatrix * vec4(nn.x, 0., -nn.y, 0.)).xyz * ${kind === 'paving' ? '.9' : '1.'} * clamp(1.2 - vViewPosition.z / 60., 0., 1.)); }`);
    if(kind==='asphalt')s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      if(uWet>.0 && vViewPosition.z<18.){
        vec2 grid=vW*2.7;
        vec3 seed=texture2D(uNoise,floor(grid)*.073).rgb;
        vec2 delta=fract(grid)-.5-(seed.rg-.5)*.39;
        float age=fract(uClock*1.92+seed.b*13.);
        float radius=length(delta);
        float ring=(1.-smoothstep(.006,.043,abs(radius-age*.29)))*(1.-age);
        float weight=puddle*(1.-smoothstep(6.,18.,vViewPosition.z));
        vec2 tilt=delta/(radius+.001)*ring*weight*.42;
        normal=normalize(normal+(viewMatrix*vec4(tilt.x,0.,tilt.y,0.)).xyz);
        totalEmissiveRadiance+=vec3(.072,.09,.11)*ring*weight;
      }
    `);
  };
  m.customProgramCacheKey = () => 'flat4' + kind;
  return m;
}
const up = [1, 1, 1];
function fill(geo, p, y = 0) { const k = geo.p.length / 3; p.forEach(q => geo.vert(q[0], y, q[1], 0, 1, 0, 0, 0, up)); for (const t of triangulate(p)) geo.i.push(k + t[0], k + t[1], k + t[2]); }
export function ribbon(geo, p, w, off = 0, y = 0) { // strip along a line with mitred corners and round-ish ends
  const h = w / 2, n = p.length; let prev = -1;
  for (let i = 0; i < n; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[Math.min(n - 1, i + 1)]; let d1x = b[0] - a[0], d1z = b[1] - a[1], d2x = c[0] - b[0], d2z = c[1] - b[1]; const l1 = Math.hypot(d1x, d1z), l2 = Math.hypot(d2x, d2z);
    if (l1) d1x /= l1, d1z /= l1; if (l2) d2x /= l2, d2z /= l2; if (!l1) d1x = d2x, d1z = d2z; if (!l2) d2x = d1x, d2z = d1z;
    let tx = d1x + d2x, tz = d1z + d2z; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl; const k = Math.min(1.8, 1 / Math.max(.3, tx * d1x + tz * d1z)), nx = -tz * k, nz = tx * k;
    const v = geo.vert(b[0] + nx * (off + h), y, b[1] + nz * (off + h), 0, 1, 0, 0, 0, up); geo.vert(b[0] + nx * (off - h), y, b[1] + nz * (off - h), 0, 1, 0, 0, 0, up);
    if (prev >= 0) geo.i.push(prev, v, prev + 1, prev + 1, v, v + 1); prev = v;
  }
}
function disc(geo, x, z, r) { const k = geo.vert(x, 0, z, 0, 1, 0, 0, 0, up); for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2; geo.vert(x + Math.cos(a) * r, 0, z - Math.sin(a) * r, 0, 1, 0, 0, 0, up); if (i) geo.i.push(k, k + i, k + i + 1); } }

export function buildGround(scene, city, noise, ph) {
  photos = ph;
  const add = (geo, mat, order) => { if (geo.empty) return; const m = new THREE.Mesh(geo.build(), mat); m.renderOrder = -100 + order; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
  const { quay, bank, roads } = city;
  const land = new Geo(); fill(land, [...quay, [6000, 2700], [6000, -6000], [-6000, -6000], [-6000, -760]].reverse());
  add(land, flat(noise, 0, '#8f7c5f', '#5f5a3c', 'dirt'), 0);
  const greens = [new Geo(), new Geo(), new Geo()]; for (const g of city.green) fill(greens[g.k], g.p);
  add(greens[1], flat(noise, 1, '#3b4524', '#4d4c2d', 'grass'), 1); add(greens[0], flat(noise, 2, '#3f5122', '#53592f', 'grass'), 2); add(greens[2], flat(noise, 2, '#a08e6e', '#8c7a5b', 'dirt'), 2);
  for (const c of city.compounds) { const g = new Geo(); fill(g, c); add(g, flat(noise, 2, '#a89f8e', '#968c78', 'paving'), 2); }
  const pond = new Geo(); city.water.forEach(p => fill(pond, p)); const pm = new THREE.MeshStandardMaterial({ color: '#3f4f3a', roughness: .12, depthTest: false, depthWrite: false }); add(pond, pm, 3);

  // Junctions: points shared by several roads
  const node = new Map(); roads.forEach(r => r.p.forEach((q, i) => { if (r.k < 1) return; const k = q[0] + ',' + q[1], e = node.get(k) || { d: 0, w: 0, n: new Set() }; e.d += i === 0 || i === r.p.length - 1 ? 1 : 2; if (r.k > 1 && e.w < r.w) e.w = r.w; e.n.add(r.en || r.lo); node.set(k, e); }));
  city.node = node;
  const walk = new Geo(), curb = new Geo(), road = new Geo(), dirt = new Geo(), foot = new Geo(), mark = new Geo(), yellow = new Geo();
  for (const r of roads) {
    const g = r.k === 0 ? foot : r.u ? dirt : road; ribbon(g, r.p, r.w);
    if (r.k > 0) for (const q of r.p) disc(g, q[0], q[1], r.w / 2 * .995);
    if (r.k >= 2 && !r.u) { const s = r.k >= 4 ? 3.2 : 2; ribbon(walk, r.p, r.w + s * 2); ribbon(curb, r.p, r.w + .36); }
    if (r.k >= 3 && !/link/.test(r.k)) { // lane lines, left out near junctions
      const offs = r.k === 5 && r.o ? [-1.6, 1.6] : r.o && r.w < 9 ? [0] : r.o ? [-1.6, 1.6] : [0];
      let run = 0; for (let i = 1; i < r.p.length; i++) {
        const a = r.p[i - 1], b = r.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, ja = node.get(a[0] + ',' + a[1]), jb = node.get(b[0] + ',' + b[1]);
        const s0 = ja.d > 2 && ja.n.size > 1 ? ja.w / 2 + 5 : 0, s1 = jb.d > 2 && jb.n.size > 1 ? jb.w / 2 + 5 : 0;
        for (let s = (6 - run % 6) % 6; s < l; s += 6) if (s > s0 && s + 2.6 < l - s1) for (const o of offs) ribbon(r.o ? mark : yellow, [[a[0] + dx * s, a[1] + dz * s], [a[0] + dx * (s + 2.6), a[1] + dz * (s + 2.6)]], .13, o);
        run += l;

      }
    }
  }
  city.junctions=junctions(roads);
  const stripes=new Geo();
  for(const {a,b,line,dx,dz,w,oneWay,signal} of city.junctions.crossings){
    const count=Math.floor(w/.93);
    for(let i=0;i<count;i++)ribbon(stripes,[a,b],.54,(i-(count-1)/2)*.93);
    if(signal){
      const point=d=>[line[0]+dz*d,line[1]-dx*d];
      ribbon(stripes,[point(oneWay?-.5*w+.18:0),point(.5*w-.18)],.38);
    }
  }
  add(foot, flat(noise, 4, '#a3988a', '#938a7c', 'paving'), 4); add(walk, flat(noise, 5, '#857d73', '#6b645b', 'paving'), 5); add(curb, flat(noise, 6, '#a8a294', '#8a8375', 'kerb'), 6);
  add(dirt, flat(noise, 7, '#9b7b58', '#866a4c', 'dirt'), 7); add(road, flat(noise, 8, '#565452', '#444341', 'asphalt', .9), 8);
  const paint = c => flat(noise, 9, c, c, 'asphalt', .7); add(mark, paint('#b9b5aa'), 9); add(yellow, paint('#b8963f'), 9); add(stripes,paint('#faf7e8'),10);

  // Riverside: embankment, dry-season flood plain, river, far bank in Thailand
  const along = (line, t) => { const L = line.L ||= line.reduce((s, q, i) => (i && s.push(s[i - 1] + Math.hypot(q[0] - line[i - 1][0], q[1] - line[i - 1][1])), s), [0]); const s = t * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * k, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * k]; };
  const shore = new Geo(), plain = new Geo(), rail = new Geo(), N = 260; let P0;
  const strip = (g, a, b, c, d) => { g.quad([a[0], a[2], a[1]], [b[0], b[2], b[1]], [c[0], c[2], c[1]], [d[0], d[2], d[1]], [0, 0, 1, 1], up); };
  for (let i = 0; i <= N; i++) {
    const q = along(quay, i / N), b0 = along(bank, i / N), l = Math.hypot(b0[0] - q[0], b0[1] - q[1]), ux = (b0[0] - q[0]) / l, uz = (b0[1] - q[1]) / l, reach = Math.min(l, 40 + 14 * Math.sin(i * .37) + 9 * Math.sin(i * 1.3)), b = [q[0] + ux * reach, q[1] + uz * reach]; // high water: the mapped dry-season sandbars are under the river
    const c = [[q[0], q[1], 0], [q[0] + ux * 13, q[1] + uz * 13, -5], [b[0], b[1], -5.7], [b[0] + ux * 40, b[1] + uz * 40, -9]];
    if (P0) { strip(shore, P0[0], P0[1], c[1], c[0]); strip(plain, P0[1], P0[2], c[2], c[1]); strip(plain, P0[2], P0[3], c[3], c[2]); } P0 = c;
  }
  const dbl = m => { m.side = THREE.DoubleSide; return m; };
  add(shore, dbl(flat(noise, 0, '#a19a8c', '#8b8576', 'paving')), 0); add(plain, dbl(flat(noise, 0, '#4d5530', '#8a7857', 'grass')), 0);
  for (let i = 1; i < quay.length; i++) { const a = quay[i - 1], b = quay[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 600) continue; const ax = (b[0] - a[0]) / l, az = (b[1] - a[1]) / l; for (const y of [.55, 1.02]) rail.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ax, az, l / 2, .035, y, y + .07, [0, 0, 1, 1], up); for (let s = 0; s < l; s += 2.4) rail.box(a[0] + ax * s, a[1] + az * s, ax, az, .06, .06, 0, 1.12, [0, 0, 1, 1], up); }
  const rm = new THREE.Mesh(rail.build(), new THREE.MeshStandardMaterial({ color: '#b9b3a5', roughness: .75 })); rm.castShadow = true; scene.add(rm);

  const wm = new THREE.MeshStandardMaterial({ color: '#6d6450', roughness: .16, metalness: 0 });
  wm.onBeforeCompile = s => { s.uniforms.uNoise = { value: noise }; s.uniforms.uT = time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uT;' + noiseGLSL).replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
    vec2 w1 = vW * .035 + uT * vec2(.012, .02), w2 = vW * .11 - uT * vec2(.02, .012); float e = .004; vec2 dn = vec2(texture2D(uNoise, w1 + vec2(e, 0.)).r - texture2D(uNoise, w1 - vec2(e, 0.)).r, texture2D(uNoise, w1 + vec2(0., e)).r - texture2D(uNoise, w1 - vec2(0., e)).r) + .6 * vec2(texture2D(uNoise, w2 + vec2(e, 0.)).r - texture2D(uNoise, w2 - vec2(e, 0.)).r, texture2D(uNoise, w2 + vec2(0., e)).r - texture2D(uNoise, w2 - vec2(0., e)).r);
    normal = normalize((viewMatrix * vec4(normalize(vec3(-dn.x * 1.6, 1., -dn.y * 1.6)), 0.)).xyz);`); };
  const riv = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), wm); riv.position.set(-2500, -5.4, 3500); scene.add(riv);
  const far = new Geo(); let f0; for (let i = 0; i <= 160; i++) { const b = along(bank, i / 160), a = along(bank, Math.max(0, i / 160 - .01)), c = along(bank, Math.min(1, i / 160 + .01)), l = Math.hypot(c[0] - a[0], c[1] - a[1]), nx = -(c[1] - a[1]) / l, nz = (c[0] - a[0]) / l, D = 430 + 60 * Math.sin(i * .21), q = [b[0] + nx * D, b[1] + nz * D], h = 9 + 5 * Math.sin(i * 1.7) * Math.sin(i * .63) + 3 * Math.sin(i * 4.1); const row = [[q[0], q[1], -7], [q[0] + nx * 8, q[1] + nz * 8, h], [q[0] + nx * 1500, q[1] + nz * 1500, h + 14]]; if (f0) { strip(far, f0[0], row[0], row[1], f0[1]); strip(far, f0[1], row[1], row[2], f0[2]); } f0 = row; }
  const fm = new THREE.Mesh(far.build(), dbl(flat(noise, 0, '#2c3620', '#3a4328', 'grass'))); scene.add(fm);
  return { tick: t => time.value = t };
}
