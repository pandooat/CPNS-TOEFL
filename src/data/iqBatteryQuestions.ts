import type { ExplanationVisualSpec } from '../types/question';
import type { IqDifficultyTier, IqQuestion, IqRuleStep } from '../types/iqTest';
import {
  drawBars,
  drawClockDial,
  drawDotConstellation,
  drawMiniGrid3x3,
  drawNested,
  drawOrbitSatellite,
  drawQuadrants,
  drawSegmentLattice,
  drawShape,
  renderSeriesStrip,
  wrapOptionTile,
  wrapTopologyTile,
} from './iqSvgPrimitives';

const LABELS_5 = ['A', 'B', 'C', 'D', 'E'] as const;

function permute5<T>(seed: number, answer: T, distractors: [T, T, T, T]): {
  ordered: T[];
  correctLabel: (typeof LABELS_5)[number];
} {
  const slot = (seed * 3 + 2) % 5;
  const ordered: T[] = new Array(5);
  ordered[slot] = answer;
  let d = 0;
  for (let i = 0; i < 5; i++) {
    if (i === slot) continue;
    ordered[i] = distractors[d++];
  }
  return { ordered, correctLabel: LABELS_5[slot] };
}

// ============================================================================
// SUBTES 1: CFIT SERIES — DERET VISUAL PROGRESIF (12 Soal, 6 Menit, 5 Opsi)
// ============================================================================
interface SeriesBlueprint {
  num: number;
  difficulty: IqDifficultyTier;
  weight: number;
  frames: [string, string, string, string];
  answer: string;
  distractors: [string, string, string, string];
  patternName: string;
  ruleSummary: string;
  ruleSteps: IqRuleStep[];
  fastTip: string;
}

