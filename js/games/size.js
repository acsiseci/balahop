/* Büyük mü Küçük mü? */
G.size=s=>{
 total=6;const asks=shuf(['b','k','b','k','b','k']),items=shuf([...AN,...FR]);
 const round=()=>{
  const it=items[done],q=asks[done],bigLeft=Math.random()<.5;
  const btn=k=>`<button class="szb ${k}" data-k="${k}" aria-label="${k==='b'?'Büyük':'Küçük'}">${it.svg}</button>`;
  s.innerHTML=`<div class="floor"></div><div class="szrow">${bigLeft?btn('b')+btn('k'):btn('k')+btn('b')}</div>`;
  busy=false;say(q==='b'?'Büyük olanı bul!':'Küçük olanı bul!');
  s.querySelectorAll('.szb').forEach(el=>el.onclick=()=>{
   if(busy)return;const k=el.dataset.k;el.classList.remove('bnc','wig');void el.offsetWidth;
   if(k===q){busy=true;el.classList.add('bnc');sfx.ok();say(q==='b'?'Evet! Bu büyük!':'Evet! Bu küçük!');step();later(()=>done<total?round():win(),1700)}
   else{el.classList.add('wig');sfx.no();say(k==='b'?'Bu büyük. Küçük olanı bul!':'Bu küçük. Büyük olanı bul!')}
  });
 };
 round();
};
