// pemain (hanya disimpan selama halaman terbuka)
let pemain={nama:'Siswa',jk:'L'};
const KOIN='<svg class="kn" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#ffc107" stroke="#b77900" stroke-width="2"/><text x="10" y="14" font-size="11" font-weight="700" text-anchor="middle" fill="#6d4c00">K</text></svg>';
// efek suara dibuat langsung oleh browser
function desis(dur,frek,vol,tunda=0){if(!bunyiOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const n=ac.sampleRate*dur|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=frek;g.gain.value=vol;s.connect(f).connect(g).connect(ac.destination);s.start(ac.currentTime+tunda)}catch(e){}}
const SFX={
langkah:()=>{desis(.09,350,.9)},
sapu:()=>[0,.35,.7].forEach(t=>desis(.25,2500,.5,t)),
siram:()=>[0,.12,.24,.36,.48,.6].forEach(t=>desis(.14,1400,.45,t)),
buang:()=>{desis(.12,900,.5);desis(.2,180,1,.45)},
tendang:()=>{desis(.12,160,1.4);desis(.1,160,.8,.5)},
marah:()=>bunyi([150,120,150,100],'sawtooth',.12),
sedih:()=>bunyi([392,330,262],'triangle',.18),
jatuh:()=>{bunyi([500,300,150],'sine',.2);desis(.2,200,1,.3)},
senang:()=>bunyi([523,659,784,1047],'triangle',.14),
tari:()=>bunyi([523,587,659,784,659,587,523],'triangle',.14),
doa:()=>bunyi([523,784],'sine',.12),
beri:()=>bunyi([988,1319],'square',.08),
baca:()=>[0,.18].forEach(t=>desis(.1,4000,.4,t)),
bicara:()=>bunyi([300,380,330,420],'square',.05),
tata:()=>[0,.3,.6].forEach(t=>desis(.07,600,.9,t)),
tempel:()=>{desis(.06,1200,.9);bunyi([880],'triangle',.12)}};
const efek=n=>(SFX[n]||SFX.bicara)();
// huruf kotak misi dikecilkan otomatis sampai semua muat tanpa digulir
function muat(){const k=document.querySelector('#app .kanan')||document.querySelector('#app .hasil');if(!k)return;k.style.fontSize='';let f=parseFloat(getComputedStyle(k).fontSize);while(k.scrollHeight>k.clientHeight+1&&f>7){f-=.5;k.style.fontSize=f+'px'}}
new MutationObserver(()=>muat()).observe(document.getElementById('app'),{childList:true,subtree:true});
addEventListener('resize',muat);
// musik latar lembut bernada pentatonik, dibuat langsung oleh browser
let musikOn=true,musikTimer=null,ketuk=0;
const LAGU=[523,0,659,784,880,0,784,659,587,0,659,784,659,0,587,0,523,587,659,0,880,0,784,0,659,587,523,0,587,0,523,0],BASS=[131,175,147,196];
function nada(f,lama,vol,jenis){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+.05;o.type=jenis;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+lama);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+lama+.05)}
function putar(){if(musikTimer||!musikOn||!bunyiOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();musikTimer=setInterval(()=>{if(document.hidden||!musikOn||!bunyiOn)return;const i=ketuk++%LAGU.length;if(LAGU[i])nada(LAGU[i],.9,.035,'sine');if(i%8==0)nada(BASS[i/8],2.6,.05,'triangle')},340)}catch(e){}}
addEventListener('pointerdown',putar);addEventListener('keydown',putar);
document.getElementById('musik').onclick=e=>{musikOn=!musikOn;e.currentTarget.style.opacity=musikOn?1:.45;putar()};
