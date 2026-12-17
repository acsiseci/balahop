# Balahop · Minik Oyunlar

5 yaş ve altı çocuklar için sesli, okuma gerektirmeyen mini oyunlar sitesi. Derleme adımı yok: düz HTML, CSS ve JavaScript.

## Oyunlar

| Oyun | Ne öğretir | Dosya |
|---|---|---|
| Köpeğim Karabaş | Köpek bakımı: besleme, banyo, veteriner (aşı, ilaç), tasmayla gezdirme, kaka toplama | `js/px/dog.js` |
| Pasta Yapalım | Sıra takip etme, sayma (1 bardak, 2 yumurta) | `js/games/cake.js` |
| Çiçek Yetiştirelim | Bitki büyütme: toprağı kaz, tohum ek, sula, güneş, ot ayıkla, çiçek açsın | `js/px/plant.js` |
| Balon Patlat | 1'den 10'a sayma | `js/games/balloons.js` |
| Renkli Sepetler | Renkler, meyve adları | `js/games/colors.js` |
| Hayvanları Bul | Hayvan adları ve sesleri | `js/games/animals.js` |
| Sayı Treni | 1-5 arası sayma | `js/games/train.js` |
| Şekil Avı | Daire, kare, üçgen, yıldız, kalp | `js/games/shapes.js` |
| Büyük mü Küçük mü? | Boyut karşılaştırma | `js/games/size.js` |
| Gölgeyi Bul | Görsel eşleştirme | `js/games/shadow.js` |

## Çocuklar için tasarım kuralları

- Okuma gerekmez: her yönerge Türkçe sesli okunur (tarayıcının `speechSynthesis` sesi). Maskota (Bala) dokununca yönerge tekrarlanır.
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
js/install.js         "Telefona ekle" düğmesi, Android yükleme ve iPhone yönlendirmesi
manifest.webmanifest  Uygulama adı, simgeler
sw.js                 Çevrimdışı çalışma (service worker)
icons/                Uygulama simgeleri (PNG)
```

Scriptler sırayla yüklenir ve ortak kapsamı paylaşır; sıra `index.html` içinde.

## Seslendirme

Yönergeler ElevenLabs ile **bir kez** mp3'e çevrilip `audio/` klasöründe saklanır; oyun sırasında hiçbir API çağrısı yapılmaz. `audio/index.json` hangi cümlenin hangi dosyada olduğunu tutar. Bir cümlenin mp3'ü yoksa tarayıcının Türkçe sesi yedek olarak okur. Ses: Aylin (ElevenLabs Voice Library), model: `eleven_multilingual_v2`.

Yeni cümle eklediğinde ya da bir cümleyi değiştirdiğinde:

1. Cümleyi `tools/phrases.mjs` listesine ekle (oyundaki `say('...')` metniyle birebir aynı olmalı).
2. `ELEVENLABS_API_KEY=... node tools/generate-audio.mjs` çalıştır. Yalnız yeni cümleler üretilir, kullanılmayan dosyalar silinir.
3. `sw.js` içindeki `VERSION`'ı artır.

API anahtarını hiçbir dosyaya yazma, yalnız komut satırında ortam değişkeni olarak ver.

## Telefona ekleme (PWA)

Site telefona uygulama gibi eklenebilir. Android'de "Telefona ekle" düğmesi doğrudan yükleme penceresini açar. iPhone ve iPad'de bu pencere olmadığı için Paylaş → Ana Ekrana Ekle adımları gösterilir. Telefonda ilk ziyaretten birkaç saniye sonra altta bir hatırlatma çıkar, kapatılınca bir daha gösterilmez.

Dosyalarda değişiklik yaptığında `sw.js` içindeki `VERSION` değerini artır. Yoksa ana ekrandan açanlar eski sürümü görmeye devam eder.

## İstatistik

Vercel Web Analytics açık: `index.html` içindeki iki satırlık betik ziyaretçi ve sayfa görüntülenmelerini sayar. Sonuçlar Vercel'de projenin **Analytics** sekmesinde. Çerez kullanmaz.

## Yeni oyun eklemek

1. `js/games/yeni.js` oluştur, `G.yeni = s => { total = 5; ... }` yaz. İlerlemek için `step()`, bitirmek için `win()`, konuşmak için `say('...')` kullan.
2. `js/art.js` içindeki `art` nesnesine `yeni` adıyla kart görseli ekle.
3. `js/home.js` içindeki `GAMES` listesine `{id:'yeni', t:'Oyunun adı'}` ekle.
4. `index.html` içine `<script src="js/games/yeni.js">` satırını `main.js`'ten önce ekle.
5. Yeni dosyayı `sw.js` içindeki `SHELL` listesine ekle ve `VERSION`'ı artır.

## Yayına alma

Site Vercel'de yayında (balahop.com). `main` dalına yapılan her push otomatik yayınlanır, ayar gerekmez.
