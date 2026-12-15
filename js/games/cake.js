/* Pasta Yapalım */
G.cake=s=>{
 total=8;
 const ings=[
  {svg:milk,t:'Sütü dökelim! Bir bardak süt.',l:'1 bardak süt',c:'#ffffff'},
  {svg:egg,t:'İki yumurta ekleyelim!',l:'2 yumurta',n:2,c:'#ffe7a3'},
  {svg:flour,t:'Şimdi un ekleyelim!',l:'Un',c:'#fff2d8'},
  {svg:sugar,t:'Biraz da şeker!',l:'Şeker',c:'#fff6e6'}
 ];
 const FL=[{n:'Çikolata',a:'Çikolatalı',c:'#8a5233'},{n:'Çilek',a:'Çilekli',c:'#ff8fb5'},{n:'Limon',a:'Limonlu',c:'#ffe066'}];
 s.innerHTML='<div class="table"></div><div class="shelf"></div><button class="bowl" id="bowl" aria-label="Kase"></button><button class="ing" id="ing" aria-label="Malzeme"></button><div class="tag" id="tag"></div><div class="opts hide" id="opts"></div>';
 const bw=$('#bowl'),ing=$('#ing'),tag=$('#tag');
 let lvl=0,col='#fff',i=0,c=0,mode='ing',flav=null,deco='',taps=0;
 const drawBowl=()=>{bw.innerHTML=bowl(lvl,col)};
 drawBowl();
 function showIng(){const g=ings[i];c=0;ing.innerHTML=g.svg;ing.className='ing in';tag.textContent=g.l;say(g.t);hint(ing)}
 ing.onclick=()=>{
  if(busy||mode!=='ing')return;const g=ings[i],need=g.n||1;busy=true;c++;unhint();sfx.pop();ing.className='ing pour';
  if(need>1)say(c===1?'Bir!':'İki!');
  later(()=>{lvl+=1/need;col=g.c;drawBowl();
   later(()=>{busy=false;
    if(c<need){ing.className='ing in';hint(ing);return}
    step();i++;
    if(i<ings.length)showIng();
    else{mode='stir';ing.classList.add('hide');tag.classList.add('hide');col='#fff0cc';drawBowl();say('Şimdi karıştır! Kaseye dokun.');hint(bw)}
   },350)},650);
 };
 bw.onclick=()=>{
  if(busy||mode!=='stir')return;taps++;sfx.tap();unhint();
  const sp=$('#spoon');sp.style.transform=`rotate(${taps%2?-30:30}deg)`;
  col=['#fff0cc','#ffe7b0','#ffdf9a','#ffd98a'][taps];drawBowl();$('#spoon').style.transform=`rotate(${taps%2?-30:30}deg)`;
  if(taps<3){say(['Bir!','İki!','Üç!'][taps-1]);return}
  say(praise());step();mode='flav';busy=true;
  later(()=>{busy=false;const o=$('#opts');o.innerHTML=FL.map((f,k)=>`<button class="opt" data-k="${k}"><i style="background:${f.c}"></i>${f.n}</button>`).join('');o.classList.remove('hide');bw.classList.add('hide');say('Hangi pastayı yapalım? Çikolata mı, çilek mi, limon mu?')},1100);
 };
 $('#opts').onclick=e=>{
  const b=e.target.closest('.opt');if(!b||busy||mode!=='flav')return;
  flav=FL[+b.dataset.k];sfx.ok();step();busy=true;$('#opts').classList.add('hide');say(flav.a+' pasta! Fırına veriyoruz.');
  later(()=>{busy=false;mode='deco';taps=0;const k=document.createElement('button');k.className='cakebox in';k.id='cake';k.setAttribute('aria-label','Pasta');s.appendChild(k);drawCake(1);say('Pastayı süsleyelim! Pastaya dokun.');hint(k);
   k.onclick=cakeTap},1500);
 };
 const drawCake=fl=>{$('#cake').innerHTML=cake(flav.c,deco,fl);const h=$('#hand');if(h&&mode!=='deco'&&mode!=='candle')h.remove()};
 function cakeTap(){
  if(busy)return;const k=$('#cake');
  if(mode==='deco'){
   taps++;sfx.pop();unhint();
   const cs=['#ff4d8d','#ffd23f','#5ab0e8','#6cc04a','#b07cff'];
   for(let j=0;j<5;j++){const top=Math.random()<.5,x=top?rnd(52,168):rnd(36,184),y=top?rnd(84,112):rnd(134,174);deco+=`<rect x="${x}" y="${y}" width="11" height="4" rx="2" fill="${pick(cs)}" transform="rotate(${rnd(0,180)|0} ${x} ${y})"/>`}
   const x=rnd(60,160),y=rnd(70,100);deco+=`<path d="M${x} ${y}q-8-2-8 6t8 10q8-2 8-10t-8-6z" fill="#ff3b5c"/><path d="M${x-4} ${y-1}l4-4 4 4" stroke="#3a9a3a" stroke-width="3" fill="none"/>`;
   drawCake(1);
   if(taps<4){say(['Bir!','İki!','Üç!'][taps-1]);return}
   step();mode='candle';say('Çok güzel oldu! Şimdi mumu üfle! Ateşe dokun.');hint(k);return;
  }
  if(mode==='candle'){mode='end';unhint();sfx.tap();drawCake(0);step();later(win,500)}
 }
 showIng();
};
