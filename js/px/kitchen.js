/* PixiJS mutfak altyapısı + Pasta, Madımak, Sivas köftesi, Divriği pilavı, Kalburabastı */
const PK=async(s,extra={})=>{
 total=total||9;s.innerHTML='<div class="tag hide" id="tag"></div>';
 if(!await PX.boot(s))return null;
 const P=PX,port=P.portrait,VW=P.VW,VH=P.VH,T=port?980:650,res=P.scale;
 const L=port?{v:{x:290,y:T+90},vw:470,home:{x:790,y:T-150},ctr:{x:500,y:T+170},cells:[[270,T+40],[730,T+40],[270,T+310],[730,T+310]],cw:300}
            :{v:{x:400,y:T+70},vw:480,home:{x:1260,y:T-30},ctr:{x:780,y:T+100},cells:[[200,T+110],[500,T+140],[800,T+110],[1100,T+140]],cw:260};
 const RK='room'+(port?'P':'L');const base={[RK]:[PA.room(VW,VH,T,port),VW],hand:[hand,130],vbB:[PA.vbBack,L.vw],vbF:[PA.vbFront,L.vw],vpB:[PA.vpBack,L.vw],vpF:[PA.vpFront,L.vw],
  mixB:[PA.mixB,230],mixW:[PA.mixW,120],wsp:[`<svg viewBox="0 0 70 220"><defs><linearGradient id="ws" x1="0" x2="1"><stop offset="0" stop-color="#e9b071"/><stop offset="1" stop-color="#c98a4b"/></linearGradient></defs><rect x="28" y="0" width="14" height="140" rx="7" fill="url(#ws)"/><ellipse cx="35" cy="178" rx="27" ry="38" fill="url(#ws)"/><ellipse cx="28" cy="166" rx="7" ry="14" fill="#fff" opacity=".35"/>${PA.face(35,186,.7)}</svg>`,90],
  egg:[PA.egg,170],eggC:[PA.eggC,170],yolk:[PA.yolk,50]};
 const map={};for(const k in base)map[k]=base[k];for(const k in extra)map[k]=extra[k];
 await P.load(map,res);if(!P.app)return null;
 const ext=new PIXI.Graphics().rect(-3000,-3000,VW+6000,T+3000).fill(0xffe2c6).rect(-3000,T-26,VW+6000,VH+3000).fill(0xe8946d);P.layers.bg.addChild(ext);ext.zIndex=-1;
 const room=P.sp(RK,0,0,{ax:0,ay:0,layer:P.layers.bg});room.zIndex=0;
 const K={P,L,port,T,VW,VH,res};
 const tag=K.tag=l=>{const t=$('#tag');if(!t)return;if(l){t.textContent=l;t.classList.remove('hide')}else t.classList.add('hide')};
 const dist=K.dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const hex=c=>typeof c==='number'?c:parseInt(c.replace('#',''),16);
 K.flyIn=async(sp,x,y)=>{sp.x=x+(port?700:800);sp.y=y-120;sp.rotation=.6;await P.arc(sp,x,y,120,650,-.6);P.squash(sp)};
 K.flyOut=async sp=>{if(sp._sh)P.tween(sp._sh,{alpha:0},300);await P.arc(sp,VW+300,sp.y-200,160,700,2.5);if(sp._sh)sp._sh.destroy();sp.destroy()};
 K.wait=P.wait;
 /* --- kap --- */
 let V=null;
 K.vessel=kind=>{
  const c=new PIXI.Container();c.x=L.v.x;c.y=L.v.y;c._bs=1;P.layers.mid.addChild(c);c.zIndex=2;const pot=kind==='pot',k=L.vw/240;
  const back=P.sp(pot?'vpB':'vbB',0,0,{w:L.vw,layer:c});const cont=new PIXI.Container();c.addChild(cont);const front=P.sp(pot?'vpF':'vbF',0,0,{w:L.vw,layer:c});
  const m=new PIXI.Graphics();const tx=(x,y)=>[(x-120)*k,(y-100)*k];
  if(pot)m.ellipse(0,(66-100)*k,100*k,24*k).fill(0xffffff);else{m.moveTo(...tx(16,62)).quadraticCurveTo(...tx(16,178),...tx(120,178)).quadraticCurveTo(...tx(224,178),...tx(224,62)).closePath().fill(0xffffff)}
  c.addChild(m);cont.mask=m;
  V={c,cont,pot,k,lv:0,tx};P.shadow(c,L.vw*.8,L.vw*.36);K.V=V;return c};
 K.rim=()=>({x:V.c.x,y:V.c.y+((V.pot?66:62)-100)*V.k});
 const drawDots=(g,dots,area)=>{(dots||[]).forEach(([col,sh,n,r])=>{for(let i=0;i<n;i++){const x=area.x0+Math.random()*(area.x1-area.x0),y=area.y0+Math.random()*(area.y1-area.y0);const[X,Y]=V.tx(x,y),R=r*V.k*1.5;
   if(sh==='cube')g.roundRect(X-R,Y-R,R*2,R*2,R*.4).fill(hex(col));else if(sh==='leaf')g.ellipse(X,Y,R*1.7,R*.8).fill(hex(col));else if(sh==='grain')g.ellipse(X,Y,R*1.1,R*.5).fill(hex(col));else g.circle(X,Y,R).fill(hex(col))}})};
 K.layer=(sp,anim=true)=>{const g=new PIXI.Graphics();
  if(V.pot){if(sp.fill){g.ellipse(0,(66-100)*V.k,100*V.k,24*V.k).fill({color:hex(sp.fill),alpha:sp.alpha??1})}drawDots(g,sp.dots,{x0:36,x1:204,y0:52,y1:82})}
  else{if(sp.fill){V.lv++;const y=176-V.lv*24,pts=[];for(let x=0;x<=240;x+=10)pts.push(...V.tx(x,y+Math.sin(x/18+V.lv)*4));pts.push(...V.tx(240,210),...V.tx(0,210));g.poly(pts).fill({color:hex(sp.fill),alpha:sp.alpha??1})}const y=176-V.lv*24;drawDots(g,sp.dots,{x0:44,x1:196,y0:y-4,y1:y+22})}
  V.cont.addChild(g);if(anim){g.alpha=0;g.y=14;P.tween(g,{alpha:1,y:0},450,'outCubic')}return g};
 K.reset=async(...sps)=>{const old=V.cont.children.slice();V.lv=0;const gs=sps.map(s2=>K.layer(s2,false));gs.forEach(g=>g.alpha=0);await Promise.all(gs.map(g=>P.tween(g,{alpha:1},600)));old.forEach(o=>o.destroy())};
 K.vout=async()=>{await P.tween(V.c,{alpha:0,x:V.c.x-300},500);V.c._sh&&V.c._sh.destroy();V.c.destroy()};
 const stream=(sp,lx,ly,color,ms,size,shape='circle')=>{let t=0;const floor=V.c.y+(V.pot?-20:L.vw*.12);const f=dt=>{t+=dt;if(sp.destroyed||t>ms){P.ticks.delete(f);return}const g=P.world.toLocal(sp.toGlobal(new PIXI.Point(lx,ly)));P.emit(g.x,g.y,{n:2,shape,color,size,speed:2,angle:Math.PI/2,spread:.6,gravity:.5,life:700,floor,jx:16})};P.ticks.add(f)};
 /* --- malzeme ekle --- */
 K.add=async o=>{
  if(!P.app)return;const it=P.sp(o.k,0,0,{w:o.w||180});P.shadow(it,(o.w||180)*.7,it.height*.5+8);it._sh.alpha=0;
  await K.flyIn(it,L.home.x,L.home.y);it._sh.x=it.x;it._sh.alpha=1;P.idle(it);tag(o.l);say(o.t);busy=false;
  P.hintDrag({x:it.x,y:it.y},K.rim(),900);
  await new Promise(ok=>P.drag(it,{near:sp=>dist(sp,K.rim())<L.vw*.36,onNear:ok}));
  busy=true;P.unhint();it._noidle=true;P.tween(it._sh,{alpha:0},200);
  const r=K.rim();await P.tween(it,{x:r.x+L.vw*.24,y:r.y-it.height*.45,rotation:0},260);
  const cols=[].concat(o.c||0xffffff).map(hex);
  if(o.egg){P.swap(it,'eggC');sfx.pop();for(let j=0;j<(o.egg||1);j++){const y=P.sp('yolk',r.x+10-j*30,it.y,{w:50});await P.tween(y,{y:V.c.y-L.vw*.02},420,'inCubic');P.emit(y.x,y.y,{n:8,color:0xffd23f,size:10,speed:4,spread:2});y.destroy()}}
  else if(o.lump){await P.tween(it,{rotation:-1.3},300,'outBack');sfx.pop();const b=new PIXI.Graphics().circle(0,0,o.lump).fill(cols[0]);b.x=r.x+10;b.y=it.y;P.layers.fx.addChild(b);await P.tween(b,{y:V.c.y-10,'scale.x':1.3,'scale.y':.7},450,'inCubic');P.emit(b.x,b.y,{n:8,color:cols,size:12,speed:4,spread:2});b.destroy()}
  else{await P.tween(it,{rotation:-1.5},320,'outBack');sfx.pop();stream(it,-it.texture.width*.42,-it.texture.height*.3,cols,900,o.sz||12,o.shape);await P.wait(950)}
  K.layer(o.lay||{});P.squash(V.c,.1);P.burst(V.c.x,V.c.y-L.vw*.2);say(praise());step();
  await K.flyOut(it);
 };
 /* --- karıştır --- */
 K.stir=async o=>{
  tag();let tool;const mx=o.tool==='mixer';
  if(mx){tool=new PIXI.Container();var wb=P.sp('mixW',0,62,{w:120,layer:tool});P.sp('mixB',0,-30,{w:230,layer:tool});tool._bs=1;P.layers.mid.addChild(tool)}
  else tool=P.sp('wsp',0,0,{w:90});
  tool.zIndex=5;await K.flyIn(tool,L.home.x,L.home.y-40);say(o.t);busy=false;
  P.hintDrag({x:tool.x,y:tool.y},{x:K.rim().x,y:K.rim().y-100},900);
  await new Promise(ok=>P.drag(tool,{near:sp=>dist({x:sp.x,y:sp.y+(mx?110:90)},K.rim())<L.vw*.34,onNear:ok}));
  busy=true;P.unhint();tool._lockRot=true;const r=K.rim();await P.tween(tool,{x:r.x,y:r.y-(mx?60:50),rotation:0},250);
  let t=0;const spin=P.on(dt=>{t+=dt;if(mx){wb.scale.x=wb._bs*(.5+.5*Math.abs(Math.sin(t*.06)));tool.x=r.x+Math.sin(t*.09)*6}else{tool.x=r.x+Math.cos(t*.008)*L.vw*.2;tool.y=r.y-50+Math.sin(t*.008)*L.vw*.05;tool.rotation=Math.cos(t*.008)*.25}
   V.cont.x=Math.sin(t*.02)*4;V.c.rotation=Math.sin(t*.07)*.02;if(Math.random()<.25)P.emit(r.x+(Math.random()-.5)*L.vw*.5,r.y+10,{n:1,color:o.splash||[0xfff1d2,0xffe0a0],size:10,speed:5,spread:1.4,gravity:.35,life:600})});
  for(let k=0;k<12;k++)later(()=>mx?tone(rnd(180,220),.16,'sawtooth',0,.04):tone(rnd(260,340),.08,'triangle',0,.07),k*180);
  await P.wait(1400);if(o.to)await o.to();await P.wait(500);spin();V.cont.x=0;V.c.rotation=0;
  sfx.ok();say(o.done||praise());P.burst(V.c.x,V.c.y-60,20);step();P.squash(V.c);await K.flyOut(tool);
 };
 /* --- dokunarak yoğur / karıştır --- */
 K.knead=async o=>{tag();say(o.t);busy=false;const c=V.c;c.hitArea=new PIXI.Rectangle(-L.vw/2,-L.vw*.45,L.vw,L.vw*.85);c.eventMode='static';c.cursor='pointer';
  await new Promise(ok=>{let n=0;P.hintTap({x:c.x+30,y:c.y+20});c.on('pointertap',async()=>{if(busy||n>=o.n)return;n++;P.unhint();P.squash(c,.15);sfx.tap();tone(rnd(200,260),.1,'triangle',0,.08);P.emit(c.x,c.y-40,{n:6,color:o.splash||0xf0a89c,size:12,speed:5,spread:1.6});
   if(n<o.n){say(['Bir!','İki!','Üç!'][n-1]);P.hintTap({x:c.x+30,y:c.y+20});return}busy=true;ok()})});
  c.eventMode='passive';if(o.to)await o.to();sfx.ok();say(o.done);P.burst(c.x,c.y-60,16);step();await P.wait(1600)};
 /* --- doğrama --- */
 K.chop=async o=>{
  const bd=P.sp('board',L.ctr.x,L.ctr.y,{w:port?820:680});bd.zIndex=3;const fd=P.sp(o.stages[0],L.ctr.x,L.ctr.y-(port?40:30),{w:port?640:540});fd.zIndex=4;
  const kn=P.sp('knife',L.ctr.x+(port?250:220),L.ctr.y-(port?200:180),{w:120});kn.zIndex=6;
  await Promise.all([P.popIn(bd),P.popIn(fd,600,100),P.popIn(kn,600,200)]);say(o.t);busy=false;
  await new Promise(ok=>{let n=0;const hit=new PIXI.Graphics().rect(-bd.width/2,-bd.height,bd.width,bd.height*1.6).fill({color:0,alpha:.001});hit.x=bd.x;hit.y=bd.y;hit.zIndex=7;P.layers.mid.addChild(hit);
   P.hintTap({x:bd.x,y:bd.y-20});
   P.tap(hit,async()=>{if(n>=3||kn._b)return;kn._b=1;n++;P.unhint();const x0=kn.x,y0=kn.y,tx=L.ctr.x+(port?180:150)-n*(port?110:90);
    await P.tween(kn,{x:tx,y:L.ctr.y-60,rotation:-.2},140,'inCubic');sfx.tap();tone(rnd(500,700),.05,'square',0,.06);P.swap(fd,o.stages[n]);P.squash(fd,.08);P.emit(tx-40,L.ctr.y-30,{n:10,color:[0x4f9a3a,0x6cc04a],size:12,speed:6,spread:2});
    await P.tween(kn,{x:x0,y:y0,rotation:0},260,'outBack');kn._b=0;if(n<3){say(['Bir!','İki!'][n-1]);P.hintTap({x:bd.x,y:bd.y-20})}else{hit.destroy();ok()}})});
  busy=true;step();say(o.done);await P.wait(1200);await Promise.all([K.flyOut(kn),P.tween(bd,{alpha:0,y:bd.y+200},500),P.tween(fd,{alpha:0,y:fd.y+200},500)]);bd.destroy();fd.destroy();
 };
 /* --- dokunulan parçalar --- */
 K.cells=async(key,from)=>{const cs=L.cells.map(([x,y],k)=>{const c=P.sp(key,from?from.x:x,from?from.y:y,{w:L.cw});c.zIndex=6;return c});
  await Promise.all(cs.map((c,k)=>P.wait(k*130).then(()=>{sfx.pop();if(from)return P.arc(c,L.cells[k][0],L.cells[k][1],160,600,0).then(()=>P.squash(c));return P.popIn(c,600)})));return cs};
 K.tapCells=async(cells,o)=>{say(o.t);busy=false;cells.forEach(c=>c._f=0);
  await new Promise(ok=>{let n=0;const nx=()=>{const c=cells.find(c=>!c._f);if(c)P.hintTap({x:c.x+20,y:c.y+10})};nx();
   const off=P.tapAny(cells,async c=>{if(c._f)return;c._f=1;P.unhint();sfx.tap();const b=c._bs;
    if(o.press){await P.tween(c,{'scale.y':b*.55,'scale.x':b*1.2},160,'inCubic');P.swap(c,o.after);c.scale.set(c._bs*1.2,c._bs*.55);await P.tween(c,{'scale.x':c._bs,'scale.y':c._bs},500,'outElastic')}
    else{await P.tween(c,{'scale.y':b*.1,rotation:.3},180,'inCubic');P.swap(c,o.after);c.rotation=0;c.scale.set(c._bs,c._bs*.1);await P.tween(c,{'scale.y':c._bs},500,'outElastic')}
    sfx.pop();P.burst(c.x,c.y,8);n++;if(n<cells.length){say(praise());nx()}else{off();ok()}})});
  step();if(o.done)say(o.done);await P.wait(1300)};
 K.btn=txt=>new Promise(ok=>{const bt=document.createElement('button');bt.className='hbtn hpop';bt.textContent=txt;s.appendChild(bt);hint(bt);bt.onclick=()=>{unhint();bt.remove();sfx.ok();ok()}});
 /* --- uzaktaki ocak / fırın / mangal --- */
 K.clear=async()=>{await P.tween(P.world,{alpha:0},350);[P.layers.mid,P.layers.top,P.layers.fx].forEach(l=>l.removeChildren().forEach(c=>c.destroy()));P.layers.bg.children.filter(c=>c!==room&&c!==ext).forEach(c=>c.destroy())};
 K.zoomOut=async(fx2,fy2)=>{P.fit();const fs=P.world.scale.x,x0=P.world.x,y0=P.world.y,z=1.7,sw=P.app.screen.width,sh=P.app.screen.height;P.world.scale.set(fs*z);P.world.x=sw/2-fx2*fs*z;P.world.y=sh/2-fy2*fs*z;P.world.alpha=1;await P.tween(P.world,{'scale.x':fs,'scale.y':fs,x:x0,y:y0},1400,'inOutSine')};
 K.cook=async o=>{
  busy=true;tag();await K.clear();
  await P.load({stove:[PA.stove,port?700:720],potB:[PA.potB,port?340:360],potF:[PA.potF,port?370:390],flame:[PA.flame,40],oven:[PA.oven,port?380:340],grill:[PA.grill,port?760:640]},res);
  const SX=port?500:780,SY=port?1180:780;let focusY,fl=[],items=[],TH;
  const deg=document.createElement('div');deg.className='deg';deg.id='deg';deg.textContent='20°';
  if(o.kind==='pot'){
   const stove=P.sp('stove',SX,SY-(port?130:120),{w:port?700:720,ay:0});const potY=stove.y-(port?60:58);focusY=potY;
   fl=[-60,-30,0,30,60].map(dx=>{const f=P.sp('flame',SX+dx,stove.y+40,{w:40,ay:1});f.zIndex=1;return f});
   const pB=P.sp('potB',SX,potY-(port?150:158),{w:port?340:360});pB.zIndex=10;
   const sur=new PIXI.Graphics().ellipse(0,0,(port?340:360)*.42,(port?340:360)*.085).fill(hex(o.color));sur.x=SX;sur.y=pB.y+6;sur.zIndex=11;P.layers.mid.addChild(sur);
   const dg=new PIXI.Graphics();(o.dots||[]).forEach(([c,sh,n,r])=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,rr=Math.sqrt(Math.random());const x=Math.cos(a)*rr*(port?130:140),y=Math.sin(a)*rr*24;if(sh==='cube')dg.roundRect(x-r,y-r,r*2,r*2,2).fill(hex(c));else if(sh==='leaf')dg.ellipse(x,y,r*1.8,r*.9).fill(hex(c));else if(sh==='grain')dg.ellipse(x,y,r*1.2,r*.5).fill(hex(c));else dg.circle(x,y,r).fill(hex(c))}});dg.x=SX;dg.y=sur.y;dg.zIndex=12;P.layers.mid.addChild(dg);
   P.on(()=>{if(!dg.destroyed)dg.y=sur.y+Math.sin(P.t*.004)*2});
   const pF=P.sp('potF',SX,potY-(port?60:64),{w:port?370:390});pF.zIndex=30;o._surf={x:SX,y:sur.y};
   TH={x:port?870:1240,y:port?700:280,h:port?280:330};
  }else if(o.kind==='oven'){
   const ov=P.sp('oven',SX,SY-(port?40:60),{w:port?380:340});focusY=ov.y;const k=(port?380:340)/300;
   const wy=ov.y+(-210+200)*k,glow=new PIXI.Graphics().roundRect(-120*k,-110*k,240*k,220*k,22*k).fill(0xff9a3c);glow.x=SX;glow.y=wy;glow.alpha=0;glow.zIndex=2;P.layers.mid.addChild(glow);o._glow=glow;
   items=(o.items||[]).map((key,i)=>{const sp=P.sp(key,SX+(i-(o.items.length-1)/2)*58*k,wy+40*k,{w:56*k});sp.zIndex=3;return sp});
   TH={x:port?870:1240,y:port?700:280,h:port?280:330};
  }else{
   const gr=P.sp('grill',SX,SY-(port?40:60),{w:port?760:640});focusY=gr.y;const k=(port?760:640)/520;
   items=(o.items||[]).map((key,i)=>{const sp=P.sp(key,SX+(i-(o.items.length-1)/2)*124*k,gr.y-(150-30)*k-14,{w:98*k});sp.zIndex=5;return sp});
  }
  P.on(()=>fl.forEach((f,k)=>{if(!f.destroyed&&!f._off)f.scale.y=f._bs*(.8+.3*Math.sin(P.t*.03+k*2))}));
  let th=null;const drawTh=v=>{if(!th)return;const tgt=o.target||100;th.clear();th.roundRect(TH.x-22,TH.y,44,TH.h,22).fill(0xffffff).stroke({width:5,color:0xd6cfe8});const h=Math.max(10,Math.min(TH.h-30,(v-20)/(tgt-20)*(TH.h-70)+10));th.roundRect(TH.x-10,TH.y+TH.h-20-h,20,h+10,10).fill(0xff4d4d);th.circle(TH.x,TH.y+TH.h+16,34).fill(0xff4d4d).stroke({width:5,color:0xffffff});th.rect(TH.x+24,TH.y+47,30,6).fill(0xff4d4d)};
  if(TH){th=new PIXI.Graphics();th.zIndex=40;P.layers.mid.addChild(th);drawTh(20)}
  await K.zoomOut(SX,focusY);
  if(TH)s.appendChild(deg);
  if(o.drop)await o.drop(o);
  if(o.t1)say(o.t1);
  if(o.kind==='grill'){
   let p=0;await new Promise(ok=>{const tk=P.on(dt=>{p=Math.min(1,p+dt/3500);items.forEach(it=>{if(!it._f)it.tint=lerpc(0xffffff,0xd99a7a,p)});if(Math.random()<.2)P.emit(SX+(Math.random()-.5)*400,focusY-160,{n:1,shape:'soft',color:0xdddddd,size:70,speed:1.4,angle:-Math.PI/2,spread:.5,gravity:-.01,life:1600,alpha:.45,grow:1.5});if(p>=1){tk();ok()}})});
   const smoke=P.on(()=>{if(Math.random()<.15)P.emit(SX+(Math.random()-.5)*400,focusY-160,{n:1,shape:'soft',color:0xdddddd,size:70,speed:1.4,angle:-Math.PI/2,spread:.5,gravity:-.01,life:1600,alpha:.45,grow:1.5})});
   say(o.tflip);busy=false;
   await new Promise(ok=>{let n=0;const nx=()=>{const c=items.find(c=>!c._f);if(c)P.hintTap({x:c.x,y:c.y})};nx();const off=P.tapAny(items,async it=>{if(it._f)return;it._f=1;P.unhint();sfx.pop();const b=it._bs;await P.tween(it,{'scale.y':-b,y:it.y-40},260,'outCubic');P.swap(it,o.cooked);it.tint=0xffffff;it.scale.set(it._bs,-it._bs);await P.tween(it,{'scale.y':it._bs,y:it.y+40},300,'outBounce');P.emit(it.x,it.y,{n:6,color:0xffb020,size:10,speed:4});n++;if(n<items.length)nx();else{off();ok()}})});
   smoke();
  }else{
   const tgt=o.target||100;let temp=20;
   await new Promise(ok=>{const tk=P.on(dt=>{temp+=temp<tgt?dt*(tgt-20)/7000:dt*.0015;if(temp>tgt+9)temp=tgt+9;drawTh(temp);deg.textContent=Math.round(temp)+'°';deg.classList.toggle('hot',temp>=tgt+1);
    const heat=Math.max(0,(temp-20)/(tgt-20));o.tick&&o.tick(heat,items);
    if(o.kind==='pot'){if(Math.random()<Math.max(0,heat-.3))P.emit(SX+(Math.random()-.5)*260,o._surf.y,{n:1,color:0xffffff,size:10,speed:1.5,angle:-Math.PI/2,spread:.3,gravity:-.04,life:700,alpha:.9});if(Math.random()<heat*.25)P.emit(SX+(Math.random()-.5)*200,o._surf.y-50,{n:1,shape:'soft',color:0xffffff,size:70,speed:1.2,angle:-Math.PI/2,spread:.4,gravity:-.01,life:1800,alpha:.5,grow:1.5})}
    else if(o._glow){o._glow.alpha=.15+heat*.45;items.forEach(it=>it.tint=lerpc(0xffffff,o.done||0xffb347,heat))}
    if(temp>=tgt+1){tk();ok()}})});
  }
  step();busy=false;say(o.t2);await K.btn('Pişirmeyi bitir');busy=true;fl.forEach(f=>{f._off=1;P.tween(f,{'scale.y':0,alpha:0},400)});deg.remove();
  return{SX,focusY,items};
 };
 /* --- servis tabağı --- */
 K.plate=async(w)=>{await P.load({plate:[PA.plate,w||(port?640:600)]},res);const x=port?500:780,y=port?1300:820;const pl=P.sp('plate',x,y+400,{w:w||(port?640:600)});pl.zIndex=50;await P.tween(pl,{y},600,'outBack');return pl};
 K.serveScene=async()=>{await K.clear();P.world.alpha=0;P.fit();await P.tween(P.world,{alpha:1},300)};
 K.end=async t=>{step();say(t);P.confetti();sfx.win();await P.wait(3200);if(P.app)$('#win').classList.remove('hide')};
 return K;
};
const lerpc=(a,b,p)=>{const ar=a>>16,ag=a>>8&255,ab=a&255,br=b>>16,bg=b>>8&255,bb=b&255;return(Math.round(ar+(br-ar)*p)<<16)|(Math.round(ag+(bg-ag)*p)<<8)|Math.round(ab+(bb-ab)*p)};

