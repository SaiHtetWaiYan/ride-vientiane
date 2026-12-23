import {makeBoarding} from './boarding.js';
import {makeWeather, wet, wind} from './weather.js';
import {makeLights} from './lights.js';
import '@fontsource/figtree/latin-900-italic.css';
import './ride.css';
import * as THREE from 'three';
import '@fontsource/figtree/600.css'; import '@fontsource/figtree/700.css'; import '@fontsource/noto-sans-lao/lao-600.css'; import '@fontsource/noto-sans-lao/lao-700.css';
import { Solids, inside, pts, roadIndex } from './util.js';
import { loadModels, vehicleSet } from './models.js'; import { loadPhotos, noiseTexture } from './textures.js';
import { makeSky } from './sky.js'; import { buildGround } from './ground.js'; import { buildBuildings } from './buildings.js'; import { buildTrees } from './trees.js'; import { buildLandmarks } from './landmarks.js'; import { buildPlaces } from './places.js'; import { buildStreet } from './street.js'; import { buildBike } from './bike.js'; import { buildBots } from './bots.js'; import { makePace } from './pace.js'; import { makePost } from './post.js'; import { buildGrass } from './grass.js'; import { makeMap, PLACES } from './map.js'; import { at, fit, goLight, goWide, light as low, phone, view } from './device.js'; import { makeSound } from './sound.js'; import { makeTouch } from './touch.js'; import { makeBump } from './bump.js'; import { makeHost } from './host.js';
const $ = s => document.querySelector(s), step = async (t, p) => { $('#load span').textContent = t; $('#load i').style.width = p + '%'; await new Promise(r => setTimeout(r, 20)); };

// Phones: smaller pictures, and no second copy of the city kept in memory once the graphics chip has it
function slim(scene) {
  const seen = new Set(); scene.traverse(o => { if (!o.isMesh && !o.isLine) return;
    for (const m of [].concat(o.material)) for (const k in m) { const t = m[k]; if (!t?.isCanvasTexture || seen.has(t)) continue; seen.add(t); const i = t.image; if (i.width * i.height < (low ? 1e6 : 3e6)) continue; const c = document.createElement('canvas'); c.width = i.width / 2; c.height = i.height / 2; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); i.width = i.height = 0; t.image = c; t.needsUpdate = true; }
    if (o.isInstancedMesh || seen.has(o.geometry)) return; seen.add(o.geometry); o.geometry.computeBoundingSphere(); for (const a of [o.geometry.index, ...Object.values(o.geometry.attributes)]) if (a?.onUpload && a.count > 3000) a.onUpload(function () { this.array = null; }); });
}

