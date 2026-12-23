// Is this a phone or tablet? Add ?phone to the address to try the phone version on a computer, ?phone=0 to turn it off.
const q = new URLSearchParams(location.search).get('phone');
export const phone = q !== null ? q !== '0' : matchMedia('(hover: none) and (pointer: coarse)').matches || navigator.maxTouchPoints > 1 && /Android|iPhone|iPad|Mobile|Macintosh/.test(navigator.userAgent); // some phones say they have a mouse, and iPads say they are Macs
// Light: a phone with little memory, or one where the page crashed last time. A crash leaves the mark behind; leaving normally removes it.
const get = (s, k) => { try { return window[s].getItem(k); } catch { return null; } }, put = (s, k, v) => { try { v ? window[s].setItem(k, v) : window[s].removeItem(k); } catch {} };
export const goLight = on => put('localStorage', 'light', on ? String(Date.now()) : null);
if (phone && get('sessionStorage', 'open') && !document.hidden) goLight(true);
const mark = () => put('sessionStorage', 'open', document.hidden ? null : '1'); mark(); addEventListener('visibilitychange', mark); addEventListener('pageshow', mark); addEventListener('pagehide', () => put('sessionStorage', 'open', null));
export const light = q === 'light' || Date.now() - get('localStorage', 'light') < 2592e5 /* for three days */ || navigator.deviceMemory <= 3;
// The game is always wide on a phone. Held upright, the whole page is drawn turned a quarter to the right.
export const view = { w: innerWidth, h: innerHeight, turned: false };
export const fit = () => { view.turned = phone && innerHeight > innerWidth; view.w = view.turned ? innerHeight : innerWidth; view.h = view.turned ? innerWidth : innerHeight; const c = document.body.classList; c.toggle('touch', phone); c.toggle('turned', view.turned); document.documentElement.style.setProperty('--w', view.w + 'px'); document.documentElement.style.setProperty('--h', view.h + 'px'); };
export const at = e => view.turned ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY]; // where a finger is, as the game sees it
export const goWide = async () => { if (!phone) return; try { await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }); await screen.orientation?.lock?.('landscape'); } catch {} }; // Android; iPhones do not allow it
fit();
