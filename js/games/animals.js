/* Hayvanları Bul */
G.ani=s=>{
 total=6;const order=shuf(AN);
 s.innerHTML=`<div class="agrid">${shuf(AN).map(a=>`<button class="an" data-n="${a.n}" aria-label="${a.n}">${a.svg}</button>`).join('')}</div>`;
 const ask=()=>{busy=false;const a=order[done];say(`${a.n} nerede? ${a.s}`)};
 s.querySelectorAll('.an').forEach(el=>el.onclick=()=>{
  if(busy)return;const a=order[done],x=AN.find(z=>z.n===el.dataset.n);
  el.classList.remove('bnc','wig');void el.offsetWidth;
  if(x===a){busy=true;el.classList.add('bnc');sfx.ok();say(`Evet! ${a.n}! ${a.s}`);step();later(()=>done<total?ask():win(),2000)}
  else{el.classList.add('wig');sfx.no();say(`Bu ${x.n.toLocaleLowerCase('tr-TR')}. ${x.s}`)}
 });
 ask();
};
