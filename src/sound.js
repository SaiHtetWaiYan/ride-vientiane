// All sound is made here, with no recordings: noise and tones for the street, and the device's own voices for speech.
const TALK = {
  'Patuxai': 'Patuxai, the Victory Gate. It honours those who died in the fight for independence.',
  'That Dam': 'That Dam, the Black Stupa. Legend says a seven-headed naga lives here and protects the city.',
  'Presidential Palace': 'The Presidential Palace. It is used for state ceremonies.',
  'Wat Si Saket': 'Wat Si Saket, built in 1818. Its cloister holds thousands of Buddha images.',
  'Haw Phra Kaew': 'Haw Phra Kaew. This temple once housed the Emerald Buddha. Today it is a museum.',
  'Wat Ong Teu': 'Wat Ong Teu, the Temple of the Heavy Buddha.',
  'King Anouvong statue': 'King Anouvong, the last king of Vientiane. He faces the Mekong.',
  'Night Market': 'The Night Market. Stalls sell clothes, crafts and souvenirs beside the river.',
  'Mekong boardwalk': 'The Mekong River. The land on the far side is Thailand.',
  'Wat Si Muang': 'Wat Si Muang, home of the city pillar.',
  'CDE office': 'The CDE office. The Centre for Development and Environment.'
};
export function makeSound({ city, street, bots, places, s, caption }) {
  const speech = window.SpeechSynthesisUtterance && window.speechSynthesis; let ctx, out, on = true, L = {}, told = new Set(), slow = 0, kept = [], near = { water: 999, crowd: 0, temple: 999 }, next = { babble: 0, bird: 1, gong: 6, tick: 0 }, seenShake = 0, quiet = 0; try { on = localStorage.getItem('sound') !== 'off'; } catch {}
  const temples = city.buildings.filter(b => b.s === 3).map(b => b.p[0]);

  // Speech
  const voice = (...langs) => { const all = speech?.getVoices() || []; for (const l of langs) { const v = all.find(v => (v.lang || '').replace('_', '-').toLowerCase().startsWith(l)); if (v) return v; } };
  speech?.getVoices();
  const speak = (text, v, { pitch = 1, rate = 1, volume = 1 } = {}) => { if (!speech || !on) return; const u = new SpeechSynthesisUtterance(text); if (v) { u.voice = v; u.lang = v.lang; } Object.assign(u, { pitch, rate, volume }); kept.push(u); if (kept.length > 8) kept.shift(); speech.speak(u); };
  // Some browsers list a Thai voice that makes no sound: it "finishes" a long sentence at once. Try it silently first, and trust it only if it takes its time.
  const TRY = { lo: 'ສະບາຍດີ ເຈົ້າສະບາຍດີບໍ', th: 'สวัสดีค่ะ สบายดีไหมคะ' }, works = {};
  const probe = () => { if (!speech) return; for (const l of ['lo', 'th']) { const v = voice(l); if (!v || l in works) continue; works[l] = false; const u = new SpeechSynthesisUtterance(TRY[l]); let t0 = 0; u.voice = v; u.lang = v.lang; u.volume = 0; u.onstart = () => t0 = performance.now(); u.onend = () => works[l] = t0 > 0 && performance.now() - t0 > 600; u.onerror = () => { delete works[l]; }; kept.push(u); speech.speak(u); } };
  // A voice that fits the person. Browsers do not say whether a voice is a man's or a woman's, so the usual ones are listed by name.
  const HER = /\b(female|samantha|karen|moira|tessa|kate|serena|martha|susan|zoe|ava|allison|nicky|victoria|fiona|catherine|stephanie|zira|hazel|heera|linda|aria|jenny|sonia|libby|michelle|natasha|clara|emma|kanya|narisa|premwadee|achara|keomany|google us english)\b/i, HIM = /\b(male|daniel|arthur|alex|tom|aaron|gordon|oliver|rishi|evan|nathan|lee|david|mark|george|ryan|guy|james|william|andrew|brian|christopher|eric|roger|steffan|pattara|niwat|chanthavong)\b/i;
  const sexOf = v => HER.test(v.name) ? 'woman' : HIM.test(v.name) ? 'man' : null;
  const cast = who => { // [language, voice, pitch]
    const sex = who?.k === 'woman' ? 'woman' : 'man', all = speech?.getVoices() || [], code = v => (v.lang || '').replace('_', '-').toLowerCase(), n = who ? who.tone ??= Math.random() : 0;
    for (const l of ['lo', 'th', 'en']) { if (l !== 'en' && !works[l]) continue; const fit = all.filter(v => code(v).startsWith(l) && sexOf(v) === sex); if (fit.length) return [l, fit[n * fit.length | 0], (sex === 'woman' ? 1 : .92) + n * .14]; }
    const l = works.lo ? 'lo' : works.th ? 'th' : 'en', any = all.filter(v => code(v).startsWith(l)), v = any.find(v => !sexOf(v)) || voice(l); return [l, v, sex === 'woman' ? 1.35 + n * .15 : .6 + n * .12]; // unknown voice: let the pitch tell
  };
  // "Sabaidee" is almost the same word in Lao and Thai; few devices have a Lao voice, most have a Thai one
  const hello = (who, o) => { const [l, v, pitch] = cast(who); speak({ lo: 'ສະບາຍດີ', th: 'สบายดี', en: 'sah-bye-dee' }[l], v, { pitch, ...o }); };
  const say = name => { if (!TALK[name] || told.has(name)) return; told.add(name); caption(TALK[name]); speak(TALK[name], voice('en-gb', 'en-us', 'en'), { rate: .95 }); };

  // Building blocks
  const pan = (p, to = out) => { const n = ctx.createStereoPanner(); n.pan.value = Math.max(-1, Math.min(1, p)); n.connect(to); return n; };
  const side = (x, z) => { const d = Math.hypot(x - s.x, z - s.z) || 1, a = s.a + s.yaw; return -((x - s.x) * Math.cos(a) - (z - s.z) * Math.sin(a)) / d * .8; };
  const burst = (f, q, g, len, p = 0) => { const t = ctx.currentTime, n = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(); n.buffer = L.noise; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0001, t + len); n.connect(b).connect(v).connect(pan(p)); n.start(t, Math.random() * 2); n.stop(t + len); };
  const tone = (f, g, len, { delay = 0, to = f, p = 0, attack = .004, type = 'sine' } = {}) => { const t = ctx.currentTime + delay, o = ctx.createOscillator(), v = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + attack); v.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(v).connect(pan(p)); o.start(t); o.stop(t + len + .02); };
  const syllable = () => { const t = ctx.currentTime + Math.random() * .1, o = ctx.createOscillator(), v = ctx.createGain(), f0 = Math.random() < .55 ? 180 + Math.random() * 70 : 100 + Math.random() * 45, len = .1 + Math.random() * .14, to = pan(Math.random() * 1.6 - .8); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f0 * (.8 + Math.random() * .45), t + len); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.3 * near.crowd * (.4 + Math.random()), t + .03); v.gain.linearRampToValueAtTime(0, t + len); const [a, b] = [[730, 1100], [530, 1850], [400, 2100], [560, 900], [350, 800]][Math.random() * 5 | 0]; for (const [f, k] of [[a, 1], [b, .5]]) { const q = ctx.createBiquadFilter(), g = ctx.createGain(); q.type = 'bandpass'; q.frequency.value = f; q.Q.value = 7; g.gain.value = k; o.connect(q).connect(g).connect(v); } v.connect(to); o.start(t); o.stop(t + len + .02); };
  const loop = (type, f, q) => { const n = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(); n.buffer = L.noise; n.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; v.gain.value = 0; n.connect(b).connect(v).connect(out); n.start(0, Math.random() * 2); return { f: b.frequency, g: v.gain }; };
  const set = (p, v, t = .15) => p.setTargetAtTime(v, ctx.currentTime, t);

  const start = () => { // must run inside a tap or key press, or phones stay silent
    if (ctx) { if (on && ctx.state !== 'running') ctx.resume(); return; }
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; return; }
    const comp = ctx.createDynamicsCompressor(); out = ctx.createGain(); out.gain.value = on ? .9 : 0; out.connect(comp).connect(ctx.destination);
    L.noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const d = L.noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = b * .97 + w * .12; d[i] = w * .35 + b; }
    L.rain = loop('highpass', 1900, .55); L.wind = loop('bandpass', 420, .5); L.tyre = loop('lowpass', 260, .4); L.city = loop('lowpass', 170, .3); L.water = loop('bandpass', 620, .7);
    L.cricket = ctx.createGain(); L.cricket.gain.value = 0; const co = ctx.createOscillator(), am = ctx.createGain(), lfo = ctx.createOscillator(); co.frequency.value = 4350; am.gain.value = 0; lfo.type = 'square'; lfo.frequency.value = 17; lfo.connect(am.gain); co.connect(am).connect(L.cricket).connect(out); co.start(); lfo.start();
    L.motors = [0, 1, 2, 3].map(() => { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), v = ctx.createGain(), p = pan(0); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 420; v.gain.value = 0; o.connect(f); o2.connect(f); f.connect(v).connect(p); o.start(); o2.start(); return { o, o2, f, v, p, c: null }; }); L.own = L.motors.pop();
    if (speech) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speech.speak(u); probe(); speech.addEventListener?.('voiceschanged', probe); }
    if (!on) ctx.suspend();
  };
  // Someone answers after a bump: a horn if they have one, then their voice
  const reply = ({ lo, th, en, by, horn }) => {
    if (ctx && on && horn) for (const d of horn === 'alarm' ? [0, .32, .64, .96] : [0, .2]) for (const f of horn === 'small' ? [620, 780] : horn === 'big' ? [350, 440] : [880, 1175]) tone(f, .07, horn === 'big' ? .24 : .15, { delay: d, attack: .01, type: 'square' });
    if (!th) return; const [l, v, pitch] = cast(by); if (speech?.speaking) speech.cancel(); setTimeout(() => speak({ lo, th, en }[l], v, { pitch, rate: 1.05 }), horn ? 380 : 40);
  };
  const chime = () => { if (ctx && on) { tone(784, .1, .7, { attack: .01 }); tone(587, .1, .9, { delay: .28, attack: .01 }); } }; // office doors
  const welcome = (who, message) => { const keep = { ...works }; works.lo = works.th = false; const [, v, pitch] = cast(who); Object.assign(works, keep); if (speech?.speaking) speech.cancel(); setTimeout(() => speak('Sah-bye-dee! ' + message.replace('(CDE)', 'C D E'), v, { pitch, rate: .95 }), 60); };
  const bell = () => { if (!ctx || !on) return; for (const d of [0, .16]) for (const f of [2093, 2637]) tone(f, .09, 1.1, { delay: d }); };
  const greet = () => { const now = performance.now(); bell(); if (now < quiet) return; quiet = now + 1800; hello(null); setTimeout(() => bots.nearest(s.x, s.z, s.a + s.yaw).slice(0, 2).forEach((w, i) => { const d = Math.hypot(w.x - s.x, w.z - s.z); hello(w, { rate: .9 + i * .15, volume: Math.max(.45, 1 - d / 18) }); }), 500); };

  const survey = () => { // what is close enough to hear
    let w = 999; const q = city.quay; for (let i = 1; i < q.length; i++) { const [ax, az] = q[i - 1], dx = q[i][0] - ax, dz = q[i][1] - az, t = Math.max(0, Math.min(1, ((s.x - ax) * dx + (s.z - az) * dz) / (dx * dx + dz * dz || 1))); w = Math.min(w, Math.hypot(ax + dx * t - s.x, az + dz * t - s.z)); } near.water = w;
    let c = 0; for (const p of bots.still) { const d = Math.abs(p.x - s.x) + Math.abs(p.z - s.z); if (d < 34) c += 1 - d / 34; } near.crowd = Math.min(1, c / 9);
    near.temple = 999; for (const p of temples) near.temple = Math.min(near.temple, Math.hypot(p[0] - s.x, p[1] - s.z));
    for (const p of places) { const [x, z] = p.to || p.pin; if (Math.hypot(x - s.x, z - s.z) < (p.en === 'Patuxai' ? 185 : p.en === 'Presidential Palace' ? 85 : p.en === 'Night Market' ? 150 : 62)) { say(p.en); break; } }
  };
  const motors = () => {
    const loud = street.cars.filter(c => c.e && c.k !== 'cyclist').map(c => [Math.hypot(c.x - s.x, c.z - s.z), c]).filter(c => c[0] < 60).sort((a, b) => a[0] - b[0]).slice(0, 3).map(c => c[1]);
    for (const m of L.motors) if (m.c && !loud.includes(m.c)) { m.c = null; set(m.v.gain, 0, .1); m.free = ctx.currentTime + .35; }
    for (const c of loud) { let m = L.motors.find(m => m.c === c); if (!m) { m = L.motors.find(m => !m.c && !(m.free > ctx.currentTime)); if (!m) continue; m.c = c; } const small = c.k === 'rider' || c.k === 'tuktuk', f = small ? 46 + c.v * 9 : 30 + c.v * 5, d = Math.hypot(c.x - s.x, c.z - s.z); set(m.o.frequency, f); set(m.o2.frequency, f * (small ? 1.51 : 2.01)); set(m.f.frequency, small ? 750 : 320); set(m.v.gain, (small ? .13 : .2) / (1 + (d / 7) ** 2)); set(m.p.pan, side(c.x, c.z)); }
  };
  const ownMotor = kind => { // the vehicle the player drives
    const m = L.own, v = Math.abs(s.v), small = kind === 'small'; if (!kind) { set(m.v.gain, 0, .15); return; }
    const gear = small ? 6 : 5, f = (small ? 44 : 27) + (v < gear ? v * 7 : gear * 4 + v * 3); set(m.o.frequency, f); set(m.o2.frequency, f * (small ? 1.51 : 2.01)); set(m.f.frequency, (small ? 620 : 300) + v * 22); set(m.v.gain, (small ? .06 : .1) + Math.min(1, v / 9) * .07); set(m.p.pan, 0);
  };
  const tick = (dt, { sunset, pedalling, engine=null, gust=0, rain=false }) => {
    if (dt <= 0) return; if ((slow -= dt) < 0) { slow = .4; survey(); } if (!ctx || !on || ctx.state !== 'running') return; const v = Math.abs(s.v), k = Math.min(1, v / 13);
    set(L.rain.g, rain ? .21 + .025 * gust : 0, .36);
    set(L.wind.g, k*k*.4 + gust*.047); set(L.wind.f, 260 + gust*88 + k*500); set(L.tyre.g, Math.min(1, v / 8) * .24); set(L.city.g, near.water < 60 ? .16 : .34); set(L.water.g, Math.max(0, 1 - near.water / 70) * (.2 + .08 * Math.sin(s.t * .9))); set(L.cricket.gain, sunset ? Math.max(0, .02 + .014 * Math.sin(s.t * .7)) * (1 - near.crowd) : 0, .4); motors(); ownMotor(engine);
    if (!pedalling && v > .8 && (next.tick -= v * dt) < 0) { next.tick = .42; burst(3600, 6, .05, .02); }
    if (near.crowd > .05 && (next.babble -= dt) < 0) { next.babble = .05 + .12 * (1 - near.crowd); syllable(); }
    if ((next.bird -= dt) < 0) { next.bird = 1.2 + Math.random() * 4; if (!sunset && !rain && near.crowd < .5) { const f = 2600 + Math.random() * 2200, n = 2 + Math.random() * 4 | 0, p = Math.random() * 1.6 - .8, up = Math.random() < .5 ? 1.25 : .78; for (let i = 0; i < n; i++) tone(f, .03 + Math.random() * .03, .1, { delay: i * .14, to: f * up, p, attack: .02 }); } }
    if ((next.gong -= dt) < 0) { next.gong = 16 + Math.random() * 14; if (near.temple < 95) for (const [f, g] of [[196, 1], [392.5, .45], [529, .35], [787, .2]]) tone(f, g * .16 * (1 - near.temple / 110), 5 / Math.sqrt(f / 196), { attack: .02 }); }
    if (s.shake > .2 && seenShake <= .2) { burst(120, .8, .9, .16); burst(1400, 2, .12, .07); } seenShake = s.shake;
  };
  const toggle = () => { on = !on; try { localStorage.setItem('sound', on ? 'on' : 'off'); } catch {} if (on) { start(); ctx?.resume(); if (ctx) out.gain.value = .9; } else { speech?.cancel(); ctx?.suspend(); } return on; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { speech?.cancel(); ctx?.suspend(); } else if (on) ctx?.resume(); });
  addEventListener('pointerup', () => { if (ctx && on && ctx.state !== 'running') ctx.resume(); }); // phones pause sound after a call or a switch of app
  return { start, tick, greet, reply, chime, welcome, toggle, get on() { return on; }, get state() { return { ctx: ctx?.state, near, told: [...told], works: { ...works }, voices: [voice('lo')?.name, voice('th')?.name, voice('en-gb', 'en-us', 'en')?.name], out }; } };
}
