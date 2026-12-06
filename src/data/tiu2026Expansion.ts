import type { UniversalQuestion } from '../types/question';
import {
  optArrowCircleSwap,
  optArrowDots,
  optDialNeedle,
  optDualOrbit,
  optFrameArrow,
  optGrid3x3Pair,
  optLBracketCell,
  optLatinSquareCell,
  optMatrix5Quad,
  optPendulumBar,
  optPolyCornerDot,
  optQuadrantPair,
  optSectorDots,
  optSplitDiamond,
  optXorSegments,
} from './figuralSvgBuilders';

/* ============================================================================
 * INLINE SVG FIGURES — TIU FIGURAL CPNS 2026 (15 SOAL)
 * - 5 Analogi Figural (viewBox="0 0 420 100")
 * - 5 Serial Figural 4 Langkah + ? (viewBox="0 0 440 96")
 * - 5 Penalaran Matriks 3x3 Multi-Perspektif (viewBox="0 0 270 270")
 * ============================================================================ */

// 16. Analogi Figural 1: Tukar Luar-Dalam + Inversi Isi + Rotasi 90° CW
const TIU2026_ANALOGY_1_SVG = `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="Analogi figural: persegi kosong dengan segitiga biru menghadap atas menjadi segitiga biru besar menghadap kanan berisi persegi putih, setara lingkaran kosong berisi panah merah menghadap atas menuju tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <rect x="18" y="24" width="52" height="52" fill="none" stroke="#171A1F" stroke-width="2.4"/>
  <polygon points="44,34 56,58 32,58" fill="#0074D9" stroke="#171A1F" stroke-width="1.6"/>
  <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="110" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <polygon points="174,50 124,22 124,78" fill="#0074D9" stroke="#171A1F" stroke-width="2"/>
  <rect x="134" y="40" width="20" height="20" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>

  <rect x="230" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <circle cx="268" cy="50" r="27" fill="none" stroke="#171A1F" stroke-width="2.4"/>
  <polygon points="268,31 282,53 273,53 273,67 263,67 263,53 254,53" fill="#A62626" stroke="#171A1F" stroke-width="1.5"/>
  <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="334" y="12" width="76" height="76" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 17. Analogi Figural 2: Tambah +1 Sisi Poligon + Pencerminan Horizontal Titik Sudut
const TIU2026_ANALOGY_2_SVG = `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="Analogi figural: segitiga bertitik merah di kanan atas menjadi persegi bertitik merah di kiri atas, setara segilima bertitik biru di kanan bawah menuju tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <polygon points="44,24 68,72 20,72" fill="none" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="68" cy="24" r="6" fill="#A62626"/>
  <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="110" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <rect x="126" y="28" width="44" height="44" fill="none" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="124" cy="24" r="6" fill="#A62626"/>
  <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>

  <rect x="230" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <polygon points="268,24 292,42 283,70 253,70 244,42" fill="none" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="292" cy="76" r="6" fill="#0074D9"/>
  <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="334" y="12" width="76" height="76" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 18. Analogi Figural 3: Pembelahan Simetris Vertikal + Pembalikan Arah Lengkungan Keluar
const TIU2026_ANALOGY_3_SVG = `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="Analogi figural: lingkaran dengan sisi kiri biru dan kanan putih terbelah menjadi dua setengah lingkaran saling membelakangi, setara belah ketupat dua warna menuju tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <path d="M44,24 A26,26 0 0,0 44,76 Z" fill="#0074D9" stroke="#171A1F" stroke-width="2"/>
  <path d="M44,24 A26,26 0 0,1 44,76 Z" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="110" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <path d="M122,24 A26,26 0 0,1 122,76 Z" fill="#0074D9" stroke="#171A1F" stroke-width="2"/>
  <path d="M174,24 A26,26 0 0,0 174,76 Z" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>

  <rect x="230" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <polygon points="268,22 242,50 268,78" fill="#A62626" stroke="#171A1F" stroke-width="2"/>
  <polygon points="268,22 294,50 268,78" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="334" y="12" width="76" height="76" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 19. Analogi Figural 4: Transformasi Garis Solid <-> Putus + Rotasi Panah 135° CW
const TIU2026_ANALOGY_4_SVG = `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="Analogi figural: bingkai garis penuh dengan panah mengarah atas menjadi bingkai garis putus dengan panah mengarah kanan bawah 135 derajat searah jarum jam, setara bingkai putus dengan panah mengarah kanan menuju tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <rect x="18" y="24" width="52" height="52" rx="4" fill="none" stroke="#171A1F" stroke-width="2.4"/>
  <line x1="44" y1="64" x2="44" y2="38" stroke="#0074D9" stroke-width="3.2"/>
  <polygon points="44,29 51,41 37,41" fill="#0074D9"/>
  <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="110" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <rect x="122" y="24" width="52" height="52" rx="4" fill="none" stroke="#171A1F" stroke-width="2.2" stroke-dasharray="6 4"/>
  <g transform="rotate(135 148 50)">
    <line x1="148" y1="64" x2="148" y2="38" stroke="#0074D9" stroke-width="3.2"/>
    <polygon points="148,29 155,41 141,41" fill="#0074D9"/>
  </g>
  <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>

  <rect x="230" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <circle cx="268" cy="50" r="26" fill="none" stroke="#171A1F" stroke-width="2.2" stroke-dasharray="6 4"/>
  <g transform="rotate(90 268 50)">
    <line x1="268" y1="64" x2="268" y2="38" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="268,29 275,41 261,41" fill="#A62626"/>
  </g>
  <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="334" y="12" width="76" height="76" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 20. Analogi Figural 5: Rotasi Kuadran 90° CCW + Tukar Lingkaran <-> Belah Ketupat
const TIU2026_ANALOGY_5_SVG = `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="Analogi figural kuadran 2x2: lingkaran biru di kanan atas dan persegi hitam di kiri bawah berubah menjadi belah ketupat biru di kiri atas dan persegi hitam di kanan bawah, setara pasangan kedua menuju tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <line x1="44" y1="12" x2="44" y2="88" stroke="#B4AA99" stroke-width="1.2"/>
  <line x1="6" y1="50" x2="82" y2="50" stroke="#B4AA99" stroke-width="1.2"/>
  <circle cx="63" cy="31" r="9" fill="#0074D9"/>
  <rect x="17" y="61" width="16" height="16" fill="#171A1F"/>
  <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="110" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <line x1="148" y1="12" x2="148" y2="88" stroke="#B4AA99" stroke-width="1.2"/>
  <line x1="110" y1="50" x2="186" y2="50" stroke="#B4AA99" stroke-width="1.2"/>
  <polygon points="129,21 139,31 129,41 119,31" fill="#0074D9"/>
  <rect x="159" y="61" width="16" height="16" fill="#171A1F"/>
  <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>

  <rect x="230" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <line x1="268" y1="12" x2="268" y2="88" stroke="#B4AA99" stroke-width="1.2"/>
  <line x1="230" y1="50" x2="306" y2="50" stroke="#B4AA99" stroke-width="1.2"/>
  <polygon points="287,59 297,69 287,79 277,69" fill="#A62626"/>
  <rect x="241" y="23" width="16" height="16" fill="#171A1F"/>
  <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <rect x="334" y="12" width="76" height="76" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 21. Serial Figural 1: Dual-Orbit Berlawanan (Panah +45° CW, Titik Biru 1 Sudut CCW)
const TIU2026_SERIAL_1_SVG = `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="Serial 4 langkah menuju tanda tanya: panah merah berputar 45 derajat searah jarum jam tiap langkah dan titik biru berpindah 1 sudut berlawanan arah jarum jam" xmlns="http://www.w3.org/2000/svg">
  <!-- 1: Panah 0° (Atas), Titik Kanan Atas -->
  <g transform="translate(8,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="23" fill="none" stroke="#D5DCE4" stroke-width="1.2"/>
    <line x1="37" y1="37" x2="37" y2="18" stroke="#A62626" stroke-width="3"/>
    <polygon points="37,10 43,20 31,20" fill="#A62626"/>
    <circle cx="62" cy="12" r="5.5" fill="#0074D9"/>
  </g>
  <!-- 2: Panah 45° (Kanan Atas), Titik Kiri Atas -->
  <g transform="translate(95,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="23" fill="none" stroke="#D5DCE4" stroke-width="1.2"/>
    <g transform="rotate(45 37 37)">
      <line x1="37" y1="37" x2="37" y2="18" stroke="#A62626" stroke-width="3"/>
      <polygon points="37,10 43,20 31,20" fill="#A62626"/>
    </g>
    <circle cx="12" cy="12" r="5.5" fill="#0074D9"/>
  </g>
  <!-- 3: Panah 90° (Kanan), Titik Kiri Bawah -->
  <g transform="translate(182,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="23" fill="none" stroke="#D5DCE4" stroke-width="1.2"/>
    <g transform="rotate(90 37 37)">
      <line x1="37" y1="37" x2="37" y2="18" stroke="#A62626" stroke-width="3"/>
      <polygon points="37,10 43,20 31,20" fill="#A62626"/>
    </g>
    <circle cx="12" cy="62" r="5.5" fill="#0074D9"/>
  </g>
  <!-- 4: Panah 135° (Kanan Bawah), Titik Kanan Bawah -->
  <g transform="translate(269,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="23" fill="none" stroke="#D5DCE4" stroke-width="1.2"/>
    <g transform="rotate(135 37 37)">
      <line x1="37" y1="37" x2="37" y2="18" stroke="#A62626" stroke-width="3"/>
      <polygon points="37,10 43,20 31,20" fill="#A62626"/>
    </g>
    <circle cx="62" cy="62" r="5.5" fill="#0074D9"/>
  </g>
  <!-- 5: ? -> Panah 180° (Bawah), Titik Kanan Atas -->
  <g transform="translate(356,10)">
    <rect width="74" height="74" rx="5" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="37" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </g>
</svg>`;

// 22. Serial Figural 2: Pergeseran Grid 3x3 (Lingkaran +1 CW Tepi, Persegi +2 CCW Tepi + Flip Isi)
const TIU2026_SERIAL_2_SVG = `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="Serial 4 kotak grid 3x3: lingkaran biru bergeser 1 petak searah jarum jam di tepi dan persegi hitam berganti isi solid-kosong sambil bergeser 2 petak berlawanan arah jarum jam" xmlns="http://www.w3.org/2000/svg">
  <!-- Grid helper positions (cell centers in 72x72: 12, 36, 60) -->
  <!-- Step 1: Blue=(0,0)[12,12], BlackFilled=(2,2)[60,60] -->
  <g transform="translate(9,12)">
    <rect width="72" height="72" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <line x1="24" y1="0" x2="24" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="48" y1="0" x2="48" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="24" x2="72" y2="24" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="48" x2="72" y2="48" stroke="#CBD5E1" stroke-width="1"/>
    <circle cx="12" cy="12" r="7" fill="#0074D9"/>
    <rect x="53" y="53" width="14" height="14" fill="#171A1F"/>
  </g>
  <!-- Step 2: Blue=(1,0)[36,12], BlackHollow=(2,0)[60,12] (2 steps CCW from BR -> MR -> TR) -->
  <g transform="translate(96,12)">
    <rect width="72" height="72" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <line x1="24" y1="0" x2="24" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="48" y1="0" x2="48" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="24" x2="72" y2="24" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="48" x2="72" y2="48" stroke="#CBD5E1" stroke-width="1"/>
    <circle cx="36" cy="12" r="7" fill="#0074D9"/>
    <rect x="53" y="5" width="14" height="14" fill="none" stroke="#171A1F" stroke-width="2.2"/>
  </g>
  <!-- Step 3: Blue=(2,0)[60,12], BlackFilled=(0,0)[12,12] (2 steps CCW from TR -> TM -> TL) -->
  <g transform="translate(183,12)">
    <rect width="72" height="72" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <line x1="24" y1="0" x2="24" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="48" y1="0" x2="48" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="24" x2="72" y2="24" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="48" x2="72" y2="48" stroke="#CBD5E1" stroke-width="1"/>
    <circle cx="60" cy="12" r="7" fill="#0074D9"/>
    <rect x="5" y="5" width="14" height="14" fill="#171A1F"/>
  </g>
  <!-- Step 4: Blue=(2,1)[60,36], BlackHollow=(0,2)[12,60] (2 steps CCW from TL -> ML -> BL) -->
  <g transform="translate(270,12)">
    <rect width="72" height="72" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <line x1="24" y1="0" x2="24" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="48" y1="0" x2="48" y2="72" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="24" x2="72" y2="24" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="48" x2="72" y2="48" stroke="#CBD5E1" stroke-width="1"/>
    <circle cx="60" cy="36" r="7" fill="#0074D9"/>
    <rect x="5" y="53" width="14" height="14" fill="none" stroke="#171A1F" stroke-width="2.2"/>
  </g>
  <!-- Step 5: ? -> Blue=(2,2)[60,60] (Kanan Bawah), BlackFilled=(2,2)? Wait: from BL +2 CCW = BM -> BR = (2,2)! Let's check! Yes, BOTH meet in Kanan Bawah! -->
  <g transform="translate(357,12)">
    <rect width="72" height="72" rx="4" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="36" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </g>
</svg>`;

// 23. Serial Figural 3: Rotasi Akseleratif (+45°, +90°, +135°, +180° CW)
const TIU2026_SERIAL_3_SVG = `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="Serial rotasi akseleratif 4 langkah: jarum bertitik merah berputar bertahap 45 derajat, 90 derajat, 135 derajat searah jarum jam menuju tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <!-- 1: 0° (Atas / Jam 12) -->
  <g transform="translate(8,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="26" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <line x1="37" y1="37" x2="37" y2="14" stroke="#171A1F" stroke-width="3"/>
    <circle cx="37" cy="14" r="5" fill="#A62626"/>
    <circle cx="37" cy="37" r="3" fill="#171A1F"/>
  </g>
  <!-- 2: +45° -> 45° (Kanan Atas / Jam 1.30) -->
  <g transform="translate(95,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="26" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(45 37 37)">
      <line x1="37" y1="37" x2="37" y2="14" stroke="#171A1F" stroke-width="3"/>
      <circle cx="37" cy="14" r="5" fill="#A62626"/>
    </g>
    <circle cx="37" cy="37" r="3" fill="#171A1F"/>
  </g>
  <!-- 3: +90° -> 135° (Kanan Bawah / Jam 4.30) -->
  <g transform="translate(182,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="26" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(135 37 37)">
      <line x1="37" y1="37" x2="37" y2="14" stroke="#171A1F" stroke-width="3"/>
      <circle cx="37" cy="14" r="5" fill="#A62626"/>
    </g>
    <circle cx="37" cy="37" r="3" fill="#171A1F"/>
  </g>
  <!-- 4: +135° -> 270° (Kiri / Jam 9) -->
  <g transform="translate(269,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="37" r="26" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(270 37 37)">
      <line x1="37" y1="37" x2="37" y2="14" stroke="#171A1F" stroke-width="3"/>
      <circle cx="37" cy="14" r="5" fill="#A62626"/>
    </g>
    <circle cx="37" cy="37" r="3" fill="#171A1F"/>
  </g>
  <!-- 5: +180° -> 450° = 90° (Kanan / Jam 3) -->
  <g transform="translate(356,10)">
    <rect width="74" height="74" rx="5" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="37" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </g>
