let D=window.DATA, kelas, materi, skor=0, st={}, badge=new Set();
const A=document.getElementById('app'), $=s=>A.querySelector(s), all=s=>[...A.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const acak=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const LV=['','Warga Pemula','Warga Terampil','Warga Cerdas'];
const BADGE=['Sahabat Pancasila','Jago Musyawarah','Ahli Gotong Royong','Penjaga Persatuan','Warga Jujur','Penjaga Persatuan','Pahlawan Kebinekaan'];
function show(h){A.innerHTML=h;scrollTo(0,0);all('.warga').forEach(w=>w.onclick=()=>{bunyi([740,880],'triangle',.1);const svg=w.ownerSVGElement;svg.querySelector('.balon')?.remove();svg.insertAdjacentHTML('beforeend',`<g class="balon">${R(60,4,240,28,'#fff',14)}${T(180,23,13,w.dataset.say)}</g>`)})}
function klik(s,f){all(s).forEach((e,n)=>e.onclick=()=>f(n,e))}
function home(){document.body.className='';show(`<div class="awal">${sampul()}<img src="assets/kampung.jpg" alt="" onerror="this.remove()"><div class="judul"><h1>JELAJAH KAMPUNG PANCASILA</h1><p>Misi Warga Cilik</p><div class="daftar"><input id="nama" maxlength="12" placeholder="Tulis namamu" aria-label="Nama"><label><input type="radio" name="jk" value="L"> 👦 Cowok</label><label><input type="radio" name="jk" value="P"> 👧 Cewek</label><button class="main" id="go">▶ MULAI BERMAIN</button></div><p id="msg"></p></div></div>`);$('#nama').value=pemain.nama=='Siswa'?'':pemain.nama;$('#go').onclick=()=>{const n=$('#nama').value.trim(),j=$('input[name=jk]:checked');if(!n||!j){$('#msg').textContent='Isi nama dan pilih Cowok atau Cewek dulu, ya.';return}pemain={nama:n,jk:j.value};efek('senang');pilihKelas()}}
function pilihKelas(){show(`<div class="pilih"><h2>Pilih kelasmu</h2><div class="grid">${[1,2,3,4,5,6].map(k=>`<button class="k">🎒<b>Kelas ${k}</b></button>`).join('')}</div></div>`);
klik('.k',n=>{kelas=n+1;st={};skor=0;badge.clear();show(`<div class="pilih"><h2>Materi kelas ${kelas}</h2><div class="grid">${D.materi[kelas].map(m=>`<button class="m">📘<b>${esc(m[0])}</b></button>`).join('')}</div></div>`);klik('.m',i=>{materi=D.materi[kelas][i];tempat=null;peta()})})}
const misiDi=l=>D.misi.filter(m=>m.l==l&&String(m.k||'123456').includes(kelas));
function main(m){let coba=0,petunjuk=false,cek;
document.body.className="t"+m.l;show(`<div class="misi">${panggung(m)}<div class="kanan"><div class="card"><small>${esc(D.lokasi[m.l][1])} · Misi ${misiDi(m.l).indexOf(m)+1}/${misiDi(m.l).length} · ${LV[m.v]} · ${KOIN} ${skor}</small><p>${esc(m.c)}</p><b>${esc(m.q)}</b></div><div id="arena"></div><p id="msg" aria-live="polite"></p><div class="tombol"><button id="hint">💡 Petunjuk</button> <button id="ulang">🔁 Ulangi</button> <button id="peta">🗺️ Peta</button> <button class="main" id="cek">✔ Periksa</button></div></div></div>`);
const ar=$('#arena'),msg=t=>$('#msg').textContent=t;
$('#hint').onclick=()=>{petunjuk=true;msg(m.h)};$('#ulang').onclick=()=>main(m);$('#peta').onclick=peta;
const menang=(info='')=>{const s=petunjuk?60:coba?80:100;if(!st[m.id]){st[m.id]=s;skor+=s}
const ms=misiDi(m.l),sisa=ms.find(x=>!st[x.id]);if(!sisa)badge.add(BADGE[m.l]);bunyi([988,1319],'square',.07);setTimeout(()=>bunyi(sisa?[523,659,784,1047]:[523,659,784,1047,784,1047,1319],'triangle'),250);
show(`<div class="misi">${panggung(m)}<div class="card hasil"><div class="koin">${KOIN+KOIN+KOIN}</div><h2>${sisa?'🎉 Misi berhasil!':'🏆 Semua misi di sini selesai!'}</h2><p>+${s} koin (total ${skor})</p><p>${esc(info)}</p><p>${esc(m.p)}</p>${sisa?'':`<p>🏅 ${BADGE[m.l]}</p>`}<button class="main" id="next">${sisa?'Misi berikutnya ➜':'Kembali ke peta 🗺️'}</button></div></div>`);reaksi('senang',info||m.p,m.c+' '+m.q);$('#next').onclick=()=>sisa?main(sisa):peta()};
const salah=t=>{reaksi('sedih','Hmm, ada yang belum pas. Ayo amati lagi.');bunyi([220,175]);coba++;msg(t||'Belum tepat. Amati lagi, lalu coba perbaiki.')};
if(m.t=='s'||m.t=='o'){
const b=m.t=='o'?m.i.map((_,n)=>'Urutan '+(n+1)):m.b, it=m.t=='o'?m.i.map((x,n)=>[x,String(n)]):m.i;
ar.innerHTML=`<div class="zone" data-z="-1">${acak(it.map((x,n)=>`<button class="item" data-n="${n}">${gbrSila(x[0])&&m.t=='s'&&/^Sila/.test(m.b[0])?`<img src="assets/sila${gbrSila(x[0])}.png" alt="" width="36" height="36" draggable="false" style="vertical-align:middle;pointer-events:none"> ${esc(x[0].replace(/^[^A-Za-z]+/,''))}`:esc(x[0])}</button>`)).join('')}</div><p>Seret, atau ketuk kartu lalu ketuk kotak tujuan.</p><div class="grid">${b.map((x,n)=>`<div class="zone" data-z="${n}"><b>${esc(x)}</b><br></div>`).join('')}</div>`;
let sel;const taruh=(e,z)=>{z.append(e);if(z.dataset.z!='-1')reaksi('aksi',e.textContent+' → '+z.querySelector('b').textContent,e.textContent);e.classList.remove('sel');efek('tempel');sel=null};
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
klik('.o',(n,e)=>{p=o[n];all('.o').forEach(x=>x.classList.toggle('sel',x==e));msg('Akibatnya: '+p[2]);reaksi(p[1]?'senang':'sedih',p[2],p[0]);
$('#al').innerHTML='<p>Apa alasanmu?</p>'+acak(m.r).map(r=>`<label class="card" style="display:block"><input type="radio" name="r" value="${m.r.indexOf(r)}"> ${esc(r)}</label>`).join('')});
cek=()=>{const r=$('input:checked');if(!p||!r)return msg('Pilih tindakan dan alasannya dulu.');p[1]&&r.value=='0'?menang(p[2]):salah('Pikirkan lagi akibat dan alasannya.')}}
else if(m.t=='p'){const img=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#9bdcff"/><circle cx="250" cy="45" r="28" fill="#ffd23f"/><rect y="200" width="300" height="100" fill="#5cb85c"/><path d="M20 120L75 70L130 120Z" fill="#d9433b"/><rect x="30" y="120" width="90" height="85" fill="#fff4d6"/><text x="110" y="255" font-size="55">🧹🌱🗑️</text><text x="140" y="200" font-size="60">👧👦</text></svg>')}")`;
let u=acak([0,1,2,3,4,5,6,7,8]),a=null;
const gambar=()=>{ar.innerHTML=`<div class="puz">${u.map((k,n)=>`<button class="t${a===n?' sel':''}" aria-label="potongan ${k+1}" style='background-image:${img};background-position:${k%3*50}% ${(k/3|0)*50}%;${a===n?'opacity:.6':''}'></button>`).join('')}</div>`;
klik('.t',n=>{if(a===null)a=n;else{[u[a],u[n]]=[u[n],u[a]];a=null;reaksi('aksi','Potongan ditukar!')}gambar()})};gambar();
cek=()=>u.every((k,n)=>k==n)?menang():salah()}
else{let pos=0,s=[7,13,21];
const gambar=()=>{ar.innerHTML=`<div class="map">${[...Array(25)].map((_,n)=>`<div>${n==pos?'🧒':s.includes(n)?'🍂':n==24?'🗑️':''}</div>`).join('')}</div><div class="pad"><i></i><button class="d">⬆️</button><i></i><button class="d">⬅️</button><button class="d">⬇️</button><button class="d">➡️</button></div>`;
klik('.d',n=>{const r=pos/5|0,c=pos%5;if(n==0&&r)pos-=5;if(n==1&&c)pos--;if(n==2&&r<4)pos+=5;if(n==3&&c<4)pos++;if(s.includes(pos))reaksi('aksi','Satu sampah terpungut!','sampah');s=s.filter(x=>x!=pos);gambar()})};gambar();
cek=()=>pos==24&&!s.length?menang():salah('Pungut semua sampah, lalu berdiri di tempat sampah.')}
$('#cek').onclick=()=>cek()}
document.getElementById('home').onclick=home;const sb=document.getElementById('suara');sb.onclick=()=>{bunyiOn=!bunyiOn;sb.textContent=bunyiOn?'🔊':'🔇'};home();
if(GAS_URL){window.terimaData=r=>{if(r.ok&&r.data.misi.length)D=r.data};const s=document.createElement('script');s.src=GAS_URL+'?callback=terimaData';document.body.append(s)}
