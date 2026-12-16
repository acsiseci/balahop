/* PixiJS bakım oyunları: Giydir Beni, Dişleri Fırçala */
PA.bedroom=(W,H,fl)=>{let d='';for(let i=0;i<40;i++){const x=(i*173)%W,y=(i*97)%fl;d+=`<circle cx="${x}" cy="${y}" r="${8+(i%3)*4}" fill="#fff" opacity=".55"/>`}
let flags='';for(let i=0;i<9;i++){const x=W*.08+i*W*.1,y=60+Math.sin(i/8*Math.PI)*50;flags+=`<path d="M${x-24} ${y}h48l-24 46z" fill="${['#ff8fb5','#ffd23f','#7cc8ff','#8fd16a','#b07cff'][i%5]}"/>`}
 return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3e6"/><stop offset="1" stop-color="#fff0f6"/></linearGradient><linearGradient id="fw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b27e"/><stop offset="1" stop-color="#d0925c"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#wl)"/>${d}<path d="M${W*.04} 60q${W*.46}120 ${W*.92}0" stroke="#c97aa0" stroke-width="5" fill="none"/>${flags}
 <g transform="translate(${W*.84} ${fl*.42})"><rect x="-120" y="-130" width="240" height="250" rx="26" fill="#fff"/><rect x="-104" y="-114" width="208" height="218" rx="16" fill="#9fdcff"/><circle cx="50" cy="-50" r="34" fill="#ffd23f"/><ellipse cx="-36" cy="30" rx="50" ry="20" fill="#fff"/><ellipse cx="-6" cy="20" rx="36" ry="22" fill="#fff"/><rect x="-4" y="-114" width="8" height="218" fill="#fff"/><rect x="-104" y="-8" width="208" height="8" fill="#fff"/><path d="M-130 -140q60 60 0 270M130 -140q-60 60 0 270" fill="#ff8fb5" opacity=".85"/></g>
 <rect y="${fl}" width="${W}" height="${H-fl}" fill="url(#fw)"/>${Array.from({length:8},(_,i)=>`<rect x="0" y="${fl+i*46}" width="${W}" height="3" fill="#b97a48" opacity=".35"/>`).join('')}<rect y="${fl-14}" width="${W}" height="18" fill="#fff" opacity=".9"/></svg>`};
PA.bath=(W,H,fl)=>{let t='';for(let y=0;y<fl;y+=90)for(let x=0;x<W;x+=90)t+=`<rect x="${x+3}" y="${y+3}" width="84" height="84" rx="12" fill="${(x/90+y/90)%2?'#dff3ff':'#cfeaff'}"/>`;
 let b='';for(let i=0;i<16;i++){const x=(i*211)%W,y=(i*131)%fl,r=14+(i%4)*10;b+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".5" stroke="#fff" stroke-width="3"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.22}" fill="#fff"/>`}
 return `<svg viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#b9e2ff"/>${t}${b}<rect y="${fl}" width="${W}" height="${H-fl}" fill="#8fc9f0"/>${Array.from({length:Math.ceil(W/120)},(_,i)=>`<rect x="${i*120}" y="${fl}" width="3" height="${H-fl}" fill="#fff" opacity=".4"/>`).join('')}<rect y="${fl-12}" width="${W}" height="16" fill="#fff"/></svg>`};

