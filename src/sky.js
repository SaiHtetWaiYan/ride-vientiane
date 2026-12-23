import {night,wet} from './weather.js';
import * as THREE from 'three'; import { light as low, phone } from './device.js';
const deg = Math.PI / 180;
export const TIMES = {
  night: { az: 220, el: 18, sun: '#b5d5ff', power: .68, top: '#050e2b', mid: '#1c3767', low: '#5c5374', fog: '#35456b', hemi:.28, exp:1.1, env:.21 },
  day: { az: 260, el: 32, sun: '#ffe9c9', power: 6.7, top: '#1059a9', mid: '#459fe0', low: '#dbe8eb', fog: '#bdd8e6', hemi: .86, exp: 1.24, env: .64 },
  sunset: { az: 225, el: 7, sun: '#ffac54', power: 5.6, top: '#374988', mid: '#ed8790', low: '#ffb151', fog: '#ffbd8b', hemi: .64, exp: 1.23, env: .54 }
};
export function makeSky(scene, renderer, noise) {
  const u = { night, wet, uHaze: { value: new THREE.Color() }, uNoise: { value: noise }, uSun: { value: new THREE.Vector3() }, uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uT: { value: 0 } };
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: true, fog: false, uniforms: u,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `uniform sampler2D uNoise; uniform vec3 uHaze, uSun, uTop, uMid, uLow, uGlow; uniform float uT,night,wet; varying vec3 vD;
    float cl(vec2 p){ return texture2D(uNoise, p).r * .52 + texture2D(uNoise, p * 2.3 + .2).r * .26 + texture2D(uNoise, p * 5.1 + .5).r * .14 + texture2D(uNoise, p * 11.).r * .08; }
    void main(){ vec3 d = normalize(vD); float h = max(d.y, 0.); vec3 c = mix(uLow, uMid, smoothstep(0., .2, h)); c = mix(c, uTop, smoothstep(.1, .75, h));
      float s = max(dot(d, uSun), 0.); c += mix(1.,.08,night)*uGlow * (pow(s, 8.) * .18 + pow(s, 90.) * .72 + pow(s, 700.) * 1.45) ; c += uGlow * smoothstep(.99977, .99983, s) * 14.;
      if(night>.5){
        vec2 cell=d.xz/(h+.55)*240.;
        float star=fract(sin(dot(floor(cell),vec2(41.7,92.8)))*14375.4);
        c+=step(.992,star)*(1.-smoothstep(.01,.24,length(fract(cell)-.5)))*smoothstep(.04,.27,h);
      }
      if (d.y > .02) { vec2 p = d.xz / (d.y + .12) * .13 + uT * .0006; p += .07 * (vec2(texture2D(uNoise, p * 1.3).r, texture2D(uNoise, p * 1.3 + .37).r) - .5); float n = cl(p), n2 = cl(p + normalize(uSun.xz) * .018); float k = smoothstep(.47, .66, n) * smoothstep(.02, .2, d.y); float lit = clamp(.62 + (n - n2) * 5. - (n - .5) * .9, 0., 1.); vec3 cc = mix(vec3(.5, .53, .58), vec3(1.25, 1.22, 1.17), lit) * mix(vec3(1.), uGlow, .25 + .5 * s) * mix(1., 1.35, pow(s, 6.)); cc*=mix(1.,.065,night); c = mix(c, cc, k * (.92 - .56 * pow(s, 160.))); }
      c=mix(c,mix(vec3(.24,.31,.4),vec3(.026,.045,.084),night)*(.6+cl(d.xz*1.8+uT*.003)),wet*.94);
      c = mix(uHaze, c, smoothstep(0., .068, h));
      gl_FragColor = vec4(c, 1.); #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`.replace('gl_FragColor = vec4(c, 1.); #include', 'gl_FragColor = vec4(c, 1.);\n#include') });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), mat); dome.frustumCulled = false; dome.renderOrder = 50; scene.add(dome);
  const sun = new THREE.DirectionalLight(); sun.castShadow = true; const S = phone ? 46 : 72, SM = low ? 1024 : phone ? 1536 : 2048; sun.shadow.mapSize.set(SM, SM); const sc = sun.shadow.camera; Object.assign(sc, { left: -S, right: S, top: S, bottom: -S, near: 1, far: 900 }); sun.shadow.radius = 2; sun.shadow.bias = -.00023; sun.shadow.normalBias = .12; scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#cee4ff', '#98785f', 1); scene.add(hemi);
  scene.fog = new THREE.FogExp2('#fff', .0004);
  const pm = new THREE.PMREMGenerator(renderer), dir = u.uSun.value; let env;
  const set = name => {
    night.value=Number(name==="night"); const t = TIMES[name]; dir.set(Math.sin(t.az * deg) * Math.cos(t.el * deg), Math.sin(t.el * deg), -Math.cos(t.az * deg) * Math.cos(t.el * deg));
    u.uHaze.value.set(t.fog); u.uTop.value.set(t.top); u.uMid.value.set(t.mid); u.uLow.value.set(t.low); u.uGlow.value.set(t.sun); sun.color.set(t.sun); sun.intensity = t.power; hemi.intensity = t.hemi; scene.fog.color.set(t.fog); scene.fog.density = name === "day" ? .00115 : .0021; renderer.toneMappingExposure = t.exp;
    if(night.value)scene.fog.density=.0048;
    if(wet.value){
      sun.intensity*=.22;
      scene.fog.density=.009;
      scene.fog.color.set(night.value?'#273857':'#8697a6');
      u.uHaze.value.copy(scene.fog.color);
    }
    const s = new THREE.Scene(), d = new THREE.Mesh(dome.geometry, mat); s.add(d); d.frustumCulled = false; env?.dispose(); env = pm.fromScene(s, 0, .1, 100); scene.environment = env.texture; scene.environmentIntensity = t.env;
  };
  // Snap the shadow box to its own texels so edges don't shimmer while riding
  const L = new THREE.Matrix4(), I = new THREE.Matrix4(), v = new THREE.Vector3(), O = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const follow = (x, z, t) => { u.uT.value = t; L.lookAt(dir, O, Y); I.copy(L).invert(); const px = S * 2 / SM; v.set(x, 0, z).applyMatrix4(I); v.x = Math.round(v.x / px) * px; v.y = Math.round(v.y / px) * px; v.applyMatrix4(L); sun.target.position.copy(v); sun.position.copy(v).addScaledVector(dir, 400); sun.updateMatrixWorld(); sun.target.updateMatrixWorld(); };
  return { set, follow, dir };
}
