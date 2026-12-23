import * as THREE from 'three'; import { light, phone } from './device.js';
// Camera look: contact shading from depth, a little glow, filmic colour, grain and vignette.
const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export function makePost(renderer) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), sc = new THREE.Scene(); quad.frustumCulled = false; sc.add(quad);
  const type = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float') ? THREE.HalfFloatType : THREE.UnsignedByteType; // some graphics chips cannot draw into fine colour
  const rt = new THREE.WebGLRenderTarget(4, 4, { type, samples: light ? 2 : 4 }); if (!phone) rt.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const ao = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }), b1 = new THREE.WebGLRenderTarget(4, 4, { type, depthBuffer: false }), b2 = b1.clone();
  const mk = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader, uniforms, depthTest: false, depthWrite: false });
  const D = { value: rt.depthTexture }, NF = { value: new THREE.Vector2() }, P = { value: new THREE.Vector2() }, px = { value: new THREE.Vector2() };
  const lin = 'uniform sampler2D tD; uniform vec2 uNF, uP; float lz(vec2 u){ float d = texture2D(tD, u).x; return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }\nuniform vec2 uPx; vec3 vp(vec2 u){ u = (floor(u / uPx + .25) + .5) * uPx; float z = lz(u); return vec3((u * 2. - 1.) * uP * z, -z); }';
  const aoM = mk(`varying vec2 vUv; ${lin}
    void main(){ vec3 p = vp(vUv); if (-p.z > 260.) { gl_FragColor = vec4(1.); return; }
      vec3 r = vp(vUv + vec2(uPx.x, 0.)) - p, l = p - vp(vUv - vec2(uPx.x, 0.)), u = vp(vUv + vec2(0., uPx.y)) - p, d = p - vp(vUv - vec2(0., uPx.y));
      vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
      float R = clamp(-p.z * .07, .45, 3.2), s = 0., a = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283;
      for (int i = 0; i < 8; i++) { float k = (float(i) + .5) / 8.; a += 2.39996; vec2 o = vec2(cos(a), sin(a)) * k * R / (-p.z * uP); vec3 v = vp(vUv + o * .5) - p; float q = length(v); s += max(0., dot(v / (q + .001), n) - .1) * (1. - smoothstep(R * .25, R * 1.3, q)); }
      gl_FragColor = vec4(vec3(clamp(1. - s / 8. * 2.5, 0., 1.)), 1.); }`, { tD: D, uNF: NF, uP: P, uPx: px });
  const brM = mk(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uPx; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) c += min(texture2D(tC, vUv + (vec2(float(i & 1), float(i >> 1)) - .5) * uPx * 4.).rgb, vec3(12.)); c *= .25; float l = dot(c, vec3(.3, .6, .1)); gl_FragColor = vec4(c * smoothstep(.9, 2.6, l), 1.); }`, { tC: { value: rt.texture }, uPx: px });
  const blM = mk(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uDir; void main(){ vec3 c = vec3(0.); float w = 0.; for (int i = -8; i < 9; i++) { float k = exp(-float(i * i) / 26.); c += texture2D(tC, vUv + uDir * float(i)).rgb * k; w += k; } gl_FragColor = vec4(c / w, 1.); }`, { tC: { value: null }, uDir: { value: new THREE.Vector2() } });
  const out = mk(`varying vec2 vUv; uniform sampler2D tC, tA, tB; uniform float uT, uSat, uSh; ${lin}
    void main(){
#ifndef PHONE
      float z = lz(vUv), s = 0., w = 0.; for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 u = vUv + (vec2(x, y) + .5) * uPx * 2.; float k = 1. / (.02 * z + abs(lz(u) - z)); s += texture2D(tA, u).r * k; w += k; } float a = s / w;
#endif
      vec3 c = texture2D(tC, vUv).rgb; { vec3 n = texture2D(tC, vUv + vec2(0., uPx.y)).rgb, o = texture2D(tC, vUv - vec2(0., uPx.y)).rgb, e = texture2D(tC, vUv + vec2(uPx.x, 0.)).rgb, w4 = texture2D(tC, vUv - vec2(uPx.x, 0.)).rgb; vec3 lo = min(c, min(min(n, o), min(e, w4))), hi = max(c, max(max(n, o), max(e, w4))); c = clamp(c + (c - (n + o + e + w4) * .25) * uSh, lo, hi); }
#ifndef PHONE
      c *= mix(vec3(1.), mix(vec3(.13, .115, .1), vec3(1.), a), 1. - smoothstep(90., 260., z));
#endif
      c += texture2D(tB, vUv).rgb * .1;
      vec2 q = vUv - .5; c *= 1. - dot(q, q) * .38; gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      c = gl_FragColor.rgb; float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, uSat); gl_FragColor.rgb = clamp(c, 0., 1.);
      #include <colorspace_fragment>
      c = gl_FragColor.rgb; c = mix(c, c * c * (3. - 2. * c), .70); c += (fract(sin(dot(gl_FragCoord.xy + uT, vec2(12.9898, 78.233))) * 43758.5) - .5) * GRAIN; gl_FragColor.rgb = c; }`,
    { tC: { value: rt.texture }, tA: { value: ao.texture }, tB: { value: b1.texture }, tD: D, uNF: NF, uP: P, uPx: px, uT: { value: 0 }, uSat: { value: 1.27 }, uSh: { value: phone ? .52 : .32 } }); out.defines = phone ? { PHONE: 1, GRAIN: '.008' } : { GRAIN: '.009' }; // phones: no contact shading, less grain, crisper
  const pass = (m, t) => { quad.material = m; renderer.setRenderTarget(t); renderer.render(sc, cam); };
  const clearAO = () => { renderer.setRenderTarget(ao); const a = renderer.getClearAlpha(), c = renderer.getClearColor(new THREE.Color()); renderer.setClearColor(0xffffff, 1); renderer.clear(); renderer.setClearColor(c, a); };
  return {
    lite: false, rt,
    size() { const v = renderer.getDrawingBufferSize(new THREE.Vector2()); rt.setSize(v.x, v.y); ao.setSize(v.x >> 1, v.y >> 1); b1.setSize(v.x >> 2, v.y >> 2); b2.setSize(v.x >> 2, v.y >> 2); px.value.set(1 / v.x, 1 / v.y); },
    render(scene, camera, t) {
      NF.value.set(camera.near, camera.far); const h = Math.tan(camera.fov * Math.PI / 360); P.value.set(h * camera.aspect, h); out.uniforms.uT.value = t % 10;
      renderer.setRenderTarget(rt); renderer.render(scene, camera); if (!phone) { if (this.lite) clearAO(); else pass(aoM, ao); } pass(brM, b1); blM.uniforms.tC.value = b1.texture; blM.uniforms.uDir.value.set(px.value.x * 5, 0); pass(blM, b2); blM.uniforms.tC.value = b2.texture; blM.uniforms.uDir.value.set(0, px.value.y * 5); pass(blM, b1); pass(out, null);
    }
  };
}