</svg>`;

// 24. Serial Figural 4: Evolusi Kuadran Arsir (+90° CW) + Deret Titik (1, 2, 3, 4 -> 5)
const TIU2026_SERIAL_4_SVG = `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="Serial 4 langkah: sektor biru lingkaran berputar 90 derajat searah jarum jam dan jumlah titik hitam di pojok bertambah 1, 2, 3, 4 menuju tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <!-- 1: Sektor Kiri Atas, 1 titik -->
  <g transform="translate(8,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="33" r="20" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <path d="M37,33 L17,33 A20,20 0 0,1 37,13 Z" fill="#0074D9" stroke="#171A1F" stroke-width="1.4"/>
    <line x1="17" y1="33" x2="57" y2="33" stroke="#171A1F" stroke-width="1.2"/>
    <line x1="37" y1="13" x2="37" y2="53" stroke="#171A1F" stroke-width="1.2"/>
    <circle cx="37" cy="64" r="3.5" fill="#171A1F"/>
  </g>
  <!-- 2: Sektor Kanan Atas, 2 titik -->
  <g transform="translate(95,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="33" r="20" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <path d="M37,33 L37,13 A20,20 0 0,1 57,33 Z" fill="#0074D9" stroke="#171A1F" stroke-width="1.4"/>
    <line x1="17" y1="33" x2="57" y2="33" stroke="#171A1F" stroke-width="1.2"/>
    <line x1="37" y1="13" x2="37" y2="53" stroke="#171A1F" stroke-width="1.2"/>
    <circle cx="31" cy="64" r="3.5" fill="#171A1F"/>
    <circle cx="43" cy="64" r="3.5" fill="#171A1F"/>
  </g>
  <!-- 3: Sektor Kanan Bawah, 3 titik -->
  <g transform="translate(182,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="33" r="20" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <path d="M37,33 L57,33 A20,20 0 0,1 37,53 Z" fill="#0074D9" stroke="#171A1F" stroke-width="1.4"/>
    <line x1="17" y1="33" x2="57" y2="33" stroke="#171A1F" stroke-width="1.2"/>
    <line x1="37" y1="13" x2="37" y2="53" stroke="#171A1F" stroke-width="1.2"/>
    <circle cx="25" cy="64" r="3.5" fill="#171A1F"/>
    <circle cx="37" cy="64" r="3.5" fill="#171A1F"/>
    <circle cx="49" cy="64" r="3.5" fill="#171A1F"/>
  </g>
  <!-- 4: Sektor Kiri Bawah, 4 titik -->
  <g transform="translate(269,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="37" cy="33" r="20" fill="none" stroke="#171A1F" stroke-width="1.8"/>
    <path d="M37,33 L37,53 A20,20 0 0,1 17,33 Z" fill="#0074D9" stroke="#171A1F" stroke-width="1.4"/>
    <line x1="17" y1="33" x2="57" y2="33" stroke="#171A1F" stroke-width="1.2"/>
    <line x1="37" y1="13" x2="37" y2="53" stroke="#171A1F" stroke-width="1.2"/>
    <circle cx="19" cy="64" r="3.5" fill="#171A1F"/>
    <circle cx="31" cy="64" r="3.5" fill="#171A1F"/>
    <circle cx="43" cy="64" r="3.5" fill="#171A1F"/>
    <circle cx="55" cy="64" r="3.5" fill="#171A1F"/>
  </g>
  <!-- 5: ? -> Sektor Kiri Atas, 5 titik -->
  <g transform="translate(356,10)">
    <rect width="74" height="74" rx="5" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="37" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </g>
</svg>`;

// 25. Serial Figural 5: Pendulum Garis (Kiri-Tengah-Kanan-Tengah -> Kiri) + Flip Segitiga Atas/Bawah Bergantian
const TIU2026_SERIAL_5_SVG = `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="Serial 4 langkah pendulum: batang biru bergerak kiri, tengah, kanan, tengah sambil segitiga merah berganti menghadap atas dan bawah tiap langkah" xmlns="http://www.w3.org/2000/svg">
  <!-- 1: Batang Kiri, Segitiga Atas (merah solid) -->
  <g transform="translate(8,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <rect x="14" y="12" width="10" height="50" rx="2" fill="#0074D9"/>
    <polygon points="50,24 62,48 38,48" fill="#A62626" stroke="#171A1F" stroke-width="1.5"/>
  </g>
  <!-- 2: Batang Tengah, Segitiga Bawah (putih garis merah) -->
  <g transform="translate(95,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <rect x="32" y="12" width="10" height="50" rx="2" fill="#0074D9"/>
    <polygon points="57,48 67,26 47,26" fill="#FFFDF9" stroke="#A62626" stroke-width="2"/>
  </g>
  <!-- 3: Batang Kanan, Segitiga Atas (merah solid) -->
  <g transform="translate(182,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <rect x="50" y="12" width="10" height="50" rx="2" fill="#0074D9"/>
    <polygon points="24,24 36,48 12,48" fill="#A62626" stroke="#171A1F" stroke-width="1.5"/>
  </g>
  <!-- 4: Batang Tengah, Segitiga Bawah (putih garis merah) -->
  <g transform="translate(269,10)">
    <rect width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <rect x="32" y="12" width="10" height="50" rx="2" fill="#0074D9"/>
    <polygon points="17,48 27,26 7,26" fill="#FFFDF9" stroke="#A62626" stroke-width="2"/>
  </g>
  <!-- 5: ? -> Batang Kiri, Segitiga Atas (merah solid, sisi berlawanan/kanan) -->
  <g transform="translate(356,10)">
    <rect width="74" height="74" rx="5" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="37" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </g>
</svg>`;

// 26. Matriks 3x3 #1: Latin Square 3 Perspektif (Bentuk x Gaya Isi x Posisi Titik Merah)
const TIU2026_MATRIX_1_SVG = `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="Matriks 3x3 Latin Square tiga atribut: bentuk persegi, lingkaran, segitiga; gaya isi kosong, garis diagonal, biru penuh; dan posisi titik merah atas, tengah, bawah" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="m26-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#0074D9" stroke-width="2.2"/>
    </pattern>
  </defs>
  <rect x="6" y="6" width="258" height="258" rx="8" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="92" y1="6" x2="92" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="178" y1="6" x2="178" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="92" x2="264" y2="92" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="178" x2="264" y2="178" stroke="#B4AA99" stroke-width="1.5"/>

  <!-- R1C1: Persegi, Kosong, Titik Atas -->
  <rect x="26" y="26" width="46" height="46" fill="#FFFDF9" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="49" cy="18" r="5" fill="#A62626"/>
  <!-- R1C2: Lingkaran, Arsir, Titik Tengah -->
  <circle cx="135" cy="49" r="23" fill="url(#m26-hatch)" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="135" cy="49" r="5" fill="#A62626"/>
  <!-- R1C3: Segitiga, Biru Penuh, Titik Bawah -->
  <polygon points="221,24 245,68 197,68" fill="#0074D9" stroke="#171A1F" stroke-width="2.2"/>
  <circle cx="221" cy="79" r="5" fill="#A62626"/>

  <!-- R2C1: Lingkaran, Biru Penuh, Titik Bawah -->
  <circle cx="49" cy="133" r="23" fill="#0074D9" stroke="#171A1F" stroke-width="2.2"/>
  <circle cx="49" cy="166" r="5" fill="#A62626"/>
  <!-- R2C2: Segitiga, Kosong, Titik Atas -->
  <polygon points="135,114 159,158 111,158" fill="#FFFDF9" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="135" cy="104" r="5" fill="#A62626"/>
  <!-- R2C3: Persegi, Arsir, Titik Tengah -->
  <rect x="198" y="112" width="46" height="46" fill="url(#m26-hatch)" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="221" cy="135" r="5" fill="#A62626"/>

  <!-- R3C1: Segitiga, Arsir, Titik Tengah -->
  <polygon points="49,196 73,242 25,242" fill="url(#m26-hatch)" stroke="#171A1F" stroke-width="2.4"/>
  <circle cx="49" cy="224" r="5" fill="#A62626"/>
  <!-- R3C2: Persegi, Biru Penuh, Titik Bawah -->
  <rect x="112" y="196" width="46" height="46" fill="#0074D9" stroke="#171A1F" stroke-width="2.2"/>
  <circle cx="135" cy="252" r="5" fill="#A62626"/>
  <!-- R3C3: ? -> Lingkaran, Kosong, Titik Atas -->
  <rect x="186" y="186" width="70" height="70" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 27. Matriks 3x3 #2: Superimpose / XOR Garis (Konsisten Baris & Kolom!)
// R1C1={T,L,D1}, R1C2={T,R,D2}, R1C3={L,R,D1,D2}
// R2C1={L,B,D2}, R2C2={T,B,D1}, R2C3={T,L,D1,D2}
// R3C1={T,B,D1,D2}, R3C2={B,R,D1,D2}, R3C3={T,R}
const TIU2026_MATRIX_2_SVG = `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="Matriks 3x3 superimpose XOR garis: setiap baris dan kolom menggabungkan segmen garis dengan menghilangkan garis yang bertumpuk sama" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="258" height="258" rx="8" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="92" y1="6" x2="92" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="178" y1="6" x2="178" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="92" x2="264" y2="92" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="178" x2="264" y2="178" stroke="#B4AA99" stroke-width="1.5"/>

  <!-- R1C1: T, L, D1(\) -->
  <g transform="translate(27,27)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="0" x2="44" y2="0"/>
    <line x1="0" y1="0" x2="0" y2="44"/>
    <line x1="0" y1="0" x2="44" y2="44" stroke="#0074D9"/>
  </g>
  <!-- R1C2: T, R, D2(/) -->
  <g transform="translate(113,27)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="0" x2="44" y2="0"/>
    <line x1="44" y1="0" x2="44" y2="44"/>
    <line x1="44" y1="0" x2="0" y2="44" stroke="#0074D9"/>
  </g>
  <!-- R1C3: L, R, D1, D2 -->
  <g transform="translate(199,27)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="0" x2="0" y2="44"/>
    <line x1="44" y1="0" x2="44" y2="44"/>
    <line x1="0" y1="0" x2="44" y2="44" stroke="#0074D9"/>
    <line x1="44" y1="0" x2="0" y2="44" stroke="#0074D9"/>
  </g>

  <!-- R2C1: L, B, D2(/) -->
  <g transform="translate(27,113)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="0" x2="0" y2="44"/>
    <line x1="0" y1="44" x2="44" y2="44"/>
    <line x1="44" y1="0" x2="0" y2="44" stroke="#0074D9"/>
  </g>
  <!-- R2C2: T, B, D1(\) -->
  <g transform="translate(113,113)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="0" x2="44" y2="0"/>
    <line x1="0" y1="44" x2="44" y2="44"/>
    <line x1="0" y1="0" x2="44" y2="44" stroke="#0074D9"/>
  </g>
  <!-- R2C3: T, L, D1, D2 -->
  <g transform="translate(199,113)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="0" x2="44" y2="0"/>
    <line x1="0" y1="0" x2="0" y2="44"/>
    <line x1="0" y1="0" x2="44" y2="44" stroke="#0074D9"/>
    <line x1="44" y1="0" x2="0" y2="44" stroke="#0074D9"/>
  </g>

  <!-- R3C1: T, B, D1, D2 -->
  <g transform="translate(27,199)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="0" x2="44" y2="0"/>
    <line x1="0" y1="44" x2="44" y2="44"/>
    <line x1="0" y1="0" x2="44" y2="44" stroke="#0074D9"/>
    <line x1="44" y1="0" x2="0" y2="44" stroke="#0074D9"/>
  </g>
  <!-- R3C2: B, R, D1, D2 -->
  <g transform="translate(113,199)" stroke="#171A1F" stroke-width="3.2" stroke-linecap="round">
    <rect width="44" height="44" fill="none" stroke="#E2E8F0" stroke-width="1"/>
    <line x1="0" y1="44" x2="44" y2="44"/>
    <line x1="44" y1="0" x2="44" y2="44"/>
    <line x1="0" y1="0" x2="44" y2="44" stroke="#0074D9"/>
    <line x1="44" y1="0" x2="0" y2="44" stroke="#0074D9"/>
  </g>
  <!-- R3C3: ? -> T, R (tanpa diagonal) -->
  <rect x="186" y="186" width="70" height="70" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 28. Matriks 3x3 #3: Penjumlahan Titik Biru (Baris & Kolom) + Rotasi Panah Merah +90° CW per Langkah
const TIU2026_MATRIX_3_SVG = `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="Matriks 3x3 aritmetika titik biru dan rotasi panah merah: jumlah titik bertambah 1+2=3 di baris pertama, 2+1=3 di baris kedua, 3+3=? di baris ketiga sambil panah merah berputar 90 derajat searah jarum jam ke kanan dan ke bawah" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="258" height="258" rx="8" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="92" y1="6" x2="92" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="178" y1="6" x2="178" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="92" x2="264" y2="92" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="178" x2="264" y2="178" stroke="#B4AA99" stroke-width="1.5"/>

  <!-- R1C1: Panah Atas(0°), 1 titik -->
  <g transform="translate(49,40)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="49" cy="76" r="4.5" fill="#0074D9"/>

  <!-- R1C2: Panah Kanan(90°), 2 titik -->
  <g transform="translate(135,40) rotate(90)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="128" cy="76" r="4.5" fill="#0074D9"/>
  <circle cx="142" cy="76" r="4.5" fill="#0074D9"/>

  <!-- R1C3: Panah Bawah(180°), 3 titik -->
  <g transform="translate(221,40) rotate(180)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="207" cy="76" r="4.5" fill="#0074D9"/>
  <circle cx="221" cy="76" r="4.5" fill="#0074D9"/>
  <circle cx="235" cy="76" r="4.5" fill="#0074D9"/>

  <!-- R2C1: Panah Kanan(90°), 2 titik -->
  <g transform="translate(49,126) rotate(90)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="42" cy="162" r="4.5" fill="#0074D9"/>
  <circle cx="56" cy="162" r="4.5" fill="#0074D9"/>

  <!-- R2C2: Panah Bawah(180°), 1 titik -->
  <g transform="translate(135,126) rotate(180)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="135" cy="162" r="4.5" fill="#0074D9"/>

  <!-- R2C3: Panah Kiri(270°), 3 titik -->
  <g transform="translate(221,126) rotate(270)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="207" cy="162" r="4.5" fill="#0074D9"/>
  <circle cx="221" cy="162" r="4.5" fill="#0074D9"/>
  <circle cx="235" cy="162" r="4.5" fill="#0074D9"/>

  <!-- R3C1: Panah Bawah(180°), 3 titik -->
  <g transform="translate(49,212) rotate(180)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="35" cy="248" r="4.5" fill="#0074D9"/>
  <circle cx="49" cy="248" r="4.5" fill="#0074D9"/>
  <circle cx="63" cy="248" r="4.5" fill="#0074D9"/>

  <!-- R3C2: Panah Kiri(270°), 3 titik -->
  <g transform="translate(135,212) rotate(270)">
    <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
    <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
  </g>
  <circle cx="121" cy="248" r="4.5" fill="#0074D9"/>
  <circle cx="135" cy="248" r="4.5" fill="#0074D9"/>
  <circle cx="149" cy="248" r="4.5" fill="#0074D9"/>

  <!-- R3C3: ? -> Panah Atas(0°), 6 titik -->
  <rect x="186" y="186" width="70" height="70" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 29. Matriks 3x3 #4: Rotasi Siku-L 90° CCW ke Kanan + Gaya Bingkai & Warna per Baris + Titik Selang-Seling
