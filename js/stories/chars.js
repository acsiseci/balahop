/* ---------- masal karakterleri ve sahne parçaları (SVG) ---------- */
/* Her karakter ayakları (0,0) noktasında çizilir; yerleştirmek için at(x,y,s,...) kullan. */
const SK='#f2c094',INK='#2b1a4f';
const at=(x,y,s,inner,cls='',sty='')=>`<g transform="translate(${x} ${y}) scale(${s})" style="${sty}"${inner.includes(INK)?' class="pxa"':''}>${cls.split(' ').filter(Boolean).reduceRight((a,c)=>`<g class="${c}">${a}</g>`,inner)}</g>`;
const shd=(w=60)=>`<ellipse cx="0" cy="0" rx="${w}" ry="12" fill="#0003"/>`;
const strip=v=>v.replace(/<\/?svg[^>]*>/g,'');

function kel(o={}){
 return `${shd()}
 ${o.wood?`<g transform="translate(30 -250) rotate(-28)">${[0,20,40].map(y=>`<rect x="-80" y="${y}" width="160" height="20" rx="10" fill="#a0622d"/><circle cx="76" cy="${y+10}" r="9" fill="#d9a066"/>`).join('')}</g>`:''}
 <rect x="-36" y="-112" width="30" height="106" rx="14" fill="#3d5bd9"/><rect x="6" y="-112" width="30" height="106" rx="14" fill="#3d5bd9"/>
 <ellipse cx="-24" cy="-6" rx="24" ry="11" fill="#8a4b22"/><ellipse cx="24" cy="-6" rx="24" ry="11" fill="#8a4b22"/>
 <rect x="-82" y="-200" width="26" height="92" rx="13" fill="#fff"/><circle cx="-69" cy="-104" r="15" fill="${SK}"/>
 <g class="${o.up?'arm-up':''}"><rect x="56" y="-200" width="26" height="92" rx="13" fill="#fff"/><circle cx="69" cy="-104" r="15" fill="${SK}"/>${o.ring?`<g transform="translate(69 -96) scale(.5)" class="glow">${ring()}</g>`:''}</g>
 <rect x="-58" y="-206" width="116" height="104" rx="40" fill="#fff"/>
 <path d="M-58 -166q0-40 40-40v104h-40z" fill="#e8343a"/><path d="M58 -166q0-40-40-40v104h40z" fill="#e8343a"/>
 <rect x="-60" y="-114" width="120" height="16" rx="8" fill="#ffd23f"/>
 <rect x="-14" y="-224" width="28" height="24" fill="${SK}"/>
 <circle cx="-64" cy="-262" r="14" fill="${SK}"/><circle cx="64" cy="-262" r="14" fill="${SK}"/>
 <circle cx="0" cy="-268" r="64" fill="${SK}"/>
 <ellipse cx="-22" cy="-312" rx="20" ry="10" fill="#fff" opacity=".55" transform="rotate(-25 -22 -312)"/>
 ${eye(-22,-266,9)}${eye(22,-266,9)}
 <path d="M-34 -288q12-8 24 0M10 -288q12-8 24 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <circle cx="-40" cy="-244" r="9" fill="#ff8fa3" opacity=".55"/><circle cx="40" cy="-244" r="9" fill="#ff8fa3" opacity=".55"/>
 <path d="M-16 -240q16 ${o.sad?-10:16} 32 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
 `;
}
function mom(){
 return `${shd(64)}
 <path d="M-62 -4q6-150 62-182q56 32 62 182z" fill="#8e44d9"/>
 <path d="M-30 -10q4-110 30-132q26 22 30 132z" fill="#ffd6e7"/>
 <circle cx="-58" cy="-96" r="14" fill="${SK}"/><circle cx="58" cy="-96" r="14" fill="${SK}"/>
 <circle cx="0" cy="-226" r="50" fill="${SK}"/>
 <path d="M-62 -214q0-82 62-82t62 82q-10 12-20 0q0-52-42-52t-42 52q-10 12-20 0z" fill="#ff8c1a"/>
 ${[[-30,-262],[0,-280],[30,-262],[-48,-232],[48,-232]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')}
 ${eye(-17,-226,7)}${eye(17,-226,7)}
 <circle cx="-30" cy="-206" r="7" fill="#ff8fa3" opacity=".55"/><circle cx="30" cy="-206" r="7" fill="#ff8fa3" opacity=".55"/>
 <path d="M-12 -202q12 11 24 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
}
const ring=()=>`<circle cx="0" cy="0" r="22" fill="none" stroke="#ffc93c" stroke-width="9"/><path d="M-13 -20l13-20 13 20z" fill="#ff4d8d" stroke="#ffc93c" stroke-width="4" stroke-linejoin="round"/>`;
const spark=(x,y,s=1,d=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="twk" style="animation-delay:${d}s" d="M0 -26L6 -6 26 0 6 6 0 26-6 6-26 0-6-6z" fill="#fff6a8"/></g>`;
function box(){
 return `${shd(70)}<rect x="-62" y="-92" width="124" height="92" rx="8" fill="#a0622d"/><rect x="-62" y="-60" width="124" height="12" fill="#7a4a22"/><rect x="-8" y="-92" width="16" height="92" fill="#ffd23f"/>
 <g class="lid"><rect x="-70" y="-112" width="140" height="26" rx="7" fill="#7a4a22"/><rect x="-10" y="-112" width="20" height="26" fill="#ffd23f"/></g>`;
}
function snake(crown){
 return `${shd(70)}<ellipse cx="0" cy="-14" rx="70" ry="20" fill="#4f9e33"/><ellipse cx="0" cy="-34" rx="52" ry="18" fill="#5cb03a"/>
 <path d="M10 -44q46-40 0-80q-34-30 0-62" stroke="#6cc04a" stroke-width="32" fill="none" stroke-linecap="round"/>
 <path d="M10 -44q46-40 0-80q-34-30 0-62" stroke="#ffe066" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="2 22" opacity=".8"/>
 <ellipse cx="6" cy="-200" rx="42" ry="34" fill="#7fd45a"/>
 ${eye(-8,-206,8)}${eye(22,-206,8)}
 <circle cx="-22" cy="-188" r="6" fill="#ff8fa3" opacity=".6"/><circle cx="34" cy="-188" r="6" fill="#ff8fa3" opacity=".6"/>
 <path d="M0 -184q8 8 16 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 ${crown?`<path d="M-22 -226l6-30 14 18 10-26 10 26 14-18 6 30z" fill="#ffd23f" stroke="#e0a800" stroke-width="3" stroke-linejoin="round"/><circle cx="8" cy="-240" r="5" fill="#ff4d8d"/>`:''}`;
}
function genie(){
 return `<g class="puff">${[[-90,-30,50],[0,-20,60],[90,-30,50],[-40,-70,44],[50,-70,44]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".9"/>`).join('')}</g>
 <path d="M-50 -60q-30-160 50-240q80 80 50 240z" fill="#5ab0e8"/>
 <path d="M-110 -240q-40-30-10-70" stroke="#4b9bd6" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M110 -240q40-30 10-70" stroke="#4b9bd6" stroke-width="34" fill="none" stroke-linecap="round"/>
 <path d="M-100 -200q100 40 200 0v-100q-100 30-200 0z" fill="#6cc3f5"/>
 <rect x="-90" y="-210" width="180" height="20" rx="10" fill="#ffd23f"/>
 <circle cx="0" cy="-360" r="84" fill="#6cc3f5"/>
 <path d="M0 -444q10-30 30-30" stroke="#3a7bd5" stroke-width="16" fill="none" stroke-linecap="round"/>
 ${eye(-30,-370,12)}${eye(30,-370,12)}
 <path d="M-36 -330q36 34 72 0" stroke="${INK}" stroke-width="7" fill="#fff" stroke-linecap="round"/>
 <circle cx="-56" cy="-336" r="11" fill="#ff8fa3" opacity=".5"/><circle cx="56" cy="-336" r="11" fill="#ff8fa3" opacity=".5"/>
 <circle cx="-86" cy="-360" r="9" fill="#ffd23f"/><circle cx="86" cy="-360" r="9" fill="#ffd23f"/>`;
}
function palace(){
 const dome=(x,y,w,c)=>`<path d="M${x-w} ${y}q0-${w*1.2} ${w}-${w*1.7}q${w} ${w*.5} ${w} ${w*1.7}z" fill="${c}"/><rect x="${x-3}" y="${y-w*1.7-30}" width="6" height="30" fill="#e0a800"/><path d="M${x+3} ${y-w*1.7-30}l26 8-26 8z" fill="#ff4d6d"/>`;
 return `${shd(300)}
 <rect x="-280" y="-200" width="560" height="200" fill="#fff0f6"/><rect x="-280" y="-214" width="560" height="20" fill="#ffc2dc"/>
 <rect x="-330" y="-330" width="110" height="330" fill="#ffe0ef"/><rect x="220" y="-330" width="110" height="330" fill="#ffe0ef"/>
 <rect x="-130" y="-320" width="260" height="120" fill="#ffe0ef"/>
 ${dome(-275,-330,62,'#ffc93c')}${dome(275,-330,62,'#ffc93c')}${dome(0,-320,120,'#ffb020')}
 <path d="M-40 0v-90q40-50 80 0v90z" fill="#8e44d9"/>
 ${[-220,-160,150,210,-300,250].map(x=>`<path d="M${x} -110v-40q15-20 30 0v40z" fill="#7cc3f5"/>`).join('')}
 ${[-300,250,-60,10].map(x=>`<path d="M${x} -250v-40q15-20 30 0v40z" fill="#7cc3f5"/>`).join('')}`;
}
function magpie(o={}){
 return `<g class="${o.sleep?'':'flap'}"><path d="M-10 -10q-40-70-90-40q40 0 70 50z" fill="#3d6bff"/></g>
 <path d="M-50 -10l-80 20 70 10z" fill="#1d2440"/>
 <ellipse cx="0" cy="0" rx="58" ry="40" fill="#1d2440"/><ellipse cx="10" cy="12" rx="36" ry="24" fill="#fff"/>
 <circle cx="48" cy="-28" r="30" fill="#1d2440"/>
 ${o.sleep?`<path d="M50 -32q8 6 16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`:`<circle cx="56" cy="-32" r="9" fill="#fff"/><circle cx="59" cy="-31" r="5" fill="${INK}"/><path d="M44 -46l24 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`}
 <path d="M74 -26l26 6-26 8z" fill="#ffb020"/>
 ${o.ring?`<g transform="translate(104 -10) scale(.55)" class="glow">${ring()}</g>`:''}`;
}
function cat(){
 return `${shd(50)}<ellipse cx="0" cy="-50" rx="46" ry="50" fill="#ffad5a"/><path d="M40 -30q50 -10 40 -70" stroke="#ff9f43" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-36" rx="26" ry="30" fill="#ffd9a8"/>
 <g transform="translate(-50 -170) scale(1)">${strip(AN[0].svg)}</g>`;
}
function dog(){
 return `${shd(70)}<ellipse cx="0" cy="-60" rx="70" ry="44" fill="#c9905f"/><rect x="-56" y="-40" width="22" height="40" rx="10" fill="#a86f40"/><rect x="34" y="-40" width="22" height="40" rx="10" fill="#a86f40"/>
 <path d="M-66 -80q-30-30-20-50" stroke="#c9905f" stroke-width="14" fill="none" stroke-linecap="round" class="wag"/>
 <g transform="translate(20 -190) scale(1.05)">${strip(AN[1].svg)}</g>`;
}
const tree=()=>`${shd(80)}<rect x="-18" y="-160" width="36" height="160" rx="12" fill="#8a5a35"/><circle cx="0" cy="-230" r="100" fill="#5cb03a"/><circle cx="-70" cy="-180" r="60" fill="#6cc04a"/><circle cx="70" cy="-180" r="60" fill="#6cc04a"/>${[[-40,-240],[30,-200],[50,-270]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#e8343a"/>`).join('')}`;
const house=()=>`${shd(170)}<rect x="-160" y="-220" width="320" height="220" fill="#ffe7c7"/><path d="M-190 -210L0 -360l190 150z" fill="#e8343a"/><rect x="-50" y="-130" width="100" height="130" rx="10" fill="#a0622d"/><circle cx="30" cy="-64" r="7" fill="#ffd23f"/><rect x="-140" y="-170" width="70" height="60" rx="6" fill="#7cc3f5" stroke="#fff" stroke-width="6"/><rect x="70" y="-170" width="70" height="60" rx="6" fill="#7cc3f5" stroke="#fff" stroke-width="6"/>`;
const sun=(x,y)=>`<g transform="translate(${x} ${y})"><g class="spin">${Array.from({length:12},(_,i)=>`<rect x="-6" y="-120" width="12" height="40" rx="6" fill="#ffd23f" transform="rotate(${i*30})"/>`).join('')}</g><circle r="70" fill="#ffd23f"/>${eye(-22,-8,8)}${eye(22,-8,8)}<path d="M-20 18q20 16 40 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const cloudS=(x,y,s=1,d=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="drift" style="animation-delay:-${d}s"><ellipse cx="0" cy="0" rx="90" ry="34" fill="#fff"/><circle cx="-30" cy="-24" r="38" fill="#fff"/><circle cx="26" cy="-30" r="44" fill="#fff"/></g></g>`;
const waves=(y,c,d=0)=>`<g class="sea" style="animation-delay:-${d}s"><path d="M-200 ${y}${Array.from({length:12},()=>'q50-30 100 0t100 0').join('')}V900H-200z" fill="${c}"/></g>`;
const tower=()=>`<rect x="-80" y="-420" width="160" height="420" fill="#b8a7d9"/>${[0,1,2,3,4,5].map(i=>`<rect x="-80" y="${-410+i*70}" width="160" height="6" fill="#9c8ac4"/>`).join('')}<path d="M-110 -410L0 -560l110 150z" fill="#8e44d9"/><path d="M-26 -260v-50q26-30 52 0v50z" fill="#2b1a4f"/>`;
const apple=()=>FR[0].svg.replace('<svg','<svg x="-50" y="-100" width="100" height="100"');
const coin=()=>`<circle r="20" fill="#ffc93c" stroke="#e0a800" stroke-width="5"/><text y="8" text-anchor="middle" font-size="22" font-weight="800" fill="#e0a800" font-family="Baloo 2,sans-serif">₺</text>`;
const heart=()=>`<path d="M0 30C-30 8-40-6-40-20c0-12 10-20 20-20 9 0 16 6 20 12 4-6 11-12 20-12 10 0 20 8 20 20 0 14-10 28-40 50z" fill="#ff4d8d"/>`;

/* --- eğitici masallar için ek karakterler --- */
function critter(head,c,feet){
 return `${shd(55)}<ellipse cx="-30" cy="-8" rx="20" ry="10" fill="${feet||c}"/><ellipse cx="30" cy="-8" rx="20" ry="10" fill="${feet||c}"/>
 <ellipse cx="0" cy="-58" rx="54" ry="56" fill="${c}"/><ellipse cx="0" cy="-46" rx="30" ry="32" fill="#fff" opacity=".35"/>
 <g transform="translate(-60 -205) scale(1.2)">${strip(head)}</g>`;
}
const duckC=()=>critter(AN[3].svg,'#ffd93b','#ff8c1a');
const frogC=()=>critter(AN[5].svg,'#5cc24a');
const catC=()=>critter(AN[0].svg,'#ffad5a');
const sheepC=()=>`${shd(70)}${[[-50,-70],[-20,-100],[20,-100],[50,-70],[30,-40],[-30,-40],[0,-60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="38" fill="#fff" stroke="#e2dcef" stroke-width="3"/>`).join('')}<rect x="-40" y="-30" width="18" height="30" rx="8" fill="#5b4f6e"/><rect x="22" y="-30" width="18" height="30" rx="8" fill="#5b4f6e"/><g transform="translate(-75 -215) scale(1.1)">${strip(AN[4].svg)}</g>`;
function bala(m='smile'){
 const mouth={smile:`<path d="M42 68q8 8 16 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  sad:`<path d="M42 72q8-7 16 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M34 58q-3 8 0 10q3-2 0-10z" fill="#5ab0e8"/>`,
  teeth:`<path d="M36 64q14 16 28 0z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M45 64v6M55 64v6" stroke="#ddd" stroke-width="2"/>`}[m];
 return `${shd(50)}<rect x="-34" y="-50" width="18" height="46" rx="9" fill="#ffb020"/><rect x="16" y="-50" width="18" height="46" rx="9" fill="#ffb020"/><ellipse cx="-26" cy="-6" rx="18" ry="9" fill="#ff7a2f"/><ellipse cx="26" cy="-6" rx="18" ry="9" fill="#ff7a2f"/>
 <g transform="translate(-100 -230) scale(2)">${strip(pofi).replace(/<path d="M42 68q8 8 16 0"[^>]*\/>/,mouth)}</g>`;
}
const owl=()=>`${shd(50)}<ellipse cx="0" cy="-70" rx="56" ry="70" fill="#a0622d"/><ellipse cx="0" cy="-52" rx="34" ry="44" fill="#f2d3b3"/><path d="M-50 -120l-6-36 30 20zM50 -120l6-36-30 20z" fill="#7a4a22"/><circle cx="-22" cy="-100" r="20" fill="#fff"/><circle cx="22" cy="-100" r="20" fill="#fff"/>${eye(-20,-98,10)}${eye(24,-98,10)}<path d="M-8 -82l8 14 8-14z" fill="#ffb020"/>`;
const turtle=()=>`${shd(90)}<ellipse cx="-50" cy="-12" rx="16" ry="12" fill="#8fd14f"/><ellipse cx="50" cy="-12" rx="16" ry="12" fill="#8fd14f"/><circle cx="100" cy="-50" r="30" fill="#8fd14f"/>${eye(108,-56,6)}<path d="M100 -38q8 6 16 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-90 -14q0-90 90-90t90 90z" fill="#4f9e33"/>${[[-40,-50],[0,-74],[40,-50],[0,-34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#6cc04a"/>`).join('')}`;
const moon=()=>`<circle r="90" fill="#fff6c2"/><circle cx="-30" cy="-30" r="14" fill="#f2e7a0"/><circle cx="34" cy="30" r="10" fill="#f2e7a0"/>${eye(-26,0,9)}${eye(26,0,9)}<path d="M-20 30q20 16 40 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const star=(x,y,s=1,d=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="twk" style="animation-delay:${d}s" d="M0 -30l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z" fill="#ffe066"/></g>`;
const ball=()=>`<circle cx="0" cy="-40" r="40" fill="#e8343a"/><path d="M-40 -40q40 22 80 0" stroke="#fff" stroke-width="8" fill="none"/><ellipse cx="-14" cy="-58" rx="10" ry="6" fill="#fff" opacity=".5"/>`;
const candy=c=>`<path d="M-30 0l-34-24v48z" fill="${c}"/><path d="M30 0l34-24v48z" fill="${c}"/><circle r="32" fill="${c}"/><path d="M-18 -18l36 36" stroke="#fff" stroke-width="7" opacity=".6"/>`;
const brush=()=>`<rect x="-10" y="-10" width="200" height="22" rx="11" fill="#3d6bff"/><rect x="150" y="-34" width="50" height="26" rx="4" fill="#fff" stroke="#cfe0ff" stroke-width="3"/>${[156,168,180,192].map(x=>`<rect x="${x}" y="-46" width="6" height="14" rx="3" fill="#7cc3f5"/>`).join('')}`;
const germ=c=>`<path d="M0 -40q20-10 26 10q24 0 16 22q16 16-6 26q0 22-24 14q-16 16-28-2q-22 4-18-18q-18-14 2-28q-4-22 18-20q6-14 14-4z" fill="${c}"/>${eye(-10,-12,7)}${eye(12,-12,7)}<path d="M-20 -24l12 6M22 -24l-12 6" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M-8 8q8-6 16 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const bubble=(x,y,r,d)=>`<circle class="rise" style="--d:${d}s" cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#bfe6ff" stroke-width="3" opacity=".9"/>`;
const bed=()=>`${shd(200)}<rect x="-200" y="-150" width="30" height="150" rx="10" fill="#a0622d"/><rect x="170" y="-110" width="30" height="110" rx="10" fill="#a0622d"/><rect x="-190" y="-90" width="380" height="50" rx="16" fill="#ffd9ec"/><path d="M-120 -96q120-40 300 0v40h-300z" fill="#b07cff"/>${[[-60,-80],[0,-90],[60,-84],[120,-80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#ffe066"/>`).join('')}<ellipse cx="-150" cy="-104" rx="44" ry="22" fill="#fff"/>`;
const seed=()=>`<ellipse cx="0" cy="-12" rx="14" ry="10" fill="#a0622d"/>`;
const mound=()=>`<ellipse cx="0" cy="0" rx="90" ry="26" fill="#8a5a35"/>`;
const sprout=()=>`<path d="M0 0v-70" stroke="#4f9e33" stroke-width="8"/><ellipse cx="-22" cy="-66" rx="24" ry="12" fill="#6cc04a" transform="rotate(-30 -22 -66)"/><ellipse cx="22" cy="-76" rx="24" ry="12" fill="#6cc04a" transform="rotate(30 22 -76)"/>`;
const flower=()=>`<path d="M0 0v-220" stroke="#4f9e33" stroke-width="12"/><ellipse cx="-40" cy="-90" rx="40" ry="16" fill="#6cc04a" transform="rotate(-30 -40 -90)"/><ellipse cx="40" cy="-130" rx="40" ry="16" fill="#6cc04a" transform="rotate(30 40 -130)"/>${Array.from({length:8},(_,i)=>`<ellipse cx="0" cy="-275" rx="22" ry="44" fill="#ffd23f" transform="rotate(${i*45} 0 -230)"/>`).join('')}<circle cx="0" cy="-230" r="36" fill="#ff8c1a"/>${eye(-12,-236,6)}${eye(12,-236,6)}<path d="M-10 -218q10 8 20 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
const can=()=>`<path d="M-50 -90h90v90h-90z" fill="#3d9be0"/><path d="M40 -70l70-40v16l-60 44z" fill="#3d9be0"/><path d="M-50 -70q-40 0-40 30t40 30" stroke="#3d9be0" stroke-width="12" fill="none"/>`;
const drops=(x,y,d=0)=>`<g transform="translate(${x} ${y})">${[[0,0],[30,20],[-24,30],[10,50]].map(([a,b],i)=>`<path class="rain" style="animation-delay:${d+i*.25}s" d="M${a} ${b}q-8 14 0 18q8-4 0-18z" fill="#5ab0e8"/>`).join('')}</g>`;
const firefly=(x,y,d)=>`<circle class="twk" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="9" fill="#fff59a"/>`;
