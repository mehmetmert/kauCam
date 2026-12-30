/* Binaların adları, içindeki birimler ve aramada kullanılacak sözcükler.
   Yeni birim eklemek için ilgili binanın `birim` listesine yazmanız yeterlidir. Bina kimlikleri veri.js içindedir. */
export const BINA = {
  fen: {ad: 'Fen Edebiyat Fakültesi', birim: ['Fizik', 'Kimya', 'Biyoloji', 'Moleküler Biyoloji ve Genetik', 'Matematik', 'Arkeoloji', 'Sanat Tarihi', 'Tarih', 'Kafkas Dilleri ve Edebiyatı', 'Batı Dilleri ve Edebiyatları', 'Slav Dilleri ve Edebiyatları', 'Doğu Dilleri ve Edebiyatları', 'Çağdaş Türk Lehçeleri ve Edebiyatları', 'Türk Dili ve Edebiyatı', 'Halk Bilimi', 'Mütercim Tercümanlık'], ara: 'fef'},
  ilahiyat: {ad: 'İlahiyat Fakültesi', birim: [], ara: ''},
  rektorluk: {ad: 'Rektörlük', birim: [], ara: 'yönetim idare rektör'},
  saglik: {ad: 'Sağlık Bilimleri Fakültesi', birim: ['Hemşirelik', 'Ebelik', 'Çocuk Gelişimi', 'Sağlık Yönetimi', 'Ergoterapi', 'Gerontoloji', 'Sosyal Hizmet', 'Dil ve Konuşma Terapisi', 'Fizyoterapi ve Rehabilitasyon'], ara: 'sbf'},
  iibf: {ad: 'İktisadi ve İdari Bilimler Fakültesi', birim: ['İşletme', 'İktisat', 'Siyaset Bilimi ve Kamu Yönetimi', 'Uluslararası Ticaret ve Lojistik', 'Siyaset Bilimi ve Uluslararası İlişkiler', 'Yönetim Bilişim Sistemleri', 'Sosyal Hizmet', 'Elektronik Ticaret ve Yönetimi'], ara: 'iibf ekonomi'},
  egitim: {ad: 'Dede Korkut Eğitim Fakültesi', birim: ['Temel Eğitim', 'Eğitim Bilimleri', 'Matematik ve Fen Bilimleri Eğitimi', 'Sosyal Bilimler ve Türkçe Eğitimi', 'Güzel Sanatlar Eğitimi', 'Yabancı Diller Eğitimi', 'Özel Eğitim'], ara: 'öğretmenlik formasyon'},
  kuzey: {ad: 'Meslek Yüksekokulları', birim: [], ara: 'myo önlisans'},
  tip: {ad: 'Tıp Fakültesi', birim: [], ara: 'doktor'},
  tip2: {ad: 'Tıp Fakültesi Ek Binası', birim: [], ara: ''},
  hastane: {ad: 'Sağlık Araştırma ve Uygulama Hastanesi', kisa: 'Üniversite Hastanesi', birim: [], ara: 'hastahane acil poliklinik randevu muayene'},
  kongre: {ad: 'Kongre ve Kültür Merkezi', birim: ['Güzel Sanatlar Fakültesi'], ara: 'konferans salonu tören konser'},
  kutuphane: {ad: 'Kütüphane', birim: [], ara: 'kitap ders çalışma'},
  yemekhane: {ad: 'Merkezi Yemekhane', birim: [], ara: 'yemek öğle'},
  cami: {ad: 'Davud-i Karsî Camii', birim: [], ara: 'namaz mescit cuma'},
  spor: {ad: 'Kapalı Spor Salonu', birim: [], ara: 'basketbol voleybol'},
  havuz: {ad: 'Yarı Olimpik Kapalı Yüzme Havuzu', kisa: 'Yüzme Havuzu', birim: [], ara: 'yüzme'},
  stadyum: {ad: 'Stadyum', birim: [], ara: 'futbol koşu maç saha'},
  hali1: {ad: 'Kapalı Saha 1', birim: [], ara: 'halı saha futbol'},
  hali2: {ad: 'Kapalı Saha 2', birim: [], ara: 'halı saha futbol'},
  kapi: {ad: 'Nizamiye (Ana Giriş)', kisa: 'Nizamiye', birim: [], ara: 'kapı güvenlik çıkış giriş'},
  kafkaspark: {ad: 'Kafkas Park', birim: [], ara: 'kafe', not: 'Bugün kapalı, kullanılmıyor.'},
  yurt: {ad: 'Özel Yurt', birim: [], ara: 'konaklama'},
  lojman: {ad: 'Lojmanlar', birim: [], ara: 'konut'},
  konut: {ad: 'Rektörlük Konutu', birim: [], ara: '', gizli: true},
  isi: {ad: 'Isı Merkezi', birim: [], ara: 'kazan'},
  hangar: {ad: 'Araç Hangarı', birim: [], ara: 'garaj'},
};
/* Kampüste olduğu bilinen ama hangi binada olduğu bu rehbere henüz girilmemiş birimler */
export const YERSIZ = ['Veteriner Fakültesi', 'Mühendislik-Mimarlık Fakültesi', 'İsmail Aytemiz Diş Hekimliği Fakültesi', 'Yabancı Diller Yüksekokulu', 'Fen Bilimleri Enstitüsü', 'Sağlık Bilimleri Enstitüsü', 'Sosyal Bilimler Enstitüsü'];
export const SIK = ['rektorluk', 'egitim', 'fen', 'iibf', 'tip', 'hastane', 'kutuphane', 'yemekhane', 'kapi'];
export const adi = id => BINA[id]?.ad || 'Adı henüz girilmemiş bina', kisa = id => BINA[id]?.kisa || adi(id);

const sade = s => s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => 'cgiosuaiu'['çğıöşüâîû'.indexOf(c)]).replace(/[^a-z0-9]+/g, ' ').trim();
const LISTE = [...Object.entries(BINA).filter(([, b]) => !b.gizli).flatMap(([id, b]) => [{id, ad: b.ad, ek: b.not || '', m: sade(b.ad + ' ' + (b.kisa || '') + ' ' + b.ara), s: 0}, ...b.birim.map(t => ({id, ad: t, ek: b.ad, m: sade(t), s: 1}))]), ...YERSIZ.map(ad => ({id: null, ad, ek: 'Yeri bu rehbere henüz girilmedi', m: sade(ad), s: 2}))];
/* Bir harf yanlışına kadar hoş görür */
const yakin = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) || a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1); };
export function ara(q) { const s = sade(q).split(' ').filter(Boolean); if (!s.length) return []; const R = [];
  for (const o of LISTE) { const w = o.m.split(' '); let p = 0; for (const k of s) { const i = w.findIndex(x => x.startsWith(k)); p += i === 0 ? 3 : i > 0 ? 2.5 : k.length > 2 && o.m.includes(k) ? 1.5 : k.length > 3 && w.some(x => yakin(x, k) || yakin(x.slice(0, k.length), k)) ? 1 : -99; } if (p > 0) R.push({...o, p: p / s.length - o.s * .3 - w.length * .01}); }
  return R.sort((a, b) => b.p - a.p).slice(0, 12); }