const TIU2026_MATRIX_4_SVG = `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="Matriks 3x3: siku huruf L berputar 90 derajat berlawanan arah jarum jam ke kanan, warna dan bingkai berubah per baris dari hitam putus-putus, biru penuh, ke merah bingkai ganda, dengan titik jangkar berganti hitam-putih-hitam" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="258" height="258" rx="8" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="92" y1="6" x2="92" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="178" y1="6" x2="178" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="92" x2="264" y2="92" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="178" x2="264" y2="178" stroke="#B4AA99" stroke-width="1.5"/>

  <!-- Baris 1: Hitam + bingkai putus-putus (rotasi 0°, 270°, 180°) -->
  <g transform="translate(21,21)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#171A1F" stroke-width="1.8" stroke-dasharray="5 3"/>
    <path d="M16,14 H42 V40" fill="none" stroke="#171A1F" stroke-width="4.5" stroke-linecap="square"/>
    <circle cx="16" cy="40" r="5" fill="#171A1F"/>
  </g>
  <g transform="translate(107,21)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#171A1F" stroke-width="1.8" stroke-dasharray="5 3"/>
    <g transform="rotate(-90 28 28)">
      <path d="M16,14 H42 V40" fill="none" stroke="#171A1F" stroke-width="4.5" stroke-linecap="square"/>
      <circle cx="16" cy="40" r="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    </g>
  </g>
  <g transform="translate(193,21)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#171A1F" stroke-width="1.8" stroke-dasharray="5 3"/>
    <g transform="rotate(-180 28 28)">
      <path d="M16,14 H42 V40" fill="none" stroke="#171A1F" stroke-width="4.5" stroke-linecap="square"/>
      <circle cx="16" cy="40" r="5" fill="#171A1F"/>
    </g>
  </g>

  <!-- Baris 2: Biru + bingkai solid tunggal (rotasi 90°, 0°, 270°) -->
  <g transform="translate(21,107)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#0074D9" stroke-width="2"/>
    <g transform="rotate(90 28 28)">
      <path d="M16,14 H42 V40" fill="none" stroke="#0074D9" stroke-width="4.5" stroke-linecap="square"/>
      <circle cx="16" cy="40" r="5" fill="#171A1F"/>
    </g>
  </g>
  <g transform="translate(107,107)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#0074D9" stroke-width="2"/>
    <path d="M16,14 H42 V40" fill="none" stroke="#0074D9" stroke-width="4.5" stroke-linecap="square"/>
    <circle cx="16" cy="40" r="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  </g>
  <g transform="translate(193,107)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#0074D9" stroke-width="2"/>
    <g transform="rotate(-90 28 28)">
      <path d="M16,14 H42 V40" fill="none" stroke="#0074D9" stroke-width="4.5" stroke-linecap="square"/>
      <circle cx="16" cy="40" r="5" fill="#171A1F"/>
    </g>
  </g>

  <!-- Baris 3: Merah + bingkai ganda (rotasi 180°, 90°, ? -> 0° sudut kanan atas, titik hitam penuh) -->
  <g transform="translate(21,193)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#A62626" stroke-width="1.8"/>
    <rect x="4" y="4" width="48" height="48" rx="2" fill="none" stroke="#A62626" stroke-width="1.2"/>
    <g transform="rotate(180 28 28)">
      <path d="M16,14 H42 V40" fill="none" stroke="#A62626" stroke-width="4.5" stroke-linecap="square"/>
      <circle cx="16" cy="40" r="5" fill="#171A1F"/>
    </g>
  </g>
  <g transform="translate(107,193)">
    <rect width="56" height="56" rx="4" fill="none" stroke="#A62626" stroke-width="1.8"/>
    <rect x="4" y="4" width="48" height="48" rx="2" fill="none" stroke="#A62626" stroke-width="1.2"/>
    <g transform="rotate(90 28 28)">
      <path d="M16,14 H42 V40" fill="none" stroke="#A62626" stroke-width="4.5" stroke-linecap="square"/>
      <circle cx="16" cy="40" r="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    </g>
  </g>
  <rect x="186" y="186" width="70" height="70" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#A62626">?</text>
</svg>`;

// 30. Matriks 3x3 #5: Pergeseran Kuadran 2x2 Berlawanan Sumbu (Blue CW baris & CW kolom; Red CW baris & CCW kolom)
const TIU2026_MATRIX_5_SVG = `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="Matriks 3x3 kuadran 2x2: lingkaran biru bergerak searah jarum jam per baris maupun per kolom, sedangkan segitiga merah bergerak searah jarum jam per baris namun berlawanan arah jarum jam per kolom" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="258" height="258" rx="8" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="92" y1="6" x2="92" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="178" y1="6" x2="178" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="92" x2="264" y2="92" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="178" x2="264" y2="178" stroke="#B4AA99" stroke-width="1.5"/>

  <!-- Helper: 52x52 inner 2x2 box at cell offset (23,23), (109,23), (195,23) -->
  <!-- Quadrant centers in 52x52: TL=(13,13), TR=(39,13), BR=(39,39), BL=(13,39) -->

  <!-- R1C1: Blue TL, Red BL -->
  <g transform="translate(23,23)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="13" cy="13" r="7.5" fill="#0074D9"/>
    <polygon points="13,32 21,46 5,46" fill="#A62626"/>
  </g>
  <!-- R1C2: Blue TR, Red TL -->
  <g transform="translate(109,23)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="39" cy="13" r="7.5" fill="#0074D9"/>
    <polygon points="13,6 21,20 5,20" fill="#A62626"/>
  </g>
  <!-- R1C3: Blue BR, Red TR -->
  <g transform="translate(195,23)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="39" cy="39" r="7.5" fill="#0074D9"/>
    <polygon points="39,6 47,20 31,20" fill="#A62626"/>
  </g>

  <!-- R2C1: Blue TR, Red BR -->
  <g transform="translate(23,109)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="39" cy="13" r="7.5" fill="#0074D9"/>
    <polygon points="39,32 47,46 31,46" fill="#A62626"/>
  </g>
  <!-- R2C2: Blue BR, Red BL -->
  <g transform="translate(109,109)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="39" cy="39" r="7.5" fill="#0074D9"/>
    <polygon points="13,32 21,46 5,46" fill="#A62626"/>
  </g>
  <!-- R2C3: Blue BL, Red TL -->
  <g transform="translate(195,109)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="13" cy="39" r="7.5" fill="#0074D9"/>
    <polygon points="13,6 21,20 5,20" fill="#A62626"/>
  </g>

  <!-- R3C1: Blue BR, Red TR -->
  <g transform="translate(23,195)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="39" cy="39" r="7.5" fill="#0074D9"/>
    <polygon points="39,6 47,20 31,20" fill="#A62626"/>
  </g>
  <!-- R3C2: Blue BL, Red BR -->
  <g transform="translate(109,195)">
    <rect width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
    <line x1="26" y1="0" x2="26" y2="52" stroke="#CBD5E1"/><line x1="0" y1="26" x2="52" y2="26" stroke="#CBD5E1"/>
    <circle cx="13" cy="39" r="7.5" fill="#0074D9"/>
    <polygon points="39,32 47,46 31,46" fill="#A62626"/>
  </g>
  <!-- R3C3: ? -> Blue TL (Kiri Atas), Red BL (Kiri Bawah) -->
  <rect x="186" y="186" width="70" height="70" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#A62626">?</text>
</svg>`;

export const TIU_2026_SOURCE_NAME = 'Paket Update TIU CPNS 2026';

