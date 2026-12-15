/* Bala Dişlerini Fırçalıyor: diş sağlığı */
(window.STORIES||(window.STORIES=[])).push({
 id:'dis',t:'Bala Dişlerini Fırçalıyor',voice:'ZKkpIUXwpUO6t4x9lxFq',
 cover:()=>`<svg viewBox="-200 -380 400 400"><rect x="-200" y="-380" width="400" height="400" fill="#bfe6ff"/>${at(-20,10,1.3,bala('teeth'))}${at(60,-170,.7,brush())}</svg>`,
 scenes:[
  {text:'Bala şekerlemeleri çok severmiş. Sabah şeker, öğlen şeker, akşam yine şeker yermiş.',bg:'#ffd9ec',
   draw:()=>`<rect y="700" width="1600" height="200" fill="#f4b89c"/>${at(800,800,1.3,bala(),'bob')}
    ${[['#ff4d8d',450,300],['#3d6bff',1150,280],['#6cc04a',600,180],['#ffb020',1000,150]].map(([c,x,y],i)=>at(x,y,1,candy(c),'drop','--d:'+(i*.8)+'s')).join('')}`},
  {text:'Bir gece Bala\'nın dişi sızlamış. "Ay, ay, dişim!" diye ağlamış.',bg:'#2b2a5e',
   draw:()=>`${at(1350,170,.8,moon())}${star(300,150,1,0)}${star(600,90,.7,.5)}<rect y="720" width="1600" height="180" fill="#3b2a63"/>
    ${at(800,790,1.2,bed())}${at(700,700,1,bala('sad'),'shake')}
    <text x="880" y="330" font-size="70" fill="#ff8fa3" font-family="Baloo 2,sans-serif" font-weight="800" class="zz">ay!</text>`},
  {text:'Annesi gelmiş, Bala\'ya minik bir diş fırçası vermiş: "Dişlerimizi sabah ve akşam fırçalarsak, mikroplar kaçar."',bg:'#e7f4ff',
   draw:()=>`<rect y="700" width="1600" height="200" fill="#bfe6ff"/><rect x="200" y="200" width="300" height="360" rx="30" fill="#fff" stroke="#cfe0ff" stroke-width="10"/>
    ${at(1100,800,1.1,mom())}${at(650,800,1.2,bala())}${at(1000,600,1,brush(),'mv','--tx:-320px;--ty:-60px;--d:1.5s;--t:1.5s')}`},
  {text:'Bala fırçasını almış. Yukarı aşağı, sağa sola, fırçala fırçala! Köpükler uçuşmuş, mikroplar korkup kaçmış.',bg:'#e7f4ff',
   draw:()=>`<rect y="700" width="1600" height="200" fill="#bfe6ff"/>${at(800,800,1.4,bala('teeth'))}
    ${at(620,690,1,brush(),'scrub')}
    ${[[760,630,22,0],[880,610,16,.4],[820,590,26,.8],[930,640,18,1.2],[860,560,14,1.6]].map(a=>bubble(...a)).join('')}
    ${at(1050,520,1.5,germ('#8fd14f'),'mv','--tx:700px;--ty:-300px;--d:2s;--t:2s')}${at(560,500,1.3,germ('#b07cff'),'mv','--tx:-700px;--ty:-200px;--d:2.6s;--t:2s')}`},
  {text:'Bala artık şekeri az yiyormuş, bol bol meyve yiyip su içiyormuş. Her sabah ve her akşam da dişlerini fırçalıyormuş.',bg:'#ffe9a8',
   draw:()=>`<rect y="700" width="1600" height="200" fill="#f4b89c"/>${at(800,800,1.2,bala(),'bob')}
    ${[[0,400,280],[1,1150,260],[2,500,520],[3,1100,520]].map(([i,x,y],k)=>at(x,y,1,FR[i].svg.replace('<svg','<svg x="-60" y="-60" width="120" height="120"'),'pop','--d:'+(k*.7+.5)+'s')).join('')}`},
  {text:'Bak, Bala\'nın dişleri şimdi inci gibi parlıyor! Sen de dişlerini fırçaladın mı?',bg:'#bfe6ff',
   draw:()=>`<circle cx="800" cy="480" r="320" fill="#fff" opacity=".5"/>${at(800,820,1.6,bala('teeth'),'bob')}${spark(700,440,1,0)}${spark(900,420,1.2,.5)}${spark(560,250,.8,1)}${spark(1080,260,.9,.3)}`}
 ]});
