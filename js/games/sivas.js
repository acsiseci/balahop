/* Sivas mutfağı: Madımak, Sivas köftesi, Divriği pilavı, Kalburabastı */
const mixc=(a,b,p)=>{const h=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*p).toString(16).padStart(2,'0')).join('')};
const SV={
 onion:()=>KA.bowl('#f6f0ff','#d9c8f0','cube'),
 lay:{
  oil:{fill:'#c9a53c'},
  onion:{dots:[['#f6f0ff','cube',16,3]]},
 },
 pide:`<path d="M60 196q0-40 140-40t140 40q0 34-140 34T60 196z" fill="#e0a050"/><path d="M80 194q0-26 120-26t120 26q0 20-120 20T80 194z" fill="#f2c070"/>${[110,150,190,230,270].map(x=>`<path d="M${x} 180q6 12 0 26" stroke="#d08a3a" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}`,
 kofte:(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="34" ry="13" fill="#8a4a2a"/><path d="M-20 -10v20M-6 -12v24M8 -12v24M22 -10v20" stroke="#5a2a14" stroke-width="3" opacity=".7"/><ellipse cx="-10" cy="-5" rx="10" ry="3" fill="#fff" opacity=".2"/></g>`,
 tomato:(x,y)=>`<g transform="translate(${x} ${y})"><circle r="22" fill="#e8343a"/><path d="M-12 -6q4-10 14-8" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/><path d="M-6 -20l6 4 6-4-2 7z" fill="#3a9a3a"/><path d="M-6 -6l12 12M6 -6l-12 12" stroke="#8a1a1a" stroke-width="2" opacity=".5"/></g>`,
 pepper:(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-40 0q10-12 70-8 12 2 10 8-2 6-14 8-56 6-66-8z" fill="#4caa3a"/><path d="M40 -2q8-2 10-8" stroke="#2f7a24" stroke-width="5" stroke-linecap="round"/><path d="M-26 -2q30-6 50-4" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/><path d="M-10 -6l4 8M10 -6l-2 8" stroke="#1f4a14" stroke-width="2" opacity=".5"/></g>`,
};
const kball=`<svg viewBox="0 0 100 100"><circle cx="50" cy="56" r="30" fill="#d9776b" stroke="#b8574d" stroke-width="3"/><circle cx="40" cy="48" r="3" fill="#f0a89c"/><circle cx="58" cy="62" r="3" fill="#f0a89c"/><circle cx="62" cy="46" r="2.5" fill="#b8574d"/></svg>`;
const kpatty=`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="44" ry="18" fill="#d9776b" stroke="#b8574d" stroke-width="3"/><circle cx="34" cy="54" r="3" fill="#f0a89c"/><circle cx="62" cy="60" r="3" fill="#f0a89c"/><path d="M30 50q20-8 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".3" stroke-linecap="round"/></svg>`;
const dball=`<svg viewBox="0 0 100 100"><circle cx="50" cy="56" r="28" fill="${KA.D}" stroke="${KA.DS}" stroke-width="3"/><ellipse cx="42" cy="46" rx="8" ry="5" fill="#fff" opacity=".5"/></svg>`;
const kalb=(w,c='#f3dcae',s='#d9b47a')=>`<svg viewBox="0 0 100 100"><path d="M10 60q0-26 40-26t40 26q-6 20-40 20T10 60z" fill="${c}" stroke="${s}" stroke-width="3"/>${[24,34,44,54,64,74].map(x=>`<path d="M${x} 42v34" stroke="${s}" stroke-width="2" opacity=".7"/>`).join('')}${[48,58,68].map(y=>`<path d="M14 ${y}h72" stroke="${s}" stroke-width="2" opacity=".7"/>`).join('')}${w==1?'<g transform="translate(50 46)"><ellipse rx="14" ry="10" fill="#a8743a"/><path d="M-10 -2q5-6 10 0t10 0M-8 4q4-4 8 0t8 0" stroke="#6b4420" stroke-width="2" fill="none"/></g>':''}${w==2?`<path d="M14 58q36-30 72 0" stroke="${s}" stroke-width="4" fill="none"/>`:''}</svg>`;

