/* Soal interaktif: match = tarik garis, order = susun kata, bank = pilih kata, multi = pilih semua yang benar.
   GAMES(ctx) mengembalikan {idPelajaran:{match(),order(),bank(),multi()}}; ctx memberi kelas dan kosakata Inggris. */
window.GAMES=ctx=>{
const X=window.SOALX;
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const f=v=>String(v).split(/[ (]/)[0];
/* gambar yang mirip tidak boleh muncul dalam satu soal tarik garis */
const MIRIP=['🐄 🐃 🐮','🐎 🐴','🐇 🐰','🐓 🐔 🐦','🐳 🐬 🦈','🐜 🐝 🕷️','🐻 🐵 🐒','🐑 🐐','🐯 🦁','🐊 🐍','📕 📚 📓','✏️ 🖊️ 🖍️ 🖌️','📄 ✉️ 📅','🏆 🏅','👨 👦 🤴','👩 👧 👸','🍚 🍛 🍜 🍲','🍵 ☕','🍞 🥪 🍔','🍰 🍩 🍪','🍊 🍑 🍋 🥭','🍎 🍒 🍅','🍐 🥑 🍈 🥝','🧅 🧄','✋ ☝️ 👍 💅 👋','🦵 🦶','👄 👅 🦷','🏃 🚶','🏊 🏄','🏢 🏨 🏦 🏤 🏥 🏫 🏛️ 🏪','⛰️ 🏝️ 🏜️ 🏖️','🏙️ 🌉','⛪ 🕌 🛕'].map(x=>x.split(' '));
const mirip=(a,b)=>MIRIP.some(g=>g.includes(a)&&g.includes(b));
/* tarik garis: 4 pasangan; kiri dan kanan tidak boleh ada yang kembar */
const match=(q,P,strict)=>()=>{const out=[];
  for(const x of sh(typeof P==='function'?P():P)){if(out.length===4)break;
    if(out.some(o=>o[0]===String(x[0])||(strict?f(o[1])===f(x[1]):o[1]===String(x[1]))||mirip(o[1],String(x[1]))))continue;out.push([String(x[0]),String(x[1])])}
  return{g:'match',q,pairs:out,right:sh(out.map(o=>o[1])),key:out.map(o=>o[0]).sort().join()}};
/* susun kata; huruf besar dan titik menandai awal dan akhir kalimat */
const orderT=(q,ans,end)=>{let t,k=0;do t=sh(ans);while(t.join()===ans.join()&&k++<20);return{g:'order',q,ans,tiles:t,end:end||'',key:ans.join()}};
const order=L=>()=>{const s=pick(L);return orderT('Susun kata menjadi kalimat',s.split(' '))};
const bank=L=>()=>{const[rows,extra]=pick(L);const r=sh(rows);return{g:'bank',q:'Pilih kata yang tepat untuk setiap titik-titik',rows:r,words:sh([...r.map(x=>x[1]),extra]),key:rows[0].join()}};
const multi=L=>()=>{const x=pick(L),n=rnd(2,3);const a=sh(x[1]).slice(0,n),b=sh(x[2]).slice(0,6-n);
  return{g:'multi',q:x[0],ans:a,items:sh([...a,...b]),key:x[0]+[...a].sort().join()}};
const rukun=()=>orderT('Urutkan rukun Islam dari yang pertama',['Syahadat','Salat','Zakat','Puasa','Haji']);
const orIt=(g1,g2,p)=>()=>Math.random()<p?g1():g2();
const RI=X.RI.map(x=>[x[0],'ke-'+x[1]]),RIN=X.RI.map(x=>x[0]),NOTRI=['Membaca buku','Berolahraga','Menyapu','Bermain','Memasak'];
const tay=k=>[X.TAY.filter(x=>x[1]===k).map(x=>x[0]),X.TAY.filter(x=>x[1]!==k).map(x=>x[0])];
const lagu=k=>[X.LAGU.filter(x=>x[1]===k).map(x=>x[0]),X.LAGU.filter(x=>x[1]!==k).map(x=>x[0])];
const alat=k=>[X.ALAT.filter(x=>x[1]===k).map(x=>x[0]),X.ALAT.filter(x=>!x[1].includes(k)).map(x=>x[0])];

const G={
 bi:{match:match('Tarik garis dari kata ke gambarnya',X.ID.map(x=>[x[0].replace(/-/g,''),x[1]])),
  order:order(['Ikan berenang di kolam.','Ibu memasak nasi di dapur.','Ayah membaca koran.','Adik minum segelas susu.','Kami belajar di sekolah.','Kucing tidur di atas kursi.','Dina menyiram bunga di halaman.','Budi menendang bola ke gawang.','Burung terbang di langit.','Kelinci melompat di rumput.','Nenek membuat kue enak.','Saya mencuci tangan sebelum makan.','Rafi makan roti setiap pagi.','Kami bermain bola di lapangan.']),
  bank:bank([[[['Ikan ___ di kolam.','berenang'],['Burung ___ di langit.','terbang'],['Ular ___ di tanah.','melata']],'membaca'],[[['Kita mencuci tangan dengan ___.','sabun'],['Kita menggosok gigi dengan ___.','sikat gigi'],['Saat batuk, kita memakai ___.','masker']],'payung'],[[['Ibu memasak di ___.','dapur'],['Kami belajar di ___.','sekolah'],['Petani menanam padi di ___.','sawah']],'laut'],[[['Saat hujan, Ani memakai ___.','payung'],['Adik minum ___.','susu'],['Kakak membaca ___.','buku']],'bola']]),
  multi:multi([['Pilih semua kata yang berawalan “ka-”',['kado','kaki','kamus','kaca','kapal','katak'],['kuda','kertas','kipas','kotak','kucing','kelinci']],['Pilih semua kata yang berawalan “ku-”',['kuda','kucing','kumis','kunci','kue'],['kado','kipas','kertas','kotak','katak','kelinci']],['Pilih semua kata yang berawalan “ke-”',['kelinci','kereta','kelapa','kepiting','kertas'],['kado','kuda','kipas','kotak','kucing']],['Pilih semua nama hewan',['sapi','ayam','katak','gajah','semut','burung'],['meja','buku','sepatu','roti','payung','rumah']],['Pilih semua benda yang ada di kelas',['papan tulis','meja','kursi','buku','penghapus'],['perahu','kompor','bantal','kasur','traktor']]])},
 cb:{match:orIt(match('Tarik garis dari kata ke bebasannya',X.BEBASAN),orIt(match('Tarik garis dari nama hewan ke gambarnya',X.SATOAN),match('Tarik garis dari kata Cirebon ke artinya',X.TEMBUNG),.5),.6),
  bank:bank([[[['Bebasan dari umah: ___','griya'],['Bebasan dari sawah: ___','sabin'],['Bebasan dari ayam: ___','sawung']],'wanci'],[[['Bebasan dari wayah: ___','wanci'],['Bebasan dari udan: ___','jawoh'],['Bebasan dari balik: ___','wangsul']],'griya'],[[['Langit werna ___.','biru'],['Areng werna ___.','ireng'],['Godong werna ___.','ijo']],'kuning'],[[['Getih werna ___.','abang'],['Beras werna ___.','putih'],['Areng werna ___.','ireng']],'biru']]),
  multi:multi([['Pilih semua tembung bebasan',['griya','sabin','sawung','wanci','jawoh','wangsul'],['umah','sawah','ayam','wayah','udan','balik']],['Pilih semua aran satoan (nama hewan)',['sapi','kebo','kelinci','kucing','ayam'],['griya','udan','awan','srengenge','umah']]])},
 sd:{match:orIt(match('Tarik garis dari kata Sunda ke artinya',X.KULA,1),match('Tarik garis dari kata Sunda ke artinya',X.GIAT.filter(x=>x[0]!==x[1]),1),.55),
  order:order(['Bibi nuju ka warung.','Tétéh nuju tuang sangu.','Nini nuju kulem di kamar.','Adi nuju maca buku.','Akang nuju sasapu buruan.','Bapa nuju nginum cai.','Dédé nuju diajar maca.']),
  bank:bank([[[['Nini nuju ___ di kamar.','kulem'],['Adi nuju ___ buku.','maca'],['Bapa nuju ___ cai.','nginum']],'lumpat'],[[['bapa = ___','ayah'],['aki = ___','kakek'],['lanceuk = ___','kakak']],'adik'],[[['nini = ___','nenek'],['adi = ___','adik'],['aki = ___','kakek']],'paman']]),
  multi:multi([['Pilih semua anggota kulawarga (keluarga)',['bapa','nini','aki','lanceuk','adi','bibi'],['sakola','warung','buku','sapatu','imah']],['Pilih semua kagiatan (kegiatan)',['kulem','tuang','diajar','maca','nulis','lumpat'],['warung','imah','nini','buku','sakola']]])},
 pj:{match:match('Tarik garis ke pasangan yang tepat',[['Sepak bola','menendang'],['Bulu tangkis','raket'],['Renang','air'],['Berguling','matras'],['Lompat tali','tali'],['Merangkak','tangan dan lutut'],['Merayap','perut di lantai']]),
  order:order(['Kita melakukan pemanasan sebelum berolahraga.','Andi menendang bola ke gawang.','Sani melempar bola ke temannya.','Kami berlari di lapangan.','Adik melompati kardus kecil.']),
  bank:bank([[[['Bola sepak dimainkan dengan cara ___.','ditendang'],['Raket dipakai untuk ___ kok.','memukul'],['Bola basket ___ ke lantai.','dipantulkan']],'tidur'],[[['Sebelum olahraga, kita melakukan ___.','pemanasan'],['Setelah olahraga, kita minum ___.','air putih'],['Kita berguling di atas ___.','matras']],'meja']]),
  multi:multi([['Pilih semua gerak manipulatif (memakai benda)',X.MANI,X.NMANI],['Pilih semua yang BUKAN gerak manipulatif',X.NMANI,X.MANI],['Pilih semua kebiasaan sehat',['mandi','menggosok gigi','tidur cukup','makan sayur','berolahraga'],['begadang','jajan sembarangan','malas mandi','menggigit kuku']]])},
 pp:{match:orIt(match('Tarik garis dari sila ke lambangnya',X.SILA.map(x=>['Sila '+x[0],x[1]])),match('Tarik garis dari sebab ke akibat',[['Membuang sampah ke sungai','banjir'],['Tidur terlalu malam','kesiangan'],['Tidak menggosok gigi','sakit gigi'],['Tanaman tidak disiram','layu'],['Rajin belajar','pandai']]),.5),
  order:order(['Buanglah sampah di tempatnya.','Kami merapikan mainan bersama.','Aku mendengarkan nasihat ibu.','Cucilah tangan sebelum makan.','Kita harus menghormati guru.','Lampu dimatikan sebelum tidur.']),
  bank:bank([[[['Sampah dibuang ke ___.','tempat sampah'],['Tanaman disiram dengan ___.','air'],['Sebelum tidur kita menyikat ___.','gigi']],'jalan'],[[['Sampah di sungai menyebabkan ___.','banjir'],['Tidur terlalu malam membuat kita ___.','kesiangan'],['Mandi membuat badan kita ___.','bersih']],'hilang']]),
  multi:multi([['Pilih semua perbuatan yang baik',['merapikan mainan','menyiram tanaman','mendengarkan ibu','membuang sampah di tempatnya','membantu ayah'],['mengejek teman','mencoret dinding','membantah ibu','berebut mainan','membuang sampah di sungai']],['Pilih semua yang menjaga kebersihan',['menyapu lantai','mencuci tangan','mandi','kerja bakti'],['bermain gim','mencoret meja','membuang sampah di kelas','tidak mandi','berteriak']]])},
 pa:{match:orIt(match('Tarik garis dari nabi ke mukjizatnya',X.NABI),match('Tarik garis dari rukun Islam ke urutannya',RI),.7),
  order:orIt(rukun,order(['Kita bersyukur kepada Allah.','Nabi Nuh membuat perahu.','Allah memberikan banyak nikmat.','Kita harus bersikap sopan.']),.35),
  bank:bank([[[['Nabi Musa ___.','membelah lautan'],['Nabi Nuh ___.','membuat perahu'],['Nabi Sulaiman ___.','berbicara dengan hewan']],'menonton televisi'],[[['Kita bersyukur kepada ___.','Allah'],['Kitab suci umat Islam adalah ___.','Al-Qur’an'],['Salat wajib ada ___ waktu sehari.','lima']],'tujuh']]),
  multi:multi([['Pilih semua sikap terpuji',['sopan','jujur','rajin','suka menolong','bersyukur','sabar'],['sombong','berbohong','kasar','suka mengejek','malas']],['Pilih semua yang termasuk rukun Islam',RIN,NOTRI]])},
 ai:{match:orIt(match('Tarik garis ke pasangan yang tepat',[['Sebelum makan','Basmalah'],['Setelah makan','Hamdalah'],['Berbuat salah','Istigfar'],['Masuk Islam','Syahadat'],['Memberi salam','Assalamu’alaikum']]),match('Tarik garis dari rukun Islam ke urutannya',RI),.65),
  order:orIt(rukun,order(['Kalimat syahadat ada dua.','Basmalah dibaca sebelum makan.','Hamdalah dibaca setelah makan.','Muhammad adalah utusan Allah.']),.35),
  bank:bank([[[['Sebelum makan, kita membaca ___.','basmalah'],['Setelah makan, kita membaca ___.','hamdalah'],['Saat berbuat salah, kita membaca ___.','istigfar']],'puisi'],[[['“Tiada Tuhan selain Allah” adalah syahadat ___.','tauhid'],['“Muhammad utusan Allah” adalah syahadat ___.','rasul'],['Dua kalimat syahadat disebut ___.','syahadatain']],'zakat']]),
  multi:multi([['Pilih semua saat kita mengucapkan HAMDALAH',...tay('Hamdalah')],['Pilih semua saat kita mengucapkan BASMALAH',...tay('Basmalah')],['Pilih semua yang termasuk rukun Islam',RIN,NOTRI]])},
 km:{match:match('Tarik garis ke pasangan yang tepat',[['Pendiri Muhammadiyah','K.H. Ahmad Dahlan'],['Nama kecil K.H. Ahmad Dahlan','Muhammad Darwis'],['Murid teladan','Kiai Sudija'],['Kota berdirinya','Yogyakarta'],['Tahun berdirinya','1912'],['Gambar lambangnya','Matahari']]),
  order:order(['K.H. Ahmad Dahlan mendirikan sekolah.','Nama kecilnya Muhammad Darwis.','Kiai Sudija rajin belajar.','Kita harus menghormati guru.','Muhammadiyah adalah organisasi Islam.']),
  bank:bank([[[['Pendiri Muhammadiyah adalah ___.','K.H. Ahmad Dahlan'],['Murid teladannya bernama ___.','Kiai Sudija'],['Mereka bersama-sama mendirikan ___.','sekolah']],'pasar'],[[['Nama kecil K.H. Ahmad Dahlan adalah ___.','Muhammad Darwis'],['Nama organisasinya adalah ___.','Muhammadiyah'],['Kota berdirinya adalah ___.','Yogyakarta']],'Jakarta']]),
  multi:multi([['Pilih semua yang benar tentang K.H. Ahmad Dahlan',['mendirikan Muhammadiyah','mendirikan sekolah','rajin belajar agama','nama kecilnya Darwis'],['pemain bola','seorang pilot','mendirikan toko mainan','lahir di Jakarta','suka bermalas-malasan']],['Pilih semua sikap murid yang baik',['menghormati guru','rajin belajar','rajin menulis','mendengarkan guru'],['menyontek','gaduh di kelas','mengejek teman','datang terlambat','membantah guru']]])},
 sb:{match:orIt(match('Tarik garis dari alat musik ke cara bermainnya',X.ALAT.filter(x=>!x[1].includes(' '))),match('Tarik garis dari benda ke bentuknya',[['bola','lingkaran'],['potongan pizza','segitiga'],['pintu','persegi panjang'],['telur','oval'],['kaleng','tabung'],['ubin','persegi']]),.5),
  order:order(['Gitar dimainkan dengan dipetik.','Terompet dimainkan dengan ditiup.','Bola berbentuk seperti lingkaran.','Kami bernyanyi bersama guru.','Lagu cepat terdengar bersemangat.']),
  bank:bank([[[['Gitar dimainkan dengan cara ___.','dipetik'],['Terompet dimainkan dengan cara ___.','ditiup'],['Gendang dimainkan dengan cara ___.','dipukul']],'dimakan'],[[['Bentuk bola seperti ___.','lingkaran'],['Bentuk potongan pizza seperti ___.','segitiga'],['Bentuk kaleng seperti ___.','tabung']],'bintang']]),
  multi:multi([['Pilih semua lagu bertempo CEPAT',...lagu('Cepat')],['Pilih semua lagu bertempo LAMBAT',...lagu('Lambat')],['Pilih semua alat musik yang dipukul',...alat('dipukul')]])},
};

/* ---- Matematika, menyesuaikan kelas ---- */
const op=g=>{ // [soal, hasil]
  if(g<=2){const m=g===1?10:50;if(Math.random()<.5){const s=rnd(2,m),a=rnd(1,s-1);return[`${a} + ${s-a}`,s]}const a=rnd(3,m),b=rnd(1,a-1);return[`${a} − ${b}`,a-b]}
  const a=rnd(2,g<=4?10:15),b=rnd(2,10);return Math.random()<.6?[`${a} × ${b}`,a*b]:[`${a*b} ÷ ${b}`,a]};
const many=n=>Array.from({length:n},()=>op(ctx.grade()));
G.math={
 match:match('Tarik garis dari soal ke hasilnya',()=>many(60)),
 order:()=>{const g=ctx.grade(),m=[0,20,100,1000,10000,100000,1000000][g],s=new Set();while(s.size<4)s.add(rnd(1,m));const a=[...s].sort((x,y)=>x-y),up=Math.random()<.6;if(!up)a.reverse();
   return orderT(up?'Urutkan dari yang paling KECIL':'Urutkan dari yang paling BESAR',a.map(n=>n.toLocaleString('id-ID')))},
 multi:()=>{const P=many(300),by={};P.forEach(x=>(by[x[1]]=by[x[1]]||new Set()).add(x[0]));const T=Object.keys(by).filter(k=>by[k].size>=3);if(!T.length)return G.math.match();
   const t=pick(T),no=[...new Set(P.filter(x=>String(x[1])!==t).map(x=>x[0]))];return multi([[`Pilih semua yang hasilnya ${t}`,[...by[t]],no]])()}};
/* ---- Bahasa Inggris, dari kosakata sesuai level ---- */
const SENT={1:['I have a red book.','This is my bag.','The sky is blue.','It is a cat.','I like apples.','She is my mother.','The banana is yellow.','I can see a star.'],2:['My father is a doctor.','There are five books.','The cat is under the table.','I brush my teeth every morning.','We play in the garden.','She has two brothers.'],3:['She goes to school every day.','My sister can play the piano.','We visited our grandmother last week.','He is taller than his brother.','They are reading in the library.']};
const EB1=[[[['The sky is ___.','blue'],['The banana is ___.','yellow'],['The carrot is ___.','orange']],'black'],[[['I read a ___.','book'],['I write with a ___.','pencil'],['I sleep on a ___.','bed']],'cloud']];
const EB={1:EB1,2:[[[['Fish can ___.','swim'],['Birds can ___.','fly'],['I ___ my teeth.','brush']],'sleep'],[[['I drink ___.','water'],['I eat ___.','rice'],['I read a ___.','book']],'chair']],3:[[[['I ___ to school yesterday.','went'],['She is ___ a book.','reading'],['They ___ football every Sunday.','play']],'slept'],[[['A ___ helps sick people.','doctor'],['A ___ grows rice.','farmer'],['A ___ teaches students.','teacher']],'table']]};
const SAFE=['colors','numbers','animals','body','school','family','shapes','actions','jobs','numbers2'];
G.eng={
 match:()=>{const c=pick(ctx.cats()),em=!['colors','shapes'].includes(c.id);return match(em?'Tarik garis ke gambar yang tepat':'Tarik garis dari kata Inggris ke artinya',c.w.map(w=>[w[0],em?w[2]:w[1]]))()},
 order:()=>{const q=order(SENT[ctx.level()])();q.say=q.ans.join(' ');return q},
 bank:()=>bank(EB[ctx.level()])(),
 multi:()=>{const C=sh(ctx.cats().filter(c=>SAFE.includes(c.id)&&!c.id.startsWith('numbers')));if(C.length<2)return G.eng.match();
   const yes=C[0].w.map(w=>w[0]),no=C.slice(1).flatMap(c=>c.w.map(w=>w[0])).filter(w=>!yes.includes(w));return multi([[`Pilih semua kata bertema: ${C[0].t}`,yes,no]])()}};
return G;
};
