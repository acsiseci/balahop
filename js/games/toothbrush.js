/* Dişleri Fırçala: hayvan seç, fırça seç, macun sür, fırçala */
G.brush=s=>{
 total=AN.length;const shiny=new Set(),BC=[COLS[0],COLS[2],COLS[3],COLS[5],COLS[6]];let a=null,bc=null;
 const pickAnimal=first=>{
  s.innerHTML=`<div class="agrid">${AN.map(x=>`<button class="an ${shiny.has(x.n)?'shiny':''}" data-n="${x.n}" aria-label="${x.n}">${x.svg}${shiny.has(x.n)?'<span class="badge">★</span>':''}</button>`).join('')}</div>`;
  busy=false;say(first?'Kimin dişlerini fırçalayalım? Bir hayvan seç!':'Başka bir hayvan seç ya da geri tuşuyla çık.');
  s.querySelectorAll('.an').forEach(el=>el.onclick=()=>{
   if(busy)return;const x=AN.find(z=>z.n===el.dataset.n);el.classList.remove('wig','bnc');void el.offsetWidth;
   if(shiny.has(x.n)){el.classList.add('wig');sfx.no();say('Bu hayvanın dişleri zaten parlıyor!');return}
   busy=true;el.classList.add('bnc');sfx.ok();a=x;later(pickBrush,700);
  });
 };
 const pickBrush=()=>{
  s.innerHTML=`<div class="bhead">${a.svg}</div><div class="brushes">${BC.map((c,i)=>`<button class="br" data-i="${i}" aria-label="${c.n} diş fırçası">${tbrush(c.c)}</button>`).join('')}</div>`;
  busy=false;say(`${a.g} dişlerini fırçalayalım! Bir diş fırçası seç.`);
  s.querySelectorAll('.br').forEach(el=>el.onclick=()=>{if(busy)return;busy=true;bc=BC[+el.dataset.i];el.classList.add('bnc');sfx.ok();say(`${bc.n} diş fırçası!`);later(paste,1600)});
 };
 const paste=()=>{
  s.innerHTML=`<div class="pbrush" id="pb">${tbrush(bc.c)}</div><button class="ptube" id="tube" aria-label="Diş macunu">${tube}</button>`;
  busy=false;say('Şimdi diş macununu sür! Tüpe dokun.');hint($('#tube'));
  $('#tube').onclick=()=>{if(busy)return;busy=true;unhint();$('#tube').classList.add('squeeze');sfx.pop();later(()=>{$('#pb').innerHTML=tbrush(bc.c,1);sfx.ok()},500);later(brushing,1500)};
 };
 const brushing=()=>{
  const spots=[[31,64],[40,66],[52,65],[63,64],[70,66],[35,81],[47,82],[58,81],[67,80]];
  const teeth=y=>Array.from({length:6},(_,i)=>`<rect x="${28.5+i*7.4}" y="${y}" width="6.4" height="7.5" rx="1.6" fill="#fff"/>`).join('');
  s.innerHTML=`<div class="mouthbox" id="mb"><svg viewBox="0 0 100 100">${a.svg.replace(/<\/?svg[^>]*>/g,'')}
   <ellipse cx="50" cy="73" rx="27" ry="15" fill="#8a2a3a" stroke="#2b1a4f" stroke-width="1.5"/><ellipse cx="50" cy="80" rx="14" ry="5" fill="#ff6f91"/>
   <g id="teeth">${teeth(61)}${teeth(78)}</g><g id="spots">${spots.map(([x,y])=>`<circle class="spot" cx="${x}" cy="${y}" r="2.6" fill="#c9a83a"/>`).join('')}</g><g id="shine"></g></svg></div>
   <div class="bcur" id="bcur">${tbrush(bc.c,1)}</div>`;
  busy=false;say('Hadi fırçala! Fırçayı dişlerin üstünde gezdir.');
  const cur=$('#bcur'),mb=$('#mb');let down=false,last=0;
  const move=e=>{
   const r=s.getBoundingClientRect();cur.style.transform=`translate(${e.clientX-r.left-cur.offsetWidth*.82}px,${e.clientY-r.top-cur.offsetHeight*.25}px)`;cur.style.opacity=1;
   if(!down||busy)return;
   const now=Date.now();if(now-last>140){last=now;tone(rnd(500,700),.06,'triangle',0,.08)}
   s.querySelectorAll('.spot:not(.gone)').forEach(sp=>{const q=sp.getBoundingClientRect(),d=Math.hypot(q.left+q.width/2-e.clientX,q.top+q.height/2-e.clientY);if(d<Math.max(28,q.width*1.6)){sp.classList.add('gone');foam(e.clientX-r.left,e.clientY-r.top)}});
   if(!s.querySelector('.spot:not(.gone)'))clean();
  };
  const foam=(x,y)=>{const f=document.createElement('i');f.className='foam';f.style.left=x+'px';f.style.top=y+'px';s.appendChild(f);setTimeout(()=>f.remove(),900)};
  s.onpointerdown=e=>{down=true;try{s.setPointerCapture(e.pointerId)}catch(_){}move(e)};
  s.onpointermove=move;s.onpointerup=s.onpointercancel=()=>{down=false};
  const clean=()=>{
   busy=true;down=false;s.onpointerdown=s.onpointermove=null;cur.style.opacity=0;
   $('#shine').innerHTML=[[34,60],[56,59],[66,77],[42,77]].map(([x,y],i)=>`<path class="twk" style="animation-delay:${i*.2}s" d="M${x} ${y-5}l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#fff59a"/>`).join('');
   mb.classList.add('bnc');sfx.win();say('Pırıl pırıl dişler! Aferin!');shiny.add(a.n);step();
   later(()=>shiny.size===AN.length?(say('Bütün hayvanların dişleri pırıl pırıl! Aferin sana!'),confetti(),later(()=>$('#win').classList.remove('hide'),2500)):pickAnimal(false),2800);
  };
 };
 pickAnimal(true);
};
