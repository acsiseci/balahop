/* Köpeğim Karabaş — besle, yıka, veterinere götür, parkta gezdir (PixiJS) */
(()=>{
 const kw=PA.face;
 const lg=(id,a,b,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const rg=(id,a,b,cx=.35,cy=.3)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
 const D=PA.dogk={};
 /* mama ve su kabı: içi boş, mama dolu ya da su dolu */
 D.bowl=(c,c2,inner='')=>`<svg viewBox="0 0 220 120"><ellipse cx="110" cy="112" rx="90" ry="7" fill="#000" opacity=".1"/><path d="M14 44h192l-20 56q-3 10-13 10H47q-10 0-13-10z" fill="${c}"/><path d="M32 62q4 24 16 38" stroke="#fff" stroke-width="7" opacity=".45" fill="none" stroke-linecap="round"/><ellipse cx="110" cy="44" rx="96" ry="18" fill="${c2}"/><ellipse cx="110" cy="44" rx="80" ry="11" fill="#6b4a3a"/>${inner}${kw(110,80,.95)}</svg>`;
 D.food=`<path d="M32 46q78-40 156 0q-78 12-156 0z" fill="#b86b2e"/>`+[[60,40],[78,32],[96,28],[114,26],[132,30],[150,34],[168,42],[86,42],[124,40],[104,38],[142,42],[70,46]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="${i%2?'#8a4a1e':'#d0843c'}"/>`).join('');
 D.water=`<ellipse cx="110" cy="45" rx="78" ry="10" fill="#6cc6ff"/><path d="M70 42q20-6 40 0" stroke="#fff" stroke-width="4" opacity=".8" fill="none" stroke-linecap="round"/>`;
 D.bag=`<svg viewBox="0 0 150 190"><defs>${lg('fbg','#ffb35c','#ff7a1a')}</defs><path d="M20 30l10-20h90l10 20v140q0 12-12 12H32q-12 0-12-12z" fill="url(#fbg)"/><path d="M30 10h90" stroke="#c85f00" stroke-width="6" stroke-linecap="round"/><path d="M34 18h82" stroke="#fff" stroke-width="3" opacity=".5" stroke-dasharray="6 6"/><path d="M34 40v120" stroke="#fff" stroke-width="8" opacity=".35" stroke-linecap="round"/><g transform="translate(75 70)"><rect x="-26" y="-7" width="52" height="14" rx="7" fill="#fff"/><circle cx="-26" cy="-8" r="9" fill="#fff"/><circle cx="-26" cy="8" r="9" fill="#fff"/><circle cx="26" cy="-8" r="9" fill="#fff"/><circle cx="26" cy="8" r="9" fill="#fff"/></g>${kw(75,128,1.1)}<ellipse cx="50" cy="160" rx="7" ry="5" fill="#8a4a1e"/><ellipse cx="100" cy="158" rx="7" ry="5" fill="#8a4a1e"/></svg>`;
 D.stand=`<svg viewBox="0 0 220 160"><rect x="30" y="0" width="160" height="22" rx="10" fill="#c98a4b"/><rect x="40" y="4" width="140" height="6" rx="3" fill="#fff" opacity=".4"/><rect x="48" y="18" width="20" height="134" rx="8" fill="#b07a3e"/><rect x="152" y="18" width="20" height="134" rx="8" fill="#b07a3e"/><rect x="56" y="70" width="108" height="14" rx="7" fill="#b07a3e"/></svg>`;
 D.sponge=`<svg viewBox="0 0 160 110"><defs>${lg('spg','#fff27a','#ffc61a')}</defs><rect x="8" y="10" width="144" height="90" rx="26" fill="url(#spg)" stroke="#e6a800" stroke-width="4"/>${[[34,30,6],[120,28,5],[130,78,7],[30,80,5],[58,24,4],[104,84,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e6b800" opacity=".7"/>`).join('')}${kw(80,58,1.2)}</svg>`;
 D.shower=`<svg viewBox="0 0 170 220"><defs>${lg('shg','#f4f8fc','#a9b8c6',0)}</defs><rect x="72" y="70" width="28" height="144" rx="14" fill="url(#shg)" stroke="#8fa0b0" stroke-width="3"/><path d="M14 52q72-70 144 0z" fill="url(#shg)" stroke="#8fa0b0" stroke-width="3"/><ellipse cx="86" cy="54" rx="72" ry="14" fill="#dfe8f0" stroke="#8fa0b0" stroke-width="3"/>${[-48,-32,-16,0,16,32,48].map(x=>`<circle cx="${86+x}" cy="55" r="3.2" fill="#5ab0e8"/>`).join('')}${kw(86,30,.8)}</svg>`;
 D.towel=`<svg viewBox="0 0 220 150"><defs>${lg('twg','#ffc2dc','#ff86b4')}</defs><rect x="10" y="20" width="200" height="110" rx="24" fill="url(#twg)"/><rect x="10" y="40" width="200" height="16" fill="#fff" opacity=".6"/><rect x="10" y="96" width="200" height="16" fill="#fff" opacity=".6"/><rect x="10" y="20" width="200" height="110" rx="24" fill="none" stroke="#e8609a" stroke-width="4"/>${kw(110,76,1.2)}</svg>`;
 D.steth=`<svg viewBox="0 0 180 190"><path d="M46 18q-14 74 44 92q58-18 44-92" stroke="#5a6bd8" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="46" cy="16" r="9" fill="#3a3f52"/><circle cx="134" cy="16" r="9" fill="#3a3f52"/><path d="M90 110q0 44 36 44" stroke="#5a6bd8" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="136" cy="152" r="28" fill="#d5dde6" stroke="#8fa0b0" stroke-width="5"/><circle cx="136" cy="152" r="15" fill="#fff"/>${kw(136,154,.55)}</svg>`;
 D.syringe=`<svg viewBox="0 0 240 80"><rect x="4" y="24" width="16" height="32" rx="6" fill="#ff8fb5"/><rect x="18" y="35" width="34" height="10" rx="4" fill="#ff8fb5"/><rect x="48" y="12" width="130" height="56" rx="16" fill="#e9f7ff" stroke="#8fc6ea" stroke-width="4"/><rect x="96" y="18" width="78" height="44" rx="12" fill="#8fe0a0"/>${[70,88,106,124,142].map(x=>`<path d="M${x} 14v12" stroke="#8fc6ea" stroke-width="3"/>`).join('')}<rect x="176" y="32" width="22" height="16" rx="4" fill="#c1ccd6"/><path d="M198 40h30" stroke="#a9b6c2" stroke-width="4" stroke-linecap="round"/>${kw(122,42,.85)}</svg>`;
 D.spoon=`<svg viewBox="0 0 200 90"><defs>${lg('ssg','#b9a6ff','#7a5cf0')}${rg('syr','#ffb3d1','#ff5c98')}</defs><rect x="80" y="38" width="116" height="16" rx="8" fill="url(#ssg)"/><ellipse cx="48" cy="46" rx="42" ry="28" fill="#f2edff" stroke="#7a5cf0" stroke-width="4"/><path d="M16 44q6-24 32-24t32 24q-6 14-32 14t-32-14z" fill="url(#syr)"/><ellipse cx="38" cy="36" rx="9" ry="4" fill="#fff" opacity=".7"/></svg>`;
 D.plaster=`<svg viewBox="0 0 90 40"><rect x="2" y="4" width="86" height="32" rx="16" fill="#f7c99a" stroke="#d9a070" stroke-width="2"/><rect x="30" y="8" width="30" height="24" rx="5" fill="#fff0de"/>${[[14,14],[14,26],[76,14],[76,26],[20,20],[70,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#d9a070"/>`).join('')}<path d="M45 13l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8z" fill="#ff8fb5"/></svg>`;
 D.leash=`<svg viewBox="0 0 170 170"><circle cx="76" cy="92" r="52" stroke="#e8343a" stroke-width="13" fill="none"/><circle cx="80" cy="96" r="34" stroke="#ff6a70" stroke-width="11" fill="none"/><path d="M118 52l28-30" stroke="#e8343a" stroke-width="12" stroke-linecap="round"/><rect x="136" y="6" width="26" height="30" rx="8" fill="#c1ccd6" stroke="#8fa0b0" stroke-width="3" transform="rotate(40 149 21)"/>${kw(76,92,.9)}</svg>`;
 D.pbag=`<svg viewBox="0 0 120 150"><defs>${lg('pbg','#9de07a','#4caa3a')}</defs><path d="M40 10q-8 12 0 22M80 10q8 12 0 22" stroke="#4caa3a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M24 30h72l10 100q0 12-12 12H26q-12 0-12-12z" fill="url(#pbg)"/><path d="M34 40l-4 80" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/><g fill="#fff" opacity=".9"><ellipse cx="60" cy="92" rx="12" ry="10"/><circle cx="44" cy="74" r="6"/><circle cx="56" cy="66" r="6"/><circle cx="68" cy="66" r="6"/><circle cx="78" cy="76" r="6"/></g></svg>`;
 D.poop=`<svg viewBox="0 0 120 110"><defs>${rg('ppg','#b07a4e','#6e4024')}</defs><ellipse cx="60" cy="98" rx="52" ry="14" fill="url(#ppg)"/><ellipse cx="60" cy="74" rx="40" ry="16" fill="url(#ppg)"/><ellipse cx="60" cy="52" rx="28" ry="13" fill="url(#ppg)"/><path d="M50 40q6-26 18-30q-2 16-6 28z" fill="url(#ppg)"/><ellipse cx="46" cy="48" rx="8" ry="4" fill="#fff" opacity=".35"/>${kw(60,80,.95)}</svg>`;
 D.bin=`<svg viewBox="0 0 150 210"><defs>${lg('bng','#7fd16a','#3f9a2f',0)}</defs><rect x="20" y="40" width="110" height="160" rx="16" fill="url(#bng)"/><rect x="10" y="22" width="130" height="26" rx="10" fill="#2f7f24"/><rect x="58" y="8" width="34" height="18" rx="7" fill="#2f7f24"/>${[48,75,102].map(x=>`<rect x="${x-4}" y="64" width="8" height="112" rx="4" fill="#fff" opacity=".3"/>`).join('')}${kw(75,120,1.1)}</svg>`;
 D.ball=`<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#ff4d6d"/><path d="M6 34q34 16 68 0" stroke="#ffd23f" stroke-width="10" fill="none"/><path d="M8 52q32 12 64 0" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/><circle cx="28" cy="22" r="8" fill="#fff" opacity=".6"/></svg>`;
 D.tree=`<svg viewBox="0 0 260 380"><rect x="112" y="200" width="36" height="170" rx="14" fill="#a8652f"/><path d="M130 270l-36-36M130 300l30-30" stroke="#a8652f" stroke-width="12" stroke-linecap="round"/><circle cx="130" cy="120" r="100" fill="#5fb84a"/><circle cx="70" cy="170" r="60" fill="#6cc04a"/><circle cx="190" cy="166" r="64" fill="#6cc04a"/><circle cx="104" cy="80" r="40" fill="#8fd16a" opacity=".8"/>${[[80,140],[170,110],[140,190],[200,190]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#ff6f7f"/>`).join('')}</svg>`;
 D.bush=`<svg viewBox="0 0 220 120"><ellipse cx="60" cy="74" rx="56" ry="42" fill="#4caa3a"/><ellipse cx="150" cy="70" rx="64" ry="48" fill="#5fb84a"/><ellipse cx="104" cy="56" rx="50" ry="44" fill="#6cc04a"/><circle cx="80" cy="50" r="7" fill="#ffd23f"/><circle cx="150" cy="44" r="7" fill="#fff"/><circle cx="120" cy="80" r="7" fill="#ff8fb5"/></svg>`;
 D.lamp=`<svg viewBox="0 0 80 380"><rect x="32" y="60" width="16" height="310" rx="8" fill="#4a5068"/><rect x="18" y="360" width="44" height="16" rx="6" fill="#4a5068"/><path d="M10 64h60l-10-44H20z" fill="#4a5068"/><rect x="20" y="26" width="40" height="34" rx="6" fill="#fff3a0"/><circle cx="40" cy="14" r="8" fill="#4a5068"/></svg>`;
 D.bench=`<svg viewBox="0 0 300 170"><rect x="20" y="20" width="260" height="22" rx="8" fill="#e08a3a"/><rect x="20" y="52" width="260" height="22" rx="8" fill="#e08a3a"/><rect x="10" y="90" width="280" height="24" rx="8" fill="#c96f24"/><rect x="40" y="110" width="18" height="56" rx="6" fill="#4a5068"/><rect x="242" y="110" width="18" height="56" rx="6" fill="#4a5068"/></svg>`;
 D.house=`<svg viewBox="0 0 440 400"><rect x="50" y="160" width="340" height="236" rx="10" fill="#fff1d9"/><rect x="50" y="376" width="340" height="20" fill="#e9c9a0"/><path d="M20 172L220 30l200 142z" fill="#e8343a"/><path d="M20 172L220 30l200 142" stroke="#b8222a" stroke-width="16" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="300" y="50" width="40" height="80" rx="6" fill="#b8222a"/><rect x="170" y="240" width="100" height="156" rx="50" fill="#5a8fe8"/><rect x="170" y="300" width="100" height="96" fill="#5a8fe8"/><circle cx="250" cy="320" r="8" fill="#ffd23f"/>${[80,300].map(x=>`<rect x="${x}" y="220" width="70" height="70" rx="12" fill="#9fdcff" stroke="#fff" stroke-width="8"/><path d="M${x+35} 220v70M${x} 255h70" stroke="#fff" stroke-width="6"/>`).join('')}<path d="M160 396h120l14 4H146z" fill="#c98a4b"/></svg>`;
 /* veteriner odası */
 D.vet=(W,H,fl)=>{let t='';for(let x=0;x<W;x+=140)t+=`<g opacity=".35" transform="translate(${x+70} ${fl*.18+(x/140%2)*60})"><ellipse cx="0" cy="10" rx="14" ry="12" fill="#fff"/><circle cx="-13" cy="-6" r="6" fill="#fff"/><circle cx="-4" cy="-13" r="6" fill="#fff"/><circle cx="6" cy="-13" r="6" fill="#fff"/><circle cx="14" cy="-5" r="6" fill="#fff"/></g>`;
  const cx=W*.88,cy=fl*.2;
  return `<svg viewBox="0 0 ${W} ${H}"><defs>${lg('vw','#c9f2e6','#e8fbf5')}${lg('vf','#bfe3f5','#8fc9e8')}</defs><rect width="${W}" height="${H}" fill="url(#vw)"/>${t}<rect y="${fl*.62}" width="${W}" height="${fl*.38}" fill="#a7e3d2" opacity=".6"/><rect y="${fl*.62}" width="${W}" height="12" fill="#fff" opacity=".7"/>
  <g transform="translate(${cx} ${cy}) scale(.8)"><circle r="96" fill="#fff"/><circle r="80" fill="#4cc38a"/><rect x="-18" y="-54" width="36" height="108" rx="8" fill="#fff"/><rect x="-54" y="-18" width="108" height="36" rx="8" fill="#fff"/></g>
  <g transform="translate(${W*.12} ${fl*.3})"><rect x="-80" y="-90" width="160" height="180" rx="16" fill="#fff"/><rect x="-66" y="-76" width="132" height="152" rx="10" fill="#fff6c8"/><g transform="translate(-60 -46) scale(.355)">${dogSVG(1).replace(/<\/?svg[^>]*>/g,'').replace(/id="dg[bh]"/g,m=>m.replace('dg','dgp')).replace(/url\(#dg/g,'url(#dgp')}</g></g>
  <rect y="${fl}" width="${W}" height="${H-fl}" fill="url(#vf)"/>${Array.from({length:Math.ceil(W/120)},(_,i)=>`<rect x="${i*120}" y="${fl}" width="3" height="${H-fl}" fill="#fff" opacity=".4"/>`).join('')}<rect y="${fl-12}" width="${W}" height="16" fill="#fff"/></svg>`};
 D.tub=`<svg viewBox="0 0 600 300"><defs>${lg('tbg','#ffffff','#d5e8f7')}</defs><rect x="60" y="250" width="50" height="46" rx="18" fill="#ffd23f"/><rect x="490" y="250" width="50" height="46" rx="18" fill="#ffd23f"/><path d="M20 50h560q0 210-150 210H170Q20 260 20 50z" fill="url(#tbg)"/><rect x="6" y="34" width="588" height="34" rx="17" fill="#fff" stroke="#bcd9ef" stroke-width="4"/><path d="M60 90q10 110 110 140" stroke="#fff" stroke-width="16" fill="none" opacity=".8" stroke-linecap="round"/>${kw(300,170,2.2)}</svg>`;
})();

G.dog=async s=>{
 total=12;s.innerHTML='';
 if(!await PX.boot(s))return;
 const P=PX,port=P.portrait,VW=P.VW,VH=P.VH,res=P.scale,D=PA.dogk;
 await P.load({hand:[hand,130],dogB:[dogSVG(0),340],dogT:[`<svg viewBox="-40 -70 56 76">${dogTail('')}</svg>`,56],
  bE:[D.bowl('#ff8fb5','#ffb3cc'),200],bF:[D.bowl('#ff8fb5','#ffb3cc',D.food),200],wE:[D.bowl('#5ab0e8','#9fd6ff'),200],wF:[D.bowl('#5ab0e8','#9fd6ff',D.water),200],stand:[D.stand,200],
  bag:[D.bag,170],jug:[PA.jug('#7fd0ff'),170],sponge:[D.sponge,190],shower:[D.shower,190],towel:[D.towel,260],tub:[D.tub,port?860:760],
  steth:[D.steth,190],syringe:[D.syringe,240],spoon:[D.spoon,220],plaster:[D.plaster,60],
  leash:[D.leash,170],pbag:[D.pbag,130],poop:[D.poop,90],bin:[D.bin,150],ball:[D.ball,80],tree:[D.tree,300],bush:[D.bush,220],lamp:[D.lamp,70],bench:[D.bench,280],house:[D.house,port?500:520]},res);
 if(!P.app)return;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const bark=()=>{tone(560,.08,'square',0,.07,300);tone(520,.1,'square',.13,.07,260)};
 const thump=()=>{tone(90,.14,'sine',0,.55,55);tone(80,.16,'sine',.2,.5,50)};
 const crunch=()=>tone(rnd(240,380),.05,'square',0,.05,120);
 const lap=()=>tone(rnd(700,900),.06,'sine',0,.12,400);
 /* sahne: arka planı ve katmanları temizle */
 const scene=async(key,svg,c1,c2,split)=>{
  if(P.world.alpha>0)await P.tween(P.world,{alpha:0},350);
  P.unhint();Object.values(P.layers).forEach(l=>l.removeChildren().forEach(c=>c.destroy({children:true})));
  const K=key+(port?'P':'L');await P.load({[K]:[svg(),VW]},res);if(!P.app)return false;
  const ext=new PIXI.Graphics().rect(-3000,-3000,VW+6000,split+3000).fill(c1).rect(-3000,split,VW+6000,VH+3000).fill(c2);P.layers.bg.addChild(ext);ext.zIndex=-1;
  P.sp(K,0,0,{ax:0,ay:0,layer:P.layers.bg});P.tween(P.world,{alpha:1},350);return true};
 /* köpek: ayakların ortası orijinde */
 const makeDog=(x,y,k)=>{const d=new PIXI.Container();d.x=x;d.y=y;d.scale.set(k);d._k=k;P.layers.mid.addChild(d);d.zIndex=20;
  d._legs=[[78,0xd2a866],[190,0xd2a866],[108,0xe8c486],[222,0xe8c486]].map(([lx,c])=>{const g=new PIXI.Graphics().roundRect(-15,0,30,72,14).fill(c).ellipse(0,72,19,11).fill(0xfff3dc);g.x=lx-170;g.y=-85;d.addChild(g);return g});
  const tail=P.sp('dogT',-122,-115,{w:56,ax:.714,ay:.92,layer:d});
  P.sp('dogB',-170,-255,{w:340,ax:0,ay:0,layer:d});
  d._lids=[[68,-171,0xf8e3b8],[100,-175,0xf6dfae]].map(([lx,ly,c])=>{const g=new PIXI.Graphics().circle(0,0,11).fill(c).moveTo(-8,1).quadraticCurveTo(0,8,8,1).stroke({width:3,color:0x2b1a14,cap:'round'});g.x=lx;g.y=ly;g.scale.y=0;d.addChild(g);return g});
  d._dirt=new PIXI.Graphics();d.addChild(d._dirt);d._fx=new PIXI.Container();d.addChild(d._fx);
  P.on(()=>{if(tail.destroyed)return;tail.rotation=Math.sin(P.t*(d._happy?.032:.012))*(d._happy?.55:.3)});
  (async()=>{while(P.app&&!d.destroyed){await P.wait(2200+Math.random()*2600);if(d.destroyed||d._sleep)break;d._lids.forEach(l=>l.scale.y=1);await P.wait(130);if(d.destroyed||d._sleep)break;d._lids.forEach(l=>l.scale.y=0)}})();
  d.pt=(lx,ly)=>P.world.toLocal(d.toGlobal(new PIXI.Point(lx,ly)));
  return d};
 const legs=(d,a)=>{const L=d._legs;L[0].rotation=L[3].rotation=a;L[1].rotation=L[2].rotation=-a};
 const walkTo=async(d,x,y,ms,sp=.02)=>{let ph=0;const off=P.on(dt=>{ph+=dt*sp;legs(d,Math.sin(ph)*.45)});await P.tween(d,{x,y},ms,'inOutSine');off();legs(d,0)};
 const happy=async(d,ms=1600)=>{d._happy=true;bark();const k=d._k,y=d.y;for(let i=0;i<2;i++){await P.tween(d,{y:y-40},180,'outCubic');await P.tween(d,{y},260,'outBounce')}
  P.emit(d.pt(80,-250).x,d.pt(80,-250).y,{n:6,shape:'heart',color:[0xff4d6d,0xff8fb5],size:30,speed:4,gravity:-.05,life:1100});P.wait(ms).then(()=>{d._happy=false})};
 const flyIn=async(sp,x,y)=>{sp.x=x+(port?700:800);sp.y=y-120;sp.rotation=.6;await P.arc(sp,x,y,120,650,-.6);P.squash(sp)};
 const flyOut=async sp=>{await P.arc(sp,VW+300,sp.y-200,160,700,2.5);sp.destroy()};
 const item=async(k,w,pos)=>{const it=P.sp(k,0,0,{w});it.zIndex=60;await flyIn(it,pos.x,pos.y);P.idle(it,.02,.003);return it};
 /* bir eşyayı bir hedefe sürükle */
 const dragTo=(it,tgt,r,o={})=>new Promise(ok=>{busy=false;P.hintDrag({x:it.x,y:it.y},tgt,900);
  P.drag(it,{near:sp=>dist({x:sp.x+(o.dx||0),y:sp.y+(o.dy||0)},tgt)<r,onNear:()=>{busy=true;P.unhint();it._noidle=true;ok()}})});
 /* sürükleyerek ovma: onMove her harekette çağrılır, bitince done() */
 const rub=(it,onMove,next)=>new Promise(ok=>{busy=false;P.hintDrag({x:it.x,y:it.y},next(),900);let fin=false,idle=0;
  const tk=P.on(dt=>{if(fin||it.destroyed){tk();return}if(it._held){idle=0;return}idle+=dt;if(idle>2500&&!P.last){idle=0;const n=next();if(n)P.hintDrag({x:it.x,y:it.y},n,0)}});
  P.drag(it,{onMove:(p,sp)=>{if(fin)return;P.unhint();onMove(sp,p,()=>{fin=true;busy=true;it._done=true;P.ticks.delete(it._follow);it._noidle=true;ok()})}})});
 const stream=(sp,fx,fy,color,ms,floor,size=12)=>{let t=0;const f=dt=>{t+=dt;if(sp.destroyed||t>ms){P.ticks.delete(f);return}const tw=sp.texture.width,th=sp.texture.height;const g=P.world.toLocal(sp.toGlobal(new PIXI.Point((fx-.5)*tw,(fy-.5)*th)));P.emit(g.x,g.y,{n:2,color,size,speed:2,angle:Math.PI/2,spread:.5,gravity:.5,life:700,floor,jx:12})};P.ticks.add(f)};

 const SKIP=+(new URLSearchParams(location.search).get('dog')||0);
 if(SKIP<1){
 /* ================= 1) BESLE ================= */
 const T=port?980:650;
 if(!await scene('room',()=>PA.room(VW,VH,T,port),0xffe2c6,0xe8946d,T-26))return;
 const K1=port?1.35:1.3,FY=port?1360:930;
 const HOME=port?{x:800,y:T-200}:{x:1330,y:T-60};
 const mouth=(k,r)=>({x:(Math.cos(r)*114+Math.sin(r)*127)*k,y:(Math.sin(r)*114-Math.cos(r)*127)*k});
 const TILT=.22,MO=mouth(K1,TILT);
 const bowls=[port?560:880,port?820:1160].map((x,i)=>{const y=FY+MO.y+14;const st=P.sp('stand',x,y+12,{w:200,ay:0});st.height=FY-y-4;st.zIndex=28;const b=P.sp(i?'wE':'bE',x,y,{w:200});b.zIndex=30;return b});
 const dog=makeDog(port?250:420,FY,K1);
 await P.wait(400);bark();P.squash(bowls[0],.1);
 const feed=async(bi,itemK,fill,eatSay,eatSfx,partCol,talk)=>{
  const b=bowls[bi];const it=await item(itemK,170,HOME);say(talk);
  await dragTo(it,{x:b.x,y:b.y-60},120);
  await P.tween(it,{x:b.x+50,y:b.y-150,rotation:-1.25},320,'outBack');sfx.pop();
  stream(it,bi?.08:.2,bi?.12:.08,partCol,950,b.y-10,bi?11:14);await P.wait(1000);
  P.swap(b,fill);P.squash(b,.15);P.burst(b.x,b.y-30,10);sfx.ok();flyOut(it);step();
  await walkTo(dog,b.x-MO.x+10,FY,900);await P.tween(dog,{rotation:TILT},300,'inOutSine');
  say(eatSay);for(let i=0;i<10;i++){eatSfx();await P.tween(dog,{rotation:TILT+.05},110);await P.tween(dog,{rotation:TILT},110);
   if(i%2)P.emit(b.x+rnd(-40,40),b.y-30,{n:2,color:partCol,size:10,speed:3,spread:1.6,gravity:.4,life:600})}
  P.swap(b,bi?'wE':'bE');await P.tween(dog,{rotation:0},300,'inOutSine');happy(dog)};
 await feed(0,'bag','bF','Ham ham! Karabaş mamasını yiyor.',crunch,[0x8a4a1e,0xd0843c],'Bu Karabaş, minik bir Kangal yavrusu! Karnı acıkmış. Mama paketini tut, mama kabına götür.');
 await P.wait(1300);
 await feed(1,'jug','wF','Şap şap! Karabaş su içiyor.',lap,[0x7fd0ff,0xbfe9ff],'Şimdi su verelim. Sürahiyi tut, su kabına götür.');
 await P.wait(1200);say('Karnı doydu! Şimdi banyo zamanı.');await walkTo(dog,dog.x+(port?700:900),FY,1400);await P.wait(600);

 }else{step();step()}
 if(SKIP<2){
 /* ================= 2) BANYO ================= */
 const fl2=port?1300:820;
 if(!await scene('bath',()=>PA.bath(VW,VH,fl2),0xb9e2ff,0x8fc9f0,fl2))return;
 const TW=port?860:760,TX=port?500:760,RIM=port?1040:610,K2=port?1.45:1.3;
 const wat=new PIXI.Graphics().ellipse(0,0,TW*.46,34).fill(0x8fd6ff).ellipse(0,-6,TW*.4,20).fill({color:0xffffff,alpha:.35});wat.x=TX;wat.y=RIM+12;P.layers.mid.addChild(wat);wat.zIndex=10;
 const tub=P.sp('tub',TX,RIM-34*TW/600,{w:TW,ay:0});tub.zIndex=40;
 const d2=makeDog(TX-30,RIM+60,K2);
 const HOME2=port?{x:800,y:420}:{x:1360,y:330};
 /* çamur lekeleri */
 const SP=[[-75,-118],[-20,-145],[30,-100],[-110,-100],[95,-205],[60,-130]];
 const mud=SP.map(([x,y],i)=>({x,y,r:16+(i%3)*5,on:1}));
 const drawMud=()=>{const g=d2._dirt;g.clear();mud.forEach(m=>{if(!m.on)return;g.ellipse(m.x,m.y,m.r*1.3,m.r).fill({color:0x8a5a2b,alpha:.85}).circle(m.x+m.r*.9,m.y+m.r*.5,m.r*.38).fill({color:0x8a5a2b,alpha:.85}).circle(m.x-m.r*.8,m.y-m.r*.6,m.r*.3).fill({color:0x8a5a2b,alpha:.85})})};
 drawMud();
 const foam=[];
 await P.wait(500);
 {const sp=await item('sponge',190,HOME2);say('Karabaş çamurlanmış! Süngeri tut, çamurların üstünde gezdir.');
  let last=0;
  await rub(sp,(p,_,fin)=>{const now=P.t;if(now-last>90){last=now;tone(rnd(300,420),.05,'triangle',0,.06)}
   mud.forEach(m=>{if(!m.on)return;const w=d2.pt(m.x,m.y);if(dist(w,p)<110){m.on=0;drawMud();sfx.pop();
    for(let i=0;i<4;i++){const f=new PIXI.Graphics().circle(0,0,rnd(12,22)).fill({color:0xffffff,alpha:.95}).circle(-5,-5,4).fill({color:0xdff3ff});f.x=m.x+rnd(-24,24);f.y=m.y+rnd(-18,18);d2._fx.addChild(f);f.scale.set(0);P.tween(f,{'scale.x':1,'scale.y':1},400,'outBack');foam.push(f)}
    P.emit(w.x,w.y,{n:8,shape:'soft',color:0xffffff,size:30,speed:3,gravity:-.03,life:700})}});
   if(mud.every(m=>!m.on))fin()},()=>{const m=mud.find(m=>m.on);return m&&d2.pt(m.x,m.y)});
  step();say('Köpük köpük oldu! Şimdi duşu tut, köpükleri durula.');happy(d2,1000);await flyOut(sp)}
 {const sh=await item('shower',190,HOME2);
  const on=P.on(()=>{if(sh.destroyed||!sh._held)return;const g=P.world.toLocal(sh.toGlobal(new PIXI.Point(0,(55/220-.5)*sh.texture.height)));P.emit(g.x+rnd(-50,50),g.y,{n:2,color:[0x7fd0ff,0xbfe9ff],size:10,speed:7,angle:Math.PI/2,spread:.3,gravity:.4,life:600})});
  await rub(sh,(q,_,fin)=>{const head={x:q.x,y:q.y-q.height*.5+q.height*55/220};if(Math.random()<.3)tone(rnd(900,1300),.04,'sine',0,.04);
   foam.forEach(f=>{if(f._gone)return;const w=d2.pt(f.x,f.y);if(Math.abs(w.x-head.x)<130&&w.y>head.y-60&&w.y-head.y<380){f._gone=1;P.tween(f,{alpha:0,y:f.y+40},300).then(()=>f.destroy());P.emit(w.x,w.y,{n:5,color:0xbfe9ff,size:10,speed:4,gravity:.4,life:500})}});
   if(foam.every(f=>f._gone))fin()},()=>{const f=foam.find(f=>!f._gone);if(!f)return null;const w=d2.pt(f.x,f.y);return{x:w.x,y:w.y-150}});
  on();step();await flyOut(sh)}
 {const tw=P.sp('towel',HOME2.x,HOME2.y,{w:260});tw.zIndex=60;await flyIn(tw,HOME2.x,HOME2.y);P.idle(tw,.02,.003);
  say('Pırıl pırıl! Şimdi havluya dokun, kurulayalım.');busy=false;P.hintTap({x:tw.x,y:tw.y});
  await new Promise(ok=>{const off=P.tapAny([tw],()=>{off();ok()},1.2)});busy=true;P.unhint();tw._noidle=true;sfx.tap();
  const c=d2.pt(-20,-150);await P.arc(tw,c.x,c.y,160,600,0);
  for(let i=0;i<4;i++){await P.tween(tw,{x:c.x+70,rotation:.15},150);await P.tween(tw,{x:c.x-70,rotation:-.15},150)}
  flyOut(tw);say('Silkelen Karabaş! Tertemiz oldun.');
  for(let i=0;i<10;i++){await P.tween(d2,{rotation:.07},55);await P.tween(d2,{rotation:-.07},55);const q=d2.pt(rnd(-120,120),rnd(-220,-60));P.emit(q.x,q.y,{n:4,color:[0x7fd0ff,0xbfe9ff],size:12,speed:9,spread:Math.PI*2,gravity:.35,life:600})}
  d2.rotation=0;for(let i=0;i<10;i++)P.wait(i*110).then(()=>{if(d2.destroyed)return;const q=d2.pt(rnd(-130,130),rnd(-230,-40));P.emit(q.x,q.y,{n:3,shape:'star',color:0xfff59a,size:20,speed:3,gravity:0,life:800})});
  step();await happy(d2);await P.wait(1400)}

 }else{step();step();step()}
 if(SKIP<3){
 /* ================= 3) VETERİNER ================= */
 say("Şimdi veterinere gidiyoruz. Karabaş'ı muayene edelim!");
 const fl3=port?1300:800;
 if(!await scene('vet',()=>D.vet(VW,VH,fl3),0xc9f2e6,0x8fc9e8,fl3))return;
 const TY=port?1150:700,TBX=port?480:720,TBW=port?820:720,K3=port?1.45:1.3;
 const tbl=new PIXI.Graphics().roundRect(-TBW/2,0,TBW,36,14).fill(0xe6edf3).roundRect(-TBW/2,0,TBW,10,5).fill({color:0xffffff,alpha:.8}).rect(-TBW/2+60,36,26,fl3+40-TY).fill(0xa9b6c2).rect(TBW/2-86,36,26,fl3+40-TY).fill(0xa9b6c2);tbl.x=TBX;tbl.y=TY;P.layers.mid.addChild(tbl);tbl.zIndex=5;
 const mat=new PIXI.Graphics().roundRect(-TBW*.38,-8,TBW*.76,16,8).fill(0x7ad6b0);mat.x=TBX;mat.y=TY;P.layers.mid.addChild(mat);mat.zIndex=6;
 const d3=makeDog(TBX-30,TY,K3);
 const HOME3=port?{x:800,y:520}:{x:1330,y:480};
 await P.wait(900);
 {const it=await item('steth',190,HOME3);say("Önce kalbini dinleyelim. Stetoskobu tut, Karabaş'ın göğsüne götür.");
  const ch=d3.pt(40,-85);await dragTo(it,ch,120,{dx:it.width*.2,dy:it.height*.3});
  await P.tween(it,{x:ch.x-it.width*.2,y:ch.y-it.height*.3,rotation:0},250);
  say('Küt küt! Kalbi çok güzel atıyor.');
  for(let i=0;i<3;i++){thump();P.emit(ch.x,ch.y-40,{n:3,shape:'heart',color:0xff4d6d,size:36,speed:3,gravity:-.06,life:900});P.squash(it,.08);await P.wait(800)}
  step();await flyOut(it)}
 {const it=await item('syringe',240,HOME3);say("Şimdi aşı zamanı. Aşı köpekleri hastalıklardan korur. Aşıyı tut, Karabaş'ın sırtına götür.");
  const bk=d3.pt(-30,-150);await dragTo(it,{x:bk.x,y:bk.y-30},130,{dx:it.width*.4});
  await P.tween(it,{x:bk.x-it.width*.45,y:bk.y-20,rotation:.5},250);await P.tween(it,{x:bk.x-it.width*.4},300);
  tone(700,.15,'sine',0,.1,500);await P.wait(300);flyOut(it);
  const pl=P.sp('plaster',-30,-150,{w:60,layer:d3});pl.rotation=-.3;P.popIn(pl,500);P.burst(bk.x,bk.y,10);
  say('Aşı oldu! Karabaş çok cesur. Bir yara bandı yapıştırdık.');step();await happy(d3);await P.wait(2200)}
 {const it=await item('spoon',220,HOME3);say('Şimdi şurubunu içsin. Kaşığı tut, ağzına götür.');
  const mo=d3.pt(120,-128);await dragTo(it,mo,120,{dx:-it.width*.3});
  await P.tween(it,{x:mo.x+it.width*.32,y:mo.y,rotation:0},250);for(let i=0;i<3;i++){lap();await P.wait(220)}
  P.emit(mo.x,mo.y,{n:10,shape:'heart',color:[0xff8fb5,0xb07cff],size:26,speed:5,gravity:-.04,life:900});
  flyOut(it);say('Şurubunu içti! Karabaş sapasağlam.');step();await happy(d3);await P.wait(2400)}

 }else{step();step();step()}
 /* ================= 4) PARKTA GEZİNTİ ================= */
 say("Hadi parka gidelim! Önce tasmayı tut, Karabaş'ın boynuna tak.");
 if(!await scene('park',()=>PA.meadow(VW,VH,{rail:1}),0x8fd8ff,0x6cc04a,VH*.6))return;
 const PY=port?1330:880,DX=port?430:640,K4=port?1.2:1.05;
 const path=new PIXI.Graphics().rect(-3000,PY-70,VW+6000,110).fill(0xf2d6a2).rect(-3000,PY-70,VW+6000,8).fill({color:0xffffff,alpha:.6});P.layers.bg.addChild(path);
 const strip=new PIXI.Container();P.layers.mid.addChild(strip);strip.zIndex=2;strip.sortableChildren=true;
 const D1=1100,D2=2300,D3=3500;
 for(let x=-200;x<D3+VW+600;x+=430){if(x>D3+DX-200&&x<D3+DX+(port?600:900))continue;const k=((x/430)|0)%4;const key=['tree','bush','lamp','tree'][(k+4)%4];const sp=P.sp(key,x+rnd(-40,40),PY-110,{w:key==='tree'?280:key==='bush'?220:70,ay:1,layer:strip});sp.zIndex=1}
 for(let x=0;x<D3+VW+600;x+=150){const t=new PIXI.Graphics().ellipse(0,0,rnd(14,26),rnd(6,10)).fill({color:0xd9b67a,alpha:.8});t.x=x+rnd(-30,30);t.y=PY+rnd(-50,20);strip.addChild(t)}
 const bin=P.sp('bin',(port?860:1300)+D1,PY-60,{w:150,ay:1,layer:strip});bin.zIndex=3;
 const bench=P.sp('bench',(port?820:1250)+D2,PY-70,{w:280,ay:1,layer:strip});bench.zIndex=3;
 const house=P.sp('house',DX+D3+(port?300:520),PY-40,{w:port?500:520,ay:1,layer:strip});house.zIndex=2;
 const d4=makeDog(DX,PY,K4);d4.zIndex=20;
 const HOME4=port?{x:800,y:780}:{x:1330,y:420};
 /* tasma ve el */
 const HAND={x:port?40:90,y:PY-(port?380:330)};
 const arm=new PIXI.Graphics().moveTo(-200,HAND.y+120).lineTo(HAND.x,HAND.y).stroke({width:56,color:0x7a3ff0,cap:'round'}).circle(HAND.x,HAND.y,30).fill(0xffd0a8);arm.alpha=0;P.layers.top.addChild(arm);
 const lsh=new PIXI.Graphics();P.layers.top.addChild(lsh);let leashOn=false;
 P.on(()=>{if(lsh.destroyed)return;lsh.clear();if(!leashOn)return;const c=d4.pt(56,-105);const mx=(c.x+HAND.x)/2,my=(c.y+HAND.y)/2+50;lsh.moveTo(HAND.x,HAND.y).quadraticCurveTo(mx,my,c.x,c.y).stroke({width:9,color:0xe8343a,cap:'round'})});
 await P.wait(500);
 {const it=await item('leash',170,HOME4);const col=d4.pt(56,-105);await dragTo(it,col,120);
  await P.tween(it,{x:col.x,y:col.y,'scale.x':0,'scale.y':0},300,'inCubic');it.destroy();P.tween(arm,{alpha:1},300);leashOn=true;sfx.ok();P.burst(col.x,col.y,10);step();happy(d4)}
 /* yürüme: dokun ya da basılı tut */
 let walking=false,hold=false,until=0,goal=D1,ph=0,arrived=null;
 const dn=()=>{if(!walking)return;hold=true;until=P.t+700;P.unhint()},up=()=>{hold=false};
 P.app.stage.on('pointerdown',dn);P.app.stage.on('pointerup',up);P.app.stage.on('pointerupoutside',up);
 P.on(dt=>{if(!walking||d4.destroyed)return;if(hold)until=P.t+250;
  if(P.t<until){strip.x=Math.max(-goal,strip.x-dt*.42);ph+=dt*.018;legs(d4,Math.sin(ph)*.45);d4.y=PY-Math.abs(Math.sin(ph))*6;if(Math.random()<.05)tone(rnd(200,260),.05,'triangle',0,.05)}
  else{legs(d4,0);d4.y=PY}
  if(strip.x<=-goal){walking=false;legs(d4,0);d4.y=PY;const a=arrived;arrived=null;a&&a()}});
 const walk=(g,txt)=>new Promise(ok=>{goal=g;arrived=ok;walking=true;busy=false;say(txt);P.hintTap({x:DX+260,y:PY-200})});
 await walk(D1,'Tasma takıldı! Yürümek için ekrana basılı tut.');
 /* kaka */
 busy=true;P.unhint();await P.tween(d4,{rotation:.08},300);await P.tween(d4,{rotation:0},300);P.squash(d4,.1);
 const pp=P.sp('poop',DX-150*K4-strip.x,PY-4,{w:90,ay:1,layer:strip});pp.zIndex=6;P.popIn(pp,500);tone(200,.2,'sine',0,.12,120);
 await P.wait(600);
 {const it=await item('pbag',130,HOME4);say('Karabaş kakasını yaptı. Poşeti tut, kakanın üstüne götür.');
  const pw=()=>({x:pp.x+strip.x,y:pp.y-45});await dragTo(it,pw(),110);
  await P.tween(it,{x:pw().x,y:pw().y-30},200);await P.tween(pp,{'scale.x':0,'scale.y':0,y:pp.y-40},300,'inCubic');pp.destroy();sfx.pop();P.squash(it,.2);
  const bw={x:bin.x+strip.x,y:bin.y-bin.height};await P.arc(it,bw.x,bw.y+20,220,700,3);it.destroy();P.squash(bin,.12);sfx.ok();P.burst(bw.x,bw.y,12);
  say('Aferin! Parkı temiz tuttuk. Hadi yürümeye devam!');step();await P.wait(2500)}
 await walk(D2,'Yürümek için ekrana basılı tut.');
 /* top */
 busy=true;P.unhint();
 {const bx=DX+(port?250:300),b=P.sp('ball',bx,PY-40,{w:80});b.zIndex=25;P.popIn(b,500);await P.wait(300);bark();
  say('Bir top buldu! Topa dokun, uzağa at.');busy=false;P.hintTap({x:b.x,y:b.y});
  await new Promise(ok=>{const off=P.tapAny([b],()=>{off();ok()},1.8)});busy=true;P.unhint();sfx.pop();
  const far=port?880:1400;await P.arc(b,far,PY-40,port?380:320,900,8);P.squash(b,.3);
  say('Getir Karabaş, getir!');d4._happy=true;bark();await walkTo(d4,far-150*K4,PY,800,.04);
  b.destroy();const mb=P.sp('ball',122,-122,{w:80/K4*.75,layer:d4});
  d4.scale.x=-K4;await walkTo(d4,DX,PY,900,.04);d4.scale.x=K4;mb.destroy();
  const b2=P.sp('ball',DX+170*K4,PY-30,{w:80});b2.zIndex=25;P.squash(b2,.3);sfx.ok();d4._happy=false;
  say('Topu getirdi! Hadi yürümeye devam.');step();await happy(d4);await P.wait(1600);P.tween(b2,{alpha:0},400).then(()=>b2.destroy())}
 await walk(D3,'Yürümek için ekrana basılı tut.');
 /* eve geldik: sev */
 busy=true;P.unhint();leashOn=false;P.tween(arm,{alpha:0},400);
 say('Eve geldik! Karabaş çok yoruldu. Elini üstünde gezdir, onu sev.');
 await new Promise(ok=>{let n=0,lt=0,down=false;const c=d4.pt(0,-130);busy=false;P.hintDrag({x:c.x-120,y:c.y},{x:c.x+120,y:c.y},800);
  const d=()=>{down=true},u=()=>{down=false};
  const mv=e=>{if(!down||n<0)return;const p=P.toWorld(e),b=d4.getBounds(),q=P.world.toLocal({x:b.x,y:b.y}),sc=P.world.scale.x;
   if(p.x<q.x||p.y<q.y||p.x>q.x+b.width/sc||p.y>q.y+b.height/sc)return;P.unhint();if(P.t-lt<110)return;lt=P.t;n++;d4._happy=true;
   P.emit(p.x,p.y,{n:2,shape:'heart',color:[0xff4d6d,0xff8fb5,0xb07cff],size:28,speed:4,gravity:-.06,life:900});tone(600+n*20,.08,'sine',0,.08);
   if(n>=18){n=-1;P.app.stage.off('pointerdown',d);P.app.stage.off('globalpointermove',mv);P.app.stage.off('pointerup',u);ok()}};
  P.app.stage.on('pointerdown',d);P.app.stage.on('globalpointermove',mv);P.app.stage.on('pointerup',u)});
 busy=true;step();d4._happy=false;d4._sleep=true;d4._lids.forEach(l=>P.tween(l,{'scale.y':1},400));
 say('Karabaş seni çok seviyor! İyi uykular Karabaş.');
 for(let i=0;i<4;i++)P.wait(i*700).then(()=>{if(!P.app||d4.destroyed)return;const z=new PIXI.Text({text:'z',style:{fontFamily:'Baloo 2, sans-serif',fontSize:70-i*8,fontWeight:'800',fill:0x7a3ff0}});const h=d4.pt(80,-260);z.x=h.x;z.y=h.y;P.layers.fx.addChild(z);P.tween(z,{y:h.y-220,x:h.x+80,alpha:0},2200).then(()=>z.destroy())});
 await P.wait(2600);P.confetti();sfx.win();await P.wait(2600);if(P.app)$('#win').classList.remove('hide');
};
