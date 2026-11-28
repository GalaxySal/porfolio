# Nazım Pala · Kişisel portfolyo

[English](README.en.md)

Bir personel dosyası gibi açılan kişisel portfolyo sitesi: kraft kapak, sekmeler ve belge bölümleri. Türkçe ve İngilizce.

## Teknoloji

- HTML ve CSS
- TypeScript. Tek ek bağımlılık `typescript` derleyicisi (geliştirme bağımlılığı).
- Çalışma zamanında harici kütüphane yok. İkonlar ve logo satır içi SVG.

## Klasör yapısı

| Yol | İçerik |
|---|---|
| `index.html` | Sayfa yapısı ve içerik |
| `css/style.css` | Stiller. Yazı tipleri `fonts/` klasöründen yüklenir |
| `src/main.ts` | Yaş hesabı, dil seçimi, sekme takibi |
| `js/main.js` | `src/main.ts` dosyasının derlenmiş hali. Dağıtım için depoda tutulur |
| `fonts/` | Newsreader ve IBM Plex Mono (SIL Open Font License) ve lisans metinleri |
| `favicon.svg` | Site simgesi |
| `PRODUCT.md` | Ürün kaydı: kitle, içerik kaynakları, kısıtlar |
| `DESIGN.md` | Tasarım sistemi: renkler, yazı ölçeği, bileşenler |

## Geliştirme

Gereksinim: Node.js ve npm.

```bash
npm install
npm run build
```

`npm run build` komutu `src/main.ts` dosyasını `js/main.js` olarak derler. Sayfa bir ES modülü kullandığı için dosyayı doğrudan tarayıcıda açmak yerine yerel bir sunucudan açın:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresine gidin.

## İçerik güncelleme

- Metinler `index.html` içinde. Her metin iki dilde yazılır: `<span lang="tr">` ve `<span lang="en">`. Yeni metin eklerken iki dili de ekleyin, dil seçimi bu iki etiketi gösterip gizleyerek çalışır.
- Yaş, doğum tarihinden hesaplanır. Tarih `src/main.ts` içindeki `BIRTH` sabitinde. Değiştirirseniz `npm run build` çalıştırın.
- Projeler `index.html` içindeki `projeler` bölümünde. Her proje bir kart.
- E-posta ve telefon `src/main.ts` içinde base64 ile kodlanmış tutulur, HTML'de düz metin yoktur. Değiştirmek için yeni değeri `printf 'adres@ornek.com' | base64` ile kodlayıp `CONTACT` sabitine yazın.
- `src/main.ts` her değişiklikten sonra derlenmeli, çünkü tarayıcı `js/main.js` dosyasını çalıştırır.

## Dağıtım

Site statik olarak yayınlanır.

- **Vercel:** Framework preset "Other". Build command `npm run build` (veya boş). Output directory `.` (kök).
- **Netlify:** Publish directory `.`. Build command gerekmez, çünkü `js/main.js` depoda hazır.

## Lisans

Kod MIT lisansı ile yayınlanır, ayrıntılar `LICENSE` dosyasında.

Kişisel içerik bu lisansın kapsamında değildir: özgeçmiş bilgileri, iletişim bilgileri, metinler ve profil çizimi. Bunları kopyalamak ya da yeniden kullanmak için izin gerekir.

Yazı tipleri SIL Open Font License altında. Lisans metinleri `fonts/` klasöründe.