/* --- Madımak --- */
G.madimak=async s=>{
 total=9;const X=KX(s);X.table();
 const bunch=(x0,x1)=>{let o='';for(let x=x0;x<=x1;x+=13)o+=`<path d="M${x} 118l${(x%3)*3-3} -36" stroke="#3f7a2a" stroke-width="3"/><ellipse cx="${x+(x%3)*3-3}" cy="80" rx="9" ry="6" fill="#4f9a3a" transform="rotate(${x%40-20} ${x} 80)"/><ellipse cx="${x-4}" cy="96" rx="8" ry="5" fill="#6cc04a"/>`;return o};
 const bits=n=>KA.dots('#4f9a3a','leaf',n,60,200,98,118,4)+KA.dots('#6cc04a','leaf',n/2|0,60,200,100,118,3);
 await X.chop({t:'Hadi madımak yemeği yapalım! Önce madımak otlarını doğrayalım. Tahtaya dokun.',done:'Madımaklar doğrandı!',
  stages:[bunch(70,230),bits(10)+bunch(130,230),bits(22)+bunch(190,230),bits(34)]});
 X.vessel('pot');
 await X.add({svg:KA.oil,l:'2 kaşık yağ',t:'Tencereye biraz yağ koyalım. Şişeyi tut, tencereye götür.',pc:'#f2c94c',n:8,sz:7,lay:SV.lay.oil});
 await X.add({svg:SV.onion(),wide:1,l:'1 soğan',t:'Şimdi doğranmış soğanı ekle.',pc:'#f6f0ff',n:12,sz:9,lay:SV.lay.onion});
 await X.add({svg:KA.bowl('#4f9a3a','#6cc04a','leaf'),wide:1,l:'1 kase madımak',t:'Şimdi doğradığımız madımakları ekle.',pc:'#4f9a3a',n:16,sz:9,lay:{fill:'#4f8a34',dots:[['#6cc04a','leaf',18,3]]}});
 await X.add({svg:KA.cup('#d9a75a','#b8863a','grain'),l:'1 bardak bulgur',t:'Biraz da bulgur ekleyelim.',pc:'#d9a75a',n:16,sz:6,lay:{dots:[['#d9a75a','grain',30,3]]}});
 await X.add({svg:KA.jug('#7fc8ff'),l:'2 bardak su',t:'Şimdi su ekleyelim.',pc:'#7fc8ff',n:20,sz:9,lay:{fill:'rgba(127,200,255,.45)'}});
 await X.stir({t:'Kaşığı tut, tencereye götür. Karıştıralım!',done:'Karıştırdık!',to:()=>X.reset({fill:'#5d7f36',dots:[['#7fae4a','leaf',16,3],['#d9a75a','grain',20,2.5],['#f6f0ff','cube',6,2.5]]})});
 await X.vout();
 await X.cook({kind:'pot',color:'#5d7f36',items:KA.dots('#7fae4a','leaf',14,320,480,186,202,4)+KA.dots('#d9a75a','grain',14,320,480,186,202,3),t1:'Tencere ocakta! Yemek pişiyor.',t2:'Yemek pişti! Pişirmeyi bitir tuşuna bas.'});
 X.serve(`<g class="hpop"><path d="M84 192q10-46 116-46t116 46q-10 22-116 22T84 192z" fill="#5d7f36"/>${KA.dots('#7fae4a','leaf',26,100,300,160,200,5)}${KA.dots('#d9a75a','grain',22,100,300,160,200,3)}</g><g class="hpop" style="animation-delay:.9s"><path d="M160 166q4-30 40-30t40 30q-6 14-40 14t-40-14z" fill="#fff"/><path d="M176 152q14-8 28-2" stroke="#eee" stroke-width="4" fill="none"/></g><g class="hpop" style="animation-delay:1.5s"><path d="M150 172q26 12 50 0t52 2" stroke="#e0452b" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/></g>`);
 X.end('Madımak yemeği hazır! Üstüne yoğurt koyduk. Afiyet olsun!',3600);
};

