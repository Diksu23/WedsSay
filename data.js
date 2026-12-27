/* =====================================================================
   DATA TOKO — file ini satu-satunya yang perlu diedit untuk mengubah
   isi katalog. Edit langsung di GitHub (ikon pensil), lalu "Commit".
   ===================================================================== */

/* 1. PENGATURAN TOKO */
const CONFIG = {
  wa: "6287838861348",   // nomor WhatsApp admin: 62 + nomor tanpa 0 di depan
  brand: "InviTea",
  formEndpoint: "https://script.google.com/macros/s/AKfycbx5Rc5o-xnkwPZpQP0nsCF54397-AGIHVa0wy_GZHzR3h-lxvXfob1R6yhCp-6dG6AvmQ/exec",      // opsional: URL Formspree / Google Apps Script. Kosong = pesanan dikirim lewat WhatsApp
  tentang: "InviTea adalah studio undangan pernikahan digital. Pilih desain, kirimkan data Anda, dan undangan siap dibagikan ke semua tamu lewat satu tautan."
};

// --- Mulai kode fitur baru ---
  document.addEventListener('DOMContentLoaded', () => {
    // ... (lihat invitea_merged_script.js untuk implementasi lengkap magnetic, ticker, musik, bundling, add-ons, dialog
  ilustrasi) ...
  });
  // --- Akhir kode fitur baru ---

/* 2. MASA AKTIF (lama undangan tayang di internet)
   harga tema = harga untuk paket pertama. "tambah" = biaya tambahan paket lain. */
const DURASI = [
  { id: "2w", label: "2 minggu", hari: 14, tambah: 0,     ket: "Pas untuk undangan yang disebar mendekati hari acara." },
  { id: "1m", label: "1 bulan",  hari: 30, tambah: 30000, ket: "Lebih longgar: sebar lebih awal dan terima ucapan setelah acara." }
];

/* 3. DAFTAR TEMA
   CARA MENAMBAH TEMA BARU: salin satu baris { ... }, tempel di bawah baris terakhir
   (jangan lupa koma), lalu ubah isinya.
   Gambar pratinjau: unggah file ke folder assets/themes/ dengan nama  <id>.jpg
   (contoh: assets/themes/melati-putih.jpg). Tanpa gambar, kartu memakai desain warna otomatis.

   id        : huruf kecil dan tanda hubung, harus unik
   tags      : label gaya, otomatis jadi tombol filter
   harga     : harga untuk masa aktif paket pertama.  coret: harga sebelum diskon (0 = tanpa diskon)
   warna     : [latar, aksen lembut, warna teks/hiasan]
   nm, tgl   : nama dan tanggal contoh yang tampil di kartu
   badge     : opsional, mis. "Baru rilis"       unggulan: true = tampil di slide beranda
   plus      : opsional, fitur tambahan di luar BASE
   demo      : opsional, alamat halaman demo undangan, mis. "undangan-vintage/index.html".
               Dipakai tombol "Coba langsung" dan "Pratinjau langsung di sini". Kosong = template standar.                                             */