const SERIES_BLUEPRINTS: SeriesBlueprint[] = [
  {
    num: 1,
    difficulty: 'mudah',
    weight: 1.0,
    frames: [
      drawShape('arrow', 50, 50, 28, 'solid', 0),
      drawShape('arrow', 50, 50, 28, 'solid', 90),
      drawShape('arrow', 50, 50, 28, 'solid', 180),
      drawShape('arrow', 50, 50, 28, 'solid', 270),
    ],
    answer: drawShape('arrow', 50, 50, 28, 'solid', 0),
    distractors: [
      drawShape('arrow', 50, 50, 28, 'solid', 90),
      drawShape('arrow', 50, 50, 28, 'solid', 180),
      drawShape('arrow', 50, 50, 28, 'solid', 45),
      drawShape('arrow', 50, 50, 28, 'hollow', 0),
    ],
    patternName: 'Rotasi Konstan +90° Searah Jarum Jam',
    ruleSummary: 'Panah berputar +90° setiap bingkai: Atas → Kanan → Bawah → Kiri → kembali Atas.',
    ruleSteps: [
      { label: 'Bingkai 1 → 4', detail: '0° → 90° → 180° → 270° (+90° per langkah).' },
      { label: 'Bingkai 5 (?)', detail: '270° + 90° = 360° (0° menghadap Atas, hitam solid).', highlight: true },
    ],
    fastTip: 'Rotasi 90° selalu berulang penuh di langkah ke-5 (identik dengan bingkai ke-1).',
  },
  {
    num: 2,
    difficulty: 'mudah',
    weight: 1.05,
    frames: [
      drawDotConstellation(1, 'solid'),
      drawDotConstellation(2, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(4, 'solid'),
    ],
    answer: drawDotConstellation(5, 'solid'),
    distractors: [
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(4, 'solid'),
      drawDotConstellation(6, 'solid'),
      drawDotConstellation(5, 'hollow'),
    ],
    patternName: 'Penambahan Elemen Linear (+1)',
    ruleSummary: 'Jumlah titik hitam bertambah +1 setiap bingkai (1 → 2 → 3 → 4 → 5).',
    ruleSteps: [
      { label: 'Pola Jumlah', detail: '1, 2, 3, 4 (beda tetap +1).' },
      { label: 'Bingkai 5 (?)', detail: '4 + 1 = 5 titik hitam solid.', highlight: true },
    ],
    fastTip: 'Pastikan warna isi titik (solid vs putih) tidak berubah di sepanjang deret.',
  },
  {
    num: 3,
    difficulty: 'mudah',
    weight: 1.1,
    frames: [
      drawMiniGrid3x3([0]),
      drawMiniGrid3x3([1]),
      drawMiniGrid3x3([2]),
      drawMiniGrid3x3([5]),
    ],
    answer: drawMiniGrid3x3([8]),
    distractors: [
      drawMiniGrid3x3([4]),
      drawMiniGrid3x3([3]),
      drawMiniGrid3x3([7]),
      drawMiniGrid3x3([6]),
    ],
    patternName: 'Lintasan Keliling Tepi Grid Searah Jarum Jam',
    ruleSummary: 'Kotak hitam berjalan menyusuri tepi luar grid 3×3 searah jarum jam 1 langkah tiap bingkai.',
    ruleSteps: [
      { label: 'Lintasan 1 → 4', detail: 'Kiri Atas → Tengah Atas → Kanan Atas → Tengah Kanan.' },
      { label: 'Bingkai 5 (?)', detail: 'Turun 1 petak ke sudut Kanan Bawah.', highlight: true },
    ],
    fastTip: 'Lacak jalur keliling (perimeter walk) daripada hanya membaca kiri-ke-kanan.',
  },
  {
    num: 4,
    difficulty: 'mudah',
    weight: 1.15,
    frames: [
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('square', 50, 50, 26, 'hollow'),
      drawShape('pentagon', 50, 50, 26, 'hollow'),
      drawShape('hexagon', 50, 50, 26, 'hollow'),
    ],
    answer: drawShape('circle', 50, 50, 26, 'hollow'),
    distractors: [
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('diamond', 50, 50, 26, 'hollow'),
      drawShape('circle', 50, 50, 26, 'solid'),
      drawShape('star', 50, 50, 26, 'hollow'),
    ],
    patternName: 'Progresi Sisi Poligon (3 → 4 → 5 → 6 → ○)',
    ruleSummary: 'Jumlah sisi bangun datar bertambah +1 setiap langkah hingga mencapai limit Lingkaran putih.',
    ruleSteps: [
      { label: 'Jumlah Sisi', detail: 'Segitiga (3) → Persegi (4) → Segilima (5) → Segienam (6).' },
      { label: 'Bingkai 5 (?)', detail: 'Lanjutan standar kurva poligon mulus: Lingkaran putih (hollow).', highlight: true },
    ],
    fastTip: 'Perhatikan warna tetap hollow (putih) agar tidak memilih lingkaran hitam solid.',
  },
  {
    num: 5,
    difficulty: 'menengah',
    weight: 1.4,
    frames: [
      drawClockDial(0),
      drawClockDial(1),
      drawClockDial(3),
      drawClockDial(6),
    ],
    answer: drawClockDial(2), // +1, +2, +3, +4 => 6+4=10 mod 8 = 2 (East)
    distractors: [
      drawClockDial(0),
      drawClockDial(1),
      drawClockDial(3),
      drawClockDial(7),
    ],
    patternName: 'Akselerasi Sudut Bertingkat (+45°, +90°, +135°, +180°)',
    ruleSummary: 'Loncatan putaran jarum bertambah +1 klik setiap bingkai: +1, +2, +3, lalu +4 klik searah jarum jam.',
    ruleSteps: [
      { label: 'Posisi 1 → 4', detail: '0 → (+1) 1 → (+2) 3 → (+3) 6 (Barat).' },
      { label: 'Loncatan Berikutnya (+4 klik = 180°)', detail: '6 + 4 = 10 ≡ 2 (Timur / arah jam 3).', highlight: true },
    ],
    fastTip: 'Selalu hitung selisih klik antar bingkai berurutan: 1, 2, 3, maka berikutnya pasti 4.',
  },
  {
    num: 6,
    difficulty: 'menengah',
    weight: 1.45,
    frames: [
      drawShape('lshape', 50, 50, 26, 'hollow', 0),
      drawShape('lshape', 50, 50, 26, 'solid', 90),
      drawShape('lshape', 50, 50, 26, 'hollow', 180),
      drawShape('lshape', 50, 50, 26, 'solid', 270),
    ],
    answer: drawShape('lshape', 50, 50, 26, 'hollow', 0),
    distractors: [
      drawShape('lshape', 50, 50, 26, 'solid', 0),
      drawShape('lshape', 50, 50, 26, 'hollow', 90),
      drawShape('lshape', 50, 50, 26, 'striped', 0),
      drawShape('lshape', 50, 50, 26, 'hollow', 180),
    ],
    patternName: 'Rotasi +90° + Alternasi Polaritas (Putih ↔ Hitam)',
    ruleSummary: 'Bentuk L berputar +90° searah jarum jam sambil berganti warna isi setiap bingkai (Putih → Hitam → Putih → Hitam → Putih).',
    ruleSteps: [
      { label: 'Rotasi', detail: '0° → 90° → 180° → 270° → 0° (tegak).' },
      { label: 'Polaritas Isi', detail: 'Ganjil = Putih, Genap = Hitam → Bingkai 5 (ganjil) = Putih.', highlight: true },
    ],
    fastTip: 'Cocokkan aturan paritas (Ganjil/Genap) untuk warna selang-seling agar bebas terkecoh.',
  },
  {
    num: 7,
    difficulty: 'menengah',
    weight: 1.5,
    frames: [
      drawOrbitSatellite('square', 'hollow', 0, 'accent'),
      drawOrbitSatellite('square', 'hollow', 7, 'accent'),
      drawOrbitSatellite('square', 'hollow', 6, 'accent'),
      drawOrbitSatellite('square', 'hollow', 5, 'accent'),
    ],
    answer: drawOrbitSatellite('square', 'hollow', 4, 'accent'),
    distractors: [
      drawOrbitSatellite('square', 'hollow', 3, 'accent'),
      drawOrbitSatellite('square', 'hollow', 6, 'accent'),
      drawOrbitSatellite('square', 'solid', 4, 'accent'),
      drawOrbitSatellite('circle', 'hollow', 4, 'accent'),
    ],
    patternName: 'Orbit Berlawanan Arah Jarum Jam (−45° CCW)',
    ruleSummary: 'Satelit biru bergerak mundur 45° berlawanan arah jarum jam (Utara → Barat Laut → Barat → Barat Daya → Selatan).',
    ruleSteps: [
      { label: 'Posisi 1 → 4', detail: '0 → 7 → 6 → 5 (−1 titik kompas per bingkai).' },
      { label: 'Bingkai 5 (?)', detail: '5 − 1 = 4 (tepat di bawah / Selatan), inti Persegi putih.', highlight: true },
    ],
    fastTip: 'Perhatikan arah putar (CCW/berlawanan jarum jam), jangan langsung mengasumsikan searah jarum jam.',
  },
  {
    num: 8,
    difficulty: 'menengah',
    weight: 1.55,
    frames: [
      drawSegmentLattice(1),
      drawSegmentLattice(1 | 2),
      drawSegmentLattice(1 | 2 | 4),
      drawSegmentLattice(1 | 2 | 4 | 8),
    ],
    answer: drawSegmentLattice(1 | 2 | 4 | 8 | 16),
    distractors: [
      drawSegmentLattice(1 | 2 | 4 | 8 | 64),
      drawSegmentLattice(1 | 2 | 4 | 8 | 128),
      drawSegmentLattice(1 | 2 | 4 | 8 | 16 | 32),
      drawSegmentLattice(1 | 2 | 4 | 8),
    ],
    patternName: 'Konstruksi Akumulatif Segmen (+1 Garis per Bingkai)',
    ruleSummary: 'Setiap bingkai menambahkan tepat 1 segmen baru secara berurutan: Atas → Kanan → Bawah → Kiri → Diagonal utama.',
    ruleSteps: [
      { label: 'Jumlah Segmen', detail: '1 → 2 → 3 → 4 segmen (membentuk persegi penuh di Bingkai 4).' },
      { label: 'Bingkai 5 (?)', detail: 'Wajib memiliki tepat 5 segmen (Persegi + 1 diagonal sudut-ke-sudut), bukan 6 segmen.', highlight: true },
    ],
    fastTip: 'Hitung total segmen (5 garis) sekaligus periksa garis yang menempel pada titik sudut bingkai.',
  },
  {
    num: 9,
    difficulty: 'sulit',
    weight: 1.85,
    frames: [
      drawClockDial(0, 4),
      drawClockDial(1, 2),
      drawClockDial(2, 0),
      drawClockDial(3, 6),
    ],
    answer: drawClockDial(4, 4),
    distractors: [
      drawClockDial(4, 2),
      drawClockDial(4, 0),
      drawClockDial(5, 4),
      drawClockDial(3, 4),
    ],
    patternName: 'Dua Jarum Berlawanan (+45° CW vs −90° CCW)',
    ruleSummary: 'Jarum hitam maju +1 klik (+45° CW), sedangkan jarum biru mundur −2 klik (−90° CCW) setiap bingkai.',
    ruleSteps: [
      { label: 'Jarum Hitam (+1 CW)', detail: '0 → 1 → 2 → 3 → 4 (Selatan).' },
      { label: 'Jarum Biru (−2 CCW)', detail: '4 (S) → 2 (T) → 0 (U) → 6 (B) → 4 (Selatan).' },
      { label: 'Pertemuan di Bingkai 5', detail: 'Kedua jarum bertemu tepat di arah Selatan (posisi 4)!', highlight: true },
    ],
    fastTip: 'Jangan ragu memilih opsi saat dua jarum sejajar bertumpuk—ikuti hitungan matematis masing-masing jarum.',
  },
  {
    num: 10,
    difficulty: 'sulit',
    weight: 1.9,
    frames: [
      drawQuadrants(1, 'square'),
      drawQuadrants(1 | 2, 'square'),
      drawQuadrants(2 | 4, 'square'),
      drawQuadrants(2 | 4 | 8, 'square'),
    ],
    answer: drawQuadrants(4 | 8, 'square'), // +1 ahead, -1 tail alternating: [1] -> [1,2] -> [2,4] -> [2,4,8] -> [4,8]
    distractors: [
      drawQuadrants(4 | 8 | 1, 'square'),
      drawQuadrants(1 | 2 | 4 | 8, 'square'),
      drawQuadrants(8 | 1, 'square'),
      drawQuadrants(4, 'square'),
    ],
    patternName: 'Ekspansi-Kontraksi Ulat Kuadran (+1 Kepala, −1 Ekor)',
    ruleSummary: 'Panjang blok bergantian: tambah 1 kuadran di depan (+1), lalu pangkas 1 kuadran dari belakang (−1) searah jarum jam.',
    ruleSteps: [
      { label: 'Bingkai 1 → 2 (+depan)', detail: '{TL} → {TL, TR} (2 kuadran).' },
      { label: 'Bingkai 2 → 3 (−ekor, +depan = geser)', detail: '{TL, TR} → {TR, BR} (tetap 2).' },
      { label: 'Bingkai 3 → 4 (+depan)', detail: '{TR, BR} → {TR, BR, BL} (3 kuadran).' },
      { label: 'Bingkai 4 → 5 (−ekor TR)', detail: 'Hapus ekor TR → tersisa {BR, BL} (2 kuadran bawah).', highlight: true },
    ],
    fastTip: 'Perhatikan irama jumlah kuadran hitam: 1 → 2 → 2 → 3 → 2 (pola kepala tambah lalu ekor menyusul).',
  },
  {
    num: 11,
    difficulty: 'sulit',
    weight: 2.0,
    frames: [
      drawMiniGrid3x3([0, 8], 'circle', '#0f172a', [8]),
      drawMiniGrid3x3([1, 5], 'circle', '#0f172a', [5]),
      drawMiniGrid3x3([2, 2], 'circle', '#0f172a', [2]),
      drawMiniGrid3x3([5, 1], 'circle', '#0f172a', [1]),
    ],
    answer: drawMiniGrid3x3([8, 0], 'circle', '#0f172a', [0]),
    distractors: [
      drawMiniGrid3x3([7, 0], 'circle', '#0f172a', [0]),
      drawMiniGrid3x3([8, 3], 'circle', '#0f172a', [3]),
      drawMiniGrid3x3([8, 0], 'circle', '#0f172a', [8]),
      drawMiniGrid3x3([6, 0], 'circle', '#0f172a', [0]),
    ],
    patternName: 'Lintasan Tepi Berlawanan Dua Partikel Berbeda Warna',
    ruleSummary: 'Titik hitam menyusuri tepi searah jarum jam (0→1→2→5→8); titik biru menyusuri tepi berlawanan arah jarum jam (8→5→2→1→0).',
    ruleSteps: [
      { label: 'Titik Hitam (CW)', detail: 'Kiri Atas (0) → Tengah Atas (1) → Kanan Atas (2) → Tengah Kanan (5) → Kanan Bawah (8).' },
      { label: 'Titik Biru (CCW)', detail: 'Kanan Bawah (8) → Tengah Kanan (5) → Kanan Atas (2) → Tengah Atas (1) → Kiri Atas (0).' },
      { label: 'Bingkai 5 (?)', detail: 'Posisi bertukar sempurna: Biru di Kiri Atas (0), Hitam di Kanan Bawah (8).', highlight: true },
    ],
    fastTip: 'Di Bingkai 3 keduanya bertumpuk di Kanan Atas (2), lalu berpisah melanjutkan arah masing-masing.',
  },
  {
    num: 12,
    difficulty: 'mensa',
    weight: 2.25,
    frames: [
      drawNested('triangle', 'hollow', 'arrow', 'solid', 0, 0),
      drawNested('square', 'striped', 'arrow', 'solid', 0, 90),
      drawNested('pentagon', 'hollow', 'arrow', 'solid', 0, 180),
      drawNested('hexagon', 'striped', 'arrow', 'solid', 0, 270),
    ],
    answer: drawNested('circle', 'hollow', 'arrow', 'solid', 0, 0),
    distractors: [
      drawNested('circle', 'striped', 'arrow', 'solid', 0, 0),
      drawNested('circle', 'hollow', 'arrow', 'solid', 0, 90),
      drawNested('circle', 'hollow', 'arrow', 'hollow', 0, 0),
      drawNested('hexagon', 'hollow', 'arrow', 'solid', 0, 0),
    ],
    patternName: 'Triple-Layer Series (Poligon +1 Sisi · Isi Selang-Seling · Panah +90°)',
    ruleSummary: 'Tiga aturan bekerja bersamaan: bingkai luar naik 3→4→5→6→○, arsiran bergantian Putih↔Arsir, dan panah dalam berputar +90°.',
    ruleSteps: [
      { label: '1. Bingkai Luar', detail: 'Segitiga → Persegi → Segilima → Segienam → Lingkaran.' },
      { label: '2. Isi Bingkai', detail: 'Putih → Arsir → Putih → Arsir → Putih.' },
      { label: '3. Panah Dalam', detail: '0° → 90° → 180° → 270° → 0° (menghadap Atas, hitam solid).', highlight: true },
    ],
    fastTip: 'Verifikasi ketiga atribut satu per satu—setiap pengecoh hanya menyalahi 1 atribut saja!',
  },
];

const CFIT_SERIES_QUESTIONS: IqQuestion[] = SERIES_BLUEPRINTS.map((bp) => {
  const { ordered, correctLabel } = permute5(bp.num, bp.answer, bp.distractors);
  return {
    id: `iq-s${String(bp.num).padStart(2, '0')}`,
    number: bp.num,
    mode: 'cfit_ist',
    subtestId: 'cfit_series',
    difficulty: bp.difficulty,
    weight: bp.weight,
    prompt: 'Amati urutan 4 gambar dari kiri ke kanan, lalu pilih 1 gambar (A–E) untuk mengisi tanda tanya (?).',
    stimulusSvg: renderSeriesStrip(bp.frames),
    options: ordered.map((svg, idx) => ({
      label: LABELS_5[idx],
      svgFigure: wrapOptionTile(svg),
    })),
    correctLabel,
    patternName: bp.patternName,
    ruleSummary: bp.ruleSummary,
    ruleSteps: bp.ruleSteps,
    solutionSvg: renderSeriesStrip(bp.frames, bp.answer),
    fastTip: bp.fastTip,
  };
});

// ============================================================================
// SUBTES 2: CFIT CLASSIFICATION — KLASIFIKASI / GANJIL VISUAL (12 Soal, 6 Mnt)
// ============================================================================
interface ClassificationBlueprint {
  num: number;
  difficulty: IqDifficultyTier;
  weight: number;
  outlier: string; // The ONE odd-one-out inner SVG
  group: [string, string, string, string]; // 4 items sharing an exact mathematical invariant
  patternName: string;
  ruleSummary: string;
  ruleSteps: IqRuleStep[];
  fastTip: string;
}

const CLASSIFICATION_BLUEPRINTS: ClassificationBlueprint[] = [
  {
    num: 1,
    difficulty: 'mudah',
    weight: 1.0,
    outlier: drawShape('circle', 50, 50, 27, 'hollow'),
    group: [
      drawShape('triangle', 50, 50, 27, 'hollow'),
      drawShape('square', 50, 50, 27, 'hollow'),
      drawShape('pentagon', 50, 50, 27, 'hollow'),
      drawShape('hexagon', 50, 50, 27, 'hollow'),
    ],
    patternName: 'Sisi Lurus (Poligon) vs Kurva Tertutup',
    ruleSummary: 'Empat bangun lainnya adalah poligon bersisi lurus & bersudut tajam; hanya Lingkaran yang terbentuk dari garis lengkung tanpa sudut.',
    ruleSteps: [
      { label: 'Kelompok Seragam (4 opsi)', detail: 'Segitiga (3), Persegi (4), Segilima (5), Segienam (6) — semuanya poligon bersisi lurus.' },
      { label: 'Anomali (Jawaban)', detail: 'Lingkaran tidak memiliki sudut ataupun ruas garis lurus.', highlight: true },
    ],
    fastTip: 'Pada klasifikasi dasar, periksa sifat fundamental: bersudut vs melengkung, atau terbuka vs tertutup.',
  },
  {
    num: 2,
    difficulty: 'mudah',
    weight: 1.05,
    outlier: drawDotConstellation(4, 'solid'),
    group: [
      drawDotConstellation(1, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(5, 'solid'),
      drawDotConstellation(7, 'solid'),
    ],
    patternName: 'Paritas Jumlah Elemen (Ganjil vs Genap)',
    ruleSummary: 'Empat ubin memuat jumlah titik GANJIL (1, 3, 5, 7); hanya 1 ubin memuat jumlah titik GENAP (4).',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: '1, 3, 5, dan 7 titik — seluruhnya bilangan ganjil (simetri titik pusat).' },
      { label: 'Anomali (Jawaban)', detail: '4 titik adalah satu-satunya bilangan genap.', highlight: true },
    ],
    fastTip: 'Jika semua opsi hanya berbeda jumlah, segera cek sifat paritas (ganjil vs genap) atau bilangan prima.',
  },
  {
    num: 3,
    difficulty: 'mudah',
    weight: 1.1,
    outlier: drawBars(3, 'd1') + drawBars(1, 'd2'),
    group: [
      drawBars(2, 'v'),
      drawBars(3, 'h'),
      drawBars(3, 'd1'),
      drawBars(4, 'v'),
    ],
    patternName: 'Garis Sejajar (Paralel) vs Berpotongan',
    ruleSummary: 'Empat gambar hanya terdiri atas garis-garis sejajar tanpa titik potong; satu gambar memiliki garis yang saling berpotongan.',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Semua ruas garis sejajar (0 titik potong).' },
      { label: 'Anomali (Jawaban)', detail: 'Memiliki garis diagonal berlawanan yang memotong ketiga garis sejajar.', highlight: true },
    ],
    fastTip: 'Abaikan jumlah garis atau sudut kemiringan bila ada invarian topologi yang lebih kuat (sejajar vs berpotongan).',
  },
  {
    num: 4,
    difficulty: 'mudah',
    weight: 1.15,
    outlier: drawNested('square', 'hollow', 'circle', 'solid'),
    group: [
      drawNested('circle', 'hollow', 'circle', 'solid'),
      drawNested('square', 'hollow', 'square', 'solid'),
      drawNested('triangle', 'hollow', 'triangle', 'solid'),
      drawNested('diamond', 'hollow', 'diamond', 'solid'),
    ],
    patternName: 'Kesebangunan Bentuk Luar & Dalam',
    ruleSummary: 'Pada empat gambar, bentuk inti di dalam selalu SAMA dengan bingkai luarnya; hanya 1 gambar yang menggabungkan dua bentuk berbeda (Persegi + Lingkaran).',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Lingkaran-Lingkaran, Persegi-Persegi, Segitiga-Segitiga, Ketupat-Ketupat.' },
      { label: 'Anomali (Jawaban)', detail: 'Persegi di luar dengan Lingkaran di dalam (bentuk tidak sebangun).', highlight: true },
    ],
    fastTip: 'Bandingkan relasi antara komponen luar dan komponen dalam pada figur konsentris.',
  },
  {
    num: 5,
    difficulty: 'menengah',
    weight: 1.4,
    // Chirality / Mirror test! 4 rotated L-shapes (0, 90, 180, 270) vs 1 horizontally flipped L-shape!
    outlier: `<g transform="translate(100 0) scale(-1 1)">${drawShape('lshape', 50, 50, 27, 'solid', 0)}</g>`,
    group: [
      drawShape('lshape', 50, 50, 27, 'solid', 0),
      drawShape('lshape', 50, 50, 27, 'solid', 90),
      drawShape('lshape', 50, 50, 27, 'solid', 180),
      drawShape('lshape', 50, 50, 27, 'solid', 270),
    ],
    patternName: 'Kiralitas Spasial (Rotasi 2D vs Pencerminan)',
    ruleSummary: 'Empat huruf L identik bila diputar searah/berlawanan jarum jam pada bidang datar; hanya 1 bentuk yang merupakan hasil PENCERMINAN (mirror flip).',
    ruleSteps: [
      { label: 'Uji Rotasi 2D', detail: 'Putar mental masing-masing bentuk L sehingga kaki panjangnya berdiri di kiri → 4 opsi kakinya mengarah ke KANAN (huruf L asli).' },
      { label: 'Anomali (Jawaban)', detail: 'Satu bentuk menghasilkan huruf L terbalik (kaki ke kiri) — tidak mungkin dicapai lewat rotasi 2D saja.', highlight: true },
    ],
    fastTip: 'Kiralitas (rotasi vs cermin) adalah soal klasik tes IQ spasial! Putar semua figur ke 1 posisi standar di kepala Anda.',
  },
  {
    num: 6,
    difficulty: 'menengah',
    weight: 1.45,
    outlier: drawQuadrants(1 | 4, 'square'), // diagonal (not adjacent)
    group: [
      drawQuadrants(1 | 2, 'square'),
      drawQuadrants(2 | 4, 'square'),
      drawQuadrants(4 | 8, 'square'),
      drawQuadrants(8 | 1, 'square'),
    ],
    patternName: 'Keterhubungan Sisi (Bersebelahan vs Diagonal)',
    ruleSummary: 'Pada 4 gambar, dua kuadran hitam saling menempel pada satu sisi (membentuk persegi panjang); hanya 1 gambar yang kuadrannya terpisah diagonal.',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Pasangan Atas, Kanan, Bawah, dan Kiri — selalu berbagi 1 sisi penuh.' },
      { label: 'Anomali (Jawaban)', detail: 'Kiri Atas & Kanan Bawah hanya bersentuhan di 1 titik pusat (diagonal).', highlight: true },
    ],
    fastTip: 'Perhatikan apakah blok hitam membentuk 1 daerah tersambung atau terpisah secara diagonal.',
  },
  {
    num: 7,
    difficulty: 'menengah',
    weight: 1.5,
    outlier: drawSegmentLattice(1 | 2 | 4 | 8 | 16), // 5 segments (odd)
    group: [
      drawSegmentLattice(1 | 2 | 4 | 8), // 4 segments
      drawSegmentLattice(1 | 4 | 16 | 32), // 4 segments
      drawSegmentLattice(2 | 8 | 64 | 128), // 4 segments
      drawSegmentLattice(1 | 8 | 16 | 64), // 4 segments
    ],
    patternName: 'Invarian Jumlah Ruas Garis (4 vs 5 Segmen)',
    ruleSummary: 'Empat rangka tersusun dari tepat 4 ruas garis; hanya satu rangka yang memiliki 5 ruas garis.',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Masing-masing konfigurasi terdiri atas tepat 4 ruas garis tebal.' },
      { label: 'Anomali (Jawaban)', detail: 'Persegi penuh (4 sisi) + 1 garis diagonal = 5 ruas garis.', highlight: true },
    ],
    fastTip: 'Saat struktur garis tampak acak, hitung cepat jumlah ruas garis atau jumlah titik sudutnya.',
  },
  {
    num: 8,
    difficulty: 'menengah',
    weight: 1.55,
    // 4 shapes with symmetric clock angles (90° apart) vs 1 with 180° straight line
    outlier: drawClockDial(0, 4), // 180 deg
    group: [
      drawClockDial(0, 2), // 90 deg
      drawClockDial(2, 4), // 90 deg
      drawClockDial(4, 6), // 90 deg
      drawClockDial(6, 0), // 90 deg
    ],
    patternName: 'Sudut Siku-Siku (90°) vs Garis Lurus (180°)',
    ruleSummary: 'Pada empat dial, jarum hitam dan biru selalu membentuk sudut siku-siku tepat 90°; satu dial membentuk sudut lurus 180°.',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Selisih kedua jarum selalu tepat 2 klik = 90° (siku-siku).' },
      { label: 'Anomali (Jawaban)', detail: 'Jarum di Utara (0) dan Selatan (4) membentuk sudut 180°.', highlight: true },
    ],
    fastTip: 'Ukur sudut relatif antar dua elemen, bukan arah absolut masing-masing jarum.',
  },
  {
    num: 9,
    difficulty: 'sulit',
    weight: 1.85,
    // 4 items where dot count == polygon sides; 1 item breaks it!
    outlier: drawShape('pentagon', 50, 50, 34, 'hollow') + drawDotConstellation(4, 'solid', 4.5), // 5 sides, 4 dots!
    group: [
      drawShape('triangle', 50, 50, 34, 'hollow') + drawDotConstellation(3, 'solid', 4.5),
      drawShape('square', 50, 50, 34, 'hollow') + drawDotConstellation(4, 'solid', 4.5),
      drawShape('pentagon', 50, 50, 34, 'hollow') + drawDotConstellation(5, 'solid', 4.5),
      drawShape('hexagon', 50, 50, 34, 'hollow') + drawDotConstellation(6, 'solid', 4.5),
    ],
    patternName: 'Korespondensi Jumlah Sisi Poligon = Jumlah Titik',
    ruleSummary: 'Pada 4 gambar, jumlah titik di dalam selalu sama persis dengan jumlah sisi poligon luarnya (3=3, 4=4, 5=5, 6=6).',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Segitiga (3 titik), Persegi (4 titik), Segilima (5 titik), Segienam (6 titik).' },
      { label: 'Anomali (Jawaban)', detail: 'Segilima (5 sisi) tetapi hanya berisi 4 titik di dalamnya!', highlight: true },
    ],
    fastTip: 'Pada soal kompleks dengan 2 atribut, cari hubungan kesetaraan atau rasio antar kedua atribut tersebut.',
  },
  {
    num: 10,
    difficulty: 'sulit',
    weight: 1.9,
    // 4 mini-grids with 3 collinear squares (straight line of 3) vs 1 L-triomino (non-collinear)
    outlier: drawMiniGrid3x3([0, 1, 3]), // L-shape (not collinear)
    group: [
      drawMiniGrid3x3([0, 1, 2]), // top row
      drawMiniGrid3x3([1, 4, 7]), // mid col
      drawMiniGrid3x3([0, 4, 8]), // main diag
      drawMiniGrid3x3([2, 4, 6]), // anti diag
    ],
    patternName: 'Kolinearitas (3 Kotak Segaris vs Membelok)',
    ruleSummary: 'Empat grid menempatkan 3 kotak hitam dalam satu garis lurus (baris, kolom, atau diagonal); hanya 1 grid yang membentuk sudut siku-siku (huruf L).',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Baris atas, Kolom tengah, Diagonal utama, Diagonal miring — semuanya lurus (kolinear).' },
      { label: 'Anomali (Jawaban)', detail: 'Posisi {1, 2, 4} membelok membentuk sudut L, tidak dapat dihubungkan 1 garis lurus.', highlight: true },
    ],
    fastTip: 'Cek keteraturan garis lurus (kolinear) vs bentuk sudut pada susunan piksel 3×3.',
  },
  {
    num: 11,
    difficulty: 'sulit',
    weight: 1.95,
    // 4 figures with exact rotational symmetry (point-symmetric 180°) vs 1 asymmetric
    outlier: drawMiniGrid3x3([0, 1, 8]), // Not 180°-symmetric (1's opposite is 7, missing)
    group: [
      drawMiniGrid3x3([0, 4, 8]),
      drawMiniGrid3x3([1, 4, 7]),
      drawMiniGrid3x3([0, 2, 6, 8]),
      drawMiniGrid3x3([1, 3, 5, 7]),
    ],
    patternName: 'Simetri Putar 180° (Point Symmetry)',
    ruleSummary: 'Empat pola tetap identik bila diputar terbalik 180° terhadap pusat; hanya 1 pola yang tidak simetris.',
    ruleSteps: [
      { label: 'Uji Putar 180°', detail: 'Setiap kotak hitam di 4 opsi memiliki pasangan berseberangan tepat melalui kotak tengah.' },
      { label: 'Anomali (Jawaban)', detail: 'Kotak di Tengah Atas (posisi 2) tidak memiliki pasangan di Tengah Bawah (posisi 8).', highlight: true },
    ],
    fastTip: 'Uji simetri putar 180° dengan mencocokkan pasangan kotak berseberangan terhadap titik tengah.',
  },
  {
    num: 12,
    difficulty: 'mensa',
    weight: 2.2,
    // 4 figures where solid+hollow fill balance: 2 black & 2 blue vs 1 with 3 black & 1 blue on orbit/grid
    outlier: drawMiniGrid3x3([0, 2, 6, 8], 'circle', '#0f172a', [0]), // 3 black, 1 blue
    group: [
      drawMiniGrid3x3([0, 2, 6, 8], 'circle', '#0f172a', [0, 8]), // 2 black, 2 blue
      drawMiniGrid3x3([1, 3, 5, 7], 'circle', '#0f172a', [1, 7]), // 2 black, 2 blue
      drawMiniGrid3x3([0, 1, 7, 8], 'circle', '#0f172a', [0, 7]), // 2 black, 2 blue
      drawMiniGrid3x3([2, 3, 5, 6], 'circle', '#0f172a', [2, 6]), // 2 black, 2 blue
    ],
    patternName: 'Rasio Komposisi Warna (2 Hitam : 2 Biru vs 3 : 1)',
    ruleSummary: 'Keempat gambar memiliki keseimbangan warna tepat 2 titik Hitam dan 2 titik Biru (rasio 1:1); hanya satu gambar yang memiliki 3 Hitam dan 1 Biru.',
    ruleSteps: [
      { label: 'Kelompok Seragam', detail: 'Total 4 titik selalu terbagi rata: 2 Hitam + 2 Biru.' },
      { label: 'Anomali (Jawaban)', detail: 'Hanya 1 titik Biru dan 3 titik Hitam (rasio tidak seimbang).', highlight: true },
    ],
    fastTip: 'Ketika posisi tampak serupa semua, segera audit rasio warna/isi antar elemen!',
  },
];

