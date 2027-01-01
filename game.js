'use strict';
const rnd=(a,b)=>a+Math.random()*(b-a);
const lerp=(a,b,k)=>a+(b-a)*k;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const p2=n=>String(Math.max(0,n|0)).padStart(2,'0');
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* ================= TEKS ================= */
const GLYPHS=['▲','●','■','◆','★','☾'];
const T={
ms:{diffTitle:'Pilih Kesukaran',dGhostT:'GHOST',dGhostS:'Puppet tiada. Tiada radio berdesir. Hanya kelibat sekilas.',dNormT:'NORMAL',dNormS:'Puppet, radio berdesir dan amaran semua ada. Makin mencekam.',diffBack:'Kembali',bright:'Kecerahan',sub:'Sekolah Kebangsaan Tengah Teres · Terbengkalai sejak 1912',start:'Mula',set:'Setting',back:'Kembali',go:'Teruskan',retry:'Cuba Lagi',menu:'Menu',
 tap:'Sentuh skrin untuk membolehkan bunyi',
 warn:'AMARAN KANDUNGAN\n\n• Bunyi SANGAT kuat (loud audio)\n• Kejutan visual (jumpscare)\n• Suasana seram, kelibat yang memburu\n\nKurangkan kelantangan jika perlu. Sila bersedia.',
 lQual:'Kualiti',lFx:'Kesan skrin',lLang:'Bahasa',lVol:'Bunyi',lSens:'Sensibility',setTitle:'Setting',
 keys:{A:'Kunci Bilik Guru',L:'Kunci Perpustakaan',S:'Kunci Makmal Sains',B:'Kunci Pintu Belakang'},
 pKey:'Ambil',pDoorO:'Buka pintu',pDoorC:'Tutup pintu',pRead:'Periksa',pHide:'Sembunyi dalam loker',pUnhide:'Keluar dari loker',pPanel:'Guna panel',pCab:'Almari kunci (kod 4 digit)',pBat:'Ambil bateri',pClue:'Ambil kertas',
 lockedKey:k=>'Berkunci. Perlukan: '+k+'.',lockedDial:'Pintu Bilik 3 bertanda lambang. Ada panel untuk dimasukkan kod lambang.',
 gotKey:k=>'Anda dapat: '+k+'.',gotBat:'Bateri baru. Lampu suluh +60%.',unlock:'Berkunci dibuka.',
 clue:(n,d)=>'Kertas lusuh: angka ke-'+n+' kod almari ialah  '+d+'.',
 codeWrong:'Kod salah. Almari berbunyi mengejek.',codeOk:'Klik! Almari terbuka. Di dalamnya: Kunci Makmal Sains dan sebuah diari.',
 dialWrong:'Lambang salah. Pintu terasa lebih sejuk...',dialOk:'Pintu Bilik 3 terbuka perlahan. Sesuatu di dalam, menunggu.',
 exitOpen:'Pintu belakang terbuka. LARI KE PAGAR BELAKANG!',
 frag:(src,n,g)=>src+': lambang ke-'+n+' pada pintu Bilik 3 ialah  '+g,
 fragSrc:{lib:'Buku di rak perpustakaan',lab:'Papan hitam makmal',staff:'Poster di dinding bilik guru'},
 intro:'Pintu belakang berkunci. Cari kunci dan cara keluar. Jangan biarkan ia nampak anda.',
 radio:'Radio berdesir... ia datang. SEMBUNYI!',
 hidden:'Diam. Jangan bernafas.',
 journal:'NOTA / BUKTI',jKeys:'Kunci',jCode:'Kod almari',jSym:'Lambang pintu Bilik 3',jDocs:'Dokumen dibaca',jNone:'(belum ada)',
 cut1:'Jalan ini sunyi sejak simpang tadi...',cut2:'...diparkir. Biar aku semak sekeliling dahulu.',cut3:'Pagar sudah berkunci. Bila ia tertutup?',
 cut4:'Aku perlu guna pintu belakang untuk keluar sebelum pukul 7:00 pagi — kalau tidak, mungkin aku akan ditangkap polis.',tapCont:'Sentuh untuk teruskan',
 docs:['Foto kelas 1912','Keratan akhbar','Conteng dinding','Buku log makmal','Diari Pengetua','Buku rekod','Loceng stor','Bilik 3'],
 dx:['Foto kelas 1912. Tujuh belas murid berbaris. Seorang di barisan belakang telah dipadam dengan dakwat hitam — hanya tangannya masih kelihatan, memegang sebiji loceng kecil.',
  'Keratan akhbar, Mei 1912: "Sekolah ditutup serta-merta. Pengetua menafikan kebakaran. Tujuh murid tidak pernah dijumpai. Bilik 3 dikunci dari luar."',
  'Dicalit pada dinding bilik rehat: "Selepas loceng pukul 1 pagi, dia mengetuk. Jangan ketuk balik. Jangan jawab."',
  'Buku log makmal: "Pengetua mengukur ketukan dari Bilik 3. Ia bukan datang dari dalam bilik. Ia datang dari bawah lantai — dan semakin dekat setiap malam."',
  'Diari Pengetua Harun: "Lina nampak apa yang kami lakukan pada malam gerhana. Aku kunci dia di Bilik 3 demi nama sekolah. Dia mengetuk setiap malam. Setiap orang yang menjawab, hilang."',
  'Buku rekod 1912: Tujuh nama dipotong dengan pen merah. Nama kelapan, "Lina", ditulis di bawahnya dengan dakwat yang masih basah.',
  'Loceng sekolah retak, dibalut kain hitam. Label: "Jangan bunyikan lagi. Dia kenal bunyi itu."',
  'Dinding Bilik 3 penuh tulisan: "AKU MASIH DI SINI." Di lantai, sebuah loceng kecil. Di belakang anda, sesuatu mengetuk perlahan — tiga kali.'],
 e1t:'TAMAT 1/3 — KERETA DITINGGAL',e1:'Anda lari ke dalam hutan melalui pagar belakang sebelum 7:00 pagi. Kereta kekal di parkir. Anda hidup — tetapi tidak faham apa yang mengetuk.',
 e2t:'TAMAT 2/3 — SAKSI',e2:'Anda keluar dengan kebenaran: Lina tidak pernah pergi. Rakaman anda menyimpan ketukan itu. Malam ini, di rumah, sesuatu mengetuk pintu anda. Tiga kali. Kereta anda masih di sekolah.',
 e3t:'TAMAT 3/3 — TERPERANGKAP',e3a:'Ia menemui anda. Pagi tiba, polis menjumpai kereta anda di parkir — dan sebuah kamera yang masih merakam bilik kosong.',e3b:'7:00 PAGI. Anda masih di dalam. Polis menjumpai kereta anda di parkir... dan kamera yang masih merakam.',
 docsRead:'Dokumen dibaca'},
en:{diffTitle:'Choose Difficulty',dGhostT:'GHOST',dGhostS:'No puppet. No radio crackle. Only brief apparitions.',dNormT:'NORMAL',dNormS:'Puppet, radio crackle and every warning present. It grows more menacing.',diffBack:'Back',bright:'Brightness',sub:'Sekolah Kebangsaan Tengah Teres · Abandoned since 1912',start:'Start',set:'Settings',back:'Back',go:'Continue',retry:'Try Again',menu:'Menu',
 tap:'Touch the screen to enable sound',
 warn:'CONTENT WARNING\n\n• VERY loud audio\n• Visual jumpscares\n• Eerie atmosphere, a hunting presence\n\nLower the volume if needed. Get ready.',
 lQual:'Quality',lFx:'Screen effects',lLang:'Language',lVol:'Volume',lSens:'Sensitivity',setTitle:'Settings',
 keys:{A:'Staff Room Key',L:'Library Key',S:'Science Lab Key',B:'Back Door Key'},
 pKey:'Take',pDoorO:'Open door',pDoorC:'Close door',pRead:'Inspect',pHide:'Hide in locker',pUnhide:'Leave locker',pPanel:'Use panel',pCab:'Key cabinet (4-digit code)',pBat:'Take battery',pClue:'Take paper',
 lockedKey:k=>'Locked. Needs: '+k+'.',lockedDial:'Room 3\'s door is marked with symbols. There is a panel for a symbol code.',
 gotKey:k=>'You got: '+k+'.',gotBat:'New battery. Flashlight +60%.',unlock:'Unlocked.',
 clue:(n,d)=>'Crumpled paper: digit '+n+' of the cabinet code is  '+d+'.',
 codeWrong:'Wrong code. The cabinet buzzes mockingly.',codeOk:'Click! The cabinet opens. Inside: the Science Lab Key and a diary.',
 dialWrong:'Wrong symbols. The door feels colder...',dialOk:'Room 3\'s door opens slowly. Something inside is waiting.',
 exitOpen:'The back door is open. RUN FOR THE BACK GATE!',
 frag:(src,n,g)=>src+': symbol '+n+' on Room 3\'s door is  '+g,
 fragSrc:{lib:'A book on the library shelf',lab:'The lab blackboard',staff:'A poster on the staff room wall'},
 intro:'The back door is locked. Find a key and a way out. Do not let it see you.',
 radio:'The radio crackles... it is coming. HIDE!',
 hidden:'Stay still. Do not breathe.',
 journal:'NOTES / EVIDENCE',jKeys:'Keys',jCode:'Cabinet code',jSym:'Room 3 door symbols',jDocs:'Documents read',jNone:'(none yet)',
 cut1:'This road has been quiet since the turn-off...',cut2:'...parked. Let me check around first.',cut3:'The gate is already locked. When did that happen?',
 cut4:'I need to use the back door to get out before 7:00 AM — or I might end up getting arrested.',tapCont:'Tap to continue',
 docs:['1912 class photo','Newspaper clipping','Wall scrawl','Lab logbook','Principal\'s diary','Record book','Storeroom bell','Room 3'],
 dx:['1912 class photo. Seventeen students in rows. One in the back row was blotted out with black ink — only a hand remains, holding a small bell.',
  'Newspaper, May 1912: "School closed at once. The principal denies a fire. Seven students were never found. Room 3 was locked from the outside."',
  'Scrawled on the lounge wall: "After the 1 AM bell, she knocks. Do not knock back. Do not answer."',
  'Lab logbook: "The principal measured the knocking from Room 3. It does not come from inside the room. It comes from under the floor — and nearer each night."',
  'Principal Harun\'s diary: "Lina saw what we did on the night of the eclipse. I locked her in Room 3 for the school\'s sake. She knocks every night. Everyone who answers, vanishes."',
  '1912 record book: Seven names crossed out in red. An eighth, "Lina", written beneath in ink that is still wet.',
  'A cracked school bell wrapped in black cloth. Label: "Never ring it again. She knows that sound."',
  'Room 3\'s walls are covered: "I AM STILL HERE." A small bell lies on the floor. Behind you, something knocks softly — three times.'],
 e1t:'ENDING 1/3 — THE CAR LEFT BEHIND',e1:'You ran into the forest through the back gate before 7:00 AM. The car stays in the lot. You live — but you do not understand what was knocking.',
 e2t:'ENDING 2/3 — THE WITNESS',e2:'You leave with the truth: Lina never left. Your footage holds the knocking. Tonight, at home, something knocks at your door. Three times. Your car is still at the school.',
 e3t:'ENDING 3/3 — TRAPPED',e3a:'It found you. At dawn the police find your car in the lot — and a camera still recording an empty room.',e3b:'7:00 AM. You are still inside. The police find your car in the lot... and a camera still recording.',
 docsRead:'Documents read'}};
let lang='en',vol=.8,sens=1,qual=1;
let coins=0,lvlSpeed=0,lvlStam=0,lvlRun=0,hasEyes=false;
let pName='Pemain',pfpI=0,puppetSkin=0,playerSkin=0,pWins=0,mStats={},mDone={};
let owned={puppet:[0],player:[0]},traitQuiet=false,traitStam=false;
(function loadProgress(){try{const d=JSON.parse(localStorage.getItem('ss_save')||'{}');coins=d.coins||0;lvlSpeed=d.lvlSpeed||0;lvlStam=d.lvlStam||0;lvlRun=d.lvlRun||0;hasEyes=!!d.hasEyes;
  pName=d.pName||'Pemain';pfpI=d.pfpI||0;puppetSkin=d.puppetSkin||0;playerSkin=d.playerSkin||0;pWins=d.pWins||0;mStats=d.mStats||{};mDone=d.mDone||{};owned=d.owned||{puppet:[0],player:[0]};}catch(e){}})();
function saveProgress(){try{localStorage.setItem('ss_save',JSON.stringify({coins,lvlSpeed,lvlStam,lvlRun,hasEyes,pName,pfpI,puppetSkin,playerSkin,pWins,mStats,mDone,owned}));}catch(e){}}
const UPCOST={speed:{base:5,inc:6},stam:{base:6,inc:7},run:{base:7,inc:8}};
function nextCost(k,lvl){return UPCOST[k].base+UPCOST[k].inc*lvl;}
function renderUpgrades(){
  $('upgCoins').textContent=tr('uCoins')+coins;
  const rows=[['speed',tr('uSpeed'),lvlSpeed],['stam',tr('uStam'),lvlStam],['run',tr('uRun'),lvlRun]];
  let h='';
  rows.forEach(([k,name,lvl])=>{const maxed=lvl>=5,cost=maxed?0:nextCost(k,lvl);
    h+='<div class="urow"><span>'+name+' (Lv '+lvl+'/5)</span><button data-k="'+k+'" '+(maxed||coins<cost?'disabled':'')+'>'+(maxed?tr('uMax'):cost+' cit')+'</button></div>';});
  h+='<div class="urow"><span>'+tr('uEyes')+'</span><button data-k="eyes" '+(hasEyes||coins<15?'disabled':'')+'>'+(hasEyes?tr('uOwned'):'15 cit')+'</button></div>';
  $('upgList').innerHTML=h;
  $('upgList').querySelectorAll('button').forEach(b=>b.onclick=()=>buyUpgrade(b.dataset.k));
}
function buyUpgrade(k){
  if(k==='eyes'){if(hasEyes||coins<15)return;coins-=15;hasEyes=true;}
  else{const lvl=k==='speed'?lvlSpeed:k==='stam'?lvlStam:lvlRun;if(lvl>=5)return;const cost=nextCost(k,lvl);if(coins<cost)return;coins-=cost;
    if(k==='speed')lvlSpeed++;else if(k==='stam')lvlStam++;else lvlRun++;}
  SFX.unlock();saveProgress();renderUpgrades();
}
/* ===== CERITA BAHARU: Joe & Juliy Rogan, Maryana, Bird Knowledge School (est. 1889, dibiarkan 1974) ===== */
Object.assign(T.ms,{
 synH:'Sebelum Anda Mula...',
 synP:['Anda seorang penyiasat paranormal/pembuat kandungan media sosial. Malam ini, anda menyelinap masuk ke Sekolah Kebangsaan Tengah Teres — sebuah sekolah dua tingkat yang telah lama ditinggalkan di tengah hutan — untuk merakam kandungan seram bagi akaun anda.',
  'Sebaik sahaja anda melangkah masuk, pagar hadapan terkunci dengan sendirinya. Satu-satunya jalan keluar ialah pagar belakang — tetapi pintu ke sana turut berkunci, memerlukan lima kunci serta satu kod rahsia untuk dibuka.',
  'Sambil mencari jalan keluar sebelum pukul 7:00 pagi, kumpulkan nota merah yang tersembunyi di merata tempat, dan gunakan komputer lama di perpustakaan untuk membongkar sebab sebenar sekolah ini ditinggalkan.'],
 upgTitle:'Naik Taraf',upgBack:'Kembali',uSpeed:'Kelajuan Berjalan',uStam:'Stamina',uRun:'Kelajuan Lari',uEyes:'Nearby Eyes (Mod Normal sahaja)',uMax:'MAX',uOwned:'DIMILIKI',uCoins:'Cit: ',bUpg:'Naik Taraf',
 sub:'Sekolah Kebangsaan Tengah Teres · Est. 1889 · Dibiarkan sejak 1974',
 docs:['Gambar Joe & Maryana','Perjanjian Bird Knowledge School','Conteng dinding bilik rehat','Buku log makmal','Diari Joe Rogan','Daftar sekolah 1889','Surat hangus','Bilik ketiga'],
 dx:['Sekeping gambar sepia dalam bingkai retak: sa-orang lelaki berjanggut nipis berdiri kaku, tangannya di-atas bahu sa-orang kanak-kanak perempuan kecil yang memeluk anak patung kain batik. Di-belakang gambar, dakwat pudar: "Joe & Maryana — hari jadi yang ka-lima, 1886."',
  'Surat perjanjian bertarikh 1887. Bird Knowledge School bersetuju menukar kediaman Tuan Joe Rogan menjadi sa-buah sekolah, dengan SATU syarat: bilik tidur Tuan Joe tidak boleh di-ubah. Tuan Joe di-lantik menjadi Guru Besar.',
  'Di-conteng pada dinding: "Tuan Besar bawa orang asing masuk bilik dia lagi. Ada bau hangus. Jangan tanya." Di-bawahnya, tulisan lain: "Anak Tuan Besar selalu duduk sa-orang di-tangga, peluk patung dia."',
  'Buku log makmal: "Ramai pelanggan Guru Besar datang membeli bahan ganjil: abu, rambut, kapas, garam hitam. Alasan mereka: kajian sains. Tiada sesiapa percaya."',
  'Diari Joe Rogan, 1885: "Juliy pergi kerana ilmu itu. Katanya aku bukan lagi lelaki yang dia kahwini. Biarlah. Aku bawa Maryana jauh. Rumah dua tingkat ini besar — bilik yang ketiga itu aku jadikan tempat belajar. Tiada sesiapa boleh tahu."',
  'Daftar sekolah 1889: 87 murid, 6 guru termasuk Guru Besar. Di-penjuru halaman, dengan pensel: "Anak Guru Besar: Maryana, 8 tahun — tinggal bersama bapanya di-bilik Guru Besar."',
  'Sa-pucuk surat hangus separuh: "...kepada Tuan Joe Rogan, Bird Knowledge School..." — cop pos 1890. Tinggal satu baris yang boleh di-baca: "...pulangkan anak kita. — J."',
  'Dinding bilik ketiga penuh lambang dan ayat yang di-ukir dengan paku. Di-tengah lantai: lingkaran abu dan beberapa helai rambut. Di-belakang anda, sesuatu mengetuk perlahan — tiga kali.'],
 e2:'Anda keluar dengan kebenaran: Joe, Maryana dan Juliy. Dua jasad masih terkambus sepuluh meter di-bawah simen sa-buah kelas. Rakaman anda menyimpan ketukan itu. Malam ini, di rumah, sesuatu mengetuk pintu anda. Tiga kali. Kereta anda masih di sekolah.'
});
Object.assign(T.en,{
 synH:'Before You Begin...',
 synP:['You are a paranormal investigator/social-media content creator. Tonight you sneak into Sekolah Kebangsaan Tengah Teres — a long-abandoned two-storey school deep in the forest — to film horror content for your channel.',
  'The moment you step in, the front gate locks itself. The only way out is the back gate — but its door is locked too, needing five keys and a secret code to open.',
  'While racing to escape before 7:00 AM, collect the red notes hidden throughout the building, and use the old computer in the library to uncover the real reason this school was abandoned.'],
 upgTitle:'Upgrades',upgBack:'Back',uSpeed:'Walk Speed',uStam:'Stamina',uRun:'Run Speed',uEyes:'Nearby Eyes (Normal mode only)',uMax:'MAX',uOwned:'OWNED',uCoins:'Coins: ',bUpg:'Upgrades',
 sub:'Sekolah Kebangsaan Tengah Teres · Est. 1889 · Abandoned since 1974',
 docs:['Photo of Joe & Maryana','Bird Knowledge School agreement','Lounge wall scrawl','Lab logbook','Joe Rogan\'s diary','1889 school register','Burnt letter','The third room'],
 dx:['A sepia photo in a cracked frame: a thin-bearded man stands stiffly, his hand on the shoulder of a small girl hugging a batik cloth doll. On the back, faded ink: "Joe & Maryana — her fifth birthday, 1886."',
  'Agreement dated 1887. Bird Knowledge School agrees to turn Mr. Joe Rogan\'s residence into a school, on ONE condition: his bedroom must never be altered. Mr. Joe is appointed Headmaster.',
  'Scrawled on the wall: "The Head brought strangers into his room again. It smells burnt. Don\'t ask." Beneath it, other handwriting: "The Head\'s daughter always sits alone on the stairs, hugging her doll."',
  'Lab logbook: "The Headmaster\'s many customers buy strange materials: ash, hair, cotton, black salt. Their excuse: scientific research. Nobody believes it."',
  'Joe Rogan\'s diary, 1885: "Juliy left because of that knowledge. She said I am no longer the man she married. So be it. I take Maryana far away. This two-storey house is large — the third room I will make my place of study. No one may know."',
  '1889 register: 87 pupils, 6 teachers including the Headmaster. In pencil in the margin: "Headmaster\'s daughter: Maryana, 8 — lives with her father in the Headmaster\'s room."',
  'A half-burnt letter: "...to Mr. Joe Rogan, Bird Knowledge School..." — postmark 1890. One legible line remains: "...give our child back. — J."',
  'The third room\'s walls are covered in symbols and sentences scratched with a nail. A ring of ash and a few strands of hair lie in the middle of the floor. Behind you, something knocks softly — three times.'],
 e2:'You leave with the truth: Joe, Maryana and Juliy. Two bodies still lie ten metres beneath the cement of a classroom. Your footage holds the knocking. Tonight, at home, something knocks at your door. Three times. Your car is still at the school.'
});
const tr=k=>T[lang][k];
function applyLang(){
  $('sub').textContent=tr('sub');$('bStart').textContent=tr('start');$('bSet').textContent=tr('set');
  $('bBack').textContent=tr('back');$('bGo').textContent=tr('go');$('bRetry').textContent=tr('retry');$('bMenu').textContent=tr('menu');
  $('warnTxt').textContent=tr('warn');$('setTitle').textContent=tr('setTitle');
  $('lLang').textContent=tr('lLang');$('lVol').textContent=tr('lVol');$('lSens').textContent=tr('lSens');$('lQual').textContent=tr('lQual');$('lFx').textContent=tr('lFx');$('lBright').textContent=tr('bright');
  $('tapHint').textContent=tr('tap');$('bJour').textContent=lang==='ms'?'NOTA':'NOTES';$('bUpg').textContent=tr('bUpg');$('synH').textContent=tr('synH');$('bSynGo').textContent=tr('go');$('upgTitle').textContent=tr('upgTitle');$('bUpgBack').textContent=tr('upgBack');
}
applyLang();
$('lang').onchange=e=>{lang=e.target.value;applyLang();menuLabels();};

/* ================= AUDIO (KUAT) ================= */
/* ================= RENDERER ================= */
const canvas=$('c');
const R=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const QL=[{ratio:.7,shadow:0},{ratio:1,shadow:512},{ratio:Math.min(window.devicePixelRatio||1,1.5),shadow:1024}];
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x04060a);
scene.fog=new THREE.Fog(0x05080d,6,46);
const cam=new THREE.PerspectiveCamera(72,16/9,.12,220);cam.rotation.order='YXZ';scene.add(cam);
const flash=new THREE.SpotLight(0xffe2b0,2.1,28,Math.PI/6.2,.38,1.4);
flash.castShadow=true;flash.shadow.radius=3;flash.shadow.camera.near=.3;flash.shadow.camera.far=26;flash.shadow.bias=-.0025;
cam.add(flash);cam.add(flash.target);flash.target.position.set(0,0,-10);
function fit(){const s=$('screen'),w=s.clientWidth,h=s.clientHeight;R.setPixelRatio(QL[qual].ratio);const kf=2.4;R.setSize(Math.round(w/kf),Math.round(h/kf),false);cam.aspect=w/h;cam.updateProjectionMatrix();}
function applyQuality(){const sh=QL[qual].shadow;flash.castShadow=sh>0;if(sh>0){if(flash.shadow.map){flash.shadow.map.dispose();flash.shadow.map=null;}flash.shadow.mapSize.set(sh,sh);}fit();}
$('qual').onchange=e=>{qual=+e.target.value;applyQuality();};
$('fx').onchange=e=>{fxOn=e.target.value==='1';if(!fxOn){canvas.style.transform='';canvas.style.filter='';$('redF').style.opacity=0;}};
addEventListener('resize',fit);