async function start() {
  const make = o => new THREE.WebGLRenderer({ canvas: $('#view'), antialias: false, ...o }); let renderer; try { renderer = make({ powerPreference: 'high-performance' }); } catch { renderer = make(); } renderer.toneMapping = THREE.AgXToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(68, 1, .08, 7000);
  let sharp = !low; try { if (localStorage.getItem('picture') === 'smooth') sharp = false; } catch {}
  const cap = n => Math.min(devicePixelRatio, Math.sqrt(n / (view.w * view.h))); /* sharpness that gives n picture dots, never more than the screen has */ let ratio = phone ? cap(sharp ? 2.1e6 : 1e6) : Math.min(1.4, cap(low ? 1e6 : 2.2e6)); const post = makePost(renderer), size = () => { fit(); renderer.setPixelRatio(ratio); renderer.setSize(view.w, view.h, false); camera.aspect = view.w / view.h; camera.fov = Math.min(86, Math.max(68, Math.atan(.5 / camera.aspect) * 360 / Math.PI)); /* see enough to the sides on an upright phone */ camera.updateProjectionMatrix(); post.size(); }; addEventListener('resize', size); size();
  await step('Unrolling the map', 8); const res = await fetch(import.meta.env.BASE_URL + 'city.json'); if (!res.ok) throw new Error('The city file could not be loaded.'); const raw = await res.json();
  await Promise.allSettled([document.fonts.load('700 40px Figtree'), document.fonts.load('700 40px "Noto Sans Lao"', 'ລາວ')]);
  const city = { buildings: raw.buildings.map(b => ({ ...b, p: pts(b.p), h: b.h / 10 })), roads: raw.roads.map(r => ({ ...r, p: pts(r.p), w: r.w / 10 })), trees: pts(raw.trees), green: raw.green.map(g => ({ k: g.k, p: pts(g.p) })), water: raw.water.map(pts), compounds: raw.compounds.map(pts), quay: pts(raw.quay), bank: pts(raw.bank) };
  city.land = [...city.quay, [6000, 2700], [6000, -6000], [-6000, -6000], [-6000, -760]];
  const near = city.near = roadIndex(city.roads), solids = new Solids(), noise = noiseTexture(), [ph, models] = await Promise.all([loadPhotos(), loadModels()]);
  const BC = 50, bg = new Map(); for (const b of city.buildings) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of b.p) x0 = Math.min(x0, q[0]), x1 = Math.max(x1, q[0]), z0 = Math.min(z0, q[1]), z1 = Math.max(z1, q[1]); for (let i = Math.floor((x0 - 2) / BC); i <= (x1 + 2) / BC; i++) for (let j = Math.floor((z0 - 2) / BC); j <= (z1 + 2) / BC; j++) { const k = i + ',' + j; if (!bg.has(k)) bg.set(k, []); bg.get(k).push(b.p); } }
  const hitB = (x, z) => (bg.get(Math.floor(x / BC) + ',' + Math.floor(z / BC)) || []).some(p => inside(x, z, p)), blocked = (x, z, m = .8) => hitB(x, z) || hitB(x + m, z) || hitB(x - m, z) || hitB(x, z + m) || hitB(x, z - m) || Math.hypot(x - 806, z + 734) < 20 || !!city.kept?.(x, z);
  await step('Paving the streets', 20); const sky = makeSky(scene, renderer, noise), ground = buildGround(scene, city, noise, ph);
  await step('Raising 7,669 buildings', 35); solids.tag = 'wall'; const houses = buildBuildings(scene, city, solids, noise, ph);
  await step('Building Patuxai and the temples', 55); const places = buildPlaces(scene, city, solids, noise, ph); await step('Stacking That Dam', 64); buildLandmarks(scene, city, solids);
  await step('Planting trees', 70); solids.tag = 'tree'; const trees = buildTrees(scene, city, solids, near, blocked, noise, ph);
  await step('Parking the tuk-tuks', 82); solids.tag = 'street'; const street = buildStreet(scene, city, solids, near, blocked, models); for (let i = 1; i < city.quay.length; i++) solids.wall(city.quay[i - 1], city.quay[i]);
  solids.tag = 'stall'; const bots = buildBots(scene, city, solids, near, blocked, street, models), grass = buildGrass(scene, city), bike = buildBike(scene); const s = { x: 0, z: 0, a: 0, v: 0, st: 0, lean: 0, yaw: 0, pitch: 0, t: 0, dist: 0, shake: 0 };
  const clear = (x, z) => !hitB(x, z) && inside(x, z, city.land);
  let travelHooks = null; // set once walking and driving are ready
  const go = (x, z, a, exact) => { if (travelHooks?.busy()) return; const n = near(x, z, r => r.k > 0) || city.roads.filter(r => r.k > 1).flatMap(r => r.p.map(p => ({ x: p[0], z: p[1], d: Math.hypot(p[0] - x, p[1] - z), r, dx: 0, dz: 1 }))).reduce((p, q) => p.d < q.d ? p : q); if (!exact || hitB(x, z)) { if (a === undefined) { a = Math.atan2(n.dx, n.dz); } const spots = [.22, 0, -.22, .4].map(k => { const o = n.r.w * k, q = { x: n.x - n.dz * o, z: n.z + n.dx * o }; for (let i = 0; i < 4; i++) solids.push(q, .6); return q; }); const ok = spots.find(q => clear(q.x, q.z)); if (!ok) return; ({ x, z } = ok); } const q = { x, z }; for (let i = 0; i < 4; i++) solids.push(q, .6); Object.assign(s, { x: q.x, z: q.z, a: a ?? s.a, v: 0, st: 0, yaw: 0, pitch: 0 }); travelHooks?.arrived(); };
  // Stand on a street with a clear line of sight to a landmark
  go.see = p => { const [tx, tz] = p.to; let best = null; for (let d = 26; d < 95; d += 6) for (let i = 0; i < 36; i++) { const n = near(tx + Math.sin(i / 5.73) * d, tz + Math.cos(i / 5.73) * d, r => r.k > 0); if (!n || n.d > 0) continue; const o = n.r.w * .22, x = n.x - n.dz * o, z = n.z + n.dx * o, D = Math.hypot(tx - x, tz - z); let bad = 0; for (let k = 2; k < D - 4; k += 2) { const X = x + (tx - x) * k / D, Z = z + (tz - z) * k / D; if (hitB(X, Z)) { const own = city.buildings.some(b => b.o && (b.s === 3 || b.s === 5) && Math.hypot(b.o.cx - tx, b.o.cz - tz) < 25 && inside(X, Z, b.p)); if (!own) bad += 6; } } const sc = bad + Math.abs(D - 48) * .1; if (!best || sc < best.sc) best = { sc, x, z }; } if (!best) return go(p.x, p.z); go(best.x, best.z, Math.atan2(tx - best.x, tz - best.z), true); };
  go(PLACES[0].x, PLACES[0].z, PLACES[0].a, true); const map = makeMap(city, go);
  await step('Waiting for the light', 92); let tod='day', weather='Breeze';
  const atmosphere=makeWeather(scene,trees), lights=makeLights(scene,street,city.roads,noise);
  const times=['day','sunset','night'], forecasts=['Breeze','Wind','Rain'];
  const next=(list,item)=>list[(list.indexOf(item)+1)%list.length];

  const keys = new Set(), down = (...k) => k.some(x => keys.has(x)); let mode = 'cover', fly = 0, looked = 0;
  let capT; const caption = t => { const c = $('#cap'); c.textContent = t; c.classList.add('show'); clearTimeout(capT); capT = setTimeout(() => c.classList.remove('show'), 7000); };
  const transport = $('#travel');
  let travel = 'ride';
  const parkedBike = vehicleSet(scene, models, 'bicycle', 1);
  const playerCar = vehicleSet(scene, models, 'compact', 1);
  const vehiclePose = new THREE.Matrix4();
  const vehiclePaint = new THREE.Color('#397b77');
  function positionVehicle(model, pose = s, paint = vehiclePaint) {
    vehiclePose.makeRotationY(pose.a).setPosition(pose.x, 0, pose.z);
    model.begin();
    model.add(vehiclePose, paint);
    model.end();
  }
  const parked = {ride: null, drive: null};
  function findParkingSpace(distances, radius) {
    for (const distance of distances) {
      for (const angle of [0, Math.PI, Math.PI / 2, -Math.PI / 2, .8, -.8, 2.4, -2.4]) {
        const x = s.x + distance * Math.cos(s.a + angle);
        const z = s.z - distance * Math.sin(s.a + angle);
        if (clear(x, z) && !solids.push({x, z}, radius) && !street.bump({x, z})) {
          return {x, z, a: s.a};
        }
      }
    }
  }
  parked.drive = findParkingSpace([5, 7, 10, 14], 2.2);
  if (parked.drive) positionVehicle(playerCar, parked.drive);

  let streetVehicle = null;
  const drivingModels = new Map();
  function nearbyVehicle() {
    let closest = null, best = Infinity;
    function consider(spot, target, reach) {
      if (!spot) return;
      const dx = spot.x - s.x, dz = spot.z - s.z;
      if (Math.abs(dx) > reach || Math.abs(dz) > reach) return;
      const distance = dx*dx + dz*dz;
      if (distance <= reach*reach && distance < best) {
        closest = target;
        best = distance;
      }
    }
    consider(parked.ride, 'ride', 1.8);
    consider(parked.drive, 'drive', 2.8);
    for (const vehicle of street.parkedVehicles) {
      if (!vehicle.occupied) consider(vehicle, vehicle, vehicle.kind === 'scooter' ? 1.8 : 2.8);
    }
    return closest;
  }
  function vehicleLabel(vehicle) {
    return {scooter:'motorbike',pickup:'pickup',van:'van',tuktuk:'tuk-tuk'}[vehicle?.kind] || 'car';
  }
  const boarding = makeBoarding(scene, models);
  const actionLabel = transport.querySelector('span');
  // The bike comes along on a map jump or "Back to road", so it is never left behind.
  travelHooks = {
    busy: () => boarding.active,
    arrived() {
      if (travel === 'ride') return;
      parked.ride = findParkingSpace(travel === 'drive' ? [2.4, 3, 4.5] : [1.3, 1.6, 2.2, 3, 4.5], .4) || {x:s.x, z:s.z, a:s.a};
      positionVehicle(parkedBike, parked.ride);
      parkedBike.im.visible = true;
    }
  };
  // How far the vehicle reaches ahead and behind, so its nose and tail meet walls too
  function vehicleShape() {
    if (travel !== 'drive' || streetVehicle?.kind === 'scooter') return {radius:.5, reach:0, extra:0};
    const [width, , length] = models.vehicles[streetVehicle?.m || 'compact'].size;
    const radius = Math.min(1.1, width / 2);
    return {radius, reach:Math.max(0, length / 2 - radius), extra:Math.max(0, radius - .45)};
  }
  const KEY_WORDS = {ride:['pedal','steer','brake','faster'], walk:['walk','turn','step back','run'], drive:['drive','steer','brake','faster']};
  function showKeys() {
    document.querySelectorAll('#keys [data-word]').forEach((el, i) => { el.textContent = KEY_WORDS[travel][i]; });
    const box = $('#keys'); document.body.classList.remove('pedalled'); box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
  }
  function refreshVehicleAction() {
    const available = !boarding.active && mode === 'ride' && !map.open;
    const target = travel === 'walk' ? nearbyVehicle() : 'walk';
    transport.hidden = !available || !target;
    if (transport.hidden) return;
    let label;
    if (travel === 'walk') {
      if (target === 'ride') label = 'Get on bike';
      else if (target.kind === 'scooter') label = 'Get on motorbike';
      else label = 'Enter ' + vehicleLabel(target);
    } else if (travel === 'ride') label = 'Get off bike';
    else if (streetVehicle?.kind === 'scooter') label = 'Get off motorbike';
    else label = 'Exit ' + vehicleLabel(streetVehicle);
    if (actionLabel.textContent !== label) actionLabel.textContent = label;
  }
  function useVehicle() {
    if (boarding.active || mode !== 'ride' || map.open) return;
    const next = travel === 'walk' ? nearbyVehicle() : 'walk';
    if (!next) return;
    const pedestrian = {x:s.x,z:s.z};
    let exit;
    if (next === 'walk') {
      const offset = travel === 'drive' && streetVehicle?.kind !== 'scooter' ? 1.85 : 1;
      exit = findParkingSpace([offset, offset + .5], .4);
      if (!exit) {
        caption('Move to a clearer spot to park.');
        return;
      }
    }
    function switchMode() {
      if (next === 'walk') {
        if (streetVehicle) {
          street.returnParked(streetVehicle, s);
          drivingModels.get(streetVehicle.m).im.visible = false;
          streetVehicle = null;
        } else {
          parked[travel] = {x:s.x, z:s.z, a:s.a};
          positionVehicle(travel === 'ride' ? parkedBike : playerCar);
        }
        Object.assign(s, exit);
      } else if (typeof next === 'object') {
        streetVehicle = next;
        street.collectParked(next);
        Object.assign(s, {x:next.x, z:next.z, a:next.a});
        if (!drivingModels.has(next.m)) drivingModels.set(next.m, vehicleSet(scene, models, next.m, 1));
        const model = drivingModels.get(next.m);
        model.im.visible = true;
        positionVehicle(model, s, next.c);
      } else {
        Object.assign(s, parked[next]);
        parked[next] = null;
      }
      s.v = s.lean = s.st = s.yaw = s.pitch = 0;
      travel = streetVehicle ? 'drive' : next;
      refreshVehicleAction();
      parkedBike.im.visible = travel !== 'ride';
      const instruction = {walk:'Walking · Move forward or back and turn to look around.', ride:'On the bike · Pedal to move.', drive:'Driving · Accelerate to move and brake to stop.'};
      caption(streetVehicle?.kind === 'scooter' ? 'Motorbike · Accelerate to ride.' : instruction[travel]);
      showKeys();
      transport.blur();
      document.body.classList.remove('menu');
      $('#more').setAttribute('aria-expanded', 'false');
    }
    const exiting = next === 'walk';
    const animate = exiting ? travel === 'drive' : next !== 'ride';
    if (!animate) { switchMode(); return; }
    if (!exiting) switchMode();
    const model = streetVehicle ? drivingModels.get(streetVehicle.m) : playerCar;
    s.v = 0;
    boarding.start(s, exiting ? exit : pedestrian, model, streetVehicle?.m || 'compact',
      streetVehicle?.c || vehiclePaint, !exiting, () => { if (exiting) switchMode(); });
    refreshVehicleAction();
  };
  transport.onclick = useVehicle;
  const sound = makeSound({ city, street, bots, places: PLACES, s, caption }), hello = () => { bots.ring(); sound.greet(); }, pad = makeTouch({ hello, awake: sound.start });
  const bump = makeBump({ bots, s, sound }), host = makeHost({ door: city.cde, bots, camera, sound, s });
  function setScene(){
    wet.value=Number(weather==='Rain');
    sky.set(tod);
    houses.lighting();
    for(const button of document.querySelectorAll('[data-time]')){
      button.setAttribute('aria-pressed',button.dataset.time===tod);
    }
    $('#light').textContent={day:'Daylight',sunset:'Sunset',night:'Night'}[next(times,tod)];
    $('#weather').textContent=$('#forecast').textContent=weather;
  }
  const light=()=>{tod=next(times,tod);setScene();};
  const changeWeather=()=>{weather=next(forecasts,weather);setScene();};
  setScene();
  const begin = () => { if (mode !== 'cover' || !window.started) return; mode = 'fly'; fly = 0; document.body.classList.add('riding'); $('#free').blur(); goWide(); try { sound.start(); } catch (e) { console.warn(e); } };
  for(const button of document.querySelectorAll('[data-time]')){
    button.onclick=()=>{if(tod!==button.dataset.time){tod=button.dataset.time;setScene();}};
  }
  $('#weather').onclick=$('#forecast').onclick=e=>{changeWeather();e.currentTarget.blur();};
  $('#free').onclick = () => begin(); $('#light').onclick = e => { light(); e.currentTarget.blur(); }; $('#mini').onclick = () => map.toggle(); $('#road').onclick = () => go(s.x, s.z); const picLabel = () => { $('#pic').textContent = sharp ? 'Picture: sharp' : 'Picture: smooth'; }; picLabel(); $('#pic').onclick = () => { sharp = !sharp; try { localStorage.setItem('picture', sharp ? 'sharp' : 'smooth'); } catch {} picLabel(); if (sharp) goLight(false); ratio = cap(sharp ? 2.1e6 : 1e6); size(); }; const sndLabel = () => { $('#snd').textContent = sound.on ? 'Sound on' : 'Sound off'; $('#snd').setAttribute('aria-pressed', sound.on); }; $('#snd').onclick = e => { sound.toggle(); sndLabel(); e.currentTarget.blur(); }; sndLabel(); $('#close').onclick = () => map.toggle(false);
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (/^(Arrow|Space)/.test(e.code) && e.target.tagName !== 'BUTTON') e.preventDefault(); if (e.repeat) return; if (e.target.tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter')) return; if (mode === 'cover') { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); begin(); } return; } if (boarding.active) return; if (e.code === 'KeyE') { useVehicle(); return; } keys.add(e.code); if (e.code === 'KeyM') map.toggle(); if (e.code === 'Escape') map.toggle(false); sound.start(); if (e.code === 'Space') hello(); if (e.code === 'KeyR') go(s.x, s.z); if (e.code === 'KeyT') light(); if(e.code==='KeyF') changeWeather(); });
  addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); pad.clear(); });
  let drag = null; $('#view').onpointerdown = e => { if (drag) return; drag = [...at(e), e.pointerId]; $('#view').setPointerCapture(e.pointerId); }; $('#view').onpointermove = e => { if (!drag || e.pointerId !== drag[2]) return; const [mx, my] = at(e); s.yaw = Math.max(-2.6, Math.min(2.6, s.yaw + (mx - drag[0]) * .004)); s.pitch = Math.max(-.7, Math.min(1, s.pitch + (my - drag[1]) * .003)); drag = [mx, my, e.pointerId]; looked = 0; }; $('#view').onpointerup = $('#view').onpointercancel = e => { if (drag && e.pointerId === drag[2]) drag = null; };

  const ride = dt => {
    const gas = down('KeyW', 'ArrowUp') || pad.gas, brake = down('KeyS', 'ArrowDown') || pad.brake, turn = (down('KeyA', 'ArrowLeft') ? 1 : 0) - (down('KeyD', 'ArrowRight') ? 1 : 0) || pad.turn, fast = down('ShiftLeft', 'ShiftRight') || pad.fast;
    const top = travel === 'drive' ? (fast ? 17 : 11) : fast ? 13 : pad.gas ? pad.top : 7.5;
    if (gas && !phone && !document.body.classList.contains('pedalled')) document.body.classList.add('pedalled');
    if (travel === 'walk') {
      const target = gas ? (fast ? 3.5 : 1.65) : brake ? -1.15 : 0;
      s.v += (target - s.v) * (1 - Math.exp(-14 * dt));
      s.a += turn * 2.1 * dt;
    } else {
    if (gas && s.v < top) s.v = Math.min(top, s.v + (s.v < 0 ? 6 : 3.2 * (1.1 - s.v / (top + 1))) * dt); else if (brake) s.v = s.v > .05 ? Math.max(0, s.v - 7 * dt) : Math.max(-1.6, s.v - 1.5 * dt); else s.v *= Math.exp(-(s.v > top ? .9 : .28) * dt);
    const lim = .62 / (1 + Math.abs(s.v) * .26); s.st += (turn * lim - s.st) * (1 - Math.exp(-dt * 5)); s.a += s.v / (travel === 'drive' ? 2.4 : 1.1) * Math.tan(s.st) * dt; if (travel === 'ride') s.lean += (Math.atan(s.v * s.v / 1.1 * Math.tan(s.st) / 9.8) * .55 - s.lean) * (1 - Math.exp(-dt * 6));
    }
    const shape = vehicleShape(); let car = null, hit = null; const speed = Math.abs(s.v), n = Math.ceil(speed * dt / .3) || 1; for (let i = 0; i < n; i++) { const q = { x: s.x + Math.sin(s.a) * s.v * dt / n, z: s.z + Math.cos(s.a) * s.v * dt / n }, ox = q.x, oz = q.z; solids.last = null; for (let pass = 0; pass < 2; pass++) for (const o of shape.reach ? [shape.reach, 0, -shape.reach] : [0]) { const dx = Math.sin(s.a) * o, dz = Math.cos(s.a) * o, c = { x: q.x + dx, z: q.z + dz }; solids.push(c, shape.radius); if (!pass) car = street.bump(c, shape.extra) || car; q.x = c.x - dx; q.z = c.z - dz; } hit ||= solids.last; q.x = Math.max(-1560, Math.min(1680, q.x)); q.z = Math.max(-1420, Math.min(1560, q.z)); const mv = Math.hypot(q.x - ox, q.z - oz); if (mv > .001) { const ax = (q.x - ox) / mv, az = (q.z - oz) / mv, into = -(ax * Math.sin(s.a) + az * Math.cos(s.a)) * Math.sign(s.v || 1); if (into > .25) { if (Math.abs(s.v) > 2) s.shake = .25; s.v *= Math.max(0, 1 - into * .9); s.a += (Math.sin(s.a) * az - Math.cos(s.a) * ax > 0 ? -1 : 1) * .03 * (1 - into * .5); } } if (inside(q.x, q.z, city.land)) { s.x = q.x; s.z = q.z; } }
    bump.step(car, hit, speed, shape.reach); s.dist += s.v * dt; s.shake *= Math.exp(-dt * 6); looked += dt; if (!drag && looked > 1.2 && Math.abs(s.v) > 1) { s.yaw *= Math.exp(-dt * 2); s.pitch *= Math.exp(-dt * 2); }
  };
  const E = new THREE.Euler(0, 0, 0, 'YXZ'), eye = new THREE.Vector3(), qEnd = new THREE.Quaternion(), qA = new THREE.Quaternion(), LM = new THREE.Matrix4(), from = new THREE.Vector3(), tgt = new THREE.Vector3(), U = new THREE.Vector3(0, 1, 0);
  let follow = 4.8;
  const place = () => { bike.root.position.set(s.x, 0, s.z); bike.root.rotation.set(0, s.a, -s.lean, 'YXZ'); bike.front.rotation.y = s.st * .9; bike.wh.rotation.x = s.dist / .33; const bob = Math.sin(s.dist * 1.9) * .008 * Math.min(1, Math.abs(s.v) / 3); const k = Math.sin(s.lean) * 1.3; eye.set(s.x + Math.cos(s.a) * (k + bob) - Math.sin(s.a) * .2, 1.6 + bob * .6 + (Math.random() - .5) * s.shake * .1, s.z - Math.sin(s.a) * (k + bob) - Math.cos(s.a) * .2); E.set(-.135 - s.pitch, s.a + Math.PI + s.yaw + s.st * .25, s.lean * .55); if (travel === 'drive') {
      if (streetVehicle) positionVehicle(drivingModels.get(streetVehicle.m), s, streetVehicle.c);
      else positionVehicle(playerCar);
      let room = 4.8; // stay in front of a building behind the car
      for (let d = .6; d <= 5.4; d += .4) if (hitB(s.x - d * Math.sin(s.a), s.z - d * Math.cos(s.a))) { room = Math.max(.3, d - .9); break; }
      follow = Math.min(room, follow + (room - follow) * .08);
      eye.set(s.x - follow * Math.sin(s.a), 2.75, s.z - follow * Math.cos(s.a));
      E.set(-.23 - s.pitch, s.a + Math.PI + s.yaw, 0);
    } else if (travel === 'walk') {
      eye.y = 1.68 + Math.sin(s.dist * 4) * .025;
    }
    qEnd.setFromEuler(E); };
  const aerial = t => { const a = 2.05 + Math.sin(t * .05) * .22; from.set(806 + Math.sin(a) * 86, 32, -734 + Math.cos(a) * 86);
    const offset = Math.min(42,camera.aspect*23);
    tgt.set(806 - Math.cos(a)*offset, 14, -734 + Math.sin(a)*offset); qA.setFromRotationMatrix(LM.lookAt(from, tgt, U)); };
  let stName = ''; const hud = () => { $('#speed').style.setProperty('--pace',Math.min(1,Math.abs(s.v)/13)); $('#speed b').textContent = Math.round(Math.abs(s.v) * 3.6); const rd = near(s.x, s.z, r => r.k > 0 && (r.lo || r.en)), r = rd && rd.d < 1 ? rd : near(s.x, s.z, r => r.lo || r.en), on = r && r.d < 14 ? r.r : null, k = on ? on.lo + on.en : ''; if (k !== stName) { stName = k; $('#st').textContent = on ? on.lo || on.en : ''; $('#en').textContent = on ? (on.lo ? on.en : '') : 'Vientiane'; } };
  const tags = [...document.querySelectorAll('.hello')], hp = new THREE.Vector3(), greet = () => { const used = []; const l = mode === 'ride' && bots.greeting() ? bots.nearest(s.x, s.z, s.a + s.yaw) : []; tags.forEach((t, i) => { let w = l[i]; if (w) { hp.set(w.x, 1.95, w.z).project(camera); const hx = hp.x * view.w / 2, hy = hp.y * view.h / 2; if (used.some(u => Math.abs(u[0] - hx) < 110 && Math.abs(u[1] - hy) < 44)) w = null; else used.push([hx, hy]); } if (w) { t.style.transform = `translate(${(hp.x + 1) / 2 * view.w}px, ${(1 - hp.y) / 2 * view.h}px) translate(-50%, -100%)`; } t.classList.toggle('show', !!w); }); };
  $('#view').addEventListener('webglcontextlost', () => { renderer.setAnimationLoop(null); if (!document.hidden) goLight(true); window.stopped('The graphics stopped. Try again, and the game will use a lighter picture if it needs to.'); }); // phones do this when memory runs short
  const clock = new THREE.Timer(), beat = phone ? 3 : 2, ahead = phone ? 26 : 42; /* how often, and how far ahead, shadows are drawn */ let n = 0, mute = false;
  const pace = makePace({ get: () => ratio, set: r => { ratio = r; size(); }, lite: on => { if (on !== undefined) post.lite = on; return post.lite; }, top: () => phone ? cap(sharp ? 2.8e6 : 1.3e6) : Math.min(2, cap(low ? 1.3e6 : 4.2e6)), ...(phone && { slowAt: 38, floor: () => cap(sharp ? 1.45e6 : .7e6) }) });
  const frame = now => {
    clock.update(now); const rawDt = Math.max(0, clock.getDelta()); if (!document.hidden) pace(rawDt); const dt = Math.min(.05, rawDt); s.t += dt; if (mode === 'ride' && !boarding.active && !map.open) { ride(dt); } place(); let h = 0;
    if (mode === 'ride') { camera.position.copy(eye); camera.quaternion.copy(qEnd); } else { aerial(s.t); if (mode === 'fly') { fly += Math.min(.25, rawDt) / 4.2; const k = fly >= 1 ? 1 : fly * fly * fly * (fly * (fly * 6 - 15) + 10); camera.position.lerpVectors(from, eye, k); const side = Math.sin(Math.PI * k) * 75; camera.position.x += side * .585; camera.position.z += side * .81; /* swing round Patuxai */ camera.position.y = eye.y + (from.y - eye.y) * (1 - k) ** 1.5; camera.quaternion.slerpQuaternions(qA, qEnd, k); if (fly >= 1) { mode = 'ride'; document.body.classList.add('on'); } } else { camera.position.copy(from); camera.quaternion.copy(qA); } h = camera.position.y; }
    boarding.update(map.open ? 0 : Math.min(rawDt,.15),camera,s,travel === 'drive' && streetVehicle?.kind === 'scooter');
    bike.root.visible = mode !== 'cover' && travel === 'ride'; if (bike.root.visible) bike.root.updateMatrixWorld(); const cx = camera.position.x, cz = camera.position.z; if (h >= 20 || n % beat === 1) sky.follow(mode === 'cover' ? 790 : cx + Math.sin(s.a) * (h > 20 ? 0 : ahead), mode === 'cover' ? -720 : cz + Math.cos(s.a) * (h > 20 ? 0 : ahead), s.t); trees.update(cx, cz, h); if (n % 10 === 0) { street.show(cx, cz, h); places.show(cx, cz, h); if (phone) { houses.show(cx, cz, h, 750);  } } const look = mode === 'ride' ? s.a + s.yaw : null; street.tick(dt, s.x, s.z, look, bots.walkers);
    atmosphere(camera,s.t,dt,weather); lights(camera,s,mode==='ride',dt,travel!=='walk');
    if (dt > 0) bots.tick(dt, s.x, s.z, s.v, s.a, look); if (mode === 'ride') host.tick(dt); greet(); bump.draw(rawDt, camera); if (mode === 'ride' && !mute) try { sound.tick(dt, { gust:wind.value.y, rain:!!wet.value, sunset: tod !== 'day', pedalling: travel !== 'ride' || pad.gas || down('KeyW', 'ArrowUp'), engine: travel !== 'drive' ? null : /scooter|tuktuk/.test(streetVehicle?.kind) ? 'small' : 'big' }); } catch (e) { mute = true; console.warn(e); } /* never let sound stop the picture */ ground.tick(s.t);
    if (n++ % 3 === 0) { map.draw(s.x, s.z, s.a); hud(); refreshVehicleAction(); } grass(cx, cz, h); renderer.shadowMap.needsUpdate = h >= 20 || n % beat === 1 % beat; post.render(scene, camera, s.t);
  };
  scene.updateMatrixWorld(true); scene.matrixWorldAutoUpdate = false; if (phone || low) { slim(scene); post.lite = true; } // the city never moves; only the bike and the sun are updated each frame
  // Hand the city to the graphics chip in small pieces. All at once freezes the page, and phones may then stop the graphics.
  const rest = ms => new Promise(r => setTimeout(r, ms)); place(); aerial(0); const look = (p, q) => { camera.position.copy(p); camera.quaternion.copy(q); camera.updateMatrixWorld(); }; look(from, qA); sky.follow(790, -720, 0); trees.update(from.x, from.z, from.y); street.show(from.x, from.z, from.y); places.show(from.x, from.z, from.y); if (phone) houses.show(from.x, from.z, from.y, 750);
  const kids = scene.children.filter(o => o.visible && !o.isLight), lost = () => renderer.getContext().isContextLost(); for (const o of kids) o.visible = false;
  for (let i = 0, k = 4; i < kids.length && !lost();) { const some = kids.slice(i, i + k), t0 = performance.now(); i += k; for (const o of some) o.visible = true; await Promise.race([renderer.compileAsync(scene, camera), rest(4000)]); renderer.shadowMap.needsUpdate = true; post.render(scene, camera, 0); look(eye, qEnd); post.render(scene, camera, 0); look(from, qA); /* the view from the air and from the bicycle */ renderer.getContext().readPixels(0, 0, 1, 1, 6408, 5121, new Uint8Array(4)); /* wait until it is really drawn */ for (const o of some) o.visible = false; const ms = performance.now() - t0; k = ms < 200 ? Math.min(96, k * 2) : ms > 500 ? Math.max(2, k >> 1) : k; $('#load i').style.width = 92 + 7 * Math.min(1, i / kids.length) + '%'; await rest(0); }
  for (const o of kids) o.visible = true; if (lost()) return;
  renderer.setAnimationLoop(frame); window.started = true; await step('Ready', 100); document.body.classList.add('ready');
  if (import.meta.env.DEV) window.__game = { sound, bump, host, pad, map, places, solids, get q() { return { ratio, lite: post.lite, fps: pace.fps() }; }, post, bots, s, go, ride, frame, renderer, scene, camera, city, keys, begin, light, street, skip: () => { begin(); fly = 1; }, view: (x, y, z, tx, ty, tz) => { renderer.setAnimationLoop(null); trees.update(x, z, y); street.show(x, z, y); places.show(x, z, y); sky.follow(tx, tz, s.t); camera.position.set(x, y, z); camera.lookAt(tx, ty, tz); grass(x, z, y); renderer.shadowMap.needsUpdate = true; post.render(scene, camera, 0); }, resume: () => renderer.setAnimationLoop(frame) };
}
start().catch(e => { console.error(e); window.stopped(!/WebGL/i.test(e.message) ? 'The city didn’t load. Check your connection and try again.' : phone ? window.elsewhere : 'This browser can’t show 3D graphics. Turn on hardware acceleration in its settings, or use another browser.'); });
