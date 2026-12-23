import {lanePose,planTraffic,touching} from './traffic.js';
import {buildSignals,edgeKey} from './junctions.js';
import {flagMaterial} from './weather.js';
import * as THREE from 'three';
import { phone } from './device.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { behind, mergeGeos, nearOnly, rng } from './util.js'; import { vehicleSet } from './models.js';
// Vehicles face +z; paint is white here and coloured per instance.
const side = (pts, w) => { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1 }).translate(0, 0, -w / 2).rotateY(-Math.PI / 2); };
const box = (w, h, l, x, y, z) => new THREE.BoxGeometry(w, h, l).translate(x, y, z), wheel = (r, w, x, z) => new THREE.CylinderGeometry(r, r, w, 14).rotateZ(Math.PI / 2).translate(x, r, z), hub = (r, w, x, z) => new THREE.CylinderGeometry(r * .55, r * .55, w + .02, 10).rotateZ(Math.PI / 2).translate(x, r, z);
const wheels = (r, tw, zs) => zs.flatMap(z => [-1, 1].flatMap(s => [[wheel(r, .22, s * tw, z), '#141414'], [hub(r, .22, s * tw, z), '#64676a']]));
const lamps = (w, y, f, b) => [-1, 1].flatMap(s => [[box(.34, .16, .06, s * w, y, f + .05), '#fdfbe8'], [box(.2, .28, .06, s * w, y + .05, b - .05), '#a3150f']]);
// Car body: side outline with real wheel arches, rounded edges, cabin narrowing upward
const smooth = (g, a = .7) => toCreasedNormals(g, a);
const hull = (top, zs, r, w, y0) => { const s = new THREE.Shape(), z0 = top[0][0], z1 = top[top.length - 1][0]; s.moveTo(z0 + .08, y0); for (const z of zs) { const q = Math.sqrt(r * r - (y0 - r * .9) ** 2); s.lineTo(z - q, y0); s.absarc(z, r * .9, r, Math.PI - Math.asin((y0 - r * .9) / r), Math.asin((y0 - r * .9) / r), true); } s.lineTo(z1 - .08, y0); for (let i = top.length - 1; i >= 0; i--) s.lineTo(...top[i]); const g = new THREE.ExtrudeGeometry(s, { depth: w - .24, bevelEnabled: true, bevelSize: .07, bevelThickness: .12, bevelSegments: 4, curveSegments: 10 }).translate(0, 0, -(w - .24) / 2).rotateY(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), e = Math.max(0, Math.abs(z) - Math.max(...zs) - .25); p.setX(i, p.getX(i) * (1 - .16 * e * e) * (1 - .05 * Math.max(0, p.getY(i) - .7))); } return smooth(g); };
const cabin = (pts, w, tuck) => { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const g = new THREE.ExtrudeGeometry(s, { depth: w - .12, bevelEnabled: true, bevelSize: .04, bevelThickness: .06, bevelSegments: 3 }).translate(0, 0, -(w - .12) / 2).rotateY(-Math.PI / 2), p = g.attributes.position, y0 = Math.min(...pts.map(q => q[1])); for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - tuck * Math.max(0, p.getY(i) - y0))); return smooth(g); };
const pillar = (a, b, x, t) => [-1, 1].map(s => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = 1 - t * .25; return [new THREE.BoxGeometry(.05, l, .075).rotateX(Math.atan2(b[0] - a[0], b[1] - a[1])).rotateZ(s * .3).translate(s * x * k, (a[1] + b[1]) / 2, (a[0] + b[0]) / 2), '#fff']; });
const GL = '#10161a', trimK = '#1c1c1c', inside = (zs, r, tw) => zs.map(z => [new THREE.BoxGeometry(tw * 2 - .1, r * 1.5, r * 1.9).translate(0, r * .95, z), '#0b0b0b']);
const mirror = (x, y, z) => [-1, 1].map(s => [box(.2, .13, .1, s * x, y, z), '#fff']);
const KINDS = {
  sedan: { l: 4.4, w: 1.75, g: () => mergeGeos([[hull([[-2.14, .45], [-2.17, .72], [-2.08, .96], [-1.5, 1.02], [0, .98], [1.05, .93], [1.75, .82], [2.1, .68], [2.16, .45]], [-1.33, 1.35], .37, 1.76, .24), '#fff'], [cabin([[-1.72, .98], [1.12, .92], [.36, 1.4], [-.15, 1.46], [-.95, 1.43]], 1.5, .32), GL], [cabin([[-.98, 1.44], [-.15, 1.47], [.32, 1.42], [.28, 1.46], [-.2, 1.5], [-.95, 1.48]], 1.18, .1), '#fff'], ...pillar([1.08, .98], [.36, 1.42], .74, .8), ...pillar([-.38, .98], [-.42, 1.44], .75, .8), ...pillar([-1.62, 1], [-.95, 1.44], .72, .8), ...inside([-1.33, 1.35], .34, .8), ...mirror(.95, 1, .75), ...wheels(.32, .78, [1.35, -1.33]), ...lamps(.62, .66, 2.12, -2.14), [box(1.1, .16, .06, 0, .44, 2.21), trimK], [box(1.5, .1, .05, 0, .33, -2.2), trimK], [box(.5, .13, .03, 0, .6, -2.25), '#c9a93a'], [box(.5, .13, .03, 0, .42, 2.25), '#c9a93a']]) },
  pickup: { l: 5.2, w: 1.9, g: () => mergeGeos([[hull([[-2.6, .6], [-2.62, 1.08], [-.8, 1.12], [1.35, 1.12], [2.1, 1.05], [2.48, .92], [2.55, .6]], [-1.55, 1.62], .47, 1.88, .42), '#fff'], [cabin([[-.82, 1.12], [1.42, 1.12], [.72, 1.68], [.2, 1.74], [-.7, 1.72]], 1.62, .26), GL], [cabin([[-.74, 1.72], [.2, 1.75], [.68, 1.7], [.62, 1.75], [.15, 1.8], [-.72, 1.77]], 1.34, .1), '#fff'], ...pillar([1.36, 1.14], [.7, 1.7], .79, .8), ...pillar([.18, 1.14], [.14, 1.72], .8, .8), ...pillar([-.78, 1.14], [-.72, 1.72], .8, .8), [box(1.5, .04, 1.62, 0, 1.18, -1.72), '#0d0d0d'], ...inside([-1.55, 1.62], .42, .86), ...mirror(1.03, 1.22, 1), ...wheels(.4, .84, [1.62, -1.55]), ...lamps(.7, .88, 2.54, -2.6), [box(1.05, .26, .07, 0, .84, 2.6), trimK], [box(1.7, .18, .1, 0, .5, 2.6), trimK], [box(1.5, .14, .12, 0, .5, -2.68), '#8c8f90'], [box(.5, .13, .03, 0, .66, -2.71), '#c9a93a'], [box(.5, .13, .03, 0, .5, 2.67), '#c9a93a']]) },
  van: { l: 4.9, w: 1.85, g: () => mergeGeos([[hull([[-2.42, .5], [-2.44, 1.2], [-2.36, 1.88], [-2.1, 2.0], [.9, 2.02], [1.35, 1.95], [1.95, 1.22], [2.38, .98], [2.44, .5]], [-1.45, 1.52], .4, 1.82, .3), '#fff'], ...[-1, 1].map(s => [new THREE.BoxGeometry(.03, .5, 3.25).rotateZ(s * .05).translate(s * .895, 1.52, -.45), GL]), [new THREE.BoxGeometry(1.5, .85, .04).rotateX(-.69).translate(0, 1.62, 1.74), GL], [box(1.4, .5, .04, 0, 1.55, -2.5), GL], ...inside([-1.45, 1.52], .36, .82), ...mirror(1, 1.25, 1.5), ...wheels(.34, .8, [1.52, -1.45]), ...lamps(.66, .82, 2.42, -2.45), [box(1.3, .14, .06, 0, .52, 2.5), trimK], [box(.5, .13, .03, 0, .7, -2.53), '#c9a93a']]) },
  tuktuk: { l: 3.8, w: 1.45, g: () => mergeGeos([[side([[-1.7, .45], [.55, .45], [.55, .8], [-1.7, .8]], 1.3), '#fff'], [side([[.5, .45], [1.35, .5], [1.5, .75], [1.2, 1.15], [.9, 1.15], [.7, .75], [.5, .75]], .75), '#fff'], [side([[1, 1.15], [1.18, 1.15], [.95, 1.85], [.86, 1.85]], 1.1), '#7d96a0'], [box(1.5, .09, 3.1, 0, 1.92, -.35), '#fff'], [box(1.56, .14, 3.16, 0, 1.84, -.35), '#e8c43a'], ...[-1, 1].flatMap(s => [-1.65, -.55, .5].map(z => [box(.05, 1.1, .05, s * .64, 1.32, z), '#d9d9d9'])), ...[-1, 1].map(s => [box(.32, .1, 1.8, s * .45, .95, -.75), '#8c1f1f']), ...[-1, 1].map(s => [box(.04, .3, 1.8, s * .66, 1.15, -.75), '#e8c43a']), [box(.4, .1, .4, 0, .9, .45), '#222'], ...wheels(.29, .62, [-1.1]), [wheel(.29, .14, 0, 1.3), '#141414'], [box(.24, .2, .06, 0, .92, 1.4), '#fdfbe8']]).scale(1.03, 1, 1.12) },
  scooter: { l: 1.8, w: .6, g: r => mergeGeos([[side([[-.8, .55], [-.35, .35], [.3, .33], [.5, .75], [.62, 1], [.5, 1.02], [.32, .55], [-.1, .5], [-.2, .72], [-.85, .8]], .24), '#fff'], [box(.28, .1, .75, 0, .8, -.45), '#1c1c1c'], [wheel(.28, .1, 0, .68), '#141414'], [wheel(.28, .1, 0, -.6), '#141414'], [box(.62, .04, .04, 0, 1.08, .5), '#222'], [box(.18, .14, .06, 0, .93, .64), '#fdfbe8'], ...(r ? rider() : [])]) }
};
const rider = () => [[new THREE.CapsuleGeometry(.19, .42, 4, 10).translate(0, 1.2, -.38), '#fff'], [new THREE.SphereGeometry(.17, 12, 10).translate(0, 1.72, -.33), '#26292e'], [new THREE.SphereGeometry(.115, 10, 8).translate(0, 1.68, -.24), '#c08a62'], ...[-1, 1].flatMap(s => [[new THREE.CapsuleGeometry(.055, .62, 3, 6).rotateX(-1.25).translate(s * .24, 1.23, .05), '#c08a62'], [new THREE.CapsuleGeometry(.085, .4, 3, 6).rotateX(1.35).translate(s * .15, .85, -.12), '#2e3b52'], [new THREE.CapsuleGeometry(.07, .35, 3, 6).rotateX(.1).translate(s * .16, .58, .16), '#2e3b52']])];
const PAINT = { sedan: ['#e9e9e6', '#b9bdc0', '#2a2d31', '#7d1f22', '#38506b'], pickup: ['#f0f0ec', '#a9adb0', '#22262b', '#7a2420', '#54402f', '#2f4a68'], van: ['#eeeeea', '#c4c7c8', '#33383d'], tuktuk: ['#1d4a80', '#8f2a24', '#1f6047', '#a85c22', '#2b6a8c'], scooter: ['#8f2a24', '#1d1f23', '#c9c9c6', '#264a7c', '#9c6a74', '#3f5a48'] };

