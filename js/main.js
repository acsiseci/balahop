/* ---------- events ---------- */
$('#g1').onclick=$('#g2').onclick=$('#g3').onclick=e=>{const b=e.target.closest('[data-g]');if(b){sfx.tap();open(b.dataset.g)}};
$('#hi').onclick=()=>{sfx.tap();say('Merhaba! Ben Bala. Hadi bir oyun seç!')};
$('#snd').onclick=()=>{snd=!snd;try{localStorage.setItem('minik-ses',snd?'1':'0')}catch(e){}sndIcon();if(snd){sfx.tap();say('Ses açık!')}else{stopVO();try{speechSynthesis.cancel()}catch(e){}}};
$('#back').onclick=()=>{closeStory();exit()};
$('#masc').onclick=()=>{if(last)say(last)};
$('#again').onclick=()=>{if(String(cur).startsWith('story:'))openStory(cur.slice(6));else open(cur)};
$('#stories').onclick=e=>{const b=e.target.closest('[data-s]');if(b){sfx.tap();openStory(b.dataset.s)}};
renderStoryStrip();
$('#gohome').onclick=()=>{closeStory();exit()};
