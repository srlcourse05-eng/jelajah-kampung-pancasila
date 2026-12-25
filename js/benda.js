const G_=(s,c)=>`<g stroke="${c||'#333'}" stroke-width="3" fill="none" stroke-linecap="round">${s}</g>`;
const BENDA={
buku:R(-18,-14,36,28,'#1565c0',3)+R(-13,-10,28,20,'#fff')+G_('<path d="M-8 -4h18M-8 3h18"/>','#999'),
rak:R(-30,-38,60,76,'#8d6e63',4)+R(-25,-33,50,30,'#d7ccc8')+R(-25,3,50,30,'#d7ccc8')+[0,1,2,3].map(i=>R(-23+i*9,-27,8,24,['#e53935','#1e88e5','#43a047','#fb8c00'][i])).join(''),
mainan:R(-20,-8,40,14,'#e53935',5)+R(-10,-18,20,12,'#ffca28',4)+O_(-11,9,6,'#222')+O_(11,9,6,'#222'),
sampah:P('-12,-8 3,-14 14,-3 8,11 -9,9','#eceff1')+G_('<path d="M-6 -3l9 8M2 -8l5 9"/>','#90a4ae'),
uang:R(-24,-13,48,26,'#43a047',4)+O_(0,0,9,'#c8e6c9')+T(0,4,11,'Rp','#1b5e20'),
bola:O_(0,0,15,'#fff')+P('0,-7 7,-2 4,6 -4,6 -7,-2','#222'),
remote:R(-9,-20,18,40,'#37474f',5)+O_(0,-11,4,'#e53935')+O_(-3,2,2,'#fff')+O_(4,2,2,'#fff')+O_(-3,10,2,'#fff'),
pintu:R(-18,-40,36,72,'#8d6e63',2)+O_(10,-2,3,'#ffd54f'),
meja:R(-28,-6,56,8,'#a1887f',2)+R(-24,2,6,26,'#6d4c41')+R(18,2,6,26,'#6d4c41'),
makanan:`<ellipse cy="6" rx="24" ry="9" fill="#eceff1"/>`+P('-14,6 -10,-10 10,-10 14,6','#ffcc80')+O_(0,-12,5,'#e53935'),
papan:R(-22,-28,44,54,'#fff',4)+G_('<path d="M-13 -16h26M-13 -5h26M-13 6h26M-13 17h16"/>','#607d8b'),
kotaksuara:R(-22,-10,44,32,'#1e88e5',3)+R(-12,-13,24,6,'#0d47a1')+R(-8,-28,16,16,'#fff'),
hp:R(-13,-22,26,44,'#263238',5)+R(-10,-16,20,30,'#81d4fa')+R(-7,-10,14,6,'#fff',3),
bendera:bendera(-10,-30),
lonceng:P('-14,8 -9,-12 9,-12 14,8','#ffc107')+O_(0,11,4,'#8d6e63')+O_(0,-14,3,'#ffc107'),
angklung:R(-22,-24,44,5,'#8d6e63')+[-18,-4,10].map((x,i)=>R(x,-19,9,40-i*7,'#d7a95b',4)).join('')+R(-22,22,44,5,'#8d6e63'),
baju:P('-10,-20 -24,-10 -18,0 -12,-4 -16,24 16,24 12,-4 18,0 24,-10 10,-20 0,-12','#ad1457')+G_('<path d="M-12 8h24M-14 16h28"/>','#ffd54f'),
timbangan:R(-3,-20,6,40,'#607d8b')+R(-24,-20,48,4,'#607d8b')+R(-14,20,28,5,'#455a64')+P('-32,-4 -12,-4 -22,4','#ffb300')+P('12,-4 32,-4 22,4','#ffb300')+G_('<path d="M-22 -18v14M22 -18v14"/>'),
helm:`<path d="M-20 4a20 20 0 0 1 40 0Z" fill="#e53935"/>`+R(-22,3,46,6,'#333',3),
obat:R(-18,-12,36,28,'#fff',4)+R(-3,-6,6,16,'#e53935')+R(-8,-1,16,6,'#e53935'),
lilin:R(-4,-8,8,28,'#fff8e1')+P('0,-24 6,-13 0,-8 -6,-13','#ff9800'),
pot:P('-13,6 13,6 9,24 -9,24','#bf6b3a')+O_(-7,-4,9,'#43a047')+O_(7,-6,9,'#66bb6a')+R(-2,-4,4,12,'#2e7d32'),
keran:R(-20,-14,30,8,'#90a4ae',3)+R(4,-14,8,18,'#90a4ae',3)+O_(-10,-18,6,'#1e88e5')+O_(8,12,3,'#29b6f6'),
panci:R(-18,-6,36,24,'#78909c',5)+R(-22,-10,44,6,'#546e7a',3)+G_('<path d="M-8 -16q-5 -6 0 -12M8 -16q-5 -6 0 -12"/>','#fff'),
mik:O_(0,-16,10,'#455a64')+R(-4,-7,8,30,'#222',3),
speaker:R(-16,-24,32,48,'#37474f',5)+O_(0,-12,6,'#90a4ae')+O_(0,9,11,'#90a4ae'),
kardus:R(-20,-12,40,30,'#c69c6d',3)+R(-4,-12,8,30,'#a1784a')+R(-22,-17,44,7,'#b98d5c'),
piala:P('-14,-20 14,-20 8,2 -8,2','#ffc107')+R(-3,2,6,12,'#ffb300')+R(-12,14,24,7,'#8d6e63'),
komputer:R(-24,-22,48,32,'#263238',3)+R(-20,-18,40,24,'#4fc3f7')+R(-4,10,8,9,'#607d8b')+R(-14,18,28,5,'#607d8b'),
bintang:O_(0,0,22,'#222')+P('0,-18 5,-6 17,-5 8,4 11,16 0,9 -11,16 -8,4 -17,-5 -5,-6','#ffd600'),
rantai:O_(0,0,22,'#c62828')+G_('<circle cx="-7" r="8"/><rect x="0" y="-7" width="15" height="14"/>','#ffd600'),
beringin:O_(0,0,22,'#fff')+pohon(0,2),
banteng:O_(0,0,22,'#c62828')+O_(0,4,11,'#222')+G_('<path d="M-9 -3q-12 -3 -9 -13M9 -3q12 -3 9 -13"/>','#222'),
padi:O_(0,0,22,'#fff')+G_('<path d="M-6 16q-10 -18 2 -32"/>','#f9a825')+G_('<path d="M6 16q10 -18 -2 -32"/>','#2e7d32'),
hati:`<path d="M0 18C-30 -4 -14 -26 0 -10C14 -26 30 -4 0 18Z" fill="#e91e63"/>`};
// [pola teks kartu/jawaban, gerak tokoh A+B, benda]. Urutan penting.
const ATURAN=[
['merapikan buku','ao','rak'],['merapikan mainan','ao','mainan'],['mencoret','px','meja'],['^berdoa|beribadah|menghormati ibadah|memberi waktu teman','dd','-'],
['berteriak|meneriaki|marah bila','mx','-'],['membantah','mx','-'],['merebut|rebut saja','mx','remote'],['mendorong','mj','-'],['ejek|menertawakan|menirukan|ikut tertawa|ikut menyalahkan|mengganggu|memilih-milih|sedaerah|paksa|menyuruh','mx','-'],
['buang sampah lagi|biarkan|tidak peduli|mencemari$','ux','sampah'],['tidak mencemari|buang ke tempat|menjaga kebersihan|bersihkan bersama','go','sampah'],
['menyela|terus bermain|lanjut bermain|pulang lebih|bebas piket|pura-pura|hanya juara|terkaya|diam-diam|simpan|diam karena|tetap memutar|mayoritas|kenalan|meneruskan|sebarkan|mengubah catatan|mengambil tanpa|mengurangi','ux','papan'],
['antre|berbaris','zz','-'],['kembalian|bayar','bo','uang'],['uang|kas','bo','uang'],['timbang(an)? dengan|menimbang','bo','timbangan'],['bagi kue|membagi kue|makanan','bh','makanan'],['bantuan|lansia|keluarga','bh','kardus'],
['angkat tangan|pendapat|usul|menyampaikan','zh','-'],['mendengar|menerima|terima hasil|bicara bergantian','oo','-'],
['menyiram|menanam','wo','pot'],['menyapu','so','sampah'],['memasak','oh','panci'],['keran','oh','keran'],['mengangkut','rh','kardus'],['mencatat|pr$|mengerjakan|catatan','co','papan'],
['perpustakaan|belajar|pelajaran|pendidikan|masuk kelas','co','buku'],['helm','zo','helm'],['pamit|salam|menyapa|salami|bersalaman','oh','pintu'],['meminta maaf|mengaku','oh','hati'],
['jenguk|menolong','oj','obat'],['membela|menyemangati|mendukung|memanggil|mengajak|ajak ia|beri dia|bergiliran|membantu|menawarkan','oh','hati'],
['piket','so','sampah'],['helm','zo','helm'],['komputer','co','komputer'],['musik|penyuara','oo','speaker'],['ketua|pemilihan|suara|wasit|keputusan','zo','kotaksuara'],
['saman|pendet|reog|piring|tarian','tt','-'],['angklung|sasando|kolintang|serune','oh','angklung'],['ulos|baju|atribut','th','baju'],['warna kulit','hh','hati'],
['bintang|ketuhanan','oh','bintang'],['rantai|kemanusiaan','oh','rantai'],['beringin|persatuan|cinta|bangga','oh','beringin'],['banteng|kerakyatan|musyawarah','oo','banteng'],['padi|keadilan|adil','oh','padi'],
['bertepuk|menyimak','hh','-'],['bermain|tim|bertanding|bersama|lintas|royong','kk','bola'],['nama|hobi|saling','oh','hati'],['berita|sumber|uud|undang|peraturan|landasan','co','papan'],['sungai|lingkungan','hh','pot'],['manusiawi','oj','obat'],['aman|mematuhi','zo','helm'],['pedoman|pegangan','oo','papan'],['masalah|sepakati|rumuskan|laksanakan|evaluasi|aturan|tenangkan','oo','papan'],['kerjakan|buat|berlatih|tampil','hh','papan']

,['bergantian','oh','mainan'],['mengingatkan','oh','hati'],['king baba','th','baju'],['jujur','bo','uang'],['barang|mengembalikan','bo','kardus'],['bahas|bandingkan|dengarkan|pantau','oo','papan'],['memberi tahu guru','oh','papan']
].map(([p,a,b])=>[new RegExp(p,'i'),a,b]);
const cocok=t=>ATURAN.find(r=>r[0].test(t));
const EMO={'⭐':'bintang','🇮🇩':'bendera','📚':'rak','🔔':'lonceng','🧸':'mainan','🚂':'mainan','👦':'hati','🩹':'obat','⚽':'bola','🍜':'makanan','🤲':'hati','📖':'buku','🛒':'kardus','⚖️':'timbangan','🏁':'piala','🍂':'sampah','🧩':'papan','🏮':'lilin','🎶':'angklung','📋':'papan','🧹':'sampah','🚰':'keran','🎨':'papan','🍳':'panci','🧃':'sampah','👋':'hati','👘':'baju','🪖':'helm','🛝':'papan','📻':'speaker','🛍️':'kardus','🍊':'kardus','🥁':'angklung','💃':'baju','💬':'papan','📝':'papan','🌱':'pot','🧺':'kardus','📱':'hp','💰':'uang','🎭':'baju','🎤':'mik','🏛️':'bendera','📜':'papan','💧':'keran','🌳':'pot','🔊':'speaker','🍲':'makanan','📦':'kardus','🤝':'hati','🎲':'bola','🍬':'sampah','💵':'uang'};
