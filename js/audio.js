/* ---------- sound & speech ---------- */
let snd=true;
try{snd=localStorage.getItem('minik-ses')!=='0'}catch(e){}
let AC;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tone(f,d,type,t0,vol,f2){if(!snd)return;const a=ac();if(!a)return;const t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}
const sfx={
 pop:()=>tone(700,.14,'triangle',0,.35,110),
 ok:()=>[523,659,784].forEach((f,i)=>tone(f,.2,'sine',i*.09,.22)),
 no:()=>tone(260,.22,'sine',0,.18,200),
 tap:()=>tone(480,.09,'triangle',0,.18),
 win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>tone(f,.25,'triangle',i*.12,.2))
};
let voices=[];
const lv=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};
lv();try{speechSynthesis.onvoiceschanged=lv}catch(e){}
let last='';
/* Hazır seslendirmeler: audio/index.json (metin -> mp3). Yoksa tarayıcının sesi okur. */
let VO={};const vbuf={};let vsrc=null;
fetch('audio/index.json').then(r=>r.ok?r.json():{}).then(j=>{VO=j.files||{}}).catch(()=>{});
function stopVO(){if(vsrc){try{vsrc.stop()}catch(e){}vsrc=null}}
async function playVO(t){
 const f=VO[t],a=ac();if(!f||!a)return false;
 try{
  if(!vbuf[f])vbuf[f]=fetch('audio/'+f).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>a.decodeAudioData(b,ok,no)));
  const b=await vbuf[f];if(last!==t||!snd)return true;
  stopVO();const s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start();vsrc=s;return true;
 }catch(e){delete vbuf[f];return false}
}
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.rate=.9;u.pitch=1.15;const v=voices.find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
function say(t){
 last=t;const b=$('#say');b.textContent=t;b.classList.remove('hide','pop');void b.offsetWidth;b.classList.add('pop');
 stopVO();try{speechSynthesis.cancel()}catch(e){}
 if(!snd)return;
 playVO(t).then(ok=>{if(!ok&&last===t)speak(t)});
}
const sndIcon=()=>$('#snd').innerHTML=`<svg width="32" height="32" viewBox="0 0 40 40"><path d="M6 15h7l9-8v26l-9-8H6z" fill="#fff"/>${snd?'<path d="M27 14q5 6 0 12M31 10q9 10 0 20" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>':'<path d="M27 15l9 10M36 15l-9 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'}</svg>`;
