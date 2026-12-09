import type { UniversalQuestion } from '../types/question';
import {
  PV_BLUE,
  PV_CRIMSON,
  PV_EMERALD,
  PV_FGA_1_SVG,
  PV_FGA_2_SVG,
  PV_FGA_3_SVG,
  PV_FGA_4_SVG,
  PV_FGA_5_SVG,
  PV_FGA_6_SVG,
  PV_FGA_7_SVG,
  PV_FGA_8_SVG,
  PV_FGA_9_SVG,
  PV_FGA_10_SVG,
  PV_FGS_1_SVG,
  PV_FGS_2_SVG,
  PV_FGS_3_SVG,
  PV_FGS_4_SVG,
  PV_FGS_5_SVG,
  PV_FGS_6_SVG,
  PV_FGS_7_SVG,
  PV_FGS_8_SVG,
  PV_FGS_9_SVG,
  PV_FGS_10_SVG,
  PV_FGM_1_SVG,
  PV_FGM_2_SVG,
  PV_FGM_3_SVG,
  PV_FGM_4_SVG,
  PV_FGM_5_SVG,
  PV_FGM_6_SVG,
  PV_FGM_7_SVG,
  PV_FGM_8_SVG,
  PV_FGM_9_SVG,
  PV_FGM_10_SVG,
  optPvArrowInvert,
  optPvPolyWing,
  optPvNestedStyleSwap,
  optPvSplitHalf,
  optPvQuadScaleRotate,
  optPvBracketDots,
  optPvOverlapSwap,
  optPvPolyDoubleBar,
  optPvBarMerge,
  optPvGridComplement,
  optPvClockOrbit,
  optPvPolyRotBar,
  optPvShiftHatchQuad,
  optPvDotGridPointer,
  optPvBounceToggle,
  optPvPendulumBars,
  optPvOddChirality,
  optPvOddPolyDots,
  optPvOddArrowVertex,
  optPvOddSymmetry,
  optPvMatLatin,
  optPvMatHexXor,
  optPvMatAddDual,
  optPvMatRotSizeColor,
  optPvMatCyclicNest,
  optPvMatQuadUnion,
  optPvMatDiagProg,
  optPvMatRaySub,
  optPvMatDualAngleSum,
  optPvMatRingParity,
} from './practiceVisualFiguralSvg';

const PV_FR_YEAR = 'Latihan Visual HOTS 2026';
const PV_SOURCE = 'Bank Latihan Visual HOTS 2026';

