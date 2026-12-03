import type { UniversalQuestion } from '../types/question';
import {
  drawCrossArms,
  drawDiagBars,
  drawDominoCell,
  drawGeoBadgeCell,
  drawPieComplement,
  drawPolyOrbit,
  drawSpokeWheel,
  drawStackedBadge,
  drawTriBarsCell,
  wrapOptSvg,
} from './figuralSvgBuilders';

const S4_SOURCE = 'Simulasi Real SKD Sesi 4 (FR 2024 & Kisi-Kisi 2026)';

/* ============================================================================
 * INLINE SVG STIMULUS PANEL BUILDERS FOR SKD SESI 4 (9 SOAL FIGURAL)
 * ============================================================================ */

function buildAnalogyPanel(c1: string, c2: string, c3: string, aria: string): string {
  return `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${c1}
    <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>
    <rect x="110" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${c2}
    <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>
    <rect x="230" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${c3}
    <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>
    <rect x="334" y="12" width="76" height="76" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </svg>`;
}

function buildSerialPanel(cells: [string, string, string, string], aria: string): string {
  const xs = [8, 95, 182, 269];
  const boxes = cells
    .map(
      (inner, idx) =>
        `<rect x="${xs[idx]}" y="10" width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${inner}`
    )
    .join('');
  return `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">
    ${boxes}
    <rect x="356" y="10" width="74" height="74" rx="5" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="393" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </svg>`;
}

function buildMatrix3x3Panel(cells8: string[], aria: string): string {
  return `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="258" height="258" rx="8" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    <line x1="92" y1="6" x2="92" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
    <line x1="178" y1="6" x2="178" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
    <line x1="6" y1="92" x2="264" y2="92" stroke="#B4AA99" stroke-width="1.5"/>
    <line x1="6" y1="178" x2="264" y2="178" stroke="#B4AA99" stroke-width="1.5"/>
    ${cells8.join('')}
    <rect x="186" y="186" width="70" height="70" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#A62626">?</text>
  </svg>`;
}

// 9 Fresh Figural Stimuli for SKD Sesi 4
const S4_ANALOGY_1_SVG = buildAnalogyPanel(
  drawSpokeWheel(44, 50, 4, 0, true, '#0074D9'),
  drawSpokeWheel(148, 50, 6, 45, false, '#0074D9'),
  drawSpokeWheel(268, 50, 3, 0, false, '#A62626'),
  'Analogi figural roda jari-jari: 4 jari pusat penuh menjadi 6 jari berputar 45 derajat pusat kosong, setara 3 jari pusat kosong menuju tanda tanya'
);

const S4_ANALOGY_2_SVG = buildAnalogyPanel(
  drawStackedBadge(44, 50, 'circle', 'square', '#0074D9', 'circle', '#FFFDF9'),
  drawStackedBadge(148, 50, 'diamond', 'circle', '#0074D9', 'square', '#FFFDF9'),
  drawStackedBadge(268, 50, 'diamond', 'triangle', '#A62626', 'square', '#FFFDF9'),
  'Analogi figural tumpukan bangun: bingkai lingkaran dan belah ketupat bertukar serta bentuk atas dan bawah bertukar posisi mempertahankan warna'
);

const S4_ANALOGY_3_SVG = buildAnalogyPanel(
  drawPieComplement(44, 50, 1, 0, '#0074D9', true),
  drawPieComplement(148, 50, 3, -90, '#0074D9', false),
  drawPieComplement(268, 50, 1, 90, '#A62626', true),
  'Analogi figural komplemen juring: seperempat lingkaran biru bertitik luar menjadi tiga perempat lingkaran diputar 90 derajat berlawanan jarum jam bertitik dalam'
);

const S4_SERIAL_1_SVG = buildSerialPanel(
  [
    drawPolyOrbit(45, 47, 3, true, 'T'),
    drawPolyOrbit(132, 47, 4, false, 'R'),
    drawPolyOrbit(219, 47, 5, true, 'B'),
    drawPolyOrbit(306, 47, 6, false, 'L'),
  ],
  'Serial figural 4 langkah: poligon bertambah sisi 3, 4, 5, 6 dengan isi bergantian dan titik merah berputar 90 derajat searah jarum jam'
);

const S4_SERIAL_2_SVG = buildSerialPanel(
  [
    drawDominoCell(45, 47, 0, 1, 5),
    drawDominoCell(132, 47, 90, 2, 4),
    drawDominoCell(219, 47, 180, 3, 3),
    drawDominoCell(306, 47, 270, 4, 2),
  ],
  'Serial figural 4 langkah kartu domino berputar 90 derajat searah jarum jam dengan titik biru naik 1 ke 4 dan titik merah turun 5 ke 2'
);

const S4_SERIAL_3_SVG = buildSerialPanel(
  [
    drawDiagBars(45, 44, false, 'TR', 1),
    drawDiagBars(132, 44, true, 'TL', 2),
    drawDiagBars(219, 44, false, 'BL', 3),
    drawDiagBars(306, 44, true, 'BR', 4),
  ],
  'Serial figural 4 langkah garis diagonal berganti arah, kotak merah berputar sudut berlawanan jarum jam, dan jumlah garis bawah bertambah 1 sampai 4'
);

const S4_MATRIX_1_SVG = buildMatrix3x3Panel(
  [
    drawCrossArms(49, 49, { N: '#0074D9', E: '#0074D9' }),
    drawCrossArms(135, 49, { E: '#0074D9', S: '#0074D9' }),
    drawCrossArms(221, 49, { N: '#0074D9', E: '#A62626', S: '#0074D9' }),
    drawCrossArms(49, 135, { W: '#0074D9', S: '#0074D9' }),
    drawCrossArms(135, 135, { N: '#0074D9', W: '#0074D9' }),
    drawCrossArms(221, 135, { N: '#0074D9', S: '#0074D9', W: '#A62626' }),
    drawCrossArms(49, 221, { N: '#0074D9', E: '#0074D9', W: '#0074D9' }),
    drawCrossArms(135, 221, { N: '#0074D9', S: '#0074D9', W: '#0074D9' }),
  ],
  'Matriks 3x3 penggabungan lengan radial: lengan yang muncul sekali berwarna biru, lengan yang bertumpuk pada dua sel berubah menjadi merah'
);

const S4_MATRIX_2_SVG = buildMatrix3x3Panel(
  [
    drawGeoBadgeCell(49, 49, 'diamond', '#171A1F', 1),
    drawGeoBadgeCell(135, 49, 'hexagon', '#0074D9', 2),
    drawGeoBadgeCell(221, 49, 'plus', '#A62626', 3),
    drawGeoBadgeCell(49, 135, 'hexagon', '#A62626', 3),
    drawGeoBadgeCell(135, 135, 'plus', '#171A1F', 1),
    drawGeoBadgeCell(221, 135, 'diamond', '#0074D9', 2),
    drawGeoBadgeCell(49, 221, 'plus', '#0074D9', 2),
    drawGeoBadgeCell(135, 221, 'diamond', '#A62626', 3),
  ],
  'Matriks 3x3 Latin Square tiga atribut: bentuk belah ketupat, segienam, tanda plus; warna hitam, biru, merah; dan 1, 2, 3 titik dalam'
);

const S4_MATRIX_3_SVG = buildMatrix3x3Panel(
  [
    drawTriBarsCell(49, 47, 0, 5),
    drawTriBarsCell(135, 47, 90, 2),
    drawTriBarsCell(221, 47, 180, 3),
    drawTriBarsCell(49, 133, 90, 3),
    drawTriBarsCell(135, 133, 180, 1),
    drawTriBarsCell(221, 133, 270, 2),
    drawTriBarsCell(49, 219, 180, 2),
    drawTriBarsCell(135, 219, 270, 1),
  ],
  'Matriks 3x3 pengurangan batang biru dan rotasi segitiga merah 90 derajat searah jarum jam per baris maupun per kolom'
);

/**
 * 35 Soal TIU HOTS Sesi 4 (s4-tiu-1 .. s4-tiu-35)
 * - 4 Silogisme + 3 Penalaran Induktif 2026 + 4 Penalaran Analitis = 11 Verbal
 * - 3 Berhitung Cepat + 4 Deret + 4 Perbandingan Kuantitatif 2026 + 4 Soal Cerita = 15 Numerik
 * - 3 Analogi Figural + 3 Serial Figural + 3 Matriks 3x3 (SEMUA 9 soal pakai opsi GAMBAR SVG A-E!) = 9 Figural
 */
