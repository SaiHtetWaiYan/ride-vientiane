import * as THREE from 'three';
// Compact models made from downloaded originals by scripts/models (see README for the makers).
const base = import.meta.env.BASE_URL + 'models/';
const tex = async (n, aniso = 4) => { const t = await new THREE.TextureLoader().loadAsync(base + n + '.webp'); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = aniso; return t; };
const bin = async n => (await fetch(base + n + '.bin')).arrayBuffer(), json = async n => (await fetch(base + n + '.json')).json();
const attr = (g, n, A, b, o, c, s, norm) => { g.setAttribute(n, new THREE.BufferAttribute(new A(b, o, c * s), s, norm)); return o + c * s * A.BYTES_PER_ELEMENT; };
export async function loadModels() {
  const [vj, pj] = await Promise.all([json('vehicles'), json('people')]), V = {}, P = {}, T = {};
  const texOf = n => T[n] ||= tex(n);
  await Promise.all([...Object.entries(vj).map(async ([k, m]) => {
    const [b, map] = await Promise.all([bin(k), tex(k)]), g = new THREE.BufferGeometry(); let o = attr(g, 'position', Int16Array, b, 0, m.v, 4, true); o = attr(g, 'normal', Int8Array, b, o, m.v, 4, true); o = attr(g, 'uv', Uint16Array, b, o, m.v, 2, true); o = attr(g, 'aK', Uint8Array, b, o, m.v, 4, false); g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, o, m.i), 1));
    V[k] = { g, map, s: m.s, size: m.size };
  }), ...Object.entries(pj.people).map(async ([k, m]) => {
    const [b, map] = await Promise.all([bin(k), texOf(m.tex)]), g = new THREE.BufferGeometry(); let o = attr(g, 'position', Int16Array, b, 0, m.v, 4, true); o = attr(g, 'normal', Int8Array, b, o, m.v, 4, true); o = attr(g, 'uv', Uint16Array, b, o, m.v, 2, true); o = attr(g, 'aBI', Uint8Array, b, o, m.v, 4, false); o = attr(g, 'aBW', Uint8Array, b, o, m.v, 4, true); g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, o, m.i), 1)); o += m.i * 2;
    // position.w carries the part number; three reads only xyz, so give it its own attribute
    const w = new Float32Array(m.v), p = new Int16Array(b, 0, m.v * 4); for (let i = 0; i < m.v; i++) w[i] = p[i * 4 + 3]; g.setAttribute('aR', new THREE.BufferAttribute(w, 1));
    const pose = new THREE.DataTexture(new Uint16Array(b.slice(o)), pj.bones * 3, pj.frames, THREE.RGBAFormat, THREE.HalfFloatType); pose.needsUpdate = true; P[k] = { g, map, pose, stride: m.stride, h: m.h };
  })]);
  return { vehicles: V, people: P, clips: pj.clips };
}

