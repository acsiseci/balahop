/* ---------- events ---------- */
$('#g1').onclick=$('#g2').onclick=e=>{const b=e.target.closest('[data-g]');if(b){sfx.tap();open(b.dataset.g)}};
$('#hi').onclick=()=>{sfx.tap();say('Merhaba! Ben Bala. Hadi bir oyun seç!')};
$('#snd').onclick=()=>{snd=!snd;try{localStorage.setItem('minik-ses',snd?'1':'0')}catch(e){}sndIcon();if(snd){sfx.tap();say('Ses açık!')}else{stopVO();try{speechSynthesis.cancel()}catch(e){}}};
$('#back').onclick=exit;
$('#masc').onclick=()=>{if(last)say(last)};
$('#again').onclick=()=>open(cur);
$('#gohome').onclick=exit;
