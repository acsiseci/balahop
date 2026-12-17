// Oyunda sesli okunan tüm cümleleri listeler. Yeni bir say('...') eklediğinde buraya da ekle.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const art = readFileSync(new URL('../js/art.js', import.meta.url), 'utf8');
const { FR, AN, SH, COLS } = vm.runInNewContext(art + ';({FR,AN,SH,COLS})');
const low = s => s.toLocaleLowerCase('tr-TR');

const P = [
  // genel
  'Merhaba! Ben Bala. Hadi bir oyun seç!', 'Ses açık!', 'Aferin sana! Harika oldu!',
  'Balahop ana ekrana eklendi!',
  'Süper!', 'Aferin!', 'Harika!', 'Bravo!', 'Çok güzel!', 'Bir!', 'İki!', 'Üç!',
  // pasta
  'Sütü dökelim! Bir bardak süt.', 'İki yumurta ekleyelim!', 'Şimdi un ekleyelim!', 'Biraz da şeker!',
  'Şimdi karıştır! Kaseye dokun.', 'Hangi pastayı yapalım? Çikolata mı, çilek mi, limon mu?',
  'Çikolatalı pasta! Fırına veriyoruz.', 'Çilekli pasta! Fırına veriyoruz.', 'Limonlu pasta! Fırına veriyoruz.',
  'Pastayı süsleyelim! Pastaya dokun.', 'Çok güzel oldu! Şimdi mumu üfle! Ateşe dokun.',
  // balon
  'Balonları patlat! Hadi birlikte sayalım!',
  ...['Bir', 'İki', 'Üç', 'Dört', 'Beş', 'Altı', 'Yedi', 'Sekiz', 'Dokuz'], 'On! Hepsini patlattın!',
];
// renkli sepetler
for (const f of FR) {
  P.push(`${f.cn} ${low(f.n)}! ${f.cn} sepet hangisi?`);
  for (const b of FR) if (b !== f) P.push(`Bu ${low(b.cn)} sepet. ${f.cn} sepeti bul!`);
}
// hayvanlar
for (const a of AN) P.push(`${a.n} nerede? ${a.s}`, `Evet! ${a.n}! ${a.s}`, `Bu ${low(a.n)}. ${a.s}`);

// sayı treni
P.push('Çuf çuf! Sayı treni geldi!', 'Trende kaç vagon var?', 'Bir daha sayalım!');
for (const n of ['Bir', 'İki', 'Üç', 'Dört', 'Beş']) P.push(n, `Evet! ${n} vagon!`);
// şekil avı
for (const t of SH) {
  P.push(`${t.a} bul!`, `Evet! Bu bir ${low(t.n)}!`);
  for (const x of SH) if (x !== t) P.push(`Bu bir ${low(x.n)}. ${t.a} bul!`);
}
// büyük mü küçük mü
P.push('Büyük olanı bul!', 'Küçük olanı bul!', 'Evet! Bu büyük!', 'Evet! Bu küçük!', 'Bu büyük. Küçük olanı bul!', 'Bu küçük. Büyük olanı bul!');
// gölgeyi bul
for (const x of [...AN, ...FR]) P.push(`${x.g} gölgesini bul!`);
P.push('Evet! Buldun!', 'Bu başka bir gölge. Tekrar bak!');
// giydir beni
P.push('Hadi çocuğu giydirelim! Bir kıyafete dokun.', 'Şapkayı taktık!', 'Tişörtü giydik!', 'Pantolonu giydik!', 'Ayakkabıları giydik!',
  'Harika! Şimdi renkleri değiştirelim. Önce bir kıyafete, sonra bir renge dokun.', 'Şapka', 'Tişört', 'Pantolon', 'Ayakkabılar');
for (const c of COLS) for (const k of ['şapka', 'tişört', 'pantolon', 'ayakkabılar']) P.push(`${c.n} ${k}!`);
// dişleri fırçala
P.push('Kimin dişlerini fırçalayalım? Bir hayvan seç!', 'Başka bir hayvan seç ya da geri tuşuyla çık.', 'Bu hayvanın dişleri zaten parlıyor!',
  'Şimdi diş macununu sür! Tüpe dokun.', 'Hadi fırçala! Fırçayı dişlerin üstünde gezdir.', 'Pırıl pırıl dişler! Aferin!', 'Bütün hayvanların dişleri pırıl pırıl! Aferin sana!');
