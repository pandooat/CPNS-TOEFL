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
  drawShapeMulti,
  renderMatrix3x3,
  wrapOptionTile,
  type IqFillStyle,
  type IqShapeKind,
} from './iqSvgPrimitives';

const LABELS_6 = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

interface RavenBlueprint {
  num: number;
  difficulty: IqDifficultyTier;
  weight: number;
  cells: string[]; // 8 cell inner SVGs (row-major 0..7)
  answer: string; // cell 8 inner SVG
  distractors: [string, string, string, string, string]; // 5 distinct wrong cell inner SVGs
  patternName: string;
  ruleSummary: string;
  ruleSteps: IqRuleStep[];
  fastTip: string;
}

/** Deterministic option permutation so correct answers are evenly distributed across A..F */
function buildRavenQuestion(bp: RavenBlueprint): IqQuestion {
  const rawPool = [bp.answer, ...bp.distractors];
  const targetSlot = (bp.num * 5 + 1) % 6; // deterministic spread across 0..5
  const ordered: string[] = new Array(6);
  ordered[targetSlot] = rawPool[0];
  let dIdx = 1;
  for (let i = 0; i < 6; i++) {
    if (i === targetSlot) continue;
    ordered[i] = rawPool[dIdx++];
  }

  return {
    id: `iq-r${String(bp.num).padStart(2, '0')}`,
    number: bp.num,
    mode: 'raven_mensa',
    subtestId: 'raven_matrix',
    difficulty: bp.difficulty,
    weight: bp.weight,
    prompt: 'Pilih 1 pola (A–F) yang paling tepat untuk melengkapi kotak tanda tanya (?) pada matriks 3×3 berikut.',
    stimulusSvg: renderMatrix3x3(bp.cells),
    options: ordered.map((cellSvg, idx) => ({
      label: LABELS_6[idx],
      svgFigure: wrapOptionTile(cellSvg),
    })),
    correctLabel: LABELS_6[targetSlot],
    patternName: bp.patternName,
    ruleSummary: bp.ruleSummary,
    ruleSteps: bp.ruleSteps,
    solutionSvg: renderMatrix3x3(bp.cells, bp.answer),
    fastTip: bp.fastTip,
  };
}

