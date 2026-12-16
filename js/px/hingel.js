/* Hıngel Yapalım — PixiJS sürümü */
G.hingel=async s=>{
 total=9;s.innerHTML='<div class="tag hide" id="tag"></div>';
 if(!await PX.boot(s))return;
 const P=PX,port=P.portrait,VW=P.VW,VH=P.VH,T=port?980:650;
 const L=port?{bowl:{x:290,y:T+90},bw:470,home:{x:790,y:T-150},ctr:{x:500,y:T+170},mash:{x:780,y:T+430},cells:[[260,T+60],[740,T+60],[260,T+330],[740,T+330]]}
            :{bowl:{x:400,y:T+70},bw:480,home:{x:1260,y:T-30},ctr:{x:760,y:T+100},mash:{x:1390,y:T+170},cells:[[180,T+110],[480,T+140],[780,T+110],[1080,T+140]]};
 const res=P.scale;
 const RK='room'+(port?'P':'L');await P.load({[RK]:[PA.room(VW,VH,T,port),VW],hand:[hand,130],b0:[PA.bowl(0),L.bw],b1:[PA.bowl(1),L.bw],b2:[PA.bowl(2),L.bw],b3:[PA.bowl(3),L.bw],b4:[PA.bowl(4),L.bw],bm:[PA.bowl('mix'),L.bw],
  cup:[PA.cup,190],salt:[PA.salt,270],egg:[PA.egg,170],eggC:[PA.eggC,170],mixB:[PA.mixB,230],mixW:[PA.mixW,120],pin:[PA.pin,520],ball:[PA.ball,300],sheet:[PA.sheet,port?820:760],
  c0:[PA.circ(0),port?300:260],c1:[PA.circ(1),port?300:260],t0:[PA.tri(0),port?280:240],t1:[PA.tri(1),130],mash:[PA.mash,port?300:280],sp1:[PA.spoon(1),port?300:280],sp0:[PA.spoon(0),port?300:280],blob:[PA.blob,90],yolk:[PA.yolk,50]},res);
 if(!P.app)return;
 const ext=new PIXI.Graphics().rect(-3000,-3000,VW+6000,T+3000).fill(0xffe2c6).rect(-3000,T-26,VW+6000,VH+3000).fill(0xe8946d);P.layers.bg.addChild(ext);ext.zIndex=-1;
 const room=P.sp(RK,0,0,{ax:0,ay:0,layer:P.layers.bg});room.zIndex=0;
 const tag=l=>{const t=$('#tag');if(l){t.textContent=l;t.classList.remove('hide')}else t.classList.add('hide')};
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 /* kase */
 let bowl=P.sp('b0',L.bowl.x,L.bowl.y,{w:L.bw});P.shadow(bowl,L.bw*.8,L.bw*.38);P.idle(bowl,.012,.002);
 const rim=()=>({x:bowl.x,y:bowl.y-L.bw*.25});
 const setBowl=async k=>{const n=P.sp(k,bowl.x,bowl.y,{w:L.bw});n.alpha=0;n._sh=bowl._sh;await P.tween(n,{alpha:1},250);bowl.destroy();bowl=n;P.idle(bowl,.012,.002)};
 const flyIn=async(sp,x,y)=>{sp.x=x+(port?700:800);sp.y=y-120;sp.rotation=.6;await P.arc(sp,x,y,120,650,-.6);P.squash(sp)};
 const flyOut=async sp=>{if(sp._sh)P.tween(sp._sh,{alpha:0},300);await P.arc(sp,VW+300,sp.y-200,160,700,2.5);if(sp._sh)sp._sh.destroy();sp.destroy()};
 const stream=(sp,lx,ly,color,ms,size,shape='circle')=>{let t=0;const r=rim(),floor=bowl.y+L.bw*.12;const f=dt=>{t+=dt;if(sp.destroyed||t>ms){P.ticks.delete(f);return}const g=P.world.toLocal(sp.toGlobal(new PIXI.Point(lx,ly)));P.emit(g.x,g.y,{n:2,shape,color,size,speed:2,angle:Math.PI/2,spread:.6,gravity:.5,life:700,floor,jx:16})};P.ticks.add(f)};
 /* 1) malzemeler */
 const ings=[
  {k:'cup',w:190,l:'1 bardak un',t:'Hadi hıngel yapalım! Önce bir bardak un. Bardağı tut, kaseye götür.',c:[0xffffff,0xfff6e4],b:'b1',sz:14},
  {k:'salt',w:270,l:'1 kaşık tuz',t:'Şimdi bir kaşık tuz. Kaşığı tut, kaseye götür.',c:[0xffffff,0xe6edf3],b:'b2',sz:8,shape:'rect'},
  {k:'egg',w:170,l:'1 yumurta',t:'Şimdi bir yumurta. Yumurtayı tut, kaseye götür.',b:'b3',egg:1}];
 for(const g of ings){
  if(!P.app)return;
  const it=P.sp(g.k,0,0,{w:g.w});P.shadow(it,g.w*.7,it.height*.5+8);it._sh.alpha=0;
  await flyIn(it,L.home.x,L.home.y);it._sh.x=it.x;it._sh.alpha=1;P.idle(it);tag(g.l);say(g.t);busy=false;
  P.hintDrag({x:it.x,y:it.y},rim(),900);
  await new Promise(ok=>P.drag(it,{near:sp=>dist(sp,rim())<L.bw*.36,onNear:ok}));
  busy=true;P.unhint();it._noidle=true;P.tween(it._sh,{alpha:0},200);
  const r=rim();await P.tween(it,{x:r.x+L.bw*.24,y:r.y-it.height*.45,rotation:0},260,'outCubic');
  if(g.egg){P.swap(it,'eggC');sfx.pop();const y=P.sp('yolk',r.x+10,it.y,{w:50});await P.tween(y,{y:bowl.y-L.bw*.02},420,'inCubic');P.emit(y.x,y.y,{n:8,color:0xffd23f,size:10,speed:4,spread:2,angle:-Math.PI/2});y.destroy()}
  else{await P.tween(it,{rotation:-1.5},320,'outBack');sfx.pop();stream(it,-it.texture.width*.42,-it.texture.height*.3,g.c,900,g.sz,g.shape);await P.wait(950)}
  await setBowl(g.b);P.squash(bowl,.12);P.burst(bowl.x,bowl.y-L.bw*.2);say(praise());step();
  await flyOut(it);
 }
 tag();
 /* 2) mikser */
 {const m=new PIXI.Container();const w=P.sp('mixW',0,62,{w:120,layer:m}),b=P.sp('mixB',0,-30,{w:230,layer:m});m._bs=1;P.layers.mid.addChild(m);m.zIndex=5;
  await flyIn(m,L.home.x,L.home.y-40);say('Mikser geldi! Mikseri tut, kaseye götür. Hamuru karıştıralım.');busy=false;
  P.hintDrag({x:m.x,y:m.y},{x:rim().x,y:rim().y-120},900);
  await new Promise(ok=>P.drag(m,{near:sp=>dist({x:sp.x,y:sp.y+110},rim())<L.bw*.34,onNear:ok}));
  busy=true;P.unhint();const r=rim();await P.tween(m,{x:r.x,y:r.y-60,rotation:0},250);
  let t=0;const spin=P.on(dt=>{t+=dt;w.scale.x=w._bs*(.5+.5*Math.abs(Math.sin(t*.06)));m.x=r.x+Math.sin(t*.09)*6;bowl.rotation=Math.sin(t*.07)*.03;if(Math.random()<.3)P.emit(r.x+(Math.random()-.5)*L.bw*.5,r.y+10,{n:1,color:[0xfff1d2,0xffe0a0],size:10,speed:5,spread:1.4,gravity:.35,life:600})});
  for(let k=0;k<12;k++)later(()=>tone(rnd(180,220),.16,'sawtooth',0,.04),k*180);
  await setBowl('bm');await P.wait(1200);await setBowl('b4');await P.wait(600);spin();bowl.rotation=0;
  sfx.ok();say('Hamur oldu! Aferin!');P.burst(bowl.x,bowl.y-60,20);step();P.squash(bowl);await flyOut(m);}
 /* 3) oklava: hamur kaseden zıplar, oklava hamura götürülür */
 const ball=P.sp('ball',rim().x,rim().y,{w:300});ball.zIndex=4;
 await P.arc(ball,L.ctr.x,L.ctr.y,260,800,0);P.squash(ball,.25);sfx.pop();
 await P.tween(bowl,{alpha:0,x:bowl.x-300},500);bowl._sh.destroy();bowl.destroy();
 const pin=P.sp('pin',0,0,{w:520});pin.zIndex=8;await flyIn(pin,port?L.ctr.x:L.ctr.x+520,port?L.ctr.y+330:L.ctr.y-240);P.idle(pin,.015);
 say('Şimdi oklavayı tut, hamurun üstüne götür.');busy=false;P.hintDrag({x:pin.x,y:pin.y},{x:ball.x,y:ball.y},900);
 await new Promise(ok=>P.drag(pin,{near:sp=>dist(sp,ball)<150,onNear:ok}));
 busy=true;P.unhint();pin._noidle=true;pin._lockRot=true;await P.tween(pin,{x:ball.x,y:ball.y-20,rotation:0},250);
 const sh=P.sp('sheet',ball.x,ball.y+10,{w:port?820:760});sh.zIndex=3;const sb=sh._bs;sh.scale.set(sb*.35,sb*.9);sh.alpha=0;
 P.tween(ball,{alpha:0,'scale.y':ball._bs*.4},400);P.tween(sh,{alpha:1},300);
 for(let k=0;k<4;k++){const dx=(port?260:240)*(1-k*.12);await P.tween(pin,{x:ball.x+dx},330,'inOutSine');P.emit(pin.x,pin.y+40,{n:6,color:0xffffff,size:10,speed:2,gravity:-.02,life:700,alpha:.7});tone(rnd(140,180),.1,'triangle',0,.08);
  P.tween(sh,{'scale.x':sb*(.35+.65*(k+1)/4),'scale.y':sb*(.9-.1*(k+1)/4*1)},330);await P.tween(pin,{x:ball.x-dx},330,'inOutSine');P.emit(pin.x,pin.y+40,{n:6,color:0xffffff,size:10,speed:2,gravity:-.02,life:700,alpha:.7})}
 await P.tween(pin,{x:ball.x},250);ball.destroy();sfx.ok();step();flyOut(pin);
 /* kesilen yuvarlaklar */
 const cells=L.cells.map(([x,y],k)=>{const c=P.sp('c0',sh.x+(x-sh.x)*.2,sh.y,{w:port?300:260});c.zIndex=6;c.alpha=0;return c});
 await P.wait(300);P.tween(sh,{alpha:0},400);
 await Promise.all(cells.map((c,k)=>P.wait(k*120).then(()=>{c.alpha=1;sfx.pop();return P.arc(c,L.cells[k][0],L.cells[k][1],140,600,0).then(()=>P.squash(c))})));
 sh.destroy();say('Yuvarlak hamurlar hazır! Kaşıkla patatesi hamurların üstüne koy.');
 /* 4) patates */
 const pb=P.sp('mash',0,0,{w:port?300:280});pb.zIndex=7;await flyIn(pb,L.mash.x,L.mash.y);P.idle(pb,.012);
 const full=new Set();
 while(full.size<4){
  if(!P.app)return;
  const sp=P.sp('sp1',pb.x-20,pb.y-(port?110:100),{w:port?300:280});sp.zIndex=9;P.popIn(sp,400);busy=false;
  const tgt=cells.find(c=>!full.has(c));P.hintDrag({x:sp.x,y:sp.y},{x:tgt.x+60,y:tgt.y-10},full.size?300:900);
  let hit=null;await new Promise(ok=>P.drag(sp,{near:s2=>{const tip={x:s2.x-s2.width*.3,y:s2.y};hit=cells.find(c=>!full.has(c)&&dist(c,tip)<c.width*.42);return!!hit},onNear:ok}));
  busy=true;P.unhint();await P.tween(sp,{x:hit.x+sp.width*.3,y:hit.y-60,rotation:-.5},200);P.swap(sp,'sp0');
  const bl=P.sp('blob',hit.x,hit.y-50,{w:90});bl.zIndex=10;await P.tween(bl,{y:hit.y-4},260,'inCubic');bl.destroy();
  P.swap(hit,'c1');P.squash(hit);sfx.pop();P.emit(hit.x,hit.y,{n:8,color:0xffd45a,size:10,speed:4,spread:2});full.add(hit);say(praise());
  await P.tween(sp,{alpha:0,y:sp.y-60},300);sp.destroy();
 }
 step();P.tween(pb,{alpha:0,y:pb.y+80},400).then(()=>pb.destroy());
 /* 5) üçgen kapat */
 say('Şimdi hamurlara dokun, üçgen gibi kapatalım.');busy=false;
 await new Promise(ok=>{let n=0;const nx=()=>{const c=cells.find(c=>!c._f);if(c)P.hintTap({x:c.x+20,y:c.y+10})};nx();
  const off=P.tapAny(cells,async c=>{if(c._f)return;c._f=1;P.unhint();sfx.tap();const b=c._bs;await P.tween(c,{'scale.y':b*.1,rotation:.3},180,'inCubic');P.swap(c,'t0');c.rotation=0;c.scale.set(c._bs,c._bs*.1);await P.tween(c,{'scale.y':c._bs},500,'outElastic');sfx.pop();P.burst(c.x,c.y,8);n++;if(n<4){say(praise());nx()}else{off();ok()}})});
 step();say('Hepsi kapandı! Şimdi Pişir tuşuna bas.');
 await new Promise(ok=>{const bt=document.createElement('button');bt.className='hbtn hpop';bt.textContent='Pişir';s.appendChild(bt);hint(bt);bt.onclick=()=>{unhint();bt.remove();sfx.ok();ok()}});
 /* 6) uzaktaki ocakta pişir */
 busy=true;await P.tween(P.world,{alpha:0},350);
 [P.layers.mid,P.layers.top,P.layers.fx].forEach(l=>l.removeChildren().forEach(c=>c.destroy()));P.layers.bg.children.filter(c=>c!==room&&c!==ext).forEach(c=>c.destroy());
 await P.load({stove:[PA.stove,port?700:720],potB:[PA.potB,port?340:360],potF:[PA.potF,port?370:390],flame:[PA.flame,40],plate:[PA.plate,port?600:540],yog:[PA.yog,120],drop:[PA.drop,24]},res);
 const SX=port?500:780,SY=port?1180:780;
 const stove=P.sp('stove',SX,SY,{w:port?700:720,ay:0});stove.y=SY-(port?130:120);
 const potY=stove.y-(port?60:58);
 const fl=[-60,-30,0,30,60].map((dx,k)=>{const f=P.sp('flame',SX+dx,stove.y+40,{w:40,ay:1});f.zIndex=1;return f});
 P.on(dt=>fl.forEach((f,k)=>{if(!f.destroyed&&!f._off)f.scale.y=f._bs*(.8+.3*Math.sin(P.t*.03+k*2))}));
 const pB=P.sp('potB',SX,potY-(port?150:158),{w:port?340:360});pB.zIndex=10;
 const pF=P.sp('potF',SX,potY-(port?60:64),{w:port?370:390});pF.zIndex=30;
 const TH={x:port?870:1240,y:port?700:280,h:port?280:330};
 const th=new PIXI.Graphics();P.layers.mid.addChild(th);th.zIndex=40;
 const drawTh=v=>{th.clear();th.roundRect(TH.x-22,TH.y,44,TH.h,22).fill(0xffffff).stroke({width:5,color:0xd6cfe8});const h=Math.max(10,Math.min(TH.h-30,(v-20)/80*(TH.h-70)+10));th.roundRect(TH.x-10,TH.y+TH.h-20-h,20,h+10,10).fill(0xff4d4d);th.circle(TH.x,TH.y+TH.h+16,34).fill(0xff4d4d).stroke({width:5,color:0xffffff});const my=TH.y+TH.h-20-(TH.h-70)-10;th.rect(TH.x+24,my-3,30,6).fill(0xff4d4d)};
 drawTh(20);
 /* yakından başlayıp uzaklaş */
 P.fit();const fs=P.world.scale.x,fx=P.world.x,fy=P.world.y,z=1.7,sw=P.app.screen.width,shh=P.app.screen.height;
 P.world.scale.set(fs*z);P.world.x=sw/2-SX*fs*z;P.world.y=shh/2-potY*fs*z;P.world.alpha=1;
 await P.tween(P.world,{'scale.x':fs,'scale.y':fs,x:fx,y:fy},1400,'inOutSine');
 const deg=document.createElement('div');deg.className='deg';deg.id='deg';deg.textContent='20°';s.appendChild(deg);
 /* hıngeller tencereye */
 const hs=[];for(let k=0;k<4;k++){const h=P.sp('t1',SX-90+k*60,potY-520,{w:130});h.zIndex=20;hs.push(h);await P.wait(220);P.tween(h,{y:potY-(port?150:160),rotation:(k-1.5)*.3},500,'inCubic').then(()=>{tone(rnd(300,420),.12,'sine',0,.12);P.emit(h.x,potY-(port?150:160),{n:10,shape:'circle',color:[0x8fd6ff,0xffffff],size:12,speed:6,spread:1.4,gravity:.4,life:700})})}
 await P.wait(700);say('Hıngeller tencerede! Su ısınıyor.');
 const bob=P.on(()=>hs.forEach((h,k)=>{if(!h._fly)h.y=potY-(port?150:160)+Math.sin(P.t*.004+k)*5}));
 let temp=20;await new Promise(ok=>{let fired=false;const tk=P.on(dt=>{
  temp+=temp<100?dt*.011:dt*.0015;if(temp>109)temp=109;drawTh(temp);deg.textContent=Math.round(temp)+'°';deg.classList.toggle('hot',temp>=101);
  const heat=Math.max(0,(temp-40)/60);if(Math.random()<heat*.6)P.emit(SX+(Math.random()-.5)*280,potY-(port?150:160),{n:1,color:0xffffff,size:10,speed:1.5,angle:-Math.PI/2,spread:.3,gravity:-.04,life:700,alpha:.9});
  if(Math.random()<heat*.25)P.emit(SX+(Math.random()-.5)*200,potY-200,{n:1,shape:'soft',color:0xffffff,size:70,speed:1.2,angle:-Math.PI/2,spread:.4,gravity:-.01,life:1800,alpha:.5,grow:1.5});
  if(temp>=101&&!fired){fired=true;tk();ok()}})});
 const keep=P.on(()=>{if(Math.random()<.4)P.emit(SX+(Math.random()-.5)*280,potY-(port?150:160),{n:1,color:0xffffff,size:10,speed:2,angle:-Math.PI/2,spread:.3,gravity:-.04,life:700,alpha:.9})});
 step();busy=false;say('Su kaynadı! Pişirmeyi bitir tuşuna bas.');
 await new Promise(ok=>{const bt=document.createElement('button');bt.className='hbtn hpop';bt.textContent='Pişirmeyi bitir';s.appendChild(bt);hint(bt);bt.onclick=()=>{unhint();bt.remove();sfx.ok();ok()}});
 /* 7) tabağa koy */
 busy=true;keep();fl.forEach(f=>{f._off=1;P.tween(f,{'scale.y':0,alpha:0},400)});
 const PLx=port?500:360,PLy=port?1400:860;const pl=P.sp('plate',PLx,PLy+300,{w:port?600:540});pl.zIndex=50;await P.tween(pl,{y:PLy},600,'outBack');
 const spots=[[-100,-8],[0,-22],[100,-8],[0,18]];
 for(let k=0;k<4;k++){const h=hs[k];h._fly=1;h.zIndex=60;P.layers.mid.sortDirty=true;const g=P.world.toLocal(h.getGlobalPosition());h.x=g.x;h.y=g.y;tone(500+k*80,.12,'triangle',0,.1);
  await P.arc(h,PLx+spots[k][0],PLy+spots[k][1],220,650,Math.PI*2+(k-1.5)*.2);P.squash(h,.2);P.emit(h.x,h.y,{n:6,shape:'star',size:16,speed:5})}
 bob();const yo=P.sp('yog',PLx,PLy-400,{w:120});yo.zIndex=70;await P.tween(yo,{y:PLy-34},450,'inCubic');P.squash(yo,.3);sfx.pop();
 const dr=new PIXI.Graphics();dr.zIndex=80;P.layers.mid.addChild(dr);const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([PLx-130+u*260,PLy-10+Math.sin(u*Math.PI*3)*14])}
 for(let i=1;i<=40;i++){dr.clear();dr.moveTo(...pts[0]);for(let j=1;j<=i;j++)dr.lineTo(...pts[j]);dr.stroke({width:9,color:0xe0452b,cap:'round',join:'round',alpha:.9});await P.wait(16)}
 step();say('Hıngeller tabakta! Afiyet olsun!');P.confetti();sfx.win();await P.wait(3000);if(P.app){$('#win').classList.remove('hide')}
};
