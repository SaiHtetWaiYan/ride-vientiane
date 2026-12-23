import * as THREE from 'three'; import { view } from './device.js';
// What people, drivers and things answer when the rider runs into them: [Lao, the same sounds in Thai letters, English].
// Few devices have a Lao voice and most have a Thai one, so the Thai letters are there to be read aloud.
const SAY = {
  person: [['ໂອ໊ຍ!', 'โอ๊ย', 'Ouch!'], ['ລະວັງແດ່!', 'ระวังแด่', 'Please be careful!'], ['ຄ່ອຍໆແດ່!', 'ค่อยๆแด่', 'Slow down, please!'], ['ບໍ່ເປັນຫຍັງ', 'บ่เป็นหยัง', 'No problem.']],
  again: [['ອີກແລ້ວ!', 'อีกแล้ว', 'Not again!']],
  monk: [['ໃຈເຢັນໆ', 'ใจเย็นๆ', 'Take it easy.'], ['ບໍ່ເປັນຫຍັງ', 'บ่เป็นหยัง', 'No problem.']],
  stall: [['ລະວັງແດ່!', 'ระวังแด่', 'Please be careful!'], ['ໂອ໊ຍ!', 'โอ๊ย', 'Ouch! Mind my stall!']],
  driver: [['ຂີ່ດີໆແດ່!', 'ขี่ดีๆแด่', 'Ride properly!'], ['ລະວັງແດ່!', 'ระวังแด่', 'Watch out!']],
  parked: [['ປີ໊ບ! ປີ໊ບ!', '', 'Beep! Beep!']],
  tree: [['ໂອ໊ຍ!', 'โอ๊ย', 'Ouch! A tree!']],
  street: [['ໂອ໊ຍ!', 'โอ๊ย', 'Ouch! That was hard!']],
  wall: [['ໂອ໊ຍ!', 'โอ๊ย', 'Ouch! A wall!']]
};
export function makeBump({ bots, s, sound }) {
  const el = document.querySelector('#say'), P = new THREE.Vector3(), turn = {}; let who = null, left = 0, wait = 0, last = null, count = 0;
  const pick = k => { const l = SAY[k]; turn[k] = ((turn[k] ?? Math.random() * l.length | 0) + 1) % l.length; return l[turn[k]]; };
  // at: the person or vehicle that answers; nothing for the rider's own "ouch"
  const reply = (kind, at, by) => {
    if (wait > 0 && (at === last || !at || wait > .8)) return; count = at && at === last ? count + 1 : 0; last = at; const [lo, th, en] = pick(count && (kind === 'person' || kind === 'driver') ? 'again' : kind);
    el.children[0].textContent = lo; el.children[1].textContent = en; el.classList.add('show'); who = at; left = 2.6; wait = 2;
    try { sound.reply({ lo, th, en, by, horn: kind === 'parked' ? 'alarm' : kind === 'driver' ? (at.k === 'rider' || at.k === 'tuktuk' ? 'small' : at.k === 'cyclist' ? null : 'big') : null }); } catch (e) { console.warn(e); }
  };
  const say = (lo, en, at, time) => { el.children[0].textContent = lo; el.children[1].textContent = en; el.classList.add('show'); who = last = at; left = time; wait = 2; };
  return {
    say, get shown() { return left > 0 ? el.innerText : ''; },
    // after each step of the ride: car = moving vehicle touched, hit = solid thing touched, speed = before the crash, reach = how far a car sticks out in front
    step(car, hit, speed, reach = 0) {
      if (car) { if (speed > .6 || car.v > .6) reply('driver', car, car.who || car); return; }
      const fx = Math.sin(s.a), fz = Math.cos(s.a), sign = s.v < 0 ? -1 : 1, nx = s.x + fx * sign * reach, nz = s.z + fz * sign * reach; let best = null, bd = 1.15; for (const w of bots.near(nx, nz)) { const dx = w.x - nx, dz = w.z - nz, d = Math.hypot(dx, dz); if (d < bd && (dx * fx + dz * fz) * sign > -.3) { bd = d; best = w; } }
      if (best && speed > .9) { if (!(best.cross > 0)) { s.v *= .5; s.shake = Math.max(s.shake, .16); } best.cross = 2.4; reply(best.k === 'monk' ? 'monk' : 'person', best, best); return; }
      if (!hit || speed < 1.8) return;
      if (hit.tag === 'stall') { const w = bots.near(s.x, s.z, 4)[0]; if (w) w.cross = 2.4; reply('stall', w, w); } else if (hit.tag === 'parked') reply('parked', { x: (hit[0] + hit[2]) / 2, z: (hit[1] + hit[3]) / 2, y: 1.7 }); else reply(SAY[hit.tag] ? hit.tag : 'wall', null);
    },
    // keep the bubble over whoever is talking, or at the edge of the picture nearest to them
    draw(dt, camera) {
      wait -= dt; if (left <= 0) return; if ((left -= dt) <= 0) { el.classList.remove('show'); return; } let x = .5, y = .42;
      if (who) { P.set(who.x, who.y || (who.L ? 2.2 : 1.95), who.z).applyMatrix4(camera.matrixWorldInverse); const back = P.z > -.2, sd = P.x; P.applyMatrix4(camera.projectionMatrix); x = back ? (sd < 0 ? 0 : 1) : (P.x + 1) / 2; y = back ? .55 : (1 - P.y) / 2; }
      const hw = el.offsetWidth / 2 + 14, h = el.offsetHeight + 14; el.style.transform = `translate(${Math.max(hw, Math.min(view.w - hw, x * view.w))}px, ${Math.max(h + view.h * .2, Math.min(view.h * .62, y * view.h))}px) translate(-50%, -100%)`;
    }
  };
}