/* ===== Pasta Yapalım ===== */
G.cake=async s=>{
 total=9;const K=await PK(s,{milk:[PA.milk,170],flour:[PA.bag('#ffd23f'),180],sugar:[PA.bag('#ff8fb5'),180],pan:[PA.kalb(0,'#fff3d8','#e5bf86'),60],straw:[PA.straw,50],candle:[PA.candle,40],flame:[PA.flame,40]});if(!K)return;const P=K.P;
 K.vessel('bowl');
 await K.add({k:'milk',w:170,l:'1 bardak süt',t:'Sütü dökelim! Bir bardak süt.',c:[0xffffff,0xeef6ff],sz:14,lay:{fill:'#ffffff'}});
 await K.add({k:'egg',w:150,l:'2 yumurta',t:'İki yumurta ekleyelim!',egg:2,lay:{dots:[['#ffc928','dot',2,9]]}});
 await K.add({k:'flour',w:180,l:'Un',t:'Şimdi un ekleyelim!',c:[0xffffff,0xfff6e4],sz:14,lay:{fill:'#fffaf0'}});
 await K.add({k:'sugar',w:180,l:'Şeker',t:'Biraz da şeker!',c:[0xffffff,0xffe0ef],sz:8,shape:'rect',lay:{dots:[['#ffffff','cube',14,3]]}});
 await K.knead({n:3,t:'Şimdi karıştır! Kaseye dokun.',splash:[0xfff0cc,0xffe0a0],to:()=>K.reset({fill:'#ffe7b0'},{fill:'#ffdf9a'},{fill:'#ffd98a'}),done:praise()});
 const FL=[{n:'Çikolata',a:'Çikolatalı',c:'#8a5233'},{n:'Çilek',a:'Çilekli',c:'#ff8fb5'},{n:'Limon',a:'Limonlu',c:'#ffe066'}];
 const o=document.createElement('div');o.className='opts';o.innerHTML=FL.map((f,k)=>`<button class="opt" data-k="${k}"><i style="background:${f.c}"></i>${f.n}</button>`).join('');s.appendChild(o);busy=false;
 say('Hangi pastayı yapalım? Çikolata mı, çilek mi, limon mu?');
 const fl=await new Promise(ok=>o.onclick=e=>{const b=e.target.closest('.opt');if(!b)return;ok(FL[+b.dataset.k])});
 o.remove();sfx.ok();step();K.reset({fill:fl.c},{fill:fl.c},{fill:fl.c});say(fl.a+' pasta! Fırına veriyoruz.');await P.wait(2200);
 const CK='cake'+fl.n;await P.load({[CK]:[PA.cake(fl.c),port()?420:380]},K.res);
 await K.cook({kind:'oven',target:180,items:['pan','pan','pan'],done:hexn(fl.c),t2:'Yemek pişti! Pişirmeyi bitir tuşuna bas.'});
 await K.serveScene();const pl=await K.plate();const ck=P.sp(CK,pl.x,pl.y-(K.port?150:140),{w:K.port?420:380});ck.zIndex=60;await P.popIn(ck,700);P.idle(ck,.015);
 say('Pastayı süsleyelim! Pastaya dokun.');busy=false;
 await new Promise(ok=>{let n=0;P.hintTap({x:ck.x+20,y:ck.y});P.tap(ck,()=>{if(n>=4)return;n++;P.unhint();sfx.pop();P.squash(ck,.06);
  for(let j=0;j<3;j++){const st=P.sp('straw',ck.x+rnd(-.35,.35)*ck.width,ck.y-ck.height*rnd(.05,.3),{w:50});st.zIndex=61;P.popIn(st,500,j*80)}
  P.emit(ck.x,ck.y-ck.height*.3,{n:16,shape:'rect',color:[0xff4d8d,0xffd23f,0x5ab0e8,0x6cc04a,0xb07cff],size:14,speed:6,spread:2.4,gravity:.3,life:900});
  if(n<4){say(['Bir!','İki!','Üç!'][n-1]);P.hintTap({x:ck.x+20,y:ck.y})}else ok()})});
 step();const cd=P.sp('candle',ck.x,ck.y-ck.height*.5-30,{w:40});cd.zIndex=62;await P.popIn(cd);const fm=P.sp('flame',cd.x,cd.y-44,{w:36,ay:1});fm.zIndex=63;P.on(()=>{if(!fm.destroyed)fm.scale.y=fm._bs*(.85+.2*Math.sin(P.t*.04))});
 say('Çok güzel oldu! Şimdi mumu üfle! Ateşe dokun.');busy=false;
 await new Promise(ok=>{P.hintTap({x:fm.x+10,y:fm.y-20});const hit=new PIXI.Graphics().circle(0,0,90).fill({color:0,alpha:.001});hit.x=fm.x;hit.y=fm.y-30;hit.zIndex=70;P.layers.mid.addChild(hit);P.tap(hit,()=>{P.unhint();hit.destroy();ok()})});
 sfx.tap();await P.tween(fm,{'scale.y':0,alpha:0},250);P.emit(cd.x,cd.y-60,{n:10,shape:'soft',color:0xcccccc,size:50,speed:1.5,angle:-Math.PI/2,spread:.5,gravity:-.02,life:1400,alpha:.6,grow:1});
 await K.end('Aferin sana! Harika oldu!');
};
const hexn=c=>parseInt(c.replace('#',''),16);
const port=()=>PX.portrait;

