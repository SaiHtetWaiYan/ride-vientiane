import { at, view } from './device.js';
// One thumb rides: a joystick appears wherever the left thumb lands. Up or sideways pedals, further out goes fast, down brakes.
export function makeTouch({ hello, awake }) {
  const pad = { turn: 0, gas: false, brake: false, fast: false, top: 7.5 }, $ = s => document.querySelector(s), zone = $('#steer'), ring = $('#ring'), knob = $('#knob'), R = 50, c = document.body.classList; let id = null, o = null;
  const move = ([x, y]) => {
    const dx = x - o[0], dy = y - o[1], d = Math.hypot(dx, dy), k = Math.min(1, d / R), s = Math.min(1, Math.abs(dx) / R); knob.style.transform = `translate(${dx / (d || 1) * Math.min(d, R)}px, ${dy / (d || 1) * Math.min(d, R)}px)`;
    pad.brake = dy > R * .4 && dy > Math.abs(dx) * .8; pad.gas = !pad.brake && k > .22; pad.fast = pad.gas && d > R * 1.5; pad.top = 2.5 + 5 * k; pad.turn = s < .1 ? 0 : -Math.sign(dx) * ((s - .1) / .9) ** 1.4; ring.classList.toggle('fast', pad.fast);
    if (d > R * .5) c.add('used');
  };
  const free = () => { id = null; Object.assign(pad, { turn: 0, gas: false, brake: false, fast: false }); ring.classList.remove('held', 'fast'); ring.style.left = ring.style.top = knob.style.transform = ''; };
  zone.onpointerdown = e => { if (id !== null) return; id = e.pointerId; zone.setPointerCapture(id); const [x, y] = at(e); o = [Math.max(R + 14, x), Math.min(view.h - R - 14, y)]; ring.style.left = o[0] + 'px'; ring.style.top = o[1] + 'px'; ring.classList.add('held'); awake(); };
  zone.onpointermove = e => { if (e.pointerId === id) move(at(e)); };
  zone.onpointerup = zone.onpointercancel = zone.onlostpointercapture = e => { if (e.pointerId === id) free(); };
  $('#hi').onclick = hello; $('#more').onclick = () => $('#more').setAttribute('aria-expanded', c.toggle('menu'));
  addEventListener('pointerdown', e => { if (c.contains('menu') && !e.target.closest('#tools, #more')) { c.remove('menu'); $('#more').setAttribute('aria-expanded', false); } }, true);
  pad.clear = free; addEventListener('contextmenu', e => { if (c.contains('touch')) e.preventDefault(); });
  return pad;
}
