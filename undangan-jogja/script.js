// ====== EDIT DI SINI ======
const CONFIG = {
  date: '2027-01-16T16:00:00+07:00',          // tanggal & jam acara
  place: 'Tirtodipuran, Mantrijeron, Yogyakarta', // untuk Google Maps
  wa: '6281234567890',                        // nomor WhatsApp (tanpa +)
  names: 'Sekar & Raka',
  music: '',                                  // contoh: 'assets/musik.mp3' (kosong = tanpa musik)
  aktif: { mulai: '2027-01-01', paket: '2w' }  // masa aktif: tanggal tayang (TTTT-BB-HH), paket '2w' = 14 hari, '1m' = 30 hari
};
// ==========================
// mode demo (?demo=1) dari katalog toko: tidak kedaluwarsa dan tanpa musik
const DEMO = new URLSearchParams(location.search).has('demo');
const _akhir = new Date(CONFIG.aktif.mulai + 'T00:00:00+07:00');
_akhir.setDate(_akhir.getDate() + (CONFIG.aktif.paket === '1m' ? 30 : 14));
if (!DEMO && Date.now() > _akhir) {
  document.body.innerHTML = '<div style="min-height:100vh;display:grid;place-content:center;gap:10px;padding:28px;text-align:center;background:#f6f0df;color:#6e1f2a;font-family:Josefin Sans,sans-serif"><h1 style="font-family:Abril Fatface,Georgia,serif;font-weight:400;font-size:28px">Undangan ini sudah berakhir</h1><p style="font-size:14px">Terima kasih atas doa dan kehadiran Anda.</p></div>';
} else {
const $ = s => document.querySelector(s);
const order = ['opening','quotes','mempelai','acara','maps','rsvp','thanks'];
const labels = {opening:['✉︎','Opening'],quotes:['☾','Quotes'],mempelai:['♥︎','Mempelai'],acara:['◷','Acara'],maps:['⌖','Maps'],rsvp:['✎','RSVP'],thanks:['⌂','Thanks']};
let cur = 0;

const nav = $('#nav');
order.forEach((id,i)=>{
  const b = document.createElement('button');
  b.innerHTML = `<i>${labels[id][0]}</i>${labels[id][1]}`;
  b.onclick = () => go(i);
  nav.appendChild(b);
});
document.querySelectorAll('.sec').forEach(s=>[...s.children].forEach((c,i)=>c.style.setProperty('--i',i)));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(order.indexOf(b.dataset.go)));

function go(i){
  i = Math.max(0, Math.min(order.length-1, i)); cur = i;
  document.querySelectorAll('.sec').forEach((s,k)=>s.classList.toggle('on',k===i));
  [...nav.children].forEach((b,k)=>b.classList.toggle('on',k===i));
  nav.classList.toggle('hide', i===0);
  $('#fab').classList.toggle('top', i===0);
  const a = nav.children[i]; if(a) nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.clientWidth/2,behavior:'smooth'});
  document.querySelector('.sec.on').scrollTop = 0;
  if(i===1) play();
}

// swipe
let x0=null;
addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
addEventListener('touchend',e=>{
  if(x0===null||cur===0) {x0=null;return}
  const d=e.changedTouches[0].clientX-x0; x0=null;
  if(Math.abs(d)>70) go(cur+(d<0?1:-1));
});

// tamu: ?to=Nama&ket=VIP
const q = new URLSearchParams(location.search);
if(q.get('to')) $('#guest').textContent = q.get('to');
if(q.get('ket')) $('#tag').textContent = q.get('ket');

// tanggal
const d = new Date(CONFIG.date);
$('#hari').textContent = d.toLocaleDateString('id-ID',{weekday:'long',timeZone:'Asia/Jakarta'});
$('#tgl').textContent = d.toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric',timeZone:'Asia/Jakarta'});

// maps & wa
const mq = encodeURIComponent(CONFIG.place);
$('#mapframe').src = `https://www.google.com/maps?q=${mq}&output=embed`;
$('#route').href = `https://www.google.com/maps/search/?api=1&query=${mq}`;
const wa = `https://wa.me/${CONFIG.wa}?text=${encodeURIComponent('Assalamualaikum, saya ingin konfirmasi kehadiran di pernikahan '+CONFIG.names+'.')}`;
$('#wa').href = wa; $('#wab').onclick = () => open(wa,'_blank');

// hitung mundur
function tick(){
  let s = Math.max(0, Math.floor((d - Date.now())/1000));
  const v = [Math.floor(s/86400), Math.floor(s%86400/3600), Math.floor(s%3600/60), s%60];
  ['cd','ch','cm','cs'].forEach((id,i)=>$('#'+id).textContent=v[i]);
}
tick(); setInterval(tick,1000);

// musik (opsional: taruh file assets/musik.mp3)
const bgm = $('#bgm'), mus = $('#mus');
if (CONFIG.music && !DEMO) bgm.src = CONFIG.music;
function play(){ bgm.play().then(()=>mus.classList.add('play')).catch(()=>{}); }
mus.onclick = () => bgm.paused ? play() : (bgm.pause(), mus.classList.remove('play'));

go(0);
}