/* ===== Madımak ===== */
G.madimak=async s=>{
 total=9;const K=await PK(s,{board:[PA.board,680],knife:[PA.knife,120],h0:[PA.herb(0),540],h1:[PA.herb(1),540],h2:[PA.herb(2),540],h3:[PA.herb(3),540],
  oil:[PA.bottle,120],onion:[PA.sbowl('#f6f0ff','#d9c8f0','cube'),210],mad:[PA.sbowl('#4f9a3a','#6cc04a','leaf'),210],bul:[PA.glass('#d9a75a','#b8863a'),160],su:[PA.jug('#7fc8ff'),190],dish:[PA.dish('#5d7f36','#8cc04a','leaf'),420],yog:[PA.yog,140]});if(!K)return;const P=K.P;
 await K.chop({stages:['h0','h1','h2','h3'],t:'Hadi madımak yemeği yapalım! Önce madımak otlarını doğrayalım. Tahtaya dokun.',done:'Madımaklar doğrandı!'});
 K.vessel('pot');
 await K.add({k:'oil',w:120,l:'2 kaşık yağ',t:'Tencereye biraz yağ koyalım. Şişeyi tut, tencereye götür.',c:0xf2c94c,sz:10,lay:{fill:'#d9b34a'}});
 await K.add({k:'onion',w:210,l:'1 soğan',t:'Şimdi doğranmış soğanı ekle.',c:[0xf6f0ff,0xe6d8f6],sz:14,shape:'rect',lay:{dots:[['#f6f0ff','cube',18,3]]}});
 await K.add({k:'mad',w:210,l:'1 kase madımak',t:'Şimdi doğradığımız madımakları ekle.',c:[0x4f9a3a,0x6cc04a],sz:14,lay:{fill:'#4f8a34',dots:[['#6cc04a','leaf',20,3]]}});
 await K.add({k:'bul',w:160,l:'1 bardak bulgur',t:'Biraz da bulgur ekleyelim.',c:[0xd9a75a,0xb8863a],sz:8,lay:{dots:[['#d9a75a','grain',34,3]]}});
 await K.add({k:'su',w:190,l:'2 bardak su',t:'Şimdi su ekleyelim.',c:[0x7fc8ff,0xbfe6ff],sz:12,lay:{fill:'#7fc8ff',alpha:.45}});
 await K.stir({t:'Kaşığı tut, tencereye götür. Karıştıralım!',done:'Karıştırdık!',splash:[0x5d7f36,0x8cc04a],to:()=>K.reset({fill:'#5d7f36',dots:[['#8cc04a','leaf',18,3],['#d9a75a','grain',22,2.5],['#f6f0ff','cube',6,2.5]]})});
 await K.cook({kind:'pot',color:'#5d7f36',dots:[['#8cc04a','leaf',16,6],['#d9a75a','grain',16,5]],t1:'Tencere ocakta! Yemek pişiyor.',t2:'Yemek pişti! Pişirmeyi bitir tuşuna bas.'});
 await K.serveScene();const pl=await K.plate();const d=P.sp('dish',pl.x,pl.y-20,{w:420});d.zIndex=60;await P.popIn(d,700);
 const y=P.sp('yog',pl.x,pl.y-500,{w:140});y.zIndex=61;await P.tween(y,{y:pl.y-60},450,'inCubic');P.squash(y,.3);sfx.pop();
 await drizzle(P,pl.x,pl.y-40,300);
 await K.end('Madımak yemeği hazır! Üstüne yoğurt koyduk. Afiyet olsun!');
};
const drizzle=async(P,x,y,w)=>{const dr=new PIXI.Graphics();dr.zIndex=80;P.layers.mid.addChild(dr);const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([x-w/2+u*w,y+Math.sin(u*Math.PI*3)*16])}
 for(let i=1;i<=40;i++){if(dr.destroyed)return;dr.clear();dr.moveTo(...pts[0]);for(let j=1;j<=i;j++)dr.lineTo(...pts[j]);dr.stroke({width:10,color:0xe0452b,cap:'round',join:'round',alpha:.9});await P.wait(16)}};