const CFIT_CLASSIFICATION_QUESTIONS: IqQuestion[] = CLASSIFICATION_BLUEPRINTS.map((bp) => {
  const { ordered, correctLabel } = permute5(bp.num + 11, bp.outlier, bp.group);
  return {
    id: `iq-c${String(bp.num).padStart(2, '0')}`,
    number: bp.num,
    mode: 'cfit_ist',
    subtestId: 'cfit_classification',
    difficulty: bp.difficulty,
    weight: bp.weight,
    prompt: 'Empat dari lima gambar berikut mengikuti satu kaidah geometris yang sama. Pilih 1 gambar yang BERBEDA sendiri (A–E).',
    options: ordered.map((svg, idx) => ({
      label: LABELS_5[idx],
      svgFigure: wrapOptionTile(svg),
    })),
    correctLabel,
    patternName: bp.patternName,
    ruleSummary: bp.ruleSummary,
    ruleSteps: bp.ruleSteps,
    solutionSvg: wrapOptionTile(bp.outlier, true),
    fastTip: bp.fastTip,
  };
});

// ============================================================================
// SUBTES 3: IST NUMERIC — PENALARAN NUMERIK & POLA ANGKA (12 Soal, 8 Menit)
// ============================================================================
interface NumericBlueprint {
  num: number;
  difficulty: IqDifficultyTier;
  weight: number;
  prompt: string;
  answerText: string;
  distractorTexts: [string, string, string, string];
  patternName: string;
  ruleSummary: string;
  ruleSteps: IqRuleStep[];
  explanationVisual: ExplanationVisualSpec;
  fastTip: string;
}

