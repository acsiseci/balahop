/* Vakvak ve Kırmızı Top: paylaşmak */
(window.STORIES||(window.STORIES=[])).push({
 id:'paylasim',t:'Vakvak ve Kırmızı Top',voice:'ZKkpIUXwpUO6t4x9lxFq',
 cover:()=>`<svg viewBox="-200 -380 400 400"><rect x="-200" y="-380" width="400" height="400" fill="#bfe6ff"/>${at(-40,0,1.25,duckC())}${at(110,-10,1.1,ball())}</svg>`,
 scenes:[
  {text:"Göl kenarında minik bir ördek yaşarmış. Adı Vakvak'mış. Vakvak'ın kıpkırmızı, zıp zıp zıplayan bir topu varmış.",bg:'#bfe6ff',
   draw:()=>`${sun(1400,150)}${cloudS(300,150,1,2)}<rect y="680" width="1600" height="220" fill="#8fd16a"/><ellipse cx="1150" cy="720" rx="380" ry="60" fill="#5ab0e8"/>
    ${at(1000,760,.6,tree())}${at(600,800,1.3,duckC(),'bob')}${at(850,800,1,ball(),'hop')}`},
  {text:'Bir gün Kurbağa ile Kedi gelmiş. "Biz de oynayabilir miyiz?" diye sormuşlar. Vakvak topuna sarılmış: "Hayır, bu benim!"',bg:'#bfe6ff',
   draw:()=>`${cloudS(1100,150,1,4)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>
    ${at(1050,800,1.2,frogC(),'mv','--fx:500px;--t:1.6s')}${at(1300,800,1.2,catC(),'mv','--fx:500px;--t:1.8s')}
    ${at(450,800,1.3,duckC(),'shake','--d:3s')}${at(560,790,1,ball())}`},
  {text:'Vakvak topuyla tek başına oynamış. Topu atmış, tutmuş, yine atmış... Ama hiç eğlenceli değilmiş. Canı sıkılmış.',bg:'#c9d6e8',
   draw:()=>`<rect y="680" width="1600" height="220" fill="#9fc48a"/>${cloudS(800,150,1.2,1)}
    ${at(800,800,1.3,duckC())}${at(800,560,1,ball(),'toss')}
    <text x="930" y="420" font-size="80" fill="#5b4f6e" font-family="Baloo 2,sans-serif" font-weight="800" class="zz">...</text>`},
  {text:'Uzakta arkadaşları kahkahalarla oynuyormuş. Vakvak düşünmüş, taşınmış. Sonra topunu alıp yanlarına gitmiş: "Hadi hep birlikte oynayalım!"',bg:'#bfe6ff',
   draw:()=>`${sun(200,140)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>
    ${at(1150,800,1.1,frogC(),'bob')}${at(1380,800,1.1,catC(),'bob')}
    ${at(800,800,1.3,`${duckC()}<g transform="translate(70 -20)">${ball()}</g>`,'mv','--fx:-500px;--d:3s;--t:3s')}
    ${[0,1,2].map(i=>at(1000+i*60,520,.7,heart(),'rise','--d:'+(6+i*.4)+'s')).join('')}`},
  {text:"Top bir Kedi'ye, bir Kurbağa'ya, bir Vakvak'a uçmuş. Hepsi gülmüş, zıplamış, çok eğlenmişler.",bg:'#ffe9a8',
   draw:()=>`${sun(1400,140)}<rect y="680" width="1600" height="220" fill="#8fd16a"/>
    ${at(400,800,1.2,duckC(),'hop')}${at(800,800,1.2,catC(),'hop','animation-delay:.3s')}${at(1200,800,1.2,frogC(),'hop')}
    ${at(0,0,1,ball(),'pass')}${spark(600,300,1,0)}${spark(1000,250,1,.6)}`},
  {text:'O akşam Vakvak şunu öğrenmiş: Paylaşınca oyun da, mutluluk da büyür!',bg:'#ffc9a8',
   draw:()=>`<circle cx="800" cy="700" r="260" fill="#ffd23f" opacity=".6"/><rect y="680" width="1600" height="220" fill="#7fc65a"/>
    ${at(550,800,1.1,catC(),'bob')}${at(800,800,1.3,duckC(),'bob')}${at(1050,800,1.1,frogC(),'bob')}${at(800,560,.9,ball(),'pop','--d:.5s')}
    ${[0,1,2,3].map(i=>at(500+i*200,400,.9,heart(),'rise','--d:'+(1+i*.5)+'s')).join('')}`}
 ]});
