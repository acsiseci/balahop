/* ---------- home ---------- */
const GAMES=[
 {id:'dog',t:'Köpeğim Karabaş'},
 {id:'hingel',t:'Hıngel Yapalım'},
 {id:'plant',t:'Çiçek Yetiştirelim'},
 {id:'dress',t:'Giydir Beni'},
 {id:'brush',t:'Dişleri Fırçala'},
 {id:'cake',t:'Pasta Yapalım'},
 {id:'bal',t:'Balon Patlat'},
 {id:'col',t:'Renkli Sepetler'},
 {id:'ani',t:'Hayvanları Bul'}
];
const SIVAS=[
 {id:'madimak',t:'Madımak Yemeği'},
 {id:'kofte',t:'Sivas Köftesi'},
 {id:'pilav',t:'Divriği Pilavı'},
 {id:'kalbur',t:'Kalburabastı'}
];
const LEARN=[
 {id:'num',t:'Sayı Treni'},
 {id:'shp',t:'Şekil Avı'},
 {id:'size',t:'Büyük mü Küçük mü?'},
 {id:'shadow',t:'Gölgeyi Bul'}
];
const playIc='<svg width="22" height="22" viewBox="0 0 20 20"><path d="M6 3l11 7-11 7z" fill="#fff"/></svg>';
const card=g=>`<button class="card" data-g="${g.id}">${art[g.id]}<span class="lbl">${g.t}</span><span class="go">${playIc}</span></button>`;
$('#g1').innerHTML=GAMES.map(card).join('');
$('#g2').innerHTML=LEARN.map(card).join('');
$('#g3').innerHTML=SIVAS.map(card).join('');
$('#hi').innerHTML=pofi.replace('<svg','<svg width="54" height="54"');
$('#masc').innerHTML=pofi;
sndIcon();
