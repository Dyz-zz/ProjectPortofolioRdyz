/* =====================================================================
   script.js — Maju Motor (Service Booking Management)
   1. Data & fungsi bantu   2. Beranda       3. Sparepart   4. Booking
   5. Status servis         6. Pembayaran    7. Jalankan
   ===================================================================== */


/* ========== 1. DATA & FUNGSI BANTU ========== */

// Kelas harga berdasarkan kapasitas mesin (cc)
const KELAS = [
  { nama: "≤ 110 cc",   maks: 110 },
  { nama: "111–125 cc", maks: 125 },
  { nama: "126–160 cc", maks: 160 },
  { nama: "> 160 cc",   maks: Infinity }
];

// Mengembalikan nomor kelas (0-3) dari nilai cc
function kelasIndex(cc) {
  for (let i = 0; i < KELAS.length; i++) {
    if (cc <= KELAS[i].maks) return i;
  }
  return KELAS.length - 1;
}

// Daftar motor. jenis: "matic", "bebek", atau "sport"
const MOTOR = [
  { nama: "Honda Beat",         cc: 110, jenis: "matic" },
  { nama: "Honda Scoopy",       cc: 110, jenis: "matic" },
  { nama: "Honda Genio",        cc: 110, jenis: "matic" },
  { nama: "Suzuki Address",     cc: 110, jenis: "matic" },
  { nama: "Honda Revo",         cc: 110, jenis: "bebek" },
  { nama: "Honda Supra X 125",  cc: 125, jenis: "bebek" },
  { nama: "Yamaha Jupiter Z1",  cc: 115, jenis: "bebek" },
  { nama: "Honda Vario 125",    cc: 125, jenis: "matic" },
  { nama: "Yamaha Mio",         cc: 125, jenis: "matic" },
  { nama: "Yamaha Fino",        cc: 125, jenis: "matic" },
  { nama: "Yamaha Gear",        cc: 125, jenis: "matic" },
  { nama: "Yamaha Lexi",        cc: 125, jenis: "matic" },
  { nama: "Honda Vario 160",    cc: 160, jenis: "matic" },
  { nama: "Honda PCX 160",      cc: 160, jenis: "matic" },
  { nama: "Honda ADV 160",      cc: 160, jenis: "matic" },
  { nama: "Yamaha NMAX",        cc: 155, jenis: "matic" },
  { nama: "Yamaha Aerox",       cc: 155, jenis: "matic" },
  { nama: "Yamaha R15",         cc: 155, jenis: "sport" },
  { nama: "Yamaha Vixion",      cc: 155, jenis: "sport" },
  { nama: "Honda CB150R",       cc: 150, jenis: "sport" },
  { nama: "Honda CRF150L",      cc: 150, jenis: "sport" },
  { nama: "Suzuki Satria F150", cc: 150, jenis: "sport" },
  { nama: "Yamaha XMAX",        cc: 250, jenis: "matic" },
  { nama: "Honda Forza",        cc: 250, jenis: "matic" },
  { nama: "Kawasaki Ninja 250", cc: 250, jenis: "sport" }
];
// Nomor id motor diberikan otomatis sesuai urutan
MOTOR.forEach(function (m, i) { m.id = i + 1; });

// Layanan: harga berupa array 4 angka (satu per kelas cc)
// hanya: "matic" artinya layanan hanya untuk motor matic
const LAYANAN = [
  { id: 1, ikon: "🛢️", nama: "Ganti Oli",       harga: [40000, 50000, 60000, 85000],     durasi: "30 menit", deskripsi: "Jasa bongkar pasang dan penggantian oli mesin, plus cek kebocoran.", saran: "Ganti Oli: oli mesin belum termasuk, pilih di halaman Sparepart." },
  { id: 2, ikon: "🔧", nama: "Servis Ringan",   harga: [65000, 85000, 105000, 140000],   durasi: "1 jam",    deskripsi: "Pembersihan filter udara, busi, dan setel rantai." },
  { id: 3, ikon: "🛑", nama: "Servis Rem",      harga: [55000, 70000, 85000, 120000],    durasi: "45 menit", deskripsi: "Jasa bongkar pasang, bersihkan, dan setel rem.", saran: "Servis Rem: kampas rem belum termasuk, pilih di halaman Sparepart bila perlu diganti." },
  { id: 4, ikon: "⚙️", nama: "Tune Up Lengkap", harga: [150000, 180000, 220000, 280000], durasi: "2 jam",    deskripsi: "Jasa setel injeksi/karburator, pembersihan filter, dan cek kelistrikan.", saran: "Tune Up: busi dan filter baru belum termasuk, pilih di halaman Sparepart bila perlu diganti." },
  { id: 5, ikon: "🛞", nama: "Ganti Ban",       harga: [20000, 25000, 30000, 45000],     durasi: "30 menit", deskripsi: "Jasa bongkar pasang ban.", saran: "Ganti Ban: ban baru belum termasuk, pilih di halaman Sparepart." },
  { id: 6, ikon: "🏍️", nama: "Servis CVT",      harga: [80000, 90000, 110000, 150000],   durasi: "1,5 jam",  deskripsi: "Pembersihan dan pelumasan CVT. Khusus motor matic.", hanya: "matic" }
];

