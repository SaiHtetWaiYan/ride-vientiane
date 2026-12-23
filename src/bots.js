import {personalSpace,separate,steer} from './spacing.js';
import {buildShelters} from './shelters.js';
import {makeWalks,release,sidewalk} from './pedestrians.js';
import {makeUmbrellas} from './umbrellas.js';
import {wet} from './weather.js';
import * as THREE from 'three';
import { phone } from './device.js';
import { behind, nearOnly, rng } from './util.js'; import { peopleSet, vehicleSet } from './models.js';
// Computer-controlled people. Limbs are moved in the vertex shader, so a crowd costs little.
// Slots: 0 skin, 1 shirt, 2 trousers or skirt, 3 hair, 4 shoes, 5 dark detail. Limbs: 0 body, 1 thigh, 2 shin, 3 arm.
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
const lathe = (p, sx = 1, sz = 1, seg = 8) => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), seg).scale(sx, 1, sz);
const limb = (a, b, r0, r1) => { const l = a.distanceTo(b), g = new THREE.CylinderGeometry(r1, r0, l, 5, 1).toNonIndexed(), q = new THREE.Quaternion().setFromUnitVectors(UP, b.clone().sub(a).normalize()); g.applyQuaternion(q).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g; };
const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, w = 6, h = 4) => new THREE.SphereGeometry(r, w, h).scale(sx, sy, sz).translate(x, y, z);
function assemble(parts) { const p = [], n = [], s = [], l = []; for (const [g0, slot, kind, side = 0] of parts) { const g = g0.index ? g0.toNonIndexed() : g0, c = g.attributes.position.count; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < c; i++) { s.push(slot); l.push(kind, side); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(s, 1)); g.setAttribute('aL', new THREE.Float32BufferAttribute(l, 2)); return g; }
const head = f => [[ball(.1, 0, 1.585, .005, .84, 1.16, .98, 9, 7), 0, 0], [limb(V(0, 1.4, -.015), V(0, 1.53, 0), .052, .045), 0, 0], ...(f === 'monk' ? [] : [[new THREE.SphereGeometry(.1045, 9, 6, 0, 6.3, 0, 1.75).scale(.88, 1.12, 1.02).rotateX(-.42).translate(0, 1.6, -.008), 3, 0]]), ...(f === 'woman' ? [[ball(.05, 0, 1.6, -.125), 3, 0], [lathe([[.001, 1.36], [.05, 1.38], [.085, 1.5], [.09, 1.6]], .95, .55).translate(0, 0, -.055), 3, 0]] : [])];
const arms = (sleeve, long) => [-1, 1].flatMap(s => [[ball(.058, s * .185, 1.365, 0), sleeve, 3, s], [limb(V(s * .187, 1.37, 0), V(s * .215, 1.13, -.01), .054, .046), sleeve, 3, s], [limb(V(s * .213, 1.15, -.012), V(s * .222, 1.08, 0), .037, .037), long ? sleeve : 0, 3, s], [limb(V(s * .222, 1.1, -.005), V(s * .212, .87, .075), .036, .026), long ? sleeve : 0, 3, s], [ball(.038, s * .21, .825, .09, .65, 1.25, .9), 0, 3, s]]);
const legs = (slot, r) => [-1, 1].flatMap(s => [[limb(V(s * .085, .9, 0), V(s * .09, .48, .005), .088 * r, .062 * r), slot, 1, s], [ball(.062 * r, s * .09, .48, .005), slot, 2, s], [limb(V(s * .09, .48, .005), V(s * .09, .08, -.015), .06 * r, .044 * r), slot, 2, s], [ball(.052, s * .092, .042, .045, .85, .72, 2.1), 4, 2, s]]);
const torso = [lathe([[.001, .84], [.13, .86], [.142, .95], [.128, 1.08], [.15, 1.24], [.158, 1.34], [.12, 1.41], [.05, 1.445], [.001, 1.45]], 1.15, .74), 1, 0], hips = [lathe([[.001, .8], [.1, .82], [.146, .9], [.138, .98], [.001, 1]], 1.12, .8), 2, 0];
const BODY = {
  man: () => assemble([...head('man'), torso, hips, ...arms(1), ...legs(2, 1)]),
  woman: () => assemble([...head('woman'), [torso[0].clone().scale(.93, 1, .98), 1, 0], [lathe([[.001, .21], [.15, .2], [.155, .3], [.15, .6], [.152, .88], [.118, 1.0], [.001, 1.0]], 1.1, .85), 2, 4], ...arms(1), ...[-1, 1].flatMap(s => [[limb(V(s * .07, .4, 0), V(s * .07, .07, -.01), .045, .033), 0, 5, s], [ball(.046, s * .072, .038, .04, .8, .65, 2.1), 4, 5, s]])]),
  monk: () => assemble([...head('monk'), [torso[0].clone().scale(1.05, 1, 1.12), 1, 0], [lathe([[.001, .25], [.19, .24], [.185, .5], [.18, .9], [.155, 1.08], [.001, 1.1]], 1.08, .9), 1, 4], [lathe([[.17, 1.05], [.19, 1.2], [.185, 1.36], [.1, 1.44]], 1.08, .82).rotateZ(-.07), 2, 0], ...arms(0).map((p, i) => i < 5 ? p : [p[0].clone(), i < 9 ? 1 : 0, 3, p[3]]), [ball(.13, -.2, .98, .15, 1, .8, 1), 5, 0], ...[-1, 1].flatMap(s => [[limb(V(s * .08, .4, 0), V(s * .08, .07, -.01), .045, .034), 0, 5, s], [ball(.046, s * .08, .035, .04, .85, .6, 2.1), 4, 5, s]])])
};
const GLSL = `attribute float aS; attribute vec2 aL; attribute vec4 iA; attribute vec3 iShirt, iPants, iSkin; varying vec3 vC; varying vec2 vF;
vec2 rt(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
void bodyMove(inout vec3 p, inout vec3 n){ float ph = iA.x + aL.y * 1.5708, am = iA.y, sit = iA.z == 1. ? 1. : 0., cyc = iA.z == 2. ? 1. : 0., s = sin(ph), k = aL.x; if (k == 5.) { k = 2.; am *= .42; } // shorter steps under a skirt or robe
  if (k == 2.) { float a = max(0., cos(ph)) * 1.0 * am + .05; a = mix(a, 1.45, sit); a = mix(a, 1.35 - .5 * s, cyc); p.yz = rt(p.yz - vec2(.48, 0.), a) + vec2(.48, 0.); n.yz = rt(n.yz, a); }
  if (k == 1. || k == 2.) { float a = -s * .46 * am; a = mix(a, -1.45, sit); a = mix(a, -1.08 - .42 * s, cyc); p.yz = rt(p.yz - vec2(.88, 0.), a) + vec2(.88, 0.); n.yz = rt(n.yz, a); }
  if (k == 4.) { float h = clamp((1. - p.y) / .8, 0., 1.); p.z += sign(p.z) * abs(sin(iA.x)) * .07 * h * am; if (sit > .5) { float d = max(0., .9 - p.y); p.z += min(d, .42) * 1.0; p.y += min(d, .42) * .98; p.z *= 1.; } }
  if (k == 3. && iA.z == 5. && aL.y>0.) {
    float bend=1.-smoothstep(1.04,1.15,p.y);
    p.yz=rt(p.yz-vec2(1.1,0.),-1.68*bend)+vec2(1.1,0.);
  } else if (k == 3.) { float a = s * .42 * am + .04 * sin(iA.x * .4); a = mix(a, -.75, sit); a = mix(a, -1.0, cyc); if (iA.w > 0. && aL.y < 0.) { a = mix(a, -2.75, iA.w); p.x += (p.y - 1.37) * .35 * iA.w * sin(iA.x * 1.0 + iA.w * 9.) ; } p.yz = rt(p.yz - vec2(1.37, 0.), a) + vec2(1.37, 0.); n.yz = rt(n.yz, a); }
  if (cyc > .5 && k != 1. && k != 2.) { p.yz = rt(p.yz - vec2(.9, 0.), .28) + vec2(.9, 0.); n.yz = rt(n.yz, .28); }
  p.y += abs(cos(iA.x)) * .028 * am - sit * .43 + cyc * .1; }`;