/* ===== Sivas köftesi ===== */
G.kofte=async s=>{
 total=6;const K=await PK(s,{kiyma:[PA.sbowl('#d9776b','#b8574d','dot'),210],salt:[PA.salt,260],kball:[PA.kball,200],kpatty:[PA.kpatty,220],kcook:[PA.kcook,220],pide:[PA.pide,460],tom:[PA.tomato,80],pep:[PA.pepper,150]});if(!K)return;const P=K.P;
 K.vessel('bowl');
 await K.add({k:'kiyma',w:210,l:'1 kase kıyma',t:'Hadi Sivas köftesi yapalım! Önce kıymayı kaseye koy.',lump:50,c:0xd9776b,lay:{fill:'#d9776b',dots:[['#f0a89c','dot',14,2.5],['#b8574d','dot',10,2]]}});
 await K.add({k:'salt',w:260,l:'1 kaşık tuz',t:'Şimdi bir kaşık tuz ekle.',c:[0xffffff,0xe6edf3],sz:8,shape:'rect',lay:{dots:[['#ffffff','cube',12,2]]}});
 await K.knead({n:4,t:'Şimdi kıymayı yoğur! Kaseye dokun.',done:'Çok güzel yoğurduk!',to:()=>K.reset({fill:'#cf6e62'},{dots:[['#e89488','dot',18,2.5]]})});
 const from=K.rim();await K.vout();
 const cells=await K.cells('kball',from);
 await K.tapCells(cells,{press:1,after:'kpatty',t:'Köfteleri şekillendirelim! Köftelere dokun.',done:'Köfteler hazır!'});
 await K.cook({kind:'grill',items:['kpatty','kpatty','kpatty','kpatty'],cooked:'kcook',t1:'Köfteler mangalda! Cızır cızır pişiyor.',tflip:'Köfteleri çevir! Köftelere dokun.',t2:'Köfteler pişti! Pişirmeyi bitir tuşuna bas.'});
 await K.serveScene();const pl=await K.plate();const pd=P.sp('pide',pl.x,pl.y-30,{w:460});pd.zIndex=60;await P.popIn(pd,600);
 for(let k=0;k<4;k++){const kf=P.sp('kcook',pl.x,pl.y-600,{w:130});kf.zIndex=61;kf.rotation=(k%2?.08:-.08);await P.arc(kf,pl.x-150+k*100,pl.y-50-(k%2)*10,100,420,Math.PI*2);P.squash(kf,.2);tone(500+k*80,.1,'triangle',0,.1)}
 for(const[k,x,y]of[['tom',-250,10],['tom',-200,40],['pep',240,10],['pep',250,40]]){const t=P.sp(k,pl.x+x,pl.y+y,{w:k==='tom'?80:150});t.zIndex=62;await P.popIn(t,500)}
 await K.end('Sivas köftesi hazır! Yanında domates ve biber var. Afiyet olsun!');
};