// Sparepart: harga bisa angka tunggal atau array 4 angka (per kelas cc)
// tipe: "matic" atau "manual" (bebek/sport); kosong = cocok untuk semua
const SPAREPART = [
  // Oli & Pelumas
  { kategori: "Oli & Pelumas", nama: "Oli Mesin Matic 0,8 L",        harga: [48000, 53000, 62000, 82000], tipe: "matic" },
  { kategori: "Oli & Pelumas", nama: "Oli Mesin Bebek/Sport 1 L",    harga: [52000, 58000, 68000, 88000], tipe: "manual" },
  { kategori: "Oli & Pelumas", nama: "Oli Gardan 120 ml",            harga: 16000, tipe: "matic" },
  { kategori: "Oli & Pelumas", nama: "Minyak Rem DOT 3",             harga: 22000 },
  { kategori: "Oli & Pelumas", nama: "Cairan Radiator 1 L",          harga: 38000 },
  { kategori: "Oli & Pelumas", nama: "Pelumas Rantai (Spray)",       harga: 35000, tipe: "manual" },
  // Rem
  { kategori: "Rem", nama: "Kampas Rem Depan (Cakram)",    harga: [38000, 42000, 55000, 85000] },
  { kategori: "Rem", nama: "Kampas Rem Belakang (Tromol)", harga: [32000, 38000, 45000, 60000] },
  { kategori: "Rem", nama: "Piringan Cakram",              harga: [120000, 165000, 220000, 350000] },
  { kategori: "Rem", nama: "Kabel Rem",                    harga: 27000 },
  // Kelistrikan
  { kategori: "Kelistrikan", nama: "Busi Standar",          harga: [18000, 22000, 26000, 32000] },
  { kategori: "Kelistrikan", nama: "Busi Iridium",          harga: [88000, 97000, 115000, 150000] },
  { kategori: "Kelistrikan", nama: "Aki Kering 12V",        harga: [150000, 175000, 210000, 320000] },
  { kategori: "Kelistrikan", nama: "Lampu Depan LED",       harga: [65000, 78000, 95000, 140000] },
  { kategori: "Kelistrikan", nama: "Lampu Belakang (Stop)", harga: [45000, 55000, 70000, 110000] },
  { kategori: "Kelistrikan", nama: "Lampu Sein (sepasang)", harga: 30000 },
  { kategori: "Kelistrikan", nama: "Kiprok / Regulator",    harga: [105000, 125000, 165000, 260000] },
  { kategori: "Kelistrikan", nama: "Koil Pengapian",        harga: [85000, 110000, 150000, 240000] },
  { kategori: "Kelistrikan", nama: "Sekring (set)",         harga: 15000 },
  { kategori: "Kelistrikan", nama: "Klakson",               harga: 45000 },
  // Filter
  { kategori: "Filter", nama: "Filter Udara",  harga: [30000, 38000, 48000, 75000] },
  { kategori: "Filter", nama: "Filter Oli",    harga: [25000, 32000, 38000, 55000] },
  { kategori: "Filter", nama: "Filter Bensin", harga: 27000 },
  // Ban & Roda
  { kategori: "Ban & Roda", nama: "Ban Luar Depan",     harga: [190000, 225000, 300000, 480000] },
  { kategori: "Ban & Roda", nama: "Ban Luar Belakang",  harga: [230000, 265000, 350000, 560000] },
  { kategori: "Ban & Roda", nama: "Ban Dalam",          harga: [35000, 38000, 45000, 65000] },
  { kategori: "Ban & Roda", nama: "Bearing Roda",       harga: [40000, 45000, 60000, 95000] },
  // Penggerak
  { kategori: "Penggerak", nama: "V-Belt CVT",           harga: [95000, 115000, 150000, 260000],  tipe: "matic" },
  { kategori: "Penggerak", nama: "Roller CVT (set)",     harga: [55000, 68000, 90000, 160000],    tipe: "matic" },
  { kategori: "Penggerak", nama: "Kampas Ganda CVT",     harga: [120000, 150000, 190000, 320000], tipe: "matic" },
  { kategori: "Penggerak", nama: "Rantai + Gear Set",    harga: [190000, 230000, 290000, 420000], tipe: "manual" },
  { kategori: "Penggerak", nama: "Kampas Kopling",       harga: [75000, 92000, 130000, 210000],   tipe: "manual" },
  { kategori: "Penggerak", nama: "Kabel Kopling",        harga: 30000, tipe: "manual" },
  { kategori: "Penggerak", nama: "Kabel Gas",            harga: 32000 },
  // Mesin
  { kategori: "Mesin", nama: "Seher Kit (Piston Set)",     harga: [180000, 240000, 320000, 550000] },
  { kategori: "Mesin", nama: "Paking Mesin (set)",         harga: [75000, 95000, 130000, 210000] },
  { kategori: "Mesin", nama: "Rantai Keteng (Timing)",     harga: [85000, 110000, 150000, 240000] },
  { kategori: "Mesin", nama: "Pembersih Injektor 100 ml",  harga: 35000 },
  // Suspensi
  { kategori: "Suspensi", nama: "Shockbreaker Belakang",       harga: [200000, 260000, 340000, 650000] },
  { kategori: "Suspensi", nama: "Seal Shock Depan (sepasang)", harga: [35000, 45000, 60000, 90000] },
  { kategori: "Suspensi", nama: "Bearing Kemudi (Komstir)",    harga: [55000, 70000, 95000, 150000] },
  // Body & Aksesori
  { kategori: "Body & Aksesori", nama: "Spion (sepasang)",    harga: 45000 },
  { kategori: "Body & Aksesori", nama: "Handgrip (sepasang)", harga: 32000 },
  { kategori: "Body & Aksesori", nama: "Cover Motor",         harga: [70000, 85000, 100000, 160000] }
];
SPAREPART.forEach(function (p, i) { p.id = i + 1; });

const IKON_KATEGORI = {
  "Oli & Pelumas": "🛢️",
  "Rem": "🛑",
  "Kelistrikan": "🔋",
  "Filter": "🌬️",
  "Ban & Roda": "🛞",
  "Penggerak": "⛓️",
  "Mesin": "🔩",
  "Suspensi": "🔧",
  "Body & Aksesori": "🏍️"
};

// Kunci V3 supaya data lama yang formatnya beda tidak ikut terbaca
const STORAGE_KEY = "bookingServisMotorV3";
const KERANJANG_KEY = "keranjangSparepartV3";
const MOTOR_KEY = "motorTerpilihV3";
const LAYANAN_KEY = "layananTerpilihV3";

// --- LocalStorage ---
function bacaStorage(kunci) {
  try {
    return JSON.parse(localStorage.getItem(kunci)) || [];
  } catch (error) {
    return [];
  }
}

function ambilBooking() { return bacaStorage(STORAGE_KEY); }
function simpanBooking(daftar) { localStorage.setItem(STORAGE_KEY, JSON.stringify(daftar)); }
function ambilKeranjang() { return bacaStorage(KERANJANG_KEY); }
function simpanKeranjang(daftar) { localStorage.setItem(KERANJANG_KEY, JSON.stringify(daftar)); }

// Motor yang dipilih disimpan supaya dipakai di halaman Sparepart dan Booking
function ambilMotor() {
  try {
    return JSON.parse(localStorage.getItem(MOTOR_KEY));
  } catch (error) {
    return null;
  }
}

function simpanMotor(motor) {
  if (motor) {
    localStorage.setItem(MOTOR_KEY, JSON.stringify(motor));
  } else {
    localStorage.removeItem(MOTOR_KEY);
  }
}

// --- Fungsi bantu ---
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function buatKode() {
  return "SRV-" + Date.now().toString().slice(-6);
}

