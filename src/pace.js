// Aims for 60 fps: as sharp as this computer allows. Lowers the resolution when drawing is too slow, puts it back
// when that did not help (the computer is busy with something else), and tries a sharper step now and then.
export function makePace({ get, set, lite, top, floor, slowAt = 55 }) {
  const WINDOW = 45, FLOOR = .85; let acc = 0, frames = 0, fps = 60, slow = 0, good = 0, tooMuch = 9, tooMuchFor = 0, rest = 0, start = null;
  const step = dt => {
    if (dt > .25) { acc = frames = 0; return; } acc += dt; if (++frames < WINDOW) return; fps = frames / acc; acc = frames = 0;
    if (tooMuchFor > 0 && !--tooMuchFor) tooMuch = 9; if (rest > 0) rest--;
    if (fps < slowAt) {
      good = 0; if (rest || ++slow < 2) return; slow = 0; const r = get(); start ||= { fps, ratio: r, lite: lite() };
      const soft = floor ? floor() : 1; if (r > soft + .01) { tooMuch = r; tooMuchFor = 160; set(Math.max(soft, r * (fps < 40 ? .78 : .88))); } else if (!lite()) { lite(true); tooMuchFor = 160; } else if (!floor && r > FLOOR + .01) set(Math.max(FLOOR, r * .88));
      else { if (fps < start.fps * 1.15) { lite(start.lite); set(start.ratio); tooMuch = 9; } rest = 60; start = null; } // nothing left to lower: undo it all if it was no use
    } else if (fps < 55) slow = good = 0; // smooth enough: leave the picture alone
    else {
      slow = 0; if (++good < 6) return; start = null; good = 0; const r = get();
      if (r < .99) set(Math.min(1, r * 1.1)); else if (!floor && lite()) { if (!tooMuchFor) lite(false); } else { const up = Math.min(top(), r * 1.1); if (up > r + .02 && up < tooMuch - .01) set(up); }
    }
  };
  step.fps = () => fps; return step;
}
