import * as THREE from 'three';
import {at as screenPoint, view} from './device.js';

// Use the textured signs themselves as targets, including on rotated phones.
function linkSigns(signs,camera,link){
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  ray.far=32;
  function hitsSign(event){
    if(!event.target.matches('#view, #steer')||!document.body.classList.contains('on'))return false;
    const [x,y]=screenPoint(event);
    pointer.set(x*2/view.w-1,1-y*2/view.h);
    ray.setFromCamera(pointer,camera);
    return ray.intersectObjects(signs,false).some(({object,uv})=>!object.userData.logo||object.userData.logo(uv));
  }
  let press=null;
  document.addEventListener('pointerdown',event=>{
    if(event.isPrimary&&event.button===0&&hitsSign(event))press=event;
  },true);
  document.addEventListener('pointermove',event=>{
    if(press?.pointerId===event.pointerId&&Math.hypot(event.clientX-press.clientX,event.clientY-press.clientY)>7)press=null;
    if(event.pointerType==='mouse'&&event.target.id==='view')
      event.target.style.cursor=hitsSign(event)?'pointer':'';
  },true);
  document.addEventListener('pointercancel',()=>{press=null;},true);
  document.addEventListener('pointerup',event=>{
    if(press?.pointerId!==event.pointerId)return;
    press=null;
    if(hitsSign(event))link.click();
  },true);
}

// Someone at the CDE office: when the rider stops in front, the doors slide open and she walks out to say welcome.
export function makeHost({ door, bots, camera, sound, s }) {
  const welcome=document.querySelector('#cdeWelcome');
  linkSigns(door.signs,camera,welcome.querySelector('a'));
  const { out, side, leaves } = door, at = d => [door.x + out[0] * d, door.z + out[1] * d], turn = a => Math.atan2(Math.sin(a), Math.cos(a));
  const her = bots.dress({ k: 'woman', av: 'sinh2', tint: [1, 1, 1], gar: [.05, .2, .19], x: 0, z: 0, a: 0, ph: 0, amp: 0, wave: 0, pose: 0 }), IN = -.45, OUT = 3.1; let d = IN, open = 0, said = false, here = false, stay = 0;
  const show = on => { if (on === here) return; here = on; if (on) bots.still.push(her); else bots.still.splice(bots.still.indexOf(her), 1); };
  return {
    her, get state() { return { d: +d.toFixed(2), open: +open.toFixed(2), said, here }; },
    tick(dt) {
      if (dt <= 0) return; const ex = s.x - door.x, ez = s.z - door.z, far = Math.hypot(ex, ez), front = ex * out[0] + ez * out[1]; if (far > 60 && !here && !open) return;
      const wanted = here ? far < 22 : far < 17.5 && front > 1.2; stay = wanted ? 2 : stay - dt; const come = stay > 0;
      const want = come || d > IN ? 1 : 0; if (want && !open) sound.chime(); open = Math.max(0, Math.min(1, open + (want ? dt / .8 : -dt / 1.1))); leaves.forEach((m, i) => { const x = m.userData.x + (i ? 1 : -1) * open * 1.02; if (x !== m.position.x) { m.position.x = x; m.updateMatrixWorld(); } });
      if (come && open > .6) show(true); if (!here) return;
      // walk out as far as the rider leaves room for, or back in
      const lx = ex * side[0] + ez * side[1], room = Math.abs(lx) < 1.2 && front > 0 ? front - 1.5 : 99, goal = come ? Math.min(OUT, Math.max(.5, room)) : IN; const gap = goal - d, step = her.cross > 0 || (come && gap < 0 && gap > -.6) ? 0 : Math.sign(gap) * Math.min(Math.abs(gap), 1.25 * dt); d += step;
      const moving = Math.abs(step) > 1e-4; [her.x, her.z] = at(d); her.y = d < 1.75 ? .14 : Math.max(0, .14 - (d - 1.75) * .7); her.amp += ((moving ? 1.05 : 0) - her.amp) * Math.min(1, dt * 9); her.ph += Math.abs(step) * 4.1;
      const face = moving ? Math.atan2(out[0] * step, out[1] * step) : Math.atan2(s.x - her.x, s.z - her.z); her.a += turn(face - her.a) * Math.min(1, dt * 6); her.hail = Math.max(0, (her.hail || 0) - dt);
      if (come && !said && !moving && far < 21) { said = true; her.hail = 3.2; sound.welcome(her,welcome.querySelector('p').textContent); }
      welcome.hidden = !said || !wanted;
      if (!come && d <= IN + .01) { show(false); said = false; }
    }
  };
}