/* --- Sivas köftesi --- */
G.kofte=async s=>{
 total=6;const X=KX(s);X.table();X.vessel('bowl');
 await X.add({svg:KA.bowl('#d9776b','#b8574d','dot'),wide:1,l:'1 kase kıyma',t:'Hadi Sivas köftesi yapalım! Önce kıymayı kaseye koy.',pc:'#d9776b',lump:46,lay:{fill:'#d9776b',dots:[['#f0a89c','dot',14,2.5],['#b8574d','dot',10,2]]}});
 await X.add({svg:KA.salt,wide:1,l:'1 kaşık tuz',t:'Şimdi bir kaşık tuz ekle.',pc:'#ffffff',n:10,sz:6,lay:{dots:[['#ffffff','cube',10,2]]}});
 await X.knead({t:'Şimdi kıymayı yoğur! Kaseye dokun.',done:'Çok güzel yoğurduk!',to:()=>X.reset({fill:'#cf6e62'},{dots:[['#e89488','dot',16,2.5]]})});
 await X.vout();
 const cells=X.cells(Array(4).fill(kball));
 await X.tapCells(cells,{t:'Köfteleri şekillendirelim! Köftelere dokun.',after:()=>kpatty,done:'Köfteler hazır!'});
 const kf=[290,345,400,455].map(x=>`<g class="kf" transform="translate(${x} 236)"><rect x="-27" y="-40" width="54" height="80" fill="transparent"/><g class="kfi"><ellipse class="kfc" rx="24" ry="11" fill="#d9776b" stroke="#b8574d" stroke-width="2"/><path class="kfm" d="M-12 -8v16M0 -9v18M12 -8v16" stroke="#5a2a14" stroke-width="3" opacity="0"/></g></g>`).join('');
 await X.cook({kind:'grill',items:kf,t1:'Köfteler mangalda! Cızır cızır pişiyor.',tflip:'Köfteleri çevir! Köftelere dokun.',t2:'Köfteler pişti! Pişirmeyi bitir tuşuna bas.',
  tick:(p,k)=>{if(k){k.querySelector('.kfc').setAttribute('fill','#8a4a2a');k.querySelector('.kfm').setAttribute('opacity',.8);return}s.querySelectorAll('.kfc').forEach(e=>{if(!e.closest('.kf').dataset.f)e.setAttribute('fill',mixc('#d9776b','#b0603e',p))})}});
 X.serve(`<g class="hpop">${SV.pide}</g>${[[150,178,-8],[190,170,4],[230,178,-4],[270,172,6]].map(([x,y,r],k)=>`<g class="hpop" style="animation-delay:${.4+k*.25}s">${SV.kofte(x,y,r)}</g>`).join('')}<g class="hpop" style="animation-delay:1.5s">${SV.tomato(96,214)}${SV.tomato(124,230)}</g><g class="hpop" style="animation-delay:1.8s">${SV.pepper(290,222,-12)}${SV.pepper(300,240,4)}</g>`);
 X.end('Sivas köftesi hazır! Yanında domates ve biber var. Afiyet olsun!',3800);
};

