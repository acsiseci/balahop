/* Balon Patlat */
const NUM=['','Bir','İki','Üç','Dört','Beş','Altı','Yedi','Sekiz','Dokuz','On'];
G.bal=s=>{
 total=10;
 const cs=['#ff4d6d','#ffd23f','#8e44d9','#ff8c1a','#3d6bff','#6cc04a','#ff8fb5'];
 s.innerHTML='<div class="cloud" style="left:8%;top:22%"></div><div class="cloud" style="right:6%;top:40%;transform:scale(.8)"></div><div class="hill" style="left:-10vw"></div><div class="hill" style="right:-14vw;background:#6cc04a"></div><div class="count" id="cnt"></div>';
 say('Balonları patlat! Hadi birlikte sayalım!');
 const spawn=()=>{
  if(done>=total)return;
  const b=document.createElement('button');b.className='bln';b.setAttribute('aria-label','Balon');
  b.style.left=rnd(4,82)+'%';b.style.animationDuration=rnd(6,9)+'s';b.innerHTML=balloon(pick(cs));
  b.onpointerdown=e=>{e.preventDefault();if(done>=total||b.classList.contains('boom'))return;
   b.classList.add('boom');sfx.pop();step();const n=$('#cnt');n.textContent=done;n.animate([{transform:'translate(-50%,-50%) scale(1.4)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:300});
   say(NUM[done]+(done===total?'! Hepsini patlattın!':''));
   setTimeout(()=>b.remove(),300);
   if(done===total){clearInterval(iv);later(win,900)}};
  b.onanimationend=e=>{if(e.target===b)b.remove()};
  s.appendChild(b);
 };
 spawn();later(spawn,500);later(spawn,1000);iv=setInterval(spawn,1000);
};