const BLUEPRINTS: RavenBlueprint[] = [
  // =========================================================================
  // TIER 1: MUDAH / DASAR (Q1–Q10) — Weight 1.0–1.2
  // =========================================================================
  {
    num: 1,
    difficulty: 'mudah',
    weight: 1.0,
    cells: [
      drawShape('circle', 50, 50, 26, 'hollow'),
      drawShape('square', 50, 50, 26, 'hollow'),
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('square', 50, 50, 26, 'hollow'),
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('circle', 50, 50, 26, 'hollow'),
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('circle', 50, 50, 26, 'hollow'),
    ],
    answer: drawShape('square', 50, 50, 26, 'hollow'),
    distractors: [
      drawShape('circle', 50, 50, 26, 'hollow'),
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('square', 50, 50, 26, 'solid'),
      drawShape('diamond', 50, 50, 26, 'hollow'),
      drawShape('pentagon', 50, 50, 26, 'hollow'),
    ],
    patternName: 'Distribusi Latin Square Bentuk',
    ruleSummary: 'Setiap baris dan setiap kolom tepat memuat 1 Lingkaran, 1 Persegi, dan 1 Segitiga (tanpa isi).',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Lingkaran · Persegi · Segitiga (semua 3 bentuk hadir sekali).' },
      { label: 'Baris 2', detail: 'Persegi · Segitiga · Lingkaran (bergeser siklik ke kiri).' },
      { label: 'Baris 3', detail: 'Sudah ada Segitiga dan Lingkaran → tersisa Persegi putih.', highlight: true },
    ],
    fastTip: 'Pada matriks 3×3 dasar, selalu cek distribusi 3-elemen per baris dan per kolom terlebih dahulu.',
  },
  {
    num: 2,
    difficulty: 'mudah',
    weight: 1.0,
    cells: [
      drawDotConstellation(1, 'solid'),
      drawDotConstellation(2, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(2, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(4, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(4, 'solid'),
    ],
    answer: drawDotConstellation(5, 'solid'),
    distractors: [
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(4, 'solid'),
      drawDotConstellation(6, 'solid'),
      drawDotConstellation(5, 'hollow'),
      drawDotConstellation(7, 'solid'),
    ],
    patternName: 'Progresi Penambahan Titik (+1)',
    ruleSummary: 'Jumlah titik hitam bertambah +1 setiap bergerak ke kanan maupun ke bawah.',
    ruleSteps: [
      { label: 'Baris 1', detail: '1 → 2 → 3 titik (+1 ke kanan).' },
      { label: 'Baris 2', detail: '2 → 3 → 4 titik (+1 ke kanan).' },
      { label: 'Baris 3', detail: '3 → 4 → 5 titik hitam solid.', highlight: true },
    ],
    fastTip: 'Verifikasi dua arah (baris 4+1=5 dan kolom 4+1=5) untuk memastikan jawaban 100% konsisten.',
  },
  {
    num: 3,
    difficulty: 'mudah',
    weight: 1.0,
    cells: [
      drawShape('arrow', 50, 50, 28, 'solid', 0),
      drawShape('arrow', 50, 50, 28, 'solid', 90),
      drawShape('arrow', 50, 50, 28, 'solid', 180),
      drawShape('arrow', 50, 50, 28, 'solid', 90),
      drawShape('arrow', 50, 50, 28, 'solid', 180),
      drawShape('arrow', 50, 50, 28, 'solid', 270),
      drawShape('arrow', 50, 50, 28, 'solid', 180),
      drawShape('arrow', 50, 50, 28, 'solid', 270),
    ],
    answer: drawShape('arrow', 50, 50, 28, 'solid', 0),
    distractors: [
      drawShape('arrow', 50, 50, 28, 'solid', 90),
      drawShape('arrow', 50, 50, 28, 'solid', 180),
      drawShape('arrow', 50, 50, 28, 'solid', 270),
      drawShape('arrow', 50, 50, 28, 'hollow', 0),
      drawShape('arrow', 50, 50, 28, 'solid', 45),
    ],
    patternName: 'Rotasi Searah Jarum Jam (+90°)',
    ruleSummary: 'Anak panah solid berputar +90° searah jarum jam setiap langkah ke kanan maupun ke bawah.',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Atas (0°) → Kanan (90°) → Bawah (180°).' },
      { label: 'Baris 2', detail: 'Kanan (90°) → Bawah (180°) → Kiri (270°).' },
      { label: 'Baris 3', detail: 'Bawah (180°) → Kiri (270°) → Atas (360° = 0°).', highlight: true },
    ],
    fastTip: 'Arah panah berulang setiap 4 langkah (360°); 270° + 90° kembali tepat ke atas (0°).',
  },
  {
    num: 4,
    difficulty: 'mudah',
    weight: 1.05,
    cells: [
      drawShape('hexagon', 50, 50, 28, 'hollow'),
      drawShape('hexagon', 50, 50, 28, 'striped'),
      drawShape('hexagon', 50, 50, 28, 'solid'),
      drawShape('diamond', 50, 50, 28, 'hollow'),
      drawShape('diamond', 50, 50, 28, 'striped'),
      drawShape('diamond', 50, 50, 28, 'solid'),
      drawShape('pentagon', 50, 50, 28, 'hollow'),
      drawShape('pentagon', 50, 50, 28, 'striped'),
    ],
    answer: drawShape('pentagon', 50, 50, 28, 'solid'),
    distractors: [
      drawShape('pentagon', 50, 50, 28, 'hollow'),
      drawShape('pentagon', 50, 50, 28, 'striped'),
      drawShape('hexagon', 50, 50, 28, 'solid'),
      drawShape('diamond', 50, 50, 28, 'solid'),
      drawShape('pentagon', 50, 50, 28, 'accent'),
    ],
    patternName: 'Konstanta Bentuk Baris + Siklus Arsiran Kolom',
    ruleSummary: 'Bentuk tetap sama dalam 1 baris; isi berubah menurut kolom: Kosong → Arsir → Hitam Solid.',
    ruleSteps: [
      { label: 'Aturan Baris', detail: 'Baris 1 = Segienam, Baris 2 = Belah Ketupat, Baris 3 = Segilima.' },
      { label: 'Aturan Kolom', detail: 'Kolom 1 = Putih, Kolom 2 = Arsir Diagonal, Kolom 3 = Hitam Solid.' },
      { label: 'Irisan (3,3)', detail: 'Segilima + Hitam Solid.', highlight: true },
    ],
    fastTip: 'Pisahkan dua variabel secara independen: cek bentuk dari baris, cek warna isi dari kolom.',
  },
  {
    num: 5,
    difficulty: 'mudah',
    weight: 1.1,
    cells: [
      drawMiniGrid3x3([0]),
      drawMiniGrid3x3([1]),
      drawMiniGrid3x3([2]),
      drawMiniGrid3x3([3]),
      drawMiniGrid3x3([4]),
      drawMiniGrid3x3([5]),
      drawMiniGrid3x3([6]),
      drawMiniGrid3x3([7]),
    ],
    answer: drawMiniGrid3x3([8]),
    distractors: [
      drawMiniGrid3x3([0]),
      drawMiniGrid3x3([4]),
      drawMiniGrid3x3([6]),
      drawMiniGrid3x3([5]),
      drawMiniGrid3x3([7, 8]),
    ],
    patternName: 'Pergeseran Posisi Linear Grid 3×3',
    ruleSummary: 'Kotak hitam berpindah 1 sel ke kanan sepanjang baris, lalu turun ke baris berikutnya (urutan membaca).',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Posisi 1 → 2 → 3 (baris atas grid mini).' },
      { label: 'Baris 2', detail: 'Posisi 4 → 5 → 6 (baris tengah grid mini).' },
      { label: 'Baris 3', detail: 'Posisi 7 → 8 → 9 (sudut kanan bawah).', highlight: true },
    ],
    fastTip: 'Beri nomor 1–9 pada grid mini untuk membaca pergeseran koordinat secara instan.',
  },
  {
    num: 6,
    difficulty: 'mudah',
    weight: 1.1,
    cells: [
      drawBars(1, 'v'),
      drawBars(2, 'v'),
      drawBars(3, 'v'),
      drawBars(1, 'h'),
      drawBars(2, 'h'),
      drawBars(3, 'h'),
      drawBars(1, 'd1'),
      drawBars(2, 'd1'),
    ],
    answer: drawBars(3, 'd1'),
    distractors: [
      drawBars(4, 'd1'),
      drawBars(3, 'd2'),
      drawBars(3, 'v'),
      drawBars(3, 'h'),
      drawBars(2, 'd2'),
    ],
    patternName: 'Orientasi Garis per Baris + Jumlah per Kolom',
    ruleSummary: 'Setiap baris memiliki orientasi garis tetap; kolom 1, 2, 3 selalu memiliki 1, 2, dan 3 garis.',
    ruleSteps: [
      { label: 'Orientasi Baris', detail: 'Baris 1 Vertikal (|), Baris 2 Horizontal (—), Baris 3 Diagonal naik (/).' },
      { label: 'Jumlah Kolom', detail: 'Kolom 1 = 1 garis, Kolom 2 = 2 garis, Kolom 3 = 3 garis.' },
      { label: 'Hasil (3,3)', detail: '3 garis diagonal naik (/).', highlight: true },
    ],
    fastTip: 'Perhatikan arah kemiringan diagonal (naik ke kanan `/` vs turun ke kanan `\\`) agar tidak terkecoh pengecoh.',
  },
  {
    num: 7,
    difficulty: 'mudah',
    weight: 1.15,
    cells: [
      drawShape('circle', 50, 50, 14, 'hollow'),
      drawShape('circle', 50, 50, 24, 'hollow'),
      drawShape('circle', 50, 50, 34, 'hollow'),
      drawShape('square', 50, 50, 14, 'striped'),
      drawShape('square', 50, 50, 24, 'striped'),
      drawShape('square', 50, 50, 34, 'striped'),
      drawShape('triangle', 50, 50, 14, 'solid'),
      drawShape('triangle', 50, 50, 24, 'solid'),
    ],
    answer: drawShape('triangle', 50, 50, 34, 'solid'),
    distractors: [
      drawShape('triangle', 50, 50, 14, 'solid'),
      drawShape('triangle', 50, 50, 34, 'hollow'),
      drawShape('triangle', 50, 50, 34, 'striped'),
      drawShape('triangle', 50, 50, 34, 'solid', 180),
      drawShape('square', 50, 50, 34, 'solid'),
    ],
    patternName: 'Skala Pembesaran Progresif (Kecil → Sedang → Besar)',
    ruleSummary: 'Ukuran bangun membesar dari kiri ke kanan (Kecil → Sedang → Besar) sambil menjaga bentuk dan isi tiap baris.',
    ruleSteps: [
      { label: 'Skala Kolom', detail: 'Kolom 1 = Kecil, Kolom 2 = Sedang, Kolom 3 = Besar.' },
      { label: 'Identitas Baris 3', detail: 'Segitiga menghadap atas dengan isi hitam solid.' },
      { label: 'Hasil (3,3)', detail: 'Segitiga besar hitam solid menghadap atas.', highlight: true },
    ],
    fastTip: 'Amati perbandingan ruang tepi di dalam ubin untuk membedakan ukuran sedang vs besar.',
  },
  {
    num: 8,
    difficulty: 'mudah',
    weight: 1.15,
    cells: [
      drawQuadrants(1, 'square'),
      drawQuadrants(2, 'square'),
      drawQuadrants(4, 'square'),
      drawQuadrants(2, 'square'),
      drawQuadrants(4, 'square'),
      drawQuadrants(8, 'square'),
      drawQuadrants(4, 'square'),
      drawQuadrants(8, 'square'),
    ],
    answer: drawQuadrants(1, 'square'),
    distractors: [
      drawQuadrants(2, 'square'),
      drawQuadrants(4, 'square'),
      drawQuadrants(8, 'square'),
      drawQuadrants(1 | 4, 'square'),
      drawQuadrants(1, 'circle'),
    ],
    patternName: 'Orbit Kuadran Searah Jarum Jam',
    ruleSummary: 'Satu kuadran hitam berputar 1 langkah searah jarum jam (Kiri Atas → Kanan Atas → Kanan Bawah → Kiri Bawah).',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Kiri Atas → Kanan Atas → Kanan Bawah.' },
      { label: 'Baris 2', detail: 'Kanan Atas → Kanan Bawah → Kiri Bawah.' },
      { label: 'Baris 3', detail: 'Kanan Bawah → Kiri Bawah → Kiri Atas.', highlight: true },
    ],
    fastTip: 'Perhatikan diagonal utama dari kiri bawah ke kanan atas: ketiganya selalu memiliki kuadran identik (Kanan Bawah).',
  },
  {
    num: 9,
    difficulty: 'mudah',
    weight: 1.2,
    cells: [
      drawShapeMulti('circle', 1, 'accent'),
      drawShapeMulti('circle', 2, 'accent'),
      drawShapeMulti('circle', 3, 'accent'),
      drawShapeMulti('diamond', 2, 'hollow'),
      drawShapeMulti('diamond', 3, 'hollow'),
      drawShapeMulti('diamond', 4, 'hollow'),
      drawShapeMulti('triangle', 1, 'solid'),
      drawShapeMulti('triangle', 2, 'solid'),
    ],
    answer: drawShapeMulti('triangle', 3, 'solid'),
    distractors: [
      drawShapeMulti('triangle', 4, 'solid'),
      drawShapeMulti('triangle', 3, 'hollow'),
      drawShapeMulti('triangle', 3, 'accent'),
      drawShapeMulti('circle', 3, 'solid'),
      drawShapeMulti('triangle', 2, 'solid'),
    ],
    patternName: 'Multiplikasi Elemen Horizontal (+1)',
    ruleSummary: 'Setiap baris menambah +1 salinan bangun identik saat bergerak ke kolom kanan.',
    ruleSteps: [
      { label: 'Baris 1', detail: '1 → 2 → 3 Lingkaran biru.' },
      { label: 'Baris 2', detail: '2 → 3 → 4 Belah ketupat putih.' },
      { label: 'Baris 3', detail: '1 → 2 → 3 Segitiga hitam solid.', highlight: true },
    ],
    fastTip: 'Jangan terkecoh jumlah pada Baris 2 (yang mulai dari 2); ikuti aturan +1 pada masing-masing baris.',
  },
  {
    num: 10,
    difficulty: 'mudah',
    weight: 1.2,
    cells: [
      drawNested('square', 'hollow', 'circle', 'solid'),
      drawNested('square', 'hollow', 'triangle', 'solid'),
      drawNested('square', 'hollow', 'diamond', 'solid'),
      drawNested('circle', 'hollow', 'circle', 'solid'),
      drawNested('circle', 'hollow', 'triangle', 'solid'),
      drawNested('circle', 'hollow', 'diamond', 'solid'),
      drawNested('hexagon', 'hollow', 'circle', 'solid'),
      drawNested('hexagon', 'hollow', 'triangle', 'solid'),
    ],
    answer: drawNested('hexagon', 'hollow', 'diamond', 'solid'),
    distractors: [
      drawNested('hexagon', 'hollow', 'circle', 'solid'),
      drawNested('hexagon', 'hollow', 'triangle', 'solid'),
      drawNested('hexagon', 'solid', 'diamond', 'hollow'),
      drawNested('square', 'hollow', 'diamond', 'solid'),
      drawNested('hexagon', 'hollow', 'square', 'solid'),
    ],
    patternName: 'Komposisi Lapisan Luar (Baris) × Inti Dalam (Kolom)',
    ruleSummary: 'Bingkai luar ditentukan oleh baris; simbol hitam di tengah ditentukan oleh kolom.',
    ruleSteps: [
      { label: 'Bingkai Luar (Baris)', detail: 'Baris 1 = Persegi, Baris 2 = Lingkaran, Baris 3 = Segienam putih.' },
      { label: 'Inti Dalam (Kolom)', detail: 'Kolom 1 = Lingkaran, Kolom 2 = Segitiga, Kolom 3 = Belah Ketupat solid.' },
      { label: 'Kombinasi (3,3)', detail: 'Segienam putih dengan inti Belah Ketupat solid.', highlight: true },
    ],
    fastTip: 'Pada soal berlapis (nested), pecah analisis menjadi "Kulit Luar" dan "Inti Dalam" secara terpisah.',
  },

  // =========================================================================
  // TIER 2: MENENGAH / MULTI-RULE (Q11–Q21) — Weight 1.4–1.65
  // =========================================================================
  {
    num: 11,
    difficulty: 'menengah',
    weight: 1.4,
    cells: [
      drawShape('circle', 50, 50, 26, 'hollow'),
      drawShape('square', 50, 50, 26, 'striped'),
      drawShape('triangle', 50, 50, 26, 'solid'),
      drawShape('square', 50, 50, 26, 'solid'),
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('circle', 50, 50, 26, 'striped'),
      drawShape('triangle', 50, 50, 26, 'striped'),
      drawShape('circle', 50, 50, 26, 'solid'),
    ],
    answer: drawShape('square', 50, 50, 26, 'hollow'),
    distractors: [
      drawShape('square', 50, 50, 26, 'solid'),
      drawShape('square', 50, 50, 26, 'striped'),
      drawShape('circle', 50, 50, 26, 'hollow'),
      drawShape('triangle', 50, 50, 26, 'hollow'),
      drawShape('diamond', 50, 50, 26, 'hollow'),
    ],
    patternName: 'Double Latin Square (Bentuk + Pola Isi)',
    ruleSummary: 'Baik Bentuk (○, □, △) maupun Isi (Putih, Arsir, Solid) masing-masing muncul tepat 1× di setiap baris & kolom.',
    ruleSteps: [
      { label: 'Cek Bentuk Baris 3', detail: 'Ada Segitiga dan Lingkaran → wajib Persegi.' },
      { label: 'Cek Isi Baris 3', detail: 'Ada Arsir dan Solid → wajib Putih (hollow).' },
      { label: 'Verifikasi Kolom 3', detail: 'Bentuk (△, ○, □) & Isi (Solid, Arsir, Putih) lengkap 100%!', highlight: true },
    ],
    fastTip: 'Eliminasi bentuk salah dulu, baru cocokkan pola isi—hemat 50% waktu analisa.',
  },
  {
    num: 12,
    difficulty: 'menengah',
    weight: 1.4,
    cells: [
      drawClockDial(0),
      drawClockDial(1),
      drawClockDial(2),
      drawClockDial(2),
      drawClockDial(4),
      drawClockDial(6),
      drawClockDial(1),
      drawClockDial(4),
    ],
    answer: drawClockDial(7),
    distractors: [
      drawClockDial(6),
      drawClockDial(5),
      drawClockDial(0),
      drawClockDial(3),
      drawClockDial(2),
    ],
    patternName: 'Akselerasi Sudut Rotasi (+45°, +90°, +135°)',
    ruleSummary: 'Besar putaran searah jarum jam meningkat per baris: Baris 1 (+45°), Baris 2 (+90°), Baris 3 (+135° / 3 klik).',
    ruleSteps: [
      { label: 'Baris 1 (+1 klik = 45°)', detail: 'Posisi 0 (Utara) → 1 (TL) → 2 (Timur).' },
      { label: 'Baris 2 (+2 klik = 90°)', detail: 'Posisi 2 (Timur) → 4 (Selatan) → 6 (Barat).' },
      { label: 'Baris 3 (+3 klik = 135°)', detail: 'Posisi 1 (TL) → 4 (Selatan) → 7 (Barat Laut).', highlight: true },
    ],
    fastTip: 'Hitung jumlah "klik" 45° pada jarum: selisih konstan di tiap baris (+1, +2, +3 klik).',
  },
  {
    num: 13,
    difficulty: 'menengah',
    weight: 1.45,
    cells: [
      drawDotConstellation(2, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(5, 'solid'),
      drawDotConstellation(1, 'solid'),
      drawDotConstellation(4, 'solid'),
      drawDotConstellation(5, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(4, 'solid'),
    ],
    answer: drawDotConstellation(7, 'solid'),
    distractors: [
      drawDotConstellation(5, 'solid'),
      drawDotConstellation(6, 'solid'),
      drawDotConstellation(8, 'solid'),
      drawDotConstellation(9, 'solid'),
      drawDotConstellation(7, 'hollow'),
    ],
    patternName: 'Penjumlahan Kuantitas Horizontal (Kolom 1 + Kolom 2 = Kolom 3)',
    ruleSummary: 'Jumlah titik pada Kolom 3 selalu merupakan hasil penjumlahan titik Kolom 1 dan Kolom 2.',
    ruleSteps: [
      { label: 'Baris 1', detail: '2 + 3 = 5 titik.' },
      { label: 'Baris 2', detail: '1 + 4 = 5 titik.' },
      { label: 'Baris 3', detail: '3 + 4 = 7 titik hitam solid.', highlight: true },
    ],
    fastTip: 'Jika jumlah elemen tidak naik +1 konstan, segera uji apakah Sel 1 + Sel 2 = Sel 3.',
  },
  {
    num: 14,
    difficulty: 'menengah',
    weight: 1.45,
    cells: [
      drawOrbitSatellite('circle', 'hollow', 0, 'accent'),
      drawOrbitSatellite('circle', 'hollow', 2, 'accent'),
      drawOrbitSatellite('circle', 'hollow', 4, 'accent'),
      drawOrbitSatellite('square', 'striped', 1, 'accent'),
      drawOrbitSatellite('square', 'striped', 3, 'accent'),
      drawOrbitSatellite('square', 'striped', 5, 'accent'),
      drawOrbitSatellite('triangle', 'solid', 6, 'accent'),
      drawOrbitSatellite('triangle', 'solid', 0, 'accent'),
    ],
    answer: drawOrbitSatellite('triangle', 'solid', 2, 'accent'),
    distractors: [
      drawOrbitSatellite('triangle', 'solid', 4, 'accent'),
      drawOrbitSatellite('triangle', 'solid', 1, 'accent'),
      drawOrbitSatellite('triangle', 'solid', 6, 'accent'),
      drawOrbitSatellite('triangle', 'hollow', 2, 'accent'),
      drawOrbitSatellite('square', 'solid', 2, 'accent'),
    ],
    patternName: 'Orbit Satelit +90° + Inti Tetap Baris',
    ruleSummary: 'Bola biru mengorbit +90° (2 titik kompas) searah jarum jam ke kanan, sedangkan inti tengah tetap per baris.',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Orbit: Atas (0) → Kanan (2) → Bawah (4).' },
      { label: 'Baris 2', detail: 'Orbit: Kanan Atas (1) → Kanan Bawah (3) → Kiri Bawah (5).' },
      { label: 'Baris 3', detail: 'Orbit: Kiri (6) → Atas (0) → Kanan (2), dengan inti Segitiga solid.', highlight: true },
    ],
    fastTip: 'Lacak satelit sebagai angka jam (6 → 0 → 2 dalam sistem 8-arah) supaya bebas salah hitung putaran.',
  },
  {
    num: 15,
    difficulty: 'menengah',
    weight: 1.5,
    cells: [
      drawShape('lshape', 50, 50, 26, 'hollow', 0),
      drawShape('lshape', 50, 50, 26, 'striped', 90),
      drawShape('lshape', 50, 50, 26, 'solid', 180),
      drawShape('lshape', 50, 50, 26, 'striped', 90),
      drawShape('lshape', 50, 50, 26, 'solid', 180),
      drawShape('lshape', 50, 50, 26, 'hollow', 270),
      drawShape('lshape', 50, 50, 26, 'solid', 180),
      drawShape('lshape', 50, 50, 26, 'hollow', 270),
    ],
    answer: drawShape('lshape', 50, 50, 26, 'striped', 0),
    distractors: [
      drawShape('lshape', 50, 50, 26, 'hollow', 0),
      drawShape('lshape', 50, 50, 26, 'solid', 0),
      drawShape('lshape', 50, 50, 26, 'striped', 90),
      drawShape('lshape', 50, 50, 26, 'striped', 180),
      drawShape('lshape', 50, 50, 26, 'striped', 270),
    ],
    patternName: 'Rotasi +90° Terkopel dengan Siklus 3-Arsiran',
    ruleSummary: 'Setiap langkah ke kanan atau ke bawah memutar bentuk L sebesar +90° sekaligus menggeser isi (Putih → Arsir → Solid → Putih).',
    ruleSteps: [
      { label: 'Aturan Sudut', detail: 'Baris 3: 180° → 270° → 0° (kembali tegak seperti posisi L awal).' },
      { label: 'Aturan Isi', detail: 'Baris 3: Solid → Putih → Arsir diagonal (siklus 3 warna lengkap).' },
      { label: 'Gabungan', detail: 'Huruf L tegak (0°) berpola arsir diagonal.', highlight: true },
    ],
    fastTip: 'Perhatikan sudut diagonal yang sejajar: sel (1,2) dan (2,1) identik, begitu juga sel (1,3), (2,2), (3,1).',
  },
  {
    num: 16,
    difficulty: 'menengah',
    weight: 1.5,
    cells: [
      drawSegmentLattice(1 | 8), // top + left
      drawSegmentLattice(2 | 4), // right + bottom
      drawSegmentLattice(1 | 2 | 4 | 8), // full square
      drawSegmentLattice(16), // main diag
      drawSegmentLattice(32), // anti diag
      drawSegmentLattice(16 | 32), // X
      drawSegmentLattice(64), // horiz mid
      drawSegmentLattice(128), // vert mid
    ],
    answer: drawSegmentLattice(64 | 128),
    distractors: [
      drawSegmentLattice(16 | 32),
      drawSegmentLattice(1 | 2 | 4 | 8),
      drawSegmentLattice(64 | 128 | 16),
      drawSegmentLattice(1 | 4 | 64),
      drawSegmentLattice(2 | 8 | 128),
    ],
    patternName: 'Superposisi Gabungan (UNION: Sel 1 ∪ Sel 2 = Sel 3)',
    ruleSummary: 'Sel 3 di setiap baris diperoleh dengan menumpuk/menggabungkan semua segmen garis dari Sel 1 dan Sel 2.',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Sisi Atas+Kiri (⌜) ∪ Sisi Kanan+Bawah (⌟) = Persegi penuh.' },
      { label: 'Baris 2', detail: 'Diagonal (\\) ∪ Diagonal (/) = Silang X.' },
      { label: 'Baris 3', detail: 'Garis tengah horizontal (—) ∪ vertikal (|) = Tanda Plus (+).', highlight: true },
    ],
    fastTip: 'Bayangkan Sel 1 dan Sel 2 dicetak di plastik transparan lalu ditumpuk menjadi Sel 3.',
  },
  {
    num: 17,
    difficulty: 'menengah',
    weight: 1.55,
    cells: [
      drawMiniGrid3x3([0, 8], 'circle'),
      drawMiniGrid3x3([1, 7], 'circle'),
      drawMiniGrid3x3([2, 6], 'circle'),
      drawMiniGrid3x3([3, 5], 'circle'),
      drawMiniGrid3x3([4], 'circle'),
      drawMiniGrid3x3([5, 3], 'circle'),
      drawMiniGrid3x3([0, 2], 'circle'),
      drawMiniGrid3x3([3, 5], 'circle'),
    ],
    answer: drawMiniGrid3x3([6, 8], 'circle'),
    distractors: [
      drawMiniGrid3x3([6, 7], 'circle'),
      drawMiniGrid3x3([7, 8], 'circle'),
      drawMiniGrid3x3([0, 8], 'circle'),
      drawMiniGrid3x3([2, 8], 'circle'),
      drawMiniGrid3x3([6, 4, 8], 'circle'),
    ],
    patternName: 'Translasi Simetris Dua Partikel',
    ruleSummary: 'Dua titik bergerak dengan vektor tetap dalam setiap baris: Baris 1 berlawanan horizontal, Baris 2 bertemu di pusat, Baris 3 turun bersama 1 baris.',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Titik atas geser kanan (+1 kolom), titik bawah geser kiri (−1 kolom).' },
      { label: 'Baris 2', detail: 'Titik kiri geser kanan, titik kanan geser kiri → bertumpuk di tengah lalu berpisah.' },
      { label: 'Baris 3', detail: 'Sepasang titik di kolom tepi (1 & 3) turun 1 baris tiap langkah: Baris atas → Tengah → Bawah (sudut 7 & 9).', highlight: true },
    ],
    fastTip: 'Lacak masing-masing titik sebagai lintasan terpisah; dua titik yang bertumpuk terlihat seperti satu titik.',
  },
  {
    num: 18,
    difficulty: 'menengah',
    weight: 1.55,
    cells: [
      drawNested('triangle', 'hollow', 'circle', 'solid'),
      drawNested('square', 'hollow', 'circle', 'striped'),
      drawNested('pentagon', 'hollow', 'circle', 'hollow'),
      drawNested('square', 'hollow', 'diamond', 'solid'),
      drawNested('pentagon', 'hollow', 'diamond', 'striped'),
      drawNested('hexagon', 'hollow', 'diamond', 'hollow'),
      drawNested('triangle', 'hollow', 'star', 'solid'),
      drawNested('square', 'hollow', 'star', 'striped'),
    ],
    answer: drawNested('pentagon', 'hollow', 'star', 'hollow'),
    distractors: [
      drawNested('hexagon', 'hollow', 'star', 'hollow'),
      drawNested('pentagon', 'hollow', 'star', 'solid'),
      drawNested('pentagon', 'hollow', 'star', 'striped'),
      drawNested('pentagon', 'solid', 'star', 'hollow'),
      drawNested('pentagon', 'hollow', 'circle', 'hollow'),
    ],
    patternName: 'Penambahan Sisi Poligon (+1) + Gradasi Isi Inti',
    ruleSummary: 'Poligon luar selalu bertambah +1 sisi ke kanan (3→4→5 atau 4→5→6); simbol dalam tetap per baris namun isinya berubah Solid → Arsir → Putih.',
    ruleSteps: [
      { label: 'Poligon Luar Baris 3', detail: 'Segitiga (3 sisi) → Persegi (4 sisi) → Segilima (5 sisi).' },
      { label: 'Inti Dalam Baris 3', detail: 'Bintang tetap, isi berubah Solid → Arsir → Putih (hollow).' },
      { label: 'Hasil (3,3)', detail: 'Segilima putih dengan Bintang putih di tengah.', highlight: true },
    ],
    fastTip: 'Hitung jumlah sisi poligon secara numerik (3, 4, 5, 6) — pola aritmetika tersembunyi ini sangat sering muncul di Raven APM.',
  },
  {
    num: 19,
    difficulty: 'menengah',
    weight: 1.6,
    cells: [
      drawClockDial(0, 0),
      drawClockDial(1, 2),
      drawClockDial(2, 4),
      drawClockDial(2, 1),
      drawClockDial(3, 3),
      drawClockDial(4, 5),
      drawClockDial(5, 6),
      drawClockDial(6, 0),
    ],
    answer: drawClockDial(7, 2),
    distractors: [
      drawClockDial(7, 1),
      drawClockDial(7, 4),
      drawClockDial(0, 2),
      drawClockDial(6, 2),
      drawClockDial(5, 2),
    ],
    patternName: 'Dua Jarum Berkecepatan Berbeda (+45° vs +90°)',
    ruleSummary: 'Jarum pendek hitam berputar +45° (+1 klik) per langkah ke kanan; jarum panjang biru berputar +90° (+2 klik) per langkah ke kanan.',
    ruleSteps: [
      { label: 'Jarum Pendek Hitam (+1 klik)', detail: 'Baris 3: posisi 5 (Barat Daya) → 6 (Barat) → 7 (Barat Laut).' },
      { label: 'Jarum Panjang Biru (+2 klik)', detail: 'Baris 3: posisi 6 (Barat) → 0 (Utara) → 2 (Timur).' },
      { label: 'Kombinasi (3,3)', detail: 'Hitam di Barat Laut (7) & Biru di Timur (2).', highlight: true },
    ],
    fastTip: 'Pisahkan warna elemen! Kunci posisi jarum hitam dulu, lalu cocokkan jarum biru.',
  },
  {
    num: 20,
    difficulty: 'menengah',
    weight: 1.6,
    cells: [
      drawQuadrants(1 | 2, 'circle'),
      drawQuadrants(2 | 4, 'circle'),
      drawQuadrants(4 | 8, 'circle'),
      drawQuadrants(1 | 4, 'circle'),
      drawQuadrants(2 | 8, 'circle'),
      drawQuadrants(1 | 4, 'circle'),
      drawQuadrants(1 | 2 | 4, 'circle'),
      drawQuadrants(2 | 4 | 8, 'circle'),
    ],
    answer: drawQuadrants(4 | 8 | 1, 'circle'),
    distractors: [
      drawQuadrants(1 | 2 | 8, 'circle'),
      drawQuadrants(1 | 2 | 4, 'circle'),
      drawQuadrants(2 | 4 | 8, 'circle'),
      drawQuadrants(1 | 4, 'circle'),
      drawQuadrants(1 | 2 | 4 | 8, 'circle'),
    ],
    patternName: 'Rotasi Sektor Lingkaran +90° Searah Jarum Jam',
    ruleSummary: 'Seluruh sektor hitam di dalam lingkaran berputar +90° searah jarum jam pada setiap kolom ke kanan.',
    ruleSteps: [
      { label: 'Baris 1', detail: '2 sektor bersebelahan: Atas → Kanan → Bawah.' },
      { label: 'Baris 2', detail: '2 sektor berseberangan: TL+BR → TR+BL → TL+BR.' },
      { label: 'Baris 3', detail: '3 sektor (celah putih tunggal): celah pindah BL → TL → TR (Kanan Atas kosong).', highlight: true },
    ],
    fastTip: 'Saat 3 dari 4 sektor terisi, jauh lebih cepat melacak pergerakan 1 sektor KOSONG-nya (BL → TL → TR)!',
  },
  {
    num: 21,
    difficulty: 'menengah',
    weight: 1.65,
    cells: [
      drawShapeMulti('square', 4, 'hollow'),
      drawShapeMulti('square', 3, 'hollow'),
      drawShapeMulti('square', 1, 'hollow'),
      drawShapeMulti('circle', 4, 'solid'),
      drawShapeMulti('circle', 1, 'solid'),
      drawShapeMulti('circle', 3, 'solid'),
      drawShapeMulti('diamond', 3, 'accent'),
      drawShapeMulti('diamond', 1, 'accent'),
    ],
    answer: drawShapeMulti('diamond', 2, 'accent'),
    distractors: [
      drawShapeMulti('diamond', 1, 'accent'),
      drawShapeMulti('diamond', 3, 'accent'),
      drawShapeMulti('diamond', 4, 'accent'),
      drawShapeMulti('diamond', 2, 'hollow'),
      drawShapeMulti('square', 2, 'accent'),
    ],
    patternName: 'Pengurangan Kuantitas Horizontal (Kolom 1 − Kolom 2 = Kolom 3)',
    ruleSummary: 'Jumlah bangun di Kolom 3 adalah selisih dari Kolom 1 dikurangi Kolom 2 dengan bentuk & warna baris tetap.',
    ruleSteps: [
      { label: 'Baris 1', detail: '4 − 3 = 1 Persegi putih.' },
      { label: 'Baris 2', detail: '4 − 1 = 3 Lingkaran hitam.' },
      { label: 'Baris 3', detail: '3 − 1 = 2 Belah ketupat biru.', highlight: true },
    ],
    fastTip: 'Cek relasi aritmetika sederhana (+ atau −) setiap kali kolom ke-3 terlihat lebih sedikit dari kolom ke-1.',
  },

  // =========================================================================
  // TIER 3: SULIT / RAVEN APM OPERATORS (Q22–Q30) — Weight 1.85–2.1
  // =========================================================================
  {
    num: 22,
    difficulty: 'sulit',
    weight: 1.85,
    cells: [
      drawSegmentLattice(1 | 2 | 16), // top + right + main diag
      drawSegmentLattice(2 | 4 | 16), // right + bottom + main diag
      drawSegmentLattice(1 | 4), // XOR -> top + bottom (right & diag cancel!)
      drawSegmentLattice(8 | 64 | 128), // left + horiz + vert
      drawSegmentLattice(2 | 64 | 128), // right + horiz + vert
      drawSegmentLattice(8 | 2), // XOR -> left + right
      drawSegmentLattice(1 | 8 | 32 | 64), // top + left + anti-diag + horiz
      drawSegmentLattice(8 | 4 | 32 | 128), // left + bottom + anti-diag + vert
    ],
    answer: drawSegmentLattice(1 | 4 | 64 | 128), // XOR -> top + bottom + horiz + vert
    distractors: [
      drawSegmentLattice(8 | 32), // AND instead of XOR
      drawSegmentLattice(1 | 4 | 8 | 32 | 64 | 128), // UNION instead of XOR
      drawSegmentLattice(1 | 4 | 64),
      drawSegmentLattice(1 | 4 | 32 | 128),
      drawSegmentLattice(2 | 8 | 64 | 128),
    ],
    patternName: 'Operasi XOR Segmen Garis (Sama Hilang, Beda Bertahan)',
    ruleSummary: 'Garis yang muncul di KEDUA sel (Sel 1 & Sel 2) saling meniadakan; hanya garis yang muncul di salah satu sel saja yang tampil di Sel 3.',
    ruleSteps: [
      { label: 'Bukti Baris 1', detail: 'Sisi Kanan & Diagonal utama muncul di Sel 1 & 2 → terhapus. Tersisa Atas + Bawah.' },
      { label: 'Bukti Baris 2', detail: 'Tanda Plus (+) muncul di kedua sel → terhapus. Tersisa Kiri + Kanan.' },
      { label: 'Terapkan di Baris 3', detail: 'Sisi Kiri & Diagonal (/) saling menghapus → tersisa Atas, Bawah, Horizontal Tengah, & Vertikal Tengah.', highlight: true },
    ],
    fastTip: 'XOR adalah pola paling ikonik Mensa Norway / Raven APM! Hafalkan mantra: "Kembar = Hapus, Tunggal = Simpan".',
  },
  {
    num: 23,
    difficulty: 'sulit',
    weight: 1.9,
    cells: [
      drawSegmentLattice(1 | 2 | 4 | 8 | 16),
      drawSegmentLattice(1 | 4 | 16 | 32),
      drawSegmentLattice(1 | 4 | 16), // AND!
      drawSegmentLattice(2 | 8 | 64 | 128),
      drawSegmentLattice(1 | 2 | 64 | 128),
      drawSegmentLattice(2 | 64 | 128), // AND!
      drawSegmentLattice(1 | 2 | 8 | 32 | 64),
      drawSegmentLattice(2 | 4 | 8 | 16 | 32),
    ],
    answer: drawSegmentLattice(2 | 8 | 32), // AND -> right + left + anti-diag (N/Z shape)
    distractors: [
      drawSegmentLattice(1 | 4 | 16 | 64), // XOR distractor
      drawSegmentLattice(1 | 2 | 4 | 8 | 16 | 32 | 64), // UNION distractor
      drawSegmentLattice(2 | 8 | 16),
      drawSegmentLattice(1 | 4 | 32),
      drawSegmentLattice(2 | 8 | 64),
    ],
    patternName: 'Operasi Irisan (AND: Sel 1 ∩ Sel 2 = Sel 3)',
    ruleSummary: 'Kebalikan dari XOR: hanya segmen garis yang SAMA-SAMA hadir di Sel 1 dan Sel 2 yang dipertahankan pada Sel 3.',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Irisan garis bersama = Atas, Bawah, dan Diagonal utama (\\).' },
      { label: 'Baris 2', detail: 'Irisan garis bersama = Kanan, Horizontal Tengah, dan Vertikal Tengah.' },
      { label: 'Baris 3', detail: 'Garis yang ada di kedua sel hanyalah Kiri, Kanan, dan Diagonal naik (/).', highlight: true },
    ],
    fastTip: 'Jika Sel 3 selalu lebih sedikit garisnya daripada Sel 1 dan Sel 2, uji operasi Irisan (AND) atau XOR!',
  },
  {
    num: 24,
    difficulty: 'sulit',
    weight: 1.9,
    cells: [
      drawMiniGrid3x3([0, 1, 4]),
      drawMiniGrid3x3([1, 4, 5]),
      drawMiniGrid3x3([0, 5]), // XOR on 3x3 grid!
      drawMiniGrid3x3([2, 4, 6]),
      drawMiniGrid3x3([0, 4, 8]),
      drawMiniGrid3x3([0, 2, 6, 8]), // XOR -> 4 corners!
      drawMiniGrid3x3([0, 3, 6, 7]),
      drawMiniGrid3x3([3, 6, 7, 8]),
    ],
    answer: drawMiniGrid3x3([0, 8]),
    distractors: [
      drawMiniGrid3x3([3, 6, 7]), // AND
      drawMiniGrid3x3([0, 3, 6, 7, 8]), // UNION
      drawMiniGrid3x3([0, 2]),
      drawMiniGrid3x3([2, 6]),
      drawMiniGrid3x3([0, 4, 8]),
    ],
    patternName: 'Grid 3×3 XOR Bitmask',
    ruleSummary: 'Sel hitam yang bertumpuk pada posisi yang sama di Kolom 1 dan Kolom 2 menghilang (menjadi putih); posisi unik tetap hitam.',
    ruleSteps: [
      { label: 'Baris 1', detail: 'Posisi {1,2,5} ⊕ {2,5,6} → posisi 2 & 5 gugur → tersisa {1,6}.' },
      { label: 'Baris 2', detail: 'Diagonal {3,5,7} ⊕ {1,5,9} → pusat (5) gugur → tersisa 4 sudut {1,3,7,9}.' },
      { label: 'Baris 3', detail: '{1,4,7,8} ⊕ {4,7,8,9} → {4,7,8} gugur → tersisa sudut Kiri Atas (1) & Kanan Bawah (9).', highlight: true },
    ],
    fastTip: 'Di grid 3×3, cukup tandai kotak yang kembar untuk dicoret—sisanya langsung adalah jawaban.',
  },
  {
    num: 25,
    difficulty: 'sulit',
    weight: 1.95,
    cells: [
      drawNested('circle', 'hollow', 'triangle', 'solid', 0, 0),
      drawNested('square', 'striped', 'triangle', 'solid', 0, 90),
      drawNested('hexagon', 'solid', 'triangle', 'hollow', 0, 180),
      drawNested('square', 'solid', 'diamond', 'hollow', 0, 0),
      drawNested('hexagon', 'hollow', 'diamond', 'solid', 0, 90),
      drawNested('circle', 'striped', 'diamond', 'solid', 0, 180),
      drawNested('hexagon', 'striped', 'arrow', 'solid', 0, 0),
      drawNested('circle', 'solid', 'arrow', 'hollow', 0, 90),
    ],
    answer: drawNested('square', 'hollow', 'arrow', 'solid', 0, 180),
    distractors: [
      drawNested('square', 'hollow', 'arrow', 'solid', 0, 0),
      drawNested('square', 'hollow', 'arrow', 'hollow', 0, 180),
      drawNested('square', 'striped', 'arrow', 'solid', 0, 180),
      drawNested('circle', 'hollow', 'arrow', 'solid', 0, 180),
      drawNested('square', 'hollow', 'arrow', 'solid', 0, 270),
    ],
    patternName: 'Tiga Variabel Independen (Latin Bentuk + Latin Isi + Rotasi Inti)',
    ruleSummary: 'Bingkai luar & isinya membentuk Double Latin Square; simbol dalam berputar +90° ke kanan dan berubah warna menjadi putih bila bingkai luarnya hitam solid.',
    ruleSteps: [
      { label: '1. Bingkai Luar Baris 3', detail: 'Segienam, Lingkaran → tersisa Persegi.' },
      { label: '2. Isi Bingkai Baris 3', detail: 'Arsir, Solid → tersisa Putih (hollow).' },
      { label: '3. Rotasi & Kontras Inti', detail: 'Panah berputar 0° → 90° → 180° (menunjuk bawah), berwarna solid di atas bingkai putih.', highlight: true },
    ],
    fastTip: 'Pecah matriks kompleks jadi checklist 3 atribut: Bentuk Luar → Isi Luar → Arah Inti.',
  },
  {
    num: 26,
    difficulty: 'sulit',
    weight: 1.95,
    cells: [
      drawOrbitSatellite('circle', 'hollow', 0, 'accent', 4),
      drawOrbitSatellite('circle', 'hollow', 1, 'accent', 2),
      drawOrbitSatellite('circle', 'hollow', 2, 'accent', 0),
      drawOrbitSatellite('square', 'hollow', 2, 'accent', 6),
      drawOrbitSatellite('square', 'hollow', 3, 'accent', 4),
      drawOrbitSatellite('square', 'hollow', 4, 'accent', 2),
      drawOrbitSatellite('diamond', 'hollow', 5, 'accent', 0),
      drawOrbitSatellite('diamond', 'hollow', 6, 'accent', 6),
    ],
    answer: drawOrbitSatellite('diamond', 'hollow', 7, 'accent', 4),
    distractors: [
      drawOrbitSatellite('diamond', 'hollow', 7, 'accent', 2),
      drawOrbitSatellite('diamond', 'hollow', 7, 'accent', 6),
      drawOrbitSatellite('diamond', 'hollow', 0, 'accent', 4),
      drawOrbitSatellite('diamond', 'hollow', 5, 'accent', 4),
      drawOrbitSatellite('square', 'hollow', 7, 'accent', 4),
    ],
    patternName: 'Orbit Dua Satelit Berlawanan Arah (+45° CW vs −90° CCW)',
    ruleSummary: 'Bola biru bergerak +1 klik (+45°) searah jarum jam; kotak hitam bergerak −2 klik (−90°) berlawanan arah jarum jam.',
    ruleSteps: [
      { label: 'Lintasan Bola Biru (+1 CW)', detail: 'Baris 3: 5 (Barat Daya) → 6 (Barat) → 7 (Barat Laut).' },
      { label: 'Lintasan Kotak Hitam (−2 CCW)', detail: 'Baris 3: 0 (Utara) → 6 (Barat) → 4 (Selatan).' },
      { label: 'Posisi Akhir (3,3)', detail: 'Inti Belah Ketupat, Bola Biru di Barat Laut (7), Kotak Hitam di Selatan (4).', highlight: true },
    ],
    fastTip: 'Jangan terkecoh saat dua satelit bertumpuk di sel (3,2) pada posisi Barat (6)—lanjutkan hitungan langkah masing-masing.',
  },
  {
    num: 27,
    difficulty: 'sulit',
    weight: 2.0,
    cells: [
      drawQuadrants(1 | 2, 'square', '#0f172a', 1),
      drawQuadrants(2 | 4, 'square', '#0f172a', 4),
      drawQuadrants(4 | 8, 'square', '#0f172a', 4),
      drawQuadrants(2 | 4, 'square', '#0f172a', 2),
      drawQuadrants(4 | 8, 'square', '#0f172a', 8),
      drawQuadrants(8 | 1, 'square', '#0f172a', 8),
      drawQuadrants(4 | 8, 'square', '#0f172a', 4),
      drawQuadrants(8 | 1, 'square', '#0f172a', 1),
    ],
    answer: drawQuadrants(1 | 2, 'square', '#0f172a', 1),
    distractors: [
      drawQuadrants(1 | 2, 'square', '#0f172a', 2),
      drawQuadrants(2 | 4, 'square', '#0f172a', 2),
      drawQuadrants(8 | 1, 'square', '#0f172a', 8),
      drawQuadrants(1 | 2, 'square', '#0f172a', 0),
      drawQuadrants(4 | 8, 'square', '#0f172a', 4),
    ],
    patternName: 'Rotasi Blok Berpasangan + Pergantian Polaritas Warna',
    ruleSummary: 'Sepasang kuadran berputar +90° searah jarum jam ke kanan, sementara posisi kuadran BIRU berpindah selang-seling (Ekor → Kepala → Ekor).',
    ruleSteps: [
      { label: 'Posisi Blok 2-Kuadran', detail: 'Baris 3: Bawah (BR+BL) → Kiri (BL+TL) → Atas (TL+TR).' },
      { label: 'Posisi Aksen Biru', detail: 'Kolom 1 = Ekor, Kolom 2 = Kepala (depan searah putaran), Kolom 3 = Ekor (TL pada pasangan TL+TR).' },
      { label: 'Hasil (3,3)', detail: 'Kuadran Atas terisi dengan Kiri Atas berwarna Biru dan Kanan Atas Hitam.', highlight: true },
    ],
    fastTip: 'Perhatikan pola Kolom 3: di setiap baris, kuadran biru selalu berada di posisi belakang (ekor) pasangan yang berputar.',
  },
  {
    num: 28,
    difficulty: 'sulit',
    weight: 2.0,
    cells: [
      drawBars(1, 'v') + drawBars(1, 'h'),
      drawBars(2, 'v') + drawBars(1, 'h'),
      drawBars(3, 'v') + drawBars(1, 'h'),
      drawBars(1, 'v') + drawBars(2, 'h'),
      drawBars(2, 'v') + drawBars(2, 'h'),
      drawBars(3, 'v') + drawBars(2, 'h'),
      drawBars(1, 'v') + drawBars(3, 'h'),
      drawBars(2, 'v') + drawBars(3, 'h'),
    ],
    answer: drawBars(3, 'v') + drawBars(3, 'h'),
    distractors: [
      drawBars(3, 'v') + drawBars(2, 'h'),
      drawBars(2, 'v') + drawBars(3, 'h'),
      drawBars(4, 'v') + drawBars(3, 'h'),
      drawBars(3, 'v') + drawBars(4, 'h'),
      drawBars(4, 'v') + drawBars(4, 'h'),
    ],
    patternName: 'Kisi Kartesius Dual-Axis (Vertikal = Kolom, Horizontal = Baris)',
    ruleSummary: 'Jumlah garis vertikal sama dengan nomor kolom (1, 2, 3), sedangkan jumlah garis horizontal sama dengan nomor baris (1, 2, 3).',
    ruleSteps: [
      { label: 'Garis Vertikal (|)', detail: 'Kolom 1 = 1, Kolom 2 = 2, Kolom 3 = 3 garis vertikal.' },
      { label: 'Garis Horizontal (—)', detail: 'Baris 1 = 1, Baris 2 = 2, Baris 3 = 3 garis horizontal.' },
      { label: 'Irisan (3,3)', detail: 'Kisi 3 vertikal × 3 horizontal (9 titik potong).', highlight: true },
    ],
    fastTip: 'Hitung garis vertikal dan horizontal secara terpisah agar tidak pusing melihat kisi yang rapat.',
  },
  {
    num: 29,
    difficulty: 'sulit',
    weight: 2.05,
    cells: [
      drawDotConstellation(6, 'solid'),
      drawDotConstellation(4, 'solid'),
      drawDotConstellation(2, 'solid'),
      drawDotConstellation(9, 'solid'),
      drawDotConstellation(5, 'solid'),
      drawDotConstellation(4, 'solid'),
      drawDotConstellation(8, 'solid'),
      drawDotConstellation(3, 'solid'),
    ],
    answer: drawDotConstellation(5, 'solid'),
    distractors: [
      drawDotConstellation(4, 'solid'),
      drawDotConstellation(6, 'solid'),
      drawDotConstellation(3, 'solid'),
      drawDotConstellation(2, 'solid'),
      drawDotConstellation(7, 'solid'),
    ],
    patternName: 'Invarian Selisih Baris & Kolom (Sel 1 − Sel 2 = Sel 3)',
    ruleSummary: 'Setiap baris mengikuti persamaan pengurangan tepat: Jumlah Titik Kolom 1 − Kolom 2 = Kolom 3.',
    ruleSteps: [
      { label: 'Baris 1', detail: '6 − 4 = 2 titik.' },
      { label: 'Baris 2', detail: '9 − 5 = 4 titik.' },
      { label: 'Baris 3', detail: '8 − 3 = 5 titik hitam solid.', highlight: true },
    ],
    fastTip: 'Ubah ubin titik menjadi tabel angka mental: [6, 4, 2] / [9, 5, 4] / [8, 3, ?] → langsung terlihat ? = 5.',
  },
  {
    num: 30,
    difficulty: 'sulit',
    weight: 2.1,
    cells: [
      drawShape('triangle', 50, 50, 28, 'hollow', 0) + drawShape('circle', 50, 52, 8, 'solid'),
      drawShape('square', 50, 50, 28, 'hollow', 0) + drawShape('circle', 50, 50, 8, 'accent'),
      drawShape('pentagon', 50, 50, 28, 'hollow', 0) + drawShape('circle', 50, 50, 8, 'hollow'),
      drawShape('square', 50, 50, 28, 'hollow', 0) + drawShape('square', 50, 50, 8, 'accent'),
      drawShape('pentagon', 50, 50, 28, 'hollow', 0) + drawShape('square', 50, 50, 8, 'hollow'),
      drawShape('hexagon', 50, 50, 28, 'hollow', 0) + drawShape('square', 50, 50, 8, 'solid'),
      drawShape('pentagon', 50, 50, 28, 'hollow', 0) + drawShape('diamond', 50, 50, 9, 'hollow'),
      drawShape('hexagon', 50, 50, 28, 'hollow', 0) + drawShape('diamond', 50, 50, 9, 'solid'),
    ],
    answer: drawShape('circle', 50, 50, 28, 'hollow', 0) + drawShape('diamond', 50, 50, 9, 'accent'),
    distractors: [
      drawShape('circle', 50, 50, 28, 'hollow', 0) + drawShape('diamond', 50, 50, 9, 'solid'),
      drawShape('circle', 50, 50, 28, 'hollow', 0) + drawShape('diamond', 50, 50, 9, 'hollow'),
      drawShape('hexagon', 50, 50, 28, 'hollow', 0) + drawShape('diamond', 50, 50, 9, 'accent'),
      drawShape('triangle', 50, 50, 28, 'hollow', 0) + drawShape('diamond', 50, 50, 9, 'accent'),
      drawShape('circle', 50, 50, 28, 'hollow', 0) + drawShape('square', 50, 50, 8, 'accent'),
    ],
    patternName: 'Progresi Geometri Menuju Lingkaran + Latin Warna Inti',
    ruleSummary: 'Poligon luar bertambah sisi ke kanan & ke bawah (3→4→5→6→∞ Lingkaran); warna inti membentuk Latin Square (Hitam, Biru, Putih).',
    ruleSteps: [
      { label: 'Bentuk Luar (+1 sisi per langkah)', detail: 'Baris 1: 3→4→5 | Baris 2: 4→5→6 | Baris 3: 5→6→Lingkaran (limit sisi tak hingga).' },
      { label: 'Bentuk Inti (Konstan Baris)', detail: 'Baris 3 selalu Belah Ketupat kecil.' },
      { label: 'Warna Inti (Latin Square)', detail: 'Baris 3 sudah Putih & Hitam → wajib Biru (accent).', highlight: true },
    ],
    fastTip: 'Dalam deret bentuk psikometri, Lingkaran selalu menempati urutan setelah Segienam (3→4→5→6→○).',
  },

  // =========================================================================
  // TIER 4: MENSA CEILING (Q31–Q35) — Weight 2.25–2.45
  // =========================================================================
  {
    num: 31,
    difficulty: 'mensa',
    weight: 2.25,
    cells: [
      // Dual-axis XOR: Row 1 XOR, Row 2 XOR, Col 1 XOR, Col 2 XOR -> Row 3 XOR == Col 3 XOR!
      // A=1|16, B=2|16 -> A^B = 1|2
      // C=4|16, D=8|16 -> C^D = 4|8
      // A^C=1|4, B^D=2|8 -> (A^C)^(B^D) = 1|2|4|8 (verified both row AND col!)
      drawSegmentLattice(1 | 16),
      drawSegmentLattice(2 | 16),
      drawSegmentLattice(1 | 2),
      drawSegmentLattice(4 | 16),
      drawSegmentLattice(8 | 16),
      drawSegmentLattice(4 | 8),
      drawSegmentLattice(1 | 4),
      drawSegmentLattice(2 | 8),
    ],
    answer: drawSegmentLattice(1 | 2 | 4 | 8),
    distractors: [
      drawSegmentLattice(1 | 2 | 4 | 8 | 16),
      drawSegmentLattice(16 | 32),
      drawSegmentLattice(1 | 2 | 4),
      drawSegmentLattice(64 | 128),
      drawSegmentLattice(1 | 8 | 16),
    ],
    patternName: 'Bi-Directional XOR Matrix (Baris ⊕ & Kolom ⊕ Serentak)',
    ruleSummary: 'Operasi XOR berlaku serentak baik secara horizontal (K1 ⊕ K2 = K3) maupun vertikal (B1 ⊕ B2 = B3).',
    ruleSteps: [
      { label: 'Verifikasi Horizontal', detail: 'Baris 3: (Atas + Bawah) ⊕ (Kanan + Kiri) = Persegi penuh (tanpa diagonal).' },
      { label: 'Verifikasi Vertikal', detail: 'Kolom 3: (Atas + Kanan) ⊕ (Bawah + Kiri) = Persegi penuh yang persis sama!' },
      { label: 'Kesimpulan Mutlak', detail: 'Bingkai persegi lengkap tanpa garis diagonal.', highlight: true },
    ],
    fastTip: 'Pada level Mensa Ceiling, aturan sering kali berlaku simetris untuk baris DAN kolom sekaligus sebagai uji silang.',
  },
  {
    num: 32,
    difficulty: 'mensa',
    weight: 2.3,
    cells: [
      // 3x3 Grid Bi-Directional XOR with blue vs black dual layer
      // R1: [0,1,4] ^ [1,2,4] = [0,2]
      // R2: [0,3,4] ^ [2,4,5] = [0,2,3,5]
      // R3: R1^R2: [1,3] ^ [1,5] = [3,5]
      drawMiniGrid3x3([0, 1, 4]),
      drawMiniGrid3x3([1, 2, 4]),
      drawMiniGrid3x3([0, 2]),
      drawMiniGrid3x3([0, 3, 4]),
      drawMiniGrid3x3([2, 4, 5]),
      drawMiniGrid3x3([0, 2, 3, 5]),
      drawMiniGrid3x3([1, 3]),
      drawMiniGrid3x3([1, 5]),
    ],
    answer: drawMiniGrid3x3([3, 5]),
    distractors: [
      drawMiniGrid3x3([1, 3, 5]),
      drawMiniGrid3x3([1]),
      drawMiniGrid3x3([3, 4, 5]),
      drawMiniGrid3x3([0, 2, 3, 5]),
      drawMiniGrid3x3([6, 8]),
    ],
    patternName: 'Grid 3×3 Bi-Directional XOR (Baris & Kolom Simetris)',
    ruleSummary: 'Pola grid 3×3 ini memenuhi XOR pada setiap baris sekaligus setiap kolom.',
    ruleSteps: [
      { label: 'Uji Horizontal Baris 3', detail: 'Sel (3,1) = {2,4} dan Sel (3,2) = {2,6} → posisi 2 bertumpuk (hapus) → tersisa {4,6}.' },
      { label: 'Uji Vertikal Kolom 3', detail: 'Sel (1,3) = {1,3} dan Sel (2,3) = {1,3,4,6} → {1,3} hapus → tersisa {4,6}.' },
      { label: 'Hasil Pasti', detail: 'Dua kotak di tepi tengah kiri & kanan (posisi 4 & 6).', highlight: true },
    ],
    fastTip: 'Jika hasil XOR baris dan XOR kolom identik, Anda dapat yakin 100% tanpa keraguan.',
  },
  {
    num: 33,
    difficulty: 'mensa',
    weight: 2.35,
    cells: [
      // Dual-hand clock modular addition: Col3 = (Col1 + Col2) mod 8 for BOTH hands!
      // Row 1: short (1+2=3), long (2+3=5)
      // Row 2: short (3+2=5), long (5+4=1)
      // Row 3: short (4+3=7), long (6+5=3)
      drawClockDial(1, 2),
      drawClockDial(2, 3),
      drawClockDial(3, 5),
      drawClockDial(3, 5),
      drawClockDial(2, 4),
      drawClockDial(5, 1),
      drawClockDial(4, 6),
      drawClockDial(3, 5),
    ],
    answer: drawClockDial(7, 3),
    distractors: [
      drawClockDial(7, 1),
      drawClockDial(1, 3),
      drawClockDial(6, 3),
      drawClockDial(7, 5),
      drawClockDial(5, 3),
    ],
    patternName: 'Penjumlahan Sudut Modular (Mod 8 / 360°) Dua Jarum',
    ruleSummary: 'Posisi jarum di Kolom 3 adalah penjumlahan sudut Kolom 1 + Kolom 2 (modulo 8 klik, dengan Utara = 0).',
    ruleSteps: [
      { label: 'Cek Baris 1 & 2', detail: 'Hitam: 1+2=3 & 3+2=5. Biru: 2+3=5 & 5+4=9≡1 (mod 8).' },
      { label: 'Jarum Hitam Baris 3', detail: '4 (Selatan) + 3 (Tenggara) = 7 (Barat Laut).' },
      { label: 'Jarum Biru Baris 3', detail: '6 (Barat) + 5 (Barat Daya) = 11 ≡ 3 (Tenggara).', highlight: true },
    ],
    fastTip: 'Konversi arah kompas menjadi angka 0–7 (Utara=0, Timur=2, Selatan=4, Barat=6) untuk membuka rumus aritmetika sudut.',
  },
  {
    num: 34,
    difficulty: 'mensa',
    weight: 2.4,
    cells: [
      // Triple-layer rule:
      // 1) Outer shape rotates diagonally (Latin): Circle, Square, Hex
      // 2) Inner shape shifts opposite diagonal: Star, Cross, Triangle
      // 3) Quadrant background bitmask XOR across rows:
      //    R1: (1|2) ^ (2|4) = (1|4)
      //    R2: (2|8) ^ (1|2) = (1|8)
      //    R3: (4|8) ^ (1|8) = (1|4)
      drawQuadrants(1 | 2, 'square', '#e2e8f0') + drawShape('circle', 50, 50, 17, 'solid'),
      drawQuadrants(2 | 4, 'square', '#e2e8f0') + drawShape('square', 50, 50, 17, 'accent'),
      drawQuadrants(1 | 4, 'square', '#e2e8f0') + drawShape('triangle', 50, 50, 17, 'hollow'),
      drawQuadrants(2 | 8, 'square', '#e2e8f0') + drawShape('square', 50, 50, 17, 'hollow'),
      drawQuadrants(1 | 2, 'square', '#e2e8f0') + drawShape('triangle', 50, 50, 17, 'solid'),
      drawQuadrants(1 | 8, 'square', '#e2e8f0') + drawShape('circle', 50, 50, 17, 'accent'),
      drawQuadrants(4 | 8, 'square', '#e2e8f0') + drawShape('triangle', 50, 50, 17, 'accent'),
      drawQuadrants(1 | 8, 'square', '#e2e8f0') + drawShape('circle', 50, 50, 17, 'hollow'),
    ],
    answer: drawQuadrants(1 | 4, 'square', '#e2e8f0') + drawShape('square', 50, 50, 17, 'solid'),
    distractors: [
      drawQuadrants(1 | 4, 'square', '#e2e8f0') + drawShape('square', 50, 50, 17, 'hollow'),
      drawQuadrants(4 | 8, 'square', '#e2e8f0') + drawShape('square', 50, 50, 17, 'solid'),
      drawQuadrants(1 | 8, 'square', '#e2e8f0') + drawShape('square', 50, 50, 17, 'solid'),
      drawQuadrants(1 | 4, 'square', '#e2e8f0') + drawShape('circle', 50, 50, 17, 'solid'),
      drawQuadrants(2 | 4, 'square', '#e2e8f0') + drawShape('square', 50, 50, 17, 'solid'),
    ],
    patternName: 'Sintesis Latar Kuadran XOR + Double Latin Inti',
    ruleSummary: 'Latar kuadran abu-abu mengikuti operasi XOR horizontal; sementara bentuk & warna simbol tengah masing-masing membentuk Latin Square.',
    ruleSteps: [
      { label: '1. Latar Kuadran (XOR)', detail: 'Baris 3: (BR + BL) ⊕ (TL + BL) → BL terhapus → tersisa Kiri Atas (TL) & Kanan Bawah (BR).' },
      { label: '2. Bentuk Inti (Latin)', detail: 'Baris 3 sudah Segitiga & Lingkaran → wajib Persegi.' },
      { label: '3. Warna Inti (Latin)', detail: 'Baris 3 sudah Biru & Putih → wajib Hitam Solid.', highlight: true },
    ],
    fastTip: 'Soal Mensa puncak menggabungkan 2 mekanika terpisah (Latar XOR + Inti Latin). Selesaikan satu lapisan dulu untuk memangkas opsi.',
  },
  {
    num: 35,
    difficulty: 'mensa',
    weight: 2.45,
    cells: [
      // Grand Finale Mensa Item:
      // Lattice XOR across rows (verified!) + Orbiting Accent Dot = (Col1_pos + Col2_pos) mod 8!
      // R1: Lattice (1|8|64) ^ (8|4|64) = (1|4)  | Dot: 0 + 2 = 2
      // R2: Lattice (2|16|32) ^ (8|16|32) = (2|8) | Dot: 2 + 3 = 5
      // R3: Lattice (1|2|64|128) ^ (4|8|64|128) = (1|2|4|8) | Dot: 4 + 3 = 7
      drawSegmentLattice(1 | 8 | 64, '#0f172a', false) + drawShape('circle', 50, 14, 6.5, 'accent'), // pos 0 (N)
      drawSegmentLattice(8 | 4 | 64, '#0f172a', false) + drawShape('circle', 86, 50, 6.5, 'accent'), // pos 2 (E)
      drawSegmentLattice(1 | 4, '#0f172a', false) + drawShape('circle', 86, 50, 6.5, 'accent'), // pos 2 (E)
      drawSegmentLattice(2 | 16 | 32, '#0f172a', false) + drawShape('circle', 86, 50, 6.5, 'accent'), // pos 2 (E)
      drawSegmentLattice(8 | 16 | 32, '#0f172a', false) + drawShape('circle', 75.5, 75.5, 6.5, 'accent'), // pos 3 (SE)
      drawSegmentLattice(2 | 8, '#0f172a', false) + drawShape('circle', 24.5, 75.5, 6.5, 'accent'), // pos 5 (SW)
      drawSegmentLattice(1 | 2 | 64 | 128, '#0f172a', false) + drawShape('circle', 50, 86, 6.5, 'accent'), // pos 4 (S)
      drawSegmentLattice(4 | 8 | 64 | 128, '#0f172a', false) + drawShape('circle', 75.5, 75.5, 6.5, 'accent'), // pos 3 (SE)
    ],
    answer:
      drawSegmentLattice(1 | 2 | 4 | 8, '#0f172a', false) +
      drawShape('circle', 24.5, 24.5, 6.5, 'accent'), // pos 7 (NW)
    distractors: [
      drawSegmentLattice(1 | 2 | 4 | 8, '#0f172a', false) + drawShape('circle', 75.5, 24.5, 6.5, 'accent'), // pos 1 (NE)
      drawSegmentLattice(1 | 2 | 4 | 8, '#0f172a', false) + drawShape('circle', 50, 14, 6.5, 'accent'), // pos 0 (N)
      drawSegmentLattice(64 | 128, '#0f172a', false) + drawShape('circle', 24.5, 24.5, 6.5, 'accent'), // AND lattice
      drawSegmentLattice(1 | 2 | 4 | 8 | 64 | 128, '#0f172a', false) + drawShape('circle', 24.5, 24.5, 6.5, 'accent'), // UNION lattice
      drawSegmentLattice(1 | 2 | 4 | 8, '#0f172a', false) + drawShape('circle', 24.5, 75.5, 6.5, 'accent'), // pos 5 (SW)
    ],
    patternName: 'Mensa Finale: Segmen XOR + Penjumlahan Posisi Titik Modular',
    ruleSummary: 'Rangka garis mengikuti XOR horizontal (tanda + di dalam gugur), sementara titik biru berjumlah posisinya (K1 + K2 mod 8 kompas).',
    ruleSteps: [
      { label: '1. Rangka Garis (XOR)', detail: '(Atas, Kanan, +) ⊕ (Bawah, Kiri, +) → tanda + di tengah saling hapus → tersisa bingkai Persegi penuh.' },
      { label: '2. Cek Rumus Titik Biru', detail: 'Baris 1: 0+2=2 (Timur). Baris 2: 2+3=5 (Barat Daya).' },
      { label: '3. Titik Biru Baris 3', detail: '4 (Selatan) + 3 (Tenggara) = 7 (sudut Kiri Atas / Barat Laut).', highlight: true },
    ],
    fastTip: 'Di soal tersulit sekalipun, pisahkan struktur garis (boolean) dari partikel titik (aritmetika kompas).',
  },
];

// Export strictly typed 35 Raven/Mensa Progressive Matrices
export const IQ_RAVEN_QUESTIONS: IqQuestion[] = BLUEPRINTS.map(buildRavenQuestion);

export type { IqFillStyle, IqShapeKind };
