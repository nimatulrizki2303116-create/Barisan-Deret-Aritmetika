// ================================================================
// script.js — Eksplorasi Deret Aritmetika
// Ni'matul Rizki Wahidah | Pendidikan Matematika
// ================================================================

// ================================================================
//  FUNGSI UTILITAS — Menghasilkan deret
// ================================================================

/**
 * generateSequence(a, b, n)
 * Menghasilkan array suku-suku deret aritmetika.
 * Rumus umum suku ke-i: U_i = a + (i-1) * b
 *
 * @param {number} a - suku pertama
 * @param {number} b - beda (common difference)
 * @param {number} n - jumlah suku yang diinginkan
 * @returns {number[]} array berisi n buah suku deret
 */
function generateSequence(a, b, n) {
  const seq = [];
  for (let i = 1; i <= n; i++) {
    seq.push(a + (i - 1) * b); // Rumus: U_i = a + (i-1)b
  }
  return seq;
}

/**
 * getMaxAbsolute(seq)
 * Mendapatkan nilai absolut terbesar dari array suku.
 * Digunakan sebagai referensi tinggi proporsional tangga.
 *
 * @param {number[]} seq - array suku-suku deret
 * @returns {number} nilai absolut terbesar (minimal 1)
 */
function getMaxAbsolute(seq) {
  return Math.max(...seq.map(v => Math.abs(v)), 1);
}


// ================================================================
//  RENDER TANGGA — Visualisasi utama
// ================================================================

/**
 * renderStairs(seq)
 * Merender visualisasi tangga proporsional ke dalam #stairContainer.
 * Tinggi tiap balok = (|nilai| / maxAbsolute) * MAX_HEIGHT px
 * Warna berbeda untuk nilai positif, negatif, dan nol.
 *
 * @param {number[]} seq - array suku-suku yang akan divisualisasikan
 */
function renderStairs(seq) {
  const container = document.getElementById('stairContainer');
  container.innerHTML = ''; // kosongkan sebelum render ulang

  const MAX_HEIGHT = 180; // tinggi maksimum tangga dalam piksel
  const maxAbs = getMaxAbsolute(seq);

  seq.forEach((val, idx) => {
    // Bungkus satu suku (balok + label)
    const item = document.createElement('div');
    item.className = 'stair-item';
    item.style.animationDelay = `${idx * 0.08}s`; // animasi bertahap

    // Hitung tinggi proporsional (minimal 20px agar tetap terlihat)
    const h = Math.max(20, Math.abs(val / maxAbs) * MAX_HEIGHT);

    // Buat elemen balok tangga
    const block = document.createElement('div');
    block.className = 'stair-block';

    // Tentukan warna berdasarkan tanda nilai
    if (val < 0) block.classList.add('negative'); // merah untuk negatif
    if (val === 0) block.classList.add('zero');    // hijau untuk nol

    block.style.height = `${h}px`;
    block.textContent = val; // tampilkan nilai di dalam balok

    // Label nomor suku (U₁, U₂, ...)
    const labelN = document.createElement('div');
    labelN.className = 'stair-n';
    labelN.textContent = `U${idx + 1}`;

    item.appendChild(block);
    item.appendChild(labelN);
    container.appendChild(item);
  });
}


// ================================================================
//  RENDER BAR — Fungsi modular (siap dikembangkan)
// ================================================================

/**
 * renderBars(seq, containerId)
 * Merender bar chart vertikal dari array suku.
 * Fungsi ini tersedia sebagai modul terpisah
 * dan dapat dipanggil jika tampilan bar chart dibutuhkan.
 *
 * @param {number[]} seq        - array suku-suku deret
 * @param {string}   containerId - ID elemen HTML target
 */
function renderBars(seq, containerId) {
  // Placeholder — siap dikembangkan
}


// ================================================================
//  RENDER GRAPH — Fungsi modular (siap dikembangkan)
// ================================================================

