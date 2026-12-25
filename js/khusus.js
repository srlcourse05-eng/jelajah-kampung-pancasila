// kunci (id misi = adegan awal, atau awal teks kartu/jawaban) | gerak 2-3 tokoh | benda (#teks = papan tulisan)
const pl=(x,y,w,h,f,r)=>R(x,y,w,h,f,r);
Object.assign(BENDA,{
ulos:pl(-16,-30,32,60,'#b71c1c',3)+[-22,-8,6,20].map(y=>pl(-16,y,32,5,'#212121')+pl(-16,y+5,32,2,'#ffd54f')).join(''),
bodo:P('-14,-24 14,-24 34,2 18,8 22,28 -22,28 -18,8 -34,2','#ec407a')+pl(-8,-24,16,6,'#ffd54f'),
cele:P('-14,-24 14,-24 24,-4 15,2 18,28 -18,28 -15,2 -24,-4','#c62828')+G_('<path d="M-8 -20v46M8 -20v46M-17 -2h34M-17 12h34"/>','#fff'),
kingbaba:P('-18,-24 18,-24 22,28 -22,28','#8d6e63')+[-12,0,12].map(x=>O_(x,-6,6,'#ffca28')+O_(x,14,5,'#d32f2f')).join(''),
sasando:P('-22,-10 0,-32 22,-10 12,26 -12,26','#c5a13a')+pl(-3,-34,6,66,'#6d4c41')+G_('<path d="M-9 -18v38M9 -18v38M-15 -10v26M15 -10v26"/>','#fff'),
kolintang:[0,1,2,3,4,5].map(i=>pl(-33+i*11,-16+i*2,9,34-i*4,'#d7a15b',2)).join('')+pl(-36,20,72,7,'#6d4c41'),
serune:pl(-34,-5,56,10,'#8d6e63',4)+P('22,-5 38,-15 38,15 22,5','#c9a227')+[-22,-10,2,14].map(x=>O_(x,0,2.5,'#222')).join(''),
piring:[-20,20].map(x=>`<ellipse cx="${x}" cy="0" rx="17" ry="6" fill="#fff" stroke="#1565c0" stroke-width="3"/>`).join(''),
reog:[-4,-3,-2,-1,0,1,2,3,4].map(i=>`<ellipse cy="-20" rx="6" ry="22" fill="${i%2?'#2e7d32':'#00838f'}" transform="rotate(${i*20})"/>`).join('')+O_(0,0,17,'#c62828')+O_(-6,-4,3,'#fff')+O_(6,-4,3,'#fff'),
kipas:P('0,20 -34,-6 -22,-20 0,-26 22,-20 34,-6','#ffb300')+G_('<path d="M0 20L-22 -20M0 20V-26M0 20L22 -20"/>','#c62828'),
earphone:G_('<path d="M-16 6v-10a16 16 0 0 1 32 0v10"/>','#263238')+pl(-23,2,12,20,'#e53935',5)+pl(11,2,12,20,'#e53935',5),
ya:O_(0,0,17,'#2e7d32')+G_('<path d="M-8 0l6 7 11-13"/>','#fff'),
tidak:O_(0,0,17,'#c62828')+G_('<path d="M-7 -7l14 14M7 -7l-14 14"/>','#fff')});
const tulis=t=>pl(-42,-22,84,40,'#fff8e1',6)+pl(-3,18,6,20,'#8d6e63')+t.split(' ').reduce((a,k)=>{if(a.length&&(a[a.length-1]+k).length<13)a[a.length-1]+=' '+k;else a.push(k);return a},[]).map((x,i,a)=>T(0,2-(a.length-1)*6+i*12,11,x)).join('');
const X={};`
K1-02|oo|#Pancasila,bendera
K1-03|oh|buku,ya
Angkat tangan|zh|#Saya Bu!
Berteriak|mx|#AAAA!,tidak
K1-04|rr|lonceng
Berbaris|zzz|
Masuk kelas|rr|pintu
Belajar|cc|buku,meja
K1-07|mx|#Ha ha keriting!
Ajak ia bermain|hh|bola,ya
Ikut tertawa|mxm|#Ha ha ha
Terus bermain|kj|bola,tidak
K1-10|oo|#Kita berteman
Warna kulit|oo|#Kulit kita beragam
Makanan kesukaan|bh|makanan,makanan
Saling menyapa|hh|#Halo! Hai!
Saling menghargai|bh|hati,ya
K2-01|oo|bintang,rantai,beringin
Kerja bakti bersama|swg|sampah
K2-02|oc|#Hak,#Wajib
Mendapat pelajaran|oc|buku
Mengerjakan PR|cz|#PR,meja
Menyela antrean|rxx|tidak
Mengurangi timbangan|ux|timbangan,tidak
Mengambil tanpa|rx|makanan,tidak
Lanjut bermain|kx|bola,tidak
Sepakati aturan|oo|#Aturan main,ya
K2-08|oo|#Kerja sama,ya
Mengejeknya|mx|lilin,tidak
K2-10|tz|#Pentas tari
Menyimak|tzz|ya
Menertawakan|mxm|baju,tidak
Bertepuk tangan|thh|ya
Mengganggu penari|mxz|tidak
K3-01|oo|#Sepakat kelas
Piket bergiliran|so|#Jadwal piket
Ketua kelas bebas|ux|#Ketua bebas?,tidak
Bicara bergantian|oz|#Giliran 1
Hanya juara|mx|piala,tidak
K3-02|zx|#Piket: kamu
Mengaku lalu|sh|hati
Meminta maaf dan|oh|#Maaf ya,#Besok piket
Pura-pura|ux|sampah,tidak
Mengingatkan|oh|#Antre ya,keran
Meneriakinya|mx|#HEI!,keran
K3-04|oo|#Tema mading?
Kemukakan|oz|#Usulku
Dengarkan usul|zo|#Usulmu
Timbang kelebihan|oo|timbangan
Sepakati tema|hh|#Tema dipilih,ya
Kerjakan bersama|hh|#Mading kita
K3-07|oh|#Ini aku
Nama panggilanku|oh|#Aku Dina
Hobiku|kh|#Hobiku,bola
Memanggil teman|oh|#Hai Dina!
Mendukung hobi|kh|bola,ya
K3-08|zo|#Logat baru
Mengajaknya mengobrol|oo|#Ayo ngobrol,ya
Menirukan|mx|#Hi hi,tidak
K3-10|tt|ulos,bodo
Ulos|th|ulos,#Sumut
Baju Bodo|th|bodo,#Sulsel
Baju Cele|th|cele,#Maluku
King Baba|th|kingbaba,#Kalbar
Cinta tanah|dd|bendera
Memperlakukan orang|bh|makanan,hati
K4-03|oo|#Taman?,#Pos ronda?
Musyawarah, lalu|oo|#Pos ronda,#Taman
Sepakati yang paling|oo|#1 Ronda,#2 Taman
Ikuti usul|ux|uang,tidak
Menunda|zd|speaker,tidak
Memakai penyuara|hd|earphone,ya
Tetap memutar|tx|speaker,tidak
K4-06|oh|kardus,#Lebih 1
Diam karena|ux|kardus,tidak
K4-07|xm|bola,#Kalah
Membelanya|ohx|hati,bola
Ikut menyalahkan|mxm|bola,tidak
K4-09|oo|angklung,sasando,kolintang
Angklung|th|angklung,#Jabar
Sasando|th|sasando,#NTT
Kolintang|th|kolintang,#Sulut
Serune|th|serune,#Aceh
K4-10|ttt|#4 tarian
Musyawarah dan bergiliran|oot|#Bergiliran,ya
Gabungkan unsur|ttt|ya
Pilih daerah|uxx|tidak
K5-01|dh|bintang,bendera
Membela teman|mhx|hati,tidak
Bangga memakai|th|baju,#Buatan Indonesia
Menerima hasil|hh|kotaksuara,#Selamat
K5-02|oz|#Pendapatku
Menyampaikan|oz|#Menurutku
Mendengarkan pendapat|zo|#Menurutmu
Menjaga keamanan|oh|helm,ya
K5-03|ooo|#Kegiatan akhir
Rumuskan|oo|#Masalahnya?
Kumpulkan|oo|#Usul 1,#Usul 2
Bahas untung|oo|#Untung,#Rugi
Ambil keputusan|ooh|kotaksuara
Laksanakan|hhh|ya
Evaluasi|oo|#Sudah baik?,ya,tidak
Pulang lebih|rxx|pintu,tidak
Ajak mereka bicara|ooo|ya
Minta bantuan guru|oxz|#Bu Guru
Sebarkan|bx|hp,tidak
Melapor jujur|oo|#Catatan kas,uang
Memberi tahu guru|oz|#Hitung ulang,uang
Mengubah catatan|pz|#Catatan kas,tidak
Saman|ttt|#Tari Saman
Pendet|tt|kipas,#Bali
Reog|tz|reog,#Ponorogo
Piring|tt|piring,#Sumbar
K5-10|xz|mik
Menyemangati|th|mik,ya
Mengajaknya tampil|tt|mik,mik
Menyuruhnya|ux|mik,tidak
K6-01|oo|bendera,#Pancasila
Menjadi sumber|cz|#UUD dan UU
Landasan|oo|#Pemerintah,bendera
Pedoman|oh|#Sikap baik,hati
Pegangan|oz|#Pilihanku
K6-02|co|#Mana tertinggi?
UUD 1945|oo|#1 UUD 1945
Undang-undang|oo|#2 Undang undang
Peraturan Pemerintah|oo|#3 Peraturan Pemerintah
Peraturan Presiden|oo|#4 Peraturan Presiden
Peraturan Daerah|oo|#5 Peraturan Daerah
Bandingkan|oo|timbangan,#Jadwal
Bila mufakat|ooh|kotaksuara,ya
Ketua memutuskan|uxx|tidak
Menikmati lingkungan|hh|pot,pot
Tidak mencemari|gh|sampah,ya
Mendapat pendidikan|cc|buku,meja
Mematuhi|zh|#Aturan,ya
Tidak peduli|ux|#Sakit,tidak
Dahulukan lansia|bh|kardus,ya
Bagi dua|bhh|kardus,kardus
Dahulukan kenalan|bxx|kardus,tidak
K6-08|hh|bendera,#NKRI
Memeriksa berita|cz|hp,ya
Mengejek suku|mx|#Ejekan,tidak
Bergotong royong|sww|ya
Hanya mau|uxh|#Sedaerah saja,tidak
Tidak menyebarkan|cz|hp,ya
Melapor kepada|oo|hp,#Benarkah?
Meneruskan|bxx|hp,tidak
Tiap kelompok|ttt|ulos,bodo
Seragamkan|ttt|#Pita sama,ya
Paksa semua|mxx|baju,tidak
T1-1|oo|#Main apa?
Mendengar usul|zo|#Usulku bola,ya
Marah bila|mx|bola,tidak
T2-1|mm|bola,mainan
Bicara dan sepakat|oh|#Bergiliran,ya
Berteriak paling|mx|#AKU!,tidak
`.trim().split('\n').forEach(l=>{const [k,...v]=l.split('|');X[k]=v});
const khusus=k=>X[k]||X[Object.keys(X).filter(n=>!/^[KT]\d-/.test(n)&&k.startsWith(n)).sort((a,b)=>b.length-a.length)[0]];
const LANTAI={meja:1,rak:1,pintu:1,kotaksuara:1,pot:1,panci:1,keran:1,speaker:1,papan:1,bendera:1};
const MELAYANG={ya:1,tidak:1,hati:1};
// gerak yang memakai tangan: tokohnya tidak diberi benda pegangan
const TANGAN_AKTIF={acung:1,hormat:1,tepuk:1,salam:1,tunjuk:1,tulis:1,pikir:1,geleng:1};
// ucapan tokoh: gelembung di atas kepala (bukan papan yang dipegang)
const ucapan=(t,x,y)=>{const w=t.length*5.4+14,c=Math.min(356-w/2,Math.max(4+w/2,x));return R(c-w/2,y-12,w,17,'#fff',8)+P(`${x-4},${y+4} ${x+4},${y+4} ${x},${y+10}`,'#fff')+T(c,y,10,esc(t.replace("\uff0c",",")))};
function susun(cast,[aksi,benda,pemeran]){cast=pemeran||cast;const a=[...aksi].map(h=>HURUF[h]),tiga=a.length>2,salam=!tiga&&a.includes('salam'),px=tiga?[60,300,132]:salam?[140,220]:[95,265];
const semua=benda?benda.split(','):[],kata=semua.filter(n=>n[0]=='#').map(n=>n.slice(1)),apung=semua.filter(n=>MELAYANG[n]),it=semua.filter(n=>n[0]!='#'&&!MELAYANG[n]&&BENDA[n]);
efek(a[0]=='diam'?'bicara':a[0]=='cuek'?'sedih':a[0]=='tepuk'?'tata':a[0]);const muka=v=>v=='marah'||v=='coret'||v=='cuek'?'marah':v=='sedih'||v=='jatuh'||v=='geleng'?'sedih':'senang';
const pegang=[],lantai=[];it.forEach(n=>{const i=LANTAI[n]?-1:a.findIndex((v,z)=>!TANGAN_AKTIF[v]&&!pegang[z]);i<0?lantai.push(n):pegang[i]=n});
const gambar=(n,cermin)=>`<g transform="translate(0 33) rotate(62) scale(${cermin?-1:1} 1)"><g transform="scale(.7)">${BENDA[n]}</g></g>`;
if(a[0]=='tata'){pegang[0]=it[0]=='mainan'?'mainan':'buku';lantai.length=0;lantai.push('rak')}
if(a.includes('tulis')){const p=lantai.filter(n=>n!='meja'&&n!='papan');lantai.length=0;lantai.push('papan',...p);if(!tiga&&!salam)a.forEach((v,i)=>{if(v=='tulis')px[i]=i?222:138})}
let x=lantai.map((n,i)=>`<g transform="translate(${salam?(i?315:45):(tiga?215:180)+(i-(lantai.length-1)/2)*55} 160)">${BENDA[n]}</g>`).join('');
if(a[0]=='sapu')x+=[140,160,180].map(i=>`<g class="daun"><ellipse cx="${i}" cy="181" rx="8" ry="4" fill="#a1662f"/></g>`).join('');
if(a[0]=='siram')x+=`<g transform="translate(160 162)">${BENDA.pot}</g>`;
if(a.includes('doa'))x+=px.slice(0,a.length).map(p=>R(p-30,181,60,8,'#00897b',3)).join('');
x+=a.map((v,i)=>{const cermin=v!='cuek'&&i==1,n=pegang[i];let o=orang(i<2?cast[i]:'P',v,muka(v),n?gambar(n,cermin):ALAT[v]);if(n)o=o.replace(`class="a-${v}"`,`class="a-${v} pg"`);return tokoh(px[i],o,v=='cuek'||cermin,i?'':'datang')}).join('');
x+=apung.map((n,i)=>`<g transform="translate(${180+(i-(apung.length-1)/2)*36} 66) scale(.8)">${BENDA[n]}</g>`).join('');
return x+kata.map((t,i)=>t?ucapan(t,tiga?px[i]:i?265:95,i>1?76:54):'').join('')}
// papan tempel: kartu yang diletakkan pemain ditempel sesuai urutan jawabannya
const papanTempel=m=>m&&(m.t=='o'||(m.b&&/^Sila/.test(m.b[0])));
const gbrSila=t=>{const n=['bintang','rantai','beringin','banteng','padi'].findIndex(k=>t.toLowerCase().includes(k));return n<0?0:n+1};
function tempel(m,isi,baru){efek('tempel');const n=isi.length,w=344/n;
const kotak=isi.map((t,i)=>{const x=8+i*w,s=t&&gbrSila(t),kata=String(t||'').split(' ').reduce((a,k)=>{if(a.length&&(a[a.length-1]+k).length<w/6)a[a.length-1]+=' '+k;else a.push(k);return a},[]);
return R(x+2,38,w-4,66,t?'#fff':'#a5d6a7',5)+T(x+w/2,50,9,(m.t=='o'?'':'Sila ')+(i+1),'#1b5e20')+(t?`<g class="${t==baru?'nempel':''}">${s?`<image href="assets/sila${s}.png" x="${x+w/2-22}" y="54" width="44" height="44"/>`:kata.map((k,j)=>T(x+w/2,66+j*10,Math.min(9,w/6),esc(k))).join('')}</g>`:'')}).join('');
const k=Math.max(0,isi.indexOf(baru)),px=Math.min(320,Math.max(40,8+k*w+w/2-24));
const kecil=(x,o)=>`<g transform="translate(${x} 184) scale(.68)">${o}</g>`;return R(2,30,356,82,'#2e7d32',8)+kotak+kecil(px,orang('L','tempel','senang'))+kecil(px>180?px-150:px+150,orang('P','diam','senang'))}
function isiPapan(m){return all('.zone').filter(z=>+z.dataset.z>=0).map(z=>[...z.querySelectorAll('.item')].map(e=>e.textContent.trim()).join(' + '))}
'Lia Made Nina Oki Putu Rudi Ayu Benny Clara Dimas Eko Fitri'.split(' ').forEach(n=>X[n]=['hh','#'+n+' ikut!,ya']);
Object.assign(X,{'Mengajak bermain':['kh','bola,ya'],'Meminta maaf':['oh','#Maaf ya,ya'],'Memilih-milih':['uxx','tidak'],'Mendorong teman':['mj','tidak'],'Mendapat barang':['bh','kardus,ya'],'Membayar harga':['bh','uang,#Harga pas'],'Mendapat kembalian':['hb','uang,ya'],'Antre dengan':['zzz',''],'Ajak teman mengembalikannya':['ooh','kardus,ya'],'Membayar sesuai':['bh','uang,ya'],'Beri dia giliran':['hk','bola,ya'],'Jujur mengikuti':['bh','uang,hati'],'Bermusyawarah':['ooo','banteng'],'Bersikap adil':['bhh','makanan,makanan'],'Belajar dengan':['ch','buku,ya'],'Memakai helm':['zh','helm,ya'],'Memberi salam':['oh','#Selamat pagi Kek'],'Antre':['zzz','']});
[1,2,3,4,5].forEach(n=>BENDA[['bintang','rantai','beringin','banteng','padi'][n-1]]=`<image href="assets/sila${n}.png" x="-24" y="-24" width="48" height="48"/>`);