export const TIU_2026_EXPANSION_QUESTIONS: UniversalQuestion[] = [
  // ==========================================================================
  // 1. VERBAL: SILOGISME MENDALAM (5 SOAL: tiu2026-1 .. tiu2026-5)
  // ==========================================================================
  {
    id: 'tiu2026-1',
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Mendalam 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Silogisme 3 Premis + Modus Tollens + De Morgan',
    mnemonic: 'Tollens Balik + Konjungsi Runtuh (~C => ~(B dan C) => ~A)',
    type: 'mcq',
    prompt:
      'Cermati tiga premis berikut:\n(1) Jika audit berbasis risiko dijalankan, maka semua transaksi bernilai besar diverifikasi dan laporan temuan terbit tepat waktu.\n(2) Jika laporan temuan terbit tepat waktu, maka instansi memperoleh opini positif.\n(3) Pada periode evaluasi ini, instansi tidak memperoleh opini positif.\nKesimpulan yang paling sah dari ketiga premis tersebut adalah...',
    options: [
      { label: 'A', text: 'Semua transaksi bernilai besar tidak diverifikasi meskipun audit berbasis risiko dijalankan.' },
      { label: 'B', text: 'Audit berbasis risiko tidak dijalankan dan laporan temuan tidak terbit tepat waktu.' },
      { label: 'C', text: 'Laporan temuan terbit tepat waktu tetapi sebagian transaksi besar belum diverifikasi.' },
      { label: 'D', text: 'Audit berbasis risiko dijalankan sebagian sehingga opini positif tertunda.' },
      { label: 'E', text: 'Semua transaksi bernilai besar pasti tidak diverifikasi pada periode evaluasi ini.' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Simbolkan A -> (B dan C), C -> D, fakta ~D. | Langkah 2: Dari C -> D dan ~D diperoleh ~C (Modus Tollens). | Langkah 3: Karena ~C, pernyataan (B dan C) bernilai salah sehingga ~A pasti benar (~A dan ~C).',
    explanation:
      'Inti Jawaban: Pilihan B adalah satu-satunya kesimpulan deduktif yang pasti benar dari rantai tiga premis tersebut.\n\nKonsep Kunci: Modus Tollens berantai + Hukum De Morgan untuk konjungsi gagal (~C membuat (B dan C) bernilai salah).\n\nLangkah Analisis:\n1. Misalkan A = audit berbasis risiko dijalankan, B = semua transaksi besar diverifikasi, C = laporan temuan terbit tepat waktu, D = opini positif.\n2. Dari premis (2) C -> D dan fakta ~D, Modus Tollens menyimpulkan ~C (laporan temuan tidak terbit tepat waktu).\n3. Karena salah satu komponen konjungsi (B dan C) salah (~C), maka ~(B dan C) benar. Dengan Modus Tollens pada premis (1), disimpulkan ~A (audit berbasis risiko tidak dijalankan).\n\nAnalisis Opsi & Jebakan:\n- Opsi E: Nilai kebenaran B (transaksi besar diverifikasi atau tidak) tidak dapat dipastikan hanya dari ~C.\n- Opsi C & D: Bertentangan langsung dengan hasil deduksi ~C dan ~A.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-2',
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Mendalam 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Silogisme Kuantor Berantai (Semua-Sebagian-Tidak Ada)',
    mnemonic: 'Irisan Aman: Hubungkan Hanya Himpunan yang Pasti Beririsan',
    type: 'mcq',
    prompt:
      'Diketahui tiga pernyataan berikut:\n(1) Semua perencana anggaran menguasai analisis data.\n(2) Sebagian pegawai yang menguasai analisis data berasal dari divisi pengawasan.\n(3) Tidak ada pegawai dari divisi pengawasan yang merangkap sebagai panitia lelang.\nKesimpulan yang pasti benar adalah...',
    options: [
      { label: 'A', text: 'Sebagian perencana anggaran tidak merangkap sebagai panitia lelang.' },
      { label: 'B', text: 'Semua pegawai yang menguasai analisis data bukan panitia lelang.' },
      { label: 'C', text: 'Sebagian perencana anggaran berasal dari divisi pengawasan.' },
      { label: 'D', text: 'Sebagian pegawai yang menguasai analisis data tidak merangkap sebagai panitia lelang.' },
      { label: 'E', text: 'Tidak ada perencana anggaran yang merangkap sebagai panitia lelang.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: P subset A, irisan (A dan W) tidak kosong, irisan (W dan L) kosong. | Langkah 2: Himpunan P dan W belum tentu beririsan, jadi coret semua opsi yang menghubungkan Perencana (P) dengan Pengawasan/Lelang. | Langkah 3: Anggota di irisan (A dan W) pasti bukan L -> Sebagian A bukan L.',
    explanation:
      'Inti Jawaban: Pilihan D pasti sah karena hanya menghubungkan himpunan yang dijamin beririsan oleh premis (2) dan (3).\n\nKonsep Kunci: Silogisme kuantor berantai (Semua-Sebagian-Tidak Ada) melarang asumsi irisan di luar pernyataan premis.\n\nLangkah Analisis:\n1. Premis (1) menempatkan himpunan perencana anggaran di dalam himpunan penguasa analisis data, tetapi tidak menjamin adanya irisan antara perencana anggaran dan divisi pengawasan.\n2. Premis (2) memastikan ada sebagian pegawai penguasa analisis data yang berasal dari divisi pengawasan.\n3. Premis (3) menegaskan tidak ada pegawai divisi pengawasan yang menjadi panitia lelang, sehingga irisan pada langkah 2 pasti bukan panitia lelang.\n\nAnalisis Opsi & Jebakan:\n- Opsi A, C, dan E: Melakukan lompatan logika dengan mengasumsikan perencana anggaran beririsan dengan divisi pengawasan atau panitia lelang.\n- Opsi B: Menggeneralisasi "sebagian" menjadi "semua".',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-3',
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Mendalam 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Dilema Destruktif (Silogisme Disjungtif Ganda)',
    mnemonic: 'P->Q, R->S, ~Q v ~S => ~P v ~R',
    type: 'mcq',
    prompt:
      'Perhatikan premis-premis logika berikut:\n(1) Jika server utama mengalami gangguan, maka jam layanan tatap muka diperpanjang.\n(2) Jika antrean verifikasi berkas melampaui kuota, maka loket cadangan diaktifkan.\n(3) Hari ini jam layanan tatap muka tidak diperpanjang atau loket cadangan tidak diaktifkan.\nKesimpulan yang paling tepat adalah...',
    options: [
      { label: 'A', text: 'Server utama tidak mengalami gangguan atau antrean verifikasi berkas tidak melampaui kuota.' },
      { label: 'B', text: 'Server utama tidak mengalami gangguan dan antrean verifikasi berkas tidak melampaui kuota.' },
      { label: 'C', text: 'Jika server utama normal, maka loket cadangan pasti tidak diaktifkan.' },
      { label: 'D', text: 'Antrean verifikasi berkas melampaui kuota sehingga jam layanan tidak diperpanjang.' },
      { label: 'E', text: 'Server utama mengalami gangguan namun loket cadangan tetap diaktifkan.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Kenali bentuk Dilema Destruktif: (S -> T), (V -> K), dan (~T atau ~K). | Langkah 2: Tiap negasi akibat memicu negasi sebab secara disjungtif ("atau", bukan "dan"). | Langkah 3: Hasil sah = ~S atau ~V.',
    explanation:
      'Inti Jawaban: Pilihan A merupakan penerapan sah dari kaidah Dilema Destruktif (Destructive Dilemma).\n\nKonsep Kunci: Jika (S -> T), (V -> K), dan (~T atau ~K), maka simpulan yang pasti benar adalah (~S atau ~V).\n\nLangkah Analisis:\n1. Identifikasi dua implikasi: S -> T (server terganggu -> jam layanan diperpanjang) dan V -> K (antrean melampaui kuota -> loket cadangan aktif).\n2. Fakta (3) menyatakan minimal salah satu akibat tidak terjadi (~T atau ~K).\n3. Karena minimal satu akibat gugur, maka minimal satu sebabnya juga gugur (~S atau ~V).\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Memakai kata hubung "dan" yang terlalu kuat karena fakta (3) masih mengizinkan salah satu kejadian tetap berlangsung.\n- Opsi C, D, dan E: Menambahkan hubungan sebab-akibat baru yang tidak dinyatakan premis.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-4',
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Mendalam 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Syarat Perlu "Hanya Jika" + Rantai Kontraposisi',
    mnemonic: 'P HANYA JIKA L = P -> L (Arah Tetap Kiri ke Kanan)',
    type: 'mcq',
    prompt:
      'Cermati pernyataan berikut:\n(1) Proyek strategis daerah disetujui hanya jika studi kelayakan lingkungan lolos.\n(2) Studi kelayakan lingkungan lolos jika dan hanya jika indeks pencemaran berada di bawah ambang batas.\n(3) Jika indeks pencemaran berada di bawah ambang batas, maka izin operasional dapat diterbitkan.\n(4) Faktanya, izin operasional proyek tersebut tidak dapat diterbitkan.\nKesimpulan yang pasti benar adalah...',
    options: [
      { label: 'A', text: 'Proyek strategis daerah tetap disetujui dengan syarat revisi izin operasional.' },
      { label: 'B', text: 'Studi kelayakan lingkungan lolos tetapi indeks pencemaran melebihi ambang batas.' },
      { label: 'C', text: 'Jika studi kelayakan lingkungan lolos, maka proyek strategis daerah pasti disetujui.' },
      { label: 'D', text: 'Indeks pencemaran berada di bawah ambang batas namun proyek strategis tidak disetujui.' },
      { label: 'E', text: 'Studi kelayakan lingkungan tidak lolos dan proyek strategis daerah tidak disetujui.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: "P hanya jika L" ditulis P -> L. | Langkah 2: Susun rantai P -> L <-> I -> O. | Langkah 3: Fakta ~O menumbangkan seluruh rantai mundur via Tollens: ~I, ~L, dan ~P.',
    explanation:
      'Inti Jawaban: Pilihan E pasti benar melalui rantai implikasi "hanya jika" dan tiga kali Modus Tollens berurutan.\n\nKonsep Kunci: Pernyataan "P hanya jika L" ditulis P -> L (L adalah syarat perlu, arah panah tetap kiri ke kanan).\n\nLangkah Analisis:\n1. Terjemahkan premis (1)-(3) menjadi rantai: P -> L, L <-> I, dan I -> O.\n2. Dari fakta ~O (izin operasional tidak terbit), Modus Tollens pada I -> O menghasilkan ~I.\n3. Dari biimplikasi L <-> I dan ~I diperoleh ~L, lalu dari P -> L dan ~L diperoleh ~P (studi kelayakan tidak lolos dan proyek tidak disetujui).\n\nAnalisis Opsi & Jebakan:\n- Opsi C: Kesalahan konvers membalik "P hanya jika L" menjadi L -> P.\n- Opsi A, B, dan D: Bertentangan langsung dengan hasil deduksi ~I, ~L, dan ~P.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-5',
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Mendalam 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Kuantor Universal Konjungtif + Fakta Parsial Negatif',
    mnemonic: 'Syarat Ganda Gugur Satu = Gugur Status',
    type: 'mcq',
    prompt:
      'Diketahui premis berikut:\n(1) Semua peserta yang lulus tahap wawancara memiliki nilai CAT di atas ambang batas dan bebas dari catatan pelanggaran etik.\n(2) Sebagian pendaftar formasi analis memiliki catatan pelanggaran etik.\nKesimpulan yang paling tepat adalah...',
    options: [
      { label: 'A', text: 'Semua pendaftar formasi analis tidak lulus tahap wawancara.' },
      { label: 'B', text: 'Sebagian pendaftar formasi analis memiliki nilai CAT di bawah ambang batas.' },
      { label: 'C', text: 'Sebagian pendaftar formasi analis tidak lulus tahap wawancara.' },
      { label: 'D', text: 'Peserta yang bebas catatan pelanggaran etik pasti lulus tahap wawancara.' },
      { label: 'E', text: 'Sebagian peserta yang lulus tahap wawancara adalah pendaftar formasi analis.' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Lulus (W) -> (CAT Tinggi dan Bebas Etik). | Langkah 2: Sebagian Analis melanggar etik (~E), otomatis menggugurkan syarat gabungan. | Langkah 3: Maka sebagian pendaftar analis pasti ~W (tidak lulus wawancara).',
    explanation:
      'Inti Jawaban: Pilihan C sah karena gugurnya satu syarat wajib sudah cukup menggugurkan kelulusan wawancara.\n\nKonsep Kunci: Syarat ganda konjungtif W -> (C dan E) memiliki kontraposisi (~C atau ~E) -> ~W.\n\nLangkah Analisis:\n1. Premis (1) mewajibkan setiap peserta lulus wawancara (W) memenuhi dua syarat sekaligus: nilai CAT tinggi (C) dan bebas catatan etik (E).\n2. Premis (2) memastikan ada sebagian pendaftar formasi analis yang memiliki catatan pelanggaran etik (~E).\n3. Karena syarat E tidak terpenuhi, sebagian pendaftar formasi analis tersebut pasti tidak lulus tahap wawancara (~W).\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Menggeneralisasi "sebagian" menjadi "semua".\n- Opsi B: Nilai CAT kelompok tersebut tidak diinformasikan premis.\n- Opsi D: Kekeliruan membalik implikasi (bebas etik saja belum menjamin nilai CAT lulus).',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },

  // ==========================================================================
  // 2. VERBAL: PENALARAN ANALITIS MENDALAM (5 SOAL: tiu2026-6 .. tiu2026-10)
  // ==========================================================================
  {
    id: 'tiu2026-6',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis Mendalam 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Meja Bundar 6 Kursi + Arah Kanan-Kiri & Larangan',
    mnemonic: 'Hadap Pusat Meja Bundar: Kanan = Lawan Jarum Jam (CCW)',
    type: 'mcq',
    prompt:
      'Enam pejabat (A, B, C, D, E, dan F) duduk mengelilingi meja rapat bundar berjumlah enam kursi dan seluruhnya menghadap ke pusat meja dengan aturan:\n(1) A duduk tepat berhadapan dengan D.\n(2) E duduk tepat di sebelah kanan A.\n(3) B duduk tepat berhadapan dengan F.\n(4) B tidak duduk bersebelahan dengan A.\nSiapakah yang duduk tepat berhadapan dengan E, dan berada di antara siapa sajakah pejabat tersebut?',
    options: [
      { label: 'A', text: 'F, duduk di antara A dan C.' },
      { label: 'B', text: 'C, duduk di antara B dan D.' },
      { label: 'C', text: 'C, duduk di antara F dan D.' },
      { label: 'D', text: 'B, duduk di antara D dan E.' },
      { label: 'E', text: 'F, duduk di antara A dan D.' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Beri nomor kursi 1-6 searah jarum jam (berhadapan: 1-4, 2-5, 3-6). Kunci 1=A, 4=D. | Langkah 2: Menghadap pusat, kanan kursi 1 adalah kursi 6 -> 6=E. | Langkah 3: Pasangan berhadapan {B,F} hanya muat di {2,5}; karena B jauh dari A(1), maka 5=B, 2=F, tersisa 3=C (berhadapan dengan 6=E, diapit 2=F dan 4=D).',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena kursi C tepat berhadapan dengan E dan diapit oleh F serta D.\n\nKonsep Kunci: Pada meja bundar menghadap pusat dengan penomoran 1-6 searah jarum jam, arah kanan suatu kursi berada satu posisi berlawanan jarum jam (CCW).\n\nLangkah Analisis:\n1. Tetapkan pasangan berhadapan (1-4), (2-5), dan (3-6), lalu kunci A = 1 sehingga D = 4.\n2. Sebelah kanan A(1) saat menghadap pusat adalah kursi 6, sehingga E = 6.\n3. Pasangan berhadapan B-F harus menempati (2,5); karena B tidak boleh bersebelahan dengan A(1), maka B = 5 dan F = 2.\n4. Kursi tersisa adalah 3 untuk C, yang tepat berhadapan dengan 6(E) dan berada di antara 2(F) serta 4(D).\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Keliru menukar posisi B dan F sehingga menganggap C diapit B dan D.\n- Opsi A & E: Salah mengira F berhadapan dengan E.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-7',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis Mendalam 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Penjadwalan 5 Hari + Blok Berurutan & Jarak Tetap',
    mnemonic: 'Kunci Blok [H,T] Dulu -> Saring Jarak |K-S|=2',
    type: 'mcq',
    prompt:
      'Lima unit kerja, yaitu Keuangan (K), Hukum (H), TI (T), SDM (S), dan Humas (M), dijadwalkan memaparkan laporan audit secara bergiliran dari Senin hingga Jumat (masing-masing satu hari berbeda) dengan ketentuan:\n(1) Hukum tampil tepat satu hari sebelum TI.\n(2) Terdapat tepat satu hari di antara jadwal Keuangan dan SDM.\n(3) Humas tampil lebih awal daripada Keuangan, tetapi bukan pada hari Senin.\n(4) SDM tidak dijadwalkan pada hari Senin maupun Jumat.\nUnit kerja manakah yang tampil pada hari Rabu dan Kamis secara berurutan?',
    options: [
      { label: 'A', text: 'SDM dan Humas.' },
      { label: 'B', text: 'Humas dan Keuangan.' },
      { label: 'C', text: 'TI dan SDM.' },
      { label: 'D', text: 'SDM dan Hukum.' },
      { label: 'E', text: 'Hukum dan TI.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Blok [H,T] hanya mungkin di (1,2) atau (4,5) karena sisa 3 slot harus memuat jarak |K-S|=2. | Langkah 2: Jika [H,T]=(4,5), maka S terpaksa di Senin(1) (melanggar syarat 4). | Langkah 3: Maka wajib [H,T]=(1,2), sisa {3,4,5} -> S=3 (Rabu), M=4 (Kamis), K=5 (Jumat).',
    explanation:
      'Inti Jawaban: Pilihan A tepat karena jadwal hari Rabu ditempati SDM dan Kamis ditempati Humas.\n\nKonsep Kunci: Kunci blok berurutan [Hukum, TI] lebih dulu, lalu uji syarat jarak tetap |Keuangan - SDM| = 2.\n\nLangkah Analisis:\n1. Beri indeks Senin=1 hingga Jumat=5. Blok [H,T] tidak dapat menempati (2,3) atau (3,4) karena slot sisa tidak memuat pasangan berjarak 2.\n2. Jika [H,T] = (4,5), slot {1,2,3} memaksa K=3, M=2, S=1, yang melanggar syarat (4) SDM bukan Senin.\n3. Susunan tunggal yang sah adalah [H,T] = (1,2), lalu dari {3,4,5} diperoleh S = 3 (Rabu, karena bukan Jumat), K = 5 (Jumat, jarak 2 dari S), dan M = 4 (Kamis).\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Terjadi jika salah memindahkan Humas ke Rabu sehingga jarak K dan S tidak lagi tepat 1 hari.\n- Opsi C & D: Melanggar posisi wajib blok [Hukum, TI] di Senin-Selasa.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-8',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis Mendalam 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Pembagian 2 Tim Berkuota + Kontraposisi Syarat',
    mnemonic: 'Dua Blok Berpasangan Pisah Tim -> Cek Implikasi Konflik',
    type: 'mcq',
    prompt:
      'Enam auditor (P, Q, R, S, T, dan U) dibagi rata ke dalam Tim Lapangan (3 orang) dan Tim Desk (3 orang) dengan syarat ketat berikut:\n(1) P dan Q tidak boleh berada dalam tim yang sama.\n(2) Jika R masuk Tim Lapangan, maka S wajib masuk Tim Desk.\n(3) T dan U harus selalu berada dalam tim yang sama.\n(4) R dan P wajib berada dalam tim yang sama.\nKomposisi anggota Tim Lapangan yang pasti terbentuk adalah...',
    options: [
      { label: 'A', text: 'P, R, dan S.' },
      { label: 'B', text: 'P, R, dan T.' },
      { label: 'C', text: 'Q, S, dan T.' },
      { label: 'D', text: 'R, S, dan U.' },
      { label: 'E', text: 'Q, T, dan U.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Blok {T,U} dan blok {P,R} tidak mungkin satu tim (jadi 4 orang > kuota 3). | Langkah 2: Q pisah dari P sehingga Q gabung {T,U} -> tim penuh {Q,T,U}, otomatis S gabung {P,R}. | Langkah 3: Karena R dan S satu tim, syarat (2) melarang R di Lapangan -> {P,R,S} wajib Tim Desk dan {Q,T,U} wajib Tim Lapangan.',
    explanation:
      'Inti Jawaban: Pilihan E pasti benar karena pasangan wajib {P,R} terikat dengan S sehingga tidak mungkin masuk Tim Lapangan.\n\nKonsep Kunci: Pengelompokan dua blok wajib berpasangan pada kapasitas kuota 3 orang + uji implikasi konflik.\n\nLangkah Analisis:\n1. Karena tiap tim hanya menampung 3 orang, pasangan wajib {T,U} dan {P,R} harus berada pada dua tim berbeda.\n2. Syarat (1) melarang Q bersama P, sehingga Q bergabung ke {T,U} membentuk satu tim penuh {Q,T,U}, dan S otomatis bergabung ke {P,R} membentuk {P,R,S}.\n3. Syarat (2) melarang R di Tim Lapangan apabila S tidak berada di Tim Desk. Karena R dan S satu tim, {P,R,S} wajib menjadi Tim Desk dan Tim Lapangan adalah {Q,T,U}.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Melanggar syarat (2) karena R dan S tidak boleh bersama-sama di Tim Lapangan.\n- Opsi B & D: Memecah pasangan wajib {T,U} atau {P,R}.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-9',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis Mendalam 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Posisi Vertikal 6 Lantai + Paritas Genap & Jarak',
    mnemonic: 'Uji Blok Genap [Arsip, Perencanaan] = (2,3) vs (4,5)',
    type: 'mcq',
    prompt:
      'Enam unit layanan (Arsip, Diklat, Inspektorat, Kepegawaian, Keuangan, dan Perencanaan) menempati gedung 6 lantai (Lantai 1 terbawah hingga Lantai 6 teratas) dengan ketentuan:\n(1) Inspektorat berada tepat 2 lantai di atas Keuangan.\n(2) Arsip berada di lantai bernomor genap dan tepat satu lantai di bawah Perencanaan.\n(3) Diklat berada di lantai paling bawah atau lantai paling atas.\n(4) Kepegawaian bukan di Lantai 1 dan posisinya lebih rendah dari Inspektorat.\n(5) Keuangan tidak berada di Lantai 1.\nUnit layanan manakah yang menempati Lantai 4 dan Lantai 5 secara berurutan?',
    options: [
      { label: 'A', text: 'Perencanaan dan Keuangan.' },
      { label: 'B', text: 'Keuangan dan Kepegawaian.' },
      { label: 'C', text: 'Arsip dan Perencanaan.' },
      { label: 'D', text: 'Kepegawaian dan Inspektorat.' },
      { label: 'E', text: 'Keuangan dan Inspektorat.' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Arsip genap + tepat di bawah Perencanaan => (A,P) hanya (2,3) atau (4,5). | Langkah 2: Jika (A,P)=(4,5), sisa {1,2,3,6} gagal memenuhi I=Ku+2 dengan Ku!=1. | Langkah 3: Wajib (A,P)=(2,3) -> sisa {1,4,5,6} memaksa Ku=4, I=6, Kp=5, D=1.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena Lantai 4 ditempati Keuangan dan Lantai 5 ditempati Kepegawaian.\n\nKonsep Kunci: Pembatasan paritas genap untuk blok vertikal (Arsip, Perencanaan) mengunci seluruh lantai sisanya.\n\nLangkah Analisis:\n1. Syarat (2) menempatkan (Arsip, Perencanaan) hanya di (2,3) atau (4,5) karena Arsip di lantai genap dan tepat di bawah Perencanaan.\n2. Jika (4,5) dipakai, lantai tersisa {1,2,3,6} tidak memiliki pasangan berselisih 2 dengan lantai bawah bukan 1 untuk (Keuangan, Inspektorat), sehingga (Arsip, Perencanaan) wajib di (2,3).\n3. Dari sisa {1,4,5,6}, satu-satunya pasangan berselisih 2 dengan Keuangan != 1 adalah Keuangan = 4 dan Inspektorat = 6; sisanya Kepegawaian = 5 dan Diklat = 1.\n\nAnalisis Opsi & Jebakan:\n- Opsi C: Menempatkan (Arsip, Perencanaan) di (4,5) tanpa mengecek bentrok syarat (1) dan (5).\n- Opsi D & E: Menggeser posisi Inspektorat dari Lantai 6 ke Lantai 5.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-10',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis Mendalam 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Optimasi Graf Rute Berarah + Pos Wajib & Rute Terlarang',
    mnemonic: 'Coret Rute Tutup -> Pecah Jalur dari Pos Wajib -> Jumlahkan',
    type: 'mcq',
    prompt:
      'Seorang kurir arsip negara harus mengirim dokumen dari Pos A ke Pos F melalui jalur satu arah berikut (waktu dalam menit): A->B (10), A->C (15), B->D (12), B->E (20), C->B (5), C->D (18), C->E (14), D->E (6), D->F (16), dan E->F (9). Kurir wajib singgah di Pos C untuk stempel verifikasi, sedangkan jalur langsung C->E ditutup karena perbaikan jalan. Berapakah waktu tempuh paling cepat dari Pos A ke Pos F?',
    options: [
      { label: 'A', text: '38 menit.' },
      { label: 'B', text: '44 menit.' },
      { label: 'C', text: '46 menit.' },
      { label: 'D', text: '47 menit.' },
      { label: 'E', text: '48 menit.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Wajib lewat C => mulai A->C (15). Jalur C->E tutup, jadi cabang hanya C->B (5) atau C->D (18). | Langkah 2: Dari C->B (total 20) lebih murah ke D (+12=32) lalu E (+6=38) lalu F (+9=47). | Langkah 3: Bandingkan C->B->D->F (48), C->B->E->F (49), C->D->E->F (48) -> tercepat 47 menit.',
    explanation:
      'Inti Jawaban: Pilihan D (47 menit) adalah rute tercepat yang memenuhi kewajiban singgah di Pos C tanpa melewati jalur tertutup C -> E.\n\nKonsep Kunci: Optimasi jalur terpendek pada graf berarah dengan simpul wajib dan sisi terlarang (jumlah transit terbanyak belum tentu paling lama).\n\nLangkah Analisis:\n1. Pos C hanya dapat diakses dari A, sehingga rute wajib dimulai dari A -> C (15 menit).\n2. Jalur C -> E ditutup, menyisakan dua cabang: lewat B (A -> C -> B = 20 mnt) atau lewat D (A -> C -> D = 33 mnt).\n3. Bandingkan seluruh rute lengkap ke F: A -> C -> B -> D -> E -> F = 15 + 5 + 12 + 6 + 9 = 47 mnt; A -> C -> B -> D -> F = 48 mnt; A -> C -> D -> E -> F = 48 mnt; A -> C -> B -> E -> F = 49 mnt.\n\nAnalisis Opsi & Jebakan:\n- Opsi A (38 menit): Menggunakan jalur ilegal A -> C -> E -> F yang ditutup.\n- Opsi E (48 menit): Terjebak memilih rute dengan lebih sedikit persinggahan (D -> F langsung = 16 mnt, padahal D -> E -> F hanya 15 mnt).',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },

  // ==========================================================================
  // 3. VERBAL: PENALARAN INDUKTIF - MODEL BARU 2026 (5 SOAL: tiu2026-11 .. 15)
  // ==========================================================================
  {
    id: 'tiu2026-11',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Pola Data)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Penalaran Induktif: Pengenalan Pola Hubungan Antarvariabel',
    mnemonic: 'Induktif Aman = Pola Kecenderungan Data, Bukan Klaim Mutlak',
    type: 'mcq',
    prompt:
      'Hasil pemantauan pada empat kantor layanan perizinan daerah mencatat data berikut:\n- Kantor P: layanan digital 85%, rata-rata waktu antre 9 menit, indeks kepuasan 91%.\n- Kantor Q: layanan digital 40%, rata-rata waktu antre 28 menit, indeks kepuasan 72%.\n- Kantor R: layanan digital 70%, rata-rata waktu antre 14 menit, indeks kepuasan 86%.\n- Kantor S: layanan digital 25%, rata-rata waktu antre 35 menit, indeks kepuasan 65%.\nBerdasarkan pola data observasi tersebut, simpulan induktif yang paling tepat adalah...',
    options: [
      { label: 'A', text: 'Digitalisasi adalah satu-satunya faktor yang menentukan kualitas pelayanan di seluruh instansi pemerintah.' },
      { label: 'B', text: 'Apabila layanan digital mencapai 100%, waktu antre di setiap kantor pasti turun menjadi nol menit.' },
      { label: 'C', text: 'Kantor S memiliki jumlah pegawai paling sedikit dibandingkan ketiga kantor lainnya.' },
      { label: 'D', text: 'Peningkatan proporsi layanan digital cenderung diikuti oleh pemendekan waktu antre dan kenaikan indeks kepuasan.' },
      { label: 'E', text: 'Kantor dengan indeks kepuasan di bawah 75% tidak memiliki sistem komputerisasi sama sekali.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Urutkan data dari digital terendah ke tertinggi: 25% -> 40% -> 70% -> 85%. | Langkah 2: Cek arah variabel lain: antre turun (35 -> 28 -> 14 -> 9) dan kepuasan naik (65 -> 72 -> 86 -> 91). | Langkah 3: Coret klaim ekstrem ("satu-satunya", "pasti nol") & asumsi luar data ("jumlah pegawai") -> pilih pola kecenderungan (D).',
    explanation:
      'Inti Jawaban: Pilihan D merangkum kecenderungan antarvariabel secara paling akurat dan proporsional terhadap data observasi.\n\nKonsep Kunci: Simpulan induktif yang kuat menyatakan pola kecenderungan ("cenderung diikuti"), bukan klaim absolut atau asumsi luar data.\n\nLangkah Analisis:\n1. Urutkan keempat kantor berdasarkan porsi digitalisasi dari rendah ke tinggi: S (25%) -> Q (40%) -> R (70%) -> P (85%).\n2. Amati arah kedua variabel lainnya: waktu antre konsisten memendek (35 -> 28 -> 14 -> 9 menit) dan indeks kepuasan konsisten meningkat (65% -> 72% -> 86% -> 91%).\n3. Tarik generalisasi terukur sesuai arah pola tanpa melampaui cakupan bukti.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & B: Mengandung klaim absolut ("satu-satunya", "pasti nol menit") yang melampaui data.\n- Opsi C: Menambahkan variabel jumlah pegawai yang tidak ada di teks.\n- Opsi E: Bertentangan dengan fakta bahwa Kantor Q (40%) dan S (25%) sudah memiliki layanan digital.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-12',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Analisis Tren)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Penalaran Induktif: Analisis Tren Multi-Periode & Proyeksi Terukur',
    mnemonic: 'Tren Induktif = Arah Konsisten + Proyeksi Hati-Hati (Bukan Nol Mutlak)',
    type: 'mcq',
    prompt:
      'Laporan kinerja infrastruktur TI sebuah kementerian selama 2021-2025 mencatat tren porsi anggaran pemeliharaan preventif terhadap jumlah gangguan sistem (downtime) tahunan sebagai berikut:\n- 2021: porsi preventif 12%, gangguan 34 kali.\n- 2022: porsi preventif 18%, gangguan 27 kali.\n- 2023: porsi preventif 25%, gangguan 20 kali.\n- 2024: porsi preventif 33%, gangguan 14 kali.\n- 2025: porsi preventif 42%, gangguan 9 kali.\nKesimpulan tren induktif yang paling didukung data di atas adalah...',
    options: [
      { label: 'A', text: 'Pada tahun 2026 gangguan sistem pasti menjadi nol kali karena anggaran terus dinaikkan.' },
      { label: 'B', text: 'Selama lima tahun terakhir terdapat tren penurunan gangguan sistem yang konsisten seiring kenaikan porsi pemeliharaan preventif.' },
      { label: 'C', text: 'Kementerian tidak lagi membutuhkan tim tanggap darurat TI mulai tahun 2026.' },
      { label: 'D', text: 'Setiap kenaikan 1% anggaran preventif selalu mengurangi tepat 1 insiden gangguan sistem.' },
      { label: 'E', text: 'Penurunan gangguan pada tahun 2025 terutama disebabkan oleh pergantian seluruh vendor jaringan.' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Cek tren dua kolom 2021-2025: preventif naik (+6, +7, +8, +9%) sementara gangguan turun (-7, -7, -6, -5 kali). | Langkah 2: Perhatikan laju penurunan tidak linier persis 1:1 (coret D) dan tidak menjamin 0 mutlak (coret A, C). | Langkah 3: Pilih simpulan tren proporsional (B).',
    explanation:
      'Inti Jawaban: Pilihan B paling didukung data karena menyatakan arah tren lima tahun secara tepat tanpa over-extrapolation.\n\nKonsep Kunci: Analisis tren induktif membedakan tren konsisten dari rasio linier kaku maupun ramalan ekstrem nol mutlak.\n\nLangkah Analisis:\n1. Sepanjang 2021-2025, porsi pemeliharaan preventif naik setiap tahun: 12% -> 18% -> 25% -> 33% -> 42% (+6, +7, +8, +9%).\n2. Pada periode yang sama, gangguan tahunan turun setiap tahun: 34 -> 27 -> 20 -> 14 -> 9 kali (-7, -7, -6, -5 kali).\n3. Hubungan teramati adalah tren penurunan gangguan yang konsisten seiring kenaikan porsi preventif.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Over-extrapolation ekstrem dengan memastikan gangguan menjadi 0 kali di 2026.\n- Opsi D: Salah secara matematis karena 2024-2025 preventif naik 9% sementara gangguan turun 5 kali (bukan 1:1).\n- Opsi C & E: Menyisipkan asumsi operasional dan pergantian vendor di luar teks.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-13',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Generalisasi)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Penalaran Induktif: Generalisasi Bersyarat dari Kasus Uji Coba',
    mnemonic: 'Generalisasi Sah = Rangkum Syarat Pembeda, Hindari "Semua/Selalu"',
    type: 'mcq',
    prompt:
      'Evaluasi uji coba pola kerja fleksibel (FWA) pada lima unit kerja pemerintah memperlihatkan temuan berikut:\n- Pada Unit 1, 2, dan 3 yang menerapkan target kinerja berbasis output harian terukur, penyelesaian dokumen meningkat 12%-16%.\n- Pada Unit 4 yang memadukan FWA dengan rapat sinkronisasi target mingguan berbasis output, penyelesaian dokumen meningkat 11%.\n- Pada Unit 5 yang menerapkan FWA hanya berdasarkan presensi jam masuk tanpa indikator output harian/mingguan, penyelesaian dokumen melambat 8%.\nGeneralisasi induktif yang paling valid berdasarkan temuan tersebut adalah...',
    options: [
      { label: 'A', text: 'Pola kerja fleksibel pasti meningkatkan produktivitas pada semua instansi pemerintah tanpa kecuali.' },
      { label: 'B', text: 'Pola kerja fleksibel tidak cocok diterapkan di sektor pemerintahan karena berisiko memperlambat pekerjaan.' },
      { label: 'C', text: 'Efektivitas pola kerja fleksibel dalam meningkatkan penyelesaian dokumen cenderung bergantung pada kejelasan indikator target berbasis output.' },
      { label: 'D', text: 'Presensi kehadiran pegawai sebaiknya dihapus total agar kinerja seluruh unit meningkat di atas 15%.' },
      { label: 'E', text: 'Unit 5 gagal meningkatkan kinerja karena pegawainya kurang disiplin dibandingkan Unit 1 hingga Unit 4.' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Kelompokkan hasil positif (Unit 1-4: ada target berbasis output -> naik 11-16%) vs negatif (Unit 5: tanpa indikator output -> turun 8%). | Langkah 2: Coret generalisasi berlebihan (A, B, D) dan penilaian subjektif luar data (E). | Langkah 3: Pilih generalisasi bersyarat (C).',
    explanation:
      'Inti Jawaban: Pilihan C adalah generalisasi induktif paling valid karena menangkap faktor syarat pembeda antara unit yang berhasil dan melambat.\n\nKonsep Kunci: Generalisasi bersyarat merangkum benang merah kasus positif sekaligus menjelaskan pengecualian kasus negatif.\n\nLangkah Analisis:\n1. Kelompokkan unit yang meningkat (Unit 1-3: +12%-16%; Unit 4: +11%) -> semuanya menerapkan indikator target berbasis output.\n2. Bandingkan dengan Unit 5 (-8%) -> satu-satunya unit yang hanya mengukur presensi jam masuk tanpa indikator output.\n3. Simpulan yang tepat mengaitkan keberhasilan FWA dengan kejelasan target berbasis output.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & B: Over-generalization ekstrem ke dua arah berlawanan yang mengabaikan kasus pembanding.\n- Opsi D & E: Menarik rekomendasi penghapusan presensi dan penilaian disiplin pegawai di luar bukti teks.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-14',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Pola Faktor Pembeda)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Penalaran Induktif: Metode Kesesuaian & Perbedaan (Mill)',
    mnemonic: 'Cari Faktor yang SELALU ADA saat Sukses & ABSEN saat Gagal',
    type: 'mcq',
    prompt:
      'Lima kabupaten melaksanakan program penyaluran bantuan sosial digital dengan hasil ketepatan sasaran dan kondisi pendukung sebagai berikut:\n- Kab. A (Tepat 96%): anggaran cukup, aplikasi mobile, pelatihan petugas, verifikasi NIK berkala.\n- Kab. B (Tepat 95%): anggaran cukup, aplikasi mobile, tanpa pelatihan rutin, verifikasi NIK berkala.\n- Kab. C (Tepat 64%): anggaran cukup, aplikasi mobile, pelatihan petugas, tanpa verifikasi NIK berkala.\n- Kab. D (Tepat 97%): anggaran cukup, aplikasi mobile, pelatihan petugas, verifikasi NIK berkala.\n- Kab. E (Tepat 68%): anggaran cukup, aplikasi mobile, tanpa pelatihan rutin, tanpa verifikasi NIK berkala.\nBerdasarkan pola komparatif lima daerah tersebut, faktor yang paling konsisten berkaitan dengan tingginya ketepatan penyaluran adalah...',
    options: [
      { label: 'A', text: 'Pelaksanaan verifikasi NIK secara berkala.' },
      { label: 'B', text: 'Ketersediaan anggaran dan aplikasi mobile.' },
      { label: 'C', text: 'Penyelenggaraan pelatihan petugas lapangan.' },
      { label: 'D', text: 'Kombinasi anggaran cukup dan tidak adanya pelatihan rutin.' },
      { label: 'E', text: 'Jumlah penduduk penerima bantuan yang lebih sedikit.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Coret faktor yang sama di semua daerah (anggaran & aplikasi ada di A-E -> bukan pembeda). | Langkah 2: Cek pelatihan: ada di C (gagal 64%) dan tidak ada di B (sukses 95%) -> bukan pembeda utama. | Langkah 3: Verifikasi NIK berkala ada di A,B,D (semua >95%) dan absen di C,E (<70%) -> kunci A.',
    explanation:
      'Inti Jawaban: Pilihan A merupakan satu-satunya faktor pembeda yang selalu hadir pada ketepatan tinggi dan absen pada ketepatan rendah.\n\nKonsep Kunci: Metode Kesesuaian dan Perbedaan Induktif (John Stuart Mill) menyingkirkan faktor konstan dan faktor yang tidak konsisten.\n\nLangkah Analisis:\n1. Singkirkan faktor yang muncul di semua daerah (anggaran cukup & aplikasi mobile hadir di Kab. A-E) sehingga bukan pembeda hasil.\n2. Uji pelatihan petugas: Kab. B tetap tinggi (95%) tanpa pelatihan rutin, sedangkan Kab. C rendah (64%) meski ada pelatihan -> tidak konsisten.\n3. Uji verifikasi NIK berkala: hadir di A (96%), B (95%), D (97%) dan absen di C (64%), E (68%) -> 100% konsisten.\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Mengambil faktor konstan yang juga dimiliki daerah berkinerja rendah.\n- Opsi C & E: Mengabaikan bukti tandingan Kab. B/C atau menambahkan faktor di luar tabel.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-15',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Evaluasi Argumen)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Penalaran Induktif: Kekuatan Simpulan Berbasis Sampel',
    mnemonic: 'Batas Sampel = Korelasi Teramati, Bukan Jaminan 100% Lulus',
    type: 'mcq',
    prompt:
      'Sebuah studi terhadap 1.200 peserta tryout CPNS di enam provinsi menunjukkan bahwa kelompok yang rutin menyusun catatan evaluasi kesalahan (error log) setelah simulasi minimal tiga kali per minggu memperoleh rata-rata skor SKD 418. Sementara itu, kelompok dengan durasi belajar mingguan sama yang hanya membaca rangkuman materi tanpa simulasi memperoleh rata-rata skor SKD 352. Pernyataan manakah yang merupakan simpulan induktif paling kuat dan proporsional dari hasil studi tersebut?',
    options: [
      { label: 'A', text: 'Setiap peserta yang menyusun error log tiga kali seminggu dijamin meraih skor di atas 418 pada ujian CAT BKN.' },
      { label: 'B', text: 'Membaca rangkuman materi tidak memiliki manfaat apa pun dalam persiapan seleksi CPNS.' },
      { label: 'C', text: 'Peserta di luar enam provinsi tersebut pasti menunjukkan selisih rata-rata tepat 66 poin.' },
      { label: 'D', text: 'Durasi belajar mingguan sama sekali tidak berpengaruh terhadap pencapaian skor SKD.' },
      { label: 'E', text: 'Dalam sampel studi, latihan simulasi yang disertai evaluasi kesalahan rutin berkaitan dengan rata-rata skor SKD yang lebih tinggi dibandingkan sekadar membaca rangkuman.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Cek kata perangkap absolut: "dijamin" (A), "tidak ada manfaat apa pun" (B), "pasti tepat 66 poin" (C), "sama sekali tidak berpengaruh" (D). | Langkah 2: Pilih pernyataan yang setia pada cakupan sampel dan korelasi empiris (E).',
    explanation:
      'Inti Jawaban: Pilihan E menjaga batas bukti empiris sampel dengan menyatakan korelasi teramati tanpa klaim absolut.\n\nKonsep Kunci: Evaluasi kekuatan simpulan induktif menuntut kesetiaan pada ruang lingkup sampel dan desain perbandingan.\n\nLangkah Analisis:\n1. Studi mengontrol durasi belajar mingguan dan membandingkan dua metode pada 1.200 peserta di enam provinsi.\n2. Kelompok simulasi + error log meraih rata-rata 418, sedangkan kelompok baca rangkuman saja meraih 352.\n3. Simpulan yang sah terbatas pada keterkaitan metode tersebut dengan rata-rata skor lebih tinggi di dalam sampel studi.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & C: Memaksakan jaminan individu ("dijamin > 418") dan angka selisih pasti di luar enam provinsi.\n- Opsi B & D: Mengandung penyangkalan ekstrem ("tidak ada manfaat apa pun", "sama sekali tidak berpengaruh") yang tidak dibuktikan studi.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },

  // ==========================================================================
  // 4. FIGURAL: ANALOGI FIGURAL (5 SOAL: tiu2026-16 .. tiu2026-20)
  // ==========================================================================
  {
    id: 'tiu2026-16',
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Analogi Tukar Luar-Dalam + Inversi Warna + Rotasi 90° CW',
    mnemonic: 'Dalam Jadi Besar + Putar 90° CW, Luar Mengecil Jadi Putih',
    type: 'mcq',
    svgFigure: TIU2026_ANALOGY_1_SVG,
    prompt:
      'Perhatikan pasangan analogi gambar di atas. Gambar manakah yang paling tepat menggantikan tanda tanya (?) agar pola transformasinya setara?',
    options: [
      {
        label: 'A',
        text: 'Panah merah besar menghadap kanan dengan lingkaran putih kecil di dalam.',
        svgFigure: optArrowCircleSwap({ outer: 'arrow', outerFill: '#A62626', innerFill: '#FFFDF9', arrowAngleDeg: 90, label: 'Opsi A' }),
      },
      {
        label: 'B',
        text: 'Panah merah besar menghadap kiri dengan lingkaran putih kecil di dalam.',
        svgFigure: optArrowCircleSwap({ outer: 'arrow', outerFill: '#A62626', innerFill: '#FFFDF9', arrowAngleDeg: 270, label: 'Opsi B' }),
      },
      {
        label: 'C',
        text: 'Lingkaran merah besar dengan panah putih kecil menghadap kanan di dalam.',
        svgFigure: optArrowCircleSwap({ outer: 'circle', outerFill: '#A62626', innerFill: '#FFFDF9', arrowAngleDeg: 90, label: 'Opsi C' }),
      },
      {
        label: 'D',
        text: 'Panah putih besar menghadap kanan dengan lingkaran merah kecil di dalam.',
        svgFigure: optArrowCircleSwap({ outer: 'arrow', outerFill: '#FFFDF9', innerFill: '#A62626', arrowAngleDeg: 90, label: 'Opsi D' }),
      },
      {
        label: 'E',
        text: 'Panah merah besar menghadap bawah dengan lingkaran putih kecil di dalam.',
        svgFigure: optArrowCircleSwap({ outer: 'arrow', outerFill: '#A62626', innerFill: '#FFFDF9', arrowAngleDeg: 180, label: 'Opsi E' }),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Bentuk dalam (segitiga biru) membesar menjadi bentuk luar dan berputar 90° searah jarum jam (atas -> kanan). | Langkah 2: Bentuk luar (persegi kosong) mengecil masuk ke dalam berwarna putih. | Langkah 3: Terapkan ke panah merah (atas -> kanan, besar) + lingkaran putih kecil di dalam (A).',
    explanation:
      'Inti Jawaban: Pilihan A tepat karena menerapkan tukar luar-dalam, rotasi 90° searah jarum jam, dan pengisian putih pada bentuk dalam baru.\n\nKonsep Kunci: Analogi figural bertingkat menuntut pemisahan tiga atribut sekaligus: peran luar-dalam, warna isi, dan arah rotasi.\n\nLangkah Analisis:\n1. Pada pasangan pertama, segitiga biru di dalam membesar menjadi bentuk luar dan berputar 90° CW (menghadap atas -> kanan).\n2. Persegi kosong di luar mengecil masuk ke dalam dengan isi putih.\n3. Terapkan pada kotak ketiga: panah merah di dalam membesar dan berputar 90° CW (menghadap kanan) dengan lingkaran putih kecil di dalamnya.\n\nAnalisis Opsi & Jebakan:\n- Opsi B & E: Arah rotasi panah keliru (270° kiri dan 180° bawah, bukan 90° CW).\n- Opsi C & D: Gagal menukar peran luar-dalam atau terbalik menukar warna isi merah-putih.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-17',
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Analogi Penambahan Sisi (+1) + Pencerminan Titik Horizontal',
    mnemonic: 'Sisi +1 (3->4, 5->6) | Titik Cermin Kiri-Kanan',
    type: 'mcq',
    svgFigure: TIU2026_ANALOGY_2_SVG,
    prompt:
      'Amati hubungan perubahan bentuk dan posisi titik pada gambar analogi di atas. Gambar yang tepat untuk mengisi kotak tanda tanya (?) adalah...',
    options: [
      { label: 'A', text: 'Segienam kosong dengan titik biru di sudut kanan bawah.', svgFigure: optPolyCornerDot(6, 'BR', '#0074D9', 'Opsi A') },
      { label: 'B', text: 'Segiempat kosong dengan titik biru di sudut kiri bawah.', svgFigure: optPolyCornerDot(4, 'BL', '#0074D9', 'Opsi B') },
      { label: 'C', text: 'Segienam kosong dengan titik biru di sudut kiri atas.', svgFigure: optPolyCornerDot(6, 'TL', '#0074D9', 'Opsi C') },
      { label: 'D', text: 'Segitujuh kosong dengan titik biru di sudut kiri bawah.', svgFigure: optPolyCornerDot(7, 'BL', '#0074D9', 'Opsi D') },
      { label: 'E', text: 'Segienam kosong dengan titik biru di sudut kiri bawah.', svgFigure: optPolyCornerDot(6, 'BL', '#0074D9', 'Opsi E') },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Hitung sisi poligon: segitiga (3) -> persegi (4) = tambah +1 sisi. Maka segilima (5) -> segienam (6). | Langkah 2: Titik merah kanan atas dicerminkan horizontal menjadi kiri atas. | Langkah 3: Titik biru kanan bawah dicerminkan horizontal menjadi kiri bawah (E).',
    explanation:
      'Inti Jawaban: Pilihan E benar karena menggabungkan penambahan 1 sisi poligon dan pencerminan horizontal titik sudut.\n\nKonsep Kunci: Dua aturan independen bekerja serentak: jumlah sisi n -> n+1 dan posisi titik dicerminkan kiri-kanan.\n\nLangkah Analisis:\n1. Cek jumlah sisi: segitiga (3 sisi) berubah menjadi persegi (4 sisi), sehingga segilima (5 sisi) berubah menjadi segienam (6 sisi).\n2. Cek posisi titik: titik merah di kanan atas dicerminkan terhadap sumbu vertikal tengah menjadi kiri atas.\n3. Maka titik biru di kanan bawah dicerminkan horizontal menjadi kiri bawah tanpa mengubah warna maupun ketinggian.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & C: Posisi titik tidak dicerminkan horizontal (tetap kanan bawah atau malah dicerminkan vertikal ke kiri atas).\n- Opsi B & D: Jumlah sisi poligon salah (4 sisi atau 7 sisi).',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-18',
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Analogi Pembelahan Vertikal + Pembalikan Arah Sisi',
    mnemonic: 'Belah Tengah -> Balik Punggung ke Tepian (Warna Tetap di Sisinya)',
    type: 'mcq',
    svgFigure: TIU2026_ANALOGY_3_SVG,
    prompt:
      'Cermati proses pembelahan bangun dua warna pada pasangan analogi pertama di atas. Hasil analogi yang tepat untuk belah ketupat merah-putih pada kotak tanda tanya (?) adalah...',
    options: [
      { label: 'A', text: 'Dua segitiga terpisah ujung lancip keluar, merah di kanan.', svgFigure: optSplitDiamond('outward_red_left', 'Opsi A') },
      { label: 'B', text: 'Dua segitiga sama kaki alas di tepi luar puncak ke tengah, kiri merah kanan putih.', svgFigure: optSplitDiamond('inward_red_left', 'Opsi B') },
      { label: 'C', text: 'Dua segitiga terpisah dibelah tanpa dibalik.', svgFigure: optSplitDiamond('as_is', 'Opsi C') },
      { label: 'D', text: 'Dua segitiga menghadap atas dan bawah.', svgFigure: optSplitDiamond('vertical_stack', 'Opsi D') },
      { label: 'E', text: 'Dua segitiga puncak ke tengah, kiri putih kanan merah.', svgFigure: optSplitDiamond('inward_red_right', 'Opsi E') },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Belahan kiri (biru) dicerminkan horizontal sehingga sisi lurus pindah ke tepi kiri dan lengkung menghadap ke tengah. | Langkah 2: Belahan kanan (putih) dicerminkan sehingga sisi lurus di tepi kanan dan lengkung menghadap ke tengah. | Langkah 3: Terapkan pada belah ketupat -> sisi kiri tetap merah (puncak ke kanan/tengah), sisi kanan tetap putih (puncak ke kiri/tengah) (B).',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena kedua belahan belah ketupat dibelah vertikal lalu masing-masing dicerminkan di tempatnya.\n\nKonsep Kunci: Pembelahan vertikal + pencerminan lokal mempertahankan warna di sisi asalnya (kiri tetap merah, kanan tetap putih).\n\nLangkah Analisis:\n1. Pada pasangan pertama, lingkaran dibelah tepat di garis vertikal tengah menjadi paruh biru (kiri) dan putih (kanan).\n2. Masing-masing paruh dicerminkan horizontal di posisinya sehingga sisi lurus menempel di tepi luar dan busur mengarah ke tengah.\n3. Diterapkan pada belah ketupat merah-putih: alas tegak menempel tepi luar kiri-kanan dan puncak lancip saling mengarah ke tengah dengan kiri merah dan kanan putih.\n\nAnalisis Opsi & Jebakan:\n- Opsi E: Menukar warna kiri dan kanan menjadi putih-merah.\n- Opsi A & C: Tidak membalik orientasi puncak ke tengah (tetap keluar atau tidak dibalik).',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-19',
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Analogi Toggle Gaya Garis + Rotasi 135° Searah Jarum Jam',
    mnemonic: 'Garis Tukar (Penuh <-> Putus) | Panah +135° CW',
    type: 'mcq',
    svgFigure: TIU2026_ANALOGY_4_SVG,
    prompt:
      'Perhatikan perubahan gaya garis bingkai dan sudut putar panah pada gambar di atas. Gambar yang paling sesuai menggantikan tanda tanya (?) adalah...',
    options: [
      { label: 'A', text: 'Lingkaran bergaris penuh dengan panah merah menghadap kiri atas (315°).', svgFigure: optFrameArrow('circle', false, 315, 'Opsi A') },
      { label: 'B', text: 'Lingkaran bergaris putus-putus dengan panah merah menghadap kiri bawah (225°).', svgFigure: optFrameArrow('circle', true, 225, 'Opsi B') },
      { label: 'C', text: 'Lingkaran bergaris penuh dengan panah merah menghadap kanan bawah (135°).', svgFigure: optFrameArrow('circle', false, 135, 'Opsi C') },
      { label: 'D', text: 'Lingkaran bergaris penuh dengan panah merah menghadap kiri bawah (225°).', svgFigure: optFrameArrow('circle', false, 225, 'Opsi D') },
      { label: 'E', text: 'Persegi bergaris penuh dengan panah merah menghadap kiri bawah (225°).', svgFigure: optFrameArrow('square', false, 225, 'Opsi E') },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Bentuk bingkai tetap, gaya garis dibalik (penuh -> putus, maka putus -> penuh). | Langkah 2: Panah atas (0°) -> kanan bawah (135°) = +135° CW. | Langkah 3: Panah kanan (90°) + 135° CW = 225° (kiri bawah) di dalam lingkaran garis penuh (D).',
    explanation:
      'Inti Jawaban: Pilihan D benar karena membalik gaya garis bingkai menjadi penuh dan memutar panah merah +135° searah jarum jam.\n\nKonsep Kunci: Bentuk bingkai konstan, gaya garis toggle (penuh <-> putus-putus), dan panah berputar +135° CW.\n\nLangkah Analisis:\n1. Bentuk bingkai dipertahankan (persegi tetap persegi, sehingga lingkaran tetap lingkaran), sementara gaya garis dibalik dari putus-putus kembali menjadi penuh.\n2. Pada pasangan pertama, panah atas (0°) berputar +135° CW menjadi kanan bawah (135°).\n3. Panah merah di kotak ketiga menghadap kanan (90°); ditambah +135° CW menghasilkan 225° (serong kiri bawah).\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Lupa mengubah garis putus-putus menjadi garis penuh.\n- Opsi A & C: Salah arah atau besar sudut rotasi (memutar CCW atau memakai sudut 135° mentah).\n- Opsi E: Keliru mengubah bentuk bingkai lingkaran menjadi persegi.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-20',
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Analogi Kuadran 2x2: Rotasi 90° CCW + Tukar Bentuk Berwarna',
    mnemonic: 'Semua Kuadran Putar 90° CCW | Warna Tukar Lingkaran <-> Ketupat',
    type: 'mcq',
    svgFigure: TIU2026_ANALOGY_5_SVG,
    prompt:
      'Amati perpindahan posisi kuadran dan perubahan simbol pada pasangan analogi kuadran 2x2 di atas. Susunan kuadran yang tepat untuk mengisi tanda tanya (?) adalah...',
    options: [
      { label: 'A', text: 'Lingkaran merah di kiri bawah dan persegi hitam di kanan atas.', svgFigure: optQuadrantPair({ shape: 'circle', pos: 'BL', fill: '#A62626' }, { shape: 'square', pos: 'TR', fill: '#171A1F' }, 'Opsi A') },
      { label: 'B', text: 'Belah ketupat merah di kanan atas dan persegi hitam di kiri bawah.', svgFigure: optQuadrantPair({ shape: 'diamond', pos: 'TR', fill: '#A62626' }, { shape: 'square', pos: 'BL', fill: '#171A1F' }, 'Opsi B') },
      { label: 'C', text: 'Lingkaran merah di kanan atas dan persegi hitam di kiri bawah.', svgFigure: optQuadrantPair({ shape: 'circle', pos: 'TR', fill: '#A62626' }, { shape: 'square', pos: 'BL', fill: '#171A1F' }, 'Opsi C') },
      { label: 'D', text: 'Lingkaran merah di kanan bawah dan persegi hitam di kiri atas.', svgFigure: optQuadrantPair({ shape: 'circle', pos: 'BR', fill: '#A62626' }, { shape: 'square', pos: 'TL', fill: '#171A1F' }, 'Opsi D') },
      { label: 'E', text: 'Persegi merah di kanan atas dan lingkaran hitam di kiri bawah.', svgFigure: optQuadrantPair({ shape: 'square', pos: 'TR', fill: '#A62626' }, { shape: 'circle', pos: 'BL', fill: '#171A1F' }, 'Opsi E') },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Seluruh isi kotak berputar 90° berlawanan jarum jam (CCW): Kanan Atas -> Kiri Atas, Kiri Bawah -> Kanan Bawah. | Langkah 2: Elemen berwarna bertukar bentuk (lingkaran <-> belah ketupat), persegi hitam tetap persegi hitam. | Langkah 3: Ketupat merah (Kanan Bawah) -> +90° CCW ke Kanan Atas jadi lingkaran merah; Persegi hitam (Kiri Atas) -> +90° CCW ke Kiri Bawah (C).',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena kedua elemen berotasi 90° berlawanan jarum jam dan hanya elemen berwarna yang bertukar bentuk.\n\nKonsep Kunci: Rotasi kuadran 90° CCW untuk semua elemen + substitusi timbal balik Lingkaran <-> Belah Ketupat pada elemen berwarna.\n\nLangkah Analisis:\n1. Cek perpindahan kuadran pasangan pertama: kanan atas -> kiri atas dan kiri bawah -> kanan bawah (keduanya +90° CCW).\n2. Elemen berwarna bertukar bentuk (lingkaran <-> belah ketupat), sedangkan persegi hitam tetap persegi hitam.\n3. Terapkan ke kotak ketiga: belah ketupat merah (kanan bawah) pindah 90° CCW ke kanan atas dan berubah menjadi lingkaran merah; persegi hitam (kiri atas) pindah 90° CCW ke kiri bawah.\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Lupa mengubah belah ketupat merah kembali menjadi lingkaran merah.\n- Opsi A & D: Salah arah rotasi (memakai CW atau tidak memutar kuadran).',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },

  // ==========================================================================
  // 5. FIGURAL: SERIAL FIGURAL (5 SOAL: tiu2026-21 .. tiu2026-25)
  // ==========================================================================
  {
    id: 'tiu2026-21',
    category: 'TIU',
    subtopic: 'Figural · Serial Figural 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Serial Dual-Orbit Berlawanan Arah (4 Langkah)',
    mnemonic: 'Pecah 2 Elemen: Panah +45° CW | Titik Sudut +1 CCW',
    type: 'mcq',
    svgFigure: TIU2026_SERIAL_1_SVG,
    prompt:
      'Perhatikan deret empat gambar di atas yang bergerak dengan pola konsisten. Gambar kelima yang tepat menggantikan tanda tanya (?) adalah...',
    options: [
      { label: 'A', text: 'Panah merah menghadap bawah (180°) dan titik biru di sudut kiri atas.', svgFigure: optDualOrbit(180, 'TL', 'Opsi A') },
      { label: 'B', text: 'Panah merah menghadap kiri bawah (225°) dan titik biru di sudut kanan atas.', svgFigure: optDualOrbit(225, 'TR', 'Opsi B') },
      { label: 'C', text: 'Panah merah menghadap bawah (180°) dan titik biru di sudut kanan bawah.', svgFigure: optDualOrbit(180, 'BR', 'Opsi C') },
      { label: 'D', text: 'Panah merah menghadap kiri (270°) dan titik biru di sudut kanan atas.', svgFigure: optDualOrbit(270, 'TR', 'Opsi D') },
      { label: 'E', text: 'Panah merah menghadap bawah (180°) dan titik biru di sudut kanan atas.', svgFigure: optDualOrbit(180, 'TR', 'Opsi E') },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Lacak panah merah: 0° -> 45° -> 90° -> 135° -> berikutnya 180° (lurus ke bawah). | Langkah 2: Lacak titik biru (CCW): Kanan Atas -> Kiri Atas -> Kiri Bawah -> Kanan Bawah -> kembali ke Kanan Atas. | Langkah 3: Gabungkan -> panah bawah + titik kanan atas (E).',
    explanation:
      'Inti Jawaban: Pilihan E tepat karena panah merah mencapai sudut 180° (bawah) dan titik biru kembali ke sudut awal kanan atas.\n\nKonsep Kunci: Dual-orbit independen: panah berputar +45° CW per langkah, sedangkan titik sudut melompat 1 sudut CCW (periode 4).\n\nLangkah Analisis:\n1. Lacak arah panah merah: 0° (atas) -> 45° (kanan atas) -> 90° (kanan) -> 135° (kanan bawah) -> langkah ke-5 adalah 180° (lurus ke bawah).\n2. Lacak posisi titik biru CCW: kanan atas (1) -> kiri atas (2) -> kiri bawah (3) -> kanan bawah (4) -> langkah ke-5 kembali ke kanan atas.\n3. Gabungan keduanya adalah panah merah ke bawah dengan titik biru di sudut kanan atas.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & C: Salah menggeser titik biru searah jarum jam atau meleset satu langkah.\n- Opsi B & D: Salah menghitung sudut panah (+90° bukan +45°).',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-22',
    category: 'TIU',
    subtopic: 'Figural · Serial Figural 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Serial Grid 3x3: Kecepatan Berbeda + Toggle Isi',
    mnemonic: 'Biru +1 CW Tepi | Persegi +2 CCW Tepi + Selang-Seling Solid/Kosong',
    type: 'mcq',
    svgFigure: TIU2026_SERIAL_2_SVG,
    prompt:
      'Amati pergerakan lingkaran biru dan persegi hitam sepanjang tepi grid 3x3 pada deret empat kotak di atas. Kondisi grid pada kotak kelima (?) adalah...',
    options: [
      { label: 'A', text: 'Lingkaran biru di kanan bawah dan persegi hitam kosong di tengah bawah.', svgFigure: optGrid3x3Pair([2, 2], [1, 2], false, 'Opsi A') },
      { label: 'B', text: 'Lingkaran biru di tengah bawah dan persegi hitam penuh di kanan bawah.', svgFigure: optGrid3x3Pair([1, 2], [2, 2], true, 'Opsi B') },
      { label: 'C', text: 'Lingkaran biru dan persegi hitam penuh bertemu di kanan bawah.', svgFigure: optGrid3x3Pair([2, 2], [2, 2], true, 'Opsi C') },
      { label: 'D', text: 'Lingkaran biru dan persegi hitam kosong bertemu di kanan bawah.', svgFigure: optGrid3x3Pair([2, 2], [2, 2], false, 'Opsi D') },
      { label: 'E', text: 'Lingkaran biru di tengah kanan dan persegi hitam penuh di kiri bawah.', svgFigure: optGrid3x3Pair([2, 1], [0, 2], true, 'Opsi E') },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Lingkaran biru geser +1 petak CW di tepi: Kiri Atas -> Tengah Atas -> Kanan Atas -> Tengah Kanan -> Kanan Bawah. | Langkah 2: Persegi hitam geser +2 petak CCW: Kanan Bawah -> Kanan Atas -> Kiri Atas -> Kiri Bawah -> Kanan Bawah! | Langkah 3: Isi persegi berganti Penuh -> Kosong -> Penuh -> Kosong -> Penuh. Jadi keduanya bertemu di Kanan Bawah (C).',
    explanation:
      'Inti Jawaban: Pilihan C benar karena kedua elemen tepat bertemu di sudut kanan bawah dengan persegi hitam kembali terisi penuh.\n\nKonsep Kunci: Lintasan 8 petak tepi grid 3x3 dengan dua kecepatan berbeda (+1 CW vs +2 CCW) dan paritas isi ganjil-genap.\n\nLangkah Analisis:\n1. Lingkaran biru maju +1 petak tepi CW: kiri atas -> tengah atas -> kanan atas -> tengah kanan -> langkah ke-5 tiba di kanan bawah.\n2. Persegi hitam maju +2 petak tepi CCW (selalu mendarat di sudut): kanan bawah -> kanan atas -> kiri atas -> kiri bawah -> langkah ke-5 kembali di kanan bawah.\n3. Isi persegi berganti penuh-kosong tiap langkah (langkah 1, 3, 5 = penuh), sehingga keduanya bertumpuk di kanan bawah dengan persegi hitam penuh.\n\nAnalisis Opsi & Jebakan:\n- Opsi D: Posisi pertemuan sudah benar, tetapi lupa aturan paritas langkah ganjil harus penuh.\n- Opsi A & B: Mengira dua elemen tidak boleh menempati petak yang sama.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-23',
    category: 'TIU',
    subtopic: 'Figural · Serial Figural 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Serial Rotasi Akseleratif (+45°, +90°, +135°, +180°)',
    mnemonic: 'Beda Sudut Naik Deret Aritmetika: +45, +90, +135, +180',
    type: 'mcq',
    svgFigure: TIU2026_SERIAL_3_SVG,
    prompt:
      'Perhatikan posisi jarum bertitik merah pada keempat lingkaran di atas. Jika pola pertambahan sudut rotasinya berlanjut secara teratur, ke arah manakah jarum menunjuk pada gambar kelima (?)?',
    options: [
      { label: 'A', text: 'Menunjuk ke arah atas (pukul 12.00).', svgFigure: optDialNeedle(0, 'Opsi A') },
      { label: 'B', text: 'Menunjuk ke arah kanan atas (pukul 01.30).', svgFigure: optDialNeedle(45, 'Opsi B') },
      { label: 'C', text: 'Menunjuk ke arah bawah (pukul 06.00).', svgFigure: optDialNeedle(180, 'Opsi C') },
      { label: 'D', text: 'Menunjuk ke arah kanan (pukul 03.00).', svgFigure: optDialNeedle(90, 'Opsi D') },
      { label: 'E', text: 'Menunjuk ke arah kiri atas (pukul 10.30).', svgFigure: optDialNeedle(315, 'Opsi E') },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Catat sudut tiap kotak: 0°, 45°, 135°, 270°. | Langkah 2: Hitung selisih putaran CW: +45°, +90°, +135° -> langkah berikutnya wajib +180°. | Langkah 3: 270° (kiri) + 180° = 450° = 90° (arah kanan / pukul 03.00) (D).',
    explanation:
      'Inti Jawaban: Pilihan D tepat karena rotasi akseleratif +180° dari posisi 270° menempatkan jarum tepat di arah kanan (90° / pukul 03.00).\n\nKonsep Kunci: Serial rotasi akseleratif mengikuti deret aritmetika sudut: +45°, +90°, +135°, +180° CW.\n\nLangkah Analisis:\n1. Catat sudut absolut tiap gambar: kotak 1 = 0°, kotak 2 = 45°, kotak 3 = 135°, kotak 4 = 270°.\n2. Hitung selisih putaran CW antarlangkah: +45°, +90°, +135° (naik tetap +45° tiap langkah).\n3. Langkah ke-5 harus ditambah +180° CW: 270° + 180° = 450°, yang kongruen dengan 90° (arah kanan / pukul 03.00).\n\nAnalisis Opsi & Jebakan:\n- Opsi A (0°): Terjebak menambah +90° konstan.\n- Opsi B (45°): Terjebak mengulang selisih +135° tanpa menaikkannya menjadi +180°.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-24',
    category: 'TIU',
    subtopic: 'Figural · Serial Figural 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Serial Kuadran Sektor + Deret Penambahan Titik',
    mnemonic: 'Sektor Putar +90° CW (Periode 4) | Titik +1 Tiap Kotak',
    type: 'mcq',
    svgFigure: TIU2026_SERIAL_4_SVG,
    prompt:
      'Cermati rotasi sektor biru di dalam lingkaran dan pertambahan titik hitam pada baris bawah di empat gambar di atas. Gambar kelima (?) yang paling tepat adalah...',
    options: [
      { label: 'A', text: 'Sektor biru di kiri atas dengan 5 titik hitam.', svgFigure: optSectorDots('TL', 5, 'Opsi A') },
      { label: 'B', text: 'Sektor biru di kanan atas dengan 5 titik hitam.', svgFigure: optSectorDots('TR', 5, 'Opsi B') },
      { label: 'C', text: 'Sektor biru di kiri atas dengan 4 titik hitam.', svgFigure: optSectorDots('TL', 4, 'Opsi C') },
      { label: 'D', text: 'Sektor biru di kanan bawah dengan 5 titik hitam.', svgFigure: optSectorDots('BR', 5, 'Opsi D') },
      { label: 'E', text: 'Sektor biru di kiri bawah dengan 6 titik hitam.', svgFigure: optSectorDots('BL', 6, 'Opsi E') },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Sektor biru berputar 90° CW: Kiri Atas -> Kanan Atas -> Kanan Bawah -> Kiri Bawah -> kembali Kiri Atas. | Langkah 2: Jumlah titik bertambah +1 setiap langkah: 1 -> 2 -> 3 -> 4 -> 5 titik. | Langkah 3: Pilih sektor kiri atas + 5 titik (A).',
    explanation:
      'Inti Jawaban: Pilihan A tepat karena sektor biru kembali ke kuadran kiri atas pada langkah ke-5 disertai 5 titik hitam.\n\nKonsep Kunci: Siklus rotasi sektor 90° CW (periode 4) berjalan paralel dengan deret penambahan +1 titik hitam.\n\nLangkah Analisis:\n1. Sektor biru berpindah satu kuadran CW tiap kotak: kiri atas (1) -> kanan atas (2) -> kanan bawah (3) -> kiri bawah (4) -> kembali ke kiri atas (5).\n2. Jumlah titik hitam di bawah meningkat +1 per langkah: 1, 2, 3, 4 -> kotak ke-5 memiliki tepat 5 titik.\n3. Gabungan keduanya menghasilkan sektor kiri atas dengan 5 titik hitam.\n\nAnalisis Opsi & Jebakan:\n- Opsi C: Posisi sektor benar tetapi jumlah titik berhenti di 4.\n- Opsi B & D: Melenceng satu atau dua kuadran dari siklus periode 4.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-25',
    category: 'TIU',
    subtopic: 'Figural · Serial Figural 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Serial Gerak Pendulum + Flip Orientasi & Warna Bergantian',
    mnemonic: 'Batang Bolak-Balik (Kiri-Tengah-Kanan-Tengah-Kiri) | Segitiga Ganjil=Atas Merah',
    type: 'mcq',
    svgFigure: TIU2026_SERIAL_5_SVG,
    prompt:
      'Perhatikan pergerakan batang vertikal biru dan perubahan segitiga pada keempat kotak di atas. Pola yang tepat untuk mengisi kotak kelima (?) adalah...',
    options: [
      { label: 'A', text: 'Batang biru di kanan dengan segitiga merah solid hadap atas di kiri.', svgFigure: optPendulumBar('R', 'L', true, true, 'Opsi A') },
      { label: 'B', text: 'Batang biru di kiri dengan segitiga merah solid hadap atas di kanan.', svgFigure: optPendulumBar('L', 'R', true, true, 'Opsi B') },
      { label: 'C', text: 'Batang biru di kiri dengan segitiga putih bergaris merah hadap bawah di kanan.', svgFigure: optPendulumBar('L', 'R', false, false, 'Opsi C') },
      { label: 'D', text: 'Batang biru di tengah dengan segitiga merah solid hadap atas di kanan.', svgFigure: optPendulumBar('C', 'R', true, true, 'Opsi D') },
      { label: 'E', text: 'Batang biru di kiri dengan segitiga merah solid hadap bawah di kanan.', svgFigure: optPendulumBar('L', 'R', false, true, 'Opsi E') },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Batang biru bergerak pendulum: Kiri -> Tengah -> Kanan -> Tengah -> Kiri. | Langkah 2: Segitiga pada langkah ganjil (1, 3, 5) selalu merah solid menghadap atas di sisi yang lapang (berseberangan dengan batang). | Langkah 3: Batang di kiri + segitiga merah solid hadap atas di kanan (B).',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena batang biru kembali ke sisi kiri dan segitiga kembali merah solid menghadap atas di ruang kanan.\n\nKonsep Kunci: Gerak memantul (pendulum periode 4: Kiri-Tengah-Kanan-Tengah-Kiri) + paritas ganjil-genap warna & orientasi segitiga.\n\nLangkah Analisis:\n1. Lacak batang biru: kiri (1) -> tengah (2) -> kanan (3) -> tengah (4) -> kembali ke sisi kiri (5).\n2. Lacak segitiga: pada langkah ganjil (1, 3, 5) selalu merah solid menghadap atas; pada langkah genap (2, 4) putih bergaris merah menghadap bawah.\n3. Karena batang berada di kiri pada kotak ke-5, segitiga merah solid hadap atas menempati sisi kosong berseberangan (kanan).\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Salah mengira batang terus bergerak ke kanan tanpa memantul.\n- Opsi C & E: Salah menerapkan orientasi hadap bawah atau warna putih milik langkah genap.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },

  // ==========================================================================
  // 6. FIGURAL: PENALARAN MATRIKS 3x3 - MODEL BARU 2026 (5 SOAL: tiu2026-26 .. 30)
  // ==========================================================================
  {
    id: 'tiu2026-26',
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Matriks 3x3 Multi-Perspektif: Latin Square 3 Atribut',
    mnemonic: 'Cek 3 Lapis Terpisah: Bentuk + Isi + Posisi Titik Harus Lengkap 3 Jenis',
    type: 'mcq',
    svgFigure: TIU2026_MATRIX_1_SVG,
    prompt:
      'Perhatikan matriks figural 3x3 di atas dari perspektif baris, kolom, dan diagonal utama. Bangun manakah yang paling tepat mengisi sel kanan bawah (?)?',
    options: [
      { label: 'A', text: 'Lingkaran berarsir garis biru dengan titik merah di atas.', svgFigure: optLatinSquareCell('circle', 'hatch', 'top', 'm26-oa', 'Opsi A') },
      { label: 'B', text: 'Lingkaran putih kosong dengan titik merah di bagian atas.', svgFigure: optLatinSquareCell('circle', 'empty', 'top', 'm26-ob', 'Opsi B') },
      { label: 'C', text: 'Lingkaran putih kosong dengan titik merah di tengah.', svgFigure: optLatinSquareCell('circle', 'empty', 'center', 'm26-oc', 'Opsi C') },
      { label: 'D', text: 'Segitiga putih kosong dengan titik merah di bagian atas.', svgFigure: optLatinSquareCell('triangle', 'empty', 'top', 'm26-od', 'Opsi D') },
      { label: 'E', text: 'Persegi putih kosong dengan titik merah di bagian bawah.', svgFigure: optLatinSquareCell('square', 'empty', 'bottom', 'm26-oe', 'Opsi E') },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Bentuk di Baris 3 sudah ada Segitiga & Persegi -> wajib Lingkaran. | Langkah 2: Gaya isi di Baris 3 & Kolom 3 sudah ada Arsir & Biru Penuh -> wajib Kosong (sekaligus konsisten diagonal utama semuanya Kosong). | Langkah 3: Posisi titik di Baris 3 & Kolom 3 sudah ada Tengah & Bawah -> wajib Atas (B).',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena melengkapi ketiga atribut Latin Square yang belum muncul di Baris 3 maupun Kolom 3.\n\nKonsep Kunci: Latin Square 3 atribut memeriksa Bentuk, Gaya Isi, dan Posisi Titik secara terpisah per baris dan kolom.\n\nLangkah Analisis:\n1. Bentuk {Persegi, Lingkaran, Segitiga}: Baris 3 sudah memiliki Segitiga dan Persegi -> sel (3,3) wajib Lingkaran.\n2. Gaya Isi {Kosong, Arsir, Biru Penuh}: Baris 3 & Kolom 3 sudah memiliki Arsir dan Biru Penuh -> sel (3,3) wajib Kosong (sekaligus konsisten dengan diagonal utama).\n3. Posisi Titik {Atas, Tengah, Bawah}: Baris 3 & Kolom 3 sudah memiliki Tengah dan Bawah -> sel (3,3) wajib Titik di Atas.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Bentuk & titik tepat, tetapi gaya isi arsir menduplikasi sel (3,1).\n- Opsi C: Titik di tengah menduplikasi sel (3,1).\n- Opsi D & E: Salah bentuk bangun.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-27',
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Matriks 3x3 Multi-Perspektif: Superimpose / XOR Garis',
    mnemonic: 'Garis Sama -> HILANG | Garis Beda -> TETAP (Berlaku Baris & Kolom)',
    type: 'mcq',
    svgFigure: TIU2026_MATRIX_2_SVG,
    prompt:
      'Amati pola penggabungan segmen garis hitam (sisi bingkai) dan diagonal biru pada matriks 3x3 di atas dari arah baris maupun kolom. Gambar yang tepat untuk sel kanan bawah (?) adalah...',
    options: [
      { label: 'A', text: 'Garis sisi atas dan kanan disertai dua diagonal biru.', svgFigure: optXorSegments(['T', 'R', 'D1', 'D2'], 'Opsi A') },
      { label: 'B', text: 'Garis sisi kiri dan bawah tanpa diagonal.', svgFigure: optXorSegments(['L', 'B'], 'Opsi B') },
      { label: 'C', text: 'Garis atas, bawah, dan kanan dengan satu diagonal biru.', svgFigure: optXorSegments(['T', 'B', 'R', 'D1'], 'Opsi C') },
      { label: 'D', text: 'Garis sisi atas dan kanan saja tanpa diagonal biru.', svgFigure: optXorSegments(['T', 'R'], 'Opsi D') },
      { label: 'E', text: 'Hanya dua garis diagonal biru saling silang.', svgFigure: optXorSegments(['D1', 'D2'], 'Opsi E') },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Uji Baris 1: Kiri+Tengah = Kanan dengan aturan XOR (garis atas ada di keduanya -> hilang; kiri, kanan, dan dua diagonal hanya ada di salah satu -> muncul). | Langkah 2: Terapkan ke Baris 3: garis bawah dan kedua diagonal biru ada di sel (3,1) dan (3,2) -> SEMUA HILANG! | Langkah 3: Tersisa garis Atas dari (3,1) dan garis Kanan dari (3,2) -> verifikasi Kolom 3 juga memberi hasil sama persis (D).',
    explanation:
      'Inti Jawaban: Pilihan D tepat karena operasi XOR mempertahankan hanya segmen garis Atas dan Kanan tanpa diagonal biru.\n\nKonsep Kunci: Superimpose XOR (Kolom 1 XOR Kolom 2 = Kolom 3 dan Baris 1 XOR Baris 2 = Baris 3): garis sama hilang, garis unik tetap.\n\nLangkah Analisis:\n1. Pada Baris 3, sel (3,1) memuat {Atas, Bawah, D1, D2} dan sel (3,2) memuat {Bawah, Kanan, D1, D2}.\n2. Elemen yang muncul di kedua sel ({Bawah, D1, D2}) saling meniadakan, menyisakan hanya {Atas, Kanan}.\n3. Verifikasi silang via Kolom 3: {Kiri, Kanan, D1, D2} XOR {Atas, Kiri, D1, D2} juga menghasilkan persis {Atas, Kanan}.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Terjebak aturan OR biasa (menggabungkan tanpa menghapus diagonal yang bertumpuk).\n- Opsi E: Mengambil irisan (AND) alih-alih XOR.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-28',
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Matriks 3x3 Multi-Perspektif: Aritmetika Elemen + Rotasi Panah',
    mnemonic: 'Jumlah Titik: Sel 1 + Sel 2 = Sel 3 | Panah +90° CW Kanan & Bawah',
    type: 'mcq',
    svgFigure: TIU2026_MATRIX_3_SVG,
    prompt:
      'Cermati dua pola yang bekerja bersamaan (arah panah merah dan jumlah titik biru) pada matriks 3x3 di atas. Sel kanan bawah (?) seharusnya berisi...',
    options: [
      { label: 'A', text: 'Panah merah menghadap atas dengan 6 titik biru.', svgFigure: optArrowDots(0, 6, 'Opsi A') },
      { label: 'B', text: 'Panah merah menghadap kanan dengan 6 titik biru.', svgFigure: optArrowDots(90, 6, 'Opsi B') },
      { label: 'C', text: 'Panah merah menghadap atas dengan 5 titik biru.', svgFigure: optArrowDots(0, 5, 'Opsi C') },
      { label: 'D', text: 'Panah merah menghadap bawah dengan 6 titik biru.', svgFigure: optArrowDots(180, 6, 'Opsi D') },
      { label: 'E', text: 'Panah merah menghadap atas dengan 3 titik biru.', svgFigure: optArrowDots(0, 3, 'Opsi E') },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Hitung titik per baris maupun kolom: Baris 1 (1+2=3), Baris 2 (2+1=3), Baris 3 (3+3=6). Kolom 3 juga 3+3=6! | Langkah 2: Lacak panah di Baris 3: Bawah (180°) -> Kiri (270°) -> +90° CW = Atas (0°). Kolom 3 juga Bawah -> Kiri -> Atas. | Langkah 3: Panah atas + 6 titik biru (A).',
    explanation:
      'Inti Jawaban: Pilihan A tepat karena memadukan penjumlahan titik 3 + 3 = 6 dan rotasi panah +90° CW menjadi menghadap atas.\n\nKonsep Kunci: Aritmetika elemen baris-kolom (Sel 1 + Sel 2 = Sel 3) dikombinasikan dengan rotasi konstan +90° CW ke kanan dan ke bawah.\n\nLangkah Analisis:\n1. Jumlah titik biru di sel ketiga sama dengan jumlah dua sel sebelumnya: Baris 1 (1+2=3), Baris 2 (2+1=3), maka Baris 3 adalah 3 + 3 = 6 (konsisten pula pada Kolom 3: 3 + 3 = 6).\n2. Panah merah berputar +90° CW setiap pindah 1 sel ke kanan maupun ke bawah.\n3. Dari panah kiri (270°) di sel (3,2) maupun (2,3), rotasi +90° CW menghasilkan arah atas (0°).\n\nAnalisis Opsi & Jebakan:\n- Opsi B & D: Jumlah titik benar (6), tetapi arah panah salah sudut rotasi.\n- Opsi C & E: Salah menghitung penjumlahan titik (mengira konstan 3 atau 5).',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-29',
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Matriks 3x3 Multi-Perspektif: Rotasi Horizontal + Gaya Baris + Paritas Kolom',
    mnemonic: 'Ke Kanan: Putar 90° CCW & Titik Hitam-Putih-Hitam | Baris 3: Merah Ganda',
    type: 'mcq',
    svgFigure: TIU2026_MATRIX_4_SVG,
    prompt:
      'Amati perubahan arah siku huruf L, warna/bingkai setiap baris, serta warna titik jangkar pada matriks 3x3 di atas. Gambar yang tepat melengkapi sel kanan bawah (?) adalah...',
    options: [
      { label: 'A', text: 'Siku L merah sudut kiri atas, titik hitam penuh, bingkai ganda.', svgFigure: optLBracketCell(-90, '#A62626', 'double', true, 'Opsi A') },
      { label: 'B', text: 'Siku L merah sudut kanan atas, titik putih kosong, bingkai ganda.', svgFigure: optLBracketCell(0, '#A62626', 'double', false, 'Opsi B') },
      { label: 'C', text: 'Siku L merah sudut kanan atas, titik hitam penuh, bingkai ganda.', svgFigure: optLBracketCell(0, '#A62626', 'double', true, 'Opsi C') },
      { label: 'D', text: 'Siku L biru sudut kanan atas, titik hitam penuh, bingkai tunggal.', svgFigure: optLBracketCell(0, '#0074D9', 'single', true, 'Opsi D') },
      { label: 'E', text: 'Siku L merah sudut kanan bawah, titik hitam penuh, bingkai ganda.', svgFigure: optLBracketCell(90, '#A62626', 'double', true, 'Opsi E') },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Baris 3 mengunci warna merah + bingkai ganda. | Langkah 2: Setiap pindah ke kanan, siku L berputar 90° CCW: Baris 3 bergerak Bawah-Kiri (180°) -> Kanan-Bawah (90°) -> Kanan-Atas (0°). | Langkah 3: Titik jangkar berganti per kolom: Kolom 1 Hitam, Kolom 2 Putih, Kolom 3 Hitam penuh (C).',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena menggabungkan bingkai ganda merah (Baris 3), rotasi 90° CCW ke sudut kanan atas, dan titik hitam penuh (Kolom 3).\n\nKonsep Kunci: Tiga aturan lintas dimensi: Baris mengunci warna/bingkai, pergeseran ke kanan memutar 90° CCW, dan Kolom mengunci isi titik.\n\nLangkah Analisis:\n1. Identitas Baris 3 menetapkan warna merah dengan bingkai ganda.\n2. Setiap pindah satu kolom ke kanan, siku L berputar 90° CCW: di Baris 3 bergerak dari kiri-bawah (180°) -> kanan-bawah (90°) -> kanan-atas (0°).\n3. Identitas Kolom mengunci isi titik jangkar: Kolom 1 hitam penuh, Kolom 2 putih kosong, Kolom 3 kembali hitam penuh.\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Mengulang titik putih kosong milik Kolom 2.\n- Opsi A & E: Salah arah rotasi siku L (memakai CW atau memutar ganda).\n- Opsi D: Memakai warna biru dan bingkai tunggal milik Baris 2.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
  {
    id: 'tiu2026-30',
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: 'Kisi-Kisi 2026 (KepmenPANRB 674/2026)',
    patternName: 'Matriks 3x3 Multi-Perspektif: Sumbu Gerak Berlawanan (Kuadran 2x2)',
    mnemonic: 'Baris: Biru & Merah Sama-Sama +1 CW | Kolom: Biru +1 CW, Merah +1 CCW',
    type: 'mcq',
    svgFigure: TIU2026_MATRIX_5_SVG,
    prompt:
      'Perhatikan pergerakan lingkaran biru dan segitiga merah pada kuadran 2x2 di setiap sel matriks 3x3 di atas, baik dari arah baris maupun kolom. Posisi kedua elemen pada sel kanan bawah (?) adalah...',
    options: [
      { label: 'A', text: 'Lingkaran biru di kiri atas dan segitiga merah di kanan atas.', svgFigure: optMatrix5Quad('TL', 'TR', 'Opsi A') },
      { label: 'B', text: 'Lingkaran biru di kanan atas dan segitiga merah di kiri bawah.', svgFigure: optMatrix5Quad('TR', 'BL', 'Opsi B') },
      { label: 'C', text: 'Lingkaran biru di kanan bawah dan segitiga merah di kiri bawah.', svgFigure: optMatrix5Quad('BR', 'BL', 'Opsi C') },
      { label: 'D', text: 'Lingkaran biru di kiri atas dan segitiga merah di kanan bawah.', svgFigure: optMatrix5Quad('TL', 'BR', 'Opsi D') },
      { label: 'E', text: 'Lingkaran biru di kiri atas dan segitiga merah di kiri bawah.', svgFigure: optMatrix5Quad('TL', 'BL', 'Opsi E') },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Cek Baris 3 (ke kanan = keduanya +1 CW): sel (3,2) punya Biru di Kiri Bawah & Merah di Kanan Bawah -> maju +1 CW menjadi Biru di Kiri Atas & Merah di Kiri Bawah! | Langkah 2: Verifikasi lewat Kolom 3 (ke bawah: Biru +1 CW, Merah +1 CCW): sel (2,3) punya Biru di Kiri Bawah (+1 CW -> Kiri Atas) dan Merah di Kiri Atas (+1 CCW -> Kiri Bawah). | Langkah 3: Kedua perspektif sepakat persis (E).',
    explanation:
      'Inti Jawaban: Pilihan E tepat karena perspektif baris maupun perspektif kolom sama-sama menempatkan lingkaran biru di kiri atas dan segitiga merah di kiri bawah.\n\nKonsep Kunci: Matriks multi-perspektif 2026 membedakan arah gerak sumbu baris vs kolom secara konsisten di seluruh sel.\n\nLangkah Analisis:\n1. Perspektif Baris (kiri -> kanan): lingkaran biru dan segitiga merah sama-sama bergeser +1 kuadran CW. Dari sel (3,2) [Biru=Kiri Bawah, Merah=Kanan Bawah], langkah +1 CW memindahkan Biru ke Kiri Atas dan Merah ke Kiri Bawah.\n2. Perspektif Kolom (atas -> bawah): lingkaran biru bergeser +1 CW sedangkan segitiga merah bergeser +1 CCW. Dari sel (2,3) [Biru=Kiri Bawah, Merah=Kiri Atas], Biru +1 CW = Kiri Atas dan Merah +1 CCW = Kiri Bawah.\n3. Kedua arah menghasilkan posisi identik: Biru di Kiri Atas dan Merah di Kiri Bawah.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & D: Menggerakkan segitiga merah berlawanan dari aturan baris (+1 CCW alih-alih +1 CW).\n- Opsi B & C: Posisi lingkaran biru meleset dari rotasi +1 CW.',
    sourceFormat: 'STARTER',
    sourceName: TIU_2026_SOURCE_NAME,
  },
];
