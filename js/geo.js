/* Koordinatlar. Kampüs düzlemi: x ve z metre, y yukarı. GPS dönüşümü 2. derece uyumla yapılır. */
import {VERI} from './veri.js';
export const RAD = Math.PI / 180, KAT = 3.6;
const G = VERI.geo, kat2 = (c, a, b) => c[0] + c[1] * a + c[2] * b + c[3] * a * a + c[4] * a * b + c[5] * b * b;
export const gpsten = (la, lo) => { const e = (lo - G.lo0) * G.kx / 1000, n = (la - G.la0) * G.ky / 1000; return [kat2(G.c[0], e, n), kat2(G.c[1], e, n)]; };
export const gpse = (x, z) => { const e = kat2(G.ci[0], x / 1000, z / 1000), n = kat2(G.ci[1], x / 1000, z / 1000); return [G.la0 + n / G.ky, G.lo0 + e / G.kx]; };
const u = Math.hypot(G.c[0][2], G.c[1][2]); export const KUZEY = [G.c[0][2] / u, G.c[1][2] / u], DOGU = [-KUZEY[1], KUZEY[0]];
/* gerçek kuzeyden saat yönünde derece */
export const kerteriz = (a, b) => { const x = b[0] - a[0], z = b[1] - a[1]; return (Math.atan2(x * DOGU[0] + z * DOGU[1], x * KUZEY[0] + z * KUZEY[1]) / RAD + 360) % 360; };
export const fark = (a, b) => ((a - b) % 360 + 540) % 360 - 180;
const Z = VERI.zemin; export function zemin(x, z) { const a = Math.min(Math.max((x - Z.x0) / Z.ad, 0), Z.nx - 1.001), b = Math.min(Math.max((z - Z.z0) / Z.ad, 0), Z.nz - 1.001), i = a | 0, j = b | 0, p = a - i, q = b - j, k = j * Z.nx + i, v = Z.v; return (v[k] * (1 - p) + v[k + 1] * p) * (1 - q) + (v[k + Z.nx] * (1 - p) + v[k + Z.nx + 1] * p) * q; }
export const icinde = (P, x, z) => { let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[i], [bx, bz] = P[j]; if (az > z !== bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) k = !k; } return k; };
export const dogruya = (x, z, a, b) => { const u = b[0] - a[0], v = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v || 1))); return {d: Math.hypot(a[0] + u * t - x, a[1] + v * t - z), x: a[0] + u * t, z: a[1] + v * t, t}; };
export const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/* Binalar: taban çokgenleri, yükseklik, orta nokta */
export const BINALAR = Object.fromEntries(VERI.binalar.map(b => { const N = b.p.flatMap(p => p[0]), x = N.map(n => n[0]), z = N.map(n => n[1]), m = [(Math.min(...x) + Math.max(...x)) / 2, (Math.min(...z) + Math.max(...z)) / 2]; return [b.id, {...b, m, y: zemin(...m), h: Math.max(...b.p.map(p => p[1]))}]; }));
export const binada = (x, z) => { for (const id in BINALAR) if (id !== 'stadyum' && id !== 'kapi' && BINALAR[id].p.some(p => icinde(p[0], x, z))) return id; return null; };
/* Noktanın binaya uzaklığı (duvarına) */
export const binaUzak = (id, x, z) => { let en = 1e9; for (const [P] of BINALAR[id].p) { if (icinde(P, x, z)) return 0; for (let i = 0; i < P.length; i++) en = Math.min(en, dogruya(x, z, P[i], P[(i + 1) % P.length]).d); } return en; };
export const kampuste = (x, z) => x > -800 && x < 760 && z > -640 && z < 560;
export const metre = m => m >= 1000 ? (m / 1000).toLocaleString('tr-TR', {maximumFractionDigits: 1}) + ' km' : (m < 60 ? Math.max(5, Math.round(m / 5) * 5) : Math.round(m / 10) * 10) + ' m';
