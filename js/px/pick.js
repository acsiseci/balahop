/* PixiJS seçme oyunları: Hayvanlar, Renkli Sepetler, Şekil Avı, Büyük-Küçük, Gölge, Sayı Treni, Balon */
PA.meadow=(W,H,o={})=>{const g=o.g||H*.72,sky1=o.s1||'#8fd8ff',sky2=o.s2||'#e6f7ff',h1=o.h1||'#8fd16a',h2=o.h2||'#6cc04a';
 const cl=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><ellipse cx="0" cy="0" rx="70" ry="30"/><ellipse cx="-34" cy="8" rx="40" ry="24"/><ellipse cx="30" cy="-14" rx="44" ry="34"/><ellipse cx="44" cy="10" rx="40" ry="22"/></g>`;
 let fl='';for(let i=0;i<26;i++){const x=(i*137)%W,y=g+40+((i*71)%(H-g-60));const c=['#ff8fb5','#ffd23f','#ffffff','#b07cff'][i%4];fl+=`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-9" rx="6" ry="9" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#ffb020"/></g>`}
 return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/></linearGradient><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h1}"/><stop offset="1" stop-color="${h2}"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sk)"/>${o.nosun?'':`<g transform="translate(${W*.86} ${H*.16})"><circle r="90" fill="#ffe066" opacity=".35"/><circle r="64" fill="#ffd23f"/>${PA.face(0,8,1.8)}</g>`}${cl(W*.18,H*.16,1)}${cl(W*.55,H*.1,.7)}
 <path d="M0 ${g-30}q${W*.25}-90 ${W*.5}-20t${W*.5}-40V${H}H0z" fill="#b6e38f"/><path d="M0 ${g}q${W*.3}-60 ${W*.6}0t${W*.4}-10V${H}H0z" fill="url(#hl)"/>${o.rail?'':fl}${o.extra||''}</svg>`};
const cutefy=svg=>svg.replace(/<\/svg>$/,`${PA.face(50,58,.75)}</svg>`);

const PG=async(s,o={})=>{
 s.innerHTML='';if(!await PX.boot(s))return null;
 const P=PX,port=P.portrait,VW=P.VW,VH=P.VH,res=P.scale;
 const BK='bg_'+(o.bg||'m')+(port?'P':'L');
 const map={[BK]:[PA.meadow(VW,VH,o.bgo||{}),VW],hand:[hand,130]};Object.assign(map,o.tex||{});
 await P.load(map,res);if(!P.app)return null;
 P.sp(BK,0,0,{ax:0,ay:0,layer:P.layers.bg});
 const ext=new PIXI.Graphics().rect(-3000,-3000,VW+6000,VH*.6+3000).fill(hexs((o.bgo||{}).s1||'#8fd8ff')).rect(-3000,VH*.6,VW+6000,VH*.4+3000).fill(hexs((o.bgo||{}).h2||'#6cc04a'));P.layers.bg.addChildAt(ext,0);
 const g={P,port,VW,VH,res};
 /* kart: beyaz yuvarlak zemin + çizim */
 g.card=(key,x,y,w,o2={})=>{const c=new PIXI.Container();c.x=x;c.y=y;c._bs=1;P.layers.mid.addChild(c);
  if(!o2.bare){const bg=new PIXI.Graphics();bg.roundRect(-w/2,-w/2+10,w,w,w*.18).fill({color:o2.shade||0x000000,alpha:.12});bg.roundRect(-w/2,-w/2,w,w,w*.18).fill(o2.bgc??0xffffff);c.addChild(bg);c._bg=bg}
  const sp=P.sp(key,0,0,{w:w*(o2.k||.78),layer:c});c._sp=sp;return c};
 g.grid=(n,cols,y0,y1,x0=0,x1=VW)=>{const rows=Math.ceil(n/cols),cw=(x1-x0)/cols,rh=(y1-y0)/rows,w=Math.min(cw,rh)*.82;return{w,pos:Array.from({length:n},(_,i)=>({x:x0+cw*(i%cols+.5),y:y0+rh*(Math.floor(i/cols)+.5)}))}};
 g.wiggle=async c=>{sfx.no();const r0=c.rotation;for(let i=0;i<3;i++){await P.tween(c,{rotation:r0+.18},60);await P.tween(c,{rotation:r0-.18},60)}await P.tween(c,{rotation:r0},120,'outBack')};
 g.cheer=async c=>{sfx.ok();P.burst(c.x,c.y,18);const y=c.y;await P.tween(c,{y:y-60,'scale.x':1.12,'scale.y':1.12},220,'outCubic');await P.tween(c,{y,'scale.x':1,'scale.y':1},500,'outBounce')};
 g.popAll=cs=>Promise.all(cs.map((c,i)=>P.popIn(c,600,i*90)));
 g.outAll=cs=>Promise.all(cs.map((c,i)=>P.wait(i*50).then(()=>P.tween(c,{'scale.x':0,'scale.y':0,alpha:0},250,'inCubic')).then(()=>c.destroy())));
 g.idleAll=cs=>cs.forEach(c=>P.idle(c,.02,.0025));
 g.end=async()=>{P.confetti();win()};
 /* dokunma: bir listeden seç */
 g.choose=(list,right)=>new Promise(ok=>{P.ans=right?{x:right.x,y:right.y}:null;let h=null;if(right)P.wait(7000).then(()=>{if(!h&&!right.destroyed&&P.ans)P.hintTap({x:right.x+10,y:right.y+10})});const off=P.tapAny(list,c=>{h=1;P.ans=null;P.unhint();ok({c,off})},1)});
 return g;
};
const hexs=c=>parseInt(c.replace('#',''),16);