/**
 * renderGraph(seq, containerId)
 * Merender grafik titik-titik (scatter) dari array suku.
 * Fungsi ini tersedia sebagai modul terpisah
 * dan dapat dipanggil jika tampilan grafik dibutuhkan.
 *
 * @param {number[]} seq        - array suku-suku deret
 * @param {string}   containerId - ID elemen HTML target
 */
function renderGraph(seq, containerId) {
  // Placeholder — siap dikembangkan
}


// ================================================================
//  RENDER REFLEKSI — Rumus, suku pertama, penjelasan pola
// ================================================================

/**
 * renderRefleksi(a, b, seq)
 * Menampilkan tiga bagian refleksi konsep:
 *   1. Rumus Uₙ spesifik sesuai input
 *   2. Lima suku pertama sebagai chip
 *   3. Penjelasan otomatis berdasarkan nilai b
 *
 * @param {number}   a   - suku pertama
 * @param {number}   b   - beda
 * @param {number[]} seq - array semua suku
 */
function renderRefleksi(a, b, seq) {

  // ── 1. Rumus spesifik ──────────────────────────────────────────
  const formulaText  = document.getElementById('formulaText');
  const formulaContoh = document.getElementById('formulaContoh');

  formulaText.textContent  = `Uₙ = ${a} + (n−1) · (${b})`;
  formulaContoh.textContent = `Contoh: U₅ = ${a} + (5−1)·(${b}) = ${a + 4 * b}`;

  // ── 2. Lima suku pertama ───────────────────────────────────────
  const sukuList = document.getElementById('sukuList');
  sukuList.innerHTML = '';

  const limaAwal = seq.slice(0, 5); // ambil maksimal 5 suku
  limaAwal.forEach((v, i) => {
    const chip = document.createElement('div');
    chip.className = 'suku-chip';
    chip.style.animationDelay = `${i * 0.07}s`;
    chip.textContent = `U${i + 1} = ${v}`;
    sukuList.appendChild(chip);
  });

  // ── 3. Penjelasan otomatis berdasarkan nilai b ─────────────────
  const penjelasan     = document.getElementById('penjelasan');
  const penjelasanTeks = document.getElementById('penjelasanTeks');
  const penjelasanIcon = penjelasan.querySelector('.penjelasan-icon');

  penjelasan.className = 'penjelasan'; // reset class sebelum set baru

  if (b > 0) {
    // Deret meningkat
    penjelasan.classList.add('meningkat');
    penjelasanIcon.textContent = '📈';
    penjelasanTeks.textContent =
      `Karena b = ${b} > 0, deret meningkat secara konstan. ` +
      `Setiap suku bertambah ${b} dari suku sebelumnya.`;

  } else if (b === 0) {
    // Deret konstan
    penjelasan.classList.add('konstan');
    penjelasanIcon.textContent = '➡️';
    penjelasanTeks.textContent =
      `Karena b = 0, deret konstan. ` +
      `Semua suku bernilai sama, yaitu ${a}.`;

  } else {
    // Deret menurun
    penjelasan.classList.add('menurun');
    penjelasanIcon.textContent = '📉';
    penjelasanTeks.textContent =
      `Karena b = ${b} < 0, deret menurun secara konstan. ` +
      `Setiap suku berkurang ${Math.abs(b)} dari suku sebelumnya.`;
  }
}


// ================================================================
//  FUNGSI UTAMA — Validasi & Tampilkan Pola
// ================================================================

/**
 * tampilkanPola()
 * Dipanggil saat tombol "Tampilkan Pola" ditekan.
 * Urutan: validasi → generate → render tangga → render refleksi.
 */