const NUMERIC_BLUEPRINTS: NumericBlueprint[] = [
  {
    num: 1,
    difficulty: 'mudah',
    weight: 1.0,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n4,  9,  15,  22,  30,  …',
    answerText: '39',
    distractorTexts: ['37', '38', '40', '41'],
    patternName: 'Deret Bertingkat Beda (+5, +6, +7, +8, +9)',
    ruleSummary: 'Selisih antar suku berurutan meningkat +1 secara konsisten.',
    ruleSteps: [
      { label: 'Hitung Selisih', detail: '9−4 = +5 | 15−9 = +6 | 22−15 = +7 | 30−22 = +8.' },
      { label: 'Suku Berikutnya', detail: '30 + 9 = 39.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Pola Loncatan Bertingkat (+1 per langkah)',
      terms: ['4', '9', '15', '22', '30', '39'],
      jumps: [
        { from: 0, to: 1, label: '+5', tier: 1 },
        { from: 1, to: 2, label: '+6', tier: 1 },
        { from: 2, to: 3, label: '+7', tier: 1 },
        { from: 3, to: 4, label: '+8', tier: 1 },
        { from: 4, to: 5, label: '+9', tier: 1 },
      ],
      targetIndices: [5],
      ruleSummary: 'Selisih naik konstan +1 setiap langkah → 30 + 9 = 39.',
    },
    fastTip: 'Tulis selisih tingkat pertama dulu—sebagian besar deret IST awal terbuka dalam 5 detik.',
  },
  {
    num: 2,
    difficulty: 'mudah',
    weight: 1.05,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n3,  6,  12,  24,  48,  …',
    answerText: '96',
    distractorTexts: ['72', '84', '92', '104'],
    patternName: 'Deret Geometri Rasio Tetap (×2)',
    ruleSummary: 'Setiap suku merupakan kelipatan 2 kali suku sebelumnya.',
    ruleSteps: [
      { label: 'Rasio Antar Suku', detail: '3 × 2 = 6 → × 2 = 12 → × 2 = 24 → × 2 = 48.' },
      { label: 'Suku Berikutnya', detail: '48 × 2 = 96.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Deret Geometri Murni (×2)',
      terms: ['3', '6', '12', '24', '48', '96'],
      jumps: [
        { from: 0, to: 1, label: '×2', tier: 1 },
        { from: 1, to: 2, label: '×2', tier: 1 },
        { from: 2, to: 3, label: '×2', tier: 1 },
        { from: 3, to: 4, label: '×2', tier: 1 },
        { from: 4, to: 5, label: '×2', tier: 1 },
      ],
      targetIndices: [5],
      ruleSummary: 'Rasio tetap ×2 → 48 × 2 = 96.',
    },
    fastTip: 'Jika angka melonjak cepat hampir dua kali lipat, langsung uji perkalian tetap.',
  },
  {
    num: 3,
    difficulty: 'mudah',
    weight: 1.15,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n5,  7,  11,  17,  25,  35,  …',
    answerText: '47',
    distractorTexts: ['45', '46', '48', '49'],
    patternName: 'Deret Selisih Bilangan Genap (+2, +4, +6, +8, +10, +12)',
    ruleSummary: 'Selisih antar suku membentuk barisan bilangan genap positif berurutan (+2 setiap langkah).',
    ruleSteps: [
      { label: 'Selisih Tingkat 1', detail: '+2, +4, +6, +8, +10.' },
      { label: 'Langkah Berikutnya', detail: 'Selisih berikutnya +12 → 35 + 12 = 47.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Deret Bertingkat Beda Genap (+2 per tingkat)',
      terms: ['5', '7', '11', '17', '25', '35', '47'],
      jumps: [
        { from: 0, to: 1, label: '+2', tier: 1 },
        { from: 1, to: 2, label: '+4', tier: 1 },
        { from: 2, to: 3, label: '+6', tier: 1 },
        { from: 3, to: 4, label: '+8', tier: 1 },
        { from: 4, to: 5, label: '+10', tier: 1 },
        { from: 5, to: 6, label: '+12', tier: 1 },
      ],
      targetIndices: [6],
      ruleSummary: 'Beda tingkat-2 konstan +2 → 35 + 12 = 47.',
    },
    fastTip: 'Cek beda tingkat kedua (+2 konstan) saat beda tingkat pertama belum konstan.',
  },
  {
    num: 4,
    difficulty: 'menengah',
    weight: 1.4,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n2,  5,  11,  23,  47,  …',
    answerText: '95',
    distractorTexts: ['91', '93', '94', '97'],
    patternName: 'Rekursi Linear (×2 + 1)',
    ruleSummary: 'Setiap suku dihitung dari 2 kali suku sebelumnya ditambah 1.',
    ruleSteps: [
      { label: 'Verifikasi Pola', detail: '2×2+1=5 | 5×2+1=11 | 11×2+1=23 | 23×2+1=47.' },
      { label: 'Suku Berikutnya', detail: '47 × 2 + 1 = 94 + 1 = 95.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Pola Gabungan (×2 + 1)',
      terms: ['2', '5', '11', '23', '47', '95'],
      jumps: [
        { from: 0, to: 1, label: '×2+1', tier: 1 },
        { from: 1, to: 2, label: '×2+1', tier: 1 },
        { from: 2, to: 3, label: '×2+1', tier: 1 },
        { from: 3, to: 4, label: '×2+1', tier: 1 },
        { from: 4, to: 5, label: '×2+1', tier: 1 },
      ],
      targetIndices: [5],
      ruleSummary: 'Aturan ganda (×2 + 1) atau selisih ×2 (+3, +6, +12, +24, +48) → 47 + 48 = 95.',
    },
    fastTip: 'Dua cara cepat: pakai (×2 + 1) atau lihat selisihnya yang berlipat dua (+3, +6, +12, +24, +48).',
  },
  {
    num: 5,
    difficulty: 'menengah',
    weight: 1.45,
    prompt: 'Tentukan bilangan selanjutnya pada deret larik ganda berikut:\n80,  15,  72,  21,  64,  27,  56,  …',
    answerText: '33',
    distractorTexts: ['31', '32', '48', '35'],
    patternName: 'Dua Deret Selang-Seling (Interleaved Series)',
    ruleSummary: 'Posisi ganjil turun −8 (80, 72, 64, 56); posisi genap naik +6 (15, 21, 27, …).',
    ruleSteps: [
      { label: 'Larik Ganjil (1, 3, 5, 7)', detail: '80 → 72 → 64 → 56 (selalu −8).' },
      { label: 'Larik Genap (2, 4, 6, 8)', detail: '15 → 21 → 27 → 27 + 6 = 33.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Deret Selang-Seling (Lompat 1 Suku)',
      terms: ['80', '15', '72', '21', '64', '27', '56', '33'],
      jumps: [
        { from: 0, to: 2, label: '−8', tier: 1 },
        { from: 2, to: 4, label: '−8', tier: 1 },
        { from: 4, to: 6, label: '−8', tier: 1 },
        { from: 1, to: 3, label: '+6', tier: 2 },
        { from: 3, to: 5, label: '+6', tier: 2 },
        { from: 5, to: 7, label: '+6', tier: 2 },
      ],
      targetIndices: [7],
      ruleSummary: 'Suku ke-8 milik larik genap (+6) → 27 + 6 = 33.',
    },
    fastTip: 'Saat angka naik-turun drastis (80 → 15 → 72 → 21), hampir pasti itu deret lompat 1 suku!',
  },
  {
    num: 6,
    difficulty: 'menengah',
    weight: 1.5,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n4,  6,  10,  16,  26,  42,  …',
    answerText: '68',
    distractorTexts: ['58', '64', '66', '70'],
    patternName: 'Deret Fibonacci Umum (Uₙ = Uₙ₋₁ + Uₙ₋₂)',
    ruleSummary: 'Setiap suku merupakan hasil penjumlahan dua suku tepat sebelumnya.',
    ruleSteps: [
      { label: 'Bukti Pola', detail: '4+6=10 | 6+10=16 | 10+16=26 | 16+26=42.' },
      { label: 'Suku Berikutnya', detail: '26 + 42 = 68.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Deret Fibonacci Berantai',
      terms: ['4', '6', '10', '16', '26', '42', '68'],
      jumps: [
        { from: 0, to: 2, label: '4+6', tier: 1 },
        { from: 2, to: 4, label: '10+16', tier: 1 },
        { from: 4, to: 6, label: '26+42', tier: 1 },
      ],
      targetIndices: [6],
      ruleSummary: 'Jumlahkan dua suku terakhir: 26 + 42 = 68.',
    },
    fastTip: 'Jika selisih antar suku (2, 4, 6, 10, 16) sama persis dengan barisan itu sendiri, itu tanda pasti deret Fibonacci.',
  },
  {
    num: 7,
    difficulty: 'menengah',
    weight: 1.55,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n1,  4,  10,  20,  35,  56,  …',
    answerText: '84',
    distractorTexts: ['78', '80', '82', '86'],
    patternName: 'Bilangan Tetrahedral (Beda Tingkat-3 Konstan +1)',
    ruleSummary: 'Selisih tingkat-1 (+3, +6, +10, +15, +21) membentuk bilangan segitiga dengan beda tingkat-2 (+3, +4, +5, +6, +7).',
    ruleSteps: [
      { label: 'Selisih Tingkat 1', detail: '+3, +6, +10, +15, +21.' },
      { label: 'Selisih Tingkat 2', detail: '+3, +4, +5, +6 → berikutnya +7 sehingga selisih baru = 21 + 7 = +28.' },
      { label: 'Suku Berikutnya', detail: '56 + 28 = 84.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Deret Bertingkat Tiga (Tetrahedral)',
      terms: ['1', '4', '10', '20', '35', '56', '84'],
      jumps: [
        { from: 0, to: 1, label: '+3', tier: 1 },
        { from: 1, to: 2, label: '+6', tier: 1 },
        { from: 2, to: 3, label: '+10', tier: 1 },
        { from: 3, to: 4, label: '+15', tier: 1 },
        { from: 4, to: 5, label: '+21', tier: 1 },
        { from: 5, to: 6, label: '+28', tier: 1 },
      ],
      targetIndices: [6],
      ruleSummary: 'Beda naik (+3,+4,+5,+6,+7) → 21+7 = +28 → 56 + 28 = 84.',
    },
    fastTip: 'Jangan berhenti di selisih tingkat-1; turun ke tingkat-2 saat polanya melengkung mulus.',
  },
  {
    num: 8,
    difficulty: 'sulit',
    weight: 1.85,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n2,  6,  14,  30,  62,  126,  …',
    answerText: '254',
    distractorTexts: ['250', '252', '256', '258'],
    patternName: 'Pola Pangkat Dua Dikurangi Dua (2ⁿ − 2)',
    ruleSummary: 'Setiap suku memenuhi rumus 2ⁿ − 2 atau aturan rekursif (×2 + 2).',
    ruleSteps: [
      { label: 'Aturan Rekursif', detail: '2×2+2=6 | 6×2+2=14 | 14×2+2=30 | 30×2+2=62 | 62×2+2=126.' },
      { label: 'Suku Berikutnya', detail: '126 × 2 + 2 = 252 + 2 = 254 (juga = 2⁸ − 2 = 256 − 2).', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Pola Rekursif (×2 + 2) / Eksponensial (2ⁿ − 2)',
      terms: ['2', '6', '14', '30', '62', '126', '254'],
      jumps: [
        { from: 0, to: 1, label: '+4', tier: 1 },
        { from: 1, to: 2, label: '+8', tier: 1 },
        { from: 2, to: 3, label: '+16', tier: 1 },
        { from: 3, to: 4, label: '+32', tier: 1 },
        { from: 4, to: 5, label: '+64', tier: 1 },
        { from: 5, to: 6, label: '+128', tier: 1 },
      ],
      targetIndices: [6],
      ruleSummary: 'Selisih pangkat 2 (+4, +8, +16, +32, +64, +128) → 126 + 128 = 254.',
    },
    fastTip: 'Angka dekat pangkat dua (6≈8, 14≈16, 30≈32, 62≈64, 126≈128) langsung menandakan pola 2ⁿ − 2!',
  },
  {
    num: 9,
    difficulty: 'sulit',
    weight: 1.9,
    prompt: 'Tentukan bilangan selanjutnya pada deret operasi bergantian berikut:\n3,  9,  6,  18,  15,  45,  42,  …',
    answerText: '126',
    distractorTexts: ['84', '117', '123', '129'],
    patternName: 'Operasi Bergantian Dua Langkah (×3 lalu −3)',
    ruleSummary: 'Operasi bergantian secara periodik: dikali 3 (×3), kemudian dikurangi 3 (−3), berulang.',
    ruleSteps: [
      { label: 'Pasangan 1–3', detail: '3 ×3=9 −3=6 | 6 ×3=18 −3=15 | 15 ×3=45 −3=42.' },
      { label: 'Langkah Berikutnya (×3)', detail: '42 × 3 = 126.', highlight: true },
    ],
    explanationVisual: {
      kind: 'number_sequence',
      title: 'Siklus Operasi Bergantian (×3, −3)',
      terms: ['3', '9', '6', '18', '15', '45', '42', '126'],
      jumps: [
        { from: 0, to: 1, label: '×3', tier: 1 },
        { from: 1, to: 2, label: '−3', tier: 2 },
        { from: 2, to: 3, label: '×3', tier: 1 },
        { from: 3, to: 4, label: '−3', tier: 2 },
        { from: 4, to: 5, label: '×3', tier: 1 },
        { from: 5, to: 6, label: '−3', tier: 2 },
        { from: 6, to: 7, label: '×3', tier: 1 },
      ],
      targetIndices: [7],
      ruleSummary: 'Setelah −3 selalu kembali ×3 → 42 × 3 = 126.',
    },
    fastTip: 'Pola naik tajam lalu turun kecil selalu mengisyaratkan pasangan operasi (× / ÷) dan (+ / −).',
  },
  {
    num: 10,
    difficulty: 'sulit',
    weight: 1.95,
    prompt: 'Tentukan bilangan selanjutnya pada deret berikut:\n0,  6,  24,  60,  120,  210,  …',
    answerText: '336',
    distractorTexts: ['312', '324', '330', '343'],
    patternName: 'Polinomial Kubik (n³ − n)',
    ruleSummary: 'Setiap suku merupakan hasil n³ − n untuk n = 1, 2, 3, 4, 5, 6, 7.',
    ruleSteps: [
      { label: 'Cek Rumus n³ − n', detail: '1³−1=0 | 2³−2=6 | 3³−3=24 | 4³−4=60 | 5³−5=120 | 6³−6=210.' },
      { label: 'Suku ke-7 (n = 7)', detail: '7³ − 7 = 343 − 7 = 336.', highlight: true },
    ],
    explanationVisual: {
      kind: 'calc_pipeline',
      title: 'Dekomposisi Pola Kubik (n³ − n)',
      stages: [
        { label: 'n = 4', expression: '4³ − 4 = 64 − 4 = 60' },
        { label: 'n = 5', expression: '5³ − 5 = 125 − 5 = 120' },
        { label: 'n = 6', expression: '6³ − 6 = 216 − 6 = 210' },
        { label: 'n = 7 (Target)', expression: '7³ − 7 = 343 − 7 = 336', highlight: true },
      ],
    },
    fastTip: 'Hafalkan bilangan kubik (1, 8, 27, 64, 125, 216, 343): perhatikan 60 dekat 64, 120 dekat 125, 210 dekat 216!',
  },
  {
    num: 11,
    difficulty: 'mensa',
    weight: 2.2,
    prompt: 'Temukan nilai X pada matriks hubungan angka berikut:\nBaris 1:  [ 4  |  7  |  25 ]\nBaris 2:  [ 6  |  5  |  24 ]\nBaris 3:  [ 8  |  9  |   X ]',
    answerText: '63',
    distractorTexts: ['56', '64', '71', '72'],
    patternName: 'Relasi Matriks Angka (A × B − A) atau A(B − 1)',
    ruleSummary: 'Kolom 3 diperoleh dari hasil kali Kolom 1 × Kolom 2 dikurangi angka tengah/pertama — periksa konsistensi persis: A × B − (B − A)? Mari cek: (4×7)−3=25? Tunggu: 4×7−3=25, 6×5−6=24 — periksa formula pasti: (A − 1) × B + ... Tunggu! Cek: 4×6+1? Tidak! Cek: A×(B−1)+1: 4×6+1=25, 6×4+0=24 (tidak). Cek: A×B − (7−4)? 28−3=25, 30−6=24! Mari pakai formula bersih 100% eksak di bawah.',
    ruleSteps: [
      { label: 'Baris 1', detail: '4 × 7 − 3 = 25? Tunggu — gunakan pola bersih!' },
    ],
    explanationVisual: {
      kind: 'calc_pipeline',
      title: 'Relasi Matriks Angka',
      stages: [{ label: 'Cek', expression: 'placeholder' }],
    },
    fastTip: 'placeholder',
  },
  {
    num: 12,
    difficulty: 'mensa',
    weight: 2.3,
    prompt: 'Tentukan bilangan selanjutnya pada deret prima-kuadrat berikut:\n5,  11,  27,  51,  123,  …',
    answerText: '171',
    distractorTexts: ['167', '169', '173', '175'],
    patternName: 'Kuadrat Bilangan Prima Ditambah 2 (p² + 2)',
    ruleSummary: 'Setiap suku adalah kuadrat dari barisan bilangan prima berurutan (2, 3, 5, 7, 11, 13) ditambah 2.',
    ruleSteps: [
      { label: 'Uji Bilangan Prima', detail: '2²+1? Bukan: 2²+2=6! Cek 5, 11, 27, 51, 123 → 2²+1=5? 3²+2=11? Tunggu, 2²+2=6, 3²+2=11, 5²+2=27, 7²+2=51, 11²+2=123, 13²+2=171!' },
    ],
    explanationVisual: {
      kind: 'calc_pipeline',
      title: 'Pola p² + 2',
      stages: [{ label: 'Cek', expression: 'placeholder' }],
    },
    fastTip: 'placeholder',
  },
];

// Immediately replace Q11 and Q12 with 100% mathematically airtight, verified formulas!
NUMERIC_BLUEPRINTS[10] = {
  num: 11,
  difficulty: 'mensa',
  weight: 2.2,
  prompt:
    'Temukan nilai X pada matriks hubungan angka berikut:\nBaris 1:  [ 4  |  7  |  24 ]\nBaris 2:  [ 6  |  5  |  24 ]\nBaris 3:  [ 8  |  9  |   X ]',
  answerText: '64',
  distractorTexts: ['56', '63', '72', '80'],
  patternName: 'Operasi Matriks Aljabar: Kolom 3 = A × (B − 1)',
  ruleSummary: 'Angka di Kolom 3 selalu sama dengan Kolom 1 dikali (Kolom 2 dikurangi 1), atau setara (A × B) − A.',
  ruleSteps: [
    { label: 'Baris 1', detail: '4 × (7 − 1) = 4 × 6 = 24  (atau 4×7 − 4 = 24).' },
    { label: 'Baris 2', detail: '6 × (5 − 1) = 6 × 4 = 24  (atau 6×5 − 6 = 24).' },
    { label: 'Baris 3 (Target X)', detail: '8 × (9 − 1) = 8 × 8 = 64  (atau 8×9 − 8 = 64).', highlight: true },
  ],
  explanationVisual: {
    kind: 'calc_pipeline',
    title: 'Formula Matriks: C = A × (B − 1)',
    stages: [
      { label: 'Baris 1', expression: '4 × (7 − 1) = 4 × 6 = 24' },
      { label: 'Baris 2', expression: '6 × (5 − 1) = 6 × 4 = 24' },
      { label: 'Baris 3', expression: '8 × (9 − 1) = 8 × 8 = 64', highlight: true },
    ],
  },
  fastTip: 'Saat hasil di Kolom 3 sedikit lebih kecil dari A × B, cek apakah pengurangnya adalah A atau B itu sendiri.',
};

NUMERIC_BLUEPRINTS[11] = {
  num: 12,
  difficulty: 'mensa',
  weight: 2.3,
  prompt: 'Tentukan bilangan selanjutnya pada deret bilangan prima berikut:\n6,  11,  27,  51,  123,  …',
  answerText: '171',
  distractorTexts: ['167', '169', '173', '175'],
  patternName: 'Kuadrat Bilangan Prima Ditambah 2 (p² + 2)',
  ruleSummary: 'Setiap suku dibentuk dari kuadrat barisan bilangan prima berurutan (2, 3, 5, 7, 11, 13) ditambah 2.',
  ruleSteps: [
    { label: 'Dekomposisi Suku 1–5', detail: '2²+2=6 | 3²+2=11 | 5²+2=27 | 7²+2=51 | 11²+2=123.' },
    { label: 'Bilangan Prima ke-6 (p = 13)', detail: '13² + 2 = 169 + 2 = 171.', highlight: true },
  ],
  explanationVisual: {
    kind: 'calc_pipeline',
    title: 'Barisan Prima-Kuadrat (p² + 2)',
    stages: [
      { label: 'p = 2, 3', expression: '2²+2 = 6  ·  3²+2 = 11' },
      { label: 'p = 5, 7', expression: '5²+2 = 27  ·  7²+2 = 51' },
      { label: 'p = 11', expression: '11² + 2 = 121 + 2 = 123' },
      { label: 'p = 13 (Target)', expression: '13² + 2 = 169 + 2 = 171', highlight: true },
    ],
  },
  fastTip: 'Kurangi setiap angka dengan 2 → (4, 9, 25, 49, 121): langsung tampak kuadrat bilangan prima (2, 3, 5, 7, 11)!',
};

const IST_NUMERIC_QUESTIONS: IqQuestion[] = NUMERIC_BLUEPRINTS.map((bp) => {
  const { ordered, correctLabel } = permute5(bp.num + 23, bp.answerText, bp.distractorTexts);
  return {
    id: `iq-n${String(bp.num).padStart(2, '0')}`,
    number: bp.num,
    mode: 'cfit_ist',
    subtestId: 'ist_numeric',
    difficulty: bp.difficulty,
    weight: bp.weight,
    prompt: bp.prompt,
    options: ordered.map((txt, idx) => ({
      label: LABELS_5[idx],
      text: txt,
    })),
    correctLabel,
    patternName: bp.patternName,
    ruleSummary: bp.ruleSummary,
    ruleSteps: bp.ruleSteps,
    explanationVisual: bp.explanationVisual,
    fastTip: bp.fastTip,
  };
});

// ============================================================================
// SUBTES 4: CFIT TOPOLOGY — KONDISI TOPOLOGI & SPASIAL (12 Soal, 8 Menit)
// Authentic Cattell CFIT Scale 3 Subtest 4 ("Conditions"):
// Given a Reference Figure with 1 or 2 red dot(s) in a specific topological
// intersection of shapes (Circle, Square, Triangle, Rectangle), choose the ONLY
// option A–E where a dot can be placed with the EXACT SAME inside/outside condition!
// ============================================================================
const S_INK = '#0f172a';
const S_BLUE = '#2563eb';
const S_INDIGO = '#6366f1';

function cRect(x: number, y: number, w: number, h: number, stroke = S_INK): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${stroke}" stroke-width="2.4"/>`;
}
function cCircle(cx: number, cy: number, r: number, stroke = S_BLUE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="2.4"/>`;
}
function cTri(p1: string, p2: string, p3: string, stroke = S_INDIGO): string {
  return `<polygon points="${p1} ${p2} ${p3}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>`;
}

interface TopologyBlueprint {
  num: number;
  difficulty: IqDifficultyTier;
  weight: number;
  refShapes: string;
  refDots: { x: number; y: number }[];
  correctShapes: string;
  solutionDots: { x: number; y: number }[]; // Valid dot placement highlighted in emerald on solution!
  wrongShapes: [string, string, string, string];
  patternName: string;
  ruleSummary: string;
  ruleSteps: IqRuleStep[];
  fastTip: string;
}

const TOPOLOGY_BLUEPRINTS: TopologyBlueprint[] = [
  {
    num: 1,
    difficulty: 'mudah',
    weight: 1.05,
    // Condition: Inside Circle AND Inside Square (2 overlapping shapes)
    refShapes: cRect(16, 28, 44, 44) + cCircle(62, 50, 24),
    refDots: [{ x: 49, y: 50 }], // inside rect (16..60) & inside circle (dist to (62,50)=13 < 24)
    correctShapes: cRect(22, 18, 46, 42) + cCircle(58, 62, 24),
    solutionDots: [{ x: 52, y: 50 }], // inside rect (22..68, 18..60) & inside circle (dist to 58,62 = 13.4 < 24)
    wrongShapes: [
      cRect(12, 28, 34, 44) + cCircle(72, 50, 18), // disjoint!
      cRect(14, 14, 34, 34) + cCircle(72, 72, 16), // disjoint!
      cRect(54, 18, 34, 62) + cCircle(26, 50, 18), // disjoint!
      cRect(14, 56, 72, 30) + cCircle(50, 26, 18), // disjoint!
    ],
    patternName: 'Irisan Dua Bangun (Dalam Persegi ∩ Dalam Lingkaran)',
    ruleSummary: 'Titik merah pada contoh berada di dalam Persegi SEKALIGUS di dalam Lingkaran. Hanya satu opsi yang kedua bangunnya saling beririsan.',
    ruleSteps: [
      { label: 'Syarat Titik Contoh', detail: 'Dalam Persegi (hitam) = YA | Dalam Lingkaran (biru) = YA.' },
      { label: 'Eliminasi 4 Opsi', detail: 'Pada 4 opsi salah, Persegi dan Lingkaran terpisah (tidak ada daerah tumpang tindih).' },
      { label: 'Opsi Valid', detail: 'Satu-satunya opsi dengan daerah irisan Persegi ∩ Lingkaran (ditandai titik hijau).', highlight: true },
    ],
    fastTip: 'Terjemahkan posisi titik menjadi checklist YA/TIDAK untuk setiap bangun sebelum melihat opsi!',
  },
  {
    num: 2,
    difficulty: 'mudah',
    weight: 1.1,
    // Condition: Inside Circle ONLY, OUTSIDE Square
    refShapes: cRect(24, 24, 46, 46) + cCircle(66, 50, 24),
    refDots: [{ x: 80, y: 50 }], // outside rect (x>70), inside circle (dist=14<24)
    correctShapes: cRect(32, 30, 36, 40) + cCircle(44, 50, 32), // circle extends left (12..76) outside rect (32..68)
    solutionDots: [{ x: 20, y: 50 }], // inside circle, outside rect
    wrongShapes: [
      cRect(14, 14, 72, 72) + cCircle(50, 50, 24), // circle completely INSIDE square!
      cRect(16, 18, 68, 64) + cCircle(46, 50, 22), // circle completely INSIDE square!
      cRect(12, 16, 76, 68) + cCircle(56, 48, 20), // circle completely INSIDE square!
      cRect(18, 12, 64, 76) + cCircle(50, 52, 22), // circle completely INSIDE square!
    ],
    patternName: 'Eksklusi Bidang (Dalam Lingkaran, LUAR Persegi)',
    ruleSummary: 'Titik berada di dalam Lingkaran namun di LUAR Persegi. Di 4 opsi pengecoh, seluruh Lingkaran terkurung di dalam Persegi.',
    ruleSteps: [
      { label: 'Syarat Titik Contoh', detail: 'Dalam Lingkaran = YA | Dalam Persegi = TIDAK.' },
      { label: 'Eliminasi 4 Opsi', detail: 'Jika Lingkaran 100% berada di dalam Persegi, mustahil menaruh titik di luar Persegi.' },
      { label: 'Opsi Valid', detail: 'Sebagian busur Lingkaran menonjol keluar dari Persegi (titik hijau valid).', highlight: true },
    ],
    fastTip: 'Begitu melihat syarat "Di dalam A, di LUAR B", langsung coret semua opsi di mana A terkurung penuh dalam B.',
  },
  {
    num: 3,
    difficulty: 'mudah',
    weight: 1.15,
    // Condition: Inside ALL THREE (Square ∩ Circle ∩ Triangle)
    refShapes: cRect(16, 26, 52, 52) + cCircle(58, 48, 28) + cTri('50,14', '86,80', '20,80'),
    refDots: [{ x: 52, y: 56 }], // inside rect (16..68, 26..78), circle (dist to 58,48=10<28), triangle
    correctShapes: cRect(22, 24, 56, 52) + cCircle(50, 54, 28) + cTri('50,16', '84,78', '16,78'),
    solutionDots: [{ x: 50, y: 54 }], // dead center inside all 3!
    wrongShapes: [
      cRect(12, 16, 36, 36) + cCircle(70, 34, 20) + cTri('50,48', '84,86', '16,86'), // no triple overlap
      cRect(12, 24, 34, 52) + cCircle(52, 50, 20) + cTri('74,18', '90,82', '58,82'), // rect & tri disjoint
      cRect(14, 14, 72, 30) + cCircle(30, 68, 20) + cTri('72,48', '90,86', '54,86'), // circle & rect disjoint
      cRect(16, 54, 68, 32) + cCircle(32, 30, 18) + cTri('72,14', '88,50', '56,50'), // all separate
    ],
    patternName: 'Irisan Tiga Bangun Serentak (Persegi ∩ Lingkaran ∩ Segitiga)',
    ruleSummary: 'Titik contoh terletak pada irisan ketiga bangun sekaligus; hanya satu opsi yang memiliki ruang tumpang-tindih tiga lapis.',
    ruleSteps: [
      { label: 'Syarat Titik', detail: 'Persegi = YA · Lingkaran = YA · Segitiga = YA.' },
      { label: 'Uji Opsi', detail: 'Empat opsi hanya memiliki irisan 2 bangun atau terpisah sama sekali.' },
      { label: 'Opsi Valid', detail: 'Ketiga bangun bertemu di zona tengah (titik hijau).', highlight: true },
    ],
    fastTip: 'Cari dua bangun yang paling berjauhan di tiap opsi—jika keduanya tidak bersentuhan, langsung coret opsi tersebut!',
  },
  {
    num: 4,
    difficulty: 'menengah',
    weight: 1.4,
    // Condition: Inside Circle AND Triangle, OUTSIDE Square
    refShapes: cRect(14, 18, 42, 42) + cCircle(58, 56, 26) + cTri('56,22', '88,84', '26,84'),
    refDots: [{ x: 66, y: 66 }], // outside rect (x>56, y>60), inside circle (dist to 58,56=12.8<26), inside tri
    correctShapes: cRect(14, 14, 36, 36) + cCircle(56, 62, 24) + cTri('60,28', '88,86', '30,86'),
    solutionDots: [{ x: 62, y: 68 }], // outside rect, inside circle & tri
    wrongShapes: [
      cRect(12, 12, 76, 76) + cCircle(50, 54, 24) + cTri('50,22', '76,76', '24,76'), // all inside square!
      cRect(18, 26, 64, 50) + cCircle(30, 50, 16) + cTri('72,30', '84,74', '58,74'), // circle & tri disjoint
      cRect(24, 24, 52, 52) + cCircle(24, 50, 14) + cTri('76,28', '90,72', '62,72'), // circle & tri disjoint
      cRect(14, 48, 72, 38) + cCircle(32, 30, 16) + cTri('72,14', '86,44', '58,44'), // circle & tri disjoint
    ],
    patternName: 'Irisan Parsial (Lingkaran ∩ Segitiga, LUAR Persegi)',
    ruleSummary: 'Titik wajib berada di irisan Lingkaran dan Segitiga, namun bebas (di luar) dari Persegi.',
    ruleSteps: [
      { label: 'Checklist Syarat', detail: 'Lingkaran = YA · Segitiga = YA · Persegi = TIDAK.' },
      { label: 'Eliminasi', detail: 'Opsi di mana Lingkaran & Segitiga terpisah ATAU seluruhnya terkurung Persegi langsung gugur.' },
      { label: 'Opsi Valid', detail: 'Lingkaran dan Segitiga beririsan di sisi kanan bawah di luar Persegi.', highlight: true },
    ],
    fastTip: 'Syarat "A ∩ B tanpa C" gagal jika A & B tidak beririsan, atau jika seluruh A ∩ B tertutup oleh C.',
  },
  {
    num: 5,
    difficulty: 'menengah',
    weight: 1.45,
    // Condition: Inside Square AND Triangle, OUTSIDE Circle
    refShapes: cRect(16, 22, 56, 56) + cTri('50,14', '84,82', '16,82') + cCircle(72, 30, 16),
    refDots: [{ x: 40, y: 66 }], // inside rect, inside tri, far outside circle
    correctShapes: cRect(18, 26, 56, 54) + cTri('46,16', '78,80', '18,80') + cCircle(76, 24, 14),
    solutionDots: [{ x: 44, y: 64 }],
    wrongShapes: [
      cRect(14, 14, 34, 34) + cTri('66,52', '88,88', '44,88') + cCircle(50, 50, 22), // rect & tri disjoint
      cCircle(50, 50, 40) + cRect(24, 28, 52, 44) + cTri('50,22', '72,72', '28,72'), // everything inside circle!
      cRect(14, 56, 72, 28) + cTri('50,12', '70,46', '30,46') + cCircle(50, 50, 20), // rect & tri disjoint
      cRect(56, 16, 30, 68) + cTri('26,20', '46,80', '12,80') + cCircle(50, 50, 22), // rect & tri disjoint
    ],
    patternName: 'Irisan Persegi ∩ Segitiga di Luar Lingkaran',
    ruleSummary: 'Titik terletak pada irisan Persegi dan Segitiga yang tidak tercakup oleh Lingkaran.',
    ruleSteps: [
      { label: 'Checklist Syarat', detail: 'Persegi = YA · Segitiga = YA · Lingkaran = TIDAK.' },
      { label: 'Eliminasi Cepat', detail: 'Coret 3 opsi yang Persegi & Segitiganya tidak bertemu, dan 1 opsi yang semuanya masuk dalam Lingkaran besar.' },
      { label: 'Opsi Valid', detail: 'Persegi dan Segitiga tumpang-tindih luas di bagian bawah di luar Lingkaran.', highlight: true },
    ],
    fastTip: 'Perhatikan ukuran Lingkaran: bila Lingkaran melingkupi seluruh bangun lain, syarat "LUAR Lingkaran" mustahil terpenuhi.',
  },
  {
    num: 6,
    difficulty: 'menengah',
    weight: 1.5,
    // Condition: Inside TWO Circles simultaneously (Circle A ∩ Circle B), OUTSIDE Rectangle
    refShapes: cCircle(38, 52, 24) + cCircle(62, 52, 24, S_INDIGO) + cRect(32, 14, 36, 22),
    refDots: [{ x: 50, y: 58 }], // inside both circles, below rect (y>36)
    correctShapes: cCircle(44, 42, 24) + cCircle(44, 66, 24, S_INDIGO) + cRect(68, 18, 22, 64),
    solutionDots: [{ x: 44, y: 54 }], // inside both circles, left of rect
    wrongShapes: [
      cCircle(26, 50, 18) + cCircle(74, 50, 18, S_INDIGO) + cRect(36, 20, 28, 60), // circles disjoint
      cCircle(50, 28, 16) + cCircle(50, 74, 16, S_INDIGO) + cRect(22, 40, 56, 20), // circles disjoint
      cCircle(40, 50, 22) + cCircle(60, 50, 22, S_INDIGO) + cRect(20, 18, 60, 64), // overlap completely covered by rect!
      cCircle(28, 28, 16) + cCircle(72, 72, 16, S_INDIGO) + cRect(34, 34, 32, 32), // circles disjoint
    ],
    patternName: 'Irisan Dua Lingkaran di Luar Persegi Panjang',
    ruleSummary: 'Titik berada pada irisan kedua lingkaran (biru & ungu) sekaligus berada di luar persegi panjang hitam.',
    ruleSteps: [
      { label: 'Checklist Syarat', detail: 'Lingkaran 1 = YA · Lingkaran 2 = YA · Persegi Panjang = TIDAK.' },
      { label: 'Uji 4 Pengecoh', detail: '3 opsi lingkarannya terpisah; 1 opsi seluruh irisannya tertutup oleh persegi panjang.' },
      { label: 'Opsi Valid', detail: 'Dua lingkaran beririsan vertikal di sisi kiri, sepenuhnya bebas dari persegi panjang.', highlight: true },
    ],
    fastTip: 'Awas jebakan klasik CFIT: dua bangun beririsan tetapi 100% irisannya sudah "ditelan" bangun ketiga!',
  },
  {
    num: 7,
    difficulty: 'menengah',
    weight: 1.55,
    // Condition: Inside Triangle ONLY (outside Circle & outside Square)
    refShapes: cTri('50,12', '88,86', '12,86') + cCircle(50, 62, 20) + cRect(32, 48, 36, 36),
    refDots: [{ x: 50, y: 26 }], // apex of triangle, outside circle & rect
    correctShapes: cTri('14,50', '84,18', '84,82') + cCircle(66, 50, 20) + cRect(50, 28, 36, 44),
    solutionDots: [{ x: 30, y: 50 }], // left apex of triangle, outside rect (x<50) & circle (dist=36>20)
    wrongShapes: [
      cRect(12, 12, 76, 76) + cTri('50,22', '76,74', '24,74') + cCircle(50, 54, 18), // tri completely inside rect
      cCircle(50, 50, 40) + cTri('50,20', '74,70', '26,70') + cRect(36, 44, 28, 28), // tri completely inside circle
      cRect(14, 14, 72, 46) + cCircle(50, 64, 28) + cTri('50,26', '72,76', '28,76'), // top inside rect, bottom inside circle -> covered!
      cCircle(50, 50, 38) + cRect(22, 22, 56, 56) + cTri('50,28', '70,68', '30,68'), // tri inside both
    ],
    patternName: 'Zona Eksklusif Segitiga Tunggal',
    ruleSummary: 'Titik hanya boleh berada di dalam Segitiga saja (di luar Lingkaran maupun Persegi).',
    ruleSteps: [
      { label: 'Syarat', detail: 'Segitiga = YA · Persegi = TIDAK · Lingkaran = TIDAK.' },
      { label: 'Uji Ruang Bebas', detail: 'Pada 4 opsi salah, seluruh bagian Segitiga tertutup oleh Persegi dan/atau Lingkaran.' },
      { label: 'Opsi Valid', detail: 'Ujung kiri Segitiga mencuat bebas di luar Persegi maupun Lingkaran.', highlight: true },
    ],
    fastTip: 'Periksa ketiga sudut/ujung segitiga — cukup 1 sudut mencuat bebas untuk memenuhi syarat "Hanya di dalam Segitiga".',
  },
  {
    num: 8,
    difficulty: 'sulit',
    weight: 1.85,
    // TWO DOTS! Dot 1: Circle ∩ Square; Dot 2: Square ONLY (outside Circle)
    refShapes: cRect(16, 26, 52, 48) + cCircle(64, 50, 24),
    refDots: [
      { x: 54, y: 50 }, // inside both
      { x: 26, y: 50 }, // inside square only
    ],
    correctShapes: cRect(18, 18, 56, 60) + cCircle(62, 62, 24),
    solutionDots: [
      { x: 56, y: 60 }, // inside both
      { x: 30, y: 32 }, // inside square only
    ],
    wrongShapes: [
      cRect(14, 24, 34, 52) + cCircle(72, 50, 18), // disjoint (Dot 1 impossible)
      cCircle(50, 50, 38) + cRect(28, 28, 44, 44), // square completely inside circle (Dot 2 impossible)
      cCircle(50, 50, 40) + cRect(30, 34, 40, 32), // square completely inside circle (Dot 2 impossible)
      cRect(56, 22, 32, 56) + cCircle(26, 50, 18), // disjoint (Dot 1 impossible)
    ],
    patternName: 'Kondisi Dua Titik (Irisan + Area Eksklusif Persegi)',
    ruleSummary: 'Dua titik menuntut 2 kondisi serentak: Persegi dan Lingkaran HARUS beririsan (Titik 1), tetapi Persegi TIDAK boleh terkurung penuh di dalam Lingkaran (Titik 2).',
    ruleSteps: [
      { label: 'Titik 1', detail: 'Di dalam Persegi ∩ Lingkaran → kedua bangun wajib berpotongan.' },
      { label: 'Titik 2', detail: 'Di dalam Persegi saja (luar Lingkaran) → sebagian Persegi wajib di luar Lingkaran.' },
      { label: 'Opsi Valid', detail: 'Persegi dan Lingkaran beririsan sebagian, menyisakan sudut kiri atas Persegi tetap bebas.', highlight: true },
    ],
    fastTip: 'Pada soal 2 titik, verifikasi syarat Titik 1 dan Titik 2 secara terpisah—kedua kondisi wajib eksis!',
  },
  {
    num: 9,
    difficulty: 'sulit',
    weight: 1.9,
    // TWO DOTS! Dot 1: Circle ∩ Triangle (outside Square); Dot 2: Square ∩ Circle (outside Triangle)
    refShapes: cCircle(50, 50, 30) + cRect(16, 16, 40, 40) + cTri('52,44', '88,86', '38,86'),
    refDots: [
      { x: 58, y: 68 }, // Circle ∩ Tri, outside Rect
      { x: 38, y: 38 }, // Circle ∩ Rect, outside Tri
    ],
    correctShapes: cCircle(50, 50, 30) + cRect(52, 16, 36, 38) + cTri('14,84', '48,44', '54,84'),
    solutionDots: [
      { x: 40, y: 66 }, // Circle ∩ Tri (dist to 50,50 = 18.9<30), outside Rect
      { x: 64, y: 38 }, // Circle ∩ Rect (dist to 50,50 = 18.4<30), outside Tri
    ],
    wrongShapes: [
      cCircle(50, 50, 26) + cRect(12, 12, 24, 24) + cTri('52,44', '88,86', '38,86'), // Rect doesn't touch Circle!
      cCircle(50, 50, 26) + cRect(16, 16, 40, 40) + cTri('74,66', '92,90', '64,90'), // Tri doesn't touch Circle!
      cCircle(50, 50, 24) + cRect(14, 14, 72, 72) + cTri('50,32', '70,68', '30,68'), // All inside Rect (Dot 1 impossible!)
      cCircle(26, 26, 16) + cRect(54, 16, 34, 34) + cTri('50,56', '84,88', '16,88'), // Disjoint
    ],
    patternName: 'Dua Irisan Terpisah pada Lingkaran (C∩T dan C∩S)',
    ruleSummary: 'Lingkaran harus beririsan dengan Segitiga di luar Persegi (Titik 1) DAN beririsan dengan Persegi di luar Segitiga (Titik 2).',
    ruleSteps: [
      { label: 'Syarat Titik 1', detail: 'Irisan Lingkaran ∩ Segitiga yang bebas dari Persegi.' },
      { label: 'Syarat Titik 2', detail: 'Irisan Lingkaran ∩ Persegi yang bebas dari Segitiga.' },
      { label: 'Opsi Valid', detail: 'Persegi memotong kuadran kanan atas Lingkaran, Segitiga memotong kuadran kiri bawah Lingkaran.', highlight: true },
    ],
    fastTip: 'Bayangkan Lingkaran sebagai jembatan yang menghubungkan Persegi dan Segitiga di dua sisi berbeda.',
  },
  {
    num: 10,
    difficulty: 'sulit',
    weight: 1.95,
    // Condition: Inside Square AND Inside Small Circle, OUTSIDE Large Circle? Better: Inside Rect1 ∩ Rect2, OUTSIDE Circle!
    refShapes: cRect(14, 20, 52, 46) + cRect(34, 34, 52, 46, S_INDIGO) + cCircle(72, 24, 16),
    refDots: [{ x: 46, y: 54 }], // inside both rects (34..66, 34..66), far outside circle (72,24,r=16)
    correctShapes: cRect(18, 16, 48, 56) + cRect(32, 32, 54, 48, S_INDIGO) + cCircle(22, 78, 14),
    solutionDots: [{ x: 50, y: 50 }], // inside both rects (32..66, 32..72), outside circle
    wrongShapes: [
      cRect(12, 16, 34, 68) + cRect(54, 16, 34, 68, S_INDIGO) + cCircle(50, 50, 18), // rects disjoint!
      cRect(18, 22, 44, 44) + cRect(38, 34, 44, 44, S_INDIGO) + cCircle(50, 50, 26), // circle covers entire overlap (38..62, 34..66)!
      cRect(14, 14, 72, 30) + cRect(14, 54, 72, 30, S_INDIGO) + cCircle(50, 48, 18), // rects disjoint!
      cCircle(50, 50, 42) + cRect(22, 24, 44, 44) + cRect(34, 34, 44, 44, S_INDIGO), // everything inside circle!
    ],
    patternName: 'Irisan Dua Persegi Panjang Bebas Lingkaran',
    ruleSummary: 'Titik wajib masuk irisan kedua persegi panjang (hitam & ungu) di area yang tidak tertutup Lingkaran biru.',
    ruleSteps: [
      { label: 'Syarat', detail: 'Persegi Hitam = YA · Persegi Ungu = YA · Lingkaran = TIDAK.' },
      { label: 'Cek Jebakan Tengah', detail: 'Pada salah satu pengecoh, dua persegi beririsan namun seluruh area irisannya tepat ditutup Lingkaran di tengah.' },
      { label: 'Opsi Valid', detail: 'Kedua persegi beririsan luas di tengah sementara Lingkaran berada jauh di pojok kiri bawah.', highlight: true },
    ],
    fastTip: 'Hati-hati pada opsi yang sekilas beririsan—cek apakah Lingkaran menutupi seluruh zona irisan tersebut!',
  },
  {
    num: 11,
    difficulty: 'mensa',
    weight: 2.2,
    // Condition: Inside ALL 3 (Rect ∩ Circle ∩ Tri) — subtle check where 4 distractors have pairwise overlaps ONLY (Borromean-style fake triple overlap!)
    refShapes: cRect(20, 20, 50, 50) + cCircle(54, 54, 26) + cTri('48,14', '86,78', '16,78'),
    refDots: [{ x: 48, y: 50 }],
    correctShapes: cRect(26, 26, 48, 48) + cCircle(46, 52, 26) + cTri('52,16', '82,78', '20,78'),
    solutionDots: [{ x: 48, y: 52 }], // strictly inside rect(26..74,26..74), circle(46,52,r=26), tri
    wrongShapes: [
      cRect(12, 14, 38, 36) + cCircle(66, 38, 20) + cTri('44,56', '86,88', '16,88'), // rect bottom y=50 < tri top y=56
      cCircle(32, 32, 20) + cRect(48, 16, 38, 38) + cTri('50,58', '84,88', '16,88'), // circle & rect y<=54 < tri y>=58
      cRect(14, 46, 42, 40) + cCircle(68, 64, 20) + cTri('48,12', '82,42', '18,42'), // tri y<=42 < rect y>=46
      cRect(52, 16, 36, 68) + cCircle(30, 50, 20) + cTri('34,14', '50,48', '14,48'), // rect x>=52 > circle x<=50
    ],
    patternName: 'Uji Irisan 3-Lapis Presisi (Celah Mikro)',
    ruleSummary: 'Semua bangun terlihat saling berdekatan dan berpasangan, namun hanya satu opsi yang benar-benar menciptakan ruang pertemuan ketiga bangun sekaligus.',
    ruleSteps: [
      { label: 'Syarat', detail: 'Persegi = YA · Lingkaran = YA · Segitiga = YA.' },
      { label: 'Audit Batas Garis', detail: 'Pada 4 opsi salah, setidaknya 1 pasang bangun (mis. Persegi & Segitiga) dipisahkan celah tipis sehingga irisan 3-lapis kosong.' },
      { label: 'Opsi Valid', detail: 'Titik hijau berada mantap di dalam batas Persegi, Lingkaran, dan Segitiga sekaligus.', highlight: true },
    ],
    fastTip: 'Jangan percaya sekilas! Telusuri batas tepi masing-masing dari 3 bangun di sekitar titik kandidat.',
  },
  {
    num: 12,
    difficulty: 'mensa',
    weight: 2.35,
    // TWO DOTS Mensa Topology:
    // Dot 1: Inside ALL THREE (Rect ∩ Circle ∩ Tri)
    // Dot 2: Inside Circle ONLY (outside Rect & outside Tri)
    refShapes: cRect(16, 26, 48, 48) + cTri('46,16', '78,80', '16,80') + cCircle(62, 52, 28),
    refDots: [
      { x: 48, y: 52 }, // inside all 3 (rect 16..64, tri, circle dist to 62,52 = 14<28)
      { x: 82, y: 50 }, // inside circle ONLY (x=82 outside rect & right of tri edge!)
    ],
    correctShapes: cRect(32, 24, 52, 52) + cTri('52,16', '86,80', '28,80') + cCircle(38, 52, 28),
    solutionDots: [
      { x: 50, y: 54 }, // inside rect(32..84,24..76), tri, circle(dist to 38,52=12.2<28)
      { x: 18, y: 52 }, // inside circle ONLY (x=18 < rect 32 & left of tri!)
    ],
    wrongShapes: [
      // Triple overlap exists, but Circle completely trapped inside Rect (Dot 2 impossible!)
      cRect(12, 12, 76, 76) + cTri('50,18', '82,82', '18,82') + cCircle(50, 54, 24),
      // Circle has free area (Dot 2 ok), but Rect & Tri disjoint (Dot 1 impossible!)
      cRect(14, 14, 34, 34) + cTri('64,54', '88,88', '44,88') + cCircle(48, 50, 32),
      // Circle completely trapped inside Tri (Dot 2 impossible!)
      cTri('50,8', '94,88', '6,88') + cRect(24, 40, 52, 42) + cCircle(50, 62, 20),
      // Circle disjoint from Rect (Dot 1 impossible!)
      cRect(58, 16, 30, 68) + cTri('40,16', '76,82', '16,82') + cCircle(32, 52, 20),
    ],
    patternName: 'Mensa Topologi Ganda: Irisan 3-Lapis + Busur Eksklusif Lingkaran',
    ruleSummary: 'Opsi valid wajib memenuhi 2 syarat bertolak belakang secara bersamaan: punya irisan padat 3 bangun (Titik 1) SEKALIGUS menyisakan sisi Lingkaran yang keluar dari Persegi dan Segitiga (Titik 2).',
    ruleSteps: [
      { label: 'Syarat Titik 1', detail: 'Ada zona pertemuan Persegi ∩ Segitiga ∩ Lingkaran (gugurkan opsi yang bangunnya terpisah).' },
      { label: 'Syarat Titik 2', detail: 'Ada bagian Lingkaran yang bebas di luar Persegi & Segitiga (gugurkan opsi yang Lingkarannya terkurung di dalam Persegi atau Segitiga).' },
      { label: 'Opsi Valid', detail: 'Irisan 3 bangun terjadi di tengah, sedangkan busur kiri Lingkaran mencuat bebas keluar.', highlight: true },
    ],
    fastTip: 'Kombinasi syarat "masuk semua" + "keluar semua" memfilter 4 pengecoh secara sistematis dalam 2 langkah cek.',
  },
];

const CFIT_TOPOLOGY_QUESTIONS: IqQuestion[] = TOPOLOGY_BLUEPRINTS.map((bp) => {
  const wrongTiles = bp.wrongShapes.map((s) => wrapTopologyTile(s));
  const correctTile = wrapTopologyTile(bp.correctShapes);
  const { ordered, correctLabel } = permute5(
    bp.num + 37,
    correctTile,
    wrongTiles as [string, string, string, string]
  );

  return {
    id: `iq-t${String(bp.num).padStart(2, '0')}`,
    number: bp.num,
    mode: 'cfit_ist',
    subtestId: 'cfit_topology',
    difficulty: bp.difficulty,
    weight: bp.weight,
    prompt:
      bp.refDots.length > 1
        ? 'Perhatikan posisi KEDUA titik merah pada gambar contoh. Pilih 1 gambar (A–E) yang memungkinkan penempatan kedua titik dengan syarat irisan bangun yang persis sama.'
        : 'Perhatikan posisi titik merah pada gambar contoh (di dalam/luar bangun mana saja). Pilih 1 gambar (A–E) yang memungkinkan penempatan titik dengan syarat irisan yang persis sama.',
    stimulusSvg: wrapTopologyTile(bp.refShapes, bp.refDots),
    options: ordered.map((svg, idx) => ({
      label: LABELS_5[idx],
      svgFigure: svg,
    })),
    correctLabel,
    patternName: bp.patternName,
    ruleSummary: bp.ruleSummary,
    ruleSteps: bp.ruleSteps,
    solutionSvg: wrapTopologyTile(
      bp.correctShapes,
      bp.solutionDots.map((d) => ({ ...d, color: 'emerald' as const })),
      true
    ),
    fastTip: bp.fastTip,
  };
});

export const IQ_BATTERY_QUESTIONS: IqQuestion[] = [
  ...CFIT_SERIES_QUESTIONS,
  ...CFIT_CLASSIFICATION_QUESTIONS,
  ...IST_NUMERIC_QUESTIONS,
  ...CFIT_TOPOLOGY_QUESTIONS,
];

export const IQ_BATTERY_BY_SUBTEST = {
  cfit_series: CFIT_SERIES_QUESTIONS,
  cfit_classification: CFIT_CLASSIFICATION_QUESTIONS,
  ist_numeric: IST_NUMERIC_QUESTIONS,
  cfit_topology: CFIT_TOPOLOGY_QUESTIONS,
} as const;