const patch = (m, depth) => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL);
  if (depth) { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + (aL.x == 2. || aL.x == 5. ? normal * .035 : vec3(0.)), dn = vec3(0.); /* thicker ankles, so the shadow map catches them */ bodyMove(transformed, dn);'); return; }
  s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normal, bp = position; bodyMove(bp, objectNormal);').replace('#include <begin_vertex>', `vec3 transformed = bp; vF = vec2(aS, position.y);
    vC = aS < .5 ? iSkin : aS < 1.5 ? iShirt : aS < 2.5 ? iPants : aS < 3.5 ? vec3(.013, .01, .009) : aS < 4.5 ? vec3(.06, .045, .035) : aS < 5.2 ? vec3(.012) : iSkin * vec3(.72, .42, .4);`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC; varying vec2 vF;').replace('#include <color_fragment>', `diffuseColor.rgb *= vC;
    #ifdef SKIRT
    if (vF.x > 1.5 && vF.x < 2.5) { float b = smoothstep(.2, .205, vF.y) * smoothstep(.36, .355, vF.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .25, .06) * (.6 + .6 * step(.5, fract(vF.y * 38.))), b * .85); }
    #endif`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vF.x < .5 ? .55 : vF.x > 2.5 && vF.x < 3.5 ? .45 : .92;'); }; return m; };