// Mengamankan teks input pengguna sebelum dimasukkan ke innerHTML
function escapeHTML(teks) {
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Menampilkan/menghapus pesan error di bawah input
function setError(id, pesan) {
  document.getElementById("error-" + id).textContent = pesan;
  const input = document.getElementById(id);
  if (input) input.classList.toggle("invalid", pesan !== "");
}

// Menampilkan/menghapus error, mengembalikan true jika input VALID
function periksa(id, salah, pesan) {
  setError(id, salah ? pesan : "");
  return !salah;
}

// --- Harga menurut kelas cc motor yang dipilih ---
// Belum pilih motor = kelas pertama
function indeksKelas() {
  const motor = ambilMotor();
  return motor ? kelasIndex(motor.cc) : 0;
}

function hargaLayanan(layanan) {
  return layanan.harga[indeksKelas()];
}

function hargaPart(part) {
  return Array.isArray(part.harga) ? part.harga[indeksKelas()] : part.harga;
}

// Tipe motor: "matic", "manual" (bebek/sport), atau null (motor lainnya)
function tipeMotor(motor) {
  if (motor.jenis === "matic") return "matic";
  if (motor.jenis === "bebek" || motor.jenis === "sport") return "manual";
  return null;
}

// Apakah item (layanan/sparepart) cocok untuk motor yang dipilih?
function cocokTipe(tipeItem) {
  const motor = ambilMotor();
  if (!tipeItem || !motor) return true;
  const tipe = tipeMotor(motor);
  return tipe === null || tipe === tipeItem;
}

function teksKelas() {
  const motor = ambilMotor();
  if (!motor) {
    return "Belum memilih motor. Harga ditampilkan untuk kelas " + KELAS[0].nama + ".";
  }
  return `${motor.nama} (${motor.cc} cc) → harga kelas ${KELAS[kelasIndex(motor.cc)].nama}`;
}

const infoKelasEl = document.getElementById("infoKelas");

function tampilInfoKelas() {
  if (infoKelasEl) infoKelasEl.textContent = teksKelas();
}

// Mengisi dropdown motor, dikelompokkan per kelas cc (optgroup)
function isiDropdownMotor(select, denganLainnya) {
  select.innerHTML = '<option value="">-- Pilih motor --</option>';

  KELAS.forEach(function (kelas, i) {
    const grup = document.createElement("optgroup");
    grup.label = kelas.nama;
    MOTOR.forEach(function (m) {
      if (kelasIndex(m.cc) === i) {
        const opsi = document.createElement("option");
        opsi.value = m.id;
        opsi.textContent = `${m.nama} (${m.cc} cc)`;
        grup.appendChild(opsi);
      }
    });
    select.appendChild(grup);
  });

  if (denganLainnya) {
    const lain = document.createElement("option");
    lain.value = "lain";
    lain.textContent = "Lainnya (tidak ada di daftar)";
    select.appendChild(lain);
  }

  const tersimpan = ambilMotor();
  if (tersimpan) select.value = String(tersimpan.id);
}

// --- Perhitungan biaya ---
// Jasa: jumlahkan harga tiap layanan
function hitungSubtotalJasa(daftar) {
  let total = 0;
  for (const item of daftar) {
    total += item.harga;
  }
  return total;
}

// Sparepart: harga satuan x jumlah (qty), lalu dijumlahkan
function hitungSubtotalSparepart(daftar) {
  let total = 0;
  for (const item of daftar) {
    total += item.harga * item.qty;
  }
  return total;
}

// --- Keranjang sparepart ---
// Isi keranjang hanya {id, qty}; harga dihitung ulang sesuai motor yang dipilih
function detailKeranjang() {
  const hasil = [];
  ambilKeranjang().forEach(function (k) {
    const p = SPAREPART.find(function (x) { return x.id === k.id; });
    if (p && cocokTipe(p.tipe)) {
      hasil.push({ id: p.id, nama: p.nama, harga: hargaPart(p), qty: k.qty });
    }
  });
  return hasil;
}

function tambahKeKeranjang(id, qty) {
  const keranjang = ambilKeranjang();
  const ada = keranjang.find(function (k) { return k.id === id; });
  if (ada) {
    ada.qty = Math.min(ada.qty + qty, 10);
  } else {
    keranjang.push({ id: id, qty: qty });
  }
  simpanKeranjang(keranjang);
}

// Ubah jumlah sparepart (+1 / -1); jika jumlah jadi 0, item dihapus
function ubahQty(id, selisih) {
  const keranjang = ambilKeranjang();
  const item = keranjang.find(function (k) { return k.id === id; });
  if (!item) return;
  item.qty = Math.min(item.qty + selisih, 10);
  simpanKeranjang(keranjang.filter(function (k) { return k.qty >= 1; }));
}

// Layanan yang dipilih di halaman Booking (disimpan sebagai daftar id)
function detailLayananTersimpan() {
  const hasil = [];
  bacaStorage(LAYANAN_KEY).forEach(function (id) {
    const l = LAYANAN.find(function (x) { return x.id === id; });
    if (l && cocokTipe(l.hanya)) {
      hasil.push({ id: l.id, nama: l.nama, harga: hargaLayanan(l) });
    }
  });
  return hasil;
}


/* ========== 2. BERANDA ========== */

const gridLayanan = document.getElementById("gridLayanan");

function initBeranda() {
  // Looping: buat satu kartu untuk setiap layanan
  LAYANAN.forEach(function (item) {
    const kartu = document.createElement("article");
    kartu.className = "kartu";
    kartu.innerHTML = `
      <div class="ikon">${item.ikon}</div>
      <h3>${item.nama}</h3>
      <p>${item.deskripsi}</p>
      <p class="meta">⏱ Estimasi ${item.durasi}</p>
      <p class="termasuk">✔ Sudah termasuk jasa bongkar pasang</p>
      <p class="harga">Jasa mulai ${formatRupiah(item.harga[0])}</p>
      <a class="btn" href="booking.html?layanan=${item.id}">Pesan Layanan Ini</a>
    `;
    gridLayanan.appendChild(kartu);
  });
}


/* ========== 3. SPAREPART ========== */

const gridSparepart = document.getElementById("gridSparepart");
const cariSparepart = document.getElementById("cariSparepart");
const tabKategori = document.getElementById("tabKategori");
const motorSparepart = document.getElementById("motorSparepart");
const btnKeranjang = document.getElementById("btnKeranjang");
const panelKeranjang = document.getElementById("panelKeranjang");
let kategoriAktif = "Semua";

// Daftar kategori diambil otomatis dari data (tanpa duplikat)
function daftarKategori() {
  const hasil = ["Semua"];
  SPAREPART.forEach(function (p) {
    if (!hasil.includes(p.kategori)) hasil.push(p.kategori);
  });
  return hasil;
}

function renderKategori() {
  tabKategori.innerHTML = "";
  daftarKategori().forEach(function (nama) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = nama === kategoriAktif ? "tab-btn aktif" : "tab-btn";
    tombol.textContent = nama;
    tombol.dataset.kategori = nama;
    tabKategori.appendChild(tombol);
  });
}

function renderSparepart() {
  const kataKunci = cariSparepart.value.toLowerCase().trim();
  let html = "";
  let jumlah = 0;

  for (const p of SPAREPART) {
    const cocokKategori = kategoriAktif === "Semua" || p.kategori === kategoriAktif;
    const cocokCari = p.nama.toLowerCase().includes(kataKunci);

    if (cocokKategori && cocokCari && cocokTipe(p.tipe)) {
      jumlah++;
      html += `
        <article class="kartu kartu-part">
          <div class="ikon">${IKON_KATEGORI[p.kategori]}</div>
          <span class="tag">${escapeHTML(p.kategori)}</span>
          <h3>${p.nama}</h3>
          <p class="harga">${formatRupiah(hargaPart(p))}</p>
          <div class="beli">
            <input type="number" class="qty" value="1" min="1" max="10" aria-label="Jumlah ${p.nama}">
            <button type="button" class="btn-kecil btn-tambah" data-id="${p.id}">+ Keranjang</button>
          </div>
        </article>
      `;
    }
  }

  gridSparepart.innerHTML = html;
  document.getElementById("kosongSparepart").hidden = jumlah !== 0;
}

// Isi panel rincian: motor, layanan, sparepart, dan total
function renderPanelKeranjang() {
  const layanan = detailLayananTersimpan();
  const part = detailKeranjang();
  const jasa = hitungSubtotalJasa(layanan);
  const subPart = hitungSubtotalSparepart(part);

  let html = `
    <div class="panel-kepala">
      <strong>Rincian Pesanan</strong>
      <button type="button" class="btn-kecil" id="tutupPanel">Tutup ✕</button>
    </div>
    <p class="info-kelas">${teksKelas()}</p>
    <h4>Layanan</h4>`;

  if (layanan.length === 0) {
    html += '<p class="info-kosong">Belum ada layanan. Pilih di <a href="booking.html">halaman Booking</a>.</p>';
  } else {
    for (const l of layanan) {
      html += `<div class="baris-part"><span>${l.nama}</span><strong>${formatRupiah(l.harga)}</strong></div>`;
    }
  }

  html += "<h4>Sparepart</h4>";
  if (part.length === 0) {
    html += '<p class="info-kosong">Keranjang sparepart masih kosong.</p>';
  } else {
    for (const p of part) {
      html += `
        <div class="baris-part">
          <span>${p.nama}<br><small>${formatRupiah(p.harga)} / pcs</small></span>
          <div class="kontrol-qty">
            <button type="button" class="btn-kecil" data-aksi="kurang" data-id="${p.id}" aria-label="Kurangi ${p.nama}">−</button>
            <span>${p.qty}</span>
            <button type="button" class="btn-kecil" data-aksi="tambah" data-id="${p.id}" aria-label="Tambah ${p.nama}">+</button>
          </div>
          <strong>${formatRupiah(p.harga * p.qty)}</strong>
          <button type="button" class="btn-kecil" data-aksi="hapus" data-id="${p.id}" aria-label="Hapus ${p.nama}">✕</button>
        </div>`;
    }
  }

  html += `
    <div class="ringkasan">
      <p>Biaya jasa servis <strong>${formatRupiah(jasa)}</strong></p>
      <p>Sparepart <strong>${formatRupiah(subPart)}</strong></p>
      <p class="ringkasan-total">Estimasi total <strong>${formatRupiah(jasa + subPart)}</strong></p>
    </div>`;

  panelKeranjang.innerHTML = html;
}