export const SKD_SESSION_4_TIU: UniversalQuestion[] = [
  // ======================== VERBAL: SILOGISME (4 SOAL: 1..4) ========================
  {
    id: 's4-tiu-1',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Silogisme 3 Premis & Modus Tollens (FR 2024)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Silogisme Rantai 3 Premis + Konjungsi Gugur',
    mnemonic: 'A -> B -> (C dan D), Fakta ~C => Runtuh Mundur (~B dan ~A)',
    type: 'mcq',
    prompt:
      'Cermati tiga premis berikut:\n(1) Jika anggaran riset daerah disetujui, maka laboratorium uji mutu dibangun.\n(2) Jika laboratorium uji mutu dibangun, maka sertifikasi produk UMKM dipercepat dan biaya pengujian turun.\n(3) Faktanya, sertifikasi produk UMKM pada tahun ini tidak dipercepat.\nKesimpulan yang paling sah dari ketiga premis di atas adalah:',
    options: [
      { label: 'A', text: 'Biaya pengujian produk UMKM pasti tidak turun meskipun laboratorium dibangun.' },
      { label: 'B', text: 'Laboratorium uji mutu dibangun tetapi anggaran riset daerah ditunda.' },
      { label: 'C', text: 'Anggaran riset daerah tetap disetujui sebagian oleh pemerintah.' },
      { label: 'D', text: 'Laboratorium uji mutu tidak dibangun dan anggaran riset daerah tidak disetujui.' },
      { label: 'E', text: 'Sertifikasi produk UMKM lamban karena pelaku usaha tidak mendaftar.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Rangkai implikasi A -> B -> (C dan D). | Langkah 2: Fakta ~C membuat (C dan D) bernilai salah. | Langkah 3: Terapkan Modus Tollens dua kali mundur: ~B lalu ~A (D).',
    explanation:
      'Inti Jawaban: Pilihan D pasti benar berdasarkan penerapan Hukum De Morgan dan Modus Tollens berantai.\n\nLangkah Analisis:\n1. Misalkan A = anggaran riset disetujui, B = laboratorium dibangun, C = sertifikasi dipercepat, D = biaya uji turun.\n2. Rantai premis: A -> B dan B -> (C dan D), sehingga A -> (C dan D).\n3. Karena fakta menyatakan ~C, pernyataan konjungsi (C dan D) bernilai salah. Dengan Modus Tollens diperoleh ~B dan ~A.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena nilai kebenaran D (biaya turun) tidak dapat dipastikan.\n- Opsi E menambahkan sebab baru di luar premis.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-2',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Kuantor Semua + Sebagian Tidak (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Silogisme Kuantor Universal + Parsial Negatif',
    mnemonic: 'Semua D adalah K + Sebagian N bukan K => Sebagian N bukan D',
    type: 'mcq',
    prompt:
      'Diketahui dua pernyataan berikut:\n(1) Semua dokter puskesmas wajib telah menyelesaikan pelatihan kegawatdaruratan terpadu.\n(2) Sebagian tenaga kesehatan di Kecamatan Lembah Hijau belum menyelesaikan pelatihan kegawatdaruratan terpadu.\nKesimpulan yang pasti sah adalah:',
    options: [
      { label: 'A', text: 'Sebagian tenaga kesehatan di Kecamatan Lembah Hijau bukan dokter puskesmas.' },
      { label: 'B', text: 'Semua tenaga kesehatan di Kecamatan Lembah Hijau bukan dokter puskesmas.' },
      { label: 'C', text: 'Sebagian dokter puskesmas belum menyelesaikan pelatihan kegawatdaruratan terpadu.' },
      { label: 'D', text: 'Semua tenaga kesehatan yang sudah ikut pelatihan adalah dokter puskesmas.' },
      { label: 'E', text: 'Tidak ada dokter puskesmas yang bertugas di Kecamatan Lembah Hijau.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Syarat wajib Dokter (D -> K), kontraposisi (~K -> ~D). | Langkah 2: Sebagian nakes di kecamatan adalah ~K, maka mereka otomatis ~D (bukan dokter puskesmas) -> kunci A.',
    explanation:
      'Inti Jawaban: Pilihan A adalah satu-satunya kesimpulan deduktif yang pasti benar dari kombinasi kuantor "Semua" dan "Sebagian bukan".\n\nLangkah Analisis:\n1. Premis (1) menyatakan jika seseorang adalah dokter puskesmas, pasti sudah ikut pelatihan (D -> K).\n2. Kontraposisinya: jika belum ikut pelatihan, pasti bukan dokter puskesmas (~K -> ~D).\n3. Premis (2) memastikan ada sebagian tenaga kesehatan yang belum ikut pelatihan (~K), sehingga sebagian tersebut pasti bukan dokter puskesmas.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan E menggeneralisasi "sebagian" menjadi "semua/tidak ada".\n- Opsi D adalah kekeliruan membalik implikasi (K -> D tidak sah).',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-3',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Hipotetis & Disjungtif (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Gabungan Modus Ponens + Silogisme Disjungtif',
    mnemonic: 'P -> Q -> (K atau L), Fakta P dan ~K => Pasti L',
    type: 'mcq',
    prompt:
      'Cermati premis berikut:\n(1) Jika curah hujan tinggi melanda wilayah hulu, maka jalur transportasi darat ditutup sementara.\n(2) Jika jalur transportasi darat ditutup sementara, maka distribusi obat darurat menggunakan kapal cepat atau helikopter.\n(3) Hari ini curah hujan tinggi melanda wilayah hulu dan kapal cepat tidak dapat beroperasi karena gelombang tinggi.\nKesimpulan yang tepat adalah:',
    options: [
      { label: 'A', text: 'Jalur transportasi darat tetap dibuka terbatas untuk kendaraan medis.' },
      { label: 'B', text: 'Distribusi obat darurat dihentikan sampai gelombang laut mereda.' },
      { label: 'C', text: 'Curah hujan di wilayah hulu tidak memengaruhi pilihan moda distribusi obat.' },
      { label: 'D', text: 'Distribusi obat darurat menggunakan jalur darat dan helikopter secara bersamaan.' },
      { label: 'E', text: 'Distribusi obat darurat menggunakan helikopter.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: H -> T -> (K atau L). | Langkah 2: Fakta H memicu T, lalu memicu (K atau L). | Langkah 3: Karena ~K (kapal cepat tidak beroperasi), satu-satunya opsi tersisa adalah L (helikopter) -> E.',
    explanation:
      'Inti Jawaban: Pilihan E sah secara deduktif melalui dua kali Modus Ponens diikuti Silogisme Disjungtif.\n\nLangkah Analisis:\n1. Fakta hujan deras (H) + premis (1) menyimpulkan jalur darat ditutup (T).\n2. Jalur darat ditutup (T) + premis (2) menyimpulkan distribusi memakai kapal cepat (K) atau helikopter (L).\n3. Karena kapal cepat tidak beroperasi (~K), kaidah silogisme disjungtif mengunci kesimpulan L (helikopter).\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan D bertentangan langsung dengan premis (1) yang menyatakan jalur darat ditutup.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-4',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Ekuivalensi Logika Implikasi (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Ekuivalensi Implikasi ke Disjungsi (P -> Q = ~P v Q)',
    mnemonic: 'Ubah "Jika P maka Q" jadi "TIDAK P atau Q" (Ingkar Depan, Biarkan Belakang)',
    type: 'mcq',
    prompt:
      'Pernyataan: "Jika saldo kas harian tidak cocok dengan bukti setor, maka bendahara melakukan rekonsiliasi ulang sebelum loket ditutup."\nPernyataan yang secara logika EKUIVALEN (bernilai sama) dengan kalimat tersebut adalah:',
    options: [
      { label: 'A', text: 'Saldo kas harian tidak cocok dengan bukti setor atau bendahara tidak melakukan rekonsiliasi ulang.' },
      { label: 'B', text: 'Jika bendahara melakukan rekonsiliasi ulang, maka saldo kas harian pasti tidak cocok.' },
      { label: 'C', text: 'Saldo kas harian cocok dengan bukti setor atau bendahara melakukan rekonsiliasi ulang sebelum loket ditutup.' },
      { label: 'D', text: 'Saldo kas harian cocok dengan bukti setor dan bendahara tidak melakukan rekonsiliasi ulang.' },
      { label: 'E', text: 'Jika saldo kas harian cocok dengan bukti setor, maka bendahara tidak melakukan rekonsiliasi ulang.' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: P = "tidak cocok", Q = "rekonsiliasi ulang". | Langkah 2: Ekuivalensi (P -> Q) adalah (~P atau Q). | Langkah 3: ~P = "cocok", sehingga hasilnya "Saldo kas harian cocok ATAU bendahara melakukan rekonsiliasi ulang" (C).',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena menerapkan hukum ekuivalensi implikasi-disjungsi: (P -> Q) setara dengan (~P v Q).\n\nLangkah Analisis:\n1. Identifikasi P = "saldo kas harian tidak cocok dengan bukti setor", maka ingkarannya (~P) = "saldo kas harian cocok dengan bukti setor".\n2. Identifikasi Q = "bendahara melakukan rekonsiliasi ulang sebelum loket ditutup".\n3. Gabungkan menjadi ~P v Q -> "Saldo kas harian cocok dengan bukti setor atau bendahara melakukan rekonsiliasi ulang sebelum loket ditutup".\n\nAnalisis Opsi & Jebakan:\n- Opsi B adalah konvers (Q -> P) dan opsi E adalah invers (~P -> ~Q); keduanya tidak ekuivalen dengan implikasi asal.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== VERBAL: PENALARAN INDUKTIF 2026 (3 SOAL: 5..7) ========================
  {
    id: 's4-tiu-5',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Pola Rasio Data)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Penalaran Induktif: Pengenalan Pola Korelasi Data Observasi',
    mnemonic: 'Urutkan Variabel X -> Cek Arah Variabel Y -> Tolak Kata Mutlak/Luar Teks',
    type: 'mcq',
    prompt:
      'Observasi dinas kesehatan pada empat puskesmas rawat jalan mencatat data berikut:\n- Puskesmas Melati: rasio 1,2 perawat per 1.000 warga, rata-rata waktu tunggu 42 menit.\n- Puskesmas Kenanga: rasio 2,0 perawat per 1.000 warga, rata-rata waktu tunggu 28 menit.\n- Puskesmas Cempaka: rasio 2,8 perawat per 1.000 warga, rata-rata waktu tunggu 18 menit.\n- Puskesmas Anggrek: rasio 3,5 perawat per 1.000 warga, rata-rata waktu tunggu 11 menit.\nBerdasarkan pola data observasi tersebut, simpulan induktif yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Penambahan perawat hingga rasio 5,0 pasti membuat waktu tunggu pasien menjadi tepat nol menit.' },
      { label: 'B', text: 'Terdapat pola kecenderungan bahwa semakin tinggi rasio perawat per 1.000 warga, semakin singkat rata-rata waktu tunggu pasien.' },
      { label: 'C', text: 'Puskesmas Melati memiliki gedung paling sempit dibandingkan tiga puskesmas lainnya.' },
      { label: 'D', text: 'Jumlah dokter dan ketersediaan obat tidak berpengaruh sama sekali terhadap waktu tunggu layanan.' },
      { label: 'E', text: 'Setiap kenaikan 0,8 rasio perawat selalu menurunkan waktu tunggu tepat 14 menit.' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Urutkan rasio perawat: 1,2 -> 2,0 -> 2,8 -> 3,5 (naik terus). | Langkah 2: Waktu tunggu: 42 -> 28 -> 18 -> 11 menit (turun terus, tetapi selisih tidak tetap: -14, -10, -7). | Langkah 3: Coret klaim absolut (A, D, E) dan asumsi luar data (C) -> kunci B.',
    explanation:
      'Inti Jawaban: Pilihan B merangkum pola hubungan terbalik (korelasi negatif) secara proporsional sesuai kaidah penalaran induktif.\n\nLangkah Analisis:\n1. Keempat titik data sudah berurutan naik pada rasio perawat (1,2 ke 3,5) dan konsisten turun pada waktu tunggu (42 ke 11 menit).\n2. Penurunan antarinterval tidak linier persis (-14, -10, -7 menit), sehingga aturan selisih konstan tidak berlaku.\n\nAnalisis Opsi & Jebakan:\n- Opsi A melakukan ekstrapolasi ekstrem ("tepat nol menit").\n- Opsi C dan D membuat asumsi di luar variabel yang diamati.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-6',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Analisis Tren 5 Tahun)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Penalaran Induktif: Tren Multi-Periode & Konsistensi Arah',
    mnemonic: 'Tren Sah = Baca Arah 5 Tahun Tanpa Asumsi Tunggal atau Proyeksi 0%',
    type: 'mcq',
    prompt:
      'Rekapitulasi pengelolaan retribusi pasar rakyat di sebuah kota selama lima tahun terakhir menunjukkan data berikut:\n- 2021: penggunaan pembayaran QRIS 14%, selisih catatan setoran 8,4%.\n- 2022: penggunaan QRIS 24%, selisih catatan setoran 6,1%.\n- 2023: penggunaan QRIS 37%, selisih catatan setoran 4,3%.\n- 2024: penggunaan QRIS 51%, selisih catatan setoran 2,7%.\n- 2025: penggunaan QRIS 66%, selisih catatan setoran 1,5%.\nSimpulan induktif yang paling didukung oleh tren data tersebut adalah:',
    options: [
      { label: 'A', text: 'Pada tahun 2026 tidak akan ada lagi pedagang yang bertransaksi secara tunai di pasar tersebut.' },
      { label: 'B', text: 'Selisih setoran pada tahun 2021 seluruhnya disebabkan oleh kerusakan mesin cetak karcis.' },
      { label: 'C', text: 'Penggunaan QRIS menurunkan jumlah pengunjung pasar rakyat setiap tahun.' },
      { label: 'D', text: 'Selama 2021-2025, perluasan adopsi pembayaran QRIS berjalan seiring tren penurunan konsisten tingkat selisih catatan setoran retribusi.' },
      { label: 'E', text: 'Seluruh pasar tradisional di Indonesia telah mencapai adopsi QRIS di atas 65% pada tahun 2025.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Cek tren dua kolom 2021-2025: QRIS naik setiap tahun (14% -> 66%), selisih setoran turun setiap tahun (8,4% -> 1,5%). | Langkah 2: Coret opsi yang memperluas cakupan ke "seluruh Indonesia" (E) atau menebak sebab luar data (B, C) -> kunci D.',
    explanation:
      'Inti Jawaban: Pilihan D secara akurat merangkum tren konsisten lima tahun dalam cakupan data kota yang dilaporkan.\n\nLangkah Analisis:\n1. Adopsi QRIS meningkat bertahap setiap tahun (+10%, +13%, +14%, +15%).\n2. Selisih catatan setoran retribusi menurun setiap tahun (-2,3%, -1,8%, -1,6%, -1,2%).\n\nAnalisis Opsi & Jebakan:\n- Opsi A memprediksi ekstrem (100% non-tunai di 2026) tanpa dasar.\n- Opsi E melompat dari data "sebuah kota" menjadi "seluruh pasar di Indonesia".',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-7',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Generalisasi & Penguatan Argumen)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Penalaran Induktif: Generalisasi Terukur dari Uji Coba Kebijakan',
    mnemonic: 'Bandingkan Manfaat vs Biaya di Data Uji -> Hindari Generalisasi Buta',
    type: 'mcq',
    prompt:
      'Tiga mal pelayanan publik di kota metropolitan menguji coba perpanjangan jam layanan akhir pekan selama enam bulan. Hasil evaluasi mencatat bahwa sesi Sabtu pagi (08.00-12.00) menyerap rata-rata 34% total permohonan mingguan dari pekerja swasta, sedangkan sesi Minggu sore hanya menyerap kurang dari 4% permohonan dengan biaya operasional lembur dua kali lipat. Generalisasi induktif yang paling rasional untuk rekomendasi kebijakan di kota berkarakteristik serupa adalah:',
    options: [
      { label: 'A', text: 'Layanan akhir pekan harus ditutup total di seluruh Indonesia karena merugikan anggaran.' },
      { label: 'B', text: 'Jam operasional hari Senin hingga Jumat sebaiknya dipindahkan seluruhnya ke hari Sabtu.' },
      { label: 'C', text: 'Pekerja swasta tidak pernah mengurus dokumen kependudukan pada hari kerja biasa.' },
      { label: 'D', text: 'Sesi Minggu sore wajib diperpanjang hingga malam hari agar pemohon meningkat.' },
      { label: 'E', text: 'Pembukaan layanan terbatas pada Sabtu pagi cenderung jauh lebih efektif dan efisien dibandingkan sesi Minggu sore bagi kota metropolitan berprofil serupa.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Sabtu pagi = serapan tinggi (34%) vs Minggu sore = serapan sangat rendah (<4%) & biaya lembur 2x. | Langkah 2: Pilih rekomendasi terukur yang menghormati batas sampel ("kota berprofil serupa") -> E.',
    explanation:
      'Inti Jawaban: Pilihan E merupakan generalisasi induktif paling kuat karena membandingkan efektivitas kedua sesi dan membatasi cakupan pada kota berkarakteristik serupa.\n\nLangkah Analisis:\n1. Sesi Sabtu pagi menjawab kebutuhan pekerja swasta dengan kontribusi besar (34%).\n2. Sesi Minggu sore tidak efisien secara rasio biaya-manfaat (<4% permohonan dengan biaya lembur 2x).\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan B bersifat ekstrem dan mengabaikan keberhasilan sesi Sabtu pagi.\n- Opsi C memakai kata absolut "tidak pernah" yang tidak dibuktikan teks.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== VERBAL: PENALARAN ANALITIS (4 SOAL: 8..11) ========================
  {
    id: 's4-tiu-8',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (Urutan Ranking 6 Pelamar · FR 2024)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Urutan Peringkat + Blok Berurutan & Batas Posisi',
    mnemonic: 'Rangkai Rantai Terpanjang (I>F>H>G) -> Cari Ruang Muat Blok [J,K]',
    type: 'mcq',
    prompt:
      'Enam pelamar (F, G, H, I, J, dan K) memperoleh skor tryout SKD yang seluruhnya berbeda (peringkat 1 tertinggi hingga peringkat 6 terendah) dengan ketentuan:\n(1) Skor F lebih tinggi daripada G dan H, tetapi lebih rendah daripada I.\n(2) Peringkat J tepat satu tingkat di atas K.\n(3) I bukan peraih peringkat ke-1.\n(4) Skor H lebih tinggi daripada G.\nSiapakah yang menempati peringkat ke-2 dan ke-4 secara berurutan?',
    options: [
      { label: 'A', text: 'K dan F.' },
      { label: 'B', text: 'I dan H.' },
      { label: 'C', text: 'K dan I.' },
      { label: 'D', text: 'F dan H.' },
      { label: 'E', text: 'J dan F.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Dari syarat (1) dan (4) terbentuk rantai 4 orang: I > F > H > G. | Langkah 2: Karena I bukan peringkat 1, harus ada orang di atas I, sedangkan blok [J,K] tidak boleh terpisah -> [J,K] wajib menempati peringkat 1 dan 2! | Langkah 3: Urutan pasti: 1:J, 2:K, 3:I, 4:F, 5:H, 6:G -> peringkat 2 dan 4 = K dan F (A).',
    explanation:
      'Inti Jawaban: Pilihan A (K dan F) adalah satu-satunya jawaban pasti karena keenam peringkat terkunci secara unik.\n\nLangkah Analisis:\n1. Syarat (1) dan (4) membentuk urutan relatif empat pelamar: I > F > H > G.\n2. Tersisa dua pelamar yang terikat berurutan, yaitu blok [J, K].\n3. Karena I bukan peringkat ke-1 (syarat 3), posisi di atas I minimal 1 slot. Namun blok [J, K] tidak dapat dipecah, sehingga keduanya wajib berada di atas I pada peringkat 1 dan 2.\n4. Susunan akhir: (1) J, (2) K, (3) I, (4) F, (5) H, (6) G.\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru menempatkan I di peringkat 2 (menyisakan 1 slot di atas I yang mustahil diisi blok 2 orang [J, K]).',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-9',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (6 Slot Parkir Berjajar · FR 2024)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Penempatan Linier 6 Slot: Jarak Tetap, Blok Berurutan & Larangan Sebelahan',
    mnemonic: 'Pasang Jangkar Mutlak -> Uji 2 Ujung -> Kunci Blok 2 Slot Berurutan',
    type: 'mcq',
    prompt:
      'Enam kendaraan dinas (Ambulans, Bus, Minibus, Pikap, Sedan, dan Truk) diparkir sejajar pada slot bernomor 1 hingga 6 dari barat ke timur dengan aturan:\n(1) Bus diparkir tepat di slot nomor 2.\n(2) Ambulans dan Truk dipisahkan oleh tepat dua slot di antara keduanya.\n(3) Sedan diparkir tepat di sebelah timur Pikap.\n(4) Truk diparkir di salah satu ujung (slot 1 atau slot 6), dan Ambulans tidak boleh bersebelahan dengan Bus.\nKendaraan dinas yang menempati slot nomor 3 dan slot nomor 5 secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Ambulans dan Pikap.' },
      { label: 'B', text: 'Minibus dan Sedan.' },
      { label: 'C', text: 'Minibus dan Pikap.' },
      { label: 'D', text: 'Pikap dan Sedan.' },
      { label: 'E', text: 'Ambulans dan Sedan.' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Bus=2. Uji Truk=6 -> dipisah 2 slot maka Ambulans=3 (gagal, dekat Bus=2!). | Langkah 2: Wajib Truk=1 -> dipisah 2 slot (slot 2 & 3) maka Ambulans=4! | Langkah 3: Sisa {3,5,6}; blok berurutan [Pikap, Sedan] hanya muat di (5,6) -> Minibus=3. Jadi slot 3 & 5 = Minibus dan Pikap (Opsi C).',
    explanation:
      'Inti Jawaban: Pilihan C (Minibus dan Pikap) adalah satu-satunya susunan yang memenuhi seluruh empat ketentuan slot parkir.\n\nLangkah Analisis:\n1. Kunci slot 2 = Bus (syarat 1). Karena Truk wajib di ujung (1 atau 6), uji kedua kemungkinan dengan jarak tepat 2 slot dari Ambulans.\n2. Jika Truk = 6, maka Ambulans harus di slot 3 (dipisahkan slot 4 dan 5), tetapi ini melanggar syarat (4) karena bersebelahan dengan Bus di slot 2.\n3. Maka wajib Truk = 1 dan Ambulans = 4 (dipisahkan slot 2 dan 3).\n4. Slot tersisa adalah {3, 5, 6}. Blok berurutan [Pikap, Sedan] dari barat ke timur hanya muat di slot 5 dan 6, sehingga slot 3 pasti ditempati Minibus.\n5. Urutan lengkap (1-6): Truk, Bus, Minibus, Ambulans, Pikap, Sedan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru menempatkan Ambulans di slot 3 (melanggar larangan bersebelahan dengan Bus).',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-10',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (Jadwal 5 Hari Bersyarat · FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Penjadwalan 5 Slot dengan Jangkar Tengah & Blok Berurutan',
    mnemonic: 'Pasang Jangkar Mutlak (Rabu=Pajak) -> Blok 2 Hari Hanya Muat di (1,2) atau (4,5)',
    type: 'mcq',
    prompt:
      'Lima sesi bimbingan teknis (Arsip, Aset, Hukum, Pajak, dan Siber) dijadwalkan satu sesi per hari dari Senin hingga Jumat dengan ketentuan:\n(1) Siber dilaksanakan tepat satu hari sebelum Hukum.\n(2) Pajak wajib dilaksanakan pada hari Rabu.\n(3) Aset dilaksanakan lebih akhir daripada Arsip.\n(4) Hukum tidak boleh dilaksanakan pada hari Selasa.\nSesi bimbingan teknis yang berlangsung pada hari Selasa dan Kamis secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Arsip dan Siber.' },
      { label: 'B', text: 'Hukum dan Aset.' },
      { label: 'C', text: 'Aset dan Hukum.' },
      { label: 'D', text: 'Aset dan Siber.' },
      { label: 'E', text: 'Siber dan Aset.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Rabu(3) = Pajak -> blok berurutan [Siber, Hukum] hanya bisa di (Sen,Sel) atau (Kam,Jum). | Langkah 2: Karena Hukum != Selasa, wajib Kamis=Siber dan Jumat=Hukum. | Langkah 3: Sisa (Sen,Sel) untuk Arsip < Aset -> Senin=Arsip, Selasa=Aset -> Selasa & Kamis = Aset dan Siber (D).',
    explanation:
      'Inti Jawaban: Pilihan D (Aset dan Siber) adalah satu-satunya pasangan yang memenuhi seluruh ketentuan jadwal.\n\nLangkah Analisis:\n1. Kunci hari Rabu = Pajak (syarat 2). Ruang tersisa terbelah menjadi dua pasang hari: (Senin-Selasa) dan (Kamis-Jumat).\n2. Blok [Siber, Hukum] tidak boleh menempati Senin-Selasa karena Hukum dilarang pada hari Selasa (syarat 4). Maka wajib Kamis = Siber dan Jumat = Hukum.\n3. Sisa Senin-Selasa diisi Arsip dan Aset dengan syarat Arsip lebih awal dari Aset -> Senin = Arsip, Selasa = Aset.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru menukar urutan Arsip dan Aset.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-11',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (Seleksi 4 Delegasi Bersyarat · FR 2024)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Kombinasi Seleksi Tim Berkuota + Implikasi Rantai',
    mnemonic: 'Pilih 4 dari 6 = Cuma Boleh Buang 2 Orang -> Cek Blok Berpasangan Dulu!',
    type: 'mcq',
    prompt:
      'Dari enam pegawai (A, B, C, D, E, dan F), akan dipilih tepat 4 orang sebagai delegasi forum nasional dengan aturan:\n(1) A dan B tidak boleh dipilih bersamaan.\n(2) E dan F harus selalu dipilih bersamaan atau keduanya tidak dipilih.\n(3) Jika F dipilih, maka C wajib dipilih.\n(4) Jika C dipilih, maka A tidak boleh dipilih.\n(5) D wajib masuk dalam tim delegasi.\nSusunan empat delegasi yang pasti terbentuk adalah:',
    options: [
      { label: 'A', text: 'A, C, E, dan F.' },
      { label: 'B', text: 'B, D, E, dan F.' },
      { label: 'C', text: 'A, D, E, dan F.' },
      { label: 'D', text: 'B, C, D, dan E.' },
      { label: 'E', text: 'C, D, E, dan F.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Butuh 4 orang (hanya 2 gugur). Karena A dan B tak boleh bersama, minimal 1 dari {A,B} gugur -> maka {E,F} TIDAK MUNGKIN gugur berdua (total gugur jadi >=3). | Langkah 2: Jadi E dan F wajib masuk; karena F masuk -> C wajib masuk (syarat 3), dan D wajib masuk (syarat 5). | Langkah 3: Kuota 4 penuh tepat pada {C, D, E, F} (E).',
    explanation:
      'Inti Jawaban: Pilihan E (C, D, E, dan F) adalah satu-satunya kombinasi 4 orang yang memenuhi seluruh lima syarat.\n\nLangkah Analisis:\n1. Memilih 4 dari 6 orang berarti hanya 2 orang yang gugur.\n2. Syarat (1) memaksa minimal satu orang dari {A, B} gugur. Jika {E, F} ikut gugur berdua (syarat 2), minimal 3 orang gugur sehingga mustahil membentuk tim 4 orang. Jadi E dan F pasti terpilih.\n3. Karena F terpilih, syarat (3) mewajibkan C terpilih; syarat (4) menggugurkan A; syarat (5) mewajibkan D terpilih.\n4. Empat kursi delegasi langsung terisi penuh oleh C, D, E, dan F.\n\nAnalisis Opsi & Jebakan:\n- Opsi B melanggar syarat (3) karena F masuk tanpa C; opsi D melanggar syarat (2) karena E masuk tanpa F.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== NUMERIK: BERHITUNG CEPAT (3 SOAL: 12..14) ========================
  {
    id: 's4-tiu-12',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Berhitung Cepat Pecahan & Persen (FR 2024)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Operasi Cepat Pecahan Istimewa + Persen + Desimal',
    mnemonic: 'Ubah ke Desimal Bersih: 64%/8 = 0,08 | 3/4 x 0,4 = 0,30',
    type: 'mcq',
    prompt: 'Hasil dari (5/8) x 64% + (3/4) x 0,4 adalah:',
    options: [
      { label: 'A', text: '0,65' },
      { label: 'B', text: '0,70' },
      { label: 'C', text: '0,75' },
      { label: 'D', text: '0,80' },
      { label: 'E', text: '0,85' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: (5/8) x 0,64 = 5 x 0,08 = 0,40. | Langkah 2: (3/4) x 0,4 = 3 x 0,10 = 0,30. | Langkah 3: 0,40 + 0,30 = 0,70 (B).',
    explanation:
      'Inti Jawaban: Pilihan B (0,70) diperoleh dengan mencoret penyebut sebelum mengalikan.\n\nLangkah Analisis:\n1. Ubah 64% menjadi 0,64 lalu bagi 8 -> 0,64 / 8 = 0,08, kemudian 5 x 0,08 = 0,40.\n2. Bagi 0,4 dengan 4 -> 0,4 / 4 = 0,10, kemudian 3 x 0,10 = 0,30.\n3. Jumlahkan kedua suku: 0,40 + 0,30 = 0,70.\n\nAnalisis Opsi & Jebakan:\n- Opsi C (0,75) biasanya muncul jika keliru menghitung (3/4) x 0,4 menjadi 0,35.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-13',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Berhitung Cepat Identitas Aljabar (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Identitas Aljabar (a+b)^2 - (a-b)^2 = 4ab',
    mnemonic: 'Selisih Kuadrat Jumlah & Kurang = 4 x Depan x Belakang (4ab)',
    type: 'mcq',
    prompt: 'Nilai dari ((125 + 45)^2 - (125 - 45)^2) / (25 x 18) adalah:',
    options: [
      { label: 'A', text: '25' },
      { label: 'B', text: '36' },
      { label: 'C', text: '45' },
      { label: 'D', text: '50' },
      { label: 'E', text: '60' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Pakai identitas (a+b)^2 - (a-b)^2 = 4ab -> pembilang = 4 x 125 x 45. | Langkah 2: Coret 125/25 = 5, lalu (4 x 5 x 45) / 18 = 900 / 18 = 50 (D).',
    explanation:
      'Inti Jawaban: Pilihan D (50) dapat dihitung kurang dari 15 detik tanpa menguadratkan 170^2 dan 80^2 secara manual.\n\nLangkah Analisis:\n1. Gunakan identitas aljabar (a + b)^2 - (a - b)^2 = 4ab dengan a = 125 dan b = 45.\n2. Persamaan menjadi (4 x 125 x 45) / (25 x 18).\n3. Sederhanakan: 125 / 25 = 5 dan 45 / 9 = 5, 18 / 9 = 2 -> (4 x 5 x 5) / 2 = 100 / 2 = 50.\n\nAnalisis Opsi & Jebakan:\n- Opsi A (25) muncul jika lupa faktor 4 dan hanya menulis 2ab.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-14',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Berhitung Cepat Akar Desimal & Pangkat (FR 2024)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Akar Desimal 4 Angka Belakang Koma (Bagi 2 Digit Koma)',
    mnemonic: 'Akar 4 Desimal = 2 Desimal (akar 0,0225 = 0,15)',
    type: 'mcq',
    prompt: 'Hasil dari akar(0,0225) x 40 + (2/5) x 35 - 2^3 adalah:',
    options: [
      { label: 'A', text: '12' },
      { label: 'B', text: '14' },
      { label: 'C', text: '16' },
      { label: 'D', text: '18' },
      { label: 'E', text: '20' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: akar(225) = 15, 4 angka di belakang koma jadi 2 angka -> 0,15 x 40 = 6. | Langkah 2: (2/5) x 35 = 14 dan 2^3 = 8. | Langkah 3: 6 + 14 - 8 = 12 (A).',
    explanation:
      'Inti Jawaban: Pilihan A (12) didapat dengan memecah ketiga suku secara terpisah mengikuti prioritas operasi hitung.\n\nLangkah Analisis:\n1. akar(0,0225) = akar(225/10000) = 15/100 = 0,15, lalu 0,15 x 40 = 6.\n2. (2/5) x 35 = 2 x 7 = 14.\n3. 2^3 = 8, sehingga hasil akhir = 6 + 14 - 8 = 12.\n\nAnalisis Opsi & Jebakan:\n- Opsi B (14) sering muncul jika keliru menghitung 2^3 menjadi 6 (2 x 3).',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== NUMERIK: DERET ANGKA FR 2024 (4 SOAL: 15..18) ========================
  {
    id: 's4-tiu-15',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Deret Angka Bertingkat Orde-2 (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Deret Aritmetika Bertingkat (+4, +7, +10, +13, +16, +19)',
    mnemonic: 'Selisih Tingkat 1 Belum Sama -> Cek Selisih Tingkat 2 (+3 Tetap)',
    type: 'mcq',
    prompt: 'Tentukan dua bilangan berikutnya pada deret berikut:\n6, 10, 17, 27, 40, ..., ...',
    options: [
      { label: 'A', text: '53 dan 69' },
      { label: 'B', text: '55 dan 73' },
      { label: 'C', text: '56 dan 75' },
      { label: 'D', text: '57 dan 76' },
      { label: 'E', text: '58 dan 79' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Hitung beda tingkat 1: +4, +7, +10, +13 (selalu bertambah +3). | Langkah 2: Beda berikutnya +16 dan +19. | Langkah 3: 40 + 16 = 56 dan 56 + 19 = 75 (C).',
    explanation:
      'Inti Jawaban: Pilihan C (56 dan 75) mengikuti pola deret aritmetika bertingkat dengan beda tingkat kedua konstan +3.\n\nLangkah Analisis:\n1. Selisih antarsuku: 10-6 = 4, 17-10 = 7, 27-17 = 10, 40-27 = 13.\n2. Pola selisih bertambah +3 setiap langkah -> selisih ke-5 adalah 13+3 = 16, selisih ke-6 adalah 16+3 = 19.\n3. Suku berikutnya: 40 + 16 = 56 dan 56 + 19 = 75.\n\nAnalisis Opsi & Jebakan:\n- Opsi A (53) salah karena tetap memakai selisih +13 tanpa menambah +3.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-16',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Deret Dua Larik Bilangan Kuadrat (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Deret 2 Larik Kuadrat Berlawanan Arah (Naik & Turun)',
    mnemonic: 'Angka Naik-Turun Tajam = Pisah Larik Ganjil (2^2..6^2) vs Genap (9^2..6^2)',
    type: 'mcq',
    prompt: 'Tentukan dua bilangan berikutnya pada deret berikut:\n4, 81, 9, 64, 16, 49, 25, ..., ...',
    options: [
      { label: 'A', text: '36 dan 49' },
      { label: 'B', text: '32 dan 36' },
      { label: 'C', text: '25 dan 36' },
      { label: 'D', text: '42 dan 36' },
      { label: 'E', text: '36 dan 36' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Larik posisi genap (ke-2,4,6,8): 9^2(81), 8^2(64), 7^2(49) -> suku ke-8 = 6^2 = 36. | Langkah 2: Larik posisi ganjil (ke-1,3,5,7,9): 2^2(4), 3^2(9), 4^2(16), 5^2(25) -> suku ke-9 = 6^2 = 36. | Langkah 3: Hasil = 36 dan 36 (E).',
    explanation:
      'Inti Jawaban: Pilihan E (36 dan 36) merupakan titik temu dua larik bilangan kuadrat yang bergerak berlawanan arah.\n\nLangkah Analisis:\n1. Larik ganjil (suku 1, 3, 5, 7, 9): 2^2=4, 3^2=9, 4^2=16, 5^2=25, sehingga suku ke-9 = 6^2 = 36.\n2. Larik genap (suku 2, 4, 6, 8): 9^2=81, 8^2=64, 7^2=49, sehingga suku ke-8 = 6^2 = 36.\n3. Dua suku yang diminta adalah suku ke-8 (36) dan suku ke-9 (36).\n\nAnalisis Opsi & Jebakan:\n- Banyak peserta ragu memilih angka kembar 36 dan 36 padahal kedua larik bertemu tepat di 6^2.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-17',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Deret Fibonacci Modifikasi (FR 2024)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Fibonacci Plus Konstanta (Un = U(n-1) + U(n-2) + 1)',
    mnemonic: 'Cek Jumlah 2 Suku Sebelumnya -> Kurang 1 Terus? Itu Fibonacci +1!',
    type: 'mcq',
    prompt: 'Bilangan yang tepat untuk melanjutkan deret 3, 4, 8, 13, 22, 36, ... adalah:',
    options: [
      { label: 'A', text: '58' },
      { label: 'B', text: '59' },
      { label: 'C', text: '60' },
      { label: 'D', text: '61' },
      { label: 'E', text: '63' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Uji 2 suku sebelumnya: 3+4 = 7 (+1 = 8), 4+8 = 12 (+1 = 13), 8+13 = 21 (+1 = 22), 13+22 = 35 (+1 = 36). | Langkah 2: Suku berikutnya = 22 + 36 + 1 = 59 (B).',
    explanation:
      'Inti Jawaban: Pilihan B (59) mengikuti pola Fibonacci modifikasi dengan tambahan konstanta +1 di setiap suku.\n\nLangkah Analisis:\n1. U3 = 3 + 4 + 1 = 8; U4 = 4 + 8 + 1 = 13; U5 = 8 + 13 + 1 = 22; U6 = 13 + 22 + 1 = 36.\n2. Maka U7 = U5 + U6 + 1 = 22 + 36 + 1 = 59.\n\nAnalisis Opsi & Jebakan:\n- Opsi A (58) adalah jebakan Fibonacci murni yang melupakan tambahan konstanta +1.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-18',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Deret Angka Hilang di Tengah (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Deret Selisih Geometri (x2) dengan Verifikasi Kanan',
    mnemonic: 'Suku Hilang di Tengah Wajib Diverifikasi ke Suku Sebelah Kanannya!',
    type: 'mcq',
    prompt: 'Bilangan yang tepat untuk mengisi titik-titik di tengah deret berikut:\n7, 11, 19, ..., 67, 131 adalah:',
    options: [
      { label: 'A', text: '27' },
      { label: 'B', text: '31' },
      { label: 'C', text: '33' },
      { label: 'D', text: '35' },
      { label: 'E', text: '39' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Cek beda kiri: +4 (7->11), +8 (11->19), dan beda kanan: +64 (67->131). | Langkah 2: Beda selalu dikali 2 -> +4, +8, +16, +32, +64. | Langkah 3: 19 + 16 = 35, cocok dengan 35 + 32 = 67 (D).',
    explanation:
      'Inti Jawaban: Pilihan D (35) memenuhi pola beda geometri (x2) baik dari sisi kiri maupun sisi kanan deret.\n\nLangkah Analisis:\n1. Selisih kiri: 11 - 7 = 4 dan 19 - 11 = 8 (pola kali 2).\n2. Selisih kanan: 131 - 67 = 64.\n3. Mengisi celah dengan beda +16 dan +32 memberi 19 + 16 = 35, lalu terverifikasi 35 + 32 = 67 dan 67 + 64 = 131.\n\nAnalisis Opsi & Jebakan:\n- Opsi B (31) memakai beda +12 (aritmetika +4), namun gagal di kanan karena 31 + 16 = 47 != 67.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== NUMERIK: PERBANDINGAN KUANTITATIF 2026 (4 SOAL: 19..22) ========================
  {
    id: 's4-tiu-19',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif X vs Y (FR 2024)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Perbandingan Kuantitatif Pecahan Istimewa vs Persentase',
    mnemonic: 'Sederhanakan Cepat: 7/8 x 48 = 42 | 35% x 110 = 38,5',
    type: 'mcq',
    prompt: 'Diketahui X = (7/8) dari 48 dan Y = 35% dari 110. Hubungan kuantitatif yang benar antara X dan Y adalah:',
    options: [
      { label: 'A', text: 'X > Y' },
      { label: 'B', text: 'X < Y' },
      { label: 'C', text: 'X = Y' },
      { label: 'D', text: 'X = 2Y' },
      { label: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: X = (7/8) x 48 = 7 x 6 = 42. | Langkah 2: Y = 35% x 100 + 35% x 10 = 35 + 3,5 = 38,5. | Langkah 3: 42 > 38,5 -> X > Y (A).',
    explanation:
      'Inti Jawaban: Pilihan A (X > Y) benar karena nilai X = 42 lebih besar daripada Y = 38,5.\n\nLangkah Analisis:\n1. Hitung X: (7/8) x 48 = 7 x (48/8) = 7 x 6 = 42.\n2. Hitung Y: 35% x 110 = (35/100) x 110 = 385/10 = 38,5.\n3. Bandingkan: 42 > 38,5 sehingga X > Y.\n\nAnalisis Opsi & Jebakan:\n- Memecah 110 menjadi (100 + 10) mempercepat perkalian persen tanpa salah geser koma.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-20',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif Interval Pecahan (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jebakan Bilangan Pecahan 0 < a < 1 (Makin Dipangkatkan Makin Kecil)',
    mnemonic: 'Untuk 0 < a < 1: Pangkat Makin Besar -> Nilai Makin KECIL (a^3 < a^2 < a)',
    type: 'mcq',
    prompt:
      'Untuk sembarang nilai pecahan real x pada rentang 0 < x < 1, bandingkan besaran P = x^3 + 2 terhadap Q = x + 2. Pernyataan ketidaksamaan yang selalu berlaku adalah:',
    options: [
      { label: 'A', text: 'P > Q' },
      { label: 'B', text: 'P = Q' },
      { label: 'C', text: 'P < Q' },
      { label: 'D', text: 'P = Q + 1' },
      { label: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Coret konstanta +2 di kedua ruas -> tinggal bandingkan x^3 vs x. | Langkah 2: Uji sampel x = 1/2 (memenuhi 0 < x < 1): x^3 = 1/8 < 1/2 = x -> pasti P < Q (Opsi C).',
    explanation:
      'Inti Jawaban: Pilihan C (P < Q) berlaku mutlak untuk seluruh bilangan pecahan positif di antara 0 dan 1.\n\nLangkah Analisis:\n1. Kurangi kedua kuantitas dengan 2 sehingga perbandingan cukup melihat x^3 terhadap x.\n2. Selisih Q - P = x - x^3 = x(1 - x^2) = x(1 - x)(1 + x).\n3. Karena 0 < x < 1, ketiga faktor x, (1 - x), dan (1 + x) semuanya positif, maka Q - P > 0 yang berarti P < Q.\n\nAnalisis Opsi & Jebakan:\n- Jebakan paling sering: peserta menguji dengan bilangan bulat x = 2 (di luar syarat 0 < x < 1) lalu terkecoh memilih Opsi A.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-21',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif 3 Data Tabel (Update 2026)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Perbandingan Efisiensi 3 Data (Biaya per Unit)',
    mnemonic: 'Jangan Bandingkan Total Rupiah Saja -> Bagi dengan Jumlah Unit!',
    type: 'mcq',
    prompt:
      'Tiga paket pengadaan perangkat pemindai arsip dibandingkan dalam tabel evaluasi:\n- Paket A: Total biaya Rp180 juta untuk 15 unit.\n- Paket B: Total biaya Rp264 juta untuk 24 unit.\n- Paket C: Total biaya Rp195 juta untuk 15 unit.\nBerdasarkan perbandingan biaya per unit dari ketiga data tersebut, pernyataan yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Paket A merupakan paket dengan biaya per unit paling murah.' },
      { label: 'B', text: 'Paket B lebih mahal per unit dibandingkan Paket A karena total biayanya terbesar.' },
      { label: 'C', text: 'Biaya per unit Paket A dan Paket C bernilai sama persis.' },
      { label: 'D', text: 'Paket C lebih hemat Rp1 juta per unit dibandingkan Paket B.' },
      { label: 'E', text: 'Paket B paling efisien per unit (Rp11 juta/unit), lebih hemat Rp2 juta/unit dibandingkan Paket C.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Hitung biaya/unit: A = 180/15 = 12 jt; B = 264/24 = 11 jt; C = 195/15 = 13 jt. | Langkah 2: Termurah = B (11 jt), termahal = C (13 jt), selisih = 2 jt/unit (E).',
    explanation:
      'Inti Jawaban: Pilihan E benar karena Paket B memiliki biaya satuan terendah sebesar Rp11 juta/unit.\n\nLangkah Analisis:\n1. Paket A: Rp180 juta / 15 unit = Rp12 juta/unit.\n2. Paket B: Rp264 juta / 24 unit = Rp11 juta/unit.\n3. Paket C: Rp195 juta / 15 unit = Rp13 juta/unit.\n4. Selisih Paket C dan Paket B = Rp13 juta - Rp11 juta = Rp2 juta/unit.\n\nAnalisis Opsi & Jebakan:\n- Opsi B menjebak peserta yang hanya melihat total belanja Rp264 juta tanpa membagi jumlah unit.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-22',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif Kecukupan Data (Update 2026)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Kecukupan Data 2 Pernyataan (2 Variabel Butuh 2 Persamaan)',
    mnemonic: '2 Variabel (p dan l) = Butuh 2 Persamaan Independen -> Uji Sendiri-Sendiri Lalu Gabung',
    type: 'mcq',
    prompt:
      'Berapakah luas ruang arsip berbentuk persegi panjang?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Keliling ruang arsip adalah 36 meter.\n(2) Selisih panjang dan lebar ruang arsip adalah 4 meter.',
    options: [
      { label: 'A', text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.' },
      { label: 'B', text: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.' },
      { label: 'C', text: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.' },
      { label: 'D', text: 'Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup.' },
      { label: 'E', text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: (1) saja memberi p + l = 18 (banyak kemungkinan luas -> belum cukup). | Langkah 2: (2) saja memberi p - l = 4 (banyak kemungkinan -> belum cukup). | Langkah 3: Gabung (1)+(2) -> p = 11, l = 7, Luas = 77 m^2 (unik) -> kunci B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena dibutuhkan kedua persamaan secara bersamaan untuk menentukan panjang dan lebar secara unik.\n\nLangkah Analisis:\n1. Pernyataan (1): 2(p + l) = 36 -> p + l = 18. Luas bisa 10x8=80 atau 11x7=77 (tidak unik -> tidak cukup).\n2. Pernyataan (2): p - l = 4. Ukuran bisa 6x2=12 atau 10x6=60 (tidak unik -> tidak cukup).\n3. Gabungan (1) & (2): eliminasi (p + l = 18) dan (p - l = 4) menghasilkan 2p = 22 -> p = 11 m dan l = 7 m, sehingga Luas = 77 m^2 (pasti unik).\n\nAnalisis Opsi & Jebakan:\n- Pada soal kecukupan data 2026, kita tidak selalu harus menghitung sampai akhir, cukup pastikan sistem persamaan memiliki solusi tunggal positif.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== NUMERIK: SOAL CERITA FR 2024 (4 SOAL: 23..26) ========================
  {
    id: 's4-tiu-23',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Proyek Terhenti (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Perbandingan Berbalik Nilai: Proyek Berhenti & Tambahan Pekerja',
    mnemonic: 'Tambahan Pekerja = (Pekerja Awal x Hari Libur) / Sisa Hari Aktual',
    type: 'mcq',
    prompt:
      'Pembangunan gedung pelayanan terpadu ditargetkan selesai dalam 45 hari oleh 20 pekerja. Setelah proyek berjalan selama 15 hari, pekerjaan terhenti selama 6 hari akibat kendala pasokan material. Agar proyek tetap selesai tepat pada jadwal semula, berapa orang TAMBAHAN pekerja yang diperlukan?',
    options: [
      { label: 'A', text: '2 orang' },
      { label: 'B', text: '3 orang' },
      { label: 'C', text: '4 orang' },
      { label: 'D', text: '5 orang' },
      { label: 'E', text: '25 orang' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Sisa hari rencana = 45 - 15 = 30 hari; sisa hari aktual setelah libur 6 hari = 30 - 6 = 24 hari. | Langkah 2: Tambahan = (20 x 6) / 24 = 120 / 24 = 5 orang (D).',
    explanation:
      'Inti Jawaban: Pilihan D (5 orang) adalah jumlah tambahan pekerja agar beban kerja tersisa selesai dalam 24 hari.\n\nLangkah Analisis:\n1. Beban kerja tersisa setelah 15 hari = 20 pekerja x (45 - 15) hari = 20 x 30 = 600 orang-hari.\n2. Sisa waktu efektif setelah libur 6 hari = 30 - 6 = 24 hari.\n3. Total pekerja dibutuhkan = 600 / 24 = 25 orang, sehingga tambahan pekerja = 25 - 20 = 5 orang.\n\nAnalisis Opsi & Jebakan:\n- Opsi E (25 orang) adalah jebakan klasik FR 2024: total pekerja, bukan TAMBAHAN pekerja.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-24',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Persediaan Pakan Berubah di Tengah Jalan (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Perbandingan Berbalik Nilai: Perubahan Jumlah Konsumen Setelah t Hari',
    mnemonic: 'Kurangi Hari Terpakai Dulu -> Sisa Hari Baru = (Awal x Sisa Hari) / Total Baru',
    type: 'mcq',
    prompt:
      'Sebuah balai pembibitan memiliki persediaan pakan yang cukup untuk 30 ekor sapi selama 24 hari. Setelah pakan dikonsumsi selama 8 hari, balai tersebut mendatangkan tambahan 10 ekor sapi baru. Berapa hari lagi sisa persediaan pakan tersebut akan habis?',
    options: [
      { label: 'A', text: '12 hari' },
      { label: 'B', text: '14 hari' },
      { label: 'C', text: '16 hari' },
      { label: 'D', text: '18 hari' },
      { label: 'E', text: '20 hari' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Sisa pakan setelah 8 hari cukup untuk 30 sapi selama (24 - 8) = 16 hari. | Langkah 2: Jumlah sapi baru = 30 + 10 = 40 ekor. | Langkah 3: Hari habis = (30 x 16) / 40 = 480 / 40 = 12 hari (A).',
    explanation:
      'Inti Jawaban: Pilihan A (12 hari) dihitung dengan membandingkan sisa porsi pakan terhadap jumlah sapi yang baru.\n\nLangkah Analisis:\n1. Setelah 8 hari, sisa jatah pakan masih cukup untuk 30 ekor sapi selama 24 - 8 = 16 hari (setara 30 x 16 = 480 porsi-hari).\n2. Dengan masuknya 10 ekor sapi baru, total sapi menjadi 30 + 10 = 40 ekor.\n3. Sisa pakan akan habis dalam 480 / 40 = 12 hari.\n\nAnalisis Opsi & Jebakan:\n- Opsi D (18 hari) muncul jika peserta lupa mengurangi 8 hari yang sudah berjalan dan langsung menghitung (30 x 24) / 40.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-25',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Berpapasan Beda Waktu Berangkat (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jarak-Kecepatan Berpapasan Beda Jam Keberangkatan',
    mnemonic: 'Samakan Jam Berangkat Dulu -> t_papasan = Sisa Jarak / (V1 + V2)',
    type: 'mcq',
    prompt:
      'Dua stasiun logistik di Pelabuhan Barat dan Gudang Timur terpisah ruas jalan tol sepanjang 330 km. Truk ekspedisi pertama melaju dari Pelabuhan Barat pukul 07.00 WIB dengan laju konstan 60 km/jam. Tiga puluh menit berselang, minibus pengawas meluncur dari arah berlawanan (Gudang Timur) melintasi ruas tol yang sama berkecepatan 90 km/jam. Pada pukul berapa kedua kendaraan itu saling bersimpangan?',
    options: [
      { label: 'A', text: '09.00 WIB' },
      { label: 'B', text: '09.12 WIB' },
      { label: 'C', text: '09.30 WIB' },
      { label: 'D', text: '09.45 WIB' },
      { label: 'E', text: '10.00 WIB' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Dalam 0,5 jam (07.00-07.30), truk sudah menempuh 0,5 x 60 = 30 km -> sisa jarak = 330 - 30 = 300 km. | Langkah 2: t = 300 / (60 + 90) = 300 / 150 = 2 jam sejak pukul 07.30. | Langkah 3: 07.30 + 2 jam = 09.30 WIB (Opsi C).',
    explanation:
      'Inti Jawaban: Pilihan C (09.30 WIB) diperoleh dengan menyamakan titik waktu keberangkatan pada pukul 07.30 WIB.\n\nLangkah Analisis:\n1. Truk berangkat 30 menit (0,5 jam) lebih dulu sehingga pada pukul 07.30 jarak yang sudah ditempuh = 0,5 x 60 = 30 km.\n2. Sisa jarak pisah pada pukul 07.30 = 330 - 30 = 300 km.\n3. Waktu bersimpangan setelah 07.30 = Sisa Jarak / (V1 + V2) = 300 / (60 + 90) = 2 jam -> 07.30 + 02.00 = 09.30 WIB.\n\nAnalisis Opsi & Jebakan:\n- Opsi B (09.12) muncul jika peserta lupa memotong jarak awal 30 km (330/150 = 2,2 jam dari 07.00).',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-26',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Diskon Bertingkat + Pajak PPN (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Aritmetika Sosial Berantai (Diskon 20% + 10% lalu PPN 10%)',
    mnemonic: 'Kalikan Faktor Berantai: x 0,8 x 0,9 x 1,1 (Jangan Langsung -20%-10%+10%)',
    type: 'mcq',
    prompt:
      'Sebuah laptop operasional berharga awal Rp10.000.000 memperoleh diskon promosi sebesar 20%, lalu mendapat tambahan diskon 10% dari harga setelah diskon pertama. Jika transaksi tersebut kemudian dikenai PPN sebesar 10% dari harga bersih setelah diskon, berapa total biaya yang harus dibayarkan?',
    options: [
      { label: 'A', text: 'Rp7.000.000' },
      { label: 'B', text: 'Rp7.200.000' },
      { label: 'C', text: 'Rp7.700.000' },
      { label: 'D', text: 'Rp8.000.000' },
      { label: 'E', text: 'Rp7.920.000' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Harga x 0,8 (diskon 20%) = Rp8.000.000. | Langkah 2: x 0,9 (diskon 10%) = Rp7.200.000. | Langkah 3: x 1,1 (PPN 10%) = Rp7.200.000 + Rp720.000 = Rp7.920.000 (E).',
    explanation:
      'Inti Jawaban: Pilihan E (Rp7.920.000) benar karena diskon kedua dan PPN dihitung bertingkat terhadap saldo terbaru, bukan terhadap harga awal.\n\nLangkah Analisis:\n1. Setelah diskon 20%: Rp10.000.000 x 80% = Rp8.000.000.\n2. Setelah diskon tambahan 10%: Rp8.000.000 x 90% = Rp7.200.000.\n3. Ditambah PPN 10%: Rp7.200.000 x 110% = Rp7.200.000 + Rp720.000 = Rp7.920.000.\n\nAnalisis Opsi & Jebakan:\n- Opsi D (Rp8.000.000) adalah jebakan fatal menjumlah-kurang persen secara mentah (-20% - 10% + 10% = -20%).\n- Opsi C (Rp7.700.000) salah karena menganggap diskon 20%+10% = 30%.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== FIGURAL: ANALOGI (3 SOAL: 27..29 · OPSI GAMBAR SVG) ========================
  {
    id: 's4-tiu-27',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural Roda Jari-Jari (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Analogi Figural 3 Perubahan: Tambah Jari (+2) + Putar 45° + Flip Isi Pusat',
    mnemonic: 'Jari +2 (4->6, 3->5) | Rotasi 45° | Pusat Tukar Penuh <-> Kosong',
    type: 'mcq',
    svgFigure: S4_ANALOGY_1_SVG,
    prompt: 'Perhatikan pasangan analogi gambar roda jari-jari di atas. Pilihlah gambar yang paling tepat menggantikan tanda tanya (?):',
    options: [
      { label: 'A', text: 'Roda merah 5 jari-jari berputar 45 derajat dengan pusat putih kosong.', svgFigure: wrapOptSvg(drawSpokeWheel(42, 42, 5, 45, false, '#A62626'), 'Opsi A') },
      { label: 'B', text: 'Roda merah 5 jari-jari berputar 45 derajat dengan pusat merah penuh.', svgFigure: wrapOptSvg(drawSpokeWheel(42, 42, 5, 45, true, '#A62626'), 'Opsi B') },
      { label: 'C', text: 'Roda merah 4 jari-jari berputar 45 derajat dengan pusat merah penuh.', svgFigure: wrapOptSvg(drawSpokeWheel(42, 42, 4, 45, true, '#A62626'), 'Opsi C') },
      { label: 'D', text: 'Roda merah 5 jari-jari tanpa rotasi (0 derajat) dengan pusat merah penuh.', svgFigure: wrapOptSvg(drawSpokeWheel(42, 42, 5, 0, true, '#A62626'), 'Opsi D') },
      { label: 'E', text: 'Roda merah 6 jari-jari berputar 45 derajat dengan pusat merah penuh.', svgFigure: wrapOptSvg(drawSpokeWheel(42, 42, 6, 45, true, '#A62626'), 'Opsi E') },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Hitung jari-jari: 4 -> 6 (+2), maka 3 -> 5 jari-jari (coret C dan E). | Langkah 2: Pusat berbalik isi: penuh -> kosong, maka kosong -> merah penuh (coret A). | Langkah 3: Jari-jari diputar 45° (tidak lagi tegak lurus atas) -> kunci B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena memenuhi ketiga transformasi serentak pada pasangan analogi pertama.\n\nLangkah Analisis:\n1. Jumlah jari-jari bertambah +2 (4 menjadi 6 -> maka 3 menjadi 5 jari-jari).\n2. Warna lingkaran pusat mengalami inversi (penuh menjadi kosong -> maka kosong menjadi merah penuh).\n3. Seluruh jari-jari diputar 45° searah jarum jam.\n\nAnalisis Opsi & Jebakan:\n- Opsi A lupa membalik isi pusat; opsi D lupa memutar orientasi 45°.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-28',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural Tukar Bingkai & Posisi (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Analogi Figural Tukar Bingkai Luar + Tukar Bentuk Atas-Bawah',
    mnemonic: 'Bingkai Tukar (Bulat <-> Ketupat) | Bentuk Atas-Bawah Tukar, Warna Tetap di Slotnya',
    type: 'mcq',
    svgFigure: S4_ANALOGY_2_SVG,
    prompt: 'Amati perubahan bingkai luar serta pertukaran bangun di dalamnya pada analogi di atas. Gambar yang tepat untuk tanda tanya (?) adalah:',
    options: [
      { label: 'A', text: 'Bingkai lingkaran, atas persegi putih, bawah segitiga merah.', svgFigure: wrapOptSvg(drawStackedBadge(42, 42, 'circle', 'square', '#FFFDF9', 'triangle', '#A62626'), 'Opsi A') },
      { label: 'B', text: 'Bingkai belah ketupat, atas persegi merah, bawah segitiga putih.', svgFigure: wrapOptSvg(drawStackedBadge(42, 42, 'diamond', 'square', '#A62626', 'triangle', '#FFFDF9'), 'Opsi B') },
      { label: 'C', text: 'Bingkai lingkaran, atas segitiga merah, bawah persegi putih.', svgFigure: wrapOptSvg(drawStackedBadge(42, 42, 'circle', 'triangle', '#A62626', 'square', '#FFFDF9'), 'Opsi C') },
      { label: 'D', text: 'Bingkai lingkaran, atas persegi merah, bawah segitiga putih.', svgFigure: wrapOptSvg(drawStackedBadge(42, 42, 'circle', 'square', '#A62626', 'triangle', '#FFFDF9'), 'Opsi D') },
      { label: 'E', text: 'Bingkai persegi, atas persegi merah, bawah segitiga putih.', svgFigure: wrapOptSvg(drawStackedBadge(42, 42, 'square', 'square', '#A62626', 'triangle', '#FFFDF9'), 'Opsi E') },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Bingkai luar bertukar lingkaran <-> belah ketupat (belah ketupat -> lingkaran, coret B & E). | Langkah 2: Bentuk atas-bawah bertukar (segitiga turun, persegi naik -> coret C). | Langkah 3: Warna tetap di posisinya (atas selalu berwarna, bawah selalu putih -> coret A) -> kunci D.',
    explanation:
      'Inti Jawaban: Pilihan D menerapkan ketiga aturan perubahan secara konsisten tanpa menukar posisi warna.\n\nLangkah Analisis:\n1. Bingkai luar bertukar antara lingkaran dan belah ketupat -> belah ketupat berubah menjadi lingkaran.\n2. Bentuk dalam bertukar posisi vertikal (segitiga atas turun ke bawah, persegi bawah naik ke atas).\n3. Posisi warna tetap: bangun atas tetap berwarna (merah) dan bangun bawah tetap putih.\n\nAnalisis Opsi & Jebakan:\n- Opsi A ikut memindahkan warna merah ke bawah, padahal di pasangan pertama warna biru tetap berada di posisi atas.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-29',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural Komplemen Juring & Rotasi (FR 2024)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Analogi Figural Komplemen 1/4 -> 3/4 + Rotasi 90° CCW + Titik Masuk',
    mnemonic: 'Arsir 1/4 -> 3/4 | Putar 90° CCW | Titik Luar Masuk Jadi Putih',
    type: 'mcq',
    svgFigure: S4_ANALOGY_3_SVG,
    prompt: 'Cermati perubahan daerah arsiran, sudut putar, dan posisi titik pada gambar analogi di atas. Gambar manakah yang paling tepat mengisi tanda tanya (?)?',
    options: [
      { label: 'A', text: 'Juring 3/4 merah (celah kosong di kanan atas, 0 derajat) dengan titik putih di dalam.', svgFigure: wrapOptSvg(drawPieComplement(42, 42, 3, 0, '#A62626', false), 'Opsi A') },
      { label: 'B', text: 'Juring 3/4 merah (celah kosong di kanan atas, 0 derajat) dengan titik hitam di luar.', svgFigure: wrapOptSvg(drawPieComplement(42, 42, 3, 0, '#A62626', true), 'Opsi B') },
      { label: 'C', text: 'Juring 3/4 merah (celah kosong di kanan bawah, 90 derajat) dengan titik putih di dalam.', svgFigure: wrapOptSvg(drawPieComplement(42, 42, 3, 90, '#A62626', false), 'Opsi C') },
      { label: 'D', text: 'Juring 1/4 merah (di kanan atas, 0 derajat) dengan titik putih di dalam.', svgFigure: wrapOptSvg(drawPieComplement(42, 42, 1, 0, '#A62626', false), 'Opsi D') },
      { label: 'E', text: 'Juring 3/4 merah (celah kosong di kiri bawah, 180 derajat) dengan titik putih di dalam.', svgFigure: wrapOptSvg(drawPieComplement(42, 42, 3, 180, '#A62626', false), 'Opsi E') },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Arsiran berubah dari 1/4 menjadi komplemennya 3/4 (coret D). | Langkah 2: Titik hitam luar pindah masuk ke area warna menjadi titik putih (coret B). | Langkah 3: Orientasi diputar 90° CCW (dari 90° kanan-bawah -> 0° kanan-atas) -> kunci A.',
    explanation:
      'Inti Jawaban: Pilihan A tepat karena menggabungkan komplemen luas juring (1/4 -> 3/4), perpindahan titik ke dalam, dan rotasi 90° berlawanan arah jarum jam.\n\nLangkah Analisis:\n1. Pada pasangan pertama, 1/4 juring biru (posisi kanan atas) berubah menjadi 3/4 juring biru dengan celah kosong berputar 90° CCW (ke kiri atas).\n2. Titik hitam di luar lingkaran masuk ke dalam area arsiran dan berubah menjadi titik putih.\n3. Pada kotak ketiga (1/4 merah di kanan bawah / 90°), rotasi 90° CCW membawa celah kosong ke kanan atas (0°) dengan 3/4 arsir merah dan titik putih di dalam.\n\nAnalisis Opsi & Jebakan:\n- Opsi C tidak melakukan rotasi 90° CCW; opsi E memutar ke arah sebaliknya (90° CW).',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== FIGURAL: SERIAL 4 LANGKAH (3 SOAL: 30..32 · OPSI GAMBAR SVG) ========================
  {
    id: 's4-tiu-30',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Serial Figural Poligon & Orbit Titik (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Serial 4 Langkah: Sisi Poligon +1, Isi Selang-Seling, Titik +90° CW',
    mnemonic: 'Sisi 3-4-5-6->7 | Isi Ganjil=Biru | Titik T-R-B-L->T',
    type: 'mcq',
    svgFigure: S4_SERIAL_1_SVG,
    prompt: 'Perhatikan pola pertumbuhan bangun dan pergerakan titik merah pada empat kotak di atas. Gambar kelima (?) yang tepat adalah:',
    options: [
      { label: 'A', text: 'Segitujuh putih kosong dengan titik merah di atas.', svgFigure: wrapOptSvg(drawPolyOrbit(42, 42, 7, false, 'T'), 'Opsi A') },
      { label: 'B', text: 'Segitujuh biru penuh dengan titik merah di kanan.', svgFigure: wrapOptSvg(drawPolyOrbit(42, 42, 7, true, 'R'), 'Opsi B') },
      { label: 'C', text: 'Segitujuh biru penuh dengan titik merah di atas.', svgFigure: wrapOptSvg(drawPolyOrbit(42, 42, 7, true, 'T'), 'Opsi C') },
      { label: 'D', text: 'Segienam biru penuh dengan titik merah di atas.', svgFigure: wrapOptSvg(drawPolyOrbit(42, 42, 6, true, 'T'), 'Opsi D') },
      { label: 'E', text: 'Segitujuh biru penuh dengan titik merah di bawah.', svgFigure: wrapOptSvg(drawPolyOrbit(42, 42, 7, true, 'B'), 'Opsi E') },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Hitung sisi poligon: 3, 4, 5, 6 -> langkah 5 wajib segitujuh (7 sisi, coret D). | Langkah 2: Warna isi bergantian Biru-Putih-Biru-Putih -> langkah 5 Biru penuh (coret A). | Langkah 3: Titik merah +90° CW: Atas -> Kanan -> Bawah -> Kiri -> kembali Atas (C).',
    explanation:
      'Inti Jawaban: Pilihan C tepat mengikuti tiga progresi independen yang berjalan serentak.\n\nLangkah Analisis:\n1. Jumlah sisi poligon bertambah +1 tiap langkah: 3 -> 4 -> 5 -> 6 -> 7 (segitujuh).\n2. Warna poligon berganti setiap langkah: langkah ganjil (1, 3, 5) selalu terisi biru penuh.\n3. Titik merah bergerak 90° searah jarum jam di tepi kotak (periode 4), sehingga pada langkah ke-5 kembali tepat di posisi atas.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru pada paritas warna isi; opsi B melompat 1 langkah terlalu jauh pada posisi titik.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-31',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Serial Figural Rotasi Domino & Bilangan Titik (FR 2024)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Serial 4 Langkah: Rotasi 90° CW + Deret Titik Berlawanan (+1 & -1)',
    mnemonic: 'Domino Putar +90° CW (Langkah 5 = Tegak 0°) | Biru 1->5 | Merah 5->1',
    type: 'mcq',
    svgFigure: S4_SERIAL_2_SVG,
    prompt: 'Amati rotasi kartu domino serta perubahan jumlah titik biru dan merah pada empat gambar berurutan di atas. Gambar kelima (?) yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Domino tegak (0 derajat), atas 4 titik biru dan bawah 2 titik merah.', svgFigure: wrapOptSvg(drawDominoCell(42, 42, 0, 4, 2), 'Opsi A') },
      { label: 'B', text: 'Domino mendatar (90 derajat), kanan 5 titik biru dan kiri 1 titik merah.', svgFigure: wrapOptSvg(drawDominoCell(42, 42, 90, 5, 1), 'Opsi B') },
      { label: 'C', text: 'Domino tegak terbalik (180 derajat), bawah 5 titik biru dan atas 1 titik merah.', svgFigure: wrapOptSvg(drawDominoCell(42, 42, 180, 5, 1), 'Opsi C') },
      { label: 'D', text: 'Domino tegak (0 derajat), atas 5 titik biru dan bawah 2 titik merah.', svgFigure: wrapOptSvg(drawDominoCell(42, 42, 0, 5, 2), 'Opsi D') },
      { label: 'E', text: 'Domino tegak (0 derajat), atas 5 titik biru dan bawah 1 titik merah.', svgFigure: wrapOptSvg(drawDominoCell(42, 42, 0, 5, 1), 'Opsi E') },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Rotasi domino +90° CW: 0° -> 90° -> 180° -> 270° -> kembali tegak 0° (biru di atas, merah di bawah -> coret B & C). | Langkah 2: Titik biru naik 1,2,3,4 -> 5; titik merah turun 5,4,3,2 -> 1 (selalu berjumlah 6!). | Langkah 3: Tegak 5 biru atas & 1 merah bawah (E).',
    explanation:
      'Inti Jawaban: Pilihan E menyatukan siklus rotasi 90° CW dengan deret titik konstan (Biru + Merah = 6).\n\nLangkah Analisis:\n1. Orientasi domino berputar +90° searah jarum jam per langkah sehingga langkah ke-5 kembali tegak 0° (ruang biru di atas, ruang merah di bawah).\n2. Jumlah titik biru bertambah +1 (1 -> 2 -> 3 -> 4 -> 5).\n3. Jumlah titik merah berkurang -1 (5 -> 4 -> 3 -> 2 -> 1).\n\nAnalisis Opsi & Jebakan:\n- Opsi C salah rotasi 180° (ruang biru terbalik di bawah); opsi D jumlah titik merah tidak berkurang menjadi 1.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-32',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Serial Figural Diagonal Flip & Penanda Sudut (FR 2024)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Serial 4 Langkah: Flip Diagonal + Sudut CCW + Deret Garis 1..5',
    mnemonic: 'Diagonal Ganjil = Miring Kiri-Atas (\\) | Kotak Merah +1 Sudut CCW | Garis 1->5',
    type: 'mcq',
    svgFigure: S4_SERIAL_3_SVG,
    prompt: 'Cermati perubahan arah garis diagonal biru, posisi kotak merah sudut, dan jumlah garis kecil di bagian bawah pada deret empat kotak di atas. Gambar kelima (?) yang tepat adalah:',
    options: [
      { label: 'A', text: 'Diagonal kiri atas ke kanan bawah, kotak merah kanan atas, 5 garis bawah.', svgFigure: wrapOptSvg(drawDiagBars(42, 40, false, 'TR', 5), 'Opsi A') },
      { label: 'B', text: 'Diagonal kiri bawah ke kanan atas, kotak merah kanan atas, 5 garis bawah.', svgFigure: wrapOptSvg(drawDiagBars(42, 40, true, 'TR', 5), 'Opsi B') },
      { label: 'C', text: 'Diagonal kiri atas ke kanan bawah, kotak merah kiri atas, 5 garis bawah.', svgFigure: wrapOptSvg(drawDiagBars(42, 40, false, 'TL', 5), 'Opsi C') },
      { label: 'D', text: 'Diagonal kiri atas ke kanan bawah, kotak merah kanan atas, 4 garis bawah.', svgFigure: wrapOptSvg(drawDiagBars(42, 40, false, 'TR', 4), 'Opsi D') },
      { label: 'E', text: 'Diagonal kiri bawah ke kanan atas, kotak merah kanan bawah, 5 garis bawah.', svgFigure: wrapOptSvg(drawDiagBars(42, 40, true, 'BR', 5), 'Opsi E') },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Garis kecil bawah bertambah +1: 1, 2, 3, 4 -> 5 garis (coret D). | Langkah 2: Diagonal berganti arah tiap langkah (\\, /, \\, / -> \\ -> coret B & E). | Langkah 3: Kotak merah geser 1 sudut CCW: TR -> TL -> BL -> BR -> kembali TR (A).',
    explanation:
      'Inti Jawaban: Pilihan A tepat karena memulihkan arah diagonal dan posisi sudut siklus 4 dengan jumlah garis bawah ke-5.\n\nLangkah Analisis:\n1. Garis diagonal biru membalik orientasi setiap langkah sehingga langkah ganjil (1, 3, 5) miring dari kiri atas ke kanan bawah (\\).\n2. Kotak merah berpindah satu sudut berlawanan arah jarum jam (TR -> TL -> BL -> BR -> TR).\n3. Garis penghitung di bawah bertambah 1 setiap kotak sehingga langkah ke-5 berjumlah 5 garis.\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru arah diagonal; opsi C keliru posisi sudut kotak merah.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== FIGURAL: MATRIKS 3x3 2026 (3 SOAL: 33..35 · OPSI GAMBAR SVG) ========================
  {
    id: 's4-tiu-33',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026 (Penggabungan & Warna Bertumpuk)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Matriks 3x3 Multi-Perspektif: Union Lengan + Warna Tumpang Tindih',
    mnemonic: 'Muncul 1x = BIRU | Muncul 2x (Bertumpuk di Sel 1 & Sel 2) = MERAH',
    type: 'mcq',
    svgFigure: S4_MATRIX_1_SVG,
    prompt: 'Perhatikan matriks figural 3x3 di atas. Amati bagaimana lengan radial pada dua sel pertama setiap baris bergabung membentuk sel ketiga. Gambar yang tepat mengisi tanda tanya (?) adalah:',
    options: [
      { label: 'A', text: 'Empat lengan seluruhnya berwarna biru (Utara, Timur, Selatan, Barat).', svgFigure: wrapOptSvg(drawCrossArms(42, 42, { N: '#0074D9', E: '#0074D9', S: '#0074D9', W: '#0074D9' }), 'Opsi A') },
      { label: 'B', text: 'Hanya dua lengan merah (Utara dan Barat) tanpa lengan Timur dan Selatan.', svgFigure: wrapOptSvg(drawCrossArms(42, 42, { N: '#A62626', W: '#A62626' }), 'Opsi B') },
      { label: 'C', text: 'Utara biru, Timur merah, Selatan biru, Barat merah.', svgFigure: wrapOptSvg(drawCrossArms(42, 42, { N: '#0074D9', E: '#A62626', S: '#0074D9', W: '#A62626' }), 'Opsi C') },
      { label: 'D', text: 'Utara dan Barat merah (bertumpuk), Timur dan Selatan biru (tunggal).', svgFigure: wrapOptSvg(drawCrossArms(42, 42, { N: '#A62626', E: '#0074D9', S: '#0074D9', W: '#A62626' }), 'Opsi D') },
      { label: 'E', text: 'Empat lengan seluruhnya berwarna merah.', svgFigure: wrapOptSvg(drawCrossArms(42, 42, { N: '#A62626', E: '#A62626', S: '#A62626', W: '#A62626' }), 'Opsi E') },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Uji Baris 1: {N,E} + {E,S} -> lengan E muncul di keduanya sehingga berubah MERAH, sedangkan N & S tetap BIRU. | Langkah 2: Terapkan ke Baris 3: {N,E,W} + {N,S,W} -> lengan yang sama adalah N & W (MERAH), lengan tunggal adalah E & S (BIRU). | Langkah 3: Pilih D.',
    explanation:
      'Inti Jawaban: Pilihan D tepat menerapkan operasi penggabungan (Union) dengan penandaan warna merah khusus untuk lengan yang bertumpuk.\n\nLangkah Analisis:\n1. Baris 1: {Utara, Timur} + {Timur, Selatan} -> Timur bertumpuk (Merah), Utara dan Selatan tunggal (Biru).\n2. Baris 2: {Barat, Selatan} + {Utara, Barat} -> Barat bertumpuk (Merah), Utara dan Selatan tunggal (Biru).\n3. Baris 3: {Utara, Timur, Barat} + {Utara, Selatan, Barat} -> Utara dan Barat bertumpuk (Merah), Timur dan Selatan tunggal (Biru).\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru menerapkan irisan (AND) bukan gabungan (Union); opsi A lupa mewarnai lengan yang bertumpuk.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-34',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026 (Latin Square 3 Atribut Baru)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Matriks 3x3 Multi-Perspektif: Latin Square Bentuk x Warna x Titik',
    mnemonic: 'Setiap Baris & Kolom Harus Lengkap: {Ketupat, Segienam, Plus} + {Hitam, Biru, Merah} + {1, 2, 3}',
    type: 'mcq',
    svgFigure: S4_MATRIX_2_SVG,
    prompt: 'Perhatikan matriks figural 3x3 di atas dari sudut pandang baris, kolom, dan diagonal utama. Gambar yang paling tepat melengkapi sel kanan bawah (?) adalah:',
    options: [
      { label: 'A', text: 'Segienam biru dengan 1 titik biru.', svgFigure: wrapOptSvg(drawGeoBadgeCell(42, 42, 'hexagon', '#0074D9', 1), 'Opsi A') },
      { label: 'B', text: 'Segienam hitam dengan 1 titik hitam.', svgFigure: wrapOptSvg(drawGeoBadgeCell(42, 42, 'hexagon', '#171A1F', 1), 'Opsi B') },
      { label: 'C', text: 'Segienam hitam dengan 2 titik hitam.', svgFigure: wrapOptSvg(drawGeoBadgeCell(42, 42, 'hexagon', '#171A1F', 2), 'Opsi C') },
      { label: 'D', text: 'Tanda plus hitam dengan 1 titik hitam.', svgFigure: wrapOptSvg(drawGeoBadgeCell(42, 42, 'plus', '#171A1F', 1), 'Opsi D') },
      { label: 'E', text: 'Belah ketupat hitam dengan 1 titik hitam.', svgFigure: wrapOptSvg(drawGeoBadgeCell(42, 42, 'diamond', '#171A1F', 1), 'Opsi E') },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Bentuk di Baris 3 & Kolom 3 sudah ada Plus & Ketupat -> wajib Segienam (coret D, E). | Langkah 2: Warna di Baris 3 & Kolom 3 sudah ada Biru & Merah -> wajib Hitam (coret A). | Langkah 3: Jumlah titik sudah ada 2 & 3 -> wajib 1 titik (sekaligus diagonal utama semua Hitam 1 titik) -> kunci B.',
    explanation:
      'Inti Jawaban: Pilihan B (Segienam hitam bertitik 1) terkonfirmasi konsisten dari tiga perspektif sekaligus: baris, kolom, dan diagonal utama.\n\nLangkah Analisis:\n1. Bentuk: setiap baris dan kolom memuat tepat satu Belah Ketupat, Segienam, dan Tanda Plus -> sel (3,3) wajib Segienam.\n2. Warna: setiap baris dan kolom memuat tepat satu Hitam, Biru, dan Merah -> sel (3,3) wajib Hitam.\n3. Jumlah titik: setiap baris dan kolom memuat 1, 2, dan 3 titik (dan diagonal utama selalu Hitam 1 titik) -> sel (3,3) wajib 1 titik.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan C masing-masing meleset satu atribut (warna biru / jumlah 2 titik).',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tiu-35',
    examSet: 4,
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026 (Pengurangan Batang + Rotasi Segitiga)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Matriks 3x3 Multi-Perspektif: Sel 1 - Sel 2 = Sel 3 & Rotasi +90° CW',
    mnemonic: 'Batang Biru: Baris & Kolom Sel 1 - Sel 2 = Sel 3 | Segitiga Putar +90° CW',
    type: 'mcq',
    svgFigure: S4_MATRIX_3_SVG,
    prompt: 'Amati pola jumlah batang biru dan arah segitiga merah pada matriks 3x3 di atas dari arah baris maupun kolom. Gambar yang tepat menggantikan tanda tanya (?) adalah:',
    options: [
      { label: 'A', text: 'Segitiga merah menghadap atas dengan 3 batang biru.', svgFigure: wrapOptSvg(drawTriBarsCell(42, 42, 0, 3), 'Opsi A') },
      { label: 'B', text: 'Segitiga merah menghadap kanan dengan 1 batang biru.', svgFigure: wrapOptSvg(drawTriBarsCell(42, 42, 90, 1), 'Opsi B') },
      { label: 'C', text: 'Segitiga merah menghadap atas dengan 1 batang biru.', svgFigure: wrapOptSvg(drawTriBarsCell(42, 42, 0, 1), 'Opsi C') },
      { label: 'D', text: 'Segitiga merah menghadap bawah dengan 1 batang biru.', svgFigure: wrapOptSvg(drawTriBarsCell(42, 42, 180, 1), 'Opsi D') },
      { label: 'E', text: 'Segitiga merah menghadap atas dengan 2 batang biru.', svgFigure: wrapOptSvg(drawTriBarsCell(42, 42, 0, 2), 'Opsi E') },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Batang biru mengikuti pengurangan horizontal & vertikal: Baris 1 (5-2=3), Baris 2 (3-1=2), Baris 3 (2-1=1) dan Kolom 3 (3-2=1) -> wajib 1 batang (coret A, E). | Langkah 2: Segitiga berputar +90° CW ke kanan & ke bawah: Bawah(180°) -> Kiri(270°) -> Atas(0°) (coret B, D). | Langkah 3: Kunci C.',
    explanation:
      'Inti Jawaban: Pilihan C (Segitiga merah menghadap atas dengan 1 batang biru) konsisten penuh dari perspektif baris maupun kolom.\n\nLangkah Analisis:\n1. Jumlah batang biru: pada setiap baris maupun kolom berlaku Sel 1 - Sel 2 = Sel 3 (Baris 3: 2 - 1 = 1; verifikasi Kolom 3: 3 - 2 = 1).\n2. Arah segitiga merah: berputar +90° searah jarum jam setiap bergeser satu kotak ke kanan maupun ke bawah. Dari arah kiri (270°) di sel (3,2) dan sel (2,3), putaran +90° CW mengarah tepat ke atas (0°).\n\nAnalisis Opsi & Jebakan:\n- Opsi A menjumlahkan 2+1=3 bukannya mengurangkan 2-1=1.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
];