/* ===== Giydir Beni ===== */
G.dress=async s=>{
 total=8;const PS=['hat','shirt','pants','shoes'];
 const NM={hat:['Şapka','Şapkayı taktık!','şapka'],shirt:['Tişört','Tişörtü giydik!','tişört'],pants:['Pantolon','Pantolonu giydik!','pantolon'],shoes:['Ayakkabılar','Ayakkabıları giydik!','ayakkabılar']};
 const col={hat:'#e8343a',shirt:'#3d6bff',pants:'#6cc04a',shoes:'#ff8c1a'};
 /* parça merkezleri ve dokunma alanları (çocuk viewBox 200x400) */
 const C={hat:[100,40,130,70],shirt:[100,190,150,160],pants:[100,310,90,100],shoes:[100,364,150,44]};
 const gr='<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9d9d9"/></linearGradient></defs>';
 const BASE={hat:'<path d="M50 64q50-66 100 0z"/><path d="M98 60h66q4 12-10 14h-56z"/>',shirt:'<path d="M58 124q42-16 84 0l34 34-20 24-16-14v96H60v-96l-16 14-20-24z"/>',pants:'<path d="M60 262h80l4 98h-36l-8-74-8 74H56z"/>',shoes:'<path d="M58 352h38q6 0 6 10v12H44q0-22 14-22z"/><path d="M142 352h-38q-6 0-6 10v12h56q0-22-14-22z"/>'};
 const DECO={hat:'<path d="M50 64q50-66 100 0" fill="none" stroke="#0002" stroke-width="4"/><path d="M58 52q42-16 84 0" stroke="#fff" stroke-opacity=".55" stroke-width="7" fill="none"/><circle cx="100" cy="16" r="9" fill="#fff"/><circle cx="80" cy="36" r="5" fill="#fff" opacity=".5"/>',
  shirt:'<path d="M84 120q16 14 32 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M100 172l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#fff" opacity=".85"/><path d="M66 150v100" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>',
  pants:'<rect x="60" y="262" width="80" height="12" fill="#0002"/><path d="M70 284q8 10 16 0M114 284q8 10 16 0" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none"/>',
  shoes:'<path d="M44 370h58M98 370h56" stroke="#fff" stroke-width="5"/><path d="M66 356l10 6M74 354l8 7M130 356l-10 6M122 354l-8 7" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'};
 const sv=(b)=>`<svg viewBox="0 0 200 400">${gr}${b}</svg>`;
 const tex={kidbody:[kidSVG({},{}),480]};
 PS.forEach(p=>{tex['pb_'+p]=[sv(`<g fill="url(#pg)">${BASE[p]}</g>`),480];tex['pd_'+p]=[sv(DECO[p]),480];tex['pi_'+p]=[`<svg viewBox="${PVB[p]}">${PIECE[p](col[p])}</svg>`,220]});
 COLS.forEach((c,i)=>tex['pot'+i]=[`<svg viewBox="0 0 120 130"><ellipse cx="60" cy="122" rx="44" ry="7" fill="#0002"/><path d="M18 40h84l-8 78q-1 6-8 6H34q-7 0-8-6z" fill="#fff" stroke="#e7d9ee" stroke-width="3"/><path d="M22 58h76l-5 58q-1 5-7 5H34q-6 0-7-5z" fill="${c.c}"/><ellipse cx="60" cy="40" rx="44" ry="12" fill="${c.c}" stroke="#fff" stroke-width="6"/><path d="M40 40q6 26 2 40" stroke="${c.c}" stroke-width="12" stroke-linecap="round"/><ellipse cx="48" cy="36" rx="12" ry="4" fill="#fff" opacity=".5"/>${PA.face(60,92,1)}</svg>`,170]);
 const g=await PG(s,{tex,bgo:{s1:'#ffd3e6',h2:'#d0925c'}});if(!g)return;const P=g.P,port=g.port,VW=g.VW,VH=g.VH;
 const fl=port?1080:760,BK='bedroom'+(port?'P':'L');await P.load({[BK]:[PA.bedroom(VW,VH,fl),VW]},g.res);if(!P.app)return;
 P.sp(BK,0,0,{ax:0,ay:0,layer:P.layers.bg});
 /* çocuk: ayakları orijinde olan kap */
 const kid=new PIXI.Container(),k=port?2.3:2.15;kid.x=port?500:560;kid.y=port?1230:940;kid._bs=k;kid.scale.set(k);P.layers.mid.addChild(kid);kid.zIndex=2;
 const rug=new PIXI.Graphics().ellipse(0,0,260,46).fill({color:0xffffff,alpha:.55}).ellipse(0,0,220,34).fill({color:0xff8fb5,alpha:.6});rug.x=kid.x;rug.y=kid.y-14;P.layers.bg.addChild(rug);
 P.sp('kidbody',-100,-400,{w:200,ax:0,ay:0,layer:kid});
 const lids=new PIXI.Graphics().ellipse(-16,0,8,8).fill(hexs(KSK)).ellipse(16,0,8,8).fill(hexs(KSK));lids.y=-322;lids.scale.y=0;lids.zIndex=10;kid.addChild(lids);
 (async()=>{while(P.app&&!lids.destroyed){await P.wait(2500+Math.random()*2500);if(lids.destroyed)break;lids.scale.y=1;await P.wait(130);if(lids.destroyed)break;lids.scale.y=0}})();
 const pc={};const Z={pants:1,shirt:2,shoes:3,hat:4};
 PS.forEach(p=>{const [cx,cy]=C[p],c=new PIXI.Container();c.x=cx-100;c.y=cy-400-(p==='hat'?14:0);c._bs=1;c.zIndex=Z[p];c.visible=false;
  const b=P.sp('pb_'+p,0,0,{w:200,ax:cx/200,ay:cy/400,layer:c}),d=P.sp('pd_'+p,0,0,{w:200,ax:cx/200,ay:cy/400,layer:c});b.tint=hexs(col[p]);c._b=b;c._p=p;
  const hit=new PIXI.Graphics().rect(-C[p][2]/2,-C[p][3]/2,C[p][2],C[p][3]).fill({color:0xffffff,alpha:.001});c.addChild(hit);
  kid.addChild(c);pc[p]=c});
 kid.sortableChildren=true;
 const wp=p=>({x:kid.x+(C[p][0]-100)*k,y:kid.y+(C[p][1]-400-(p==='hat'?14:0))*k});
 P.idle(kid,.012,.002);
 /* kıyafet tepsisi */
 const L=port?g.grid(4,4,1300,1560,40,VW-40):g.grid(4,2,170,920,1000,1540);
 const cards=PS.map((p,i)=>{const c=g.card('pi_'+p,L.pos[i].x,L.pos[i].y,Math.min(L.w,port?210:300),{shade:0xc0587f,k:.74});c._p=p;c.zIndex=5;return c});
 await g.popAll(cards);g.idleAll(cards);
 busy=false;say('Hadi çocuğu giydirelim! Bir kıyafete dokun.');
 const nudge=()=>{const r=cards.find(c=>!c._f&&!c.destroyed);P.ans=r?{x:r.x,y:r.y}:null;const my=++nudge.n;P.wait(7000).then(()=>{if(my===nudge.n&&r&&!r.destroyed&&!busy)P.hintTap({x:r.x+10,y:r.y+10})})};nudge.n=0;nudge();
 await new Promise(ok=>{const off=P.tapAny(cards,async c=>{c._f=1;busy=true;nudge.n++;P.unhint();P.ans=null;const p=c._p,t=wp(p);sfx.pop();
  c._noidle=1;P.tween(c,{'scale.x':.6,'scale.y':.6},700);await P.arc(c,t.x,t.y,260,700,.6);c.destroy();
  const pz=pc[p];pz.visible=true;pz.scale.set(0);P.tween(pz,{'scale.x':1,'scale.y':1},600,'outElastic');P.burst(t.x,t.y,16);P.squash(kid,.08);
  say(NM[p][1]);step();sfx.ok();await P.wait(900);busy=false;
  if(PS.every(x=>pc[x].visible)){off();ok()}else nudge()},1)});
 /* boyama */
 busy=true;await P.wait(700);P.squash(kid,.12);P.confetti();await P.wait(900);
 let sel='hat';const painted={};
 const pots=COLS.map((c,i)=>{const L2=port?g.grid(7,4,1270,1580,60,VW-60):g.grid(7,2,170,930,1040,1500);const pt=P.sp('pot'+i,L2.pos[i].x,L2.pos[i].y,{w:Math.min(L2.w,port?150:170)});pt._c=c;pt._i=i;pt.zIndex=5;return pt});
 await Promise.all(pots.map((pt,i)=>P.popIn(pt,600,i*70)));g.idleAll(pots);
 const ring=new PIXI.Graphics();kid.addChild(ring);ring.zIndex=9;
 const mark=()=>{const [cx,cy0,w,h]=C[sel],cy=cy0-(sel==='hat'?14:0);ring.clear().roundRect(cx-100-w/2-8,cy-400-h/2-8,w+16,h+16,18).stroke({width:4,color:0xffffff,alpha:.95}).roundRect(cx-100-w/2-8,cy-400-h/2-8,w+16,h+16,18).stroke({width:9,color:0xff4d8d,alpha:.35});ring.alpha=1};
 P.on(()=>{if(!ring.destroyed)ring.alpha=.65+Math.sin(P.t*.008)*.35});
 const pulse=p=>{const c=pc[p];P.tween(c,{'scale.x':1.08,'scale.y':1.08},140,'outCubic').then(()=>P.tween(c,{'scale.x':1,'scale.y':1},400,'outBack'))};
 const next=()=>{const un=PS.find(x=>!painted[x]);if(!un){P.ans=null;return}if(painted[sel]){P.ans=wp(un)}else{const pt=pots.find(q=>q._c.c!==col[sel]);P.ans={x:pt.x,y:pt.y}}
  const my=++nudge.n,a=P.ans;P.wait(7000).then(()=>{if(my===nudge.n&&!busy&&a)P.hintTap({x:a.x+10,y:a.y+10})})};
 mark();busy=false;say('Harika! Şimdi renkleri değiştirelim. Önce bir kıyafete, sonra bir renge dokun.');next();
 P.app.stage.on('pointertap',e=>{if(busy||!P.app||done>=total)return;const q=P.toWorld(e);
  for(const pt of pots){if(Math.abs(q.x-pt.x)<pt.width*.55&&Math.abs(q.y-pt.y)<pt.height*.55){paint(pt);return}}
  let best=null,bd=1e9;PS.forEach(p=>{const t=wp(p),[,,w,h]=C[p];if(Math.abs(q.x-t.x)<w*k*.5+16&&Math.abs(q.y-t.y)<h*k*.5+16){const d=Math.hypot(q.x-t.x,q.y-t.y);if(d<bd){bd=d;best=p}}});
  if(best){sel=best;P.unhint();sfx.tap();mark();pulse(best);say(NM[best][0]);next()}});
 const paint=async pt=>{P.unhint();const c=pt._c,from=pc[sel]._b.tint,to=hexs(c.c),p=sel;col[p]=c.c;sfx.ok();P.squash(pt,.15);
  const t=wp(p);P.emit(t.x,t.y,{n:22,color:to,size:18,speed:9,spread:Math.PI*2,gravity:.25,life:800});
  let u=0;const off=P.on(dt=>{u=Math.min(1,u+dt/350);if(pc[p].destroyed){off();return}pc[p]._b.tint=lerpc(from,to,u);if(u>=1)off()});pulse(p);
  say(`${c.n} ${NM[p][2]}!`);
  if(!painted[p]){painted[p]=1;step();if(done===total){busy=true;nudge.n++;P.ans=null;await P.wait(1800);P.squash(kid,.15);g.end();return}}
  next()};
};