// Teks tombol keranjang; jika panel sedang terbuka, isinya ikut diperbarui
function renderInfoKeranjang() {
  const daftar = detailKeranjang();
  let jumlahItem = 0;
  for (const item of daftar) {
    jumlahItem += item.qty;
  }
  const panah = panelKeranjang.hidden ? "▲" : "▼";
  btnKeranjang.textContent =
    `🛒 ${jumlahItem} item · ${formatRupiah(hitungSubtotalSparepart(daftar))} ${panah}`;
  if (!panelKeranjang.hidden) renderPanelKeranjang();
}

// Buka/tutup panel (tanpa argumen = bolak-balik)
function bukaTutupPanel(buka) {
  const tampil = typeof buka === "boolean" ? buka : panelKeranjang.hidden;
  panelKeranjang.hidden = !tampil;
  btnKeranjang.setAttribute("aria-expanded", String(tampil));
  renderInfoKeranjang();
}

// Klik di dalam panel (event delegation)
function aksiPanel(event) {
  if (event.target.closest("#tutupPanel")) {
    bukaTutupPanel(false);
    return;
  }
  const tombol = event.target.closest("button[data-aksi]");
  if (!tombol) return;

  const id = Number(tombol.dataset.id);
  const aksi = tombol.dataset.aksi;

  if (aksi === "tambah") {
    ubahQty(id, 1);
  } else if (aksi === "kurang") {
    ubahQty(id, -1);
  } else if (aksi === "hapus") {
    simpanKeranjang(ambilKeranjang().filter(function (k) { return k.id !== id; }));
  }
  renderInfoKeranjang();
}

function klikSparepart(event) {
  const tombol = event.target.closest(".btn-tambah");
  if (!tombol) return;

  const kartu = tombol.closest(".kartu-part");
  let qty = Math.floor(Number(kartu.querySelector(".qty").value));
  if (!(qty >= 1)) qty = 1;
  if (qty > 10) qty = 10;

  tambahKeKeranjang(Number(tombol.dataset.id), qty);
  renderInfoKeranjang();

  tombol.textContent = "✓ Ditambahkan";
  setTimeout(function () { tombol.textContent = "+ Keranjang"; }, 900);
}

// Saat motor diganti: simpan pilihan, lalu hitung ulang harga
function ubahMotorSparepart() {
  const motor = MOTOR.find(function (m) { return String(m.id) === motorSparepart.value; });
  simpanMotor(motor || null);
  tampilInfoKelas();
  renderSparepart();
  renderInfoKeranjang();
}

function initSparepart() {
  isiDropdownMotor(motorSparepart, false);
  tampilInfoKelas();
  renderKategori();
  renderSparepart();
  renderInfoKeranjang();

  motorSparepart.addEventListener("change", ubahMotorSparepart);
  cariSparepart.addEventListener("input", renderSparepart);

  tabKategori.addEventListener("click", function (event) {
    const tombol = event.target.closest("button[data-kategori]");
    if (!tombol) return;
    kategoriAktif = tombol.dataset.kategori;
    renderKategori();
    renderSparepart();
  });

  gridSparepart.addEventListener("click", klikSparepart);
  btnKeranjang.addEventListener("click", function () { bukaTutupPanel(); });
  panelKeranjang.addEventListener("click", aksiPanel);
}


/* ========== 4. BOOKING ========== */

const formBooking = document.getElementById("formBooking");
const motorSelect = document.getElementById("motor");
const blokLain = document.getElementById("blokLain");
const namaLain = document.getElementById("namaLain");
const ccLain = document.getElementById("ccLain");
const daftarLayananEl = document.getElementById("daftarLayanan");
const daftarKeranjangEl = document.getElementById("daftarKeranjang");
const totalJasaEl = document.getElementById("totalJasa");
const totalSparepartEl = document.getElementById("totalSparepart");
const totalEl = document.getElementById("totalBiaya");
const inputTanggal = document.getElementById("tanggal");
const selectJam = document.getElementById("jam");
const slotJamEl = document.getElementById("slotJam"); // [SLOT] wadah kartu slot
const hasilEl = document.getElementById("hasilBooking");
const saranEl = document.getElementById("saranPart");

const JAM_OPERASIONAL = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];
const KUOTA_PER_JAM = 5; // [SLOT] satu jam bisa melayani 5 motor

// --- Motor ---
// Mengisi dropdown dan kolom "Lainnya" dari data yang tersimpan
function pulihkanMotorForm() {
  isiDropdownMotor(motorSelect, true);
  const motor = ambilMotor();
  const lain = Boolean(motor) && motor.id === "lain";
  blokLain.hidden = !lain;
  ccLain.value = lain ? motor.cc : "";
  namaLain.value = lain ? motor.nama : "";
}

// Menyimpan id layanan yang dicentang, supaya terbaca di halaman Sparepart
function simpanLayanan() {
  const ids = ambilPilihan().map(function (l) { return l.id; });
  localStorage.setItem(LAYANAN_KEY, JSON.stringify(ids));
}

// Mencentang kembali layanan yang tersimpan saat halaman dibuka
function pulihkanLayanan() {
  bacaStorage(LAYANAN_KEY).forEach(function (id) {
    const cek = document.querySelector(`input[name="layanan"][value="${id}"]`);
    if (cek && !cek.disabled) cek.checked = true;
  });
}

// Harga layanan & sparepart dihitung ulang setiap motor berubah
function perbaruiHarga() {
  tampilkanLayanan();
  simpanLayanan();
  renderKeranjangBooking();
  tampilInfoKelas();
}

function ubahMotor() {
  const nilai = motorSelect.value;
  blokLain.hidden = nilai !== "lain";

  if (nilai === "lain") {
    const cc = Number(ccLain.value);
    if (cc > 0) {
      simpanMotor({ id: "lain", nama: namaLain.value.trim() || "Motor lainnya", cc: cc, jenis: "lain" });
    } else {
      simpanMotor(null);
    }
  } else {
    const motor = MOTOR.find(function (m) { return String(m.id) === nilai; });
    simpanMotor(motor || null);
  }
  perbaruiHarga();
}

// --- Layanan ---
// Dibuat ulang setiap motor berubah; centang lama dipertahankan
function tampilkanLayanan() {
  const dicentang = ambilPilihan().map(function (l) { return l.id; });
  daftarLayananEl.innerHTML = "";

  LAYANAN.forEach(function (item) {
    const bisa = cocokTipe(item.hanya);
    const label = document.createElement("label");
    label.className = "pilihan";
    label.innerHTML =
      `<input type="checkbox" name="layanan" value="${item.id}"${bisa ? "" : " disabled"}>` +
      `<span>${item.nama}${bisa ? "" : " <small>(khusus matic)</small>"}</span>` +
      `<strong>${formatRupiah(hargaLayanan(item))}</strong>`;
    daftarLayananEl.appendChild(label);

    if (bisa && dicentang.includes(item.id)) {
      label.querySelector("input").checked = true;
    }
  });
}

// Mengembalikan layanan yang dicentang beserta harga sesuai kelas cc
function ambilPilihan() {
  const hasil = [];
  document.querySelectorAll('input[name="layanan"]:checked').forEach(function (cek) {
    const l = LAYANAN.find(function (x) { return x.id === Number(cek.value); });
    hasil.push({ id: l.id, nama: l.nama, harga: hargaLayanan(l) });
  });
  return hasil;
}