const BASE = ["Tautan tamu personal", "RSVP online", "Galeri foto", "Musik latar", "Peta lokasi"];
const THEMES = [
  { id: "jogja-klasik", nama: "Jogja Klasik", tags: ["Klasik", "Tradisional", "Ilustrasi"], harga: 189000, coret: 0, warna: ["#f6f0df", "#e9dcc0", "#7a2a33"], nm: "Sekar & Raka", tgl: "16 Januari 2027", badge: "Baru", demo: "undangan-jogja/index.html", desc: "Ilustrasi pengantin bernuansa Jogja di atas motif batik emas. Geser antar halaman seperti buku cerita.", fitur: ["Tautan tamu personal", "Konfirmasi lewat WhatsApp", "Peta lokasi Google Maps", "Hitung mundur acara", "Musik latar", "Navigasi geser antar halaman"] },
  { id: "cinema-lantern", nama: "Cinema Lantern", tags: ["Modern", "Romantis", "Sinematik"], harga: 229000, coret: 0, warna: ["#1b1160", "#4b2a9a", "#ffb347"], nm: "Alya & Bima", tgl: "12 September 2027", badge: "Baru", demo: "undangan-sinema/index.html", desc: "Undangan berbentuk film: langit malam, layar bioskop, lalu festival lentera. Ketuk untuk lanjut, tahan untuk jeda.", fitur: ["Film pembuka interaktif", "Tautan tamu personal", "Detail acara di dalam lentera", "Hitung mundur acara", "Konfirmasi lewat WhatsApp", "Amplop digital", "Musik latar"] },
  { id: "vintage-old-money", nama: "Old Money Vintage", tags: ["Klasik", "Mewah", "Elegan"], harga: 249000, coret: 299000, warna: ["#3a281c", "#e9d3a3", "#c9a96e"], nm: "Olivia & Ethan", tgl: "13 Oktober 2029", unggulan: true, badge: "Demo lengkap", demo: "undangan-vintage/index.html", desc: "Cokelat espresso, bingkai emas berornamen, dan tiket bersegel lilin. Mewah dan berkelas.", plus: ["Amplop digital", "Rangkaian acara", "Ucapan tamu", "Hitung mundur acara"] },
  { id: "petal-romantis", nama: "Petal Romantis", tags: ["Romantis", "Floral", "Elegan"], harga: 199000, coret: 0, warna: ["#fffafb", "#fbe3ea", "#a8324f"], nm: "Alya & Bima", tgl: "12 September 2027", unggulan: true, badge: "Demo lengkap", demo: "undangan-romantis/index.html", desc: "Kelopak bunga berjatuhan, tirai yang membuka, dan banyak pop-up interaktif.", plus: ["Amplop digital", "Kisah kami", "Galeri interaktif"] },
  { id: "krem-melati", nama: "Krem Melati", tags: ["Floral", "Rustic"], harga: 179000, coret: 0, warna: ["#fdf6ea", "#ebe2cf", "#5a4638"], nm: "Willow & Kala", tgl: "20 Juli 2027", unggulan: true, badge: "Demo lengkap", demo: "undangan-krem/index.html", desc: "Krem hangat dengan melati, polaroid, dan amplop hijau sage. Manis dan hangat.", plus: ["Amplop digital", "Hitung mundur acara"] },
  { id: "bright-simple", nama: "Bright Simple", tags: ["Minimalis", "Modern"], harga: 129000, coret: 0, warna: ["#ffffff", "#fdeef1", "#b94a62"], nm: "Alya & Bima", tgl: "12 September 2027", badge: "Demo lengkap", demo: "undangan-simple/index.html", desc: "Bersih dan ceria dengan banyak ruang putih. Cepat dibuka dan mudah dibaca.", plus: ["Amplop digital", "Hitung mundur acara"] },
  { id: "melati-putih",  nama: "Melati Putih",  tags: ["Floral", "Elegan"],      harga: 149000, coret: 199000, warna: ["#ffffff", "#fbe3ea", "#8a3a52"], nm: "Alya & Bima",   tgl: "12 September 2027", unggulan: true, desc: "Rangkaian melati halus di atas putih bersih. Terasa suci, lembut, dan hangat.", plus: ["Amplop digital"] },
  { id: "rose-quartz",   nama: "Rose Quartz",   tags: ["Elegan", "Romantis"],    harga: 179000, coret: 229000, warna: ["#fff7f9", "#f6cfd9", "#7d2f47"], nm: "Sinta & Dimas", tgl: "21 November 2027",  unggulan: true, badge: "Baru rilis", desc: "Gradasi merah muda lembut dengan bingkai klasik yang anggun.", plus: ["Amplop digital", "Hitung mundur acara"] },
  { id: "golden-hour",   nama: "Golden Hour",   tags: ["Elegan", "Mewah"],       harga: 199000, coret: 249000, warna: ["#fffdf6", "#f7e6bd", "#7a5a1e"], nm: "Maya & Reza",   tgl: "30 Januari 2028",   unggulan: true, badge: "Paket eksklusif", desc: "Nuansa emas muda seperti cahaya sore. Mewah tanpa terasa berat.", plus: ["Amplop digital", "Hitung mundur acara", "Video pembuka"] },
  { id: "lavender-mist", nama: "Lavender Mist", tags: ["Floral", "Romantis"],    harga: 139000, coret: 0,      warna: ["#fdfbff", "#e6dcf5", "#5d4688"], nm: "Tiara & Galih", tgl: "18 Desember 2027",  unggulan: true, badge: "Baru rilis", desc: "Lavender berkabut yang menenangkan, cocok untuk acara pagi yang tenang.", plus: ["Amplop digital"] },
  { id: "pearl-minimal", nama: "Pearl Minimal", tags: ["Minimalis", "Modern"],   harga: 99000,  coret: 0,      warna: ["#ffffff", "#eef3f9", "#46566b"], nm: "Nadia & Raka",  tgl: "3 Oktober 2027",    desc: "Tata letak lapang dengan huruf tegas. Untuk pasangan yang suka sederhana." },
  { id: "sage-leaf",     nama: "Sage Leaf",     tags: ["Floral", "Rustic"],      harga: 129000, coret: 0,      warna: ["#fbfdf8", "#dcebd9", "#3f5e45"], nm: "Laras & Arga",  tgl: "7 Agustus 2027",    desc: "Dedaunan hijau muda yang segar untuk pesta kebun atau akad pagi.", plus: ["Hitung mundur acara"] },
  { id: "biru-langit",   nama: "Biru Langit",   tags: ["Minimalis", "Modern"],   harga: 119000, coret: 149000, warna: ["#ffffff", "#d9e9f7", "#2f5478"], nm: "Citra & Fajar", tgl: "15 Mei 2027",       desc: "Biru langit yang cerah dan tenang, dengan garis emas tipis.", plus: ["Amplop digital"] },
  { id: "peach-blossom", nama: "Peach Blossom", tags: ["Floral", "Modern"],      harga: 129000, coret: 159000, warna: ["#fffaf6", "#fcd9c8", "#9a4d34"], nm: "Dewi & Yoga",   tgl: "25 Juli 2027",      desc: "Bunga persik berwarna hangat, ceria tapi tetap rapi." },
  { id: "mint-garden",   nama: "Mint Garden",   tags: ["Minimalis", "Rustic"],   harga: 109000, coret: 0,      warna: ["#fbfffd", "#d3f0e5", "#2f6a58"], nm: "Rina & Satria", tgl: "9 Oktober 2027",    desc: "Hijau mint bersih dengan hiasan ranting tipis. Ringan dan segar." },
  { id: "ivory-classic", nama: "Ivory Classic", tags: ["Klasik", "Elegan"],      harga: 159000, coret: 0,      warna: ["#fffef9", "#f2ead8", "#6b5530"], nm: "Putri & Hendra", tgl: "4 Desember 2027",  desc: "Gading dan emas tua dengan huruf bersambung. Terasa seperti undangan cetak yang mahal.", plus: ["Amplop digital", "Hitung mundur acara"] },
  { id: "coral-sunrise", nama: "Coral Sunrise", tags: ["Modern", "Cerah"],       harga: 119000, coret: 0,      warna: ["#fffbf9", "#ffd0c4", "#a63f2f"], nm: "Nisa & Kevin",  tgl: "11 April 2027",     desc: "Warna koral cerah seperti matahari terbit. Penuh semangat." },
  { id: "pastel-cloud",  nama: "Pastel Cloud",  tags: ["Minimalis", "Romantis"], harga: 99000,  coret: 129000, warna: ["#fbfdff", "#e4ecf9", "#4b5f86"], nm: "Ayu & Dika",    tgl: "27 Februari 2028",  desc: "Awan pastel yang lembut. Sederhana dan menenangkan." }
];
