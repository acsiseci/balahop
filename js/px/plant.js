/* Çiçek Yetiştirelim — kaz, tohum ek, toprağı ört, sula, güneşe çıkar, ot ayıkla, tekrar sula, çiçek açsın (PixiJS) */
(()=>{
 const kw=PA.face;
 const lg=(id,a,b,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const rg=(id,a,b,cx=.35,cy=.3)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
 const F=PA.plant={};
 /* çiçek renkleri: kırmızı, sarı, mor */
 F.cols=[{c:'#ff4d6d',c2:'#ffa3b8',h:0xff4d6d},{c:'#ffb800',c2:'#ffe680',h:0xffb800},{c:'#9b6bff',c2:'#d4c2ff',h:0x9b6bff}];
 const petals=(cx,cy,n,len,w,c,c2,id)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy-len}" rx="${w}" ry="${len*.78}" fill="url(#${id})"/><ellipse cx="${cx}" cy="${cy-len*1.05}" rx="${w*.4}" ry="${len*.42}" fill="#fff" opacity=".35"/></g>`).join('');
 F.flower=(c,c2)=>`<svg viewBox="0 0 240 240"><defs>${rg('pt',c2,c,.5,.85)}${rg('fc','#fff3a0','#ffb020')}</defs>${petals(120,120,8,62,30,c,c2,'pt')}<circle cx="120" cy="120" r="46" fill="url(#fc)" stroke="#ff9a1a" stroke-width="4"/>${[[100,96],[140,96],[94,130],[146,130],[120,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#e08a00" opacity=".55"/>`).join('')}${kw(120,122,1.55)}</svg>`;
 F.packet=(c,c2)=>`<svg viewBox="0 0 150 200"><defs>${lg('pk','#fffaf0','#f1e2c4')}</defs><path d="M12 22l8-14h110l8 14v164q0 10-10 10H22q-10 0-10-10z" fill="url(#pk)" stroke="#d9c39a" stroke-width="4"/><path d="M12 22h126v26H12z" fill="${c}"/><path d="M20 8h110" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M20 30h110" stroke="#fff" stroke-width="3" opacity=".6" stroke-dasharray="7 6"/><g transform="translate(75 104) scale(.38) translate(-120 -120)">${petals(120,120,8,62,30,c,c2,'pp')}<defs>${rg('pp',c2,c,.5,.85)}</defs><circle cx="120" cy="120" r="44" fill="#ffd23f"/></g><path d="M75 128v34" stroke="#4caa3a" stroke-width="6" stroke-linecap="round"/><path d="M75 150q-16-12-26-4q12 10 26 6z" fill="#6cc04a"/>${[[38,176],[58,182],[92,180],[112,174]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#a8652f"/>`).join('')}${kw(75,104,.7)}</svg>`;
 F.seed=`<svg viewBox="0 0 40 30"><ellipse cx="20" cy="15" rx="16" ry="11" fill="#a8652f"/><ellipse cx="15" cy="11" rx="5" ry="3" fill="#fff" opacity=".45"/></svg>`;
 F.shovel=`<svg viewBox="0 0 120 280"><defs>${lg('sh','#e2ecf5','#9fb0c0',0)}${lg('hd','#e9b071','#b8783c',0)}</defs><rect x="22" y="6" width="76" height="26" rx="13" fill="#ff8c1a"/><rect x="50" y="20" width="20" height="150" rx="10" fill="url(#hd)"/><rect x="55" y="30" width="5" height="130" rx="2.5" fill="#fff" opacity=".4"/><rect x="44" y="160" width="32" height="26" rx="8" fill="#8a98a8"/><path d="M16 180h88v40q0 30-44 56q-44-26-44-56z" fill="url(#sh)" stroke="#7d8ea0" stroke-width="4" stroke-linejoin="round"/><path d="M28 192v24q2 18 18 32" stroke="#fff" stroke-width="7" opacity=".7" fill="none" stroke-linecap="round"/>${kw(64,216,.95)}</svg>`;
 F.can=`<svg viewBox="0 0 250 190"><defs>${lg('cn','#7fd8ff','#2f9be0')}</defs><path d="M86 140L22 64" stroke="#2f9be0" stroke-width="18" stroke-linecap="round"/><path d="M84 138L24 66" stroke="#9fe2ff" stroke-width="5" stroke-linecap="round" opacity=".7"/><g transform="rotate(-40 18 58)"><path d="M6 40h24l6 36H0z" fill="#2f9be0"/><ellipse cx="18" cy="40" rx="18" ry="7" fill="#bfe9ff" stroke="#2f9be0" stroke-width="3"/>${[-8,0,8].map(x=>`<circle cx="${18+x}" cy="40" r="2" fill="#2f9be0"/>`).join('')}</g><path d="M176 60q66 0 56 56t-56 40" stroke="#2f9be0" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="74" y="46" width="124" height="134" rx="30" fill="url(#cn)"/><ellipse cx="136" cy="48" rx="62" ry="12" fill="#2f9be0"/><path d="M92 70v86" stroke="#fff" stroke-width="10" opacity=".5" stroke-linecap="round"/><path d="M180 70q10 50 0 90" stroke="#1a7fc4" stroke-width="6" opacity=".3" fill="none" stroke-linecap="round"/>${kw(140,118,1.3)}</svg>`;
 F.cloud=`<svg viewBox="0 0 280 160"><defs>${lg('cl','#ffffff','#c9d6e6')}</defs><g fill="url(#cl)"><ellipse cx="140" cy="106" rx="124" ry="46"/><circle cx="92" cy="80" r="50"/><circle cx="160" cy="62" r="62"/><circle cx="222" cy="92" r="40"/></g><ellipse cx="128" cy="44" rx="28" ry="12" fill="#fff" opacity=".8"/>${kw(146,104,1.4,{closed:1})}</svg>`;
 F.sun=`<svg viewBox="0 0 240 240"><defs>${rg('sn','#fff3a0','#ffc61a')}</defs>${Array.from({length:12},(_,i)=>`<path d="M120 8l10 26h-20z" fill="#ffd23f" transform="rotate(${i*30} 120 120)"/>`).join('')}<circle cx="120" cy="120" r="74" fill="#ffe066" opacity=".45"/><circle cx="120" cy="120" r="62" fill="url(#sn)"/>${kw(120,126,2)}</svg>`;
 F.weed=`<svg viewBox="0 0 130 160"><path d="M65 150q-4-50-38-110q30 30 34 64q-2-60 10-98q8 50-2 100q14-46 46-66q-20 40-38 110z" fill="#3f8f2f"/><path d="M64 150q-20-40-56-48q36 6 52 30" fill="#4caa3a"/><path d="M66 150q22-34 56-38q-32 8-48 36" fill="#4caa3a"/><ellipse cx="65" cy="152" rx="36" ry="9" fill="#6b4220"/>${kw(65,126,.75,{closed:1})}</svg>`;
 F.pile=`<svg viewBox="0 0 170 90"><defs>${rg('pl','#b07a46','#6e4220',.45,.25)}</defs><path d="M6 84q20-74 80-78q60 4 78 78z" fill="url(#pl)"/>${[[50,56],[90,34],[120,62],[70,74],[106,78]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#5a3416" opacity=".6"/>`).join('')}<ellipse cx="66" cy="34" rx="16" ry="6" fill="#fff" opacity=".22"/></svg>`;
 F.leaf=`<svg viewBox="0 0 140 70"><defs>${lg('lf','#9be06a','#3f9a2f')}</defs><path d="M2 35Q50 -6 136 30Q66 82 2 35Z" fill="url(#lf)"/><path d="M6 35Q60 30 128 31" stroke="#2f7f24" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/><path d="M40 33l14-12M70 32l14-12M54 33l10 10M86 32l10 10" stroke="#2f7f24" stroke-width="2.4" opacity=".45" stroke-linecap="round"/></svg>`;
 F.bfly=(c,c2)=>`<svg viewBox="0 0 140 110"><defs>${rg('bw',c2,c,.5,.5)}</defs><g fill="url(#bw)" stroke="#fff" stroke-width="3"><ellipse cx="40" cy="38" rx="36" ry="30" transform="rotate(-20 40 38)"/><ellipse cx="100" cy="38" rx="36" ry="30" transform="rotate(20 100 38)"/><ellipse cx="46" cy="80" rx="24" ry="20" transform="rotate(20 46 80)"/><ellipse cx="94" cy="80" rx="24" ry="20" transform="rotate(-20 94 80)"/></g><circle cx="36" cy="36" r="9" fill="#fff" opacity=".6"/><circle cx="104" cy="36" r="9" fill="#fff" opacity=".6"/><rect x="62" y="26" width="16" height="70" rx="8" fill="#3b2357"/><circle cx="70" cy="24" r="12" fill="#3b2357"/><path d="M64 14q-8-14-16-12M76 14q8-14 16-12" stroke="#3b2357" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="66" cy="22" r="2.4" fill="#fff"/><circle cx="74" cy="22" r="2.4" fill="#fff"/></svg>`;
 F.bee=`<svg viewBox="0 0 130 100"><ellipse cx="58" cy="24" rx="22" ry="16" fill="#e6f6ff" stroke="#9fd0ee" stroke-width="3" opacity=".9"/><ellipse cx="80" cy="22" rx="18" ry="14" fill="#e6f6ff" stroke="#9fd0ee" stroke-width="3" opacity=".9"/><ellipse cx="62" cy="62" rx="44" ry="32" fill="#ffd23f"/><path d="M44 34q-6 28 0 58M66 30q-6 32 0 64" stroke="#3b2357" stroke-width="10" fill="none"/><path d="M18 62l-14 4 14 4z" fill="#3b2357"/><circle cx="104" cy="56" r="20" fill="#ffd23f"/><ellipse cx="98" cy="52" rx="3" ry="4" fill="#3b2357"/><ellipse cx="110" cy="52" rx="3" ry="4" fill="#3b2357"/><path d="M98 62q6 5 12 0" stroke="#3b2357" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M100 38q-4-14 4-18M110 38q2-14 10-16" stroke="#3b2357" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
})();

