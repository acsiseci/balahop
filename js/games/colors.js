/* Renkli Sepetler */
G.col=s=>{
 total=6;const order=shuf(FR);
 const round=()=>{
  const f=order[done],bs=shuf([f,...shuf(FR.filter(x=>x!==f)).slice(0,2)]);
  s.innerHTML=`<div class="sun"></div><div class="fruit in" id="fruit">${f.svg}</div><div class="baskets">${bs.map(b=>`<button class="bk" data-n="${b.n}">${basket(b.c)}<span>${b.cn}</span></button>`).join('')}</div>`;
  busy=false;say(`${f.cn} ${f.n.toLocaleLowerCase('tr-TR')}! ${f.cn} sepet hangisi?`);
  s.querySelectorAll('.bk').forEach(el=>el.onclick=()=>{
   if(busy)return;const b=FR.find(x=>x.n===el.dataset.n);
   if(b===f){busy=true;sfx.ok();const fr=$('#fruit'),a=fr.getBoundingClientRect(),z=el.getBoundingClientRect();
    fr.style.transform=`translate(calc(-50% + ${z.left+z.width/2-(a.left+a.width/2)}px),${z.top+z.height*.3-(a.top+a.height/2)}px) scale(.35)`;
    say(praise());step();later(()=>done<total?round():win(),1500);
   }else{sfx.no();el.classList.remove('wig');void el.offsetWidth;el.classList.add('wig');say(`Bu ${b.cn.toLocaleLowerCase('tr-TR')} sepet. ${f.cn} sepeti bul!`)}
  });
 };
 round();
};
