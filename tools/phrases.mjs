// Oyunda sesli okunan tüm cümleleri listeler. Yeni bir say('...') eklediğinde buraya da ekle.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const art = readFileSync(new URL('../js/art.js', import.meta.url), 'utf8');
const { FR, AN } = vm.runInNewContext(art + ';({FR,AN})');
const low = s => s.toLocaleLowerCase('tr-TR');

const P = [
  // genel
  'Merhaba! Ben Pofi. Hadi bir oyun seç!', 'Ses açık!', 'Aferin sana! Harika oldu!',
  'Balahop ana ekrana eklendi!', 'Sayı Treni çok yakında geliyor!', 'Şekil Avı çok yakında geliyor!',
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

export default [...new Set(P)];