// Jika datang dari tombol "Pesan Layanan Ini" (?layanan=3), centang otomatis
function pilihDariUrl() {
  const id = Number(new URLSearchParams(window.location.search).get("layanan"));
  if (!id) return;
  const cek = document.querySelector(`input[name="layanan"][value="${id}"]`);
  if (cek && !cek.disabled) cek.checked = true;
}

// Menampilkan saran sparepart sesuai layanan yang dicentang
function tampilSaran() {
  const saran = ambilPilihan()
    .map(function (p) { return LAYANAN.find(function (l) { return l.id === p.id; }).saran; })
    .filter(Boolean);
  saranEl.hidden = saran.length === 0;
  saranEl.innerHTML = saran.map(function (s) { return "💡 " + s; }).join("<br>");
}

// --- Sparepart dari keranjang ---
function renderKeranjangBooking() {
  const daftar = detailKeranjang();

  if (daftar.length === 0) {
    daftarKeranjangEl.innerHTML = '<p class="info-kosong">Belum ada sparepart. Lewati jika hanya servis.</p>';
  } else {
    let html = "";
    for (const item of daftar) {
      html += `
        <div class="baris-part">
          <span>${item.nama} <small>× ${item.qty}</small></span>
          <strong>${formatRupiah(item.harga * item.qty)}</strong>
          <button type="button" class="btn-kecil btn-hapus-part" data-id="${item.id}" aria-label="Hapus ${item.nama}">✕</button>
        </div>
      `;
    }
    daftarKeranjangEl.innerHTML = html;
  }
  hitungTotal();
}

function hapusSparepart(event) {
  const tombol = event.target.closest(".btn-hapus-part");
  if (!tombol) return;
  const id = Number(tombol.dataset.id);
  simpanKeranjang(ambilKeranjang().filter(function (k) { return k.id !== id; }));
  renderKeranjangBooking();
}

// --- Ringkasan biaya: jasa + sparepart ---
function hitungTotal() {
  tampilSaran();
  const jasa = hitungSubtotalJasa(ambilPilihan());
  const sparepart = hitungSubtotalSparepart(detailKeranjang());
  totalJasaEl.textContent = formatRupiah(jasa);
  totalSparepartEl.textContent = formatRupiah(sparepart);
  totalEl.textContent = formatRupiah(jasa + sparepart);
  return jasa + sparepart;
}

// --- Jadwal ---
function setTanggalMinimum() {
  const sekarang = new Date();
  const yyyy = sekarang.getFullYear();
  const mm = String(sekarang.getMonth() + 1).padStart(2, "0");
  const dd = String(sekarang.getDate()).padStart(2, "0");
  inputTanggal.min = `${yyyy}-${mm}-${dd}`;
}

// --- Slot jam --- [SLOT]
// Jumlah booking aktif pada tanggal + jam tertentu (booking batal tidak dihitung)
function hitungTerisi(tanggal, jam) {
  return ambilBooking().filter(function (b) {
    return b.tanggal === tanggal && b.jam === jam && b.status !== "Dibatalkan";
  }).length;
}

// Sisa slot = kuota per jam dikurangi booking yang sudah masuk
function sisaSlot(tanggal, jam) {
  return Math.max(0, KUOTA_PER_JAM - hitungTerisi(tanggal, jam));
}

// Membuat kartu slot untuk setiap jam, dan mengisi <select id="jam"> sebagai penyimpan nilai
function isiJam() {
  selectJam.hidden = Boolean(slotJamEl); // kartu slot menggantikan dropdown
  const tanggal = inputTanggal.value;

  // Belum ada tanggal atau hari Minggu: belum ada slot yang bisa dipilih
  let pesan = "";
  if (tanggal === "") {
    pesan = "Pilih tanggal dulu untuk melihat slot yang tersedia.";
  } else if (new Date(tanggal + "T00:00:00").getDay() === 0) {
    pesan = "Bengkel tutup hari Minggu. Pilih tanggal lain.";
  }
  if (pesan !== "") {
    selectJam.innerHTML = '<option value="">-- Pilih jam --</option>';
    if (slotJamEl) slotJamEl.innerHTML = `<p class="slot-info">${pesan}</p>`;
    return;
  }

  // Kalau jam yang tadi dipilih ternyata sudah penuh, pilihan dikosongkan
  const jamAktif = selectJam.value && sisaSlot(tanggal, selectJam.value) > 0 ? selectJam.value : "";
  selectJam.innerHTML = '<option value="">-- Pilih jam --</option>';
  let kartu = "";

  // Looping: satu kartu slot untuk setiap jam operasional
  JAM_OPERASIONAL.forEach(function (jam) {
    const terisi = hitungTerisi(tanggal, jam);
    const sisa = Math.max(0, KUOTA_PER_JAM - terisi);
    const penuh = sisa === 0;
    const hampir = !penuh && sisa <= 2;

    // <option> tetap dibuat: jadi penyimpan nilai, sekaligus cadangan kalau kartu tidak ada
    const opsi = document.createElement("option");
    opsi.value = jam;
    opsi.textContent = penuh ? jam + " (penuh)" : `${jam} (sisa ${sisa} slot)`;
    opsi.disabled = penuh;
    selectJam.appendChild(opsi);

    // Titik slot: sebanyak kuota, yang terisi diberi warna
    let titik = "";
    for (let i = 0; i < KUOTA_PER_JAM; i++) {
      titik += `<i class="titik${i < terisi ? " terisi" : ""}"></i>`;
    }

    kartu += `
      <button type="button" class="slot${penuh ? " penuh" : ""}${hampir ? " hampir" : ""}${jam === jamAktif ? " aktif" : ""}"
              data-jam="${jam}" aria-pressed="${jam === jamAktif}"${penuh ? " disabled" : ""}>
        <strong>${jam}</strong>
        <span class="titik-slot">${titik}</span>
        <small>${penuh ? "Penuh" : "Sisa " + sisa + " slot"}</small>
      </button>`;
  });

  selectJam.value = jamAktif;
  if (slotJamEl) slotJamEl.innerHTML = kartu;
}

// Klik kartu slot: simpan jam ke <select id="jam"> (event delegation)
function pilihSlot(event) {
  const tombol = event.target.closest(".slot");
  if (!tombol || tombol.disabled) return;
  selectJam.value = tombol.dataset.jam;
  setError("jam", "");
  isiJam();
}

// --- Validasi form ---
function bacaForm() {
  return {
    nama: document.getElementById("nama").value.trim(),
    hp: document.getElementById("hp").value.trim(),
    plat: document.getElementById("plat").value.trim().toUpperCase(),
    tahun: Number(document.getElementById("tahun").value),
    tanggal: inputTanggal.value,
    jam: selectJam.value,
    keluhan: document.getElementById("keluhan").value.trim()
  };
}

