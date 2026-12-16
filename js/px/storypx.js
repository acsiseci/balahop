/* Masallar için PixiJS sahne oynatıcısı.
   Sahne SVG'si gizli bir DOM'da ölçülür; animasyon sınıfı taşıyan her öğe ayrı bir Pixi kabına,
   aradaki durağan çizimler de sırayı koruyan parçalara (doku) dönüştürülür. CSS animasyonları Pixi'de yeniden oynatılır. */
const PXS=(()=>{
 const S={ok:false,gen:0,cache:new Map(),root:null,offs:[],pv:null,scale:1};
 const AC=new Set(['pxa','mv','bob','sway','wave-hi','pop','shake','lid','rise','glow','glowbox','twk','spin','drift','sea','zz','flap','wag','fly3','late','gone','fade','drop','hop','toss','pass','scrub','tilt','rain','grow']);
 const ORIG={sway:[.5,1],'wave-hi':[.5,1],pop:[.5,1],shake:[.5,1],lid:[.5,.5],twk:[.5,.5],spin:[.5,.5],flap:[1,1],wag:[1,1],tilt:[0,1],grow:[.5,1]};
 const SKIP=new Set(['defs','linearGradient','radialGradient','clipPath','mask','pattern','symbol','style','title','filter']);
 const INH=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','font-family','font-size','font-weight','text-anchor'];
 let css=null;
 const dpr=()=>Math.min(2,devicePixelRatio||1);
 const sec=v=>{v=(v||'').trim();if(!v)return null;const n=parseFloat(v);return isNaN(n)?null:/ms$/.test(v)?n/1000:n};
 const px=v=>{const n=parseFloat((v||'').trim());return isNaN(n)?0:n};
 const E=PX.EASE;
 /* --- ölçüm + parçalama --- */
 const build=async(markup)=>{
  if(!css){css=document.createElement('style');css.textContent='.pxs-m *{animation:none!important}';document.head.appendChild(css)}
  const host=document.createElement('div');host.style.cssText='position:fixed;left:-30000px;top:0;width:1600px;height:900px;visibility:hidden;pointer-events:none;overflow:hidden';
  host.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" class="pxs-m" width="1600" height="900" style="overflow:visible">${markup}</svg>`;
  document.body.appendChild(host);const svg=host.firstElementChild;
  try{
   svg.querySelectorAll('.arm-up').forEach(e=>{const b=e.getBBox();e.classList.remove('arm-up');e.setAttribute('transform',`rotate(-160 ${b.x+b.width/2} ${b.y})`)});
   const sr=svg.getBoundingClientRect();let cid=0;
   const isA=e=>[...e.classList].some(c=>AC.has(c));
   const mk=(el,M)=>({el,M,items:[],chunks:[]});
   const root=mk(svg,new DOMMatrix());
   const walk=(el,node,st)=>{for(const ch of el.children){const tg=ch.tagName;if(SKIP.has(tg))continue;
     if(ch!==svg&&isA(ch)){st.cur=null;const m=ch.getCTM();const n=mk(ch,new DOMMatrix([m.a,m.b,m.c,m.d,m.e,m.f]));node.items.push({n});if(tg==='g'&&ch.children.length)walk(ch,n,{cur:null});else{const c={id:'c'+(cid++),leaves:[ch]};ch.setAttribute('data-pxc',c.id);n.items.push({c});n.chunks.push(c)}continue}
     if(tg==='g'&&ch.children.length){walk(ch,node,st);continue}
     if(tg==='g')continue;
     if(!st.cur){st.cur={id:'c'+(cid++),leaves:[]};node.items.push({c:st.cur});node.chunks.push(st.cur)}
     ch.setAttribute('data-pxc',st.cur.id);st.cur.leaves.push(ch)}};
   walk(svg,root,{cur:null});
   /* her düğüm için geometri ve animasyon bilgisi */
   const jobs=[];
   const prep=(node,parent)=>{
    const el=node.el;
    if(parent){const T=parent.M.inverse().multiply(node.M),b=el.getBBox(),cl=[...el.classList].filter(c=>AC.has(c));const o=cl.map(c=>ORIG[c]).find(Boolean);
     const O=o?{x:b.x+o[0]*b.width,y:b.y+o[1]*b.height}:{x:0,y:0};const cs=getComputedStyle(el);
     const v=k=>cs.getPropertyValue(k);
     node.g={T,O,cl,op:parseFloat(el.getAttribute('opacity')||'1'),
      d:sec(v('--d'))??0,t:sec(v('--t')),ad:sec(el.style.animationDelay)??0,
      fx:px(v('--fx')),fy:px(v('--fy')),tx:px(v('--tx')),ty:px(v('--ty')),ax:px(v('--ax')),ay:px(v('--ay')),bx:px(v('--bx')),by:px(v('--by')),cx:px(v('--cx')),cy:px(v('--cy')),pp:v('--px').trim()?px(v('--px')):800,ph:Math.random()*6}}
    /* miras alınan sunum öznitelikleri */
    let wrap='';if(el!==svg){const seen={};let a=el;while(a&&a!==svg.parentNode){INH.forEach(k=>{if(!(k in seen)&&a.getAttribute&&a.getAttribute(k)!=null)seen[k]=a.getAttribute(k)});a=a.parentNode}wrap=Object.entries(seen).map(([k,x])=>`${k}="${x}"`).join(' ')}
    const inv=node.M.inverse(),ns=Math.hypot(node.M.a,node.M.b)||1;
    node.chunks.forEach(c=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
     c.leaves.forEach(l=>{const r=l.getBoundingClientRect();if(!r.width&&!r.height)return;[[r.left,r.top],[r.right,r.top],[r.left,r.bottom],[r.right,r.bottom]].forEach(([X,Y])=>{const p=inv.transformPoint(new DOMPoint(X-sr.left,Y-sr.top));x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y)})});
     if(x0>x1){c.empty=true;return}const pad=6/ns;c.b={x:x0-pad,y:y0-pad,w:x1-x0+pad*2,h:y1-y0+pad*2};
     const inner=el===svg?svg.innerHTML:el.innerHTML;
     c.svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${c.b.x} ${c.b.y} ${c.b.w} ${c.b.h}"><style>[data-pxc]:not([data-pxc="${c.id}"]){display:none}</style><g ${wrap}>${inner}</g></svg>`;c.ns=ns});
    node.items.forEach(it=>it.n&&prep(it.n,node))};
   prep(root,null);
   return root;
  }finally{host.remove()}
 };
 const raster=(c,res)=>new Promise(ok=>{let W=Math.max(2,Math.round(c.b.w*res)),H=Math.max(2,Math.round(c.b.h*res));const m=Math.max(W,H);if(m>4000){W=Math.round(W*4000/m);H=Math.round(H*4000/m)}
  const src=c.svg.replace('<svg ',`<svg width="${W}" height="${H}" `);const img=new Image();
  img.onload=()=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.getContext('2d').drawImage(img,0,0,W,H);c.tex=PIXI.Texture.from(cv);ok()};
  img.onerror=()=>{c.empty=true;ok()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)});
 const prepare=async(sc,key)=>{const k=key+'|'+(S.port?'P':'L');if(S.cache.has(k))return S.cache.get(k);
  const pr=(async()=>{const root=await build(sc.draw());const all=[];const res=S.scale*dpr();
   const coll=n=>{n.chunks.forEach(c=>{if(!c.empty)all.push(raster(c,res*c.ns))});n.items.forEach(it=>it.n&&coll(it.n))};coll(root);await Promise.all(all);return root})();
  S.cache.set(k,pr);return pr};
 /* --- Pixi ağacı + animasyon --- */
 const mount=(node,parentC,anims)=>{const C=new PIXI.Container();
  if(node.g){const{T,O}=node.g;const sx=Math.hypot(T.a,T.b),sy=(T.a*T.d-T.b*T.c)/(sx||1),rot=Math.atan2(T.b,T.a);
   C.pivot.set(O.x,O.y);const P0=T.transformPoint(new DOMPoint(O.x,O.y));C.position.set(P0.x,P0.y);C.scale.set(sx,sy);C.rotation=rot;C.alpha=node.g.op;
   anims.push({C,g:node.g,base:{x:P0.x,y:P0.y,sx,sy,r:rot,a:node.g.op}})}
  node.items.forEach(it=>{if(it.c){const c=it.c;if(c.empty||!c.tex)return;const s=new PIXI.Sprite(c.tex);s.x=c.b.x;s.y=c.b.y;s.width=c.b.w;s.height=c.b.h;C.addChild(s)}else mount(it.n,C,anims)});
  parentC.addChild(C);return C};
 const pp=(t,dur,del=0)=>{if(t<del)return 0;let p=(t-del)/dur;const k=Math.floor(p);p-=k;if(k%2)p=1-p;return E.inOutSine(p)};
 const loop=(t,dur,del=0)=>{if(t<del)return null;const p=(t-del)/dur;return p-Math.floor(p)};
 const once=(t,dur,del=0)=>Math.max(0,Math.min(1,(t-del)/dur));
 const D2R=Math.PI/180;
 const animate=(A,t)=>{const g=A.g,b=A.base;let dx=0,dy=0,k=1,r=0,a=1;
  for(const c of g.cl){switch(c){
   case 'mv':{const p=E.inOutSine(once(t,g.t??2,g.d));dx+=g.fx+(g.tx-g.fx)*p;dy+=g.fy+(g.ty-g.fy)*p;break}
   case 'pxa':{const f=Math.sin(t*2.6+g.ph);A._sy=1+.015*f;break}
   case 'bob':dy-=10*pp(t,.45);break;
   case 'sway':r+=(-4+8*pp(t,1.4,g.ad))*D2R;break;
   case 'wave-hi':r+=(-4+8*pp(t,.8,g.ad))*D2R;break;
   case 'pop':{const p=once(t,.8,g.d);k*=p<=0?0:E.outBack(p);break}
   case 'shake':if(t>.3&&t<.3+1.8)r+=(-5+10*pp(t,.18,.3))*D2R;break;
   case 'lid':{const p=E.outCubic(once(t,.6,2.1));dx-=120*p;dy-=220*p;r-=50*D2R*p;a*=1-p;break}
   case 'rise':{const p=once(t,2.2,g.d);const e=E.outCubic(p);dy+=40-220*e;a*=t<g.d?0:p<.4?p/.4:1-(p-.4)/.6;break}
   case 'glow':case 'glowbox':a*=1-.3*pp(t,.8);break;
   case 'twk':{if(t>=g.ad){const f=pp(t,1.2,g.ad);k*=.3+.8*f;a*=.3+.7*f}break}
   case 'spin':r+=2*Math.PI*(loop(t,14)||0);break;
   case 'drift':dx+=140*pp(t,16,g.ad);break;
   case 'sea':dx-=200*(loop(t,3,g.ad)||0);break;
   case 'zz':{const f=loop(t,2,g.ad)||0;a*=f<.5?f*2:2-2*f;dy+=20-60*f;break}
   case 'flap':r-=30*D2R*pp(t,.22);break;
   case 'wag':r-=30*D2R*pp(t,.3);break;
   case 'fly3':{const p=once(t,g.t??5);let x,y;if(p<.45){const e=E.inOutSine(p/.45);x=g.ax+(g.bx-g.ax)*e;y=g.ay+(g.by-g.ay)*e}else if(p<.55){x=g.bx;y=g.by}else{const e=E.inOutSine((p-.55)/.45);x=g.bx+(g.cx-g.bx)*e;y=g.by+(g.cy-g.by)*e}dx+=x;dy+=y;break}
   case 'late':a*=once(t,g.t??5)<.49?0:1;break;
   case 'gone':a*=t<g.d?1:Math.max(0,1-(t-g.d)/.2);break;
   case 'fade':{const s0=g.d+(g.t??1);a*=t<s0?1:Math.max(0,1-(t-s0)/.3);break}
   case 'drop':{const p=once(t,1.1,g.d);dy-=800*(1-E.outBack(p));break}
   case 'hop':dy-=40*pp(t,.6);break;
   case 'toss':{const f=loop(t,1.4)||0;dy-=200*E.inOutSine(f<.5?f*2:2-2*f);break}
   case 'pass':{const f=loop(t,3)||0,K=[[0,400,560],[1/6,g.pp,300],[1/3,800,560],[.5,g.pp,300],[2/3,1200,560],[5/6,g.pp,300],[1,400,560]];let i=0;while(i<K.length-2&&f>K[i+1][0])i++;const q=E.inOutSine((f-K[i][0])/(K[i+1][0]-K[i][0]));dx+=K[i][1]+(K[i+1][1]-K[i][1])*q;dy+=K[i][2]+(K[i+1][2]-K[i][2])*q;break}
   case 'scrub':{const f=pp(t,.3);dx+=60*f;dy-=10*f;break}
   case 'tilt':r+=25*D2R*pp(t,1.5);break;
   case 'rain':{const f=loop(t,1,g.ad);if(f==null){a=0;break}dy+=-20+100*f;a*=f<.3?f/.3:1-(f-.3)/.7;break}
   case 'grow':{const p=once(t,2.5,g.d);k*=E.outCubic(p);break}
  }}
  const T=g.T;A.C.position.set(b.x+T.a*dx+T.c*dy,b.y+T.b*dx+T.d*dy);A.C.scale.set(b.sx*k*(A._sy?2-A._sy:1),b.sy*k*(A._sy||1));A.C.rotation=b.r+r;A.C.alpha=b.a*a};
 /* --- yerleşim --- */
 S.fit=()=>{const P=PX;if(!P.app)return;const w=P.app.screen.width,h=P.app.screen.height;if(!w||!h)return;
  if(h/w<.75){const s=Math.max(w/1600,h/900);P.world.scale.set(s);P.world.x=(w-1600*s)/2;P.world.y=(h-900*s)/2;S.scale=s}
  else{const pv=S.pv||[300,1000],s=w/pv[1],vh=h/s,y0=915-vh;P.world.scale.set(s);P.world.x=-pv[0]*s;P.world.y=-y0*s;S.scale=s}};
 S.start=async host=>{S.stop();if(typeof PIXI==='undefined')return false;let ok=false;try{ok=await PX.boot(host)}catch(e){ok=false}if(!ok||!PX.app)return false;
  S.port=host.clientHeight/Math.max(1,host.clientWidth)>=.75;PX.app.renderer.on('resize',()=>{S.fit()});S.fit();S.ok=true;return true};
 S.show=async(story,i)=>{const P=PX;if(!P.app)return false;const sc=story.scenes[i],gen=++S.gen;S.pv=sc.pv;S.fit();
  let root;try{root=await prepare(sc,story.id+':'+i)}catch(e){console.warn('sahne hazırlanamadı',e);return false}
  if(gen!==S.gen||!P.app)return true;
  S.offs.forEach(f=>f());S.offs=[];const old=S.root;
  const anims=[],cam=new PIXI.Container(),C=mount(root,cam,anims);P.layers.mid.addChild(cam);
  const cx=S.pv&&S.port?S.pv[0]+S.pv[1]/2:800;cam.pivot.set(cx,700);cam.position.set(cx,700);cam.alpha=0;S.root=cam;const t0=P.t;
  const motes=[];for(let m=0;m<14;m++){const g=new PIXI.Graphics();for(let r=5;r>0;r--)g.circle(0,0,r*3).fill({color:0xffffff,alpha:.09});g.x=Math.random()*1600;g.y=Math.random()*820;g._v=.01+Math.random()*.02;g._p=Math.random()*6;cam.addChild(g);motes.push(g)}
  const tick=dt=>{if(cam.destroyed)return;const t=(P.t-t0)/1000;anims.forEach(A=>animate(A,t));cam.scale.set(1+.04*Math.min(1,t/14));
   motes.forEach(m=>{m.y-=m._v*(dt||16);m.x+=Math.sin(t+m._p)*.3;m.alpha=.5+.5*Math.sin(t*1.5+m._p);if(m.y<-20){m.y=840;m.x=Math.random()*1600}})};tick(0);
  S.offs.push(P.on(tick));P.tween(cam,{alpha:1},350);
  if(old&&!old.destroyed)P.tween(old,{alpha:0},350).then(()=>old.destroy({children:true}));
  if(i+1<story.scenes.length)setTimeout(()=>{if(gen===S.gen&&P.app)prepare(story.scenes[i+1],story.id+':'+(i+1)).catch(()=>{})},400);
  return true};
 S.stop=()=>{S.gen++;S.offs.forEach(f=>f());S.offs=[];S.root=null;S.ok=false;
  for(const pr of S.cache.values())pr.then(r=>{const d=n=>{n.chunks.forEach(c=>{if(c.tex){c.tex.destroy(true);c.tex=null}});n.items.forEach(it=>it.n&&d(it.n))};d(r)}).catch(()=>{});S.cache.clear()};
 return S;
})();