/* ================= TEKSTUR ================= */
function cv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c;}
function TX(c,rx,ry){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=4;return t;}
function nz(g,w,h,n,a,col){for(let i=0;i<n;i++){g.fillStyle=col||`rgba(0,0,0,${rnd(.04,a)})`;g.fillRect(rnd(0,w),rnd(0,h),rnd(1,3),rnd(1,3));}}
const plasterC=cv(256,256,(g,w,h)=>{
  g.fillStyle='#8f9684';g.fillRect(0,0,w,h);nz(g,w,h,2500,.12);
  for(let i=0;i<14;i++){const x=rnd(0,w),r=rnd(20,70);const gr=g.createLinearGradient(x,0,x+rnd(-15,15),rnd(80,200));gr.addColorStop(0,'rgba(40,36,24,0)');gr.addColorStop(.3,'rgba(40,36,24,.25)');gr.addColorStop(1,'rgba(40,36,24,0)');g.fillStyle=gr;g.fillRect(x-r/2,0,r,h);}
  g.strokeStyle='rgba(30,26,20,.55)';g.lineWidth=1.2;
  for(let i=0;i<5;i++){let x=rnd(0,w),y=rnd(0,h*.6);g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){x+=rnd(-9,9);y+=rnd(6,18);g.lineTo(x,y);}g.stroke();}
  g.fillStyle='#4d5a46';g.fillRect(0,h*.72,w,h*.28);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,h*.72,w,3);nz(g,w,h,800,.18);
});
const ceilC=cv(128,128,(g,w,h)=>{g.fillStyle='#6a6a62';g.fillRect(0,0,w,h);g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=2;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();nz(g,w,h,500,.2);for(let i=0;i<4;i++){g.fillStyle='rgba(60,45,25,.25)';g.beginPath();g.arc(rnd(0,w),rnd(0,h),rnd(6,18),0,7);g.fill();}});
const plankC=cv(256,256,(g,w,h)=>{for(let i=0;i<8;i++){const y=i*32;g.fillStyle=`rgb(${74+rnd(0,26)|0},${54+rnd(0,18)|0},${38+rnd(0,12)|0})`;g.fillRect(0,y,w,31);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,y+31,w,1);g.fillRect(rnd(0,w),y,1,31);for(let k=0;k<26;k++){g.fillStyle=`rgba(0,0,0,${rnd(.04,.12)})`;g.fillRect(rnd(0,w),y+rnd(0,31),rnd(10,60),1);}}nz(g,w,h,1500,.18);});
const brickC=cv(128,128,(g,w,h)=>{g.fillStyle='#2e2925';g.fillRect(0,0,w,h);for(let r=0;r<8;r++){const off=(r%2)*16;for(let i=-1;i<5;i++){const l=rnd(.8,1.15);g.fillStyle=`rgb(${100*l|0},${58*l|0},${48*l|0})`;g.fillRect(i*32+off+1,r*16+1,30,14);}}const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);nz(g,w,h,300,.2);});
const grassC=cv(128,128,(g,w,h)=>{g.fillStyle='#232f1f';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgb(${24+rnd(0,20)|0},${40+rnd(0,28)|0},${22+rnd(0,14)|0})`;g.fillRect(rnd(0,w),rnd(0,h),1,rnd(2,5));}});
const forestC=cv(128,128,(g,w,h)=>{g.fillStyle='#1b1f16';g.fillRect(0,0,w,h);for(let i=0;i<400;i++){g.fillStyle=`rgba(${30+rnd(0,25)|0},${26+rnd(0,20)|0},${16+rnd(0,12)|0},.8)`;g.fillRect(rnd(0,w),rnd(0,h),rnd(2,5),rnd(2,5));}});
const asphC=cv(128,128,(g,w,h)=>{g.fillStyle='#303236';g.fillRect(0,0,w,h);nz(g,w,h,500,.25);nz(g,w,h,150,0,'rgba(255,255,255,.05)');});
const concC=cv(128,128,(g,w,h)=>{g.fillStyle='#5a5c58';g.fillRect(0,0,w,h);nz(g,w,h,400,.25);g.strokeStyle='rgba(0,0,0,.4)';g.strokeRect(0,0,w,h);});
const fenceC=cv(64,128,(g,w,h)=>{g.fillStyle='#454c52';for(let x=4;x<w;x+=12){g.fillRect(x,8,3,h-8);g.beginPath();g.moveTo(x-1,8);g.lineTo(x+1.5,0);g.lineTo(x+4,8);g.fill();}g.fillRect(0,12,w,5);g.fillRect(0,h-26,w,5);g.fillStyle='#6b4130';for(let i=0;i<40;i++)g.fillRect(rnd(0,w),rnd(0,h),2,3);});
function winC(k){return cv(64,96,(g,w,h)=>{g.fillStyle='#a49f88';g.fillRect(0,0,w,h);
  if(k==='x'){g.fillStyle='#2a1f16';g.fillRect(4,4,w-8,h-8);for(let y=8;y<h-8;y+=18){g.fillStyle=`rgb(${75+rnd(0,25)|0},${52+rnd(0,18)|0},34)`;g.fillRect(2,y,w-4,14);}return;}
  const lit=k==='l';g.fillStyle=lit?'#e6c070':'#101e26';g.fillRect(5,5,w-10,h-10);
  if(!lit){const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'rgba(140,180,210,.5)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(110,140,170,.3)');g.fillStyle=gr;g.fillRect(5,5,w-10,h-10);}
  g.fillStyle='#a49f88';g.fillRect(w/2-1.5,5,3,h-10);g.fillRect(5,h/2-1.5,w-10,3);
  if(k==='b'){g.strokeStyle='#cfd8e0';g.lineWidth=1;for(let i=0;i<14;i++){g.beginPath();g.moveTo(w*.3+rnd(-6,6),h*.4+rnd(-6,6));g.lineTo(rnd(5,w-5),rnd(5,h-5));g.stroke();}g.fillStyle='#000';g.beginPath();g.moveTo(8,10);g.lineTo(34,12);g.lineTo(28,44);g.lineTo(10,38);g.fill();}
  g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<40;i++)g.fillRect(rnd(0,w),rnd(0,h),rnd(1,5),rnd(1,8));});}
const winInC=cv(64,96,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a3a5c');gr.addColorStop(1,'#101a2c');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(200,215,255,.5)';g.beginPath();g.arc(44,22,9,0,7);g.fill();g.strokeStyle='#17120d';g.lineWidth=5;g.strokeRect(2,2,w-4,h-4);g.fillStyle='#17120d';g.fillRect(w/2-2,0,4,h);g.fillRect(0,h/2-2,w,4);});
const doorC=cv(64,128,(g,w,h)=>{g.fillStyle='#4a2f1b';g.fillRect(0,0,w,h);g.fillStyle='#352212';g.fillRect(8,8,w-16,50);g.fillRect(8,68,w-16,52);g.strokeStyle='rgba(0,0,0,.5)';g.strokeRect(8,8,w-16,50);g.strokeRect(8,68,w-16,52);nz(g,w,h,350,.3);for(let i=0;i<20;i++){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(rnd(0,w),0,1,h);}});
const boardC=cv(256,128,(g,w,h)=>{g.fillStyle='#1c2a22';g.fillRect(0,0,w,h);for(let i=0;i<30;i++){g.fillStyle=`rgba(220,225,215,${rnd(.02,.08)})`;g.fillRect(rnd(0,w),rnd(0,h),rnd(10,60),rnd(2,6));}g.strokeStyle='rgba(230,230,220,.25)';g.lineWidth=2;g.beginPath();g.moveTo(20,40);g.lineTo(110,38);g.moveTo(20,60);g.lineTo(90,62);g.stroke();nz(g,w,h,600,.2);});
const lockerC=cv(64,128,(g,w,h)=>{g.fillStyle='#4b6270';g.fillRect(0,0,w,h);g.strokeStyle='#1f2a31';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4);g.fillStyle='#14191c';for(let i=0;i<5;i++)g.fillRect(14,14+i*7,36,3);g.fillStyle='#c9c3a8';g.fillRect(48,64,5,12);nz(g,w,h,300,.3);for(let i=0;i<10;i++){g.fillStyle='rgba(110,60,30,.3)';g.fillRect(rnd(0,w),rnd(60,h),rnd(2,6),rnd(5,25));}});
const signC=cv(512,128,(g,w,h)=>{g.fillStyle='#857e68';g.fillRect(0,0,w,h);g.fillStyle='#d9d3b8';g.font='bold 96px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.font='bold 42px Georgia,serif';g.fillText('SEKOLAH KEBANGSAAN',w/2,40);g.font='bold 50px Georgia,serif';g.fillText('TENGAH TERES',w/2,92);nz(g,w,h,900,.5,'rgba(60,50,40,.55)');});
const mossC=cv(128,64,(g,w,h)=>{g.clearRect(0,0,w,h);for(let i=0;i<40;i++){const x=rnd(0,w),y=rnd(h*.2,h),r=rnd(6,20);const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(38,70,32,.85)');gr.addColorStop(1,'rgba(38,70,32,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}});
const courtC=cv(256,160,(g,w,h)=>{g.fillStyle='#27443b';g.fillRect(0,0,w,h);g.strokeStyle='rgba(220,220,200,.5)';g.lineWidth=2;g.strokeRect(8,8,w-16,h-16);g.beginPath();g.moveTo(w/2,8);g.lineTo(w/2,h-8);g.stroke();g.beginPath();g.arc(w/2,h/2,22,0,7);g.stroke();for(let i=0;i<70;i++){const x=rnd(0,w),y=rnd(0,h),r=rnd(6,18);const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(40,78,34,.8)');gr.addColorStop(1,'rgba(40,78,34,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}nz(g,w,h,400,.25);});
const parkC=cv(256,160,(g,w,h)=>{g.fillStyle='#303236';g.fillRect(0,0,w,h);nz(g,w,h,800,.25);g.strokeStyle='rgba(210,210,190,.4)';g.lineWidth=3;for(let x=20;x<w;x+=36){g.beginPath();g.moveTo(x,20);g.lineTo(x,140);g.stroke();}});
const posterC=cv(64,96,(g,w,h)=>{g.fillStyle='#cfc59a';g.fillRect(0,0,w,h);g.fillStyle='#7a2a22';g.fillRect(6,6,w-12,14);g.fillStyle='#2a2a26';for(let i=0;i<5;i++)g.fillRect(8,30+i*11,w-16-rnd(0,18),3);nz(g,w,h,200,.35);});
const glowC=cv(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);});
const scribC=cv(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(120,20,16,.85)';g.font='bold 22px monospace';for(let i=0;i<7;i++){g.fillText('AKU MASIH DI SINI',rnd(0,60),20+i*17);}for(let i=0;i<30;i++){g.fillStyle='rgba(120,20,16,.5)';g.fillRect(rnd(0,w),rnd(0,h),rnd(2,18),2);}});

/* ================= PENUAAN TEKSTUR ================= */
function blob(g,x,y,r,col){g.fillStyle=col;g.beginPath();for(let i=0;i<=11;i++){const a=i/11*6.283,q=r*rnd(.5,1.25);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q);}g.fill();}
function crack(g,x,y,n,col,w){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);for(let i=0;i<n;i++){x+=rnd(-8,8);y+=rnd(3,13);g.lineTo(x,y);if(Math.random()<.18){g.lineTo(x+rnd(-18,18),y+rnd(2,14));g.moveTo(x,y);}}g.stroke();}
function streaks(g,w,h,n,a){for(let i=0;i<n;i++){const x=rnd(0,w),l=rnd(h*.2,h*.8),y=rnd(0,h*.3),gr=g.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,`rgba(18,14,8,${a})`);gr.addColorStop(1,'rgba(18,14,8,0)');g.fillStyle=gr;g.fillRect(x,y,rnd(2,7),l);}}
{const g=brickC.getContext('2d');for(let i=0;i<6;i++){g.fillStyle='#120e0b';g.fillRect((rnd(0,4)|0)*32+((i%2)*16),(rnd(0,8)|0)*16+1,30,14);}
 for(let i=0;i<5;i++)blob(g,rnd(0,128),rnd(0,128),rnd(5,13),'rgba(150,140,118,.5)');for(let i=0;i<16;i++)blob(g,rnd(0,128),rnd(92,128),rnd(3,9),'rgba(46,66,30,.55)');streaks(g,128,128,9,.55);crack(g,rnd(20,100),0,14,'rgba(0,0,0,.7)',1.4);}
{const g=plasterC.getContext('2d');
 for(let i=0;i<3;i++){const x=rnd(20,236),y=rnd(15,160),r=rnd(7,17);blob(g,x,y,r+3,'#b9b4a0');blob(g,x,y,r,'#5d4436');for(let k=0;k<4;k++){g.fillStyle='#3a2a22';g.fillRect(x-r*.8,y-r*.6+k*r*.4,r*1.6,1.5);}}
 for(let i=0;i<90;i++)blob(g,rnd(0,256),Math.random()<.6?rnd(190,256):rnd(0,40),rnd(1,6),'rgba(24,32,18,.4)');
 streaks(g,256,256,16,.4);for(let i=0;i<4;i++)crack(g,rnd(0,256),rnd(0,80),18,'rgba(16,12,8,.7)',1.3);nz(g,256,256,1500,.25);}
{const g=plankC.getContext('2d');for(let i=0;i<8;i++){g.fillStyle='rgba(8,5,3,.85)';g.fillRect(rnd(0,230),rnd(0,8)*32|0,rnd(8,34),rnd(2,6));}
 for(let i=0;i<14;i++)blob(g,rnd(0,256),rnd(0,256),rnd(6,24),'rgba(20,14,8,.3)');for(let i=0;i<10;i++)blob(g,rnd(0,256),rnd(0,256),rnd(8,26),'rgba(170,160,140,.12)');for(let i=0;i<50;i++){g.strokeStyle='rgba(210,190,150,.18)';g.lineWidth=1;g.beginPath();const x=rnd(0,256),y=rnd(0,256);g.moveTo(x,y);g.lineTo(x+rnd(-25,25),y+rnd(-5,5));g.stroke();}}
{const g=doorC.getContext('2d');for(let i=0;i<14;i++)blob(g,rnd(0,64),rnd(0,128),rnd(2,8),Math.random()<.5?'rgba(150,130,100,.55)':'rgba(12,8,4,.6)');streaks(g,64,128,6,.6);crack(g,rnd(10,54),0,16,'rgba(0,0,0,.75)',1);}
{const g=signC.getContext('2d');for(let i=0;i<7;i++)blob(g,rnd(0,512),rnd(0,128),rnd(3,8),'rgba(133,126,104,.85)');for(let i=0;i<6;i++)crack(g,rnd(0,512),0,12,'rgba(25,18,10,.8)',2);streaks(g,512,128,14,.6);}
const woodC=cv(128,128,(g,w,h)=>{g.fillStyle='#d9d2c4';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.fillStyle=`rgba(70,45,20,${rnd(.08,.3)})`;g.fillRect(0,rnd(0,h),w,rnd(.6,2));}
  for(let i=0;i<9;i++)blob(g,rnd(0,w),rnd(0,h),rnd(3,14),'rgba(40,28,16,.4)');for(let i=0;i<40;i++){g.strokeStyle=Math.random()<.5?'rgba(255,250,235,.6)':'rgba(30,18,8,.55)';g.lineWidth=rnd(.5,1.4);const x=rnd(0,w),y=rnd(0,h);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-22,22),y+rnd(-9,9));g.stroke();}nz(g,w,h,500,.35);});
const roofC=cv(128,128,(g,w,h)=>{g.fillStyle='#1a100e';g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=-1;i<8;i++){if(Math.random()<.07)continue;const l=rnd(.65,1.15);g.fillStyle=`rgb(${96*l|0},${46*l|0},${38*l|0})`;g.fillRect(i*18+(r%2)*9+1,r*16+1,16,14);}for(let i=0;i<20;i++)blob(g,rnd(0,w),rnd(0,h),rnd(3,10),'rgba(50,70,35,.45)');nz(g,w,h,400,.4);});
const webC=cv(128,128,(g,w,h)=>{g.strokeStyle='rgba(215,215,205,.55)';g.lineWidth=.8;const N=9;for(let i=0;i<N;i++){const a=i/N*6.283;g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.cos(a)*64,64+Math.sin(a)*64);g.stroke();}
  for(let r=10;r<62;r+=8){g.beginPath();for(let i=0;i<=N;i++){const a=i/N*6.283,q=r+rnd(-2,2);if(i&&Math.random()<.12){g.moveTo(64+Math.cos(a)*q,64+Math.sin(a)*q);continue;}g[i?'lineTo':'moveTo'](64+Math.cos(a)*q,64+Math.sin(a)*q);}g.stroke();}});
const ivyC=cv(128,256,(g,w,h)=>{for(let v=0;v<6;v++){let x=rnd(20,108),y=h;const top=rnd(10,150);while(y>top){const nx=x+rnd(-9,9),ny=y-rnd(5,11);g.strokeStyle='#2a2216';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny;for(let k=0;k<3;k++)blob(g,x+rnd(-12,12),y+rnd(-6,6),rnd(2,5),`rgb(${25+rnd(0,30)|0},${48+rnd(0,35)|0},${22+rnd(0,14)|0})`);}}});
const crackC=cv(128,256,(g)=>{for(let i=0;i<3;i++)crack(g,rnd(40,90),0,30,'rgba(8,6,4,.9)',rnd(1,2.6));});
const patchC=cv(128,128,(g)=>{blob(g,64,64,48,'rgba(176,166,140,.85)');blob(g,64,64,40,'rgba(58,38,30,.95)');for(let y=34;y<98;y+=9){g.fillStyle='rgba(20,14,10,.8)';g.fillRect(32,y,64,2);}nz(g,128,128,300,.5);});
const stainC=cv(64,64,(g)=>{for(let i=0;i<5;i++)blob(g,rnd(20,44),rnd(20,44),rnd(8,18),'rgba(10,7,3,.38)');});

/* ================= BAHAN ================= */
const P=(c,o)=>{o=Object.assign({color:c,shininess:6,specular:0x0a0a0a},o||{});
  const m={color:o.color,roughness:o.roughness!==undefined?o.roughness:clamp(1-o.shininess/60,.28,.96),metalness:0,
    map:o.map,emissive:o.emissive,emissiveIntensity:o.emissiveIntensity,emissiveMap:o.emissiveMap,alphaMap:o.alphaMap,alphaTest:o.alphaTest,
    transparent:o.transparent,opacity:o.opacity,side:o.side,depthWrite:o.depthWrite,vertexColors:o.vertexColors,flatShading:o.flatShading};
  if(o.map&&!o.bumpMap){m.bumpMap=o.map;m.bumpScale=.035;}
  Object.keys(m).forEach(k=>{if(m[k]===undefined)delete m[k];});
  return new THREE.MeshStandardMaterial(m);};
const DECAL=o=>P(0xffffff,Object.assign({transparent:true,depthWrite:false,side:THREE.DoubleSide,shininess:1},o));
const CEILM=P(0xffffff,{map:TX(ceilC,3,3),shininess:2});
const DARK=P(0x24241f),CREAM=P(0xa39c84,{map:TX(plasterC,.5,.5)}),ROOFM=P(0xd0c0bc,{map:TX(roofC,.22,.22),side:THREE.DoubleSide,shininess:2});
const mcache={};
function cmat(key,mk){if(!mcache[key])mcache[key]=mk();return mcache[key];}
function plasterFace(w,h){const rx=Math.max(.25,Math.round(w/2*4)/4),ry=Math.max(.25,Math.round(h/4*4)/4);return cmat('pl'+rx+','+ry,()=>P(0xffffff,{map:TX(plasterC,rx,ry),shininess:2}));}
function brickMat(rx,ry){rx=Math.round(rx*2)/2;ry=Math.round(ry*2)/2;return cmat('br'+rx+','+ry,()=>P(0xffffff,{map:TX(brickC,rx,ry),shininess:2}));}
function floorMat(w,d){const rx=Math.max(1,Math.round(w/2)),ry=Math.max(1,Math.round(d/2));return cmat('fl'+rx+','+ry,()=>P(0xffffff,{map:TX(plankC,rx,ry),shininess:14,specular:0x222222}));}

/* ================= CAHAYA ================= */
const hemi=new THREE.HemisphereLight(0x3a4a70,0x141a10,.6);scene.add(hemi);
const moonL=new THREE.DirectionalLight(0x6a84b8,.5);moonL.position.set(-25,40,45);scene.add(moonL);
const amb=new THREE.AmbientLight(0x20242f,.3);scene.add(amb);
const pool=[];for(let i=0;i<6;i++){const l=new THREE.PointLight(0xffffff,0,20,1.6);scene.add(l);pool.push(l);}
const lamps=[];
function addLamp(o){o.v=1;o.kill=0;o.ph=Math.random()*100;o.d2=0;o.base=new THREE.Color(o.col);o.mat=new THREE.MeshBasicMaterial({color:o.col});lamps.push(o);return o;}

/* ================= PEMBANTU GEOMETRI ================= */
const cols=[];
function addCol(x0,x1,z0,z1,lv){const c={x0,x1,z0,z1,lv:(lv===undefined?null:lv)};cols.push(c);return c;}
function S(m){m.receiveShadow=true;m.updateMatrix();m.matrixAutoUpdate=false;return m;}
function box(x0,x1,y0,y1,z0,z1,mat,lv,collide,cast){
  const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),mat);
  m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);if(cast)m.castShadow=true;S(m);scene.add(m);
  return {m,c:collide===false?null:addCol(x0,x1,z0,z1,lv)};
}
function brickBox(x0,x1,y0,y1,z0,z1,face,collide){
  const w=x1-x0,h=y1-y0,d=z1-z0,mats=[plasterFace(d,h),plasterFace(d,h),CEILM,CEILM,plasterFace(w,h),plasterFace(w,h)];
  const mp={'+x':[0,d],'-x':[1,d],'+z':[4,w],'-z':[5,w]}[face];mats[mp[0]]=brickMat(mp[1]/2,h/2);
  return box(x0,x1,y0,y1,z0,z1,mats,null,collide);
}
function wallBox(x0,x1,y0,y1,z0,z1,lv,collide){
  const w=x1-x0,h=y1-y0,d=z1-z0;
  return box(x0,x1,y0,y1,z0,z1,[plasterFace(d,h),plasterFace(d,h),CEILM,CEILM,plasterFace(w,h),plasterFace(w,h)],lv,collide);
}
function flat(x,z,w,d,mat,y,up){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);m.rotation.x=up===false?Math.PI/2:-Math.PI/2;m.position.set(x,y,z);S(m);scene.add(m);return m;}
function decal(x,y,z,w,h,mat,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry||0;S(m);scene.add(m);return m;}
function mgeo(parts){
  const pos=[],nor=[],col=[],uv=[];
  parts.forEach(([w,h,d,x,y,z,c])=>{const g=new THREE.BoxGeometry(w,h,d).toNonIndexed();g.translate(x,y,z);
    const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array,cc=new THREE.Color(c);
    for(let i=0;i<p.length;i+=3){pos.push(p[i],p[i+1],p[i+2]);nor.push(n[i],n[i+1],n[i+2]);col.push(cc.r,cc.g,cc.b);}
    for(let i=0;i<u.length;i++)uv.push(u[i]);});
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return g;
}
const VC=()=>P(0xffffff,{map:TX(woodC),vertexColors:true,shininess:7,specular:0x151515});
const dummy=new THREE.Object3D();

/* ================= LUAR: TANAH, HUTAN, PAGAR ================= */
flat(0,0,56,56,P(0xffffff,{map:TX(grassC,20,20),shininess:1}),0);
flat(0,0,240,240,P(0xffffff,{map:TX(forestC,60,60),shininess:1}),-.02);
flat(0,-6,4,20,P(0xffffff,{map:TX(concC,1,5),shininess:2}),.02);
flat(0,14,5,24,P(0xffffff,{map:TX(asphC,2,8),shininess:1}),.01);
{const g=new THREE.BufferGeometry(),pos=[];for(let i=0;i<260;i++){const a=rnd(0,6.28),e=rnd(.2,1.4),r=200;pos.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r);}
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0x8899bb,size:2,sizeAttenuation:false,fog:false})));
 const mo=new THREE.Mesh(new THREE.SphereGeometry(6,12,10),new THREE.MeshBasicMaterial({color:0xccd6ee,fog:false}));mo.position.set(-60,55,-130);scene.add(mo);}
function fenceSeg(x0,z0,x1,z1){
  const len=Math.hypot(x1-x0,z1-z0);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(len,2.4),P(0xffffff,{map:TX(fenceC,len/.8,1),alphaTest:.5,side:THREE.DoubleSide,shininess:20}));
  m.position.set((x0+x1)/2,1.2,(z0+z1)/2);m.rotation.y=Math.atan2(-(z1-z0),x1-x0);S(m);scene.add(m);
  addCol(Math.min(x0,x1)-.15,Math.max(x0,x1)+.15,Math.min(z0,z1)-.15,Math.max(z0,z1)+.15,null);
}
fenceSeg(-28,-45,-28,8);fenceSeg(28,-45,28,8);fenceSeg(-28,8,28,8);
fenceSeg(-28,4,-2,4);fenceSeg(2,4,28,4);
fenceSeg(-28,-45,-2,-45);fenceSeg(2,-45,28,-45);
function leaf(hx,hz,dir){const g=new THREE.Group();g.position.set(hx,0,hz);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2.4),P(0x998877,{map:TX(fenceC,2.5,1),alphaTest:.5,side:THREE.DoubleSide}));
  m.position.set(dir,1.2,0);g.add(m);scene.add(g);return g;}
const gateL=leaf(-2,4,1),gateR=leaf(2,4,-1),OPEN=Math.PI/2*.92;
gateL.rotation.y=OPEN;gateR.rotation.y=-OPEN;
const gateCol={x0:-2,x1:2,z0:3.75,z1:4.25,lv:null};
const bgL=leaf(-2,-45,1),bgR=leaf(2,-45,-1);bgL.rotation.y=OPEN*.8;bgR.rotation.y=-OPEN*.8;
// hutan (instanced — jauh lebih ringan)
{const N=300,tm=new THREE.InstancedMesh(new THREE.CylinderGeometry(.3,.45,6,6),P(0x1c140e),N),
 c1=new THREE.InstancedMesh(new THREE.ConeGeometry(1.8,2.8,6),P(0x14200f,{shininess:1}),N),
 c2=new THREE.InstancedMesh(new THREE.ConeGeometry(1.45,2.6,6),P(0x14200f,{shininess:1}),N),
 c3=new THREE.InstancedMesh(new THREE.ConeGeometry(1.1,2.4,6),P(0x14200f,{shininess:1}),N);
 let n=0;while(n<N){const a=rnd(0,6.283),r=rnd(33,95),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<31&&z>-50&&z<12)continue;
  const s=rnd(.8,1.6);[[tm,3],[c1,4.4],[c2,5.9],[c3,7.4]].forEach(([im,y])=>{dummy.position.set(x,y*s,z);dummy.scale.set(s,s,s);dummy.rotation.set(0,rnd(0,6),0);dummy.updateMatrix();im.setMatrixAt(n,dummy.matrix);});n++;}
 dummy.scale.set(1,1,1);scene.add(tm,c1,c2,c3);
 const cg=new THREE.ConeGeometry(.2,1.1,4);cg.translate(0,.55,0);const gm=new THREE.InstancedMesh(cg,P(0x2c4426,{shininess:1}),500);let k=0;
 while(k<500){const x=rnd(-27,27),z=rnd(-44,3);if((Math.abs(x)<28.5&&z<-15.5&&z>-41)||(Math.abs(x)<2.6&&z>-17))continue;dummy.position.set(x,0,z);dummy.rotation.set(rnd(-.2,.2),rnd(0,6),rnd(-.2,.2));const s=rnd(.6,1.8);dummy.scale.set(s,s*rnd(.8,1.6),s);dummy.updateMatrix();gm.setMatrixAt(k++,dummy.matrix);}
 dummy.scale.set(1,1,1);scene.add(gm);}
[[-14,-5],[18,-12]].forEach(([x,z])=>{const tmx=P(0x251b12);const t_=new THREE.Mesh(new THREE.CylinderGeometry(.16,.28,4.4,6),tmx);t_.position.set(x,2.2,z);scene.add(t_);
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.09,2,5),tmx);b.position.set(x+rnd(-.7,.7),rnd(3,4.2),z+rnd(-.7,.7));b.rotation.set(rnd(-.9,.9),0,rnd(-1,1));scene.add(b);}addCol(x-.4,x+.4,z-.4,z+.4,null);});
// gelanggang (kiri, ZON SELAMAT) & parkir (kanan)
flat(-20,-7,14,10,P(0xffffff,{map:TX(courtC),shininess:5}),.04);
[-25,-15].forEach(x=>{box(x-.08,x+.08,0,3.2,-10.6,-10.4,DARK,null);box(x-.04+(x<-20?.5:-.5),x+.04+(x<-20?.5:-.5),2.8,4,-11.5,-9.5,P(0x9a9a9a),null,false);});
flat(18,-7,14,10,P(0xffffff,{map:TX(parkC),shininess:3}),.04);
const carGroup=new THREE.Group();carGroup.position.set(18,0,-6);carGroup.rotation.y=Math.PI;scene.add(carGroup);
{const body=new THREE.Mesh(new THREE.BoxGeometry(1.7,.7,3.4),P(0x8a1c1c,{shininess:40}));body.position.y=.55;carGroup.add(body);
 const cab=new THREE.Mesh(new THREE.BoxGeometry(1.5,.55,1.7),P(0x101418,{shininess:60}));cab.position.set(0,1.0,-.3);carGroup.add(cab);
 [[-.7,-.3],[.7,-.3],[-.7,1.65],[.7,1.65]].forEach(([x,z])=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.25,10),DARK);w.rotation.z=Math.PI/2;w.position.set(x,.32,z);carGroup.add(w);});}
addCol(17,19,-7.4,-4.6,null);
function streetLamp(x,z,dz,o){
  box(x-.07,x+.07,0,5.4,z-.07,z+.07,DARK,null);box(x-.05,x+.05,5.3,5.42,Math.min(z,z+dz*.9),Math.max(z,z+dz*.9),DARK,null,false);
  const l=addLamp(Object.assign({x,y:5.2,z:z+dz*.9,lv:null,col:0xffcf8a,int:.52,dist:14},o||{}));
  const m=new THREE.Mesh(new THREE.BoxGeometry(.35,.12,.5),l.mat);m.position.set(l.x,l.y+.1,l.z);scene.add(m);
}
streetLamp(-4,2,-1,{flk:true});streetLamp(4,2,-1,{});streetLamp(-22,-13,1,{safe:true,col:0xcfe0ff});streetLamp(22,-13,1,{flk:true});

/* ================= BANGUNAN: KELUARAN BATA ================= */
brickBox(-28.4,-1.5,0,8,-16.4,-16,'+z');brickBox(1.5,28.4,0,8,-16.4,-16,'+z');
brickBox(-1.5,1.5,3.2,8,-16.4,-16,'+z',false);addCol(-1.5,1.5,-16.4,-16,1);
brickBox(-28.4,-28,0,8,-40.4,-16.4,'-x');brickBox(28,28.4,0,8,-40.4,-16.4,'+x');
brickBox(-28.4,-.55,0,8,-40.4,-40,'-z');brickBox(.55,28.4,0,8,-40.4,-40,'-z');
brickBox(-.55,.55,2.3,8,-40.4,-40,'-z',false);addCol(-.55,.55,-40.4,-40,1);
box(-7,-2,0,8,-16,-14.2,CREAM,null);box(2,7,0,8,-16,-14.2,CREAM,null);box(-2,2,3.4,8,-16,-14.2,CREAM,null,false);
[-2.2,2.2].forEach(x=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,3.4,8),CREAM);c.position.set(x,1.7,-14.35);scene.add(c);});
box(-2.6,2.6,0,.12,-14.2,-13,CREAM,null,false);
box(-28.4,28.4,3.85,4.15,-16,-15.88,CREAM,null,false);box(-28.4,28.4,7.85,8.2,-16,-15.8,CREAM,null,false);
{const ps=new THREE.Shape();ps.moveTo(-7.6,0);ps.lineTo(7.6,0);ps.lineTo(0,3.8);ps.lineTo(-7.6,0);
 const ped=new THREE.Mesh(new THREE.ExtrudeGeometry(ps,{depth:1.8,bevelEnabled:false}),CREAM);ped.position.set(0,8,-16);scene.add(ped);
 decal(0,9.1,-14.17,6.6,1.3,P(0xffffff,{map:TX(signC),shininess:3}),0);
 const rw=new THREE.Mesh(new THREE.CircleGeometry(.5,12),P(0x0a1318,{shininess:60}));rw.position.set(0,10.6,-14.17);scene.add(rw);
 const rs=new THREE.Shape();rs.moveTo(-12.6,0);rs.lineTo(12.6,0);rs.lineTo(0,5);rs.lineTo(-12.6,0);
 const roof=new THREE.Mesh(new THREE.ExtrudeGeometry(rs,{depth:57.2,bevelEnabled:false}),ROOFM);roof.rotation.y=Math.PI/2;roof.position.set(-28.6,8,-28.2);scene.add(roof);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,3.4,6),DARK);pole.position.set(0,13.5,-15.1);pole.rotation.z=.08;scene.add(pole);
 const flag=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.8),P(0x24334a,{side:THREE.DoubleSide}));flag.position.set(.75,14.7,-15.1);flag.rotation.z=-.5;scene.add(flag);}
// pintu depan: dua daun terbuka sedikit (hiasan, tak boleh ditutup)
function frontLeaf(hx,dir,ang){const g=new THREE.Group();g.position.set(hx,0,-16.2);const m=new THREE.Mesh(new THREE.BoxGeometry(1.45,3.0,.07),P(0xffffff,{map:TX(doorC)}));m.position.set(dir*.725,1.5,0);m.castShadow=true;g.add(m);g.rotation.y=ang;scene.add(g);}
frontLeaf(-1.5,1,1.15);frontLeaf(1.5,-1,-.8);
// tingkap luar
const wMat={n:P(0xffffff,{map:TX(winC('n')),shininess:70,specular:0x6688aa}),b:P(0xffffff,{map:TX(winC('b')),shininess:70,specular:0x6688aa}),x:P(0xffffff,{map:TX(winC('x')),shininess:2})};
const wLit=[0,1].map(()=>P(0xffffff,{map:TX(winC('l')),emissive:0xffc070,emissiveMap:TX(winC('l')),emissiveIntensity:.5}));
const wGeo=new THREE.PlaneGeometry(1.8,2.4),wSpecs=[],WX=[-25,-20,-14,-9,9,14,20,25];
function W(x,y,z,ry){const r=Math.random();wSpecs.push({x,y,z,ry,k:r<.5?'n':r<.75?'b':r<.92?'x':'n'});}
WX.forEach(x=>[2,6].forEach(y=>{
  if(x===-9&&y===6){const m=new THREE.Mesh(wGeo,wLit[0]);m.position.set(x,y,-15.97);scene.add(m);}
  else if(x===20&&y===6){const m=new THREE.Mesh(wGeo,wLit[1]);m.position.set(x,y,-15.97);scene.add(m);}
  else W(x,y,-15.97,0);}));
[-4.8,4.8].forEach(x=>W(x,2,-14.17,0));[-4.8,0,4.8].forEach(x=>W(x,6,-14.17,0));
[-20,-26,-34].forEach(z=>[2,6].forEach(y=>{W(-28.43,y,z,-Math.PI/2);W(28.43,y,z,Math.PI/2);}));
[-20,-12,12,20].forEach(x=>[2,6].forEach(y=>W(x,y,-40.45,Math.PI)));
['n','b','x'].forEach(k=>{const l=wSpecs.filter(s=>s.k===k);if(!l.length)return;const im=new THREE.InstancedMesh(wGeo,wMat[k],l.length);
  l.forEach((s,i)=>{dummy.position.set(s.x,s.y,s.z);dummy.rotation.set(0,s.ry,0);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);});scene.add(im);});
// tingkap dalam (cahaya bulan) — dinding depan, sisi & belakang
{const inst=[];[0,1].forEach(lv=>{const y=lv*4+2;WX.forEach(x=>inst.push([x,y,-16.43,Math.PI]));
   [-20,-26,-34].forEach(z=>{inst.push([-27.97,y,z,Math.PI/2]);inst.push([27.97,y,z,-Math.PI/2]);});[-20,-12,12,20].forEach(x=>inst.push([x,y,-39.97,0]));});
 const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1.4,1.9),new THREE.MeshBasicMaterial({map:TX(winInC),color:0x9aaccc}),inst.length);
 inst.forEach((s,i)=>{dummy.position.set(s[0],s[1]+.1,s[2]);dummy.rotation.set(0,s[3],0);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);});scene.add(im);}
for(let i=0;i<10;i++)decal(rnd(-26,26),rnd(.7,1.6),-15.95,rnd(3,6),rnd(1.5,2.8),DECAL({map:TX(mossC)}),0);

/* ================= BANGUNAN: DALAMAN ================= */
const LA=-23.4,LB=-28.4,WTH=.3,SX0=-27.5,SX1=-19.5,SZ0=-28.25,SZ1=-26.45;
const rooms={};
function room(id,name,lv,x0,x1,z0,z1,side,type,extra){const r=Object.assign({id,name,lv,x0,x1,z0,z1,side,type,cx:(x0+x1)/2,cz:(z0+z1)/2,open:true},extra||{});rooms[id]=r;return r;}
const FZ0=-23.25,FZ1=-16.4,RZ0=-40,RZ1=-28.55;
// aras 0
room('g_bd1','BD 1',0,-28,-17,FZ0,FZ1,'F','class',{dx:-22.5});room('g_bd2','BD 2',0,-17,-6,FZ0,FZ1,'F','class',{dx:-11.5});
room('g_lobi','Lobi',0,-6,6,FZ0,FZ1,'F','lobby');room('g_bd4','BD 4',0,6,17,FZ0,FZ1,'F','class',{dx:11.5});room('g_bd5','BD 5',0,17,28,FZ0,FZ1,'F','class',{dx:22.5});
room('g_lib','Perpustakaan',0,-28,-16,RZ0,RZ1,'R','lib',{dx:-17.8,key:'L',open:false});room('g_rest','Bilik Rehat',0,-16,-5,RZ0,RZ1,'R','rest',{dx:-10.5});
room('g_hall','Dewan Belakang',0,-5,5,RZ0,RZ1,'R','hall');room('g_lab','Makmal Sains',0,5,16,RZ0,RZ1,'R','lab',{dx:10.5,key:'S',open:false});room('g_stor','Stor',0,16,28,RZ0,RZ1,'R','stor',{dx:22});
// aras 1
room('u_staff','Bilik Guru',1,-28,-17,FZ0,FZ1,'F','staff',{dx:-22.5,key:'A',open:false});room('u_r3','Bilik 3',1,-17,-6,FZ0,FZ1,'F','r3',{dx:-11.5,dial:true,open:false});
room('u_up','Ruang Atas',1,-6,6,FZ0,FZ1,'F','lobby');room('u_bd6','BD 6',1,6,17,FZ0,FZ1,'F','class',{dx:11.5});room('u_rek','Bilik Rekod',1,17,28,FZ0,FZ1,'F','rekod',{dx:22.5,riddle:true,open:false});
room('u_bd7','BD 7',1,-28,-16,RZ0,RZ1,'R','class',{dx:-17.8});room('u_bd8','BD 8',1,-16,-5,RZ0,RZ1,'R','class',{dx:-10.5});
room('u_hall','Dewan Atas',1,-5,5,RZ0,RZ1,'R','hall');room('u_bd9','BD 9',1,5,16,RZ0,RZ1,'R','class',{dx:10.5});room('u_bd10','BD 10',1,16,28,RZ0,RZ1,'R','sealed',{dx:22,sealed:true,open:false});

// lantai & siling (dengan lubang tangga)
{const pieces=[[-28,28,SZ1,-16.4],[SX1,28,SZ0,SZ1],[-28,SX0,SZ0,SZ1],[-28,28,-40,SZ0]];
 pieces.forEach(([x0,x1,z0,z1])=>{const mf=floorMat(x1-x0,z1-z0);
   flat((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,mf,.02);                       // lantai aras 0
   flat((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,mf,4.01);                      // lantai aras 1
   flat((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,CEILM,3.69,false);});          // siling aras 0
 flat(0,-28.2,56,23.6,CEILM,7.99,false);}                              // siling aras 1
// dinding
function wallLineX(x0,x1,z,lv,gaps){
  const y0=lv*4,y1=lv?8:3.7;let cur=x0;
  gaps.slice().sort((a,b)=>a-b).forEach(cx=>{if(cx-.55-cur>.01)wallBox(cur,cx-.55,y0,y1,z-WTH/2,z+WTH/2,lv);wallBox(cx-.55,cx+.55,y0+2.22,y1,z-WTH/2,z+WTH/2,lv,false);cur=cx+.55;});
  if(x1-cur>.01)wallBox(cur,x1,y0,y1,z-WTH/2,z+WTH/2,lv);
}
function wallLineZ(x,z0,z1,lv){const y0=lv*4,y1=lv?8:3.7;wallBox(x-WTH/2,x+WTH/2,y0,y1,z0,z1,lv);}
[0,1].forEach(lv=>{
  const fd=Object.values(rooms).filter(r=>r.lv===lv&&r.side==='F'&&r.dx!==undefined).map(r=>r.dx);
  const rd=Object.values(rooms).filter(r=>r.lv===lv&&r.side==='R'&&r.dx!==undefined).map(r=>r.dx);
  wallLineX(-28,-6,LA,lv,fd.filter(x=>x<0));wallLineX(6,28,LA,lv,fd.filter(x=>x>0));
  wallLineX(-28,-5,LB,lv,rd.filter(x=>x<0));wallLineX(5,28,LB,lv,rd.filter(x=>x>0));
  [-17,-6,6,17].forEach(x=>wallLineZ(x,FZ0,FZ1,lv));[-16,-5,5,16].forEach(x=>wallLineZ(x,RZ0,RZ1,lv));
  // tiang menjorok ke koridor tengah (kesan lorong lebih sempit) — dipilih supaya tak
  // bertindih dengan bingkai pintu (±22.5,±11.5) atau ruang terbuka lobi/dewan (-6..6)
  const y0=lv*4,y1=lv?8:3.7;
  [-25,-17,17,25].forEach((x,i)=>{
    if(i%2===0)wallBox(x-.3,x+.3,y0,y1,-24.45,-23.55,lv);
    else wallBox(x-.3,x+.3,y0,y1,-28.25,-27.35,lv);
  });
});
// tangga
{const stairM=P(0x4a3826,{shininess:8}),railM=P(0x2a1c12);
 for(let i=0;i<16;i++)box(SX0+i*.5,SX0+(i+1)*.5,0,(i+1)*.25,SZ0,SZ1,stairM,null,false,true);
 box(-24,SX1,0,1.2,SZ1-.08,SZ1,railM,null,false);addCol(-24,SX1,SZ1-.1,SZ1+.1,0);
 box(SX0,SX1,4,5,SZ1-.06,SZ1,railM,null,false);addCol(SX0,SX1,SZ1-.12,SZ1+.12,1);
 box(SX1-.1,SX1+.1,0,3.7,SZ0,SZ1,P(0x55584a),null,false);addCol(SX1-.1,SX1+.1,SZ0,SZ1,0);
 box(SX0-.1,SX0+.1,4,5,SZ0,SZ1,railM,null,false);addCol(SX0-.12,SX0+.1,SZ0,SZ1,1);}
// pintu
const doors=[],doorMat=P(0xffffff,{map:TX(doorC),shininess:6}),frameM=P(0x2a1c12,{shininess:10}),metalM=P(0xb8b090,{shininess:60});
function makeDoor(o){
  const y0=o.lv*4,th=o.thick||WTH;
  box(o.cx-.55,o.cx-.49,y0,y0+2.2,o.z-th/2-.03,o.z+th/2+.03,frameM,null,false);
  box(o.cx+.49,o.cx+.55,y0,y0+2.2,o.z-th/2-.03,o.z+th/2+.03,frameM,null,false);
  box(o.cx-.55,o.cx+.55,y0+2.14,y0+2.22,o.z-th/2-.03,o.z+th/2+.03,frameM,null,false);
  const g=new THREE.Group();g.position.set(o.cx-.49,y0,o.z);
  const leafM=new THREE.Mesh(new THREE.BoxGeometry(.98,2.12,.06),doorMat);leafM.position.set(.49,1.06,0);leafM.castShadow=true;leafM.receiveShadow=true;g.add(leafM);
  [-.05,.05].forEach(z=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.04,.05,.1),metalM);h.position.set(.85,1.0,z*1.2);g.add(h);});
  scene.add(g);
  const d=Object.assign({g,leafM,col:addCol(o.cx-.5,o.cx+.5,o.z-.12,o.z+.12,o.lv),open:false,a:0,ta:0,locked:!!o.key||o.type==='dial'||o.type==='riddle'||o.type==='sealed',cx:o.cx,z:o.z},o);
  d.ta=-o.dir*1.95;doors.push(d);return d;
}
Object.values(rooms).forEach(r=>{if(r.dx===undefined)return;
  r.door=makeDoor({id:'d_'+r.id,cx:r.dx,z:r.side==='F'?LA:LB,lv:r.lv,dir:r.side==='F'?1:-1,key:r.key,type:r.sealed?'sealed':r.dial?'dial':r.riddle?'riddle':'door',room:r.id});});
const exitDoor=makeDoor({id:'exit',cx:0,z:-40.2,lv:0,dir:1,key:'B',type:'exit',thick:.4,room:'exit'});
// pintu hanya sebagai lorong terbuka: tiada

/* ================= PERABOT ================= */
const WD=0x93714a,WD2=0x6e5134,IR=0x45403a,RS=0x6a4128;
const DESKG=mgeo([[.9,.05,.55,0,.755,0,WD],[.9,.035,.06,0,.797,.245,WD2],[.3,.004,.09,-.16,.782,-.05,0x3a2c1c],[.82,.03,.42,0,.56,.02,WD2],[.035,.18,.44,-.41,.65,.02,WD2],[.035,.18,.44,.41,.65,.02,WD2],[.82,.18,.025,0,.65,.235,WD2],
  [.045,.73,.045,-.4,.365,-.23,IR],[.045,.73,.045,.4,.365,-.23,RS],[.045,.73,.045,-.4,.365,.23,RS],[.045,.73,.045,.4,.365,.23,IR],[.82,.035,.035,0,.16,.23,IR],[.035,.035,.48,-.4,.16,0,IR],[.035,.035,.48,.4,.16,0,RS]]);
const CHAIRG=mgeo([[.44,.045,.21,0,.46,.11,WD],[.44,.045,.2,0,.46,-.105,WD2],[.44,.09,.028,0,.83,-.215,WD],[.44,.07,.028,0,.68,-.215,WD2],[.04,.9,.04,-.2,.45,-.215,IR],[.04,.9,.04,.2,.45,-.215,RS],
  [.038,.46,.038,-.19,.23,.19,RS],[.038,.46,.038,.19,.23,.19,IR],[.028,.028,.4,-.19,.14,0,IR],[.028,.028,.4,.19,.14,0,IR]]);
const LOCKG=mgeo([[.5,1.9,.45,0,.95,0,0x4b6270],[.3,.03,.02,0,1.62,.235,0x0e1316],[.3,.03,.02,0,1.56,.235,0x0e1316],[.3,.03,.02,0,1.50,.235,0x0e1316],[.04,.14,.03,.15,.95,.235,0xc9c3a8]]);
const SHELFG=(()=>{const p=[[.05,2.1,.4,-.8,1.05,0,0x4a3322],[.05,2.1,.4,.8,1.05,0,0x4a3322],[1.65,2.1,.03,0,1.05,-.18,0x3a281a]];
  for(let i=0;i<6;i++){p.push([1.6,.04,.4,0,.1+i*.38,0,0x4a3322]);for(let k=0;k<9;k++){if(Math.random()<.2)continue;const h=rnd(.18,.3),c=[0x5a2a22,0x2a3a5a,0x3a4a2a,0x6a5a2a,0x4a2a4a][Math.floor(Math.random()*5)];p.push([.12,h,.26,-.7+k*.17,.12+i*.38+h/2,.02,c]);}}
  return mgeo(p);})();
const DESKS=[],CHAIRS=[],LOCKERS=[],SHELVES=[];
const OPEN_SPOTS=[];
function addDesk(x,z,rot,lv,rid,sx,sz,noChair,spot){
  sx=sx||1;sz=sz||1;DESKS.push({x,z,rot,lv,sx,sz});
  addCol(x-.5*sx-.02,x+.5*sx+.02,z-.34*sz,z+.34*sz,lv);
  if(!noChair){const cz=z+(rot?.62:-.62);CHAIRS.push({x,z:cz,rot,lv});addCol(x-.24,x+.24,cz-.24,cz+.24,lv);}
  if(spot&&rooms[rid]&&rooms[rid].open)OPEN_SPOTS.push({x,y:lv*4+.8,z,lv,rid});
}
function fbox(x,z,w,h,d,color,lv,spot,rid){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),P(color,{shininess:8}));m.position.set(x,lv*4+h/2,z);m.castShadow=true;S(m);scene.add(m);
  addCol(x-w/2,x+w/2,z-d/2,z+d/2,lv);if(spot&&rooms[rid]&&rooms[rid].open)OPEN_SPOTS.push({x,y:lv*4+h+.02,z,lv,rid});return m;
}
function boardAt(r){const y=r.lv*4+1.75,front=r.side==='F';const z=front?FZ1-.04:RZ0+.04,ry=front?Math.PI:0;
  box(r.cx-2.2,r.cx+2.2,y-.7,y+.7,front?FZ1-.06:RZ0,front?FZ1:RZ0+.06,P(0x3a2a1c),null,false);
  const b=decal(r.cx,y,front?FZ1-.07:RZ0+.07,4,1.3,P(0xffffff,{map:TX(boardC),side:THREE.DoubleSide,shininess:3}),ry);b.position.z=front?FZ1-.07:RZ0+.07;b.updateMatrix();
  box(r.cx-2.2,r.cx+2.2,y-.76,y-.7,front?FZ1-.2:RZ0,front?FZ1:RZ0+.2,P(0x3a2a1c),null,false);}
function classLayout(r,density){
  boardAt(r);const front=r.side==='F',rot=front?0:Math.PI;
  const rows=front?[-19.3,-20.8,-22.3]:[-37,-35.5,-34,-32.5],dxs=[-3.3,-1.5,1.5,3.3];
  rows.forEach(z=>dxs.forEach(dx=>{if(Math.random()>density)return;addDesk(r.cx+dx,z,rot,r.lv,r.id,1,1,false,true);}));
  addDesk(r.cx+(front?3.4:-3.4),front?-17.6:-38.6,rot,r.lv,r.id,1.7,1.2,true,false);
  if(Math.random()<.7)decal(r.cx-4.2,r.lv*4+1.6,front?FZ1-.06:RZ0+.06,.7,1,P(0xffffff,{map:TX(posterC),side:THREE.DoubleSide}),front?Math.PI:0);
}
function furnish(r){
  const T_=r.type;
  if(T_==='class')classLayout(r,r.lv?.7:.9);
  else if(T_==='rekod'){classLayout(r,.5);for(let i=0;i<3;i++){SHELVES.push({x:r.x1-1.2,z:-18.6-i*1.6,rot:-Math.PI/2,lv:r.lv});addCol(r.x1-1.5,r.x1-.9,-19.4-i*1.6,-17.8-i*1.6,r.lv);}}
  else if(T_==='lib'){
    for(let i=0;i<5;i++){SHELVES.push({x:r.x0+1.2+i*2.3,z:RZ0+.4,rot:0,lv:0});addCol(r.x0+.4+i*2.3,r.x0+2+i*2.3,RZ0,RZ0+.6,0);}
    for(let i=0;i<4;i++){SHELVES.push({x:r.x0+2.4+i*2.6,z:-34.5,rot:Math.PI,lv:0});SHELVES.push({x:r.x0+2.4+i*2.6,z:-34.9,rot:0,lv:0});addCol(r.x0+1.6+i*2.6,r.x0+3.2+i*2.6,-35.1,-34.3,0);}
    addDesk(r.cx-2,-31,0,0,r.id,2.2,1.4,false,false);addDesk(r.cx+2.5,-31,0,0,r.id,2.2,1.4,false,false);
  }
  else if(T_==='lab'){boardAt(r);for(let i=0;i<3;i++)for(let k=0;k<2;k++)addDesk(r.cx-3+k*6,-31.5-i*2.6,0,0,r.id,2.6,1.7,true,false);
    fbox(r.x1-1,-33,.6,.9,3,0xbbbbbb,0,false);}
  else if(T_==='rest'){fbox(r.cx-3,-33,3.2,.45,1,0x6a3a2a,0,true,r.id);fbox(r.cx+3,-33,3.2,.45,1,0x6a3a2a,0,true,r.id);fbox(r.cx,-36,1.2,.75,1.2,0x7a6a4a,0,true,r.id);
    decal(r.x0+.07,1.7,-33,2.2,1.4,P(0xffffff,{map:TX(scribC),transparent:true,depthWrite:false,side:THREE.DoubleSide}),Math.PI/2);}
  else if(T_==='stor'){for(let i=0;i<5;i++)fbox(r.x0+1.6+rnd(0,r.x1-r.x0-3.2),rnd(-39,-30),rnd(.8,1.3),rnd(.7,1.4),rnd(.8,1.3),0x6a5232,0,true,r.id);}
  else if(T_==='staff'){
    for(let i=0;i<3;i++)addDesk(r.x0+3.5+i*3.4,-19,0,1,r.id,1.7,1.2,false,false);
    fbox(-25,-22.9,1.6,1.9,.45,0x5a5f66,1,false);                      // almari kunci
    for(let i=0;i<2;i++){SHELVES.push({x:r.x0+1.1,z:-18.5-i*1.7,rot:Math.PI/2,lv:1});addCol(r.x0+.5,r.x0+1.4,-19.3-i*1.7,-17.7-i*1.7,1);}
  }
  else if(T_==='r3'){
    const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.07,.5),P(0x3a2c20));m.position.set(r.cx,4.05,-20);S(m);scene.add(m);
    CHAIRS.push({x:r.cx,z:-20,rot:Math.PI,lv:1});
    [[r.x0+.07,Math.PI/2],[r.x1-.07,-Math.PI/2]].forEach(([x,ry])=>decal(x,5.6,-20,5,2.4,P(0xffffff,{map:TX(scribC),transparent:true,depthWrite:false,side:THREE.DoubleSide}),ry));
    decal(r.cx,5.6,FZ1-.05,5,2.4,P(0xffffff,{map:TX(scribC),transparent:true,depthWrite:false,side:THREE.DoubleSide}),Math.PI);
  }
}
Object.values(rooms).forEach(furnish);

/* ---- DEKORASI: papan nama usang (sebahagian hampir tercabut & jatuh), rak buku
   tambahan, dan meja rosak di bilik khas. Tiada perubahan pada logik kunci. ---- */
function signTex(text){
  return cv(256,64,(g,w,h)=>{
    g.fillStyle='#6d5a3c';g.fillRect(0,0,w,h);
    for(let i=0;i<40;i++){g.fillStyle=`rgba(40,30,18,${rnd(.05,.25)})`;g.fillRect(rnd(0,w),rnd(0,h),rnd(4,30),rnd(2,8));}
    g.strokeStyle='rgba(20,14,8,.6)';g.lineWidth=2;g.beginPath();g.moveTo(rnd(0,w),rnd(0,h));g.lineTo(rnd(0,w),rnd(0,h));g.stroke();
    g.fillStyle='#e8dcb0';g.font='bold 28px Georgia,serif';g.textAlign='center';g.textBaseline='middle';
    g.globalAlpha=.85;g.fillText(text,w/2,h/2+2);g.globalAlpha=1;
    nz(g,w,h,250,.35);
  });
}
const looseSigns=[];
const SIGN_OBJS=[];
Object.values(rooms).forEach(r=>{
  if(r.dx===undefined||r.sealed)return;           // bilik dikunci dari dalam: tiada papan nama
  const front=r.side==='F';
  const z=front?LA-.17:LB+.17,y=r.lv*4+2.85;            // sisi KORIDOR (luar bilik)
  const g=new THREE.Group();g.position.set(r.dx===-17.8?-18:r.dx,y,z);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.4),P(0xffffff,{map:TX(signTex(r.name)),side:THREE.DoubleSide,shininess:2}));
  m.position.set(0,-.21,0);g.add(m);
  [-.55,.55].forEach(ox=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.2,4),DARK);c.position.set(ox,.1,0);g.add(c);});
  if(front)g.rotation.y=Math.PI;
  scene.add(g);
  SIGN_OBJS.push({g,lv:r.lv,y0:y,state:0,t:0,loose:false});
});
// pilih satu papan nama yang "hampir tercabut" bagi setiap tingkat
[0,1].forEach(lv=>{
  const c=SIGN_OBJS.filter(s=>s.lv===lv);
  if(c.length){const pick=c[Math.floor(Math.random()*c.length)];pick.loose=true;looseSigns.push(pick);}
});
/* ---- mangga: bilangannya = bilangan kunci/kod yang diperlukan; jatuh bila dibuka ---- */
const padlocks=[];
{const body=P(0x8a5a28,{shininess:50,specular:0x665544,emissive:0x4a2a0a}),steel=P(0xa8a8a0,{shininess:80,specular:0x999999,emissive:0x333330});
 doors.forEach(d=>{if(!(d.key||d.type==='dial'||d.type==='riddle'))return;
  const n=d.type==='exit'?5:1,side=d.type==='exit'?d.dir:-d.dir;   // sisi tempat pemain berdiri
  for(let i=0;i<n;i++){const g=new THREE.Group();
    g.add(new THREE.Mesh(new THREE.BoxGeometry(.17,.14,.07),body));
    const sh=new THREE.Mesh(new THREE.TorusGeometry(.06,.017,6,12,Math.PI),steel);sh.position.y=.07;g.add(sh);
    const hole=new THREE.Mesh(new THREE.BoxGeometry(.025,.05,.075),DARK);g.add(hole);
    const x=d.cx+(n>1?(i%2?.22:-.05):.26),y=d.lv*4+(n>1?.5+i*.3:1.22),z=d.z+side*.13;
    g.position.set(x,y,z);g.traverse(o=>{if(o.isMesh)o.castShadow=true;});scene.add(g);
    padlocks.push({d,i,g,x,y,z,side,state:0,t:0,vy:0,hits:0});}
 });}
let exitDrop=0;
function resetLocks(){exitDrop=0;padlocks.forEach(l=>{l.state=0;l.t=0;l.vy=0;l.hits=0;l.g.position.set(l.x,l.y,l.z);l.g.rotation.set(0,0,0);});}
function updateLocks(dt){
  for(const l of padlocks){
    if(l.state===0){if(!l.d.locked||(l.d.type==='exit'&&l.i<exitDrop)){l.state=1;l.t=-(l.d.type==='exit'?l.i*.28:0);SFX.unlock();}continue;}
    if(l.state!==1)continue;
    l.t+=dt;if(l.t<0)continue;
    l.vy-=9.8*dt;l.g.position.y+=l.vy*dt;l.g.position.z+=l.side*dt*.28;l.g.rotation.z+=dt*5;l.g.rotation.x+=l.side*dt*3;
    const floor=l.d.lv*4+.09;
    if(l.g.position.y<=floor){l.g.position.y=floor;const at={x:l.g.position.x,y:floor,z:l.g.position.z,lv:l.d.lv};
      if(l.hits===0){l.hits=1;l.vy=1.5;SFX.clang();SFX.thud(at);noise(.4,1.8,'highpass',2600);glitch=Math.max(glitch,.35);G.nextWarn=Math.max(6,G.nextWarn-4);}
      else{l.state=2;l.g.rotation.set(Math.PI/2,0,l.g.rotation.z);l.g.position.y=l.d.lv*4+.06;noise(.15,.9,'highpass',3200);}}
  }
}
function updateLooseSigns(dt){
  for(const s of looseSigns){
    if(s.state===0){
      const near=Math.hypot(s.g.position.x-player.x,s.g.position.z-player.z)<7&&Math.abs(s.lv*4-player.y)<2;
      if(near&&Math.random()<dt*.06){s.state=1;s.t=0;}
    }else if(s.state===1){
      s.t+=dt;const k=Math.min(1,s.t/.7),e=k*k;
      s.g.rotation.x=-Math.PI/2*e;                       // jatuh ke arah koridor
      s.g.position.y=s.y0+((s.lv*4+.04)-s.y0)*e;
      if(k>=1){s.state=2;SFX.thud();SFX.clang();glitch=.8;surge(s.g.position.x,s.g.position.z,8,.6);}
    }
  }
}
// rak buku tambahan & meja rosak di bilik khas (bukan bilik darjah)
function brokenTable(x,z,lv){
  const g=new THREE.Group();g.position.set(x,lv*4,z);
  const top=new THREE.Mesh(new THREE.BoxGeometry(1.0,.08,.6),P(0x6b5133,{shininess:6}));
  top.position.set(0,.72,0);top.rotation.z=.22;top.rotation.x=.08;top.castShadow=true;g.add(top);
  [[-.42,-.22],[.42,-.22],[.42,.22]].forEach(([ox,oz])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.72,.06),P(0x2f2216));l.position.set(ox,.36,oz);l.castShadow=true;g.add(l);});
  scene.add(g);addCol(x-.52,x+.52,z-.32,z+.32,lv);
}
const SPECIAL=['lib','lab','staff','stor','rekod','r3','rest'];
Object.values(rooms).forEach(r=>{
  if(!SPECIAL.includes(r.type))return;
  const front=r.side==='F';
  const sx=front?r.x0+1.2:r.x1-1.2,sz=front?-17.2:-39.2;
  SHELVES.push({x:sx,z:sz,rot:0,lv:r.lv});addCol(sx-.85,sx+.85,sz-.25,sz+.25,r.lv);
  brokenTable(front?r.x1-1.3:r.x0+1.3,front?-18.9:-31.5,r.lv);
});
// loker (tempat sembunyi), koridor kedua-dua aras
const LOCK_ITEMS=[];
[0,1].forEach(lv=>[-12.52,-12,-11.48,11.48,12,12.52].forEach(x=>{LOCKERS.push({x,z:-28.025,rot:0,lv});addCol(x-.25,x+.25,-28.25,-27.8,lv);LOCK_ITEMS.push({x,z:-28.025,lv});}));
// buat InstancedMesh untuk perabot
function makeInst(geo,list,mat,fn){const im=new THREE.InstancedMesh(geo,mat,Math.max(1,list.length));im.castShadow=true;im.receiveShadow=true;
  list.forEach((o,i)=>{fn(o);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);im.setColorAt(i,new THREE.Color().setHSL(.08,rnd(0,.18),rnd(.62,.98)));});im.count=list.length;scene.add(im);return im;}
makeInst(DESKG,DESKS,VC(),o=>{dummy.position.set(o.x,o.lv*4,o.z);dummy.rotation.set(0,o.rot+rnd(-.05,.05),0);dummy.scale.set(o.sx,1,o.sz);});
makeInst(CHAIRG,CHAIRS,VC(),o=>{const down=Math.random()<.12;dummy.position.set(o.x,o.lv*4+(down?.235:0),o.z);dummy.rotation.set(down?-Math.PI/2:0,o.rot+rnd(-.45,.45),0,'YXZ');dummy.scale.set(1,1,1);});
makeInst(LOCKG,LOCKERS,VC(),o=>{dummy.position.set(o.x,o.lv*4,o.z);dummy.rotation.set(0,o.rot,0);dummy.scale.set(1,1,1);});
makeInst(SHELFG,SHELVES,VC(),o=>{dummy.position.set(o.x,o.lv*4,o.z);dummy.rotation.set(0,o.rot,0);dummy.scale.set(1,1,1);});
dummy.scale.set(1,1,1);dummy.rotation.set(0,0,0,'XYZ');
// kertas bertaburan
{const pm=new THREE.InstancedMesh(new THREE.PlaneGeometry(.3,.4),P(0xbab49a,{side:THREE.DoubleSide,shininess:1}),160);
 for(let i=0;i<160;i++){const lv=Math.random()<.5?0:1;dummy.position.set(rnd(-27,27),lv*4+.05,rnd(-39,-17));dummy.rotation.set(-Math.PI/2,0,rnd(0,6.28));dummy.updateMatrix();pm.setMatrixAt(i,dummy.matrix);}scene.add(pm);dummy.rotation.set(0,0,0);}
/* ================= KEUSANGAN: tiada collider, jadi tak menyekat laluan ================= */
function scatter(geo,mat,list){const im=new THREE.InstancedMesh(geo,mat,list.length);
  list.forEach(([x,y,z,rx,ry,rz,sx,sy,sz],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz,'YXZ');dummy.scale.set(sx,sy,sz);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);});
  im.receiveShadow=true;scene.add(im);dummy.scale.set(1,1,1);dummy.rotation.set(0,0,0,'XYZ');return im;}
const PL=new THREE.PlaneGeometry(1,1),TR=o=>DECAL(Object.assign({alphaTest:.04},o));
{const webs=[],stains=[],beams=[],panels=[];
 Object.values(rooms).forEach(r=>{const top=r.lv?8:3.7;
   [[r.x0+.45,r.z0+.45,Math.PI/4],[r.x1-.45,r.z0+.45,-Math.PI/4],[r.x0+.45,r.z1-.45,-Math.PI/4],[r.x1-.45,r.z1-.45,Math.PI/4]].forEach(([x,z,a])=>{if(Math.random()<.75){const s=rnd(.8,1.35);webs.push([x,top-s*.46,z,0,a,rnd(-.3,.3),s,s,1]);}});
   for(let i=0;i<6;i++){const s=rnd(.7,2.2);stains.push([rnd(r.x0+1,r.x1-1),r.lv*4+.035+Math.random()*.004,rnd(r.z0+1,r.z1-1),-Math.PI/2,rnd(0,6),0,s,s,1]);}
   if(Math.random()<.55)beams.push([r.x0+.55,r.lv*4+1.15,rnd(r.z0+.8,r.z1-.8),rnd(-.25,.25),0,.38,.12,2.5,.1]);
   if(Math.random()<.6)panels.push([rnd(r.x0+2,r.x1-2),top-.22,rnd(r.z0+1.5,r.z1-1.5),Math.PI/2+rnd(.25,.55),rnd(0,6),0,.95,.7,1]);
 });
 for(const lv of [0,1])for(let x=-26;x<=26;x+=6.5)for(const z of [-23.8,-28])if(Math.random()<.6){const s=rnd(.7,1.1),y=(lv?8:3.7)-s*.45;webs.push([x+rnd(-1,1),y,z,0,Math.PI/2+rnd(-.4,.4),0,s,s,1]);}
 Object.values(rooms).forEach(r=>{const top=r.lv?8:3.7;
   for(let i=0;i<9;i++){const side=i%4,sz=rnd(.45,1.2),x=side<2?rnd(r.x0+.6,r.x1-.6):(side===2?r.x0+.22:r.x1-.22),z=side<2?(side===0?r.z0+.22:r.z1-.22):rnd(r.z0+.6,r.z1-.6);
     webs.push([x,top-sz*(i%3===0?rnd(.5,1.6):.46),z,0,side<2?0:Math.PI/2,rnd(-.7,.7),sz,sz,1]);}
   for(let i=0;i<3;i++){const sz=rnd(.3,.6);webs.push([rnd(r.x0+.6,r.x1-.6),r.lv*4+sz*.4,(Math.random()<.5?r.z0+.25:r.z1-.25),0,0,rnd(-.3,.3),sz,sz,1]);}});
 for(const lv of [0,1])for(let x=-27;x<=27;x+=2.6)for(const z of [-23.75,-28.05])if(Math.random()<.75){const sz=rnd(.45,1.15);webs.push([x+rnd(-.8,.8),(lv?8:3.7)-sz*rnd(.42,.9),z,0,rnd(-.25,.25),rnd(-.5,.5),sz,sz,1]);}
 scatter(PL,TR({map:TX(webC),emissive:0x2a2a26}),webs);
 scatter(PL,TR({map:TX(stainC)}),stains);
 scatter(new THREE.BoxGeometry(1,1,1),P(0x4a3424,{map:TX(woodC)}),beams);
 scatter(PL,P(0x8a887c,{map:TX(ceilC),side:THREE.DoubleSide}),panels);
 const rub=[];for(let i=0;i<520;i++){const lv=Math.random()<.5?0:1,wall=Math.random()<.6,x=rnd(-27,27),z=wall?[-16.7,-23.1,-23.8,-28,-28.8,-39.6][Math.random()*6|0]+rnd(-.2,.2):rnd(-39,-17),s=rnd(.02,wall?.13:.06);
   if(x>SX0-.3&&x<SX1+.3&&z>SZ0&&z<SZ1)continue;rub.push([x,lv*4+s*.5,z,rnd(0,6),rnd(0,6),rnd(0,6),s*rnd(1,2),s*.7,s]);}
 scatter(new THREE.DodecahedronGeometry(1,0),P(0x77705e,{flatShading:true}),rub);
}
// luar: menjalar, retak, plaster tertanggal, atap berlubang, papan tergantung
{const ivy=[],cr=[],pat=[];const FZ=-15.93;
 [-27,-22.6,-16.8,-11.6,-7.9,11.6,17,23,27.2].forEach(x=>{const h=rnd(3,7.6);ivy.push([x,h/2,FZ+Math.random()*.01,0,0,0,rnd(1.8,3.2),h,1]);});
 [-6,6].forEach(x=>ivy.push([x,3,-14.14,0,0,0,1.8,6,1]));
 for(let i=0;i<8;i++){const sd=i%2?1:-1;ivy.push([sd*28.46,rnd(1.6,3),rnd(-38,-18),0,sd*Math.PI/2,0,rnd(2,4),rnd(3,6),1]);}
 for(let i=0;i<16;i++)cr.push([rnd(-27,27),rnd(2,6.4),-15.94,0,0,rnd(-.6,.6),rnd(.8,1.8),rnd(1.8,3.6),1]);
 for(let i=0;i<14;i++){const x=(Math.random()<.5?-1:1)*rnd(8,27),s=rnd(.8,2);pat.push([x,rnd(.8,7),-15.945,0,0,rnd(0,6),s,s*rnd(.6,1),1]);}
 scatter(PL,TR({map:TX(ivyC)}),ivy);scatter(PL,TR({map:TX(crackC)}),cr);scatter(PL,TR({map:TX(patchC)}),pat);
 const ang=Math.atan2(5,12.6),hole=new THREE.MeshBasicMaterial({color:0x040303}),raft=null;
 [[-19,.3,2.6],[-9,.62,1.8],[13,.4,3.2],[23,.66,1.6]].forEach(([x,t,w])=>{const y=8+5*t+.06,z=-15.6-12.6*t;
   const h=new THREE.Mesh(new THREE.CircleGeometry(w*.6,7),hole);h.position.set(x,y,z);h.rotation.x=-Math.PI/2+ang;h.scale.y=.75;scene.add(h);
});
 const board=P(0x6a5136,{map:TX(woodC)});
 [[-25,6,.5],[-14,2,-.35],[9,6,-.6],[25,2,.3],[-20,2,.12],[14,2,-.15]].forEach(([x,y,a])=>{[0,1].forEach(k=>{const b=new THREE.Mesh(new THREE.BoxGeometry(2.2,.2,.06),board);b.position.set(x,y+(k?-.45:.35),-15.88);b.rotation.z=a*(k?-.6:1);scene.add(b);});});
 const gut=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,11,6),P(0x3a2a22));gut.position.set(-19,7.3,-15.65);gut.rotation.z=Math.PI/2+.11;scene.add(gut);
 const plq=cv(256,64,(g)=>{g.fillStyle='#8d8874';g.fillRect(0,0,256,64);g.fillStyle='#2e2a20';g.textAlign='center';g.font='bold 14px Georgia,serif';g.fillText('BIRD KNOWLEDGE SCHOOL',128,17);g.font='bold 30px Georgia,serif';g.fillText('EST. 1889',128,51);nz(g,256,64,400,.5);crack(g,60,0,9,'#1a160f',2);});
 decal(0,4.6,-14.16,2.6,.65,P(0xffffff,{map:TX(plq)}),0);
 const weeds=[];for(let i=0;i<900;i++){const x=rnd(-28,28);if(Math.abs(x)<2.8)continue;const s=rnd(.25,.65);weeds.push([x,.2*s,rnd(-15.9,-13.4),rnd(-.4,.4),rnd(0,6),rnd(-.4,.4),s,s*rnd(.8,1.8),s]);}
 scatter(new THREE.ConeGeometry(.1,.8,3),P(0x2c3320),weeds);
 const bricks=[];for(let i=0;i<240;i++){const x=rnd(-28,28);if(Math.abs(x)<2.8)continue;bricks.push([x,rnd(.04,.12),rnd(-15.6,-14),rnd(-.3,.3),rnd(0,6),rnd(-.3,.3),rnd(.15,.34),.1,.14]);}
 scatter(new THREE.BoxGeometry(1,1,1),P(0x6a4034),bricks);
}
// benang labah-labah tergantung, berayun perlahan
const STRN=240,strands=[],strM=new THREE.InstancedMesh(new THREE.PlaneGeometry(.006,1),new THREE.MeshBasicMaterial({color:0x8d8d86,transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false}),STRN);
{const rl=Object.values(rooms);for(let i=0;i<STRN;i++){const lv=i%2,cor=Math.random()<.4,r=rl[Math.floor(Math.random()*rl.length)];
  const x=cor?rnd(-27,27):rnd(r.x0+.5,r.x1-.5),z=cor?rnd(-27.9,-23.9):rnd(r.z0+.5,r.z1-.5),y=(cor?(lv?8:3.7):(r.lv?8:3.7)),len=rnd(.25,1.0);
  strands.push({x,y,z,len,ph:rnd(0,6.3),ry:rnd(0,3.1)});}}
strM.frustumCulled=false;scene.add(strM);
function updateStrands(t){for(let i=0;i<strands.length;i++){const s_=strands[i],a=Math.sin(t*.8+s_.ph)*.11+Math.sin(t*2.3+s_.ph*2)*.025;
  dummy.position.set(s_.x+Math.sin(a)*s_.len*.5,s_.y-Math.cos(a)*s_.len*.5,s_.z);dummy.rotation.set(0,s_.ry,a,'YXZ');dummy.scale.set(1,s_.len,1);dummy.updateMatrix();strM.setMatrixAt(i,dummy.matrix);}
  strM.instanceMatrix.needsUpdate=true;dummy.scale.set(1,1,1);dummy.rotation.set(0,0,0,'XYZ');}

// habuk terapung (nampak dalam pancaran lampu suluh)
const DUSTN=260,dustG=new THREE.BufferGeometry(),dustP=new Float32Array(DUSTN*3);
for(let i=0;i<DUSTN*3;i+=3){dustP[i]=rnd(-5,5);dustP[i+1]=rnd(-1.4,1.6);dustP[i+2]=rnd(-5,5);}
dustG.setAttribute('position',new THREE.BufferAttribute(dustP,3));
const dust=new THREE.Points(dustG,new THREE.PointsMaterial({color:0xc8bfa8,size:.018,transparent:true,opacity:.55,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);

// ---------- adegan menu utama ----------
const mistT=new THREE.CanvasTexture(cv(64,64,(g)=>{const gr=g.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);}));
const mists=[];for(let i=0;i<22;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:mistT,color:0x7886a0,transparent:true,opacity:.13,depthWrite:false}));m.position.set(rnd(-30,30),rnd(.3,1.1),rnd(-13,5));m.scale.set(rnd(7,13),rnd(1.6,2.8),1);m.userData.v=rnd(.15,.6);scene.add(m);mists.push(m);}
const watcherT=new THREE.CanvasTexture(cv(64,96,(g)=>{g.fillStyle='#000';g.beginPath();g.arc(32,30,12,0,7);g.fill();g.beginPath();g.moveTo(14,96);g.quadraticCurveTo(18,44,32,42);g.quadraticCurveTo(46,44,50,96);g.fill();g.fillStyle='#fff';g.fillRect(26,28,4,3);g.fillRect(35,28,4,3);}));
const watcher=new THREE.Mesh(new THREE.PlaneGeometry(1.3,2),new THREE.MeshBasicMaterial({map:watcherT,transparent:true,depthWrite:false}));watcher.position.set(-9,5.9,-15.9);watcher.visible=false;scene.add(watcher);
let boltT=4,flashB=0;
function menuScene(dt,t){
  menuT+=dt;const k=(Math.sin(menuT*.07-1.5)+1)/2;
  cam.position.set(Math.sin(menuT*.05)*.5,1.65+Math.sin(menuT*.6)*.015,5.9-k*2.9);cam.rotation.set(.15,.19+Math.sin(menuT*.09)*.035,0);
  boltT-=dt;if(boltT<=0){boltT=rnd(6,13);flashB=.45;if(AC&&fxOn){noise(2.4,.9,'lowpass',260,60);tone(46,2,.7,'sine',30,.1);}}
  flashB=Math.max(0,flashB-dt);const f=fxOn&&flashB>0&&Math.sin(flashB*55)>-.2?flashB*3.2:0;
  hemi.intensity=1.05+f;moonL.intensity=1.45+f*1.6;amb.intensity=.3;scene.fog.far=85;flash.intensity=0;
  watcher.visible=(menuT%11)>7.6&&(menuT%11)<9.4&&!(Math.sin(menuT*31)>.85);
}
function updateDecay(dt,t){
  const menu=state==='menu'||state==='over';if(!menu)watcher.visible=false;
  mists.forEach(m=>{m.position.x+=m.userData.v*dt;if(m.position.x>32)m.position.x=-32;});
  dust.position.copy(cam.position);dust.visible=false;mists.forEach(m=>m.visible=false);
  for(let i=0;i<DUSTN*3;i+=3){dustP[i+1]-=dt*.05;dustP[i]+=Math.sin(t+i)*dt*.03;if(dustP[i+1]<-1.4)dustP[i+1]=1.6;}
  dustG.attributes.position.needsUpdate=true;
}

// lampu siling (tiub kalimantang)
function ceilLamp(x,z,lv,o){
  const fy=lv?7.93:3.63,l=addLamp(Object.assign({x,y:fy-.35,z,lv,col:0xd9dfc6,int:.48,dist:10,dead:Math.random()<(lv?.4:.22),flk:Math.random()<(lv?.65:.5)},o||{}));
  const m=new THREE.Mesh(new THREE.BoxGeometry(1.3,.05,.22),l.mat);m.position.set(x,fy,z);S(m);scene.add(m);
}
[0,1].forEach(lv=>{
  [-22,-11,0,11,22].forEach(x=>ceilLamp(x,-25,lv));
  Object.values(rooms).filter(r=>r.lv===lv&&r.type!=='hall'&&r.type!=='lobby'&&r.type!=='sealed').forEach(r=>{ceilLamp(r.cx-2.5,r.cz,lv,r.type==='r3'?{dead:false,flk:true}:null);ceilLamp(r.cx+2.5,r.cz,lv);});
  ceilLamp(0,-20,lv,{dead:false,flk:false});ceilLamp(0,-34,lv);
});

/* ================= BARANG (ITEM), PUZZLE ================= */
const glowTex=new THREE.CanvasTexture(glowC);
function glow(color,s){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.8}));sp.scale.set(s,s,1);return sp;}
function noteMesh(color){const g=new THREE.Group(),p=new THREE.Mesh(new THREE.PlaneGeometry(.2,.26),new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));
  p.rotation.x=-Math.PI/2;g.add(p);const gl=glow(color,.5);gl.material.opacity=.5;g.add(gl);return g;}
function keyMesh(color){const g=new THREE.Group(),m=P(color,{shininess:80,emissive:color,emissiveIntensity:.35});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.07,.02,6,10),m);ring.position.x=-.12;g.add(ring);
  const sh=new THREE.Mesh(new THREE.BoxGeometry(.22,.03,.03),m);g.add(sh);const t=new THREE.Mesh(new THREE.BoxGeometry(.03,.07,.03),m);t.position.set(.08,-.04,0);g.add(t);
  g.add(glow(color,.7));return g;}
const KEYC={A:0xff5a4a,L:0x4aa0ff,S:0x4aff8a,B:0xffd24a};
const ITEMS=[];
function addItem(o){o.active=true;o.range=o.range||2.2;ITEMS.push(o);return o;}
const have={A:false,L:false,S:false,B:false},digits=[null,null,null,null],frags=[null,null,null],docsRead=new Set();
let battery=100,stam=100,exhausted=false,sprint=false,cabOpen=false,room3Seen=false,exitOpened=false;
const RUN={code:[],syms:[],fragPos:{}};
let BACKCODE=[0,0,0,0];
const keyItems={},clueItems=[],batItems=[];
['A','L'].forEach(k=>{const m=keyMesh(KEYC[k]);m.visible=false;scene.add(m);
  keyItems[k]=addItem({type:'key',k,mesh:m,x:0,y:0,z:0,lv:0,label:()=>tr('pKey')+': '+tr('keys')[k],use(){if(!takeCarry(this))return;have[k]=true;showNote(tr('gotKey')(tr('keys')[k]),3);}});});
for(let i=0;i<4;i++){const g=noteMesh(0xa58f3c);g.visible=false;scene.add(g);
  clueItems.push(addItem({type:'clue',i,mesh:g,x:0,y:0,z:0,lv:0,label:()=>tr('pClue'),use(){incStat('note');digits[i]=RUN.code[i];this.active=false;g.visible=false;SFX.pick();showNote(tr('clue')(i+1,RUN.code[i]),6);}}));}
for(let i=0;i<3;i++){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.14,8),P(0x2aff5a,{emissive:0x2aff5a,emissiveIntensity:.5}));b.rotation.z=Math.PI/2;g.add(b);g.add(glow(0x40ff70,.7));g.visible=false;scene.add(g);
  batItems.push(addItem({type:'bat',mesh:g,x:0,y:0,z:0,lv:0,label:()=>tr('pBat'),use(){if(!takeCarry(this))return;incStat('bat');showNote(lang==='ms'?'Bateri dalam hotbar. Letak untuk guna (+60%).':'Battery in hotbar. Place to use (+60%).',2.5);}}));}
/* ---- nota merah (bersandi), nota coklat (perbualan murid koyak) ---- */
const NOTEC={red:0x8a2b24,yellow:0xa58f3c,brown:0x6a4a2c};
const redHave=[],boxNotes=[],brownRead=new Set(),smallClues=new Set(),redCipher=[],carryItems=[];
const BROWN={ms:["Seman: Kau nampak tak? Tuan Besar bawa orang asing lagi petang tadi.\nAli: Syhh! Jangan kuat. Mereka masuk bilik ▒▒▒▒ pintu yang ketiga.\nSeman: Aku dengar suara ▒▒▒▒▒ macam orang membaca ▒▒▒▒\nAli: Jangan bagitau ▒▒▒▒▒▒ nanti kita ▒▒",
 "Siti: Maryana main dengan patung batik dia lagi.\nDewi: Dia cakap patung tu ▒▒▒▒▒ panas bila ayah dia ▒▒▒▒\nSiti: Bohong ▒▒▒▒▒▒ mana ada patung ▒▒▒▒▒\nDewi: ▒▒▒▒ aku nampak sendiri, rambut hitam ▒▒▒▒▒ dalam kapas.",
 "Rahmat: Lepas loceng petang jangan lalu belakang sekolah.\nHamid: Kenapa?\nRahmat: ▒▒▒▒▒ ada asap ▒▒▒▒ Tuan Besar selalu bakar ▒▒▒▒▒ ikan ▒▒▒▒▒\nHamid: ▒▒▒▒▒▒▒ tapi bau dia lain ▒▒▒▒▒",
 "Murid A: Surat itu datang lagi. Tak ada nama pengirim ▒▒▒▒▒\nMurid B: Tuan Besar ambil sendiri di kotak pos, tak bagi orang lain ▒▒▒▒\nMurid A: Dia nampak takut ▒▒▒▒▒▒ 'pulangkan' ▒▒▒▒▒▒ aku terbaca ▒▒▒▒▒\nMurid B: ▒▒▒ jangan cerita pada ▒▒▒▒"],
 en:["Seman: Did you see? The Head brought strangers again this evening.\nAli: Shh! Not so loud. They went into the ▒▒▒▒ the third door.\nSeman: I heard a voice ▒▒▒▒▒ like someone reciting ▒▒▒▒\nAli: Don't tell ▒▒▒▒▒▒ or we'll ▒▒",
 "Siti: Maryana is playing with her batik doll again.\nDewi: She says the doll ▒▒▒▒▒ gets hot when her father ▒▒▒▒\nSiti: Liar ▒▒▒▒▒▒ dolls don't ▒▒▒▒▒\nDewi: ▒▒▒▒ I saw it myself, black hair ▒▒▒▒▒ in the cotton.",
 "Rahmat: After the evening bell don't go behind the school.\nHamid: Why?\nRahmat: ▒▒▒▒▒ there's smoke ▒▒▒▒ the Head always burns ▒▒▒▒▒ fish ▒▒▒▒▒\nHamid: ▒▒▒▒▒▒▒ but it smells different ▒▒▒▒▒",
 "Pupil A: That letter came again. No sender's name ▒▒▒▒▒\nPupil B: The Head collects it himself from the postbox ▒▒▒▒\nPupil A: He looked scared ▒▒▒▒▒▒ 'give back' ▒▒▒▒▒▒ I read ▒▒▒▒▒\nPupil B: ▒▒▒ don't tell ▒▒▒▒"]};
function genCipher(){const A='0123456789ABCDEFGHJKLMNPQRSTUVWXYZ#@%&*+=<>?/',pick=()=>A[Math.floor(Math.random()*A.length)];
  return[0,1,2,3].map(()=>[0,1,2].map(()=>pick()+pick()+pick()+pick()).join(' ')).join('\n');}
const redItems=[],brownItems=[];
for(let i=0;i<6;i++){const g=noteMesh(NOTEC.red);g.visible=false;scene.add(g);
  redItems.push(addItem({type:'note',kind:'rednote',col:'red',i,mesh:g,x:0,y:0,z:0,lv:0,label:()=>lang==='ms'?'Ambil nota merah':'Take red note',
   use(){if(!takeCarry(this))return;incStat('note');showNote((lang==='ms'?'Nota merah ':'Red note ')+'\n'+redCipher[i],8);}}));}
for(let i=0;i<4;i++){const g=noteMesh(NOTEC.brown);g.visible=false;scene.add(g);
  brownItems.push(addItem({type:'note',col:'brown',i,mesh:g,x:0,y:0,z:0,lv:0,label:()=>lang==='ms'?'Ambil nota coklat':'Take brown note',
   use(){if(!takeCarry(this))return;incStat('note');brownRead.add(i);showNote(BROWN[lang][i],10);}}));}
function readDoc(i){docsRead.add(i);showNote(tr('dx')[i],9);SFX.whisper();}
function fixedItem(label,x,y,z,lv,use,color,sz){const m=glow(color||0xffe9a0,sz||.5);m.position.set(x,y,z);scene.add(m);return addItem({type:'doc',x,y,z,lv,mesh:m,label:()=>label(),use});}
const R_=id=>rooms[id];
// dokumen tetap
fixedItem(()=>tr('pRead'),-27.7,5.7,-20,1,()=>readDoc(0));                 // foto di bilik guru (dinding barat)
{const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.38),P(0xffffff,{map:TX(posterC),side:THREE.DoubleSide}));m.position.set(-27.9,5.7,-20);m.rotation.y=Math.PI/2;S(m);scene.add(m);}
fixedItem(()=>tr('pRead'),R_('g_lib').cx+1,.9,-31,0,()=>{readDoc(1);giveFrag('lib');});
fixedItem(()=>tr('pRead'),R_('g_rest').x0+.9,1.4,-33,0,()=>readDoc(2));
fixedItem(()=>tr('pRead'),R_('g_lab').cx,1.8,RZ0+.9,0,()=>{readDoc(3);giveFrag('lab');});
fixedItem(()=>tr('pRead'),R_('u_rek').cx,4.85,-18.2,1,()=>readDoc(5));
fixedItem(()=>tr('pRead'),R_('g_stor').x1-1.2,.75,-38.3,0,()=>readDoc(6));
fixedItem(()=>tr('pRead'),R_('u_staff').x1-.9,5.6,-17.6,1,()=>giveFrag('staff'));  // poster lambang bilik guru
fixedItem(()=>tr('pRead'),R_('u_r3').cx,4.35,-20,1,()=>{readDoc(7);},0xff6a6a,.8);   // loceng Bilik 3
const backKeys=[];
for(let i=0;i<5;i++){const m=keyMesh(KEYC.B);m.visible=false;scene.add(m);
  backKeys.push(addItem({type:'key',mesh:m,x:0,y:0,z:0,lv:0,label:()=>tr('pKey')+': '+tr('keys').B,use(){if(!takeCarry(this))return;
    const n=backCount();showNote(tr('gotKey')(tr('keys').B+' '+n+'/5'),3);if(n===5){have.B=true;onGotB();}}}));}
const backCount=()=>backKeys.filter(k=>!k.active).length;
function freeSpot(r){for(let i=0;i<400;i++){const x=rnd(r.x0+.9,r.x1-.9),z=rnd(r.z0+.9,r.z1-.9);
  if(free(x,z,r.lv)&&free(x+.4,z,r.lv)&&free(x-.4,z,r.lv)&&free(x,z+.4,r.lv)&&free(x,z-.4,r.lv))return{x,z,lv:r.lv,y:r.lv*4+.3,rid:r.id};}
  return{x:r.cx,z:r.cz,lv:r.lv,y:r.lv*4+.3,rid:r.id};}
function giveFrag(src){const pos=RUN.fragPos[src];frags[pos]=RUN.syms[pos];SFX.pick();showNote(tr('frag')(tr('fragSrc')[src],pos+1,RUN.syms[pos]),8);}
// almari kunci
addItem({type:'cab',x:-25,y:4.9,z:-22.4,lv:1,range:2.2,label:()=>tr('pCab'),use(){if(cabOpen){showNote(lang==='ms'?'Almari kosong.':'The cabinet is empty.',2);return;}openKeypad();}});
// loker
const lockerItems=LOCK_ITEMS.map(l=>addItem({type:'locker',x:l.x,y:l.lv*4,z:-27.0,lx:l.x,lz:l.z,lv:l.lv,range:1.5,label:()=>tr('pHide'),use(){hideIn(this);}}));
// pintu
doors.forEach(d=>addItem({type:'door',door:d,x:d.cx,y:d.lv*4,z:d.z,lv:d.lv,range:1.8,label:()=>d.open?tr('pDoorC'):tr('pDoorO'),use(){useDoor(d);}}));
function useDoor(d){
  if(d.type==='exit'&&d.locked&&have.B&&!exitCodeOk){openKeypad('back');return;}
  if(d.locked){
    if(d.type==='sealed'){showNote(lang==='ms'?'Pintu ini di-kunci dari dalam. Tiada lubang kunci di-sebelah ini.':'This door is locked from the inside. There is no keyhole on this side.',3.5);SFX.rattle();setTimeout(()=>{if(state==='playing')SFX.knock({x:d.cx,y:d.lv*4,z:d.z-1.4,lv:d.lv});},1400);return;}
    if(d.type==='riddle'){openRiddle(d);return;}
    if(d.type==='dial'){showNote(tr('lockedDial'),4);SFX.rattle();openDial();return;}
    if(d.key&&have[d.key]){d.locked=false;SFX.unlock();showNote(tr('unlock'),1.8);if(d.type==='exit'){exitOpened=true;}}
    else{if(d.type==='exit')exitDrop=Math.max(exitDrop,backCount());SFX.rattle();showNote(tr('lockedKey')(d.type==='exit'?'5 × '+tr('keys').B+' ('+backCount()+'/5)':tr('keys')[d.key]),3);return;}
  }
  if(d.open){const dx=player.x-d.cx,dz=player.z-d.z;if(Math.abs(player.y-d.lv*4)<2&&Math.hypot(dx,dz)<.9){return;}setDoor(d,false);SFX.slam();}
  else{setDoor(d,true);SFX.creak();}
}
function setDoor(d,open){d.open=open;if(open)incStat('door');const i=cols.indexOf(d.col);if(open&&i>=0)cols.splice(i,1);if(!open&&i<0)cols.push(d.col);d.ta=open?-d.dir*1.95:0;}
// Panel kekunci / lambang
let kpEntry='',dlSel=[0,0,0],kpMode='cab',exitCodeOk=false;
(function(){const gr=$('kpGrid');[1,2,3,4,5,6,7,8,9,'<',0,'C'].forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{if(k==='<')kpEntry=kpEntry.slice(0,-1);else if(k==='C')kpEntry='';else if(kpEntry.length<4)kpEntry+=k;SFX.click();$('kpDisp').textContent=(kpEntry+'----').slice(0,4);};gr.appendChild(b);});
  const row=$('dlRow');for(let i=0;i<3;i++){const b=document.createElement('button');b.id='dl'+i;b.textContent=GLYPHS[0];b.onclick=()=>{dlSel[i]=(dlSel[i]+1)%GLYPHS.length;b.textContent=GLYPHS[dlSel[i]];SFX.click();};row.appendChild(b);}})();
function openKeypad(mode){kpMode=mode||'cab';kpEntry='';$('kpDisp').textContent='----';$('kpTitle').textContent=kpMode==='back'?(lang==='ms'?'Kod mangga pintu belakang (4 digit)':'Back door padlock code (4 digits)'):tr('pCab');$('pKey').classList.add('show');panelOpen=true;}
const RIDDLES=[
 {ms:['Aku bersuara tanpa mulut. Bila dipukul, semua murid datang. Apakah aku?','Loceng','Papan hitam','Radio','Pintu'],en:['I speak without a mouth. Strike me and every pupil comes. What am I?','A bell','A blackboard','A radio','A door']},
 {ms:['Semakin banyak kau ambil daripadaku, semakin besar aku. Apakah aku?','Lubang','Buku','Bayang','Kunci'],en:['The more you take from me, the bigger I get. What am I?','A hole','A book','A shadow','A key']},
 {ms:['Ada muka tanpa mata, ada tangan tanpa jari. Apakah aku?','Jam','Cermin','Patung','Gambar'],en:['A face without eyes, hands without fingers. What am I?','A clock','A mirror','A doll','A picture']}];
function openRiddle(d){const q=RIDDLES[Math.floor(Math.random()*RIDDLES.length)][lang],box=$('ridO');$('ridQ').textContent=q[0];box.innerHTML='';
  shuffle(q.slice(1)).forEach(o=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{closePanels();
    if(o===q[1]){d.locked=false;SFX.unlock();showNote(tr('unlock'),2);setDoor(d,true);}else{SFX.buzz();SFX.stinger();glitch=1;G.nextWarn=Math.min(G.nextWarn,8);showNote(lang==='ms'?'Salah. Sesuatu mendengar...':'Wrong. Something heard you...',2.5);}};box.appendChild(b);});
  $('pRid').classList.add('show');panelOpen=true;}
$('ridX').onclick=()=>closePanels();
function openDial(){$('dlTitle').textContent=lang==='ms'?'Panel lambang Bilik 3':'Room 3 symbol panel';$('pDial').classList.add('show');panelOpen=true;}
function closePanels(){['pKey','pDial','pJour','pRid','pOS'].forEach(i=>$(i).classList.remove('show'));panelOpen=false;}
let panelOpen=false;
$('kpX').onclick=closePanels;$('dlX').onclick=closePanels;$('jX').onclick=closePanels;
$('kpOk').onclick=()=>{if(kpMode==='back'){if(kpEntry===BACKCODE.join('')){exitCodeOk=true;closePanels();SFX.unlock();const d=exitDoor;d.locked=false;showNote(lang==='ms'?'Mangga terbuka. Pintu belakang terbuka!':'The padlock opens. The back door is open!',3);setDoor(d,true);SFX.creak();}else{SFX.buzz();showNote(lang==='ms'?'Kod salah. Mangga itu tidak berganjak.':'Wrong code. The padlock does not budge.',2.5);kpEntry='';$('kpDisp').textContent='----';}return;}
  if(kpEntry===RUN.code.join('')){cabOpen=true;have.S=false;closePanels();SFX.unlock();have.S=true;docsRead.add(4);showNote(tr('codeOk')+'\n\n'+tr('dx')[4],11);SFX.whisper();}else{SFX.buzz();showNote(tr('codeWrong'),2.5);G.nextWarn=Math.min(G.nextWarn,12);kpEntry='';$('kpDisp').textContent='----';}};
$('dlOk').onclick=()=>{const ok=dlSel.every((s,i)=>GLYPHS[s]===RUN.syms[i]);if(ok){const d=rooms.u_r3.door;d.locked=false;closePanels();SFX.unlock();showNote(tr('dialOk'),4);setDoor(d,true);SFX.creak();}else{SFX.buzz();showNote(tr('dialWrong'),2.5);glitch=1;SFX.stinger();}};
function renderJournal(){
  const k=tr('keys'),nk=['A','L','S'].filter(x=>have[x]);
  let h='<b>'+tr('journal')+'</b><br><br><b>'+tr('jKeys')+':</b> '+(nk.length?nk.map(x=>k[x]).join(', '):tr('jNone'))+'<br><b>'+k.B+':</b> '+backCount()+'/5<br>';
  h+='<b>'+tr('jCode')+':</b> '+digits.map(d=>d===null?'_':d).join(' ')+'<br>';
  h+='<b>'+tr('jSym')+':</b> '+frags.map((f,i)=>(i+1)+'='+(f||'?')).join('  ')+'<br><br><b>'+tr('jDocs')+' ('+docsRead.size+'/8):</b><br>';
  if(!docsRead.size)h+=tr('jNone');else[...docsRead].sort().forEach(i=>{h+='• <b>'+tr('docs')[i]+'</b>: '+tr('dx')[i]+'<br><br>';});
  $('jBody').innerHTML=h;
}
$('bJour').addEventListener('pointerdown',e=>{e.stopPropagation();if(state!=='playing')return;renderJournal();$('pJour').classList.add('show');panelOpen=true;});
function lookAt(it,maxAng){
  const fx=-Math.sin(yaw)*Math.cos(pitch),fy=Math.sin(pitch),fz=-Math.cos(yaw)*Math.cos(pitch);
  const dx=it.x-player.x,dy=(it.y+1)-(player.y+1.6),dz=it.z-player.z,d=Math.hypot(dx,dy,dz)||1;
  return (fx*dx+fy*dy+fz*dz)/d>Math.cos(maxAng||.32)&&d<(it.range||2.2)+.6;
}
function nearestItem(){
  let b=null,bd=1e9,ba=null,bad=1e9;
  for(const it of ITEMS){if(!it.active)continue;
    if(!it.aim&&!lookAt(it))continue;
    if(it.drawer&&!(it.drawer.open&&it.drawer.t>.6))continue;
    if(Math.abs(it.y-player.y)>3&&it.type!=='door')continue;if(it.type==='door'&&Math.abs(it.lv*4-player.y)>1.5)continue;
    const d=Math.hypot(it.x-player.x,it.z-player.z);
    if(it.aim){if(d<it.range+.6&&aimed(it)&&d<bad){bad=d;ba=it;}continue;}
    if(d<it.range&&d<bd){bd=d;b=it;}}
  return ba||b;
}
/* ================= BARANG BAWAAN + HOTBAR (2 slot) ================= */
const CARRY={key:{ms:'Kunci',en:'Key'},bat:{ms:'Bateri',en:'Battery'},brown:{ms:'Nota coklat',en:'Brown note'},rednote:{ms:'Nota merah',en:'Red note'},kb:{ms:'Papan kekunci',en:'Keyboard'},mouse:{ms:'Tetikus',en:'Mouse'},box:{ms:'Kotak ajaib',en:'Magic box'},red:{ms:'Wayar merah',en:'Red wire'},white:{ms:'Wayar putih',en:'White wire'}};
function carryMesh(kind){
  const g=new THREE.Group(),M=(c,o)=>P(c,Object.assign({shininess:20},o||{}));
  if(kind==='kb'){g.add(new THREE.Mesh(new THREE.BoxGeometry(.46,.035,.16),M(0xc9bf9d)));const k=new THREE.Mesh(new THREE.BoxGeometry(.4,.012,.11),M(0x7d7766));k.position.y=.022;g.add(k);g.add(glow(0xd8c890,.6));}
  else if(kind==='mouse'){g.add(new THREE.Mesh(new THREE.BoxGeometry(.065,.03,.105),M(0xc9bf9d)));const c=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.2,4),DARK);c.rotation.x=Math.PI/2;c.position.z=-.15;g.add(c);g.add(glow(0xd8c890,.45));}
  else if(kind==='box'){g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.2),M(0x1a2a34,{emissive:0x30e0d0,emissiveIntensity:.8})));g.add(glow(0x40ffe8,1.1));}
  else{const col=kind==='red'?0xa81c1c:0xd8d4c8;for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.09,.012,6,16),M(col));t.rotation.x=Math.PI/2;t.position.y=i*.025;g.add(t);}g.add(glow(col,.55));}
  g.userData.kind=kind;return g;
}
const hot=[null,null],thrown=[],heldGroup=new THREE.Group();let hotSel=-1;cam.add(heldGroup);
['kb','mouse','box','red','white'].forEach(kind=>{const m=carryMesh(kind);m.visible=false;scene.add(m);
  carryItems.push(addItem({type:'carry',kind,mesh:m,x:0,y:0,z:0,lv:0,range:2.3,label:()=>(lang==='ms'?'Ambil ':'Take ')+CARRY[kind][lang],use(){takeCarry(this);}}));});
let stackArr=[[],[]];
const STACKABLE=new Set(['key','bat','brown','rednote']);
function updateHotbarUI(){
  [0,1].forEach(i=>{const e=$('hb'+i),st=hot[i],n=stackArr[i]?stackArr[i].length:0;
    e.textContent=st?(CARRY[st.kind][lang]+(n>1?' x'+n:'')):'— '+(i+1)+' —';e.classList.toggle('sel',hotSel===i);});
  $('hbActs').style.display=(hotSel>=0&&hot[hotSel]&&state==='playing'&&!player.hidden&&!forcedExit)?'flex':'none';
  while(heldGroup.children.length)heldGroup.remove(heldGroup.children[0]);
  if(hotSel>=0&&hot[hotSel]){const c=hot[hotSel].mesh.clone(true);c.visible=true;c.position.set(.3,-.27,-.55);c.rotation.set(.25,-.5,0);c.scale.setScalar(.85);heldGroup.add(c);}
}
function selectSlot(i){if(state!=='playing'||player.hidden||forcedExit)return;hotSel=(hotSel===i)?-1:i;SFX.click();updateHotbarUI();}
function takeCarry(it){
  let sl=-1;
  if(STACKABLE.has(it.kind))for(let i=0;i<2;i++){if(hot[i]&&hot[i].kind===it.kind){sl=i;break;}}
  if(sl<0)sl=hot.indexOf(null);
  if(sl<0){showNote(lang==='ms'?'Hotbar penuh (2 slot). Letak atau baling satu dahulu.':'Hotbar full (2 slots). Place or throw one first.',2.5);return false;}
  if(!hot[sl]){hot[sl]=it;stackArr[sl]=[it];}else stackArr[sl].push(it);
  it.active=false;it.mesh.visible=false;if(hotSel<0)hotSel=sl;SFX.pick();updateHotbarUI();return true;
}
function popSlot(sl){const st=stackArr[sl];if(!st||!st.length)return null;const it=st.pop();hot[sl]=st.length?st[0]:null;return it;}
function dropItem(it){
  let x=player.x-Math.sin(yaw)*.9,z=player.z-Math.cos(yaw)*.9;if(!free(x,z,player.lv)){x=player.x;z=player.z;}
  it.x=x;it.z=z;it.lv=player.lv;it.y=player.lv*4;it.mesh.position.set(x,player.lv*4+.12,z);it.mesh.rotation.set(0,rnd(0,6),0);it.mesh.visible=true;it.active=true;SFX.click();
}
function placeSelected(){
  if(state!=='playing'||player.hidden||forcedExit||panelOpen||hotSel<0)return;if(!hot[hotSel])return;
  const it=popSlot(hotSel);if(!it){updateHotbarUI();return;}
  if(it.kind==='bat'){battery=Math.min(100,battery+60);SFX.pick();showNote(tr('gotBat'),2.5);updateHotbarUI();return;}
  if(it.kind==='rednote'&&Math.hypot(-26.9-player.x,PCZ+.78-player.z)<2.4&&player.lv===0){
    boxNotes.push(it.i);it.active=false;it.mesh.visible=false;updateHotbarUI();SFX.whisper();tone(320,.6,.7,'sine',640);
    if(boxNotes.length>=6){pcState.filled=true;showNote(lang==='ms'?'Nota terakhir diserap. Buka File Explorer di komputer.':'The last note is absorbed. Open File Explorer on the computer.',6);}
    else showNote(lang==='ms'?'Nota merah dimasukkan: '+boxNotes.length+'/6.':'Red notes inserted: '+boxNotes.length+'/6.',3);
    return;}
  if(it.kind!=='rednote'&&it.kind!=='brown'&&it.kind!=='key'&&nearComputer()&&attachToComputer(it)){updateHotbarUI();return;}
  dropItem(it);
  if(it===keyItems.A)have.A=false;if(it===keyItems.L)have.L=false;
  if(backKeys.includes(it))have.B=backCount()===5;
  updateHotbarUI();
}
function noiseAlert(x,z,lv){
  surge(x,z,10,.5);glitch=Math.max(glitch,.25);
  if(G.mode==='idle'&&!lockdown)G.nextWarn=Math.min(G.nextWarn,7);
  else if(lockdown&&!puppetChase&&Math.abs(G.y-lv*4)<2){puppetPath=bfs(nearestNode(G.x,G.z,G.y),nearestNode(x,z,lv*4));puppetPi=0;puppetLookT=0;}
  else if(G.mode==='patrol'&&Math.abs(G.y-lv*4)<2){G.path=bfs(nearestNode(G.x,G.z,G.y),nearestNode(x,z,lv*4));G.pi=0;}
}
function throwSelected(){
  if(state!=='playing'||player.hidden||forcedExit||panelOpen||hotSel<0)return;const it=popSlot(hotSel);if(!it)return;
  const m=it.mesh,cp=Math.cos(pitch),dx=-Math.sin(yaw)*cp,dz=-Math.cos(yaw)*cp,dy=Math.sin(pitch);
  m.visible=true;m.rotation.set(0,0,0);m.position.set(cam.position.x+dx*.5,cam.position.y-.12+dy*.5,cam.position.z+dz*.5);
  incStat('throw');thrown.push({it,vx:dx*9,vy:dy*9+2.2,vz:dz*9,lv:player.lv,t:0,alerted:false});
  it.active=false;noise(.25,.8,'bandpass',900,2200);updateHotbarUI();
}
function hitFx(o){const m=o.it.mesh,at={x:m.position.x,y:m.position.y,z:m.position.z,lv:o.lv};
  SFX.thud(at);noise(.35,2.3,'bandpass',1100,350,at);tone(180,.15,.9,'square',90,0,at);
  if(!o.alerted){o.alerted=true;noiseAlert(m.position.x,m.position.z,o.lv);}}
function updateThrown(dt){
  for(let i=thrown.length-1;i>=0;i--){
    const o=thrown[i],m=o.it.mesh;o.t+=dt;o.vy-=9.8*dt;
    let nx=m.position.x+o.vx*dt,nz=m.position.z+o.vz*dt,ny=m.position.y+o.vy*dt;
    if(!free(nx,m.position.z,o.lv)){o.vx*=-.35;nx=m.position.x;hitFx(o);}
    if(!free(m.position.x,nz,o.lv)){o.vz*=-.35;nz=m.position.z;hitFx(o);}
    const fl=o.lv*4+.1;
    if(ny<=fl){ny=fl;if(Math.abs(o.vy)>1.6){o.vy*=-.35;o.vx*=.6;o.vz*=.6;hitFx(o);}else{o.vy=0;o.vx*=.8;o.vz*=.8;}}
    m.position.set(nx,ny,nz);m.rotation.x+=dt*6;m.rotation.z+=dt*4;
    if((ny<=fl+.001&&Math.hypot(o.vx,o.vz)<.5&&Math.abs(o.vy)<.3)||o.t>6){
      m.rotation.set(0,rnd(0,6),0);m.position.y=o.lv*4+.1;o.it.x=m.position.x;o.it.z=m.position.z;o.it.lv=o.lv;o.it.y=o.lv*4;o.it.active=true;thrown.splice(i,1);}
  }
}
$('hb0').addEventListener('pointerdown',e=>{e.stopPropagation();selectSlot(0);});
$('hb1').addEventListener('pointerdown',e=>{e.stopPropagation();selectSlot(1);});
$('bPlace').addEventListener('pointerdown',e=>{e.stopPropagation();placeSelected();});
$('bThrow').addEventListener('pointerdown',e=>{e.stopPropagation();throwSelected();});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='1')selectSlot(0);if(k==='2')selectSlot(1);if(k==='q')placeSelected();if(k==='t')throwSelected();});

/* ================= KOMPUTER PERPUSTAKAAN ================= */
const PCX=-27.3,PCZ=-33.1,pcState={kb:false,mouse:false,box:false,red:false,white:false,filled:false},pdfRead=new Set();
const PDFS=[
 {file:'01_Keluarga_Rogan.pdf',pages:[
  "FAIL 01 — KELUARGA ROGAN\n(disusun semula daripada kepingan nota)\n\nPada tahun 1880, sepasang suami isteri yang baharu sahaja berkahwin, Joe Rogan dan Juliy, berpindah ka-Tanah Melayu untuk memulakan hidup baharu.\n\nPada tahun 1881 mereka di-kurniakan sa-orang anak perempuan, di-namakan Maryana. Keluarga kecil itu hidup aman dan bahagia sa-hingga tahun 1885, ketika Maryana berumur empat tahun.",
  "Pada tahun 1885 itu, Juliy berpisah dengan Joe oleh sebab sa-suatu perkara yang tidak di-ketahui Maryana.\n\nMaryana dan Joe berpindah ka-tempat lain untuk memulakan hidup baharu. Joe membeli sa-buah rumah dua tingkat yang mempunyai banyak bilik.\n\nSelang beberapa hari selepas berpindah, Maryana mula hairan: “Mengapa bapa membeli rumah yang sa-besar ini?” Dia pun bertanya kepada bapanya. Tetapi Joe tidak mempedulikannya, terus masuk ka-dalam biliknya dan mengunci pintu.\n\nMaryana kebingungan, namun membiarkannya sahaja."]},
 {file:'02_Anak_Patung_Maryana.pdf',pages:[
  "FAIL 02 — ANAK PATUNG MARYANA\n\nPada hari jadi Maryana yang ka-lima (1886), Joe menghadiahkan sa-buah anak patung yang di-buat daripada kain batik peninggalan Juliy dan kapas.\n\nKapas itu di-ambil sendiri oleh Maryana dari bilik Joe. Joe tidak tahu. Beberapa hari sebelum hari jadi itu, Joe menyuruh Maryana mencari kapas untuk membuat bantal — Maryana menyangka bapanya hendak membuat bantal.\n\nMaryana menyayangi anak patung itu sepenuh hati, sa-hingga dia besar.",
  "CATATAN PENYIASAT\n\nKapas itu bukan kapas biasa. Ia telah di-mantera supaya memberikan segala kesakitan kepada sesiapa yang rambutnya berada pada kapas tersebut.\n\nTanpa di-sedari Maryana, kapas yang dia ambil dari bilik Joe mengandungi sehelai rambut yang gugur dari kepala Joe sendiri.\n\nDengan itu, setiap kesakitan yang menimpa anak patung itu akan menimpa Joe."]},
 {file:'03_Bird_Knowledge_School.pdf',pages:[
  "FAIL 03 — BIRD KNOWLEDGE SCHOOL\n\nPada tahun 1887, kewangan keluarga Joe amat suntuk. Joe tidak mempunyai wang untuk dana sekolah, keperluan harian dan lain-lain bagi keluarganya.\n\nKemudian datang dua orang lelaki yang di-gelar dari “Bird Knowledge School”, ingin menjadikan rumahnya sa-buah “sekolah”. Joe bersetuju dengan satu syarat: biliknya tidak boleh di-ubah, dan beliau di-lantik menjadi Guru Besar.\n\nPihak Bird Knowledge School menerima syarat itu lalu mengubah struktur rumah tersebut menjadi sa-buah sekolah.",
  "Bilik Joe mempunyai tiga ruang: satu ruang tidur yang agak luas, dan dua ruang kecil yang di-katakan bilik mandi. Maryana tidur bersama bapanya di-situ. Mereka biasanya memasak makanan di-belakang rumah dan makan di-luar.\n\nPada tahun 1889, sekolah itu mula di-buka dengan seramai 87 murid dan 6 guru termasuk Guru Besar. Sekolah itu kemudian di-kenali sa-bagai Sekolah Kebangsaan Tengah Teres.\n\nTetapi bahagia itu hanya sekadar beberapa tahun."]},
 {file:'04_Bilik_Ketiga.pdf',pages:[
  "FAIL 04 — BILIK KETIGA\n\nJuliy berpisah dengan Joe kerana Joe telah mempelajari ilmu hitam.\n\nHanya satu daripada dua ruang kecil di-dalam bilik Joe itu sebenar-nya bilik mandi. Ruang ketiga ialah bilik di-mana Joe mempelajari ilmu hitam.\n\nMaryana sering perasan bapanya membawa pelanggan masuk ka-dalam bilik itu. Barulah di-ketahui bahawa pelanggan-pelanggan itu mahu belajar ilmu hitam daripadanya.",
  "Itulah sebab Joe tidak mahu bilik itu di-ubah apabila rumahnya di-jadikan sekolah. Syaratnya hanya satu: jangan sentuh biliknya.\n\nSelama sekolah beroperasi, murid-murid sering berbisik tentang bau hangus dan bunyi dari bilik Guru Besar. Tiada seorang guru pun berani bertanya."]},
 {file:'05_Hari_Tragedi_1890.pdf',pages:[
  "FAIL 05 — HARI TRAGEDI, CUTI HUJUNG TAHUN 1890\n\nJoe sedang membuat api di-belakang sekolah untuk memasak ikan bakar, manakala Maryana bermain dengan anak patungnya.\n\nTiba-tiba Maryana berlari bersama anak patungnya mengelilingi api, menyebabkan anak patung itu terjatuh. Maryana mula menangis.\n\nPada waktu itu Joe berada di-hadapan sekolah, sedang mengambil surat dari kotak pos. Secara tiba-tiba, Joe sesak nafas lalu pengsan.",
  "Setelah api di-belakang padam, Maryana bergegas mengambil anak patungnya dengan ranting dan membawanya ka-hadapan untuk memberitahu bapanya.\n\nMaryana terkejut menjumpai bapanya pengsan, dalam keadaan hitam seperti telah di-bakar. Dia menangis teruk, menjerit meminta tolong, tetapi tiada sesiapa mendengar.\n\nDengan berani, Maryana berlari ka-jalan untuk meminta tolong. Tanpa di-sedarinya, dia di-lindas sa-buah trak besar hingga remuk. Pemandu itu tidak perasan kerana mabuk dan sudah tunggang-langgang memandu dari tadi. Maryana pula tidak perasan trak itu kerana terlalu tertekan melihat keadaan bapanya."]},
 {file:'06_Kebenaran.pdf',pages:[
  "FAIL 06 — LAPORAN POLIS\n\nBeberapa hari kemudian, polis menjumpai bercak darah Maryana di-jalan, tetapi tidak menjumpai tubuhnya. Mayat Joe juga telah hilang.\n\nPolis hanya menyedari darah Maryana sahaja. Jasad Joe tidak mengeluarkan sebarang darah atau cecair.",
  "KEBENARAN (1)\n\nJuliy sebenar-nya mengikuti Joe pada tahun 1885, dan mempunyai sa-buah rumah 17 km dari rumah Joe.\n\nJuliy menjumpai anaknya di-tengah jalan dalam keadaan tidak sedarkan diri. Menyangka Joe yang melakukannya, Juliy membawa Maryana mendatangi sekolah. Tetapi Joe juga tidak sedarkan diri — Joe telah meninggal dunia.\n\nJuliy sangat tertekan kerana tidak mendapat jawapan sebenar mengapa Maryana tidak sedarkan diri.",
  "KEBENARAN (2)\n\nKerana takut di-jadikan suspek, Juliy menggali sa-buah lubang di-dalam sekolah sedalam sepuluh meter, menanamkan jasad Joe dan Maryana, lalu menyimenkannya di-tingkat satu, di-dalam salah sa-buah kelas — BD 4.\n\nKemudian dia berpindah ka-Washington untuk memulakan hidup baharu.\n\nSekolah itu terus beroperasi walaupun bangunannya kian usang, sa-hinggalah di-biarkan pada tahun 1974 selepas beberapa kejadian yang tidak dapat di-jelaskan.\n\nRahsia ini tidak pernah terbongkar. Sa-hingga kini, ia kekal menjadi misteri.",
  "KOD MANGGA PINTU BELAKANG\n\nSalinan kod yang di-tulis oleh Juliy sebelum beliau pergi, pada lembaran terakhir fail ini:\n\n            {BACK}\n\nKod ini di-perlukan untuk membuka mangga pintu belakang sekolah, selepas kelima-lima kunci di-jumpai."]}
];
const scrC=document.createElement('canvas');scrC.width=256;scrC.height=192;const scrX=scrC.getContext('2d'),scrTex=new THREE.CanvasTexture(scrC);
const scrMat=new THREE.MeshBasicMaterial({map:scrTex,color:0x333333});
const cm={};
{const wood=P(0xffffff,{map:TX(woodC),color:0x7a5a3a,shininess:6}),beige=P(0xcfc6a8,{shininess:14});
 const add=(m,x,y,z)=>{m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;};
 add(new THREE.Mesh(new THREE.BoxGeometry(1.3,.05,1.9),wood),PCX+.0,.745,PCZ);
 [[-.6,-.85],[.6,-.85],[-.6,.85],[.6,.85]].forEach(([a,b])=>add(new THREE.Mesh(new THREE.BoxGeometry(.06,.72,.06),wood),PCX+a*.95,.36,PCZ+b));
 add(new THREE.Mesh(new THREE.BoxGeometry(.46,.13,.5),beige),PCX,.835,PCZ);
 add(new THREE.Mesh(new THREE.BoxGeometry(.4,.34,.42),beige),PCX,1.07,PCZ);
 add(new THREE.Mesh(new THREE.BoxGeometry(.3,.26,.3),beige),PCX-.27,1.05,PCZ);
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(.3,.23),scrMat);scr.position.set(PCX+.203,1.08,PCZ);scr.rotation.y=Math.PI/2;scene.add(scr);
 add(new THREE.Mesh(new THREE.BoxGeometry(.02,.03,.1),P(0x3a3a34)),PCX+.23,.82,PCZ+.14);          // petak liut cakera
 const out=add(new THREE.Mesh(new THREE.BoxGeometry(.03,.1,.1),DARK),-27.97,.45,PCZ+.2);
 cm.kb=carryMesh('kb');cm.kb.children.pop();cm.kb.position.set(-26.85,.795,PCZ);cm.kb.rotation.y=Math.PI/2;
 cm.mouse=carryMesh('mouse');cm.mouse.children.pop();cm.mouse.position.set(-26.85,.795,PCZ+.55);cm.mouse.rotation.y=Math.PI/2;
 cm.box=carryMesh('box');cm.box.position.set(-27.25,.88,PCZ+.78);
 const wire=(a,b,c)=>{const d=new THREE.Vector3().subVectors(b,a),len=d.length(),m=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,len,5),P(c,{shininess:10}));m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;};
 cm.red=wire(new THREE.Vector3(-27.25,.8,PCZ+.78),new THREE.Vector3(PCX,.84,PCZ+.3),0xa81c1c);
 cm.white=wire(new THREE.Vector3(PCX-.1,.83,PCZ+.26),new THREE.Vector3(-27.96,.47,PCZ+.2),0xd8d4c8);
 ['kb','mouse','box','red','white'].forEach(k=>{cm[k].visible=false;scene.add(cm[k]);});
 const ch=new THREE.Mesh(CHAIRG,VC());ch.position.set(-26.4,0,PCZ);ch.rotation.y=-Math.PI/2;ch.castShadow=true;scene.add(ch);
 addCol(-27.98,-26.62,PCZ-.97,PCZ+.97,0);addCol(-26.64,-26.16,PCZ-.25,PCZ+.25,0);}
function drawScreen(){
  const g=scrX,w=256,h=192;
  if(!pcState.white){g.fillStyle='#0a0f0f';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);scrMat.color.setHex(0x444444);}
  else if(!(pcState.kb&&pcState.mouse)){g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#9fffb0';g.font='13px monospace';g.fillText('BIOS v1.02  (C) 1994',10,24);g.fillText('Keyboard ... '+(pcState.kb?'OK':'ERROR'),10,50);g.fillText('Mouse ...... '+(pcState.mouse?'OK':'ERROR'),10,68);g.fillText('Magic I/O .. '+(pcState.box&&pcState.red?'LINKED':'NOT FOUND'),10,86);g.fillText('Press any key_',10,120);scrMat.color.setHex(0xffffff);}
  else{g.fillStyle='#2a6a6a';g.fillRect(0,0,w,h);g.fillStyle='#d8b84a';g.fillRect(18,18,34,26);g.fillStyle='#fff';g.font='11px monospace';g.fillText('Explorer',14,58);g.fillStyle='#cfc9b4';g.fillRect(0,h-20,w,20);g.fillStyle='#111';g.fillText('Mula',8,h-6);scrMat.color.setHex(0xffffff);}
  scrTex.needsUpdate=true;
}
function syncComputer(){
  cm.kb.visible=pcState.kb;cm.mouse.visible=pcState.mouse;cm.box.visible=pcState.box;cm.white.visible=pcState.white;cm.red.visible=pcState.red&&pcState.box;
  if(compBoxItem)compBoxItem.active=pcState.box;drawScreen();
}
const nearComputer=()=>player.lv===0&&player.z<-29&&Math.hypot(player.x+26.3,player.z-PCZ)<3.3;
function attachToComputer(it){
  const k=it.kind;if(pcState[k]){showNote(lang==='ms'?'Itu sudah dipasang.':'That is already connected.',2);return false;}
  pcState[k]=true;it.mesh.visible=false;incStat('pc');SFX.unlock();tone(660,.12,.5,'square');syncComputer();
  const m={kb:['Papan kekunci dipasang.','Keyboard connected.'],mouse:['Tetikus dipasang.','Mouse connected.'],box:['Kotak ajaib diletakkan di atas meja. Ia berdenyut perlahan.','The magic box sits on the desk, pulsing softly.'],red:['Wayar merah disambung: kotak ajaib ↔ komputer.','Red wire connected: magic box ↔ computer.'],white:['Wayar putih disambung ke soket dinding. Komputer & monitor berkuasa.','White wire plugged into the wall. Computer and monitor powered.']}[k];
  showNote(m[lang==='ms'?0:1],3.5);return true;
}
let compBoxItem=null;
addItem({type:'computer',x:-26.1,y:0,z:PCZ,lv:0,range:2.1,label:()=>lang==='ms'?'Guna komputer':'Use computer',use(){
  if(!pcState.white){showNote(lang==='ms'?'Skrin gelap. Komputer tiada kuasa — sambungkan wayar putih (kuasa).':'The screen is dark. No power — connect the white wire.',3.5);return;}
  if(!(pcState.kb&&pcState.mouse)){showNote(lang==='ms'?'Komputer hidup, tetapi tiada '+(pcState.kb?'tetikus':pcState.mouse?'papan kekunci':'papan kekunci dan tetikus')+'.':'The computer is on, but there is no '+(pcState.kb?'mouse':pcState.mouse?'keyboard':'keyboard or mouse')+'.',3.5);return;}
  openOS();}});
compBoxItem=addItem({type:'compbox',x:-26.9,y:0,z:PCZ+.78,lv:0,range:1.9,
  label:()=>lang==='ms'?'Kotak ajaib ('+boxNotes.length+'/6 nota)':'Magic box ('+boxNotes.length+'/6 notes)',
  use(){
    if(!redHave.length){showNote(lang==='ms'?'Kotak ajaib berdenyut. Ia memegang '+boxNotes.length+'/6 nota merah. Cari yang selebihnya.':'The magic box pulses. It holds '+boxNotes.length+'/6 red notes. Find the rest.',3.5);return;}
    boxNotes.push(...redHave);redHave.length=0;SFX.whisper();tone(320,.6,.7,'sine',640);
    if(boxNotes.length>=6){pcState.filled=true;showNote(lang==='ms'?'Nota terakhir diserap. Kotak ajaib bergetar — tulisan bersandi itu mula menyusun dirinya. Buka File Explorer di komputer.':'The last note is absorbed. The box trembles — the cipher begins arranging itself. Open File Explorer on the computer.',6);}
    else showNote(lang==='ms'?'Nota merah dimasukkan: '+boxNotes.length+'/6.':'Red notes inserted: '+boxNotes.length+'/6.',3);}});
compBoxItem.active=false;
function updateComputer(dt,t){
  cm.box.children[1].material.opacity=(.5+.35*Math.sin(t*3))*(.5+boxNotes.length/12);
  cm.box.rotation.y+=dt*.6;cm.box.children[0].material.emissiveIntensity=.5+boxNotes.length*.18+.2*Math.sin(t*3);
  carryItems.forEach(c=>{if(c.active&&c.kind==='box')c.mesh.rotation.y+=dt;});
}
// ---- antara muka komputer lama ----
function osShow(title){$('osWin').style.display='flex';$('osTT').textContent=title;}
function openOS(){const m=Math.floor(mins),h=Math.floor(m/60),mm=Math.floor(m%60);$('osClock').textContent=h+':'+p2(mm)+' AM';$('osWin').style.display='none';$('pOS').classList.add('show');panelOpen=true;SFX.click();}
$('osX').onclick=()=>closePanels();$('osClose').onclick=()=>{$('osWin').style.display='none';};
$('icoExp').onclick=()=>{
  osShow('File Explorer');const b=$('osBody'),nav=$('osNav');b.innerHTML='';nav.innerHTML='';SFX.click();
  if(!(pcState.box&&pcState.red)){const e=document.createElement('div');e.className='osErr';e.textContent=lang==='ms'?'Storan tidak dapat diakses.\n\nKotak ajaib tidak dikesan. Letakkan kotak ajaib di atas meja dan sambungkan wayar merah ke komputer.':'Storage unavailable.\n\nMagic box not detected. Place the magic box on the desk and connect the red wire to the computer.';b.appendChild(e);return;}
  if(!pcState.filled){const e=document.createElement('div');e.className='osErr';e.textContent=lang==='ms'?'Fail disulitkan.\n\nKotak ajaib hanya memegang '+boxNotes.length+' daripada 6 nota merah. Data belum lengkap — tidak dapat dinyahsandi.\n\n(Masukkan semua nota merah ke dalam kotak ajaib.)':'Files encrypted.\n\nThe magic box holds only '+boxNotes.length+' of 6 red notes. Data incomplete — cannot decrypt.\n\n(Insert all red notes into the magic box.)';b.appendChild(e);return;}
  PDFS.forEach((f,i)=>{const d=document.createElement('div');d.className='osFile';d.textContent='[PDF]  '+f.file+(pdfRead.has(i)?'   ✓':'');d.onclick=()=>openPdf(i,0);b.appendChild(d);});
};
function openPdf(i,pg){
  const f=PDFS[i];pdfRead.add(i);osShow(f.file);const b=$('osBody'),nav=$('osNav');b.textContent=f.pages[pg].replace('{BACK}',BACKCODE.join('  -  '));b.scrollTop=0;nav.innerHTML='';
  const mk=(t,fn,dis)=>{const x=document.createElement('button');x.textContent=t;x.onclick=fn;if(dis)x.disabled=true;nav.appendChild(x);};
  mk('◀',()=>openPdf(i,pg-1),pg===0);const sp=document.createElement('span');sp.textContent=(lang==='ms'?'Halaman ':'Page ')+(pg+1)+'/'+f.pages.length;nav.appendChild(sp);
  mk('▶',()=>openPdf(i,pg+1),pg===f.pages.length-1);mk(lang==='ms'?'Senarai':'List',()=>$('icoExp').onclick());SFX.click();
}

/* ================= LACI COKLAT (separuh rosak / reput) ================= */
const chests=[],drawers=[],_v=new THREE.Vector3();
const woodDark=P(0xffffff,{map:TX(woodC),color:0x8a5a38,shininess:8}),woodRot=P(0xffffff,{map:TX(woodC),color:0x3b2a1c,shininess:2}),handleM=P(0x2a2724,{shininess:30,specular:0x333333});
function makeChest(r,side){
  const lv=r.lv,front=r.side==='F';
  const xw=side<0?r.x0+.15+.27:r.x1-.15-.27,zc=front?rnd(-22.2,-18.4):rnd(-36.6,-31.6);
  const g=new THREE.Group();g.position.set(xw,lv*4,zc);g.rotation.y=side<0?Math.PI/2:-Math.PI/2;
  const body=new THREE.Mesh(new THREE.BoxGeometry(.92,1.0,.5),woodDark);body.position.y=.5;body.castShadow=true;body.receiveShadow=true;g.add(body);
  const top=new THREE.Mesh(new THREE.BoxGeometry(.98,.04,.54),woodDark);top.position.y=1.02;top.rotation.z=rnd(-.015,.015);g.add(top);
  scene.add(g);addCol(xw-.27,xw+.27,zc-.48,zc+.48,lv);
  const nok=1+Math.floor(Math.random()*3),st=[];for(let i=0;i<4;i++)st.push(i<nok?'ok':(Math.random()<.5?'stuck':'broken'));shuffle(st);
  const chest={g,room:r,drawers:[]};chests.push(chest);
  for(let i=0;i<4;i++){
    const y=.17+i*.23,state=st[i],dg=new THREE.Group();dg.position.set(0,y,0);g.add(dg);
    const panel=new THREE.Mesh(new THREE.BoxGeometry(.82,.2,.04),state==='broken'?woodRot:woodDark);panel.position.set(0,0,.26);panel.castShadow=true;dg.add(panel);
    if(state!=='broken')[-.2,.2].forEach(hx=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.2,.025,.03),handleM);h.position.set(hx,.02,.295);dg.add(h);});
    else{panel.rotation.x=rnd(.25,.5);panel.position.y-=.035;panel.position.z+=.03;const h=new THREE.Mesh(new THREE.BoxGeometry(.2,.025,.03),handleM);h.position.set(.2,.02,.3);h.rotation.z=.6;dg.add(h);}
    if(state==='stuck'){panel.rotation.z=rnd(-.04,.04);dg.position.z=.02;}
    const tray=new THREE.Mesh(new THREE.BoxGeometry(.76,.06,.4),woodRot);tray.position.set(0,-.05,.04);dg.add(tray);
    const d={chest,dg,panel,state,open:false,t:0,item:null,idx:i,rattle:0};chest.drawers.push(d);drawers.push(d);
    g.updateMatrixWorld(true);panel.getWorldPosition(_v);
    d.it=addItem({type:'drawer',aim:true,drawer:d,x:_v.x,y:lv*4,z:_v.z,lv,range:2.4,
      label:()=>state==='ok'?(d.open?(lang==='ms'?'Tutup laci':'Close drawer'):(lang==='ms'?'Buka laci':'Open drawer')):state==='stuck'?(lang==='ms'?'Laci (tersangkut)':'Drawer (jammed)'):(lang==='ms'?'Laci (reput)':'Drawer (rotten)'),
      use(){if(state==='ok'){d.open=!d.open;if(d.open)incStat('drawer');SFX.creak();}
        else if(state==='stuck'){d.rattle=.45;SFX.rattle();SFX.creak();showNote(lang==='ms'?'Laci ini tersangkut — kayunya sudah kembang dan tak mahu bergerak.':'This drawer is jammed — the wood has swollen shut.',3);}
        else{SFX.creak();showNote(lang==='ms'?'Laci ini sudah reput. Hanya papan depannya yang tinggal — tiada apa di belakangnya.':'This drawer has rotted. Only the front panel remains — nothing behind it.',3);}}});
  }
}
Object.values(rooms).filter(r=>r.type==='class'||r.type==='rekod').forEach(r=>{
  const both=Math.random()<.5,sides=r.type==='rekod'?[-1]:(both?[-1,1]:[Math.random()<.5?-1:1]);sides.forEach(sd=>makeChest(r,sd));});
function updateChests(dt){
  for(const d of drawers){
    d.t+=((d.open?1:0)-d.t)*Math.min(1,dt*6);
    d.dg.position.z=(d.state==='stuck'?.02:0)+.36*d.t;
    if(d.rattle>0){d.rattle-=dt;d.dg.position.x=Math.sin(d.rattle*70)*.012;}else d.dg.position.x=0;
    const it=d.item;if(it){it.mesh.visible=d.t>.12&&it.active;if(d.t>.5){it.mesh.getWorldPosition(_v);it.x=_v.x;it.z=_v.z;}}
  }
}
const movingChairs=[];
[[-4.5,-26.1,.3],[6.2,-25.2,-.4],[-14.2,-26.5,1.1]].forEach(([x,z,r])=>{const m=new THREE.Mesh(CHAIRG,VC());m.position.set(x,0,z);m.rotation.y=r;m.castShadow=true;m.receiveShadow=true;scene.add(m);movingChairs.push({m,x,z,r,t:0,dur:0,from:null,to:null,active:false,cd:rnd(10,30)});});
function updateChairs(dt){
  for(const c of movingChairs){
    if(c.active){c.t+=dt;const k=Math.min(1,c.t/c.dur),e=k*k*(3-2*k);
      c.m.position.set(lerp(c.from.x,c.to.x,e),0,lerp(c.from.z,c.to.z,e));c.m.rotation.y=lerp(c.from.r,c.to.r,e);
      if(k>=1){c.active=false;c.cd=rnd(14,30);}continue;}
    c.cd-=dt;const near=Math.hypot(c.x-player.x,c.z-player.z)<9&&player.lv===0;
    if(c.cd<=0&&near&&!lookAt({x:c.x,y:0,z:c.z,range:9},.5)&&state==='playing'){
      c.active=true;c.t=0;c.dur=rnd(1.2,1.8);c.from={x:c.m.position.x,z:c.m.position.z,r:c.m.rotation.y};
      c.to={x:c.from.x+rnd(-.9,.9),z:c.from.z+rnd(-.5,.5),r:c.from.r+rnd(-.25,.25)};
      c.x=c.to.x;c.z=c.to.z;c.r=c.to.r;SFX.metal();setTimeout(()=>SFX.creak(),300);
    }else if(c.cd<=0)c.cd=rnd(4,8);
  }
}
function aimed(it){
  cam.updateMatrixWorld();it.drawer.panel.getWorldPosition(_v);cam.worldToLocal(_v);
  return _v.z<-.2&&_v.z>-it.range&&Math.abs(_v.x)<.46&&Math.abs(_v.y)<.15;
}

function placeLoot(it,spot,drawer){
  if(it.mesh.parent)it.mesh.parent.remove(it.mesh);
  it.drawer=drawer||null;
  if(drawer){drawer.dg.add(it.mesh);it.mesh.position.set(0,.04,.04);it.mesh.rotation.y=rnd(-.4,.4);it.lv=drawer.chest.room.lv;it.y=it.lv*4;drawer.item=it;it.mesh.visible=false;}
  else{scene.add(it.mesh);it.x=spot.x;it.y=spot.lv*4;it.z=spot.z;it.lv=spot.lv;it.mesh.position.set(spot.x,spot.y+.06,spot.z);it.mesh.visible=true;}
  it.active=true;
}
function newRun(){
  BACKCODE=[0,0,0,0].map(()=>Math.floor(Math.random()*10));
  RUN.code=[0,0,0,0].map(()=>Math.floor(Math.random()*10));
  RUN.syms=shuffle(GLYPHS.slice()).slice(0,3);
  const ord=shuffle([0,1,2]);RUN.fragPos={lib:ord[0],lab:ord[1],staff:ord[2]};
  redCipher.length=0;for(let i=0;i<6;i++)redCipher.push(genCipher());
  drawers.forEach(d=>{d.open=false;d.t=0;d.item=null;d.dg.position.z=d.state==='stuck'?.02:0;});
  const spots=shuffle(OPEN_SPOTS.filter(s=>!(s.x>-4&&s.x<4&&s.lv===0))),chosen=[],per=new Map();
  const dslots=shuffle(drawers.filter(d=>d.state==='ok'));
  function pickDesk(){for(let i=0;i<spots.length;i++){const sp=spots[i];if(chosen.every(c=>Math.hypot(c.x-sp.x,c.z-sp.z)>2.2||c.lv!==sp.lv)){chosen.push(sp);spots.splice(i,1);return sp;}}return spots.shift();}
  function pickDrawer(){for(let i=0;i<dslots.length;i++){const d=dslots[i];if((per.get(d.chest)||0)>=3)continue;per.set(d.chest,(per.get(d.chest)||0)+1);dslots.splice(i,1);return d;}return null;}
  function put(it,wantDrawer){const d=wantDrawer&&Math.random()<.6?pickDrawer():null;if(d)placeLoot(it,null,d);else placeLoot(it,pickDesk());}
  const ci=spots.findIndex(sp=>rooms[sp.rid]&&rooms[sp.rid].type==='class');
  if(ci>=0){const sp=spots.splice(ci,1)[0];chosen.push(sp);placeLoot(redItems[0],sp);}else placeLoot(redItems[0],pickDesk());
  put(keyItems.A,true);put(keyItems.L,true);
  clueItems.forEach(c=>put(c,true));
  redItems.slice(1,4).forEach(c=>put(c,true));
  const specials=shuffle(['g_lib','g_lab','u_staff','u_rek']).slice(0,2);
  redItems.slice(4).forEach((c,i)=>{const r=rooms[specials[i]],f=freeSpot(r);f.y=r.lv*4+.02;placeLoot(c,f);});
  brownItems.forEach(c=>put(c,true));
  carryItems.forEach(c=>put(c,false));
  batItems.forEach(c=>put(c,false));
  // 5 kunci pintu belakang: 4 di bilik khas berkunci, 1 di Bilik Rekod atau kelas — kedudukan rawak
  ['g_lib','g_lab','u_staff','u_r3'].forEach((id,i)=>placeLoot(backKeys[i],freeSpot(rooms[id])));
  placeLoot(backKeys[4],Math.random()<.5?freeSpot(rooms.u_rek):pickDesk());
  exitCodeOk=false;
}

/* ================= KELIBAT (PERONDA) ================= */
const NODES=[],NEI=[];
function addNode(x,z,y){NODES.push({x,z,y});NEI.push([]);return NODES.length-1;}
function link(a,b){NEI[a].push(b);NEI[b].push(a);}
const CX=[-24,-16,-8,0,8,16,24];
const lvNodes=[[],[]];
[0,1].forEach(lv=>{
  const y=lv*4,cn=CX.map(x=>addNode(x,-25,y));for(let i=1;i<cn.length;i++)link(cn[i-1],cn[i]);lvNodes[lv]=cn;
  const nearC=x=>cn.reduce((b,c)=>Math.abs(NODES[c].x-x)<Math.abs(NODES[b].x-x)?c:b,cn[0]);
  Object.values(rooms).filter(r=>r.lv===lv).forEach(r=>{
    if(r.type==='lobby'){const n=addNode(r.cx,-20,y);link(n,cn[3]);r.node=n;}
    else if(r.type==='hall'){const n=addNode(r.cx,-33,y),m=addNode(0,-29.5,y);link(m,cn[3]);link(n,m);r.node=n;}
    else{const dn=addNode(r.dx,r.side==='F'?LA:LB,y),rn=addNode(r.cx,r.cz,y);link(dn,rn);link(dn,nearC(r.dx));r.node=rn;}
  });
});
const SB=addNode(-27.2,-27.4,.3),ST=addNode(-20,-27.4,3.9);link(lvNodes[0][0],SB);link(SB,ST);link(ST,lvNodes[1][1]);
function nearestNode(x,z,y){let b=0,bd=1e9;NODES.forEach((n,i)=>{let d=Math.hypot(n.x-x,n.z-z)+Math.abs(n.y-y)*4;if(d<bd&&!losClear(x,z,n.x,n.z,y>=2?1:0))d+=6;if(d<bd){bd=d;b=i;}});return b;}
function bfs(a,b){if(a===b)return[a];const prev={};prev[a]=-1;const q=[a];while(q.length){const c=q.shift();if(c===b)break;NEI[c].forEach(n=>{if(prev[n]===undefined){prev[n]=c;q.push(n);}});}
  if(prev[b]===undefined)return[a];const p=[];let c=b;while(c!==-1){p.push(c);c=prev[c];}return p.reverse();}
const figure=new THREE.Group();
{const cloth=P(0x050505,{shininess:2}),skin=P(0xcfc8bd,{shininess:20,emissive:0x2a2824,emissiveIntensity:.5}),eyeM=new THREE.MeshBasicMaterial({color:0xffffff});
 const dress=new THREE.Mesh(new THREE.LatheGeometry([[0.5,0.025],[0.49,0.2],[0.42,0.6],[0.32,1.0],[0.22,1.35],[0.17,1.6],[0.15,1.68],[0.001,1.68]].map(([x,y])=>new THREE.Vector2(x,y)),24),cloth);figure.add(dress);
 const sh=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),cloth);sh.scale.set(.27,.09,.13);sh.position.y=1.65;figure.add(sh);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),skin);head.position.y=1.9;head.scale.set(.9,1.15,.95);figure.add(head);
 const hood=new THREE.Mesh(new THREE.SphereGeometry(.21,10,8,0,6.3,0,2.2),cloth);hood.position.y=1.93;hood.scale.set(1,1.15,1.05);figure.add(hood);
 [-.06,.06].forEach(x=>{const e=new THREE.Mesh(new THREE.BoxGeometry(.04,.025,.02),eyeM);e.position.set(x,1.9,.15);figure.add(e);});
 figure.userData.head=[head,hood];figure.userData.arms=[-.3,.3].map(x=>{const p=new THREE.Group();p.position.set(x,1.72,0);
   const up=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),cloth);up.scale.set(.0375,.475,.0375);up.position.y=-.475;p.add(up);
   const el=new THREE.Group();el.position.y=-.95;p.add(el);const lo=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),cloth);lo.scale.set(.03,.46,.03);lo.position.y=-.46;el.add(lo);
   const h=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),skin);h.position.y=-.94;el.add(h);
   for(let i=-1;i<=1;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(.014,.16,.014),skin);f.position.set(i*.035,-1.04,0);f.rotation.z=i*.25;el.add(f);}
   figure.add(p);return{p,el,side:x<0?-1:1};});
 figure.traverse(o=>{if(o.isMesh)o.castShadow=true;});figure.visible=false;scene.add(figure);}
const G={mode:'idle',t:0,x:0,z:0,y:0,face:0,path:[],pi:0,nextWarn:70,warnDur:7,finale:false,lost:0,inspected:false,stepT:0,surgeT:0,alertCd:0};
const glvl=()=>G.y>=2?1:0;
function losClear(x0,z0,x1,z1,lv){
  for(const c of cols){if(c.lv!==null&&c.lv!==lv)continue;
    let tmin=0,tmax=1;const dx=x1-x0,dz=z1-z0;
    for(const [p,d,a,b] of [[x0,dx,c.x0,c.x1],[z0,dz,c.z0,c.z1]]){
      if(Math.abs(d)<1e-6){if(p<a||p>b){tmin=2;break;}}else{let t1=(a-p)/d,t2=(b-p)/d;if(t1>t2){const t=t1;t1=t2;t2=t;}tmin=Math.max(tmin,t1);tmax=Math.min(tmax,t2);if(tmin>tmax)break;}}
    if(tmin<=tmax&&tmin<=1&&tmax>=0&&tmin!==2)return false;}
  return true;
}
function startWarn(finale){
  G.mode='warn';G.t=0;G.warnDur=finale?3.5:rnd(6,8);G.finale=!!finale;G.inspected=false;
  const pn=nearestNode(player.x,player.z,player.y);
  let cand=NODES.map((n,i)=>i).filter(i=>Math.abs(NODES[i].y-player.y)<1.5&&Math.hypot(NODES[i].x-player.x,NODES[i].z-player.z)>(finale?13:17));
  if(!cand.length)cand=NODES.map((n,i)=>i).filter(i=>Math.abs(NODES[i].y-player.y)<1.5);
  const sp=cand[Math.floor(Math.random()*cand.length)];G.x=NODES[sp].x;G.z=NODES[sp].z;G.y=NODES[sp].y;G.path=[];G.pi=0;
  radioStatic();startMusicBox();if(difficulty!=='ghost')showNote(tr('radio'),4);glitch=.8;
}
function startPatrol(){
  G.mode='patrol';G.t=0;figure.visible=true;stopMusicBox();
  const a=nearestNode(G.x,G.z,G.y),near=nearestNode(player.x,player.z,player.y);
  let p=bfs(a,near);
  const extra=shuffle(NODES.map((n,i)=>i).filter(i=>Math.abs(NODES[i].y-G.y)<1.5)).slice(0,2);
  extra.forEach(e=>{const last=p[p.length-1];p=p.concat(bfs(last,e).slice(1));});
  G.path=p;G.pi=0;SFX.stinger();
}
function startChase(){G.mode='chase';G.t=0;G.lost=0;SFX.scream();glitch=1;$('redF').style.opacity=fxOn?.35:0;setTimeout(()=>{$('redF').style.opacity=0;},350);}
function ghostLeave(){G.mode='leave';G.t=0;}
function endEncounter(){G.mode='idle';figure.visible=false;stopMusicBox();G.nextWarn=G.finale?9999:rnd(50,75)-Math.min(25,(mins-60)/12);}

/* ---- "Puppet": radio berbunyi 1 minit → wajib sembunyi; ia berpatroli semua bilik yang
   TIDAK berkunci, dan menyemak semula bilik yang baru dibuka kuncinya. Nampak pemain yang
   tak sembunyi → kejar terus → sentuh = kalah serta-merta. ---- */
let lockdown=false,lockdownT=0,lockdownCd=0,puppetChase=false,puppetQueue=[],puppetPath=[],puppetPi=0,puppetLookT=0;
function startLockdown(){
  if(difficulty==='ghost')return; // Ghost: tiada puppet
  if(lockdown||G.mode==='chase'||G.mode==='warn')return;
  lockdown=true;lockdownT=(difficulty==='hard'||difficulty==='nightmare')?1e9:60;puppetChase=false;puppetLookT=0;puppetPath=[];puppetPi=0;
  G.mode='locked';figure.visible=true;
  let cand=NODES.map((n,i)=>i).filter(i=>Math.hypot(NODES[i].x-player.x,NODES[i].z-player.z)>14);
  if(!cand.length)cand=NODES.map((n,i)=>i);
  const sp=cand[Math.floor(Math.random()*cand.length)];G.x=NODES[sp].x;G.z=NODES[sp].z;G.y=NODES[sp].y;G.face=0;
  puppetQueue=shuffle(Object.keys(rooms));
  radioStatic();startMusicBox();
  showNote(lang==='ms'?'Radio berbunyi... ia akan berpatroli selama seminit. SEMBUNYI SEKARANG!':'The radio is playing... it will patrol for a minute. HIDE NOW!',6);
  $('lockHud').style.display='block';
}
function endLockdown(){lockdown=false;figure.visible=false;stopMusicBox();$('lockHud').style.display='none';G.mode='idle';G.nextWarn=rnd(55,85);}
function pickPuppetRoom(depth){
  depth=depth||0;
  while(puppetQueue.length){const id=puppetQueue.shift(),r=rooms[id];if(r.door&&r.door.locked)continue;return r.node;}
  if(depth>3){const lv=G.y>=2?1:0;return lvNodes[lv][3];} // semua terkunci buat masa ini — kembali ke koridor tengah
  puppetQueue=shuffle(Object.keys(rooms));return pickPuppetRoom(depth+1);
}
function updateLockdown(dt){
  lockdownT-=dt;if(lockdownT<=0){endLockdown();return;}
  $('lockHud').textContent=(lang==='ms'?'IA BERPATROLI — ':'IT IS PATROLLING — ')+(lockdownT>999?'':Math.ceil(lockdownT)+'s');
  const same=Math.abs(G.y-player.y)<2,dist=Math.hypot(G.x-player.x,G.z-player.z);
  if(!player.hidden&&same){
    const range=flashOn?10:6.5;
    if(!puppetChase&&(dist<2.2||(dist<range&&losClear(G.x,G.z,player.x,player.z,player.lv)))){puppetChase=true;SFX.stinger();glitch=1;}
  }
  if(puppetChase&&(player.hidden||!same||dist>26))puppetChase=false;
  let tx,tz,ty;
  if(puppetChase&&losClear(G.x,G.z,player.x,player.z,player.lv)){tx=player.x;tz=player.z;ty=G.y;puppetPath=[];}
  else if(puppetChase){if(!puppetPath.length||puppetPi>=puppetPath.length){puppetPath=bfs(nearestNode(G.x,G.z,G.y),nearestNode(player.x,player.z,player.y));puppetPi=0;}
    const n=NODES[puppetPath[puppetPi]];tx=n.x;tz=n.z;ty=n.y;if(Math.hypot(n.x-G.x,n.z-G.z)<.4)puppetPi++;}
  else if(puppetLookT>0){puppetLookT-=dt;figure.rotation.y+=dt*1.1;tx=G.x;tz=G.z;ty=G.y;}
  else{
    if(!puppetPath.length||puppetPi>=puppetPath.length){const an=nearestNode(G.x,G.z,G.y),bn=pickPuppetRoom();puppetPath=bfs(an,bn);puppetPi=0;}
    const n=puppetPath[puppetPi]!==undefined?NODES[puppetPath[puppetPi]]:null;
    if(n){tx=n.x;tz=n.z;ty=n.y;}else{tx=G.x;tz=G.z;ty=G.y;}
  }
  if(difficulty!=='normal'&&!puppetChase&&puppetLookT<=0&&Math.random()<dt*.04)puppetLookT=rnd(2,4); // Hard/Nightmare: kadang-kadang berhenti
  const dx=tx-G.x,dz=tz-G.z,dy=ty-G.y,dl=Math.hypot(dx,dz,dy)||1,speed=puppetChase?(difficulty==='nightmare'?4.4:3.3):2.0;
  if(!puppetChase&&puppetLookT<=0&&dl<.4&&puppetPi<puppetPath.length){puppetPi++;if(puppetPi>=puppetPath.length)puppetLookT=rnd(1.6,3);} // "semak semua arah"
  else{const s=Math.min(speed*dt,dl);G.x+=dx/dl*s;G.z+=dz/dl*s;G.y+=dy/dl*s;
    if(Math.abs(dx)+Math.abs(dz)>.01){const tgt=Math.atan2(dx,dz);let diff=((tgt-G.face+Math.PI*3)%(Math.PI*2))-Math.PI;G.face+=diff*Math.min(1,dt*8);}}
  figure.position.set(G.x,G.y,G.z);figure.rotation.y=G.face;
  G.stepT-=dt;if(G.stepT<=0){G.stepT=puppetChase?.3:.7;if(dist<24)SFX.gstep({x:G.x,y:G.y,z:G.z,lv:G.y>=2?1:0});}
  if(puppetChase&&same&&dist<1.15)caught();
  if(player.hidden&&gaspFlag>0&&same&&dist<4&&Math.random()<.6*dt*2)caught(); // mengah berhampiran semasa ia berpatroli = bahaya
}
function checkLockdownTrigger(dt){
  if(difficulty==='ghost'||lockdown||G.mode!=='idle'||!inBuilding())return; // Ghost: tiada puppet
  lockdownCd-=dt;if(lockdownCd<=0){startLockdown();lockdownCd=difficulty==='normal'?rnd(70,110):rnd(100,150);}
}
function updateGhost(dt){
  if(lockdown)return; // peristiwa "Puppet" ambil alih sepenuhnya — lihat updateLockdown
  const inB=inBuilding();
  if(G.mode==='idle'){if(G.glimpseT>0){G.glimpseT-=dt;if(G.glimpseT<=0)figure.visible=false;}if(inB&&!player.hidden){G.nextWarn-=dt;if(G.nextWarn<=0&&!inSafe()){if(difficulty==='ghost')ghostGlimpse();else startWarn(false);}}return;}
  G.t+=dt;
  if(G.mode==='warn'){surgeNear(dt,G.x,G.z);if(G.t>=G.warnDur){if(G.finale){startPatrol();startChase();}else startPatrol();}return;}
  const same=Math.abs(G.y-player.y)<2;
  const dist=Math.hypot(G.x-player.x,G.z-player.z);
  // gerak sepanjang laluan
  let speed=G.mode==='chase'?(G.finale?3.1:3.7):1.7;
  if(G.mode==='leave')speed=2.4;
  const tn=G.path[G.pi]!==undefined?NODES[G.path[G.pi]]:null;
  if(G.mode==='chase'){
    G.alertCd-=dt;
    if(G.alertCd<=0){G.alertCd=.7;const a=nearestNode(G.x,G.z,G.y),b=nearestNode(player.x,player.z,player.y);G.path=bfs(a,b);G.pi=0;}
  }
  let tx,tz,ty;
  if(G.mode==='chase'&&same&&(dist<6||!G.path.length||G.pi>=G.path.length)&&losClear(G.x,G.z,player.x,player.z,player.lv)){tx=player.x;tz=player.z;ty=G.y;}
  else if(tn){tx=tn.x;tz=tn.z;ty=tn.y;}
  else{tx=player.x;tz=player.z;ty=G.y;}
  const dx=tx-G.x,dz=tz-G.z,dy=ty-G.y,dl=Math.hypot(dx,dz,dy)||1;
  if(dl<.4&&tn&&G.pi<G.path.length){G.pi++;}
  else{const s=Math.min(speed*dt,dl);G.x+=dx/dl*s;G.z+=dz/dl*s;G.y+=dy/dl*s;
    if(Math.abs(dx)+Math.abs(dz)>.01){
      // putaran dihalusi (ambil laluan terpendek di sekeliling bulatan) — elak "snap" serta-merta
      const target=Math.atan2(dx,dz);let diff=((target-G.face+Math.PI*3)%(Math.PI*2))-Math.PI;
      G.face+=diff*Math.min(1,dt*(G.mode==='chase'?10:5));
    }}
  figure.position.set(G.x,G.y,G.z);figure.rotation.y=G.face;figure.updateMatrix();figure.matrixAutoUpdate=true;
  G.stepT-=dt;if(G.stepT<=0){G.stepT=G.mode==='chase'?.32:.85;if(dist<24)SFX.gstep({x:G.x,y:G.y,z:G.z,lv:G.y>=2?1:0});}
  surgeNear(dt,G.x,G.z);
  // patrol tamat
  if(G.mode==='patrol'&&G.pi>=G.path.length&&difficulty==='ghost'&&same&&dist<16){G.path=bfs(nearestNode(G.x,G.z,G.y),nearestNode(player.x,player.z,player.y));G.pi=0;}
  if(G.mode==='patrol'&&G.pi>=G.path.length&&G.t>3)ghostLeave();
  if(G.mode==='leave'){const far=dist>22||!same;if(G.t>4&&far||G.t>14)endEncounter();}
  // pengesanan
  if(G.mode==='patrol'&&same&&!player.hidden){
    const range=(flashOn?11:7)+(sprint?4:0);
    const ang=Math.atan2(player.x-G.x,player.z-G.z),da=Math.abs(((ang-G.face+Math.PI*3)%(Math.PI*2))-Math.PI);
    if(dist<2.4||(dist<range&&da<1.3&&losClear(G.x,G.z,player.x,player.z,player.lv))||(difficulty==='ghost'&&dist<6&&losClear(G.x,G.z,player.x,player.z,player.lv)))startChase();
  }
  if(G.mode==='chase'){
    if(player.hidden){G.mode='patrol';G.t=0;G.path=bfs(nearestNode(G.x,G.z,G.y),nearestNode(player.x,player.z,player.y));G.pi=0;}
    else if(same&&dist<1.05)caught();
    else if(!G.finale){if(same&&losClear(G.x,G.z,player.x,player.z,player.lv))G.lost=0;else G.lost+=dt;if(G.lost>6||dist>30){G.mode='patrol';G.t=0;}}
  }
  // loker: kelibat memeriksa
  if(player.hidden&&!G.inspected&&same&&(dist<2.8||gaspFlag>0)&&(G.mode==='patrol'||G.mode==='chase')){
    G.inspected=true;
    const chance=gaspFlag>0?.85:(holdingBreath?.12:.4); // mengah = sangat bahaya; tahan nafas = jauh lebih selamat
    if(Math.random()<chance)setTimeout(()=>{if(state==='playing'&&player.hidden)caught();},1600);
  }
}
function surgeNear(dt,x,z){G.surgeT-=dt;if(G.surgeT<=0){G.surgeT=.7;for(const l of lamps){if(!l.safe&&Math.hypot(l.x-x,l.z-z)<9&&Math.abs(l.y-G.y-3)<3.5)l.kill=.4+Math.random()*.6;}}}
function caughtOld(){if(state!=='playing')return;SFX.scream();SFX.stinger();$('redF').style.opacity=fxOn?.9:0;glitch=1;state='over';player.hidden=false;$('hideOv').style.display='none';setTimeout(()=>{$('redF').style.opacity=0;endGame('caught');},1400);}
const deathLight=new THREE.PointLight(0xffd8c8,0,4,1.4);scene.add(deathLight);
const isChasing=()=>state==='playing'&&(G.mode==='chase'||(lockdown&&puppetChase));
let animT=0,beatT=0,beatN=0,dieT=0,dieYaw=0,dieFrom=0,dieSnd=0;
function animateFigure(dt,attack){
  animT+=dt;const k=Math.min(1,dt*7),chase=attack||isChasing();
  figure.userData.arms.forEach(a=>{const sw=Math.sin(animT*(chase?11:3.2)+(a.side>0?Math.PI:0));
    const rx=chase?-1.35+sw*.18:sw*.42,rz=a.side*(attack?-.12:chase?.12:.07),ex=chase?-.35+Math.sin(animT*17+a.side)*.12:-.12-Math.max(0,sw)*.2;
    a.p.rotation.x+=(rx-a.p.rotation.x)*k;a.p.rotation.z+=(rz-a.p.rotation.z)*k;a.el.rotation.x+=(ex-a.el.rotation.x)*k;});
  const twitch=Math.sin(animT*2.3)>.93?.45:0,tilt=chase?.3+Math.sin(animT*23)*.06:twitch;
  figure.userData.head.forEach(h=>h.rotation.z+=(tilt-h.rotation.z)*Math.min(1,dt*14));
  figure.rotation.z=Math.sin(animT*(chase?9:2.6))*(chase?.05:.025);
}
function chaseFx(dt){
  const c=isChasing();
  const fov=c&&fxOn?82:72;if(Math.abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix();}
  if(!c){beatT=0;return;}
  if(fxOn){cam.position.x+=rnd(-.018,.018);cam.position.y+=Math.abs(Math.sin(animT*10))*.05;cam.rotation.z=Math.sin(animT*10)*.018;}
  beatT-=dt;if(beatT<=0){beatT=.24;beatN++;tone(beatN%2?52:44,.2,1.3,'sine',30);noise(.08,.5,'lowpass',200);
    if(beatN%8===0){tone(466,.4,.4,'sawtooth',440);tone(494,.4,.4,'sawtooth',520);}if(beatN%4===0)noise(.35,.3,'bandpass',900,500);}
}
function caught(){
  if(state!=='playing')return;state='dying';dieT=0;dieSnd=0;player.hidden=false;forcedExit=false;closePanels();showUI(false);stopMusicBox();
  ['hideOv','breathHud','lockHud','note'].forEach(i=>$(i).style.display='none');$('prompt').textContent='';
  if(holdGain&&AC)holdGain.gain.setTargetAtTime(0,AC.currentTime,.05);
  const known=figure.visible&&Math.hypot(figure.position.x-player.x,figure.position.z-player.z)>.3;
  dieFrom=yaw;dieYaw=known?Math.atan2(player.x-figure.position.x,player.z-figure.position.z):yaw+Math.PI*.6;
  figure.visible=true;SFX.stinger();
}
function updateDeath(dt){
  dieT+=dt;const turn=Math.min(1,dieT/.45),e=turn*turn*(3-2*turn);
  const diff=((dieYaw-dieFrom+Math.PI*3)%(Math.PI*2))-Math.PI;yaw=dieFrom+diff*e;
  const lunge=clamp((dieT-.35)/.35,0,1),dist=1.9-1.35*lunge*lunge,fx=-Math.sin(dieYaw),fz=-Math.cos(dieYaw);
  figure.position.set(player.x+fx*dist,player.y-.25*lunge,player.z+fz*dist);figure.rotation.y=Math.atan2(-fx,-fz);
  animateFigure(dt,dieT>.3);
  const chok=clamp((dieT-.8)/1.8,0,1),amp=fxOn?(dieT>.7?.05*(1-chok*.7):.006):0;
  cam.position.set(player.x+rnd(-amp,amp),player.y+1.58-chok*.3+rnd(-amp,amp),player.z+rnd(-amp,amp));
  cam.rotation.set(.12+chok*.28+rnd(-amp,amp),yaw+rnd(-amp,amp),chok*.35+rnd(-amp,amp));
  deathLight.position.set(player.x+fx*.1,player.y+1.7,player.z+fz*.1);deathLight.intensity=1.6*(Math.sin(dieT*47)>-.4?1:.1)*(1-chok);
  if(dieSnd===0&&dieT>.65){dieSnd=1;SFX.scream();SFX.thud();}
  if(dieSnd>=1&&dieSnd<5&&dieT>.8+dieSnd*.38){noise(.3,1.1,'bandpass',700-dieSnd*100,250);thump();dieSnd++;}
  $('redF').style.opacity=fxOn&&dieT>.7?.25+Math.sin(dieT*9)*.12:0;$('fadeBlk').style.opacity=chok;
  if(dieT>2.8){$('redF').style.opacity=0;$('fadeBlk').style.opacity=0;deathLight.intensity=0;figure.visible=false;endGame('caught');}
}
function ghostGlimpse(){ // Ghost: kelibat sekilas sahaja — tak mengejar, tak menangkap
  G.nextWarn=rnd(18,32);
  const a=yaw+rnd(-1.1,1.1),d=rnd(6,9),x=player.x-Math.sin(a)*d,z=player.z-Math.cos(a)*d;
  if(!free(x,z,player.lv))return;
  figure.position.set(x,player.lv*4,z);figure.rotation.y=Math.atan2(player.x-x,player.z-z);figure.visible=true;G.glimpseT=rnd(.5,.8);SFX.whisper();
}
function onGotB(){if(lockdown)endLockdown();G.finale=true;if(difficulty!=='ghost'&&(G.mode==='idle'||G.mode==='leave'||G.mode==='patrol')){figure.visible=false;startWarn(true);}showNote(tr('gotKey')(tr('keys').B)+'\n'+tr('radio'),5);}

/* ================= STATE / PEMAIN ================= */
let state='menu',t0=0,glitch=0,noteTimer=0,flashOn=false,flicker=0,moving=false,stepT=0,insideK=0,eyeY=1.6,menuT=0,lastHour=1,mins=60,evtTimer=0,nextEvt=14;
let camYaw=0,camPitch=0,bobA=.007,yaw=0,pitch=0,hideLk=null,gframe=0,gacc=0;
const player={x:16,z:-9,y:0,lv:0,hidden:false};
const kb={w:0,a:0,s:0,d:0},joy={active:false,id:-1,x:0,y:0,cx:0,cy:0},look={active:false,id:-1,x:0,y:0};
function showNote(s,sec){const n=$('note');n.textContent=s;n.style.display='block';noteTimer=sec;}
const inBuilding=()=>player.x>-28&&player.x<28&&player.z>-40&&player.z<-16;
const inSafe=()=>player.x<-13&&player.x>-27&&player.z<-2&&player.z>-12;
function free(x,z,lv){
  if(x<-27.6||x>27.6||z<-48||z>6.5)return false;
  for(let i=0;i<cols.length;i++){const c=cols[i];if(c.lv!==null&&c.lv!==lv)continue;if(x>c.x0-.33&&x<c.x1+.33&&z>c.z0-.33&&z<c.z1+.33)return false;}
  return true;
}
function movePlayer(dt){
  if(player.hidden||panelOpen||forcedExit){moving=false;return;}
  let jx=joy.x,jy=joy.y;if(!joy.active){jx=kb.d-kb.a;jy=kb.w-kb.s;}
  const mag=Math.hypot(jx,jy);if(mag<.12){moving=false;sprintTick(dt,false);return;}
  moving=true;const k=Math.min(1,mag)/mag;jx*=k;jy*=k;
  const run=sprint&&!exhausted&&stam>0;sprintTick(dt,run);
  const sy=Math.sin(yaw),cy=Math.cos(yaw),wx=cy*jx-sy*jy,wz=-sy*jx-cy*jy,sp=(run?5.4*(1+lvlRun*.06):3.3*(1+lvlSpeed*.04))*dt;
  const nx=player.x+wx*sp,nz=player.z+wz*sp;
  if(free(nx,player.z,player.lv))player.x=nx;if(free(player.x,nz,player.lv))player.z=nz;
}
function sprintTick(dt,run){if(run){stam=Math.max(0,stam-22*(1-lvlStam*.1)*(traitStam?.75:1)*dt);if(stam<=0)exhausted=true;}else{stam=Math.min(100,stam+14*(1+lvlStam*.1)*dt);if(exhausted&&stam>35)exhausted=false;}}
function updateLevel(){if(player.x>SX0&&player.x<SX1&&player.z>SZ0&&player.z<SZ1){player.y=clamp((player.x-SX0)/(SX1-SX0)*4,0,4);player.lv=player.y>=2?1:0;}else player.y=player.lv*4;}
let breathO2=100,holdingBreath=false,breathT=0,gaspFlag=0;
function hideIn(it){if(player.hidden)return;incStat('locker');camYaw=Math.PI;camPitch=0;/*sync*/player.hidden=true;hideLk=it;player.x=it.lx;player.z=it.lz+.05;player.y=it.lv*4;player.lv=it.lv;flashOn=false;yaw=Math.PI;pitch=0;$('hideOv').style.transform='';$('hideOv').style.display='block';SFX.creak();showNote(tr('hidden'),2.5);G.inspected=false;
  breathO2=100;holdingBreath=false;breathT=rnd(1.4,2.2);gaspFlag=0;
  ['bAct','bLight','bRun','bJour','hotbar','hbActs'].forEach(i=>$(i).style.display='none');['bExit','bBreath'].forEach(i=>$(i).style.display='flex');$('breathHud').style.display='block';
}
function unhide(){if(!player.hidden)return;player.hidden=false;player.z=-26.95;$('hideOv').style.display='none';SFX.creak();hideLk=null;holdingBreath=false;
  ['bAct','bLight','bRun','bJour','hotbar'].forEach(i=>$(i).style.display='flex');['bExit','bBreath'].forEach(i=>$(i).style.display='none');$('breathHud').style.display='none';updateHotbarUI();
}
$('bExit').addEventListener('pointerdown',e=>{e.stopPropagation();unhide();});
$('bBreath').addEventListener('pointerdown',e=>{e.stopPropagation();if(breathO2>2)holdingBreath=true;});
$('bBreath').addEventListener('pointerup',e=>{e.stopPropagation();holdingBreath=false;});
$('bBreath').addEventListener('pointercancel',e=>{e.stopPropagation();holdingBreath=false;});
function updateBreath(dt){
  if(!player.hidden){holdingBreath=false;if(holdGain&&AC)holdGain.gain.setTargetAtTime(0,AC.currentTime,.3);return;}
  if(holdingBreath&&breathO2>0){
    breathO2=Math.max(0,breathO2-dt*30);
    // bunyi tegang tahan nafas — makin kuat/gelisah bila oksigen makin rendah
    if(holdGain&&AC)holdGain.gain.setTargetAtTime(.02+(1-breathO2/100)*.05,AC.currentTime,.25);
    if(breathO2<=0){holdingBreath=false;startForcedExit();}
  }else{
    breathO2=Math.min(100,breathO2+dt*16);
    breathT-=dt;if(breathT<=0){breathT=rnd(1.6,2.4);SFX.breath();}
    if(holdGain&&AC)holdGain.gain.setTargetAtTime(0,AC.currentTime,.3);
  }
  gaspFlag=Math.max(0,gaspFlag-dt);
  $('breathHud').textContent=(lang==='ms'?'NAFAS ':'BREATH ')+Math.round(breathO2)+'%';
}

/* ---- Animasi paksa bila oksigen habis: tolak pintu loker → tercungap-cungap →
   menoleh kiri → menoleh kanan. Sama ada ancaman benar-benar muncul (dan membunuh)
   bergantung kepada sama ada ia sebenarnya berhampiran ketika oksigen habis — bukan
   rawak buta, supaya ia tak terasa tak adil bila tiada apa-apa pun berdekatan. ---- */
let forcedExit=false,forcedT=0,forcedPhase=0;
const forced={threat:false,baseYaw:0,dir:1};
function startForcedExit(){
  if(forcedExit||state!=='playing')return;
  forcedExit=true;forcedT=0;forcedPhase=0;
  player.hidden=false;player.z=-26.95;showUI(false); // keluar dari kotak perlanggaran loker (dulu tersangkut)
  $('hideOv').style.transform='translateX(-102%)';setTimeout(()=>{if(!player.hidden)$('hideOv').style.display='none';},700);SFX.slam();
  forced.baseYaw=yaw;forced.dir=Math.random()<.5?-1:1;
  forced.threat=figure.visible&&Math.hypot(figure.position.x-player.x,figure.position.z-player.z)<9&&Math.abs(figure.position.y-player.y)<2.5;
  SFX.gaspBreath();
}
function forcedPan(dt,dur,fromYaw,toYaw,bobAmt){
  forcedT+=dt;const k=clamp(forcedT/dur,0,1),e=k*k*(3-2*k);
  yaw=lerp(fromYaw,toYaw,e);const sh=.018;
  cam.position.set(player.x+rnd(-sh,sh),player.y+1.55+Math.sin(forcedT*16)*bobAmt,player.z+.08+rnd(-sh,sh));
  cam.rotation.set(Math.sin(forcedT*13)*.018,yaw,0);
  return k>=1;
}
function updateForcedExit(dt){
  if(forcedPhase===0){ // keluar loker, cungap-cungap di tempat
    if(Math.random()<dt*2.4)SFX.gaspBreath();
    if(forcedPan(dt,1.0,forced.baseYaw,forced.baseYaw,.04)){forcedPhase=1;forcedT=0;}
  }else if(forcedPhase===1){ // menoleh pertama
    if(forcedPan(dt,1.3,forced.baseYaw,forced.baseYaw+forced.dir*.95,.02)){forcedPhase=2;forcedT=0;}
  }else if(forcedPhase===2){ // menoleh kedua (arah bertentangan) — di sinilah ancaman mungkin terdedah
    if(forced.threat&&forcedT/1.3>.55&&!figure.visible){
      figure.visible=true;const a=yaw;figure.position.set(player.x-Math.sin(a)*2.6,player.y,player.z-Math.cos(a)*2.6);figure.rotation.y=a+Math.PI;
      glitch=1;SFX.stinger();
      for(let i=0;i<5;i++)setTimeout(()=>surge(player.x,player.z,20,.12),i*90); // lampu berkelip laju
    }
    if(forcedPan(dt,1.3,forced.baseYaw+forced.dir*.95,forced.baseYaw-forced.dir*.95,.02)){
      if(forced.threat){forcedPhase=3;forcedT=0;SFX.scream();}
      else{forcedExit=false;showUI(true);showNote(lang==='ms'?'...Tiada apa-apa di sana.':'...Nothing there.',2.5);}
    }
  }else if(forcedPhase===3){ // ia menerkam
    forcedT+=dt;cam.rotation.set(Math.sin(forcedT*30)*.03,yaw,0);
    if(forcedT>.45)caught();
  }
}
function doAction(){
  if(state!=='playing'||panelOpen||forcedExit)return;
  if(player.hidden){unhide();return;}
  const it=nearestItem();if(it)it.use();
}
function toggleLight(){if(state!=='playing'||player.hidden||panelOpen||forcedExit)return;if(battery<=.5&&!flashOn)return;flashOn=!flashOn;if(flashOn)incStat('light');SFX.click();}
$('bAct').addEventListener('pointerdown',e=>{e.stopPropagation();doAction();});
$('bLight').addEventListener('pointerdown',e=>{e.stopPropagation();toggleLight();});
$('bRun').addEventListener('pointerdown',e=>{e.stopPropagation();sprint=true;});
$('bRun').addEventListener('pointerup',e=>{e.stopPropagation();sprint=false;});$('bRun').addEventListener('pointercancel',e=>{e.stopPropagation();sprint=false;});
const joyEl=$('joy'),knob=$('knob');
joyEl.addEventListener('pointerdown',e=>{joy.active=true;joy.id=e.pointerId;const r=joyEl.getBoundingClientRect();joy.cx=r.left+r.width/2;joy.cy=r.top+r.height/2;joy.max=r.width/2;joyEl.setPointerCapture(e.pointerId);e.preventDefault();});
joyEl.addEventListener('pointermove',e=>{if(!joy.active||e.pointerId!==joy.id)return;let dx=e.clientX-joy.cx,dy=e.clientY-joy.cy;const m=joy.max,l=Math.hypot(dx,dy);if(l>m){dx=dx/l*m;dy=dy/l*m;}joy.x=dx/m;joy.y=-dy/m;knob.style.transform=`translate(${dx}px,${dy}px)`;});
function endJoy(e){if(e.pointerId!==joy.id)return;joy.active=false;joy.x=0;joy.y=0;knob.style.transform='none';}
joyEl.addEventListener('pointerup',endJoy);joyEl.addEventListener('pointercancel',endJoy);
addEventListener('pointerdown',e=>{
  if(cutActive&&!cutHold)return;if(cutActive&&cutHold){advanceAfterCutscene();return;}
  if(e.target.closest('.ctl,.ov,.panel'))return;look.active=true;look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY;});
addEventListener('pointermove',e=>{if(!look.active||e.pointerId!==look.id)return;const dx=e.clientX-look.x,dy=e.clientY-look.y;look.x=e.clientX;look.y=e.clientY;
  if(state!=='playing'||player.hidden||forcedExit)return;yaw-=dx*.006*sens;pitch-=dy*.006*sens;pitch=clamp(pitch,-1.2,1.2);});
addEventListener('pointerup',e=>{if(e.pointerId===look.id)look.active=false;});addEventListener('pointercancel',e=>{if(e.pointerId===look.id)look.active=false;});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();
  if(k==='w'||e.key==='ArrowUp')kb.w=1;if(k==='s'||e.key==='ArrowDown')kb.s=1;if(k==='a'||e.key==='ArrowLeft')kb.a=1;if(k==='d'||e.key==='ArrowRight')kb.d=1;
  if(k==='e')doAction();if(k==='f')toggleLight();if(e.key==='Shift')sprint=true;});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();
  if(k==='w'||e.key==='ArrowUp')kb.w=0;if(k==='s'||e.key==='ArrowDown')kb.s=0;if(k==='a'||e.key==='ArrowLeft')kb.a=0;if(k==='d'||e.key==='ArrowRight')kb.d=0;if(e.key==='Shift')sprint=false;});
document.addEventListener('pointerdown',e=>{const t=e.target&&e.target.closest?e.target.closest('button,.btn,.hb,.opt,.ico,.osFile'):null;if(t&&!t.disabled&&AC&&!['bAct','bLight','bRun'].includes(t.id))SFX.tap();},true);
addEventListener('pointerdown',()=>{if(state==='menu'&&$('menu').classList.contains('show')&&menuMusic.paused)menuMusic.play().catch(()=>{});initAudio();if(AC&&AC.state==='suspended')AC.resume();});

/* ================= PERISTIWA AMBIEN ================= */
const props=[];
function mkProp(kind,x,z,lv){let g,y;if(kind==='chair'){g=new THREE.BoxGeometry(.45,.9,.45);y=.45;}else if(kind==='bin'){g=new THREE.CylinderGeometry(.25,.2,.7,8);y=.35;}else{g=new THREE.BoxGeometry(.5,.3,.4);y=.15;}
  const m=new THREE.Mesh(g,P(kind==='bin'?0x565a5c:0x7a6648));m.position.set(x,lv*4+y,z);m.userData.home=m.position.clone();m.userData.lv=lv;m.castShadow=true;scene.add(m);props.push(m);}
mkProp('chair',-3,-25,0);mkProp('bin',14,-24.8,0);mkProp('book',3,-21,0);mkProp('chair',20,-25.2,0);
mkProp('chair',-6,-25,1);mkProp('bin',14,-24.8,1);mkProp('book',-3,-21,1);mkProp('chair',3,-25.3,1);
function evtProp(){
  let best=null,bd=1e9;for(const p of props){if(p.userData.anim)continue;const dx=p.position.x-player.x,dz=p.position.z-player.z,d=dx*dx+dz*dz+Math.abs(p.userData.lv-player.lv)*400;if(d<bd){bd=d;best=p;}}
  if(!best||bd>400)return false;
  const fwd=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),dir=new THREE.Vector3(best.position.x-player.x,0,best.position.z-player.z).normalize();
  if(fwd.dot(dir)<.2&&Math.random()<.5){best.position.x+=rnd(-1.2,1.2);best.position.z=clamp(best.position.z+rnd(-.8,.8),-27.5,-23.8);return true;}
  const ty=['fly','topple','slide'][Math.floor(Math.random()*3)],from=best.position.clone(),to=from.clone();let spin=0;
  if(ty==='topple'){to.x+=rnd(-.6,.6);spin=Math.PI/2;}if(ty==='slide')to.x+=rnd(-2,2);if(ty==='fly'){to.x+=rnd(-1.5,1.5);spin=rnd(-6,6);}
  to.z=clamp(to.z,-27.4,-23.8);best.userData.anim={t:0,dur:ty==='fly'?1:.5,ty,from,to,spin};glitch=Math.max(glitch,.3);return true;
}
function updateProps(dt){for(const p of props){const a=p.userData.anim;if(!a)continue;a.t+=dt;const k=Math.min(1,a.t/a.dur);p.position.lerpVectors(a.from,a.to,k);
  if(a.ty==='fly')p.position.y+=Math.sin(k*Math.PI)*1.3;if(a.spin){p.rotation.z=a.spin*k;if(a.ty==='fly')p.rotation.y=a.spin*k;}
  if(k>=1){delete p.userData.anim;if(Math.hypot(p.position.x-player.x,p.position.z-player.z)<25)SFX.thud({x:p.position.x,y:p.position.y,z:p.position.z,lv:p.userData.lv});}}}
function surge(x,z,r,t){for(const l of lamps){if(l.safe)continue;if(Math.hypot(l.x-x,l.z-z)<r)l.kill=t*rnd(.6,1);}}
// jumpscare sebenar: saat sunyi (muzik direndahkan oleh quietThen) → kejutan kuat + kelip skrin merah
function jumpscare(near){
  const p=near?{x:player.x+rnd(-3,3),y:player.y,z:player.z+rnd(-3,3),lv:player.lv}:null;
  SFX.scream();SFX.stinger();glitch=1;
  if(fxOn){$('redF').style.opacity=.55;setTimeout(()=>{$('redF').style.opacity=0;},220);}
  surge(player.x,player.z,18,1.6);
}
function ambientEvents(dt){
  if(inSafe()||G.mode!=='idle')return;
  evtTimer+=dt;if(evtTimer<nextEvt)return;evtTimer=0;
  // selang dipendekkan supaya kejutan lebih kerap, tapi masih berselang-seli dengan saat tenang
  nextEvt=inBuilding()?rnd(6,11):rnd(10,16);const r=Math.random();
  if(inBuilding()){
    if(r<.22){radioStatic();quietThen(.7,()=>SFX.metal());}
    else if(r<.4)SFX.knock({x:rnd(-18,18),y:4,z:-27,lv:1});
    else if(r<.55){SFX.whisper();surge(player.x,player.z,12,1.2);}
    else if(r<.82)quietThen(rnd(5,7),()=>jumpscare(true));
    else{SFX.metal();surge(player.x,player.z,14,1.6);}
  }else{if(r<.5)SFX.metal();else SFX.whisper();}
}

/* ================= LAMPU & CAHAYA ================= */
function updateLamps(dt,t){
  const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,c=[];
  for(const o of lamps){let v=1;
    if(o.dead||(difficulty==='nightmare'&&!o.safe))v=0;else if(o.kill>0){o.kill-=dt;v=0;}
    else{const a=Math.sin(t*7.3+o.ph)+Math.sin(t*19.1+o.ph*1.7)+Math.sin(t*2.9+o.ph*.6);let tg=1;
      if(o.flk){if(a>1.25)tg=.05;else if(a>.65)tg=.5;}
      tg*=.9+.1*Math.sin(t*31+o.ph*3);o.sv=o.sv===undefined?1:o.sv+(tg-o.sv)*Math.min(1,dt*24);v=o.sv;}
    o.v=v;o.mat.color.copy(o.base).multiplyScalar(.12+.88*v);
    if(v>.05){const dx=o.x-cx,dz=o.z-cz,dy=(o.y-cy)*2.2;o.d2=dx*dx+dz*dz+dy*dy;if(o.d2<900)c.push(o);}}
  c.sort((a,b)=>a.d2-b.d2);
  for(let i=0;i<pool.length;i++){const l=pool[i],o=c[i];if(o){l.position.set(o.x,o.y,o.z);l.color.setHex(o.col);l.intensity=o.int*o.v;l.distance=o.dist;}else l.intensity=0;}
}
function updateLighting(dt){
  insideK+=((inBuilding()?1:0)-insideK)*Math.min(1,dt*3);scene.fog.far=36;
  hemi.intensity=lerp(.4,.14,insideK);moonL.intensity=lerp(.32,0,insideK);amb.intensity=lerp(.18,.3,insideK);
  if(state==='playing'&&flashOn&&battery>0)battery=Math.max(0,battery-dt*.5);
  if(battery<=0)flashOn=false;
  if(flicker>0){flicker-=dt;flash.intensity=0;return;}
  if(!flashOn||player.hidden){flash.intensity=0;return;}
  if((inBuilding()&&Math.random()<dt*.06)||(battery<15&&Math.random()<dt*2))flicker=.2+Math.random()*.4;
  flash.intensity=2.1*(.92+Math.random()*.08)*(battery<15?.6:1);
}
function updateEyes(dt){
  if(!hasEyes||difficulty!=='normal'||state!=='playing'){const e=$('eyesF');if(e.style.opacity!=='0')e.style.opacity=0;return;}
  const active=figure.visible||lockdown||G.mode!=='idle';
  const d=active?Math.hypot(G.x-player.x,G.z-player.z)+Math.abs(G.y-player.y)*3:999;
  const k=clamp(1-(d-2)/18,0,1);
  $('eyesF').style.opacity=k*(fxOn?.5:.25);
  if(fxOn&&k>.04){cam.position.x+=rnd(-1,1)*k*.03;cam.position.y+=rnd(-1,1)*k*.025;cam.position.z+=rnd(-1,1)*k*.03;}
}
function updateAmbience(dt,t){
  if(silence>0)silence-=dt;
  if(!AC)return;
  if(silence>0){
    // "backsound" penuh disenyapkan (bukan sekadar muzik) — supaya kesunyian terasa sebelum kejutan
    windGain.gain.setTargetAtTime(.015,AC.currentTime,.4);fanGain.gain.setTargetAtTime(.005,AC.currentTime,.4);
    if(droneGain)droneGain.gain.setTargetAtTime(.01,AC.currentTime,.4);if(dissDroneGain)dissDroneGain.gain.setTargetAtTime(.004,AC.currentTime,.4);
  }else{
    windGain.gain.setTargetAtTime(.12+.06*Math.sin(t*.25)-(inBuilding()?.07:0),AC.currentTime,.5);
    fanGain.gain.setTargetAtTime(inBuilding()?.05:0,AC.currentTime,.8);
    if(droneGain)droneGain.gain.setTargetAtTime(.05,AC.currentTime,.5);
  }
  const gd=figure.visible?Math.hypot(G.x-player.x,G.z-player.z):999;
  let tn=0;if(G.mode==='warn')tn=.5;else if(figure.visible)tn=clamp(1-gd/16,0,1);if(G.mode==='chase')tn=1;
  tension+=(tn-tension)*Math.min(1,dt*2.5);
  const stat=(G.mode==='warn'?.55:0)+(figure.visible?clamp(1-gd/14,0,1)*.7:0);
  statGain.gain.setTargetAtTime(stat*(.7+.3*Math.random()),AC.currentTime,.08);
  mus.bus.gain.setTargetAtTime(mus.on?(silence>0?.08:.9):0,AC.currentTime,.25);
  if(tension>.35){hbT-=dt;const rate=lerp(1.1,2.8,tension);if(hbT<=0){hbT=1/rate;thump();}}
}
let tension=0;

/* ================= CUTSCENE ================= */
let cutActive=false,cutHold=false,cutT=0,cutStep=0,gateShut=false;
const cutKF=[
  {pos:[0,1.5,20],rot:[0,0],dur:.001,cap:null},
  {pos:[0,1.4,7],rot:[0,0],dur:3.4,cap:'cut1'},
  {pos:[9,1.5,-2],rot:[0,-1.1],dur:2.4,cap:null},
  {pos:[14.5,1.5,-6.5],rot:[0,-1.1],dur:1.8,cap:'cut2'},
  {pos:[14.5,1.5,-6.5],rot:[-.03,2.15],dur:1.4,cap:'cut3'},
  {pos:[14.5,1.5,-6.5],rot:[.02,1.03],dur:2.2,cap:'cut4'}
];
function startCutscene(){cutActive=true;cutHold=false;cutT=0;cutStep=0;gateShut=false;gateL.rotation.y=OPEN;gateR.rotation.y=-OPEN;$('fadeBlk').style.opacity=0;document.body.classList.add('menuMode');$('caption').style.display='none';$('capHint').style.display='none';}
function advanceAfterCutscene(){cutActive=false;$('caption').style.display='none';$('capHint').style.display='none';actuallyStartGame();}
function cutUpdate(dt){
  const kf=cutKF[cutStep],prev=cutKF[Math.max(0,cutStep-1)];cutT+=dt;
  const k=Math.min(1,cutT/Math.max(.001,kf.dur)),e=k*k*(3-2*k);
  cam.position.set(lerp(prev.pos[0],kf.pos[0],e),lerp(prev.pos[1],kf.pos[1],e),lerp(prev.pos[2],kf.pos[2],e));
  cam.rotation.set(lerp(prev.rot[0],kf.rot[0],e),lerp(prev.rot[1],kf.rot[1],e),0);
  if(cutStep>=4&&!gateShut){gateShut=true;gateL.rotation.y=0;gateR.rotation.y=0;SFX.clang();}
  if(kf.cap){$('caption').style.display='block';$('caption').textContent=tr(kf.cap);}
  if(k>=1){cutStep++;cutT=0;if(cutStep>=cutKF.length){cutHold=true;$('capHint').style.display='block';$('capHint').textContent=tr('tapCont');cutStep=cutKF.length-1;return;}if(!cutKF[cutStep].cap)$('caption').style.display='none';}
}

/* ================= ALIRAN PERMAINAN ================= */
keyItems.A.kind='key';keyItems.L.kind='key';backKeys.forEach(k=>k.kind='key');batItems.forEach(b=>b.kind='bat');brownItems.forEach(b=>b.kind='brown');
function resetWorld(){
  camYaw=1.03;camPitch=.02;
  exitCodeOk=false;
  player.x=14.5;player.z=-8.5;player.y=0;player.lv=0;player.hidden=false;yaw=1.03;pitch=.02;eyeY=1.6;$('hideOv').style.display='none';
  holdingBreath=false;breathO2=100;gaspFlag=0;$('breathHud').style.display='none';['bExit','bBreath'].forEach(i=>$(i).style.display='none');
  forcedExit=false;forcedPhase=0;$('hideOv').style.transform='';cam.fov=72;cam.updateProjectionMatrix();$('fadeBlk').style.opacity=0;$('redF').style.opacity=0;dieT=0;
  resetLocks();
  looseSigns.forEach(o=>{o.state=0;o.t=0;o.g.rotation.x=0;o.g.position.y=o.y0;});
  redHave.length=0;boxNotes.length=0;brownRead.clear();smallClues.clear();
  have.A=have.L=have.S=have.B=false;digits.fill(null);frags.fill(null);docsRead.clear();cabOpen=false;exitOpened=false;battery=100;stam=100;exhausted=false;sprint=false;
  gateL.rotation.y=0;gateR.rotation.y=0;if(!cols.includes(gateCol))cols.push(gateCol);
  doors.forEach(d=>{d.locked=!!d.key||d.type==='dial'||d.type==='riddle'||d.type==='sealed';setDoor(d,false);d.a=d.ta=0;d.v=0;d.g.rotation.y=0;});
  props.forEach(p=>{delete p.userData.anim;p.position.copy(p.userData.home);p.rotation.set(0,0,0);});
  lamps.forEach(l=>{l.kill=0;});figure.visible=false;G.mode='idle';G.nextWarn=70;G.finale=false;stopMusicBox();
  lockdown=false;lockdownCd=rnd(80,120);puppetChase=false;puppetQueue=[];puppetPath=[];$('lockHud').style.display='none';
  flashOn=false;flicker=0;glitch=0;tension=0;lastHour=1;mins=60;
  hot[0]=hot[1]=null;stackArr=[[],[]];hotSel=-1;thrown.length=0;Object.assign(pcState,{kb:false,mouse:false,box:false,red:false,white:false,filled:false});pdfRead.clear();syncComputer();
  newRun();closePanels();$('note').style.display='none';
}
function showUI(on){$('cross').style.display='none';document.body.classList.toggle('menuMode',!on);['joy','bAct','bLight','bRun','bJour','hotbar','bHome'].forEach(i=>$(i).style.display=on?'flex':'none');['bExit','bBreath','hbActs'].forEach(i=>$(i).style.display='none');$('breathHud').style.display='none';if(on)updateHotbarUI();}
function actuallyStartGame(){state='playing';if(difficulty==='hard'||difficulty==='nightmare')startLockdown();t0=performance.now();evtTimer=0;nextEvt=14;$('menu').classList.remove('show');$('endOv').classList.remove('show');showUI(true);showNote(tr('intro'),6);}
function startGame(){nights=LIVES[difficulty];menuMusic.pause();initAudio();if(AC.state==='suspended')AC.resume();setMusic(false);resetWorld();startCutscene();}
/* ---- kriteria siap: semua pintu (kecuali yang dikunci dari dalam) dibuka, semua nota diambil, semua fail dibaca ---- */
function isComplete(){
  const doorsOk=doors.filter(d=>d.type!=='sealed').every(d=>!d.locked);
  const notesOk=redItems.every(x=>!x.active)&&brownItems.every(x=>!x.active)&&clueItems.every(x=>!x.active);
  return doorsOk&&notesOk&&boxNotes.length>=6&&pdfRead.size>=6;
}
let outroT=0,outroRead=false,outroFolk=[];
function startOutro(){
  state='outro';outroT=0;outroRead=pdfRead.size>0;closePanels();showUI(false);stopMusicBox();
  ['hideOv','breathHud','lockHud','note','hbActs','hotbar','cross'].forEach(i=>$(i).style.display='none');$('prompt').textContent='';
  SFX.slam();outroFolk=[];
  if(outroRead){outroFolk=[makeFolk(1.05,true),makeFolk(.72,false)];
    outroFolk[0].position.set(-.9,0,-41.4);outroFolk[1].position.set(.1,0,-41.2);
    outroFolk.forEach(f=>{f.rotation.y=Math.PI;f.visible=false;scene.add(f);});}
}
function updateOutro(dt){
  outroT+=dt;const t=outroT,P0=-45.6;
  if(t<2.3){                                   // lari keluar melalui pintu belakang
    const z=lerp(-38.5,P0,t/2.3);
    cam.position.set(Math.sin(t*16)*.02,1.55+Math.abs(Math.sin(t*9))*.07,z);cam.rotation.set(.05,0,Math.sin(t*9)*.025);
    if(Math.random()<dt*3)SFX.gaspBreath();
    return;
  }
  if(t<3.2){                                   // berhenti, toleh ke belakang
    const e=clamp((t-2.3)/.9,0,1),ee=e*e*(3-2*e);
    cam.position.set(0,1.55,P0);cam.rotation.set(.02,lerp(0,Math.PI,ee),0);return;
  }
  const T3=outroRead?4.7:3.2;
  if(outroRead&&t<T3){                         // Joe & Maryana melambai
    cam.position.set(0,1.55,P0);cam.rotation.set(.02,Math.PI,0);
    if(!outroFolk[0].visible){outroFolk.forEach(f=>f.visible=true);SFX.whisper();}
    outroFolk.forEach((f,i)=>{f.position.y=Math.sin(t*2+i)*.01;f.userData.arm.rotation.z=-2.5+Math.sin(t*7+i)*.35;});
    return;
  }
  const u=t-T3;                                // pandang ke depan semula, lari ke dalam hutan
  if(u<.8){const e=u/.8;cam.position.set(0,1.55,P0);cam.rotation.set(.02,lerp(Math.PI,0,e),0);}
  else if(u<2.8){const z=lerp(P0,-60,(u-.8)/2);cam.position.set(Math.sin(u*14)*.02,1.55+Math.abs(Math.sin(u*10))*.08,z);cam.rotation.set(.04,0,Math.sin(u*10)*.02);
    if(Math.random()<dt*2.5)SFX.gaspBreath();}
  else{$('fadeBlk').style.opacity=clamp((u-2.8)/.8,0,1);
    if(u>3.7){outroFolk.forEach(f=>scene.remove(f));outroFolk=[];$('fadeBlk').style.opacity=0;endGameFinal('win');}}
}
function endGame(kind){
  if(kind==='win'&&state==='playing'){startOutro();return;}
  if(kind==='caught'){nights--;if(nights>0){retryRun();return;}kind='lives';}
  endGameFinal(kind);
}
function endGameFinal(kind){
  state='over';showUI(false);closePanels();stopMusicBox();lockdown=false;['lockHud','breathHud','hideOv','note'].forEach(i=>$(i).style.display='none');$('prompt').textContent='';let t,b;
  const n=docsRead.size;
  let coinMsg='';
  if(kind==='win'){const base=difficulty==='ghost'?25:50,ok=isComplete(),delta=base+(ok?25:-9);coins=Math.max(0,coins+delta);pWins++;incStatWin();saveProgress();
    coinMsg=(lang==='ms'?(ok?'Lengkap sepenuhnya! +25 cit bonus. ':'Tidak lengkap. -9 cit. '):(ok?'Fully completed! +25 coin bonus. ':'Incomplete. -9 coins. '))+(lang==='ms'?'Jumlah: ':'Total: ')+coins+' cit';
    const E=ENDS[lang];if(pdfRead.size>=6){t=E.nice[0];b=E.nice[1];}else{t=E.good[0];b=E.good[1];}}
  else if(kind==='lives'){const E=ENDS[lang];t=E.lives[0];b=E.lives[1];}else{const E=ENDS[lang];t=E.time[0];b=E.time[1];}
  $('endTxt').textContent=t+'\n\n'+b+'\n\n'+tr('docsRead')+': '+n+'/8'+(coinMsg?'\n\n'+coinMsg:'');$('endOv').classList.add('show');
}
function toMenu(){state='menu';resetWorld();menuMusic.currentTime=0;menuMusic.play().catch(()=>{});gateL.rotation.y=OPEN;gateR.rotation.y=-OPEN;const gi=cols.indexOf(gateCol);if(gi>=0)cols.splice(gi,1);setMusic(true);showUI(false);$('menu').classList.add('show');}
let difficulty='normal',brightV=1;
function applyDiffText(){$('diffTitle').textContent=tr('diffTitle');$('dGhostT').textContent=tr('dGhostT');$('dGhostS').textContent=tr('dGhostS');$('dNormT').textContent=tr('dNormT');$('dNormS').textContent=tr('dNormS');$('bDiffBack').textContent=tr('diffBack');}
applyDiffText();
$('bStart').onclick=()=>{
  if(!selDiff){$('diffDesc').textContent=lang==='ms'?'Pilih kesukaran dahulu sebelum mula.':'Choose a difficulty before starting.';return;}
  difficulty=selDiff;$('menu').classList.remove('show');$('warn').classList.add('show');};
$('bDiffGhost').onclick=()=>{difficulty='ghost';$('diff').classList.remove('show');showSynopsis();};
$('bDiffNormal').onclick=()=>{difficulty='normal';$('diff').classList.remove('show');showSynopsis();};
$('bDiffBack').onclick=()=>{$('diff').classList.remove('show');$('menu').classList.add('show');};
function radioStatic(){if(difficulty!=='ghost')SFX.static_();}
$('bSet').onclick=()=>{$('menu').classList.remove('show');$('settings').classList.add('show');};
$('bUpg').onclick=()=>{$('menu').classList.remove('show');renderUpgrades();$('upg').classList.add('show');};
$('bUpgBack').onclick=()=>{$('upg').classList.remove('show');$('menu').classList.add('show');};
function showSynopsis(){$('synBody').innerHTML=tr('synP').map(p=>'<p>'+p+'</p>').join('');$('synop').classList.add('show');}
$('bSynGo').onclick=()=>{$('synop').classList.remove('show');$('warn').classList.add('show');};
$('bBack').onclick=()=>{$('settings').classList.remove('show');$('menu').classList.add('show');};
$('bGo').onclick=()=>{$('warn').classList.remove('show');startGame();};
$('bRetry').onclick=()=>{$('endOv').classList.remove('show');$('warn').classList.add('show');};
$('bMenu').onclick=()=>{$('endOv').classList.remove('show');toMenu();};

/* ================= GRAIN ================= */
const gc=$('grain'),gx=gc.getContext('2d');
setInterval(()=>{const id=gx.createImageData(gc.width,gc.height);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}gx.putImageData(id,0,0);},110);

/* ================= LOOP ================= */
let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  gacc+=dt;gframe++;if(gframe>=120){const avg=gacc/gframe;gacc=0;gframe=0;if(avg>.045&&qual>0){qual--;$('qual').value=qual;applyQuality();}}
  doors.forEach(d=>{d.v=d.v||0;d.v+=((d.ta-d.a)*38-d.v*11)*dt;d.a+=d.v*dt;d.g.rotation.y=d.a;});
  if(gamePaused){R.render(scene,cam);requestAnimationFrame(frame);return;}
  if(cutActive){if(!cutHold)cutUpdate(dt);updateLamps(dt,t);}
  else if(state==='dying'){updateDeath(dt);updateLighting(dt);flash.intensity=0;}
  else if(state==='outro'){updateOutro(dt);updateLamps(dt,t);flash.intensity=0;}
  else if(state==='playing'){
    if(!forcedExit)movePlayer(dt);updateLevel();
    eyeY+=(player.y+1.6-eyeY)*Math.min(1,dt*10);
    if(AC&&AC.listener){AC.listener.setPosition(cam.position.x,cam.position.y,cam.position.z);AC.listener.setOrientation(-Math.sin(yaw),0,-Math.cos(yaw),0,1,0);}
    cam.rotation.z=0;
    if(forcedExit){updateForcedExit(dt);}
    else if(player.hidden){cam.position.set(player.x,player.y+1.55,player.z+.2);cam.rotation.set(0,Math.PI,0);}
    else{
      // kamera diperhalus: pandangan mengekor sasaran dengan lembut, bob langkah & pernafasan saat diam
      const dyaw=((yaw-camYaw+Math.PI*3)%(Math.PI*2))-Math.PI;camYaw+=dyaw*Math.min(1,dt*16);camPitch+=(pitch-camPitch)*Math.min(1,dt*16);
      bobA+=((moving?.034:.007)-bobA)*Math.min(1,dt*4);
      const bob=moving?Math.sin(t*9)*bobA:Math.sin(t*1.5)*bobA;
      cam.position.set(player.x+Math.sin(t*.7)*.004,eyeY+bob,player.z);cam.rotation.set(camPitch+Math.sin(t*1.1)*.003,camYaw,Math.sin(t*9)*(moving?.006:0));
    }
    if(moving){stepT-=dt;if(stepT<=0){stepT=(sprint&&!exhausted)?.3:.52;SFX.step();}}
    updateProps(dt);updateLooseSigns(dt);updateLocks(dt);updateChests(dt);updateThrown(dt);updateComputer(dt,t);updateChairs(dt);
    if(!forcedExit){if(lockdown)updateLockdown(dt);else updateGhost(dt);checkLockdownTrigger(dt);ambientEvents(dt);}
    updateLighting(dt);updateAmbience(dt,t);updateBreath(dt);animateFigure(dt,forcedPhase===3&&forcedExit);chaseFx(dt);updateEyes(dt);
    if(noteTimer>0){noteTimer-=dt;if(noteTimer<=0)$('note').style.display='none';}
    keyItems.A.mesh.rotation.y+=dt*2;keyItems.L.mesh.rotation.y+=dt*2;backKeys.forEach(k=>k.mesh.rotation.y+=dt*2);
    let pr='',aimOn=false;if(player.hidden)pr='[ACTION] '+tr('pUnhide');else{const it=nearestItem();if(it){pr='[ACTION] '+it.label();aimOn=true;}}
    $('cross').style.display=(!player.hidden&&!forcedExit&&!panelOpen)?'block':'none';$('cross').classList.toggle('on',aimOn);
    $('prompt').textContent=panelOpen?'':pr;
    mins=60+(now-t0)/1000*.3;const h=Math.floor(mins/60),m=Math.floor(mins%60);
    $('tm').textContent='AM '+h+':'+p2(m);$('dot').style.opacity=Math.floor(now/500)%2?.15:1;
    if(h>lastHour){lastHour=h;SFX.bell();glitch=.8;surge(player.x,player.z,20,1.5);}
    const nk=['A','L','S'].filter(x=>have[x]).length;
    $('st1').textContent=tr('keyL_')?'':((lang==='ms'?'BELAKANG ':'BACK KEYS ')+backCount()+'/5  '+(lang==='ms'?'BILIK ':'ROOM ')+nk+'/3  '+(lang==='ms'?'NOTA ':'DOCS ')+docsRead.size+'/8');
    $('st2').textContent='MALAM '+nights+'/'+LIVES[difficulty]+'   '+(inSafe()?T[lang].fragSrc&&(lang==='ms'?'ZON SELAMAT  ':'SAFE ZONE  '):'')+(lang==='ms'?'LAMPU ':'LIGHT ')+Math.round(battery)+'%  '+(lang==='ms'?'TENAGA ':'STAMINA ')+Math.round(stam)+'%';
    if(player.z<-46)endGame('win');else if(mins>=420&&state==='playing')endGame('time');
  }else{
    updateLighting(dt);menuScene(dt,t);updateLamps(dt,t);
  }
  if(cutActive)updateLighting(dt);
  updateDecay(dt,t);updateStrands(t);
  glitch=Math.max(0,glitch-dt*2.5);
  if(fxOn){canvas.style.transform=glitch>.3?`translate(${rnd(-5,5)}px,0)`:'';canvas.style.filter=(glitch>.4?'saturate(2.2) contrast(1.35) hue-rotate(18deg) ':'')+`brightness(${brightV})`;}
  else{canvas.style.transform='';canvas.style.filter=`brightness(${brightV})`;}
  if(state!=='playing')updateLamps(dt,t);else updateLamps(dt,t);
  wLit.forEach((m,i)=>{m.emissiveIntensity=.35+.25*Math.sin(t*(1.5+i))+(Math.random()<.02?-.3:0);});
  R.render(scene,cam);
  requestAnimationFrame(frame);
}
applyQuality();
cam.position.set(14.5,1.6,-8.5);cam.rotation.set(.02,1.03,0);showUI(false);

/* ===================== MENU BARU ===================== */
let nights=3;
const LIVES={ghost:3,normal:3,hard:3,nightmare:2};
const DESC={ms:{ghost:'Tiada puppet dan tiada radio. Hanya kelibat sekilas. 3 malam.',normal:'Puppet muncul bila radio berbunyi (1 minit). Tertangkap: tolak 1 malam. Sampai 7 pagi: kalah.',hard:'Puppet sentiasa berpatroli dan kadang berhenti. Nampak kamu: kejar sehingga hilang dari pandangan. 3 malam.',nightmare:'Tiada lampu bilik. Puppet sentiasa berpatroli dan lebih laju. 2 malam.'},
 en:{ghost:'No puppet, no radio. Only brief apparitions. 3 nights.',normal:'Puppet appears when the radio plays (1 min). Caught: lose 1 night. 7 AM: loss.',hard:'Puppet patrols constantly and sometimes pauses. Spots you: chases until out of sight. 3 nights.',nightmare:'No room lights. Puppet patrols constantly and runs faster. 2 nights.'}};
const SYN={ms:'Anda penyiasat yang menceroboh sekolah terbiar. Pintu belakang berkunci. Cari kunci dan bongkar rahsia sebelum 7 pagi.',en:'You sneak into an abandoned school. The back door is locked. Find the keys and uncover the secret before 7 AM.'};
const ENDS={ms:{good:['ENDING 1 — BAIK','Anda keluar sebelum 7 pagi, tetapi fail cerita misteri masih belum dibaca sepenuhnya.'],
  lives:['ENDING 2 — KALAH','Anda tertangkap tiga kali. Malam terakhir berakhir di tangan Puppet.'],
  time:['ENDING 3 — KALAH KEDUA','Jam menunjukkan 7 pagi. Anda masih di dalam sekolah.'],
  nice:['ENDING 4 — BAIK SEKALI','Anda keluar dengan kebenaran lengkap daripada fail cerita misteri di komputer perpustakaan.'],
  secret:['ENDING 5 — RAHSIA','Akan datang.']},
 en:{good:['ENDING 1 — GOOD','You got out before 7 AM, but the case files remain unread.'],
  lives:['ENDING 2 — DEFEAT','You were caught three times. The last night ended in the Puppet\'s hands.'],
  time:['ENDING 3 — DEFEAT','The clock reads 7 AM. You are still inside the school.'],
  nice:['ENDING 4 — VERY GOOD','You leave with the full truth from the case files on the library computer.'],
  secret:['ENDING 5 — SECRET','Coming soon.']}};
const PFP=[
 '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#2a2018"/><circle cx="12" cy="9" r="4" fill="#c9b78a"/><path d="M4 24c1-6 15-6 16 0z" fill="#3a2a1a"/></svg>',
 '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#18222a"/><circle cx="12" cy="10" r="5" fill="#8fa8b8"/><rect x="6" y="16" width="12" height="8" fill="#2a3a44"/></svg>',
 '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#241416"/><rect x="6" y="6" width="12" height="12" fill="#7a3a2a"/><circle cx="12" cy="12" r="2" fill="#f0e6c8"/></svg>',
 '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#142014"/><path d="M12 3l8 4v10l-8 4-8-4V7z" fill="#4a6a3a"/></svg>'];
const ICO={home:'<svg viewBox="0 0 24 24"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
 skin:'<svg viewBox="0 0 24 24"><path d="M8 3 4 6v4l3 1v10h10V11l3-1V6l-4-3-2 2h-2z"/></svg>',
 misi:'<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.3l6-.7z"/></svg>'};
const PUP_SK=[{c:0x050505,n:'Hitam'},{c:0x3a0a0a,n:'Merah tua'},{c:0x2c2c30,n:'Kelabu'}];
const PL_SK=[{c:0xffd9a0,n:'Kuning'},{c:0xa8e8ff,n:'Biru'},{c:0xffb070,n:'Oren'}];
const MTYPES=[['note',[1,3,6,10,15],'Kumpul nota','Collect notes'],['drawer',[1,2,3,4,5],'Buka laci','Open drawers'],
 ['locker',[1,3,5,8,12],'Sembunyi dalam loker','Hide in a locker'],['throw',[1,3,5,8,12],'Baling barang','Throw items'],
 ['door',[1,3,6,9,12],'Buka pintu','Open doors'],['pc',[1,2,3,4,5],'Pasang peralatan komputer','Connect computer parts'],
 ['light',[1,5,10,20,30],'Hidupkan lampu suluh','Turn on the flashlight'],['bat',[1,2,3,4,6],'Ambil bateri','Pick up batteries'],
 ['read',[1,2,3,4,6],'Baca fail komputer','Read computer files'],['win',[1,2,3,5,8],'Menang (keluar sekolah)','Win (escape the school)']];
const MISSIONS=[];
MTYPES.forEach(([k,tiers,ms,en])=>tiers.forEach(t=>MISSIONS.push({key:k,target:t,ms:ms+' ('+t+')',en:en+' ('+t+')'})));
function incStat(k){mStats[k]=(mStats[k]||0)+1;saveProgress();}
function incStatWin(){saveProgress();}
function mStat(k){return k==='read'?pdfRead.size:k==='win'?pWins:(mStats[k]||0);}
function missionBlock(){let b=0;while(b<9&&MISSIONS.slice(b*5,b*5+5).every(m=>mStat(m.key)>=m.target))b++;return b;}
function renderMissions(){
  const b=missionBlock(),L=lang==='ms';
  $('misiBlk').textContent=(L?'Blok ':'Block ')+(b+1)+' / 10';
  $('misiList').innerHTML=MISSIONS.slice(b*5,b*5+5).map(m=>{const v=mStat(m.key),ok=v>=m.target;
    return '<div class="mrow'+(ok?' done':'')+'"><span>'+(ok?'✔ ':'')+(L?m.ms:m.en)+'</span><span>'+Math.min(v,m.target)+'/'+m.target+'</span></div><div class="mbar"><i style="width:'+Math.min(100,v/m.target*100)+'%"></i></div>';}).join('');
}
function applySkins(){
  const pl=SKN.player[playerSkin];
  traitQuiet=/quiet|both/.test(pl.tr||'');traitStam=/stam|both/.test(pl.tr||'');
  flash.color.setHex(pl.light);
  const col=SKN.puppet[puppetSkin].c;
  figure.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&PUPC.includes(o.material.color.getHex()))o.material.color.setHex(col);});
}
function closePanelsMenu(){skinLoop=0;['pProf','pSkin','pMisi','upg','settings'].forEach(i=>{const e=$(i);if(e)e.classList.remove('show');});}
function backToMenu(){closePanelsMenu();$('menu').classList.add('show');menuLabels();}
function openProf(){closePanelsMenu();$('menu').classList.remove('show');$('pProf').classList.add('show');menuLabels();}
let selDiff=null,skinLoop=0,skinModel='puppet',skinObj=null,skinR=null,skinS=null,skinC=null;
let skinLastW=0,skinLastH=0,skinRafId=0;
function skinInit(){
  if(skinR)return;
  const cv=$('skCanvas');
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();skinR=null;skinRafId=0;},false);
  skinR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:false});skinR.setPixelRatio(1);
  skinR.setClearColor(0x0b0f18,1);skinLastW=0;skinLastH=0;
  skinS=new THREE.Scene();skinS.add(new THREE.AmbientLight(0xffffff,.75));
  const d=new THREE.DirectionalLight(0xffffff,.9);d.position.set(2,3,4);skinS.add(d);
  skinC=new THREE.PerspectiveCamera(32,1,.1,50);skinC.position.set(0,1.25,5.4);skinC.lookAt(0,1.05,0);
}
function skinBuild(){
  if(skinObj){skinS.remove(skinObj);skinObj=null;}
  const i=skinSel[skinModel];
  if(skinModel==='puppet'){
    skinObj=figure.clone(true);skinObj.visible=true;const col=SKN.puppet[i].c;
    skinObj.traverse(o=>{if(o.isMesh){o.material=o.material.clone();if(o.material.color&&PUPC.includes(o.material.color.getHex()))o.material.color.setHex(col);}});
  }else{
    const it=SKN.player[i];skinObj=makeHuman(1,it.pal);
    const g=glow(it.light,.9);g.position.set(.36,.92,.2);skinObj.add(g);
  }
  skinObj.rotation.set(0,Math.PI*.18,0);skinObj.position.set(0,-.05,0);skinS.add(skinObj);
  $('mbPup').classList.toggle('on',skinModel==='puppet');$('mbPl').classList.toggle('on',skinModel==='player');
  $('skPupT').style.display=skinModel==='puppet'?'block':'none';$('skPup').style.display=skinModel==='puppet'?'flex':'none';
  $('skPlT').style.display=skinModel==='player'?'block':'none';$('skPl').style.display=skinModel==='player'?'flex':'none';
  renderSkinList();
}
function renderSkinList(){
  const L=lang==='ms',list=SKN[skinModel],own=owned[skinModel],eq=skinModel==='puppet'?puppetSkin:playerSkin,sel=skinSel[skinModel];
  const target=skinModel==='puppet'?$('skPup'):$('skPl');
  target.style.flexDirection='column';target.style.alignItems='stretch';target.style.gap='2px';
  target.innerHTML=list.map((it,i)=>{const isOwn=own.includes(i),isEq=i===eq;
    const label=isEq?(L?'Dipakai':'Equipped'):(isOwn||it.p===0)?(L?'Pakai':'Equip'):(L?'Beli '+it.p+' cit':'Buy '+it.p+' coins');
    const dis=isEq||(!isOwn&&it.p>coins)?' disabled':'';
    return '<div class="skc'+(i===sel?' sel':'')+'" data-i="'+i+'"><div class="skn">'+it.n+'</div><div class="skt">'+it.t+'</div><button class="skb" data-i="'+i+'"'+dis+'>'+label+'</button></div>';}).join('');
  target.querySelectorAll('.skc').forEach(c=>c.onclick=e=>{if(e.target.closest('.skb'))return;skinSel[skinModel]=+c.dataset.i;skinBuild();});
  target.querySelectorAll('.skb').forEach(b=>b.onclick=()=>skinAct(skinModel,+b.dataset.i));
}
function skinAct(model,i){
  const it=SKN[model][i],own=owned[model];
  if(!own.includes(i)){if(it.p>coins)return;coins-=it.p;own.push(i);SFX.unlock();}
  if(model==='puppet')puppetSkin=i;else playerSkin=i;
  skinSel[model]=i;applySkins();saveProgress();skinBuild();menuLabels();
}
function skinTick(){
  if(!skinLoop){skinRafId=0;return;}
  if(!skinR){skinInit();skinBuild();}
  const c=$('skCanvas'),w=c.clientWidth,h=c.clientHeight;
  // setSize hanya bila saiz berubah (setSize setiap bingkai mengosongkan kanvas)
  if(w&&h&&(w!==skinLastW||h!==skinLastH)){skinR.setSize(w,h,false);skinC.aspect=w/h;skinC.updateProjectionMatrix();skinLastW=w;skinLastH=h;}
  if(skinObj)skinObj.rotation.y+=.012;
  skinR.render(skinS,skinC);
  skinRafId=requestAnimationFrame(skinTick);
}
function openSkin(){
  closePanelsMenu();$('menu').classList.remove('show');$('pSkin').classList.add('show');
  skinInit();skinBuild();menuLabels();
  skinLoop=1;if(!skinRafId)skinRafId=requestAnimationFrame(skinTick); // satu gelung sahaja
}
$('bSkinX').onclick=()=>backToMenu();
$('mbPup').onclick=()=>{skinModel='puppet';skinBuild();};
$('mbPl').onclick=()=>{skinModel='player';skinBuild();};
function openMisi(){closePanelsMenu();$('menu').classList.remove('show');$('pMisi').classList.add('show');renderMissions();}
function retryRun(){
  $('endOv').classList.remove('show');state='menu';showUI(false);
  resetWorld();startCutscene();
}
function menuLabels(){
  $('prompt').textContent='';const L=lang==='ms',k=L?'ms':'en';
  $('sub').textContent=SYN[k];
  $('dtGhost').textContent='EXPLORATION';$('dtNorm').textContent='NORMAL';$('dtHard').textContent='HARD';$('dtNight').textContent='NIGHTMARE';
  ['dtGhost','dtNorm','dtHard','dtNight'].forEach((id,i)=>$(id).classList.toggle('on',['ghost','normal','hard','nightmare'][i]===selDiff));
  $('diffDesc').textContent=selDiff?DESC[k][selDiff]:(L?'Pilih kesukaran. Tekan dua kali untuk batal.':'Choose a difficulty. Double-tap to cancel.');
  $('bStart').textContent=L?'Mula':'Start';
  $('hbHome').innerHTML=ICO.home;$('bHome').innerHTML=ICO.home;$('bResume').textContent=L?'Sambung':'Resume';$('bBackHome').textContent=L?'Balik ke Home':'Back Home';$('bSet').innerHTML=ICO.gear;$('bUpg').innerHTML=ICO.up;$('hbSkin').innerHTML=ICO.skin;$('hbMisi').innerHTML=ICO.misi;
  $('pfpBox').innerHTML=PFP[pfpI];
  $('pNameT').textContent=pName;
  $('pStatT').textContent=pWins+(L?' menang  ·  ':' wins  ·  ')+coins+(L?' cit':' coins');
  $('tProf').textContent=L?'Profil':'Profile';$('tSkin').textContent=L?'Skin':'Skins';$('tMisi').textContent=L?'Misi':'Missions';
  $('skPupT').textContent=L?'Skin Puppet':'Puppet skin';$('skPlT').textContent=L?'Skin Pemain':'Player skin';
  $('bProfBack').textContent=L?'Kembali':'Back';$('bMisiBack').textContent=L?'Kembali':'Back';$('mbPup').textContent=L?'Puppet':'Puppet';$('mbPl').textContent=L?'Pemain':'Player';$('tSkin').textContent=L?'Skin':'Skins';
  $('inName').placeholder=L?'Nama pemain':'Player name';
  $('pfpList').innerHTML=PFP.map((x,i)=>'<div class="pfp'+(i===pfpI?' on':'')+'" data-i="'+i+'">'+x+'</div>').join('');
  $('pfpList').querySelectorAll('.pfp').forEach(e=>e.onclick=()=>{pfpI=+e.dataset.i;saveProgress();menuLabels();});
  $('inName').value=pName;
  $('profStat').textContent=(L?'Menang: ':'Wins: ')+pWins+'   ·   '+(L?'Cit: ':'Coins: ')+coins;
  renderSkinList();
  renderMissions();
  $('diffDesc').textContent=selDiff?DESC[k][selDiff]:(L?'Pilih kesukaran. Tekan dua kali untuk batal.':'Choose a difficulty. Double-tap to cancel.');
}
$('inName').oninput=e=>{pName=(e.target.value||'Pemain').slice(0,14);$('pNameT').textContent=pName;saveProgress();};
$('bProfBack').onclick=()=>backToMenu();$('bMisiBack').onclick=()=>backToMenu();
$('hbHome').onclick=()=>backToMenu();
$('hbSkin').onclick=()=>openSkin();$('hbMisi').onclick=()=>openMisi();
$('bSet').onclick=()=>{closePanelsMenu();$('menu').classList.remove('show');$('settings').classList.add('show');};
$('bUpg').onclick=()=>{closePanelsMenu();$('menu').classList.remove('show');renderUpgrades();$('upg').classList.add('show');};
$('bBack').onclick=()=>backToMenu();
function pickDiff(k){selDiff=(selDiff===k)?null:k;menuLabels();}
$('dtGhost').onclick=()=>pickDiff('ghost');$('dtNorm').onclick=()=>pickDiff('normal');
$('dtHard').onclick=()=>pickDiff('hard');$('dtNight').onclick=()=>pickDiff('nightmare');
$('pProf').addEventListener('click',e=>{if(e.target.id==='pProf')backToMenu();});

menuLabels();applySkins();

/* ===== JEDA DALAM PERMAINAN: ikon home → tetapan + Resume / Back Home ===== */
let gamePaused=false;
function openPause(){
  if(state!=='playing'||cutActive||forcedExit||outroT>0)return;
  gamePaused=true;$('settings').classList.add('show');$('pauseBtns').style.display='flex';
}
function resumeGame(){gamePaused=false;$('settings').classList.remove('show');$('pauseBtns').style.display='none';}
function backHome(){
  selDiff=null;$('prompt').textContent='';gamePaused=false;$('settings').classList.remove('show');$('pauseBtns').style.display='none';
  $('endOv').classList.remove('show');$('warn').classList.remove('show');
  state='menu';resetWorld();showUI(false);
  $('menu').classList.add('show');menuLabels();
  try{menuMusic.currentTime=0;menuMusic.play();}catch(e){}
}
$('bHome').addEventListener('pointerdown',e=>{e.stopPropagation();openPause();});
$('bResume').onclick=()=>resumeGame();
$('bBackHome').onclick=()=>backHome();
$('bBack').onclick=()=>{if(gamePaused)resumeGame();else backToMenu();};

/*TEST_HOOK*/
requestAnimationFrame(frame);