function validasiForm(data) {
  const tahunIni = new Date().getFullYear();
  let valid = true;

  // Motor
  if (!periksa("motor", motorSelect.value === "", "Pilih motor Anda.")) valid = false;
  if (motorSelect.value === "lain") {
    const cc = Number(ccLain.value);
    if (!periksa("namaLain", namaLain.value.trim() === "", "Isi nama/tipe motor.")) valid = false;
    if (!periksa("ccLain", !(cc >= 50 && cc <= 2000), "Isi kapasitas mesin (cc), 50–2000.")) valid = false;
  } else {
    setError("namaLain", "");
    setError("ccLain", "");
  }

  // Layanan (selection if / else if)
  const pilihan = ambilPilihan();
  let pesanLayanan = "";
  if (pilihan.length === 0) {
    pesanLayanan = "Pilih minimal satu layanan.";
  } else if (pilihan.some(function (l) { return !cocokTipe(LAYANAN.find(function (x) { return x.id === l.id; }).hanya); })) {
    pesanLayanan = "Servis CVT hanya untuk motor matic.";
  }
  if (!periksa("layanan", pesanLayanan !== "", pesanLayanan)) valid = false;

  if (!periksa("nama", data.nama.length < 3, "Nama minimal 3 karakter.")) valid = false;
  if (!periksa("hp", !/^08\d{8,11}$/.test(data.hp), "No. HP harus diawali 08 dan berisi 10–13 digit.")) valid = false;
  if (!periksa("plat", !/^[A-Z]{1,2}\s?\d{1,4}\s?[A-Z]{0,3}$/.test(data.plat), "Format plat tidak valid. Contoh: B 1234 XYZ")) valid = false;
  if (!periksa("tahun", !(data.tahun >= 1990 && data.tahun <= tahunIni), `Tahun harus antara 1990 dan ${tahunIni}.`)) valid = false;

  // Selection (if / else if) untuk validasi tanggal
  let pesanTanggal = "";
  if (data.tanggal === "") {
    pesanTanggal = "Tanggal wajib dipilih.";
  } else if (data.tanggal < inputTanggal.min) {
    pesanTanggal = "Tanggal tidak boleh sudah lewat.";
  } else if (new Date(data.tanggal + "T00:00:00").getDay() === 0) {
    pesanTanggal = "Bengkel tutup hari Minggu.";
  }
  if (!periksa("tanggal", pesanTanggal !== "", pesanTanggal)) valid = false;

  // Validasi jam, termasuk cek ulang kalau slot jam sudah penuh [SLOT]
  let pesanJam = "";
  if (data.jam === "") {
    pesanJam = "Pilih jam servis.";
  } else if (sisaSlot(data.tanggal, data.jam) <= 0) {
    pesanJam = "Slot jam ini sudah penuh, pilih jam lain.";
  }
  if (!periksa("jam", pesanJam !== "", pesanJam)) valid = false;

  return valid;
}

// --- Simpan booking ---
function tampilkanSukses(b) {
  hasilEl.hidden = false;
  hasilEl.innerHTML = `
    <h2>Booking berhasil!</h2>
    <p>Kode booking Anda: <strong>${b.kode}</strong></p>
    <p>${escapeHTML(b.motor)} (${b.cc} cc) · ${escapeHTML(b.plat)} · ${formatTanggal(b.tanggal)} pukul ${b.jam}</p>
    <p>Jasa ${formatRupiah(b.totalJasa)} + Sparepart ${formatRupiah(b.totalSparepart)} = <strong>${formatRupiah(b.total)}</strong></p>
    <a href="status.html?kode=${b.kode}" class="btn">Lihat Status Servis</a>
  `;
  hasilEl.scrollIntoView({ behavior: "smooth" });
}

function kirimBooking(event) {
  event.preventDefault();

  const data = bacaForm();
  if (!validasiForm(data)) return;

  const motor = ambilMotor();
  const pilihan = ambilPilihan();
  const sparepart = detailKeranjang();
  const totalJasa = hitungSubtotalJasa(pilihan);
  const totalSparepart = hitungSubtotalSparepart(sparepart);

  // Object booking yang akan disimpan (harga disimpan sebagai catatan saat booking)
  const booking = {
    kode: buatKode(),
    nama: data.nama,
    hp: data.hp,
    plat: data.plat,
    motor: motor.nama,
    cc: motor.cc,
    kelas: KELAS[kelasIndex(motor.cc)].nama,
    tahun: data.tahun,
    layanan: pilihan.map(function (l) { return { nama: l.nama, harga: l.harga }; }),
    sparepart: sparepart,
    totalJasa: totalJasa,
    totalSparepart: totalSparepart,
    total: totalJasa + totalSparepart,
    tanggal: data.tanggal,
    jam: data.jam,
    keluhan: data.keluhan,
    status: "Menunggu",
    bayar: null
  };

  const semua = ambilBooking();
  semua.push(booking);
  simpanBooking(semua);
  localStorage.removeItem(KERANJANG_KEY); // keranjang dikosongkan setelah booking

  tampilkanSukses(booking);
  formBooking.reset();
  pulihkanMotorForm();
  perbaruiHarga();
  isiJam();
}

function initBooking() {
  pulihkanMotorForm();
  tampilkanLayanan();
  pulihkanLayanan();
  pilihDariUrl();
  simpanLayanan();
  renderKeranjangBooking();
  tampilInfoKelas();
  setTanggalMinimum();
  isiJam();

  formBooking.addEventListener("submit", kirimBooking);
  motorSelect.addEventListener("change", ubahMotor);
  namaLain.addEventListener("input", ubahMotor);
  ccLain.addEventListener("input", ubahMotor);
  daftarLayananEl.addEventListener("change", function () {
    simpanLayanan();
    hitungTotal();
  });
  daftarKeranjangEl.addEventListener("click", hapusSparepart);
  inputTanggal.addEventListener("change", isiJam);
  if (slotJamEl) slotJamEl.addEventListener("click", pilihSlot); // [SLOT]
}


/* ========== 5. STATUS SERVIS ========== */

const TAHAP = ["Menunggu", "Dikerjakan", "Selesai"];
const daftarBookingEl = document.getElementById("daftarBooking");
let statusAktif = "Semua";

// Membuat tampilan satu kartu booking
function buatKartu(b) {
  const indeks = TAHAP.indexOf(b.status);
  const sudahBayar = Boolean(b.bayar);

  // Progress tahapan (tidak ditampilkan jika dibatalkan)
  let langkah = "";
  if (b.status !== "Dibatalkan") {
    langkah = '<ol class="langkah">';
    TAHAP.forEach(function (nama, i) {
      langkah += `<li class="${i <= indeks ? "aktif" : ""}">${nama}</li>`;
    });
    langkah += "</ol>";
  }

  // Tombol aksi tergantung status saat ini
  let tombol = "";
  if (b.status !== "Selesai" && b.status !== "Dibatalkan") {
    tombol += `<button class="btn-kecil btn-simulasi" data-kode="${b.kode}">Simulasi: lanjut tahap</button>`;
  }
  if (b.status === "Menunggu") {
    tombol += `<button class="btn-kecil btn-batal" data-kode="${b.kode}">Batalkan</button>`;
  }
  if (b.status === "Selesai") {
    tombol += sudahBayar
      ? `<a class="btn-kecil tautan-tombol" href="pembayaran.html?kode=${b.kode}">Lihat Struk</a>`
      : `<a class="btn-kecil btn-bayar tautan-tombol" href="pembayaran.html?kode=${b.kode}">💳 Bayar</a>`;
  }

  const namaLayanan = b.layanan.map(function (l) { return l.nama; }).join(", ");
  const namaSparepart = b.sparepart.length > 0
    ? b.sparepart.map(function (p) { return `${p.nama} ×${p.qty}`; }).join(", ")
    : "-";
  const teksCari = `${b.kode} ${b.nama} ${b.plat}`.toLowerCase();

  return `
    <article class="kartu-booking" data-status="${b.status}" data-cari="${escapeHTML(teksCari)}">
      <div class="kartu-atas">
        <div>
          <h2>${b.kode}</h2>
          <p>${escapeHTML(b.nama)} · ${escapeHTML(b.plat)}</p>
        </div>
        <div class="badge-grup">
          <span class="badge badge-${b.status.toLowerCase()}">${b.status}</span>
          ${sudahBayar ? '<span class="badge badge-lunas">Lunas</span>' : ""}
        </div>
      </div>
      <p>📅 ${formatTanggal(b.tanggal)}, pukul ${b.jam}</p>
      ${langkah}
      <div class="aksi">
        <button class="btn-kecil btn-detail">Detail</button>
        ${tombol}
      </div>
      <div class="detail">
        <p><strong>Motor:</strong> ${escapeHTML(b.motor)} (${b.cc} cc, kelas ${b.kelas}) · ${b.tahun}</p>
        <p><strong>No. HP:</strong> ${escapeHTML(b.hp)}</p>
        <p><strong>Layanan:</strong> ${namaLayanan}</p>
        <p><strong>Sparepart:</strong> ${namaSparepart}</p>
        <p><strong>Keluhan:</strong> ${b.keluhan ? escapeHTML(b.keluhan) : "-"}</p>
        <p><strong>Total biaya:</strong> ${formatRupiah(b.total)}</p>
      </div>
    </article>
  `;
}