/* ===== Divriği pilavı ===== */
G.pilav=async s=>{
 total=11;const K=await PK(s,{oil:[PA.bottle,120],onion:[PA.sbowl('#f6f0ff','#d9c8f0','cube'),210],et:[PA.sbowl('#9c5a3c','#7a3f26','cube'),210],nohut:[PA.sbowl('#e8c77a','#d9b05a','dot'),210],uzum:[PA.sbowl('#5b2b4a','#7a3d63','grain'),210],badem:[PA.sbowl('#f5e6c8','#e0c89a','grain'),210],pirinc:[PA.glass('#fffaf0','#efe3cc'),160],su:[PA.jug('#7fc8ff'),190],dome:[PA.dome,360],vpF2:[PA.vpFront,300]});if(!K)return;const P=K.P;
 K.vessel('pot');
 await K.add({k:'oil',w:120,l:'2 kaşık yağ',t:'Hadi Divriği pilavı yapalım! Önce tencereye yağ koy.',c:0xf2c94c,sz:10,lay:{fill:'#d9b34a'}});
 await K.add({k:'onion',w:210,l:'1 soğan',t:'Şimdi doğranmış soğanı ekle.',c:[0xf6f0ff,0xe6d8f6],sz:14,shape:'rect',lay:{dots:[['#f6f0ff','cube',18,3]]}});
 await K.add({k:'et',w:210,l:'1 kase et',t:'Şimdi haşlanmış eti ekle.',c:[0x9c5a3c,0x7a3f26],sz:18,shape:'rect',lay:{dots:[['#9c5a3c','cube',14,4]]}});
 await K.add({k:'nohut',w:210,l:'1 kase nohut',t:'Nohutları ekle.',c:0xe8c77a,sz:16,lay:{dots:[['#e8c77a','dot',16,3.5]]}});
 await K.add({k:'uzum',w:210,l:'1 avuç kuru üzüm',t:'Kuru üzümleri ekle.',c:0x5b2b4a,sz:12,lay:{dots:[['#5b2b4a','grain',14,3]]}});
 await K.add({k:'badem',w:210,l:'1 avuç badem',t:'Bademleri de ekle.',c:0xf5e6c8,sz:14,lay:{dots:[['#f5e6c8','grain',12,4]]}});
 await K.stir({t:'Kaşığı tut, tencereye götür. Karıştıralım!',done:'Karıştırdık!',splash:[0x9c5a3c,0xe8c77a]});
 await K.add({k:'pirinc',w:160,l:'2 bardak pirinç',t:'Şimdi pirinci üstüne yay.',c:[0xffffff,0xefe3cc],sz:8,lay:{fill:'#fffaf0',dots:[['#efe3cc','grain',34,2.5]]}});
 await K.add({k:'su',w:190,l:'3 bardak su',t:'Şimdi su ekleyelim.',c:[0x7fc8ff,0xbfe6ff],sz:12,lay:{fill:'#7fc8ff',alpha:.45}});
 await K.cook({kind:'pot',color:'#fff3d6',dots:[['#efe3cc','grain',40,5]],t1:'Pilav ocakta! Pişiyor.',t2:'Yemek pişti! Pişirmeyi bitir tuşuna bas.'});
 await K.serveScene();const pl=await K.plate();
 const dm=P.sp('dome',pl.x,pl.y-110,{w:360});dm.zIndex=60;dm.alpha=0;
 const pot=P.sp('vpF2',pl.x,pl.y-380,{w:300});pot.zIndex=70;await P.popIn(pot,600);P.idle(pot,.015);
 say('Tencereye dokun, pilavı tabağa ters çevirelim!');busy=false;
 await new Promise(ok=>{P.hintTap({x:pot.x+20,y:pot.y});P.tap(pot,()=>{P.unhint();pot.eventMode='passive';ok()})});
 pot._noidle=1;sfx.tap();await P.tween(pot,{rotation:Math.PI,y:pl.y-140},700,'inOutSine');P.squash(pot,.12);dm.alpha=1;sfx.pop();await P.wait(500);
 await P.tween(pot,{y:pl.y-700,alpha:0},700,'inCubic');P.squash(dm,.1);P.burst(dm.x,dm.y-60,20);
 await K.end('Divriği pilavı hazır! Afiyet olsun!');
};

