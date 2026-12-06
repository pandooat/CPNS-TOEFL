import type { UniversalQuestion } from '../types/question';
import {
  optLegacyGrid2x2Dots,
  optLegacyGrid3x3DotSquare,
  optLegacyMirrorScale,
  optLegacyOddR,
} from './figuralSvgBuilders';

const S3_FIGURAL_SERIAL_SVG = `<svg viewBox="0 0 372 104" width="372" height="104" role="img" aria-label="Serial pergeseran dua elemen pada grid 3x3 sepanjang 3 langkah dan kotak tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <!-- Kotak 1: Lingkaran Merah di Kiri-Atas (TL), Persegi Hitam di Tengah-Bawah (BM) -->
  <g transform="translate(8,10)">
    <rect width="78" height="78" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    <line x1="26" y1="0" x2="26" y2="78" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="52" y1="0" x2="52" y2="78" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="0" y1="26" x2="78" y2="26" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="0" y1="52" x2="78" y2="52" stroke="#B4AA99" stroke-width="1.2"/>
    <circle cx="13" cy="13" r="7.5" fill="#A62626"/>
    <rect x="32.5" y="58.5" width="13" height="13" fill="#171A1F"/>
    <text x="39" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#171A1F">1</text>
  </g>
  <!-- Kotak 2: Lingkaran Merah di Kanan-Atas (TR, +2 CW), Persegi Hitam di Kanan-Bawah (BR, +1 CCW) -->
  <g transform="translate(100,10)">
    <rect width="78" height="78" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    <line x1="26" y1="0" x2="26" y2="78" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="52" y1="0" x2="52" y2="78" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="0" y1="26" x2="78" y2="26" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="0" y1="52" x2="78" y2="52" stroke="#B4AA99" stroke-width="1.2"/>
    <circle cx="65" cy="13" r="7.5" fill="#A62626"/>
    <rect x="58.5" y="58.5" width="13" height="13" fill="#171A1F"/>
    <text x="39" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#171A1F">2</text>
  </g>
  <!-- Kotak 3: Lingkaran Merah di Kanan-Bawah (BR, +2 CW), Persegi Hitam di Kanan-Tengah (MR, +1 CCW) -->
  <g transform="translate(192,10)">
    <rect width="78" height="78" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    <line x1="26" y1="0" x2="26" y2="78" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="52" y1="0" x2="52" y2="78" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="0" y1="26" x2="78" y2="26" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="0" y1="52" x2="78" y2="52" stroke="#B4AA99" stroke-width="1.2"/>
    <circle cx="65" cy="65" r="7.5" fill="#A62626"/>
    <rect x="58.5" y="32.5" width="13" height="13" fill="#171A1F"/>
    <text x="39" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#171A1F">3</text>
  </g>
  <!-- Kotak 4: Tanda Tanya -->
  <g transform="translate(284,10)">
    <rect width="78" height="78" rx="4" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="39" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="26" font-weight="700" fill="#A62626">?</text>
    <text x="39" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#A62626">4</text>
  </g>
</svg>`;

const S3_FIGURAL_ANALOGY_SVG = `<svg viewBox="0 0 424 100" width="424" height="100" role="img" aria-label="Analogi pencerminan horizontal dan pertukaran ukuran bentuk A ke B setara C ke tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <!-- A: Segitiga siku-siku hitam BESAR di kiri menghadap kanan + lingkaran merah KECIL di kanan atas -->
  <g transform="translate(6,10)">
    <rect width="78" height="78" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <polygon points="14,16 14,66 52,66" fill="#171A1F"/>
    <circle cx="61" cy="21" r="7" fill="#A62626"/>
  </g>
  <text x="97" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <!-- B: Dicerminkan horizontal + tukar skala (lingkaran merah BESAR di kiri atas + segitiga hitam KECIL di kanan menghadap kiri) -->
  <g transform="translate(110,10)">
    <rect width="78" height="78" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <circle cx="25" cy="27" r="15" fill="#A62626"/>
    <polygon points="66,42 66,66 44,66" fill="#171A1F"/>
  </g>
  <text x="208" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>

  <!-- C: Anak panah hitam BESAR menghadap kanan di kiri atas + persegi merah KECIL di kanan bawah -->
  <g transform="translate(228,10)">
    <rect width="78" height="78" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <polygon points="12,24 38,24 38,14 58,31 38,48 38,38 12,38" fill="#171A1F"/>
    <rect x="54" y="54" width="13" height="13" fill="#A62626"/>
  </g>
  <text x="319" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <!-- ? : Persegi merah BESAR di kiri bawah + anak panah hitam KECIL menghadap kiri di kanan atas -->
  <g transform="translate(332,10)">
    <rect width="78" height="78" rx="4" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="39" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="26" font-weight="700" fill="#A62626">?</text>
  </g>
</svg>`;

const S3_FIGURAL_ODD_ONE_SVG = `<svg viewBox="0 0 430 108" width="430" height="108" role="img" aria-label="Lima gambar huruf R asimetris bertitik merah untuk mencari satu gambar hasil pencerminan" xmlns="http://www.w3.org/2000/svg">
  <!-- A: 0 deg (Huruf R normal menghadap kanan, titik merah di ujung kaki diagonal kanan bawah) -->
  <g transform="translate(8,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <path d="M22,58 V16 H39 C51,16 51,37 39,37 H22 M36,37 L51,57" fill="none" stroke="#171A1F" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="53" cy="57" r="5" fill="#A62626"/>
    <text x="37" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171A1F">A</text>
  </g>
  <!-- B: MIRROR FLIP horizontal (Odd One Out! Huruf R terbalik ke kiri) -->
  <g transform="translate(92,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="translate(74,0) scale(-1,1)">
      <path d="M22,58 V16 H39 C51,16 51,37 39,37 H22 M36,37 L51,57" fill="none" stroke="#171A1F" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="53" cy="57" r="5" fill="#A62626"/>
    </g>
    <text x="37" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171A1F">B</text>
  </g>
  <!-- C: 90 deg CW -->
  <g transform="translate(176,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(90 37 37)">
      <path d="M22,58 V16 H39 C51,16 51,37 39,37 H22 M36,37 L51,57" fill="none" stroke="#171A1F" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="53" cy="57" r="5" fill="#A62626"/>
    </g>
    <text x="37" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171A1F">C</text>
  </g>
  <!-- D: 180 deg CW -->
  <g transform="translate(260,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(180 37 37)">
      <path d="M22,58 V16 H39 C51,16 51,37 39,37 H22 M36,37 L51,57" fill="none" stroke="#171A1F" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="53" cy="57" r="5" fill="#A62626"/>
    </g>
    <text x="37" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171A1F">D</text>
  </g>
  <!-- E: 270 deg CW -->
  <g transform="translate(344,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(270 37 37)">
      <path d="M22,58 V16 H39 C51,16 51,37 39,37 H22 M36,37 L51,57" fill="none" stroke="#171A1F" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="53" cy="57" r="5" fill="#A62626"/>
    </g>
    <text x="37" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171A1F">E</text>
  </g>
</svg>`;

const S3_FIGURAL_MATRIX_SVG = `<svg viewBox="0 0 246 246" width="246" height="246" role="img" aria-label="Matriks figural 3x3 pola pengurangan elemen lingkaran merah pada kisi 2x2 per baris" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="234" height="234" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="84" y1="6" x2="84" y2="240" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="162" y1="6" x2="162" y2="240" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="84" x2="240" y2="84" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="162" x2="240" y2="162" stroke="#B4AA99" stroke-width="1.5"/>

  <!-- Baris 1 Col 1: TL, TR, BL -->
  <g transform="translate(17,17)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="14" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="42" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="14" cy="42" r="7.5" fill="#A62626"/>
  </g>
  <!-- Baris 1 Col 2: TR -->
  <g transform="translate(95,17)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="42" cy="14" r="7.5" fill="#A62626"/>
  </g>
  <!-- Baris 1 Col 3: TL, BL (Col 1 - Col 2) -->
  <g transform="translate(173,17)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="14" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="14" cy="42" r="7.5" fill="#A62626"/>
  </g>

  <!-- Baris 2 Col 1: TL, TR, BL, BR -->
  <g transform="translate(17,95)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="14" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="42" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="14" cy="42" r="7.5" fill="#A62626"/>
    <circle cx="42" cy="42" r="7.5" fill="#A62626"/>
  </g>
  <!-- Baris 2 Col 2: TL, BR -->
  <g transform="translate(95,95)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="14" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="42" cy="42" r="7.5" fill="#A62626"/>
  </g>
  <!-- Baris 2 Col 3: TR, BL (Col 1 - Col 2) -->
  <g transform="translate(173,95)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="42" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="14" cy="42" r="7.5" fill="#A62626"/>
  </g>

  <!-- Baris 3 Col 1: TR, BL, BR -->
  <g transform="translate(17,173)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="42" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="14" cy="42" r="7.5" fill="#A62626"/>
    <circle cx="42" cy="42" r="7.5" fill="#A62626"/>
  </g>
  <!-- Baris 3 Col 2: TR, BL -->
  <g transform="translate(95,173)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.2"/>
    <line x1="28" y1="0" x2="28" y2="56" stroke="#B4AA99" stroke-width="1"/>
    <line x1="0" y1="28" x2="56" y2="28" stroke="#B4AA99" stroke-width="1"/>
    <circle cx="42" cy="14" r="7.5" fill="#A62626"/>
    <circle cx="14" cy="42" r="7.5" fill="#A62626"/>
  </g>
  <!-- Baris 3 Col 3: ? (BR) -->
  <g transform="translate(173,173)">
    <rect width="56" height="56" rx="3" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="28" y="36" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </g>
</svg>`;

