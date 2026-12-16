/* ---------- masal oynatıcısı ---------- */
/* Her sahnede: SVG çizilir (CSS animasyonları başlar), sahne metninin hazır sesi çalar, ses bitince sonraki sahneye geçilir. */
let SP=null; // {s:story, i:scene, playing, tok}
const seen=()=>{try{return JSON.parse(localStorage.getItem('balahop-masal')||'[]')}catch(e){return[]}};
const markSeen=id=>{try{const a=seen();if(!a.includes(id)){a.push(id);localStorage.setItem('balahop-masal',JSON.stringify(a))}}catch(e){}};

function renderStoryStrip(){
 const sn=seen();
 $('#stories').innerHTML=STORIES.map(s=>`<button class="sty ${sn.includes(s.id)?'seen':''}" data-s="${s.id}"><span class="ring"><span class="cov">${s.cover()}</span></span><span class="stt">${s.t}</span></button>`).join('');
}

function clip(t,onEnd){
 const tok={};SP.tok=tok;
 const done=()=>{if(SP&&SP.tok===tok)onEnd()};
 const words=t.split(/\s+/).length,fallback=()=>later(done,Math.max(3500,words*420));
 if(!snd){fallback();return}
 const f=VO[t],a=ac();
 if(f&&a){
  if(!vbuf[f])vbuf[f]=fetch('audio/'+f).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>a.decodeAudioData(b,ok,no)));
  vbuf[f].then(b=>{if(!SP||SP.tok!==tok)return;stopVO();const s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.onended=()=>{if(vsrc===s){vsrc=null;done()}};s.start();vsrc=s})
   .catch(()=>{delete vbuf[f];speakEnd(t,done,fallback)});
  return;
 }
 speakEnd(t,done,fallback);
}
function speakEnd(t,done,fallback){
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.rate=.9;const v=voices.find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;u.onend=done;u.onerror=fallback;speechSynthesis.speak(u)}catch(e){fallback()}
}

function scene(i){
 const s=SP.s,sc=s.scenes[i];SP.i=i;done=i;dots();
 const box=$('#scene');box.style.background=sc.bg;
 if(SP.px)PXS.show(s,i).then(ok=>{if(!ok&&SP&&SP.s===s&&SP.i===i){SP.px=false;PXS.stop();PX.stop();svgScene(box,sc)}});
 else svgScene(box,sc);
 $('#sub').textContent=sc.text;
 if(i===s.scenes.length-1)confetti();
 if(SP.playing)clip(sc.text,()=>later(()=>i+1<s.scenes.length?scene(i+1):storyEnd(),900));
}
/* Dikey ekranda: altyazı sahnenin altında ayrı bir panelde; sahne ortadan daha dar bir pencereyle gösterilir, zemini panelin üstüne oturur, üstü gökyüzü rengiyle dolar. */
function svgScene(box,sc){box.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${sc.draw()}</svg>`;fitScene()}
function fitScene(){
 if(SP&&SP.px){PXS.fit();return}
 const box=$('#scene'),svg=box&&box.querySelector('svg');if(!svg)return;
 const w=box.clientWidth,h=box.clientHeight;
 if(h/w<.75){svg.setAttribute('viewBox','0 0 1600 900');svg.setAttribute('preserveAspectRatio','xMidYMid slice');return}
 const pv=(SP&&SP.s.scenes[SP.i].pv)||[300,1000],x0=pv[0],vw=pv[1],u=vw/w,vh=h*u,y0=915-vh;
 svg.setAttribute('viewBox',`${x0} ${y0} ${vw} ${vh}`);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
}
addEventListener('resize',()=>{if(SP)fitScene()});
function storyEnd(){SP.tok=null;done=SP.s.scenes.length;dots();markSeen(SP.s.id);playBtn(false);SP.playing=false;later(()=>$('#win').classList.remove('hide'),600)}
function playBtn(p){$('#splay').innerHTML=p?'<svg width="40" height="40" viewBox="0 0 40 40"><rect x="9" y="7" width="8" height="26" rx="3" fill="#fff"/><rect x="23" y="7" width="8" height="26" rx="3" fill="#fff"/></svg>':'<svg width="40" height="40" viewBox="0 0 40 40"><path d="M12 6l22 14-22 14z" fill="#fff"/></svg>';$('#splay').setAttribute('aria-label',p?'Durdur':'Oynat')}
function stopClip(){if(SP)SP.tok=null;timers.forEach(clearTimeout);timers=[];stopVO();try{speechSynthesis.cancel()}catch(e){}}

function openStory(id){
 const s=STORIES.find(x=>x.id===id);if(!s)return;
 clr();cur='story:'+id;total=s.scenes.length;done=0;
 document.body.classList.remove('home');document.body.classList.add('story');
 $('#home').classList.add('hide');$('#win').classList.add('hide');$('#say').classList.add('hide');$('#game').classList.remove('hide');
 const g=st();g.className='st-story';
 g.innerHTML=`<div class="scene" id="scene"></div><div class="sbar"><button class="sbtn" id="sprev" aria-label="Önceki sahne"><svg width="34" height="34" viewBox="0 0 40 40"><path d="M25 8L13 20l12 12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><p class="cap" id="sub"></p><button class="sbtn big" id="splay"></button><button class="sbtn" id="snext" aria-label="Sonraki sahne"><svg width="34" height="34" viewBox="0 0 40 40"><path d="M15 8l12 12-12 12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
 ac();SP={s,i:0,playing:true,tok:null};playBtn(true);
 $('#splay').onclick=()=>{if(SP.playing){SP.playing=false;stopClip();playBtn(false)}else{SP.playing=true;playBtn(true);scene(SP.i>=s.scenes.length?0:SP.i)}};
 $('#sprev').onclick=()=>{stopClip();scene(Math.max(0,SP.i-1))};
 $('#snext').onclick=()=>{stopClip();if(SP.i+1<s.scenes.length)scene(SP.i+1);else storyEnd()};
 if(typeof PXS!=='undefined')PXS.start($('#scene')).then(ok=>{if(SP&&SP.s===s){SP.px=ok;scene(0)}});else scene(0);
 window.scrollTo(0,0);
}
function closeStory(){if(SP){stopClip();SP=null}if(typeof PXS!=='undefined')PXS.stop();document.body.classList.remove('story');renderStoryStrip()}