const lin = s => { const c = new THREE.Color(s); return [c.r, c.g, c.b]; };
const SKIN = ['#b98a66', '#a87a57', '#c59a78', '#94694a', '#b07f5c'].map(lin), SHIRT = ['#d9d7d0', '#34465c', '#7f8f98', '#7a2f2a', '#2f4a3a', '#c9b48a', '#2a2b2e', '#a35d3a', '#5f7fa0', '#e3dfd2', '#8a6a86'].map(lin), PANTS = ['#26303f', '#3b3a38', '#4d4636', '#1d1e21', '#6a6354', '#39475a'].map(lin), SINH = ['#3a1f3f', '#5a1f24', '#1f2f4a', '#24402f', '#4a2f1c', '#201d22'].map(lin), ROBE = [lin('#c4641c'), lin('#a94a14')];

export function buildBots(scene, city, solids, near, blocked, street, models) {
  const R = Math.random, r0 = rng(505), pick = a => a[R() * a.length | 0], MAX = 190, sets = {};
  for (const k in BODY) { const g = BODY[k](), m = patch(new THREE.MeshStandardMaterial({ roughness: .9, envMapIntensity: .8 })); if (k === 'woman') m.defines = { ...m.defines, SKIRT: 1 }; const im = new THREE.InstancedMesh(g, m, MAX); im.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), true); for (const [n, s] of [['iA', 4], ['iShirt', 3], ['iPants', 3], ['iSkin', 3]]) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(MAX * s), s).setUsage(THREE.DynamicDrawUsage)); im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.count = 0; scene.add(im); sets[k] = im; }
  // Realistic bodies near the rider; the simple ones above are their distant stand-ins, in matching colours
  const crowd = {}; for (const k in models.people) crowd[k] = peopleSet(scene, models, k, k === 'monk' ? 10 : 12); const cyc = vehicleSet(scene, models, 'bicycle', 10), carts = vehicleSet(scene, models, 'cart', 6), CL = models.clips;
  const LOOK = { Female_Adult_03: ['#7a2f8f', '#1c1c1a'], Female_Adult_05: ['#d9a49c', '#2f4a5f'], Female_Adult_12: ['#1c1e1c', '#22303c'], sinh2: ['#cfd2cb'], sinh5: ['#d9a49c'], Male_Adult_01: ['#c2b8ac', '#a8946a'], Male_Adult_08: ['#8fb0d6', '#232a38'], Male_Adult_09: ['#1c1e2a', '#6f8296'], Male_Adult_10: ['#7a1f1e', '#26272a'] }, TINT = [[1, 1, 1], [1, 1, 1], [.72, .82, 1.02], [1.0, .84, .68], [.6, .6, .66], [.76, .94, .74], [.92, .72, .72], [.86, .82, .95]];
  const dress = b => { b.skin = pick(SKIN); b.tint ||= pick(TINT); b.gar ||= pick(SINH); if (b.k === 'monk') { b.av = 'monk'; b.shirt = ROBE[0]; b.pants = ROBE[1]; } else { b.av ||= pick(b.k === 'woman' ? ['sinh2', 'sinh5', 'sinh2', 'sinh5', 'Female_Adult_03', 'Female_Adult_05', 'Female_Adult_12'] : ['Male_Adult_01', 'Male_Adult_08', 'Male_Adult_09', 'Male_Adult_10']); const L = LOOK[b.av]; b.shirt = lin(L[0]).map((v, i) => v * b.tint[i]); b.pants = L[1] ? lin(L[1]).map((v, i) => v * b.tint[i]) : b.gar; } b.size = b.k === 'woman' ? .9 + R() * .07 : .96 + R() * .09; return b; };

  // Bicycles for the riding bots
  const bk = (() => { const L = [], w = z => [new THREE.TorusGeometry(.32, .02, 6, 26).rotateY(Math.PI / 2).translate(0, .34, z), '#151515']; const t = (a, b, r, c) => L.push([limb(a, b, r, r), c]); L.push(w(.55), w(-.52)); for (const z of [.55, -.52]) for (let i = 0; i < 6; i++) L.push([new THREE.CylinderGeometry(.002, .002, .63, 3).rotateX(i * .524).translate(0, .34, z), '#999']); t(V(0, .78, .36), V(0, .34, .55), .014, '#fff'); t(V(0, .74, .37), V(0, .32, -.06), .018, '#fff'); t(V(0, .32, -.06), V(0, .86, -.2), .017, '#fff'); t(V(0, .32, -.06), V(0, .34, -.52), .012, '#fff'); t(V(0, .7, -.17), V(0, .34, -.52), .01, '#fff'); t(V(0, .74, .37), V(0, 1.02, .31), .014, '#aaa'); t(V(-.27, 1.04, .22), V(.27, 1.04, .22), .013, '#aaa'); L.push([ball(.1, 0, .9, -.22, 1, .4, 1.4), '#1a1a1a'], [new THREE.BoxGeometry(.34, .2, .24).translate(0, .88, .58), '#6b5232'], [new THREE.BoxGeometry(.13, .02, .4).translate(0, .72, -.5), '#777']); const p = [], n = [], c = []; for (const [g0, q] of L) { const g = g0.index ? g0.toNonIndexed() : g0, k = lin(q); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(...k); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const im = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .3 }), 40); im.castShadow = true; im.frustumCulled = false; im.count = 0; const col = new THREE.Color(); for (let i = 0; i < 40; i++) im.setColorAt(i, col.set(['#2c5f8a', '#8a2c2c', '#2f6b4a', '#c9c9c4', '#c08a2f', '#5a3f6b'][i % 6])); scene.add(im); return im; })();
  const riders = street.cars.filter(c => c.k === 'cyclist'); riders.forEach(c => c.who = dress({ k: 'man', ph: R() * 6 })); const moto = street.cars.filter(c => c.k === 'rider' || c.k === 'tuktuk'); moto.forEach(c => { const tt = c.k === 'tuktuk'; do c.who = dress({ k: !tt && R() < .4 ? 'woman' : 'man', ph: 0, pose: tt ? 4 : 3, amp: 0, wave: 0 }); while (c.who.av.startsWith('sinh')); });

  // Food stalls: umbrella, cart, low table and red stools, each with a seller and a few guests
  const stalls = [], still = [];
  for (const r of city.roads) { if (r.k < 2 || r.k > 4 || r.u) continue; let run = r0() * 200; for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; while (run < l) { const s = r0() < .5 ? 1 : -1, o = s * (r.w / 2 + 3.3), x = a[0] + dx * run - dz * o, z = a[1] + dz * run + dx * o; run += 130 + r0() * 170; if (blocked(x, z, 1.9) || Math.hypot(x, z - 0) > 1500) continue; const n = near(x, z, q => q.k > 0); if (n && n.d < 2.2) continue; const t = { x, z }; solids.push(t, 1.4); if (Math.hypot(t.x - x, t.z - z) > .05) continue; const ang = Math.atan2(dz * s, -dx * s) + Math.PI / 2 + Math.PI * (s > 0 ? 0 : 0); const face = Math.atan2(s * dz, -s * dx); stalls.push([x, z, face, r0()]); solids.post(x, z, 1.15); const at = (u, v) => [x + Math.cos(face) * u + Math.sin(face) * v, z - Math.sin(face) * u + Math.cos(face) * v]; const put = (u, v, a2, pose) => { const q = at(u, v); still.push(dress({ k: r0() < .6 ? 'woman' : 'man', x: q[0], z: q[1], a: face + a2, pose, ph: r0() * 6, amp: 0, wave: 0 })); }; put(-.35, -1.05, 0, 0); const g = r0() * 4 | 0; if (g > 0) put(1.62, -.55, 0, 1); if (g > 1) put(1.62, .75, Math.PI, 1); if (g > 2) put(-.35, 1.2, Math.PI, 0); } run -= l; } }
  for (const f of city.folk || []) still.push(dress({ ...f, ph: r0() * 6, amp: 0, wave: 0 })); // people at the night market and by the river
  const prop = L => { const p = [], n = [], c = []; for (const [g0, q] of L) { const g = g0.index ? g0.toNonIndexed() : g0, k = lin(q); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(...k); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; }, bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const stool = (x, z) => [[new THREE.CylinderGeometry(.14, .17, .43, 12, 1, true).translate(x, .215, z), '#a32a22'], [new THREE.CylinderGeometry(.145, .145, .03, 12).translate(x, .44, z), '#b5332a']];
  const cart = prop([[bx(1.5, .5, .65, 0, .62, 0), '#8f9598'], [bx(1.56, .04, .72, 0, .89, 0), '#c4c8c9'], [bx(.8, .34, .04, -.25, 1.1, .3), '#5a6a70'], [bx(.8, .02, .4, -.25, 1.28, .12), '#b8bcbd'], ...[-.55, .55].map(x => [new THREE.CylinderGeometry(.2, .2, .05, 14).rotateZ(Math.PI / 2).translate(x * 1.45, .2, 0), '#1a1a1a']), [bx(.05, .4, .05, .6, .2, .25), '#777'], [new THREE.CylinderGeometry(.17, .14, .22, 16).translate(.45, 1.02, 0), '#9a9fa1'], ...[0, 1, 2, 3, 4].map(i => [ball(.05, -.55 + i * .13, .95, .05 + (i % 2) * .09), ['#c9762a', '#7f8f2f', '#a8322a', '#d0a53a', '#6f8a35'][i]]), [new THREE.CylinderGeometry(.018, .018, 2.3, 6).translate(0, 1.2, -.42), '#aaa']]), tables = prop([[bx(.8, .04, .8, 1.62, .55, .1), '#2f5f8f'], [bx(.06, .54, .06, 1.62, .27, .1), '#33506b'], [new THREE.CylinderGeometry(.09, .06, .07, 12).translate(1.5, .6, 0), '#e6e2d6'], [new THREE.CylinderGeometry(.09, .06, .07, 12).translate(1.75, .6, .25), '#e6e2d6'], ...stool(1.62, -.55), ...stool(1.62, .75), ...stool(2.2, .1)]);
  const um = new THREE.ConeGeometry(1.5, .5, 8, 1, true).toNonIndexed(); um.computeVertexNormals(); um.translate(.2, 2.35, -.1); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = V(), S = V(), col = new THREE.Color(), one = V(1, 1, 1), ci = new THREE.InstancedMesh(cart, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .1 }), stalls.length), ti = new THREE.InstancedMesh(tables, ci.material, stalls.length), ui = new THREE.InstancedMesh(um, new THREE.MeshStandardMaterial({ roughness: .9, side: THREE.DoubleSide }), stalls.length);
  stalls.forEach((s, i) => { M.compose(P.set(s[0], 0, s[1]), Q.setFromAxisAngle(UP, s[2]), one); ci.setMatrixAt(i, M); ti.setMatrixAt(i, M); s.M = M.clone(); s.F = M.clone().multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(-.42, 0, 0)).multiply(new THREE.Matrix4().makeScale(.84, .84, .84)); ui.setMatrixAt(i, M); ui.setColorAt(i, col.set(['#a8362c', '#2f5f8f', '#c9a23a', '#3f7355', '#b9b2a2', '#b8602c'][s[3] * 6 | 0])); }); const nearC = nearOnly(ci, stalls.map(s => [s[0], s[1], s.M, , s]), 230), nearT = nearOnly(ti, stalls.map(s => [s[0], s[1], s.M]), 150), nearU = nearOnly(ui, stalls.map(s => [s[0], s[1], s.M, new THREE.Color(['#a8362c', '#2f5f8f', '#c9a23a', '#3f7355', '#b9b2a2', '#b8602c'][s[3] * 6 | 0]), s]), 230); for (const m of [ci, ti, ui]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }

  // Pavement network
  const showShelters=buildShelters(scene,city,solids,near,blocked);
  const {edges,target}=makeWalks(city,street,near,solids,blocked);
  const walkers = [], N = phone ? 80 : 120; for (let i = 0; i < N; i++) walkers.push(dress({ k: i < 10 ? 'monk' : i % 2 ? 'woman' : 'man', x: 0, z: 0, a: 0, ph: R() * 6, amp: 0, wave: 0, pose: 0, v: 0, top: 1.05 + R() * .5, side: R() < .5 ? 1 : -1, e: null }));
  walkers.forEach((w,id)=>Object.assign(w,{id,delay:.3+R()*1.8,seeksCover:R()<.43,lane:(R()-.5)*1.85}));
  // Friends start together, but make their own decisions at the curb.
  for(const w of walkers){
    if(w.id<10&&w.id%5)w.friend=walkers[w.id-1];
    if(w.id>=10&&w.id%4===3)w.friend=walkers[w.id-1];
    if(w.friend)w.top=w.friend.top;
  }
  const lean=new THREE.Quaternion(),forward=V(1,0,0);
  const umbrellas=makeUmbrellas(scene,walkers);
  let pool=[],px0=1e9,pz0=1e9,bell=0;
  const spawn=(w,px,pz,first)=>{
    release(w);w.e=null;
    for(let t=0;t<20&&pool.length;t++){
      const friend=t===0&&first&&w.friend?.e&&w.friend.s>w.friend.e.start+1.55?w.friend:null;
      const e=friend?friend.e:pick(pool);
      w.s=friend?friend.s-1.5:e.start+R()*(e.end-e.start);
      w.side=friend?friend.side:R()<.5?1:-1;
      const {x,z}=sidewalk(e,w.side,w.s),d=Math.hypot(x-px,z-pz);
      if(d>165||d<(first?7:60)||blocked(x,z,.35)||near(x,z,r=>r.k>=2)?.d<.2)continue;
      if(walkers.some(b=>b!==w&&b.e&&(b.x-x)**2+(b.z-z)**2<1.48**2))continue;
      Object.assign(w,{x,z,e,a:Math.atan2(e.dx,e.dz),stuck:0,rest:0,v:0,cross:0});
      return;
    }
  };
  const turn = d => Math.atan2(Math.sin(d), Math.cos(d));
  const ZERO = new THREE.Matrix4().makeScale(0, 0, 0), WHITE = new THREE.Color(1, 1, 1), swap = (px, pz) => { carts.begin(); let ch = false; for (const s of stalls) { const c = Math.hypot(s[0] - px, s[1] - pz) < 60 && carts.add(s.F, WHITE); if (c !== !!s.c) { s.c = c; ch = true; } } carts.end(); const skip = o => o[4].c; nearC(px, pz, 0, skip, ch); nearU(px, pz, 0, skip, ch); nearT(px, pz); }; let sx0 = 1e9, sz0 = 1e9, time = 0;
  const seq = (k, t) => { const [o, n] = CL[k], f = (t - Math.floor(t)) * n, a = Math.floor(f) % n; return [o + a, o + (a + 1) % n, f - Math.floor(f)]; }, at = q => q[0] + (q[2] > .5 ? q[1] - q[0] : 0);
  const frameOf = b => { if (b.pose === 3) return [CL.scoot[0], CL.scoot[0], 0]; if (b.pose === 4) return [CL.drive[0], CL.drive[0], 0]; if (b.pose === 2) return seq('cycle', b.ph / 6.2832); const w = Math.min(1, b.wave || 0), own = (b.off0 ??= Math.random() * 9); if (b.pose === 1) return seq('sit', time / 7 + own); const am = Math.min(1, Math.max(0, b.amp)), wk = seq('walk', b.ph / 6.2832), id = seq('idle', time / 2.7 + own); if (w > .03) return [at(am > .5 ? wk : id), at(seq('wave', time / 2.4 + own)), w]; return am > .96 ? wk : am < .04 ? id : [at(wk), at(id), 1 - am]; };
  const tick = (dt, px, pz, pv, pa, look = null) => { time += dt; if (Math.hypot(px - sx0, pz - sz0) > 3) { sx0 = px; sz0 = pz; swap(px, pz); }
    if (Math.hypot(px - px0, pz - pz0) > 45) { const first = px0 > 1e8 || Math.hypot(px - px0, pz - pz0) > 150; px0 = px; pz0 = pz; pool = edges.filter(e => Math.hypot((e.a[0] + e.b[0]) / 2 - px, (e.a[1] + e.b[1]) / 2 - pz) < 165); const w = []; for (const e of pool) for (let i = 0; i < Math.min(8, 1 + e.l / 12); i++) w.push(e); pool = w; if(first)for(const b of walkers)spawn(b,px,pz,true); }
    bell = Math.max(0, bell - dt);
    for (const w of walkers) {
      const d=Math.hypot(w.x-px,w.z-pz);
      if(!w.e||d>185){spawn(w,px,pz,false);if(!w.e)continue;}
      const {x:tx,z:tz,speed}=target(w,dt,wet.value);
      w.ox=w.x;w.oz=w.z;
      w.go=speed;
      w.radius=personalSpace(w);
      const length=Math.hypot(tx-w.x,tz-w.z)||1;
      w.dirX=(tx-w.x)/length;w.dirZ=(tz-w.z)/length;
    }
    for(const w of walkers){
      if(!w.e)continue;
      const d=Math.hypot(w.x-px,w.z-pz);
      steer(w,walkers,dt);
      if(w.cross>0){
        w.cross-=dt;w.go=0;
        w.a+=turn(Math.atan2(px-w.x,pz-w.z)-w.a)*Math.min(1,dt*7);
      }
      w.v+=(w.go-w.v)*Math.min(1,dt*4);
      if(w.go&&w.v>.05){
        w.a+=turn(Math.atan2(w.dirX,w.dirZ)-w.a)*Math.min(1,dt*6);
        w.x+=w.dirX*w.v*dt;w.z+=w.dirZ*w.v*dt;
      }
      if (d < 7) { // step out of the bike's way
        const fx = w.x - px, fz = w.z - pz, sx = Math.sin(pa), sz = Math.cos(pa), f = fx * sx + fz * sz, sd = fx * sz - fz * sx; if (pv > .5 && f > -.5 && f < 6 && Math.abs(sd) < 1.3) { const k = (sd >= 0 ? 1 : -1) * dt * 2.6; w.x += sz * k; w.z -= sx * k; w.v = Math.max(w.v, .8); } if (d < .95) { w.x += fx / (d + .01) * (.95 - d); w.z += fz / (d + .01) * (.95 - d); }
      }
    }
    separate(walkers,solids);
    for(const w of walkers){
      if(!w.e)continue;
      const d=Math.hypot(w.x-px,w.z-pz),go=w.go;
      const mv=Math.hypot(w.x-w.ox,w.z-w.oz); w.moved = mv; w.stuck = go > .3 && mv < go * dt * .25 ? (w.stuck || 0) + dt : Math.max(0, (w.stuck || 0) - dt * 2); if(w.stuck>2.5){
        if(d>45)spawn(w,px,pz,false);
        else if(w.journey?.stage==='cross'){
          // Sidestep a parked vehicle while staying on the stripes.
          const j=w.journey;
          if(!j.detoured){
            const delta=w.lane>0?1.05:-1.05;
            j.finish.x+=w.e.dx*delta; j.finish.z+=w.e.dz*delta;
            j.detoured=true;
          }
          if(w.stuck>6){
            const old=j.finish;j.finish=j.start;j.start=old;
            w.side*=-1;w.stuck=0;
          }
        }else{
          release(w);
          w.s=Math.max(w.e.reverse.start,Math.min(w.e.reverse.end,w.e.l-w.s));
          w.e=w.e.reverse;w.side*=-1;w.stuck=0;
        }
      }
      w.amp += (Math.min(1.1, mv / dt / 1.25) - w.amp) * Math.min(1, dt * 7); w.ph += mv * (w.running?3.55:4.1) / w.size + dt * .3 * (1 - Math.min(1, w.amp));
      const hi = bell > 0 && d < 16 && (w.greet ||= R() < .7); if (bell <= 0) w.greet = false; w.wave += ((hi ? 1 : 0) - w.wave) * Math.min(1, dt * 6); if (hi) { w.a += turn(Math.atan2(px - w.x, pz - w.z) - w.a) * Math.min(1, dt * 5); w.ph += dt * 5; }
    }
    showShelters(px,pz);
    umbrellas(px,pz);
    const facing=b=>{
      Q.setFromAxisAngle(UP,b.a);
      if(b.running&&b.amp>.1)Q.multiply(lean.setFromAxisAngle(forward,.115*b.amp));
      return Q;
    };
    const n = { man: 0, woman: 0, monk: 0 }, all = []; let bn = 0; for (const k in crowd) crowd[k].begin(); cyc.begin(); const draw = b => { b.d = Math.hypot(b.x - px, b.z - pz); if (b.d < (phone ? 120 : 190) && !behind(b.x - px, b.z - pz, b.d, look)) all.push(b); }, plain = (b, y = 0) => { const im = sets[b.k], i = n[b.k]; if (i >= MAX) return; n[b.k]++; im.setMatrixAt(i, M.compose(P.set(b.x, y, b.z), facing(b), S.setScalar(b.size))); const g = im.geometry.attributes; g.iA.setXYZW(i, b.ph, b.amp, b.umbrella?5:b.pose, b.wave < .02 ? 0 : b.wave); g.iShirt.setXYZ(i, ...b.shirt); g.iPants.setXYZ(i, ...b.pants); g.iSkin.setXYZ(i, ...b.skin); };
    for (const w of walkers) if (w.e && Math.abs(w.x - px) < 135 && Math.abs(w.z - pz) < 135) draw(w); for (const s of still) if (Math.abs(s.x - px) < 95 && Math.abs(s.z - pz) < 95) { s.ph += dt * 1.2; if (s.cross > 0) s.cross -= dt; const hi = s.hail > 0 || bell > 0 && Math.hypot(s.x - px, s.z - pz) < 14; s.wave += ((hi ? 1 : 0) - s.wave) * Math.min(1, dt * 6); draw(s); }
    for (const c of riders) if (c.e && bn < 40) { const w = c.who; w.x = c.x - Math.sin(c.a) * .2; w.z = c.z - Math.cos(c.a) * .2; w.a = c.a; w.pose = 2; w.amp = 0; w.wave = 0; w.ph += c.v * dt * 1.7; M.compose(P.set(c.x, 0, c.z), Q.setFromAxisAngle(UP, c.a), one); const cd = Math.hypot(c.x - px, c.z - pz); if (cd > 190 || behind(c.x - px, c.z - pz, cd, look)) { w.fine = false; continue; } w.fine = cd < (phone ? 24 : 42) && cyc.add(M, c.paint ||= new THREE.Color(pick(['#2c5f8a', '#8a2c2c', '#2f6b4a', '#c9c9c4', '#c08a2f', '#26282c']))); if (w.fine) { w.x = c.x; w.z = c.z; } else bk.setMatrixAt(bn++, M); draw(w); }
    for (const c of moto) if (c.e && c.near) { const w = c.who; w.x = c.x; w.z = c.z; w.a = c.a; w.fine = true; draw(w); }
    all.sort((a, b) => a.d - b.d); let left = phone ? 14 : 34; for (const b of all) { const ride = b.pose > 1; if ((ride ? b.fine : b.d < 40 && left-- > 0) && crowd[b.av].add(M.compose(P.set(b.x, b.y || 0, b.z), facing(b), S.setScalar(ride ? 1 : b.size * (b.k === 'woman' ? .98 : .94))), frameOf(b), b.tint, b.gar, b.umbrella)) continue; if (b.pose < 3) plain(b, b.y); } for (const k in crowd) crowd[k].end(); cyc.end();
    for (const k in sets) { const im = sets[k]; im.count = n[k]; im.instanceMatrix.needsUpdate = true; for (const a of ['iA', 'iShirt', 'iPants', 'iSkin']) im.geometry.attributes[a].needsUpdate = true; } bk.count = bn; bk.instanceMatrix.needsUpdate = true;
  };
  return { crowd, dress, tick, walkers, still, riders, stalls, ring: () => { bell = 2.6; }, greeting: () => bell > 0, near: (x, z, r = 1.4) => [...walkers.filter(w => w.e), ...still].filter(w => Math.abs(w.x - x) < r && Math.abs(w.z - z) < r).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)), nearest: (x, z, a) => [...walkers.filter(w => w.e), ...still].filter(w => { const dx = w.x - x, dz = w.z - z, d = Math.hypot(dx, dz); return d < 14 && d > 1.5 && w.wave > .3 && (dx * Math.sin(a) + dz * Math.cos(a)) / d > .5; }).slice(0, 3) };
}