export const SKD_SESSION_3_QUESTIONS: UniversalQuestion[] = [
  // ======================== TWK SESI 3 (30 SOAL: s3-twk-1 .. s3-twk-30) ========================
  {
    id: 's3-twk-1',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Wawasan Nusantara (Deklarasi Djuanda 1957)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Geopolitik Negara Kepulauan (Deklarasi Djuanda & UNCLOS)',
    mnemonic: 'DJUANDA-57 = 13 Des 1957, 3 mil jadi 12 mil, Laut Penghubung (diakui UNCLOS 1982)',
    type: 'mcq',
    prompt:
      'Sebelum 13 Desember 1957, perairan di antara pulau-pulau Indonesia berstatus laut bebas berdasarkan Ordonansi Hindia Belanda 1939 yang hanya menetapkan batas laut 3 mil dari garis pantai tiap pulau. Melalui Deklarasi Djuanda, Indonesia memperjuangkan konsep negara kepulauan yang makna geopolitik utamanya adalah:',
    options: [
      { label: 'A', text: 'Menutup seluruh jalur pelayaran internasional yang melintasi perairan Nusantara' },
      { label: 'B', text: 'Menegaskan bahwa laut di antara pulau-pulau merupakan penghubung yang menyatukan wilayah darat sebagai satu kesatuan utuh dengan batas laut teritorial 12 mil dari garis pangkal pulau terluar' },
      { label: 'C', text: 'Memisahkan pengelolaan sumber daya perikanan setiap provinsi berdasarkan batas 3 mil pantai' },
      { label: 'D', text: 'Mengalihkan kedaulatan perairan pedalaman kepada organisasi maritim kawasan ASEAN' },
      { label: 'E', text: 'Menghapus kewajiban negara pantai dalam menjamin hak lintas damai kapal asing' },
    ],
    correctLabel: 'B',
    fastTrick: 'Deklarasi Djuanda 1957 = laut bukan pemisah melainkan penghubung, batas teritorial 12 mil dari garis pangkal terluar.',
    explanation:
      'Deklarasi Djuanda 13 Desember 1957 melahirkan prinsip Archipelagic State (Negara Kepulauan) yang memandang laut sebagai pemersatu daratan dan menetapkan lebar laut teritorial 12 mil dari garis pangkal lurus pulau terluar, lalu diakui dunia melalui UNCLOS 1982.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-2',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Wawasan Nusantara (Satu Kesatuan Ekonomi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Perwujudan Wawasan Nusantara (POLEKSOSBUDHANKAM)',
    mnemonic: 'WAWASAN-4 = Politik (1 hukum), Ekonomi (merata & serasi), Sosbud (1 budaya Bhinneka), Hankam (ancaman 1 daerah = ancaman semua)',
    type: 'mcq',
    prompt:
      'Pemerintah mengoperasikan program Tol Laut dan kebijakan BBM Satu Harga agar disparitas harga bahan pokok antara kawasan Indonesia timur dan Pulau Jawa semakin menyempit serta pertumbuhan daerah terpencil terdorong merata. Kebijakan tersebut merupakan perwujudan Wawasan Nusantara khususnya sebagai:',
    options: [
      { label: 'A', text: 'Satu kesatuan politik dan sistem kepartaian nasional' },
      { label: 'B', text: 'Satu kesatuan pertahanan dan keamanan semesta' },
      { label: 'C', text: 'Satu kesatuan sosial budaya berbasis asimilasi tunggal' },
      { label: 'D', text: 'Satu kesatuan ekonomi yang serasi dan seimbang di seluruh wilayah Nusantara' },
      { label: 'E', text: 'Satu kesatuan wilayah administratif tanpa otonomi daerah' },
    ],
    correctLabel: 'D',
    fastTrick: 'Tol Laut + BBM Satu Harga + tekan disparitas harga antarwilayah = Satu Kesatuan Ekonomi.',
    explanation:
      'Dalam konsepsi Wawasan Nusantara sebagai satu kesatuan ekonomi, kekayaan wilayah Nusantara adalah modal bersama dan tingkat perkembangan ekonomi harus serasi serta seimbang di seluruh daerah tanpa meninggalkan ciri khas lokal.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-3',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Geopolitik & Hukum Laut (ZEE vs Laut Teritorial)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Batas Laut UNCLOS 1982 (12 - 24 - 200 Mil)',
    mnemonic: '12-TER (kedaulatan penuh), 24-TAM (pengawasan bea/imigrasi), 200-ZEE (hak berdaulat SDA, bukan kedaulatan penuh)',
    type: 'mcq',
    prompt:
      'Kapal riset perikanan asing melakukan penangkapan ikan ilegal di perairan Laut Natuna Utara pada jarak 145 mil laut dari garis pangkal kepulauan Indonesia. Ditinjau dari UNCLOS 1982, hak hukum yang dimiliki Indonesia di zona tersebut adalah:',
    options: [
      { label: 'A', text: 'Hak berdaulat atas eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam di Zona Ekonomi Eksklusif (ZEE) hingga 200 mil laut' },
      { label: 'B', text: 'Kedaulatan penuh seperti wilayah daratan karena masih berada dalam batas laut teritorial 150 mil laut' },
      { label: 'C', text: 'Tidak memiliki kewenangan penegakan hukum karena melebihi batas zona tambahan 24 mil laut' },
      { label: 'D', text: 'Hanya berwenang atas dasar laut tanpa mencakup sumber daya ikan di kolom air' },
      { label: 'E', text: 'Kewenangan eksklusif untuk melarang semua kapal niaga internasional melintas di permukaan laut' },
    ],
    correctLabel: 'A',
    fastTrick: '145 mil berada di rentang 12-200 mil = ZEE (hak berdaulat eksplorasi/eksploitasi SDA, kapal asing tetap punya kebebasan navigasi).',
    explanation:
      'Pada Zona Ekonomi Eksklusif (maksimal 200 mil laut dari garis pangkal), Indonesia memiliki hak berdaulat (sovereign rights) untuk mengelola dan memanfaatkan SDA hayati maupun nonhayati, sedangkan kapal asing tetap memiliki kebebasan pelayaran namun dilarang mencuri ikan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-4',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Ketahanan Nasional (Astagatra: Trigatra)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Pemilahan Astagatra (Trigatra Alamiah vs Pancagatra Sosial)',
    mnemonic: 'TRI-GDS (Geografi, Demografi, Sumber Kekayaan Alam) vs PANCA-IPOLEKSOSBUDHANKAM',
    type: 'mcq',
    prompt:
      'Dalam kajian Ketahanan Nasional, ketidakmerataan persebaran penduduk antar pulau serta pengelolaan cadangan nikel dan pangan strategis di wilayah perbatasan merupakan faktor dinamis yang dipetakan pada kelompok:',
    options: [
      { label: 'A', text: 'Pancagatra aspek ideologi dan politik' },
      { label: 'B', text: 'Pancagatra aspek sosial budaya' },
      { label: 'C', text: 'Trigatra (aspek alamiah: geografi, demografi, dan sumber kekayaan alam)' },
      { label: 'D', text: 'Dwipanca aspek pertahanan sipil' },
      { label: 'E', text: 'Pancagatra aspek pertahanan dan keamanan' },
    ],
    correctLabel: 'C',
    fastTrick: 'Geografi + Penduduk (Demografi) + SDA = TRI-GDS (Trigatra / aspek alamiah).',
    explanation:
      'Astagatra terdiri atas Trigatra (3 aspek alamiah: geografi, keadaan dan kekayaan alam, serta keadaan dan kemampuan penduduk/demografi) dan Pancagatra (5 aspek sosial: ideologi, politik, ekonomi, sosial budaya, serta pertahanan dan keamanan).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-5',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Ketahanan Nasional (Astagatra: Pancagatra)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pemilahan Astagatra (Trigatra Alamiah vs Pancagatra Sosial)',
    mnemonic: 'PANCA-5 = I (Ideologi), P (Politik), E (Ekonomi), SB (Sosial Budaya), HK (Hankam)',
    type: 'mcq',
    prompt:
      'Meningkatnya polarisasi akibat ruang gema (echo chamber) di media sosial, memudarnya tradisi gotong royong di perkotaan, serta rendahnya literasi budaya lokal di kalangan generasi muda paling tepat diklasifikasikan sebagai kerawanan pada Pancagatra bidang:',
    options: [
      { label: 'A', text: 'Geografi kepulauan' },
      { label: 'B', text: 'Sumber kekayaan alam' },
      { label: 'C', text: 'Politik luar negeri' },
      { label: 'D', text: 'Pertahanan militer' },
      { label: 'E', text: 'Sosial budaya' },
    ],
    correctLabel: 'E',
    fastTrick: 'Gotong royong + literasi budaya + kohesi sosial masyarakat = Gatra Sosial Budaya dalam Pancagatra.',
    explanation:
      'Gatra sosial budaya dalam Pancagatra mencakup kondisi kehidupan masyarakat, nilai kebersamaan, gotong royong, kerukunan, serta ketahanan budaya menghadapi arus globalisasi dan disrupsi informasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-6',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Ketahanan Nasional (Sifat Ketahanan Nasional)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola 5 Sifat Ketahanan Nasional',
    mnemonic: 'MAN-DI-MA-WI-KON = Mandiri, Dinamis, Manunggal, Wibawa, Konsultasi & Kerja Sama',
    type: 'mcq',
    prompt:
      'Dalam menyikapi ketegangan geopolitik di kawasan Indo-Pasifik, Indonesia konsisten mengedepankan dialog diplomatik melalui ASEAN Outlook on the Indo-Pacific, membangun kemitraan maritim yang saling menghargai, serta menghindari pendekatan konfrontatif atau pakta militer agresif. Hal ini mencerminkan sifat Ketahanan Nasional yaitu:',
    options: [
      { label: 'A', text: 'Isolasionisme mutlak' },
      { label: 'B', text: 'Konsultasi dan kerja sama' },
      { label: 'C', text: 'Dominasi hegemoni kawasan' },
      { label: 'D', text: 'Ekspansif dan koersif' },
      { label: 'E', text: 'Statis dan tertutup' },
    ],
    correctLabel: 'B',
    fastTrick: 'Dialog + saling menghargai + anti-konfrontasi = sifat Konsultasi dan Kerja Sama (MAN-DI-MA-WI-KON).',
    explanation:
      'Lima sifat Ketahanan Nasional Indonesia adalah mandiri, dinamis, manunggal, wibawa, serta konsultasi dan kerja sama yang menolak sikap konfrontatif maupun adu kekuatan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-7',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 20A Ayat 1: Fungsi DPR)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Fungsi vs Hak Konstitusional DPR (Pasal 20A)',
    mnemonic: 'FUNGSI DPR = L-A-P (Legislasi, Anggaran, Pengawasan) | HAK DPR = I-A-M (Interpelasi, Angket, Menyatakan Pendapat)',
    type: 'mcq',
    prompt:
      'Dewan Perwakilan Rakyat bersama Presiden melakukan pembahasan mendalam terhadap Rancangan Undang-Undang APBN, mengevaluasi asumsi makro, dan memberikan persetujuan atas alokasi belanja kementerian/lembaga sebelum disahkan menjadi undang-undang. Kegiatan DPR tersebut merupakan perwujudan fungsi:',
    options: [
      { label: 'A', text: 'Fungsi yudikasi konstitusional' },
      { label: 'B', text: 'Fungsi eksekusi fiskal daerah' },
      { label: 'C', text: 'Fungsi pemeriksaan keuangan eksternal' },
      { label: 'D', text: 'Fungsi anggaran (budgeting) sesuai Pasal 20A ayat (1) UUD 1945' },
      { label: 'E', text: 'Fungsi pengawasan represif yudikatif' },
    ],
    correctLabel: 'D',
    fastTrick: 'Bedakan Fungsi (L-A-P) dengan Hak (I-A-M): membahas & menyetujui RAPBN = Fungsi Anggaran.',
    explanation:
      'Pasal 20A ayat (1) UUD 1945 menetapkan tiga fungsi DPR, yaitu fungsi legislasi (membentuk UU), fungsi anggaran (membahas dan menyetujui RAPBN bersama Presiden), dan fungsi pengawasan (mengawasi pelaksanaan UU dan APBN).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-8',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 20A Ayat 2: Hak Angket DPR)',
    frYear: 'FR 2021-2025',
    patternName: 'Pola Fungsi vs Hak Konstitusional DPR (Pasal 20A)',
    mnemonic: 'INTER-Tanya | ANGKET-Selidiki UU | PENDAPAT-Sikap Resmi/Impeachment',
    type: 'mcq',
    prompt:
      'DPR membentuk panitia khusus untuk melakukan penyelidikan mendalam terhadap pelaksanaan suatu kebijakan pemerintah yang penting, strategis, dan berdampak luas karena diduga bertentangan dengan ketentuan peraturan perundang-undangan. Hak konstitusional DPR yang digunakan dalam kasus tersebut adalah:',
    options: [
      { label: 'A', text: 'Hak Angket' },
      { label: 'B', text: 'Hak Interpelasi' },
      { label: 'C', text: 'Hak Menyatakan Pendapat' },
      { label: 'D', text: 'Hak Imunitas' },
      { label: 'E', text: 'Hak Protokoler' },
    ],
    correctLabel: 'A',
    fastTrick: 'Kata kunci "penyelidikan" + "diduga bertentangan dengan peraturan perundang-undangan" = Hak Angket.',
    explanation:
      'Hak Angket adalah hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang dan/atau kebijakan pemerintah yang berkaitan dengan hal penting, strategis, dan berdampak luas yang diduga bertentangan dengan peraturan perundang-undangan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-9',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 20A Ayat 2: Hak Interpelasi DPR)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Fungsi vs Hak Konstitusional DPR (Pasal 20A)',
    mnemonic: 'INTER-Tanya (minta keterangan resmi) | ANGKET-Selidiki | PENDAPAT-Nyatakan sikap',
    type: 'mcq',
    prompt:
      'Menyikapi perubahan skema subsidi energi nasional yang memicu lonjakan biaya logistik di berbagai daerah, DPR secara kelembagaan menggunakan kewenangannya untuk meminta keterangan resmi kepada Pemerintah mengenai dasar pertimbangan dan dampak kebijakan tersebut. Hak DPR yang dijalankan adalah:',
    options: [
      { label: 'A', text: 'Hak Imunitas anggota parlemen' },
      { label: 'B', text: 'Hak Angket penyelidikan pidana' },
      { label: 'C', text: 'Hak Interpelasi' },
      { label: 'D', text: 'Hak Prerogatif kelembagaan' },
      { label: 'E', text: 'Hak Inisiatif peradilan' },
    ],
    correctLabel: 'C',
    fastTrick: 'Meminta keterangan resmi kepada pemerintah atas kebijakan strategis = Hak Interpelasi (INTER-Tanya).',
    explanation:
      'Pasal 20A ayat (2) UUD 1945 memberikan tiga hak kelembagaan DPR: hak interpelasi (meminta keterangan pemerintah), hak angket (penyelidikan dugaan pelanggaran UU), dan hak menyatakan pendapat. Hak imunitas dan mengajukan pertanyaan adalah hak anggota DPR (ayat 3).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-10',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 23: Keuangan Negara & RAPBN)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Pasal 23 Keuangan Negara & BPK (23, 23E, 23F, 23G)',
    mnemonic: '23(3) TOLAK RAPBN = PAKAI APBN TAHUN LALU (Anti shutdown negara!)',
    type: 'mcq',
    prompt:
      'Apabila Rancangan Anggaran Pendapatan dan Belanja Negara (RAPBN) yang diusulkan oleh Presiden tidak disetujui oleh DPR setelah melalui pembahasan bersama dengan memperhatikan pertimbangan DPD, ketentuan konstitusional berdasarkan Pasal 23 ayat (3) UUD 1945 adalah:',
    options: [
      { label: 'A', text: 'Presiden menerbitkan Perppu untuk membubarkan rapat anggaran DPR' },
      { label: 'B', text: 'Seluruh belanja operasional pemerintah pusat dihentikan sementara sampai tercapai kesepakatan baru' },
      { label: 'C', text: 'DPD mengambil alih kewenangan pengesahan RAPBN secara sepihak' },
      { label: 'D', text: 'Mahkamah Konstitusi menetapkan besaran sementara APBN tahun berjalan' },
      { label: 'E', text: 'Pemerintah menjalankan Anggaran Pendapatan dan Belanja Negara tahun yang lalu' },
    ],
    correctLabel: 'E',
    fastTrick: 'Pasal 23 ayat (3) UUD 1945: DPR tidak setujui RAPBN -> Pemerintah jalankan APBN tahun yang lalu.',
    explanation:
      'Pasal 23 ayat (3) UUD 1945 secara tegas mengatur bahwa apabila DPR tidak menyetujui RAPBN yang diusulkan Presiden, Pemerintah menjalankan APBN tahun yang lalu guna menjamin keberlangsungan layanan negara.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-11',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 23E: BPK & Penyerahan Hasil Pemeriksaan)',
    frYear: 'FR 2021-2025',
    patternName: 'Pola Pasal 23 Keuangan Negara & BPK (23, 23E, 23F, 23G)',
    mnemonic: '23E = BPK Bebas Mandiri, hasil serahkan ke 3D (DPR, DPD, DPRD)!',
    type: 'mcq',
    prompt:
      'Berdasarkan Pasal 23E UUD 1945, Badan Pemeriksa Keuangan (BPK) dibentuk sebagai lembaga yang bebas dan mandiri untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara. Hasil pemeriksaan keuangan negara oleh BPK tersebut diserahkan kepada:',
    options: [
      { label: 'A', text: 'Presiden, Menteri Keuangan, dan BPKP secara eksklusif' },
      { label: 'B', text: 'Mahkamah Agung dan Komisi Pemberantasan Korupsi sebagai laporan utama' },
      { label: 'C', text: 'DPR, DPD, dan DPRD sesuai dengan kewenangannya' },
      { label: 'D', text: 'Hanya kepada DPR karena DPR memegang fungsi anggaran pusat' },
      { label: 'E', text: 'MPR dalam sidang paripurna lima tahunan' },
    ],
    correctLabel: 'C',
    fastTrick: 'Ingat 23E -> serahkan ke 3D: DPR, DPD, dan DPRD sesuai kewenangannya (lalu ditindaklanjuti lembaga perwakilan/badan sesuai UU).',
    explanation:
      'Pasal 23E ayat (2) UUD 1945 menegaskan hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD sesuai dengan kewenangannya, mencerminkan independensi BPK dari cabang eksekutif.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-12',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 23F & 23G: Pemilihan & Kedudukan BPK)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pasal 23 Keuangan Negara & BPK (23, 23E, 23F, 23G)',
    mnemonic: '23F BPK = Pilih DPR + Pertimbangan DPD + Resmi Presiden | 23G = Ibu kota + Perwakilan tiap Provinsi',
    type: 'mcq',
    prompt:
      'Mekanisme pengisian keanggotaan Badan Pemeriksa Keuangan (BPK) menurut Pasal 23F ayat (1) UUD 1945 dirancang dengan prinsip saling mengawasi antar lembaga negara, yaitu:',
    options: [
      { label: 'A', text: 'Dipilih oleh DPR dengan memperhatikan pertimbangan DPD dan diresmikan oleh Presiden' },
      { label: 'B', text: 'Diangkat langsung oleh Presiden atas usul Menteri Keuangan tanpa persetujuan DPR' },
      { label: 'C', text: 'Dipilih oleh MPR dari calon yang diajukan Komisi Yudisial' },
      { label: 'D', text: 'Dipilih oleh DPD dengan persetujuan Mahkamah Agung' },
      { label: 'E', text: 'Dipilih langsung oleh rakyat melalui pemilihan umum serentak' },
    ],
    correctLabel: 'A',
    fastTrick: 'Pasal 23F ayat (1): Dipilih DPR -> pertimbangan DPD -> diresmikan Presiden. Pimpinan BPK dipilih dari dan oleh anggota (ayat 2).',
    explanation:
      'Pasal 23F ayat (1) UUD 1945 menyatakan anggota BPK dipilih oleh DPR dengan memperhatikan pertimbangan DPD dan diresmikan oleh Presiden, sedangkan Pasal 23G mengatur kedudukan BPK di ibu kota negara dengan perwakilan di setiap provinsi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-13',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 24: Lingkungan Peradilan di Bawah MA)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Kekuasaan Kehakiman Pasal 24, 24A, 24B, 24C',
    mnemonic: '4 PERADILAN MA = U-A-M-T (Umum, Agama, Militer, Tata Usaha Negara)',
    type: 'mcq',
    prompt:
      'Seorang ASN mengajukan gugatan atas Surat Keputusan pemberhentian tidak dengan hormat yang diterbitkan oleh Pejabat Pembina Kepegawaian karena dinilai melanggar prosedur administrasi pemerintahan. Berdasarkan Pasal 24 ayat (2) UUD 1945, perkara sengketa keputusan pejabat tersebut berada pada lingkungan:',
    options: [
      { label: 'A', text: 'Mahkamah Konstitusi karena menyangkut hak warga negara atas pekerjaan' },
      { label: 'B', text: 'Komisi Yudisial sebagai pengawas perilaku pejabat negara' },
      { label: 'C', text: 'Peradilan Militer karena menyangkut disiplin aparatur' },
      { label: 'D', text: 'Peradilan Agama di bawah Mahkamah Agung' },
      { label: 'E', text: 'Peradilan Tata Usaha Negara yang berada di bawah Mahkamah Agung' },
    ],
    correctLabel: 'E',
    fastTrick: 'Gugat SK pejabat administrasi negara = PTUN (salah satu dari 4 lingkungan peradilan U-A-M-T di bawah MA, Pasal 24 ayat 2).',
    explanation:
      'Pasal 24 ayat (2) UUD 1945 menetapkan empat lingkungan peradilan di bawah Mahkamah Agung: Peradilan Umum, Peradilan Agama, Peradilan Militer, dan Peradilan Tata Usaha Negara (PTUN) yang berwenang memutus sengketa keputusan pejabat TUN.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-14',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 24B: Wewenang Komisi Yudisial)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Kekuasaan Kehakiman Pasal 24, 24A, 24B, 24C',
    mnemonic: '24B KY = Usul Calon Hakim Agung + Jaga Kehormatan/Martabat/Perilaku Hakim (Bukan pemutus perkara!)',
    type: 'mcq',
    prompt:
      'Dalam sistem kekuasaan kehakiman Indonesia berdasarkan Pasal 24B ayat (1) UUD 1945, Komisi Yudisial (KY) merupakan lembaga negara bersifat mandiri yang memiliki kewenangan konstitusional untuk:',
    options: [
      { label: 'A', text: 'Mengadili pada tingkat kasasi dan menguji peraturan di bawah undang-undang' },
      { label: 'B', text: 'Mengusulkan pengangkatan hakim agung serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim' },
      { label: 'C', text: 'Memutus sengketa hasil pemilihan umum dan pembubaran partai politik' },
      { label: 'D', text: 'Menjatuhkan pidana penjara terhadap hakim yang terbukti menerima suap' },
      { label: 'E', text: 'Memberikan grasi dan rehabilitasi atas permohonan terpidana' },
    ],
    correctLabel: 'B',
    fastTrick: 'KY (24B) = Rekrutmen calon hakim agung + Etik/Perilaku hakim. Tidak mengadili perkara pokok dan tidak menjatuhkan pidana!',
    explanation:
      'Pasal 24B ayat (1) UUD 1945 menegaskan KY bersifat mandiri dan berwenang mengusulkan pengangkatan hakim agung serta mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-15',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Sejarah (Kongres Perempuan Indonesia I 1928)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Tonggak Pergerakan Nasional & Hari Bersejarah',
    mnemonic: '22 DES 1928 = Kongres Perempuan I di Yogyakarta -> PPII -> Hari Ibu Nasional (Keppres 316/1959)',
    type: 'mcq',
    prompt:
      'Dua bulan setelah Sumpah Pemuda, berbagai organisasi perempuan Nusantara berkumpul di Yogyakarta pada 22-25 Desember 1928 dalam Kongres Perempuan Indonesia I. Makna historis utama peristiwa yang kemudian diperingati setiap 22 Desember sebagai Hari Ibu adalah:',
    options: [
      { label: 'A', text: 'Menetapkan seremoni apresiasi peran domestik ibu rumah tangga semata tanpa agenda kebangsaan' },
      { label: 'B', text: 'Membentuk pasukan bersenjata perempuan di bawah komando pemerintah kolonial Hindia Belanda' },
      { label: 'C', text: 'Menghapus seluruh organisasi perempuan berbasis daerah agar melebur dalam partai politik tunggal' },
      { label: 'D', text: 'Menyatukan gerakan perempuan Nusantara dalam federasi kebangsaan untuk memperjuangkan pendidikan, kesetaraan hak, dan persatuan menuju kemerdekaan' },
      { label: 'E', text: 'Merumuskan naskah Proklamasi Kemerdekaan dan rancangan konstitusi Republik Indonesia Serikat' },
    ],
    correctLabel: 'D',
    fastTrick: 'Hari Ibu Indonesia (22 Des) lahir dari Kongres Perempuan I 1928 di Yogyakarta: tonggak kesatuan perjuangan perempuan kebangsaan, bukan sekadar Mother Day domestik.',
    explanation:
      'Kongres Perempuan Indonesia I (22-25 Desember 1928) di Yogyakarta melahirkan Perikatan Perempuan Indonesia (PPI/PPII) yang memperjuangkan persatuan nasional, pendidikan perempuan, dan perbaikan nasib perempuan serta anak, lalu ditetapkan sebagai Hari Ibu melalui Keppres No. 316 Tahun 1959.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-16',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Sejarah (Trikora 1961 & Pembebasan Irian Barat)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Membedakan Trikora (1961) vs Dwikora (1964) vs Tritura (1966)',
    mnemonic: 'TRIKORA-61 (Irian Barat: Gagalkan Papua, Kibarkan Merah Putih, Mobilisasi) | DWIKORA-64 (Malaysia) | TRITURA-66 (PKI-Dwikora-Harga)',
    type: 'mcq',
    prompt:
      'Pada 19 Desember 1961 di Yogyakarta, Presiden Soekarno mencetuskan Tri Komando Rakyat (Trikora) sebagai respons atas upaya Belanda mempertahankan wilayah Irian Barat. Isi pokok Trikora tersebut mencakup tiga perintah berikut, KECUALI:',
    options: [
      { label: 'A', text: 'Membubarkan Partai Komunis Indonesia beserta seluruh organisasi massanya' },
      { label: 'B', text: 'Menggagalkan pembentukan negara boneka Papua buatan kolonial Belanda' },
      { label: 'C', text: 'Mengibarkan Sang Merah Putih di Irian Barat tanah air Indonesia' },
      { label: 'D', text: 'Bersiap untuk mobilisasi umum guna mempertahankan kemerdekaan dan kesatuan tanah air dan bangsa' },
      { label: 'E', text: 'Memperkuat kesiapsiagaan rakyat untuk pembebasan Irian Barat sebagai bagian sah NKRI' },
    ],
    correctLabel: 'A',
    fastTrick: 'Bubarkan PKI adalah isi TRITURA (1966), bukan TRIKORA (1961 tentang Irian Barat)!',
    explanation:
      'Tiga isi Trikora (19 Desember 1961) adalah menggagalkan negara boneka Papua, mengibarkan Merah Putih di Irian Barat, dan bersiap untuk mobilisasi umum. Pembubaran PKI merupakan butir pertama Tritura (Tri Tuntutan Rakyat) tahun 1966.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-17',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Sejarah (Dwikora 1964 & Supersemar 1966)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Membedakan Trikora (1961) vs Dwikora (1964) vs Tritura (1966)',
    mnemonic: 'SUPERSEMAR = 11 Maret 1966 (Soekarno -> Letjen Soeharto): pulihkan keamanan & kestabilan pasca krisis 1965-1966',
    type: 'mcq',
    prompt:
      'Di tengah krisis politik, ekonomi, dan gelombang aksi Tritura pasca peristiwa G30S/PKI, Presiden Soekarno pada 11 Maret 1966 mengeluarkan Surat Perintah Sebelas Maret (Supersemar) kepada Letjen Soeharto. Mandat utama yang terkandung dalam surat perintah tersebut adalah:',
    options: [
      { label: 'A', text: 'Menetapkan Indonesia keluar dari keanggotaan Perserikatan Bangsa-Bangsa' },
      { label: 'B', text: 'Melaksanakan operasi militer pembebasan Irian Barat melalui Komando Mandala' },
      { label: 'C', text: 'Membubarkan Dewan Perwakilan Rakyat Gotong Royong secara permanen' },
      { label: 'D', text: 'Menyerahkan secara langsung jabatan Presiden Republik Indonesia tanpa sidang MPRS' },
      { label: 'E', text: 'Mengambil segala tindakan yang dianggap perlu untuk terjaminnya keamanan, ketenangan, serta kestabilan jalannya pemerintahan dan revolusi' },
    ],
    correctLabel: 'E',
    fastTrick: 'Supersemar = surat mandat pemulihan keamanan & stabilitas pemerintahan (bukan langsung pengalihan jabatan Presiden; pengangkatan Presiden oleh MPRS terjadi kemudian).',
    explanation:
      'Supersemar (11 Maret 1966) memberi mandat kepada Letjen Soeharto untuk mengambil segala tindakan yang dianggap perlu demi menjamin keamanan, ketenangan, dan kestabilan jalannya pemerintahan serta menjaga keselamatan dan kewibawaan Presiden.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-18',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Sejarah (Reformasi 1998 & Amandemen Konstitusi)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola 6 Agenda Reformasi 1998 & Transformasi Ketatanegaraan',
    mnemonic: 'REFORMASI-98 = Adili Soeharto, Amandemen UUD, Otonomi Daerah, Hapus Dwifungsi ABRI, Berantas KKN, Tegakkan Supremasi Hukum',
    type: 'mcq',
    prompt:
      'Gerakan Reformasi Mei 1998 membawa enam agenda besar perubahan ketatanegaraan Indonesia yang kemudian ditindaklanjuti melalui empat tahap Amandemen UUD 1945 (1999-2002). Salah satu perubahan konstitusional fundamental hasil semangat Reformasi 1998 adalah:',
    options: [
      { label: 'A', text: 'Menjadikan MPR kembali sebagai lembaga tertinggi negara yang memilih Presiden tanpa pemilu langsung' },
      { label: 'B', text: 'Menggabungkan kembali institusi TNI dan Polri ke dalam satu komando Dwifungsi' },
      { label: 'C', text: 'Pembatasan masa jabatan Presiden dan Wakil Presiden maksimal dua periode serta pemisahan peran TNI dan Polri' },
      { label: 'D', text: 'Menghapus otonomi daerah agar seluruh kewenangan kembali tersentralisasi di pemerintah pusat' },
      { label: 'E', text: 'Menghapus lembaga penguji undang-undang agar seluruh produk legislasi tidak dapat dibatalkan' },
    ],
    correctLabel: 'C',
    fastTrick: 'Buah Reformasi 1998: Presiden maks 2 periode (Pasal 7), pemilihan langsung, hapus Dwifungsi ABRI, bentuk MK/KY/DPD, otonomi daerah.',
    explanation:
      'Agenda Reformasi 1998 menghasilkan pembatasan kekuasaan eksekutif (Pasal 7 UUD 1945: masa jabatan 5 tahun dan sesudahnya dapat dipilih kembali hanya untuk satu kali masa jabatan), penghapusan Dwifungsi ABRI, otonomi daerah, serta lahirnya Mahkamah Konstitusi dan KPK.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-19',
    examSet: 3,
    category: 'TWK',
    subtopic: 'UU ASN No. 20 Tahun 2023 (Transformasi Manajemen ASN)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Regulasi Baru UU ASN No. 20 Tahun 2023',
    mnemonic: 'UU 20/2023 = Kesetaraan PNS-PPPK (Hak & Jaminan), Digitalisasi Manajemen ASN, Pengembangan Kompetensi Wajib, Penguatan Sistem Merit',
    type: 'mcq',
    prompt:
      'Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara menggantikan UU Nomor 5 Tahun 2014 guna mempercepat transformasi birokrasi nasional. Salah satu pembaruan pokok dalam UU ASN 2023 terkait kedudukan pegawai ASN adalah:',
    options: [
      { label: 'A', text: 'Menghapus status PPPK sehingga seluruh pegawai kontrak otomatis menjadi tenaga harian lepas' },
      { label: 'B', text: 'Menyetarakan pengakuan hak dan kewajiban antara PNS dan PPPK dalam skema penghargaan, pengembangan kompetensi, serta jaminan sosial/pensiun sesuai ketentuan, berbasis sistem merit digital' },
      { label: 'C', text: 'Membebaskan ASN untuk menjadi pengurus partai politik aktif selama di luar jam kantor' },
      { label: 'D', text: 'Menghapus kewajiban menjaga netralitas ASN dalam pemilihan kepala daerah' },
      { label: 'E', text: 'Mengembalikan sistem promosi jabatan berdasarkan senioritas usia tanpa mempertimbangkan kinerja' },
    ],
    correctLabel: 'B',
    fastTrick: 'UU ASN No. 20/2023 = kesetaraan pengakuan PNS & PPPK (termasuk hak jaminan pensiun/hari tua dalam skema jaminan sosial), transformasi digital, netralitas tetap wajib!',
    explanation:
      'UU No. 20 Tahun 2023 menekankan transformasi manajemen ASN mencakup penyetaraan komponen penghargaan dan pengakuan (termasuk jaminan sosial dan pengembangan kompetensi) bagi PNS dan PPPK, digitalisasi layanan manajemen ASN, mobilitas talenta, serta tetap menegakkan asas netralitas dan sistem merit.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-20',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Core Values ASN BerAKHLAK (Adaptif vs Kolaboratif vs Akuntabel)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Identifikasi 7 Nilai Dasar ASN BerAKHLAK',
    mnemonic: 'Ber-A-K-H-L-A-K = Berorientasi Pelayanan, Akuntabel (jujur/BMN), Kompeten (belajar), Harmonis (peduli/beda), Loyal (NKRI/rahasia), Adaptif (inovasi/proaktif), Kolaboratif (sinergi)',
    type: 'mcq',
    prompt:
      'Saat regulasi pelaporan keuangan daerah berubah mendadak menuju format digital terintegrasi, seorang analis anggaran tidak menunggu keluhan, melainkan segera mempelajari skema baru, menyusun dasbor pemantauan otomatis, dan proaktif menyesuaikan alur kerja timnya. Perilaku tersebut paling kuat mencerminkan nilai dasar ASN BerAKHLAK yaitu:',
    options: [
      { label: 'A', text: 'Harmonis' },
      { label: 'B', text: 'Loyal' },
      { label: 'C', text: 'Akuntabel' },
      { label: 'D', text: 'Adaptif' },
      { label: 'E', text: 'Berorientasi Pelayanan' },
    ],
    correctLabel: 'D',
    fastTrick: 'Kata kunci "cepat menyesuaikan diri terhadap perubahan + terus berinovasi + bertindak proaktif" = panduan perilaku ADAPTIF.',
    explanation:
      'Nilai Adaptif dalam Core Values ASN BerAKHLAK memiliki tiga panduan perilaku utama: cepat menyesuaikan diri menghadapi perubahan, terus berinovasi dan mengembangkan kreativitas, serta bertindak proaktif.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-21',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Integritas & Akuntabilitas Pengelolaan Aset Negara',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Tolak Penyalahgunaan Wewenang & Aset Negara',
    mnemonic: 'BMN-DINAS = Barang Milik Negara khusus tugas dinas, haram dipakai pribadi/liburan keluarga!',
    type: 'mcq',
    prompt:
      'Menjelang libur panjang akhir tahun, seorang pejabat pengelola aset menolak permintaan rekannya untuk meminjam kendaraan dinas operasional kantor demi keperluan wisata keluarga, serta mencatat seluruh pemakaian BBM dan jadwal servis secara terbuka dalam sistem inventaris. Sikap pejabat tersebut mencerminkan nilai integritas sekaligus Core Values BerAKHLAK:',
    options: [
      { label: 'A', text: 'Adaptif karena memanfaatkan aplikasi inventaris modern' },
      { label: 'B', text: 'Harmonis karena menjaga perasaan seluruh pegawai kantor' },
      { label: 'C', text: 'Kolaboratif karena melibatkan tim bengkel eksternal' },
      { label: 'D', text: 'Kompeten karena memahami spesifikasi mesin kendaraan' },
      { label: 'E', text: 'Akuntabel karena menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif, dan efisien' },
    ],
    correctLabel: 'E',
    fastTrick: 'Menjaga Barang Milik Negara (BMN) dari pemakaian pribadi + jujur transparan = Akuntabel & Integritas.',
    explanation:
      'Salah satu panduan perilaku nilai Akuntabel dalam BerAKHLAK dan integritas ASN adalah menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif, efisien, serta tidak menyalahgunakan kewenangan jabatan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-22',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Integritas Antikorupsi (Batas Lapor Gratifikasi UU Tipikor)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Aturan Gratifikasi Pasal 12B & 12C UU Tipikor',
    mnemonic: 'GRATIFIKASI-30HK = Lapor KPK maks 30 HARI KERJA (bukan hari kalender!) agar bebas pidana Pasal 12B',
    type: 'mcq',
    prompt:
      'Seorang pejabat pemeriksa menerima paket parsel bernilai tinggi yang dikirim langsung ke rumahnya oleh rekanan saat ia sedang dinas luar kota sehingga tidak sempat menolak di tempat. Berdasarkan Pasal 12C UU Nomor 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, agar ketentuan pidana gratifikasi tidak berlaku kepadanya, ia wajib melaporkannya kepada KPK paling lambat:',
    options: [
      { label: 'A', text: '7 hari kalender sejak tanggal pengiriman' },
      { label: 'B', text: '30 hari kerja terhitung sejak tanggal gratifikasi tersebut diterima' },
      { label: 'C', text: '14 hari kerja sejak selesai masa pemeriksaan' },
      { label: 'D', text: '60 hari kalender menjelang akhir tahun anggaran' },
      { label: 'E', text: '90 hari kerja melalui laporan LHKPN tahunan' },
    ],
    correctLabel: 'B',
    fastTrick: 'Ingat tepat: 30 HARI KERJA sejak diterima (Pasal 12C ayat 2 UU 20/2001). Jangan tertukar dengan 30 hari kalender!',
    explanation:
      'Sesuai Pasal 12C ayat (1) dan (2) UU No. 20 Tahun 2001, ketentuan pidana gratifikasi Pasal 12B tidak berlaku apabila penerima melaporkan gratifikasi yang diterimanya kepada KPK paling lambat 30 (tiga puluh) hari kerja terhitung sejak tanggal gratifikasi diterima.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-23',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Integritas Antikorupsi (Benturan Kepentingan & Keberanian Moral)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Penanganan Conflict of Interest & Whistleblowing System',
    mnemonic: 'COI-DUA LANGKAH = Deklarasi tertulis (Disclosure) + Mundur dari tim evaluasi (Recusal)',
    type: 'mcq',
    prompt:
      'Saat tahap pembukaan dokumen penawaran tender pengadaan perangkat server, seorang anggota kelompok kerja (pokja) pemilihan mendapati bahwa direktur salah satu perusahaan peserta tender adalah adik iparnya sendiri. Tindakan berintegritas yang paling tepat sesuai prinsip tata kelola antikorupsi adalah:',
    options: [
      { label: 'A', text: 'Tetap menjadi penilai sambil berjanji dalam hati akan bersikap objektif tanpa memberi tahu ketua pokja' },
      { label: 'B', text: 'Meminta perusahaan adik iparnya langsung didiskualifikasi secara sepihak tanpa berita acara' },
      { label: 'C', text: 'Membiarkan proses berjalan dan baru melapor jika perusahaan adik iparnya menang' },
      { label: 'D', text: 'Menyatakan secara tertulis adanya potensi benturan kepentingan kepada pimpinan dan mengundurkan diri dari proses evaluasi paket tender tersebut' },
      { label: 'E', text: 'Membocorkan pagu perkiraan peserta lain agar persaingan terlihat seimbang' },
    ],
    correctLabel: 'D',
    fastTrick: 'Benturan kepentingan (hubungan keluarga) tidak cukup "janji objektif di hati": wajib disclosure tertulis + mengundurkan diri dari evaluasi.',
    explanation:
      'Prinsip penanganan konflik kepentingan mewajibkan pejabat/pelaksana mengungkapkan (disclosure) potensi benturan kepentingan secara tertulis kepada atasan/ketua tim dan menarik diri (recusal) dari pengambilan keputusan terkait agar objektivitas kelembagaan terjaga.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-24',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Pengamalan Pancasila (Sila 1: Kebebasan Beragama & Kerukunan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Studi Kasus Pengamalan Sila 1 sampai Sila 5',
    mnemonic: 'SILA-1 = Iman, Takwa, Toleransi Ibadah, Anti Paksa Keyakinan',
    type: 'mcq',
    prompt:
      'Seorang camat mengoordinasikan pengamanan dan pengaturan lalu lintas bersama pemuda lintas iman agar perayaan hari besar keagamaan warga minoritas di wilayahnya berlangsung khidmat, sekaligus menindak tegas oknum yang mencoba memaksakan keyakinan tertentu kepada warga lain. Tindakan tersebut paling tepat mengamalkan Pancasila:',
    options: [
      { label: 'A', text: 'Sila pertama, khususnya menghormati kebebasan menjalankan ibadah dan tidak memaksakan suatu agama kepada orang lain' },
      { label: 'B', text: 'Sila kedua, semata-mata karena menyangkut kegiatan kerja bakti kemanusiaan' },
      { label: 'C', text: 'Sila ketiga, karena bertujuan menyeragamkan tradisi keagamaan seluruh kecamatan' },
      { label: 'D', text: 'Sila keempat, karena didasarkan pada pemungutan suara mayoritas kecamatan' },
      { label: 'E', text: 'Sila kelima, karena berfokus pada pemerataan subsidi hari raya' },
    ],
    correctLabel: 'A',
    fastTrick: 'Kata kunci "kebebasan ibadah + kerukunan antarumat beragama + tidak memaksakan agama" = mutlak Sila ke-1.',
    explanation:
      'Butir pengamalan Sila ke-1 Pancasila antara lain mengembangkan sikap hormat-menghormati dan bekerja sama antar pemeluk agama, membina kerukunan hidup, menghormati kebebasan beribadah, dan tidak memaksakan suatu agama dan kepercayaan kepada orang lain.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-25',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Pengamalan Pancasila (Sila 4: Musyawarah & Tanggung Jawab)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Studi Kasus Pengamalan Sila 1 sampai Sila 5',
    mnemonic: 'SILA-4 = Musyawarah Mufakat + Tidak Paksa Kehendak + Laksanakan Hasil dengan Iktikad Baik',
    type: 'mcq',
    prompt:
      'Dalam rapat penetapan prioritas dana desa, usulan seorang tokoh masyarakat mengenai pembangunan balai olahraga tidak terpilih karena forum sepakat memprioritaskan perbaikan saluran irigasi pertanian. Tokoh tersebut menerima keputusan rapat dengan lapang dada dan ikut mengawal pelaksanaan perbaikan irigasi secara akuntabel. Sikap ini paling tepat mencerminkan:',
    options: [
      { label: 'A', text: 'Sila ke-1 Pancasila tentang ketulusan ibadah sosial' },
      { label: 'B', text: 'Sila ke-2 Pancasila tentang pembelaan kebenaran pribadi' },
      { label: 'C', text: 'Sila ke-4 Pancasila tentang menerima dan melaksanakan hasil keputusan musyawarah dengan iktikad baik dan rasa tanggung jawab' },
      { label: 'D', text: 'Sila ke-5 Pancasila tentang melarang gaya hidup konsumtif' },
      { label: 'E', text: 'Sila ke-3 Pancasila tentang penghapusan perbedaan pendapat di desa' },
    ],
    correctLabel: 'C',
    fastTrick: 'Usulan kalah tapi legowo + laksanakan keputusan forum dengan iktikad baik = ciri khas butir Sila ke-4.',
    explanation:
      'Salah satu butir utama Sila ke-4 Pancasila adalah tidak memaksakan kehendak kepada orang lain, mengutamakan musyawarah untuk kepentingan bersama, serta menerima dan melaksanakan hasil keputusan musyawarah dengan iktikad baik dan tanggung jawab.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-26',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Pengamalan Pancasila (Sila 5: Hak Cipta & Keseimbangan Hak-Kewajiban)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Studi Kasus Pengamalan Sila 1 sampai Sila 5',
    mnemonic: 'SILA-5 = Keseimbangan Hak & Kewajiban + Hormati Karya Orang Lain + Hemat/Anti Mewah + Kerja Keras',
    type: 'mcq',
    prompt:
      'Sebuah instansi daerah memilih membeli lisensi resmi perangkat lunak akuntansi karya pengembang dalam negeri dibandingkan menggunakan versi bajakan, serta mewajibkan pegawainya taat melaporkan pajak tepat waktu sebelum menuntut peningkatan fasilitas kerja. Kedua sikap tersebut merupakan pengamalan:',
    options: [
      { label: 'A', text: 'Sila pertama karena menjaga amanah spiritual' },
      { label: 'B', text: 'Sila kedua karena menghormati martabat manusia universal' },
      { label: 'C', text: 'Sila ketiga karena melarang penggunaan perangkat lunak luar negeri' },
      { label: 'D', text: 'Sila kelima karena menghargai hasil karya orang lain dan menjaga keseimbangan antara hak dan kewajiban' },
      { label: 'E', text: 'Sila keempat karena diputuskan melalui rapat pimpinan' },
    ],
    correctLabel: 'D',
    fastTrick: 'Hargai hasil karya orang lain (anti bajakan) + seimbang hak & kewajiban (bayar pajak) = butir Sila ke-5!',
    explanation:
      'Butir pengamalan Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) secara eksplisit memuat kewajiban menjaga keseimbangan antara hak dan kewajiban, menghormati hak orang lain, serta suka menghargai hasil karya orang lain yang bermanfaat bagi kemajuan bersama.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-27',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (EYD V: Penulisan Gelar & Bilangan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola EYD V Penulisan Gelar Akademik & Angka/Bilangan',
    mnemonic: 'GELAR-TITIK-KOMA = tiap singkatan gelar pakai titik, pisah nama & antar gelar pakai koma | ANGKA AWAL KALIMAT = WAJIB HURUF!',
    type: 'mcq',
    prompt:
      'Manakah kalimat berikut yang penulisannya PALING TEPAT sesuai kaidah Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V terkait penulisan gelar akademik dan bilangan?',
    options: [
      { label: 'A', text: '15 orang peserta diklat telah menyerahkan laporan kepada Dr Hendra Wijaya SE, MAk.' },
      { label: 'B', text: 'Lima belas peserta diklat telah menyerahkan laporan kepada Dr. Hendra Wijaya, S.E., M.Ak.' },
      { label: 'C', text: '15 peserta diklat telah menyerahkan laporan kepada Dr. Hendra Wijaya S.E., M.Ak.' },
      { label: 'D', text: 'Lima belas peserta diklat telah menyerahkan laporan kepada DR. Hendra Wijaya, S.E, M.Ak.' },
      { label: 'E', text: 'Lima belas peserta diklat telah menyerahkan laporan kepada Dr. Hendra Wijaya, SE., M.Ak.' },
    ],
    correctLabel: 'B',
    fastTrick: 'Cek 3 jebakan: (1) Awal kalimat tidak boleh angka "15", harus "Lima belas"; (2) Doktor = "Dr." (bukan "DR."); (3) Setelah nama ada koma lalu "S.E., M.Ak.".',
    explanation:
      'Menurut EYD V: bilangan di awal kalimat ditulis dengan huruf ("Lima belas"); singkatan gelar Doktor adalah "Dr." (bukan "DR."); koma memisahkan nama dengan gelar belakang serta antar-gelar belakang; setiap unsur singkatan gelar diikuti tanda titik ("S.E., M.Ak.").',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-28',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (EYD V: Kutipan Langsung & Kata Baku)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola EYD V Kutipan Langsung & Ejaan Kata Baku KBBI',
    mnemonic: 'KUTIPAN = pengiring + koma + petik buka + Kapital + tanda akhir DI DALAM petik | BAKU = risiko, analisis, sistem, izin',
    type: 'mcq',
    prompt:
      'Perhatikan penulisan kutipan langsung dan kebakuan kata pada lima kalimat berikut. Kalimat yang sepenuhnya baku dan sesuai kaidah EYD V adalah:',
    options: [
      { label: 'A', text: 'Inspektur Jenderal menegaskan "Setiap analisa resiko wajib disusun berdasarkan data objektif".' },
      { label: 'B', text: 'Inspektur Jenderal menegaskan: "setiap analisis risiko wajib disusun berdasarkan data objektif."' },
      { label: 'C', text: 'Inspektur Jenderal menegaskan, "Setiap analisa risiko wajib disusun berdasarkan data obyektif."' },
      { label: 'D', text: 'Inspektur Jenderal menegaskan, "Setiap analisis resiko wajib disusun berdasarkan data objektif".' },
      { label: 'E', text: 'Inspektur Jenderal menegaskan, "Setiap analisis risiko wajib disusun berdasarkan data objektif."' },
    ],
    correctLabel: 'E',
    fastTrick: 'Eliminasi cepat: "analisa" (salah -> analisis), "resiko" (salah -> risiko), "obyektif" (salah -> objektif), titik harus di DALAM tanda petik, koma sebelum petik.',
    explanation:
      'Kalimat E tepat secara ejaan dan tanda baca: tanda koma sebelum petikan langsung, huruf kapital pada awal kutipan, titik berada di dalam tanda petik penutup, serta menggunakan bentuk baku KBBI (analisis, risiko, objektif).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-29',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Koherensi & Kepaduan Paragraf)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Deteksi Kalimat Sumbang (Koherensi Paragraf)',
    mnemonic: 'KOHERENSI = 1 Paragraf 1 Gagasan Pokok -> cari kalimat yang melenceng topik!',
    type: 'mcq',
    prompt:
      'Bacalah paragraf berikut dengan saksama: (1) Penerapan tanda tangan elektronik tersertifikasi mempercepat proses perizinan usaha secara signifikan. (2) Pemohon tidak lagi perlu datang berulang kali hanya untuk mengambil lembar pengesahan fisik. (3) Selain memangkas waktu tunggu, sistem digital ini juga menekan risiko pemalsuan dokumen resmi. (4) Gedung arsip daerah yang dibangun pada dekade 1980-an memiliki gaya arsitektur kolonial beratap tinggi. (5) Oleh karena itu, seluruh unit pelayanan publik didorong mengintegrasikan sertifikat elektronik secara bertahap. Kalimat yang merusak koherensi (kalimat sumbang) dalam paragraf tersebut adalah:',
    options: [
      { label: 'A', text: 'Kalimat (4)' },
      { label: 'B', text: 'Kalimat (1)' },
      { label: 'C', text: 'Kalimat (2)' },
      { label: 'D', text: 'Kalimat (3)' },
      { label: 'E', text: 'Kalimat (5)' },
    ],
    correctLabel: 'A',
    fastTrick: 'Gagasan pokok paragraf = manfaat tanda tangan elektronik. Kalimat (4) tiba-tiba membahas arsitektur gedung 1980-an -> sumbang!',
    explanation:
      'Kalimat (1), (2), (3), dan (5) padu membahas manfaat serta dorongan integrasi tanda tangan elektronik tersertifikasi. Kalimat (4) menyimpang ke deskripsi arsitektur gedung arsip sehingga merusak kepaduan (koherensi) paragraf.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-twk-30',
    examSet: 3,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Makna Denotasi vs Konotasi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pembeda Makna Denotasi (Lugas) vs Konotasi (Kiasan)',
    mnemonic: 'DENO-NYATA (makna kamus/sebenarnya) | KONO-KIAS (makna tambahan/emosional/idiom)',
    type: 'mcq',
    prompt:
      'Manakah di antara kalimat berikut yang seluruh unsurnya menggunakan makna DENOTATIF (lugas/sebenarnya) tanpa mengandung ungkapan bermakna konotatif?',
    options: [
      { label: 'A', text: 'Kasus penggelapan dana hibah itu akhirnya dibawa ke meja hijau oleh aparat penegak hukum.' },
      { label: 'B', text: 'Staf baru itu sering dijadikan kambing hitam setiap kali terjadi keterlambatan pengiriman berkas.' },
      { label: 'C', text: 'Tim pemeriksa memeriksa berkas pengadaan barang di ruang rapat lantai tiga sejak pukul delapan pagi.' },
      { label: 'D', text: 'Keberhasilan inovasi layanan tersebut langsung menjadi buah bibir di kalangan instansi daerah.' },
      { label: 'E', text: 'Pejabat yang gemar mencari muka itu akhirnya tersingkir dari kursi empuk jabatannya.' },
    ],
    correctLabel: 'C',
    fastTrick: 'Eliminasi idiom konotasi: A (meja hijau = pengadilan), B (kambing hitam = pihak disalahkan), D (buah bibir = bahan perbincangan), E (mencari muka & kursi empuk). Tersisa C murni lugas!',
    explanation:
      'Makna denotatif adalah makna lugas dan objektif sesuai arti sebenarnya, seperti pada kalimat C. Sementara "meja hijau", "kambing hitam", "buah bibir", "mencari muka", dan "kursi empuk" merupakan ungkapan bermakna konotatif (kiasan).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  // ======================== TIU SESI 3 (35 SOAL: s3-tiu-1 .. s3-tiu-35) ========================
  // --- TIU VERBAL (10 SOAL: s3-tiu-1 .. s3-tiu-10) ---
  {
    id: 's3-tiu-1',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Kuantor Campuran (Semua + Sebagian Tidak)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Silogisme Kuantor Campuran & Kontraposisi',
    mnemonic: 'SEMUA A -> B + SEBAGIAN C tidak B = SEBAGIAN C tidak A!',
    type: 'mcq',
    prompt:
      'Semua peserta seleksi CPNS yang lolos tahap administrasi memperoleh kartu ujian CAT. Sebagian pendaftar formasi auditor tidak memperoleh kartu ujian CAT. Simpulan yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Semua pendaftar formasi auditor tidak lolos tahap administrasi' },
      { label: 'B', text: 'Sebagian peserta yang memperoleh kartu ujian CAT bukan pendaftar formasi auditor' },
      { label: 'C', text: 'Semua peserta yang memperoleh kartu ujian CAT adalah pendaftar formasi auditor' },
      { label: 'D', text: 'Sebagian pendaftar formasi auditor tidak lolos tahap administrasi' },
      { label: 'E', text: 'Tidak ada pendaftar formasi auditor yang lolos tahap administrasi' },
    ],
    correctLabel: 'D',
    fastTrick: 'Kontraposisi premis 1: Tidak dapat kartu -> Tidak lolos administrasi. Gabung dengan "Sebagian auditor tidak dapat kartu" -> Sebagian auditor tidak lolos administrasi!',
    explanation:
      'Jika Lolos -> Kartu, maka ekuivalennya ~Kartu -> ~Lolos. Karena sebagian pendaftar auditor tidak memperoleh kartu (~Kartu), pasti sebagian pendaftar auditor tidak lolos tahap administrasi (~Lolos).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-2',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Kuantor 3 Premis',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Silogisme Kuantor Campuran (3 Premis Berantai)',
    mnemonic: 'SEBAGIAN menang atas SEMUA, NEGATIF menang atas POSITIF -> hasil wajib SEBAGIAN + TIDAK!',
    type: 'mcq',
    prompt:
      'Semua dokumen bertanda "Rahasia" wajib disimpan di brankas terenkripsi. Sebagian laporan hasil pemeriksaan bertanda "Rahasia". Tidak ada dokumen di brankas terenkripsi yang boleh dipindai ke perangkat pribadi. Simpulan yang sah adalah:',
    options: [
      { label: 'A', text: 'Semua laporan hasil pemeriksaan tidak boleh dipindai ke perangkat pribadi' },
      { label: 'B', text: 'Sebagian laporan hasil pemeriksaan tidak boleh dipindai ke perangkat pribadi' },
      { label: 'C', text: 'Sebagian dokumen bertanda "Rahasia" boleh dipindai ke perangkat pribadi' },
      { label: 'D', text: 'Semua dokumen di brankas terenkripsi adalah laporan hasil pemeriksaan' },
      { label: 'E', text: 'Tidak ada laporan hasil pemeriksaan yang disimpan di brankas terenkripsi' },
    ],
    correctLabel: 'B',
    fastTrick: 'Rantai: Sebagian LHP -> Rahasia -> Brankas -> Tidak boleh dipindai pribadi. Coret penghubung, sisa: Sebagian LHP tidak boleh dipindai ke perangkat pribadi.',
    explanation:
      'Sebagian laporan hasil pemeriksaan bertanda "Rahasia", sehingga pasti masuk brankas terenkripsi. Karena tidak ada dokumen di brankas terenkripsi yang boleh dipindai ke perangkat pribadi, maka sebagian laporan hasil pemeriksaan tidak boleh dipindai ke perangkat pribadi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-3',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Disjungtif + Modus Ponens',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Silogisme Disjungtif (A atau B, bukan A -> B)',
    mnemonic: 'DISJUNGTIF = A v B, ~A => B (Coret yang gagal, jalankan yang tersisa!)',
    type: 'mcq',
    prompt:
      'Rapat evaluasi kinerja diselenggarakan di Aula Utama atau melalui ruang rapat daring. Jika ruang rapat daring digunakan, maka seluruh peserta dari kantor perwakilan wajib menyalakan kamera. Hari ini Aula Utama tidak digunakan untuk rapat evaluasi kinerja. Simpulan yang tepat adalah:',
    options: [
      { label: 'A', text: 'Rapat evaluasi kinerja dibatalkan hari ini' },
      { label: 'B', text: 'Peserta dari kantor perwakilan tidak perlu menghadiri rapat' },
      { label: 'C', text: 'Sebagian peserta kantor perwakilan boleh mematikan kamera' },
      { label: 'D', text: 'Ruang rapat daring tidak digunakan hari ini' },
      { label: 'E', text: 'Seluruh peserta dari kantor perwakilan wajib menyalakan kamera' },
    ],
    correctLabel: 'E',
    fastTrick: 'Aula v Daring + ~Aula => pasti Daring! Lanjut Modus Ponens: Daring -> Wajib nyalakan kamera.',
    explanation:
      'Dari disjungsi (Aula Utama atau Daring) dan fakta bahwa Aula Utama tidak digunakan, disimpulkan ruang rapat daring digunakan. Berdasarkan premis kedua, seluruh peserta dari kantor perwakilan wajib menyalakan kamera.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-4',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Ekuivalensi Logika (P -> Q === ~P atau Q)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Ekuivalensi Implikasi (P -> Q === ~P v Q)',
    mnemonic: 'PANAH JADI ATAU = Ingkar Depan, Ubah Jadi ATAU, Belakang Tetap (~P v Q)!',
    type: 'mcq',
    prompt:
      'Pernyataan yang bernilai logika ekuivalen dengan kalimat: "Jika realisasi anggaran mencapai 95%, maka unit kerja memperoleh predikat sangat baik" adalah:',
    options: [
      { label: 'A', text: 'Realisasi anggaran mencapai 95% dan unit kerja tidak memperoleh predikat sangat baik' },
      { label: 'B', text: 'Jika realisasi anggaran tidak mencapai 95%, maka unit kerja tidak memperoleh predikat sangat baik' },
      { label: 'C', text: 'Realisasi anggaran tidak mencapai 95% atau unit kerja memperoleh predikat sangat baik' },
      { label: 'D', text: 'Jika unit kerja memperoleh predikat sangat baik, maka realisasi anggaran mencapai 95%' },
      { label: 'E', text: 'Realisasi anggaran mencapai 95% atau unit kerja tidak memperoleh predikat sangat baik' },
    ],
    correctLabel: 'C',
    fastTrick: 'Rumus wajib: (P -> Q) ekuivalen dengan (~P atau Q). Jangan tertukar dengan negasinya (P dan ~Q)!',
    explanation:
      'Dalam logika proposisional, implikasi P -> Q selalu ekuivalen dengan disjungsi ~P v Q ("tidak P atau Q") dan kontraposisinya (~Q -> ~P). Opsi A adalah negasi, opsi B invers, dan opsi D konvers.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-5',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Ingkaran Implikasi Majemuk ~(P -> Q)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Negasi Implikasi (~(P -> Q) === P dan ~Q)',
    mnemonic: 'INGKAR JIKA-MAKA = Depan TETAP + kata DAN/TETAPI + Belakang INGKAR!',
    type: 'mcq',
    prompt:
      'Ingkaran (negasi) yang tepat dari pernyataan: "Jika pegawai menyelesaikan diklat teknis dan lulus uji kompetensi, maka pegawai mendapat sertifikat fungsional" adalah:',
    options: [
      { label: 'A', text: 'Pegawai menyelesaikan diklat teknis dan lulus uji kompetensi, tetapi tidak mendapat sertifikat fungsional' },
      { label: 'B', text: 'Jika pegawai tidak menyelesaikan diklat teknis atau tidak lulus uji kompetensi, maka pegawai tidak mendapat sertifikat fungsional' },
      { label: 'C', text: 'Pegawai tidak menyelesaikan diklat teknis atau tidak lulus uji kompetensi, tetapi mendapat sertifikat fungsional' },
      { label: 'D', text: 'Pegawai tidak menyelesaikan diklat teknis dan tidak mendapat sertifikat fungsional' },
      { label: 'E', text: 'Jika pegawai tidak mendapat sertifikat fungsional, maka pegawai tidak menyelesaikan diklat teknis' },
    ],
    correctLabel: 'A',
    fastTrick: 'Negasi "Jika P maka Q" BUKAN kalimat "Jika... maka..." lagi, melainkan "P dan/tetapi ~Q"!',
    explanation:
      'Negasi dari ((A dan B) -> C) adalah (A dan B) dan ~C. Artinya syarat depan terpenuhi penuh (selesai diklat dan lulus uji kompetensi), tetapi konsekuensi belakang tidak terjadi (tidak mendapat sertifikat fungsional).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-6',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Analogi Kalimat (Perancang - Cetak Biru - Pelaksana)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analogi Kalimat S-P-O Searah',
    mnemonic: 'COCOKKAN PERAN & URUTAN = [Perancang] buat [pola/skenario] sebelum [pelaksana] wujudkan [karya]!',
    type: 'mcq',
    prompt:
      'Kalimat yang memiliki pola hubungan paling setara dengan kalimat: "Arsitek merancang denah bangunan sebelum kontraktor membangun gedung" adalah:',
    options: [
      { label: 'A', text: 'Penonton membeli tiket bioskop sebelum sutradara menulis skenario film' },
      { label: 'B', text: 'Nelayan menjual ikan segar di pasar sebelum perahu berlayar ke laut' },
      { label: 'C', text: 'Koreografer menyusun pola gerak sebelum penari menampilkan tarian' },
      { label: 'D', text: 'Hakim membacakan putusan pengadilan sebelum jaksa menyusun dakwaan' },
      { label: 'E', text: 'Pasien meminum obat antibiotik sebelum dokter mendiagnosis penyakit' },
    ],
    correctLabel: 'C',
    fastTrick: 'Cek arah waktu & peran: Arsitek (perancang) -> denah (rancangan) -> Kontraktor -> gedung (karya) === Koreografer -> pola gerak -> Penari -> tarian!',
    explanation:
      'Opsi C memiliki kesetaraan sempurna baik dari relasi profesi-produk maupun urutan kronologis: perancang membuat rancangan (arsitek-denah / koreografer-pola gerak) sebelum pelaksana mewujudkannya (kontraktor-gedung / penari-tarian).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-7',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Analogi Kalimat (Tindakan Preventif - Tujuan - Ancaman)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analogi Kalimat S-P-O Searah',
    mnemonic: 'PREVENTIF-TUJUAN-HINDAR = [Pencegahan] untuk [proteksi] agar terhindar dari [ancaman]!',
    type: 'mcq',
    prompt:
      'Kalimat yang memiliki pola hubungan paling sejajar dengan kalimat: "Vaksinasi dilakukan untuk memperkuat imunitas tubuh agar terhindar dari infeksi berat" adalah:',
    options: [
      { label: 'A', text: 'Pemadaman dilakukan untuk menyalakan api agar terhindar dari asap tebal' },
      { label: 'B', text: 'Banjir terjadi untuk meluapkan sungai agar terhindar dari musim kemarau' },
      { label: 'C', text: 'Pencurian dilakukan untuk merusak kunci agar terhindar dari penjagaan ketat' },
      { label: 'D', text: 'Audit investigatif dilakukan setelah kerugian terjadi agar terhindar dari laporan keuangan' },
      { label: 'E', text: 'Enkripsi diterapkan untuk melindungi keamanan data agar terhindar dari pencurian informasi' },
    ],
    correctLabel: 'E',
    fastTrick: 'Vaksinasi (preventif) -> kuatkan imunitas -> hindari infeksi berat === Enkripsi (preventif) -> lindungi data -> hindari pencurian informasi.',
    explanation:
      'Opsi E mempertahankan struktur sebab-tujuan preventif secara utuh: tindakan pencegahan (enkripsi/vaksinasi) bertujuan memperkuat pertahanan (keamanan data/imunitas tubuh) guna menghindari risiko fatal (pencurian informasi/infeksi berat).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-8',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Penalaran Analitis (Urutan Presentasi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analitis Urutan Linear (Blok Pasangan & Posisi Kunci)',
    mnemonic: 'IKAT BLOK + KUNCI UJUNG = Buat slot 1-2-3-4-5, kunci E=5, ikat blok [C-A]!',
    type: 'mcq',
    prompt:
      'Lima tim inovasi (A, B, C, D, dan E) akan melakukan presentasi secara bergiliran dari urutan ke-1 hingga ke-5 dengan ketentuan berikut: (1) Tim C tampil tepat sebelum Tim A; (2) Tim E tampil pada urutan ke-5; (3) Tim D dan Tim C sama-sama tampil lebih awal daripada Tim B; (4) Tim B tidak tampil tepat bersebelahan dengan Tim D, dan Tim D tidak berada pada urutan ke-3. Tim manakah yang tampil pada urutan ke-3?',
    options: [
      { label: 'A', text: 'Tim C' },
      { label: 'B', text: 'Tim A' },
      { label: 'C', text: 'Tim B' },
      { label: 'D', text: 'Tim D' },
      { label: 'E', text: 'Tim E' },
    ],
    correctLabel: 'B',
    fastTrick: 'E=5. Blok [C,A] dan D harus sebelum B -> maka B wajib di posisi 4! Karena D tidak boleh di posisi 3 (dan tidak bersebelahan dengan B=4), maka D=1, C=2, A=3, B=4, E=5.',
    explanation:
      'Kunci E di urutan 5. Karena D dan C tampil sebelum B, serta A tepat setelah C (blok C-A), satu-satunya posisi yang memuat D, C, A sebelum B adalah B di urutan 4. Karena D tidak bersebelahan dengan B (bukan urutan 3), maka D di urutan 1, blok C-A di urutan 2-3. Susunan tunggal: 1=D, 2=C, 3=A, 4=B, 5=E. Jadi urutan ke-3 adalah Tim A.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-9',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Penalaran Analitis (Kombinasi Tim Bersyarat)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analitis Seleksi Kombinasi Bersyarat (If-Then Rules)',
    mnemonic: 'MULAI DARI SYARAT KONDISI SOAL -> RANTAIKAN IMPLIKASI & KONTRAPOSISI!',
    type: 'mcq',
    prompt:
      'Dari 3 auditor senior (P, Q, R) dan 3 auditor junior (S, T, U), akan dibentuk sebuah tim pemeriksaan beranggotakan 4 orang dengan syarat: (1) Tim terdiri atas tepat 2 senior dan 2 junior; (2) Jika P terpilih, maka T tidak boleh terpilih; (3) Q dan U harus selalu bersama (keduanya terpilih atau keduanya tidak terpilih); (4) Jika S tidak terpilih, maka R wajib terpilih. Apabila R tidak terpilih dalam tim, siapakah keempat anggota tim tersebut?',
    options: [
      { label: 'A', text: 'P, Q, T, dan U' },
      { label: 'B', text: 'P, Q, S, dan T' },
      { label: 'C', text: 'Q, R, S, dan U' },
      { label: 'D', text: 'P, Q, S, dan U' },
      { label: 'E', text: 'P, R, S, dan U' },
    ],
    correctLabel: 'D',
    fastTrick: 'R tidak ikut -> 2 senior wajib P & Q! P ikut -> T gugur! Q ikut -> U wajib ikut! Kontraposisi syarat 4 (~R -> S) -> S wajib ikut! Tim = {P, Q, S, U}.',
    explanation:
      'Karena R tidak terpilih dan dibutuhkan 2 senior, maka P dan Q wajib terpilih. Dari syarat (2), P terpilih membuat T gugur. Dari syarat (3), Q terpilih membuat U wajib ikut. Dari kontraposisi syarat (4), karena R tidak terpilih maka S wajib terpilih. Jadi anggota tim secara unik adalah P, Q, S, dan U.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-10',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Verbal: Penalaran Analitis (Jadwal Dinas Mingguan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analitis Penjadwalan Hari (Senin-Jumat)',
    mnemonic: 'PETAKAN 5 HARI -> KUNCI HARI PASTI -> PASANG PASANGAN BERJARAK & BERURUTAN!',
    type: 'mcq',
    prompt:
      'Lima agenda pengawasan (Audit, Reviu, Evaluasi, Pemantauan, dan Konsultasi) dijadwalkan dari hari Senin hingga Jumat dengan satu agenda setiap harinya. Ketentuan jadwal: (1) Konsultasi dilaksanakan pada hari Selasa; (2) Audit dilaksanakan tepat dua hari sebelum Evaluasi; (3) Reviu dilaksanakan tepat sehari setelah Pemantauan. Agenda apakah yang dilaksanakan pada hari Kamis?',
    options: [
      { label: 'A', text: 'Pemantauan' },
      { label: 'B', text: 'Evaluasi' },
      { label: 'C', text: 'Audit' },
      { label: 'D', text: 'Reviu' },
      { label: 'E', text: 'Konsultasi' },
    ],
    correctLabel: 'A',
    fastTrick: 'Selasa=Konsultasi. Jarak +2 untuk (Audit, Evaluasi) hanya bisa Senin-Rabu atau Rabu-Jumat. Jika Rabu-Jumat, sisa Senin & Kamis (tidak berurutan untuk Pemantauan-Reviu!). Maka wajib Audit=Senin, Evaluasi=Rabu, Pemantauan=Kamis, Reviu=Jumat!',
    explanation:
      'Letakkan Konsultasi di Selasa (hari ke-2). Agar pasangan berurutan (Pemantauan, Reviu) tetap memiliki dua hari berturut-turut, pasangan berjarak dua hari (Audit, Evaluasi) harus di Senin (1) dan Rabu (3), menyisakan Kamis (4) untuk Pemantauan dan Jumat (5) untuk Reviu.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },

  // --- TIU NUMERIK (21 SOAL: s3-tiu-11 .. s3-tiu-31) ---
  {
    id: 's3-tiu-11',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Kombinasi Pemilihan Tim (FR 2024)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Kombinasi (Urutan Tidak Diperhatikan -> C(n,r))',
    mnemonic: 'TIM TANPA JABATAN = KOMBINASI! C(n,r) = n! / (r!(n-r)!), kata "DAN" = DIKALI!',
    type: 'mcq',
    prompt:
      'Dari 6 auditor pria dan 4 auditor wanita, akan dibentuk sebuah tim tugas lapangan yang beranggotakan 3 auditor pria dan 2 auditor wanita. Banyak cara berbeda untuk membentuk tim tersebut adalah:',
    options: [
      { label: 'A', text: '26 cara' },
      { label: 'B', text: '60 cara' },
      { label: 'C', text: '120 cara' },
      { label: 'D', text: '240 cara' },
      { label: 'E', text: '720 cara' },
    ],
    correctLabel: 'C',
    fastTrick: 'C(6,3) = (6x5x4)/(3x2x1) = 20; C(4,2) = (4x3)/(2x1) = 6. Kata "dan" dikali: 20 x 6 = 120 cara!',
    explanation:
      'Pemilihan anggota tim tanpa jabatan berbeda menggunakan Kombinasi: C(6,3) x C(4,2) = 20 x 6 = 120 cara.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-12',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Permutasi Susunan Jabatan (FR 2024)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Permutasi (Urutan/Jabatan Berbeda -> P(n,r))',
    mnemonic: 'ADA JABATAN (Ketua-Sekretaris-Bendahara) = PERMUTASI! Langsung kalikan mundur r slot!',
    type: 'mcq',
    prompt:
      'Dari 7 kandidat pegawai teladan, akan dipilih 3 orang untuk menduduki jabatan berbeda yaitu Ketua, Sekretaris, dan Bendahara panitia peringatan HUT instansi. Banyak susunan pengurus berbeda yang mungkin terbentuk adalah:',
    options: [
      { label: 'A', text: '21 susunan' },
      { label: 'B', text: '35 susunan' },
      { label: 'C', text: '105 susunan' },
      { label: 'D', text: '180 susunan' },
      { label: 'E', text: '210 susunan' },
    ],
    correctLabel: 'E',
    fastTrick: '3 jabatan berbeda dari 7 kandidat = P(7,3) = 7 x 6 x 5 = 210 susunan (jangan dibagi 3! seperti kombinasi).',
    explanation:
      'Karena posisi Ketua, Sekretaris, dan Bendahara memperhatikan urutan/jabatan, digunakan kaidah permutasi: P(7,3) = 7! / 4! = 7 x 6 x 5 = 210 susunan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-13',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Peluang Pengambilan Sekaligus (FR 2024)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Peluang Kombinasi P(A) = n(A) / n(S)',
    mnemonic: 'AMBIL SEKALIGUS = C(target, k) / C(total, k)!',
    type: 'mcq',
    prompt:
      'Sebuah kotak undian berisi 5 bola merah dan 3 bola putih yang identik ukurannya. Apabila diambil 2 bola sekaligus secara acak dari dalam kotak, peluang terambilnya kedua bola berwarna merah adalah:',
    options: [
      { label: 'A', text: '5/28' },
      { label: 'B', text: '5/14' },
      { label: 'C', text: '3/14' },
      { label: 'D', text: '1/4' },
      { label: 'E', text: '15/28' },
    ],
    correctLabel: 'B',
    fastTrick: 'C(5,2) / C(8,2) = 10 / 28 = 5/14. Atau kali bertahap tanpa pengembalian: (5/8) x (4/7) = 20/56 = 5/14!',
    explanation:
      'Total bola = 8. Banyak cara mengambil 2 bola merah = C(5,2) = 10. Total ruang sampel = C(8,2) = 28. Maka peluangnya adalah 10/28 = 5/14.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-14',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Aljabar Cepat Identitas Kuadrat',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Aljabar Cepat (a+b)^2 - (a-b)^2 = 4ab',
    mnemonic: '(a+b)^2 - (a-b)^2 = 4ab! Jangan pernah hitung kuadratnya secara manual!',
    type: 'mcq',
    prompt:
      'Nilai dari ((135 + 65)^2 - (135 - 65)^2) / (27 x 13) adalah:',
    options: [
      { label: 'A', text: '100' },
      { label: 'B', text: '50' },
      { label: 'C', text: '75' },
      { label: 'D', text: '125' },
      { label: 'E', text: '200' },
    ],
    correctLabel: 'A',
    fastTrick: 'Pembilang = 4 x 135 x 65. Coret langsung dengan penyebut: 135/27 = 5 dan 65/13 = 5. Jadi 4 x 5 x 5 = 100!',
    explanation:
      'Gunakan identitas aljabar (a+b)^2 - (a-b)^2 = 4ab dengan a = 135 dan b = 65. Diperoleh (4 x 135 x 65) / (27 x 13) = 4 x (135/27) x (65/13) = 4 x 5 x 5 = 100.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-15',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Sistem Persamaan Linear Dua Variabel (SPLDV)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola SPLDV Eliminasi Cepat Harga Barang',
    mnemonic: 'ELIMINASI SATU VARIABEL -> SUBSTITUSI -> HITUNG TARGET!',
    type: 'mcq',
    prompt:
      'Untuk kebutuhan operasional kantor, harga 3 rim kertas HVS dan 2 pak map adalah Rp175.000, sedangkan harga 2 rim kertas HVS dan 5 pak map adalah Rp190.000. Jika unit kerja membeli 4 rim kertas HVS dan 3 pak map, total biaya yang harus dibayar adalah:',
    options: [
      { label: 'A', text: 'Rp215.000' },
      { label: 'B', text: 'Rp225.000' },
      { label: 'C', text: 'Rp235.000' },
      { label: 'D', text: 'Rp240.000' },
      { label: 'E', text: 'Rp250.000' },
    ],
    correctLabel: 'D',
    fastTrick: '3x+2y=175 (kali 2 -> 6x+4y=350), 2x+5y=190 (kali 3 -> 6x+15y=570). Kurangkan: 11y=220 -> y=20 ribu, x=45 ribu. Maka 4(45)+3(20) = 180+60 = Rp240.000!',
    explanation:
      'Misalkan x = harga 1 rim kertas dan y = harga 1 pak map (dalam ribuan). Dari 3x + 2y = 175 dan 2x + 5y = 190, eliminasi x menghasilkan 11y = 220 sehingga y = 20 (Rp20.000) dan x = (175 - 40)/3 = 45 (Rp45.000). Total 4x + 3y = 4(45.000) + 3(20.000) = Rp240.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-16',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: SPLDV Perbandingan Umur',
    frYear: 'FR 2022-2025',
    patternName: 'Pola SPLDV Umur (Masa Lalu & Masa Depan)',
    mnemonic: 'SELISIH UMUR SELALU TETAP! Tulis dua persamaan terhadap usia sekarang (R dan D).',
    type: 'mcq',
    prompt:
      'Lima tahun yang lalu, usia Raka sama dengan 3 kali usia Dimas. Lima tahun yang akan datang, usia Raka menjadi 2 kali usia Dimas. Jumlah usia Raka dan Dimas saat ini adalah:',
    options: [
      { label: 'A', text: '40 tahun' },
      { label: 'B', text: '45 tahun' },
      { label: 'C', text: '50 tahun' },
      { label: 'D', text: '55 tahun' },
      { label: 'E', text: '60 tahun' },
    ],
    correctLabel: 'C',
    fastTrick: 'R - 5 = 3(D - 5) => R = 3D - 10. R + 5 = 2(D + 5) => R = 2D + 5. Samakan: 3D - 10 = 2D + 5 => D = 15, R = 35. Jumlah = 35 + 15 = 50 tahun!',
    explanation:
      'Dari persamaan (1) R - 5 = 3D - 15 -> R = 3D - 10, dan persamaan (2) R + 5 = 2D + 10 -> R = 2D + 5. Maka 3D - 10 = 2D + 5 menghasilkan D = 15 tahun dan R = 35 tahun. Jumlah usia saat ini = 35 + 15 = 50 tahun.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-17',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Kuantitatif X vs Y (Pecahan Persen & Akar)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Perbandingan Kuantitatif X vs Y (Pecahan Istimewa)',
    mnemonic: '37,5% = 3/8! Hafalkan kelipatan 12,5% = 1/8 agar hitung X dalam 3 detik!',
    type: 'mcq',
    prompt:
      'Diketahui X = 37,5% dari 64 dan Y = akar(144) + 3^2. Hubungan kuantitatif yang tepat antara X dan Y adalah:',
    options: [
      { label: 'A', text: 'X > Y' },
      { label: 'B', text: 'X < Y' },
      { label: 'C', text: 'X = Y' },
      { label: 'D', text: '2X = 3Y' },
      { label: 'E', text: 'Hubungan antara X dan Y tidak dapat ditentukan' },
    ],
    correctLabel: 'A',
    fastTrick: 'X = (3/8) x 64 = 24. Y = 12 + 9 = 21. Jelas X > Y (24 > 21, dan 2X=48 != 3Y=63).',
    explanation:
      'Karena 37,5% = 3/8, maka X = (3/8) x 64 = 24. Sementara Y = akar(144) + 9 = 12 + 9 = 21. Dengan demikian X > Y.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-18',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Kuantitatif P vs Q (Analisis Tanda)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Perbandingan Kuantitatif Analisis Tanda Variabel',
    mnemonic: 'PANGKAT GENAP SELALU POSITIF! Cek tanda (+) vs (-) sebelum uji angka!',
    type: 'mcq',
    prompt:
      'Diketahui a dan b adalah bilangan bulat yang memenuhi pertidaksamaan a < 0 < b. Jika P = (a^2) x b dan Q = a x (b^2), maka hubungan yang PASTI benar antara P dan Q adalah:',
    options: [
      { label: 'A', text: 'P < Q' },
      { label: 'B', text: 'P > Q' },
      { label: 'C', text: 'P = Q' },
      { label: 'D', text: 'P + Q = 0' },
      { label: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctLabel: 'B',
    fastTrick: 'a negatif, b positif -> a^2 positif, b^2 positif. Maka P = (+)x(+) > 0, sedangkan Q = (-)x(+) < 0. Bilangan positif PASTI lebih besar dari negatif: P > Q!',
    explanation:
      'Karena a < 0 dan b > 0, maka a^2 > 0 dan b^2 > 0. Akibatnya P = a^2 . b selalu bernilai positif (> 0), sedangkan Q = a . b^2 selalu bernilai negatif (< 0). Jadi pasti P > Q.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-19',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Persentase Kenaikan & Penurunan Berturut',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Perubahan Persentase Gabungan (a + b + ab/100)',
    mnemonic: 'UBAH LUAS/HARGA = a + b + (a x b)/100 (Naik = +, Turun = -)!',
    type: 'mcq',
    prompt:
      'Sebuah ruang arsip berbentuk persegi panjang akan direnovasi sehingga panjangnya ditambah 20%, sedangkan lebarnya dikurangi 15%. Persentase perubahan luas ruang arsip tersebut dibanding luas semula adalah:',
    options: [
      { label: 'A', text: 'Berkurang 5%' },
      { label: 'B', text: 'Berkurang 2%' },
      { label: 'C', text: 'Tetap (0%)' },
      { label: 'D', text: 'Bertambah 2%' },
      { label: 'E', text: 'Bertambah 5%' },
    ],
    correctLabel: 'D',
    fastTrick: 'Rumus kilat: +20 + (-15) + (20 x -15)/100 = +5 - 3 = +2% (bertambah 2%). Atau cek 1,20 x 0,85 = 1,02!',
    explanation:
      'Misalkan luas awal 100%. Setelah panjang menjadi 120% (1,2) dan lebar menjadi 85% (0,85), luas baru = 1,2 x 0,85 = 1,02 atau 102% dari luas awal, berarti bertambah 2%.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-20',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Mencari Harga Awal Sebelum Kenaikan Persentase',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Persentase Mundur (Harga Awal = Harga Akhir / (1 + %naik))',
    mnemonic: 'CARI HARGA AWAL = DIBAGI (100% + %naik), JANGAN DIKURANGI % DARI HARGA AKHIR!',
    type: 'mcq',
    prompt:
      'Setelah mengalami kenaikan harga sebesar 25%, harga satu unit proyektor kantor menjadi Rp6.000.000. Harga proyektor tersebut sebelum mengalami kenaikan adalah:',
    options: [
      { label: 'A', text: 'Rp4.500.000' },
      { label: 'B', text: 'Rp4.600.000' },
      { label: 'C', text: 'Rp4.750.000' },
      { label: 'D', text: 'Rp5.000.000' },
      { label: 'E', text: 'Rp4.800.000' },
    ],
    correctLabel: 'E',
    fastTrick: '125% = 5/4 -> Harga awal = 6.000.000 x (4/5) = Rp4.800.000! (Awas jebakan opsi A: 75% x 6 juta = 4,5 juta itu SALAH!).',
    explanation:
      'Harga akhir adalah 100% + 25% = 125% (5/4) dari harga awal. Maka harga awal = Rp6.000.000 / 1,25 = Rp6.000.000 x 4/5 = Rp4.800.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-21',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Bruto, Neto, dan Tara (Harga per Kg Neto)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Aritmetika Sosial Bruto-Neto-Tara',
    mnemonic: 'B = N + T (Bruto = Neto + Tara; Tara dihitung dari % Bruto!)',
    type: 'mcq',
    prompt:
      'Koperasi pegawai membeli 5 karung beras dengan bruto masing-masing 50 kg dan tara 2%. Apabila total harga beli seluruh beras tersebut adalah Rp3.430.000, maka harga beli per kilogram neto beras adalah:',
    options: [
      { label: 'A', text: 'Rp13.500' },
      { label: 'B', text: 'Rp13.720' },
      { label: 'C', text: 'Rp14.000' },
      { label: 'D', text: 'Rp14.250' },
      { label: 'E', text: 'Rp14.500' },
    ],
    correctLabel: 'C',
    fastTrick: 'Bruto total = 5 x 50 = 250 kg. Tara = 2% x 250 = 5 kg -> Neto = 245 kg. Harga/kg neto = 3.430.000 / 245 = Rp14.000!',
    explanation:
      'Bruto total = 5 x 50 kg = 250 kg. Tara = 2% x 250 kg = 5 kg. Neto total = 250 - 5 = 245 kg. Harga beli per kg neto = Rp3.430.000 / 245 = Rp14.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-22',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Bruto-Neto-Tara & Persentase Keuntungan',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Aritmetika Sosial Bruto-Neto-Tara',
    mnemonic: 'CARI NETO DULU -> HITUNG MODAL PER KG NETO -> %UNTUNG = (UNTUNG / MODAL) x 100%',
    type: 'mcq',
    prompt:
      'Seorang pedagang membeli 1 peti buah dengan bruto 40 kg dan tara 5% seharga Rp456.000. Jika seluruh buah bersih (neto) habis terjual dengan harga Rp15.000 per kg, persentase keuntungan yang diperoleh pedagang tersebut adalah:',
    options: [
      { label: 'A', text: '20%' },
      { label: 'B', text: '25%' },
      { label: 'C', text: '28%' },
      { label: 'D', text: '30%' },
      { label: 'E', text: '31,5%' },
    ],
    correctLabel: 'B',
    fastTrick: 'Tara = 5% x 40 = 2 kg -> Neto = 38 kg. Modal/kg = 456.000 / 38 = Rp12.000. Jual Rp15.000 -> untung Rp3.000/kg -> 3/12 = 1/4 = 25%!',
    explanation:
      'Tara = 5% x 40 kg = 2 kg, sehingga neto = 38 kg. Harga beli per kg neto = Rp456.000 / 38 = Rp12.000. Keuntungan per kg = Rp15.000 - Rp12.000 = Rp3.000. Persentase untung = (3.000 / 12.000) x 100% = 25%.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-23',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Aritmetika Sosial (Bunga Tunggal & Cicilan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Bunga Tunggal & Angsuran Bulanan',
    mnemonic: 'BUNGA = (Bulan/12) x %Bunga/thn x Pokok -> ANGSURAN = (Pokok + Bunga) / Bulan!',
    type: 'mcq',
    prompt:
      'Pak Ardi meminjam dana di koperasi pegawai sebesar Rp12.000.000 dengan bunga tunggal 10% per tahun dan diangsur sama besar setiap bulan selama 15 bulan. Besar angsuran yang harus dibayar Pak Ardi setiap bulan adalah:',
    options: [
      { label: 'A', text: 'Rp900.000' },
      { label: 'B', text: 'Rp880.000' },
      { label: 'C', text: 'Rp920.000' },
      { label: 'D', text: 'Rp950.000' },
      { label: 'E', text: 'Rp1.000.000' },
    ],
    correctLabel: 'A',
    fastTrick: 'Bunga 12 bulan = 10% x 12 jt = 1,2 jt -> 15 bulan (1,25 thn) = 1,5 jt. Total = 13,5 jt / 15 bln = Rp900.000/bulan!',
    explanation:
      'Bunga selama 15 bulan = (15/12) x 10% x Rp12.000.000 = Rp1.500.000. Total pengembalian = Rp12.000.000 + Rp1.500.000 = Rp13.500.000. Angsuran per bulan = Rp13.500.000 / 15 = Rp900.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-24',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Aritmetika Sosial (Pajak Penghasilan & PTKP)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pajak Penghasilan (PPh atas PKP = Bruto - PTKP)',
    mnemonic: 'PAJAK DIHITUNG DARI PKP (Gaji Bruto - PTKP), BUKAN DARI TOTAL GAJI!',
    type: 'mcq',
    prompt:
      'Seorang pegawai memperoleh gaji bruto Rp8.500.000 per bulan. Jika besar penghasilan tidak kena pajak (PTKP) adalah Rp4.500.000 per bulan dan selebihnya dikenakan pajak penghasilan sebesar 5%, maka gaji bersih yang diterima pegawai tersebut setiap bulan adalah:',
    options: [
      { label: 'A', text: 'Rp8.075.000' },
      { label: 'B', text: 'Rp8.150.000' },
      { label: 'C', text: 'Rp8.250.000' },
      { label: 'D', text: 'Rp8.300.000' },
      { label: 'E', text: 'Rp8.350.000' },
    ],
    correctLabel: 'D',
    fastTrick: 'PKP = 8,5 jt - 4,5 jt = 4 jt. Pajak = 5% x 4 jt = Rp200.000. Gaji bersih = 8.500.000 - 200.000 = Rp8.300.000!',
    explanation:
      'Penghasilan Kena Pajak (PKP) = Rp8.500.000 - Rp4.500.000 = Rp4.000.000. Pajak = 5% x Rp4.000.000 = Rp200.000. Maka gaji bersih = Rp8.500.000 - Rp200.000 = Rp8.300.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-25',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Kecepatan Rata-Rata Pulang-Pergi',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Kecepatan Rata-Rata Harmonik 2.V1.V2 / (V1 + V2)',
    mnemonic: 'V-RATA PP = (2 x V1 x V2) / (V1 + V2)! JANGAN PERNAH pakai (V1 + V2)/2!',
    type: 'mcq',
    prompt:
      'Tim survei berangkat dari Kota A menuju Kota B dengan kecepatan rata-rata 60 km/jam, lalu pulang kembali dari Kota B ke Kota A melewati rute yang sama dengan kecepatan rata-rata 40 km/jam. Kecepatan rata-rata seluruh perjalanan pulang-pergi tersebut adalah:',
    options: [
      { label: 'A', text: '45 km/jam' },
      { label: 'B', text: '46 km/jam' },
      { label: 'C', text: '48 km/jam' },
      { label: 'D', text: '50 km/jam' },
      { label: 'E', text: '52 km/jam' },
    ],
    correctLabel: 'C',
    fastTrick: 'V_rata = (2 x 60 x 40) / (60 + 40) = 4.800 / 100 = 48 km/jam! (Opsi D = 50 km/jam adalah jebakan rata-rata aritmetika!).',
    explanation:
      'Karena jarak pergi dan jarak pulang sama, kecepatan rata-rata menggunakan rata-rata harmonik: V_rata = (2 . V1 . V2) / (V1 + V2) = (2 x 60 x 40) / 100 = 48 km/jam.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-26',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Kecepatan Rata-Rata PP & Jarak Satu Arah',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Kecepatan Rata-Rata Harmonik 2.V1.V2 / (V1 + V2)',
    mnemonic: 'JARAK 1 ARAH = (V1 x V2 x W_total) / (V1 + V2) = setengah dari (V_rata_PP x W_total)!',
    type: 'mcq',
    prompt:
      'Seorang kurir mengantar dokumen dari kantor pusat ke kantor cabang dengan kecepatan 30 km/jam, lalu langsung kembali melewati rute yang sama dengan kecepatan 45 km/jam. Jika total waktu tempuh pulang-pergi adalah 5 jam, jarak antara kantor pusat dan kantor cabang adalah:',
    options: [
      { label: 'A', text: '75 km' },
      { label: 'B', text: '80 km' },
      { label: 'C', text: '120 km' },
      { label: 'D', text: '180 km' },
      { label: 'E', text: '90 km' },
    ],
    correctLabel: 'E',
    fastTrick: 'Jarak 1 arah = (30 x 45 x 5) / (30 + 45) = (30 x 45 x 5) / 75 = 90 km! Cek balik: 90/30 (3 jam) + 90/45 (2 jam) = 5 jam. Pas!',
    explanation:
      'Kecepatan rata-rata PP = (2 x 30 x 45) / (30 + 45) = 2.700 / 75 = 36 km/jam. Total jarak PP = 36 x 5 = 180 km, sehingga jarak satu arah adalah 180 / 2 = 90 km.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-27',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Kerja Bersama 3 Mesin (1/T = 1/A + 1/B + 1/C)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Kerja Bersama (Harmonik 1/T = 1/A + 1/B + 1/C)',
    mnemonic: 'KERJA BARENG = JUMLAHKAN KECEPATAN (1/T = 1/A + 1/B + 1/C), lalu BALIK pecahannya!',
    type: 'mcq',
    prompt:
      'Mesin cetak A dapat menggandakan seluruh berkas ujian dalam waktu 12 jam, mesin B dalam waktu 15 jam, dan mesin C dalam waktu 20 jam. Jika ketiga mesin dijalankan bersama-sama, waktu yang dibutuhkan untuk menyelesaikan seluruh berkas tersebut adalah:',
    options: [
      { label: 'A', text: '4 jam' },
      { label: 'B', text: '5 jam' },
      { label: 'C', text: '6 jam' },
      { label: 'D', text: '7,5 jam' },
      { label: 'E', text: '10 jam' },
    ],
    correctLabel: 'B',
    fastTrick: 'KPK(12,15,20) = 60. Kecepatan: A=5, B=4, C=3 -> total = 12 unit/jam. Waktu = 60 / 12 = 5 jam!',
    explanation:
      'Gunakan rumus kerja bersama: 1/T = 1/12 + 1/15 + 1/20 = (5 + 4 + 3)/60 = 12/60 = 1/5. Maka T = 5 jam.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-28',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Proyek Berhenti & Tambahan Pekerja',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Proyek Berhenti (Tambahan Pekerja)',
    mnemonic: 'TAMBAHAN = (Pekerja Awal x Hari Berhenti) / Sisa Hari Efektif!',
    type: 'mcq',
    prompt:
      'Pembangunan jembatan penghubung desa ditargetkan selesai dalam 50 hari oleh 20 pekerja. Setelah dikerjakan selama 14 hari, pekerjaan terpaksa terhenti selama 6 hari akibat banjir bandang. Agar jembatan tetap selesai tepat waktu, banyak pekerja tambahan yang diperlukan adalah:',
    options: [
      { label: 'A', text: '4 pekerja' },
      { label: 'B', text: '5 pekerja' },
      { label: 'C', text: '6 pekerja' },
      { label: 'D', text: '8 pekerja' },
      { label: 'E', text: '24 pekerja' },
    ],
    correctLabel: 'A',
    fastTrick: 'Sisa hari efektif = 50 - 14 - 6 = 30 hari. Tambahan = (20 x 6) / 30 = 120 / 30 = 4 pekerja! (Opsi E = 24 adalah TOTAL pekerja, bukan tambahan!).',
    explanation:
      'Sisa hari normal = 50 - 14 = 36 hari. Sisa hari efektif = 36 - 6 = 30 hari. Total pekerja dibutuhkan = (20 x 36) / 30 = 24 pekerja. Jadi tambahan pekerja = 24 - 20 = 4 pekerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-29',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Deret Angka Bertingkat Dua',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Deret Bertingkat (Beda Tingkat 2 Konstan)',
    mnemonic: 'DERET NAIK HALUS = CEK SELISIH TINGKAT 1 DULU (+3, +6, +9, +12, +15, +18)!',
    type: 'mcq',
    prompt:
      'Angka yang tepat untuk melanjutkan barisan bilangan 4, 7, 13, 22, 34, 49, ... adalah:',
    options: [
      { label: 'A', text: '61' },
      { label: 'B', text: '64' },
      { label: 'C', text: '66' },
      { label: 'D', text: '67' },
      { label: 'E', text: '70' },
    ],
    correctLabel: 'D',
    fastTrick: 'Selisih berturut-turut: +3, +6, +9, +12, +15 (kelipatan 3). Langkah berikutnya +18 -> 49 + 18 = 67!',
    explanation:
      'Pola selisih antar suku membentuk barisan aritmetika dengan beda +3: 4(+3)=7, 7(+6)=13, 13(+9)=22, 22(+12)=34, 34(+15)=49. Suku berikutnya = 49 + 18 = 67.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-30',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Deret Angka Operasi Bergantian (2 Suku)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Deret Operasi Bergantian (Kali - Kurang)',
    mnemonic: 'NAIK TAJAM LALU TURUN KECIL = Cek pola operasi bergantian (x2, -3)!',
    type: 'mcq',
    prompt:
      'Dua bilangan yang tepat untuk melengkapi barisan 5, 10, 7, 14, 11, 22, 19, ..., ... adalah:',
    options: [
      { label: 'A', text: '36 dan 33' },
      { label: 'B', text: '38 dan 34' },
      { label: 'C', text: '35 dan 32' },
      { label: 'D', text: '40 dan 37' },
      { label: 'E', text: '38 dan 35' },
    ],
    correctLabel: 'E',
    fastTrick: 'Pola: x2, -3, x2, -3, x2, -3 -> selanjutnya 19 x 2 = 38, lalu 38 - 3 = 35!',
    explanation:
      'Setiap langkah bergantian antara dikali 2 dan dikurangi 3: 5(x2)=10, 10(-3)=7, 7(x2)=14, 14(-3)=11, 11(x2)=22, 22(-3)=19. Maka dua suku berikutnya adalah 19 x 2 = 38 dan 38 - 3 = 35.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-31',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Numerik: Deret Huruf Pola Lompatan Meningkat',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Deret Huruf (Konversi Indeks Alfabet E-J-O-T-Y)',
    mnemonic: 'EJOTY = 5-10-15-20-25! Ubah huruf ke angka lalu cek selisih +1, +2, +3, +4, +5, +6!',
    type: 'mcq',
    prompt:
      'Dua huruf yang tepat untuk melanjutkan barisan huruf B, C, E, H, L, ..., ... adalah:',
    options: [
      { label: 'A', text: 'Q dan W' },
      { label: 'B', text: 'P dan V' },
      { label: 'C', text: 'Q dan V' },
      { label: 'D', text: 'R dan X' },
      { label: 'E', text: 'P dan W' },
    ],
    correctLabel: 'A',
    fastTrick: 'Ubah ke angka: B(2), C(3), E(5), H(8), L(12). Beda: +1, +2, +3, +4 -> berikutnya +5 = 17 (Q), lalu +6 = 23 (W)!',
    explanation:
      'Konversi posisi alfabet: B=2, C=3 (+1), E=5 (+2), H=8 (+3), L=12 (+4). Pola selisih bertambah 1 setiap langkah, sehingga berikutnya 12 + 5 = 17 (Q) dan 17 + 6 = 23 (W).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },

  // --- TIU FIGURAL (4 SOAL: s3-tiu-32 .. s3-tiu-35) ---
  {
    id: 's3-tiu-32',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Figural: Serial Pergeseran Elemen (Grid 3x3)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Figural Serial (Tracking 2 Elemen Berlawanan Arah)',
    mnemonic: 'LACAK 1 PER 1 = Merah +2 CW di tepi luar, Hitam +1 CCW di tepi luar!',
    type: 'mcq',
    svgFigure: S3_FIGURAL_SERIAL_SVG,
    prompt:
      'Perhatikan serial gambar 1, 2, dan 3 pada kisi 3x3 di atas. Posisi lingkaran merah dan persegi hitam yang tepat untuk mengisi kotak ke-4 (?) adalah:',
    options: [
      { label: 'A', text: 'Lingkaran merah di kiri-tengah, persegi hitam di kanan-atas', svgFigure: optLegacyGrid3x3DotSquare([0, 1], [2, 0], 'Opsi A') },
      { label: 'B', text: 'Lingkaran merah di kiri-bawah, persegi hitam di tengah-atas', svgFigure: optLegacyGrid3x3DotSquare([0, 2], [1, 0], 'Opsi B') },
      { label: 'C', text: 'Lingkaran merah di kiri-bawah, persegi hitam di kanan-atas', svgFigure: optLegacyGrid3x3DotSquare([0, 2], [2, 0], 'Opsi C') },
      { label: 'D', text: 'Lingkaran merah di kiri-atas, persegi hitam di kanan-atas', svgFigure: optLegacyGrid3x3DotSquare([0, 0], [2, 0], 'Opsi D') },
      { label: 'E', text: 'Lingkaran merah di kiri-bawah, persegi hitam di kanan-bawah', svgFigure: optLegacyGrid3x3DotSquare([0, 2], [2, 2], 'Opsi E') },
    ],
    correctLabel: 'C',
    fastTrick: 'Merah loncat +2 petak tepi CW: Kiri-Atas -> Kanan-Atas -> Kanan-Bawah -> Kiri-Bawah! Hitam geser +1 petak tepi CCW: Tengah-Bawah -> Kanan-Bawah -> Kanan-Tengah -> Kanan-Atas!',
    explanation:
      'Pada 8 petak tepi luar kisi 3x3, lingkaran merah bergeser 2 langkah searah jarum jam (Kiri-Atas -> Kanan-Atas -> Kanan-Bawah -> Kiri-Bawah), sedangkan persegi hitam bergeser 1 langkah berlawanan arah jarum jam (Tengah-Bawah -> Kanan-Bawah -> Kanan-Tengah -> Kanan-Atas).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-33',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Figural: Analogi Pencerminan Horizontal & Pertukaran Skala',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Figural Analogi (Cermin Horizontal + Tukar Ukuran)',
    mnemonic: 'CERMIN-TUKAR = Balik Kiri-Kanan (horizontal) + yang Besar jadi Kecil & yang Kecil jadi Besar!',
    type: 'mcq',
    svgFigure: S3_FIGURAL_ANALOGY_SVG,
    prompt:
      'Perhatikan pola perubahan dari gambar pertama ke gambar kedua pada analogi figural di atas. Gambar yang tepat untuk melengkapi tanda tanya (?) mengikuti aturan transformasi yang sama terhadap gambar ketiga adalah:',
    options: [
      { label: 'A', text: 'Persegi merah kecil di kiri-bawah dan anak panah hitam besar menghadap kiri di kanan-atas', svgFigure: optLegacyMirrorScale({ squarePos: 'BL', squareBig: false, squareColor: '#A62626', arrowPos: 'TR', arrowBig: true, arrowDir: 'left', arrowColor: '#171A1F', label: 'Opsi A' }) },
      { label: 'B', text: 'Persegi merah besar di kanan-bawah dan anak panah hitam kecil menghadap kanan di kiri-atas', svgFigure: optLegacyMirrorScale({ squarePos: 'BR', squareBig: true, squareColor: '#A62626', arrowPos: 'TL', arrowBig: false, arrowDir: 'right', arrowColor: '#171A1F', label: 'Opsi B' }) },
      { label: 'C', text: 'Persegi merah besar di kiri-atas dan anak panah hitam kecil menghadap kiri di kanan-bawah', svgFigure: optLegacyMirrorScale({ squarePos: 'TL', squareBig: true, squareColor: '#A62626', arrowPos: 'BR', arrowBig: false, arrowDir: 'left', arrowColor: '#171A1F', label: 'Opsi C' }) },
      { label: 'D', text: 'Persegi merah besar di kiri-bawah dan anak panah hitam kecil menghadap kiri di kanan-atas', svgFigure: optLegacyMirrorScale({ squarePos: 'BL', squareBig: true, squareColor: '#A62626', arrowPos: 'TR', arrowBig: false, arrowDir: 'left', arrowColor: '#171A1F', label: 'Opsi D' }) },
      { label: 'E', text: 'Persegi hitam besar di kiri-bawah dan anak panah merah kecil menghadap kanan di kanan-atas', svgFigure: optLegacyMirrorScale({ squarePos: 'BL', squareBig: true, squareColor: '#171A1F', arrowPos: 'TR', arrowBig: false, arrowDir: 'right', arrowColor: '#A62626', label: 'Opsi E' }) },
    ],
    correctLabel: 'D',
    fastTrick: 'Cek 2 aturan A->B: (1) Cermin kiri-kanan (atas tetap atas, bawah tetap bawah, arah hadap berbalik); (2) Tukar ukuran (elemen merah membesar, elemen hitam mengecil). Terapkan ke C -> Persegi merah BESAR di kiri-bawah + panah hitam KECIL menghadap kiri di kanan-atas!',
    explanation:
      'Transformasi A ke B melakukan pencerminan horizontal (kiri bertukar dengan kanan, arah segitiga berbalik ke kiri, posisi vertikal tetap) sekaligus pertukaran skala (lingkaran merah kecil membesar, segitiga hitam besar mengecil). Diterapkan pada C, persegi merah di kanan-bawah berpindah ke kiri-bawah dan membesar, sedangkan panah hitam di kiri-atas berpindah ke kanan-atas, berbalik menghadap kiri, dan mengecil.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-34',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Figural: Ketidaksamaan (Rotasi vs Pencerminan Huruf R)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Figural Odd One Out (Rotasi Murni vs Mirror Flip)',
    mnemonic: 'PUTAR DI KEPALA -> Huruf R asimetris: 4 gambar hasil rotasi (0, 90, 180, 270 deg), 1 gambar TERBALIK CERMIN!',
    type: 'mcq',
    svgFigure: S3_FIGURAL_ODD_ONE_SVG,
    prompt:
      'Empat dari lima gambar huruf R asimetris bertitik merah di atas merupakan bangun identik yang hanya mengalami rotasi (perputaran) pada bidang datar. Satu gambar yang BERBEDA karena merupakan hasil pencerminan (mirror flip) adalah:',
    options: [
      { label: 'A', text: 'Gambar A', svgFigure: optLegacyOddR('rot0', 'Opsi A') },
      { label: 'B', text: 'Gambar B', svgFigure: optLegacyOddR('mirror', 'Opsi B') },
      { label: 'C', text: 'Gambar C', svgFigure: optLegacyOddR('rot90', 'Opsi C') },
      { label: 'D', text: 'Gambar D', svgFigure: optLegacyOddR('rot180', 'Opsi D') },
      { label: 'E', text: 'Gambar E', svgFigure: optLegacyOddR('rot270', 'Opsi E') },
    ],
    correctLabel: 'B',
    fastTrick: 'Bandingkan langsung A dan B: A adalah huruf R normal (lengkungan & kaki bertitik merah di kanan), sedangkan B adalah R terbalik menghadap kiri (pencerminan horizontal)! Gambar C (90 deg CW), D (180 deg), dan E (270 deg) semua rotasi murni dari A.',
    explanation:
      'Jika gambar A diputar 90 derajat searah jarum jam diperoleh C, diputar 180 derajat diperoleh D, dan diputar 270 derajat diperoleh E. Hanya Gambar B yang tidak dapat diperoleh melalui rotasi bidang datar karena telah dicerminkan secara horizontal.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tiu-35',
    examSet: 3,
    category: 'TIU',
    subtopic: 'Figural: Matriks 3x3 (Pengurangan Elemen per Baris)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Matriks 3x3 Pengurangan Himpunan (Kolom 1 - Kolom 2 = Kolom 3)',
    mnemonic: 'KOLOM 3 = SISA KOLOM 1 SETELAH DIHAPUS POSISI YANG MUNCUL DI KOLOM 2!',
    type: 'mcq',
    svgFigure: S3_FIGURAL_MATRIX_SVG,
    prompt:
      'Perhatikan pola perubahan posisi lingkaran merah pada matriks 3x3 di atas (dibaca per baris dari kiri ke kanan). Gambar yang tepat untuk mengisi kotak bertanda tanya (?) pada baris ke-3 kolom ke-3 adalah:',
    options: [
      { label: 'A', text: 'Dua lingkaran merah di posisi kanan-atas dan kiri-bawah', svgFigure: optLegacyGrid2x2Dots(['TR', 'BL'], 'Opsi A') },
      { label: 'B', text: 'Satu lingkaran merah di posisi kiri-atas', svgFigure: optLegacyGrid2x2Dots(['TL'], 'Opsi B') },
      { label: 'C', text: 'Dua lingkaran merah di posisi kiri-atas dan kanan-bawah', svgFigure: optLegacyGrid2x2Dots(['TL', 'BR'], 'Opsi C') },
      { label: 'D', text: 'Satu lingkaran merah di posisi kanan-atas', svgFigure: optLegacyGrid2x2Dots(['TR'], 'Opsi D') },
      { label: 'E', text: 'Satu lingkaran merah di posisi kanan-bawah', svgFigure: optLegacyGrid2x2Dots(['BR'], 'Opsi E') },
    ],
    correctLabel: 'E',
    fastTrick: 'Baris 1: {TL,TR,BL} - {TR} = {TL,BL}. Baris 2: {TL,TR,BL,BR} - {TL,BR} = {TR,BL}. Baris 3: {TR,BL,BR} - {TR,BL} = {BR} (1 titik kanan-bawah)!',
    explanation:
      'Aturan tiap baris adalah pengurangan posisi elemen (Kolom 1 dikurangi elemen yang posisinya sama pada Kolom 2 menghasilkan Kolom 3). Pada baris ke-3, Kolom 1 memiliki 3 lingkaran (kanan-atas, kiri-bawah, kanan-bawah) dikurangi 2 lingkaran pada Kolom 2 (kanan-atas dan kiri-bawah), menyisakan tepat 1 lingkaran merah di pojok kanan-bawah.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  // ======================== TKP SESI 3 (45 SOAL: s3-tkp-1 .. s3-tkp-45) ========================
  // --- 1. PELAYANAN PUBLIK (8 SOAL: s3-tkp-1 .. s3-tkp-8) ---
  {
    id: 's3-tkp-1',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Layanan Prioritas Saat Sistem Offline)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik (Inklusif, Solutif, Taat SOP)',
    mnemonic: 'RAMAH-SOLUSI-SOP (Dahulukan kelompok rentan sesuai prosedur + mitigasi antrean)',
    type: 'tkp_weighted',
    prompt:
      'Mesin pencetak nomor antrean digital di loket pelayanan terpadu tiba-tiba rusak saat ruang tunggu sedang penuh. Di antara pemohon terlihat seorang ibu hamil dan warga lansia yang mulai kelelahan berdiri. Tindakan paling tepat yang Anda lakukan adalah:',
    options: [
      { label: 'A', text: 'Menunda seluruh pelayanan sampai teknisi selesai memperbaiki mesin antrean agar urutan tetap adil.', weight: 2 },
      { label: 'B', text: 'Mempersilakan ibu hamil dan lansia duduk dulu sambil tetap menunggu perbaikan mesin antrean.', weight: 3 },
      { label: 'C', text: 'Segera beralih ke pencatatan antrean manual yang transparan, menyediakan kursi dan jalur layanan prioritas bagi ibu hamil serta lansia sesuai SOP, sambil menghubungi tim IT untuk perbaikan.', weight: 5 },
      { label: 'D', text: 'Langsung memanggil ibu hamil dan lansia ke depan loket tanpa menjelaskan mekanismenya kepada pemohon lain.', weight: 4 },
      { label: 'E', text: 'Meminta seluruh pemohon pulang terlebih dahulu dan menjadwalkan ulang kedatangan besok pagi.', weight: 1 },
    ],
    correctLabel: 'C',
    fastTrick: 'Skor 5 Pelayanan Publik saat darurat: jaga kontinuitas layanan (backup manual) + jalankan SOP prioritas kelompok rentan + komunikasikan secara transparan + eskalasi teknis.',
    explanation:
      'Pelayanan publik prima menuntut ketanggapan menjaga keberlanjutan layanan tanpa mengabaikan hak kelompok rentan dan ketertiban antrean pemohon lainnya.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-2',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Kelengkapan Berkas Pemohon Luar Pulau)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik (Inklusif, Solutif, Taat SOP)',
    mnemonic: 'SOLUTIF-LEGAL = Bantu cari solusi sah (digital/verifikasi resmi) tanpa melanggar syarat SOP!',
    type: 'tkp_weighted',
    prompt:
      'Seorang pemohon yang datang jauh dari pulau seberang untuk mengurus perizinan lupa membawa satu fotokopi dokumen pendukung yang sebenarnya sudah tersimpan pada portal data terintegrasi instansi. Sikap Anda sebagai petugas loket adalah:',
    options: [
      { label: 'A', text: 'Mengecek ketentuan SOP layanan, memverifikasi keabsahan dokumen melalui portal data terintegrasi resmi atau membantu mencetak salinan digital terverifikasi sehingga berkas tetap dapat diproses secara sah.', weight: 5 },
      { label: 'B', text: 'Meminta pemohon kembali ke daerah asalnya besok untuk mengambil fotokopi dokumen fisik tersebut.', weight: 2 },
      { label: 'C', text: 'Menerima permohonan tanpa memeriksa dokumen pendukung sama sekali karena merasa kasihan.', weight: 1 },
      { label: 'D', text: 'Menyarankan pemohon mencari warung cetak di luar kantor sendiri tanpa membantu memeriksa data sistem.', weight: 3 },
      { label: 'E', text: 'Menjelaskan kekurangan berkas dengan ramah dan meminta pemohon mengirimkan salinannya minggu depan.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Hindari menolak kaku (skor rendah) maupun meloloskan tanpa verifikasi (langgar SOP, skor 1)! Manfaatkan integrasi data resmi sesuai SOP = skor 5.',
    explanation:
      'Petugas pelayanan yang solutif memanfaatkan sistem data terintegrasi resmi untuk meringankan beban masyarakat tanpa mengurangi kepatuhan terhadap persyaratan administratif.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-3',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Permintaan Informasi PPID & Data Dikecualikan)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Pelayanan Publik (Keterbukaan Informasi vs Perlindungan Data)',
    mnemonic: 'BUKA-PUBLIK + LINDUNGI-PRIVASI (Berikan data agregat terbuka, tolak santun data dikecualikan sesuai UU KIP)',
    type: 'tkp_weighted',
    prompt:
      'Seorang jurnalis mengajukan permohonan informasi publik melalui PPID yang memuat dua hal: data rekapitulasi realisasi bantuan sosial (informasi terbuka) dan rincian nomor rekening serta alamat lengkap seluruh penerima (data pribadi yang dikecualikan). Langkah Anda adalah:',
    options: [
      { label: 'A', text: 'Menolak seluruh permohonan secara lisan karena di dalamnya terdapat permintaan data pribadi.', weight: 2 },
      { label: 'B', text: 'Menyerahkan seluruh data termasuk nomor rekening demi membuktikan transparansi penuh instansi.', weight: 1 },
      { label: 'C', text: 'Menunda respons tanpa batas waktu agar pemohon membatalkan permintaannya sendiri.', weight: 3 },
      { label: 'D', text: 'Memberikan data rekapitulasi saja tanpa menjelaskan alasan mengapa rincian rekening tidak disertakan.', weight: 4 },
      { label: 'E', text: 'Memberikan data rekapitulasi realisasi secara lengkap sesuai prosedur PPID serta menyampaikan penjelasan tertulis yang santun dan berbasis dasar hukum mengenai pengecualian data pribadi penerima.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Keterbukaan informasi publik bukan berarti membocorkan data pribadi: berikan bagian terbuka + jelaskan dasar hukum pengecualian secara tertulis dan santun.',
    explanation:
      'Berdasarkan prinsip UU Keterbukaan Informasi Publik dan perlindungan data pribadi, informasi terbuka wajib dilayani cepat sementara bagian yang dikecualikan dijelaskan dasar hukumnya secara transparan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-4',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Lonjakan Pemohon Menjelang Jam Tutup Loket)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik (Inklusif, Solutif, Taat SOP)',
    mnemonic: 'TUNTASKAN-ANTREAN = Pemohon yang sudah ambil nomor sebelum tutup loket tetap dilayani tuntas!',
    type: 'tkp_weighted',
    prompt:
      'Lima belas menit sebelum loket resmi ditutup pukul 16.00, masih terdapat enam pemohon yang sudah mengantre dan memegang nomor antrean sah sejak siang. Sikap terbaik Anda sebagai petugas layanan adalah:',
    options: [
      { label: 'A', text: 'Langsung menutup jendela loket tepat pukul 16.00 meski keenam pemohon tersebut belum dipanggil.', weight: 1 },
      { label: 'B', text: 'Tetap melayani seluruh pemohon yang telah memegang nomor antrean sah hingga tuntas dengan kualitas ramah yang sama, sembari berkoordinasi dengan atasan untuk pengaturan antrean tambahan.', weight: 5 },
      { label: 'C', text: 'Melayani dengan sangat tergesa-gesa tanpa memeriksa kelengkapan berkas agar bisa cepat pulang.', weight: 2 },
      { label: 'D', text: 'Hanya melayani dua pemohon terdekat lalu meminta sisanya kembali esok hari.', weight: 3 },
      { label: 'E', text: 'Tetap melayani mereka namun menunjukkan ekspresi kesal agar mereka tahu jam kerja sudah hampir habis.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Komitmen pelayanan prima: selesaikan pemohon yang sudah memegang nomor antrean sah dengan mutu dan keramahan yang konsisten.',
    explanation:
      'Menyelesaikan layanan bagi pemohon yang sudah terdaftar sebelum batas tutup loket mencerminkan integritas pelayanan dan penghormatan terhadap waktu masyarakat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-5',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Pendampingan Pemohon Gagap Teknologi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik (Inklusif, Solutif, Taat SOP)',
    mnemonic: 'BIMBING-SABAR = Edukasi digital secara humanis agar warga mandiri, bukan langsung usir ke aplikasi!',
    type: 'tkp_weighted',
    prompt:
      'Instansi Anda baru mewajibkan pendaftaran layanan melalui aplikasi daring. Seorang petani berusia lanjut datang ke kantor dengan bingung karena belum terbiasa menggunakan ponsel pintar untuk mengunggah berkas. Tindakan Anda adalah:',
    options: [
      { label: 'A', text: 'Memintanya pulang dan meminta anaknya saja yang mendaftar dari rumah.', weight: 2 },
      { label: 'B', text: 'Memberikan brosur panduan cetak lalu membiarkannya mencoba sendiri di ruang tunggu.', weight: 3 },
      { label: 'C', text: 'Menyuruhnya menggunakan jasa calo di depan kantor agar lebih cepat selesai.', weight: 1 },
      { label: 'D', text: 'Mengarahkan beliau ke pojok layanan bantu digital dan membimbing langkah demi langkah dengan bahasa sederhana hingga permohonannya berhasil terkirim.', weight: 5 },
      { label: 'E', text: 'Mengambil ponselnya dan mengerjakan semua pengisian tanpa menjelaskan prosesnya sama sekali.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Transformasi digital ASN harus inklusif: bimbing perlahan dengan bahasa mudah di pojok layanan bantu hingga selesai = skor 5.',
    explanation:
      'Pendampingan langsung yang ramah dan edukatif memastikan kebijakan digitalisasi tidak meminggirkan masyarakat yang memiliki keterbatasan literasi digital.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-6',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Tekanan Pemohon Mengaku Kenal Pejabat)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik (Anti-Diskriminasi & Taat Antrean)',
    mnemonic: 'SETARA-SANTUN-TEGAS = Semua warga sama di depan loket, tolak intervensi secara sopan!',
    type: 'tkp_weighted',
    prompt:
      'Seorang pemohon menerobos antrean dan meminta berkasnya segera disahkan lebih dulu sambil menyebut nama salah satu pejabat tinggi di instansi Anda. Sikap paling tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Segera mendahulukan berkasnya karena khawatir mendapat teguran dari pejabat yang disebutkannya.', weight: 1 },
      { label: 'B', text: 'Tetap tenang, menyapa dengan sopan, menjelaskan bahwa seluruh pemohon dilayani secara setara sesuai urutan antrean dan standar waktu SOP, serta mengarahkannya mengambil nomor antrean.', weight: 5 },
      { label: 'C', text: 'Menegurnya dengan suara keras di depan ruang tunggu agar seluruh warga melihat ketegasan Anda.', weight: 3 },
      { label: 'D', text: 'Meminta rekan loket sebelah menangani orang tersebut agar Anda tidak terkena masalah.', weight: 2 },
      { label: 'E', text: 'Menolak permintaannya dengan singkat tanpa memberikan penjelasan standar prosedur pelayanan.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Hadapi "name-dropping" pejabat dengan formula 3S: Santun + Setara (patuh antrean SOP) + Solutif mengarahkan tanpa mempermalukan di depan umum.',
    explanation:
      'Asas persamaan perlakuan dalam UU Pelayanan Publik melarang keistimewaan berdasarkan relasi kekuasaan, namun penolakan tetap harus disampaikan secara elegan dan profesional.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-7',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Evaluasi Penurunan Indeks Kepuasan Masyarakat)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik (Perbaikan Berkelanjutan Berbasis Umpan Balik)',
    mnemonic: 'DATA-AKAR-PERBAIKI = Jadikan kritik IKM bahan pemetaan bottleneck & inovasi nyata!',
    type: 'tkp_weighted',
    prompt:
      'Hasil survei Indeks Kepuasan Masyarakat (IKM) triwulan ini menunjukkan skor unit layanan Anda turun tajam pada indikator kecepatan waktu penyelesaian berkas. Sebagai staf operasional layanan, langkah konstruktif Anda adalah:',
    options: [
      { label: 'A', text: 'Menganggap responden survei terlalu menuntut dan tidak memahami beban kerja petugas.', weight: 1 },
      { label: 'B', text: 'Meminta pemohon yang terlihat puas saja untuk mengisi tautan survei pada triwulan berikutnya.', weight: 2 },
      { label: 'C', text: 'Menunggu arahan tertulis dari pimpinan pusat tanpa mengevaluasi alur kerja harian di loket.', weight: 3 },
      { label: 'D', text: 'Menganalisis titik hambatan alur verifikasi bersama tim, mengusulkan penyederhanaan tahapan yang berulang, serta memantau capaian standar waktu secara berkala.', weight: 5 },
      { label: 'E', text: 'Bekerja lebih cepat secara pribadi tanpa membagikan temuan hambatan alur kepada rekan satu unit.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Turunnya IKM = peluang perbaikan sistemik (cari bottleneck + usul penyederhanaan bersama tim + monitor berkala), bukan manipulasi survei!',
    explanation:
      'Evaluasi berbasis data umpan balik masyarakat dan perbaikan proses bersama tim merupakan wujud nyata budaya berorientasi pelayanan berkelanjutan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-8',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Layanan Ramah Pemohon Tuli / Disabilitas Rungu)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Pelayanan Publik (Inklusif, Solutif, Taat SOP)',
    mnemonic: 'INKLUSIF-ADAPTIF = Sesuaikan media komunikasi (tulisan/visual/layar) + jaga kontak mata & keramahan!',
    type: 'tkp_weighted',
    prompt:
      'Seorang pemohon penyandang disabilitas rungu (Tuli) datang seorang diri ke loket konsultasi untuk menanyakan syarat pengurusan dokumen, sementara Anda belum mahir bahasa isyarat. Sikap terbaik Anda adalah:',
    options: [
      { label: 'A', text: 'Menyambut hangat dengan ekspresi ramah, menjaga kontak mata, lalu memanfaatkan komunikasi tertulis yang jelas atau layar panduan visual/aplikasi teks agar informasi tersampaikan akurat.', weight: 5 },
      { label: 'B', text: 'Berbicara dengan suara jauh lebih keras sambil menunjuk papan pengumuman di dinding.', weight: 2 },
      { label: 'C', text: 'Meminta beliau pulang dulu dan kembali lain hari bersama pendamping yang bisa mendengar.', weight: 1 },
      { label: 'D', text: 'Menyerahkan selembar formulir persyaratan tanpa memastikan apakah beliau memahami alurnya.', weight: 3 },
      { label: 'E', text: 'Memanggil satpam untuk membantu berkomunikasi sambil tetap melayani pemohon lain di antrean.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Pelayanan inklusif Tuli: jangan berteriak atau menolak tanpa pendamping; gunakan komunikasi tertulis/visual yang jelas dengan sikap penuh empati dan hormat.',
    explanation:
      'Keterbatasan penguasaan bahasa isyarat tidak boleh menghalangi hak pelayanan warga; komunikasi tertulis dan alat bantu visual menjaga kualitas informasi tetap setara dan bermartabat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },

  // --- 2. JEJARING KERJA (8 SOAL: s3-tkp-9 .. s3-tkp-16) ---
  {
    id: 's3-tkp-9',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Sinkronisasi Data Gugus Tugas Lintas Kementerian)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja (Sinergi Lintas Instansi & Standar Bersama)',
    mnemonic: 'SINERGI-STANDAR = Bangun kesepakatan format bersama daripada memaksa ego sektoral!',
    type: 'tkp_weighted',
    prompt:
      'Anda tergabung dalam gugus tugas lintas kementerian untuk menyusun laporan capaian program nasional, namun setiap instansi menyerahkan data dengan format dan definisi indikator yang berbeda sehingga sulit digabungkan. Langkah Anda adalah:',
    options: [
      { label: 'A', text: 'Mengembalikan data instansi lain dan mewajibkan mereka mengikuti format instansi Anda tanpa diskusi.', weight: 2 },
      { label: 'B', text: 'Menggabungkan angka mentah seadanya walaupun definisi indikatornya tidak seragam agar cepat selesai.', weight: 1 },
      { label: 'C', text: 'Menyusun bagian instansi Anda saja dan menyerahkan masalah perbedaan format kepada ketua gugus tugas.', weight: 3 },
      { label: 'D', text: 'Menghubungi satu instansi yang paling dekat hubungannya saja untuk menyamakan format.', weight: 4 },
      { label: 'E', text: 'Menginisiasi pertemuan teknis singkat lintas instansi untuk menyepakati kamus indikator dan templat pertukaran data bersama agar konsolidasi akurat dan lancar.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Hapus ego sektoral: inisiasi penyelarasan standar/templat bersama secara kolaboratif = skor 5 Jejaring Kerja.',
    explanation:
      'Kolaborasi lintas kementerian yang efektif bertumpu pada komunikasi terbuka dan penyepakatan standar kerja bersama guna mencapai tujuan nasional.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-10',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Rekan Lintas Divisi Terlambat Menyerahkan Bahan Rapat)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja (Komunikasi Proaktif & Saling Dukung)',
    mnemonic: 'CEK-BANTU-SELESAI = Jangan langsung menyalahkan di forum; hubungi aktif dan bantu cari solusi!',
    type: 'tkp_weighted',
    prompt:
      'Satu hari menjelang rapat koordinasi pimpinan, divisi mitra belum menyerahkan bahan paparan yang harus digabungkan dengan laporan unit Anda. Tindakan paling tepat yang Anda ambil adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya saja agar pimpinan mengetahui sendiri siapa yang tidak disiplin saat rapat besok.', weight: 1 },
      { label: 'B', text: 'Langsung mengirim surat keluhan resmi yang menyalahkan divisi mitra ke seluruh grup kantor.', weight: 2 },
      { label: 'C', text: 'Menghubungi narahubung divisi mitra secara persuasif untuk menanyakan kendala mereka, menawarkan bantuan penyelarasan format data, dan menyepakati batas waktu penggabungan yang realistis.', weight: 5 },
      { label: 'D', text: 'Mengirimkan pesan pengingat singkat melalui surel tanpa memastikan apakah sudah dibaca.', weight: 4 },
      { label: 'E', text: 'Menunggu hingga satu jam sebelum rapat dimulai baru menanyakan kelengkapan bahannya.', weight: 3 },
    ],
    correctLabel: 'C',
    fastTrick: 'Jejaring kerja matang: komunikasi langsung yang suportif + tawarkan dukungan teknis + pastikan target bersama tercapai.',
    explanation:
      'Pendekatan proaktif dan empatik menjaga hubungan kemitraan lintas divisi tetap solid sekaligus memastikan kualitas bahan rapat pimpinan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-11',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Kemitraan dengan Pemda yang Skeptis)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja (Membangun Kepercayaan Mitra Eksternal)',
    mnemonic: 'DENGAR-DIALOG-MANFAAT = Pahami kekhawatiran mitra, tunjukkan manfaat bersama, libatkan sejak awal!',
    type: 'tkp_weighted',
    prompt:
      'Saat mengoordinasikan program pendampingan tata kelola di sebuah pemerintah daerah, beberapa pejabat daerah tampak skeptis karena menganggap program pusat hanya menambah beban administratif mereka. Cara Anda membangun jejaring kerja adalah:',
    options: [
      { label: 'A', text: 'Mendengarkan keluhan dan kebutuhan riil daerah secara terbuka, memaparkan manfaat konkret program bagi efisiensi kerja mereka, serta mengajak menyusun rencana implementasi yang adaptif bersama.', weight: 5 },
      { label: 'B', text: 'Menegaskan bahwa program ini instruksi pusat sehingga daerah wajib patuh tanpa perlu banyak berdiskusi.', weight: 2 },
      { label: 'C', text: 'Mengganti lokasi daerah sasaran agar tidak repot menghadapi pejabat yang skeptis.', weight: 1 },
      { label: 'D', text: 'Hanya berkoordinasi dengan satu staf junior yang bersikap ramah sambil mengabaikan pimpinan daerah.', weight: 3 },
      { label: 'E', text: 'Membagikan buku pedoman program lalu meminta mereka mempelajarinya sendiri sebelum rapat berikutnya.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Menghadapi mitra skeptis: dengarkan dulu aspirasinya + tunjukkan nilai tambah nyata + libatkan dalam perencanaan bersama = skor 5.',
    explanation:
      'Kemitraan strategis antara pusat dan daerah tumbuh dari rasa saling percaya, komunikasi dua arah, dan keselarasan manfaat bagi kedua pihak.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-12',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Melibatkan Anggota Tim yang Pendiam)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja (Kolaborasi Inklusif Dalam Tim)',
    mnemonic: 'RUANG-AMAN-LIBATKAN = Ajak berpendapat secara hangat agar potensi setiap anggota tim tumbuh!',
    type: 'tkp_weighted',
    prompt:
      'Dalam beberapa kali diskusi tim proyek, seorang anggota baru selalu diam meski catatan analisis tertulis yang ia buat sebenarnya sangat tajam. Sebagai rekan satu tim yang ingin memperkuat kolaborasi, sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya diam terus selama ia tetap mau mengerjakan tugas analisis di balik layar.', weight: 3 },
      { label: 'B', text: 'Mengambil ide dari catatan tertulisnya lalu menyampaikannya di rapat atas nama Anda sendiri.', weight: 1 },
      { label: 'C', text: 'Menegurnya di depan forum rapat agar lebih berani berbicara seperti pegawai lainnya.', weight: 2 },
      { label: 'D', text: 'Menjalin komunikasi akrab di luar forum, mengapresiasi ketajaman analisisnya, serta memberinya ruang yang nyaman saat rapat untuk memaparkan gagasannya.', weight: 5 },
      { label: 'E', text: 'Memintanya mengirimkan semua pendapat lewat pesan singkat saja agar tidak perlu berbicara saat rapat.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Bangun psychological safety: apresiasi kontribusinya secara tulus + fasilitasi ruang bicara yang nyaman tanpa mempermalukan = skor 5.',
    explanation:
      'Jejaring kerja internal yang kuat menghargai keragaman karakter anggota dan membuka ruang partisipasi aktif agar kecerdasan kolektif tim optimal.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-13',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Tumpang Tindih Kewenangan Antar Unit)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja (Sinergi Lintas Instansi & Standar Bersama)',
    mnemonic: 'PETAKAN-PERAN = Selesaikan tumpang tindih dengan koordinasi pembagian tugas yang jelas, bukan rebutan panggung!',
    type: 'tkp_weighted',
    prompt:
      'Pada pelaksanaan kegiatan pemantauan lapangan bersama, terjadi tumpang tindih peran antara unit Anda dan unit mitra sehingga pihak yang diawasi bingung harus merespons permintaan dokumen dari tim mana. Tindakan tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Menyuruh unit mitra mundur karena unit Anda merasa paling berwenang atas kegiatan tersebut.', weight: 1 },
      { label: 'B', text: 'Segera berkoordinasi dengan koordinator unit mitra untuk memetakan pembagian peran secara tegas, menyatukan pintu permintaan dokumen, dan menyampaikannya seragam kepada pihak terkait.', weight: 5 },
      { label: 'C', text: 'Tetap menjalankan daftar permintaan dokumen unit Anda sendiri tanpa memedulikan duplikasi dengan unit mitra.', weight: 2 },
      { label: 'D', text: 'Menghentikan seluruh kegiatan lapangan sampai surat keputusan baru dari pimpinan tertinggi diterbitkan.', weight: 3 },
      { label: 'E', text: 'Meminta maaf kepada pihak yang diawasi tanpa menyepakati pembagian kerja ulang dengan unit mitra.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Atasi tumpang tindih: koordinasi cepat + petakan peran + satu pintu komunikasi agar mitra eksternal tidak bingung = skor 5.',
    explanation:
      'Koordinasi lintas unit untuk menyatukan alur kerja mencegah duplikasi beban bagi masyarakat/instansi sasaran dan menunjukkan profesionalitas pemerintahan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-14',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Perbedaan Tafsir Teknis Saat Menjadi Narasumber Bersama)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Jejaring Kerja (Penyelarasan Sikap Kelembagaan)',
    mnemonic: 'PRA-KOORDINASI-SEPAKAT = Samakan persepsi antar instansi sebelum tampil di hadapan publik!',
    type: 'tkp_weighted',
    prompt:
      'Anda dan perwakilan dari instansi vertikal lain dijadwalkan menjadi narasumber bersama dalam sosialisasi peraturan baru bagi pelaku usaha daerah, namun sehari sebelumnya Anda menemukan adanya perbedaan penafsiran teknis pada salah satu pasal di materi paparan. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Membiarkan perbedaan itu muncul di panggung agar peserta melihat instansi Anda paling menguasai aturan.', weight: 1 },
      { label: 'B', text: 'Mengubah langsung bagian paparan Anda tanpa memberi tahu narasumber dari instansi mitra.', weight: 3 },
      { label: 'C', text: 'Membatalkan kehadiran sebagai narasumber guna menghindari perdebatan di depan peserta.', weight: 2 },
      { label: 'D', text: 'Menyampaikan catatan perbedaan lewat pesan singkat sesaat sebelum acara dibuka.', weight: 4 },
      { label: 'E', text: 'Segera menghubungi narasumber mitra dan unit hukum terkait sebelum acara untuk menyelaraskan penafsiran pasal sehingga informasi yang diterima publik seragam dan tidak membingungkan.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Satu suara pemerintah di depan publik: koordinasi prakegiatan + rujuk regulasi/unit hukum + hadirkan penjelasan seragam = skor 5.',
    explanation:
      'Menyamakan persepsi lintas instansi sebelum sosialisasi mencerminkan sinergi birokrasi yang solid dan memberikan kepastian hukum bagi masyarakat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-15',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Satu Tim dengan Rekan yang Pernah Berselisih)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja (Kedewasaan Emosional & Orientasi Tujuan)',
    mnemonic: 'PISAH-EGO-TUJUAN = Kesampingkan gesekan masa lalu, bangun komunikasi profesional demi target tim!',
    type: 'tkp_weighted',
    prompt:
      'Pimpinan menugaskan Anda dalam satu tim proyek strategis bersama seorang rekan kerja yang bulan lalu sempat berselisih paham cukup tajam dengan Anda saat rapat evaluasi. Sikap terbaik Anda adalah:',
    options: [
      { label: 'A', text: 'Mengajukan permohonan pindah tim kepada pimpinan dengan alasan ketidakcocokan pribadi.', weight: 2 },
      { label: 'B', text: 'Tetap bergabung di tim tetapi hanya mau berkomunikasi melalui perantara anggota tim lain.', weight: 3 },
      { label: 'C', text: 'Mengesampingkan perbedaan masa lalu secara dewasa, membuka komunikasi kerja yang objektif dan ramah, serta fokus pada pembagian peran demi keberhasilan proyek bersama.', weight: 5 },
      { label: 'D', text: 'Bekerja sendiri menyelesaikan bagian Anda tanpa perlu menyinkronkan hasilnya dengan rekan tersebut.', weight: 4 },
      { label: 'E', text: 'Mencari kesalahan pekerjaannya dalam proyek baru untuk membuktikan argumen Anda sebelumnya benar.', weight: 1 },
    ],
    correctLabel: 'C',
    fastTrick: 'Kematangan jejaring kerja: pisahkan konflik gagasan masa lalu dari kerja sama saat ini + proaktif membangun suasana profesional = skor 5.',
    explanation:
      'Profesionalitas dalam jejaring kerja menuntut kemampuan mengelola emosi dan tetap bersinergi secara objektif dengan siapa pun demi kepentingan organisasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-16',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Estafet Pekerjaan Menjelang Mutasi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja (Keberlanjutan Hubungan Mitra & Handover)',
    mnemonic: 'HANDOVER-TUNTAS = Dokumentasikan progres + kenalkan pengganti ke mitra agar layanan tidak putus!',
    type: 'tkp_weighted',
    prompt:
      'Anda mendapat surat keputusan mutasi ke unit kerja baru yang berlaku dua minggu lagi, sementara Anda sedang menangani beberapa program kemitraan aktif dengan instansi daerah. Langkah paling tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Menyusun dokumentasi serah terima yang rapi berisi status progres, kontak narahubung, dan kendala kunci, serta memperkenalkan pegawai pengganti secara resmi kepada mitra agar kolaborasi berlanjut mulus.', weight: 5 },
      { label: 'B', text: 'Menyelesaikan berkas pribadi saja dan menyerahkan berkas mentah tanpa penjelasan pada hari terakhir.', weight: 2 },
      { label: 'C', text: 'Langsung berhenti merespons pesan dari mitra daerah sejak surat mutasi diterima.', weight: 1 },
      { label: 'D', text: 'Menyerahkan daftar kontak mitra kepada pengganti tanpa menginformasikan status pekerjaan yang sedang berjalan.', weight: 3 },
      { label: 'E', text: 'Memberi tahu mitra bahwa Anda pindah namun membiarkan pegawai pengganti menghubungi mereka sendiri nanti.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Jejaring kerja berkelanjutan: dokumentasi handover komprehensif + transisi relasi mitra secara resmi ke pengganti = skor 5.',
    explanation:
      'Proses serah terima (handover) yang terstruktur menjaga keberlangsungan kemitraan organisasi dan memudahkan rekan pengganti melanjutkan kinerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },

  // --- 3. SOSIAL BUDAYA (7 SOAL: s3-tkp-17 .. s3-tkp-23) ---
  {
    id: 's3-tkp-17',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Menghormati Tokoh Adat di Penempatan Pedalaman)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Sosial Budaya (Adaptasi Kearifan Lokal & Pendekatan Persuasif)',
    mnemonic: 'SILATURAHMI-ADAT = Hormati kearifan lokal + libatkan tokoh adat sebagai jembatan program!',
    type: 'tkp_weighted',
    prompt:
      'Anda ditempatkan di wilayah pedalaman yang masyarakatnya sangat menghormati keputusan tokoh adat sebelum menerima program pemerintah. Untuk menyosialisasikan program pendataan kependudukan digital, pendekatan terbaik Anda adalah:',
    options: [
      { label: 'A', text: 'Langsung mewajibkan warga datang ke kantor kecamatan dengan ancaman sanksi administrasi.', weight: 1 },
      { label: 'B', text: 'Hanya mengandalkan pengumuman melalui media sosial instansi tanpa turun ke masyarakat.', weight: 2 },
      { label: 'C', text: 'Menunggu warga sadar sendiri pentingnya pendataan tanpa melakukan pendekatan sosial.', weight: 3 },
      { label: 'D', text: 'Bersilaturahmi terlebih dahulu kepada tokoh adat dan tokoh masyarakat dengan menghormati tata krama setempat, menjelaskan manfaat program secara sederhana, lalu melibatkan mereka dalam sosialisasi.', weight: 5 },
      { label: 'E', text: 'Membagikan selebaran di balai desa lalu meminta kepala desa mengurus selebihnya.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'ASN perekat bangsa di daerah adat: kulo nuwun (silaturahmi) ke tokoh adat + hargai norma lokal + jadikan mereka mitra sosialisasi = skor 5.',
    explanation:
      'Menghormati struktur sosial dan kearifan lokal mempercepat penerimaan kebijakan publik secara damai dan partisipatif.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-18',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Perbedaan Intonasi & Gaya Komunikasi Antardaerah)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Sosial Budaya (Empati Lintas Budaya & Anti-Stereotip)',
    mnemonic: 'PAHAMI-LATAR-KOMUNIKASI = Beda nada bicara belum tentu marah; klarifikasi santun & jembatani pemahaman!',
    type: 'tkp_weighted',
    prompt:
      'Seorang rekan baru dari daerah yang terbiasa berbicara dengan suara lantang dan lugas dianggap sedang memarahi rekan lain yang berasal dari budaya bertutur sangat lembut, sehingga suasana ruangan menjadi canggung. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Ikut menjauhi rekan baru tersebut karena menganggap cara bicaranya tidak sopan.', weight: 1 },
      { label: 'B', text: 'Menjembatani komunikasi kedua belah pihak secara empatik agar saling memahami perbedaan gaya tutur budaya daerah masing-masing dan menyepakati cara komunikasi kerja yang saling nyaman.', weight: 5 },
      { label: 'C', text: 'Membiarkan kesalahpahaman tersebut berlarut agar mereka menyelesaikannya sendiri suatu saat.', weight: 3 },
      { label: 'D', text: 'Menegur rekan baru tersebut di depan umum agar langsung mengubah logat aslinya.', weight: 2 },
      { label: 'E', text: 'Menghibur rekan yang tersinggung saja tanpa pernah mengajak rekan baru berdiskusi.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Konflik gaya komunikasi lintas budaya = jadilah mediator empatik yang membangun saling pengertian tanpa melabeli budaya mana pun sebagai buruk.',
    explanation:
      'Kepekaan sosial budaya menuntut pemahaman bahwa perbedaan intonasi dan gaya tutur adalah kekayaan budaya yang perlu dijembatani melalui dialog saling menghormati.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-19',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Resistensi Warga Terhadap Penataan Pasar Tradisional)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Sosial Budaya (Dialog Partisipatif Berbasis Nilai Lokal)',
    mnemonic: 'DENGAR-DIALOG-AKOMODIR = Serap aspirasi historis warga + cari titik temu yang tetap tertib!',
    type: 'tkp_weighted',
    prompt:
      'Sebagian pedagang menolak rencana penataan ulang pasar rakyat karena merasa lokasi lama memiliki ikatan tradisi turun-temurun dan khawatir kehilangan pelanggan. Sebagai bagian tim sosialisasi pemda, sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Mengusulkan penertiban paksa tanpa perlu membuka ruang dialog lagi.', weight: 1 },
      { label: 'B', text: 'Membatalkan seluruh program penataan pasar meski kondisi pasar lama sudah tidak aman.', weight: 2 },
      { label: 'C', text: 'Mengabaikan keluhan pedagang lama dan fokus mendata pedagang baru saja.', weight: 3 },
      { label: 'D', text: 'Menjelaskan sekali bahwa penataan sudah diputuskan pimpinan sehingga harus diikuti.', weight: 4 },
      { label: 'E', text: 'Membuka forum musyawarah inklusif bersama perwakilan pedagang untuk mendengar kekhawatiran mereka, mempertahankan identitas budaya pasar dalam desain baru, serta menjamin transparansi penempatan lapak.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Atasi penolakan sosial budaya: musyawarah terbuka + akomodasi identitas lokal + jaminan keadilan bagi warga = skor 5.',
    explanation:
      'Pendekatan dialogis yang menghormati nilai sosial-historis masyarakat mampu meredam konflik dan melahirkan dukungan publik terhadap penataan fasilitas umum.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-20',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Pengaturan Acara Kantor Menghormati Pegawai Berpuasa)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Sosial Budaya (Tenggang Rasa & Inklusivitas Keberagaman)',
    mnemonic: 'TENGGANG-RASA-INKLUSIF = Desain acara bersama agar semua pegawai merasa dihormati!',
    type: 'tkp_weighted',
    prompt:
      'Anda menjadi ketua panitia rapat kerja dan syukuran capaian unit yang jadwalnya bertepatan dengan hari puasa sebagian pegawai. Langkah paling bijak yang Anda lakukan dalam menyusun susunan acara dan konsumsi adalah:',
    options: [
      { label: 'A', text: 'Tetap mengadakan jamuan makan siang besar di ruang utama tanpa memikirkan pegawai yang berpuasa.', weight: 1 },
      { label: 'B', text: 'Meniadakan seluruh konsumsi rapat termasuk bagi pegawai yang tidak berpuasa tanpa koordinasi.', weight: 2 },
      { label: 'C', text: 'Mengatur jadwal dan penyediaan konsumsi secara inklusif, misalnya menyediakan ruang makan terpisah bagi yang tidak berpuasa dan paket bingkisan berbuka bagi yang berpuasa atau menjadwalkan ramah tamah menjelang waktu berbuka.', weight: 5 },
      { label: 'D', text: 'Meminta pegawai yang berpuasa tidak usah menghadiri sesi syukuran agar tidak merasa canggung.', weight: 3 },
      { label: 'E', text: 'Mengurangi menu makan siang saja tanpa menanyakan kebutuhan pegawai yang berpuasa.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Solusi sosial budaya skor 5 selalu inklusif untuk SEMUA pihak (tidak mengabaikan yang berpuasa, juga tetap menghormati hak yang tidak berpuasa).',
    explanation:
      'Pengaturan acara yang mempertimbangkan kebutuhan seluruh unsur pegawai mencerminkan tenggang rasa dan memperkuat kohesi sosial di lingkungan kerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-21',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Penggunaan Bahasa Daerah vs Bahasa Indonesia di Ruang Kerja)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Sosial Budaya (Bahasa Persatuan & Inklusivitas Tim)',
    mnemonic: 'HORMATI-DAERAH + BAHASA-INDONESIA-FORUM = Cegah rasa terasing di lingkungan kerja multikultural!',
    type: 'tkp_weighted',
    prompt:
      'Di kantor cabang daerah, mayoritas pegawai terbiasa menggunakan bahasa daerah saat rapat koordinasi sehingga dua pegawai pendatang baru dari provinsi lain tampak bingung dan tertinggal informasi. Sebagai pegawai senior di kantor tersebut, sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Mengingatkan secara hangat dan sopan agar forum kerja resmi menggunakan Bahasa Indonesia sebagai bahasa persatuan sehingga semua pegawai dapat berpartisipasi setara, sambil tetap melestarikan bahasa daerah pada obrolan santai.', weight: 5 },
      { label: 'B', text: 'Meminta kedua pegawai pendatang cepat belajar bahasa daerah sendiri jika ingin mengikuti rapat.', weight: 2 },
      { label: 'C', text: 'Membiarkan rapat tetap berbahasa daerah dan hanya menerjemahkan intinya setelah rapat selesai.', weight: 4 },
      { label: 'D', text: 'Melarang keras penggunaan bahasa daerah di seluruh area kantor termasuk saat jam istirahat.', weight: 3 },
      { label: 'E', text: 'Menganggap kebingungan pegawai baru sebagai hal wajar yang tidak perlu diperhatikan.', weight: 1 },
    ],
    correctLabel: 'A',
    fastTrick: 'Seimbang! Gunakan Bahasa Indonesia dalam rapat/kerja resmi agar inklusif, sambil tetap menghargai bahasa daerah pada ruang sosial santai = skor 5.',
    explanation:
      'Menggunakan Bahasa Indonesia dalam forum resmi kerja mewujudkan inklusivitas dan fungsi bahasa persatuan tanpa meminggirkan pelestarian bahasa daerah.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-22',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Meredam Gesekan Komunitas Pemuda Saat Bazar UMKM)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Sosial Budaya (Pengelolaan Konflik Sosial secara Damai)',
    mnemonic: 'TENANG-NETRAL-DIALOG = Redam emosi cepat, dengarkan kedua pihak adil, cari win-win!',
    type: 'tkp_weighted',
    prompt:
      'Saat instansi Anda menggelar bazar pemberdayaan UMKM daerah, terjadi adu mulut antara dua kelompok pemuda dari kelurahan berbeda karena rebutan area parkir pengunjung. Sebagai koordinator lapangan, tindakan Anda adalah:',
    options: [
      { label: 'A', text: 'Membela kelompok pemuda yang paling dekat dengan lokasi kantor agar masalah cepat reda.', weight: 1 },
      { label: 'B', text: 'Langsung membubarkan seluruh bazar UMKM sebelum terjadi keributan lebih besar.', weight: 2 },
      { label: 'C', text: 'Menjauh dari area parkir dan menyerahkan sepenuhnya kepada pengunjung untuk mengatur sendiri.', weight: 3 },
      { label: 'D', text: 'Segera menengahi dengan sikap tenang dan netral, mengajak perwakilan kedua kelompok berdialog terpisah dari keramaian, serta menyepakati pembagian tugas pengelolaan parkir secara adil bersama aparat keamanan.', weight: 5 },
      { label: 'E', text: 'Meminta petugas keamanan mengusir kedua kelompok tanpa mengajak mereka berdialog.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Redam gesekan sosial: netral + tenang + dialog perwakilan kedua pihak + solusi adil kolaboratif bersama aparat = skor 5.',
    explanation:
      'ASN berperan sebagai perekat sosial yang mampu mengelola potensi konflik horizontal secara adil, persuasif, dan tidak memihak.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-23',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Netralitas ASN di Lingkungan Sosial Masyarakat)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Sosial Budaya (Netralitas Politik & Harmonisasi Warga)',
    mnemonic: 'NETRAL-TEGAS-RAMAH = Tolak ajakan politik praktis secara santun, tetap aktif di kegiatan sosial netral!',
    type: 'tkp_weighted',
    prompt:
      'Menjelang pemilihan kepala daerah, ketua karang taruna di lingkungan tempat tinggal Anda mengajak Anda menjadi penasihat tim pemenangan salah satu pasangan calon karena Anda dinilai cukup berpengaruh di kampung. Sikap terbaik Anda sebagai ASN adalah:',
    options: [
      { label: 'A', text: 'Menerima tawaran secara diam-diam dengan syarat nama Anda tidak dicantumkan di spanduk resmi.', weight: 1 },
      { label: 'B', text: 'Menolak dengan sopan sambil menjelaskan kewajiban netralitas ASN berdasarkan peraturan perundang-undangan, serta tetap menjaga silaturahmi dan berkontribusi pada kegiatan sosial kampung yang nonpartisan.', weight: 5 },
      { label: 'C', text: 'Menolak keras dan mulai membatasi seluruh interaksi sosial dengan warga kampung sampai pemilu selesai.', weight: 3 },
      { label: 'D', text: 'Hanya membantu menyusun strategi kampanye dari rumah tanpa hadir di acara terbuka.', weight: 2 },
      { label: 'E', text: 'Menolak dengan alasan sibuk pekerjaan kantor tanpa menjelaskan prinsip netralitas ASN.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Netralitas ASN: tolak tegas namun santun + edukasi aturan netralitas + tetap hangat bergaul dalam kegiatan sosial nonpartisan = skor 5.',
    explanation:
      'Menjaga netralitas sekaligus merawat hubungan baik dengan masyarakat menempatkan ASN sebagai teladan kepatuhan hukum dan pemersatu warga.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },

  // --- 4. TEKNOLOGI INFORMASI & KOMUNIKASI / TIK (7 SOAL: s3-tkp-24 .. s3-tkp-30) ---
  {
    id: 's3-tkp-24',
    examSet: 3,
    category: 'TKP',
    subtopic: 'TIK (Resistensi Pegawai Senior Terhadap Migrasi Arsip SPBE)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP TIK (Adopsi Sistem Digital & Pendampingan Rekan)',
    mnemonic: 'ADOPSI-BIMBING-SABAR = Kuasai sistem baru + dampingi rekan senior secara bertahap!',
    type: 'tkp_weighted',
    prompt:
      'Unit kerja Anda mulai menerapkan sistem persuratan dan pengarsipan digital SPBE, namun beberapa pegawai senior enggan beralih karena khawatir salah menekan menu dan kehilangan berkas. Tindakan Anda sebagai pegawai yang cepat menguasai aplikasi adalah:',
    options: [
      { label: 'A', text: 'Mengeluhkan sikap pegawai senior tersebut kepada pimpinan agar diberi sanksi disiplin.', weight: 2 },
      { label: 'B', text: 'Membiarkan mereka tetap memakai buku agenda kertas selamanya asalkan tugas Anda sendiri digital.', weight: 3 },
      { label: 'C', text: 'Menyindir mereka di grup kantor agar mau belajar sendiri dari video tutorial internet.', weight: 1 },
      { label: 'D', text: 'Mengambil alih seluruh pekerjaan input digital mereka setiap hari tanpa mengajarkan caranya.', weight: 4 },
      { label: 'E', text: 'Menyusun panduan ringkas bergambar dan mendampingi mereka praktik langsung secara sabar serta bertahap hingga percaya diri menggunakan sistem SPBE secara mandiri.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Transformasi TIK berhasil jika kolektif: buat panduan mudah + coaching sabar agar rekan senior mandiri (bukan mengerjakan terus untuk mereka!).',
    explanation:
      'Pendampingan yang empatik mempercepat adopsi Sistem Pemerintahan Berbasis Elektronik sekaligus memperkuat kapasitas digital seluruh tim.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-25',
    examSet: 3,
    category: 'TKP',
    subtopic: 'TIK (Deteksi Celah Kebocoran Tautan Berbagi Cloud)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP TIK (Keamanan Informasi & Mitigasi Insiden Siber)',
    mnemonic: 'TUTUP-LAPOR-EDUKASI = Segera batasi akses bocor + lapor tim keamanan IT + perbaiki kebiasaan berbagi!',
    type: 'tkp_weighted',
    prompt:
      'Saat membuka folder kerja bersama pada layanan penyimpanan awan (cloud) instansi, Anda menyadari bahwa tautan folder berisi data sensitif pegawai ternyata diatur ke mode "siapa saja yang memiliki tautan dapat melihat" secara publik. Langkah tercepat dan paling tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Mendiamkannya karena bukan Anda yang pertama kali mengatur tautan folder tersebut.', weight: 1 },
      { label: 'B', text: 'Mengunduh datanya dulu ke perangkat pribadi lalu menyebarkan tangkapan layar kesalahan itu ke media sosial.', weight: 2 },
      { label: 'C', text: 'Segera menghubungi pemilik folder dan tim keamanan TI untuk membatasi hak akses hanya bagi akun dinas berwenang, memeriksa riwayat akses, serta mengingatkan tim tentang standar berbagi dokumen aman.', weight: 5 },
      { label: 'D', text: 'Menunggu rapat evaluasi bulanan dua minggu lagi untuk melaporkan celah keamanan tersebut.', weight: 3 },
      { label: 'E', text: 'Mengirim pesan pribadi singkat kepada pemilik folder tanpa mengecek apakah akses sudah benar-benar ditutup.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Insiden keamanan data = respons SEGERA tutup akses publik + koordinasi tim keamanan TI untuk audit log + edukasi pencegahan berulang.',
    explanation:
      'Kecepatan membatasi paparan data dan koordinasi dengan pengelola TI merupakan langkah krusial untuk mencegah kebocoran informasi negara.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-26',
    examSet: 3,
    category: 'TKP',
    subtopic: 'TIK (Belajar Mandiri Aplikasi Analitik Data Baru)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP TIK (Pembelajaran Mandiri & Inovasi Kerja)',
    mnemonic: 'BELAJAR-CEPAT-TERAPKAN = Eksplorasi dokumentasi + tanya ahli + praktikkan pada tugas nyata!',
    type: 'tkp_weighted',
    prompt:
      'Atasan menugaskan Anda menyusun visualisasi data kinerja lintas daerah menggunakan perangkat lunak analitik baru yang belum pernah Anda pakai sebelumnya, dengan tenggat dua minggu. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menerima penugasan dengan antusias, segera mempelajari panduan resmi dan latihan kasus secara mandiri, berkonsultasi dengan rekan yang lebih paham, lalu menerapkan hasilnya untuk menyusun dasbor akurat tepat waktu.', weight: 5 },
      { label: 'B', text: 'Menolak tugas tersebut karena instansi belum menyelenggarakan pelatihan tatap muka resmi.', weight: 1 },
      { label: 'C', text: 'Tetap membuat laporan dengan tabel manual biasa lalu berharap atasan memakluminya.', weight: 2 },
      { label: 'D', text: 'Meminta rekan lain mengerjakan seluruh visualisasinya sementara Anda hanya menulis kata pengantar.', weight: 3 },
      { label: 'E', text: 'Mencoba-coba aplikasinya sebisanya tanpa membaca panduan maupun berdiskusi sehingga hasilnya kurang optimal.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Mentalitas TIK skor 5: sambut tantangan teknologi baru dengan inisiatif belajar cepat (self-learning + peer consultation) hingga tuntas akurat.',
    explanation:
      'Kemauan belajar mandiri dan adaptif terhadap perangkat analitik baru meningkatkan kualitas pengambilan keputusan berbasis data di birokrasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-27',
    examSet: 3,
    category: 'TKP',
    subtopic: 'TIK (Kebersihan Siber: Akun Bersama & Sandi Lemah)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP TIK (Keamanan Informasi & Mitigasi Insiden Siber)',
    mnemonic: 'LOGOUT-SANDI-KUAT-2FA = Jaga kerahasiaan kredensial + edukasi cyber hygiene rekan kerja!',
    type: 'tkp_weighted',
    prompt:
      'Anda melihat seorang rekan kerja sering meninggalkan komputer bersama di ruang operasional dalam keadaan akun aplikasi dinas masih terbuka (belum logout) serta menempelkan catatan kata sandinya di tepi monitor. Tindakan paling tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya saja karena merasa semua orang di ruangan itu dapat dipercaya.', weight: 2 },
      { label: 'B', text: 'Mencoba membuka akunnya untuk melihat data pekerjaan tanpa izin sebagai bentuk peringatan.', weight: 1 },
      { label: 'C', text: 'Langsung mengunci layar komputer tersebut tanpa pernah memberi tahu risikonya kepada rekan Anda.', weight: 4 },
      { label: 'D', text: 'Segera mengamankan sesi akun dengan keluar (logout) atau mengunci layar, lalu mengingatkan rekan tersebut secara santun tentang risiko keamanan data, penggunaan sandi kuat, dan autentikasi dua faktor.', weight: 5 },
      { label: 'E', text: 'Memfoto tempelan kata sandi tersebut lalu mempostingnya di grup umum agar ia merasa malu.', weight: 3 },
    ],
    correctLabel: 'D',
    fastTrick: 'Cyber hygiene: amankan celah saat itu juga + edukasi personal yang santun (jangan akses akun orang lain dan jangan permalukan di grup!).',
    explanation:
      'Pengamanan langsung disertai edukasi kebiasaan keamanan siber melindungi sistem dinas dari penyalahgunaan akun dan kebocoran data.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-28',
    examSet: 3,
    category: 'TKP',
    subtopic: 'TIK (Penanganan Gangguan Server / Downtime Saat Jam Sibuk)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP TIK (Respons Insiden & Kontinuitas Layanan Digital)',
    mnemonic: 'INFO-DARURAT-ESKALASI = Beri informasi status transparan + aktifkan jalur cadangan + eskalasi tim TI!',
    type: 'tkp_weighted',
    prompt:
      'Aplikasi pelaporan daring instansi mengalami gangguan server (downtime) pada hari terakhir batas pelaporan sehingga puluhan pengguna menghubungi pusat bantuan dengan panik. Sebagai pengelola layanan digital, langkah Anda adalah:',
    options: [
      { label: 'A', text: 'Mematikan saluran telepon bantuan sementara hingga server kembali normal agar tidak kewalahan.', weight: 1 },
      { label: 'B', text: 'Segera berkoordinasi dengan tim infrastruktur TI untuk percepatan pemulihan, mengumumkan status gangguan dan estimasi penanganan secara transparan di kanal resmi, serta menyiapkan mekanisme cadangan sesuai arahan pimpinan.', weight: 5 },
      { label: 'C', text: 'Menyalahkan pengguna karena selalu mengirim laporan di hari terakhir tenggat.', weight: 2 },
      { label: 'D', text: 'Menunggu laporan dari tim TI tanpa menyampaikan informasi apa pun kepada pengguna yang bertanya.', weight: 3 },
      { label: 'E', text: 'Menjawab pengguna satu per satu bahwa sistem sedang rusak tanpa berkoordinasi soal solusi cadangan.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Downtime jam sibuk: eskalasi teknis TI + komunikasi status proaktif/transparan + siapkan SOP kontinjensi = skor 5.',
    explanation:
      'Kombinasi koordinasi pemulihan teknis, komunikasi publik yang tenang, dan prosedur cadangan menjaga kepercayaan pengguna saat terjadi gangguan sistem.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-29',
    examSet: 3,
    category: 'TKP',
    subtopic: 'TIK (Pemanfaatan AI Generatif Secara Aman & Etis)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP TIK (Inovasi Digital Bertanggung Jawab & Privasi Data)',
    mnemonic: 'AI-BIJAK = Boleh pakai untuk produktivitas, HARAM unggah data rahasia negara, WAJIB verifikasi fakta!',
    type: 'tkp_weighted',
    prompt:
      'Beberapa rekan mulai menggunakan layanan kecerdasan buatan (AI) daring publik untuk mempercepat perangkuman dokumen kerja, namun salah seorang di antaranya berencana mengunggah draf dokumen pemeriksaan rahasia ke situs AI publik tersebut. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Mendukung langkahnya agar pekerjaan perangkuman tim selesai jauh lebih cepat.', weight: 1 },
      { label: 'B', text: 'Melarang seluruh penggunaan teknologi AI di kantor untuk pekerjaan apa pun termasuk penyusunan kerangka teks umum.', weight: 3 },
      { label: 'C', text: 'Diam saja karena merasa risiko kebocoran data menjadi tanggung jawab masing-masing pegawai.', weight: 2 },
      { label: 'D', text: 'Mengingatkan secara singkat bahwa hal itu berisiko tanpa menawarkan alternatif cara kerja yang aman.', weight: 4 },
      { label: 'E', text: 'Mencegah pengunggahan dokumen rahasia ke platform publik, menjelaskan kebijakan keamanan data dan potensi kebocoran informasi negara, serta mengarahkan pemanfaatan teknologi secara aman hanya untuk materi non-rahasia disertai verifikasi manual.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Literasi AI ASN 2026: tolak tegas input data rahasia ke AI publik, namun tetap bijak memanfaatkan AI untuk tugas non-rahasia dengan verifikasi akurat!',
    explanation:
      'Pemanfaatan teknologi modern seperti AI harus selalu seimbang antara peningkatan efisiensi kerja, verifikasi akurasi, dan kepatuhan mutlak pada kerahasiaan informasi negara.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-30',
    examSet: 3,
    category: 'TKP',
    subtopic: 'TIK (Kolaborasi Digital Tim Hybrid & Dokumentasi Terpusat)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP TIK (Optimalisasi Alat Kolaborasi Kerja)',
    mnemonic: 'SATU-SUMBER-TERCATAT = Pakai repositori bersama & versi dokumen jelas agar kerja hybrid sinkron!',
    type: 'tkp_weighted',
    prompt:
      'Tim Anda menerapkan pola kerja hybrid sehingga berkas revisi sering tercecer di berbagai grup pesan instan dengan banyak versi nama file yang membingungkan. Inisiatif terbaik Anda adalah:',
    options: [
      { label: 'A', text: 'Mengusulkan kembali ke pencetakan kertas seluruh draf agar tidak ada kebingungan file.', weight: 2 },
      { label: 'B', text: 'Menyimpan versi terakhir di laptop pribadi Anda saja supaya tidak diubah orang lain.', weight: 1 },
      { label: 'C', text: 'Mengusulkan penggunaan ruang kerja kolaborasi digital resmi instansi dengan aturan penamaan versi yang seragam dan riwayat suntingan terpusat agar seluruh anggota hybrid selalu mengakses dokumen terbaru.', weight: 5 },
      { label: 'D', text: 'Meminta anggota tim menanyakan ke grup setiap kali ingin tahu file mana yang terbaru.', weight: 3 },
      { label: 'E', text: 'Merapikan folder file untuk bagian Anda sendiri tanpa mengajak tim menerapkan standar bersama.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Atasi kekacauan file hybrid: bangun satu sumber kebenaran (single source of truth) di platform resmi instansi + konvensi penamaan versi = skor 5.',
    explanation:
      'Tata kelola dokumen digital terpusat meningkatkan efisiensi, akurasi versi, dan kelancaran kolaborasi tim lintas lokasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },

  // --- 5. PROFESIONALISME (8 SOAL: s3-tkp-31 .. s3-tkp-38) ---
  {
    id: 's3-tkp-31',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Benturan Dua Penugasan Mendesak Bersamaan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Profesionalisme (Manajemen Prioritas & Komunikasi Beban Kerja)',
    mnemonic: 'PETAKAN-PRIORITAS-KOMUNIKASIKAN = Jangan diam atau asal tolak; susun skala prioritas & koordinasikan dengan pimpinan!',
    type: 'tkp_weighted',
    prompt:
      'Pada pagi hari yang sama, Anda menerima dua penugasan mendesak dengan tenggat sore hari: penyusunan bahan paparan dari atasan langsung dan verifikasi data dari ketua tim gugus tugas lintas unit. Sikap paling profesional Anda adalah:',
    options: [
      { label: 'A', text: 'Mengerjakan tugas dari atasan langsung saja dan mengabaikan pesan ketua tim lintas unit hingga besok.', weight: 2 },
      { label: 'B', text: 'Segera memetakan tingkat urgensi dan estimasi waktu kedua tugas, mengomunikasikan kondisi secara transparan kepada atasan langsung dan ketua tim untuk menyelaraskan urutan prioritas, lalu menuntaskan keduanya secara terukur.', weight: 5 },
      { label: 'C', text: 'Mengiyakan keduanya tanpa rencana lalu menyerahkan kedua hasil kerja secara asal-asalan.', weight: 1 },
      { label: 'D', text: 'Menyerahkan salah satu tugas kepada rekan magang tanpa persetujuan pemberi tugas.', weight: 3 },
      { label: 'E', text: 'Mencoba mengerjakan keduanya sendiri secara diam-diam walau berisiko salah satunya terlambat.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Dua deadline tabrakan = petakan urgensi + komunikasikan transparan ke kedua pemberi tugas untuk sinkronisasi prioritas + eksekusi berkualitas!',
    explanation:
      'Manajemen prioritas dan komunikasi terbuka mencegah kegagalan tenggat sekaligus menjaga akuntabilitas mutu hasil kerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-32',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Mengakui & Memperbaiki Kesalahan Hitung Laporan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Profesionalisme (Akuntabilitas & Tanggung Jawab Mutu)',
    mnemonic: 'AKUI-CEPAT-RALAT-CEGAH = Segera lapor kesalahan, kirim revisi terverifikasi, tambah kontrol agar tak terulang!',
    type: 'tkp_weighted',
    prompt:
      'Satu jam setelah mengirimkan laporan rekapitulasi anggaran kepada pimpinan untuk bahan rapat esok pagi, Anda menyadari terdapat kesalahan rumus pada salah satu tabel yang memengaruhi angka total. Langkah Anda adalah:',
    options: [
      { label: 'A', text: 'Berharap pimpinan tidak memperhatikan rincian tabel tersebut saat rapat berlangsung.', weight: 1 },
      { label: 'B', text: 'Menyalahkan staf pengirim data awal agar reputasi Anda tetap aman di mata pimpinan.', weight: 2 },
      { label: 'C', text: 'Menunggu sampai rapat besok selesai baru menyampaikan perbaikan jika ditanyakan.', weight: 3 },
      { label: 'D', text: 'Segera menghubungi pimpinan untuk mengakui kekeliruan secara terbuka, mengirimkan versi revisi yang sudah diverifikasi ulang lengkap dengan catatan perubahannya, dan memperketat daftar periksa pribadi.', weight: 5 },
      { label: 'E', text: 'Mengirimkan file baru tanpa menandai bagian yang salah dan berharap file lama tergantikan sendiri.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Kesalahan terlanjur terkirim: akui jujur secepatnya + kirim ralat terverifikasi dengan highlight perubahan + evaluasi kontrol pribadi = skor 5.',
    explanation:
      'Keberanian mengakui kesalahan lebih awal menyelamatkan keputusan pimpinan dari data keliru dan membangun kepercayaan jangka panjang.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-33',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menolak Pekerjaan Sampingan Berkonflik Kepentingan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Profesionalisme (Independensi & Anti Konflik Kepentingan)',
    mnemonic: 'TOLAK-COI = Independensi ASN tidak boleh tergadai honor sampingan dari objek pengawasan!',
    type: 'tkp_weighted',
    prompt:
      'Sebuah perusahaan kontraktor yang sedang menjadi objek pengawasan instansi Anda menawarkan Anda menjadi konsultan paruh waktu akhir pekan dengan bayaran tinggi untuk merapikan pembukuan internal mereka. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menolak tawaran tersebut secara tegas dan sopan karena menimbulkan benturan kepentingan yang mencederai independensi jabatan, serta melaporkannya kepada atasan sesuai kode etik instansi.', weight: 5 },
      { label: 'B', text: 'Menerima tawaran itu karena dikerjakan pada hari libur di luar jam kerja kantor.', weight: 1 },
      { label: 'C', text: 'Menerimanya dengan menggunakan nama anggota keluarga sebagai penanda tangan kontrak.', weight: 2 },
      { label: 'D', text: 'Menolak untuk proyek tahun ini namun berjanji bersedia membantu setelah pemeriksaan selesai.', weight: 3 },
      { label: 'E', text: 'Menolak tawaran secara lisan tanpa memberitahukan potensi pendekatan tersebut kepada pimpinan.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Tawaran kerja sampingan dari mitra/objek pengawasan = konflik kepentingan mutlak! Tolak tegas-santun + lapor sesuai kode etik = skor 5.',
    explanation:
      'Menjaga independensi dan bebas dari benturan kepentingan merupakan fondasi integritas dan profesionalisme aparatur negara.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-34',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Kenaikan Target Kinerja di Tengah Efisiensi Anggaran)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Profesionalisme (Kinerja Adaptif & Efisiensi Sumber Daya)',
    mnemonic: 'OPTIMAL-EFISIEN = Jangan mengeluh atau turunkan mutu; inovasi metode kerja hemat biaya (daring/risiko)!',
    type: 'tkp_weighted',
    prompt:
      'Pada pertengahan tahun, target cakupan pembinaan unit Anda dinaikkan 25% sementara anggaran perjalanan dinas mengalami efisiensi cukup besar. Sikap profesional Anda adalah:',
    options: [
      { label: 'A', text: 'Menurunkan kualitas pemeriksaan dan pembinaan agar target kuantitas tercapai seadanya.', weight: 1 },
      { label: 'B', text: 'Menolak target baru secara terbuka karena menganggap mustahil dicapai tanpa tambahan anggaran.', weight: 2 },
      { label: 'C', text: 'Tetap bekerja dengan pola lama dan membiarkan target tidak tercapai di akhir tahun.', weight: 3 },
      { label: 'D', text: 'Menggunakan dana pribadi untuk perjalanan dinas tanpa mendesain ulang strategi kerja tim.', weight: 4 },
      { label: 'E', text: 'Mengusulkan strategi kerja berbasis prioritas risiko, mengoptimalkan pembinaan daring untuk wilayah terjangkau jaringan, serta memfokuskan perjalanan fisik hanya pada objek berisiko tinggi agar target dan mutu sama-sama tercapai.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Target naik + anggaran ketat = inovasi metode efisien berbasis risiko (kombinasi daring + prioritas fisik) tanpa korbankan mutu!',
    explanation:
      'Profesionalisme modern menuntut kreativitas mengelola keterbatasan sumber daya melalui prioritisasi risiko dan pemanfaatan teknologi agar mutu kinerja tetap terjaga.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-35',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menolak Permintaan Backdating Berita Acara)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Profesionalisme (Kepatuhan Regulasi vs Loyalitas Buta)',
    mnemonic: 'TAAT-ATURAN-SANTUN = Loyalitas ASN pada aturan & kebenaran, bukan memalsukan tanggal dokumen!',
    type: 'tkp_weighted',
    prompt:
      'Seorang atasan meminta Anda memundurkan tanggal (backdating) pada berita acara serah terima barang agar secara administratif terlihat selesai sebelum akhir tahun anggaran, padahal barang baru tiba tiga hari lalu. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Langsung menuruti perintah tersebut karena menganggap kepatuhan mutlak pada atasan adalah segalanya.', weight: 1 },
      { label: 'B', text: 'Menolak dengan nada emosional di hadapan staf lain dan menuduh atasan berbuat curang.', weight: 3 },
      { label: 'C', text: 'Menolak permintaan secara santun namun tegas dengan menjelaskan risiko pelanggaran hukum dan audit, lalu mengusulkan pencatatan sesuai tanggal faktual disertai mekanisme penyelesaian keterlambatan sesuai ketentuan kontrak.', weight: 5 },
      { label: 'D', text: 'Mengubah tanggalnya namun tidak membubuhkan paraf Anda agar tidak bertanggung jawab.', weight: 2 },
      { label: 'E', text: 'Mengajukan izin sakit mendadak agar orang lain saja yang menandatangani berita acara tersebut.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Perintah melanggar hukum (backdating/dokumen fiktif): tolak tegas secara santun + jelaskan dasar aturan + tawarkan solusi legal sesuai kontrak!',
    explanation:
      'Loyalitas ASN terikat pada peraturan perundang-undangan; menolak pemalsuan data secara santun dan solutif melindungi organisasi dari temuan hukum.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-36',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Rotasi Mendadak ke Bidang Baru)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Profesionalisme (Siap Ditugaskan & Belajar Cepat)',
    mnemonic: 'SIAP-ADAPTASI-BELAJAR = Terima keputusan organisasi dengan positif + kuasai bidang baru secara terstruktur!',
    type: 'tkp_weighted',
    prompt:
      'Anda dirotasi ke unit pengelolaan pengadaan barang/jasa yang berbeda jauh dari latar belakang pendidikan dan pengalaman kerja Anda selama lima tahun terakhir. Respons terbaik Anda adalah:',
    options: [
      { label: 'A', text: 'Menolak rotasi tersebut dan mengajukan keberatan agar tetap berada di zona nyaman lama.', weight: 1 },
      { label: 'B', text: 'Menerima keputusan rotasi dengan sikap terbuka sebagai peluang pengembangan kompetensi, segera mempelajari regulasi dan SOP pengadaan, serta aktif berdiskusi dengan senior di unit baru.', weight: 5 },
      { label: 'C', text: 'Menjalani tugas di unit baru dengan motivasi rendah sambil terus mencari peluang pindah kembali.', weight: 2 },
      { label: 'D', text: 'Hanya mengerjakan tugas administratif ringan sambil menghindari tanggung jawab teknis pengadaan.', weight: 3 },
      { label: 'E', text: 'Menerima rotasi namun menunggu jadwal diklat formal kantor sebelum mulai mempelajari pekerjaannya.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Rotasi bidang baru = mentalitas pembelajar (terima positif + pelajari regulasi cepat + kolaborasi dengan senior) = skor 5.',
    explanation:
      'Kesiapan beradaptasi terhadap penugasan baru dan kesungguhan membangun kompetensi lintas bidang mencerminkan ASN profesional yang agile.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-37',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menjaga Standar Kerja Menjelang Libur Akhir Tahun)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Profesionalisme (Disiplin & Konsistensi Mutu)',
    mnemonic: 'KONSISTEN-TUNTAS = Mutu kerja tidak turun menjelang libur; selesaikan target sebelum cuti!',
    type: 'tkp_weighted',
    prompt:
      'Pada pekan terakhir menjelang cuti bersama akhir tahun, banyak rekan kerja mulai santai dan menunda penyelesaian berkas rutin hingga awal tahun depan. Sementara itu, masih ada beberapa berkas layanan yang jatuh tempo pekan ini. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Ikut bersantai karena merasa suasana kantor sudah tidak kondusif untuk bekerja serius.', weight: 1 },
      { label: 'B', text: 'Menunda berkas ke Januari agar tidak terlihat terlalu rajin dibanding rekan lainnya.', weight: 2 },
      { label: 'C', text: 'Menyelesaikan berkas secepatnya dengan mengurangi ketelitian pemeriksaan agar bisa pulang cepat.', weight: 3 },
      { label: 'D', text: 'Tetap menjaga disiplin waktu dan standar kualitas untuk menuntaskan seluruh berkas jatuh tempo sebelum libur, serta mengajak tim saling mendukung agar tidak meninggalkan tunggakan kerja.', weight: 5 },
      { label: 'E', text: 'Menyelesaikan berkas bagian Anda saja sambil mengkritik rekan lain yang terlihat santai.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Konsistensi profesional: selesaikan semua kewajiban tepat mutu sebelum libur + tebarkan pengaruh positif tanpa menghakimi rekan = skor 5.',
    explanation:
      'Kedisiplinan yang tidak terpengaruh suasana sekitar memastikan tidak ada penumpukan pekerjaan yang merugikan masyarakat maupun kinerja instansi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-38',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menyikapi Kritik Berbasis Data dari Auditor Internal)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Profesionalisme (Keterbukaan Terhadap Evaluasi & Tindak Lanjut)',
    mnemonic: 'TERIMA-OBJEKTIF-TINDAKLANJUT = Kritik berbasis bukti adalah masukan emas perbaikan sistem!',
    type: 'tkp_weighted',
    prompt:
      'Dalam ekspose hasil audit internal, auditor menyampaikan kritik cukup tajam namun disertai bukti objektif mengenai lemahnya dokumentasi pengendalian di unit kerja Anda. Sikap paling profesional Anda adalah:',
    options: [
      { label: 'A', text: 'Menerima temuan secara terbuka dan objektif tanpa defensif, mengklarifikasi detail data jika diperlukan, lalu segera menyusun rencana aksi perbaikan dokumentasi beserta tenggat penyelesaiannya.', weight: 5 },
      { label: 'B', text: 'Membantah seluruh temuan di forum karena merasa nama baik unit kerja Anda dipermalukan.', weight: 1 },
      { label: 'C', text: 'Mencari-cari kesalahan prosedur tim auditor untuk membalas kritik mereka.', weight: 2 },
      { label: 'D', text: 'Mengangguk setuju saat ekspose namun tidak pernah menindaklanjuti rekomendasi perbaikan setelahnya.', weight: 3 },
      { label: 'E', text: 'Menerima temuan tersebut tetapi menunggu ditegur pimpinan tertinggi dulu baru memperbaiki dokumentasi.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Hadapi kritik berbasis data: sikap terbuka non-defensif + validasi objektif + langsung susun rencana aksi perbaikan nyata = skor 5.',
    explanation:
      'Penerimaan objektif terhadap umpan balik audit dan komitmen tindak lanjut merupakan kunci penguatan tata kelola pemerintahan yang baik.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },

  // --- 6. ANTI-RADIKALISME (7 SOAL: s3-tkp-39 .. s3-tkp-45) ---
  {
    id: 's3-tkp-39',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Temuan Pamflet Anti-Pancasila di Ruang Publik Kantor)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Anti-Radikalisme (Deteksi Dini & Penanganan Terukur)',
    mnemonic: 'AMANKAN-LAPOR-EDUKASI = Cegah penyebaran propaganda + laporkan resmi ke pengelola/pimpinan + jaga ketenangan!',
    type: 'tkp_weighted',
    prompt:
      'Saat merapikan ruang baca umum di lobi kantor pelayanan, Anda menemukan beberapa pamflet anonim yang isinya menolak Pancasila dan mengajak masyarakat tidak mematuhi konstitusi NKRI. Tindakan tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya tetap di rak buku atas nama kebebasan membaca bagi pengunjung.', weight: 1 },
      { label: 'B', text: 'Memotret pamflet lalu menyebarkannya ke grup media sosial publik agar menjadi viral.', weight: 2 },
      { label: 'C', text: 'Membuang pamflet tersebut ke tempat sampah tanpa melaporkan temuan kepada siapa pun.', weight: 3 },
      { label: 'D', text: 'Menyimpan pamflet di laci pribadi untuk dipelajari sendiri tanpa memberi tahu pihak keamanan kantor.', weight: 4 },
      { label: 'E', text: 'Segera mengamankan pamflet tersebut agar tidak dibaca pengunjung, melaporkannya kepada pimpinan dan bagian keamanan instansi untuk penelusuran sumbernya, serta memperketat pengawasan ruang baca.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Temukan materi propaganda radikal di kantor: amankan barang bukti (jangan viralkan!) + lapor resmi pimpinan/keamanan + perkuat pengawasan = skor 5.',
    explanation:
      'Penanganan cepat dan terukur melalui saluran resmi mencegah penyebaran paham radikal di ruang publik instansi tanpa memicu kepanikan atau amplifikasi konten.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-40',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Rekan Menyebarkan Narasi Penolakan Sistem Demokrasi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Anti-Radikalisme (Dialog Persuasif & Pembinaan Ideologi)',
    mnemonic: 'DIALOG-SEJUK-LAPOR = Luruskan narasi anti-konstitusi dengan tenang + koordinasikan pembinaan resmi!',
    type: 'tkp_weighted',
    prompt:
      'Dalam beberapa kesempatan makan siang di kantin kantor, seorang rekan kerja berulang kali memengaruhi pegawai baru bahwa sistem demokrasi dan konstitusi Indonesia bertentangan dengan nilai kebenaran sehingga ASN tidak perlu setia pada negara. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Mendukung pendapatnya secara diam-diam agar tidak terjadi perdebatan di kantin.', weight: 1 },
      { label: 'B', text: 'Menghindari duduk bersamanya lagi tanpa melakukan langkah pencegahan terhadap pegawai baru.', weight: 3 },
      { label: 'C', text: 'Meluruskan pemahaman secara sejuk dan berbasis komitmen sumpah ASN terhadap Pancasila dan UUD 1945, mengajak rekan tersebut berdialog persuasif, serta menyampaikan kondisi secara objektif kepada atasan/unit pembinaan.', weight: 5 },
      { label: 'D', text: 'Memarahinya di depan seluruh pengunjung kantin hingga terjadi keributan besar.', weight: 2 },
      { label: 'E', text: 'Hanya mengingatkan pegawai baru secara bisik-bisik agar tidak mendengarkannya tanpa berkoordinasi dengan pimpinan.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Paparan ideologi anti-NKRI di lingkungan ASN: luruskan secara tenang dan rasional + dialog persuasif + lapor objektif untuk pembinaan resmi = skor 5.',
    explanation:
      'Setiap ASN terikat sumpah setia pada Pancasila, UUD 1945, dan NKRI; respons persuasif disertai mekanisme pembinaan resmi melindungi pegawai muda dari paparan radikalisme.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-41',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Penolakan Melayani Warga Berbeda Keyakinan)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Anti-Radikalisme (Anti-Intoleransi dalam Pelayanan Publik)',
    mnemonic: 'LAYANI-SEMUA-TEGAS = Nol toleransi terhadap diskriminasi SARA di loket pelayanan!',
    type: 'tkp_weighted',
    prompt:
      'Anda melihat rekan di loket sebelah secara terang-terangan menolak melayani seorang pemohon hanya karena pemohon tersebut memiliki keyakinan agama berbeda dengannya. Tindakan paling tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya karena menganggap itu hak kebebasan pribadi rekan Anda.', weight: 1 },
      { label: 'B', text: 'Segera mengambil alih pelayanan pemohon tersebut secara ramah agar hak warga tetap terpenuhi, lalu mengajak rekan berdialog mengingatkan asas nondiskriminasi ASN dan melaporkannya kepada atasan untuk pembinaan disiplin.', weight: 5 },
      { label: 'C', text: 'Menyuruh pemohon tersebut pindah ke instansi lain agar tidak memperpanjang suasana canggung.', weight: 2 },
      { label: 'D', text: 'Hanya membantu pemohon tersebut tanpa pernah mengingatkan rekan atau melapor ke pimpinan.', weight: 4 },
      { label: 'E', text: 'Merekam kejadian itu lalu mengunggahnya ke media sosial tanpa melayani pemohon terlebih dahulu.', weight: 3 },
    ],
    correctLabel: 'B',
    fastTrick: 'Prioritas ganda: selamatkan hak layanan pemohon seketika + tindaklanjuti pembinaan disiplin terhadap sikap intoleran rekan = skor 5.',
    explanation:
      'Sikap intoleran dalam pelayanan publik melanggar nilai Pancasila dan kode etik ASN; mengambil alih layanan secara sigap sekaligus mendorong pembinaan menjaga keadilan layanan dan integritas instansi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-42',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Infiltrasi Provokasi di Forum Alumni Pelatihan ASN)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Anti-Radikalisme (Moderasi & Keamanan Ruang Digital)',
    mnemonic: 'VERIFIKASI-MODERASI-LAPOR = Hentikan hasutan akun anonim secara terukur + jaga narasi damai!',
    type: 'tkp_weighted',
    prompt:
      'Sebagai admin grup komunikasi daring alumni pelatihan dasar CPNS, Anda melihat masuknya akun anonim yang rutin mengirim konten provokatif bernuansa kebencian antargolongan dan seruan aksi anarkis. Langkah tepat Anda adalah:',
    options: [
      { label: 'A', text: 'Membiarkan konten tersebut demi keramaian diskusi grup.', weight: 1 },
      { label: 'B', text: 'Menutup seluruh grup secara mendadak tanpa penjelasan kepada ratusan anggota lain.', weight: 3 },
      { label: 'C', text: 'Membalas akun tersebut dengan makian keras agar seluruh anggota terpancing emosi.', weight: 2 },
      { label: 'D', text: 'Segera menghapus konten provokatif dan mengeluarkan akun anonim sesuai tata tertib grup, memperketat verifikasi keanggotaan, mengingatkan etika bermedia digital bagi ASN, serta melaporkan akun bermasalah ke kanal aduan resmi.', weight: 5 },
      { label: 'E', text: 'Hanya mengingatkan akun tersebut lewat pesan pribadi sambil membiarkan kirimannya tetap terpampang di grup.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Peran admin ruang digital ASN: moderasi cepat (hapus + keluarkan akun penyusup) + perketat verifikasi + edukasi etika + lapor kanal resmi = skor 5.',
    explanation:
      'Moderasi aktif mencegah ruang komunikasi ASN dimanfaatkan sebagai sarana infiltrasi propaganda kebencian dan radikalisme digital.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-43',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Ajakan Mengikuti Kajian Tertutup Anti-Konstitusi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Anti-Radikalisme (Penolakan Tegas & Deteksi Dini)',
    mnemonic: 'TOLAK-TEGAS-SEJUK + WASPADA-LAPOR = Jaga diri dan lindungi lingkungan kerja dari rekrutmen tertutup!',
    type: 'tkp_weighted',
    prompt:
      'Seorang kenalan yang belakangan mulai menarik diri dari pergaulan sosial mengajak Anda menghadiri pertemuan tertutup rahasia yang ia sebut bertujuan mengganti ideologi negara dengan sistem lain, serta meminta Anda merahasiakannya dari siapa pun. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menolak ajakan tersebut secara tegas namun tenang, mengingatkan secara persuasif bahaya keterpaparan paham ekstrem serta pentingnya kesetiaan pada konsensus kebangsaan, dan menyampaikan informasi awal secara bijak kepada pihak berwenang/pembina terkait.', weight: 5 },
      { label: 'B', text: 'Ikut hadir sekali saja karena penasaran ingin tahu isi pertemuan tertutup tersebut.', weight: 1 },
      { label: 'C', text: 'Menolak hadir tetapi berjanji ikut merahasiakan aktivitas kelompok tersebut demi pertemanan.', weight: 2 },
      { label: 'D', text: 'Memblokir kontaknya tanpa pernah mengingatkan atau melaporkan potensi bahaya rekrutmen tersebut.', weight: 4 },
      { label: 'E', text: 'Menyebarkan identitas kenalan tersebut sebagai teroris di media sosial tanpa verifikasi pihak berwenang.', weight: 3 },
    ],
    correctLabel: 'A',
    fastTrick: 'Ajakan rekrutmen eksklusif anti-ideologi negara: tolak tegas + persuasif mengingatkan + lapor saluran berwenang (jangan ikut penasaran & jangan main hakim sendiri!).',
    explanation:
      'Penolakan tegas disertai deteksi dini kepada pihak berwenang memutus mata rantai perekrutan paham ekstremisme kekerasan secara hukum dan bermartabat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-44',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Penanganan Komentar SARA di Kanal Resmi Instansi)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Anti-Radikalisme (Moderasi & Keamanan Ruang Digital)',
    mnemonic: 'MODERASI-SOP + NARASI-SEJUK = Bersihkan ujaran kebencian SARA sesuai pedoman humas + tegaskan inklusivitas!',
    type: 'tkp_weighted',
    prompt:
      'Anda bertugas mengelola akun media sosial resmi instansi. Pada unggahan ucapan hari besar keagamaan, muncul sejumlah komentar ujaran kebencian bernuansa SARA yang saling memancing kemarahan warganet. Tindakan terbaik Anda adalah:',
    options: [
      { label: 'A', text: 'Menghapus unggahan ucapan hari besar keagamaan tersebut agar kolom komentar tidak ramai lagi.', weight: 2 },
      { label: 'B', text: 'Membiarkan seluruh komentar kebencian tersebut untuk meningkatkan jumlah interaksi akun.', weight: 1 },
      { label: 'C', text: 'Membalas komentar warganet dengan sindiran tajam atas nama akun resmi instansi.', weight: 3 },
      { label: 'D', text: 'Menutup kolom komentar secara permanen untuk semua unggahan instansi tanpa penjelasan.', weight: 4 },
      { label: 'E', text: 'Melakukan moderasi komentar ujaran kebencian SARA sesuai pedoman pengelolaan media sosial resmi, mendokumentasikan akun provokator untuk dilaporkan, serta menampilkan pesan sejuk tentang komitmen persatuan dan layanan inklusif bagi seluruh warga.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Kelola kanal resmi saat diserang komentar SARA: moderasi sesuai SOP humas (bukan hapus konten toleransinya!) + dokumentasikan + hadirkan narasi persatuan sejuk = skor 5.',
    explanation:
      'Kanal komunikasi pemerintah harus menjadi ruang publik digital yang aman, inklusif, bebas ujaran kebencian, dan konsisten mempromosikan persatuan bangsa.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
  {
    id: 's3-tkp-45',
    examSet: 3,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Pemberdayaan Pemuda Desa Tangguh Propaganda Digital)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Anti-Radikalisme (Pencegahan Partisipatif Berbasis Literasi)',
    mnemonic: 'PREVENTIF-KREATIF-KOLABORATIF = Libatkan pemuda dalam literasi digital, dialog moderasi, dan karya positif!',
    type: 'tkp_weighted',
    prompt:
      'Instansi Anda menyelenggarakan program pembinaan pemuda di desa binaan untuk mencegah kerentanan generasi muda terhadap propaganda ekstremisme di media sosial. Gagasan program yang paling efektif Anda usulkan adalah:',
    options: [
      { label: 'A', text: 'Menyarankan pemutusan akses internet malam hari bagi seluruh remaja desa.', weight: 1 },
      { label: 'B', text: 'Membagikan modul cetak tebal setebal ratusan halaman tentang sejarah ideologi tanpa sesi diskusi.', weight: 3 },
      { label: 'C', text: 'Mengadakan lokakarya literasi digital kritis, kelas moderasi dan empati kebangsaan interaktif, serta pendampingan komunitas konten kreatif positif bersama tokoh masyarakat dan pemuda setempat.', weight: 5 },
      { label: 'D', text: 'Mengadakan satu kali ceramah searah tanpa melibatkan komunitas pemuda desa dalam perencanaan.', weight: 4 },
      { label: 'E', text: 'Meminta pemuda desa menghafal daftar sanksi pidana radikalisme tanpa membekali kemampuan verifikasi informasi.', weight: 2 },
    ],
    correctLabel: 'C',
    fastTrick: 'Pencegahan radikalisme generasi muda paling ampuh = partisipatif + literasi digital kritis + ruang berkarya positif bersama komunitas lokal = skor 5.',
    explanation:
      'Membangun daya tangkal generasi muda melalui literasi digital kritis, ruang dialog moderasi, dan aktivitas kreatif produktif jauh lebih berkelanjutan daripada pendekatan represif semata.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 3',
  },
];
