import { mergeGeos } from './util.js';
import * as THREE from 'three';
const std = o => new THREE.MeshStandardMaterial(o), V = (x, y, z) => new THREE.Vector3(x, y, z);
const tube = (pts, r, m, p) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 10), m); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
const cap = (a, b, r, m, p) => { const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, a.distanceTo(b), 6, 12), m); o.position.copy(a).add(b).multiplyScalar(.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
export function buildBike(scene) { // faces +z; the rider's right is -x
  const root = new THREE.Group(), front = new THREE.Group(); front.position.set(0, 1.0, .52); root.add(front); scene.add(root);
  const chrome = std({ color: '#a9adaf', roughness: .3, metalness: 1 }), paint = std({ color: '#1f6f63', roughness: .3, metalness: .2 }), rubber = std({ color: '#1a1a1a', roughness: .85 }), skin = std({ color: '#124e4c', roughness: .82 }), brass = std({ color: '#d8a640', roughness: .25, metalness: .85 }), cloth = std({ color: '#39475a', roughness: .98 });
  tube([V(.33, .1, -.13), V(.25, .12, -.03), V(.12, .07, .03), V(0, .05, .04), V(-.12, .07, .03), V(-.25, .12, -.03), V(-.33, .1, -.13)], .0125, chrome, front);
  cap(V(0, -.4, .1), V(0, .05, .04), .018, chrome, front);
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#6b4824'; g.fillRect(0, 0, 256, 128); for (let y = 0; y < 16; y++) for (let x = 0; x < 32; x++) { const u = (x + y) % 2, l = g.createLinearGradient(x * 8, 0, x * 8 + 8, 0); l.addColorStop(0, u ? '#86643a' : '#6d4d2a'); l.addColorStop(.5, u ? '#a08762' : '#806642'); l.addColorStop(1, u ? '#86643a' : '#6d4d2a'); g.fillStyle = l; g.fillRect(x * 8, y * 8 + 1, 8, 6); }
  const wt = new THREE.CanvasTexture(c); wt.colorSpace = THREE.SRGBColorSpace; wt.anisotropy = 8; const wicker = std({ map: wt, bumpMap: wt, bumpScale: .006, roughness: .9, side: THREE.DoubleSide });
  const bk = new THREE.Mesh(new THREE.CylinderGeometry(.2, .15, .23, 28, 1, true).scale(1, 1, .72), wicker); bk.position.set(0, -.08, .27); front.add(bk); const rim = new THREE.Mesh(new THREE.TorusGeometry(.2, .011, 8, 36).rotateX(Math.PI / 2).scale(1, 1, .72), std({ color: '#80633d', roughness: .8 })); rim.position.set(0, .035, .27); front.add(rim); const bot = new THREE.Mesh(new THREE.CircleGeometry(.15, 24).rotateX(-Math.PI / 2).scale(1, 1, .72), wicker); bot.position.set(0, -.19, .27); front.add(bot); bk.castShadow = true;
  // A cluster of frangipani and fruit tucked under the rim.
  const bouquet = [];
  const oval = (x,y,z,w,h,d,angle,color) => bouquet.push([
    new THREE.SphereGeometry(1,12,8).scale(w,h,d).rotateY(angle).translate(x,y,z),color
  ]);
  for (const [x,z,col] of [[-.108,.26,'#ff8b0c'],[-.028,.315,'#ffb623'],[-.014,.205,'#f67c0a']]) {
    oval(x,.014,z,.055,.052,.055,0,col);
    oval(x+.013,.066,z,.024,.005,.011,.52,'#52762a');
  }
  for (let i=0;i<11;i++) {
    const a=i*2.4;
    oval(.076+.07*Math.cos(a),.034+i*.003,.274+.063*Math.sin(a),.068,.01,.022,-a,i%2?'#387035':'#719339');
  }
  for (const [x,y,z] of [[.116,.088,.32],[.045,.082,.277],[.104,.078,.213],[.004,.086,.346]]) {
    for(let j=0;j<5;j++) {
      const a=j*Math.PI*.4+x*17;
      oval(x+.023*Math.cos(a),y+j*.0009,z+.023*Math.sin(a),.025,.007,.015,-a+.35,'#fffaf1');
    }
    oval(x,y+.007,z,.013,.008,.013,0,'#ffc014');
  }
  const flowers = new THREE.Mesh(mergeGeos(bouquet),std({vertexColors:true,roughness:.7}));
  flowers.castShadow=flowers.receiveShadow=true;
  front.add(flowers);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(.028, 18, 10, 0, 6.3, 0, 1.6), brass); bell.position.set(.17, .125, .0); front.add(bell);
  const wh = new THREE.Group(); wh.position.set(0, -.67, .24); front.add(wh); const ty = new THREE.Mesh(new THREE.TorusGeometry(.31, .022, 10, 44).rotateY(Math.PI / 2), rubber); wh.add(ty); ty.castShadow = true; for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.0015, .0015, .6, 4), chrome); s.rotation.x = i * Math.PI / 12; wh.add(s); }
  const fender = new THREE.Mesh(new THREE.TorusGeometry(.35, .03, 6, 24, 2.2).rotateY(Math.PI / 2).rotateX(-.35), paint); fender.position.copy(wh.position); front.add(fender);
  for (const s of [1, -1]) {
    cap(V(s * .25, .118, -.03), V(s * .335, .098, -.135), .018, rubber, front); cap(V(s * .22, .1, .035), V(s * .33, .085, -.075), .0055, chrome, front); tube([V(s * .2, .11, .03), V(s * .13, .13, .12), V(s * .03, 0, .13), V(0, -.2, .1)], .004, rubber, front);
    const h = new THREE.Group(); h.position.set(s * .3, .115, -.09); h.rotation.y = s * .65; front.add(h); // hand wrapped round the grip
    const palm = new THREE.Mesh(new THREE.SphereGeometry(.043, 18, 14).scale(1.02, .52, .95), skin); palm.position.set(0, .012, -.018); h.add(palm); palm.castShadow = true;
    for (let i = 0; i < 4; i++) { const x = (i - 1.5) * .0205, r = .0098 - Math.abs(i - 1.3) * .0006; cap(V(x, .022, .008), V(x, .02, .034), r, skin, h); cap(V(x, .018, .036), V(x, -.008, .043), r * .96, skin, h); cap(V(x, -.01, .042), V(x, -.022, .02), r * .92, skin, h); }
    cap(V(-s * .036, .006, -.02), V(-s * .05, -.01, .012), .011, skin, h);
    cap(V(0, .012, -.045), V(s * .02, -.045, -.2), .027, skin, h); cap(V(s * .02, -.045, -.2), V(s * .06, -.13, -.42), .038, skin, h); cap(V(s * .035, -.08, -.29), V(s * .075, -.17, -.52), .056, cloth, h);
  }
  const fr = [[V(0, .86, .5), V(0, .42, -.1)], [V(0, .72, .54), V(0, .34, -.08)], [V(0, .34, -.08), V(0, .85, -.22)], [V(0, .34, -.08), V(0, .34, -.62)]]; for (const [a, b] of fr) cap(a, b, .017, paint, root);
  const rw = new THREE.Mesh(new THREE.TorusGeometry(.31, .022, 10, 40).rotateY(Math.PI / 2), rubber); rw.position.set(0, .33, -.62); rw.castShadow = true; root.add(rw);
  return { root, front, wh };
}
