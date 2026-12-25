let D=window.DATA, kelas, materi, skor=0, st={}, badge=new Set();
const A=document.getElementById('app'), $=s=>A.querySelector(s), all=s=>[...A.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const acak=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const LV=['','Warga Pemula','Warga Terampil','Warga Cerdas'];
const BADGE=['Sahabat Pancasila','Jago Musyawarah','Ahli Gotong Royong','Penjaga Persatuan','Warga Jujur','Penjaga Persatuan','Pahlawan Kebinekaan'];
function show(h){A.innerHTML=h;scrollTo(0,0)}
function klik(s,f){all(s).forEach((e,n)=>e.onclick=()=>f(n,e))}
function home(){show(`<div class="card" style="text-align:center"><span class="big">🏡🌴🏫🌾🏘️</span><h1>JELAJAH KAMPUNG PANCASILA</h1><p>Misi Warga Cilik</p><button class="main" id="go">▶ MULAI BERMAIN</button></div>`);$('#go').onclick=pilihKelas}
function pilihKelas(){show(`<h2>Pilih kelasmu</h2><div class="grid">${[1,2,3,4,5,6].map(k=>`<button class="k">Kelas ${k}</button>`).join('')}</div>`);
klik('.k',n=>{kelas=n+1;st={};skor=0;badge.clear();show(`<h2>Materi kelas ${kelas}</h2><div class="grid">${D.materi[kelas].map(m=>`<button class="m">${esc(m[0])}</button>`).join('')}</div>`);klik('.m',i=>{materi=D.materi[kelas][i];peta()})})}
const misiDi=l=>D.misi.filter(m=>m.l==l&&String(m.k||'123456').includes(kelas));
const POS=[[90,90],[270,90],[180,200],[90,310],[270,310],[90,440],[270,440]];
const poly=(p,f)=>`<polygon points="${p}" fill="${f}"/>`;
const pohon=(x,y)=>`<rect x="${x-3}" y="${y}" width="6" height="14" fill="#8a5a33"/>${poly(`${x},${y-30} ${x+17},${y+3} ${x-17},${y+3}`,'#1f7a3d')}${poly(`${x},${y-40} ${x+12},${y-14} ${x-12},${y-14}`,'#2f9a50')}`;
function bangunan(l){if(l==2)return poly('0,-30 62,0 0,32 -62,0','#6fbf5a')+pohon(-28,-4)+pohon(28,-4)+pohon(0,8);
if(l==5)return poly('0,-34 66,0 0,34 -66,0','#e2b675')+'<path d="M-33 -17L33 17M-33 17L33 -17" stroke="#fff" stroke-width="3"/><circle r="9" fill="#fff" stroke="#333"/>';
const atap=['#d9433b','#8a5a33','','#2b79c2','#ffb000','','#8e44ad'][l];
return poly('-48,-8 0,14 0,46 -48,24','#fff4d6')+poly('48,-8 0,14 0,46 48,24','#e8d3a3')+poly('-56,-8 0,-44 0,18',atap)+poly('56,-8 0,-44 0,18',atap)+'<path d="M-56 -8L0 -44L56 -8" fill="none" stroke="#0004" stroke-width="4"/><path d="M14 40V20l14 -6v20Z" fill="#8a5a33"/><path d="M-36 6l14 6v12l-14 -6Z" fill="#8fd3ff"/>'}
function peta(){const buka=[...String(materi[1])].map(Number);
const lok=POS.map(([x,y],l)=>{const ms=misiDi(l),aktif=buka.includes(l)&&ms.length,n=ms.filter(m=>st[m.id]).length;
const tanda=!aktif?'🔒 Belum terbuka':n==ms.length?'✅ Selesai':(n?'🟡 ':'⬜ ')+n+'/'+ms.length;
return`<g transform="translate(${x} ${y})" ${aktif?`class="loc" data-l="${l}" role="button" tabindex="0"`:'class="kunci"'}>${bangunan(l)}<text y="-48" font-size="26">${D.lokasi[l][0]}</text><rect x="-78" y="48" width="156" height="42" rx="10" fill="#fff"/><text y="65" font-size="14" font-weight="700">${esc(D.lokasi[l][1])}</text><text y="82" font-size="12">${tanda}</text></g>`}).join('');
show(`<h2>Peta Jelajah Kampung Pancasila</h2><p>⭐ ${skor} poin · 🏅 ${[...badge].join(', ')||'belum ada lencana'}</p><svg class="kampung" viewBox="0 0 360 540" text-anchor="middle"><rect width="360" height="540" rx="18" fill="#9ed67f"/><path d="M-10 190C80 130 100 260 190 280S300 370 370 360" fill="none" stroke="#4fc3d9" stroke-width="22"/><path d="M90 140L270 140L90 360L270 360L90 490L270 490M180 200V440" fill="none" stroke="#f1d9a0" stroke-width="16" stroke-linejoin="round"/>${[[22,215],[338,215],[345,30],[18,30],[180,60],[180,380],[180,500],[340,520]].map(p=>pohon(...p)).join('')}${lok}</svg>`);
all('.loc').forEach(g=>{g.onclick=()=>{const ms=misiDi(+g.dataset.l);main(ms.find(m=>!st[m.id])||ms[0])};g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();g.onclick()}}})}
let ac,bunyiOn=true;
function bunyi(nada){if(!bunyiOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();nada.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
function main(m){let coba=0,petunjuk=false,cek;
show(`<div class="card"><small>${LV[m.v]}</small><p>${esc(m.c)}</p><b>${esc(m.q)}</b></div><div id="arena"></div><p id="msg" aria-live="polite"></p><button id="hint">💡 Petunjuk</button> <button id="ulang">🔁 Ulangi</button> <button id="peta">🗺️ Peta</button> <button class="main" id="cek">✔ Periksa</button>`);
const ar=$('#arena'),msg=t=>$('#msg').textContent=t;
$('#hint').onclick=()=>{petunjuk=true;msg(m.h)};$('#ulang').onclick=()=>main(m);$('#peta').onclick=peta;
const menang=(info='')=>{bunyi([523,659,784,1047]);const s=petunjuk?60:coba?80:100;if(!st[m.id]){st[m.id]=s;skor+=s}
if(misiDi(m.l).every(x=>st[x.id]))badge.add(BADGE[m.l]);
show(`<div class="card"><h2>🎉 Misi berhasil!</h2><p>Skor misi: ${s}</p><p>${esc(info)}</p><p>${esc(m.p)}</p>${badge.has(BADGE[m.l])?`<p>🏅 ${BADGE[m.l]}</p>`:''}<button class="main" id="next">Lanjut bermain</button></div>`);$('#next').onclick=peta};
const salah=t=>{bunyi([220,175]);coba++;msg(t||'Belum tepat. Amati lagi, lalu coba perbaiki.')};
if(m.t=='s'||m.t=='o'){
const b=m.t=='o'?m.i.map((_,n)=>'Urutan '+(n+1)):m.b, it=m.t=='o'?m.i.map((x,n)=>[x,String(n)]):m.i;
ar.innerHTML=`<div class="zone" data-z="-1">${acak(it.map((x,n)=>`<button class="item" data-n="${n}">${esc(x[0])}</button>`)).join('')}</div><p>Seret, atau ketuk kartu lalu ketuk kotak tujuan.</p><div class="grid">${b.map((x,n)=>`<div class="zone" data-z="${n}"><b>${esc(x)}</b><br></div>`).join('')}</div>`;
let sel;const taruh=(e,z)=>{z.append(e);e.classList.remove('sel');sel=null};
all('.zone').forEach(z=>z.onclick=()=>sel&&taruh(sel,z));
all('.item').forEach(e=>{let x,y,geser;
e.onpointerdown=v=>{x=v.clientX;y=v.clientY;geser=false;e.setPointerCapture(v.pointerId)};
e.onpointermove=v=>{if(!e.hasPointerCapture(v.pointerId))return;const dx=v.clientX-x,dy=v.clientY-y;if(Math.hypot(dx,dy)>8)geser=true;if(geser){e.style.transform=`translate(${dx}px,${dy}px)`;e.style.zIndex=9}};
e.onpointerup=v=>{if(!geser)return;e.style.transform='';e.style.pointerEvents='none';const z=document.elementFromPoint(v.clientX,v.clientY)?.closest('.zone');e.style.pointerEvents='';if(z)taruh(e,z)};
e.onpointercancel=()=>e.style.transform='';
e.onclick=v=>{v.stopPropagation();if(geser)return;if(sel&&sel!=e)sel.classList.remove('sel');sel=e;e.classList.add('sel')}});
cek=()=>{const n={};const ok=all('.item').every(e=>{const z=e.parentElement.dataset.z;n[z]=(n[z]||0)+1;return it[e.dataset.n][1].includes(z)&&z!='-1'});
ok&&(!m.one||Object.values(n).every(v=>v==1))&&(!m.eq||Object.values(n).every(v=>v==m.eq))?menang():salah()}}
else if(m.t=='c'){let p;const o=acak(m.o);
ar.innerHTML=`<div class="grid">${o.map(x=>`<button class="o">${esc(x[0])}</button>`).join('')}</div><div id="al"></div>`;
klik('.o',(n,e)=>{p=o[n];all('.o').forEach(x=>x.classList.toggle('sel',x==e));msg('Akibatnya: '+p[2]);
$('#al').innerHTML='<p>Apa alasanmu?</p>'+acak(m.r).map(r=>`<label class="card" style="display:block"><input type="radio" name="r" value="${m.r.indexOf(r)}"> ${esc(r)}</label>`).join('')});
cek=()=>{const r=$('input:checked');if(!p||!r)return msg('Pilih tindakan dan alasannya dulu.');p[1]&&r.value=='0'?menang(p[2]):salah('Pikirkan lagi akibat dan alasannya.')}}
else if(m.t=='p'){const img=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#9bdcff"/><circle cx="250" cy="45" r="28" fill="#ffd23f"/><rect y="200" width="300" height="100" fill="#5cb85c"/><path d="M20 120L75 70L130 120Z" fill="#d9433b"/><rect x="30" y="120" width="90" height="85" fill="#fff4d6"/><text x="110" y="255" font-size="55">🧹🌱🗑️</text><text x="140" y="200" font-size="60">👧👦</text></svg>')}")`;
let u=acak([0,1,2,3,4,5,6,7,8]),a=null;
const gambar=()=>{ar.innerHTML=`<div class="puz">${u.map((k,n)=>`<button class="t${a===n?' sel':''}" aria-label="potongan ${k+1}" style='background-image:${img};background-position:-${k%3*100}px -${(k/3|0)*100}px;${a===n?'opacity:.6':''}'></button>`).join('')}</div>`;
klik('.t',n=>{if(a===null)a=n;else{[u[a],u[n]]=[u[n],u[a]];a=null}gambar()})};gambar();
cek=()=>u.every((k,n)=>k==n)?menang():salah()}
else{let pos=0,s=[7,13,21];
const gambar=()=>{ar.innerHTML=`<div class="map">${[...Array(25)].map((_,n)=>`<div>${n==pos?'🧒':s.includes(n)?'🍂':n==24?'🗑️':''}</div>`).join('')}</div><div class="pad"><i></i><button class="d">⬆️</button><i></i><button class="d">⬅️</button><button class="d">⬇️</button><button class="d">➡️</button></div>`;
klik('.d',n=>{const r=pos/5|0,c=pos%5;if(n==0&&r)pos-=5;if(n==1&&c)pos--;if(n==2&&r<4)pos+=5;if(n==3&&c<4)pos++;s=s.filter(x=>x!=pos);gambar()})};gambar();
cek=()=>pos==24&&!s.length?menang():salah('Pungut semua sampah, lalu berdiri di tempat sampah.')}
$('#cek').onclick=()=>cek()}
document.getElementById('home').onclick=home;const sb=document.getElementById('suara');sb.onclick=()=>{bunyiOn=!bunyiOn;sb.textContent=bunyiOn?'🔊':'🔇'};home();
if(GAS_URL){window.terimaData=r=>{if(r.ok&&r.data.misi.length)D=r.data};const s=document.createElement('script');s.src=GAS_URL+'?callback=terimaData';document.body.append(s)}