function renderBooking() {
  const data = ambilBooking().reverse(); // booking terbaru di atas
  let html = "";
  for (const b of data) {
    html += buatKartu(b);
  }
  daftarBookingEl.innerHTML = html;
  terapkanFilter();
}

// Filter status + pencarian (jQuery)
function terapkanFilter() {
  const kataKunci = $("#cari").val().toLowerCase().trim();
  let jumlahTampil = 0;

  $(".kartu-booking").each(function () {
    const $kartu = $(this);
    const cocokStatus = statusAktif === "Semua" || $kartu.attr("data-status") === statusAktif;
    const cocokCari = $kartu.attr("data-cari").includes(kataKunci);

    if (cocokStatus && cocokCari) {
      $kartu.show();
      jumlahTampil++;
    } else {
      $kartu.hide();
    }
  });

  $("#kosong").toggle(jumlahTampil === 0);
}

// Simulasi status & pembatalan (JavaScript biasa, event delegation)
function aksiBooking(event) {
  const tombol = event.target.closest("button[data-kode]");
  if (!tombol) return;

  const kode = tombol.dataset.kode;
  const semua = ambilBooking();
  const booking = semua.find(function (b) { return b.kode === kode; });
  if (!booking) return;

  if (tombol.classList.contains("btn-simulasi")) {
    const berikutnya = TAHAP[TAHAP.indexOf(booking.status) + 1];
    if (berikutnya) booking.status = berikutnya;
  } else if (tombol.classList.contains("btn-batal")) {
    if (!confirm("Yakin ingin membatalkan booking " + kode + "?")) return;
    booking.status = "Dibatalkan";
  }

  simpanBooking(semua);
  renderBooking();
}

function initStatus() {
  // Klik tab status
  $("#tabStatus").on("click", ".tab-btn", function () {
    $(".tab-btn").removeClass("aktif");
    $(this).addClass("aktif");
    statusAktif = $(this).attr("data-status");
    terapkanFilter();
  });

  // Ketik di kolom pencarian
  $("#cari").on("input", terapkanFilter);

  // Buka/tutup detail booking
  $("#daftarBooking").on("click", ".btn-detail", function () {
    $(this).closest(".kartu-booking").find(".detail").slideToggle(200);
  });

  // Tombol simulasi & batal
  daftarBookingEl.addEventListener("click", aksiBooking);

  // Jika datang dari halaman booking (?kode=SRV-xxxxxx), isi kolom pencarian
  const kode = new URLSearchParams(window.location.search).get("kode");
  if (kode) $("#cari").val(kode);

  renderBooking();
}


/* ========== 6. PEMBAYARAN ========== */

const strukEl = document.getElementById("struk");
const formBayar = document.getElementById("formBayar");
const pesanBayarEl = document.getElementById("pesanBayar");
const aksiStrukEl = document.getElementById("aksiStruk");
let bookingBayar = null; // booking yang sedang dibayar

function tampilPesan(teks) {
  pesanBayarEl.hidden = false;
  pesanBayarEl.innerHTML = teks + ' <a href="status.html">Ke Status Servis</a>';
}

// Membuat isi struk: jasa + sparepart + total
function buatStruk(b) {
  let barisJasa = "";
  for (const l of b.layanan) {
    barisJasa += `<tr><td>${l.nama}</td><td class="kanan">${formatRupiah(l.harga)}</td></tr>`;
  }

  let barisPart = "";
  for (const p of b.sparepart) {
    barisPart += `
      <tr>
        <td>${p.nama}<br><small>${p.qty} × ${formatRupiah(p.harga)}</small></td>
        <td class="kanan">${formatRupiah(p.harga * p.qty)}</td>
      </tr>`;
  }
  if (barisPart === "") {
    barisPart = '<tr><td colspan="2"><small>Tidak ada sparepart</small></td></tr>';
  }

  let infoBayar = "";
  if (b.bayar) {
    infoBayar = `
      <div class="lunas">LUNAS</div>
      <p>Metode: <strong>${b.bayar.metode}</strong> · ${new Date(b.bayar.waktu).toLocaleString("id-ID")}</p>`;
    if (b.bayar.metode === "Tunai") {
      infoBayar += `<p>Uang diterima: ${formatRupiah(b.bayar.uangDiterima)} · Kembalian: ${formatRupiah(b.bayar.kembalian)}</p>`;
    }
  }

  return `
    <header class="struk-kop">
      <h2>🔧 Maju Motor</h2>
      <p>Struk Servis</p>
    </header>
    <dl class="struk-info">
      <div><dt>Kode</dt><dd>${b.kode}</dd></div>
      <div><dt>Pelanggan</dt><dd>${escapeHTML(b.nama)}</dd></div>
      <div><dt>Motor</dt><dd>${escapeHTML(b.motor)} (${b.cc} cc) · ${escapeHTML(b.plat)}</dd></div>
      <div><dt>Kelas harga</dt><dd>${b.kelas}</dd></div>
      <div><dt>Jadwal</dt><dd>${formatTanggal(b.tanggal)}, ${b.jam}</dd></div>
    </dl>
    <table class="struk-tabel">
      <thead><tr><th colspan="2">Jasa Servis (sudah termasuk bongkar pasang)</th></tr></thead>
      <tbody>${barisJasa}</tbody>
      <tfoot><tr><td>Subtotal jasa</td><td class="kanan">${formatRupiah(b.totalJasa)}</td></tr></tfoot>
    </table>
    <table class="struk-tabel">
      <thead><tr><th colspan="2">Sparepart</th></tr></thead>
      <tbody>${barisPart}</tbody>
      <tfoot><tr><td>Subtotal sparepart</td><td class="kanan">${formatRupiah(b.totalSparepart)}</td></tr></tfoot>
    </table>
    <div class="struk-total"><span>TOTAL BAYAR</span><strong>${formatRupiah(b.total)}</strong></div>
    ${infoBayar}
  `;
}

