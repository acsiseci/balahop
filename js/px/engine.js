/* PixiJS oyun altyapısı: sahne, SVG'den doku, tween, yay fiziği, sürükleme, parçacıklar, ipucu eli */
const PX=(()=>{
 const P={app:null,world:null,VW:1600,VH:1000,tex:{},ticks:new Set(),portrait:false,gen:0};
 const EASE={
  linear:t=>t,
  outCubic:t=>1-Math.pow(1-t,3),inCubic:t=>t*t*t,
  inOutSine:t=>-(Math.cos(Math.PI*t)-1)/2,
  outBack:t=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(t-1,3)+c*Math.pow(t-1,2)},
  outElastic:t=>t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*Math.PI)/3)+1,
  outBounce:t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375},
 };
 P.EASE=EASE;
 /* --- başlat / kapat --- */
 P.boot=async(host)=>{
  P.stop();const gen=++P.gen;
  P.portrait=host.clientHeight>host.clientWidth;P.VW=P.portrait?1000:1600;P.VH=P.portrait?1600:1000;
  const app=new PIXI.Application();
  await app.init({resizeTo:host,backgroundAlpha:0,antialias:true,resolution:Math.min(2,devicePixelRatio||1),autoDensity:true,preference:'webgl'});
  if(gen!==P.gen){app.destroy(true);return false}
  P.app=app;host.prepend(app.canvas);app.canvas.className='pxc';
  P.world=new PIXI.Container();app.stage.addChild(P.world);
  app.stage.eventMode='static';app.stage.hitArea=app.screen;
  P.layers={bg:new PIXI.Container(),mid:new PIXI.Container(),top:new PIXI.Container(),fx:new PIXI.Container()};
  Object.values(P.layers).forEach(l=>{l.sortableChildren=true;P.world.addChild(l)});
  P.ticks.clear();P.t=0;
  app.ticker.add(tk=>{const dt=Math.min(50,tk.deltaMS);P.t+=dt;P.ticks.forEach(f=>f(dt))});
  P.fit();app.renderer.on('resize',P.fit);
  return true;
 };
 P.fit=()=>{if(!P.app)return;const w=P.app.screen.width,h=P.app.screen.height,s=Math.min(w/P.VW,(h)/P.VH);P.world.scale.set(s);P.world.x=(w-P.VW*s)/2;P.world.y=(h-P.VH*s)/2;P.scale=s};
 P.stop=()=>{P.gen++;P.ticks.clear();P.unhint&&P.unhint();if(P.app){try{P.app.destroy(true,{children:true,texture:false})}catch(e){}P.app=null}};
 P.on=f=>{P.ticks.add(f);return()=>P.ticks.delete(f)};
 P.wait=ms=>new Promise(r=>{let t=0;const f=dt=>{t+=dt;if(t>=ms){P.ticks.delete(f);r()}};P.ticks.add(f)});
 /* --- SVG -> doku --- */
 P.load=async(map,res=1)=>{
  const jobs=Object.entries(map).map(([k,[svg,w]])=>P.tex[k]?null:new Promise(ok=>{
   const vb=(svg.match(/viewBox="([^"]+)"/)||[])[1]?.split(/[\s,]+/).map(Number)||[0,0,100,100];
   const W=Math.round(w*res*Math.min(2,devicePixelRatio||1)),H=Math.round(W*vb[3]/vb[2]);
   const src=svg.replace(/\sxmlns="[^"]*"/,'').replace(/^<svg/,`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"`);
   const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(img,0,0,W,H);const t=PIXI.Texture.from(c);t._w=w;t._h=w*vb[3]/vb[2];P.tex[k]=t;ok()};
   img.onerror=()=>{console.warn('svg yüklenemedi',k);ok()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);
  })).filter(Boolean);
  await Promise.all(jobs);
 };
 /* doku -> sprite, mantıksal genişlikte */
 P.sp=(k,x=0,y=0,o={})=>{const t=P.tex[k];const s=new PIXI.Sprite(t);s.anchor.set(o.ax??.5,o.ay??.5);const sc=(o.w||t._w)/t.width;s.scale.set(sc);s._bs=sc;s.x=x;s.y=y;(o.layer||P.layers.mid).addChild(s);if(o.z!=null)s.zIndex=o.z;return s};
 P.swap=(s,k)=>{const t=P.tex[k];const w=s.width/Math.abs(s.scale.x);s.texture=t;const sc=(t._w)/t.width;s._bs=sc;s.scale.set(sc)};
 /* --- tween --- */
 const getp=(o,p)=>p.split('.').reduce((a,k)=>a[k],o);
 const setp=(o,p,v)=>{const ks=p.split('.');const l=ks.pop();ks.reduce((a,k)=>a[k],o)[l]=v};
 P.tween=(o,props,ms=400,ease='outCubic')=>new Promise(r=>{
  if(o.destroyed)return r();const from={};for(const k in props)from[k]=getp(o,k);let t=0;const E=EASE[ease]||ease;
  const f=dt=>{if(o.destroyed){P.ticks.delete(f);return r()}t+=dt;const p=Math.min(1,t/ms),e=E(p);for(const k in props)setp(o,k,from[k]+(props[k]-from[k])*e);if(p>=1){P.ticks.delete(f);r()}};P.ticks.add(f);
 });
 /* bezier yay uçuşu */
 P.arc=(o,x,y,h=200,ms=700,spin=0)=>new Promise(r=>{const x0=o.x,y0=o.y,r0=o.rotation;let t=0;const f=dt=>{if(o.destroyed){P.ticks.delete(f);return r()}t+=dt;const p=Math.min(1,t/ms),e=EASE.inOutSine(p);o.x=x0+(x-x0)*e;o.y=y0+(y-y0)*e-Math.sin(Math.PI*p)*h;o.rotation=r0+spin*e;if(p>=1){P.ticks.delete(f);r()}};P.ticks.add(f)});
 /* esneme-sıkışma */
 P.squash=async(s,a=.18)=>{const b=s._bs||s.scale.x;await P.tween(s,{'scale.x':b*(1+a),'scale.y':b*(1-a)},90,'outCubic');await P.tween(s,{'scale.x':b*(1-a*.6),'scale.y':b*(1+a*.6)},110);await P.tween(s,{'scale.x':b,'scale.y':b},380,'outElastic')};
 P.popIn=(s,ms=600,delay=0)=>{const b=s._bs||s.scale.x;s.scale.set(0);return P.wait(delay).then(()=>P.tween(s,{'scale.x':b,'scale.y':b},ms,'outElastic'))};
 /* nefes alan bekleme animasyonu */
 P.idle=(s,amp=.025,sp=.003)=>{const ph=Math.random()*6;const f=()=>{if(s.destroyed||s._held||s._noidle){if(s.destroyed)P.ticks.delete(f);return}const b=s._bs;const v=Math.sin(P.t*sp+ph)*amp;s.scale.set(b*(1-v*.6),b*(1+v))};P.ticks.add(f);return()=>P.ticks.delete(f)};
 /* --- gölge --- */
 P.shadow=(s,w,dy)=>{const g=new PIXI.Graphics().ellipse(0,0,w/2,w/8).fill({color:0x5a2a14,alpha:.18});g.x=s.x;g.y=s.y+dy;P.layers.bg.addChild(g);g.zIndex=50;s._sh=g;s._shdy=dy;s._shy=g.y;return g};
 /* --- sürükleme: yaylı takip + hıza göre eğilme --- */
 P.toWorld=e=>P.world.toLocal(e.global);
 P.drag=(s,{near,onNear,onMove,stay,home})=>{
  s.eventMode='static';s.cursor='grab';const H=home||{x:s.x,y:s.y};s._home=H;
  let tx=s.x,ty=s.y,vx=0,vy=0,off=null,active=false;
  const tick=dt=>{if(s.destroyed){P.ticks.delete(tick);return}const k=.22,d=.62;vx=(vx+(tx-s.x)*k)*d;vy=(vy+(ty-s.y)*k)*d;s.x+=vx;s.y+=vy;
   if(!s._lockRot)s.rotation+=((Math.max(-.35,Math.min(.35,vx*.025)))-s.rotation)*.25;
   if(active&&near&&!s._done&&near(s)){s._done=true;up();P.ticks.delete(tick);onNear(s);return}
   if(s._sh){s._sh.x=s.x;const lift=Math.max(0,s._shy-s._shdy-s.y);s._sh.scale.set(Math.max(.4,1-lift/600));s._sh.alpha=Math.max(.3,1-lift/500)}};
  P.ticks.add(tick);s._follow=tick;
  const up=()=>{if(!active)return;active=false;s._held=false;s.cursor='grab';P.app.stage.off('globalpointermove',mv);P.app.stage.off('pointerup',up);P.app.stage.off('pointerupoutside',up);
   if(!s._done&&!stay){tx=H.x;ty=H.y}const b=s._bs;P.tween(s,{'scale.x':b,'scale.y':b},250,'outBack')};
  const mv=e=>{if(!active)return;const p=P.toWorld(e);tx=p.x-off.x;ty=p.y-off.y;onMove&&onMove(p,s);};
  s.on('pointerdown',e=>{if(busy||s._done)return;P.unhint();const p=P.toWorld(e);off={x:p.x-s.x,y:p.y-s.y};active=true;s._held=true;s.cursor='grabbing';sfx.tap();const b=s._bs;P.tween(s,{'scale.x':b*1.1,'scale.y':b*1.1},200,'outBack');
   P.app.stage.on('globalpointermove',mv);P.app.stage.on('pointerup',up);P.app.stage.on('pointerupoutside',up)});
  s._goto=(x,y)=>{tx=x;ty=y};
  return s;
 };
 /* --- parçacıklar --- */
 const shapes={};
 const shapeTex=(kind)=>{if(shapes[kind])return shapes[kind];const g=new PIXI.Graphics();
  if(kind==='star'){const pts=[];for(let i=0;i<10;i++){const r=i%2?9:22,a=-Math.PI/2+i*Math.PI/5;pts.push(Math.cos(a)*r,Math.sin(a)*r)}g.poly(pts).fill(0xffffff)}
  else if(kind==='heart'){g.moveTo(0,8).bezierCurveTo(-20,-8,-10,-24,0,-12).bezierCurveTo(10,-24,20,-8,0,8).fill(0xffffff)}
  else if(kind==='rect')g.roundRect(-8,-5,16,10,3).fill(0xffffff);
  else if(kind==='soft'){for(let i=6;i>0;i--)g.circle(0,0,i*4).fill({color:0xffffff,alpha:.12})}
  else g.circle(0,0,16).fill(0xffffff);
  shapes[kind]=P.app.renderer.generateTexture(g);return shapes[kind]};
 P.emit=(x,y,o={})=>{
  if(!P.app)return;const n=o.n||12,cols=[].concat(o.color||[0xffd23f,0xff6fa5,0x6cc04a,0x5ab0e8,0xb07cff]);
  for(let i=0;i<n;i++){
   const p=new PIXI.Sprite(shapeTex(o.shape||'circle'));p.anchor.set(.5);p.tint=cols[i%cols.length];
   const sz=(o.size||14)*(.6+Math.random()*.8)/32;p.scale.set(sz);p.x=x+(Math.random()-.5)*(o.jx||0);p.y=y+(Math.random()-.5)*(o.jy||0);p.alpha=o.alpha??1;
   const a=(o.angle??-Math.PI/2)+(Math.random()-.5)*(o.spread??Math.PI*2),v=(o.speed||6)*(.5+Math.random()*.7);
   let vx=Math.cos(a)*v,vy=Math.sin(a)*v,life=0;const L=(o.life||900)*(.7+Math.random()*.6),g=o.gravity??.25,vr=(Math.random()-.5)*(o.spin??.3),floor=o.floor;
   (o.layer||P.layers.fx).addChild(p);
   const f=dt=>{if(p.destroyed){P.ticks.delete(f);return}const k=dt/16.7;life+=dt;vy+=g*k;vx*=o.drag??.99;p.x+=vx*k;p.y+=vy*k;p.rotation+=vr*k;
    if(floor!=null&&p.y>floor){p.y=floor;vy=0;vx*=.5}
    if(o.grow)p.scale.set(sz*(1+life/L*o.grow));p.alpha=(o.alpha??1)*(o.fade===false?1:Math.min(1,2*(1-life/L)));
    if(life>=L){P.ticks.delete(f);p.destroy()}};
   P.ticks.add(f);
  }
 };
 P.burst=(x,y,n=14)=>{P.emit(x,y,{n,shape:'star',size:26,speed:9,gravity:.18,life:900});P.emit(x,y,{n:8,shape:'soft',size:40,speed:4,gravity:0,life:600,color:0xffffff,alpha:.8})};
 P.confetti=()=>{for(let i=0;i<4;i++)P.wait(i*180).then(()=>P.emit(P.VW*(.15+Math.random()*.7),-40,{n:28,shape:i%2?'rect':'star',size:22,speed:5,angle:Math.PI/2,spread:1.6,gravity:.12,life:3200,drag:.985,spin:.4}))};
 /* --- ipucu eli --- */
 let hint=null;
 P.unhint=()=>{P.last=null;if(hint){hint.stop=true;if(!hint.s.destroyed)hint.s.destroy();hint=null}};
 const handSp=()=>{const s=P.sp('hand',0,0,{w:130,layer:P.layers.fx,ax:.45,ay:.08});s.zIndex=999;s.alpha=0;return s};
 P.hintDrag=async(a,b,delay=700)=>{P.unhint();P.last={k:'drag',a,b};const h={s:handSp()};hint=h;await P.wait(delay);
  while(!h.stop&&!h.s.destroyed){h.s.x=a.x;h.s.y=a.y;h.s.alpha=0;await P.tween(h.s,{alpha:1},200);if(h.stop)break;await P.tween(h.s,{'scale.y':h.s._bs*.9},150);await P.tween(h.s,{x:b.x,y:b.y},900,'inOutSine');if(h.stop)break;await P.tween(h.s,{alpha:0},300);await P.wait(400)}};
 P.hintTap=async(a)=>{P.unhint();P.last={k:'tap',a};const h={s:handSp()};hint=h;h.s.x=a.x+20;h.s.y=a.y+20;await P.tween(h.s,{alpha:1},200);
  while(!h.stop&&!h.s.destroyed){await P.tween(h.s,{x:a.x,y:a.y},300,'inOutSine');if(h.stop)break;await P.tween(h.s,{x:a.x+20,y:a.y+20},400,'inOutSine')}};
 /* sahne düzeyinde dokunma: en yakın hedef (isabet testi sorunlarına karşı sağlam) */
 P.tapAny=(list,fn,r=1)=>{const h=e=>{if(busy)return;const p=P.toWorld(e);let best=null,bd=1e9;list.forEach(s=>{if(s.destroyed||s._f)return;const b=s.getBounds();const sc=P.world.scale.x;const w=b.width/sc,hh=b.height/sc;const d=Math.hypot(p.x-s.x,p.y-s.y);if(Math.abs(p.x-s.x)<w*.5*r+20&&Math.abs(p.y-s.y)<hh*.5*r+20&&d<bd){bd=d;best=s}});if(best)fn(best)};P.app.stage.on('pointertap',h);return()=>P.app&&P.app.stage.off('pointertap',h)};
 /* dokunulabilir */
 P.tap=(s,f)=>{const h=e=>{if(busy||s.destroyed||!P.app)return;const p=e.global,b=s.getBounds();if(p.x>=b.x&&p.x<=b.x+b.width&&p.y>=b.y&&p.y<=b.y+b.height)f(e)};P.app.stage.on('pointertap',h);s.on('destroyed',()=>{if(P.app)P.app.stage.off('pointertap',h)});return s};
 return P;
})();
