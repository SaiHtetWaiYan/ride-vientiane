import * as THREE from 'three';
import { rng } from './util.js';
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: false })]; };
const tex = (c, srgb = true, rep = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };

// Tileable noise: r = soft clouds, g = grain, b = cracks
export function noiseTexture() {
  const N = 512, R = rng(5), d = new Uint8Array(N * N * 4);
  const layer = f => { const g = Array.from({ length: f * f }, R); return (x, y) => { const u = x / N * f, v = y / N * f, i = u | 0, j = v | 0; let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const q = (p, r) => g[(p % f) + (r % f) * f]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; };
  const L = [4, 8, 16, 32, 64].map(layer), K = [layer(6), layer(12), layer(48)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const o = (y * N + x) * 4; let s = 0, w = .5; for (const l of L) { s += l(x, y) * w; w /= 2; }
    const c = Math.abs(K[0](x, y) * .55 + K[1](x, y) * .3 + K[2](x, y) * .15 - .5);
    d[o] = s * 255; d[o + 1] = R() * 255; d[o + 2] = Math.min(1, c * 60) * 255; d[o + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

// Fronts: 8 bays across (3.6 m each), 16 kinds of storey stacked. White walls get their colour from the building.
export const F = { SHUT: 0, SHOP: 1, VILLA: 2, WOOD: 3, BALC: 4, PLAIN: 5, GLASS: 6, STRIP: 7, BLANK: 8, TEMPLE: 9, GOLD: 10, WHITE: 11, LOBBY: 12 };
export const BANDS = 16, BAYS = 8;
export const band = k => [1 - (k + 1) / BANDS + .0008, 1 - k / BANDS - .0008];
export function facades() {
  const S = 256, [c, g] = canvas(S * BAYS, S * BANDS), [rc, rg] = canvas(S * BAYS / 2, S * BANDS / 2), R = rng(11);
  g.fillStyle = '#eee'; g.fillRect(0, 0, c.width, c.height); rg.scale(.5, .5); rg.fillStyle = '#ddd'; rg.fillRect(0, 0, c.width, c.height);
  const pick = a => a[R() * a.length | 0];
  const r = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
  const shine = (x, y, w, h, v = '#202020') => { rg.fillStyle = v; rg.fillRect(x, y, w, h); };
  const glass = (x, y, w, h, dark = 0) => { const l = g.createLinearGradient(x, y, x + w * .4, y + h); l.addColorStop(0, dark ? '#38444a' : '#5f7680'); l.addColorStop(.5, '#28343b'); l.addColorStop(1, '#161d22'); g.fillStyle = l; g.fillRect(x, y, w, h); { const s = g.createLinearGradient(0, y, 0, y + 34); s.addColorStop(0, '#000a'); s.addColorStop(1, '#0000'); g.fillStyle = s; g.fillRect(x, y, w, 34); g.fillStyle = '#0006'; g.fillRect(x, y, 7, h); } shine(x, y, w, h); if (R() < .5) { g.fillStyle = pick(['#d8cfb84d', '#b9c4b34d', '#c7a9914d']); g.fillRect(x, y, w * (.2 + R() * .3), h); g.fillRect(x + w * .75, y, w * .25, h); } };
  const frame = (x, y, w, h, f, t = 5) => { g.strokeStyle = f; g.lineWidth = t; g.strokeRect(x, y, w, h); };
  const sill = (x, y, w) => { r(x - 6, y, w + 12, 8, '#fff'); r(x - 6, y + 8, w + 12, 7, '#0003'); };
  const stain = (x, y, w, h, n) => { g.filter = 'blur(7px)'; for (let i = 0; i < n; i++) { const sx = x + R() * w, l = g.createLinearGradient(0, y, 0, y + h * (.3 + R() * .7)); l.addColorStop(0, `rgba(60,55,45,${.05 + R() * .13})`); l.addColorStop(1, 'rgba(60,55,45,0)'); g.fillStyle = l; g.fillRect(sx, y, 3 + R() * 22, h); } g.filter = 'none'; };
  const ac = (x, y) => { r(x, y, 62, 42, '#d9dad6'); g.fillStyle = '#555'; g.beginPath(); g.arc(x + 24, y + 21, 16, 0, 7); g.fill(); g.strokeStyle = '#aaa'; g.lineWidth = 2; for (let i = -12; i < 13; i += 6) { g.beginPath(); g.moveTo(x + 8, y + 21 + i); g.lineTo(x + 40, y + 21 + i); g.stroke(); } r(x + 4, y + 42, 54, 5, '#0005'); r(x + 50, y + 46, 3, 60, '#0002'); };
  for (let i = 0; i < BAYS; i++) {
    const x = i * S; let y;
    // SHUT: roller shutters, some half open on a dark shop
    y = F.SHUT * S; r(x, y, S, S, '#dcdad4'); r(x + 14, y + 44, 228, 212, '#17181a');
    const open = [0, .55, 0, .8, .1, 0, .65, 0][i], sh = 212 * (1 - open), col = pick(['#9fb0b8', '#b5b8b4', '#7d95a6', '#a8b8a0', '#c4bca8']);
    if (open) for (let k = 0; k < 9; k++) r(x + 22 + R() * 190, y + 256 - 20 - R() * 110, 12 + R() * 34, 20 + R() * 70, pick(['#8a4b32', '#c79a3b', '#3f6f7f', '#a8a294', '#5a6b45', '#b34a3c', '#e4ddcc']) + '99');
    if (open) r(x + 14, y + 44 + sh, 228, 60, '#0007');
    r(x + 14, y + 44, 228, sh, col); for (let k = 0; k < sh; k += 9) { r(x + 14, y + 44 + k, 228, 3, '#0003'); r(x + 14, y + 47 + k, 228, 2, '#fff3'); } r(x + 14, y + 38, 228, 8, '#8885'); stain(x, y + 44, S, 200, 4);
    // SHOP: glazed fronts and doors
    y = F.SHOP * S; r(x, y, S, S, '#d8d4cb'); r(x + 10, y + 40, 236, 216, '#33302c'); for (let k = 0; k < 3; k++) { glass(x + 16 + k * 77, y + 46, 70, k === i % 3 ? 206 : 160, 1); if (k !== i % 3) r(x + 16 + k * 77, y + 210, 70, 44, pick(['#6b4a35', '#49616b', '#8a857b'])); }
    for (let k = 0; k < 6; k++) r(x + 22 + R() * 200, y + 100 + R() * 90, 10 + R() * 26, 12 + R() * 34, pick(['#f0d9a0', '#d96b4a', '#e8e4da', '#6fa08d']) + '66');
    // VILLA ground floor
    y = F.VILLA * S; if (i % 3 === 1) { r(x + 74, y + 50, 108, 206, '#5d3b26'); r(x + 80, y + 56, 46, 194, '#7a5136'); r(x + 130, y + 56, 46, 194, '#74492f'); r(x + 90, y + 70, 26, 60, '#2a2018'); r(x + 140, y + 70, 26, 60, '#2a2018'); } else if (i % 3 === 0) { glass(x + 52, y + 74, 152, 104); frame(x + 52, y + 74, 152, 104, '#6e4c35', 9); r(x + 125, y + 74, 6, 104, '#6e4c35'); for (let k = 0; k < 11; k++) r(x + 58 + k * 13.5, y + 78, 2, 96, '#ddd8'); sill(x + 52, y + 182, 152); } stain(x, y + 170, S, 86, 7); r(x, y + 236, S, 20, '#6e5f4e33');
    // WOOD: colonial louvred shutters
    y = F.WOOD * S; { const sc = '#77706a'; r(x + 84, y + 48, 88, 160, '#262b2b'); glass(x + 90, y + 54, 76, 150, 1); for (const sx of [x + 40, x + 172]) { r(sx, y + 48, 44, 160, sc); for (let k = 0; k < 160; k += 8) r(sx + 5, y + 50 + k, 34, 3, '#0005'); } r(x + 34, y + 34, 188, 10, '#fff'); r(x + 34, y + 44, 188, 6, '#0003'); sill(x + 40, y + 208, 176); r(x, y, S, 10, '#fff'); r(x, y + 10, S, 5, '#0002'); }
    // BALC: doors behind a railing
    y = F.BALC * S; glass(x + 46, y + 50, 164, 200, 1); frame(x + 46, y + 50, 164, 206, '#e9e6de', 9); r(x + 124, y + 50, 7, 206, '#e9e6de'); r(x, y + 158, S, 7, '#c9c5bb'); for (let k = 6; k < S; k += 16) r(x + k, y + 164, 4, 92, '#c9c5bb'); r(x, y + 244, S, 12, '#dedad0'); if (i % 3 === 0) ac(x + 186, y + 6); if (i % 4 === 1) for (let k = 0; k < 6; k++) r(x + 40 + k * 26, y + 120, 22, 40 + R() * 24, pick(['#d9d2c5', '#7fa3b8', '#c96a5b', '#e2c46d', '#66806b']));
    // PLAIN: windows and air conditioners
    y = F.PLAIN * S; { const w = i % 2 ? 128 : 104, sx = x + (S - w) / 2; glass(sx, y + 66, w, 106); frame(sx, y + 66, w, 106, '#e4e4e0', 7); r(sx + w / 2 - 3, y + 66, 6, 106, '#e4e4e0'); r(sx - 10, y + 50, w + 20, 9, '#fff'); r(sx - 10, y + 59, w + 20, 7, '#0004'); sill(sx, y + 176, w); if (i % 3 === 1) ac(x + 8, y + 188); stain(x, y, S, S, 5); }
    // GLASS: curtain wall
    y = F.GLASS * S; r(x, y, S, S, '#2b3840'); for (let k = 0; k < 2; k++) { const l = g.createLinearGradient(0, y, 0, y + 200); const b = R(); l.addColorStop(0, b < .5 ? '#7d9aa6' : '#6b8794'); l.addColorStop(1, '#3d525d'); g.fillStyle = l; g.fillRect(x + 4 + k * 128, y + 4, 121, 188); } r(x, y + 196, S, 56, '#5a6c74'); shine(x, y, S, S, '#1c1c1c');
    // STRIP: ribbon windows
    y = F.STRIP * S; glass(x, y + 70, S, 110, 1); for (let k = 0; k < 4; k++) r(x + k * 64, y + 70, 6, 110, '#cfcfca'); r(x, y + 62, S, 8, '#fff'); r(x, y + 180, S, 6, '#0004'); stain(x, y + 186, S, 70, 5);
    y = F.BLANK * S; stain(x, y, S, S, 11); if (i % 4 === 2) { glass(x + 100, y + 80, 50, 44); frame(x + 100, y + 80, 50, 44, '#ccc', 5); }
    // TEMPLE: white walls, gilded window surrounds
    y = F.TEMPLE * S; r(x, y, S, S, '#f6f1e6'); g.fillStyle = '#c8962e'; g.beginPath(); g.moveTo(x + 128, y + 8); g.quadraticCurveTo(x + 140, y + 56, x + 184, y + 70); g.lineTo(x + 184, y + 216); g.lineTo(x + 72, y + 216); g.lineTo(x + 72, y + 70); g.quadraticCurveTo(x + 116, y + 56, x + 128, y + 8); g.fill(); r(x + 86, y + 80, 84, 124, '#6d1f18'); r(x + 126, y + 80, 4, 124, '#d8a83e'); for (let a = 0; a < 5; a++) for (const q of [94, 138]) { g.strokeStyle = '#d8a83e'; g.lineWidth = 2.5; g.strokeRect(x + q, y + 88 + a * 23, 24, 15); } r(x + 60, y + 216, 136, 10, '#b5852a'); r(x, y + 236, S, 20, '#a33d2a');
    // GOLD: carved gable
    y = F.GOLD * S; r(x, y, S, S, '#8d2a1c'); for (let a = 0; a < 90; a++) { const px = x + R() * S, py = y + R() * S, rr = 5 + R() * 12; g.strokeStyle = pick(['#e0b04a', '#c8962e', '#f0cd74']); g.lineWidth = 3.5; g.beginPath(); g.arc(px, py, rr, R() * 6, R() * 6 + 4); g.stroke(); } shine(x, y, S, S, '#666');
    y = F.WHITE * S; r(x, y, S, S, '#fff'); stain(x, y, S, S, 2);
    y = F.LOBBY * S; r(x, y, S, S, '#b9b6ae'); glass(x + 10, y + 30, 236, 226, 1); for (let k = 1; k < 4; k++) r(x + 10 + k * 59, y + 30, 5, 226, '#8e9294'); r(x + 10, y + 96, 236, 5, '#8e9294');
  }
  // Grain, blotches and hairline wear over everything so no wall is a flat colour
  const [nc, ng] = canvas(256, 256), id = ng.createImageData(256, 256); for (let i = 0; i < id.data.length; i += 4) { const v = 205 + R() * 50; id.data[i] = v; id.data[i + 1] = v - 1; id.data[i + 2] = v - 3; id.data[i + 3] = 255; } ng.putImageData(id, 0, 0);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(nc, 'repeat'); g.fillRect(0, 0, c.width, c.height); g.filter = 'blur(22px)'; for (let i = 0; i < 420; i++) { const v = 170 + R() * 70 | 0; g.fillStyle = `rgba(${v},${v - 8},${v - 20},.3)`; g.beginPath(); g.ellipse(R() * c.width, R() * c.height, 20 + R() * 90, 14 + R() * 50, 0, 0, 7); g.fill(); } g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  return { map: tex(c), rough: tex(rc, false) };
}
export function leaves(kind) {
  const [c, g] = canvas(512, 512), R = rng(kind === 'palm' ? 8 : 9); g.scale(2, 2);
  if (kind === 'palm') { // one frond along x
    g.strokeStyle = '#6f7442'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 128); g.lineTo(250, 128); g.stroke();
    for (let x = 14; x < 252; x += 8.5) for (const s of [-1, 1]) { const l = 118 * Math.sin(Math.PI * Math.min(1, (x + 30) / 285)) ** .6, v = R() * 40; g.strokeStyle = `rgb(${52 + v},${72 + v * .9},${30 + v * .4})`; g.lineWidth = 4.8; g.beginPath(); g.moveTo(x, 128); g.quadraticCurveTo(x + 18, 128 + s * l * .5, x + 34, 128 + s * l); g.stroke(); }
  } else {
    for (let tw = 0; tw < 64; tw++) { // twigs, each with small pointed leaves; back ones darker
      const a = R() * 7, d = Math.sqrt(R()) * 88, ox = 128 + Math.cos(a) * d, oy = 128 + Math.sin(a) * d, dir = a + (R() - .5) * 2, depth = tw / 64; g.strokeStyle = '#3f372a'; g.lineWidth = .9; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + Math.cos(dir) * 30, oy + Math.sin(dir) * 30); g.stroke();
      for (let i = 0; i < 13; i++) { const t = i / 13 * 32, sd = i % 2 ? 1 : -1, v = R(); g.save(); g.translate(ox + Math.cos(dir) * t, oy + Math.sin(dir) * t); g.rotate(dir + sd * (.7 + R() * .6)); const L = 9 + R() * 6, W = 2.6 + R() * 1.6, li = 12 + depth * 13 + v * 11;
        g.fillStyle = kind === 'pink' && v < .72 ? `hsl(${322 + R() * 18},${48 + R() * 18}%,${28 + depth * 18 + R() * 12}%)` : `hsl(${70 + R() * 30},${30 + R() * 18}%,${li}%)`; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .45, W, L, 0); g.quadraticCurveTo(L * .45, -W, 0, 0); g.fill(); g.fillStyle = '#ffffff14'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .45, W, L, 0); g.fill(); g.restore(); }
      if (kind === 'flower' && tw % 3 === 0) for (let k = 0; k < 5; k++) { const fx = ox + Math.cos(dir) * 26 + (R() - .5) * 18, fy = oy + Math.sin(dir) * 26 + (R() - .5) * 18; for (let q = 0; q < 5; q++) { g.fillStyle = '#e9e4d4'; g.beginPath(); g.ellipse(fx + Math.cos(q * 1.257) * 3, fy + Math.sin(q * 1.257) * 3, 3, 1.9, q * 1.257, 0, 7); g.fill(); } g.fillStyle = '#d9b04a'; g.fillRect(fx - 1, fy - 1, 2, 2); }
    }
  }
  const t = tex(c, true, false); return t;
}
// Signs: one cell each, three across
export function signAtlas(names) {
  const CW = 512, CH = 96, cols = 4, rows = Math.min(42, Math.ceil(names.length / cols)), [c, g] = canvas(CW * cols, CH * 42), R = rng(21);
  const pal = [['#b3261e', '#fff'], ['#f4f1e8', '#1d3f72'], ['#15406e', '#fff'], ['#f2c230', '#7a1712'], ['#1f6b45', '#fff'], ['#fbfaf5', '#b3261e'], ['#2b2724', '#f0d9a0'], ['#e3732c', '#fff'], ['#5b2a5e', '#ffe6a8'], ['#e9e2d0', '#3b2a1d']];
  names.forEach(([en, lo], i) => {
    const x = (i % cols) * CW, y = (i / cols | 0) * CH, [bg, fg] = pal[R() * pal.length | 0]; g.fillStyle = bg; g.fillRect(x, y, CW, CH); g.fillStyle = '#0002'; g.fillRect(x, y + CH - 8, CW, 8);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const put = (s, cy, size, w = 700) => { g.font = `${w} ${size}px Figtree, "Noto Sans Lao", sans-serif`; g.fillText(s, x + CW / 2, y + cy, CW - 30); };
    if (lo) { put(lo, 32, 40); put(en, 72, 28, 600); } else put(en, 48, 46);
  });
  return tex(c, true, false);
}

// Photo-scanned materials (Poly Haven, CC0), evened out so that 0.45 is neutral
export async function loadPhotos() {
  const L = new THREE.TextureLoader().setPath(import.meta.env.BASE_URL + 'tex/'), o = {};
  await Promise.all(['asphalt', 'paving', 'plaster', 'clay', 'iron', 'ground', 'bark'].flatMap(k => ['', '_n'].map(async s => { const t = await L.loadAsync(k + s + '.jpg'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (!s) t.colorSpace = THREE.SRGBColorSpace; o[k + s] = t; })));
  return o;
}