/* ===== Hayvanları Bul ===== */
G.ani=async s=>{
 total=6;const tex={};AN.forEach((a,i)=>tex['an'+i]=[a.svg,260]);
 const g=await PG(s,{tex,bgo:{}});if(!g)return;const P=g.P;
 const L=g.grid(6,g.port?2:3,g.port?330:250,g.port?1500:960);
 const order=shuf(AN),cs=shuf(AN.map((a,i)=>i)).map((i,k)=>{const c=g.card('an'+i,L.pos[k].x,L.pos[k].y,L.w);c._a=AN[i];return c});
 await g.popAll(cs);g.idleAll(cs);
 while(done<total){const a=order[done];busy=false;say(`${a.n} nerede? ${a.s}`);
  for(;;){const{c,off}=await g.choose(cs,cs.find(x=>x._a===a));off();busy=true;
   if(c._a===a){say(`Evet! ${a.n}! ${a.s}`);step();await g.cheer(c);await P.wait(1300);break}
   say(`Bu ${low(c._a.n)}. ${c._a.s}`);await g.wiggle(c);busy=false}}
 g.end();
};

/* ===== Şekil Avı ===== */
G.shp=async s=>{
 total=5;const cols=['#ff4d6d','#ffd23f','#3d6bff','#6cc04a','#ff8c1a','#8e44d9'];const tex={};SH.forEach((x,i)=>cols.forEach((c,j)=>tex[`sh${i}_${j}`]=[cutefy(shape(x,c)),240]));
 const g=await PG(s,{tex,bgo:{s1:'#9fd8ff',s2:'#eaf6ff'}});if(!g)return;const P=g.P;
 const L=g.grid(6,g.port?2:3,g.port?330:250,g.port?1500:960);const order=shuf(SH);
 while(done<total){const t=order[done],others=SH.filter(x=>x!==t),items=shuf([t,...shuf(others),pick(others)]),cc=shuf(cols.map((_,j)=>j));
  const cs=items.map((x,k)=>{const c=g.card(`sh${SH.indexOf(x)}_${cc[k]}`,L.pos[k].x,L.pos[k].y,L.w);c._x=x;return c});await g.popAll(cs);g.idleAll(cs);
  busy=false;say(`${t.a} bul!`);
  for(;;){const{c,off}=await g.choose(cs,cs.find(x=>x._x===t));off();busy=true;
   if(c._x===t){say(`Evet! Bu bir ${low(t.n)}!`);step();await g.cheer(c);await P.wait(1000);break}
   say(`Bu bir ${low(c._x.n)}. ${t.a} bul!`);await g.wiggle(c);busy=false}
  await g.outAll(cs)}
 g.end();
};

