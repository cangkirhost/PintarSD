/* Bank soal pelajaran kelas 1–2 (selain Matematika & Bahasa Inggris).
   Format soal tulis: [pertanyaan, jawaban, 'salah1|salah2|salah3', penjelasan, emoji]
   w = bobot: makin besar makin sering muncul di Misi campuran. */
window.SOAL=(()=>{
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const opts=(a,c,n=4)=>shuffle([a,...shuffle([...new Set(c)].filter(x=>x!==a)).slice(0,n-1)]);
const pic=e=>`<div class="pic" aria-hidden="true">${e}</div>`;
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* soal tulis biasa */
const list=L=>()=>{const x=pick(L);return{q:x[0],a:x[1],opts:opts(x[1],x[2].split('|')),explain:x[3]||'',html:x[4]?pic(x[4]):''}};
/* benar/salah: [pernyataan, benar?, penjelasan] */
const tf=L=>()=>{const x=pick(L);return{q:x[0],a:x[1]?'Benar':'Salah',opts:['Benar','Salah'],hint:'Benar atau salah?',explain:x[2]}};
/* golongkan ke salah satu pilihan tetap: [soal, jawaban, penjelasan] */
const sort=(ask,cats,L)=>()=>{const x=pick(L);return{q:ask.replace('*',x[0]),a:x[1],opts:cats.slice(),explain:x[2]}};
const mixOf=(...g)=>()=>pick(g)();

/* ----- suku kata & susun huruf (dipakai B. Indonesia, Sunda, Seni) ----- */
const syl=w=>w.replace(/-/g,'');
function countSyl(W,ask){return()=>{const x=pick(W),n=x[0].split('-').length;
  return{q:ask.replace('*',syl(x[0])),a:String(n),opts:['1','2','3','4','5'].filter(v=>Math.abs(v-n)<=2).slice(0,4).concat().sort(),html:x[1]?pic(x[1]):'',explain:x[0].replace(/-/g,' - ')}}}
function holeSyl(W,hint){const all=[...new Set(W.flatMap(x=>x[0].split('-')))];
  return()=>{const x=pick(W.filter(y=>y[0].includes('-'))),p=x[0].split('-'),i=Math.floor(Math.random()*p.length);
    return{q:p.map((s,j)=>j===i?'___':s).join(' - '),a:p[i],opts:opts(p[i],all.filter(s=>!p.includes(s))),hint:x[2]?`${hint} (${x[2]})`:hint,html:x[1]?pic(x[1]):'',explain:`${p.join(' - ')} = ${syl(x[0])}`}}}
function startSyl(W){return()=>{const x=pick(W),s=x[0].split('-')[0],w=W.filter(y=>!syl(y[0]).startsWith(s)&&y[1]!==x[1]);
  return{q:`Gambar mana yang namanya berawalan “${s}-”?`,a:x[1],opts:opts(x[1],w.map(y=>y[1])),emo:1,review:`Berawalan “${s}-” → ${syl(x[0])}`,ans:`${x[1]} ${syl(x[0])}`,explain:`${s}… ${syl(x[0])}`}}}
/* W: [kata, emoji, arti, huruf-huruf(opsional)] */
function letters(W,hint){return()=>{const x=pick(W),w=syl(x[0]),L=x[3]?x[3].split('-'):w.split('');
  const s=new Set([w]);let g=0;while(s.size<4&&g++<300)s.add(shuffle(L).join(''));
  let m,k=0;do{m=shuffle(L)}while(m.join('')===w&&k++<20);
  return{q:m.join(' - '),a:w,opts:shuffle([...s]),hint:x[2]?`${hint} (${x[2]})`:hint,html:x[1]?pic(x[1]):'',explain:`${m.join('-')} → ${w}`}}}
/* pasangan kata dua arah: P=[kata, arti, emoji?] */
function pairs(P,qa,qb){return()=>{const x=pick(P),fwd=!qb||Math.random()<.55,f=v=>v.split(/[ (]/)[0];
  const c=P.filter(y=>y!==x&&f(y[1])!==f(x[1]));
  return fwd?{q:qa.replace('*',x[0]),a:x[1],opts:opts(x[1],c.map(y=>y[1])),explain:`${x[0]} = ${x[1]}`}
            :{q:qb.replace('*',x[1]),a:x[0],opts:opts(x[0],c.map(y=>y[0])),explain:`${x[0]} = ${x[1]}`}}}
function picName(P,q1,q2){return()=>{const x=pick(P);
  return Math.random()<.5?{q:q1,a:x[0],opts:opts(x[0],P.map(y=>y[0])),html:pic(x[1]),explain:`${x[0]} = ${x[2]}`}
    :{q:q2.replace('*',x[0]),a:x[1],opts:opts(x[1],P.map(y=>y[1])),emo:1,review:`${x[0]} = ${x[2]}`,ans:x[1],explain:`${x[0]} = ${x[2]}`}}}

/* ================= BAHASA INDONESIA ================= */
const ID=[['bo-la','⚽'],['bu-ku','📕'],['ku-da','🐎'],['sa-pi','🐄'],['a-yam','🐓'],['ka-tak','🐸'],['ku-cing','🐈'],['ga-jah','🐘'],['se-mut','🐜'],['le-bah','🐝'],['je-ruk','🍊'],['a-pel','🍎'],['ang-gur','🍇'],['ro-ti','🍞'],['i-kan','🐟'],['bu-rung','🐦'],['ru-mah','🏠'],['mo-bil','🚗'],['ka-do','🎁'],['pi-sang','🍌'],['bin-tang','⭐'],['bu-lan','🌙'],['pa-yung','☔'],['kun-ci','🔑'],['gi-tar','🎸'],['ba-lon','🎈'],['ja-gung','🌽'],['po-hon','🌳'],['bu-nga','🌷'],['pen-sil','✏️'],['pe-sa-wat','✈️'],['se-pa-tu','👟'],['se-pe-da','🚲'],['ke-re-ta','🚂'],['ke-lin-ci','🐇'],['se-mang-ka','🍉'],['ka-ca-ma-ta','👓'],['ma-ta-ha-ri','☀️'],['te-le-vi-si','📺'],['ke-pi-ting','🦀']];
const bacaan=(t,Q)=>Q.map(x=>[x[0],x[1],x[2],t]);
const CERITA=[
 ...bacaan('Sabtu sore, Bayu dan Laila bermain layang-layang di lapangan. Layang-layang Bayu berwarna merah. Tiba-tiba hujan turun. Mereka segera pulang.',[
  ['Kapan Bayu dan Laila bermain?','Sabtu sore','Minggu pagi|Senin siang|Jumat malam'],['Di mana mereka bermain?','di lapangan','di sekolah|di rumah|di pasar'],['Apa warna layang-layang Bayu?','merah','biru|hijau|kuning'],['Mengapa mereka pulang?','karena hujan turun','karena lapar|karena mengantuk|karena layangan putus']]),
 ...bacaan('Setiap pagi Dina menyiram bunga di halaman. Bunga mawar dan melati tumbuh subur. Ibu senang melihat Dina rajin.',[
  ['Apa yang dilakukan Dina setiap pagi?','menyiram bunga','memetik bunga|menyapu lantai|mencuci piring'],['Di mana bunga itu tumbuh?','di halaman','di dapur|di kamar|di sekolah'],['Bunga apa yang ada di halaman?','mawar dan melati','anggrek dan teratai|matahari dan tulip|kamboja dan dahlia'],['Bagaimana sifat Dina?','rajin','malas|pemarah|penakut']]),
 ...bacaan('Rafi punya kucing bernama Belang. Belang suka makan ikan. Setelah makan, Belang tidur di atas kursi.',[
  ['Siapa nama kucing Rafi?','Belang','Manis|Putih|Pus'],['Apa makanan kesukaan Belang?','ikan','wortel|rumput|roti'],['Di mana Belang tidur?','di atas kursi','di bawah meja|di kandang|di taman'],['Kapan Belang tidur?','setelah makan','sebelum makan|saat mandi|saat bermain']]),
 ...bacaan('Hari Minggu, Siti pergi ke rumah Nenek naik kereta. Siti membawa kue untuk Nenek. Nenek memeluk Siti dengan bahagia.',[
  ['Siti pergi ke rumah siapa?','Nenek','Paman|Guru|Teman'],['Siti naik apa?','kereta','kapal|sepeda|pesawat'],['Apa yang dibawa Siti?','kue','buku|bunga|baju'],['Bagaimana perasaan Nenek?','bahagia','sedih|marah|takut']]),
];
const cerita=()=>{const x=pick(CERITA);return{q:x[0],a:x[1],opts:opts(x[1],x[2].split('|')),html:`<div class="passage">${x[3]}</div>`,explain:''}};
const KALIMAT=[
 ['Sebelum makan, kita mencuci ___.','tangan','rambut|baju|sepatu','','🍽️'],['Saat batuk, sebaiknya kita memakai ___.','masker','topi|sepatu|kacamata',''],['Kita menggosok ___ sebelum tidur.','gigi','kaki|rambut|telinga',''],['Agar sehat, kita mandi paling sedikit ___ kali sehari.','dua','nol|sepuluh|dua puluh',''],
 ['Ikan bergerak dengan cara ___.','berenang','terbang|berlari|melompat','','🐟'],['Burung bergerak dengan cara ___.','terbang','berenang|merayap|berlari','','🐦'],['Kelinci bergerak dengan cara ___.','melompat','terbang|berenang|merayap','','🐇'],['Kuda bergerak dengan cara ___.','berlari','terbang|merayap|berenang','','🐎'],['Ular bergerak dengan cara ___.','melata','terbang|melompat|berlari','','🐍'],['Katak bergerak dengan cara ___.','melompat','terbang|berlari|melata','','🐸'],
 ['Ayah pergi ke Jakarta naik ___.','kereta','lemari|meja|payung','','🚂'],['Adik minum segelas ___.','susu','nasi|roti|sepatu',''],['Kakak membaca ___ di perpustakaan.','buku','bola|piring|bantal','','📚'],['Saat hujan, Ani memakai ___.','payung','kipas|bantal|raket','','☔'],['Ibu memasak nasi di ___.','dapur','kamar mandi|garasi|kelas',''],['Budi menendang ___ ke gawang.','bola','buku|gelas|kursi','','⚽'],['Pada malam hari kita melihat ___ di langit.','bulan','matahari|pelangi|ikan','','🌙'],['Kami belajar di ___.','sekolah','jalan raya|sungai|kandang','','🏫'],['Petani menanam padi di ___.','sawah','laut|kelas|jalan','','🌾'],['Dokter bekerja di ___.','rumah sakit','sawah|pasar|stasiun','','🏥'],
];

/* ================= BAHASA CIREBON ================= */
const BEBASAN=[['umah','griya','rumah'],['sawah','sabin','sawah'],['ayam','sawung','ayam'],['wayah','wanci','waktu'],['udan','jawoh','hujan'],['balik','wangsul','pulang']];
const BEB_ARTI=[...BEBASAN.map(x=>[x[1],x[2]]),['saged','bisa'],['sareng','bersama']];
const BAGONGAN=['umah','sawah','ayam','wayah','udan','balik','papat','duwe','ana','kebo','tanduran'];
const bebasan=()=>{const x=pick(BEBASAN),t=Math.random(),ex=`${x[0]} → bebasan: ${x[1]} (${x[2]})`;
  if(t<.35)return{q:`Bebasan dari kata “${x[0]}” adalah…`,a:x[1],opts:opts(x[1],BEBASAN.map(y=>y[1])),explain:ex};
  if(t<.6)return{q:`“${cap(x[1])}” adalah bebasan dari kata…`,a:x[0],opts:opts(x[0],BEBASAN.map(y=>y[0])),explain:ex};
  if(t<.8){const b=pick(BEB_ARTI);return{q:'Manakah yang termasuk tembung bebasan?',a:b[0],opts:opts(b[0],BAGONGAN),explain:`${b[0]} = ${b[1]} (bebasan)`}}
  const b=pick(BEB_ARTI);return{q:`Arti kata “${b[0]}” adalah…`,a:b[1],opts:opts(b[1],BEB_ARTI.map(y=>y[1])),explain:`${b[0]} = ${b[1]}`}};
const SATOAN=[['sapi','🐄','sapi'],['ayam','🐓','ayam'],['kebo','🐃','kerbau'],['kelinci','🐇','kelinci'],['kucing','🐈','kucing'],['jaran','🐎','kuda'],['wedus','🐐','kambing'],['iwak','🐟','ikan'],['manuk','🐦','burung'],['kodok','🐸','katak'],['macan','🐅','harimau']];
const TEMBUNG=[['srengenge','matahari'],['udan','hujan'],['tanduran','tanaman'],['adem','dingin'],['durung','belum'],['wis','sudah'],['lawas','lama'],['seger','segar'],['umah','rumah'],['papat','empat'],['duwe','punya'],['ana','ada'],['balik','pulang']];
const WERNA=[['Langit werna ___.','biru','abang|kuning|ijo','','☁️'],['Areng werna ___.','ireng','putih|kuning|abang','areng = arang, ireng = hitam'],['Godong werna ___.','ijo','abang|biru|ireng','godong = daun, ijo = hijau','🍃'],['Getih werna ___.','abang','ijo|biru|putih','getih = darah, abang = merah'],['Beras werna ___.','putih','ireng|biru|ijo','','🍚'],['Gedang mateng werna ___.','kuning','biru|ireng|putih','gedang = pisang','🍌']];
const CB_TF=[['Areng werna putih.',0,'Areng werna ireng (hitam).'],['Langit werna biru.',1,''],['Lamun mendung, tandane arep udan.',1,'Mendung tandanya akan hujan.'],['Srengenge iku adem.',0,'Srengenge (matahari) iku panas.'],['Griya iku bebasane umah.',1,'umah → griya'],['Sabin iku bebasane ayam.',0,'ayam → sawung, sawah → sabin'],['Sawung iku bebasane ayam.',1,'ayam → sawung'],['Wanci iku bebasane udan.',0,'wayah → wanci, udan → jawoh'],['Jawoh iku bebasane udan.',1,'udan → jawoh'],['Kebo iku aran satoan.',1,'kebo = kerbau, satoan = hewan'],['Godong werna ijo.',1,'godong = daun, ijo = hijau'],['Tanduran dadi seger lamun udan.',1,'Tanaman jadi segar kalau hujan.']];

/* ================= BAHASA SUNDA ================= */
const SU=[['sa-ko-la','🏫','sekolah'],['sa-sa-rap','','sarapan'],['di-a-jar','','belajar'],['se-puh','','tua / orang tua'],['ku-la-war-ga','','keluarga'],['man-di','','mandi'],['ba-pa','','ayah'],['ni-ni','','nenek'],['a-ki','','kakek'],['lan-ceuk','','kakak'],['a-di','','adik'],['bi-bi','','bibi'],['i-mah','🏠','rumah'],['wa-rung','','warung'],['bu-ru-an','','halaman'],['tu-ang','','makan'],['ku-lem','','tidur'],['sa-pa-tu','👟','sepatu'],['bu-ku','📕','buku']];
const KULA=[['bapa','ayah'],['ibu','ibu'],['nini','nenek'],['aki','kakek'],['lanceuk','kakak'],['adi','adik'],['bibi','bibi'],['mamang','paman'],['tétéh','kakak perempuan'],['akang','kakak laki-laki'],['incu','cucu']];
const KULA_H=[['lanceuk','','kakak','l-a-n-c-eu-k'],['lanceuk','','kakak','l-a-n-c-eu-k'],['aki','','kakek'],['aki','','kakek'],['bapa','','ayah'],['nini','','nenek'],['bibi','','bibi'],['mamang','','paman'],['incu','','cucu'],['akang','','kakak laki-laki']];
const GIAT=[['diajar','belajar'],['kulem','tidur'],['tuang','makan'],['sasarap','sarapan'],['maca','membaca'],['nulis','menulis'],['ulin','bermain'],['sasapu','menyapu'],['lumpat','berlari'],['leumpang','berjalan'],['nginum','minum'],['imah','rumah'],['sakola','sekolah'],['warung','warung'],['buruan','halaman']];
const TEMPAT=[['Upacara bandéra','Di sakola',''],['Kulem di kamar','Di imah','kulem = tidur'],['Diajar jeung guru','Di sakola',''],['Mantuan ibu di dapur','Di imah',''],['Piket kelas','Di sakola',''],['Ngaberesihan kamar','Di imah',''],['Sasarap jeung bapa','Di imah','sasarap = sarapan'],['Nulis di papan tulis','Di sakola','']];
const SU_KAL=[['Nini nuju ___ di kamar.','kulem','nulis|lumpat|sasapu','Nenek sedang tidur di kamar.'],['Tétéh nuju ___ sangu.','tuang','maca|nulis|nginum','Kakak sedang makan nasi.'],['Adi nuju ___ buku.','maca','nginum|tuang|kulem','Adik sedang membaca buku.'],['Bibi nuju ka ___ meuli gula.','warung','kamar|kasur|jandéla','Bibi sedang ke warung membeli gula.'],['Bapa nuju ___ cai.','nginum','maca|nulis|lumpat','Ayah sedang minum air.'],['Akang nuju ___ buruan.','sasapu','nginum|tuang|kulem','Kakak sedang menyapu halaman.']];

/* ================= PJOK ================= */
const MANI=['menendang bola','melempar bola','menangkap bola','menggiring bola','memantulkan bola','memukul kok dengan raket','memukul bola kasti','mendorong troli','menggelindingkan bola'];
const NMANI=['berlari','berjalan','melompat','merangkak','merayap','membungkuk','memutar badan','berjalan jinjit'];
const mani=()=>{const y=Math.random()<.5,why=y?'Gerak manipulatif memakai benda atau alat.':'Gerakan ini tidak memakai benda, jadi bukan gerak manipulatif.';
  if(Math.random()<.6){const x=pick(y?MANI:NMANI);return{q:`${cap(x)} termasuk gerak manipulatif?`,a:y?'Ya':'Bukan',opts:['Ya','Bukan'],hint:'Ingat: gerak manipulatif memakai benda',explain:why}}
  const x=pick(y?MANI:NMANI);return{q:y?'Manakah yang termasuk gerak manipulatif?':'Manakah yang BUKAN gerak manipulatif?',a:x,opts:opts(x,y?NMANI:MANI),explain:why}};
const GERAK=[['Bergerak maju dengan melangkahkan kaki pelan-pelan disebut…','berjalan','berguling|merayap|melompat','','🚶'],['Bergerak maju dengan kaki melangkah cepat disebut…','berlari','berjalan|merangkak|duduk','','🏃'],['Bergerak maju dengan kedua tangan dan lutut disebut…','merangkak','berlari|melompat|berdiri',''],['Bergerak maju dengan perut menempel di lantai disebut…','merayap','berjalan|melompat|berlari',''],['Gerakan melewati kardus tanpa menyentuhnya disebut…','melompati kardus','mendorong kardus|menendang kardus|mengangkat kardus',''],['Menggelundungkan badan ke depan di atas matras disebut…','berguling ke depan','berlari cepat|berjalan jinjit|merayap',''],['Berjalan dengan tangan sementara kaki dipegang teman disebut berjalan menirukan…','gerobak','katak|burung|kereta',''],['Membawa bola sambil memantulkannya ke lantai ada di permainan…','bola basket','catur|renang|bulu tangkis','','🏀'],['Bola disepak dengan kaki. Gerakannya disebut…','menendang','melempar|menangkap|memukul','','⚽'],['Mengayunkan tangan agar bola terbang ke teman disebut…','melempar','menendang|menggiring|merayap',''],['Menerima bola dengan kedua tangan disebut…','menangkap','menendang|berlari|melompat',''],['Membawa bola dengan kaki sambil berjalan disebut…','menggiring bola','melempar bola|menangkap bola|memukul bola','']];
const SEHAT=[['Sebelum berolahraga, kita melakukan…','pemanasan','tidur|makan banyak|mandi','Pemanasan membuat badan siap dan tidak mudah cedera.'],['Setelah berolahraga, sebaiknya kita minum…','air putih','minuman bersoda|kopi|es sirup',''],['Pakaian untuk pelajaran olahraga adalah…','baju olahraga','baju tidur|baju pesta|jas hujan',''],['Menggosok gigi paling baik dilakukan setelah makan dan…','sebelum tidur','saat bermain|saat berlari|saat menonton',''],['Makanan yang menyehatkan badan adalah…','sayur dan buah','permen|keripik|cokelat',''],['Agar badan segar, malam hari kita harus…','tidur cukup','begadang|bermain gim|menonton terus',''],['Alat untuk bermain bulu tangkis adalah…','raket','bola basket|matras|pelampung',''],['Olahraga yang dilakukan di dalam air adalah…','renang','sepak bola|lari|senam lantai','','🏊'],['Kuku yang panjang sebaiknya…','dipotong','dibiarkan|digigit|diwarnai',''],['Alas empuk untuk latihan berguling adalah…','matras','batu|jalan aspal|meja','']];

/* ================= PENDIDIKAN PANCASILA ================= */
const ATURAN=[['Sebelum makan, sebaiknya kita…','mencuci tangan','bermain tanah|langsung makan|tidur'],['Selesai bermain, mainan sebaiknya…','dirapikan','dibiarkan berserakan|dibuang|disembunyikan'],['Ibu mengingatkan kita untuk belajar. Sebaiknya kita…','mendengarkan dan menurut','marah|pura-pura tidak dengar|lari ke luar','Mendengarkan nasihat ibu adalah sikap yang baik.'],['Ayah menasihati agar tidak bermain gim terus. Sikap kita…','mendengarkan nasihat ayah','menangis keras|membantah|membanting mainan','Mendengarkan nasihat orang tua adalah sikap yang baik.'],['Saat Ibu berbicara, kita sebaiknya…','mendengarkan','menutup telinga|berteriak|pergi','Mendengarkan orang berbicara termasuk sopan.'],['Jika tidur terlalu malam, besoknya kita bisa…','bangun kesiangan','jadi juara|tambah segar|lebih cepat bangun'],['Setelah bangun tidur, kita…','merapikan tempat tidur','tidur lagi|bermain gim|berteriak'],['Sebelum berangkat sekolah, kita ___ kepada orang tua.','berpamitan','marah|bersembunyi|meminta mainan','Berpamitan termasuk aturan kesopanan.'],['Sampah harus dibuang ke…','tempat sampah','sungai|bawah meja|jalan'],['Cara merawat tanaman di rumah adalah…','menyiramnya','menginjaknya|mencabutnya|membakarnya','','🌱'],['Lampu yang tidak dipakai sebaiknya…','dimatikan','dinyalakan terus|dipukul|dibiarkan','Mematikan lampu berarti menghemat listrik.'],['Membuang sampah ke sungai bisa menyebabkan…','banjir','pelangi|panen|hujan salju'],['Sebelum tidur kita sebaiknya…','berdoa','bermain bola|berteriak|makan permen'],['Setelah dipakai, sepatu diletakkan di…','rak sepatu','atas kasur|dapur|jalan','','👟'],['Menyikat gigi termasuk aturan…','kebersihan','bermain|berbicara|bertamu'],['Saat bertemu guru, kita sebaiknya…','memberi salam','bersembunyi|mengejek|diam saja']];
const PP_TF=[['Merapikan mainan setelah bermain.',1,''],['Mencoret-coret dinding rumah.',0,'Menulis dan menggambar di buku, bukan di dinding.'],['Memungut sampah lalu membuangnya ke tempat sampah.',1,''],['Meletakkan sampah di bawah meja.',0,'Sampah dibuang ke tempat sampah.'],['Membantah nasihat orang tua.',0,'Nasihat orang tua harus didengarkan.'],['Mendengarkan ibu saat menasihati.',1,''],['Tidur larut malam karena menonton video.',0,'Tidur cukup supaya tidak kesiangan.'],['Meminta izin sebelum meminjam barang.',1,''],['Mengucapkan terima kasih setelah dibantu.',1,''],['Mengejek teman yang berbeda.',0,'Kita harus menghargai semua teman.'],['Membantu ibu menyapu lantai.',1,''],['Berebut mainan sampai bertengkar.',0,'Bermain bergantian lebih baik.']].map(x=>['Perbuatan ini baik: '+x[0].charAt(0).toLowerCase()+x[0].slice(1),x[1],x[2]]);
const SILA=[['pertama','bintang','Ketuhanan Yang Maha Esa'],['kedua','rantai','Kemanusiaan yang Adil dan Beradab'],['ketiga','pohon beringin','Persatuan Indonesia'],['keempat','kepala banteng','Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan'],['kelima','padi dan kapas','Keadilan Sosial bagi Seluruh Rakyat Indonesia']];
const sila=()=>{const x=pick(SILA),t=Math.random(),ex=`Sila ${x[0]}: ${x[2]}. Lambangnya ${x[1]}.`;
  if(t<.45)return{q:`Lambang sila ${x[0]} Pancasila adalah…`,a:x[1],opts:opts(x[1],SILA.map(y=>y[1])),explain:ex};
  if(t<.8)return{q:`Lambang ${x[1]} adalah lambang sila…`,a:x[0],opts:opts(x[0],SILA.map(y=>y[0])),explain:ex};
  return{q:pick(['Pancasila mempunyai berapa sila?','Ada berapa lambang sila di perisai Garuda?']),a:'5',opts:['3','4','5','6'],explain:'Pancasila: panca = lima, sila = dasar.'}};

/* ================= PAI & AL-ISLAM ================= */
const RI=[['Syahadat','1'],['Salat','2'],['Zakat','3'],['Puasa','4'],['Haji','5']];
const rukun=()=>{const x=pick(RI),t=Math.random(),ex='Urutannya: syahadat, salat, zakat, puasa, haji.';
  if(t<.4)return{q:`Rukun Islam yang ke-${x[1]} adalah…`,a:x[0],opts:opts(x[0],RI.map(y=>y[0])),explain:ex};
  if(t<.75)return{q:`${x[0]} adalah rukun Islam yang ke…`,a:x[1],opts:opts(x[1],RI.map(y=>y[1])).sort(),explain:ex};
  const i=Math.floor(Math.random()*4);return{q:`Rukun Islam setelah ${RI[i][0].toLowerCase()} adalah…`,a:RI[i+1][0],opts:opts(RI[i+1][0],RI.filter((_,j)=>j!==i).map(y=>y[0])),explain:ex}};
const RI_L=[['Rukun Islam berjumlah…','5','3|6|8',''],['Ibadah menahan makan dan minum dari subuh sampai magrib disebut…','puasa','zakat|haji|salat',''],['Memberikan sebagian harta kepada yang berhak disebut…','zakat','puasa|syahadat|haji',''],['Pergi beribadah ke Baitullah di Makkah disebut…','haji','zakat|puasa|salat','','🕋'],['Salat wajib dikerjakan ___ waktu dalam sehari.','5','2|3|7','Subuh, zuhur, asar, magrib, isya.'],['Puasa wajib dikerjakan pada bulan…','Ramadan','Syawal|Rajab|Muharam','']];
const B='Basmalah',H='Hamdalah',I='Istigfar';
const exB='Basmalah (bismillahirrahmanirrahim) dibaca sebelum memulai pekerjaan.',exH='Hamdalah (alhamdulillah) diucapkan saat bersyukur atau setelah selesai.',exI='Istigfar (astagfirullah) diucapkan saat berbuat salah.';
const TAY=[['akan makan',B],['mulai belajar',B],['akan berangkat sekolah',B],['akan bepergian',B],['mulai naik sepeda',B],['akan menulis',B],['akan minum',B],['mulai membaca buku',B],
 ['selesai makan',H],['selesai belajar',H],['mendapat juara 1',H],['mendapat nilai bagus',H],['selamat dari musibah',H],['terhindar dari bahaya',H],['mendapat hadiah',H],['sembuh dari sakit',H],['selesai mengerjakan tugas',H],
 ['berbuat salah',I],['tidak sengaja menyakiti teman',I]].map(x=>[x[0],x[1],x[1]===B?exB:x[1]===H?exH:exI]);
const tay=()=>{const x=pick(TAY);return{q:`Ketika ${x[0]}, kita mengucapkan…`,a:x[1],opts:[B,H,I],explain:x[2]}};
const TAY_L=[['Kalimat tayibah artinya…','perkataan yang baik','perkataan yang keras|persaksian|perbuatan buruk',''],['Bacaan “Bismillahirrahmanirrahim” disebut…',B,[H,I,'Syahadat'].join('|'),exB],['Bacaan “Alhamdulillahi rabbil ‘alamin” disebut…',H,[B,I,'Syahadat'].join('|'),exH],['Bacaan “Astagfirullahal ‘azim” disebut…',I,[B,H,'Syahadat'].join('|'),exI],['Hamdalah diucapkan ketika kita…','bersyukur','marah|akan mulai makan|berbuat salah',exH],['Basmalah diucapkan ketika kita…','memulai pekerjaan','menjadi juara|berbuat salah|selesai makan',exB]];
const SYH=[['“Asyhadu an la ilaha illallah” adalah bacaan…','syahadat tauhid','syahadat rasul|hamdalah|basmalah','Syahadat tauhid: tiada Tuhan selain Allah.'],['“Wa asyhadu anna Muhammadar rasulullah” adalah bacaan…','syahadat rasul','syahadat tauhid|hamdalah|istigfar','Syahadat rasul menyebut Nabi Muhammad utusan Allah.'],['Kalimat syahadat ada berapa?','2','1|3|10','Syahadat tauhid dan syahadat rasul.'],['Syahadat yang menyebut Nabi Muhammad adalah syahadat…','rasul','tauhid|salat|puasa','Rasul artinya utusan.'],['Syahadat “tiada Tuhan selain Allah” adalah syahadat…','tauhid','rasul|salat|zakat','Tauhid artinya mengesakan Allah.'],['Dua kalimat syahadat disebut juga…','syahadatain','basmalah|hamdalah|istigfar','Syahadatain artinya dua syahadat.'],['Kalimat syahadat dibaca pada saat…','salat','makan|bermain|tidur siang','Syahadat dibaca saat tasyahud dalam salat.'],['Orang yang baru masuk Islam mengucapkan…','dua kalimat syahadat','lagu daerah|puisi|salam perpisahan',''],['Saat azan, muazin juga mengucapkan…','kalimat syahadat','lagu|cerita|puisi','Azan berisi kalimat syahadat.']];
const SYH_S=[['salat','Ya'],['azan','Ya'],['orang masuk Islam','Ya'],['makan bersama','Tidak'],['bermain bola','Tidak'],['memberi hadiah kepada ibu','Tidak']].map(x=>[x[0],x[1],'Syahadat dibaca saat salat, azan, dan masuk Islam.']);
const NABI=[['Nabi Nuh','membuat perahu besar'],['Nabi Musa','membelah lautan'],['Nabi Muhammad','Al-Qur’an'],['Nabi Ibrahim','tidak terbakar api'],['Nabi Sulaiman','berbicara dengan hewan'],['Nabi Yunus','selamat di perut ikan besar'],['Nabi Daud','melunakkan besi']];
const NABI_L=[['Nabi yang diberi kitab Al-Qur’an adalah…','Nabi Muhammad','Nabi Nuh|Nabi Musa|Nabi Adam',''],['Manusia dan nabi pertama adalah…','Nabi Adam','Nabi Musa|Nabi Isa|Nabi Nuh',''],['Nabi terakhir adalah…','Nabi Muhammad','Nabi Adam|Nabi Nuh|Nabi Musa',''],['Tongkat yang membelah laut adalah mukjizat…','Nabi Musa','Nabi Nuh|Nabi Yunus|Nabi Daud','','🌊'],['Perahu besar yang membawa banyak hewan dibuat oleh…','Nabi Nuh','Nabi Musa|Nabi Daud|Nabi Adam','','🚢']];
const SIKAP=[['Yang memberi nikmat kepada kita adalah…','Allah','teman|guru|tetangga','Semua nikmat berasal dari Allah.'],['Kepada siapa pun, kita harus bersikap…','sopan','kasar|sombong|acuh','Sopan kepada semua orang.'],['Allah adalah ___ semesta alam.','Tuhan','teman|anak|murid','“Segala puji bagi Allah, Tuhan semesta alam.”'],['Memulai pekerjaan dengan membaca…','basmalah','hamdalah|istigfar|puisi',exB],['Teman tidak membawa bekal. Kita sebaiknya…','berbagi','mengejek|menghabiskan sendiri|bersembunyi',''],['Bertemu teman muslim, kita mengucapkan…','assalamu’alaikum','selamat tinggal|astagfirullah|hore',''],['Sikap kepada ayah dan ibu adalah…','hormat dan patuh','membantah|membentak|cuek',''],['Bukti kita beriman kepada Allah adalah…','rajin beribadah','malas salat|durhaka kepada orang tua|suka berbohong',''],['Allah menciptakan…','seluruh alam','hanya mobil|hanya rumah|hanya mainan',''],['Kitab suci umat Islam adalah…','Al-Qur’an','majalah|kamus|buku cerita','','📖'],['Saat salat kita harus…','tenang','bergurau|berlari|makan',''],['Jika berbuat salah kepada teman, kita…','meminta maaf','diam saja|menyalahkannya|tertawa','']];

/* ================= KEMUHAMMADIYAHAN ================= */
const KM=[['Pendiri Muhammadiyah adalah…','K.H. Ahmad Dahlan','Kiai Sudija|Pangeran Diponegoro|Ki Hajar Dewantara',''],['Organisasi Islam yang didirikan K.H. Ahmad Dahlan bernama…','Muhammadiyah','Kiai Sudija|Budi Utomo|Pramuka','Kiai Sudija adalah nama muridnya.'],['Nama organisasi yang didirikan K.H. Ahmad Dahlan adalah…','Muhammadiyah','Al-Qur’an|Muhammad Darwis|Yogyakarta',''],['Nama kecil K.H. Ahmad Dahlan adalah…','Muhammad Darwis','Kiai Sudija|Raden Ahmad|Dahlan Idris',''],['Muhammadiyah berlandaskan agama…','Islam','Hindu|Buddha|Kristen',''],['Murid K.H. Ahmad Dahlan yang rajin belajar adalah…','Kiai Sudija','Pangeran Sulaiman|Raden Sucipto|Amir Wijaya',''],['K.H. Ahmad Dahlan dan Kiai Sudija bersama-sama mendirikan…','sekolah','lapangan bola|toko|dapur',"Mereka mendirikan sekolah untuk mengajarkan ilmu."],['Tempat belajar yang dibangun K.H. Ahmad Dahlan adalah…','sekolah','pasar|stasiun|kebun','K.H. Ahmad Dahlan membangun sekolah.'],['K.H. Ahmad Dahlan mendirikan sekolah untuk mengajarkan…','ilmu agama dan ilmu pengetahuan','cara memasak|cara memancing|cara berdagang',''],['Kiai Sudija disebut murid teladan karena…','rajin belajar dan menulis','suka tidur|sering bermain|banyak makan',''],['Waktu kecil, K.H. Ahmad Dahlan rajin…','belajar agama','bermain gim|tidur siang|memancing',''],['Muhammadiyah didirikan di kota…','Yogyakarta','Jakarta|Surabaya|Medan',''],['Lambang Muhammadiyah bergambar…','matahari bersinar','bulan sabit|gunung|pohon kelapa','Mataharinya mempunyai 12 sinar.','☀️'],['Kitab suci yang dipelajari K.H. Ahmad Dahlan adalah…','Al-Qur’an','majalah|kamus|komik',''],['Muhammadiyah didirikan pada tahun…','1912','1945|2000|1800','Tepatnya 18 November 1912.']];
const KM_S=[['Temanmu tidak menghormati guru. Sebaiknya kamu…','menasihatinya dengan baik','ikut-ikutan|menertawakan|memukulnya','Mengingatkan teman dengan baik adalah sikap terpuji.'],['Ada teman yang gaduh saat guru mengajar. Kita…','mengingatkannya dengan sopan','ikut gaduh|berteriak|melempar kertas','Mengingatkan teman dengan sopan adalah sikap terpuji.'],['Contoh sikap terpuji di sekolah adalah…','rajin belajar','menyontek|mengejek teman|datang terlambat',''],['Sikap murid kepada guru adalah…','menghormati','mengejek|membantah|mengabaikan',''],['Contoh kebaikan di rumah adalah…','membantu orang tua','membentak adik|membuang makanan|merusak barang',''],['Teman jatuh saat bermain. Kita sebaiknya…','menolongnya','menertawakannya|meninggalkannya|memarahinya','']];

/* ================= SENI BUDAYA ================= */
const LAGU=[['Garuda Pancasila','Cepat'],['Maju Tak Gentar','Cepat'],['Hari Merdeka','Cepat'],['Halo-Halo Bandung','Cepat'],['Bagimu Negeri','Lambat'],['Gugur Bunga','Lambat'],['Indonesia Pusaka','Lambat'],['Syukur','Lambat'],['Mengheningkan Cipta','Lambat']];
const tempo=()=>{const x=pick(LAGU),c=x[1]==='Cepat',ex=c?'Lagu ini bersemangat, jadi temponya cepat.':'Lagu ini tenang, jadi temponya lambat.';
  if(Math.random()<.6)return{q:`Lagu “${x[0]}” dinyanyikan dengan tempo…`,a:x[1],opts:['Cepat','Lambat'],explain:ex,html:pic('🎵')};
  return{q:`Lagu mana yang bertempo ${x[1].toLowerCase()}?`,a:x[0],opts:opts(x[0],LAGU.filter(y=>y[1]!==x[1]).map(y=>y[0])),explain:ex}};
const TEMPO_L=[['Cepat atau lambatnya lagu disebut…','tempo','warna|gambar|garis',''],['Lagu yang bersemangat biasanya bertempo…','cepat','lambat|diam|pelan sekali',''],['Lagu yang tenang dan sedih biasanya bertempo…','lambat','cepat|sangat cepat|melompat','']];
const BENTUK=[['bola','lingkaran','⚽'],['potongan pizza','segitiga','🍕'],['buku tulis','persegi panjang','📕'],['pintu','persegi panjang','🚪'],['telur','oval','🥚'],['bola rugbi','oval','🏉'],['kaleng minuman','tabung',''],['drum','tabung',''],['layang-layang','belah ketupat',''],['uang koin','lingkaran',''],['lapangan sepak bola','persegi panjang',''],['ubin lantai','persegi',''],['balon berbentuk cinta','hati','❤️'],['hiasan di puncak pohon','bintang','⭐'],['rambu segitiga di jalan','segitiga','⚠️']];
const SH=['lingkaran','segitiga','persegi panjang','oval','tabung','bintang','hati'];
const bentuk=()=>{const x=pick(BENTUK);return{q:`${cap(x[0])} bentuknya seperti…`,a:x[1],opts:opts(x[1],SH.filter(s=>!(x[1].startsWith('persegi')&&s.startsWith('persegi')))),html:x[2]?pic(x[2]):'',explain:`${cap(x[0])} → ${x[1]}`}};
const ALAT=[['Gitar','dipetik','🎸'],['Terompet','ditiup','🎺'],['Biola','digesek','🎻'],['Piano','ditekan','🎹'],['Angklung','digoyangkan',''],['Suling','ditiup',''],['Gong','dipukul',''],['Kendang','dipukul',''],['Drum','dipukul',''],['Pianika','ditiup dan ditekan','']];
const alat=()=>{const x=pick(ALAT);return{q:`${x[0]} dimainkan dengan cara…`,a:x[1],opts:opts(x[1],['dipetik','ditiup','digesek','dipukul','digoyangkan'].filter(v=>!x[1].includes(v))),html:x[2]?pic(x[2]):'',explain:`${x[0]} ${x[1]}`}};

/* data yang juga dipakai soal interaktif (game.js) */
window.SOALX={ID,BEBASAN,SATOAN,TEMBUNG,KULA,GIAT,MANI,NMANI,SILA,NABI,RI,TAY,LAGU,ALAT};

/* ================= DAFTAR PELAJARAN ================= */
return[
 {id:'bi',t:'Bahasa Indonesia',ic:'📖',col:'#c2410c',w:1,topics:[
  {id:'suku',t:'Suku kata',d:'se - ___ - tu',w:2,gen:mixOf(holeSyl(ID,'Lengkapi suku katanya'),holeSyl(ID,'Lengkapi suku katanya'),startSyl(ID),countSyl(ID,'Ada berapa suku kata pada kata “*”?'))},
  {id:'huruf',t:'Susun huruf',d:'o - k - a - d → kado',w:1,gen:letters(ID.filter(x=>x[0].length<8),'Susun hurufnya menjadi kata')},
  {id:'kalimat',t:'Melengkapi kalimat',d:'Ikan bergerak dengan cara ___',w:2,gen:list(KALIMAT)},
  {id:'cerita',t:'Membaca cerita',d:'Baca, lalu jawab',w:2,gen:cerita}]},
 {id:'cb',t:'Bahasa Cirebon',ic:'🦐',col:'#0f766e',w:3,topics:[
  {id:'bebasan',t:'Bebasan',d:'umah → griya',w:5,gen:bebasan},
  {id:'satoan',t:'Aran satoan (nama hewan)',d:'🐃 = kebo',w:1,gen:mixOf(picName(SATOAN,'Apa nama hewan ini dalam bahasa Cirebon?','Manakah gambar “*”?'),letters(SATOAN,'Susun jadi nama hewan'))},
  {id:'tembung',t:'Arti kata & warna',d:'srengenge = matahari',w:2,gen:mixOf(pairs(TEMBUNG,'Arti kata “*” adalah…','Bahasa Cirebon dari “*” adalah…'),pairs(TEMBUNG,'Arti kata “*” adalah…','Bahasa Cirebon dari “*” adalah…'),list(WERNA))},
  {id:'tf',t:'Benar atau salah',d:'Langit werna biru',w:1,gen:tf(CB_TF)}]},
 {id:'sd',t:'Bahasa Sunda',ic:'🏞️',col:'#15803d',w:1.5,topics:[
  {id:'engang',t:'Engang (suku kata)',d:'sa - ko - la',w:2,gen:mixOf(holeSyl(SU,'Lengkapan engangna'),countSyl(SU,'Aya sabaraha engang dina kecap “*”?'))},
  {id:'kula',t:'Kulawarga (keluarga)',d:'aki = kakek',w:2,gen:pairs(KULA,'Arti kata “*” adalah…','Bahasa Sunda dari “*” adalah…')},
  {id:'aksara',t:'Susun aksara',d:'k - a - i → aki',w:2,gen:mixOf(letters(KULA_H,'Susun jadi kata'),letters(SU.filter(x=>!/eu/.test(x[0])),'Susun jadi kata'))},
  {id:'giat',t:'Kagiatan sapopoé',d:'kulem = tidur',w:2,gen:mixOf(pairs(GIAT,'Arti kata “*” adalah…','Bahasa Sunda dari “*” adalah…'),sort('“*” biasana dilakukeun di mana?',['Di imah','Di sakola'],TEMPAT),list(SU_KAL))}]},
 {id:'pj',t:'PJOK',ic:'🤸',col:'#b45309',w:2,topics:[
  {id:'mani',t:'Gerak manipulatif',d:'Memakai benda atau tidak?',w:3,gen:mani},
  {id:'gerak',t:'Nama gerakan',d:'berjalan, berlari, merayap',w:2,gen:list(GERAK)},
  {id:'sehat',t:'Olahraga & kesehatan',d:'Pemanasan dan hidup sehat',w:1,gen:list(SEHAT)}]},
 {id:'pp',t:'Pendidikan Pancasila',ic:'⭐',col:'#b91c1c',w:2,topics:[
  {id:'aturan',t:'Aturan di rumah',d:'Mendengarkan nasihat ibu',w:3,gen:list(ATURAN)},
  {id:'tf',t:'Perbuatan baik atau tidak',d:'Benar atau salah?',w:1,gen:tf(PP_TF)},
  {id:'sila',t:'Lambang Pancasila',d:'Bintang, rantai, …',w:1,gen:sila,small:1}]},
 {id:'pa',t:'PAI',ic:'🕌',col:'#047857',w:2,topics:[
  {id:'nabi',t:'Mukjizat para nabi',d:'Nabi Nuh, Nabi Musa, …',w:3,gen:mixOf(pairs(NABI,'Mukjizat * adalah…','Mukjizat “*” diberikan kepada…'),list(NABI_L))},
  {id:'sikap',t:'Sikap terpuji',d:'Sopan, berbagi, bersyukur',w:3,gen:list(SIKAP)},
  {id:'rukun',t:'Rukun Islam',d:'Urutan 1 sampai 5',w:1,gen:mixOf(rukun,rukun,list(RI_L))}]},
 {id:'ai',t:'Al-Islam',ic:'🌙',col:'#4338ca',w:3,topics:[
  {id:'tay',t:'Basmalah atau hamdalah?',d:'Kapan diucapkan',w:4,gen:mixOf(tay,tay,tay,list(TAY_L))},
  {id:'syah',t:'Kalimat syahadat',d:'Syahadat tauhid dan rasul',w:3,gen:mixOf(list(SYH),list(SYH),sort('Apakah kalimat syahadat dibaca saat *?',['Ya','Tidak'],SYH_S))},
  {id:'rukun',t:'Rukun Islam',d:'Syahadat, salat, zakat, …',w:1,gen:mixOf(rukun,list(RI_L))}]},
 {id:'km',t:'Kemuhammadiyahan',ic:'☀️',col:'#166534',w:1.5,topics:[
  {id:'tokoh',t:'K.H. Ahmad Dahlan',d:'Pendiri Muhammadiyah',w:3,gen:list(KM)},
  {id:'teladan',t:'Murid teladan',d:'Sikap terpuji di sekolah',w:1,gen:mixOf(list(KM_S),list(SIKAP.slice(4)))}]},
 {id:'sb',t:'Seni Budaya',ic:'🎨',col:'#a21caf',w:1,topics:[
  {id:'tempo',t:'Tempo lagu',d:'Cepat atau lambat?',w:3,gen:mixOf(tempo,tempo,tempo,list(TEMPO_L))},
  {id:'tepuk',t:'Tepuk suku kata',d:'je - ruk = 2 tepukan',w:1,gen:countSyl(ID,'Kata “*” ditepuk berapa kali?')},
  {id:'bentuk',t:'Bentuk benda',d:'Bola seperti lingkaran',w:1,gen:bentuk},
  {id:'alat',t:'Alat musik',d:'Gitar dipetik',w:1,gen:mixOf(alat,list(TEMPO_L))}]},
];
})();
