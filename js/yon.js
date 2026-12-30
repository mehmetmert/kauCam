/* Telefonun yönü. Çıktı: ENU (doğu, kuzey, yukarı) eksenlerinde kameranın bakış ve ekranın yukarı yönü. */
import {RAD, fark} from './geo.js';
const SAPMA = 6.6;                     // Kars'ta manyetik kuzey, gerçek kuzeyin yaklaşık bu kadar doğusundadır
export const Y = {ham: null, bak: null, ust: null, pusula: false, duzelt: 0, zaman: 0};
let ofs = null;                        // iPhone: göreli açı ile pusula arasındaki fark
const birim = v => { const n = Math.hypot(...v) || 1; return v.map(a => a / n); }, ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], az = v => Math.atan2(v[0], v[1]) / RAD;
export function eksen(al, be, ga) { const [a, b, c] = [al, be, ga].map(q => (q || 0) * RAD), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c); return {x: [ca * cc - sa * sb * sc, sa * cc + ca * sb * sc, -cb * sc], y: [-sa * cb, ca * cb, sb], z: [ca * sc + sa * sb * cc, sa * sc - ca * sb * cc, cb * cc]}; }
const don = (v, d) => { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); return [v[0] * c + v[1] * s, v[1] * c - v[0] * s, v[2]]; };
function olay(e) { if (e.alpha == null && e.beta == null) return; const E = eksen(e.alpha, e.beta, e.gamma), ileri = E.z.map(a => -a), h = e.webkitCompassHeading; let d;
  if (h != null && h >= 0) { /* pusula, telefon dikken arka kameranın, yatıkken üst kenarın yönünü verir */
    const r = Math.hypot(ileri[0], ileri[1]) > .5 ? ileri : E.y, q = fark(h, az(r)); if ((e.webkitCompassAccuracy ?? 20) >= 0 && Math.abs(E.x[2]) < .5) ofs = ofs == null ? q : ofs + fark(q, ofs) * .04; if (ofs == null) ofs = q; d = ofs + SAPMA; Y.pusula = true;
  } else if (e.type === 'deviceorientationabsolute' || e.absolute) { d = SAPMA; Y.pusula = true; }
  else { if (Y.pusula) return; d = 0; }
  const s = (screen.orientation?.angle ?? window.orientation ?? 0) * RAD, ust = E.y.map((v, i) => v * Math.cos(s) + E.x[i] * Math.sin(s)); Y.ham = {bak: don(ileri, d), ust: don(ust, d)}; Y.zaman = performance.now(); }
let acik = false; export async function yonAc() { if (acik) return true; const D = window.DeviceOrientationEvent; if (!D) return false; if (D.requestPermission) { try { if (await D.requestPermission() !== 'granted') return false; } catch { return false; } } acik = true; addEventListener('deviceorientationabsolute', olay); addEventListener('deviceorientation', olay); return true; }
/* Her karede çağrılır: titremeyi yumuşatır, elle hizalamayı uygular */
export function yonKare(dt) { if (!Y.ham) return null; const k = 1 - Math.exp(-dt * 9), g = don(Y.ham.bak, Y.duzelt), u = don(Y.ham.ust, Y.duzelt); if (!Y.bak || ic(Y.bak, g) < .2) { Y.bak = g; Y.ust = u; } else { Y.bak = birim(Y.bak.map((a, i) => a + (g[i] - a) * k)); Y.ust = Y.ust.map((a, i) => a + (u[i] - a) * k); } const o = ic(Y.ust, Y.bak); Y.ust = birim(Y.ust.map((a, i) => a - Y.bak[i] * o)); return Y; }
/* Kameranın pusula yönü; telefon yere paralelse üst kenarın yönü */
export const pusulaYonu = () => { if (!Y.bak) return null; const v = Math.hypot(Y.bak[0], Y.bak[1]) > .35 ? Y.bak : Y.ust; return (az(v) + 360) % 360; };