/* ===== Büyük mü Küçük mü ===== */
G.size=async s=>{
 total=6;const all=[...AN,...FR.map(f=>({...f,svg:cutefy(f.svg)}))],tex={};all.forEach((x,i)=>tex['sz'+i]=[x.svg,420]);
 const g=await PG(s,{tex,bgo:{s1:'#ffd9a8',s2:'#fff1dc',h1:'#f4b36a',h2:'#e8955a'}});if(!g)return;const P=g.P;
 const asks=shuf(['b','k','b','k','b','k']),items=shuf(all.map((_,i)=>i));
 while(done<total){const i=items[done],q=asks[done],bl=Math.random()<.5,gy=g.port?1180:820;
  const xs=g.port?[270,730]:[480,1120];
  const big=g.card('sz'+i,xs[bl?0:1],gy-200,g.port?420:440,{bare:1,k:1}),sm=g.card('sz'+i,xs[bl?1:0],gy-90,g.port?200:210,{bare:1,k:1});big._k='b';sm._k='k';
  const cs=[big,sm];cs.forEach(c=>{const sh=new PIXI.Graphics().ellipse(0,0,c._sp.width*.4,c._sp.width*.07).fill({color:0,alpha:.12});sh.x=c.x;sh.y=gy;P.layers.bg.addChild(sh);c._shd=sh});
  await g.popAll(cs);g.idleAll(cs);busy=false;say(q==='b'?'Büyük olanı bul!':'Küçük olanı bul!');
  for(;;){const{c,off}=await g.choose(cs,cs.find(x=>x._k===q));off();busy=true;
   if(c._k===q){say(q==='b'?'Evet! Bu büyük!':'Evet! Bu küçük!');step();await g.cheer(c);await P.wait(1000);break}
   say(c._k==='b'?'Bu büyük. Küçük olanı bul!':'Bu küçük. Büyük olanı bul!');await g.wiggle(c);busy=false}
  cs.forEach(c=>c._shd.destroy());await g.outAll(cs)}
 g.end();
};

/* ===== Gölgeyi Bul ===== */
G.shadow=async s=>{
 total=6;const all=[...AN,...FR.map(f=>({...f,svg:cutefy(f.svg)}))],tex={};all.forEach((x,i)=>{tex['sw'+i]=[x.svg,300];tex['ss'+i]=[sil(x.svg),300]});
 const g=await PG(s,{tex,bgo:{s1:'#b9a8ff',s2:'#efe9ff',h1:'#c4b6ff',h2:'#9f8cf0'}});if(!g)return;const P=g.P;const order=shuf(all.map((_,i)=>i));
 while(done<total){const i=order[done],ch=shuf([i,...shuf(all.map((_,j)=>j).filter(j=>j!==i)).slice(0,2)]);
  const top=g.card('sw'+i,g.VW/2,g.port?520:330,g.port?380:300,{bare:1,k:1});
  const L=g.port?{y:1170,xs:[200,500,800],w:270}:{y:760,xs:[400,800,1200],w:300};
  const cs=ch.map((j,k)=>{const c=g.card('ss'+j,L.xs[k],L.y,L.w,{bgc:0xffffff});c._j=j;return c});
  await P.popIn(top,600);P.idle(top,.03);await g.popAll(cs);g.idleAll(cs);busy=false;say(`${all[i].g} gölgesini bul!`);
  for(;;){const{c,off}=await g.choose(cs,cs.find(x=>x._j===i));off();busy=true;
   if(c._j===i){say('Evet! Buldun!');step();await P.arc(top,c.x,c.y,160,600,0);P.swap(c._sp,'sw'+i);c._sp.alpha=0;P.tween(c._sp,{alpha:1},300);P.tween(top,{alpha:0},200);await g.cheer(c);await P.wait(900);break}
   say('Bu başka bir gölge. Tekrar bak!');await g.wiggle(c);busy=false}
  top.destroy();await g.outAll(cs)}
 g.end();
};