/* --- Divriği pilavı --- */
G.pilav=async s=>{
 total=11;const X=KX(s);X.table();X.vessel('pot');
 await X.add({svg:KA.oil,l:'2 kaşık yağ',t:'Hadi Divriği pilavı yapalım! Önce tencereye yağ koy.',pc:'#f2c94c',n:8,sz:7,lay:SV.lay.oil});
 await X.add({svg:SV.onion(),wide:1,l:'1 soğan',t:'Şimdi doğranmış soğanı ekle.',pc:'#f6f0ff',n:12,sz:9,lay:SV.lay.onion});
 await X.add({svg:KA.bowl('#9c5a3c','#7a3f26','cube'),wide:1,l:'1 kase et',t:'Şimdi haşlanmış eti ekle.',pc:'#9c5a3c',n:10,sz:12,lay:{dots:[['#9c5a3c','cube',12,4]]}});
 await X.add({svg:KA.bowl('#e8c77a','#d9b05a','dot'),wide:1,l:'1 kase nohut',t:'Nohutları ekle.',pc:'#e8c77a',n:12,sz:11,lay:{dots:[['#e8c77a','dot',14,3.5]]}});
 await X.add({svg:KA.bowl('#5b2b4a','#7a3d63','grain'),wide:1,l:'1 avuç kuru üzüm',t:'Kuru üzümleri ekle.',pc:'#5b2b4a',n:10,sz:8,lay:{dots:[['#5b2b4a','grain',12,3]]}});
 await X.add({svg:KA.bowl('#f5e6c8','#e0c89a','grain'),wide:1,l:'1 avuç badem',t:'Bademleri de ekle.',pc:'#f5e6c8',n:10,sz:9,lay:{dots:[['#f5e6c8','grain',10,4]]}});
 await X.stir({t:'Kaşığı tut, tencereye götür. Karıştıralım!',done:'Karıştırdık!'});
 await X.add({svg:KA.cup('#fffaf0','#efe3cc','grain'),l:'2 bardak pirinç',t:'Şimdi pirinci üstüne yay.',pc:'#ffffff',n:18,sz:6,lay:{fill:'#fffaf0',dots:[['#efe3cc','grain',30,2.5]]}});
 await X.add({svg:KA.jug('#7fc8ff'),l:'3 bardak su',t:'Şimdi su ekleyelim.',pc:'#7fc8ff',n:20,sz:9,lay:{fill:'rgba(127,200,255,.45)'}});
 await X.vout();
 await X.cook({kind:'pot',color:'#fff3d6',items:KA.dots('#efe3cc','grain',30,320,480,186,202,3),t1:'Pilav ocakta! Pişiyor.',t2:'Yemek pişti! Pişirmeyi bitir tuşuna bas.'});
 const pl=X.serve(`<g class="dome"><path d="M90 196q0-96 110-96t110 96q-10 18-110 18T90 196z" fill="#fff6e0"/>${KA.dots('#efe3cc','grain',50,100,300,120,206,3)}${KA.dots('#9c5a3c','cube',8,130,270,110,150,5)}${KA.dots('#e8c77a','dot',8,120,280,140,200,5)}${KA.dots('#5b2b4a','grain',8,120,280,130,200,4)}${KA.dots('#f5e6c8','grain',8,140,260,104,140,6)}</g><g class="fpot"><rect x="100" y="60" width="26" height="14" rx="7" fill="#8d99a8"/><rect x="274" y="60" width="26" height="14" rx="7" fill="#8d99a8"/><path d="M120 40h160v94q0 16-16 16H136q-16 0-16-16z" fill="#c9d3dd"/><path d="M136 56v78" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/><ellipse cx="200" cy="40" rx="80" ry="14" fill="#a9b6c2"/></g>`);
 say('Tencereye dokun, pilavı tabağa ters çevirelim!');hint(pl);busy=false;
 pl.onclick=()=>{if(pl._d)return;pl._d=1;unhint();sfx.tap();pl.querySelector('.fpot').classList.add('go');pl.querySelector('.dome').classList.add('go');later(()=>{sfx.pop();X.end('Divriği pilavı hazır! Afiyet olsun!',3400)},1300)};
};