for (const a of AN) P.push(`${a.g} dişlerini fırçalayalım! Bir diş fırçası seç.`);
for (const i of [0, 2, 3, 5, 6]) P.push(`${COLS[i].n} diş fırçası!`);

// hıngel
P.push('Hadi hıngel yapalım! Önce bir bardak un. Bardağı tut, kaseye götür.', 'Şimdi bir kaşık tuz. Kaşığı tut, kaseye götür.', 'Şimdi bir yumurta. Yumurtayı tut, kaseye götür.',
  'Mikser geldi! Mikseri tut, kaseye götür. Hamuru karıştıralım.', 'Hamur oldu! Aferin!', 'Şimdi oklavayı tut, hamurun üstüne götür.',
  'Yuvarlak hamurlar hazır! Kaşıkla patatesi hamurların üstüne koy.', 'Şimdi hamurlara dokun, üçgen gibi kapatalım.', 'Hepsi kapandı! Şimdi Pişir tuşuna bas.',
  'Hıngeller tencerede! Su ısınıyor.', 'Su kaynadı! Pişirmeyi bitir tuşuna bas.', 'Hıngeller tabakta! Afiyet olsun!');

// çiçek yetiştirelim
P.push('Hadi bir çiçek yetiştirelim! Önce küreği tut, toprağı kaz.',
  'Bir çukur açtık! Şimdi bir tohum paketi seç, çukura götür.',
  'Tohumu çukura ektik! Şimdi toprağa dokun, tohumun üstünü ört.',
  'Tohum toprağın altında uyuyor. Sulama kabını tut, toprağın üstüne götür.',
  'Bak! Minik bir filiz çıktı!',
  'Filizin güneşe ihtiyacı var. Bulutlara dokun, güneş açsın.',
  'Güneş açtı! Fidanımız büyüyor.',
  'Çiçeğin yanında yabani otlar çıkmış. Otlara dokun, hepsini çek.',
  'Tertemiz oldu! Ama fidanımız susadı, boynu büküldü. Hadi yine sulayalım.',
  'Sulama kabını tut, toprağın üstüne götür.',
  'Bir tomurcuk çıktı! Tomurcuğa dokun, çiçek açsın.',
  'Çiçeğimiz açtı! Ne kadar güzel! Hadi çiçeği kokla, ona dokun.',
  'Mis gibi kokuyor! Bak, kelebek ve arı da geldi.',
  'Aferin! Bu güzel çiçeği sen yetiştirdin!');

// sivas mutfağı
P.push('Hadi madımak yemeği yapalım! Önce madımak otlarını doğrayalım. Tahtaya dokun.',
  'Madımaklar doğrandı!',
  'Tencereye biraz yağ koyalım. Şişeyi tut, tencereye götür.',
  'Şimdi doğranmış soğanı ekle.',
  'Şimdi doğradığımız madımakları ekle.',
  'Biraz da bulgur ekleyelim.',
  'Şimdi su ekleyelim.',
  'Kaşığı tut, tencereye götür. Karıştıralım!',
  'Karıştırdık!',
  'Tencere ocakta! Yemek pişiyor.',
  'Yemek pişti! Pişirmeyi bitir tuşuna bas.',
  'Hadi Sivas köftesi yapalım! Önce kıymayı kaseye koy.',
  'Şimdi bir kaşık tuz ekle.',
  'Şimdi kıymayı yoğur! Kaseye dokun.',
  'Çok güzel yoğurduk!',
  'Köfteleri şekillendirelim! Köftelere dokun.',
  'Köfteler hazır!',
  'Köfteler mangalda! Cızır cızır pişiyor.',
  'Köfteleri çevir! Köftelere dokun.',
  'Köfteler pişti! Pişirmeyi bitir tuşuna bas.',
  'Hadi Divriği pilavı yapalım! Önce tencereye yağ koy.',
  'Şimdi haşlanmış eti ekle.',
  'Nohutları ekle.',
  'Kuru üzümleri ekle.',
  'Bademleri de ekle.',
  'Şimdi pirinci üstüne yay.',
  'Pilav ocakta! Pişiyor.',
  'Hadi kalburabastı yapalım! Önce unu kaseye dök.',
  'Şimdi yoğurt ekle.',
  'Şimdi bir yumurta ekle.',
  'Biraz da yağ ekleyelim.',
  'Mikser geldi! Mikseri tut, kaseye götür. Hamuru karıştıralım.',
  'Hamur oldu! Aferin!',
  'Hamur toplarını kalburda bastıralım! Toplara dokun.',
  'Şimdi içine ceviz koyalım. Hamurlara dokun.',
  'Hepsi hazır! Fırına verelim.',
  'Kalburabastılar fırında! Fırın ısınıyor.',
  'Kalburabastılar pişti! Pişirmeyi bitir tuşuna bas.',
  'Tencereye dokun, pilavı tabağa ters çevirelim!',
  'Şimdi şerbeti dök! Şerbeti tut, tatlıların üstüne götür.',
  'Üstüne fıstık serpelim! Tatlılara dokun.',
  'Madımak yemeği hazır! Üstüne yoğurt koyduk. Afiyet olsun!',
  'Sivas köftesi hazır! Yanında domates ve biber var. Afiyet olsun!',
  'Divriği pilavı hazır! Afiyet olsun!',
  'Kalburabastı hazır! Afiyet olsun!');
