/* Pamuk Karanlıktan Korkmuyor: gece ve uyku */
(window.STORIES||(window.STORIES=[])).push({
 id:'karanlik',t:'Pamuk Karanlıktan Korkmuyor',voice:'ZKkpIUXwpUO6t4x9lxFq',
 cover:()=>`<svg viewBox="-200 -380 400 400"><rect x="-200" y="-380" width="400" height="400" fill="#2b2a5e"/>${at(110,-280,.6,moon())}${at(-30,10,1.2,sheepC())}</svg>`,
 scenes:[
  {text:'Pamuk adında yumuşacık, beyaz bir kuzu varmış. Gündüzleri çimenlerde koşup oynarmış.',bg:'#bfe6ff',
   draw:()=>`${sun(1380,150)}${cloudS(300,160,1,2)}<rect y="660" width="1600" height="240" fill="#8fd16a"/>${[200,420,1200,1450].map(x=>`<circle cx="${x}" cy="700" r="10" fill="#ffd23f"/>`).join('')}
    ${at(800,800,1.3,sheepC(),'mv hop','--fx:-600px;--t:3s')}`},
  {text:'Ama akşam olup hava kararınca Pamuk korkarmış. Yatağına saklanıp "Karanlıkta canavar var mı?" diye düşünürmüş.',bg:'#2b2a5e',pv:[400,1050],
   draw:()=>`<rect y="720" width="1600" height="180" fill="#3b2a63"/><rect x="1050" y="160" width="300" height="260" rx="20" fill="#1d1c45" stroke="#8a79c9" stroke-width="14"/>
    ${at(700,800,1.2,bed())}${at(620,700,.9,sheepC(),'shake')}
    <text x="820" y="380" font-size="110" fill="#b07cff" font-family="Baloo 2,sans-serif" font-weight="800" class="twk">?</text>`},
  {text:'Bir gece pencereye Baykuş Bilge konmuş. "Korkma Pamuk," demiş, "gel, sana gecenin sırrını göstereyim."',bg:'#2b2a5e',pv:[400,1050],
   draw:()=>`<rect y="720" width="1600" height="180" fill="#3b2a63"/><rect x="1050" y="160" width="300" height="260" rx="20" fill="#1d1c45" stroke="#8a79c9" stroke-width="14"/>
    ${at(1200,420,1,owl(),'mv','--fx:500px;--fy:-400px;--t:1.8s')}${at(700,800,1.2,bed())}${at(620,700,.9,sheepC())}`},
  {text:'Pamuk dışarı bakmış. Gökyüzünde kocaman, gülümseyen bir Ay varmış. Yıldızlar göz kırpıyor, ateş böcekleri dans ediyormuş.',bg:'#1d2a6b',
   draw:()=>`${at(1100,230,1.3,moon(),'pop','--d:.4s')}${[[200,120,1,0],[420,260,.7,.4],[650,110,.9,.8],[880,300,.6,.2],[1450,420,.8,.6],[300,420,.6,1]].map(a=>star(...a)).join('')}
    <rect y="700" width="1600" height="200" fill="#2a4a3a"/>${[[300,640,0],[520,580,.5],[760,660,1],[1000,600,.3],[1300,650,.8]].map(([x,y,d])=>firefly(x,y,d)).join('')}
    ${at(600,780,1,sheepC())}${at(820,780,.9,owl())}`},
  {text:'Baykuş demiş ki: "Karanlık, dünyanın uyku battaniyesidir. Herkes dinlensin diye gelir."',bg:'#1d2a6b',
   draw:()=>`${at(1250,220,1,moon())}${star(300,150,1,0)}${star(700,120,.8,.6)}<rect y="700" width="1600" height="200" fill="#2a4a3a"/>
    ${at(500,780,.7,catC())}${at(700,780,.7,duckC())}${at(920,780,.7,frogC())}<text x="960" y="560" font-size="60" fill="#fff" font-family="Baloo 2,sans-serif" font-weight="800" class="zz">z z</text>
    ${at(1200,780,1,owl(),'sway')}`},
  {text:'Pamuk gülümsemiş, Ay\'a iyi geceler demiş ve mışıl mışıl uyumuş. Artık karanlıktan hiç korkmuyormuş.',bg:'#2b2a5e',
   draw:()=>`${at(1300,200,.9,moon())}${star(400,140,1,0)}${star(800,90,.8,.5)}<rect y="720" width="1600" height="180" fill="#3b2a63"/>
    ${at(800,800,1.3,bed())}${at(700,700,.9,sheepC())}<text x="900" y="420" font-size="70" fill="#fff" font-family="Baloo 2,sans-serif" font-weight="800" class="zz">z</text><text x="960" y="360" font-size="54" fill="#fff" font-family="Baloo 2,sans-serif" font-weight="800" class="zz" style="animation-delay:.7s">z</text>`}
 ]});
