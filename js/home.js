/* ---------- home ---------- */
const GAMES=[
 {id:'cake',t:'Pasta Yapalım'},
 {id:'bal',t:'Balon Patlat'},
 {id:'col',t:'Renkli Sepetler'},
 {id:'ani',t:'Hayvanları Bul'}
];
const SOON=[{id:'num',t:'Sayı Treni'},{id:'shp',t:'Şekil Avı'}];
const playIc='<svg width="22" height="22" viewBox="0 0 20 20"><path d="M6 3l11 7-11 7z" fill="#fff"/></svg>';
const lockIc='<svg width="96" height="96" viewBox="0 0 100 100"><path d="M30 44V32a20 20 0 0 1 40 0v12" stroke="#fff" stroke-width="10" fill="none"/><rect x="18" y="42" width="64" height="50" rx="14" fill="#fff"/>'+eye(40,62,5)+eye(60,62,5)+'<path d="M42 76q8 6 16 0" stroke="#2b1a4f" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>';
$('#g1').innerHTML=GAMES.map(g=>`<button class="card" data-g="${g.id}">${art[g.id]}<span class="lbl">${g.t}</span><span class="go">${playIc}</span></button>`).join('');
$('#g2').innerHTML=SOON.map(g=>`<button class="card lock" data-soon="${g.t}">${art[g.id]}<span class="lk">${lockIc}</span><span class="lbl">${g.t}</span></button>`).join('');
$('#hi').innerHTML=pofi.replace('<svg','<svg width="54" height="54"');
$('#masc').innerHTML=pofi;
sndIcon();