// adegan tindakan: tokoh benar-benar memperagakan jawaban
[["K1-02","HH","bendera"],["K1-10","SS","#Kita berteman"],["Warna kulit","SS","#Kulit kita beragam"],["Angkat tangan","Ao","#Saya Bu!,#Silakan","LI"],["K2-02","cE","buku,meja"],["K2-08","NE","meja"],["K2-10","tT",""],["K3-01","oA","meja"],["Piket bergiliran","sw","sampah"],["Ketua kelas bebas","us","tidak,sampah"],["Bicara bergantian","oA","ya"],["Hanya juara","mG","piala,tidak"],["K3-02","Nx","#Jadwalmu!"],["Meminta maaf dan","SS","#Maaf ya,#Besok piket"],["Mengingatkan","Nz","#Antre ya,keran"],["K3-07","Ao","#Ini aku!"],["Nama panggilanku","So","#Aku Dina,#Hai Dina"],["Hobiku","ko","bola,#,#Asyik!"],["Memanggil teman","Ah","#Hai Dina!"],["K3-08","Az",""],["Mengajaknya mengobrol","So","#Ayo ngobrol,ya"],["K4-03","NN","#Taman?,#Pos ronda?"],["Musyawarah, lalu","AE","#Setuju!"],["Sepakati yang paling","EN",""],["K4-06","Nh","kardus"],["K4-07","xm","bola"],["K4-10","tt",""],["K5-01","HH","bintang,bendera"],["K5-02","Az","#Aku usul!"],["Menyampaikan","Ao","#Menurutku..."],["Mendengarkan pendapat","Fo","#,#Menurutku..."],["Minta bantuan guru","Ao","#Bu， tolong!,#Ada apa?","LI"],["Melapor jujur","NE","uang,meja"],["Memberi tahu guru","Ao","uang,#Bu Guru!","LI"],["Mengubah catatan","Ez","tidak"],["Saman","ttt",""],["Menerima hasil","SS","kotaksuara,#Selamat!"],["K6-01","HH","bendera"],["Menjadi sumber","cc","buku,meja"],["Landasan","Nc","bendera,buku"],["Pedoman","SS","#Sikap baik,hati"],["Pegangan","Fz","ya"],["Bandingkan","FE","timbangan"],["Mematuhi","zzz","ya"],["Tidak peduli","ux","#,#Aduh， sakit"],["K6-08","HH","bendera"],["Melapor kepada","Ao","hp,#Benarkah?","LI"],["Bertepuk tangan","TT","ya"],["Menyimak","tzz","ya"],["T1-1","Fo","bola"],["Mendengar usul","Fo","#,#Usulku bola,ya"],["Bicara dan sepakat","SS","bola,ya"],["Simpan","ux","uang,tidak"],["Mencatat","Ec","meja"],["Meminta maaf","SS","#Maaf ya,ya"],["Memberi salam","SS","#Selamat pagi,#Pagi， Nak","LK"],["Saling menyapa","hh","#Halo!,#Hai!"]].forEach(([k,...v])=>X[k]=v);
'Lia Made Nina Oki Putu Rudi Ayu Benny Clara Dimas Eko Fitri'.split(' ').forEach(n=>X[n]=['Ah','#'+n+' ikut!']);
// kartu tindakan di misi papan tempel: diperagakan tokoh, bukan hanya ditempel
[['Ketuhanan','HH','bintang,#Ketuhanan...'],['Kemanusiaan','HH','rantai,#Kemanusiaan...'],['Persatuan','HH','beringin,#Persatuan...'],['Kerakyatan','HH','banteng,#Kerakyatan...'],['Keadilan sosial','HH','padi,#Keadilan...'],
['Berdoa','dd',''],['Masuk kelas','rr','pintu'],
['Menjenguk teman sakit','oj','obat,#,#Terima kasih'],['Kerja bakti bersama','swg','sampah'],['Memilih ketua','Aoz','kotaksuara,#Saya pilih!'],['Membagi kue','bh','makanan,makanan'],
['Bentuk tim','AAA','#Tim kita!'],['Sepakati aturan','SS','#Setuju!,#Setuju!'],['Mulai bermain','rk','bola'],['Salami tim lawan','SS','#Hebat!,#Kamu juga!'],
['Kemukakan usul','Ao','#Usulku...'],['Dengarkan usul','Fo','#,#Usulku...'],['Timbang kelebihan','FN','timbangan'],['Sepakati tema','AA','#Setuju!,ya'],['Kerjakan bersama','Ec','meja'],
['Menghormati ibadah','dz',''],['Memperlakukan orang','bh','makanan,hati'],['Cinta tanah air','HH','bendera'],['Bermusyawarah','Ao','meja,#Usul saya...'],['Bersikap adil','bh','makanan,makanan'],
['Memberi waktu teman','zd','#Silakan'],
['Pilih wasit','NN','#Kamu wasitnya!'],['Bertanding','kk','bola'],['Terima hasil','TS','#Selamat!'],['Bersalaman','SS','#Terima kasih'],
['Rumuskan masalah','FE','#Apa masalahnya?'],['Kumpulkan usul','AA','#Usul 1!,#Usul 2!'],['Bahas untung','FN','#Untungnya...,#Ruginya...'],['Ambil keputusan','AA','kotaksuara,ya'],['Laksanakan','sw','sampah'],['Evaluasi','EF','#Sudah baik?'],
['Tenangkan suasana','No','#Sabar dulu...'],['Dengarkan kedua pihak','oF','#Begini...'],['Cari akar masalah','FN','#Kenapa ya?'],['Sepakati solusi','SS','#Setuju!,ya'],['Pantau pelaksanaan','NE','#Sudah tenang?']
].forEach(([k,...v])=>X[k]=v);
// hanya lambang sila (K1-01) dan tingkatan peraturan (K6-02) yang bukan tindakan
const misiAksi=m=>!['K1-01','K6-02'].includes(m.id);
