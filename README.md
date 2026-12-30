# Kampüs Rehberi

Kafkas Üniversitesi Paşaçayırı Kampüsü için telefonda çalışan bir rehber. Uygulama kurmak gerekmez, tarayıcıda açılır.

- **Kamera:** Telefonu bir binaya doğrulttuğunuzda binanın adı, içindeki bölümler ve uzaklığı görünür, adı sesli söylenir.
- **Arama:** Bina, fakülte ya da bölüm adı yazılır. Küçük yazım yanlışları sorun olmaz.
- **Yol tarifi:** En kısa yaya yolu haritada, kamera görüntüsünde ve adım adım yazıyla gösterilir. İstenirse sesli okunur.
- **İçeriden kullanım:** GPS binanın içinde zayıfsa yer haritadan, kat düğmelerden seçilir.

## Nasıl tanır?

Görüntü tanıma yapılmaz. Telefonun konumu, pusulası ve eğimi kampüs planıyla birleştirilir, kameranın baktığı yöndeki bina bulunur. Pusula birkaç derece şaşabilir. Adlar binaların üstünde durmuyorsa ekranda sağa sola sürüklemek yeterlidir.

## Gizlilik

Kamera görüntüsü ve konum telefondan çıkmaz. Sunucuya veri gönderilmez, çerez ve izleyici yoktur.

## Dosyalar

| Dosya | İçinde ne var |
|---|---|
| `js/birimler.js` | Bina adları, bölümler ve arama sözcükleri. Yeni birim buradan eklenir. |
| `js/veri.js` | Bina taban çizgileri, yollar, zemin ve GPS dönüşümü |
| `js/yon.js` | Pusula ve eğim |
| `js/kamera.js` | Kamera görüntüsünün üstündeki adlar, çevre çizgisi ve yol |
| `js/harita.js` | Harita |
| `js/yol.js` | En kısa yol ve adım adım tarif |
| `js/ana.js` | Ekranlar ve düğmeler |

Derleme adımı yoktur. Bilgisayarda denemek için klasörde `npx serve` çalıştırın. Kamera ve konum yalnızca `https` ya da `localhost` adresinde açılır.

## Kaynak

Bina ve yol yerleri: © [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıcıları (ODbL) ve uydu görüntüsünden çizim. Bölüm adları üniversitenin sitesinden derlendi, zamanla değişebilir.

Üniversitenin resmî uygulaması değildir.