/* ===== Renkli Sepetler ===== */
PA.basket=c=>`<svg viewBox="0 0 220 190"><defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c17a"/><stop offset="1" stop-color="#c98a4b"/></linearGradient></defs><path d="M44 74q66-90 132 0" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M10 70h200l-22 104q-2 12-14 12H46q-12 0-14-12z" fill="url(#bk)"/>${[50,80,110,140,170].map(x=>`<path d="M${x} 74l-6 108" stroke="#b07636" stroke-width="5" opacity=".5"/>`).join('')}<rect x="4" y="60" width="212" height="28" rx="14" fill="${c}"/><rect x="14" y="64" width="120" height="8" rx="4" fill="#fff" opacity=".4"/>${PA.face(110,140,1.5)}</svg>`;
G.col=async s=>{
 total=6;const tex={};FR.forEach((f,i)=>{tex['fr'+i]=[cutefy(f.svg),260];tex['bk'+i]=[PA.basket(f.c),300]});
 const g=await PG(s,{tex,bgo:{s1:'#ffe07a',s2:'#fff6d6',h1:'#9fd36a',h2:'#73b84a'}});if(!g)return;const P=g.P;const order=shuf(FR.map((_,i)=>i));
 while(done<total){const f=order[done],bs=shuf([f,...shuf(FR.map((_,i)=>i).filter(i=>i!==f)).slice(0,2)]);
  const fy=g.port?560:360,by=g.port?1230:780,xs=g.port?[180,500,820]:[380,800,1220],bw=g.port?280:300;
  const fr=g.card('fr'+f,g.VW/2,-200,g.port?300:260,{bare:1,k:1});fr.zIndex=10;
  const cs=bs.map((b,k)=>{const c=g.card('bk'+b,xs[k],by,bw,{bare:1,k:1});c._b=b;const t=new PIXI.Text({text:FR[b].cn,style:{fontFamily:'Baloo 2',fontWeight:'800',fontSize:46,fill:0xffffff,stroke:{color:hexs(FR[b].c),width:10}}});t.anchor.set(.5);t.y=bw*.5;c.addChild(t);return c});
  await g.popAll(cs);await P.tween(fr,{y:fy},700,'outBounce');P.idle(fr,.03);g.idleAll(cs);busy=false;
  say(`${FR[f].cn} ${low(FR[f].n)}! ${FR[f].cn} sepet hangisi?`);
  for(;;){const{c,off}=await g.choose(cs,cs.find(x=>x._b===f));off();busy=true;
   if(c._b===f){fr._noidle=1;await P.arc(fr,c.x,c.y-40,200,700,Math.PI*2);P.tween(fr,{'scale.x':.4,'scale.y':.4,alpha:0},250);say(praise());step();await g.cheer(c);await P.wait(900);break}
   say(`Bu ${low(FR[c._b].cn)} sepet. ${FR[f].cn} sepeti bul!`);await g.wiggle(c);busy=false}
  fr.destroy();await g.outAll(cs)}
 g.end();
};