export const PRACTICE_VISUAL_TIU_FIGURAL: UniversalQuestion[] = [
  // ============================================================================
  // 1. ANALOGI FIGURAL (10 SOAL: pv-2026-fga-1 .. pv-2026-fga-10)
  // Key distribution: 2A (3,6), 2B (1,9), 2C (5,7), 2D (2,10), 2E (4,8)
  // ============================================================================
  {
    id: 'pv-2026-fga-1',
    category: 'TIU',
    subtopic: 'Analogi Figural - Rotasi 90 Derajat & Inversi Warna',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Rotasi Panah +90 CW dengan Inversi Isi Ganda',
    mnemonic: 'Putar +90 CW (Selatan -> Barat) | Badan Putih <-> Biru | Titik Merah <-> Putih',
    type: 'mcq',
    svgFigure: PV_FGA_1_SVG,
    prompt:
      'Amati perubahan arah panah serta inversi warna badan dan titik pangkal pada pasangan kiri. Gambar manakah yang tepat mengisi kotak bertanda (?) di sisi kanan?',
    options: [
      {
        label: 'A',
        text: 'Panah biru mengarah ke timur (90 derajat) dengan titik pangkal putih.',
        svgFigure: optPvArrowInvert(90, true, false, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Panah biru mengarah ke barat (270 derajat) dengan titik pangkal putih.',
        svgFigure: optPvArrowInvert(270, true, false, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Panah putih mengarah ke barat (270 derajat) dengan titik pangkal merah.',
        svgFigure: optPvArrowInvert(270, false, true, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Panah biru mengarah ke barat (270 derajat) dengan titik pangkal merah.',
        svgFigure: optPvArrowInvert(270, true, true, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Panah biru mengarah ke utara (0 derajat) dengan titik pangkal putih.',
        svgFigure: optPvArrowInvert(0, true, false, 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Panah berputar +90 derajat searah jarum jam (Utara -> Timur, maka Selatan -> Barat; coret Opsi A dan E). | Langkah 2: Warna badan berbalik (putih -> biru; coret Opsi C). | Langkah 3: Titik pangkal ikut berbalik (merah -> putih; coret Opsi D) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena memutar panah +90 derajat searah jarum jam ke arah barat sambil membalik warna badan menjadi biru dan titik pangkal menjadi putih.\n\nKonsep Kunci: Pada transformasi analogi warna-rotasi, pastikan setiap sub-elemen (badan utama dan penanda titik) diuji apakah ikut mengalami inversi secara serentak.\n\nLangkah Analisis:\n1. Dari kotak pertama ke kedua, panah berputar +90 derajat searah jarum jam (0 derajat utara ke 90 derajat timur). Maka dari 180 derajat selatan pada kotak ketiga, rotasi +90 derajat CW mengarah ke 270 derajat barat.\n2. Badan panah mengalami inversi penuh antara biru dan putih (biru -> putih, sehingga putih -> biru).\n3. Titik pangkal juga berbalik antara putih dan merah (putih -> merah, sehingga merah -> putih).\n\nAnalisis Opsi & Jebakan:\n- Opsi A memutar panah -90 derajat berlawanan arah jarum jam (ke timur).\n- Opsi C melupakan inversi warna badan dan titik, sedangkan Opsi D lupa membalik warna titik pangkal.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Transformasi Panah & Inversi Warna',
      subtitle: 'Tiga perubahan serentak: rotasi sudut, inversi badan, dan inversi titik',
      rules: [
        { axis: 'Arah Panah', change: 'Rotasi +90 derajat searah jarum jam (180 -> 270 derajat Barat)', badge: 'R1' },
        { axis: 'Warna Badan', change: 'Inversi warna penuh (putih berubah menjadi biru)', badge: 'R2' },
        { axis: 'Titik Pangkal', change: 'Inversi warna penanda (merah berubah menjadi putih)', badge: 'R3' },
      ],
      resultSummary: 'Panah biru mengarah tepat ke barat dengan titik pangkal berwarna putih.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-2',
    category: 'TIU',
    subtopic: 'Analogi Figural - Penambahan Sisi Poligon & Pencerminan Horizontal',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Tambah Sisi (+1) dan Cermin Horizontal Sayap',
    mnemonic: 'Sisi +1 (5 -> 6 Segienam) | Sayap Cermin Kiri <-> Kanan | Warna Sayap Tetap Hijau',
    type: 'mcq',
    svgFigure: PV_FGA_2_SVG,
    prompt:
      'Perhatikan pertambahan jumlah sisi poligon beserta perpindahan posisi sayap berwarna pada pasangan pertama. Tentukan gambar paling sesuai untuk melengkapi posisi (?):',
    options: [
      {
        label: 'A',
        text: 'Segienam dengan sayap hijau tetap menempel di sisi kanan.',
        svgFigure: optPvPolyWing(6, 'right', PV_EMERALD, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Persegi dengan sayap hijau menempel di sisi kiri.',
        svgFigure: optPvPolyWing(4, 'left', PV_EMERALD, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segilima dengan sayap hijau menempel di sisi kiri.',
        svgFigure: optPvPolyWing(5, 'left', PV_EMERALD, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Segienam dengan sayap hijau menempel di sisi kiri.',
        svgFigure: optPvPolyWing(6, 'left', PV_EMERALD, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Segienam dengan sayap merah menempel di sisi kiri.',
        svgFigure: optPvPolyWing(6, 'left', PV_CRIMSON, 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Hitung jumlah sisi poligon: segitiga (3) -> persegi (4) artinya +1 sisi, maka segilima (5) -> segienam (6; coret Opsi B dan C). | Langkah 2: Sayap dicerminkan kiri <-> kanan (kiri -> kanan, maka kanan -> kiri; coret Opsi A). | Langkah 3: Warna sayap tetap hijau (coret Opsi E) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D tepat karena menaikkan jumlah sisi dari segilima menjadi segienam dan mencerminkan sayap hijau dari sisi kanan ke sisi kiri.\n\nKonsep Kunci: Pisahkan perubahan struktur geometri poligon (+1 sisi) dari transformasi simetri refleksi horizontal pada ornamen pendampingnya.\n\nLangkah Analisis:\n1. Pada pasangan kiri, poligon bertambah satu sisi dari segitiga (3 sisi) menjadi persegi (4 sisi). Maka segilima (5 sisi) berubah menjadi segienam (6 sisi).\n2. Sayap segitiga merah berpindah oleh cermin vertikal dari tepi kiri ke tepi kanan, sehingga sayap hijau di tepi kanan berpindah ke tepi kiri.\n3. Warna sayap pada pasangan pertama tetap merah (invarian warna), sehingga warna hijau pada pasangan kedua tetap dipertahankan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A lupa mencerminkan sayap ke sisi kiri.\n- Opsi B mengurangkan sisi (-1 menjadi persegi), sedangkan Opsi E keliru mengganti warna sayap menjadi merah.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Transformasi Poligon & Refleksi Sayap',
      subtitle: 'Penambahan satu sisi poligon berpadu pencerminan kiri-kanan',
      rules: [
        { axis: 'Jumlah Sisi', change: 'Bertambah +1 sisi (segilima 5 sisi -> segienam 6 sisi)', badge: '+1' },
        { axis: 'Posisi Sayap', change: 'Refleksi horizontal (tepi kanan -> tepi kiri)', badge: 'M' },
        { axis: 'Warna Sayap', change: 'Tetap konsisten mengikuti pasangan kedua (hijau)', badge: 'C' },
      ],
      resultSummary: 'Segienam beraturan dengan sayap segitiga hijau menempel di tepi kiri.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-3',
    category: 'TIU',
    subtopic: 'Analogi Figural - Pertukaran Bangun Luar-Dalam & Gaya Garis',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Tukar Bentuk Luar-Dalam + Pertukaran Garis Solid dan Putus',
    mnemonic: 'Bentuk Luar <-> Dalam Tukar | Gaya Garis Mengikuti Bentuk Asalnya (Persegi Solid, Segitiga Putus)',
    type: 'mcq',
    svgFigure: PV_FGA_3_SVG,
    prompt:
      'Bandingkan pertukaran lapisan bangun serta gaya garis bingkai antara kotak pertama dan kedua. Terapkan relasi setara pada kotak ketiga untuk menentukan bangun pengganti (?):',
    options: [
      {
        label: 'A',
        text: 'Persegi garis solid hitam di luar dan segitiga garis putus-putus biru di dalam.',
        svgFigure: optPvNestedStyleSwap('square', 'triangle', false, true, PV_BLUE, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Persegi garis putus-putus hitam di luar dan segitiga garis solid biru di dalam.',
        svgFigure: optPvNestedStyleSwap('square', 'triangle', true, false, PV_BLUE, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segitiga garis solid hitam di luar dan persegi garis putus-putus biru di dalam.',
        svgFigure: optPvNestedStyleSwap('triangle', 'square', false, true, PV_BLUE, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Persegi garis solid hitam di luar dan lingkaran garis putus-putus biru di dalam.',
        svgFigure: optPvNestedStyleSwap('square', 'circle', false, true, PV_BLUE, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Persegi garis solid hitam di luar dan segitiga garis solid biru di dalam.',
        svgFigure: optPvNestedStyleSwap('square', 'triangle', false, false, PV_BLUE, 'Opsi E'),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Bentuk luar dan dalam bertukar -> segitiga luar & persegi dalam menjadi persegi luar & segitiga dalam (coret Opsi C dan D). | Langkah 2: Gaya garis ikut bertukar posisi (luar putus-putus -> solid; dalam solid -> putus-putus; coret Opsi B dan E). | Langkah 3: Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A tepat menempatkan persegi bergaris solid hitam di lapisan luar dan segitiga bergaris putus-putus biru di lapisan dalam.\n\nKonsep Kunci: Ketika dua bangun bersarang bertukar peran luar-dalam, perhatikan bahwa atribut garis (solid vs putus-putus) melekat pada bangun masing-masing sementara warna peran posisi (luar hitam, dalam aksen) tetap.\n\nLangkah Analisis:\n1. Pada pasangan kiri, lingkaran solid di luar dan belah ketupat putus-putus di dalam bertukar posisi menjadi belah ketupat putus-putus di luar dan lingkaran solid di dalam.\n2. Terapkan pada kotak ketiga: segitiga putus-putus di luar dan persegi solid di dalam bertukar tempat menjadi persegi solid di luar dan segitiga putus-putus di dalam.\n3. Warna peran tetap konsisten: bingkai luar hitam dan bangun dalam berwarna biru.\n\nAnalisis Opsi & Jebakan:\n- Opsi B menukar bentuk tetapi gagal menukar gaya garis solid dan putus-putus.\n- Opsi C hanya menukar gaya garis tanpa memindahkan persegi ke luar dan segitiga ke dalam.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Pertukaran Lapisan & Gaya Garis',
      subtitle: 'Bangun luar dan dalam bertukar peran sambil membawa gaya garisnya',
      rules: [
        { axis: 'Lapisan Luar-Dalam', change: 'Segitiga luar & persegi dalam bertukar menjadi persegi luar & segitiga dalam', badge: 'S1' },
        { axis: 'Gaya Garis', change: 'Luar putus-putus & dalam solid berbalik menjadi luar solid & dalam putus-putus', badge: 'S2' },
        { axis: 'Warna Peran', change: 'Bingkai luar tetap hitam, bangun dalam tetap biru', badge: 'S3' },
      ],
      resultSummary: 'Persegi solid hitam di luar membungkus segitiga putus-putus biru di dalam.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-4',
    category: 'TIU',
    subtopic: 'Analogi Figural - Pembelahan Vertikal & Pemisahan Elemen',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Belah Vertikal + Inversi Paruhan Kanan + Pecah Titik Celah',
    mnemonic: 'Belah Vertikal Kiri-Kanan | Kiri Tetap Merah, Kanan Putih | 1 Titik Pusat -> 2 Titik Celah Atas-Bawah',
    type: 'mcq',
    svgFigure: PV_FGA_4_SVG,
    prompt:
      'Cermati proses pembelahan bangun utuh, perubahan warna salah satu belahan, serta pemecahan titik pusat pada pasangan pertama. Manakah gambar hasil yang tepat untuk kotak keempat (?):',
    options: [
      {
        label: 'A',
        text: 'Dua paruhan persegi vertikal terpisah: kiri putih, kanan merah, dengan dua titik hitam di celah atas-bawah.',
        svgFigure: optPvSplitHalf('square', 'splitV_R', PV_CRIMSON, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Dua paruhan persegi horizontal terpisah: atas merah, bawah putih, dengan dua titik hitam di celah kiri-kanan.',
        svgFigure: optPvSplitHalf('square', 'splitH_T', PV_CRIMSON, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Dua paruhan persegi vertikal terpisah: kedua belahan tetap merah dengan dua titik hitam di celah atas-bawah.',
        svgFigure: optPvSplitHalf('square', 'splitV_both', PV_CRIMSON, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Dua paruhan persegi vertikal terpisah: kiri merah, kanan putih, dengan satu titik hitam di tengah celah.',
        svgFigure: optPvSplitHalf('square', 'splitV_oneDot', PV_CRIMSON, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Dua paruhan persegi vertikal terpisah: kiri merah, kanan putih, dengan dua titik hitam di celah atas-bawah.',
        svgFigure: optPvSplitHalf('square', 'splitV_L', PV_CRIMSON, 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Bangun utuh dibelah VERTIKAL kiri-kanan (coret Opsi B yang horizontal). | Langkah 2: Belahan KIRI mempertahankan warna asal (merah) dan belahan KANAN menjadi kosong putih (coret Opsi A dan C). | Langkah 3: Satu titik pusat terpecah menjadi DUA titik hitam di ujung atas dan bawah celah (coret Opsi D) -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat menunjukkan persegi merah yang terbelah vertikal dengan paruhan kiri tetap merah, paruhan kanan berubah putih, dan dua titik hitam mengapit celah atas-bawah.\n\nKonsep Kunci: Pada soal pembelahan figur, periksa tiga komponen sekaligus: orientasi sumbu potong, sisi mana yang mengalami inversi isi, dan bagaimana elemen titik ikut membelah.\n\nLangkah Analisis:\n1. Lingkaran utuh biru dibelah secara vertikal menjadi dua setengah lingkaran kiri dan kanan yang terpisah celah. Maka persegi utuh merah terbelah vertikal menjadi dua paruhan persegi panjang kiri dan kanan.\n2. Paruhan kiri mempertahankan warna asal (biru -> tetap biru, maka merah -> tetap merah), sedangkan paruhan kanan berubah kosong putih.\n3. Satu titik putih di pusat bangun utuh terpecah menjadi dua titik hitam di ujung atas dan ujung bawah sumbu belahan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A membalik posisi warna merah ke kanan dan putih ke kiri.\n- Opsi C lupa memutihkan paruhan kanan, sedangkan Opsi D mempertahankan satu titik tunggal di tengah.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Pembelahan Vertikal & Pemecahan Titik',
      subtitle: 'Tiga aturan pembelahan bangun utuh menjadi dua belahan kontras',
      rules: [
        { axis: 'Sumbu Belah', change: 'Pemotongan vertikal memisahkan bangun menjadi belahan kiri dan kanan', badge: 'B1' },
        { axis: 'Warna Belahan', change: 'Belahan kiri mempertahankan warna merah, belahan kanan menjadi putih', badge: 'B2' },
        { axis: 'Elemen Titik', change: 'Satu titik pusat terbelah menjadi dua titik hitam di ujung atas dan bawah celah', badge: 'B3' },
      ],
      resultSummary: 'Dua belahan persegi vertikal (kiri merah, kanan putih) dengan dua titik hitam di celah atas-bawah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-5',
    category: 'TIU',
    subtopic: 'Analogi Figural - Pergeseran Kuadran, Penskalaan & Rotasi',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Geser Kuadran +1 CW + Perbesar Skala + Rotasi +90 CW',
    mnemonic: 'Kuadran +1 CW (BR -> BL, Titik TL -> TR) | Skala Kecil -> Besar | Arah +90 CW (Timur -> Selatan)',
    type: 'mcq',
    svgFigure: PV_FGA_5_SVG,
    prompt:
      'Telusuri perubahan posisi kuadran, pembesaran ukuran bangun, sudut putar, serta perpindahan titik merah pada pasangan kiri. Visual manakah yang sah menggantikan (?):',
    options: [
      {
        label: 'A',
        text: 'Segitiga hijau kecil mengarah ke bawah (180 derajat) di kuadran kiri bawah, titik merah di kanan atas.',
        svgFigure: optPvQuadScaleRotate('triangle', 'BL', 'small', 180, PV_EMERALD, 'TR', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Segitiga hijau besar mengarah ke atas (0 derajat) di kuadran kiri bawah, titik merah di kanan atas.',
        svgFigure: optPvQuadScaleRotate('triangle', 'BL', 'large', 0, PV_EMERALD, 'TR', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segitiga hijau besar mengarah ke bawah (180 derajat) di kuadran kiri bawah, titik merah di kanan atas.',
        svgFigure: optPvQuadScaleRotate('triangle', 'BL', 'large', 180, PV_EMERALD, 'TR', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Segitiga hijau besar mengarah ke bawah (180 derajat) di kuadran kanan atas, titik merah di kiri bawah.',
        svgFigure: optPvQuadScaleRotate('triangle', 'TR', 'large', 180, PV_EMERALD, 'BL', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Segitiga hijau besar mengarah ke bawah (180 derajat) di kuadran kiri bawah, titik merah tetap di kiri atas.',
        svgFigure: optPvQuadScaleRotate('triangle', 'BL', 'large', 180, PV_EMERALD, 'TL', 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Kedua elemen bergeser +1 kuadran searah jarum jam: segitiga dari kanan bawah -> kiri bawah dan titik merah dari kiri atas -> kanan atas (coret Opsi D dan E). | Langkah 2: Ukuran bangun membesar (kecil -> besar; coret Opsi A). | Langkah 3: Orientasi berputar +90 derajat CW (puncak kanan 90 -> puncak bawah 180; coret Opsi B) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C memadukan empat transformasi secara presisi: pergeseran +1 kuadran CW, pembesaran ukuran segitiga hijau, rotasi +90 derajat CW menghadap bawah, dan pergeseran titik merah ke kanan atas.\n\nKonsep Kunci: Pada transformasi multi-parameter, eliminasi opsi mulai dari parameter paling mencolok (kuadran dan ukuran) sebelum memverifikasi arah rotasi 90 derajat.\n\nLangkah Analisis:\n1. Pada pasangan pertama, kubah biru berpindah +1 kuadran searah jarum jam (kiri atas -> kanan atas), dan titik merah ikut bergeser +1 CW (kanan bawah -> kiri bawah). Maka pada kotak ketiga, segitiga hijau di kanan bawah berpindah ke kiri bawah dan titik merah di kiri atas berpindah ke kanan atas.\n2. Skala bangun utama membesar secara nyata dari kecil ke besar.\n3. Orientasi bangun utama berputar +90 derajat searah jarum jam: kubah hadap atas (0 derajat) menjadi hadap kanan (90 derajat), sehingga segitiga hadap kanan (90 derajat) berputar menjadi hadap bawah (180 derajat).\n\nAnalisis Opsi & Jebakan:\n- Opsi A melupakan pembesaran skala segitiga.\n- Opsi B memutar segitiga -90 derajat berlawanan jarum jam (menghadap atas), sedangkan Opsi E lupa menggeser titik merah.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Transformasi Kuadran, Skala & Rotasi',
      subtitle: 'Empat perubahan terpadu dalam ruang empat kuadran',
      rules: [
        { axis: 'Translasi Kuadran', change: 'Bangun utama dan titik merah sama-sama bergeser +1 kuadran CW', badge: 'Q1' },
        { axis: 'Penskalaan', change: 'Ukuran bangun utama membesar dari kecil menjadi besar', badge: 'Q2' },
        { axis: 'Rotasi Lokal', change: 'Bangun utama berputar +90 derajat CW (hadap kanan -> hadap bawah)', badge: 'Q3' },
      ],
      resultSummary: 'Segitiga hijau besar hadap bawah di kiri bawah dengan titik merah di kanan atas.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-6',
    category: 'TIU',
    subtopic: 'Analogi Figural - Refleksi Horizontal & Penambahan Titik',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Cermin Horizontal Bingkai Berkait + Tambah 1 Titik',
    mnemonic: 'Cermin Kiri-Kanan (Kait Atas TETAP di Atas!) | Bukaan Kiri -> Kanan | Titik Merah 2 -> 3',
    type: 'mcq',
    svgFigure: PV_FGA_6_SVG,
    prompt:
      'Identifikasi jenis pencerminan bingkai berkait beserta pertambahan jumlah titik merah pada pasangan pertama. Gambar manakah yang tepat menggantikan simbol (?):',
    options: [
      {
        label: 'A',
        text: 'Bingkai hijau terbuka ke kanan dengan kait tetap di ujung atas dan tiga titik merah di dalamnya.',
        svgFigure: optPvBracketDots('right', 'top', 3, PV_EMERALD, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Bingkai hijau terbuka ke kanan dengan kait terbalik di ujung bawah dan tiga titik merah di dalamnya.',
        svgFigure: optPvBracketDots('right', 'bottom', 3, PV_EMERALD, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Bingkai hijau tetap terbuka ke kiri dengan kait di ujung atas dan tiga titik merah di dalamnya.',
        svgFigure: optPvBracketDots('left', 'top', 3, PV_EMERALD, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Bingkai hijau terbuka ke kanan dengan kait di ujung atas dan dua titik merah di dalamnya.',
        svgFigure: optPvBracketDots('right', 'top', 2, PV_EMERALD, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Bingkai hijau terbuka ke kanan dengan kait di ujung atas dan satu titik merah di dalamnya.',
        svgFigure: optPvBracketDots('right', 'top', 1, PV_EMERALD, 'Opsi E'),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Bingkai mengalami cermin horizontal (terbuka kiri <-> kanan) sementara kait pendek TETAP di ujung atas (bukan rotasi 180 derajat; coret Opsi B dan C). | Langkah 2: Jumlah titik merah bertambah +1 (1 -> 2, maka 2 -> 3; coret Opsi D dan E). | Langkah 3: Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A akurat menerapkan pencerminan horizontal yang membalik bukaan bingkai hijau dari kiri ke kanan tanpa memindahkan kait atas ke bawah, disertai pertambahan titik dari 2 menjadi 3.\n\nKonsep Kunci: Bedakan refleksi horizontal (kiri-kanan tertukar, atas-bawah tetap) dari rotasi 180 derajat (kiri-kanan dan atas-bawah sama-sama terbalik).\n\nLangkah Analisis:\n1. Pada pasangan kiri, bingkai biru terbuka ke kanan dengan kait kecil di ujung atas berubah menjadi terbuka ke kiri dengan kait tetap di ujung atas. Ini membuktikan transformasi refleksi horizontal murni.\n2. Diterapkan pada kotak ketiga (bingkai hijau terbuka ke kiri berkait atas), refleksi horizontal menghasilkan bingkai hijau terbuka ke kanan dengan kait tetap di atas.\n3. Jumlah titik merah di dalam rongga bertambah +1 (dari 1 menjadi 2, sehingga dari 2 menjadi 3).\n\nAnalisis Opsi & Jebakan:\n- Opsi B adalah jebakan utama bagi peserta yang menerapkan rotasi 180 derajat sehingga kait berpindah ke ujung bawah.\n- Opsi C melupakan pencerminan, sedangkan Opsi D lupa menambah jumlah titik.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Refleksi Horizontal vs Rotasi 180 Derajat',
      subtitle: 'Cermin kiri-kanan mempertahankan posisi vertikal kait atas',
      rules: [
        { axis: 'Refleksi Horizontal', change: 'Arah bukaan bingkai berbalik dari kiri ke kanan', badge: 'H1' },
        { axis: 'Invarian Vertikal', change: 'Kait pendek ujung tetap berada di bagian atas (tidak terbalik ke bawah)', badge: 'H2' },
        { axis: 'Kuantitas Titik', change: 'Jumlah titik merah di dalam rongga bertambah +1 (2 -> 3 titik)', badge: '+1' },
      ],
      resultSummary: 'Bingkai hijau terbuka ke kanan dengan kait tetap di atas dan tiga titik merah di dalamnya.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-7',
    category: 'TIU',
    subtopic: 'Analogi Figural - Tukar Arsiran & Lapisan Tumpang Tindih',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Komposisi Beririsan: Tukar Pola Arsiran + Tukar Lapisan Depan-Belakang',
    mnemonic: 'Posisi Bentuk Kiri-Kanan TETAP | Gaya Arsir <-> Penuh Tukar | Yang Berarsir Selalu di DEPAN',
    type: 'mcq',
    svgFigure: PV_FGA_7_SVG,
    prompt:
      'Cermati bagaimana dua bangun yang saling beririsan bertukar gaya isian dan urutan lapisan depan-belakang pada pasangan kiri. Pilihlah padanan tepat bagi kotak keempat (?):',
    options: [
      {
        label: 'A',
        text: 'Belah ketupat berarsir merah di belakang dan lingkaran penuh merah di depan.',
        svgFigure: optPvOverlapSwap('diamond', 'circle', 'hatch', 'solid', 'right', PV_CRIMSON, 'pv-fg-a7-optA', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Belah ketupat penuh merah di depan dan lingkaran berarsir merah di belakang.',
        svgFigure: optPvOverlapSwap('diamond', 'circle', 'solid', 'hatch', 'left', PV_CRIMSON, 'pv-fg-a7-optB', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Belah ketupat berarsir merah di depan dan lingkaran penuh merah di belakang.',
        svgFigure: optPvOverlapSwap('diamond', 'circle', 'hatch', 'solid', 'left', PV_CRIMSON, 'pv-fg-a7-optC', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Lingkaran berarsir merah di depan dan belah ketupat penuh merah di belakang.',
        svgFigure: optPvOverlapSwap('circle', 'diamond', 'hatch', 'solid', 'left', PV_CRIMSON, 'pv-fg-a7-optD', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Belah ketupat dan lingkaran keduanya berarsir merah dengan belah ketupat di depan.',
        svgFigure: optPvOverlapSwap('diamond', 'circle', 'hatch', 'hatch', 'left', PV_CRIMSON, 'pv-fg-a7-optE', 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Posisi kiri-kanan bentuk TIDAK berpindah (belah ketupat tetap di kiri, lingkaran tetap di kanan; coret Opsi D). | Langkah 2: Gaya isian bertukar: belah ketupat penuh -> berarsir, lingkaran berarsir -> penuh (coret Opsi B dan E). | Langkah 3: Lapisan depan-belakang ikut bertukar sehingga bangun berarsir (belah ketupat) menutupi di depan (coret Opsi A) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat mempertahankan posisi kiri-kanan bangun, menukar gaya penuh-arsir di antara keduanya, serta menukar urutan tumpukan sehingga belah ketupat berarsir berada di depan.\n\nKonsep Kunci: Pada komposisi dua bangun beririsan (overlapping), uji secara terpisah lokasi lateral (kiri-kanan), tekstur isian (arsir vs blok penuh), dan prioritas tumpukan (depan vs belakang).\n\nLangkah Analisis:\n1. Pada pasangan kiri, lingkaran tetap di kiri dan persegi tetap di kanan; tidak ada pertukaran posisi lateral. Maka pada pasangan kanan, belah ketupat tetap di kiri dan lingkaran tetap di kanan.\n2. Gaya isian saling bertukar: semula kiri berarsir & kanan penuh berubah menjadi kiri penuh & kanan berarsir. Pada kotak ketiga (kiri penuh & kanan berarsir), hasilnya adalah kiri berarsir & kanan penuh.\n3. Lapisan tumpukan ikut bertukar: bangun yang berarsir selalu maju ke depan menutupi bangun penuh. Maka belah ketupat berarsir berada di depan lingkaran merah penuh.\n\nAnalisis Opsi & Jebakan:\n- Opsi A berhasil menukar gaya arsir tetapi lupa memajukan belah ketupat ke lapisan depan.\n- Opsi D keliru menukar posisi belah ketupat dan lingkaran secara horizontal.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Tukar Arsiran & Lapisan Tumpukan',
      subtitle: 'Posisi bentuk tetap sementara tekstur dan lapisan depan-belakang bertukar',
      rules: [
        { axis: 'Posisi Bentuk', change: 'Belah ketupat tetap di kiri dan lingkaran tetap di kanan', badge: 'L1' },
        { axis: 'Tekstur Isian', change: 'Belah ketupat penuh -> berarsir; lingkaran berarsir -> penuh', badge: 'L2' },
        { axis: 'Urutan Lapisan', change: 'Lapisan depan berpindah dari kanan ke kiri (belah ketupat di depan)', badge: 'L3' },
      ],
      resultSummary: 'Belah ketupat berarsir merah berada di depan menutupi lingkaran penuh merah di kanan.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-8',
    category: 'TIU',
    subtopic: 'Analogi Figural - Pengurangan Sisi, Bingkai Ganda & Rotasi Garis',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Kurangi Sisi (-1) + Bingkai Konsentris Ganda + Putar Garis 90 Derajat',
    mnemonic: 'Sisi -1 (4 -> 3 Segitiga) | Bingkai 1 -> 2 Lapis | Garis Putar 90 (Horizontal -> Vertikal) & Jadi Merah',
    type: 'mcq',
    svgFigure: PV_FGA_8_SVG,
    prompt:
      'Analisis perubahan jumlah sisi poligon, jumlah lapis bingkai, serta orientasi dan warna garis tengah dari kotak pertama ke kedua. Gambar mana yang tepat mengisi (?):',
    options: [
      {
        label: 'A',
        text: 'Segitiga bingkai tunggal dengan garis merah vertikal di tengah.',
        svgFigure: optPvPolyDoubleBar(3, false, 'vertical', PV_CRIMSON, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Segitiga bingkai ganda konsentris dengan garis merah horizontal di tengah.',
        svgFigure: optPvPolyDoubleBar(3, true, 'horizontal', PV_CRIMSON, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segilima bingkai ganda konsentris dengan garis merah vertikal di tengah.',
        svgFigure: optPvPolyDoubleBar(5, true, 'vertical', PV_CRIMSON, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Segitiga bingkai ganda konsentris dengan garis biru vertikal di tengah.',
        svgFigure: optPvPolyDoubleBar(3, true, 'vertical', PV_BLUE, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Segitiga bingkai ganda konsentris dengan garis merah vertikal di tengah.',
        svgFigure: optPvPolyDoubleBar(3, true, 'vertical', PV_CRIMSON, 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Sisi poligon berkurang -1 (segilima -> persegi, maka persegi -> segitiga; coret Opsi C). | Langkah 2: Bingkai tunggal berubah menjadi ganda konsentris (coret Opsi A). | Langkah 3: Garis tengah berputar 90 derajat (horizontal -> vertikal) dan berubah warna biru -> merah (coret Opsi B dan D) -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat menghasilkan segitiga berbingkai ganda konsentris dengan garis tengah merah berorientasi vertikal.\n\nKonsep Kunci: Saat tiga perubahan terjadi serentak pada satu bangun (geometri sisi, kelipatan bingkai, dan orientasi-warna elemen inti), eliminasi opsi secara bertahap satu per satu.\n\nLangkah Analisis:\n1. Jumlah sisi berkurang 1: dari segilima (5 sisi) menjadi persegi (4 sisi). Maka persegi (4 sisi) pada kotak ketiga berkurang menjadi segitiga (3 sisi).\n2. Bingkai poligon mengalami penggandaan dari satu lapis menjadi dua lapis konsentris.\n3. Garis diameter di pusat berputar 90 derajat (vertikal -> horizontal pada pasangan pertama, sehingga horizontal -> vertikal pada pasangan kedua) dan berubah warna dari biru menjadi merah.\n\nAnalisis Opsi & Jebakan:\n- Opsi A lupa menggandakan bingkai segitiga.\n- Opsi B tidak memutar garis tengah, sedangkan Opsi D lupa mengganti warna biru menjadi merah.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Pengurangan Sisi & Penggandaan Bingkai',
      subtitle: 'Tiga transformasi bersamaan pada poligon dan garis pusat',
      rules: [
        { axis: 'Jumlah Sisi', change: 'Berkurang -1 sisi (persegi 4 sisi -> segitiga 3 sisi)', badge: '-1' },
        { axis: 'Lapisan Bingkai', change: 'Bingkai tunggal menjadi bingkai ganda konsentris', badge: 'x2' },
        { axis: 'Garis Pusat', change: 'Berputar 90 derajat (horizontal -> vertikal) dan berubah biru -> merah', badge: '90°' },
      ],
      resultSummary: 'Segitiga berbingkai ganda konsentris dengan garis tengah vertikal berwarna merah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-9',
    category: 'TIU',
    subtopic: 'Analogi Figural - Penggabungan Batang & Pertukaran Ujung',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Gabung 2 Batang Sejajar Jadi Silang + Tukar Bentuk & Warna Ujung',
    mnemonic: 'Batang Sejajar -> Silang Tegak Lurus (// -> X) | Persegi <-> Lingkaran | Merah <-> Biru',
    type: 'mcq',
    svgFigure: PV_FGA_9_SVG,
    prompt:
      'Pelajari cara penggabungan dua batang sejajar beserta perubahan bentuk dan warna keempat ujungnya pada pasangan kiri. Manakah bentuk padanan bagi kotak keempat (?):',
    options: [
      {
        label: 'A',
        text: 'Tanda silang diagonal (X) dengan empat ujung berbentuk persegi biru.',
        svgFigure: optPvBarMerge('crossX', 'square', PV_BLUE, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Tanda silang diagonal (X) dengan empat ujung berbentuk lingkaran biru.',
        svgFigure: optPvBarMerge('crossX', 'circle', PV_BLUE, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Tanda silang tegak (+) dengan empat ujung berbentuk lingkaran biru.',
        svgFigure: optPvBarMerge('crossPlus', 'circle', PV_BLUE, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Tanda silang diagonal (X) dengan empat ujung berbentuk lingkaran merah.',
        svgFigure: optPvBarMerge('crossX', 'circle', PV_CRIMSON, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Dua batang diagonal sejajar dengan empat ujung berbentuk lingkaran biru.',
        svgFigure: optPvBarMerge('parallelDiag', 'circle', PV_BLUE, 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Dua batang sejajar disatukan di pusat dengan salah satunya diputar 90 derajat membentuk silang tegak lurus: sejajar vertikal (||) -> plus (+), maka sejajar diagonal (//) -> silang (X; coret Opsi C dan E). | Langkah 2: Ujung bertukar bentuk (persegi -> lingkaran; coret Opsi A). | Langkah 3: Warna ujung bertukar (merah -> biru; coret Opsi D) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat menggabungkan dua batang miring sejajar menjadi silang diagonal (X) dengan empat ujung lingkaran berwarna biru.\n\nKonsep Kunci: Penggabungan dua segmen sejajar dengan memutar satu segmen sebesar 90 derajat selalu menghasilkan perpotongan tegak lurus yang menjaga sumbu kemiringan batang asal (ortogonal -> +, diagonal -> X).\n\nLangkah Analisis:\n1. Pada pasangan kiri, dua batang vertikal sejajar disatukan di pusat dengan memutar satu batang 90 derajat sehingga terbentuk silang tegak (+). Maka dua batang miring sejajar (45 derajat) pada kotak ketiga menyatu membentuk silang diagonal (X).\n2. Keempat penanda ujung bertukar bentuk antara lingkaran dan persegi (lingkaran -> persegi, sehingga persegi -> lingkaran).\n3. Warna penanda ujung bertukar antara biru dan merah (biru -> merah, sehingga merah -> biru).\n\nAnalisis Opsi & Jebakan:\n- Opsi C salah membentuk tanda plus (+) alih-alih mempertahankan sumbu diagonal (X).\n- Opsi A lupa menukar bentuk ujung menjadi lingkaran, sedangkan Opsi D lupa menukar warna merah menjadi biru.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Penggabungan Batang & Inversi Ujung',
      subtitle: 'Penyatuan segmen sejajar menjadi silang tegak lurus disertai tukar atribut ujung',
      rules: [
        { axis: 'Struktur Batang', change: 'Dua batang miring sejajar menyatu dengan satu batang diputar 90 derajat -> silang X', badge: 'G1' },
        { axis: 'Bentuk Ujung', change: 'Bertukar antara persegi dan lingkaran (persegi -> lingkaran)', badge: 'G2' },
        { axis: 'Warna Ujung', change: 'Bertukar antara merah dan biru (merah -> biru)', badge: 'G3' },
      ],
      resultSummary: 'Silang diagonal (X) dengan empat penanda ujung berbentuk lingkaran biru.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fga-10',
    category: 'TIU',
    subtopic: 'Analogi Figural - Komplemen Petak & Rotasi 90 CCW',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Analogi Figural Komplemen 2x2 + Rotasi 90 CCW + Tukar Simbol Pusat',
    mnemonic: 'Balik Isi <-> Kosong (Baris Atas -> Baris Bawah) | Putar 90 CCW (Jadi Kolom Kanan) | Ketupat -> Lingkaran',
    type: 'mcq',
    svgFigure: PV_FGA_10_SVG,
    prompt:
      'Gabungkan aturan pembalikan petak berwarna, arah rotasi kotak, serta pergantian simbol merah pusat pada pasangan pertama. Gambar manakah yang tepat untuk (?):',
    options: [
      {
        label: 'A',
        text: 'Kolom kiri (kiri atas dan kiri bawah) terisi hijau dengan simbol lingkaran merah di pusat.',
        svgFigure: optPvGridComplement([true, false, false, true], PV_EMERALD, 'circle', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Kolom kanan (kanan atas dan kanan bawah) terisi hijau dengan simbol belah ketupat merah di pusat.',
        svgFigure: optPvGridComplement([false, true, true, false], PV_EMERALD, 'diamond', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Baris bawah (kiri bawah dan kanan bawah) terisi hijau dengan simbol lingkaran merah di pusat.',
        svgFigure: optPvGridComplement([false, false, true, true], PV_EMERALD, 'circle', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Kolom kanan (kanan atas dan kanan bawah) terisi hijau dengan simbol lingkaran merah di pusat.',
        svgFigure: optPvGridComplement([false, true, true, false], PV_EMERALD, 'circle', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Kolom kiri (kiri atas dan kiri bawah) terisi hijau dengan simbol belah ketupat merah di pusat.',
        svgFigure: optPvGridComplement([true, false, false, true], PV_EMERALD, 'diamond', 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Terapkan komplemen isi <-> kosong pada kotak ketiga: baris atas hijau menjadi baris bawah hijau. | Langkah 2: Putar hasil komplemen 90 derajat BERLAWANAN jarum jam (CCW): baris bawah berputar naik menjadi KOLOM KANAN terisi hijau (coret Opsi A, C, E). | Langkah 3: Simbol merah pusat bertukar (belah ketupat -> lingkaran; coret Opsi B) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D akurat menerapkan operasi komplemen petak dan rotasi 90 derajat berlawanan jarum jam (menghasilkan kolom kanan hijau) serta menukar belah ketupat pusat menjadi lingkaran.\n\nKonsep Kunci: Operasi komplemen (inversi isi/kosong) dan rotasi 90 derajat bersifat komutatif, sehingga urutan pengerjaan mana pun pasti memberi konfigurasi petak akhir yang identik.\n\nLangkah Analisis:\n1. Pada pasangan pertama, 1 petak biru di kiri atas mengalami komplemen menjadi 3 petak biru (hanya kiri atas kosong), lalu diputar 90 derajat CCW sehingga petak kosong bergeser ke kiri bawah.\n2. Pada kotak ketiga (baris atas hijau: kiri atas & kanan atas), komplemen memindahkannya ke baris bawah (kiri bawah & kanan bawah).\n3. Rotasi 90 derajat CCW menggeser baris bawah ke kolom kanan (kanan atas & kanan bawah terisi hijau).\n4. Simbol merah di pusat bertukar dari lingkaran menjadi belah ketupat pada pasangan pertama, sehingga dari belah ketupat kembali menjadi lingkaran.\n\nAnalisis Opsi & Jebakan:\n- Opsi A adalah hasil rotasi 90 CCW saja tanpa menerapkan komplemen (atau salah arah rotasi menjadi 90 CW).\n- Opsi C hanya melakukan komplemen tanpa rotasi, sedangkan Opsi B lupa mengganti belah ketupat menjadi lingkaran.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Komplemen Petak & Rotasi 90 CCW',
      subtitle: 'Kombinasi inversi daerah terisi, rotasi berlawanan jarum jam, dan tukar ikon pusat',
      rules: [
        { axis: 'Komplemen Petak', change: 'Petak terisi dan kosong dibalik (baris atas -> baris bawah)', badge: 'C1' },
        { axis: 'Rotasi 90 CCW', change: 'Baris bawah diputar 90 derajat berlawanan jarum jam -> kolom kanan', badge: 'C2' },
        { axis: 'Simbol Pusat', change: 'Ikon merah di titik temu bertukar (belah ketupat -> lingkaran)', badge: 'C3' },
      ],
      resultSummary: 'Kolom kanan (kanan atas dan kanan bawah) terisi hijau dengan lingkaran merah di pusat.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },

  // ============================================================================
  // 2. SERIAL & KETIDAKSAMAAN FIGURAL (10 SOAL: pv-2026-fgs-1 .. pv-2026-fgs-10)
  // 6 Serial (1..6) + 4 Ketidaksamaan (7..10)
  // Key distribution: 2A (2,6), 2B (4,8), 2C (1,10), 2D (5,7), 2E (3,9)
  // ============================================================================
  {
    id: 'pv-2026-fgs-1',
    category: 'TIU',
    subtopic: 'Serial Figural - Rotasi Jarum Jam & Orbit Titik Berlawanan',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PV_FR_YEAR,
    patternName: 'Serial 4 Langkah: Jarum Biru +45 CW & Titik Orbit Merah -90 CCW',
    mnemonic: 'Jarum Biru +45 CW (0-45-90-135 -> 180 Selatan) | Titik Merah -90 CCW (Atas-Kiri-Bawah-Kanan -> Atas)',
    type: 'mcq',
    svgFigure: PV_FGS_1_SVG,
    prompt:
      'Jarum biru di dalam lingkaran dan titik merah di keliling luar bergerak secara konstan sepanjang empat tahap di atas. Tentukan posisi keduanya pada langkah kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Jarum biru menunjuk selatan (180 derajat) dan titik merah di bawah (180 derajat).',
        svgFigure: optPvClockOrbit(180, 180, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Jarum biru menunjuk barat daya (225 derajat) dan titik merah di atas (0 derajat).',
        svgFigure: optPvClockOrbit(225, 0, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Jarum biru menunjuk selatan (180 derajat) dan titik merah di atas (0 derajat).',
        svgFigure: optPvClockOrbit(180, 0, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Jarum biru menunjuk selatan (180 derajat) dan titik merah di kiri (270 derajat).',
        svgFigure: optPvClockOrbit(180, 270, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Jarum biru menunjuk tenggara (135 derajat) dan titik merah di atas (0 derajat).',
        svgFigure: optPvClockOrbit(135, 0, 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Lacak jarum biru (+45 derajat CW tiap tahap): 0 -> 45 -> 90 -> 135 -> 180 derajat (Selatan; coret Opsi B dan E). | Langkah 2: Lacak titik merah (-90 derajat CCW tiap tahap): Atas -> Kiri -> Bawah -> Kanan -> kembali Atas (0 derajat; coret Opsi A dan D). | Langkah 3: Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat memadukan jarum biru yang tiba di selatan (180 derajat) dan titik orbit merah yang genap satu putaran kembali ke puncak atas (0 derajat).\n\nKonsep Kunci: Pada serial gerak melingkar dua komponen, pecah pelacakan sudut masing-masing komponen secara terpisah dengan satuan derajat kompas (0, 45, 90, 135, 180, 225, 270, 315).\n\nLangkah Analisis:\n1. Jarum biru berputar +45 derajat searah jarum jam: tahap 1 (0 derajat Utara), tahap 2 (45 derajat Timur Laut), tahap 3 (90 derajat Timur), tahap 4 (135 derajat Tenggara), maka tahap 5 tepat di 180 derajat (Selatan).\n2. Titik merah di lintasan luar berputar -90 derajat berlawanan arah jarum jam: tahap 1 (Atas), tahap 2 (Kiri), tahap 3 (Bawah), tahap 4 (Kanan), maka tahap 5 kembali ke posisi Atas (0 derajat).\n3. Gabungan keduanya menghasilkan jarum biru ke bawah dan titik merah tepat di atas.\n\nAnalisis Opsi & Jebakan:\n- Opsi A menggerakkan titik merah searah jarum jam dari kanan ke bawah alih-alih berlawanan jarum jam ke atas.\n- Opsi B melompati dua kali 45 derajat pada jarum biru.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Lintasan Jarum & Orbit Titik',
      subtitle: 'Dua gerak rotasi berlawanan arah dengan kecepatan sudut berbeda',
      rules: [
        { axis: 'Jarum Biru', change: 'Rotasi +45 derajat CW per langkah (135 -> 180 derajat Selatan)', badge: '+45°' },
        { axis: 'Titik Merah Luar', change: 'Orbit -90 derajat CCW per langkah (Kanan -> Atas / 0 derajat)', badge: '-90°' },
      ],
      resultSummary: 'Jarum biru mengarah lurus ke selatan (180 derajat) dengan titik merah tepat di puncak atas.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-2',
    category: 'TIU',
    subtopic: 'Serial Figural - Pertambahan Sisi Poligon & Rotasi Batang Dalam',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Serial 4 Langkah: Poligon +1 Sisi (3..7) + Batang Bertitik Biru +45 CW',
    mnemonic: 'Sisi Naik 3-4-5-6 -> 7 (Segitujuh) | Titik Biru +45 CW (0-45-90-135 -> 180 di Bawah)',
    type: 'mcq',
    svgFigure: PV_FGS_2_SVG,
    prompt:
      'Jumlah sisi poligon dan sudut kemiringan batang merah bertitik biru di dalamnya berubah teratur dari tahap pertama sampai keempat. Gambar manakah yang melanjutkan pola kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Segitujuh (7 sisi) dengan batang merah vertikal dan titik biru di ujung bawah (180 derajat).',
        svgFigure: optPvPolyRotBar(7, 180, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Segitujuh (7 sisi) dengan batang merah vertikal dan titik biru di ujung atas (0 derajat).',
        svgFigure: optPvPolyRotBar(7, 0, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segienam (6 sisi) dengan batang merah vertikal dan titik biru di ujung bawah (180 derajat).',
        svgFigure: optPvPolyRotBar(6, 180, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Segitujuh (7 sisi) dengan batang merah miring dan titik biru di kiri bawah (225 derajat).',
        svgFigure: optPvPolyRotBar(7, 225, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Segidelapan (8 sisi) dengan batang merah vertikal dan titik biru di ujung bawah (180 derajat).',
        svgFigure: optPvPolyRotBar(8, 180, 'Opsi E'),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Hitung sisi poligon: 3 -> 4 -> 5 -> 6 -> wajib 7 sisi (segitujuh; coret Opsi C dan E). | Langkah 2: Lacak titik biru ujung batang (+45 derajat CW): Atas (0) -> Kanan Atas (45) -> Kanan (90) -> Kanan Bawah (135) -> BAWAH (180 derajat; coret Opsi B dan D). | Langkah 3: Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A tepat menampilkan segitujuh (7 sisi) dengan batang merah tegak vertikal dan penanda titik biru berada di ujung bawah (180 derajat).\n\nKonsep Kunci: Ketika sebuah batang simetris diberi penanda titik pada salah satu ujungnya, rotasi 180 derajat tidak sama dengan 0 derajat; selalu ikuti arah ujung bertitik.\n\nLangkah Analisis:\n1. Jumlah sisi poligon bertambah tepat +1 per langkah: segitiga (3), persegi (4), segilima (5), segienam (6), sehingga tahap kelima adalah segitujuh (7 sisi).\n2. Batang merah berputar +45 derajat searah jarum jam tiap langkah, dengan titik biru bergerak dari 0 derajat (atas) -> 45 derajat -> 90 derajat (kanan) -> 135 derajat (kanan bawah) -> 180 derajat (bawah).\n3. Posisi akhir adalah segitujuh dengan batang vertikal bertitik biru di bawah.\n\nAnalisis Opsi & Jebakan:\n- Opsi B menempatkan titik biru di ujung atas (0 derajat), jebakan jika hanya melihat garis vertikal tanpa memperhatikan ujung bertanda.\n- Opsi C dan E keliru menghitung jumlah sisi (6 atau 8 alih-alih 7).',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Progresi Poligon & Batang Bertitik',
      subtitle: 'Penambahan sisi berurutan disertai rotasi searah jarum jam pada batang pusat',
      rules: [
        { axis: 'Sisi Poligon', change: 'Bertambah +1 setiap langkah (3 -> 4 -> 5 -> 6 -> 7 sisi)', badge: '+1' },
        { axis: 'Arah Titik Biru', change: 'Berputar +45 derajat CW (135 kanan bawah -> 180 bawah)', badge: '+45°' },
      ],
      resultSummary: 'Segitujuh beraturan dengan batang merah vertikal dan titik biru di ujung bawah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-3',
    category: 'TIU',
    subtopic: 'Serial Figural - Kuadran Berarsir, Siklus 3 Warna & Titik Orbit',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Serial 4 Langkah: Arsiran +1 CCW + Siklus Warna Biru-Merah-Hijau + Titik +1 CW',
    mnemonic: 'Arsir CCW (TL-BL-BR-TR -> TL) | Warna Siklus 3 (B-M-H-B -> Merah!) | Titik CW (TR-BR-BL-TL -> TR)',
    type: 'mcq',
    svgFigure: PV_FGS_3_SVG,
    prompt:
      'Kuadran berarsir berpindah sambil berganti warna secara siklik, sementara titik hitam bergerak berlawanan arah di dalam kotak empat petak. Tentukan wujud kotak kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Arsiran biru di kuadran kiri atas dan titik hitam di kuadran kanan atas.',
        svgFigure: optPvShiftHatchQuad('TL', PV_BLUE, 'TR', 'pv-fg-s3-optA', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Arsiran hijau di kuadran kiri atas dan titik hitam di kuadran kanan atas.',
        svgFigure: optPvShiftHatchQuad('TL', PV_EMERALD, 'TR', 'pv-fg-s3-optB', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Arsiran merah di kuadran kanan bawah dan titik hitam di kuadran kanan atas.',
        svgFigure: optPvShiftHatchQuad('BR', PV_CRIMSON, 'TR', 'pv-fg-s3-optC', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Arsiran merah di kuadran kiri atas dan titik hitam di kuadran kiri bawah.',
        svgFigure: optPvShiftHatchQuad('TL', PV_CRIMSON, 'BL', 'pv-fg-s3-optD', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Arsiran merah di kuadran kiri atas dan titik hitam di kuadran kanan atas.',
        svgFigure: optPvShiftHatchQuad('TL', PV_CRIMSON, 'TR', 'pv-fg-s3-optE', 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Kuadran berarsir berputar +1 CCW (kiri atas -> kiri bawah -> kanan bawah -> kanan atas -> kembali KIRI ATAS; coret Opsi C). | Langkah 2: Titik hitam berputar +1 CW (kanan atas -> kanan bawah -> kiri bawah -> kiri atas -> kembali KANAN ATAS; coret Opsi D). | Langkah 3: Warna arsiran bersiklus 3: Biru -> Merah -> Hijau -> Biru -> langkah 5 wajib MERAH (coret Opsi A dan B) -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat menggabungkan siklus periode-4 posisi kuadran (kembali ke kiri atas dan kanan atas) dengan siklus periode-3 warna arsiran yang jatuh pada warna merah.\n\nKonsep Kunci: Ketika dua atribut memiliki periode berbeda (posisi berperiode 4, warna berperiode 3), tahap kelima tidak otomatis identik dengan tahap pertama.\n\nLangkah Analisis:\n1. Kuadran berarsir melangkah +1 berlawanan arah jarum jam: TL -> BL -> BR -> TR -> tahap 5 kembali ke TL (kiri atas).\n2. Titik hitam melangkah +1 searah jarum jam: TR -> BR -> BL -> TL -> tahap 5 kembali ke TR (kanan atas).\n3. Warna arsiran berputar dalam siklus tiga warna: (1) Biru -> (2) Merah -> (3) Hijau -> (4) Biru -> (5) Merah.\n\nAnalisis Opsi & Jebakan:\n- Opsi A adalah jebakan klasik: mengira tahap ke-5 mengulang gambar tahap ke-1 secara utuh (warna biru) padahal siklus warnanya berperiode 3.\n- Opsi B melompat langsung ke hijau, sedangkan Opsi D keliru arah gerak titik hitam.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Siklus Ganda Periode 4 dan Periode 3',
      subtitle: 'Posisi berulang setiap 4 langkah, warna arsiran berulang setiap 3 langkah',
      rules: [
        { axis: 'Kuadran Arsiran', change: 'Geser +1 CCW (TL -> BL -> BR -> TR -> kembali TL)', badge: 'CCW' },
        { axis: 'Siklus Warna', change: 'Periode 3 warna: Biru -> Merah -> Hijau -> Biru -> Merah', badge: 'Mod3' },
        { axis: 'Titik Hitam', change: 'Geser +1 CW (TR -> BR -> BL -> TL -> kembali TR)', badge: 'CW' },
      ],
      resultSummary: 'Kuadran kiri atas berarsir merah dengan titik hitam berada di kuadran kanan atas.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-4',
    category: 'TIU',
    subtopic: 'Serial Figural - Pertumbuhan Kisi Titik & Rotasi Penanda Tepi',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Serial 4 Langkah: Titik Bertambah +2 (1-3-5-7-9) + Penanda Tepi +90 CW',
    mnemonic: 'Titik Bilangan Ganjil (+2): 1-3-5-7 -> 9 Penuh | Segitiga Merah Tepi CW (T-R-B-L -> Atas)',
    type: 'mcq',
    svgFigure: PV_FGS_4_SVG,
    prompt:
      'Perhatikan pertambahan jumlah titik biru di dalam kotak serta perpindahan segitiga penanda merah di tepi luar sepanjang empat langkah. Tentukan gambar kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Delapan titik biru di dalam kotak dan penanda segitiga merah di sisi atas.',
        svgFigure: optPvDotGridPointer(8, 'T', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Sembilan titik biru penuh di dalam kotak dan penanda segitiga merah di sisi atas.',
        svgFigure: optPvDotGridPointer(9, 'T', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Sembilan titik biru penuh di dalam kotak dan penanda segitiga merah di sisi bawah.',
        svgFigure: optPvDotGridPointer(9, 'B', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Sembilan titik biru penuh di dalam kotak dan penanda segitiga merah di sisi kanan.',
        svgFigure: optPvDotGridPointer(9, 'R', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Tujuh titik biru di dalam kotak dan penanda segitiga merah di sisi atas.',
        svgFigure: optPvDotGridPointer(7, 'T', 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Hitung jumlah titik biru: 1 -> 3 -> 5 -> 7 (selalu +2 bilangan ganjil) -> tahap 5 wajib 9 titik penuh (coret Opsi A dan E). | Langkah 2: Penanda segitiga merah berputar +90 derajat CW: Atas -> Kanan -> Bawah -> Kiri -> kembali ATAS (coret Opsi C dan D). | Langkah 3: Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat menampilkan sembilan titik biru penuh (3 baris x 3 kolom) dan segitiga penanda merah kembali di sisi atas.\n\nKonsep Kunci: Gabungkan identifikasi deret aritmetika kuantitas elemen (+2 per kotak) dengan siklus posisi empat sisi tepi bingkai.\n\nLangkah Analisis:\n1. Banyak titik biru mengikuti barisan bilangan ganjil: 1, 3, 5, 7 (bertambah +2 secara simetris tiap langkah), sehingga langkah kelima memuat 7 + 2 = 9 titik biru.\n2. Segitiga penanda merah di luar kotak berputar +90 derajat searah jarum jam: Atas -> Kanan -> Bawah -> Kiri -> kembali ke sisi Atas.\n3. Kombinasi kedua pola menghasilkan kotak penuh 9 titik dengan penanda merah di atas.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru menambah hanya +1 titik dari 7 menjadi 8.\n- Opsi C dan D salah membaca arah rotasi penanda segitiga merah.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Deret Titik Ganjil & Rotasi Penanda',
      subtitle: 'Pertambahan kuadratis-aritmetika +2 titik dipadu rotasi tepi +90 CW',
      rules: [
        { axis: 'Jumlah Titik Biru', change: 'Naik +2 setiap tahap (1 -> 3 -> 5 -> 7 -> 9 titik penuh)', badge: '+2' },
        { axis: 'Segitiga Merah', change: 'Rotasi tepi +90 derajat CW (Atas -> Kanan -> Bawah -> Kiri -> Atas)', badge: '+90°' },
      ],
      resultSummary: 'Kotak penuh berisi sembilan titik biru dengan segitiga merah menunjuk dari sisi atas.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-5',
    category: 'TIU',
    subtopic: 'Serial Figural - Pantulan Rel, Flip Isi & Diagonal Bergantian',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Serial 4 Langkah: Pantulan Ping-Pong Rel (2-3-4-3-2) + Flip Isi + Balik Diagonal',
    mnemonic: 'Rel Pantul 2-3-4-3 -> 2 | Langkah Ganjil: Lingkaran Merah Penuh + Diagonal Miring Kanan (/)',
    type: 'mcq',
    svgFigure: PV_FGS_5_SVG,
    prompt:
      'Lingkaran merah bergerak menyusuri empat titik rel bagian atas sambil berganti isian, sedangkan garis diagonal biru di kotak bawah ikut berubah. Tentukan susunan tahap kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Lingkaran merah penuh di posisi ke-1 (paling kiri) dan garis diagonal miring ke kanan atas (/).',
        svgFigure: optPvBounceToggle(0, true, true, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Lingkaran merah kosong di posisi ke-2 dan garis diagonal miring ke kanan atas (/).',
        svgFigure: optPvBounceToggle(1, false, true, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Lingkaran merah penuh di posisi ke-2 dan garis diagonal miring ke kanan bawah (\\).',
        svgFigure: optPvBounceToggle(1, true, false, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Lingkaran merah penuh di posisi ke-2 dan garis diagonal miring ke kanan atas (/).',
        svgFigure: optPvBounceToggle(1, true, true, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Lingkaran merah penuh di posisi ke-4 (paling kanan) dan garis diagonal miring ke kanan atas (/).',
        svgFigure: optPvBounceToggle(3, true, true, 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Lintasan rel memantul di ujung kanan (posisi 2 -> 3 -> 4 -> memantul ke 3 -> lanjut ke kiri di POSISI 2; coret Opsi A dan E). | Langkah 2: Isi lingkaran merah bergantian penuh-kosong-penuh-kosong -> langkah 5 PENUH (coret Opsi B). | Langkah 3: Diagonal biru bergantian / - \\ - / - \\ -> langkah 5 miring kanan atas (/) (coret Opsi C) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D akurat menempatkan lingkaran merah penuh pada titik rel ke-2 dengan diagonal biru miring ke kanan atas (/).\n\nKonsep Kunci: Pada gerak memantul (ping-pong) di rel terbatas, titik belok di ujung mengubah arah langkah dari +1 menjadi -1 secara berkelanjutan sampai menyentuh ujung sebaliknya.\n\nLangkah Analisis:\n1. Posisi penanda merah pada empat titik rel (1 sampai 4 dari kiri): tahap 1 di titik 2, tahap 2 di titik 3, tahap 3 menyentuh batas kanan di titik 4, tahap 4 memantul ke kiri ke titik 3, maka tahap 5 melanjutkan gerak ke kiri ke titik 2.\n2. Isian lingkaran merah berganti setiap tahap: ganjil (1, 3, 5) terisi penuh merah, genap (2, 4) kosong bergaris tepi merah.\n3. Kemiringan batang biru di kotak bawah berganti setiap tahap: ganjil miring kanan atas (/), genap miring kanan bawah (\\), sehingga tahap 5 miring kanan atas (/).\n\nAnalisis Opsi & Jebakan:\n- Opsi A melompati dua titik sekaligus dari titik 3 langsung ke titik 1.\n- Opsi B lupa mengisi penuh lingkaran merah, sedangkan Opsi C keliru arah kemiringan diagonal biru.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Gerak Pantul Rel & Dua Saklar Biner',
      subtitle: 'Lintasan memantul kiri-kanan berpadu dua atribut bergantian tiap langkah',
      rules: [
        { axis: 'Posisi Rel', change: 'Gerak pantul di 4 titik: 2 -> 3 -> 4 (pantul) -> 3 -> 2', badge: 'Rel' },
        { axis: 'Isi Penanda', change: 'Bergantian penuh dan kosong (tahap ganjil ke-5 = penuh merah)', badge: 'Flip' },
        { axis: 'Garis Diagonal', change: 'Bergantian / dan \\ (tahap ganjil ke-5 = miring kanan atas /)', badge: 'Diag' },
      ],
      resultSummary: 'Lingkaran merah penuh pada titik rel ke-2 dan garis diagonal biru miring ke kanan atas (/).',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-6',
    category: 'TIU',
    subtopic: 'Serial Figural - Ayunan Bandul, Warna Bola & Bilah Penghitung',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Serial 4 Langkah: Ayunan Bandul Kiri-Tengah-Kanan-Tengah + Warna Bergantian + Bilah +1',
    mnemonic: 'Ayunan Kiri-Tengah-Kanan-Tengah -> Kiri | Warna H-B-H-B -> Hijau | Bilah Atas 1-2-3-4 -> 5',
    type: 'mcq',
    svgFigure: PV_FGS_6_SVG,
    prompt:
      'Bandul di bawah garis tumpu berayun periodik disertai perubahan warna bola dan pertambahan jumlah bilah merah di bagian atas. Tentukan gambar pada tahap kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Bandul mengayun ke kiri, bola berwarna hijau, dan terdapat lima bilah merah di atas.',
        svgFigure: optPvPendulumBars('left', PV_EMERALD, 5, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Bandul mengayun ke kanan, bola berwarna hijau, dan terdapat lima bilah merah di atas.',
        svgFigure: optPvPendulumBars('right', PV_EMERALD, 5, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Bandul mengayun ke kiri, bola berwarna biru, dan terdapat lima bilah merah di atas.',
        svgFigure: optPvPendulumBars('left', PV_BLUE, 5, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Bandul mengayun ke kiri, bola berwarna hijau, dan terdapat empat bilah merah di atas.',
        svgFigure: optPvPendulumBars('left', PV_EMERALD, 4, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Bandul tegak di tengah, bola berwarna hijau, dan terdapat lima bilah merah di atas.',
        svgFigure: optPvPendulumBars('center', PV_EMERALD, 5, 'Opsi E'),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Siklus ayunan bandul berperiode 4: Kiri -> Tengah -> Kanan -> Tengah -> kembali KIRI (coret Opsi B dan E). | Langkah 2: Warna bola bergantian Hijau-Biru-Hijau-Biru -> tahap 5 HIJAU (coret Opsi C). | Langkah 3: Bilah merah di atas naik +1 (1, 2, 3, 4 -> 5 bilah; coret Opsi D) -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A tepat memadukan posisi bandul mengayun ke kiri, bola berwarna hijau, dan lima bilah penghitung merah di bagian atas.\n\nKonsep Kunci: Gerakan osilasi harmonik (bandul) melalui posisi tengah dua kali dalam satu siklus penuh: Kiri -> Tengah -> Kanan -> Tengah -> Kiri.\n\nLangkah Analisis:\n1. Arah ayunan bandul bergerak bolak-balik secara periodik: (1) Kiri -> (2) Tengah -> (3) Kanan -> (4) Tengah, sehingga tahap (5) kembali mengayun ke Kiri.\n2. Warna bola bandul berganti di setiap langkah: tahap ganjil (1, 3, 5) selalu hijau dan tahap genap (2, 4) selalu biru.\n3. Jumlah bilah vertikal merah di atas garis tumpu bertambah +1 tiap kotak (1 -> 2 -> 3 -> 4 -> 5 bilah).\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru mengayunkan bandul ke kanan seolah memantul balik dari tahap 4 tanpa menyelesaikan siklus ke kiri.\n- Opsi C salah warna bola (biru), sedangkan Opsi D lupa menambah bilah kelima.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Osilasi Bandul & Penghitung Bilah',
      subtitle: 'Siklus ayunan 4 fase dipadukan paritas warna dan progresi bilah',
      rules: [
        { axis: 'Fase Bandul', change: 'Osilasi 4 fase: Kiri -> Tengah -> Kanan -> Tengah -> Kiri', badge: 'F1' },
        { axis: 'Warna Bola', change: 'Bergantian hijau dan biru (tahap ganjil ke-5 = hijau)', badge: 'F2' },
        { axis: 'Bilah Atas', change: 'Bertambah +1 setiap kotak (1 -> 2 -> 3 -> 4 -> 5 bilah merah)', badge: '+1' },
      ],
      resultSummary: 'Bandul mengayun ke kiri dengan bola hijau dan lima bilah vertikal merah di atas.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-7',
    category: 'TIU',
    subtopic: 'Ketidaksamaan Figural - Invarian Rotasi & Kiralitas Cermin',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Ketidaksamaan Figural: Uji Kiralitas 2D (4 Rotasi Murni vs 1 Pencerminan)',
    mnemonic: 'Telusuri dari Ekor Batang Menuju Kepala Titik Merah -> Lengan Biru & Kepala Selalu Menjorok ke KANAN!',
    type: 'mcq',
    svgFigure: PV_FGS_7_SVG,
    prompt:
      'Amati kelima figur anak kunci asimetris berlabel A sampai E pada panel di atas. Empat figur saling ekuivalen hanya melalui perputaran bidang datar, sedangkan satu figur menyimpang akibat pencerminan (flip). Figur manakah yang menyimpang?',
    options: [
      {
        label: 'A',
        text: 'Kunci asimetris tegak (0 derajat) dengan lengan dan titik merah menjorok ke kanan.',
        svgFigure: optPvOddChirality('rot0', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Kunci asimetris hasil rotasi 90 derajat searah jarum jam.',
        svgFigure: optPvOddChirality('rot90', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Kunci asimetris hasil rotasi 180 derajat.',
        svgFigure: optPvOddChirality('rot180', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Kunci asimetris hasil pencerminan (lengan dan titik merah menjorok ke sisi berlawanan).',
        svgFigure: optPvOddChirality('mirror90', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Kunci asimetris hasil rotasi 270 derajat searah jarum jam.',
        svgFigure: optPvOddChirality('rot270', 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Bayangkan berjalan di sepanjang batang hitam dari ujung ekor polos menuju ujung siku bertitik merah. | Langkah 2: Pada Opsi A, B, C, dan E, lengan biru dan kepala bertitik merah selalu menjorok ke sisi KANAN arah pandang. | Langkah 3: Hanya pada Opsi D keduanya menjorok ke sisi KIRI (hasil cermin) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D adalah satu-satunya gambar yang berbeda karena mengalami pencerminan (kiralitas terbalik), sehingga tidak dapat dihimpitkan dengan keempat gambar lainnya melalui rotasi bidang datar.\n\nKonsep Kunci: Rotasi 2D selalu mempertahankan arah tangan (kiralitas) suatu bentuk asimetris; gunakan uji arah pandang "ekor ke kepala" untuk membedakan rotasi murni dari pencerminan dalam 3 detik.\n\nLangkah Analisis:\n1. Tetapkan orientasi baku dari ujung ekor polos batang hitam menuju sudut siku kepala bertitik merah.\n2. Pada A (0 derajat), B (rotasi 90 CW), C (rotasi 180), dan E (rotasi 270 CW), ketika menatap dari ekor ke kepala, gigi biru dan lengan bertitik merah konsisten menonjol ke sebelah KANAN.\n3. Pada D, ketika menatap dari ujung ekor polos menuju sudut siku kepala, gigi biru dan lengan bertitik merah justru menonjol ke sebelah KIRI.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan E kerap mengecoh karena posisinya mendatar, namun keduanya tetap hasil rotasi 90 dan 270 derajat murni.\n- Opsi C tampak terbalik atas-bawah, tetapi merupakan rotasi 180 derajat yang tetap mempertahankan kiralitas kanan.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Uji Invarian Kiralitas (Rotasi vs Cermin)',
      subtitle: 'Empat figur berada pada kelas rotasi yang sama, satu figur terbalik cermin',
      rules: [
        { axis: 'Arah Uji Batang', change: 'Tarik garis pandang dari ujung ekor polos menuju sudut siku kepala', badge: 'U1' },
        { axis: 'Invarian Mayoritas', change: 'Pada 4 figur, gigi biru dan lengan titik merah menonjol ke sisi KANAN', badge: '4x' },
        { axis: 'Anomali Cermin', change: 'Satu figur memiliki tonjolan ke sisi KIRI (pencerminan bidang)', badge: '1x' },
      ],
      resultSummary: 'Figur anomali adalah kunci mendatar yang gigi biru dan kepala titik merahnya berbalik ke sisi kiri arah pandang.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-8',
    category: 'TIU',
    subtopic: 'Ketidaksamaan Figural - Invarian Jumlah Sisi & Jumlah Titik',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Ketidaksamaan Figural: Relasi Jumlah Sisi Poligon = Jumlah Titik Dalam',
    mnemonic: 'Cocokkan Sisi vs Titik: Segitiga(3=3), Persegi(4=4), Segienam(6=6), Trapesium(4=4) -> Segilima Cuma 4!',
    type: 'mcq',
    svgFigure: PV_FGS_8_SVG,
    prompt:
      'Empat dari lima gambar berlabel A sampai E mematuhi hubungan kuantitatif yang sama antara jumlah sisi bangun datar dan banyaknya titik biru di dalamnya. Manakah satu gambar yang menyimpang?',
    options: [
      {
        label: 'A',
        text: 'Segitiga (3 sisi) berisi 3 titik biru.',
        svgFigure: optPvOddPolyDots('triangle', 3, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Segilima (5 sisi) berisi 4 titik biru.',
        svgFigure: optPvOddPolyDots('pentagon', 4, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Persegi (4 sisi) berisi 4 titik biru.',
        svgFigure: optPvOddPolyDots('square', 4, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Segienam (6 sisi) berisi 6 titik biru.',
        svgFigure: optPvOddPolyDots('hexagon', 6, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Trapesium (4 sisi) berisi 4 titik biru.',
        svgFigure: optPvOddPolyDots('trapezoid', 4, 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Hitung pasangan (sisi, titik) tiap gambar: A=(3,3), B=(5,4), C=(4,4), D=(6,6), E=(4,4). | Langkah 2: Empat gambar memenuhi aturan Jumlah Sisi = Jumlah Titik. | Langkah 3: Hanya B (segilima 5 sisi namun hanya 4 titik) yang melanggar -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B adalah satu-satunya gambar yang melanggar aturan invarian karena segilima memiliki 5 sisi tetapi hanya memuat 4 titik biru di dalamnya.\n\nKonsep Kunci: Pada soal ketidaksamaan berbasis poligon dan elemen dalam, jangan langsung memilih bentuk yang tampak tak beraturan (seperti trapesium) sebelum mengecek rumus relasi kuantitatif (jumlah sisi vs jumlah titik).\n\nLangkah Analisis:\n1. A: Segitiga memiliki 3 sisi dan 3 titik biru (3 = 3, memenuhi).\n2. B: Segilima memiliki 5 sisi tetapi hanya 4 titik biru (5 != 4, menyimpang).\n3. C: Persegi memiliki 4 sisi dan 4 titik biru (4 = 4, memenuhi).\n4. D: Segienam memiliki 6 sisi dan 6 titik biru (6 = 6, memenuhi).\n5. E: Trapesium adalah segiempat dengan 4 sisi dan 4 titik biru (4 = 4, memenuhi).\n\nAnalisis Opsi & Jebakan:\n- Opsi E (trapesium) adalah pengecoh visual utama bagi peserta yang menebak berdasarkan "satu-satunya poligon tidak beraturan" tanpa menghitung sisi dan titik.\n- Opsi A terkadang dipilih karena satu-satunya berjumlah titik ganjil, padahal relasi universalnya adalah kesamaan sisi dan titik.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Invarian Kuantitatif Sisi vs Titik',
      subtitle: 'Bandingkan banyak rusuk bangun luar terhadap banyak titik biru di dalamnya',
      rules: [
        { axis: 'Rumus Invarian', change: 'Banyak titik biru di dalam bangun selalu sama dengan jumlah sisi (n = n)', badge: 'n=n' },
        { axis: 'Cek Mayoritas', change: 'Segitiga (3=3), persegi (4=4), segienam (6=6), dan trapesium (4=4) cocok', badge: '4x' },
        { axis: 'Pelanggaran Aturan', change: 'Segilima (5 sisi) hanya berisi 4 titik biru (selisih 1)', badge: '5!=4' },
      ],
      resultSummary: 'Figur anomali adalah segilima 5 sisi yang hanya memuat 4 titik biru.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-9',
    category: 'TIU',
    subtopic: 'Ketidaksamaan Figural - Orientasi Panah ke Sudut vs Sisi',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Ketidaksamaan Figural: Invarian Arah Panah Menuju Titik Sudut (Vertex)',
    mnemonic: 'Cek Ujung Panah Merah: 4 Kartu Mengarah Tajam ke SUDUT Poligon | 1 Kartu Nabrak SISI DATAR!',
    type: 'mcq',
    svgFigure: PV_FGS_9_SVG,
    prompt:
      'Setiap bangun poligon A sampai E memiliki satu anak panah merah di bagian tengah. Empat di antaranya mengikuti kaidah orientasi spasial yang sama terhadap bingkai luarnya. Manakah satu gambar yang berbeda?',
    options: [
      {
        label: 'A',
        text: 'Segitiga dengan panah merah menunjuk ke atas tepat menuju titik sudut puncak.',
        svgFigure: optPvOddArrowVertex('triUp', 0, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Belah ketupat dengan panah merah menunjuk ke kanan tepat menuju titik sudut kanan.',
        svgFigure: optPvOddArrowVertex('diamond', 90, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segilima dengan panah merah menunjuk ke atas tepat menuju titik sudut puncak.',
        svgFigure: optPvOddArrowVertex('pentUp', 0, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Segienam dengan panah merah menunjuk ke bawah tepat menuju titik sudut bawah.',
        svgFigure: optPvOddArrowVertex('hexPointy', 180, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Persegi tegak dengan panah merah menunjuk ke kanan menuju titik tengah sisi datar kanan.',
        svgFigure: optPvOddArrowVertex('squareFlat', 90, 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Periksa objek yang ditunjuk oleh ujung anak panah merah pada tiap bingkai. | Langkah 2: Pada A (segitiga), B (belah ketupat), C (segilima), dan D (segienam), panah selalu menunjuk tepat ke TITIK SUDUT lancip. | Langkah 3: Hanya pada E (persegi tegak), panah menabrak tegak lurus ke tengah SISI DATAR kanan -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E berbeda sendiri karena anak panah merah di dalam persegi tegak menunjuk ke titik tengah sisi datar, bukan ke titik sudut seperti keempat gambar lainnya.\n\nKonsep Kunci: Pada ketidaksamaan berbasis relasi vektor-bingkai, fokuslah pada hubungan topologis (apakah vektor menembak titik sudut atau memotong tengah sisi), bukan sekadar arah mata angin absolut.\n\nLangkah Analisis:\n1. Pada A (segitiga puncak atas), panah ke utara menunjuk tepat ke titik sudut atas.\n2. Pada B (belah ketupat), panah ke timur menunjuk tepat ke titik sudut kanan.\n3. Pada C (segilima puncak atas), panah ke utara menunjuk tepat ke titik sudut atas.\n4. Pada D (segienam puncak atas-bawah), panah ke selatan menunjuk tepat ke titik sudut bawah.\n5. Pada E (persegi tegak), keempat sudut berada di arah diagonal (45, 135, 225, 315 derajat), sehingga panah ke timur (90 derajat) justru mengarah tegak lurus ke tengah sisi datar kanan.\n\nAnalisis Opsi & Jebakan:\n- Opsi D kerap mengecoh karena satu-satunya panah mengarah ke bawah, padahal secara geometris tetap membidik titik sudut.\n- Opsi B juga mengarah ke kanan seperti E, namun bingkainya belah ketupat sehingga panah tepat mengenai sudut kanan.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Relasi Panah ke Titik Sudut vs Tengah Sisi',
      subtitle: 'Uji target topologis yang dibidik anak panah pada bingkai poligon',
      rules: [
        { axis: 'Aturan Mayoritas', change: 'Pada 4 figur, ujung panah merah membidik tepat ke titik sudut (vertex)', badge: 'Sudut' },
        { axis: 'Pengecoh Arah', change: 'Arah mata angin bervariasi (utara, timur, selatan) sehingga bukan penentu', badge: 'Trap' },
        { axis: 'Anomali Topologi', change: 'Pada persegi tegak, panah timur menabrak tegak lurus titik tengah sisi datar', badge: 'Sisi' },
      ],
      resultSummary: 'Figur anomali adalah persegi tegak yang panah merahnya mengarah ke tengah sisi datar kanan.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgs-10',
    category: 'TIU',
    subtopic: 'Ketidaksamaan Figural - Invarian Simetri Cermin Sumbu',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Ketidaksamaan Figural: Uji Simetri Refleksi 2 Titik Terhadap Garis Sumbu Biru',
    mnemonic: 'Lipat Kertas Tepat di Garis Biru Putus-Putus -> 4 Kartu Titik Merahnya Saling Bertumpuk, 1 Meleset Silang!',
    type: 'mcq',
    svgFigure: PV_FGS_10_SVG,
    prompt:
      'Setiap bangun datar A sampai E dibelah oleh garis sumbu biru putus-putus dan memuat dua titik merah di kedua sisinya. Empat gambar memenuhi sifat simetri lipat yang sama, sedangkan satu gambar menyimpang. Tentukan gambar yang berbeda:',
    options: [
      {
        label: 'A',
        text: 'Lingkaran bersumbu vertikal dengan dua titik merah sejajar simetris di kiri atas dan kanan atas.',
        svgFigure: optPvOddSymmetry('circle', 'vertical', [-11, -7], [11, -7], 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Persegi bersumbu horizontal dengan dua titik merah sejajar simetris di kiri atas dan kiri bawah.',
        svgFigure: optPvOddSymmetry('square', 'horizontal', [-9, -11], [-9, 11], 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Persegi bersumbu vertikal dengan dua titik merah tergeser silang di kiri atas dan kanan bawah.',
        svgFigure: optPvOddSymmetry('square', 'vertical', [-11, -10], [11, 10], 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Belah ketupat bersumbu vertikal dengan dua titik merah sejajar simetris di kiri bawah dan kanan bawah.',
        svgFigure: optPvOddSymmetry('diamond', 'vertical', [-10, 4], [10, 4], 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Segienam bersumbu horizontal dengan dua titik merah sejajar simetris di kanan atas dan kanan bawah.',
        svgFigure: optPvOddSymmetry('hexagon', 'horizontal', [9, -10], [9, 10], 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Bayangkan melipat bangun tepat sepanjang garis biru putus-putus. | Langkah 2: Pada A, B, D, dan E, kedua titik merah berjarak sama dan saling berhadapan tegak lurus sumbu sehingga pasti berimpit saat dilipat. | Langkah 3: Pada C, titik kiri berada di ATAS sedangkan titik kanan berada di BAWAH (tergeser silang, tidak berimpit) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C menyimpang sendiri karena kedua titik merahnya tidak saling mencerminkan terhadap garis sumbu biru vertikal, melainkan tergeser secara diagonal (simetri putar, bukan simetri lipat).\n\nKonsep Kunci: Uji simetri refleksi (lipat) dengan menarik garis hubung antara kedua titik; dua titik saling mencerminkan hanya jika garis hubungnya tegak lurus terhadap sumbu dan terbagi dua sama panjang.\n\nLangkah Analisis:\n1. Pada A (sumbu vertikal), titik kiri dan kanan berada pada ketinggian y yang sama -> simetris cermin.\n2. Pada B (sumbu horizontal), titik atas dan bawah berada pada absis x kiri yang sama -> simetris cermin.\n3. Pada C (sumbu vertikal), titik kiri berada di kuadran kiri atas sementara titik kanan berada di kuadran kanan bawah; garis hubungnya miring diagonal, bukan tegak lurus sumbu -> melanggar simetri lipat.\n4. Pada D (sumbu vertikal) dan E (sumbu horizontal), kedua titik merah saling berhadapan tegak lurus tepat melintasi sumbu -> simetris cermin.\n\nAnalisis Opsi & Jebakan:\n- Opsi A sering menjebak karena satu-satunya bangun lengkung (lingkaran), padahal secara aturan simetri lipat justru valid.\n- Opsi B dan E memakai sumbu horizontal sementara lainnya vertikal, tetapi jumlah sumbu horizontal ada dua sehingga bukan pembeda tunggal.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Uji Simetri Lipat Terhadap Sumbu Biru',
      subtitle: 'Bedakan pasangan titik cermin tegak lurus dari pasangan titik silang diagonal',
      rules: [
        { axis: 'Tes Lipat Sumbu', change: 'Garis hubung dua titik merah harus tegak lurus terhadap garis biru putus-putus', badge: '90°' },
        { axis: 'Kelompok Simetris', change: 'Pada 4 figur, kedua titik tepat berimpit saat dilipat sepanjang sumbu biru', badge: '4x' },
        { axis: 'Anomali Diagonal', change: 'Satu persegi bersumbu vertikal memiliki titik di kiri atas dan kanan bawah', badge: 'Asim' },
      ],
      resultSummary: 'Figur anomali adalah persegi bersumbu vertikal dengan dua titik merah tergeser diagonal kiri atas dan kanan bawah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },

  // ============================================================================
  // 3. PENALARAN MATRIKS 3x3 (10 SOAL: pv-2026-fgm-1 .. pv-2026-fgm-10)
  // Key distribution: 2A (4,7), 2B (2,6), 2C (5,9), 2D (1,8), 2E (3,10)
  // ============================================================================
  {
    id: 'pv-2026-fgm-1',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Latin Square Bentuk, Warna & Titik',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Latin Square 3 Atribut: Bentuk x Warna Isi x Posisi Titik',
    mnemonic: 'Baris 3 Sudah Punya Segitiga-Lingkaran -> Kurang PERSEGI | Biru-Hijau -> KOSONG | Tengah-Kanan -> KIRI',
    type: 'mcq',
    svgFigure: PV_FGM_1_SVG,
    prompt:
      'Setiap baris dan kolom pada matriks 3x3 di atas memuat distribusi unik bentuk bangun, warna isi, dan letak titik merah di bawahnya. Pilihlah gambar tepat untuk melengkapi sel kanan bawah (?):',
    options: [
      {
        label: 'A',
        text: 'Persegi terisi biru dengan titik merah di sisi kiri.',
        svgFigure: optPvMatLatin('square', 'blue', 'L', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Persegi kosong putih dengan titik merah di sisi kanan.',
        svgFigure: optPvMatLatin('square', 'empty', 'R', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segitiga kosong putih dengan titik merah di sisi kiri.',
        svgFigure: optPvMatLatin('triangle', 'empty', 'L', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Persegi kosong putih dengan titik merah di sisi kiri.',
        svgFigure: optPvMatLatin('square', 'empty', 'L', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Lingkaran kosong putih dengan titik merah di sisi kiri.',
        svgFigure: optPvMatLatin('circle', 'empty', 'L', 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Cek bentuk baris 3 (segitiga, lingkaran -> kurang PERSEGI; coret Opsi C dan E). | Langkah 2: Cek warna isi baris 3 (biru, hijau -> kurang KOSONG PUTIH; coret Opsi A). | Langkah 3: Cek posisi titik merah baris 3 (tengah, kanan -> kurang KIRI; coret Opsi B) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D tepat melengkapi aturan Latin Square tiga atribut sekaligus pada baris ketiga dan kolom ketiga: persegi kosong putih bertitik merah di kiri.\n\nKonsep Kunci: Dalam matriks Latin Square 3x3, setiap variasi atribut muncul tepat satu kali di setiap baris dan tepat satu kali di setiap kolom; cukup cari elemen yang belum hadir di baris ketiga lalu cek ulang ke kolom ketiga.\n\nLangkah Analisis:\n1. Bentuk bangun: himpunan {lingkaran, persegi, segitiga}. Baris 3 memuat segitiga dan lingkaran, kolom 3 memuat segitiga dan lingkaran -> elemen tersisa adalah PERSEGI.\n2. Warna isi: himpunan {kosong putih, biru, hijau}. Baris 3 memuat biru dan hijau (kolom 3 memuat hijau dan biru) -> elemen tersisa adalah KOSONG PUTIH.\n3. Posisi titik merah bawah: himpunan {kiri, tengah, kanan}. Baris 3 memuat tengah dan kanan (kolom 3 memuat kanan dan tengah) -> posisi tersisa adalah KIRI.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru warna isi biru yang sudah terpakai di sel kiri baris 3.\n- Opsi B keliru meletakkan titik merah di kanan yang sudah dipakai di sel tengah baris 3.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Latin Square 3 Atribut Matriks 3x3',
      subtitle: 'Setiap baris dan kolom wajib memuat tiga variasi lengkap tanpa pengulangan',
      rules: [
        { axis: 'Bentuk Bangun', change: 'Baris 3 ada segitiga & lingkaran -> target wajib persegi', badge: 'A1' },
        { axis: 'Warna Isian', change: 'Baris 3 ada biru & hijau -> target wajib kosong putih', badge: 'A2' },
        { axis: 'Posisi Titik', change: 'Baris 3 ada tengah & kanan -> target wajib kiri', badge: 'A3' },
      ],
      resultSummary: 'Persegi kosong putih dengan titik merah berada di sudut kiri bawah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-2',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Operasi XOR Rusuk Segienam & Inti',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Operasi XOR: Rusuk Segienam & Berlian Merah Pusat',
    mnemonic: 'Aturan XOR (C1 XOR C2 = C3): Muncul di KEDUA Sel = HAPUS | Muncul di SATU Sel = PERTAHANKAN!',
    type: 'mcq',
    svgFigure: PV_FGM_2_SVG,
    prompt:
      'Pada setiap baris matriks 3x3 di atas, rusuk hitam segienam dan berlian merah pusat di kolom ketiga terbentuk dari operasi logika terhadap kolom pertama dan kedua. Tentukan isi sel (?):',
    options: [
      {
        label: 'A',
        text: 'Tiga rusuk segienam (kanan atas, kiri bawah, kiri atas) disertai berlian merah di pusat.',
        svgFigure: optPvMatHexXor([0, 3, 5, 'C'], 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Tiga rusuk segienam (kanan atas, kiri bawah, kiri atas) tanpa berlian merah di pusat.',
        svgFigure: optPvMatHexXor([0, 3, 5], 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Dua rusuk vertikal (kanan dan kiri) disertai berlian merah di pusat.',
        svgFigure: optPvMatHexXor([1, 4, 'C'], 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Lima rusuk segienam (selain kanan bawah) disertai berlian merah di pusat.',
        svgFigure: optPvMatHexXor([0, 1, 3, 4, 5, 'C'], 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Tiga rusuk segienam (kanan atas, kanan bawah, kiri atas) tanpa berlian merah di pusat.',
        svgFigure: optPvMatHexXor([0, 2, 5], 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Cek berlian merah pusat pada baris 3: ada di kolom 1 DAN ada di kolom 2 -> saling menghapus (XOR = KOSONG; coret Opsi A, C, D). | Langkah 2: Cek rusuk vertikal kiri & kanan: ada di kedua sel -> keduanya terhapus. | Langkah 3: Rusuk yang hanya muncul di satu sel adalah kanan atas (C1), kiri atas (C1), dan kiri bawah (C2; coret Opsi E) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat menerapkan operasi XOR baris ketiga sehingga tersisa tepat tiga rusuk tunggal (kanan atas, kiri atas, kiri bawah) tanpa berlian pusat.\n\nKonsep Kunci: Operasi XOR (Exclusive OR) pada matriks figural meniadakan setiap segmen yang muncul ganda di kolom 1 dan kolom 2, serta mempertahankan segmen yang hanya muncul di salah satu kolom.\n\nLangkah Analisis:\n1. Verifikasi pada baris 1: rusuk kanan (1) dan kanan bawah (2) ada di kedua kolom sehingga hilang di kolom 3, sedangkan rusuk kanan atas (0), kiri bawah (3), kiri (4), dan berlian pusat hanya muncul tunggal sehingga tetap tampil.\n2. Verifikasi pada baris 2: rusuk kanan atas (0) dan kiri atas (5) muncul ganda sehingga terhapus, menyisakan kanan bawah (2), kiri bawah (3), dan berlian pusat.\n3. Terapkan pada baris 3: C1 = {kanan atas, kanan, kiri, kiri atas, berlian} dan C2 = {kanan, kiri bawah, kiri, berlian}. Elemen ganda {kanan, kiri, berlian} dihapus, menyisakan {kanan atas, kiri atas, kiri bawah}.\n\nAnalisis Opsi & Jebakan:\n- Opsi A lupa menghapus berlian merah yang muncul pada kolom 1 dan kolom 2.\n- Opsi C memakai operasi irisan (AND), sedangkan Opsi D memakai operasi gabungan (OR).',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Operasi XOR Rusuk Segienam',
      subtitle: 'Elemen kembar saling meniadakan, elemen tunggal dipertahankan',
      rules: [
        { axis: 'Rusuk Ganda (Hapus)', change: 'Rusuk vertikal kanan dan kiri hadir di C1 & C2 -> dihapus', badge: 'XOR' },
        { axis: 'Berlian Pusat', change: 'Muncul di C1 dan C2 -> saling meniadakan (kosong)', badge: '0' },
        { axis: 'Rusuk Tunggal (Simpan)', change: 'Kanan atas (C1), kiri atas (C1), dan kiri bawah (C2) tetap tampil', badge: '1' },
      ],
      resultSummary: 'Tiga rusuk segienam (kanan atas, kiri atas, kiri bawah) tanpa berlian merah di pusat.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-3',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Penjumlahan Ganda Titik & Bilah',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Aritmetika Dua Kanal: Titik Biru (C1+C2) & Bilah Merah (C1+C2)',
    mnemonic: 'Atas Biru: 1 + 3 = 4 Titik | Bawah Merah: 3 + 2 = 5 Bilah -> (4 Biru, 5 Merah)',
    type: 'mcq',
    svgFigure: PV_FGM_3_SVG,
    prompt:
      'Setiap sel terbagi menjadi bagian atas berisi titik biru dan bagian bawah berisi bilah vertikal merah. Temukan hubungan numerik antar kolom pada setiap baris untuk melengkapi sel (?):',
    options: [
      {
        label: 'A',
        text: 'Empat titik biru di bagian atas dan empat bilah merah di bagian bawah.',
        svgFigure: optPvMatAddDual(4, 4, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Lima titik biru di bagian atas dan empat bilah merah di bagian bawah.',
        svgFigure: optPvMatAddDual(5, 4, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Tiga titik biru di bagian atas dan lima bilah merah di bagian bawah.',
        svgFigure: optPvMatAddDual(3, 5, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Dua titik biru di bagian atas dan satu bilah merah di bagian bawah.',
        svgFigure: optPvMatAddDual(2, 1, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Empat titik biru di bagian atas dan lima bilah merah di bagian bawah.',
        svgFigure: optPvMatAddDual(4, 5, 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Hitung kanal atas (titik biru) per baris: B1 (1+2=3), B2 (2+3=5), maka B3 = 1 + 3 = 4 titik biru (coret Opsi B, C, D). | Langkah 2: Hitung kanal bawah (bilah merah) per baris: B1 (2+1=3), B2 (1+3=4), maka B3 = 3 + 2 = 5 bilah merah (coret Opsi A). | Langkah 3: Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat menghasilkan 4 titik biru di bagian atas (1 + 3) dan 5 bilah merah di bagian bawah (3 + 2).\n\nKonsep Kunci: Pada matriks kuantitatif dua zona, hitung masing-masing kanal secara terpisah sebagai persamaan baris C1 + C2 = C3 agar angka atas dan bawah tidak tertukar.\n\nLangkah Analisis:\n1. Kanal titik biru (zona atas): Baris 1 = 1 + 2 = 3; Baris 2 = 2 + 3 = 5; maka Baris 3 = 1 + 3 = 4 titik biru.\n2. Kanal bilah merah (zona bawah): Baris 1 = 2 + 1 = 3; Baris 2 = 1 + 3 = 4; maka Baris 3 = 3 + 2 = 5 bilah merah.\n3. Sel kanan bawah memuat 4 titik biru di atas garis pemisah dan 5 bilah merah di bawahnya.\n\nAnalisis Opsi & Jebakan:\n- Opsi B menukar angka hasil menjadi 5 titik biru dan 4 bilah merah (seperti sel kanan baris 2).\n- Opsi D keliru menggunakan selisih |C1 - C2| bukannya penjumlahan C1 + C2.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Penjumlahan Dua Kanal Independen',
      subtitle: 'Zona titik biru dan zona bilah merah sama-sama mengikuti C1 + C2 = C3',
      rules: [
        { axis: 'Titik Biru (Atas)', change: 'Baris 3: 1 + 3 = 4 titik biru', badge: 'Atas' },
        { axis: 'Bilah Merah (Bawah)', change: 'Baris 3: 3 + 2 = 5 bilah merah', badge: 'Bawah' },
      ],
      resultSummary: 'Empat titik biru di zona atas dan lima bilah vertikal merah di zona bawah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-4',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Rotasi Progresif, Skala & Pergeseran Warna',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Tiga Sumbu: Rotasi (+45 Kolom, +90 Baris) + Skala Baris + Warna Kolom',
    mnemonic: 'Sudut Baris 3: 180-225 -> 270 (Barat) | Baris 3 = Inti BESAR | Kolom 3 = MERAH',
    type: 'mcq',
    svgFigure: PV_FGM_4_SVG,
    prompt:
      'Arah jarum, ukuran lingkaran inti, dan warna inti pada matriks 3x3 di atas berubah secara sistematis menurut baris dan kolom. Manakah gambar yang tepat mengisi sel (?):',
    options: [
      {
        label: 'A',
        text: 'Jarum mengarah ke barat (270 derajat) dengan lingkaran inti besar berwarna merah.',
        svgFigure: optPvMatRotSizeColor(270, 'large', PV_CRIMSON, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Jarum mengarah ke barat (270 derajat) dengan lingkaran inti besar berwarna hijau.',
        svgFigure: optPvMatRotSizeColor(270, 'large', PV_EMERALD, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Jarum mengarah ke barat (270 derajat) dengan lingkaran inti kecil berwarna merah.',
        svgFigure: optPvMatRotSizeColor(270, 'small', PV_CRIMSON, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Jarum mengarah ke barat laut (315 derajat) dengan lingkaran inti besar berwarna merah.',
        svgFigure: optPvMatRotSizeColor(315, 'large', PV_CRIMSON, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Jarum mengarah ke selatan (180 derajat) dengan lingkaran inti besar berwarna merah.',
        svgFigure: optPvMatRotSizeColor(180, 'large', PV_CRIMSON, 'Opsi E'),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Cek warna kolom 3 (merah, merah -> wajib MERAH; coret Opsi B). | Langkah 2: Cek ukuran inti baris 3 (besar, besar -> wajib BESAR; coret Opsi C). | Langkah 3: Cek sudut jarum: ke kanan +45 CW (180 -> 225 -> 270 Barat) dan cek ke bawah kolom 3 (+90 CW: 90 -> 180 -> 270 Barat; coret Opsi D dan E) -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A akurat memenuhi tiga kaidah ortogonal sekaligus: arah jarum 270 derajat (barat), ukuran lingkaran inti besar, dan warna inti merah.\n\nKonsep Kunci: Pada matriks beraturan dua arah, sudut pada sel pojok kanan bawah dapat diverifikasi silang dari baris 3 (+45 CW per kolom) sekaligus dari kolom 3 (+90 CW per baris).\n\nLangkah Analisis:\n1. Sudut jarum bertambah +45 derajat CW tiap bergeser ke kanan: baris 3 bergerak 180 -> 225 -> 270 derajat (Barat). Verifikasi vertikal pada kolom 3 (+90 derajat CW tiap turun baris): 90 -> 180 -> 270 derajat (konsisten).\n2. Ukuran lingkaran inti konstan sepanjang baris dan membesar tiap turun baris: baris 1 kecil, baris 2 sedang, baris 3 besar.\n3. Warna lingkaran inti konstan sepanjang kolom: kolom 1 biru, kolom 2 hijau, kolom 3 merah.\n\nAnalisis Opsi & Jebakan:\n- Opsi D keliru menambah +90 derajat alih-alih +45 derajat saat bergerak ke kanan di baris ketiga.\n- Opsi B dan C masing-masing melanggar konsistensi warna kolom 3 dan skala baris 3.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Matriks 3x3 Rotasi, Skala & Warna',
      subtitle: 'Verifikasi silang baris dan kolom pada tiga atribut terpisah',
      rules: [
        { axis: 'Sudut Jarum', change: 'Ke kanan +45 CW (225 -> 270); ke bawah +90 CW (180 -> 270 Barat)', badge: '270°' },
        { axis: 'Skala Inti (Baris)', change: 'Baris 1 kecil, baris 2 sedang, baris 3 wajib inti besar', badge: 'Skala' },
        { axis: 'Warna Inti (Kolom)', change: 'Kolom 1 biru, kolom 2 hijau, kolom 3 wajib merah', badge: 'Warna' },
      ],
      resultSummary: 'Jarum mengarah tepat ke barat (270 derajat) dengan lingkaran inti besar berwarna merah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-5',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Pertukaran Bentuk Luar-Dalam Siklik',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Rantai Bentuk Luar-Dalam Siklik & Latin Square Pewarnaan',
    mnemonic: 'Bentuk Dalam C2 (Persegi) Naik Jadi Luar C3 | Luar C1 (Ketupat) Masuk Jadi Dalam C3 | Isi = Luar Biru',
    type: 'mcq',
    svgFigure: PV_FGM_5_SVG,
    prompt:
      'Bentuk luar dan bentuk dalam pada matriks 3x3 di atas saling bertukar secara berantai melintasi baris dan kolom disertai tiga mode pewarnaan. Tentukan bangun yang tepat untuk sel (?):',
    options: [
      {
        label: 'A',
        text: 'Persegi putih di luar dan belah ketupat biru di dalam.',
        svgFigure: optPvMatCyclicNest('square', 'diamond', 'innerBlue', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Belah ketupat biru di luar dan persegi putih di dalam.',
        svgFigure: optPvMatCyclicNest('diamond', 'square', 'outerBlue', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Persegi biru di luar dan belah ketupat putih di dalam.',
        svgFigure: optPvMatCyclicNest('square', 'diamond', 'outerBlue', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Persegi putih di luar dan belah ketupat merah di dalam.',
        svgFigure: optPvMatCyclicNest('square', 'diamond', 'innerRed', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Lingkaran biru di luar dan belah ketupat putih di dalam.',
        svgFigure: optPvMatCyclicNest('circle', 'diamond', 'outerBlue', 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Cek rantai bentuk luar baris 3 (belah ketupat, lingkaran -> wajib PERSEGI; coret Opsi B dan E). | Langkah 2: Cek bentuk dalam baris 3 (lingkaran, persegi -> wajib BELAH KETUPAT). | Langkah 3: Cek mode warna baris 3 (dalam merah, dalam biru -> kurang LUAR BIRU & DALAM PUTIH; coret Opsi A dan D) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat menempatkan persegi biru di luar membungkus belah ketupat putih di dalam sesuai rantai pertukaran siklik dan distribusi Latin Square pewarnaan.\n\nKonsep Kunci: Pada rantai bangun bersarang tiga jenis, bentuk dalam kolom ke-k selalu membesar menjadi bentuk luar kolom ke-(k+1), sekaligus memenuhi syarat Latin Square di setiap baris dan kolom.\n\nLangkah Analisis:\n1. Rantai bentuk luar-dalam baris 3: C1 = (belah ketupat luar, lingkaran dalam) -> C2 = (lingkaran luar, persegi dalam) -> maka C3 wajib menaikkan persegi ke luar dan mengembalikan belah ketupat ke dalam: (persegi luar, belah ketupat dalam).\n2. Verifikasi kolom 3: luar = {belah ketupat, lingkaran, ? = persegi} dan dalam = {lingkaran, persegi, ? = belah ketupat} (cocok sempurna).\n3. Tiga mode warna {dalam biru, luar biru, dalam merah} muncul tepat sekali per baris dan kolom. Pada baris 3 sudah ada dalam merah dan dalam biru -> tersisa mode LUAR BIRU & DALAM PUTIH.\n\nAnalisis Opsi & Jebakan:\n- Opsi A membalik posisi warna biru dari luar ke dalam.\n- Opsi B menukar posisi persegi dan belah ketupat antara luar dan dalam.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Rantai Luar-Dalam Siklik & Mode Warna',
      subtitle: 'Bentuk dalam sel sebelumnya selalu naik menjadi bentuk luar sel berikutnya',
      rules: [
        { axis: 'Bentuk Luar', change: 'Baris 3 ada belah ketupat & lingkaran -> naikkan persegi ke luar', badge: 'Luar' },
        { axis: 'Bentuk Dalam', change: 'Baris 3 ada lingkaran & persegi -> kembalikan belah ketupat ke dalam', badge: 'Dalam' },
        { axis: 'Mode Pewarnaan', change: 'Baris 3 ada dalam-merah & dalam-biru -> wajib luar-biru & dalam-putih', badge: 'Warna' },
      ],
      resultSummary: 'Persegi terisi biru di luar dengan belah ketupat putih di bagian dalam.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-6',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Gabungan Kuadran & Warna Irisan',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Gabungan Kuadran (OR): Tunggal = Arsir Hijau, Tumpang Tindih = Merah Penuh',
    mnemonic: 'C1 OR C2 = C3 | 1 Kali Arsir = Hijau Arsir (TL & BR) | 2 Kali Arsir (Irisan) = Merah Penuh (TR & BL)',
    type: 'mcq',
    svgFigure: PV_FGM_6_SVG,
    prompt:
      'Kolom ketiga di setiap baris merupakan hasil tumpang tindih kuadran berarsir dari kolom pertama dan kedua dengan aturan khusus warna irisan. Tentukan gambar pengganti (?):',
    options: [
      {
        label: 'A',
        text: 'Keempat kuadran semuanya terisi arsir hijau tanpa warna merah.',
        svgFigure: optPvMatQuadUnion(['hatch', 'hatch', 'hatch', 'hatch'], 'pv-fg-m6-optA', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Kuadran kiri atas dan kanan bawah berarsir hijau; kanan atas dan kiri bawah terisi merah penuh.',
        svgFigure: optPvMatQuadUnion(['hatch', 'solid', 'hatch', 'solid'], 'pv-fg-m6-optB', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Hanya kuadran kiri atas dan kanan bawah berarsir hijau, sedangkan kanan atas dan kiri bawah kosong.',
        svgFigure: optPvMatQuadUnion(['hatch', 'empty', 'hatch', 'empty'], 'pv-fg-m6-optC', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Kuadran kiri atas dan kanan bawah terisi merah penuh; kanan atas dan kiri bawah berarsir hijau.',
        svgFigure: optPvMatQuadUnion(['solid', 'hatch', 'solid', 'hatch'], 'pv-fg-m6-optD', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Hanya kuadran kanan atas dan kiri bawah terisi merah penuh, sedangkan kiri atas dan kanan bawah kosong.',
        svgFigure: optPvMatQuadUnion(['empty', 'solid', 'empty', 'solid'], 'pv-fg-m6-optE', 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Aturan baris 1 & 2: muncul di 1 kolom = ARSIR HIJAU; muncul di 2 kolom (irisan) = MERAH PENUH. | Langkah 2: Cek baris 3 per petak: Kiri Atas (hanya C2 = Hijau), Kanan Atas (C1 & C2 = Merah), Kanan Bawah (hanya C1 = Hijau), Kiri Bawah (C1 & C2 = Merah). | Langkah 3: Hijau di TL-BR & Merah di TR-BL -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat menggabungkan kedua peta kuadran baris ketiga dengan membedakan petak tunggal (arsir hijau di kiri atas dan kanan bawah) dari petak irisan ganda (merah penuh di kanan atas dan kiri bawah).\n\nKonsep Kunci: Berbeda dengan XOR yang menghapus irisan, aturan gabungan bertanda (OR + Overlap Highlight) mempertahankan semua petak terisi sambil menandai petak irisan dengan warna kontras merah penuh.\n\nLangkah Analisis:\n1. Verifikasi baris 1: C1 (TL, BR) + C2 (TR, BR) -> BR muncul ganda berubah merah penuh, TL dan TR muncul tunggal tetap arsir hijau.\n2. Verifikasi baris 2: C1 (TL, TR) + C2 (TL, BL) -> TL muncul ganda berubah merah penuh, TR dan BL tetap arsir hijau.\n3. Terapkan pada baris 3: C1 = {TR, BR, BL} dan C2 = {TL, TR, BL}.\n4. Irisan {TR, BL} berubah MERAH PENUH, sedangkan petak tunggal {TL, BR} tetap ARSIR HIJAU.\n\nAnalisis Opsi & Jebakan:\n- Opsi A melakukan gabungan OR biasa tanpa mengubah petak irisan menjadi merah.\n- Opsi C memakai aturan XOR (menghapus irisan), sedangkan Opsi D menukar diagonal hijau dan merah.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Gabungan Kuadran & Pewarnaan Irisan',
      subtitle: 'Hitung frekuensi kemunculan tiap kuadran pada C1 dan C2 (0, 1, atau 2 kali)',
      rules: [
        { axis: 'Frekuensi = 1 (Tunggal)', change: 'Kiri atas (C2) dan kanan bawah (C1) tetap berarsir hijau', badge: '1x' },
        { axis: 'Frekuensi = 2 (Irisan)', change: 'Kanan atas dan kiri bawah hadir di C1 & C2 -> berubah merah penuh', badge: '2x' },
      ],
      resultSummary: 'Kiri atas & kanan bawah berarsir hijau, sedangkan kanan atas & kiri bawah terisi merah penuh.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-7',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Progresi Simetri Diagonal Utama',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Aturan Diagonal Serong: Bentuk Invarian + Rotasi +90 CW + Titik +1',
    mnemonic: 'Ikuti Diagonal Utama (1,1)->(2,2)->(3,3): Segitiga Biru Tetap | Putar 0->90->180 Bawah | Titik 1->2->3',
    type: 'mcq',
    svgFigure: PV_FGM_7_SVG,
    prompt:
      'Alih-alih membaca mendatar per baris, amati keteraturan sepanjang garis diagonal serong kanan bawah pada matriks 3x3 di atas. Gambar manakah yang tepat mengisi sel (?):',
    options: [
      {
        label: 'A',
        text: 'Segitiga biru mengarah ke bawah (180 derajat) dengan tiga titik merah di bawahnya.',
        svgFigure: optPvMatDiagProg('triBlue', 180, 3, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Segitiga biru mengarah ke kiri (270 derajat) dengan tiga titik merah di bawahnya.',
        svgFigure: optPvMatDiagProg('triBlue', 270, 3, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Segitiga biru mengarah ke bawah (180 derajat) dengan dua titik merah di bawahnya.',
        svgFigure: optPvMatDiagProg('triBlue', 180, 2, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Kubah hijau mengarah ke bawah (180 derajat) dengan tiga titik merah di bawahnya.',
        svgFigure: optPvMatDiagProg('domeGreen', 180, 3, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Segitiga biru mengarah ke atas (0 derajat) dengan tiga titik merah di bawahnya.',
        svgFigure: optPvMatDiagProg('triBlue', 0, 3, 'Opsi E'),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Cek pola serong kanan bawah: kubah hijau (0,1 -> 1,2) dan blok-L hitam (1,0 -> 2,1) keduanya bentuk TETAP, putar +90 CW, dan titik +1. | Langkah 2: Ikuti diagonal utama (segitiga biru): (0,0) hadap atas + 1 titik -> (1,1) hadap kanan + 2 titik -> (2,2) wajib SEGITIGA BIRU hadap BAWAH (180 derajat) + 3 titik merah. | Langkah 3: Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A akurat meneruskan progresi diagonal utama dari sel kiri atas dan sel tengah: segitiga biru berputar ke 180 derajat (bawah) disertai 3 titik merah.\n\nKonsep Kunci: Pada matriks HOTS CPNS, jika bacaan baris dan kolom tidak memperlihatkan pengulangan seragam, segera uji arah diagonal utama (kiri atas ke kanan bawah).\n\nLangkah Analisis:\n1. Uji diagonal serong atas: kubah hijau (0 derajat, 1 titik) di sel (1,2) melangkah serong kanan bawah ke sel (2,3) menjadi kubah hijau (90 derajat CW, 2 titik).\n2. Uji diagonal serong bawah: blok-L hitam (0 derajat, 1 titik) di sel (2,1) melangkah serong kanan bawah ke sel (3,2) menjadi blok-L hitam (90 derajat CW, 2 titik).\n3. Terapkan aturan identik pada diagonal utama: segitiga biru (0 derajat, 1 titik) -> segitiga biru (90 derajat kanan, 2 titik) -> sel pojok kanan bawah wajib segitiga biru (180 derajat bawah, 3 titik merah).\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru memutar segitiga +180 derajat ke kiri (270 derajat).\n- Opsi C lupa menambah titik merah dari 2 menjadi 3, sedangkan Opsi D keliru mengambil bentuk kubah hijau dari diagonal tetangga.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Progresi Diagonal Utama (Kiri Atas -> Kanan Bawah)',
      subtitle: 'Setiap langkah serong kanan bawah mempertahankan bentuk namun memutar +90 CW dan +1 titik',
      rules: [
        { axis: 'Invarian Bentuk', change: 'Sepanjang diagonal utama, bangun tetap segitiga biru', badge: 'Diag' },
        { axis: 'Rotasi Serong', change: 'Berputar +90 derajat CW tiap langkah serong (0 -> 90 -> 180 bawah)', badge: '+90°' },
        { axis: 'Titik Penanda', change: 'Bertambah +1 tiap langkah serong (1 -> 2 -> 3 titik merah)', badge: '+1' },
      ],
      resultSummary: 'Segitiga biru mengarah ke bawah (180 derajat) dengan tiga titik merah di bawahnya.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-8',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Pengurangan Segmen Jari-Jari',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Pengurangan Spasial (C1 - C2 = C3) pada 8 Jari-Jari Kompas',
    mnemonic: 'Hapus Semua Jari-Jari C2 dari C1: {U,TL,TG,S,BD,B,BL} - {U,TG,BD,BL} = {TL Biru, S Hitam, B Hitam}',
    type: 'mcq',
    svgFigure: PV_FGM_8_SVG,
    prompt:
      'Setiap sel menampilkan sebagian jari-jari kompas (hitam untuk arah utama, biru untuk diagonal). Pada tiap baris, kolom ketiga terbentuk dengan mengurangkan elemen kolom kedua dari kolom pertama. Tentukan isi sel (?):',
    options: [
      {
        label: 'A',
        text: 'Empat jari-jari: utara (hitam), tenggara (biru), barat daya (biru), dan barat laut (biru).',
        svgFigure: optPvMatRaySub([0, 3, 5, 7], 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Empat jari-jari: timur laut (biru), timur (hitam), selatan (hitam), dan barat (hitam).',
        svgFigure: optPvMatRaySub([1, 2, 4, 6], 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Empat jari-jari: timur laut (biru), selatan (hitam), barat (hitam), dan barat laut (biru).',
        svgFigure: optPvMatRaySub([1, 4, 6, 7], 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Tiga jari-jari: timur laut (biru), selatan (hitam), dan barat (hitam).',
        svgFigure: optPvMatRaySub([1, 4, 6], 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Empat jari-jari: timur laut (biru), tenggara (biru), selatan (hitam), dan barat (hitam).',
        svgFigure: optPvMatRaySub([1, 3, 4, 6], 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Hitung jumlah jari-jari (C1 - C2 = C3): B1 (5-2=3), B2 (6-3=3), maka B3 = 7 - 4 = 3 jari-jari saja! | Langkah 2: Di antara lima opsi, hanya Opsi D yang memiliki tepat 3 jari-jari! | Langkah 3: Verifikasi cepat arahnya: dari 7 jari-jari C1 (semua kecuali Timur), hapus {Utara, Tenggara, Barat Daya, Barat Laut} -> sisa {Timur Laut biru, Selatan hitam, Barat hitam} -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D tepat menyisakan tiga jari-jari (timur laut biru, selatan hitam, dan barat hitam) setelah menghapus keempat jari-jari kolom kedua dari tujuh jari-jari kolom pertama.\n\nKonsep Kunci: Pada pengurangan segmen himpunan (C1 \\ C2), gunakan pengecekan kuantitas total segmen (n1 - n2 = n3) sebagai filter kilat sebelum memverifikasi posisi arah tiap garis.\n\nLangkah Analisis:\n1. Verifikasi baris 1: C1 = {U, TL, T, S, B} (5) dikurangi C2 = {TL, S} (2) menghasilkan C3 = {U, T, B} (3).\n2. Verifikasi baris 2: C1 = {U, T, TG, S, BD, BL} (6) dikurangi C2 = {U, TG, BD} (3) menghasilkan C3 = {T, S, BL} (3).\n3. Terapkan pada baris 3: C1 memiliki 7 jari-jari (semua arah kecuali Timur), sedangkan C2 memiliki 4 jari-jari {Utara, Tenggara, Barat Daya, Barat Laut}. Pengurangan menyisakan tepat 3 jari-jari: Timur Laut (biru), Selatan (hitam), dan Barat (hitam).\n\nAnalisis Opsi & Jebakan:\n- Opsi A justru menampilkan isi kolom kedua (elemen yang seharusnya dibuang).\n- Opsi B menambahkan arah Timur yang sejak awal tidak ada di kolom pertama, sedangkan Opsi C dan E lupa menghapus satu jari-jari diagonal.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Pengurangan Himpunan Jari-Jari (C1 - C2)',
      subtitle: 'Hapus seluruh segmen kolom 2 dari kolom 1 dan cek jumlah sisanya',
      rules: [
        { axis: 'Cek Kuantitas', change: 'Baris 3: 7 jari-jari (C1) - 4 jari-jari (C2) = tepat 3 jari-jari', badge: '7-4=3' },
        { axis: 'Jari-Jari Dihapus', change: 'Utara, Tenggara, Barat Daya, dan Barat Laut dihapus', badge: 'Hapus' },
        { axis: 'Jari-Jari Tersisa', change: 'Timur Laut (biru), Selatan (hitam), dan Barat (hitam)', badge: 'Sisa' },
      ],
      resultSummary: 'Tiga jari-jari tersisa: timur laut biru, selatan hitam, dan barat hitam.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-9',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Penjumlahan Sudut Jarum Ganda',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Aritmetika Sudut: Jarum Biru (C1+C2) & Jarum Merah (C1+C2) mod 360',
    mnemonic: 'Ukur dari Utara (0 CW) | Biru B3: 135 + 180 = 315 (Barat Laut) | Merah B3: 90 + 135 = 225 (Barat Daya)',
    type: 'mcq',
    svgFigure: PV_FGM_9_SVG,
    prompt:
      'Setiap dial kompas memuat panah biru panjang dan pin merah pendek yang sudutnya diukur searah jarum jam dari arah utara (0 derajat). Temukan operasi sudut antar kolom untuk menentukan konfigurasi sel (?):',
    options: [
      {
        label: 'A',
        text: 'Panah biru di barat laut (315 derajat) dan pin merah di selatan (180 derajat).',
        svgFigure: optPvMatDualAngleSum(315, 180, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Panah biru di barat (270 derajat) dan pin merah di barat daya (225 derajat).',
        svgFigure: optPvMatDualAngleSum(270, 225, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Panah biru di barat laut (315 derajat) dan pin merah di barat daya (225 derajat).',
        svgFigure: optPvMatDualAngleSum(315, 225, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Panah biru di barat daya (225 derajat) dan pin merah di barat laut (315 derajat).',
        svgFigure: optPvMatDualAngleSum(225, 315, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Panah biru di timur laut (45 derajat) dan pin merah di timur laut (45 derajat).',
        svgFigure: optPvMatDualAngleSum(45, 45, 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Konversi sudut dari Utara = 0 derajat CW. Baris 1: Biru 45+90=135, Merah 90+180=270 (penjumlahan sudut!). | Langkah 2: Hitung Baris 3 Biru: 135 (Tenggara) + 180 (Selatan) = 315 derajat (Barat Laut; coret Opsi B, D, E). | Langkah 3: Hitung Baris 3 Merah: 90 (Timur) + 135 (Tenggara) = 225 derajat (Barat Daya; coret Opsi A) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat menghasilkan sudut penjumlahan baris ketiga: panah biru pada 315 derajat (barat laut) dan pin merah pada 225 derajat (barat daya).\n\nKonsep Kunci: Pada matriks jarum kompas yang selisih antarkolomnya tidak konstan, ubah setiap jarum menjadi bilangan sudut kelipatan 45 derajat dari utara (0 CW) lalu uji operasi penjumlahan sudut C1 + C2 = C3 (modulo 360 derajat).\n\nLangkah Analisis:\n1. Verifikasi Baris 1: Biru 45 + 90 = 135 derajat; Merah 90 + 180 = 270 derajat.\n2. Verifikasi Baris 2: Biru 90 + 135 = 225 derajat; Merah 45 + 90 = 135 derajat.\n3. Terapkan pada Baris 3:\n   - Panah biru panjang: 135 derajat (Tenggara) + 180 derajat (Selatan) = 315 derajat (Barat Laut).\n   - Pin merah pendek: 90 derajat (Timur) + 135 derajat (Tenggara) = 225 derajat (Barat Daya).\n\nAnalisis Opsi & Jebakan:\n- Opsi D menukar sudut hasil antara panah biru dan pin merah.\n- Opsi E mengambil selisih |C2 - C1| = 45 derajat alih-alih menjumlahkan kedua sudut.',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Penjumlahan Sudut Jarum Ganda',
      subtitle: 'Ubah arah kompas ke derajat CW dari utara (0) lalu jumlahkan C1 + C2',
      rules: [
        { axis: 'Panah Biru Panjang', change: 'Baris 3: 135° (Tenggara) + 180° (Selatan) = 315° (Barat Laut)', badge: 'Biru' },
        { axis: 'Pin Merah Pendek', change: 'Baris 3: 90° (Timur) + 135° (Tenggara) = 225° (Barat Daya)', badge: 'Merah' },
      ],
      resultSummary: 'Panah biru panjang mengarah ke barat laut (315 derajat) dan pin merah pendek ke barat daya (225 derajat).',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-fgm-10',
    category: 'TIU',
    subtopic: 'Penalaran Matriks 3×3 - Cincin Konsentris & Paritas Warna Inti',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Matriks 3x3 Cincin & Titik Latin Square + Paritas Warna (Genap Hijau, Ganjil Merah)',
    mnemonic: 'Cincin Baris 3 (3,1 -> 2) | Titik Baris 3 (3,2 -> 1) | Jumlah 2 + 1 = 3 (GANJIL -> MERAH!)',
    type: 'mcq',
    svgFigure: PV_FGM_10_SVG,
    prompt:
      'Banyaknya cincin lingkaran konsentris dan titik inti pada matriks 3x3 di atas mengikuti pola baris-kolom tertentu, sedangkan warna titik inti ditentukan oleh paritas jumlah keduanya. Tentukan gambar tepat bagi sel (?):',
    options: [
      {
        label: 'A',
        text: 'Dua cincin konsentris dengan satu titik inti berwarna hijau.',
        svgFigure: optPvMatRingParity(2, 1, PV_EMERALD, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Dua cincin konsentris dengan dua titik inti berwarna hijau.',
        svgFigure: optPvMatRingParity(2, 2, PV_EMERALD, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Tiga cincin konsentris dengan satu titik inti berwarna hijau.',
        svgFigure: optPvMatRingParity(3, 1, PV_EMERALD, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Satu cincin lingkaran dengan dua titik inti berwarna merah.',
        svgFigure: optPvMatRingParity(1, 2, PV_CRIMSON, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Dua cincin konsentris dengan satu titik inti berwarna merah.',
        svgFigure: optPvMatRingParity(2, 1, PV_CRIMSON, 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Cincin mengikuti Latin Square {1,2,3}: baris 3 ada 3 dan 1 -> wajib 2 CINCIN (coret Opsi C dan D). | Langkah 2: Titik inti mengikuti Latin Square {1,2,3}: baris 3 ada 3 dan 2 -> wajib 1 TITIK (coret Opsi B). | Langkah 3: Uji paritas warna (cincin + titik): genap=hijau (1+1=2, 2+2=4, 3+3=6), ganjil=merah (2+3=5, 1+2=3). Untuk 2 + 1 = 3 (GANJIL) -> MERAH (coret Opsi A) -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat menggabungkan 2 cincin konsentris, 1 titik inti, dan warna titik merah karena jumlah 2 + 1 = 3 bernilai ganjil.\n\nKonsep Kunci: Pada matriks HOTS tingkat lanjut, atribut warna tidak selalu berdiri sendiri sebagai Latin Square (terbukti seluruh baris 2 berwarna hijau), melainkan merupakan fungsi paritas (genap/ganjil) dari total dua atribut numerik.\n\nLangkah Analisis:\n1. Jumlah cincin konsentris membentuk Latin Square {1, 2, 3}: baris 3 sudah memiliki 3 dan 1 (kolom 3 memiliki 3 dan 1) -> target wajib 2 cincin.\n2. Jumlah titik inti membentuk Latin Square {1, 2, 3}: baris 3 sudah memiliki 3 dan 2 (kolom 3 memiliki 2 dan 3) -> target wajib 1 titik.\n3. Cek aturan warna titik inti terhadap jumlah (cincin + titik): sel hijau adalah (1+1=2), (2+2=4), (3+1=4), (1+3=4), (3+3=6) -> seluruhnya GENAP; sel merah adalah (2+3=5), (3+2=5), (1+2=3) -> seluruhnya GANJIL.\n4. Pada sel target, 2 cincin + 1 titik = 3 (GANJIL), sehingga titik tunggal wajib berwarna MERAH.\n\nAnalisis Opsi & Jebakan:\n- Opsi A adalah jebakan terbesar bagi peserta yang hanya mengejar 2 cincin dan 1 titik namun menebak warna hijau secara acak.\n- Opsi D menukar jumlah cincin (1) dan jumlah titik (2).',
    explanationVisual: {
      kind: 'figural_transform',
      title: 'Peta Latin Square Cincin-Titik & Paritas Warna',
      subtitle: 'Tentukan jumlah cincin dan titik terlebih dahulu, lalu uji paritas jumlahnya',
      rules: [
        { axis: 'Jumlah Cincin', change: 'Latin Square baris 3 (3, 1) dan kolom 3 (3, 1) -> wajib 2 cincin', badge: '2' },
        { axis: 'Jumlah Titik', change: 'Latin Square baris 3 (3, 2) dan kolom 3 (2, 3) -> wajib 1 titik', badge: '1' },
        { axis: 'Paritas Warna', change: 'Total (2 + 1 = 3) bernilai ganjil -> warna titik inti wajib merah', badge: 'Ganjil' },
      ],
      resultSummary: 'Dua cincin konsentris dengan satu titik inti berwarna merah.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
];
