/* Giydir Beni: giydir, sonra renkleri değiştir (renkler sesli) */
G.dress=s=>{
 total=8;const P=['hat','shirt','pants','shoes'];
 const NM={hat:['Şapka','Şapkayı taktık!','şapka'],shirt:['Tişört','Tişörtü giydik!','tişört'],pants:['Pantolon','Pantolonu giydik!','pantolon'],shoes:['Ayakkabılar','Ayakkabıları giydik!','ayakkabılar']};
 const col={hat:'#e8343a',shirt:'#3d6bff',pants:'#6cc04a',shoes:'#ff8c1a'},worn={},painted={};let sel=null,mode='wear';
 s.innerHTML='<div class="kidbox" id="kid"></div><div class="tray" id="tray"></div>';
 const draw=()=>{$('#kid').innerHTML=kidSVG(worn,col,sel)};
 const tray=()=>{$('#tray').className='tray';$('#tray').innerHTML=P.map(p=>`<button class="ti ${worn[p]?'used':''}" data-p="${p}" aria-label="${NM[p][0]}"><svg viewBox="${PVB[p]}">${PIECE[p](col[p])}</svg></button>`).join('')};
 const palette=()=>{$('#tray').className='tray pal';$('#tray').innerHTML=COLS.map((c,i)=>`<button class="sw" data-i="${i}" style="background:${c.c}" aria-label="${c.n}"></button>`).join('')};
 draw();tray();say('Hadi çocuğu giydirelim! Bir kıyafete dokun.');
 $('#tray').onclick=e=>{
  if(busy)return;
  if(mode==='wear'){
   const b=e.target.closest('.ti');if(!b||b.classList.contains('used'))return;const p=b.dataset.p;
   worn[p]=2;sfx.pop();say(NM[p][1]);step();draw();worn[p]=1;tray();
   if(P.every(x=>worn[x])){busy=true;later(()=>{busy=false;mode='paint';sel='hat';draw();palette();say('Harika! Şimdi renkleri değiştirelim. Önce bir kıyafete, sonra bir renge dokun.')},1600)}
   return;
  }
  const b=e.target.closest('.sw');if(!b||!sel)return;const c=COLS[+b.dataset.i];
  col[sel]=c.c;draw();sfx.ok();say(`${c.n} ${NM[sel][2]}!`);
  if(!painted[sel]){painted[sel]=1;step();if(done===total)later(win,1800)}
 };
 $('#kid').onclick=e=>{
  if(mode!=='paint'||busy)return;const g=e.target.closest('[data-p]');if(!g)return;
  sel=g.dataset.p;sfx.tap();draw();say(NM[sel][0]);
 };
};