/* ===== Kalburabastı ===== */
G.kalbur=async s=>{
 total=10;const K=await PK(s,{un:[PA.glass('#fffaf0'),160],yogt:[PA.tub,190],oil:[PA.bottle,120],dball:[PA.dball,200],k0:[PA.kalb(0),220],k1:[PA.kalb(1),220],k2:[PA.kalb(2,'#ffd27a','#d98a2a','#b87a2a'),150],ks:[PA.kalb(2,'#e0a040','#b8701a','#8a5414'),150],kp:[PA.kalb(2),60],ser:[PA.jug('#f2b84b'),190]});if(!K)return;const P=K.P;
 K.vessel('bowl');
 await K.add({k:'un',w:160,l:'2 bardak un',t:'Hadi kalburabastı yapalım! Önce unu kaseye dök.',c:[0xffffff,0xfff6e4],sz:14,lay:{fill:'#fffaf0'}});
 await K.add({k:'yogt',w:190,l:'2 kaşık yoğurt',t:'Şimdi yoğurt ekle.',lump:36,c:0xffffff,lay:{dots:[['#ffffff','dot',3,9]]}});
 await K.add({k:'egg',w:150,l:'1 yumurta',t:'Şimdi bir yumurta ekle.',egg:1,lay:{dots:[['#ffc928','dot',1,9]]}});
 await K.add({k:'oil',w:120,l:'1 bardak yağ',t:'Biraz da yağ ekleyelim.',c:0xf2c94c,sz:10,lay:{dots:[['#f2c94c','dot',8,4]]}});
 await K.stir({tool:'mixer',t:'Mikser geldi! Mikseri tut, kaseye götür. Hamuru karıştıralım.',done:'Hamur oldu! Aferin!',to:()=>K.reset({fill:'#f3dcae'},{fill:'#f3dcae'},{fill:'#f3dcae'})});
 const from=K.rim();await K.vout();
 const cells=await K.cells('dball',from);
 await K.tapCells(cells,{press:1,after:'k0',t:'Hamur toplarını kalburda bastıralım! Toplara dokun.'});
 await K.tapCells(cells,{after:'k1',t:'Şimdi içine ceviz koyalım. Hamurlara dokun.',done:'Hepsi hazır! Fırına verelim.'});
 await K.cook({kind:'oven',target:180,items:['kp','kp','kp','kp'],done:0xffb347,t1:'Kalburabastılar fırında! Fırın ısınıyor.',t2:'Kalburabastılar pişti! Pişirmeyi bitir tuşuna bas.'});
 await K.serveScene();const pl=await K.plate();const pcs=[[-130,-40],[0,-60],[130,-40],[0,-10]].map(([dx,dy],k)=>{const p=P.sp('k2',pl.x+dx,pl.y+dy,{w:150});p.zIndex=60+k;return p});
 await Promise.all(pcs.map((p,k)=>P.popIn(p,600,k*120)));
 const j=P.sp('ser',0,0,{w:190});j.zIndex=90;P.shadow(j,130,j.height*.5);await K.flyIn(j,K.L.home.x,K.port?K.T-200:K.T-80);P.idle(j);say('Şimdi şerbeti dök! Şerbeti tut, tatlıların üstüne götür.');busy=false;
 P.hintDrag({x:j.x,y:j.y},{x:pl.x,y:pl.y-140},900);
 await new Promise(ok=>P.drag(j,{near:sp=>K.dist(sp,{x:pl.x,y:pl.y-140})<180,onNear:ok}));
 busy=true;P.unhint();j._noidle=1;await P.tween(j,{x:pl.x+120,y:pl.y-200,rotation:0},250);await P.tween(j,{rotation:-1.4},320,'outBack');
 let t=0;await new Promise(ok=>{const f=P.on(dt=>{t+=dt;const g=P.world.toLocal(j.toGlobal(new PIXI.Point(-j.texture.width*.42,-j.texture.height*.3)));P.emit(g.x-(t/1200)*200,g.y,{n:2,color:[0xf2b84b,0xffd27a],size:12,speed:2,angle:Math.PI/2,spread:.5,gravity:.5,life:600,floor:pl.y-30});if(t>1300){f();ok()}})});
 pcs.forEach(p=>{P.swap(p,'ks');P.squash(p,.08)});say(praise());step();await K.flyOut(j);
 say('Üstüne fıstık serpelim! Tatlılara dokun.');busy=false;
 await new Promise(ok=>{P.hintTap({x:pl.x+20,y:pl.y-40});const hit=new PIXI.Graphics().ellipse(0,0,300,140).fill({color:0,alpha:.001});hit.x=pl.x;hit.y=pl.y-40;hit.zIndex=95;P.layers.mid.addChild(hit);P.tap(hit,()=>{P.unhint();hit.destroy();ok()})});
 sfx.pop();P.emit(pl.x,pl.y-260,{n:50,color:[0x7fbf3a,0x5a9a2a],size:9,speed:4,angle:Math.PI/2,spread:1.2,gravity:.35,life:1600,floor:pl.y-40,fade:false,jx:300});
 await P.wait(900);await K.end('Kalburabastı hazır! Afiyet olsun!');
};
