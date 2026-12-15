/* Şekil Avı */
G.shp=s=>{
 total=5;const order=shuf(SH),cs=['#ff4d6d','#ffd23f','#3d6bff','#6cc04a','#ff8c1a','#8e44d9'];
 const round=()=>{
  const t=order[done],others=SH.filter(x=>x!==t),items=shuf([t,...shuf(others),pick(others)]),col=shuf(cs);
  s.innerHTML=`<div class="agrid">${items.map((x,i)=>`<button class="an sh" data-n="${x.n}" aria-label="${x.n}">${shape(x,col[i])}</button>`).join('')}</div>`;
  busy=false;say(`${t.a} bul!`);
  s.querySelectorAll('.an').forEach(el=>el.onclick=()=>{
   if(busy)return;const x=SH.find(z=>z.n===el.dataset.n);el.classList.remove('bnc','wig');void el.offsetWidth;
   if(x===t){busy=true;el.classList.add('bnc');sfx.ok();say(`Evet! Bu bir ${low(t.n)}!`);step();later(()=>done<total?round():win(),1800)}
   else{el.classList.add('wig');sfx.no();say(`Bu bir ${low(x.n)}. ${t.a} bul!`)}
  });
 };
 round();
};
