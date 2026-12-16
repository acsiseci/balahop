/* Mutfak oyunları için ortak altyapı: sürükle-dök, karıştır, doğra, dokun, ocak/fırın/mangal, servis */
const KA={
 D:'#f3dcae',DS:'#d9b47a',
 bowl:(c,dc,sh='dot')=>`<svg viewBox="0 0 120 90"><path d="M8 34h104q-4 50-52 50T8 34z" fill="#ffd9a8" stroke="#e0973f" stroke-width="3"/><path d="M16 36q44-28 88 0z" fill="${c}"/>${KA.dots(dc,sh,9,26,94,20,34,4)}<ellipse cx="60" cy="35" rx="52" ry="6" fill="none" stroke="#e0973f" stroke-width="4"/></svg>`,
 cup:(c,dc,sh='dot')=>`<svg viewBox="0 0 100 120"><path d="M16 12h68l-9 98q-1 6-7 6H32q-6 0-7-6z" fill="#e8f6ff" stroke="#9ccbe8" stroke-width="4" stroke-linejoin="round"/><path d="M21 40q14-10 29-2t29-2l-6 72q-1 4-5 4H32q-4 0-5-4z" fill="${c}"/>${dc?KA.dots(dc,sh,10,30,70,44,104,3):''}<path d="M26 20l6 84" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`,
 jug:c=>`<svg viewBox="0 0 110 120"><path d="M76 34q26 4 22 30t-18 30" fill="none" stroke="#9ccbe8" stroke-width="8"/><path d="M22 20h56l6 90q0 6-6 6H28q-6 0-6-6z" fill="#e8f6ff" stroke="#9ccbe8" stroke-width="4"/><path d="M22 20L6 12l16 18" fill="#e8f6ff" stroke="#9ccbe8" stroke-width="3" stroke-linejoin="round"/><path d="M25 50h56l-4 58q0 4-4 4H30q-4 0-4-4z" fill="${c}"/></svg>`,
 oil:`<svg viewBox="0 0 70 130"><rect x="26" y="4" width="18" height="16" rx="4" fill="#3a9a3a"/><path d="M24 20h22v14l12 14v70q0 8-8 8H20q-8 0-8-8V48l12-14z" fill="#fff6c8" stroke="#e0b84a" stroke-width="3"/><path d="M14 70h42v48q0 6-6 6H20q-6 0-6-6z" fill="#f2c94c"/><text x="35" y="102" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="15" fill="#9a6a00">YAĞ</text></svg>`,
 yog:`<svg viewBox="0 0 110 100"><path d="M10 26h90l-8 64q-1 6-7 6H25q-6 0-7-6z" fill="#fff" stroke="#9ccbe8" stroke-width="3"/><rect x="6" y="18" width="98" height="12" rx="6" fill="#5ab0e8"/><text x="55" y="70" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="17" fill="#3d6bff">YOĞURT</text></svg>`,
 salt:`<svg viewBox="0 0 170 80"><rect x="66" y="34" width="100" height="13" rx="6.5" fill="#b8c6d2"/><ellipse cx="42" cy="42" rx="36" ry="24" fill="#dfe7ee" stroke="#9fb0bf" stroke-width="3"/><ellipse cx="42" cy="36" rx="25" ry="13" fill="#fff"/></svg>`,
 eggC:`<svg viewBox="0 0 100 120"><path d="M14 56q0-44 36-46 36 2 36 46l-8-6-9 8-9-8-10 8-10-8-9 8-9-8z" fill="#fff4e0" stroke="#e8cfa6" stroke-width="3" transform="translate(-6 -16) rotate(-14 50 40)"/><path d="M14 74l9-8 9 8 9-8 10 8 10-8 9 8 9-8 8 6q0 38-36 40-36-2-36-40z" fill="#fff4e0" stroke="#e8cfa6" stroke-width="3" transform="translate(6 16) rotate(14 50 90)"/></svg>`,
 spoon:`<svg viewBox="0 0 60 190"><rect x="24" y="0" width="12" height="124" rx="6" fill="#c98a4b"/><ellipse cx="30" cy="156" rx="22" ry="30" fill="#d99a5b"/><ellipse cx="24" cy="148" rx="6" ry="12" fill="#fff" opacity=".3"/></svg>`,
 mixer:`<svg viewBox="0 0 120 180"><g class="beat"><path d="M46 80v58M74 80v58" stroke="#a9b6c2" stroke-width="5"/><ellipse cx="46" cy="152" rx="10" ry="20" fill="none" stroke="#a9b6c2" stroke-width="4"/><ellipse cx="74" cy="152" rx="10" ry="20" fill="none" stroke="#a9b6c2" stroke-width="4"/></g><path d="M12 30q0-22 22-22h52q24 0 24 24v18q0 30-30 30H40q-28 0-28-30z" fill="#ff6fa5"/><path d="M34 30h50q6 0 6 6v4q0 6-6 6H34q-6 0-6-6v-4q0-6 6-6z" fill="#fff" opacity=".9"/><circle cx="92" cy="62" r="7" fill="#ffd23f"/></svg>`,
 /* rastgele ama sabit: her çağrıda yeni dağılım */
 dots:(c,sh,n,x0,x1,y0,y1,r)=>{let o='';for(let k=0;k<n;k++){const x=rnd(x0,x1).toFixed(1),y=rnd(y0,y1).toFixed(1),a=rnd(0,180)|0;
  if(sh==='cube')o+=`<rect x="${x}" y="${y}" width="${r*1.6}" height="${r*1.6}" rx="1" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
  else if(sh==='leaf')o+=`<ellipse cx="${x}" cy="${y}" rx="${r*1.5}" ry="${r*.8}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
  else if(sh==='grain')o+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.45}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
  else o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`}return o},
};
const POTCLIP='M20 50a80 17 0 1 0 160 0a80 17 0 1 0 -160 0z';

function KX(s){
 const X={},wait=ms=>new Promise(r=>later(r,ms));X.wait=wait;
 const rel=r=>{const q=s.getBoundingClientRect();return{x:r.left-q.left,y:r.top-q.top,w:r.width,h:r.height,cx:r.left-q.left+r.width/2,cy:r.top-q.top+r.height/2}};
 const box=el=>rel(el.getBoundingClientRect());X.box=box;
 const mk=(cls,html,par=s)=>{const e=document.createElement('div');e.className='hd '+cls;e.innerHTML=`<div class="hi">${html}</div>`;par.appendChild(e);return e};X.mk=mk;
 const tr=(e,dx,dy,ms)=>{e._dx=dx;e._dy=dy;e.style.transition=ms?`translate ${ms}ms ease`:'';e.style.translate=`${dx}px ${dy}px`};X.tr=tr;
 const offh=()=>{const h=$('#dhand');if(h)h.remove();unhint()};X.offh=offh;
 const dhint=(from,to)=>{offh();const h=document.createElement('div');h.className='dhand';h.id='dhand';h.innerHTML=hand;s.appendChild(h);const w=h.offsetWidth;
  h.style.setProperty('--x0',from.x+from.w*.5-w*.45+'px');h.style.setProperty('--y0',from.y+from.h*.5-w*.08+'px');h.style.setProperty('--x1',to.x-w*.45+'px');h.style.setProperty('--y1',to.y-w*.08+'px')};
 X.dhint=dhint;
 const drag=(e,{near,onNear,stay})=>{
  e.onpointerdown=p=>{
   if(busy||e._lock)return;p.preventDefault();offh();e._held=1;try{e.setPointerCapture(p.pointerId)}catch(_){}
   const sx=p.clientX-(e._dx||0),sy=p.clientY-(e._dy||0);e.classList.add('held');sfx.tap();
   e.onpointermove=m=>{tr(e,m.clientX-sx,m.clientY-sy);if(near&&near()){e.onpointermove=e.onpointerup=e.onpointercancel=null;e.classList.remove('held');e._lock=1;onNear()}};
   e.onpointerup=e.onpointercancel=()=>{e.onpointermove=null;e.classList.remove('held');if(!stay)tr(e,0,0,300)};
  };
 };X.drag=drag;
 const snapTo=(e,x,y,ms=250)=>{const b=box(e);tr(e,e._dx+(x-b.cx),e._dy+(y-b.cy),ms)};X.snapTo=snapTo;
 const fall=(x,y,dy,c,sz,d)=>{const f=document.createElement('i');f.className='hfall';f.style.cssText=`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;background:${c};--dy:${dy}px;animation-delay:${d}ms`;s.appendChild(f);setTimeout(()=>f.remove(),1400+d)};X.fall=fall;
 X.table=()=>{s.innerHTML='<div class="table"></div><div class="tag hide" id="tag"></div>'};
 X.tag=l=>{const t=$('#tag');if(!t)return;if(l){t.textContent=l;t.classList.remove('hide')}else t.classList.add('hide')};
 /* kap: kase ya da tencere */
 let V=null;
 X.vessel=kind=>{const e=document.createElement('div');e.className='hk kv';e.id='kv';s.appendChild(e);V={el:e,kind,L:[],lv:0};vdraw();return e};
 const vdraw=mix=>{
  const pot=V.kind==='pot',P=pot?POTCLIP:BOWL;
  V.el.innerHTML=`<svg viewBox="0 0 200 150"><defs><clipPath id="kvc"><path d="${P}"/></clipPath></defs>${pot?`<rect x="0" y="70" width="26" height="13" rx="6" fill="#8d99a8"/><rect x="174" y="70" width="26" height="13" rx="6" fill="#8d99a8"/><path d="M20 50v74q0 16 16 16h128q16 0 16-16V50z" fill="#c9d3dd"/><path d="M34 66v60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/><path d="${P}" fill="#59606e"/>`:`<path d="${P}" fill="#dff1ff"/>`}<g clip-path="url(#kvc)"><g class="${mix?'shk':''}">${V.L.join('')}</g></g>${pot?`<ellipse cx="100" cy="50" rx="80" ry="17" fill="none" stroke="#a9b6c2" stroke-width="5"/>`:`<path d="${P}" fill="#7cc3f5" opacity=".28"/><path d="M40 70q4 30 30 46" stroke="#fff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"/><ellipse cx="100" cy="50" rx="86" ry="9" fill="none" stroke="#7fbff2" stroke-width="6"/>`}</svg>`;
 };
 /* katman: fill (zemin rengi) + dots [renk,şekil,adet,boy] */
 X.layer=sp=>{let o='';
  if(V.kind==='pot'){if(sp.fill)o+=`<ellipse cx="100" cy="50" rx="82" ry="19" fill="${sp.fill}"/>`;(sp.dots||[]).forEach(([c,sh,n,r])=>o+=KA.dots(c,sh,n,36,164,40,60,r))}
  else{if(sp.fill){V.lv++;const y=128-V.lv*13;o+=`<path d="M0 ${y}q25-7 50 0t50 0t50 0t50 0V160H0z" fill="${sp.fill}"/>`}const y=128-V.lv*13;(sp.dots||[]).forEach(([c,sh,n,r])=>o+=KA.dots(c,sh,n,40,160,y-2,y+14,r))}
  V.L.push(o);vdraw()};
 X.reset=(...sps)=>{V.L=[];V.lv=0;sps.forEach(X.layer)};
 X.vbounce=()=>{V.el.classList.remove('bnc');void V.el.offsetWidth;V.el.classList.add('bnc')};
 X.vout=()=>new Promise(r=>{V.el.classList.add('out');later(()=>{V.el.remove();r()},550)});
 const rim=()=>{const b=box(V.el);return{x:b.cx,y:b.y+b.h*.33,w:b.w,h:b.h}};
 /* malzemeyi sürükleyip kaba dök */
 X.add=o=>new Promise(res=>{
  const e=mk('hing slin '+(o.wide?'wide':''),o.svg);X.tag(o.l);say(o.t);
  later(()=>{if(!e._held){const r=rim();dhint(box(e),{x:r.x,y:r.y-r.h*.1})}},800);
  drag(e,{near:()=>{const b=box(e),r=rim();return Math.hypot(b.cx-r.x,b.cy-r.y)<Math.max(r.w*.42,70)},onNear:()=>{
   busy=true;const r=rim(),b=box(e);snapTo(e,r.x+r.w*.22,r.y-b.h*.42);
   later(()=>{const hi=e.firstChild;sfx.pop();
    if(o.egg){hi.innerHTML=KA.eggC;fall(r.x-12,r.y-b.h*.3,b.h*.3+r.h*.22,'#ffc928',26,120)}
    else if(o.lump){hi.classList.add('tilt');fall(r.x-o.lump/2,r.y-b.h*.2,b.h*.2+r.h*.2,o.pc,o.lump,200)}
    else{hi.classList.add('tilt');const b2=box(e),y0=b2.cy-b2.h*.1;for(let k=0;k<(o.n||12);k++)fall(r.x-r.w*.06+rnd(-14,14),y0,r.y+r.h*.18-y0,o.pc,(o.sz||8)*rnd(.6,1.2),180+k*45)}
   },300);
   later(()=>{X.layer(o.lay);X.vbounce();say(praise());step();e.classList.add('out')},1300);
   later(()=>{e.remove();busy=false;res()},1900);
  }});
 });
 /* karıştır: kaşık ya da mikser */
 X.stir=o=>new Promise(res=>{
  const mx=o.tool==='mixer',e=mk((mx?'hmix':'kspoon')+' slin',mx?KA.mixer:KA.spoon);X.tag();say(o.t);
  later(()=>{if(!e._held){const r=rim();dhint(box(e),{x:r.x,y:r.y-r.h*.2})}},900);
  drag(e,{near:()=>{const b=box(e),r=rim();return Math.hypot(b.cx-r.x,b.y+b.h*.85-r.y)<Math.max(r.w*.4,70)},onNear:()=>{
   busy=true;const r=rim(),b=box(e);snapTo(e,r.x,r.y+r.h*.18-b.h*.5);
   later(()=>{e.classList.add(mx?'mixing':'stirring');vdraw(1);for(let k=0;k<12;k++)later(()=>mx?tone(rnd(180,220),.16,'sawtooth',0,.05):tone(rnd(260,340),.08,'triangle',0,.07),k*180)},300);
   later(()=>{e.classList.remove('mixing','stirring');if(o.to)o.to();vdraw();sfx.ok();say(o.done||praise());step();tr(e,e._dx+innerWidth,e._dy-80,700)},2700);
   later(()=>{e.remove();busy=false;res()},3500);
  }});
 });
 /* kaba dokunarak yoğur */
 X.knead=o=>new Promise(res=>{X.tag();say(o.t);hint(V.el);let n=0;
  V.el.onclick=()=>{if(busy)return;unhint();n++;V.el.classList.remove('sq');void V.el.offsetWidth;V.el.classList.add('sq');sfx.tap();tone(rnd(200,260),.1,'triangle',0,.08);
   if(n<4){say(['Bir!','İki!','Üç!'][n-1]);hint(V.el);return}
   V.el.onclick=null;busy=true;if(o.to)o.to();vdraw();sfx.ok();say(o.done);step();later(()=>{busy=false;res()},1800)}});
 /* doğrama tahtası: 3 dokunuşta doğranır */
 X.chop=o=>new Promise(res=>{
  const b=document.createElement('button');b.className='kboard slin';b.setAttribute('aria-label','Kesme tahtası');
  b.innerHTML=`<svg viewBox="0 0 300 170"><rect x="10" y="70" width="280" height="90" rx="20" fill="#d9a066"/><rect x="10" y="70" width="280" height="14" rx="7" fill="#e9b97a"/><circle cx="268" cy="116" r="9" fill="#b8803f"/><g class="kfood">${o.stages[0]}</g><g class="knife"><path d="M150 0h60q8 0 8 8v10h-80z" fill="#3a3f52"/><path d="M138 18h80q-2 44-40 58l-40 0z" fill="#dfe7ee" stroke="#9fb0bf" stroke-width="3"/></g></svg>`;
  s.appendChild(b);say(o.t);later(()=>hint(b),700);let n=0;
  b.onclick=()=>{if(busy)return;unhint();n++;const kn=b.querySelector('.knife');kn.classList.remove('chopk');void b.offsetWidth;kn.classList.add('chopk');sfx.tap();
   later(()=>{b.querySelector('.kfood').innerHTML=o.stages[n];tone(rnd(500,700),.05,'square',0,.06)},150);
   if(n<3){say(['Bir!','İki!'][n-1]);return}
   b.onclick=null;busy=true;step();later(()=>say(o.done),300);later(()=>{b.classList.add('out');later(()=>{b.remove();busy=false;res()},500)},1600)};
 });
 /* dokunulacak parçalar */
 X.cells=items=>{const cs=document.createElement('div');cs.className='hcs';cs.innerHTML=items.map((h,k)=>`<button class="hc hpop" style="animation-delay:${k*.15}s" aria-label="Parça">${h}</button>`).join('');s.appendChild(cs);return[...cs.querySelectorAll('.hc')]};
 X.tapCells=(cells,o)=>new Promise(res=>{say(o.t);later(()=>hint(cells[0]),500);let n=0;
  cells.forEach((c,k)=>{c.dataset.f='';c.onclick=()=>{
   if(busy||c.dataset.f)return;c.dataset.f=1;unhint();c.classList.remove('bnc','hpop');c.classList.add('fold');sfx.tap();
   later(()=>{c.innerHTML=o.after(k);c.classList.remove('fold');c.classList.add('bnc');sfx.pop();n++;
    if(n<cells.length){say(praise());const nx=cells.find(x=>!x.dataset.f);if(nx)hint(nx)}
    else{c.onclick=null;step();if(o.done)say(o.done);later(res,1300)}},260)}});
 });
 X.btn=(txt)=>new Promise(res=>{const bt=document.createElement('button');bt.className='hbtn hpop';bt.textContent=txt;s.appendChild(bt);hint(bt);bt.onclick=()=>{unhint();bt.remove();sfx.ok();res()}});
 /* uzaktan mutfak: tencere / fırın / mangal */
 X.cook=o=>new Promise(res=>{
  busy=true;s.className=s.className.split(' ')[0]+' cooking';
  const T=o.target||100,isOven=o.kind==='oven',isGrill=o.kind==='grill';
  const counter=`<rect x="-600" y="488" width="2000" height="900" fill="#f0c9a0"/><rect x="60" y="292" width="680" height="16" rx="6" fill="#e9a283"/><rect x="80" y="308" width="640" height="180" fill="#f4b89c"/><rect x="110" y="330" width="170" height="130" rx="10" fill="#f8c9b0"/><rect x="520" y="330" width="170" height="130" rx="10" fill="#f8c9b0"/><circle cx="265" cy="395" r="6" fill="#c97b5c"/><circle cx="535" cy="395" r="6" fill="#c97b5c"/>`;
  const gauge=`<g transform="translate(610 70)"><rect x="0" y="0" width="34" height="200" rx="17" fill="#fff" stroke="#d6cfe8" stroke-width="4"/><rect id="tf" x="9" y="180" width="16" height="10" rx="8" fill="#ff4d4d"/><circle cx="17" cy="214" r="26" fill="#ff4d4d" stroke="#fff" stroke-width="4"/>${[0,1,2,3,4].map(k=>`<path d="M34 ${30+k*36}h12" stroke="#b9b0d6" stroke-width="4"/>`).join('')}<path d="M30 30h22" stroke="#ff4d4d" stroke-width="5"/><text x="58" y="36" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="#ff4d4d">${T}</text></g>`;
  const flames=`<g id="flm">${[350,372,394,416,438].map((x,k)=>`<path class="flk" style="animation-delay:${k*.09}s" d="M${x} 284q6-14 12 0z" fill="${k%2?'#ffb020':'#4aa8ff'}"/>`).join('')}</g>`;
  const steam=`<g id="steam" opacity="0">${[350,400,450].map((x,k)=>`<path class="stm" style="animation-delay:${k*.5}s" d="M${x} ${isGrill?200:170}q-14-18 0-36t0-36" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  let app='';
  if(isOven){
   app=`<rect x="290" y="150" width="220" height="338" rx="14" fill="#e6e9f0"/><rect x="290" y="150" width="220" height="40" rx="14" fill="#cfd5e0"/>${[330,370,430,470].map(x=>`<circle cx="${x}" cy="170" r="9" fill="#3a3f52"/>`).join('')}<rect x="310" y="208" width="180" height="170" rx="12" fill="#3a3f52"/><rect id="glow" x="318" y="216" width="164" height="154" rx="8" fill="#ff9a3c" opacity="0"/><rect x="330" y="300" width="140" height="10" rx="4" fill="#8d99a8"/><g id="opi">${(o.items||'')}</g><rect x="318" y="216" width="164" height="18" rx="6" fill="#fff" opacity=".15"/><rect x="330" y="394" width="140" height="14" rx="7" fill="#a9b6c2"/>`;
  }else if(isGrill){
   app=`<rect x="250" y="250" width="300" height="50" rx="10" fill="#3a3f52"/><path d="M270 300l-20 188M530 300l20 188" stroke="#3a3f52" stroke-width="10" stroke-linecap="round"/>${KA.dots('#ff5a2a','dot',14,268,532,262,290,7)}<g id="flm">${KA.dots('#ffb020','dot',8,270,530,266,286,4)}</g>${[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>`<path d="M${262+k*24} 250v-4" stroke="#8d99a8" stroke-width="5"/>`).join('')}<path d="M250 246h300" stroke="#8d99a8" stroke-width="6"/><g id="gri">${o.items||''}</g>`;
  }else{
   const bub=Array.from({length:10},(_,k)=>`<circle class="bub" cx="${318+k*17}" cy="${236+(k%3)*10}" r="${3+(k%3)}" fill="#fff" style="animation-delay:${(k*.23).toFixed(2)}s"/>`).join('');
   app=`<rect x="296" y="300" width="208" height="160" rx="10" fill="#e6e9f0"/><rect x="318" y="330" width="164" height="100" rx="8" fill="#3a3f52"/><rect x="290" y="282" width="220" height="14" rx="5" fill="#4a4f63"/>${flames}<rect x="276" y="200" width="22" height="14" rx="6" fill="#8d99a8"/><rect x="502" y="200" width="22" height="14" rx="6" fill="#8d99a8"/><path d="M296 188h208v84q0 14-14 14H310q-14 0-14-14z" fill="#c9d3dd"/><path d="M312 200v70" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/><ellipse cx="400" cy="194" rx="104" ry="15" fill="${o.color}"/>${o.items||''}<g id="bubs" opacity=".2">${bub}</g><ellipse cx="400" cy="188" rx="104" ry="12" fill="none" stroke="#a9b6c2" stroke-width="6"/>`;
  }
  s.innerHTML=`<svg class="kitchen" id="kit" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">${counter}${app}${steam}${isGrill?'':gauge}</svg>${isGrill?'':'<div class="deg" id="deg">20°</div>'}`;
  const kit=$('#kit');kit.setAttribute('viewBox',innerHeight>innerWidth?'110 40 600 470':'0 0 800 500');
  later(()=>say(o.t1),400);
  const finish=()=>{step();busy=false;say(o.t2);X.btn('Pişirmeyi bitir').then(()=>{clearInterval(iv);iv=null;const f=$('#flm');if(f)f.style.opacity=0;kit.classList.remove('boil');busy=true;res()})};
  if(isGrill){
   let p=0;const stm=$('#steam');
   later(()=>{iv=setInterval(()=>{p=Math.min(1,p+.02);stm.setAttribute('opacity',p*.8);o.tick&&o.tick(p,0);if(p>=1){clearInterval(iv);iv=null;
    busy=false;say(o.tflip);const ks=[...s.querySelectorAll('.kf')];let n=0;
    ks.forEach(k=>k.addEventListener('click',()=>{if(k.dataset.f)return;k.dataset.f=1;k.classList.add('flip');sfx.pop();o.tick&&o.tick(1,k);n++;if(n===ks.length){busy=true;later(finish,1500)}}));
   }},100)},1500);
   return;
  }
  let t=20,ok=false;const deg=$('#deg'),tf=$('#tf'),bubs=$('#bubs'),stm=$('#steam'),rate=(T-20)/70;
  later(()=>{iv=setInterval(()=>{
   t+=t<T?rate:.15;if(t>T+9)t=T+9;deg.textContent=Math.round(t)+'°';deg.classList.toggle('hot',t>=T+1);
   const h=Math.min(170,(t-20)/(T-20)*144+10);tf.setAttribute('y',190-h);tf.setAttribute('height',h);
   if(bubs)bubs.setAttribute('opacity',Math.min(1,.2+Math.max(0,t-40)/60));stm.setAttribute('opacity',Math.max(0,Math.min(1,(t-T/2)/(T/2))));kit.classList.toggle('boil',t>T*.9);
   o.tick&&o.tick(Math.min(1,(t-20)/(T-20)));
   if(t>=T+1&&!ok){ok=true;finish()}
  },100)},2000);
 });
 /* servis: masada büyük tabak */
 X.serve=inner=>{s.className=s.className.split(' ')[0];s.innerHTML=`<div class="table"></div><div class="kplate"><svg viewBox="0 0 400 280"><ellipse cx="200" cy="200" rx="186" ry="66" fill="#fff" stroke="#e3d2f5" stroke-width="5"/><ellipse cx="200" cy="196" rx="140" ry="44" fill="#f6f0ff"/>${inner}</svg></div>`;return $('.kplate')};
 X.end=(t,ms=3200)=>{say(t);sfx.win();step();later(win,ms)};
 return X;
}
