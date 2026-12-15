/* Vıko'nun Çiçeği: sabır */
(window.STORIES||(window.STORIES=[])).push({
 id:'sabir',t:"Vıko'nun Çiçeği",voice:'ZKkpIUXwpUO6t4x9lxFq',
 cover:()=>`<svg viewBox="-200 -380 400 400"><rect x="-200" y="-380" width="400" height="400" fill="#d9f2c0"/>${at(90,10,.9,flower())}${at(-70,10,1.1,frogC())}</svg>`,
 scenes:[
  {text:'Kurbağa Vıko bir gün yerde minicik bir tohum bulmuş. Hemen toprağa ekmiş.',bg:'#bfe6ff',
   draw:()=>`${sun(1380,150)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>${at(900,780,1,mound())}
    ${at(600,800,1.3,frogC(),'hop')}${at(780,700,1.5,seed(),'mv','--tx:120px;--ty:70px;--d:2.5s;--t:1.2s')}`},
  {text:'"Hadi çiçek, çık!" demiş Vıko. Beklemiş, beklemiş... Ama hiçbir şey olmamış. Vıko çok üzülmüş.',bg:'#c9d6e8',
   draw:()=>`<rect y="680" width="1600" height="220" fill="#9fc48a"/>${at(900,780,1,mound())}${at(600,800,1.3,frogC())}
    <text x="880" y="560" font-size="110" fill="#5b4f6e" font-family="Baloo 2,sans-serif" font-weight="800" class="twk">?</text>`},
  {text:'Bilge Kaplumbağa gelmiş: "Tohumlar acele etmez, Vıko. Onları sula, güneşe bırak ve sabırla bekle."',bg:'#bfe6ff',
   draw:()=>`${sun(1380,150)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>${at(800,780,1,mound())}${at(500,800,1.2,frogC())}
    ${at(1150,800,1.2,turtle(),'mv','--fx:600px;--t:3s')}`},
  {text:'Vıko her gün tohumunu sulamış. Güneş onu ısıtmış, yağmur onu yıkamış. Günler geçmiş.',bg:'#bfe6ff',
   draw:()=>`${sun(1380,150)}${cloudS(800,170,1.3,0)}${drops(780,260,0)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>${at(800,780,1,mound())}
    ${at(560,800,1.2,frogC())}${at(660,560,1,can(),'tilt')}${drops(780,620,.5)}${at(800,780,.8,sprout(),'pop','--d:5s')}`},
  {text:'Bir sabah topraktan minik yeşil bir filiz çıkmış! Filiz büyümüş, büyümüş ve kocaman, sarı bir çiçek açmış.',bg:'#d9f2c0',
   draw:()=>`${sun(1380,150)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>${at(800,780,1,mound())}
    ${at(800,780,1,sprout(),'gone','--d:2.5s')}${at(800,780,1.4,flower(),'grow','--d:2.5s')}${at(500,800,1.2,frogC())}${spark(800,300,1,4)}`},
  {text:'Vıko sevinçle zıplamış: "Sabrettim ve çiçeğim açtı!" Güzel şeyler biraz zaman ister, değil mi?',bg:'#ffe9a8',
   draw:()=>`${sun(1380,150)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>${at(900,780,1,mound())}${at(900,780,1.4,flower(),'sway')}
    ${at(560,800,1.3,frogC(),'hop')}${at(1250,800,1,turtle())}${spark(900,330,1.2,0)}${spark(700,260,.8,.6)}${spark(1120,300,.9,1)}`}
 ]});