// Cars, scooters, bicycles, carts. Texture alpha .5 marks paint, which takes the instance colour; aK.x is 1 for glass, 2 for chrome.
export function vehicleSet(scene, models, name, max) {
  const m = models.vehicles[name], mat = new THREE.MeshPhysicalMaterial({ map: m.map, roughness: .4, metalness: .15, clearcoat: name === 'cart' || name === 'bicycle' ? 0 : .7, clearcoatRoughness: .12, side: THREE.DoubleSide });
  mat.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aK; varying float vGl; varying vec3 vPaint;').replace('#include <color_vertex>', 'vGl = aK.x; vPaint = instanceColor.rgb;').replace('#include <begin_vertex>', `vec3 transformed = position * ${m.s.toFixed(5)};`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGl; varying vec3 vPaint; float pnt = 0.;').replace('#include <map_fragment>', 'vec4 tx = texture2D(map, vMapUv); pnt = clamp(2. - 2. * tx.a, 0., 1.); diffuseColor.rgb = vGl > 1.5 ? vec3(.6, .61, .62) : vGl > .5 ? vec3(.012, .015, .017) : tx.rgb * mix(vec3(1.), vPaint * 1.7, pnt);').replace('#include <color_fragment>', '')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vGl > 1.5 ? .24 : vGl > .5 ? .05 : mix(.72, roughness, pnt);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vGl > 1.5 ? .9 : metalness * pnt;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= clamp(max(pnt, vGl), 0., 1.);\n#endif');
  }; mat.customProgramCacheKey = () => 'veh' + name;
  const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dm.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position * ${m.s.toFixed(5)};`); }; dm.customProgramCacheKey = () => 'vehd' + name;
  const im = new THREE.InstancedMesh(m.g, mat, max); im.customDepthMaterial = dm; im.setColorAt(0, new THREE.Color(1, 1, 1)); im.instanceColor.setUsage(THREE.DynamicDrawUsage); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.count = 0; scene.add(im);
  return { im, max, n: 0, begin() { this.n = 0; }, add(M, c) { if (this.n >= max) return false; im.setMatrixAt(this.n, M); im.setColorAt(this.n++, c); return true; }, end() { im.count = this.n; im.instanceMatrix.needsUpdate = im.instanceColor.needsUpdate = true; } };
}

// People: bones are read from a small picture holding every pose, so a crowd is one draw per outfit.
const skinShader = idle => `attribute vec4 aBI, aBW; attribute float aR; attribute vec4 iF; uniform sampler2D uPose; varying float vR; varying vec3 vRest;
mat4 bn(float b, float f){ // Keep the umbrella arm steady using the first idle pose.
  bool grip=iF.w>.5 && b>=7. && b<=9.;
  int x = int(b + .5) * 3, y = grip?${idle}:int(f + .5); mat4 bone=transpose(mat4(texelFetch(uPose, ivec2(x, y), 0), texelFetch(uPose, ivec2(x + 1, y), 0), texelFetch(uPose, ivec2(x + 2, y), 0), vec4(0., 0., 0., 1.)));
  if(grip && b>=8.){
    vec3 elbow=vec3(0.,1.08,-.06);
    bone[3].xyz-=elbow;
    for(int j=0;j<4;j++)bone[j].yz=mat2(-.15,-.989,.989,-.15)*bone[j].yz;
    bone[3].xyz+=elbow;
  }
  return bone;
}
mat4 sk(float f){ return bn(aBI.x, f) * aBW.x + bn(aBI.y, f) * aBW.y + bn(aBI.z, f) * aBW.z + bn(aBI.w, f) * aBW.w; }
mat4 pose(){ return iF.z < .01 ? sk(iF.x) : sk(iF.x) * (1. - iF.z) + sk(iF.y) * iF.z; }`;
export function peopleSet(scene, models, name, max, independent = false) {
  const SKIN=skinShader(models.clips.idle[0]);
  const m = models.people[name], monk = name === 'monk', g = independent ? m.g.clone() : m.g; const ia = (n, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }, iF = ia('iF', 4), iT = ia('iTint', 3), iG = ia('iGar', 3);
  const mat = new THREE.MeshStandardMaterial({ map: m.map, roughness: .8, side: THREE.DoubleSide, envMapIntensity: .9 });
  mat.onBeforeCompile = s => { s.uniforms.uPose = { value: m.pose };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SKIN + 'attribute vec3 iTint, iGar; varying vec3 vT, vG;').replace('#include <beginnormal_vertex>', 'mat4 bm = pose(); vec3 objectNormal = mat3(bm) * normal;').replace('#include <begin_vertex>', 'vRest = position * 2.2; vec3 transformed = (bm * vec4(vRest, 1.)).xyz; vR = aR; vT = iTint; vG = iGar;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vR; varying vec3 vRest, vT, vG; float rgh = .85;').replace('#include <map_fragment>', `vec4 tx = texture2D(map, vMapUv); float a = clamp(tx.a * 2. - 1., 0., 1.); vec3 c = tx.rgb;
      if (vR > 1.5 && vR < 2.5) { if (a < .45) discard; c *= .7; rgh = .8; }
      else if (vR < .5) { float cl = smoothstep(.3, .7, a); ${monk ? 'c = vRest.y < .1 ? vec3(.05, .028, .016) : mix(c, vec3(.52, .125, .012) * (.4 + .9 * sqrt(dot(c, vec3(.33)))), cl);' : name.startsWith('sinh') ? 'c = vRest.y < .97 && vRest.y > .1 && abs(vRest.x) < .3 ? vG * .8 : c * mix(vec3(1.), vT, cl);' : 'c *= mix(vec3(1.), vT, cl);'} rgh = mix(.55, .9, cl); }
      else if (vR < 1.5) { rgh = .52; ${monk ? 'float hr = max(smoothstep(1.738, 1.762, vRest.y), smoothstep(.055, .03, vRest.z) * smoothstep(1.6, 1.66, vRest.y)); c = mix(c, vec3(.35, .135, .065), hr * .93);' : ''} }
      else if (vR < 3.5) { ${monk ? 'c = vec3(.52, .125, .012) * (.74 + .26 * sin(vMapUv.x * 56. + vMapUv.y * 9.));' : 'c = vG; float y = vMapUv.y; float hm = smoothstep(.80, .805, y) * smoothstep(.985, .98, y); vec3 gold = vec3(.40, .23, .05); float zig = step(.5, fract(y * 34.)) * .6 + .4 * step(.25, abs(fract(vMapUv.x * 26.) - .5)); c = mix(c * (.9 + .1 * step(.5, fract(vMapUv.x * 60.))), mix(c * .5, gold, zig), hm);'} rgh = .7; }
      else if (vR < 4.5) { c = vec3(.34, .135, .065); rgh = .55; } else { c = vec3(.02, .018, .017); rgh = .35; }
      diffuseColor.rgb = c;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rgh;'); }; mat.customProgramCacheKey = () => 'ppl' + (monk ? 'm' : name.startsWith('sinh') ? 's' : '');
  const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dm.onBeforeCompile = s => { s.uniforms.uPose = { value: m.pose }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SKIN).replace('#include <begin_vertex>', 'vec3 transformed = (pose() * vec4(position * 2.2 + normal * (position.y < .25 ? .02 : 0.), 1.)).xyz;'); }; dm.customProgramCacheKey = () => 'ppld';
  const im = new THREE.InstancedMesh(g, mat, max); im.customDepthMaterial = dm; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.count = 0; scene.add(im);
  return { im, n: 0, stride: m.stride, begin() { this.n = 0; }, add(M, f, t, gar, umbrella=false) { if (this.n >= max) return false; const i = this.n++; im.setMatrixAt(i, M); iF.setXYZW(i, ...f, umbrella?1:0); iT.setXYZ(i, ...t); iG.setXYZ(i, ...gar); return true; }, end() { im.count = this.n; im.instanceMatrix.needsUpdate = iF.needsUpdate = iT.needsUpdate = iG.needsUpdate = true; } };
}
