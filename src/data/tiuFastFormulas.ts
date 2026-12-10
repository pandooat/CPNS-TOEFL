import type { UniversalQuestion } from '../types/question';

export type TiuFormulaGroup =
  | 'NUMERIK_HITUNG'
  | 'NUMERIK_CERITA'
  | 'VERBAL'
  | 'FIGURAL';

export interface TiuFastFormulaCard {
  id: string;
  group: TiuFormulaGroup;
  title: string;
  badge: string;
  targetTime: string;
  formula: string;
  subFormula?: string;
  whenToUse: string;
  exampleProblem: string;
  exampleSteps: string;
  exampleAnswer: string;
  trapWarning: string;
  matchKeywords: string[];
}

export const TIU_FORMULA_GROUP_META: Record<
  TiuFormulaGroup,
  { label: string; short: string; desc: string }
> = {
  NUMERIK_HITUNG: {
    label: 'Hitung Cepat & Aljabar',
    short: 'Hitung & Aljabar',
    desc: 'Pecahan istimewa, aljabar kuadrat, diskon, untung-rugi, bunga, dan estimasi digit.',
  },
  NUMERIK_CERITA: {
    label: 'Perbandingan, Deret & Statistika',
    short: 'Perbandingan & Cerita',
    desc: 'Proyek terhenti, 3 variabel P-W-O, kecepatan JKW, rata-rata gabungan, Venn, peluang, dan deret.',
  },
  VERBAL: {
    label: 'Verbal, Silogisme & Induktif 2026',
    short: 'Verbal & Induktif',
    desc: 'Hukum kontraposisi, meja bundar analitis, dan filter 3 detik penalaran induktif KepmenPANRB 674/2026.',
  },
  FIGURAL: {
    label: 'Figural & Matriks 3×3 (2026)',
    short: 'Figural 2026',
    desc: '5 arketipe Matriks 3×3 (XOR, Latin Square, C1+C2=C3), orbit serial, dan analogi gambar.',
  },
};