/* ===== Dişleri Fırçala ===== */
G.brush=async s=>{
 total=AN.length;const shiny=new Set(),BC=[COLS[0],COLS[2],COLS[3],COLS[5],COLS[6]];let a=null,bc=null;
 const tex={germ:[`<svg viewBox="0 0 60 60"><path d="M30 6q8 0 10 6 8-2 10 6 6 4 2 12 6 6-2 12 0 8-10 8-4 6-10 4-6 4-12-2-8 0-10-8-8-4-4-12-6-8 2-12 2-8 10-8 4-6 14-6z" fill="#b5e04a" stroke="#6fa324" stroke-width="3"/><circle cx="22" cy="28" r="6" fill="#fff"/><circle cx="38" cy="28" r="6" fill="#fff"/><circle cx="23" cy="29" r="3" fill="#2b1a4f"/><circle cx="37" cy="29" r="3" fill="#2b1a4f"/><path d="M22 40q8 6 16 0" stroke="#2b1a4f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,70],
  tube:[tube,300],star:['<svg viewBox="0 0 40 40"><path d="M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#ffd23f" stroke="#fff" stroke-width="3"/></svg>',60]};
 AN.forEach((x,i)=>{tex['an'+i]=[x.svg,260];tex['bigan'+i]=[x.svg,900]});
 BC.forEach((c,i)=>{tex['tb'+i]=[tbrush(c.c),460];tex['tbp'+i]=[tbrush(c.c,1),460]});
 const g=await PG(s,{tex,bgo:{s1:'#cfeaff',h2:'#8fc9f0'}});if(!g)return;const P=g.P,port=g.port,VW=g.VW,VH=g.VH;
 const fl=port?1300:820,BK='bath'+(port?'P':'L');await P.load({[BK]:[PA.bath(VW,VH,fl),VW]},g.res);if(!P.app)return;
 P.sp(BK,0,0,{ax:0,ay:0,layer:P.layers.bg});
 let offs=[];const clear=()=>{offs.forEach(f=>f());offs=[];P.unhint();P.ans=null;P.layers.mid.removeChildren().forEach(c=>c.destroy({children:true}));P.layers.top.removeChildren().forEach(c=>c.destroy({children:true}))};
 const pickAnimal=async first=>{clear();
  const L=g.grid(6,port?2:3,port?330:250,port?1500:960);
  const cs=AN.map((x,i)=>{const c=g.card('an'+i,L.pos[i].x,L.pos[i].y,L.w,{shade:0x3d8bd0});c._a=x;
   if(shiny.has(x.n)){const st=P.sp('star',L.w*.36,-L.w*.36,{w:L.w*.28,layer:c});P.on(()=>{if(!st.destroyed)st.rotation=Math.sin(P.t*.004)*.3});c._bg.tint=0xfff6c8}return c});
  await g.popAll(cs);g.idleAll(cs);busy=false;
  say(first?'Kimin dişlerini fırçalayalım? Bir hayvan seç!':'Başka bir hayvan seç ya da geri tuşuyla çık.');
  for(;;){const right=cs.find(c=>!shiny.has(c._a.n));const{c,off}=await g.choose(cs,right);off();
   if(shiny.has(c._a.n)){busy=true;say('Bu hayvanın dişleri zaten parlıyor!');await g.wiggle(c);busy=false;continue}
   busy=true;a=c._a;c._noidle=1;await g.cheer(c);break}
  pickBrush()};
 const pickBrush=async()=>{clear();const ai=AN.indexOf(a);
  const head=g.card('an'+ai,VW/2,port?400:330,port?300:240,{shade:0x3d8bd0});P.popIn(head);P.idle(head,.02,.003);
  const bs=BC.map((c,i)=>{const x=port?VW/2:(i+.5)*VW/5,y=port?640+i*190:760;const b=P.sp('tb'+i,x,y,{w:port?560:330});b.rotation=port?0:-Math.PI/2.6;b._i=i;return b});
  await Promise.all(bs.map((b,i)=>P.popIn(b,600,i*80)));bs.forEach(b=>P.idle(b,.02,.003));busy=false;
  say(`${a.g} dişlerini fırçalayalım! Bir diş fırçası seç.`);
  const{c}=await new Promise(ok=>{P.ans={x:bs[0].x,y:bs[0].y};let tapped=0;P.wait(7000).then(()=>{if(!tapped&&P.app&&!bs[0].destroyed)P.hintTap({x:bs[0].x+10,y:bs[0].y+10})});const off=P.tapAny(bs,b=>{tapped=1;off();P.unhint();P.ans=null;ok({c:b})},1)});
  busy=true;bc=BC[c._i];c._noidle=1;sfx.ok();P.burst(c.x,c.y,18);say(`${bc.n} diş fırçası!`);
  bs.filter(b=>b!==c).forEach(b=>(b._noidle=1)&&P.tween(b,{alpha:0,'scale.x':0,'scale.y':0},300,'inCubic'));
  await P.tween(c,{x:VW/2,y:port?800:520,rotation:0,'scale.x':c._bs*1.2,'scale.y':c._bs*1.2},700,'outBack');c._bs*=1.2;await P.wait(900);paste(c._i)};
 const paste=async bi=>{clear();
  const br=P.sp('tb'+bi,port?VW/2:VW*.38,port?620:520,{w:port?620:640}),tb=P.sp('tube',port?VW/2:VW*.78,port?1050:520,{w:port?380:340});tb.rotation=port?-Math.PI/2:Math.PI;
  P.popIn(br);await P.popIn(tb,600,150);P.idle(br,.015,.003);busy=false;say('Şimdi diş macununu sür! Tüpe dokun.');
  P.hintTap({x:tb.x,y:tb.y});P.ans={x:tb.x,y:tb.y};
  await new Promise(ok=>{const off=P.tapAny([tb],()=>{off();ok()},1.1)});busy=true;P.unhint();P.ans=null;sfx.pop();
  await P.squash(tb,.3);const bx=br.x+br.width*.33,by=br.y-br.height*.42;
  P.emit(bx,by,{n:16,shape:'soft',color:0x9fd6ff,size:40,speed:4,gravity:.05,life:700});P.swap(br,'tbp'+bi);br.scale.set(br._bs);P.squash(br,.12);sfx.ok();
  await P.wait(1200);brushing(bi)};
 const brushing=async bi=>{clear();const ai=AN.indexOf(a);
  const hk=port?9:8.2,hd=new PIXI.Container();hd.x=VW/2;hd.y=port?760:540;hd.scale.set(hk);hd._bs=hk;P.layers.mid.addChild(hd);
  P.sp('bigan'+ai,0,0,{w:100,layer:hd});
  const m=new PIXI.Graphics().ellipse(0,23,27,15).fill(0x8a2a3a).stroke({width:1.5,color:0x2b1a4f}).ellipse(0,30,14,5).fill(0xff6f91);
  for(let i=0;i<6;i++){m.roundRect(-21.5+i*7.4,11,6.4,7.5,1.6).fill(0xffffff);m.roundRect(-21.5+i*7.4,28,6.4,7.5,1.6).fill(0xffffff)}hd.addChild(m);
  const spots=[[31,64],[40,66],[52,65],[63,64],[70,66],[35,81],[47,82],[58,81],[67,80]];
  const gs=spots.map(([x,y])=>{const q=P.sp('germ',x-50,y-50,{w:6.4,layer:hd});P.idle(q,.08,.008);return q});
  await P.popIn(hd,700);gs.forEach((q,i)=>P.popIn(q,500,i*60));
  const wpos=q=>({x:hd.x+q.x*hk,y:hd.y+q.y*hk});
  const brush=P.sp('tbp'+bi,VW*.82,port?1380:860,{w:port?440:420,ax:.82,ay:.25,layer:P.layers.top});brush.zIndex=50;let tx=brush.x,ty=brush.y,down=false,last=0;
  const rest={x:brush.x,y:brush.y};
  const live=()=>gs.filter(q=>!q._f);
  const hintNext=()=>{const l=live();if(!l.length)return;const A=wpos(l[0]),B=wpos(l[l.length>1?1:0]);P.hintDrag(A,B.x===A.x&&B.y===A.y?{x:A.x+60,y:A.y}:B,300)};
  let idleT=0;offs.push(P.on(dt=>{if(brush.destroyed)return;brush.x+=(tx-brush.x)*.45;brush.y+=(ty-brush.y)*.45;brush.rotation=down?Math.sin(P.t*.03)*.12:0;
   if(!down&&!busy){idleT+=dt;if(idleT>3500&&!P.last){hintNext()}}}));
  busy=false;say('Hadi fırçala! Fırçayı dişlerin üstünde gezdir.');hintNext();
  const mv=e=>{const p=P.toWorld(e);tx=p.x;ty=p.y;if(!down||busy)return;idleT=0;
   const now=Date.now();if(now-last>140){last=now;tone(rnd(500,700),.06,'triangle',0,.08)}
   if(Math.random()<.5)P.emit(p.x,p.y,{n:1,shape:'soft',color:0xffffff,size:34,speed:2,gravity:-.02,life:700,alpha:.9});
   live().forEach(q=>{const w=wpos(q);if(Math.hypot(w.x-p.x,w.y-p.y)<80){q._f=1;q._noidle=1;P.emit(w.x,w.y,{n:10,shape:'circle',color:0xffffff,size:14,speed:5,gravity:-.05,life:800});P.tween(q,{'scale.x':0,'scale.y':0,rotation:3},350,'inCubic')}});
   if(!live().length)clean()};
  const dn=e=>{if(busy)return;down=true;idleT=0;P.unhint();mv(e)},up=()=>{down=false;idleT=0;if(!busy){tx=rest.x;ty=rest.y}};
  P.app.stage.on('pointerdown',dn);P.app.stage.on('globalpointermove',mv);P.app.stage.on('pointerup',up);P.app.stage.on('pointerupoutside',up);
  offs.push(()=>{if(P.app){P.app.stage.off('pointerdown',dn);P.app.stage.off('globalpointermove',mv);P.app.stage.off('pointerup',up);P.app.stage.off('pointerupoutside',up)}});
  const clean=async()=>{busy=true;down=false;tx=rest.x+300;ty=rest.y+300;P.unhint();
   for(let i=0;i<10;i++)P.wait(i*120).then(()=>{if(!P.app||hd.destroyed)return;const x=hd.x+rnd(-24,24)*hk,y=hd.y+rnd(12,34)*hk;P.emit(x,y,{n:6,shape:'star',color:0xfff59a,size:22,speed:4,gravity:0,life:900})});
   P.squash(hd,.1);sfx.win();say('Pırıl pırıl dişler! Aferin!');shiny.add(a.n);step();await P.wait(2800);
   if(shiny.size===AN.length){say('Bütün hayvanların dişleri pırıl pırıl! Aferin sana!');P.confetti();await P.wait(2500);$('#win').classList.remove('hide')}
   else pickAnimal(false)}};
 pickAnimal(true);
};