/* ===== Sayı Treni ===== */
const NW=['','Bir','İki','Üç','Dört','Beş'];
PA.loco=`<svg viewBox="0 0 260 210"><defs><linearGradient id="lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a92"/><stop offset="1" stop-color="#e8344f"/></linearGradient></defs><rect x="150" y="20" width="44" height="60" rx="10" fill="#3a3f52"/><rect x="140" y="10" width="64" height="20" rx="10" fill="#555b70"/><rect x="20" y="50" width="120" height="110" rx="20" fill="url(#lc)"/><rect x="36" y="66" width="88" height="56" rx="14" fill="#bfe6ff"/><rect x="120" y="90" width="130" height="70" rx="26" fill="url(#lc)"/><circle cx="244" cy="126" r="12" fill="#ffe066"/><rect x="10" y="150" width="250" height="20" rx="10" fill="#3a3f52"/>${PA.face(185,122,1.4)}</svg>`;
PA.wheel=`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#3a3f52"/><circle cx="30" cy="30" r="17" fill="#8d99a8"/><path d="M30 13v34M13 30h34" stroke="#3a3f52" stroke-width="6"/><circle cx="30" cy="30" r="6" fill="#ffd23f"/></svg>`;
PA.wagon=c=>`<svg viewBox="0 0 200 150"><rect x="10" y="40" width="180" height="90" rx="18" fill="${c}"/><rect x="10" y="40" width="180" height="20" rx="10" fill="#fff" opacity=".3"/><rect x="0" y="120" width="200" height="16" rx="8" fill="#3a3f52"/></svg>`;
G.num=async s=>{
 total=5;const WC=['#3d6bff','#ffd23f','#6cc04a','#ff8c1a','#8e44d9'];const tex={loco:[PA.loco,300],wheel:[PA.wheel,64]};WC.forEach((c,i)=>tex['wg'+i]=[PA.wagon(c),230]);AN.forEach((a,i)=>tex['an'+i]=[a.svg,150]);
 const rail=g0=>'';
 const g=await PG(s,{tex,bg:'t',bgo:{s1:'#ffc9a8',s2:'#fff0e4',rail:1}});if(!g)return;const P=g.P;
 const RY=g.port?900:640,rg=new PIXI.Graphics();rg.rect(-3000,RY+42,g.VW+6000,14).fill(0x8a5a35);for(let x=-200;x<g.VW+200;x+=60)rg.roundRect(x,RY+36,40,30,6).fill(0xa8703f);P.layers.bg.addChild(rg);
 const ns=shuf([1,2,3,4,5]);busy=true;say('Çuf çuf! Sayı treni geldi!');
 const sc=g.port?.62:.8;
 while(done<total){const n=ns[done],ps=shuf(AN.map((_,i)=>i));
  const tr=new PIXI.Container();tr.y=RY;P.layers.mid.addChild(tr);const wags=[];const loco=P.sp('loco',0,-60,{w:300,layer:tr});const wh=[];
  [[-80,38],[20,38],[100,38]].forEach(([x,y])=>wh.push(P.sp('wheel',x,y,{w:64,layer:tr})));
  for(let i=0;i<n;i++){const w=new PIXI.Container();w.x=-260-i*240;tr.addChild(w);const a=P.sp('an'+ps[i],0,-90,{w:150,layer:w});P.sp('wg'+i,0,-30,{w:230,layer:w});[-60,60].forEach(x=>wh.push(P.sp('wheel',x,38,{w:64,layer:w})));w._a=a;wags.push(w)}
  tr.scale.set(sc);const len=(260+n*240)*sc;tr.x=g.VW+260*sc;const tx=g.VW/2+len/2-160*sc;
  const roll=P.on(dt=>{wh.forEach(w=>{if(!w.destroyed)w.rotation-=dt*.01});if(Math.random()<.08)P.emit(tr.x+50*sc,tr.y-160*sc,{n:1,shape:'soft',color:0xffffff,size:60,speed:1.5,angle:-Math.PI/2,spread:.4,gravity:-.02,life:1200,alpha:.7,grow:1})});
  tone(392,.3,'square',0,.06);await P.tween(tr,{x:tx},1800,'outCubic');roll();
  const ch=shuf([n,...shuf([1,2,3,4,5].filter(x=>x!==n)).slice(0,2)]),by=g.port?1300:880,xs=g.port?[200,500,800]:[500,800,1100];
  const cs=ch.map((x,k)=>{const c=new PIXI.Container();c.x=xs[k];c.y=by;c._bs=1;c._n=x;const b=new PIXI.Graphics().roundRect(-110,-80+10,220,160,40).fill({color:0,alpha:.12}).roundRect(-110,-80,220,160,40).fill(0xffffff);c.addChild(b);const t=new PIXI.Text({text:String(x),style:{fontFamily:'Baloo 2',fontWeight:'800',fontSize:86,fill:0x7a3ff0}});t.anchor.set(.5);t.y=-14;c.addChild(t);
   const d=new PIXI.Graphics();for(let j=0;j<x;j++)d.circle(-(x-1)*14+j*28,46,9).fill(0xffd23f);c.addChild(d);P.layers.mid.addChild(c);return c});
  await g.popAll(cs);busy=false;say('Trende kaç vagon var?');
  for(;;){const{c,off}=await g.choose(cs,cs.find(x=>x._n===n));off();busy=true;
   if(c._n===n){sfx.ok();P.squash(c);for(let i=0;i<n;i++){const w=wags[n-1-i];await P.wait(300);sfx.tap();say(NW[i+1]);P.squash(w._a,.25);P.emit(tr.x+w.x*sc,tr.y-140*sc,{n:8,shape:'star',size:20,speed:6});await P.wait(500)}
    say(`Evet! ${NW[n]} vagon!`);step();await P.wait(1500);break}
   sfx.no();say('Bir daha sayalım!');await g.wiggle(c);busy=false}
  await g.outAll(cs);[392,330].forEach((f,i)=>tone(f,.35,'square',i*.4,.08));const roll2=P.on(dt=>{wh.forEach(w=>{if(!w.destroyed)w.rotation-=dt*.015});if(Math.random()<.1)P.emit(tr.x+50*sc,tr.y-160*sc,{n:1,shape:'soft',color:0xffffff,size:60,speed:1.5,angle:-Math.PI/2,spread:.4,gravity:-.02,life:1200,alpha:.7,grow:1})});
  await P.tween(tr,{x:-260*sc},1600,'inCubic');roll2();tr.destroy({children:true})}
 g.end();
};

