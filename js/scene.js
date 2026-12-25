const R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const O_=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const P=(p,f)=>`<polygon points="${p}" fill="${f}"/>`;
const T=(x,y,s,t,f='#222')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${f}" text-anchor="middle">${t}</text>`;
const pohon=(x,y)=>R(x-3,y,7,18,'#8a5a33')+O_(x-9,y-2,12,'#2e8b45')+O_(x+10,y-2,12,'#247a3c')+O_(x,y-14,15,'#3fa556');
function anak(x,y,baju='#fff',bawah='#d32f2f',kata='',s=1){return`<g transform="translate(${x} ${y}) scale(${s})"${kata?` class="warga" data-say="${kata}"`:''}><ellipse cy="1" rx="11" ry="3" fill="#0003"/><g class="kaki k1">${R(-6,-12,5,12,'#333',2)}</g><g class="kaki k2">${R(1,-12,5,12,'#333',2)}</g>${R(-9,-19,18,9,bawah,3)}${R(-8,-32,16,15,baju,5)}${P('-2,-31 2,-31 0,-20','#d32f2f')}${O_(0,-41,10,'#f3c099')}<path d="M-10 -42Q-9 -54 0 -52Q11 -53 10 -41Q3 -47 -10 -42Z" fill="#3b2416"/>${O_(-3.5,-40,1.4,'#222')}${O_(3.5,-40,1.4,'#222')}<path d="M-3 -36q3 3 6 0" stroke="#922" fill="none"/></g>`}
const bendera=(x,y)=>R(x,y,2,54,'#777')+R(x+2,y,22,8,'#d32f2f')+R(x+2,y+8,22,8,'#fff');
const umbul=(x,y,w)=>`<path d="M${x} ${y}q${w/2} 16 ${w} 0" stroke="#555" fill="none"/>`+[...Array(9)].map((_,i)=>{const a=x+w*(i+.5)/9,b=y+32*((i+.5)/9)*(1-(i+.5)/9);return P(`${a-6},${b} ${a+6},${b} ${a},${b+13}`,['#d32f2f','#ffc107','#1976d2'][i%3])}).join('');
const lapak=(x,y,c)=>R(x-28,y-6,4,36,'#8a5a33')+R(x+24,y-6,4,36,'#8a5a33')+[0,1,2,3,4,5].map(i=>R(x-33+i*11,y-22,11,18,i%2?'#fff':c,4)).join('')+R(x-30,y+10,60,18,'#b5793f',3)+[0,1,2,3,4,5].map(i=>O_(x-23+i*9,y+9,5,['#e53935','#fb8c00','#7cb342'][i%3])).join('');
const BANGUN=[
()=>bendera(52,-30)+R(-55,-8,100,38,'#fff3d6')+P('-63,-6 -40,-34 30,-34 53,-6','#c62828')+[-44,-24,14,30].map(x=>R(x,2,11,13,'#81d4fa')).join('')+R(-8,6,16,24,'#795548')+R(-22,-22,34,11,'#fff',2)+T(-5,-13,9,'SD NEGERI'),
()=>R(-52,26,104,8,'#a1887f')+[-42,-16,12,38].map(x=>R(x,-4,6,30,'#6d4c41')).join('')+P('-62,0 -34,-22 34,-22 62,0','#8d4a2b')+P('-34,-22 -14,-44 14,-44 34,-22','#a65d36')+anak(-28,28,'#8e24aa','#444','',.5)+anak(24,28,'#1e88e5','#444','',.5),
()=>`<ellipse rx="64" ry="30" cy="8" fill="#66bb6a"/>`+pohon(-42,-8)+pohon(44,-10)+R(-18,4,36,5,'#8d6e63')+R(-15,9,4,10,'#5d4037')+R(11,9,4,10,'#5d4037')+[-30,-6,20,36].map((x,i)=>O_(x,23,4,i%2?'#ffeb3b':'#ec407a')).join('')+R(24,0,11,15,'#1976d2',2),
()=>R(-42,-6,70,36,'#ffe0b2')+P('-52,-4 -7,-40 38,-4','#e65100')+R(-14,8,15,22,'#6d4c41')+R(-36,4,14,12,'#81d4fa')+R(8,4,14,12,'#81d4fa')+pohon(48,4)+[0,1,2,3,4,5,6,7,8,9].map(i=>R(-55+i*11,22,5,14,'#fff',2)).join(''),
()=>lapak(-30,0,'#e53935')+lapak(36,4,'#1e88e5'),
()=>R(-62,-22,124,52,'#d9a86c',6)+`<g stroke="#fff" stroke-width="2" fill="none"><rect x="-55" y="-16" width="110" height="40"/><path d="M0 -16V24"/><circle cy="4" r="10"/></g>`+R(-60,-8,7,24,'#fff')+R(53,-8,7,24,'#fff')+O_(0,4,5,'#222'),
()=>R(-58,10,116,22,'#6d4c41')+R(-54,-30,108,40,'#7b1fa2')+umbul(-56,-34,112)+anak(-30,28,'#ffb300','#6a1b9a','',.6)+anak(0,28,'#00897b','#b71c1c','',.6)+anak(30,28,'#c62828','#212121','',.6)];
const POS=[[88,80],[272,80],[180,220],[88,360],[272,360],[88,500],[272,500]];
let tempat=null,sibuk=false;
function peta(){document.body.className='';sibuk=false;const buka=[...String(materi[1])].map(Number),[px,py]=tempat===null?[180,668]:[POS[tempat][0],POS[tempat][1]+94];
const lok=POS.map(([x,y],l)=>{const ms=misiDi(l),ok=buka.includes(l)&&ms.length,n=ms.filter(m=>st[m.id]).length;
return`<g transform="translate(${x} ${y})" ${ok?`class="loc" data-l="${l}" role="button" tabindex="0"`:'class="kunci"'}>${BANGUN[l]()}${R(-70,40,140,36,'#fff',10)}${T(0,55,13,esc(D.lokasi[l][1]))}${T(0,70,11,!ok?'🔒 Belum terbuka':n==ms.length?'✅ Selesai':`🪙 Misi ${n}/${ms.length}`)}</g>`}).join('');
show(`<h2>Peta Desa Pancasila</h2><p>🪙 ${skor} koin · 🏅 ${[...badge].join(', ')||'belum ada lencana'}<br>Ketuk tempat tujuanmu.</p><svg class="kampung" viewBox="0 0 360 700">${R(0,0,360,700,'#9ccc65',18)}<path d="M-10 150C90 120 120 300 230 300S330 270 370 300" stroke="#4fc3f7" stroke-width="24" fill="none"/><path d="M180 690V174M88 174H272M88 314H272M88 454H272M88 594H272" stroke="#e8cf9a" stroke-width="22" fill="none" stroke-linecap="round"/>${[[20,200],[340,210],[180,60],[25,30],[335,30],[180,400],[180,540],[40,650],[320,650]].map(p=>pohon(...p)).join('')}${lok}${R(122,632,14,60,'#8d4a2b')}${R(224,632,14,60,'#8d4a2b')}${P('110,634 180,608 250,634','#c62828')}${R(134,630,92,18,'#fff8e1',4)}${T(180,643,10,'GERBANG DESA')}<g id="aku">${anak(0,0,'#fff','#d32f2f','',1.1)}</g></svg>`);
const aku=$('#aku');let cur=[px,py];const taruh=(x,y,h=1)=>aku.setAttribute('transform',`translate(${x} ${y}) scale(${h} 1)`);taruh(px,py);
aku.scrollIntoView({block:'center'});
all('.loc').forEach(g=>{g.onclick=()=>{if(sibuk)return;sibuk=true;bunyi([660],'triangle');const l=+g.dataset.l,[tx,ty]=POS[l],jalur=[[180,cur[1]],[180,ty+94],[tx,ty+94]];aku.classList.add('jalan');g.scrollIntoView({block:'center',behavior:'smooth'});
let lalu,injak=0;const gerak=t=>{if(!aku.isConnected)return;const d=Math.min((t-(lalu||t))/1000,.05);lalu=t;const [a,b]=jalur[0],dx=a-cur[0],dy=b-cur[1],j=Math.hypot(dx,dy),s=170*d;
if(j<=s){cur=jalur.shift()}else cur=[cur[0]+dx/j*s,cur[1]+dy/j*s];taruh(cur[0],cur[1],dx<-1?-1:1);
if((injak+=d)>.26){injak=0;bunyi([110],'sine',.12)}
if(jalur.length)return requestAnimationFrame(gerak);tempat=l;aku.classList.remove('jalan');bunyi([523,784],'triangle');const ms=misiDi(l);setTimeout(()=>{if(aku.isConnected)main(ms.find(m=>!st[m.id])||ms[0])},350)};requestAnimationFrame(gerak)};
g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();g.onclick()}}})}
function dalam(l,kosong){const A_=kosong?()=>"":anak,dasar=[['#fff3d6','#bc8f6a'],['#b3e5fc','#a1887f'],['#b3e5fc','#7cb342'],['#b3e5fc','#9ccc65'],['#ffe0b2','#c8a27a'],['#b3e5fc','#d9a86c'],['#311b92','#6d4c41']][l];
const isi=[
R(80,22,200,78,'#8d6e63',4)+R(86,28,188,66,'#2e7d32')+T(180,66,18,'Ayo Belajar!','#fff')+bendera(32,70)+A_(105,160,'#fff','#d32f2f','Selamat pagi!',1.3)+A_(255,160,'#fff','#d32f2f','Aku sudah piket.',1.3)+R(85,142,45,8,'#6d4c41')+R(235,142,45,8,'#6d4c41'),
P('20,52 90,8 270,8 340,52','#8d4a2b')+[36,314].map(x=>R(x,50,12,100,'#6d4c41')).join('')+A_(180,135,'#8e24aa','#444','Mari bermusyawarah.',1.5)+[90,135,225,270].map((x,i)=>A_(x,168,['#1e88e5','#43a047','#fb8c00','#e91e63'][i],'#444','Saya usul...',1.1)).join(''),
pohon(45,110)+pohon(315,105)+[['#43a047',130],['#fdd835',165],['#1e88e5',200]].map(([c,x])=>R(x,120,26,36,c,4)+R(x-3,114,32,8,'#555',3)).join('')+A_(90,170,'#fff','#d32f2f','Pilah sampahnya, yuk!',1.3)+A_(265,170,'#ffb300','#333','Aku menyiram bunga.',1.3),
`<g transform="translate(85 105) scale(1.4)">${BANGUN[3]()}</g>`+`<g transform="translate(280 105) scale(1.2)">${BANGUN[3]()}</g>`+A_(155,175,'#26a69a','#444','Halo, tetangga!',1.3)+A_(215,175,'#ec407a','#444','Mari mampir.',1.3),
`<g transform="translate(180 90) scale(1.9)">${lapak(0,0,'#e53935')}</g>`+A_(70,170,'#6d4c41','#333','Silakan, buahnya segar!',1.4)+A_(285,170,'#fff','#d32f2f','Saya antre, ya.',1.4),
`<path d="M30 180L90 95H270L330 180M180 95V180" stroke="#fff" stroke-width="3" fill="none"/>`+pohon(30,80)+pohon(330,80)+O_(180,150,11,'#fff')+A_(100,160,'#d32f2f','#333','Oper ke aku!',1.4)+A_(260,160,'#1976d2','#333','Ayo, semua ikut!',1.4),
umbul(10,14,340)+R(30,135,300,30,'#8d6e63')+[['#c62828','Tari dari Aceh!'],['#ffb300','Tari dari Bali!'],['#00897b','Aku dari Papua.'],['#8e24aa','Kita satu Indonesia!']].map(([c,k],i)=>A_(75+i*70,145,c,'#212121',k,1.5)).join('')][l];
return`<svg class="adegan" viewBox="0 0 360 190">${R(0,0,360,190,dasar[0])}${R(0,120,360,70,dasar[1])}${isi}</svg>`}
let ac,bunyiOn=true;
function bunyi(nada,jenis='sine',vol=.15){if(!bunyiOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();nada.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type=jenis;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.22)})}catch(e){}}