// White parts take the paint colour; near-black bluish parts are glass
const carPaint = () => { const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .42, metalness: .25, clearcoat: .7, clearcoatRoughness: .12 }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vK;').replace('#include <color_vertex>', `vColor = vec4(1.); vK = vec2(0.);
  { vec3 k = color.rgb; bool pt = k.g > .95 && k.b > .95; vColor.rgb = k; if (pt) { vK.x = 1.;
  #ifdef USE_INSTANCING_COLOR
  vColor.rgb = instanceColor.rgb;
  #endif
  } if (k.b > k.r * 1.6 && k.b < .02) vK.y = 1.; }`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vK;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vK.y > .5 ? .06 : vK.x > .5 ? roughness : .8;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vK.x > .5 ? metalness : 0.;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= max(vK.x, vK.y);'); }; return m; };
export function buildStreet(scene, city, solids, near, blocked, models) {
  const R = rng(99), mat = carPaint(), lists = {}, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), col = new THREE.Color();
  const poles = [], wires = [], lampsAt = [], parked = new Set();
  for (const r of city.roads) {
    if (r.k < 1 || r.u) continue; let run = R() * 6, prun = R() * 20, last = null; const ps = (r.en || r.lo || '').length % 2 ? 1 : -1;
    for (let i = 1; i < r.p.length; i++) {
      const a = r.p[i - 1], b = r.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l;
      if (r.k >= 2) while (run < l) { // parked along the kerb
        const x = a[0] + dx * run, z = a[1] + dz * run; run += 5.5 + R() * 9; if (R() < (r.k >= 4 ? .85 : .66)) continue; const s = r.o ? (R() < .5 ? 1 : -1) : 1, v = R(), k = v < .3 ? 'pickup' : v < .45 ? 'sedan' : v < .55 ? 'van' : v < .66 ? 'tuktuk' : 'scooter', V = KINDS[k], rev = !r.o && R() < .5 ? -1 : 1;
        const o = rev * s * (r.w / 2 + (k === 'scooter' ? .9 : r.w < 7 ? .75 : -.75)), px = x - dz * o, pz = z + dx * o; const other = near(px, pz, q => q !== r && q.k > 0 && q.en !== r.en); if (other && other.d < 3 || blocked(px, pz, 1.2)) continue; const key = Math.round(px / 6) + ',' + Math.round(pz / 6); if (parked.has(key)) continue; parked.add(key);
        const n = k === 'scooter' ? 1 + (R() * 4 | 0) : 1; for (let j = 0; j < n; j++) { const ang = Math.atan2(dx * rev, dz * rev) + (k === 'scooter' ? 1.1 : 0) + (R() - .5) * .06, qx = px + dx * j * .85, qz = pz + dz * j * .85; const K = `${k}:${Math.floor(qx / 160)},${Math.floor(qz / 160)}`; (lists[K] ||= []).push([qx, qz, ang, PAINT[k][R() * PAINT[k].length | 0]]); const h = V.l / 2 - .35; solids.tag = 'parked'; lists[K].at(-1)[4] = solids.wall([qx - Math.sin(ang) * h, qz - Math.cos(ang) * h], [qx + Math.sin(ang) * h, qz + Math.cos(ang) * h]); solids.tag = 'street'; }
      } run -= l;
      if (r.k >= 2 && r.k < 5) { while (prun < l) { const o = ps * (r.w / 2 + 1.7), x = a[0] + dx * prun - dz * o, z = a[1] + dz * prun + dx * o; prun += 34; const q = near(x, z, q => q.k > 0); if (q && q.d < .4 || blocked(x, z)) { last = null; continue; } const c = [x, z, Math.atan2(dx, dz)]; poles.push(c); solids.post(x, z, .16); if (last) wires.push([last, c]); last = c; } prun -= l; }
      else if (r.k === 5) { while (prun < l) { const o = (r.w / 2 + .8), x = a[0] + dx * prun - dz * o, z = a[1] + dz * prun + dx * o; prun += 30; const q = near(x, z, q => q.k > 0); if (!q || q.d > .3) { lampsAt.push([x, z, Math.atan2(dz, -dx)]); solids.post(x, z, .12); } } prun -= l; }
    }
  }
  const inst = (g, m, l, f) => { const im = new THREE.InstancedMesh(g, m, l.length); l.forEach((o, i) => f(im, o, i)); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); return im; };
  const geo = {}; for (const k in KINDS) geo[k] = KINDS[k].g(); geo.rider = KINDS.scooter.g(true);
  // Detailed models stand in for the simple ones close to the rider
  const MODEL = { sedan: ['sedan', 'compact', 'suv'], pickup: ['hilux'], van: ['minivan'], scooter: ['scooter'], rider: ['scooter'], tuktuk: ['tuktuk'] }, REACH = phone ? { tuktuk: 34, sedan: 34, pickup: 34, van: 34, scooter: 13, rider: 24 } : { tuktuk: 62, sedan: 62, pickup: 62, van: 62, scooter: 26, rider: 40 }, fine = {}; for (const [k, n] of [['sedan', 9], ['compact', 9], ['suv', 7], ['hilux', 12], ['minivan', 9], ['scooter', 22], ['tuktuk', 10]]) fine[k] = vehicleSet(scene, models, k, n);
  const still = [], ZERO = new THREE.Matrix4().makeScale(0, 0, 0); let close = [], cx0 = 1e9, cz0 = 1e9;
  const settle = (px, pz) => { if (Math.hypot(px - cx0, pz - cz0) < 3) return; cx0 = px; cz0 = pz; for (const q of close) { q.im.setMatrixAt(q.i, q.occupied ? ZERO : q.M); q.im.instanceMatrix.needsUpdate = true; } const cnt = {}; close = still.map(q => (q.d = Math.hypot(q.x - px, q.z - pz), q)).filter(q => !q.occupied && q.d < q.R).sort((a, b) => a.d - b.d).filter(q => (cnt[q.m] = (cnt[q.m] || 0) + 1) <= fine[q.m].max * .7); for (const q of close) { q.im.setMatrixAt(q.i, ZERO); q.im.instanceMatrix.needsUpdate = true; } };
  let nParked = 0; const groups = []; for (const K in lists) { nParked += lists[K].length; const im = inst(geo[K.split(':')[0]], mat, lists[K], (im, o, i) => { im.setMatrixAt(i, M.compose(P.set(o[0], 0, o[1]), Q.setFromAxisAngle(Y, o[2]), one)); im.setColorAt(i, col.set(o[3])); const k = K.split(':')[0], n = MODEL[k]; if (n) still.push({ x: o[0], z: o[1], a:o[2], wall:o[4], kind:k, M: M.clone(), c: col.clone(), im, i, R: REACH[k], m: n[still.length % n.length], d: 0 }); }); groups.push(im); }
  function collectParked(vehicle) {
    vehicle.occupied = true;
    solids.removeWall(vehicle.wall);
    vehicle.im.setMatrixAt(vehicle.i, ZERO);
    vehicle.im.instanceMatrix.needsUpdate = true;
    cx0 = Infinity;
  }

  function returnParked(vehicle, pose) {
    const {x, z, a} = pose;
    Object.assign(vehicle, {x, z, a, occupied:false});
    vehicle.M.makeRotationY(a).setPosition(x, 0, z);
    vehicle.im.setMatrixAt(vehicle.i, vehicle.M);
    vehicle.im.instanceMatrix.needsUpdate = true;
    vehicle.im.computeBoundingSphere();
    const half = KINDS[vehicle.kind].l / 2 - .35;
    const dx = Math.sin(a) * half, dz = Math.cos(a) * half;
    vehicle.wall = solids.wall([x-dx,z-dz], [x+dx,z+dz]);
    vehicle.wall.tag = 'parked';
    cx0 = Infinity;
  }
  const pm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 });
  const stand = o => [o[0], o[1], new THREE.Matrix4().compose(P.set(o[0], 0, o[1]), Q.setFromAxisAngle(Y, o[2]), one)], poleIm = inst(mergeGeos([[new THREE.CylinderGeometry(.11, .17, 8.6, 8).translate(0, 4.3, 0), '#a7a196'], [box(2, .12, .1, 0, 8.1, 0), '#8a8478'], [box(1.5, .1, .1, 0, 7.2, 0), '#8a8478'], [box(.4, .5, .3, .3, 6.2, .1), '#5d6062'], ...[-.9, -.3, .3, .9].map(x => [box(.08, .2, .08, x, 8.25, 0), '#5a3b2b'])]), pm, poles, (im, o, i) => im.setMatrixAt(i, M.compose(P.set(o[0], 0, o[1]), Q.setFromAxisAngle(Y, o[2]), one)));
  // Local +Z reaches over the kerb. Keep all the metalwork and flags in the same draw call.
  const brass = '#d69e39', iron = '#16504a';
  const ring = (r,y,h,color=brass) => [new THREE.CylinderGeometry(r,r*1.08,h,12).translate(0,y,0),color];
  const lantern = [
    [new THREE.CylinderGeometry(.065,.125,8.55,10).translate(0,4.275,0),iron],
    ring(.30,.1,.2),ring(.23,.48,.62,iron),ring(.26,.82,.09),ring(.16,1,.28),
    ring(.1,3.13,.12),ring(.1,4.78,.12),ring(.105,8.4,.24),
    [new THREE.SphereGeometry(.14,10,8).translate(0,8.67,0),brass],
    [box(.09,.09,2.65,0,8.4,1.26),iron],
    [new THREE.BoxGeometry(.055,.07,2.1).rotateX(-.53).translate(0,7.86,.9),brass],
    [box(.42,.17,.9,0,8.28,2.3),iron],[box(.34,.08,.75,0,8.16,2.3),'#fff5ca'],
    [box(.05,.05,2.06,0,4.72,1.01),brass],
  ];
  const lampIm = inst(mergeGeos(lantern),pm,lampsAt,(im,o,i) =>
    im.setMatrixAt(i,M.compose(P.set(o[0],0,o[1]),Q.setFromAxisAngle(Y,o[2]),one)));
  const flags = inst(new THREE.PlaneGeometry(1.89,1.26,20,8).rotateY(-Math.PI/2).translate(0,4.05,1.045),
    flagMaterial(),lampsAt,(im,o,i)=>im.setMatrixAt(i,stand(o)[2]));
  flags.castShadow=false;
  const nearFlags=nearOnly(flags,lampsAt.map(stand),240);
  const nearPoles = nearOnly(poleIm, poles.map(stand), 420), nearLamps = nearOnly(lampIm, lampsAt.map(stand), 420);
  // The famous tangle of cables
  const wp = []; for (const [a, b] of wires) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 60) continue; const nx = Math.cos(a[2]), nz = -Math.sin(a[2]); for (const [o, y, sag] of [[-.9, 8.35, .5], [-.3, 8.35, .55], [.3, 8.35, .5], [.9, 8.35, .55], [-.5, 7.25, .8], [.5, 7.25, .9], [.1, 6.7, 1], [.16, 6.6, 1.3], [.05, 6.4, 1.1], [.2, 6.3, 1.6]]) for (let i = 0; i < 8; i++) for (const t of [i / 8, (i + 1) / 8]) wp.push(a[0] + (b[0] - a[0]) * t + nx * o, y - sag * 4 * t * (1 - t), a[1] + (b[1] - a[1]) * t + nz * o); }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); const cables = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: '#23211f', transparent: true, opacity: .75 })); scene.add(cables);
  const show = (x, z, h) => { nearPoles(x, z, h); nearLamps(x, z, h); nearFlags(x,z,h); cables.visible = h < 25; for (const g of groups) { const b = g.boundingSphere; g.visible = Math.hypot(b.center.x - x, b.center.z - z) - b.radius < (h > 25 ? 700 : 260); } };

  // Moving traffic: keeps right, follows real one-way streets
  const {heads,stops}=city.junctions;
  const updateSignals=buildSignals(scene,heads,solids);
  const from = new Map(), key = q => q[0] + ',' + q[1], main = city.roads.filter(r => r.k >= 2 && !r.u && !r.shut); const edge = (a, b, r) => { const e = { a, b, r, stop:stops.get(edgeKey(a,b)), l: Math.hypot(b[0] - a[0], b[1] - a[1]) }; if (!from.has(key(a))) from.set(key(a), []); from.get(key(a)).push(e); return e; }; const edges = [];
  for (const r of main) for (let i = 1; i < r.p.length; i++) { if(String(r.p[i-1])===String(r.p[i]))continue; const e = edge(r.p[i - 1], r.p[i], r); if (r.k >= 3) edges.push(e); if (!r.o) edge(r.p[i], r.p[i - 1], r); }
  const kinds = ['pickup', 'sedan', 'van', 'tuktuk', 'rider', 'cyclist'], cars = [], ims = {}; const share = { pickup: 14, sedan: 10, van: 6, tuktuk: 10, rider: 26, cyclist: 22 };
  for (const k of kinds) { if (k === 'cyclist') ims[k] = { setColorAt() {}, setMatrixAt() {}, instanceMatrix: {} }; /* drawn by bots.js */ else { ims[k] = new THREE.InstancedMesh(geo[k], mat, share[k]); ims[k].castShadow = ims[k].receiveShadow = true; ims[k].frustumCulled = false; scene.add(ims[k]); } const pal = PAINT[k === 'rider' || k === 'cyclist' ? 'scooter' : k]; for (let i = 0; i < share[k]; i++) { ims[k].setColorAt(i, col.set(pal[R() * pal.length | 0])); cars.push({ id:cars.length, W:KINDS[k]?.w??.76, k, i, c: col.clone(), m: MODEL[k]?.[i % MODEL[k].length], near: false, e: null, s: 0, v: 0, top: (k === 'cyclist' ? 4.2 : k === 'rider' ? 7.5 : k === 'tuktuk' ? 6.5 : 8.5) * (.8 + R() * .35), x: 0, z: 0, a: 0, L: KINDS[k === 'rider' || k === 'cyclist' ? 'scooter' : k].l }); } }
  function spawn(c,px,pz,initial){
    for(let t=0;t<30;t++){
      const e=edges[Math.random()*edges.length|0],d=Math.hypot(e.a[0]-px,e.a[1]-pz);
      if(!e.l||d>=380||d<(initial?40:170))continue;
      c.e=e;c.s=0;
      const pose=lanePose(c);
      if(cars.some(o=>o!==c&&o.e&&Math.hypot(o.x-pose.x,o.z-pose.z)<14))continue;
      Object.assign(c,pose,{wait:0,v:c.top*.7});
      return;
    }
    c.e=null;
  }
  const tick = (dt, px, pz, pa, people = []) => { updateSignals(dt,px,pz); settle(px, pz); for (const k in fine) fine[k].begin(); for (const q of close) if (!behind(q.x - px, q.z - pz, Math.hypot(q.x - px, q.z - pz), pa)) fine[q.m].add(q.M, q.c);
    for(const c of cars){
      const distance=Math.hypot(c.x-px,c.z-pz);
      if(!c.e||distance>420||c.wait>36&&distance>60)spawn(c,px,pz,!tick.on);
    }
    planTraffic(cars,people,px,pz,dt);
    for(const c of cars){
      c.near=false;
      if(!c.e){ims[c.k].setMatrixAt(c.i,ZERO);continue;}
      const oldEdge=c.e,oldS=c.s;
      c.v=c.nextSpeed;
      c.s+=c.v*dt;
      while (c.e && c.s > c.e.l) { c.s -= c.e.l; const o = (from.get(key(c.e.b)) || []).filter(e => key(e.b) !== key(c.e.a)); if (!o.length) { c.e = null; break; } const d = [c.e.b[0] - c.e.a[0], c.e.b[1] - c.e.a[1]]; const w = o.map(e => { const cs = ((e.b[0] - e.a[0]) * d[0] + (e.b[1] - e.a[1]) * d[1]) / (e.l * c.e.l || 1); return Math.max(.02, cs + .4) * e.r.k ** 2; }); let q = Math.random() * w.reduce((a, b) => a + b, 0), j = 0; while (j < o.length - 1 && (q -= w[j]) > 0) j++; c.e = o[j]; }
      if(!c.e){ims[c.k].setMatrixAt(c.i,ZERO);continue;}
      if(c.v>0){
        const target=lanePose(c),step=c.v*dt;
        const k=1-Math.exp(-Math.min(5*dt,step));
        const da=target.a-c.a;
        const pose={L:c.L,W:c.W,
          x:c.x+(target.x-c.x)*k+target.dx*step*(1-k),
          z:c.z+(target.z-c.z)*k+target.dz*step*(1-k),
          a:c.a+Math.atan2(Math.sin(da),Math.cos(da))*k};
        // A sharp bend can sweep the rear corner across another lane.
        if(cars.some(o=>o!==c&&o.e&&touching(pose,o))){
          c.e=oldEdge;c.s=oldS;c.v=0;
        }else Object.assign(c,pose);
      }
      M.compose(P.set(c.x, 0, c.z), Q.setFromAxisAngle(Y, c.a), one); const cd = Math.hypot(c.x - px, c.z - pz), hid = cd > 260 || behind(c.x - px, c.z - pz, cd, pa); c.near = !hid && !!c.m && cd < REACH[c.k] && fine[c.m].add(M, c.c); ims[c.k].setMatrixAt(c.i, c.near || hid ? ZERO : M);
    } for (const k in fine) fine[k].end(); tick.on = true; for (const k of kinds) ims[k].instanceMatrix.needsUpdate = true;
  };
  const bump = (q, extra = 0) => { for (const c of cars) if (c.e) { const sx = Math.sin(c.a), sz = Math.cos(c.a), h = c.L / 2 - .4, ex = q.x - c.x, ez = q.z - c.z, t = Math.max(-h, Math.min(h, ex * sx + ez * sz)), fx = ex - sx * t, fz = ez - sz * t, d = Math.hypot(fx, fz), r = c.k === 'rider' || c.k === 'cyclist' ? .75 + extra : 1.35 + extra; if (d < r && d > .001) { q.x += fx / d * (r - d); q.z += fz / d * (r - d); return c; } } return null; };
  return { show, tick, bump, parked: nParked, parkedVehicles:still, collectParked, returnParked, cars, fine, lampsAt, poles, heads };
}
