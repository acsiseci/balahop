/* Sayı Treni */
const NW=['','Bir','İki','Üç','Dört','Beş'];
G.num=s=>{
 total=5;const ns=shuf([1,2,3,4,5]),WC=['#3d6bff','#ffd23f','#6cc04a','#ff8c1a','#8e44d9','#ff4d6d'];
 s.innerHTML='<div class="cloud" style="left:6%;top:24%"></div><div class="cloud" style="right:8%;top:38%;transform:scale(.7)"></div><div class="grass2"></div><div class="rail"></div><div class="train" id="train"></div><div class="nums" id="nums"></div>';
 const round=()=>{
  const n=ns[done],tr=$('#train'),ps=shuf(AN);
  tr.className='train';void tr.offsetWidth;tr.className='train in';
  tr.innerHTML=Array.from({length:n},(_,i)=>`<div class="wag">${wagon(WC[i],ps[i].svg)}</div>`).join('')+`<div class="loco">${loco}</div>`;
  const ch=shuf([n,...shuf([1,2,3,4,5].filter(x=>x!==n)).slice(0,2)]);
  $('#nums').innerHTML=ch.map(x=>`<button class="nb" data-n="${x}" aria-label="${x}"><b>${x}</b><span>${'<i></i>'.repeat(x)}</span></button>`).join('');
  busy=false;say('Trende kaç vagon var?');
 };
 $('#nums').onclick=e=>{
  const b=e.target.closest('.nb');if(!b||busy)return;const n=ns[done],x=+b.dataset.n;
  if(x!==n){sfx.no();b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig');say('Bir daha sayalım!');return}
  busy=true;sfx.ok();b.classList.add('ok');
  const ws=[...s.querySelectorAll('.wag')];
  ws.forEach((w,i)=>later(()=>{w.classList.remove('bnc');void w.offsetWidth;w.classList.add('bnc');sfx.tap();say(NW[i+1])},700+i*800));
  const t=700+n*800;
  later(()=>{say(`Evet! ${NW[n]} vagon!`);step()},t);
  later(()=>{[392,330].forEach((f,i)=>tone(f,.35,'square',i*.4,.08));$('#train').classList.add('go')},t+1600);
  later(()=>done<total?round():win(),t+3000);
 };
 busy=true;say('Çuf çuf! Sayı treni geldi!');later(round,2200);
};