// köpeğim karabaş
P.push(
  'Bu Karabaş, minik bir Kangal yavrusu! Karnı acıkmış. Mama paketini tut, mama kabına götür.',
  'Ham ham! Karabaş mamasını yiyor.',
  'Şimdi su verelim. Sürahiyi tut, su kabına götür.',
  'Şap şap! Karabaş su içiyor.',
  'Karnı doydu! Şimdi banyo zamanı.',
  'Karabaş çamurlanmış! Süngeri tut, çamurların üstünde gezdir.',
  'Köpük köpük oldu! Şimdi duşu tut, köpükleri durula.',
  'Pırıl pırıl! Şimdi havluya dokun, kurulayalım.',
  'Silkelen Karabaş! Tertemiz oldun.',
  "Şimdi veterinere gidiyoruz. Karabaş'ı muayene edelim!",
  "Önce kalbini dinleyelim. Stetoskobu tut, Karabaş'ın göğsüne götür.",
  'Küt küt! Kalbi çok güzel atıyor.',
  "Şimdi aşı zamanı. Aşı köpekleri hastalıklardan korur. Aşıyı tut, Karabaş'ın sırtına götür.",
  'Aşı oldu! Karabaş çok cesur. Bir yara bandı yapıştırdık.',
  'Şimdi şurubunu içsin. Kaşığı tut, ağzına götür.',
  'Şurubunu içti! Karabaş sapasağlam.',
  "Hadi parka gidelim! Önce tasmayı tut, Karabaş'ın boynuna tak.",
  'Tasma takıldı! Yürümek için ekrana basılı tut.',
  'Yürümek için ekrana basılı tut.',
  'Karabaş kakasını yaptı. Poşeti tut, kakanın üstüne götür.',
  'Aferin! Parkı temiz tuttuk. Hadi yürümeye devam!',
  'Bir top buldu! Topa dokun, uzağa at.',
  'Getir Karabaş, getir!',
  'Topu getirdi! Hadi yürümeye devam.',
  'Eve geldik! Karabaş çok yoruldu. Elini üstünde gezdir, onu sev.',
  'Karabaş seni çok seviyor! İyi uykular Karabaş.');

export default [...new Set(P)];

// masallar: her sahnenin metni, masalın kendi sesiyle
import { readdirSync } from 'node:fs';
const ctx = { window: {} };
const sdir = new URL('../js/stories/', import.meta.url);
for (const f of readdirSync(sdir)) if (f !== 'chars.js' && f.endsWith('.js')) vm.runInNewContext(readFileSync(new URL(f, sdir), 'utf8'), ctx);
export const stories = (ctx.window.STORIES || []).map(s => ({ voice: s.voice, texts: s.scenes.map(x => x.text) }));