/* ===== Balon Patlat ===== */
const NUM=['','Bir','İki','Üç','Dört','Beş','Altı','Yedi','Sekiz','Dokuz','On'];
G.bal=async s=>{
 total=10;const cs=['#ff4d6d','#ffd23f','#8e44d9','#ff8c1a','#3d6bff','#6cc04a','#ff8fb5'],tex={};cs.forEach((c,i)=>tex['bl'+i]=[`<svg viewBox="0 0 120 200"><defs><radialGradient id="bg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><path d="M60 128q-10 30 6 70" stroke="#fff" stroke-width="3" fill="none"/><ellipse cx="60" cy="64" rx="52" ry="62" fill="url(#bg)"/><path d="M52 130h16l-8-10z" fill="${c}"/>${PA.face(60,70,1.3)}</svg>`,170]);
 const g=await PG(s,{tex,bgo:{s1:'#7cc8ff',s2:'#d9f1ff'}});if(!g)return;const P=g.P;
 const cnt=new PIXI.Text({text:'',style:{fontFamily:'Baloo 2',fontWeight:'800',fontSize:220,fill:0xffffff,stroke:{color:0x7a3ff0,width:18}}});cnt.anchor.set(.5);cnt.x=g.VW/2;cnt.y=g.VH*.5;cnt.alpha=.9;cnt.zIndex=1;P.layers.bg.addChild(cnt);
 say('Balonları patlat! Hadi birlikte sayalım!');const live=[];
 const off=P.tapAny(live,b=>{if(done>=total||b._f)return;b._f=1;sfx.pop();step();cnt.text=String(done);cnt.scale.set(1.4);P.tween(cnt,{'scale.x':1,'scale.y':1},400,'outBack');
  P.emit(b.x,b.y,{n:22,color:b._c,size:16,speed:10,spread:Math.PI*2,gravity:.3,life:700});P.emit(b.x,b.y,{n:10,shape:'star',size:22,speed:7});
  say(NUM[done]+(done===total?'! Hepsini patlattın!':''));live.splice(live.indexOf(b),1);b.destroy();
  if(done===total){off();P.wait(1200).then(()=>g.end())}},1.1);
 const spawn=()=>{if(done>=total||!P.app)return;const i=rnd(0,cs.length)|0,b=P.sp('bl'+i,rnd(.08,.92)*g.VW,g.VH+160,{w:170});b._c=hexs(cs[i]);b.zIndex=5;live.push(b);
  const sp=rnd(.12,.2),ph=Math.random()*6,x0=b.x;const f=P.on(dt=>{if(b.destroyed){f();return}if(b.y<g.VH*.8&&b.y>g.VH*.2)P.ans={x:b.x,y:b.y};b.y-=sp*dt;b.x=x0+Math.sin(P.t*.002+ph)*30;b.rotation=Math.sin(P.t*.002+ph)*.08;if(b.y<-200){f();live.splice(live.indexOf(b),1);b.destroy()}})};
 spawn();P.wait(500).then(spawn);P.wait(1000).then(spawn);
 (async()=>{while(P.app&&done<total){await P.wait(1000);spawn()}})();
};