// Mengunduh struk sebagai file PDF (memakai library jsPDF)
function unduhStruk() {
  if (!window.jspdf) {
    alert("Library PDF belum termuat. Periksa koneksi internet lalu muat ulang halaman.");
    return;
  }
  const { jsPDF } = window.jspdf;
  const b = bookingBayar;

  const LEBAR = 80;      // lebar kertas (mm)
  const KIRI = 6;        // margin kiri
  const KANAN = 74;      // batas kanan
  const TB = 4.5;        // tinggi satu baris teks

  // Dokumen sementara hanya untuk mengukur lebar teks
  const ukur = new jsPDF({ unit: "mm", format: [LEBAR, 200] });
  ukur.setFontSize(9);

  // Tahap 1: kumpulkan semua baris ke dalam array
  const baris = [];

  function tengah(teks, tebal, ukuran) {
    baris.push({ jenis: "tengah", teks: teks, tebal: Boolean(tebal), ukuran: ukuran || 9 });
  }
  function pasang(kiri, kanan, tebal) {
    ukur.setFont("helvetica", tebal ? "bold" : "normal");
    const sisa = KANAN - KIRI - ukur.getTextWidth(kanan) - 3;
    baris.push({ jenis: "pasang", kiri: ukur.splitTextToSize(kiri, sisa), kanan: kanan, tebal: Boolean(tebal) });
  }
  function teks(isi, tebal) {
    ukur.setFont("helvetica", tebal ? "bold" : "normal");
    baris.push({ jenis: "teks", isi: ukur.splitTextToSize(isi, KANAN - KIRI), tebal: Boolean(tebal) });
  }
  function garis() { baris.push({ jenis: "garis" }); }
  function jarak() { baris.push({ jenis: "jarak" }); }

  tengah("MAJU MOTOR", true, 14);
  tengah("Struk Servis");
  garis();
  pasang("Kode", b.kode);
  pasang("Pelanggan", b.nama);
  pasang("Motor", `${b.motor} (${b.cc} cc)`);
  pasang("Plat", b.plat);
  pasang("Kelas harga", b.kelas);
  pasang("Tanggal", formatTanggal(b.tanggal));
  pasang("Jam", b.jam);
  garis();

  teks("JASA SERVIS (sudah termasuk bongkar pasang)", true);
  for (const l of b.layanan) {
    pasang(l.nama, formatRupiah(l.harga));
  }
  pasang("Subtotal jasa", formatRupiah(b.totalJasa), true);
  garis();

  teks("SPAREPART", true);
  if (b.sparepart.length === 0) {
    teks("Tidak ada sparepart");
  } else {
    for (const p of b.sparepart) {
      teks(p.nama);
      pasang(`   ${p.qty} x ${formatRupiah(p.harga)}`, formatRupiah(p.harga * p.qty));
    }
  }
  pasang("Subtotal sparepart", formatRupiah(b.totalSparepart), true);
  garis();

  pasang("TOTAL BAYAR", formatRupiah(b.total), true);

  if (b.bayar) {
    garis();
    pasang("Metode", b.bayar.metode);
    pasang("Waktu", new Date(b.bayar.waktu).toLocaleString("id-ID"));
    if (b.bayar.metode === "Tunai") {
      pasang("Uang diterima", formatRupiah(b.bayar.uangDiterima));
      pasang("Kembalian", formatRupiah(b.bayar.kembalian));
    }
    jarak();
    tengah("LUNAS", true, 16);
  }

  garis();
  tengah("Terima kasih atas kunjungan Anda.");

  // Tahap 2: hitung tinggi kertas dari isi struk
  let tinggi = 16;
  for (const r of baris) {
    if (r.jenis === "tengah") tinggi += r.ukuran > 9 ? 7 : TB;
    else if (r.jenis === "pasang") tinggi += r.kiri.length * TB;
    else if (r.jenis === "teks") tinggi += r.isi.length * TB;
    else if (r.jenis === "garis") tinggi += 4;
    else tinggi += 3;
  }

  // Tahap 3: gambar semua baris ke PDF
  const doc = new jsPDF({ unit: "mm", format: [LEBAR, tinggi] });
  doc.setLineWidth(0.2);
  let y = 9;

  for (const r of baris) {
    if (r.jenis === "tengah") {
      doc.setFont("helvetica", r.tebal ? "bold" : "normal");
      doc.setFontSize(r.ukuran);
      doc.text(r.teks, LEBAR / 2, y, { align: "center" });
      y += r.ukuran > 9 ? 7 : TB;
    } else if (r.jenis === "pasang") {
      doc.setFont("helvetica", r.tebal ? "bold" : "normal");
      doc.setFontSize(9);
      doc.text(r.kiri, KIRI, y);
      doc.text(r.kanan, KANAN, y, { align: "right" });
      y += r.kiri.length * TB;
    } else if (r.jenis === "teks") {
      doc.setFont("helvetica", r.tebal ? "bold" : "normal");
      doc.setFontSize(9);
      doc.text(r.isi, KIRI, y);
      y += r.isi.length * TB;
    } else if (r.jenis === "garis") {
      doc.line(KIRI, y - 2, KANAN, y - 2);
      y += 4;
    } else {
      y += 3;
    }
  }

  doc.save("struk-" + b.kode + ".pdf");
}

// Menampilkan blok sesuai metode yang dipilih
function ubahMetode() {
  const terpilih = document.querySelector('input[name="metode"]:checked');
  const metode = terpilih ? terpilih.value : "";
  const info = document.getElementById("infoMetode");

  document.getElementById("blokTunai").hidden = metode !== "Tunai";

  if (metode === "Transfer") {
    info.textContent = "Transfer ke rekening contoh 0000-0000-00 a.n. Maju Motor (simulasi, bukan rekening asli).";
  } else if (metode === "QRIS") {
    info.textContent = "Scan QRIS lewat aplikasi e-wallet Anda (simulasi).";
  } else {
    info.textContent = "";
  }
  hitungKembalian();
}

function hitungKembalian() {
  const uang = Number(document.getElementById("uang").value);
  const kembali = uang - bookingBayar.total;
  document.getElementById("kembalian").textContent = formatRupiah(kembali > 0 ? kembali : 0);
}

function prosesBayar(event) {
  event.preventDefault();

  const terpilih = document.querySelector('input[name="metode"]:checked');
  const metode = terpilih ? terpilih.value : "";
  const uang = Number(document.getElementById("uang").value);

  let valid = true;
  if (!periksa("metode", metode === "", "Pilih metode pembayaran.")) valid = false;
  if (metode === "Tunai") {
    if (!periksa("uang", uang < bookingBayar.total, `Uang kurang ${formatRupiah(bookingBayar.total - uang)}.`)) valid = false;
  } else {
    setError("uang", "");
  }
  if (!valid) return;

  const semua = ambilBooking();
  const booking = semua.find(function (b) { return b.kode === bookingBayar.kode; });
  booking.bayar = {
    metode: metode,
    waktu: new Date().toISOString(),
    uangDiterima: metode === "Tunai" ? uang : booking.total,
    kembalian: metode === "Tunai" ? uang - booking.total : 0
  };
  simpanBooking(semua);

  bookingBayar = booking;
  strukEl.innerHTML = buatStruk(booking);
  formBayar.hidden = true;
  aksiStrukEl.hidden = false;
  strukEl.scrollIntoView({ behavior: "smooth" });
}

function initPembayaran() {
  const kode = new URLSearchParams(window.location.search).get("kode");
  bookingBayar = ambilBooking().find(function (b) { return b.kode === kode; });

  if (!bookingBayar) {
    tampilPesan("Booking tidak ditemukan. Buka halaman ini lewat Status Servis.");
    return;
  }

  strukEl.innerHTML = buatStruk(bookingBayar);
  strukEl.hidden = false;

  if (bookingBayar.bayar) {
    aksiStrukEl.hidden = false; // sudah lunas: tampilkan tombol cetak
  } else if (bookingBayar.status !== "Selesai") {
    tampilPesan("Servis belum selesai. Pembayaran dibuka setelah status menjadi Selesai.");
  } else {
    formBayar.hidden = false;
  }

  formBayar.addEventListener("change", ubahMetode);
  document.getElementById("uang").addEventListener("input", hitungKembalian);
  formBayar.addEventListener("submit", prosesBayar);
  document.getElementById("btnCetak").addEventListener("click", function () {
    window.print();
  });
  document.getElementById("btnUnduh").addEventListener("click", unduhStruk);
}


/* ========== 7. JALANKAN SESUAI HALAMAN ========== */
// Halaman dikenali dari elemen yang ada di dalamnya
if (gridLayanan) {
  initBeranda();
} else if (gridSparepart) {
  initSparepart();
} else if (formBooking) {
  initBooking();
} else if (daftarBookingEl) {
  initStatus();
} else if (strukEl) {
  initPembayaran();
}