/* --- Kalburabastı --- */
G.kalbur=async s=>{
 total=10;const X=KX(s);X.table();X.vessel('bowl');
 await X.add({svg:KA.cup('#fffaf0'),l:'2 bardak un',t:'Hadi kalburabastı yapalım! Önce unu kaseye dök.',pc:'#fffaf0',n:16,sz:9,lay:{fill:'#fffaf0'}});
 await X.add({svg:KA.yog,wide:1,l:'2 kaşık yoğurt',t:'Şimdi yoğurt ekle.',pc:'#ffffff',lump:34,lay:{dots:[['#ffffff','dot',3,8]]}});
 await X.add({svg:egg,egg:1,l:'1 yumurta',t:'Şimdi bir yumurta ekle.',lay:{dots:[['#ffc928','dot',1,9]]}});
 await X.add({svg:KA.oil,l:'1 bardak yağ',t:'Biraz da yağ ekleyelim.',pc:'#f2c94c',n:8,sz:7,lay:{dots:[['#f2c94c','dot',6,4]]}});
 await X.stir({tool:'mixer',t:'Mikser geldi! Mikseri tut, kaseye götür. Hamuru karıştıralım.',done:'Hamur oldu! Aferin!',to:()=>X.reset({fill:KA.D},{fill:KA.D},{fill:KA.D})});
 await X.vout();
 const cells=X.cells(Array(4).fill(dball));
 await X.tapCells(cells,{t:'Hamur toplarını kalburda bastıralım! Toplara dokun.',after:()=>kalb(0)});
 await X.tapCells(cells,{t:'Şimdi içine ceviz koyalım. Hamurlara dokun.',after:()=>kalb(1),done:'Hepsi hazır! Fırına verelim.'});
 const pcs=[350,383,416,449].map(x=>`<g transform="translate(${x} 290)"><ellipse class="opc" rx="15" ry="9" fill="${KA.D}" stroke="${KA.DS}" stroke-width="2"/><path d="M-8 -6v12M0 -8v16M8 -6v12" stroke="${KA.DS}" stroke-width="1.5"/></g>`).join('');
 await X.cook({kind:'oven',target:180,items:pcs,t1:'Kalburabastılar fırında! Fırın ısınıyor.',t2:'Kalburabastılar pişti! Pişirmeyi bitir tuşuna bas.',
  tick:p=>{s.querySelectorAll('.opc').forEach(e=>e.setAttribute('fill',mixc(KA.D,'#e0a040',p)));const g=$('#glow');if(g)g.setAttribute('opacity',.15+p*.45)}});
 const pieces=c=>[[130,180],[200,170],[270,180],[200,200]].map(([x,y])=>`<g transform="translate(${x-50} ${y-62})">${kalb(2,c,'#b87a2a').replace(/<\/?svg[^>]*>/g,'')}</g>`).join('');
 const pl=X.serve(`<g id="kp" class="hpop">${pieces('#e0a040')}</g><g id="syr"></g><g id="fis"></g>`);
 busy=false;
 await new Promise(res=>{
  const j=X.mk('hing slin',KA.jug('#f2b84b'));say('Şimdi şerbeti dök! Şerbeti tut, tatlıların üstüne götür.');
  later(()=>{if(!j._held){const b=X.box(pl);X.dhint(X.box(j),{x:b.cx,y:b.y+b.h*.45})}},800);
  X.drag(j,{near:()=>{const a=X.box(j),b=X.box(pl);return Math.hypot(a.cx-b.cx,a.cy-(b.y+b.h*.4))<Math.max(b.w*.3,80)},onNear:()=>{
   busy=true;const b=X.box(pl),a=X.box(j);X.snapTo(j,b.cx+b.w*.12,b.y+b.h*.1);
   later(()=>{j.firstChild.classList.add('tilt');sfx.pop();for(let k=0;k<18;k++)X.fall(b.cx-b.w*.2+rnd(0,b.w*.4),b.y+b.h*.15,b.h*.4,'#f2b84b',9,150+k*60)},300);
   later(()=>{$('#kp').innerHTML=pieces('#d98a2a');$('#syr').innerHTML=`<g class="hpop">${KA.dots('#fff6c0','dot',14,90,310,140,210,3)}</g>`;say(praise());step();j.classList.add('out')},1700);
   later(()=>{j.remove();busy=false;res()},2300);
  }});
 });
 await new Promise(res=>{say('Üstüne fıstık serpelim! Tatlılara dokun.');hint(pl);pl.onclick=()=>{if(pl._d)return;pl._d=1;unhint();sfx.pop();$('#fis').innerHTML=`<g class="hpop">${KA.dots('#7fbf3a','dot',40,100,300,130,206,3)}</g>`;res()}});
 X.end('Kalburabastı hazır! Afiyet olsun!',3000);
};
