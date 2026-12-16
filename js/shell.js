/* ---------- game shell ---------- */
let cur=null,total=0,done=0,busy=false,timers=[],iv=null;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const st=()=>$('#stage');
function dots(){$('#dots').innerHTML=Array.from({length:total},(_,i)=>`<i class="${i<done?'on':''}"></i>`).join('')}
function step(){done++;dots()}
function clr(){timers.forEach(clearTimeout);timers=[];clearInterval(iv);iv=null;busy=false;if(typeof PX!=='undefined')PX.stop()}
function open(id){
 clr();cur=id;done=0;
 document.body.classList.remove('home');$('#home').classList.add('hide');$('#win').classList.add('hide');$('#game').classList.remove('hide');
 const s=st();s.innerHTML='';s.className='st-'+id;s.onpointerdown=s.onpointermove=s.onpointerup=s.onpointercancel=null;ac();G[id](s);dots();window.scrollTo(0,0);
}
function exit(){
 clr();stopVO();try{speechSynthesis.cancel()}catch(e){}
 $('#game').classList.add('hide');$('#win').classList.add('hide');$('#home').classList.remove('hide');$('#say').classList.add('hide');document.body.classList.add('home');
}
function win(){busy=true;sfx.win();say('Aferin sana! Harika oldu!');confetti();later(()=>$('#win').classList.remove('hide'),1100)}
function confetti(){if(typeof PX!=='undefined'&&PX.app){PX.confetti();return}
 const fx=$('#fx'),cs=['#ffd23f','#ff4d6d','#3d6bff','#6cc04a','#ff8c1a','#b07cff'];
 for(let i=0;i<70;i++){const e=document.createElement('i');e.style.cssText=`left:${rnd(0,100)}%;background:${pick(cs)};animation-duration:${rnd(1.8,3.2)}s;animation-delay:${rnd(0,.6)}s`;fx.appendChild(e);setTimeout(()=>e.remove(),4200)}
}
function hint(el){let h=$('#hand');if(!h){h=document.createElement('div');h.id='hand';h.className='hand';h.innerHTML=hand}el.appendChild(h)}
const unhint=()=>{const h=$('#hand');if(h)h.remove()};
const praise=()=>pick(['Süper!','Aferin!','Harika!','Bravo!','Çok güzel!']);

const G={};