G.plant=async s=>{
 total=9;s.innerHTML='';
 if(!await PX.boot(s))return;
 const P=PX,port=P.portrait,VW=P.VW,VH=P.VH,res=P.scale,F=PA.plant;
 const BG='garden'+(port?'P':'L');
 const tex={hand:[hand,130],[BG]:[PA.meadow(VW,VH,{rail:1,nosun:1}),VW],shovel:[F.shovel,port?150:130],can:[F.can,port?270:240],cloud:[F.cloud,port?300:320],
  weed:[F.weed,port?150:125],pile:[F.pile,port?190:160],sun:[F.sun,port?240:200],seed:[F.seed,30],leaf:[F.leaf,port?150:130],bee:[F.bee,100]};
 F.cols.forEach((c,i)=>{tex['pk'+i]=[F.packet(c.c,c.c2),port?210:160];tex['fl'+i]=[F.flower(c.c,c.c2),port?280:240];tex['bf'+i]=[F.bfly(c.c,c.c2),110]});
 await P.load(tex,res);
 if(!P.app)return;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const DIRT=[0x7a4a22,0x9a6233,0x5a3416];
 const WATER=[0x7fd0ff,0xbfe9ff,0x5ab0e8];
 const ext=new PIXI.Graphics().rect(-3000,-3000,VW+6000,VH*.6+3000).fill(0x8fd8ff).rect(-3000,VH*.6,VW+6000,VH+3000).fill(0x6cc04a);P.layers.bg.addChild(ext);ext.zIndex=-1;
 P.sp(BG,0,0,{ax:0,ay:0,layer:P.layers.bg});
 const SUN=port?{x:VW*.76,y:VH*.3}:{x:VW*.84,y:VH*.25};
 const sun=P.sp('sun',SUN.x,SUN.y,{w:tex.sun[1],layer:P.layers.bg});sun.zIndex=6;P.idle(sun,.03,.002);
 /* tarhı çiz: kabarık toprak */
 const HX=port?VW*.48:VW*.42,HY=port?VH*.82:VH*.84,BW=port?820:780;
 const bed=new PIXI.Graphics().ellipse(0,26,BW/2,92).fill(0x6e4220).ellipse(0,4,BW/2-14,72).fill(0x9a6233).ellipse(-BW*.12,-26,BW*.2,16).fill({color:0xffffff,alpha:.12});
 for(let i=0;i<22;i++){const a=i*2.39,r=(i%7)/7;bed.circle(Math.cos(a)*r*BW*.42,Math.sin(a)*r*52+6,rnd(4,8)).fill({color:i%2?0x6e4220:0xb07a46,alpha:.7})}
 bed.x=HX;bed.y=HY;P.layers.mid.addChild(bed);bed.zIndex=2;
 const hole=new PIXI.Graphics().ellipse(0,0,74,24).fill(0x3e2410).ellipse(0,6,60,14).fill(0x2a170a);hole.x=HX;hole.y=HY;hole.alpha=0;hole.scale.set(.3);P.layers.mid.addChild(hole);hole.zIndex=3;
 const mound=new PIXI.Graphics().ellipse(0,0,84,28).fill(0x8a5428).ellipse(-20,-10,30,8).fill({color:0xffffff,alpha:.15});mound.x=HX;mound.y=HY-4;mound.scale.set(0);P.layers.mid.addChild(mound);mound.zIndex=4;
 const wet=new PIXI.Graphics().ellipse(0,0,110,34).fill(0x4a2a12);wet.x=HX;wet.y=HY;wet.alpha=0;P.layers.mid.addChild(wet);wet.zIndex=3;
 /* bitki: gövde eğrisi, yapraklar, tomurcuk, çiçek */
 const HMAX=port?560:430;
 const S={h:0,bend:0,cot:0,l0:0,l1:0,l2:0,l3:0,bud:0,fl:0};
 const pl=new PIXI.Container();pl.x=HX;pl.y=HY;pl.sortableChildren=true;P.layers.mid.addChild(pl);pl.zIndex=10;
 const LV=[{t:.3,sd:-1},{t:.45,sd:1},{t:.62,sd:-1},{t:.76,sd:1}].map(o=>{const l=P.sp('leaf',0,0,{w:tex.leaf[1],ax:.02,ay:.5,layer:pl});l.zIndex=1;l.visible=false;return Object.assign(o,{s:l})});
 const COT=[-1,1].map(sd=>{const l=P.sp('leaf',0,0,{w:tex.leaf[1]*.55,ax:.02,ay:.5,layer:pl});l.zIndex=1;l.visible=false;return{sd,s:l}});
 const stem=new PIXI.Graphics();pl.addChild(stem);stem.zIndex=2;
 let col=F.cols[0],fl=null;
 const ctl=()=>{const sw=Math.sin(P.t*.0018)*S.h*.03;return{c:{x:sw*.4,y:-S.h*.62},e:{x:S.bend*S.h*.55+sw,y:-S.h*(1-S.bend*.32)}}};
 const at=(t,k)=>{const u=1-t;return{x:2*u*t*k.c.x+t*t*k.e.x,y:2*u*t*k.c.y+t*t*k.e.y}};
 const top=()=>{const k=ctl();return{x:HX+k.e.x,y:HY+k.e.y}};
 P.on(()=>{if(stem.destroyed)return;stem.clear();if(S.h<2)return;const k=ctl();
  stem.moveTo(0,0).quadraticCurveTo(k.c.x,k.c.y,k.e.x,k.e.y).stroke({width:port?18:15,color:0x3f9a2f,cap:'round'});
  stem.moveTo(-3,-4).quadraticCurveTo(k.c.x-3,k.c.y,k.e.x-3,k.e.y+6).stroke({width:4,color:0x9be06a,cap:'round',alpha:.8});
  LV.forEach((o,i)=>{const v=S['l'+i];o.s.visible=v>.01;if(!o.s.visible)return;const p=at(o.t,k);o.s.x=p.x;o.s.y=p.y;o.s.scale.set(o.s._bs*v*o.sd,o.s._bs*v);o.s.rotation=o.sd*(-.45+S.bend*1.1)+Math.sin(P.t*.002+i)*.05});
  COT.forEach(o=>{o.s.visible=S.cot>.01;if(!o.s.visible)return;o.s.x=k.e.x;o.s.y=k.e.y;o.s.scale.set(o.s._bs*S.cot*o.sd,o.s._bs*S.cot);o.s.rotation=o.sd*(-.6+S.bend*1.2)});
  if(S.bud>.01){const b=S.bud*(port?1.7:1.4),x=k.e.x,y=k.e.y;stem.ellipse(x,y-24*b,20*b,30*b).fill(0x4caa3a).ellipse(x,y-40*b,12*b,18*b).fill(col.h).poly([x-20*b,y-14*b,x-6*b,y-34*b,x-2*b,y-12*b]).fill(0x3f9a2f).poly([x+20*b,y-14*b,x+6*b,y-34*b,x+2*b,y-12*b]).fill(0x3f9a2f)}
  if(fl&&!fl.destroyed){const t=top();fl.x=t.x;fl.y=t.y-fl.height*.36;fl.scale.set(fl._bs*S.fl);fl.rotation=Math.sin(P.t*.0016)*.06+(fl._spin||0)}});
 /* dokunma hedefi: tomurcuk ya da çiçek */
 const tg=new PIXI.Graphics().circle(0,0,port?130:110).fill({color:0xffffff,alpha:.001});P.layers.fx.addChild(tg);P.on(()=>{if(tg.destroyed)return;const t=top();tg.x=t.x;tg.y=t.y-(fl?fl.height*.3:40)});
 /* yardımcılar */
 const HOME=port?{x:VW*.8,y:VH*.5}:{x:VW*.83,y:VH*.52};
 const flyIn=async(sp,x,y)=>{sp.x=x+(port?700:800);sp.y=y-120;sp.rotation=.6;await P.arc(sp,x,y,120,650,-.6);P.squash(sp)};
 const flyOut=async sp=>{await P.arc(sp,VW+300,sp.y-200,160,700,2.5);sp.destroy()};
 const item=async(k,pos)=>{const it=P.sp(k,0,0,{w:tex[k][1]});it.zIndex=60;await flyIn(it,pos.x,pos.y);P.idle(it,.02,.003);return it};
 const dragTo=(it,tgt,r,o={})=>new Promise(ok=>{busy=false;P.hintDrag({x:it.x,y:it.y},{x:tgt.x-(o.dx||0)*.5,y:tgt.y-(o.dy||0)*.5},900);
  P.drag(it,{near:sp=>dist({x:sp.x+(o.dx||0),y:sp.y+(o.dy||0)},tgt)<r,onNear:()=>{busy=true;P.unhint();it._noidle=true;ok()}})});
 const tapAll=(list,fn)=>new Promise(ok=>{busy=false;let n=list.length;const nxt=()=>{const r=list.find(x=>!x._f);if(r)P.hintTap({x:r.x,y:r.y-(r._hy||0)})};nxt();
  const off=P.tapAny(list,async sp=>{sp._f=1;P.unhint();n--;await fn(sp);if(n<=0){off();busy=true;ok()}else nxt()},1.3)});
 const stream=(sp,fx,fy,color,ms,floor,size=12)=>{let t=0;const f=dt=>{t+=dt;if(sp.destroyed||t>ms){P.ticks.delete(f);return}const tw=sp.texture.width,th=sp.texture.height;const g=P.world.toLocal(sp.toGlobal(new PIXI.Point((fx-.5)*tw,(fy-.5)*th)));P.emit(g.x,g.y,{n:2,color,size,speed:2.5,angle:Math.PI/2+.5,spread:.5,gravity:.5,life:800,floor,jx:14})};P.ticks.add(f)};
 const grow=(o,ms=1400,e='outBack')=>P.tween(S,o,ms,e);
 const sparkle=(n=10)=>{for(let i=0;i<n;i++)P.wait(i*90).then(()=>{if(!P.app)return;const t=top();P.emit(t.x+rnd(-140,140),t.y+rnd(-60,S.h*.8),{n:2,shape:'star',color:[0xfff59a,0xffffff],size:22,speed:2,gravity:-.02,life:900})})};
 const chime=()=>[784,988,1175].forEach((f,i)=>tone(f,.25,'sine',i*.08,.12));
 /* sulama: kabı getir, toprağa götür, dök */
 const water=async(txt,ms)=>{const cn=await item('can',HOME);say(txt);
  await dragTo(cn,{x:HX+40,y:HY-120},150,{dx:-cn.width*.38,dy:-cn.height*.18});
  await P.tween(cn,{x:HX+cn.width*.52,y:HY-(port?330:270),rotation:-.55},380,'outBack');
  stream(cn,.05,.3,WATER,ms,HY-6,13);let t=0;const sp=P.on(dt=>{t+=dt;if(t>ms){sp();return}if(Math.random()<.25)tone(rnd(900,1400),.05,'sine',0,.04)});
  P.tween(wet,{alpha:.55},ms);await P.wait(ms+300);await P.tween(cn,{rotation:0},250);flyOut(cn)};

 await P.wait(500);
 /* ================= 1) KAZ ================= */
 {const sh=await item('shovel',HOME);say('Hadi bir çiçek yetiştirelim! Önce küreği tut, toprağı kaz.');
  const tip=sh.height*.44;await dragTo(sh,{x:HX,y:HY},140,{dy:tip});
  const piles=[];
  for(let i=0;i<3;i++){await P.tween(sh,{x:HX,y:HY-tip-30,rotation:.15},180,'outCubic');await P.tween(sh,{y:HY-tip+26,rotation:0},160,'inCubic');
   tone(160,.12,'triangle',0,.25,90);P.emit(HX,HY-10,{n:12,color:DIRT,size:16,speed:9,angle:-Math.PI/2+(i%2?.6:-.6),spread:.9,gravity:.45,life:800,floor:HY+20});
   P.tween(hole,{alpha:1,'scale.x':.3+.7*(i+1)/3,'scale.y':.3+.7*(i+1)/3},300,'outBack');
   if(i<2){const p=P.sp('pile',HX+(i?1:-1)*(port?220:210),HY+14,{w:tex.pile[1],ay:1});p.zIndex=5;p._hy=30;P.popIn(p,500);piles.push(p)}
   await P.tween(sh,{y:HY-tip-60,rotation:i%2?-.4:.4},220,'outBack');await P.wait(120)}
  sfx.ok();step();await flyOut(sh);
 /* ================= 2) TOHUM ================= */
  say('Bir çukur açtık! Şimdi bir tohum paketi seç, çukura götür.');
  const PK=F.cols.map((c,i)=>{const x=port?VW*(.22+i*.28):VW*(.66+i*.12),y=port?VH*.48:VH*.5;const pk=P.sp('pk'+i,x,y,{w:tex['pk'+i][1]});pk.zIndex=60;pk._i=i;return pk});
  await Promise.all(PK.map((pk,i)=>P.popIn(pk,600,i*150)));PK.forEach(pk=>P.idle(pk,.02,.003));
  const tgt={x:HX,y:HY-90};
  const chosen=await new Promise(ok=>{busy=false;P.hintDrag({x:PK[1].x,y:PK[1].y},tgt,900);
   PK.forEach(pk=>P.drag(pk,{near:sp=>dist(sp,tgt)<130,onNear:sp=>{busy=true;P.unhint();PK.forEach(o=>{o._done=true});sp._noidle=true;ok(sp)}}))});
  col=F.cols[chosen._i];
  PK.filter(o=>o!==chosen).forEach(o=>{P.ticks.delete(o._follow);o._noidle=true;flyOut(o)});
  await P.tween(chosen,{x:HX+40,y:HY-190,rotation:-2.4},380,'outBack');
  for(let i=0;i<3;i++){const sd=P.sp('seed',HX+20,HY-150,{w:30});sd.zIndex=6;sd.rotation=rnd(0,3);tone(900+i*120,.08,'sine',0,.12);await P.arc(sd,HX+(i-1)*22,HY+2,40,420,2);P.squash(sd,.2);P.wait(400).then(()=>P.tween(sd,{alpha:0},300).then(()=>sd.destroy()))}
  sfx.ok();step();await flyOut(chosen);
 /* ================= 3) TOPRAĞI ÖRT ================= */
  say('Tohumu çukura ektik! Şimdi toprağa dokun, tohumun üstünü ört.');
  await tapAll(piles,async p=>{sfx.tap();P.ticks.delete(p._follow);await P.arc(p,HX+(p.x<HX?-30:30),HY+16,120,500,p.x<HX?.6:-.6);
   P.emit(HX,HY-10,{n:10,color:DIRT,size:14,speed:5,spread:2.4,gravity:.4,life:600,floor:HY+20});tone(180,.12,'triangle',0,.25,100);
   await P.tween(p,{'scale.x':0,'scale.y':0},250,'inCubic');p.destroy();
   if(piles.every(o=>o.destroyed)){P.tween(hole,{alpha:0},300);P.popIn(mound,600)}});
  sfx.ok();step();await P.wait(700)}
 /* ================= 4) SULA ================= */
 await water('Tohum toprağın altında uyuyor. Sulama kabını tut, toprağın üstüne götür.',1800);
 await P.wait(300);P.squash(mound,.15);tone(500,.3,'sine',0,.2,900);
 grow({h:port?90:75,cot:1},1100);await P.wait(700);sparkle(8);chime();
 say('Bak! Minik bir filiz çıktı!');step();await P.wait(2600);
 /* ================= 5) GÜNEŞ ================= */
 {const dim=new PIXI.Graphics().rect(-3000,-3000,VW+6000,VH+6000).fill(0x30405a);dim.alpha=0;P.layers.top.addChild(dim);dim.zIndex=1;
  const cl=[[-90,30,0],[40,-30,1]].map(([dx,dy,i])=>{const c=P.sp('cloud',SUN.x+dx,SUN.y+dy,{w:tex.cloud[1],layer:P.layers.top});c.zIndex=5+i;c._hy=0;return c});
  cl.forEach((c,i)=>{const x=c.x;c.x=-300-i*200;P.tween(c,{x},900+i*200,'outCubic').then(()=>{P.idle(c,.02,.002)})});
  P.tween(dim,{alpha:.22},900);P.tween(S,{bend:.18},900,'inOutSine');
  await P.wait(1000);say('Filizin güneşe ihtiyacı var. Bulutlara dokun, güneş açsın.');
  await tapAll(cl,async c=>{tone(300,.4,'sine',0,.12,700);P.emit(c.x,c.y,{n:6,shape:'soft',color:0xffffff,size:50,speed:3,gravity:0,life:700});
   await P.tween(c,{x:c.x>SUN.x-20?VW+400:-400,y:c.y-60},700,'inCubic');c.destroy()});
  P.tween(dim,{alpha:0},600).then(()=>dim.destroy());
  const glow=new PIXI.Graphics();for(let i=8;i>0;i--)glow.circle(0,0,i*22).fill({color:0xfff2a0,alpha:.07});glow.x=SUN.x;glow.y=SUN.y;P.layers.bg.addChild(glow);glow.zIndex=5;glow.scale.set(.5);P.tween(glow,{'scale.x':1.3,'scale.y':1.3},900,'outBack');
  const gp=P.on(()=>{if(glow.destroyed)return gp();const k=1.3+Math.sin(P.t*.004)*.08;glow.scale.set(k)});
  const t0=top(),ang=Math.atan2(t0.y-SUN.y,t0.x-SUN.x);
  for(let i=0;i<8;i++)P.wait(i*140).then(()=>P.app&&P.emit(SUN.x,SUN.y,{n:3,shape:'star',color:[0xfff59a,0xffd23f],size:24,speed:11,angle:ang,spread:.35,gravity:0,drag:1,life:1100}));
  sfx.ok();await P.wait(600);
  grow({bend:0,h:HMAX*.66,cot:0,l0:1,l1:1},1600,'outCubic');
  say('Güneş açtı! Fidanımız büyüyor.');sparkle(10);step();await P.wait(2600)}
 /* ================= 6) OT AYIKLA ================= */
 {const xs=port?[-300,-170,250]:[-290,-170,240];
  const W=xs.map((dx,i)=>{const w=P.sp('weed',HX+dx,HY+30-(i%2)*14,{w:tex.weed[1],ay:1});w.zIndex=8;w._hy=60;return w});
  await Promise.all(W.map((w,i)=>P.popIn(w,600,i*200)));W.forEach(w=>P.idle(w,.03,.004));
  say('Çiçeğin yanında yabani otlar çıkmış. Otlara dokun, hepsini çek.');
  await tapAll(W,async w=>{w._noidle=true;for(let i=0;i<3;i++){await P.tween(w,{rotation:.2},60);await P.tween(w,{rotation:-.2},60)}
   sfx.pop();P.emit(w.x,w.y-10,{n:10,color:DIRT,size:12,speed:6,spread:2,gravity:.45,life:700,floor:HY+30});
   await P.arc(w,w.x<HX?-250:VW+250,w.y-300,260,800,w.x<HX?-4:4);w.destroy()});
  sfx.ok();step();await P.wait(600)}
 /* ================= 7) TEKRAR SULA ================= */
 say('Tertemiz oldu! Ama fidanımız susadı, boynu büküldü. Hadi yine sulayalım.');
 P.tween(wet,{alpha:0},1200);await P.tween(S,{bend:.85},1400,'inOutSine');await P.wait(1600);
 await water('Sulama kabını tut, toprağın üstüne götür.',1500);
 tone(400,.4,'sine',0,.2,1000);
 await grow({bend:0,h:HMAX,l2:1,l3:1},1500,'outBack');
 chime();sparkle(10);await grow({bud:1},700);P.burst(top().x,top().y-40,10);
 step();
 /* ================= 8) ÇİÇEK AÇSIN ================= */
 say('Bir tomurcuk çıktı! Tomurcuğa dokun, çiçek açsın.');
 await tapAll([tg],async()=>{});
 {const k=F.cols.indexOf(col);fl=P.sp('fl'+k,0,0,{w:tex['fl'+k][1]});fl.zIndex=12;fl._spin=-1.6;
  P.tween(S,{bud:0},300,'inCubic');P.tween(fl,{_spin:0},1100,'outCubic');await P.tween(S,{fl:1},1100,'outElastic');
  P.burst(fl.x,fl.y,18);sfx.win();P.emit(fl.x,fl.y,{n:14,shape:'heart',color:[col.h,0xff8fb5],size:30,speed:6,gravity:-.04,life:1100})}
 say('Çiçeğimiz açtı! Ne kadar güzel! Hadi çiçeği kokla, ona dokun.');step();await P.wait(2600);
 /* ================= 9) KOKLA, KELEBEK VE ARI GELSİN ================= */
 tg._f=0;await tapAll([tg],async()=>{});
 tone(500,.5,'sine',0,.08,300);tone(600,.6,'sine',.5,.1,900);P.squash(fl,.12);
 for(let i=0;i<5;i++)P.wait(i*160).then(()=>P.app&&P.emit(fl.x,fl.y-40,{n:3,shape:'heart',color:[0xff4d6d,0xff8fb5,0xb07cff],size:30,speed:4,gravity:-.06,life:1200}));
 say('Mis gibi kokuyor! Bak, kelebek ve arı da geldi.');step();
 {const flyers=[['bf'+F.cols.indexOf(col),110,1],['bee',100,-1]].map(([k,w,d],i)=>{const b=P.sp(k,d>0?-200:VW+200,VH*.3,{w,layer:P.layers.fx});b.zIndex=20;let ph=i*Math.PI,t0=P.t;
   const off=P.on(dt=>{if(b.destroyed||!fl||fl.destroyed){off();return}ph+=dt*.0016*d;const R=port?200:240,cx=fl.x+Math.cos(ph)*R,cy=fl.y-30+Math.sin(ph*2)*R*.3;
    const ease=Math.min(1,(P.t-t0)/1500);b.x+=(cx-b.x)*(.03+ease*.05);b.y+=(cy-b.y)*(.03+ease*.05);
    const fl2=Math.abs(Math.sin(P.t*(k==='bee'?.05:.018)));if(k==='bee'){b.scale.set(b._bs*(Math.cos(ph)>0?-1:1),b._bs*(.9+fl2*.1))}else b.scale.set(b._bs*(.35+.65*fl2),b._bs)});
   return b});
  await P.wait(3200)}
 say('Aferin! Bu güzel çiçeği sen yetiştirdin!');
 P.confetti();sfx.win();await P.wait(3200);if(P.app)$('#win').classList.remove('hide');
};
