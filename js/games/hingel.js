/* Hıngel Yapalım: malzemeleri sürükle, mikserle karıştır, oklavayla aç, patates koy, kapat, pişir */
G.hingel=s=>{
 total=9;
 const D='#f3dcae',DS='#d9b47a';
 const svgCup=`<svg viewBox="0 0 100 120"><path d="M16 12h68l-9 98q-1 6-7 6H32q-6 0-7-6z" fill="#e8f6ff" stroke="#9ccbe8" stroke-width="4" stroke-linejoin="round"/><path d="M21 40q14-10 29-2t29-2l-6 72q-1 4-5 4H32q-4 0-5-4z" fill="#fffaf0"/><circle cx="38" cy="60" r="2" fill="#efe3cc"/><circle cx="60" cy="78" r="2" fill="#efe3cc"/><circle cx="46" cy="94" r="2" fill="#efe3cc"/><path d="M26 20l6 84" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`;
 const svgSalt=`<svg viewBox="0 0 170 80"><rect x="66" y="34" width="100" height="13" rx="6.5" fill="#b8c6d2"/><ellipse cx="42" cy="42" rx="36" ry="24" fill="#dfe7ee" stroke="#9fb0bf" stroke-width="3"/><ellipse cx="42" cy="36" rx="25" ry="13" fill="#fff"/>${[[30,34],[40,30],[50,36],[36,40],[54,30],[44,40]].map(([x,y])=>`<rect x="${x}" y="${y}" width="3.5" height="3.5" fill="#d4dde6" transform="rotate(30 ${x} ${y})"/>`).join('')}</svg>`;
 const svgEggC=`<svg viewBox="0 0 100 120"><path d="M14 56q0-44 36-46 36 2 36 46l-8-6-9 8-9-8-10 8-10-8-9 8-9-8z" fill="#fff4e0" stroke="#e8cfa6" stroke-width="3" transform="translate(-6 -16) rotate(-14 50 40)"/><path d="M14 74l9-8 9 8 9-8 10 8 10-8 9 8 9-8 8 6q0 38-36 40-36-2-36-40z" fill="#fff4e0" stroke="#e8cfa6" stroke-width="3" transform="translate(6 16) rotate(14 50 90)"/></svg>`;
 const svgMixer=`<svg viewBox="0 0 120 180"><g class="beat"><path d="M46 80v58M74 80v58" stroke="#a9b6c2" stroke-width="5"/><ellipse cx="46" cy="152" rx="10" ry="20" fill="none" stroke="#a9b6c2" stroke-width="4"/><ellipse cx="74" cy="152" rx="10" ry="20" fill="none" stroke="#a9b6c2" stroke-width="4"/></g><path d="M12 30q0-22 22-22h52q24 0 24 24v18q0 30-30 30H40q-28 0-28-30z" fill="#ff6fa5"/><path d="M34 30h50q6 0 6 6v4q0 6-6 6H34q-6 0-6-6v-4q0-6 6-6z" fill="#fff" opacity=".9"/><circle cx="92" cy="62" r="7" fill="#ffd23f"/><path d="M24 22q4-8 14-9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
 const svgPin=`<svg viewBox="0 0 320 70"><rect x="0" y="24" width="50" height="22" rx="11" fill="#c98a4b"/><rect x="270" y="24" width="50" height="22" rx="11" fill="#c98a4b"/><rect x="40" y="8" width="240" height="54" rx="20" fill="#e9b97a"/><rect x="56" y="16" width="208" height="10" rx="5" fill="#fff" opacity=".35"/></svg>`;
 const svgCircle=f=>`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="44" ry="36" fill="${D}" stroke="${DS}" stroke-width="3"/><circle cx="30" cy="52" r="1.8" fill="#fff"/><circle cx="66" cy="66" r="1.8" fill="#fff"/><circle cx="56" cy="40" r="1.8" fill="#fff"/>${f?'<path d="M28 58q2-18 22-18t22 18q-2 10-22 10t-22-10z" fill="#f2c14e" stroke="#d9a32a" stroke-width="2"/><path d="M38 52q6-6 12-2M52 48q6-2 10 4" stroke="#fff3c4" stroke-width="3" fill="none" stroke-linecap="round"/>':''}</svg>`;
 const svgTri=`<svg viewBox="-30 -30 60 54">${hng(0,0,1.15)}</svg>`;
 const svgMash=`<svg viewBox="0 0 160 110"><path d="M8 40h144q-6 64-72 64T8 40z" fill="#9ad0f5" stroke="#5aa6dd" stroke-width="4"/><path d="M20 42q20-22 60-22t60 22z" fill="#f2c14e" stroke="#d9a32a" stroke-width="3"/><ellipse cx="80" cy="40" rx="72" ry="8" fill="none" stroke="#5aa6dd" stroke-width="5"/></svg>`;
 const svgSpoon=f=>`<svg viewBox="0 0 170 80"><rect x="66" y="34" width="100" height="13" rx="6.5" fill="#ff8c1a"/><ellipse cx="42" cy="42" rx="34" ry="22" fill="#ffe0b8" stroke="#e0973f" stroke-width="3"/>${f?'<path d="M18 40q4-18 24-18t24 18q-4 10-24 10t-24-10z" fill="#f2c14e" stroke="#d9a32a" stroke-width="2"/>':''}</svg>`;
 const kase=(n,mix)=>{
  const raw=`${n>=1?'<rect x="0" y="112" width="200" height="40" fill="#fff6e4"/><path d="M26 136Q100 56 174 136Z" fill="#fffaf0"/><path d="M70 96q30-26 60 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>':''}${n>=2?[[84,88],[100,80],[116,90],[92,100],[110,104],[124,98],[78,104]].map(([x,y])=>`<rect x="${x}" y="${y}" width="5" height="5" fill="#fff" stroke="#cfd8e0" stroke-width="1" transform="rotate(25 ${x} ${y})"/>`).join(''):''}${n>=3?'<ellipse cx="104" cy="86" rx="26" ry="12" fill="#fff" opacity=".85"/><circle cx="104" cy="84" r="12" fill="#ffc928"/><circle cx="100" cy="80" r="3.5" fill="#fff" opacity=".7"/>':''}`;
  const dough=`<ellipse cx="100" cy="98" rx="62" ry="36" fill="${D}" stroke="${DS}" stroke-width="3"/><ellipse cx="82" cy="84" rx="20" ry="9" fill="#fff" opacity=".45"/>`;
  return `<svg viewBox="0 0 200 150"><defs><clipPath id="hkc"><path d="${BOWL}"/></clipPath></defs><path d="${BOWL}" fill="#dff1ff"/><g clip-path="url(#hkc)"><g class="${mix?'shk':''}">${n<4?raw:''}${mix||n>=4?`<g class="${mix?'dfade':''}">${dough}</g>`:''}</g></g><path d="${BOWL}" fill="#7cc3f5" opacity=".28"/><path d="M40 70q4 30 30 46" stroke="#fff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"/><ellipse cx="100" cy="50" rx="86" ry="9" fill="none" stroke="#7fbff2" stroke-width="6"/></svg>`;
 };
 const ings=[
  {svg:svgCup,l:'1 bardak un',t:'Hadi hıngel yapalım! Önce bir bardak un. Bardağı tut, kaseye götür.',c:'#fffaf0',n:16,sz:9},
  {svg:svgSalt,l:'1 kaşık tuz',t:'Şimdi bir kaşık tuz. Kaşığı tut, kaseye götür.',c:'#ffffff',n:10,sz:6,cls:'wide'},
  {svg:egg,l:'1 yumurta',t:'Şimdi bir yumurta. Yumurtayı tut, kaseye götür.',c:'#ffc928',n:1,sz:30,egg:1}
 ];
 s.innerHTML='<div class="table"></div><div class="hk" id="hk"></div><div class="tag hide" id="tag"></div>';
 const hk=$('#hk'),tag=$('#tag');let lvl=0,i=0;
 hk.innerHTML=kase(0);
 const rel=r=>{const q=s.getBoundingClientRect();return{x:r.left-q.left,y:r.top-q.top,w:r.width,h:r.height,cx:r.left-q.left+r.width/2,cy:r.top-q.top+r.height/2}};
 const box=el=>rel(el.getBoundingClientRect());
 const rim=()=>{const b=box(hk);return{x:b.cx,y:b.y+b.h*.33,w:b.w,h:b.h,b}};
 const mk=(cls,html)=>{const e=document.createElement('div');e.className='hd '+cls;e.innerHTML=`<div class="hi">${html}</div>`;s.appendChild(e);return e};
 const tr=(e,dx,dy,ms)=>{e._dx=dx;e._dy=dy;e.style.transition=ms?`translate ${ms}ms ease`:'';e.style.translate=`${dx}px ${dy}px`};
 /* sürükleme ipucu: el, nesneden hedefe kayar */
 const dhint=(from,to)=>{offh();const h=document.createElement('div');h.className='dhand';h.id='dhand';h.innerHTML=hand;s.appendChild(h);const w=h.offsetWidth;
  h.style.setProperty('--x0',from.x-w*.45+'px');h.style.setProperty('--y0',from.y-w*.08+'px');h.style.setProperty('--x1',to.x-w*.45+'px');h.style.setProperty('--y1',to.y-w*.08+'px')};
 const offh=()=>{const h=$('#dhand');if(h)h.remove();unhint()};
 /* sürükle: hedefe yaklaşınca onNear, bırakınca geri döner (stay ise yerinde kalır) */
 const drag=(e,{near,onNear,onMove,stay})=>{
  e.onpointerdown=p=>{
   if(busy||e._lock)return;p.preventDefault();offh();try{e.setPointerCapture(p.pointerId)}catch(_){}
   const sx=p.clientX-(e._dx||0),sy=p.clientY-(e._dy||0);let lx=p.clientX;e.classList.add('held');sfx.tap();
   e.onpointermove=m=>{tr(e,m.clientX-sx,m.clientY-sy);if(onMove)onMove(m.clientX-lx);lx=m.clientX;
    if(near&&near()){e.onpointermove=e.onpointerup=e.onpointercancel=null;e.classList.remove('held');e._lock=1;onNear()}};
   e.onpointerup=e.onpointercancel=()=>{e.onpointermove=null;e.classList.remove('held');if(!stay)tr(e,0,0,300)};
  };
 };
 const snapTo=(e,x,y,ms=250)=>{const b=box(e);tr(e,e._dx+(x-b.cx),e._dy+(y-b.cy),ms)};
 const fall=(x,y,dy,c,sz,d)=>{const f=document.createElement('i');f.className='hfall';f.style.cssText=`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;background:${c};--dy:${dy}px;animation-delay:${d}ms`;s.appendChild(f);setTimeout(()=>f.remove(),1400+d)};

 /* 1) malzemeler */
 function showIng(){
  const g=ings[i],e=mk('hing slin '+(g.cls||''),g.svg);e.id='cur';tag.textContent=g.l;tag.classList.remove('hide');say(g.t);
  later(()=>{const r=rim();dhint(box(e),{x:r.x,y:r.y-r.h*.1})},700);
  drag(e,{near:()=>{const b=box(e),r=rim();return Math.hypot(b.cx-r.x,b.cy-r.y)<Math.max(r.w*.42,70)},onNear:()=>pour(e,g)});
 }
 function pour(e,g){
  busy=true;const r=rim(),b=box(e);snapTo(e,r.x+r.w*.22,r.y-b.h*.42);
  later(()=>{
   const hi=e.firstChild;
   if(g.egg){hi.innerHTML=svgEggC;sfx.pop();fall(r.x-12,r.y-b.h*.3,b.h*.3+r.h*.28,'#ffc928',26,120)}
   else{hi.classList.add('tilt');sfx.pop();const b2=box(e);for(let k=0;k<g.n;k++)fall(r.x-r.w*.06+rnd(-14,14),b2.cy-b2.h*.1,r.y+r.h*.22-(b2.cy-b2.h*.1),g.c,g.sz*rnd(.6,1.2),180+k*45)}
  },300);
  later(()=>{lvl++;hk.innerHTML=kase(lvl);hk.classList.remove('bnc');void hk.offsetWidth;hk.classList.add('bnc');say(praise());step();e.classList.add('out')},1300);
  later(()=>{e.remove();busy=false;i++;if(i<ings.length)showIng();else{tag.classList.add('hide');mixer()}},1900);
 }
 /* 2) mikser */
 function mixer(){
  const e=mk('hmix slin',svgMixer);say('Mikser geldi! Mikseri tut, kaseye götür. Hamuru karıştıralım.');
  later(()=>{const r=rim();dhint(box(e),{x:r.x,y:r.y-r.h*.2})},900);
  drag(e,{near:()=>{const b=box(e),r=rim();return Math.hypot(b.cx-r.x,b.y+b.h*.85-r.y)<Math.max(r.w*.4,70)},onNear:()=>{
   busy=true;const r=rim(),b=box(e);snapTo(e,r.x,r.y+r.h*.18-b.h*.5);
   later(()=>{e.classList.add('mixing');hk.innerHTML=kase(3,1);for(let k=0;k<12;k++)later(()=>tone(rnd(180,220),.16,'sawtooth',0,.05),k*180)},300);
   later(()=>{e.classList.remove('mixing');hk.innerHTML=kase(4);sfx.ok();say('Hamur oldu! Aferin!');step();tr(e,e._dx+innerWidth,e._dy-80,700)},2700);
   later(()=>{e.remove();hk.classList.add('out');later(roll,600)},3500);
  }});
 }
 /* 3) oklava */
 function roll(){
  hk.remove();
  const dg=document.createElement('div');dg.className='hdgh hpop';dg.id='dgh';dg.innerHTML=`<svg viewBox="0 0 300 132"><ellipse id="sh" cx="150" cy="74" rx="56" ry="38" fill="${D}" stroke="${DS}" stroke-width="3"/><ellipse id="hl" cx="132" cy="58" rx="18" ry="8" fill="#fff" opacity=".45"/></svg>`;s.appendChild(dg);
  const pin=mk('hpin slin',svgPin);busy=false;say('Şimdi oklavayı tut, hamurun üstünde ileri geri yuvarla.');
  later(()=>{const d=box(dg);dhint(box(pin),{x:d.cx,y:d.cy})},900);
  let acc=0,lt=0,doneR=false;const sh=$('#sh'),hl=$('#hl');
  drag(pin,{stay:1,onMove:dx=>{
   if(doneR)return;const p=box(pin),d=box(dg);
   if(Math.abs(p.cy-d.cy)>d.h*.6||p.cx<d.x-p.w*.3||p.cx>d.x+d.w+p.w*.3)return;
   acc+=Math.abs(dx);const k=Math.min(1,acc/(d.w*3.2));
   sh.setAttribute('rx',56+k*86);sh.setAttribute('ry',38+k*8);sh.setAttribute('cy',74+k*4);hl.setAttribute('opacity',.45*(1-k));
   const now=Date.now();if(now-lt>160){lt=now;tone(rnd(140,180),.08,'triangle',0,.08)}
   if(k>=1){doneR=true;pin.onpointermove=pin.onpointerup=null;pin._lock=1;cut(dg,pin)}
  }});
 }
 function cut(dg,pin){
  busy=true;sfx.ok();step();pin.classList.add('out');
  const cs=document.createElement('div');cs.className='hcs';cs.innerHTML=Array.from({length:4},(_,k)=>`<button class="hc hpop" style="animation-delay:${k*.15}s" data-k="${k}" aria-label="Hamur">${svgCircle(0)}</button>`).join('');
  later(()=>{dg.classList.add('out');s.appendChild(cs);sfx.pop();say('Yuvarlak hamurlar hazır! Kaşıkla patatesi hamurların üstüne koy.')},500);
  later(()=>{pin.remove();dg.remove();potato(cs)},1200);
 }
 /* 4) patates */
 function potato(cs){
  const pb=document.createElement('div');pb.className='hmash slin';pb.innerHTML=svgMash;s.appendChild(pb);
  const sp=mk('hspoon',svgSpoon(1));pb.appendChild(sp);busy=false;
  const cells=[...cs.querySelectorAll('.hc')],full=new Set();
  const nextHint=()=>{const c=cells.find(x=>!full.has(x));if(c)later(()=>{if(!busy)dhint(box(sp),box(c))},400)};
  let tgt=null;
  drag(sp,{near:()=>{const b=box(sp),tip={x:b.x+b.w*.25,y:b.cy};tgt=cells.find(c=>{if(full.has(c))return false;const q=box(c);return Math.hypot(q.cx-tip.x,q.cy-tip.y)<q.w*.5||Math.hypot(q.cx-b.cx,q.cy-b.cy)<q.w*.4});return!!tgt},onNear:()=>{
   busy=true;const q=box(tgt),b=box(sp);snapTo(sp,q.cx+b.w*.25,q.cy-b.h*.2,200);const c=tgt;
   later(()=>{sp.firstChild.innerHTML=svgSpoon(0);c.innerHTML=svgCircle(1);c.classList.remove('hpop','bnc');void c.offsetWidth;c.classList.add('bnc');sfx.pop();full.add(c);say(praise())},260);
   later(()=>{tr(sp,0,0,350);later(()=>{sp.firstChild.innerHTML=svgSpoon(1);sp._lock=0;busy=false;
    if(full.size<4)nextHint();else{step();pb.classList.add('out');later(()=>{pb.remove();fold(cells)},500)}},380)},700);
  }});
  nextHint();
 }
 /* 5) üçgen kapat */
 function fold(cells){
  say('Şimdi hamurlara dokun, üçgen gibi kapatalım.');hint(cells[0]);let n=0;
  cells.forEach(c=>c.onclick=()=>{
   if(busy||c.dataset.f)return;c.dataset.f=1;unhint();c.classList.remove('bnc');c.classList.add('fold');sfx.tap();
   later(()=>{c.innerHTML=svgTri;c.classList.remove('fold');c.classList.add('bnc');sfx.pop();n++;
    if(n<4){say(praise());const nx=cells.find(x=>!x.dataset.f);if(nx)hint(nx)}
    else{step();say('Hepsi kapandı! Şimdi Pişir tuşuna bas.');const bt=document.createElement('button');bt.className='hbtn hpop';bt.id='cook';bt.textContent='Pişir';s.appendChild(bt);hint(bt);bt.onclick=()=>{if(busy)return;busy=true;unhint();sfx.ok();cook()}}
   },260);
  });
 }
 /* 6) ocakta pişir */
 function cook(){
  s.classList.add('cooking');
  const P=[[160,268],[195,258],[230,268],[195,280]];
  const bub=Array.from({length:10},(_,k)=>`<circle class="bub b${k%3}" cx="${318+k*17}" cy="${236+(k%3)*10}" r="${3+(k%3)}" fill="#fff" style="animation-delay:${(k*.23).toFixed(2)}s"/>`).join('');
  s.innerHTML=`<svg class="kitchen" id="kit" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
   <rect x="-600" y="488" width="2000" height="900" fill="#f0c9a0"/><rect x="60" y="292" width="680" height="16" rx="6" fill="#e9a283"/><rect x="80" y="308" width="640" height="180" fill="#f4b89c"/><rect x="110" y="330" width="170" height="130" rx="10" fill="#f8c9b0"/><rect x="520" y="330" width="170" height="130" rx="10" fill="#f8c9b0"/><circle cx="265" cy="395" r="6" fill="#c97b5c"/><circle cx="535" cy="395" r="6" fill="#c97b5c"/>
   <rect x="296" y="300" width="208" height="160" rx="10" fill="#e6e9f0"/><rect x="318" y="330" width="164" height="100" rx="8" fill="#3a3f52"/><rect x="330" y="342" width="140" height="10" rx="5" fill="#fff" opacity=".2"/><rect x="290" y="282" width="220" height="14" rx="5" fill="#4a4f63"/>
   <g id="flm">${[350,372,394,416,438].map((x,k)=>`<path class="flk" style="animation-delay:${k*.09}s" d="M${x} 284q6-14 12 0z" fill="${k%2?'#ffb020':'#4aa8ff'}"/>`).join('')}</g>
   <g id="steam" opacity="0">${[350,400,450].map((x,k)=>`<path class="stm" style="animation-delay:${k*.5}s" d="M${x} 170q-14-18 0-36t0-36" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</g>
   <rect x="276" y="200" width="22" height="14" rx="6" fill="#8d99a8"/><rect x="502" y="200" width="22" height="14" rx="6" fill="#8d99a8"/>
   <path d="M296 188h208v84q0 14-14 14H310q-14 0-14-14z" fill="#c9d3dd"/><path d="M312 200v70" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>
   <ellipse cx="400" cy="196" rx="104" ry="14" fill="#7fbff2"/><g id="bubs" opacity=".2">${bub}</g>
   <g id="pq">${[[352,168],[384,162],[416,168],[448,162]].map(([x,y],k)=>`<g class="hq" data-k="${k}" style="transform:translate(${x}px,${y-200}px);opacity:0"><g class="bobw" style="animation-delay:${k*.3}s">${hng(0,0,.9)}</g></g>`).join('')}</g>
   <ellipse cx="400" cy="188" rx="104" ry="12" fill="none" stroke="#a9b6c2" stroke-width="6"/>
   <ellipse cx="195" cy="284" rx="96" ry="18" fill="#fff" stroke="#e3d2f5" stroke-width="4"/><ellipse cx="195" cy="282" rx="68" ry="10" fill="#f6f0ff"/><g id="plt"></g>
   <g transform="translate(610 70)"><rect x="0" y="0" width="34" height="200" rx="17" fill="#fff" stroke="#d6cfe8" stroke-width="4"/><rect id="tf" x="9" y="180" width="16" height="10" rx="8" fill="#ff4d4d"/><circle cx="17" cy="214" r="26" fill="#ff4d4d" stroke="#fff" stroke-width="4"/>${[0,1,2,3,4].map(k=>`<path d="M34 ${30+k*36}h12" stroke="#b9b0d6" stroke-width="4"/>`).join('')}<path d="M30 30h22" stroke="#ff4d4d" stroke-width="5"/><text x="58" y="36" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="#ff4d4d">100</text></g>
  </svg><div class="deg" id="deg">20°</div>`;
  const kit=$('#kit');
  const fit=()=>{kit.setAttribute('viewBox',innerHeight>innerWidth?'110 40 600 470':'0 0 800 500')};fit();
  const hq=[...s.querySelectorAll('.hq')];
  later(()=>hq.forEach((q,k)=>later(()=>{q.style.transition='transform .6s cubic-bezier(.5,0,.8,1),opacity .2s';q.style.opacity=1;q.style.transform=q.style.transform.replace(/,\s*(-?[\d.]+)px\)/,(m,y)=>`,${+y+200}px)`);later(()=>tone(rnd(300,420),.12,'sine',0,.12),600)},k*250)),300);
  later(()=>say('Hıngeller tencerede! Su ısınıyor.'),1600);
  let t=20,ok=false;const deg=$('#deg'),tf=$('#tf'),bubs=$('#bubs'),stm=$('#steam');
  later(()=>{iv=setInterval(()=>{
   t+=t<100?1.1:.15;if(t>109)t=109;const v=Math.round(t);
   deg.textContent=v+'°';deg.classList.toggle('hot',t>=101);
   const h=Math.min(170,(t-20)/80*144+10);tf.setAttribute('y',190-h);tf.setAttribute('height',h);
   bubs.setAttribute('opacity',Math.min(1,.2+Math.max(0,t-40)/60));stm.setAttribute('opacity',Math.max(0,Math.min(1,(t-50)/50)));kit.classList.toggle('boil',t>90);
   if(t>=101&&!ok){ok=true;step();busy=false;say('Su kaynadı! Pişirmeyi bitir tuşuna bas.');const bt=document.createElement('button');bt.className='hbtn hpop';bt.id='fin';bt.textContent='Pişirmeyi bitir';s.appendChild(bt);hint(bt);bt.onclick=()=>{if(busy)return;busy=true;unhint();bt.remove();sfx.ok();plate(hq,P)}}
  },100)},2000);
 }
 /* 7) tabağa koy */
 function plate(hq,P){
  clearInterval(iv);iv=null;$('#flm').style.opacity=0;$('#kit').classList.remove('boil');
  hq.forEach((q,k)=>later(()=>{q.firstChild.classList.remove('bobw');q.firstChild.innerHTML=hng(0,0,.9,1);q.style.transition='transform .8s ease-in-out';q.style.transform=`translate(${P[k][0]}px,${P[k][1]}px)`;tone(500+k*80,.12,'triangle',0,.1)},k*450));
  later(()=>{$('#plt').innerHTML='<g class="hpop"><path d="M170 258q25-16 50 0q-4 10-25 10t-25-10z" fill="#fff"/><path d="M150 272q22 10 44 0t44 2" stroke="#e0452b" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/></g>';sfx.pop();say('Hıngeller tabakta! Afiyet olsun!');step()},2400);
  later(win,5200);
 }
 showIng();
};