function tampilkanPola() {

  // ── Ambil nilai dari elemen input ──
  const rawA = document.getElementById('inputA').value.trim();
  const rawB = document.getElementById('inputB').value.trim();
  const rawN = document.getElementById('inputN').value.trim();

  // ── Validasi: cek apakah semua input terisi ──
  if (rawA === '' || rawB === '' || rawN === '') {
    alert('⚠️ Isi dahulu semua nilai (a, b, dan n)!');
    return;
  }

  const a = parseFloat(rawA);
  const b = parseFloat(rawB);
  let   n = parseInt(rawN);

  // ── Validasi: batasi n maksimal 20 agar tampilan tidak rusak ──
  if (n > 20) {
    n = 20;
    document.getElementById('inputN').value = 20;
    alert('ℹ️ Jumlah suku dibatasi maksimal 20 agar tampilan tetap rapi.');
  }

  if (n < 1) {
    alert('⚠️ Jumlah suku minimal 1!');
    return;
  }

  // ── Generate deret aritmetika ──
  const seq = generateSequence(a, b, n);

  // ── Tampilkan section yang tersembunyi ──
  document.getElementById('sectionTangga').className   = 'card section-visible';
  document.getElementById('sectionRefleksi').className = 'card section-visible';

  // ── Render semua komponen visual ──
  renderStairs(seq);
  renderRefleksi(a, b, seq);
}


// ================================================================
//  SLIDER REAL-TIME — Sinkronisasi slider & input angka b
// ================================================================

/**
 * onSliderChange(val)
 * Dipanggil setiap kali slider beda (b) digeser.
 * Sinkronkan tampilan nilai dan input angka,
 * lalu auto-refresh visualisasi jika sudah ditampilkan.
 *
 * @param {string|number} val - nilai slider saat ini
 */
function onSliderChange(val) {
  document.getElementById('sliderVal').textContent = val;
  document.getElementById('inputB').value = val;

  // Auto-refresh hanya jika section tangga sudah terlihat
  if (document.getElementById('sectionTangga').classList.contains('section-visible')) {
    tampilkanPola();
  }
}

/**
 * onInputBChange(val)
 * Dipanggil saat user mengetik nilai b di input angka.
 * Clamp nilai agar sesuai rentang slider (-20 hingga 20),
 * lalu sinkronkan slider dan auto-refresh.
 *
 * @param {string|number} val - nilai yang diketik user
 */
function onInputBChange(val) {
  // Batasi nilai agar sesuai dengan rentang slider
  const clamped = Math.max(-20, Math.min(20, parseFloat(val) || 0));
  document.getElementById('sliderB').value = clamped;
  document.getElementById('sliderVal').textContent = clamped;

  if (document.getElementById('sectionTangga').classList.contains('section-visible')) {
    tampilkanPola();
  }
}


// ================================================================
//  RESET — Kembalikan ke kondisi awal
// ================================================================

/**
 * resetSemua()
 * Kembalikan semua input ke nilai default (a=2, b=3, n=6)
 * dan sembunyikan kembali semua section visualisasi.
 */
function resetSemua() {
  // Reset nilai input
  document.getElementById('inputA').value           = 2;
  document.getElementById('inputB').value           = 3;
  document.getElementById('inputN').value           = 6;
  document.getElementById('sliderB').value          = 3;
  document.getElementById('sliderVal').textContent  = 3;

  // Sembunyikan section visualisasi
  document.getElementById('sectionTangga').className   = 'card section-hidden';
  document.getElementById('sectionRefleksi').className = 'card section-hidden';

  // Kosongkan konten dinamis
  document.getElementById('stairContainer').innerHTML = '';
  document.getElementById('sukuList').innerHTML       = '';
}


// ================================================================
//  INISIALISASI — Auto-render saat halaman pertama dimuat
//  (hanya visual tangga; refleksi tetap tersembunyi)
// ================================================================

window.addEventListener('DOMContentLoaded', () => {
  // tampilkan pola awal dengan nilai default, tetapi jangan
  // ubah status sectionRefleksi agar tetap tersembunyi.
  const a = 2, b = 3, n = 6;
  const seq = generateSequence(a, b, n);

  // hanya render tangga — refleksi akan muncul ketika tombol ditekan
  renderStairs(seq);
  // catatan: tidak memanggil renderRefleksi atau mengubah class
  // sectionRefleksi di sini sehingga bagian refleksi tidak muncul.
});