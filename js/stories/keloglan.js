/* Keloğlan ve Sihirli Yüzük: her sahne = bir seslendirme klibi + bir SVG sahne */
const STORIES=window.STORIES||(window.STORIES=[]);
STORIES.push({
 id:'keloglan',
 t:'Keloğlan ve Sihirli Yüzük',
 voice:'ZKkpIUXwpUO6t4x9lxFq',
 cover:()=>`<svg viewBox="-200 -400 400 400">
  <rect x="-200" y="-400" width="400" height="400" fill="#ffd9a8"/>${at(0,30,1.15,kel({ring:1,up:1}))}${spark(120,-250,.9,0)}${spark(-130,-300,.7,.5)}</svg>`,
 scenes:[
  {text:'Evvel zaman içinde, küçük bir evde Keloğlan ile annesi yaşarmış. Keloğlan her gün ormandan odun toplar, çarşıda satarmış.',
   bg:'#bfe6ff',
   draw:()=>`${sun(1380,160)}${cloudS(300,160,1,3)}${cloudS(900,110,.8,9)}
    <ellipse cx="300" cy="820" rx="700" ry="200" fill="#9ad97a"/><ellipse cx="1300" cy="840" rx="700" ry="220" fill="#8fd16a"/><rect y="760" width="1600" height="140" fill="#7fc65a"/>
    ${at(300,770,1,tree())}${at(1180,770,1,house())}${at(1050,780,.85,mom(),'wave-hi')}
    ${at(640,800,1,kel({wood:1}),'mv bob','--fx:-900px;--t:3.5s')}`},
  {text:'Bir gün çarşıda kapağı kapalı, gizemli bir kutu görmüş. Bütün parasını verip kutuyu almış.',
   bg:'#ffe0b3',
   draw:()=>`<rect y="700" width="1600" height="200" fill="#e9b98a"/>
    <g transform="translate(1100 0)"><rect x="-260" y="430" width="520" height="280" fill="#c98a4b"/><rect x="-280" y="410" width="560" height="30" fill="#a0622d"/>
    <path d="M-300 260h600l-30 110h-540z" fill="#fff"/>${[0,1,2,3,4].map(i=>`<path d="M${-300+i*120} 260h60l-6 110h-54z" fill="#e8343a"/>`).join('')}
    <rect x="-280" y="260" width="20" height="450" fill="#7a4a22"/><rect x="260" y="260" width="20" height="450" fill="#7a4a22"/></g>
    ${at(1100,410,1,`<g class="glowbox">${box()}</g><text x="0" y="-150" text-anchor="middle" font-size="90" font-weight="800" fill="#8e44d9" font-family="Baloo 2,sans-serif" class="twk">?</text>`,'mv','--tx:-500px;--ty:250px;--d:4.2s;--t:1.4s')}
    ${at(450,800,1,kel(),'mv bob','--fx:-700px;--t:2.4s')}
    ${[0,1,2].map(i=>at(540,630,1,coin(),'mv fade','--tx:'+(560+i*30)+'px;--ty:-230px;--d:'+(2.6+i*.3)+'s;--t:.9s')).join('')}`},
  {text:'Eve gelince kutu "pat" diye açılmış. İçinden minik bir yılan yavrusu çıkmış! "Beni babama götürür müsün?" demiş.',
   bg:'#ffe7c7',
   draw:()=>`<rect y="0" width="1600" height="700" fill="#ffe7c7"/><rect x="620" y="120" width="360" height="260" rx="20" fill="#bfe6ff" stroke="#fff" stroke-width="20"/><path d="M800 120v260M620 250h360" stroke="#fff" stroke-width="12"/>
    <rect y="700" width="1600" height="200" fill="#e9b98a"/><ellipse cx="800" cy="790" rx="420" ry="60" fill="#ff8fb5" opacity=".6"/>
    ${at(1250,790,.95,mom())}${at(380,790,1,kel())}
    ${at(800,790,1,box(),'shake')}
    ${at(800,700,.85,snake(),'pop','--d:2.2s')}
    ${[0,1,2].map(i=>at(760+i*50,560,.8,heart(),'rise','--d:'+(3.2+i*.4)+'s')).join('')}`},
  {text:'Keloğlan yavruyu, Yılanlar Padişahı\'na götürmüş. Padişah çok sevinmiş ve ona sihirli bir yüzük vermiş.',
   bg:'#d9f2c0',
   draw:()=>`<ellipse cx="800" cy="900" rx="1100" ry="260" fill="#a6dd84"/>${[[200,700,1.2],[1450,690,1.4],[700,660,.9]].map(([x,y,s])=>`<ellipse cx="${x}" cy="${y}" rx="${120*s}" ry="${70*s}" fill="#b8a7d9"/>`).join('')}
    ${[250,420,1350,1500].map((x,i)=>at(x,680,.45,snake(),'sway','animation-delay:-'+i*.4+'s')).join('')}
    ${at(1150,800,1.5,snake(1),'sway')}${at(920,800,.7,snake(),'bob')}${at(420,800,1,kel())}
    ${at(1160,430,1,ring(),'mv glow','--tx:-670px;--ty:250px;--d:2.6s;--t:1.6s')}
    ${spark(1100,380,1,0)}${spark(1240,450,.8,.4)}${spark(500,600,.9,4.2)}`},
  {text:'Keloğlan yüzüğü ovunca kocaman, güler yüzlü bir dev çıkmış: "Emret, ne dilersin?" Keloğlan annesi için ışıl ışıl bir saray dilemiş.',
   bg:'#c9b8ff',pv:[240,1260],
   draw:()=>`<rect y="740" width="1600" height="160" fill="#9ad97a"/>${cloudS(200,160,.9,5)}
    ${at(260,800,.85,mom())}${at(440,800,1,kel({ring:1,up:1}))}
    ${at(760,800,1,genie(),'pop','--d:1s')}
    ${at(1250,800,.95,palace(),'pop','--d:5.5s')}
    ${spark(1100,400,1.2,5.8)}${spark(1400,330,1,6.1)}${spark(1250,250,1.3,6.4)}${spark(620,560,.8,1)}`},
  {text:'Ama hınzır bir saksağan parlayan yüzüğü görmüş. Kapıp denizin ortasındaki kuleye uçmuş.',
   bg:'#bfe6ff',pv:[250,1350],
   draw:()=>`${cloudS(400,150,1,2)}<rect y="760" width="1100" height="140" fill="#9ad97a"/>
    ${waves(760,'#5ab0e8',0)}
    ${at(480,790,.8,palace())}${at(1350,800,.75,tower())}
    ${at(560,500,1,`<g class="glow">${ring()}</g>`,'gone','--d:2.4s')}
    ${at(0,0,1,magpie({ring:0}),'fly3','--ax:-150px;--ay:150px;--bx:520px;--by:460px;--cx:1330px;--cy:340px;--t:5s')}
    ${at(0,0,1,`<g class="late"><g transform="translate(104 -10) scale(.55)">${ring()}</g></g>`,'fly3','--ax:-150px;--ay:150px;--bx:520px;--by:460px;--cx:1330px;--cy:340px;--t:5s')}`},
  {text:'Keloğlan\'ın kedisi ile köpeği hemen yola çıkmış. Köpek dalgaların üstünde yüzmüş, kedi kuleye tırmanmış. Saksağan uyurken yüzüğü usulca almışlar.',
   bg:'#9fd8ff',pv:[420,1080],
   draw:()=>`${cloudS(300,140,.9,1)}${at(1250,720,1,tower())}${at(1250,330,.8,magpie({sleep:1}))}
    <text x="1330" y="240" font-size="56" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif" class="zz">z</text><text x="1370" y="200" font-size="44" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif" class="zz" style="animation-delay:.8s">z</text>
    ${waves(700,'#5ab0e8',1)}
    ${at(900,780,.9,`${dog()}<g transform="translate(0 -110) scale(.75)">${cat()}</g>`,'mv bob','--fx:-1100px;--t:4.5s')}
    ${waves(760,'#3d9be0',0)}
    ${at(1250,300,.6,`<g class="glow">${ring()}</g>`,'mv','--tx:-330px;--ty:330px;--d:6s;--t:1.5s')}`},
  {text:'Yüzük Keloğlan\'a geri dönmüş, herkes çok sevinmiş. Gökten üç elma düşmüş: biri bana, biri sana, biri de bu masalı dinleyen tatlı çocuğa!',
   bg:'#ffd9ec',pv:[280,1200],
   draw:()=>`<rect y="760" width="1600" height="140" fill="#9ad97a"/>${at(1150,790,.75,palace())}
    ${at(360,800,.9,mom(),'bob')}${at(600,800,1,kel({ring:1,up:1}),'bob')}${at(800,800,.9,cat(),'bob')}${at(980,800,.85,dog(),'bob')}
    ${[[480,800,4],[700,805,5],[890,800,6]].map(([x,y,d])=>at(x,y,.7,apple(),'drop','--d:'+d+'s')).join('')}
    ${spark(600,420,1,0)}${spark(300,300,.8,.5)}${spark(1300,260,1,1)}`}
 ]
});