export const TIU_FAST_FORMULAS: TiuFastFormulaCard[] = [
  // ======================== 1. HITUNG CEPAT & ALJABAR (6) ========================
  {
    id: 'frm-tiu-pecahan-istimewa',
    group: 'NUMERIK_HITUNG',
    title: 'Tabel Pecahan Istimewa (Persen ↔ Pecahan)',
    badge: 'Wajib Hafal',
    targetTime: '≤ 15 detik',
    formula: '1/8 = 12,5% | 3/8 = 37,5% | 5/8 = 62,5% | 7/8 = 87,5%',
    subFormula: '1/3 = 33,33% | 2/3 = 66,67% | 1/6 = 16,67% | 1/7 = 14,28% | 1/9 = 11,11%',
    whenToUse:
      'Dipakai saat soal menampilkan persentase desimal seperti 37,5% × 640 atau 16,67% × 720 agar langsung dicoret tanpa perkalian panjang.',
    exampleProblem: 'Hitung cepat: 37,5% × 640 + 16,67% × 360 = ...',
    exampleSteps: 'Ubah ke pecahan: (3/8 × 640) + (1/6 × 360) = (3 × 80) + 60 = 240 + 60',
    exampleAnswer: '300',
    trapWarning: 'Jangan mengalikan 0,375 × 640 secara bersusun; buang waktu > 40 detik dan rawan salah koma.',
    matchKeywords: ['pecahan', 'desimal', 'persen', '12,5', '37,5', '62,5', 'hitung'],
  },
  {
    id: 'frm-tiu-selisih-kuadrat',
    group: 'NUMERIK_HITUNG',
    title: 'Identitas Aljabar Selisih Kuadrat & Kuadrat Sempurna',
    badge: 'FR 2021–2026',
    targetTime: '≤ 15 detik',
    formula: 'a² − b² = (a + b)(a − b)',
    subFormula: '(a + b)² = a² + 2ab + b² | (a − b)² = a² − 2ab + b²',
    whenToUse:
      'Dipakai pada pengurangan dua bilangan kuadrat besar (mis. 2027² − 2025² atau 75² − 25²) dan soal perbandingan X vs Y bentuk kuadrat.',
    exampleProblem: 'Nilai dari 2026² − 2024² adalah ...',
    exampleSteps: '(2026 + 2024) × (2026 − 2024) = 4050 × 2',
    exampleAnswer: '8.100',
    trapWarning: 'Hati-hati pada (a − b)²: hasilnya bukan a² − b², masih ada suku tengah −2ab.',
    matchKeywords: ['kuadrat', 'aljabar', 'selisih', 'pangkat', 'akar', 'berhitung'],
  },
  {
    id: 'frm-tiu-digit-satuan',
    group: 'NUMERIK_HITUNG',
    title: 'Trik Digit Satuan & Estimasi Pembulatan',
    badge: 'Hemat 30 Detik',
    targetTime: '≤ 20 detik',
    formula: 'Satuan(A × B) = Satuan(digit terakhir A × digit terakhir B)',
    subFormula: 'Cek juga batas bawah & atas: 19,8 × 51,2 ≈ 20 × 51 = 1.020',
    whenToUse:
      'Saat opsi jawaban A–E memiliki angka digit terakhir berbeda atau rentang nilai jauh pada soal perkalian/pembagian desimal panjang.',
    exampleProblem: 'Hasil dari 487 × 364 − 123 adalah ... (opsi berujung 1, 3, 5, 7, 9)',
    exampleSteps: 'Cek digit satuan: (7 × 4) = 28 (ujung 8) → 8 − 3 = 5. Langsung kunci opsi berujung 5!',
    exampleAnswer: '177.145 (ujung 5)',
    trapWarning: 'Jika dua opsi punya digit satuan sama, kombinasikan dengan estimasi pembulatan puluhan/ratusan.',
    matchKeywords: ['hitung', 'operasi', 'desimal', 'aritmetika', 'hasil dari'],
  },
  {
    id: 'frm-tiu-diskon-ganda',
    group: 'NUMERIK_HITUNG',
    title: 'Diskon Bertingkat (Diskon a% + b%)',
    badge: 'Jebakan Klasik',
    targetTime: '≤ 20 detik',
    formula: 'Diskon Total = a + b − (a × b) / 100',
    subFormula: 'Harga Bayar = Harga Awal × (1 − a%) × (1 − b%)',
    whenToUse:
      'Saat barang mendapat potongan bertahap (misal 50% + 20% atau diskon toko 20% lalu cashback/diskon tambahan 10%).',
    exampleProblem: 'Sepatu Rp500.000 didiskon 40% + 20%. Berapa diskon total dan harga bayar?',
    exampleSteps: 'Diskon total = 40 + 20 − (40×20)/100 = 60 − 8 = 52%. Bayar = 48% × Rp500.000',
    exampleAnswer: 'Diskon 52% · Bayar Rp240.000',
    trapWarning: 'Jebakan nomor 1: langsung menjumlahkan 40% + 20% = 60% (SALAH!).',
    matchKeywords: ['diskon', 'potongan', 'harga', 'persen', 'aritmetika'],
  },
  {
    id: 'frm-tiu-balik-harga',
    group: 'NUMERIK_HITUNG',
    title: 'Balik Harga Beli dari Harga Jual (Untung / Rugi)',
    badge: 'FR Rutin',
    targetTime: '≤ 25 detik',
    formula: 'Harga Beli = Harga Jual × 100 / (100 + %Untung)',
    subFormula: 'Jika Rugi: Harga Beli = Harga Jual × 100 / (100 − %Rugi)',
    whenToUse:
      'Saat diketahui harga jual akhir beserta persen untung/ruginya, lalu ditanya harga beli/modal awalnya.',
    exampleProblem: 'Pemindai dijual Rp1.380.000 dengan untung 15%. Berapa harga belinya?',
    exampleSteps: '115% = Rp1.380.000 → Harga Beli = (1.380.000 / 115) × 100 = 12.000 × 100',
    exampleAnswer: 'Rp1.200.000',
    trapWarning: 'Jangan menghitung 15% × Harga Jual lalu dikurangi! Persentase untung/rugi selalu berbasis Harga Beli (100%).',
    matchKeywords: ['untung', 'rugi', 'harga beli', 'harga jual', 'pedagang', 'modal'],
  },
  {
    id: 'frm-tiu-bunga-bruto',
    group: 'NUMERIK_HITUNG',
    title: 'Bunga Tunggal Bulanan & Bruto–Neto–Tara',
    badge: 'Soal Cerita',
    targetTime: '≤ 25 detik',
    formula: 'Bunga = Modal × (%Bunga/tahun) × (Bulan / 12)',
    subFormula: 'Neto = Bruto − Tara | Tara = %Tara × Bruto',
    whenToUse:
      'Untuk soal tabungan/pinjaman koperasi berdurasi bulan (misal 8 bulan, 9 bulan) atau soal karung beras/pangan bertara.',
    exampleProblem: 'Modal Rp6.000.000 disimpan 8 bulan dengan bunga tunggal 9%/tahun. Berapa bunganya?',
    exampleSteps: 'Bunga = 6.000.000 × (9/100) × (8/12) = 60.000 × 9 × (2/3) = 60.000 × 6',
    exampleAnswer: 'Rp360.000',
    trapWarning: 'Selalu cek apakah soal menanyakan "bunga saja" atau "total tabungan akhir (Modal + Bunga)".',
    matchKeywords: ['bunga', 'tabungan', 'bruto', 'neto', 'tara', 'modal'],
  },

  // ======================== 2. PERBANDINGAN, DERET & STATISTIKA (8) ========================
  {
    id: 'frm-tiu-proyek-berhenti',
    group: 'NUMERIK_CERITA',
    title: 'Proyek Terhenti — Tambahan Pekerja Instan',
    badge: 'FR Favorit',
    targetTime: '≤ 20 detik',
    formula: 'Tambahan Pekerja = (Pekerja Awal × Hari Stop) / Sisa Hari Efektif',
    subFormula: 'Sisa Hari Efektif = Target Hari − Hari Sudah Jalan − Hari Stop',
    whenToUse:
      'Ketika proyek dikerjakan P orang selama T hari, sempat berjalan, lalu berhenti H hari dan harus tetap selesai tepat waktu.',
    exampleProblem: 'Target 30 hari oleh 12 pekerja. Jalan 10 hari, lalu stop 5 hari. Berapa tambahan pekerja?',
    exampleSteps: 'Sisa efektif = 30 − 10 − 5 = 15 hari. Tambahan = (12 × 5) / 15 = 60 / 15',
    exampleAnswer: '4 pekerja tambahan',
    trapWarning: 'Bedakan pertanyaan "tambahan pekerja" (4 orang) vs "total pekerja yang dibutuhkan" (12 + 4 = 16 orang)!',
    matchKeywords: ['proyek', 'pekerja', 'berhenti', 'berbalik nilai', 'tambahan'],
  },
  {
    id: 'frm-tiu-kerja-gabungan',
    group: 'NUMERIK_CERITA',
    title: 'Pekerjaan Bersama (2 & 3 Orang / Pipa)',
    badge: 'Lumbung Poin',
    targetTime: '≤ 20 detik',
    formula: 'T_gabung (2 orang) = (T1 × T2) / (T1 + T2)',
    subFormula: 'Untuk 3 orang atau pipa bocor: 1/T_gab = 1/T1 + 1/T2 ± 1/T3',
    whenToUse:
      'Saat A selesai dalam T₁ jam dan B selesai dalam T₂ jam lalu bekerja bersama-sama (atau 2 keran mengisi tangki bersamaan).',
    exampleProblem: 'Mesin A mencetak 1 batch dalam 6 jam, Mesin B dalam 12 jam. Jika bersamaan?',
    exampleSteps: 'T_gab = (6 × 12) / (6 + 12) = 72 / 18',
    exampleAnswer: '4 jam',
    trapWarning: 'Hasil kerja bersama PASTI lebih cepat daripada pekerja tercepat (harus < 6 jam). Jika > 6 jam berarti salah rumus.',
    matchKeywords: ['bersama', 'pekerjaan', 'mesin', 'pipa', 'jam', 'hari'],
  },
  {
    id: 'frm-tiu-perbandingan-3var',
    group: 'NUMERIK_CERITA',
    title: 'Perbandingan 3 Variabel (Pekerja – Waktu – Output)',
    badge: 'Update 2026',
    targetTime: '≤ 25 detik',
    formula: '(P1 × W1) / O1 = (P2 × W2) / O2',
    subFormula: 'P = Pekerja/Mesin · W = Waktu (Hari/Jam) · O = Output/Hasil/Barang (selalu di bawah!)',
    whenToUse:
      'Saat soal melibatkan 3 variabel sekaligus, misal "x penjahit membuat y baju dalam z hari" atau "x mesin mencetak y dokumen dalam z jam".',
    exampleProblem: '6 mesin cetak menghasilkan 360 buku dalam 4 hari. Berapa hari 8 mesin menghasilkan 960 buku?',
    exampleSteps: '(6 × 4) / 360 = (8 × W2) / 960 → 24/360 = 8W2/960 → 1/15 = W2/120 → W2 = 120/15',
    exampleAnswer: '8 hari',
    trapWarning: 'Jangan tertukar menaruh Output di atas! Aturan kunci: "Subjek × Waktu di ATAS, Hasil/Objek di BAWAH".',
    matchKeywords: ['perbandingan', 'mesin', 'pekerja', 'senilai', 'berbalik', 'output'],
  },
  {
    id: 'frm-tiu-jkw-papasan-susul',
    group: 'NUMERIK_CERITA',
    title: 'Berpapasan & Susul-Menyusul (Jarak–Kecepatan–Waktu)',
    badge: 'FR 2021–2026',
    targetTime: '≤ 25 detik',
    formula: 't_papasan = J_sisa / (V1 + V2) | t_susul = ΔJ_awal / (V_cepat − V_lambat)',
    subFormula: 'Berangkat beda waktu? Hitung dulu jarak tempuh orang pertama: ΔJ = V1 × Δt',
    whenToUse:
      'Untuk semua soal dua kendaraan bergerak saling mendekat (papasan → TAMBAH V) atau searah mengejar (susul → KURANG V).',
    exampleProblem: 'Raka berangkat 08.00 (40 km/jam), Dika menyusul 08.30 (60 km/jam). Jam berapa tersusul?',
    exampleSteps: 'ΔJ = 40 × 0,5 jam = 20 km. t_susul = 20 / (60 − 40) = 1 jam. Tambah ke jam orang KEDUA: 08.30 + 1 jam',
    exampleAnswer: '09.30 WIB',
    trapWarning: 'Waktu menyusul/berpapasan beda jam SELALU ditambahkan ke jam berangkat orang KEDUA, bukan orang pertama!',
    matchKeywords: ['kecepatan', 'jarak', 'papasan', 'susul', 'km/jam', 'berangkat'],
  },
  {
    id: 'frm-tiu-rata-gabungan',
    group: 'NUMERIK_CERITA',
    title: 'Rata-Rata Gabungan (Metode Jungkat-Jungkit)',
    badge: 'Anti Hitung Panjang',
    targetTime: '≤ 25 detik',
    formula: 'n1 / n2 = |x2 − x_gab| / |x_gab − x1|',
    subFormula: 'Nilai Susulan 1 Orang: x_susulan = x_baru + n_lama × (x_baru − x_lama)',
    whenToUse:
      'Saat mencari rasio jumlah pria/wanita dari rata-rata gabungan, atau mencari nilai peserta susulan tanpa mengalikan total ribuan.',
    exampleProblem: 'Rata-rata 20 siswa kelas A = 70, 30 siswa kelas B = 80. Berapa rata-rata gabungannya?',
    exampleSteps: 'Rasio nA:nB = 2:3 (total 5 bagian). Selisih nilai = 80−70 = 10 → 1 bagian = 2. x̄_gab = 70 + (3×2)',
    exampleAnswer: '76',
    trapWarning: 'Prinsip jungkat-jungkit itu SILANG: kelompok yang anggotanya lebih banyak menarik rata-rata gabungan lebih dekat ke nilainya.',
    matchKeywords: ['rata-rata', 'statistika', 'gabungan', 'nilai', 'siswa', 'peserta'],
  },
  {
    id: 'frm-tiu-himpunan-venn',
    group: 'NUMERIK_CERITA',
    title: 'Himpunan & Diagram Venn (2–3 Kelompok)',
    badge: 'FR Rutin',
    targetTime: '≤ 25 detik',
    formula: '2 Himpunan: S + Irisan = A + B + Tidak Keduanya',
    subFormula: '3 Himpunan: S = (A + B + C) − I₂ + I₃ + Tidak Semua',
    whenToUse:
      'Untuk soal survei peserta yang menyukai/mengikuti dua atau tiga kegiatan (misal ikut bimbel TWK & TIU, tidak ikut keduanya).',
    exampleProblem: 'Dari 50 peserta, 32 ikut kelas TIU, 28 ikut kelas TWK, 6 tidak ikut keduanya. Berapa ikut keduanya?',
    exampleSteps: '50 + Irisan = 32 + 28 + 6 → 50 + Irisan = 66 → Irisan = 66 − 50',
    exampleAnswer: '16 peserta',
    trapWarning: 'Cek apakah soal menanya "ikut keduanya" (16) atau "HANYA ikut TIU saja" (32 − 16 = 16)!',
    matchKeywords: ['himpunan', 'venn', 'keduanya', 'suka', 'mengikuti', 'peserta'],
  },
  {
    id: 'frm-tiu-peluang-kombinasi',
    group: 'NUMERIK_CERITA',
    title: 'Permutasi, Kombinasi, Siklis & Peluang Komplemen',
    badge: 'HOTS Numerik',
    targetTime: '≤ 30 detik',
    formula: 'Kombinasi (Urutan Bebas): C(n,r) = n! / [r!(n−r)!] | Permutasi (Urutan Penting): P(n,r) = n! / (n−r)!',
    subFormula: 'Meja Bundar (Siklis) = (n − 1)! | Peluang Minimal 1 = 1 − P(Tidak Ada)',
    whenToUse:
      'Memilih panitia/tim/bola sekaligus (Kombinasi), menyusun ketua–sekretaris–bendahara/kode PIN (Permutasi), atau duduk melingkar (Siklis).',
    exampleProblem: 'Dari 6 auditor dipilih 2 orang menjadi tim audit (tanpa jabatan). Banyak cara?',
    exampleSteps: 'Urutan tidak penting → C(6,2) = (6 × 5) / (2 × 1) = 30 / 2',
    exampleAnswer: '15 cara',
    trapWarning: 'Jika ada jabatan berbeda (Ketua & Anggota) pakai Permutasi (6×5 = 30); jika setara (tim) pakai Kombinasi (15).',
    matchKeywords: ['peluang', 'kombinasi', 'permutasi', 'cara', 'panitia', 'tim', 'acak'],
  },
  {
    id: 'frm-tiu-deret-ejoty',
    group: 'NUMERIK_CERITA',
    title: 'Checklist 15 Detik Deret Angka & Jangkar Alfabet EJOTY',
    badge: 'Wajib Kuasai',
    targetTime: '≤ 25 detik',
    formula: 'Urutan Cek: (1) Beda 1 Tingkat → (2) Loncat 1/2 Larik → (3) Kali/Bagi → (4) Fibonacci / n²±k',
    subFormula: 'Jangkar Huruf: E=5 · J=10 · O=15 · T=20 · Y=25 (ubah huruf jadi angka dulu!)',
    whenToUse:
      'Setiap kali melihat deret bilangan naik-turun (ciri khas 2 larik) atau deret huruf seperti B, C, E, H, L, ..., ...',
    exampleProblem: 'Lanjutkan deret huruf: B, C, E, H, L, ..., ...',
    exampleSteps: 'Ubah ke angka: 2, 3, 5, 8, 12 → beda +1, +2, +3, +4 → berikutnya +5 = 17 (Q) dan +6 = 23 (W)',
    exampleAnswer: 'Q dan W',
    trapWarning: 'Jika angka terlihat acak (naik lalu turun lalu naik), JANGAN cari beda berdekatan — langsung pecah larik ganjil & genap!',
    matchKeywords: ['deret', 'pola bilangan', 'barisan', 'fibonacci', 'huruf'],
  },

  // ======================== 3. VERBAL, SILOGISME & INDUKTIF 2026 (3) ========================
  {
    id: 'frm-tiu-silogisme-hukum',
    group: 'VERBAL',
    title: '4 Hukum Sakti Silogisme, Kontraposisi & De Morgan',
    badge: 'Wajib Kuasai',
    targetTime: '≤ 30 detik',
    formula: 'P → Q  ≡  ~Q → ~P  ≡  ~P ∨ Q',
    subFormula: 'Negasi DAN: ~(A ∧ B) ≡ ~A ∨ ~B | Semua + Sebagian = Sebagian',
    whenToUse:
      'Pada soal penalaran logis berpremis "Jika... maka...", "Semua...", "Sebagian...", atau pertanyaan "pernyataan yang EKUIVALEN".',
    exampleProblem: 'Premis: "Jika lulus SKD dan masuk 3× formasi, maka ikut SKB." Apa ekuivalennya?',
    exampleSteps: 'Pakai Kontraposisi + De Morgan: ~Q → ~(A ∧ B) = "Jika tidak ikut SKB, maka tidak lulus SKD ATAU tidak masuk 3× formasi."',
    exampleAnswer: 'Kontraposisi (~Q → ~A ∨ ~B)',
    trapWarning: 'Jebakan abadi: dari P → Q dan ~P, TIDAK BOLEH menyimpulkan ~Q! Hanya ~Q yang sah menyimpulkan ~P.',
    matchKeywords: ['silogisme', 'premis', 'kontraposisi', 'logika', 'modus', 'ekuivalen'],
  },
  {
    id: 'frm-tiu-analitis-anchor',
    group: 'VERBAL',
    title: 'Trik Sketsa 10 Detik Analitis (Meja Bundar & Urutan)',
    badge: 'Hemat Waktu',
    targetTime: '≤ 45 detik',
    formula: 'Meja Bundar 6/8 Kursi: Kunci Pasangan Berhadapan Dulu → Ikat Blok Gandeng → Isi Sisa',
    subFormula: 'Urutan Skor/Antrean: Tulis rantai > langsung (A > B > C) & tandai syarat mutlak ("harus di ujung")',
    whenToUse:
      'Pada soal posisi duduk melingkar, antrean layanan, urutan nilai tryout, atau penjadwalan piket mingguan.',
    exampleProblem: '6 orang duduk melingkar. A hadap D, B antara A–C, E hadap B. Siapa hadap C?',
    exampleSteps: '6 kursi = tepat 3 pasangan berhadapan: (A↔D), (B↔E), maka pasangan tersisa mutlak (C↔F)!',
    exampleAnswer: 'F berhadapan dengan C',
    trapWarning: 'Jangan bayangkan posisi meja bundar di kepala! Sketsa 6 titik butuh 5 detik dan menghilangkan 90% kesalahan kiri/kanan.',
    matchKeywords: ['analitis', 'meja bundar', 'duduk', 'urutan', 'jadwal', 'posisi'],
  },
  {
    id: 'frm-tiu-induktif-2026',
    group: 'VERBAL',
    title: 'Filter 3 Detik Penalaran Induktif (Model Baru 2026)',
    badge: 'KepmenPANRB 674/2026',
    targetTime: '≤ 40 detik',
    formula: 'Induktif Sah = Urutkan Data X → Cek Arah Y → Coret Kata Mutlak & Info Luar Teks',
    subFormula: 'Metode Mill: Penyebab utama = faktor yang SELALU ADA saat sukses & SELALU ABSEN saat gagal',
    whenToUse:
      'Model soal verbal baru TIU 2026 pengganti Analogi Kata: tabel tren tahunan, observasi cabang/puskesmas, dan faktor pembeda.',
    exampleProblem: '4 puskesmas: rasio perawat naik 1,2→3,5 dan waktu tunggu turun 42→11 menit. Simpulan sah?',
    exampleSteps: 'Coret opsi "pasti 0 menit" (over-ekstrapolasi) & "satu-satunya faktor" (klaim mutlak). Pilih korelasi negatif proporsional.',
    exampleAnswer: 'Semakin tinggi rasio perawat, waktu tunggu cenderung makin singkat',
    trapWarning: 'Opsi berklaim absolut ("selalu", "pasti 100%", "satu-satunya penyebab", "akan nol") hampir pasti SALAH pada penalaran induktif.',
    matchKeywords: ['induktif', 'tren', 'generalisasi', 'observasi', 'korelasi', 'faktor pembeda'],
  },

  // ======================== 4. FIGURAL & MATRIKS 3x3 (3) ========================
  {
    id: 'frm-tiu-matriks-3x3',
    group: 'FIGURAL',
    title: '5 Arketipe Penalaran Matriks 3×3 (Model Baru 2026)',
    badge: 'KepmenPANRB 674/2026',
    targetTime: '≤ 40 detik',
    formula: 'Uji Berurutan: (1) Latin Square → (2) XOR/Superimpose → (3) Sel 1 + Sel 2 = Sel 3 → (4) Rotasi → (5) Baris×Kolom',
    subFormula: 'XOR Garis: garis sama HILANG, garis beda TERSISA | Latin Square: tiap baris wajib lengkap 3 bentuk × 3 isi',
    whenToUse:
      'Subtes baru TIU Figural 2026 pengganti Ketidaksamaan Gambar berupa kisi 3×3 dengan sel kanan-bawah bertanda "?".',
    exampleProblem: 'Baris 1: Lingkaran(hitam), Segitiga(putih), Kotak(arsir). Baris 2: Segitiga(arsir), Kotak(hitam), Lingkaran(putih).',
    exampleSteps: 'Cek bentuk hilang di Baris 3 (Latin Square) + cek isi/arsiran hilang → konfirmasi silang lewat Kolom 3.',
    exampleAnswer: 'Bentuk & isi yang belum muncul di Baris 3 & Kolom 3',
    trapWarning: 'Jangan hanya membaca 1 baris! Selalu verifikasi silang dengan Kolom ke-3 agar tidak terjebak 2 opsi mirip.',
    matchKeywords: ['matriks', '3x3', '3×3', 'xor', 'superimpose', 'latin square'],
  },
  {
    id: 'frm-tiu-serial-orbit',
    group: 'FIGURAL',
    title: 'Teknik Isolasi 1 Elemen (Serial Figural 4 Langkah)',
    badge: 'Lumbung Poin',
    targetTime: '≤ 30 detik',
    formula: 'Pisahkan Orbit Elemen: Lacak 1 ikon dominan dulu (mis. panah +90° CW) → Eliminasi 3 opsi langsung!',
    subFormula: 'Waspadai rotasi akseleratif (+45°, +90°, +135°, +180°) & gerak berlawanan (elemen A CW, elemen B CCW)',
    whenToUse:
      'Saat deret 4 gambar terlihat ramai dan rumit dengan banyak titik, garis, serta panah bergerak bersamaan.',
    exampleProblem: 'Panah berputar +90° searah jarum jam tiap langkah, sementara titik hitam berpindah 1 sudut berlawanan arah.',
    exampleSteps: 'Langkah 1: Cek arah panah langkah ke-5 saja (langsung gugurkan 3 opsi). Langkah 2: Cek posisi titik untuk pilih di antara 2 sisa.',
    exampleAnswer: 'Kunci jawaban dalam 2 cek atribut',
    trapWarning: 'Jangan mencoba memproses seluruh gambar sekaligus; otak jauh lebih cepat melacak 1 atribut per 5 detik.',
    matchKeywords: ['serial', 'rotasi', 'putar', 'figural', 'langkah'],
  },
  {
    id: 'frm-tiu-analogi-figural',
    group: 'FIGURAL',
    title: 'Daftar Cek Transformasi Analogi Figural (A : B :: C : ?)',
    badge: 'Cepat & Pasti',
    targetTime: '≤ 25 detik',
    formula: 'Cek 4 Sumbu: [Rotasi/Cermin] + [Tukar Luar↔Dalam] + [Inversi Warna] + [Tambah/Kurang Sisi ±1]',
    subFormula: 'Terapkan transformasi A→B secara IDENTIK pada C→?',
    whenToUse:
      'Pada soal perbandingan dua pasang gambar (Gambar 1 berubah menjadi Gambar 2, maka Gambar 3 berubah menjadi ...).',
    exampleProblem: 'Segitiga putih di dalam kotak hitam → Kotak putih di dalam segitiga hitam (putar 90°).',
    exampleSteps: 'Ekstrak 3 aturan: (1) tukar bentuk luar–dalam, (2) warna ikut posisi bukan bentuk, (3) putar 90° CW → terapkan ke Gambar 3.',
    exampleAnswer: 'Opsi yang memenuhi ketiga aturan sekaligus',
    trapWarning: 'Perhatikan apakah warna "menempel pada bentuk" atau "menempel pada posisi luar/dalam" — ini pembeda 2 opsi terakhir!',
    matchKeywords: ['analogi figural', 'pencerminan', 'refleksi', 'figural', 'transformasi'],
  },
];

export function matchQuestionsForFormula(
  card: TiuFastFormulaCard,
  allQuestions: UniversalQuestion[]
): UniversalQuestion[] {
  const tiuOnly = allQuestions.filter((q) => q.category === 'TIU');
  const kws = card.matchKeywords.map((k) => k.toLowerCase());
  const strict = tiuOnly.filter((q) => {
    const hay = `${q.subtopic} ${q.patternName ?? ''} ${q.prompt} ${q.mnemonic ?? ''} ${q.fastTrick ?? ''}`.toLowerCase();
    return kws.some((kw) => hay.includes(kw));
  });
  if (strict.length >= 3) return strict.slice(0, 15);
  const seen = new Set(strict.map((q) => q.id));
  const merged = [...strict];
  for (const q of tiuOnly) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      merged.push(q);
    }
    if (merged.length >= 10) break;
  }
  return merged;
}
