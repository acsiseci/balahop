/* Gölgeyi Bul */
G.shadow=s=>{
 total=6;const all=[...AN,...FR],order=shuf(all);
 const round=()=>{
  const it=order[done],ch=shuf([it,...shuf(all.filter(x=>x!==it)).slice(0,2)]);
  s.innerHTML=`<div class="fruit in">${it.svg}</div><div class="baskets">${ch.map(x=>`<button class="shd" data-n="${x.n}" aria-label="Gölge">${sil(x.svg)}</button>`).join('')}</div>`;
  busy=false;say(`${it.g} gölgesini bul!`);
  s.querySelectorAll('.shd').forEach(el=>el.onclick=()=>{
   if(busy)return;el.classList.remove('wig');void el.offsetWidth;
   if(el.dataset.n===it.n){busy=true;el.innerHTML=it.svg;el.classList.add('lit','bnc');sfx.ok();say('Evet! Buldun!');step();later(()=>done<total?round():win(),1800)}
   else{el.classList.add('wig');sfx.no();say('Bu başka bir gölge. Tekrar bak!')}
  });
 };
 round();
};
