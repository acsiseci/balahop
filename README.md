# Balahop · Minik Oyunlar

5 yaş ve altı çocuklar için sesli, okuma gerektirmeyen mini oyunlar sitesi. Derleme adımı yok: düz HTML, CSS ve JavaScript.

## Oyunlar

| Oyun | Ne öğretir | Dosya |
|---|---|---|
| Pasta Yapalım | Sıra takip etme, sayma (1 bardak, 2 yumurta) | `js/games/cake.js` |
| Balon Patlat | 1'den 10'a sayma | `js/games/balloons.js` |
| Renkli Sepetler | Renkler, meyve adları | `js/games/colors.js` |
| Hayvanları Bul | Hayvan adları ve sesleri | `js/games/animals.js` |

## Çocuklar için tasarım kuralları

- Okuma gerekmez: her yönerge Türkçe sesli okunur (tarayıcının `speechSynthesis` sesi). Maskota (Pofi) dokununca yönerge tekrarlanır.
- Büyük dokunma alanları, hareketli el ipucu.
- Yanlış seçimde ceza yok: kart hafifçe sallanır, doğru cevap tekrar söylenir.
- Her oyun konfeti ve "Aferin!" ile biter.

## Çalıştırma

```bash
npm start
# http://localhost:3000
```

Herhangi bir statik sunucu da olur (`python3 -m http.server`).

## Proje yapısı

```
index.html            Sayfa iskeleti
css/style.css         Tüm stiller
js/util.js            Küçük yardımcılar
js/art.js             SVG çizimler (maskot, meyveler, hayvanlar, kart görselleri)
js/audio.js           Ses efektleri ve sesli okuma
js/home.js            Ana sayfa kartları
js/shell.js           Oyun çerçevesi (ilerleme noktaları, kutlama)
js/games/*.js         Her oyun ayrı dosyada
js/main.js            Düğme olayları
manifest.webmanifest  Tablette "Ana ekrana ekle" için
```

Scriptler sırayla yüklenir ve ortak kapsamı paylaşır; sıra `index.html` içinde.

## Yeni oyun eklemek

1. `js/games/yeni.js` oluştur, `G.yeni = s => { total = 5; ... }` yaz. İlerlemek için `step()`, bitirmek için `win()`, konuşmak için `say('...')` kullan.
2. `js/art.js` içindeki `art` nesnesine `yeni` adıyla kart görseli ekle.
3. `js/home.js` içindeki `GAMES` listesine `{id:'yeni', t:'Oyunun adı'}` ekle.
4. `index.html` içine `<script src="js/games/yeni.js">` satırını `main.js`'ten önce ekle.

## Yayına alma

- **Vercel:** Repoyu vercel.com'da "Import" et, ayar gerekmez. Her `main` push'u otomatik yayınlanır.
- **GitHub Pages:** Repo ayarlarında Pages kaynağını "GitHub Actions" yap; `.github/workflows/pages.yml` her push'ta yayınlar.
