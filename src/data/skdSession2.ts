import type { UniversalQuestion } from '../types/question';
import {
  optLegacyArrowCorner,
  optLegacyMatrixDotsFrame,
  optLegacyNestedSwap,
  optLegacyOddP,
} from './figuralSvgBuilders';

const S2_FIGURAL_ROTATION_SVG = `<svg viewBox="0 0 360 96" width="360" height="96" role="img" aria-label="Serial rotasi 3 kotak dengan panah merah berputar searah jarum jam dan persegi hitam berpindah sudut berlawanan arah jarum jam" xmlns="http://www.w3.org/2000/svg">
  <!-- Kotak 1: Panah Atas, Persegi Kanan Atas -->
  <rect x="6" y="10" width="72" height="72" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="42" y1="10" x2="42" y2="82" stroke="#B4AA99" stroke-width="1"/>
  <line x1="6" y1="46" x2="78" y2="46" stroke="#B4AA99" stroke-width="1"/>
  <line x1="42" y1="46" x2="42" y2="27" stroke="#A62626" stroke-width="3.5"/>
  <polygon points="42,16 49,28 35,28" fill="#A62626"/>
  <rect x="57" y="16" width="13" height="13" fill="#171A1F"/>

  <!-- Kotak 2: Panah Kanan (90 CW), Persegi Kiri Atas (CCW) -->
  <rect x="96" y="10" width="72" height="72" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="132" y1="10" x2="132" y2="82" stroke="#B4AA99" stroke-width="1"/>
  <line x1="96" y1="46" x2="168" y2="46" stroke="#B4AA99" stroke-width="1"/>
  <line x1="132" y1="46" x2="151" y2="46" stroke="#A62626" stroke-width="3.5"/>
  <polygon points="162,46 150,39 150,53" fill="#A62626"/>
  <rect x="104" y="16" width="13" height="13" fill="#171A1F"/>

  <!-- Kotak 3: Panah Bawah (180 CW), Persegi Kiri Bawah (CCW) -->
  <rect x="186" y="10" width="72" height="72" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="222" y1="10" x2="222" y2="82" stroke="#B4AA99" stroke-width="1"/>
  <line x1="186" y1="46" x2="258" y2="46" stroke="#B4AA99" stroke-width="1"/>
  <line x1="222" y1="46" x2="222" y2="65" stroke="#A62626" stroke-width="3.5"/>
  <polygon points="222,76 229,64 215,64" fill="#A62626"/>
  <rect x="194" y="63" width="13" height="13" fill="#171A1F"/>

  <!-- Kotak 4: Tanda Tanya -->
  <rect x="276" y="10" width="72" height="72" rx="4" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="312" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

const S2_FIGURAL_ANALOGY_SVG = `<svg viewBox="0 0 420 96" width="420" height="96" role="img" aria-label="Analogi gambar: Belah ketupat kosong berisi lingkaran merah menjadi lingkaran merah besar berisi belah ketupat putih setara persegi kosong berisi segitiga merah ke tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <!-- Kotak 1: Belah ketupat kosong besar + lingkaran merah kecil -->
  <rect x="6" y="10" width="76" height="76" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <polygon points="44,18 72,48 44,78 16,48" fill="none" stroke="#171A1F" stroke-width="2.5"/>
  <circle cx="44" cy="48" r="10" fill="#A62626"/>
  <text x="95" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <!-- Kotak 2: Lingkaran merah besar + belah ketupat putih kecil -->
  <rect x="108" y="10" width="76" height="76" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <circle cx="146" cy="48" r="28" fill="#A62626" stroke="#171A1F" stroke-width="2"/>
  <polygon points="146,35 158,48 146,61 134,48" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <text x="205" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>

  <!-- Kotak 3: Persegi kosong besar + segitiga merah kecil -->
  <rect x="226" y="10" width="76" height="76" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
  <rect x="238" y="22" width="52" height="52" fill="none" stroke="#171A1F" stroke-width="2.5"/>
  <polygon points="264,36 276,58 252,58" fill="#A62626"/>
  <text x="315" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>

  <!-- Kotak 4: Tanda Tanya -->
  <rect x="328" y="10" width="76" height="76" rx="4" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="366" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

const S2_FIGURAL_ODD_ONE_SVG = `<svg viewBox="0 0 430 106" width="430" height="106" role="img" aria-label="Lima gambar A sampai E berbentuk huruf P asimetris bertitik merah pada kaki batang untuk mencari satu gambar pencerminan berbeda" xmlns="http://www.w3.org/2000/svg">
  <!-- A: 0 deg (huruf P menghadap kanan, titik merah di kaki) -->
  <g transform="translate(8,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <path d="M22,58 V16 H42 A11,11 0 0,1 42,38 H22" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>
    <circle cx="22" cy="58" r="5.5" fill="#A62626"/>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">A</text>
  </g>
  <!-- B: 90 deg CW -->
  <g transform="translate(92,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(90 37 37)">
      <path d="M22,58 V16 H42 A11,11 0 0,1 42,38 H22" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>
      <circle cx="22" cy="58" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">B</text>
  </g>
  <!-- C: MIRROR FLIP (Odd one out! Huruf P dicerminkan ke kiri) -->
  <g transform="translate(176,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="translate(74,0) scale(-1,1)">
      <path d="M22,58 V16 H42 A11,11 0 0,1 42,38 H22" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>
      <circle cx="22" cy="58" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">C</text>
  </g>
  <!-- D: 180 deg CW -->
  <g transform="translate(260,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(180 37 37)">
      <path d="M22,58 V16 H42 A11,11 0 0,1 42,38 H22" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>
      <circle cx="22" cy="58" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">D</text>
  </g>
  <!-- E: 270 deg CW -->
  <g transform="translate(344,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(270 37 37)">
      <path d="M22,58 V16 H42 A11,11 0 0,1 42,38 H22" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>
      <circle cx="22" cy="58" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">E</text>
  </g>
</svg>`;

const S2_FIGURAL_MATRIX_SVG = `<svg viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Matriks figural 3x3: baris 1 persegi, baris 2 lingkaran, baris 3 segitiga dengan jumlah titik merah 1, 2, 3 dan gaya bingkai berubah tiap kolom" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="228" height="228" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="82" y1="6" x2="82" y2="234" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="158" y1="6" x2="158" y2="234" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="82" x2="234" y2="82" stroke="#B4AA99" stroke-width="1.5"/>
  <line x1="6" y1="158" x2="234" y2="158" stroke="#B4AA99" stroke-width="1.5"/>

  <!-- Baris 1: Persegi (1 titik garis hitam, 2 titik garis putus, 3 titik isi krem garis merah) -->
  <rect x="21" y="21" width="46" height="46" fill="none" stroke="#171A1F" stroke-width="2.5"/>
  <circle cx="44" cy="44" r="4.5" fill="#A62626"/>

  <rect x="97" y="21" width="46" height="46" fill="none" stroke="#171A1F" stroke-width="2.2" stroke-dasharray="5 3"/>
  <circle cx="111" cy="44" r="4.5" fill="#A62626"/>
  <circle cx="129" cy="44" r="4.5" fill="#A62626"/>

  <rect x="173" y="21" width="46" height="46" fill="#F2ECE1" stroke="#A62626" stroke-width="2.5"/>
  <circle cx="196" cy="36" r="4" fill="#A62626"/>
  <circle cx="188" cy="51" r="4" fill="#A62626"/>
  <circle cx="204" cy="51" r="4" fill="#A62626"/>

  <!-- Baris 2: Lingkaran (1 titik garis hitam, 2 titik garis putus, 3 titik isi krem garis merah) -->
  <circle cx="44" cy="120" r="23" fill="none" stroke="#171A1F" stroke-width="2.5"/>
  <circle cx="44" cy="120" r="4.5" fill="#A62626"/>

  <circle cx="120" cy="120" r="23" fill="none" stroke="#171A1F" stroke-width="2.2" stroke-dasharray="5 3"/>
  <circle cx="111" cy="120" r="4.5" fill="#A62626"/>
  <circle cx="129" cy="120" r="4.5" fill="#A62626"/>

  <circle cx="196" cy="120" r="23" fill="#F2ECE1" stroke="#A62626" stroke-width="2.5"/>
  <circle cx="196" cy="112" r="4" fill="#A62626"/>
  <circle cx="188" cy="127" r="4" fill="#A62626"/>
  <circle cx="204" cy="127" r="4" fill="#A62626"/>

  <!-- Baris 3: Segitiga (1 titik garis hitam, 2 titik garis putus, ? = Segitiga 3 titik isi krem garis merah) -->
  <polygon points="44,173 69,217 19,217" fill="none" stroke="#171A1F" stroke-width="2.5"/>
  <circle cx="44" cy="203" r="4.5" fill="#A62626"/>

  <polygon points="120,173 145,217 95,217" fill="none" stroke="#171A1F" stroke-width="2.2" stroke-dasharray="5 3"/>
  <circle cx="112" cy="206" r="4" fill="#A62626"/>
  <circle cx="128" cy="206" r="4" fill="#A62626"/>

  <rect x="166" y="166" width="60" height="60" rx="4" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="196" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
</svg>`;

export const SKD_SESSION_2_QUESTIONS: UniversalQuestion[] = [
  // ======================== 30 TWK (s2-twk-1 .. s2-twk-30) ========================
  {
    id: 's2-twk-1',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Amandemen UUD 1945 Ke-1 (1999)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Empat Tahap Amandemen UUD 1945',
    mnemonic: 'AMANDEMEN 99-00-01-02 = 1-Batas Presiden/DPR, 2-Daerah/HAM/TNI-Polri, 3-Pilpres/DPD/MK/KY, 4-Hapus DPA/NKRI Final',
    type: 'mcq',
    prompt:
      'Sebelum reformasi, Pasal 7 UUD 1945 memungkinkan Presiden dipilih kembali tanpa batas periode dan kekuasaan membentuk undang-undang berada di tangan Presiden. Perubahan konstitusi yang membatasi masa jabatan Presiden maksimal dua periode serta memindahkan kekuasaan membentuk undang-undang kepada DPR ditetapkan pada:',
    options: [
      { label: 'A', text: 'Dekrit Presiden 5 Juli 1959' },
      { label: 'B', text: 'Amandemen Pertama UUD 1945 tahun 1999' },
      { label: 'C', text: 'Amandemen Kedua UUD 1945 tahun 2000' },
      { label: 'D', text: 'Amandemen Ketiga UUD 1945 tahun 2001' },
      { label: 'E', text: 'Amandemen Keempat UUD 1945 tahun 2002' },
    ],
    correctLabel: 'B',
    fastTrick: 'Amandemen 1 (1999) fokus mengakhiri dominasi eksekutif: Pasal 7 (batas 2 periode) + Pasal 20 (DPR pemegang kekuasaan membentuk UU).',
    explanation:
      'Perubahan Pertama UUD 1945 (19 Oktober 1999) merevisi 9 pasal, dengan substansi utama pembatasan kekuasaan dan masa jabatan Presiden (Pasal 7) serta penguatan fungsi legislasi DPR (Pasal 5 dan Pasal 20).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-2',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Amandemen UUD 1945 Ke-2 (2000)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Empat Tahap Amandemen UUD 1945',
    mnemonic: 'AMANDEMEN 99-00-01-02 = 1-Batas Presiden/DPR, 2-Daerah/HAM/TNI-Polri, 3-Pilpres/DPD/MK/KY, 4-Hapus DPA/NKRI Final',
    type: 'mcq',
    prompt:
      'Selain memasukkan Bab XA tentang Hak Asasi Manusia secara komprehensif, Amandemen Kedua UUD 1945 pada Agustus 2000 juga membawa pembaruan mendasar pada tata pemerintahan daerah dan pertahanan keamanan. Pembaruan yang dimaksud adalah:',
    options: [
      { label: 'A', text: 'Pembentukan Mahkamah Konstitusi dan Komisi Yudisial' },
      { label: 'B', text: 'Penghapusan Dewan Pertimbangan Agung dari struktur negara' },
      { label: 'C', text: 'Pemilihan Presiden dan Wakil Presiden secara langsung oleh rakyat' },
      { label: 'D', text: 'Penguatan otonomi daerah seluas-luasnya serta pemisahan peran pertahanan TNI dan keamanan Polri' },
      { label: 'E', text: 'Penetapan anggaran pendidikan minimal 20 persen dari APBN dan APBD' },
    ],
    correctLabel: 'D',
    fastTrick: 'Amandemen 2 (2000): ingat paket "Daerah + HAM + TNI-Polri + Identitas Negara (Bendera, Bahasa, Lambang, Lagu)".',
    explanation:
      'Amandemen Kedua (18 Agustus 2000) mengatur pemerintahan daerah (Pasal 18, 18A, 18B), Bab XA HAM, pemisahan fungsi TNI dan Polri (Pasal 30), serta atribut negara pada Bab XV.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-3',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Amandemen UUD 1945 Ke-3 (2001)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Empat Tahap Amandemen UUD 1945',
    mnemonic: 'AMANDEMEN 99-00-01-02 = 1-Batas Presiden/DPR, 2-Daerah/HAM/TNI-Polri, 3-Pilpres/DPD/MK/KY, 4-Hapus DPA/NKRI Final',
    type: 'mcq',
    prompt:
      'Dalam sistem ketatanegaraan pascareformasi, rakyat memilih Presiden dan Wakil Presiden secara langsung dalam satu pasangan, dibentuk lembaga perwakilan daerah (DPD), serta lahir lembaga peradilan konstitusi (MK) dan pengawas etik hakim (KY). Seluruh terobosan kelembagaan tersebut disahkan melalui:',
    options: [
      { label: 'A', text: 'Amandemen Pertama UUD 1945 (1999)' },
      { label: 'B', text: 'Amandemen Kedua UUD 1945 (2000)' },
      { label: 'C', text: 'Amandemen Ketiga UUD 1945 (2001)' },
      { label: 'D', text: 'Amandemen Keempat UUD 1945 (2002)' },
      { label: 'E', text: 'Ketetapan MPR Sementara tahun 1966' },
    ],
    correctLabel: 'C',
    fastTrick: 'Amandemen 3 (2001) adalah fase lahirnya lembaga baru: DPD, MK, KY + Pilpres langsung (Pasal 6A) + Negara Hukum (Pasal 1 ayat 3).',
    explanation:
      'Perubahan Ketiga UUD 1945 (9 November 2001) menegaskan kedaulatan rakyat dilaksanakan menurut UUD, Indonesia negara hukum, pemilihan Presiden langsung, serta pembentukan DPD, MK, dan KY.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-4',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Amandemen UUD 1945 Ke-4 (Pasal 37 Ayat 5)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Empat Tahap Amandemen UUD 1945',
    mnemonic: 'AMANDEMEN 99-00-01-02 = 1-Batas Presiden/DPR, 2-Daerah/HAM/TNI-Polri, 3-Pilpres/DPD/MK/KY, 4-Hapus DPA/NKRI Final',
    type: 'mcq',
    prompt:
      'Pada Amandemen Keempat UUD 1945 tahun 2002, MPR menetapkan aturan tegas dalam Pasal 37 ayat (5) sebagai pagar konstitusional terakhir terhadap wacana perubahan UUD di masa depan. Substansi yang secara tegas dinyatakan TIDAK DAPAT dilakukan perubahan adalah:',
    options: [
      { label: 'A', text: 'Jumlah kursi anggota Dewan Perwakilan Rakyat di tiap provinsi' },
      { label: 'B', text: 'Masa jabatan hakim agung dan pimpinan lembaga negara independen' },
      { label: 'C', text: 'Mekanisme pemilihan gubernur dan bupati secara langsung' },
      { label: 'D', text: 'Besaran persentase anggaran pendidikan dalam APBN' },
      { label: 'E', text: 'Bentuk Negara Kesatuan Republik Indonesia (NKRI)' },
    ],
    correctLabel: 'E',
    fastTrick: 'Pasal 37 ayat (5) hasil Amandemen Ke-4: khusus mengenai bentuk Negara Kesatuan Republik Indonesia TIDAK DAPAT dilakukan perubahan!',
    explanation:
      'Selain menghapus DPA, mengatur Bank Sentral, pendidikan (Pasal 31), dan perekonomian (Pasal 33-34), Amandemen Keempat mengunci Pasal 37 ayat (5) bahwa bentuk NKRI bersifat final dan tidak dapat diubah.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-5',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Politik Luar Negeri Bebas Aktif',
    frYear: 'FR 2021-2025',
    patternName: 'Pola Politik Luar Negeri Bebas Aktif',
    mnemonic: 'BEBAS = Tidak Memihak Blok | AKTIF = Ikut Ciptakan Perdamaian Dunia (Hatta: Mendayung Antara Dua Karang)',
    type: 'mcq',
    prompt:
      'Saat ketegangan geopolitik antara dua blok kekuatan besar dunia meningkat, Indonesia menolak bergabung dalam pakta militer blok mana pun, namun tetap menawarkan diri sebagai mediator dialog damai dan mengirim bantuan kemanusiaan ke wilayah konflik. Sikap tersebut paling tepat mencerminkan doktrin:',
    options: [
      { label: 'A', text: 'Politik luar negeri bebas aktif sesuai Pembukaan UUD 1945 Alinea IV' },
      { label: 'B', text: 'Politik isolasionisme untuk menghindari seluruh urusan internasional' },
      { label: 'C', text: 'Politik netralitas pasif tanpa keterlibatan dalam penyelesaian konflik dunia' },
      { label: 'D', text: 'Politik aliansi militer strategis berorientasi blok ekonomi tertentu' },
      { label: 'E', text: 'Politik proteksionisme sepihak terhadap hubungan diplomatik kawasan' },
    ],
    correctLabel: 'A',
    fastTrick: 'Tolak pakta militer = BEBAS; aktif memediasi perdamaian & bantuan kemanusiaan = AKTIF (bukan netral pasif!).',
    explanation:
      'Politik luar negeri bebas aktif yang dirumuskan Mohammad Hatta (1948) berarti bebas menentukan sikap tanpa terikat blok militer dan aktif memperjuangkan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-6',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Sejarah Diplomasi: KAA 1955 & GNB',
    frYear: 'FR 2022-2024',
    patternName: 'Pola Peran Indonesia di Kancah Global',
    mnemonic: 'KAA-55 = In-In-Pa-Bur-Sri (Dasasila Bandung) -> Cikal Bakal GNB-61 Beograd',
    type: 'mcq',
    prompt:
      'Konferensi Asia-Afrika (KAA) yang diselenggarakan di Bandung pada 18-24 April 1955 diprakarsai oleh lima negara dan melahirkan Dasasila Bandung. Dampak strategis terbesar KAA 1955 bagi peta politik global dan peran Indonesia adalah:',
    options: [
      { label: 'A', text: 'Membentuk pakta pertahanan bersama negara-negara Asia dan Eropa Timur' },
      { label: 'B', text: 'Menyatukan mata uang seluruh negara Asia-Afrika di bawah satu bank sentral' },
      { label: 'C', text: 'Mendorong dekolonisasi bangsa terjajah serta menjadi landasan lahirnya Gerakan Non-Blok tahun 1961' },
      { label: 'D', text: 'Membubarkan Dewan Keamanan PBB dan menggantinya dengan dewan regional' },
      { label: 'E', text: 'Mengakhiri seluruh sengketa perbatasan laut di Samudra Pasifik' },
    ],
    correctLabel: 'C',
    fastTrick: 'KAA 1955 Bandung (pemrakarsa: Indonesia, India, Pakistan, Burma, Sri Lanka) -> Dasasila Bandung -> inspirasi kemerdekaan Asia-Afrika & GNB 1961!',
    explanation:
      'Dasasila Bandung menegaskan penghormatan kedaulatan, hak asasi manusia, dan penyelesaian konflik damai, yang memicu gelombang kemerdekaan negara Asia-Afrika dan melahirkan Gerakan Non-Blok (GNB) di Beograd tahun 1961.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-7',
    examSet: 2,
    category: 'TWK',
    subtopic: 'ASEAN & Deklarasi Bangkok 1967',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Peran Indonesia di Kancah Global',
    mnemonic: 'ASEAN 8-8-67 = In-Ma-Tha-Si-Fi (Adam Malik, Tun Razak, Thanat Khoman, Rajaratnam, Narciso Ramos)',
    type: 'mcq',
    prompt:
      'Indonesia merupakan salah satu dari lima negara pendiri ASEAN melalui Deklarasi Bangkok 8 Agustus 1967 yang diwakili oleh Menteri Luar Negeri Adam Malik. Prinsip fundamental kerja sama ASEAN yang selalu dijaga Indonesia untuk memelihara stabilitas kawasan Asia Tenggara adalah:',
    options: [
      { label: 'A', text: 'Intervensi militer langsung terhadap dinamika politik domestik negara anggota' },
      { label: 'B', text: 'Penyatuan sistem hukum pidana seluruh negara anggota di bawah satu parlemen' },
      { label: 'C', text: 'Penetapan pangkalan militer blok adidaya di wilayah negara anggota' },
      { label: 'D', text: 'Penghormatan kedaulatan, prinsip non-intervensi, musyawarah mufakat, serta kawasan damai bebas netral (ZOPFAN)' },
      { label: 'E', text: 'Pembatasan perdagangan bebas hanya kepada negara pendiri saja' },
    ],
    correctLabel: 'D',
    fastTrick: 'Ciri khas ASEAN Way: non-intervensi urusan dalam negeri, musyawarah-konsensus, dan ZOPFAN (Zone of Peace, Freedom and Neutrality).',
    explanation:
      'ASEAN berdiri atas dasar kerja sama ekonomi, sosial, budaya, dan stabilitas kawasan dengan menjunjung penghormatan kedaulatan, non-intervensi, penyelesaian damai, serta semangat ZOPFAN.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-8',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Peran Indonesia di PBB (Kontingen Garuda)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Peran Indonesia di Kancah Global',
    mnemonic: 'KONGA = Kontingen Garuda -> Amanat Alinea IV UUD 1945 (Ketertiban Dunia)',
    type: 'mcq',
    prompt:
      'Sejak tahun 1957 melalui misi perdamaian di Mesir (UNEF) hingga misi modern seperti UNIFIL di Lebanon, Indonesia konsisten mengirimkan pasukan penjaga perdamaian Kontingen Garuda di bawah bendera PBB. Landasan konstitusional utama keterlibatan aktif Indonesia tersebut adalah:',
    options: [
      { label: 'A', text: 'Pembukaan UUD 1945 Alinea I tentang perlawanan terhadap bentuk federasi' },
      { label: 'B', text: 'Pembukaan UUD 1945 Alinea IV tentang ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial' },
      { label: 'C', text: 'Pasal 33 ayat (3) UUD 1945 tentang pengelolaan sumber daya alam' },
      { label: 'D', text: 'Pasal 18 ayat (1) UUD 1945 tentang pembagian wilayah provinsi' },
      { label: 'E', text: 'Pasal 23D UUD 1945 tentang independensi bank sentral' },
    ],
    correctLabel: 'B',
    fastTrick: 'Setiap soal pengiriman Kontingen Garuda / diplomasi damai PBB langsung kunci: Pembukaan UUD 1945 Alinea IV (tujuan nasional ke-4)!',
    explanation:
      'Tujuan keempat negara Indonesia dalam Alinea IV Pembukaan UUD 1945 adalah ikut melaksanakan ketertiban dunia yang berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-9',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Perjanjian Sejarah: Linggarjati (1946/1947)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Kronologi Diplomasi Mempertahankan Kemerdekaan',
    mnemonic: 'LIN-REN-RO-KMB = (1) Ja-Ma-Su, (2) Garis Van Mook, (3) Kembali ke Yogya, (4) Kedaulatan RIS',
    type: 'mcq',
    prompt:
      'Dalam upaya mempertahankan kemerdekaan melalui jalur diplomasi, delegasi Indonesia yang dipimpin Sutan Sjahrir menandatangani Perjanjian Linggarjati dengan Belanda. Isi pokok perjanjian tersebut mengenai pengakuan wilayah secara de facto atas Republik Indonesia adalah:',
    options: [
      { label: 'A', text: 'Seluruh bekas wilayah Hindia Belanda termasuk Irian Barat' },
      { label: 'B', text: 'Hanya wilayah Daerah Istimewa Yogyakarta dan Surakarta' },
      { label: 'C', text: 'Kalimantan, Sulawesi, dan Maluku secara penuh' },
      { label: 'D', text: 'Wilayah di balik Garis Van Mook akibat Agresi Militer I' },
      { label: 'E', text: 'Wilayah Jawa, Madura, dan Sumatra disertai rencana pembentukan RIS' },
    ],
    correctLabel: 'E',
    fastTrick: 'LIN-REN-RO-KMB: urutan 1 Linggarjati = Ja-Ma-Su (Jawa, Madura, Sumatra) + rencana RIS & Uni Indonesia-Belanda.',
    explanation:
      'Perjanjian Linggarjati (diparaf 15 November 1946, ditandatangani 25 Maret 1947) memuat pengakuan de facto Belanda atas wilayah RI meliputi Jawa, Madura, dan Sumatra.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-10',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Perjanjian Sejarah: Renville (1948)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Kronologi Diplomasi Mempertahankan Kemerdekaan',
    mnemonic: 'LIN-REN-RO-KMB = (1) Ja-Ma-Su, (2) Garis Van Mook, (3) Kembali ke Yogya, (4) Kedaulatan RIS',
    type: 'mcq',
    prompt:
      'Setelah Agresi Militer Belanda I, Indonesia dan Belanda berunding di atas kapal perang Amerika Serikat dengan mediasi Komisi Tiga Negara (KTN). Kesepakatan yang mempersempit wilayah RI di balik Garis Van Mook dan memaksa pasukan Divisi Siliwangi berhijrah ke Jawa Tengah tersebut adalah:',
    options: [
      { label: 'A', text: 'Perjanjian Renville (17 Januari 1948)' },
      { label: 'B', text: 'Perjanjian Linggarjati (25 Maret 1947)' },
      { label: 'C', text: 'Perjanjian Roem-Royen (7 Mei 1949)' },
      { label: 'D', text: 'Konferensi Inter-Indonesia (Juli 1949)' },
      { label: 'E', text: 'Konferensi Meja Bundar (November 1949)' },
    ],
    correctLabel: 'A',
    fastTrick: 'Kata kunci kapal USS Renville + KTN + Garis Van Mook + Hijrah Siliwangi + jatuhnya Kabinet Amir Sjarifuddin = Perjanjian Renville!',
    explanation:
      'Perjanjian Renville (17 Januari 1948) sangat merugikan RI karena mengakui Garis Van Mook sehingga wilayah RI menyempit dan pasukan TNI di kantong gerilya Jawa Barat harus hijrah ke wilayah RI.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-11',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Perjanjian Roem-Royen & KMB (1949)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Kronologi Diplomasi Mempertahankan Kemerdekaan',
    mnemonic: 'LIN-REN-RO-KMB = (1) Ja-Ma-Su, (2) Garis Van Mook, (3) Kembali ke Yogya, (4) Kedaulatan RIS',
    type: 'mcq',
    prompt:
      'Pernyataan Roem-Royen (7 Mei 1949) membuka jalan bagi penyelenggaraan Konferensi Meja Bundar (KMB) di Den Haag pada akhir 1949. Pasangan hasil utama yang tepat antara Perjanjian Roem-Royen dan KMB adalah:',
    options: [
      { label: 'A', text: 'Roem-Royen mengakui Ja-Ma-Su; KMB menetapkan Garis Van Mook' },
      { label: 'B', text: 'Roem-Royen membubarkan RIS; KMB mengembalikan sistem presidensial' },
      { label: 'C', text: 'Roem-Royen mengembalikan pemerintahan RI ke Yogyakarta; KMB menghasilkan pengakuan kedaulatan Belanda kepada RIS dengan penundaan status Irian Barat' },
      { label: 'D', text: 'Roem-Royen menyerahkan Irian Barat segera; KMB membentuk Komisi Tiga Negara' },
      { label: 'E', text: 'Roem-Royen menetapkan UUDS 1950; KMB membubarkan Dewan Konstituante' },
    ],
    correctLabel: 'C',
    fastTrick: 'LIN-REN-RO-KMB: RO = Kembali ke Yogya (7 Mei 1949); KMB = Pengakuan Kedaulatan RIS (27 Des 1949) + Irian Barat ditunda 1 tahun.',
    explanation:
      'Roem-Royen memastikan pembebasan pemimpin RI dan pengembalian pemerintahan RI ke Yogyakarta, yang berlanjut ke KMB hingga pengakuan kedaulatan RIS pada 27 Desember 1949.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-12',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Sejarah: Dekrit Presiden 5 Juli 1959',
    frYear: 'FR 2021-2025',
    patternName: 'Pola Tonggak Ketatanegaraan Indonesia',
    mnemonic: 'DEKRIT 5-7-59 = BU-KEM-BEN (Bubar Konstituante, Kembali UUD 45 / Hapus UUDS 50, Bentuk MPRS-DPAS)',
    type: 'mcq',
    prompt:
      'Akibat kegagalan Badan Konstituante menyusun undang-undang dasar baru dan ketidakstabilan kabinet pada era Demokrasi Liberal, Presiden Soekarno mengeluarkan Dekrit Presiden 5 Juli 1959. Manakah pernyataan yang BUKAN merupakan isi dari ketiga diktum Dekrit Presiden 5 Juli 1959?',
    options: [
      { label: 'A', text: 'Pembubaran Badan Konstituante' },
      { label: 'B', text: 'Berlakunya kembali UUD 1945 dan tidak berlakunya lagi UUDS 1950' },
      { label: 'C', text: 'Pembentukan Majelis Permusyawaratan Rakyat Sementara (MPRS)' },
      { label: 'D', text: 'Pembentukan Dewan Pertimbangan Agung Sementara (DPAS)' },
      { label: 'E', text: 'Pembentukan Dewan Perwakilan Daerah (DPD) dan Mahkamah Konstitusi' },
    ],
    correctLabel: 'E',
    fastTrick: 'Ingat BU-KEM-BEN: Bubar Konstituante, Kembali UUD 45 (UUDS 50 gugur), Bentuk MPRS & DPAS. DPD & MK baru lahir di Amandemen 3 (2001)!',
    explanation:
      'Tiga isi pokok Dekrit Presiden 5 Juli 1959 adalah pembubaran Konstituante, berlakunya kembali UUD 1945 (tidak berlakunya UUDS 1950), serta pembentukan MPRS dan DPAS.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-13',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Otonomi Daerah: Asas Desentralisasi, Dekonsentrasi & Tugas Pembantuan',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Asas Penyelenggaraan Pemerintahan Daerah',
    mnemonic: 'DES-DEK-TUG = Desentralisasi (Serah ke Otonom), Dekonsentrasi (Limpah ke Gubernur Wakil Pusat), Tugas Pembantuan (Tugaskan Daerah/Desa)',
    type: 'mcq',
    prompt:
      'Pemerintah pusat melimpahkan sebagian kewenangan pemerintahan yang menjadi urusan pusat kepada Gubernur selaku wakil pemerintah pusat di daerah untuk mengoordinasikan penyelenggaraan urusan lintas kabupaten/kota di wilayahnya. Asas penyelenggaraan pemerintahan daerah yang diterapkan tersebut adalah:',
    options: [
      { label: 'A', text: 'Asas Desentralisasi' },
      { label: 'B', text: 'Asas Dekonsentrasi' },
      { label: 'C', text: 'Asas Tugas Pembantuan (Medebewind)' },
      { label: 'D', text: 'Asas Sentralisasi Mutlak' },
      { label: 'E', text: 'Asas Privatisasi Daerah' },
    ],
    correctLabel: 'B',
    fastTrick: 'DES-DEK-TUG: kata kunci "pelimpahan wewenang pusat kepada Gubernur sebagai wakil pemerintah pusat" = DEKONSENTRASI!',
    explanation:
      'Menurut UU No. 23 Tahun 2014, dekonsentrasi adalah pelimpahan sebagian urusan pemerintahan pusat kepada gubernur sebagai wakil pemerintah pusat atau instansi vertikal di wilayah tertentu.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-14',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Otonomi Daerah: Urusan Pemerintahan Absolut Pusat',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pembagian Urusan Pusat vs Daerah (UU 23/2014)',
    mnemonic: '6 ABSOLUT PUSAT = Po-Per-Ke-Yus-Mo-A (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter-Fiskal Nasional, Agama)',
    type: 'mcq',
    prompt:
      'Meskipun pemerintah daerah memiliki kewenangan otonomi luas untuk mengatur urusan pendidikan, kesehatan, dan pariwisata daerahnya, ada enam urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat. Manakah kebijakan berikut yang MELAMPAUI kewenangan Pemda karena termasuk urusan absolut Pusat?',
    options: [
      { label: 'A', text: 'Mengelola retribusi pasar tradisional dan angkutan umum daerah' },
      { label: 'B', text: 'Menyusun rencana tata ruang wilayah kabupaten/kota' },
      { label: 'C', text: 'Mengatur pengelolaan puskesmas dan tenaga kesehatan daerah' },
      { label: 'D', text: 'Menerbitkan mata uang daerah sendiri dan membuat perjanjian pertahanan militer dengan negara asing' },
      { label: 'E', text: 'Mengembangkan promosi objek wisata dan koperasi UMKM lokal' },
    ],
    correctLabel: 'D',
    fastTrick: 'Cek 6 ABSOLUT (Po-Per-Ke-Yus-Mo-A): mata uang (Moneter) dan perjanjian pertahanan (Politik LN + Pertahanan) mutlak milik Pusat!',
    explanation:
      'Pasal 10 UU No. 23 Tahun 2014 menetapkan 6 urusan absolut Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-15',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Integritas: LHKPN & Transparansi Kekayaan',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Instrumen Pencegahan Korupsi & Integritas ASN',
    mnemonic: 'JOKER = Jujur, Obyektif, Konsisten, Etis, Regulasi (LHKPN = Bukti Jujur + Transparan)',
    type: 'mcq',
    prompt:
      'Setiap awal tahun, seorang pejabat eselon II secara disiplin melaporkan seluruh aset pribadi, sumber perolehan, serta utang miliknya secara jujur dan lengkap dalam Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) kepada KPK sebelum tenggat waktu. Kepatuhan tersebut merupakan wujud nyata integritas dalam aspek:',
    options: [
      { label: 'A', text: 'Akuntabilitas, transparansi, dan pencegahan konflik kepentingan maupun pengayaan tidak wajar' },
      { label: 'B', text: 'Pamer capaian kekayaan pejabat kepada publik agar dihormati' },
      { label: 'C', text: 'Strategi promosi jabatan melalui popularitas media sosial' },
      { label: 'D', text: 'Pemenuhan formalitas administratif tanpa kewajiban kebenaran isi data' },
      { label: 'E', text: 'Pengalihan tanggung jawab pengawasan pajak dari instansi ke masyarakat' },
    ],
    correctLabel: 'A',
    fastTrick: 'LHKPN bukan sekadar formalitas, melainkan instrumen transparansi dan akuntabilitas penyelenggara negara untuk mencegah korupsi sejak dini.',
    explanation:
      'Pelaporan LHKPN secara jujur dan tepat waktu membuktikan keterbukaan penyelenggara negara terhadap pengawasan publik dan mencegah peningkatan kekayaan yang tidak sah (illicit enrichment).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-16',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Integritas: Whistleblowing System (WBS)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Instrumen Pencegahan Korupsi & Integritas ASN',
    mnemonic: 'BERANI + BUKTI + KANAL RESMI (WBS bukan gosip medsos, bukan diam tutup mata)',
    type: 'mcq',
    prompt:
      'Seorang analis pengadaan menemukan bukti valid adanya penggelembungan harga (mark-up) dan rekayasa spesifikasi tender yang melibatkan pejabat senior di unit kerjanya. Tindakan yang paling mencerminkan nilai keberanian dan integritas antikorupsi adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya karena khawatir keselamatan karier pribadi terganggu' },
      { label: 'B', text: 'Menyebarkan tuduhan anonim tanpa verifikasi di forum komentar media sosial' },
      { label: 'C', text: 'Melaporkan indikasi kecurangan disertai bukti pendukung yang valid melalui Whistleblowing System (WBS) resmi instansi atau Inspektorat' },
      { label: 'D', text: 'Meminta bagian komisi dari rekanan agar tidak membocorkan temuan tersebut' },
      { label: 'E', text: 'Mengundurkan diri secara diam-diam tanpa melaporkan penyimpangan anggaran negara' },
    ],
    correctLabel: 'C',
    fastTrick: 'Integritas WBS: BERANI bertindak + berbasis BUKTI valid + lewat KANAL RESMI yang melindungi pelapor!',
    explanation:
      'Melaporkan dugaan tindak pidana korupsi melalui kanal Whistleblowing System (WBS) resmi dengan data objektif mewujudkan nilai keberanian, kejujuran, dan tanggung jawab melindungi keuangan negara.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-17',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Integritas: Menolak Nepotisme & Sistem Merit',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Tolak Gratifikasi & Konflik Kepentingan',
    mnemonic: 'JOKER = Jujur, Obyektif, Konsisten, Etis, Regulasi (Anti KKN: Nilai Kompetensi, Bukan Kekerabatan)',
    type: 'mcq',
    prompt:
      'Sebagai ketua panitia seleksi tenaga kontrak teknis di dinas daerah, Bu Laras dihubungi oleh seorang kerabat pejabat yang meminta agar keponakannya diluluskan meski nilai tes praktiknya jauh di bawah ambang batas. Bu Laras menolak permintaan tersebut dan tetap mengumumkan kelulusan murni berdasarkan peringkat nilai objektif. Nilai integritas utama yang ditegakkan adalah:',
    options: [
      { label: 'A', text: 'Solidaritas kekeluargaan di lingkungan birokrasi' },
      { label: 'B', text: 'Keadilan, objektivitas, dan penolakan tegas terhadap praktik nepotisme' },
      { label: 'C', text: 'Loyalitas mutlak tanpa syarat kepada pejabat daerah' },
      { label: 'D', text: 'Fleksibilitas prosedur demi menjaga hubungan sosial' },
      { label: 'E', text: 'Otonomi mutlak panitia tanpa standar penilaian' },
    ],
    correctLabel: 'B',
    fastTrick: 'Menilai berdasarkan kompetensi dan menolak titipan keluarga = adil, objektif, anti-nepotisme (inti sistem merit ASN).',
    explanation:
      'Menolak intervensi kekerabatan dan menjaga objektivitas seleksi mewujudkan nilai keadilan serta profesionalisme yang menjadi pilar utama pemberantasan KKN.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-18',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Integritas: Netralitas ASN dalam Pemilu',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Netralitas & Kode Etik ASN',
    mnemonic: 'ASN NETRAL = NO Pose Simbol, NO Like/Share Kampanye, NO Pengaruh Parpol (UU 20/2023)',
    type: 'mcq',
    prompt:
      'Menjelang masa kampanye pemilu, seorang ASN tetap menggunakan hak pilihnya di bilik suara secara rahasia, namun menolak permintaan teman lama untuk membagikan poster visi-misi pasangan calon di status media sosial pribadinya maupun berfoto dengan pose jari simbol nomor urut. Sikap ASN tersebut sesuai dengan:',
    options: [
      { label: 'A', text: 'Sikap apolitis yang melanggar hak konstitusional warga negara' },
      { label: 'B', text: 'Pembatasan kebebasan berserikat secara tidak sah oleh instansi' },
      { label: 'C', text: 'Ketidakpedulian terhadap proses demokrasi nasional' },
      { label: 'D', text: 'Asas netralitas ASN dalam UU No. 20 Tahun 2023 agar pelayanan publik tetap bebas dari intervensi politik praktis' },
      { label: 'E', text: 'Kewajiban ASN menjadi juru kampanye hanya di luar jam kantor' },
    ],
    correctLabel: 'D',
    fastTrick: 'ASN tetap punya hak pilih di bilik suara (rahasia), tetapi DILARANG memihak/kampanye termasuk di medsos pribadi (like/share/pose simbol)!',
    explanation:
      'UU No. 20 Tahun 2023 tentang ASN mewajibkan setiap pegawai ASN menjaga netralitas, tidak berpihak dari pengaruh partai politik maupun peserta pemilu baik di ruang fisik maupun digital.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-19',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Pancasila Sila 1 (Kebebasan Keyakinan & Non-Pemaksaan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pengamalan 45 Butir Pancasila',
    mnemonic: '1-TUHAN (Taqwa, Hormat Agama Lain, Tidak Memaksakan Keyakinan)',
    type: 'mcq',
    prompt:
      'Dalam pendataan layanan administrasi kependudukan di sebuah kabupaten, petugas melayani masyarakat penganut agama mayoritas, minoritas, maupun penghayat kepercayaan terhadap Tuhan Yang Maha Esa secara setara serta tidak memaksakan suatu keyakinan tertentu kepada warga. Sikap tersebut merupakan pengamalan Pancasila terutama:',
    options: [
      { label: 'A', text: 'Sila pertama, tentang tidak memaksakan suatu agama dan kepercayaan terhadap Tuhan Yang Maha Esa kepada orang lain' },
      { label: 'B', text: 'Sila kedua, tentang kewajiban mengikuti budaya internasional' },
      { label: 'C', text: 'Sila ketiga, tentang penguasaan ekonomi kerakyatan' },
      { label: 'D', text: 'Sila keempat, tentang pengambilan keputusan melalui pemungutan suara' },
      { label: 'E', text: 'Sila kelima, tentang penghematan biaya operasional kantor' },
    ],
    correctLabel: 'A',
    fastTrick: 'Kata kunci: agama, kepercayaan terhadap Tuhan YME, toleransi ibadah, tidak memaksakan keyakinan = mutlak Sila 1!',
    explanation:
      'Salah satu butir utama Sila Pertama (Ketuhanan Yang Maha Esa) adalah saling menghormati kebebasan menjalankan ibadah dan tidak memaksakan suatu agama atau kepercayaan kepada orang lain.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-20',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Pancasila Sila 2 (Kemanusiaan Universal & Kesetaraan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Jebakan Sila 2 vs Sila 5',
    mnemonic: '2-HAM (Individu, Empati, Kemanusiaan Lintas Bangsa) vs 5-RATA (Fasilitas Publik, Keadilan Ekonomi)',
    type: 'mcq',
    prompt:
      'Ketika gempa bumi dahsyat melanda sebuah negara sahabat di kawasan Asia, para relawan Indonesia dan tim medis pemerintah segera mengirimkan bantuan kemanusiaan serta layanan kesehatan darurat tanpa memandang perbedaan ras, agama, maupun kewarganegaraan para korban. Tindakan tersebut paling tepat mencerminkan pengamalan:',
    options: [
      { label: 'A', text: 'Sila pertama' },
      { label: 'B', text: 'Sila kedua' },
      { label: 'C', text: 'Sila ketiga' },
      { label: 'D', text: 'Sila keempat' },
      { label: 'E', text: 'Sila kelima' },
    ],
    correctLabel: 'B',
    fastTrick: 'Bantuan kemanusiaan lintas bangsa + mengakui kesamaan derajat manusia tanpa beda ras/keturunan = butir Sila 2 (Kemanusiaan yang Adil dan Beradab)!',
    explanation:
      'Sila Kedua memuat nilai menjunjung tinggi nilai kemanusiaan, gemar melakukan kegiatan kemanusiaan, serta mengembangkan sikap hormat-menghormati dan bekerja sama dengan bangsa lain sebagai bagian dari seluruh umat manusia.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-21',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Pancasila Sila 3 (Cinta Tanah Air & Produk Nusantara)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pengamalan Sila 3 vs Sila 4',
    mnemonic: '3-SATU (Gotong Royong, Cinta Produk Lokal, Bangga Berbangsa Indonesia, Rela Berkorban)',
    type: 'mcq',
    prompt:
      'Seorang delegasi muda Indonesia dalam konferensi ekonomi internasional mengenakan pakaian tenun ikat karya perajin lokal NTT dan aktif mempromosikan keragaman wastra nusantara sebagai identitas budaya bangsa yang membanggakan. Perilaku tersebut mencerminkan pengamalan Pancasila:',
    options: [
      { label: 'A', text: 'Sila pertama, sebagai kewajiban ritual keagamaan' },
      { label: 'B', text: 'Sila kedua, sebagai tuntutan standar mode global' },
      { label: 'C', text: 'Sila ketiga, tentang rasa cinta tanah air dan bangga berkebangsaan serta bertanah air Indonesia' },
      { label: 'D', text: 'Sila keempat, tentang tata cara persidangan internasional' },
      { label: 'E', text: 'Sila kelima, tentang kewajiban membayar pajak ekspor' },
    ],
    correctLabel: 'C',
    fastTrick: '3-SATU: bangga budaya nasional, cinta produk dalam negeri, dan menjaga nama baik Indonesia di forum dunia = Sila 3!',
    explanation:
      'Mengembangkan rasa cinta kepada tanah air serta rasa kebanggaan berkebangsaan dan bertanah air Indonesia merupakan butir pengamalan Sila Ketiga Pancasila.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-22',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Pancasila Sila 4 (Musyawarah Berhikmat & Tanggung Jawab Moral)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pengamalan Sila 3 vs Sila 4',
    mnemonic: '4-MUSYAWARAH (Tidak Paksa Kehendak, Hikmat Kebijaksanaan, Tanggung Jawab Moral ke Tuhan & Rakyat)',
    type: 'mcq',
    prompt:
      'Pemerintah kota hendak menata ulang kawasan pedagang kaki lima agar tertib tanpa mematikan mata pencaharian warga. Sebelum menetapkan peraturan, pemerintah mengundang perwakilan pedagang, tokoh warga, dan ahli tata kota untuk bermusyawarah dengan akal sehat dan hati nurani hingga tercapai mufakat yang dapat dipertanggungjawabkan secara moral. Proses ini mengamalkan:',
    options: [
      { label: 'A', text: 'Sila pertama' },
      { label: 'B', text: 'Sila kedua' },
      { label: 'C', text: 'Sila ketiga' },
      { label: 'D', text: 'Sila keempat' },
      { label: 'E', text: 'Sila kelima' },
    ],
    correctLabel: 'D',
    fastTrick: 'Kata kunci "bermusyawarah, akal sehat, hati nurani, mufakat, dapat dipertanggungjawabkan secara moral" = langsung Sila 4!',
    explanation:
      'Butir Sila Keempat menekankan musyawarah untuk mufakat diliputi semangat kekeluargaan, berlandaskan akal sehat serta hati nurani yang luhur, dan dipertanggungjawabkan secara moral kepada Tuhan YME dan masyarakat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-23',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Pancasila Sila 5 (Menghargai Hasil Karya Orang Lain / HAKI)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Jebakan Sila 2 vs Sila 5',
    mnemonic: '5-RATA-KARYA = Keadilan Sosial, Hidup Sederhana, Kerja Keras, HARGAI HASIL KARYA ORANG LAIN (Anti Bajak/Plagiasi)',
    type: 'mcq',
    prompt:
      'Tim pengembang aplikasi di sebuah kementerian menolak menggunakan perangkat lunak bajakan serta selalu mencantumkan lisensi resmi dan atribusi pembuat kode sumber terbuka yang dimanfaatkan dalam sistem pelayanan publik. Dalam butir-butir pengamalan Pancasila, sikap menghargai hasil karya orang lain yang bermanfaat bagi kemajuan bersama termasuk:',
    options: [
      { label: 'A', text: 'Sila pertama' },
      { label: 'B', text: 'Sila kedua' },
      { label: 'C', text: 'Sila ketiga' },
      { label: 'D', text: 'Sila keempat' },
      { label: 'E', text: 'Sila kelima' },
    ],
    correctLabel: 'E',
    fastTrick: 'Jebakan klasik FR CPNS! "Suka menghargai hasil karya orang lain (anti plagiasi/pembajakan HAKI)" adalah butir SILA 5, bukan Sila 2!',
    explanation:
      'Sesuai 45 Butir Pengamalan Pancasila (TAP MPR No. I/MPR/2003), suka menghargai hasil karya orang lain yang bermanfaat bagi kemajuan dan kesejahteraan bersama merupakan pengamalan Sila Kelima.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-24',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Bela Negara & Ancaman Hibrida',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Bela Negara Non-Fisik & Ancaman Modern',
    mnemonic: 'BELA-PRO + HIBRIDA = Gabungan Militer + Non-Militer (Siber, Hoaks, Ekonomi) -> Lawan Lewat Profesi & Literasi',
    type: 'mcq',
    prompt:
      'Suatu negara menghadapi serangan terkoordinasi yang memadukan pelumpuhan jaringan listrik lewat serangan siber (ransomware), kampanye disinformasi di media sosial untuk memecah belah warga, serta tekanan manipulasi pasar komoditas strategis. Bentuk ancaman kontemporer yang menggabungkan metode militer dan non-militer secara serentak ini disebut:',
    options: [
      { label: 'A', text: 'Ancaman konvensional tradisional semata' },
      { label: 'B', text: 'Ancaman hibrida yang menuntut kesiapsiagaan bela negara lintas profesi termasuk ketahanan siber dan literasi publik' },
      { label: 'C', text: 'Konflik agraria lokal berskala desa' },
      { label: 'D', text: 'Dinamika persaingan dagang rutin antarperusahaan' },
      { label: 'E', text: 'Bencana alam non-antropogenik' },
    ],
    correctLabel: 'B',
    fastTrick: 'Kata kunci "gabungan serangan siber + disinformasi + ekonomi/militer serentak" = ANCAMAN HIBRIDA (UU No. 23 Tahun 2019 tentang PSDN)!',
    explanation:
      'UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional (PSDN) mengelompokkan ancaman menjadi militer, non-militer, dan hibrida (keterpaduan keduanya), yang menuntut partisipasi bela negara seluruh warga sesuai profesi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-25',
    examSet: 2,
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 14: Grasi, Rehabilitasi, Amnesti, Abolisi)',
    frYear: 'FR 2021-2025',
    patternName: 'Pola Hak Prerogatif Presiden (Pasal 14 UUD 1945)',
    mnemonic: 'GRA-RE-MA | AM-AB-DPR (Grasi & Rehabilitasi -> pertimbangan MA; Amnesti & Abolisi -> pertimbangan DPR)',
    type: 'mcq',
    prompt:
      'Sesuai ketentuan Pasal 14 UUD 1945 hasil amandemen, Presiden memiliki kewenangan memberikan grasi, rehabilitasi, amnesti, dan abolisi dengan memperhatikan pertimbangan lembaga negara yang berbeda. Pasangan kewenangan Presiden dan lembaga pemberi pertimbangan yang BENAR adalah:',
    options: [
      { label: 'A', text: 'Grasi dan amnesti memperhatikan pertimbangan Mahkamah Agung' },
      { label: 'B', text: 'Abolisi dan rehabilitasi memperhatikan pertimbangan DPR' },
      { label: 'C', text: 'Grasi dan rehabilitasi memperhatikan pertimbangan Mahkamah Agung; amnesti dan abolisi memperhatikan pertimbangan DPR' },
      { label: 'D', text: 'Keempatnya cukup memperhatikan pertimbangan Mahkamah Konstitusi' },
      { label: 'E', text: 'Amnesti memperhatikan pertimbangan DPD; grasi memperhatikan pertimbangan MPR' },
    ],
    correctLabel: 'C',
    fastTrick: 'Hafal 3 detik: GRA-RE-MA (Pasal 14 ayat 1: Grasi & Rehabilitasi = MA) | AM-AB-DPR (Pasal 14 ayat 2: Amnesti & Abolisi = DPR)!',
    explanation:
      'Pasal 14 ayat (1) UUD 1945 menyatakan Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan MA, sedangkan ayat (2) menyatakan Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan DPR.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-26',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (EYD V: Tanda Koma & Titik Koma)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Tanda Baca EYD V',
    mnemonic: 'KOMA SEBELUM TE-ME-SE (tetapi, melainkan, sedangkan) | KOMA SETELAH O-NA-JA (Oleh karena itu, Namun, Jadi)',
    type: 'mcq',
    prompt:
      'Manakah kalimat berikut yang menggunakan tanda koma (,) dan titik koma (;) secara PALING TEPAT sesuai kaidah EYD V?',
    options: [
      { label: 'A', text: 'Rencana anggaran sudah disusun rapi tetapi, realisasi di lapangan masih terhambat distribusi.' },
      { label: 'B', text: 'Oleh karena itu seluruh satuan kerja wajib menyampaikan laporan sebelum hari Jumat.' },
      { label: 'C', text: 'Tim pertama memeriksa bukti kas; tim kedua menelusuri daftar aset; dan tim ketiga menyusun rekomendasi.' },
      { label: 'D', text: 'Ayah membeli beras, gula, dan kopi, sedangkan, ibu menyiapkan dokumen perjalanan.' },
      { label: 'E', text: 'Namun demikian; keputusan final tetap menunggu hasil audit menyeluruh.' },
    ],
    correctLabel: 'C',
    fastTrick: 'Cek jebakan: "tetapi" koma di SEBELUM (bukan sesudah); "Oleh karena itu," & "Namun demikian," wajib diikuti KOMA (bukan titik koma); titik koma memisahkan klausa setara pada kalimat majemuk!',
    explanation:
      'Sesuai EYD V, tanda titik koma dipakai untuk memisahkan bagian kalimat yang sejenis dan setara. Opsi A dan D salah letak koma pada tetapi/sedangkan; opsi B kurang koma setelah "Oleh karena itu"; opsi E salah memakai titik koma setelah "Namun demikian".',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-27',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (EYD V: Kata Serapan Baku)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Kata Serapan Baku KBBI & EYD V',
    mnemonic: 'A-AU-HIE-KA-PRA = Apotek, Autentik, Hierarki, Karier, Praktik (Anti Apotik/Otentik/Hirarki/Karir/Praktek)',
    type: 'mcq',
    prompt:
      'Manakah deret kata serapan berikut yang SELURUHNYA ditulis secara baku sesuai Kamus Besar Bahasa Indonesia (KBBI) dan kaidah EYD V?',
    options: [
      { label: 'A', text: 'apotik, autentik, hierarki, karier, praktik' },
      { label: 'B', text: 'apotek, otentik, hirarki, karier, praktik' },
      { label: 'C', text: 'apotek, autentik, hierarki, karir, praktek' },
      { label: 'D', text: 'apotek, autentik, hierarki, karier, praktik' },
      { label: 'E', text: 'apotik, otentik, hirarki, karir, praktek' },
    ],
    correctLabel: 'D',
    fastTrick: 'Eliminasi cepat: coret apotik (A, E), coret otentik/hirarki (B), coret karir/praktek (C) -> langsung kunci D!',
    explanation:
      'Bentuk baku dalam KBBI adalah apotek (bukan apotik), autentik (bukan otentik), hierarki (bukan hirarki), karier (bukan karir), dan praktik (bukan praktek).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-28',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (EYD V: Peluluhan Imbuhan meN-/peN-)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Peluluhan K-T-S-P Bahasa Indonesia',
    mnemonic: 'K-T-S-P + VOKAL = LULUH (memesona, menerjemahkan) | K-T-S-P + KONSONAN (Gugus) = TETAP (memproses, mengkritik)',
    type: 'mcq',
    prompt:
      'Dalam kaidah pembentukan kata berimbuhan meN- dan peN-, fonem awal k, t, s, p mengalami peluluhan jika diikuti huruf vokal, tetapi tidak luluh jika berupa gugus konsonan (kluster). Manakah deret bentukan kata yang SELURUHNYA BENAR?',
    options: [
      { label: 'A', text: 'mempesona, merubah, memproses, mengkritik' },
      { label: 'B', text: 'memesona, mengubah, memproses, mengkritik' },
      { label: 'C', text: 'memesona, mengubah, memroses, mengritik' },
      { label: 'D', text: 'mempesona, mengubah, memroses, mengkritik' },
      { label: 'E', text: 'memesona, merubah, memproses, mengritik' },
    ],
    correctLabel: 'B',
    fastTrick: 'Cek 4 jebakan paling sering: pesona -> memesona (p+e luluh), ubah -> mengubah (bukan merubah!), proses -> memproses (pr kluster tak luluh), kritik -> mengkritik (kr kluster tak luluh)!',
    explanation:
      'Kata dasar pesona (p + vokal e) luluh menjadi memesona; kata dasar ubah berimbuhan meN- menjadi mengubah; sedangkan proses (pr-) dan kritik (kr-) diawali gugus konsonan sehingga tetap menjadi memproses dan mengkritik.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-29',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Kalimat Utama & Ide Pokok Induktif)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Ide Pokok Deduktif vs Induktif',
    mnemonic: 'DE-ATAS, IN-BAWAH (Cek penanda simpulan "oleh karena itu / dengan demikian / jadi" di kalimat terakhir)',
    type: 'mcq',
    prompt:
      'Bacalah paragraf berikut: "Pada tahun 2024, pemanfaatan aplikasi peta lahan berbasis satelit mampu mendeteksi titik kebakaran gambut dua jam lebih cepat dibanding patroli manual. Di wilayah pesisir, sensor ketinggian air otomatis telah memberi peringatan dini banjir rob kepada nelayan setempat. Sementara itu, integrasi data iklim membantu petani menyesuaikan jadwal tanam agar terhindar dari gagal panen. Dengan demikian, pemanfaatan teknologi pemantauan lingkungan berperan penting dalam memperkuat mitigasi bencana di Indonesia." Ide pokok paragraf tersebut adalah:',
    options: [
      { label: 'A', text: 'Kegagalan patroli manual dalam mendeteksi kebakaran gambut di Indonesia' },
      { label: 'B', text: 'Cara petani pesisir memasang sensor banjir rob pada lahan gambut' },
      { label: 'C', text: 'Jadwal tanam petani Indonesia selalu berubah setiap tahun akibat curah hujan' },
      { label: 'D', text: 'Keunggulan aplikasi peta satelit dibandingkan seluruh metode pertanian tradisional' },
      { label: 'E', text: 'Peran penting teknologi pemantauan lingkungan dalam memperkuat mitigasi bencana di Indonesia' },
    ],
    correctLabel: 'E',
    fastTrick: 'Lihat penanda "Dengan demikian," di kalimat terakhir -> pola IN-BAWAH (Induktif)! Inti kalimat terakhir itulah ide pokoknya.',
    explanation:
      'Kalimat 1-3 menyajikan rincian contoh spesifik (gambut, pesisir, petani), lalu kalimat ke-4 merangkum gagasan umum dengan konjungsi simpulan "Dengan demikian," sehingga ide pokok terletak di akhir paragraf.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-twk-30',
    examSet: 2,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Simpulan Paragraf)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Menarik Simpulan Paragraf Akurat',
    mnemonic: 'SIMPULAN SAH = Rangkum Seluruh Fakta Teks + JANGAN Lebihkan di Luar Teks',
    type: 'mcq',
    prompt:
      'Bacalah teks berikut: "Peralihan pembangkit listrik dari batu bara ke energi surya dan panas bumi membutuhkan investasi awal yang besar untuk infrastruktur jaringan transmisi. Meski demikian, dalam jangka panjang biaya operasional pembangkit energi terbarukan jauh lebih stabil karena tidak bergantung pada fluktuasi harga bahan bakar fosil global serta menekan emisi karbon nasional." Simpulan yang paling tepat berdasarkan paragraf tersebut adalah:',
    options: [
      { label: 'A', text: 'Seluruh pembangkit batu bara di Indonesia akan ditutup total pada tahun depan' },
      { label: 'B', text: 'Investasi energi surya dan panas bumi lebih murah sejak hari pertama pembangunan dibandingkan batu bara' },
      { label: 'C', text: 'Meski memerlukan investasi awal besar, transisi ke energi terbarukan memberikan stabilitas biaya jangka panjang dan manfaat penurunan emisi' },
      { label: 'D', text: 'Harga bahan bakar fosil global tidak pernah memengaruhi biaya operasional listrik nasional' },
      { label: 'E', text: 'Pembangkit panas bumi tidak memerlukan jaringan transmisi listrik sama sekali' },
    ],
    correctLabel: 'C',
    fastTrick: 'Coret opsi yang mengarang di luar teks ("tahun depan" A) atau bertentangan dengan teks (B, D, E). Simpulan sah memadukan dua kalimat kunci teks!',
    explanation:
      'Opsi C merangkum utuh kedua unsur paragraf: tantangan investasi awal besar sekaligus manfaat jangka panjang berupa stabilitas biaya operasional dan pengurangan emisi karbon.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },

  // ======================== 35 TIU (s2-tiu-1 .. s2-tiu-35) ========================
  {
    id: 's2-tiu-1',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Berantai & Modus Ponens',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Silogisme Hipotetis Berantai (P -> Q -> R)',
    mnemonic: 'RANTAI PONENS = P -> Q, Q -> R, P terjadi => PASTI R terjadi',
    type: 'mcq',
    prompt:
      'Premis 1: Jika semua desa terhubung jaringan serat optik, maka pelayanan kependudukan berbasis daring dapat berjalan lancar. Premis 2: Jika pelayanan kependudukan berbasis daring dapat berjalan lancar, maka antrean fisik di kantor kecamatan menurun drastis. Premis 3: Saat ini semua desa di Kabupaten X telah terhubung jaringan serat optik. Simpulan yang paling sah adalah:',
    options: [
      { label: 'A', text: 'Sebagian kantor kecamatan di Kabupaten X ditutup sementara' },
      { label: 'B', text: 'Antrean fisik di kantor kecamatan Kabupaten X menurun drastis' },
      { label: 'C', text: 'Pelayanan kependudukan berbasis daring belum tentu berjalan lancar' },
      { label: 'D', text: 'Tidak semua desa di Kabupaten X memerlukan pelayanan kependudukan' },
      { label: 'E', text: 'Jaringan serat optik hanya bermanfaat di kantor kecamatan' },
    ],
    correctLabel: 'B',
    fastTrick: 'Coret kalimat tengah yang sama (Q): P -> Q dan Q -> R menghasilkan P -> R. Karena P terjadi di Kabupaten X, maka R pasti terjadi!',
    explanation:
      'Dengan silogisme hipotetis diperoleh "Jika semua desa terhubung serat optik (P), maka antrean fisik menurun drastis (R)". Karena P terpenuhi, berdasarkan Modus Ponens disimpulkan R terjadi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-2',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Modus Tollens & Hukum De Morgan',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Modus Tollens Majemuk (~(A dan B) = ~A atau ~B)',
    mnemonic: 'TOLAK BELAKANG = TOLAK DEPAN | INGKAR "DAN" JADI "ATAU" (~(A^B) = ~A v ~B)',
    type: 'mcq',
    prompt:
      'Premis 1: Jika peserta ujian membawa kartu peserta dan kartu identitas asli, maka peserta diperbolehkan masuk ruang CAT. Premis 2: Riko tidak diperbolehkan masuk ruang CAT. Simpulan yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Riko pasti tidak membawa kartu peserta dan pasti tidak membawa kartu identitas asli' },
      { label: 'B', text: 'Riko terlambat datang ke lokasi ujian CAT' },
      { label: 'C', text: 'Riko membawa kartu peserta dan membawa kartu identitas asli' },
      { label: 'D', text: 'Riko tidak membawa kartu peserta atau tidak membawa kartu identitas asli' },
      { label: 'E', text: 'Semua peserta yang masuk ruang CAT tidak diperiksa identitasnya' },
    ],
    correctLabel: 'D',
    fastTrick: 'Modus Tollens membalikkan syarat depan: ~(A DAN B) menurut Hukum De Morgan menjadi (~A ATAU ~B)! Hati-hati jebakan kata "dan" di opsi A.',
    explanation:
      'Syarat masuk ruang CAT membutuhkan KEDUANYA (kartu peserta DAN identitas asli). Jika tidak boleh masuk (~Q), cukup salah satu saja yang tidak dipenuhi (~A ATAU ~B).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-3',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Kuantifikator',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Silogisme Semua + Sebagian',
    mnemonic: 'SE-MO-SE = Semua + Sebagian PASTI Sebagian (Jangan Pilih "Semua")',
    type: 'mcq',
    prompt:
      'Premis 1: Semua produk pangan olahan yang dipasarkan secara nasional wajib memiliki izin edar BPOM. Premis 2: Sebagian produk UMKM binaan koperasi merupakan produk pangan olahan yang dipasarkan secara nasional. Simpulan yang sah adalah:',
    options: [
      { label: 'A', text: 'Sebagian produk UMKM binaan koperasi wajib memiliki izin edar BPOM' },
      { label: 'B', text: 'Semua produk UMKM binaan koperasi wajib memiliki izin edar BPOM' },
      { label: 'C', text: 'Semua produk yang memiliki izin edar BPOM berasal dari UMKM binaan koperasi' },
      { label: 'D', text: 'Tidak ada produk UMKM binaan koperasi yang memerlukan izin edar BPOM' },
      { label: 'E', text: 'Sebagian produk pangan olahan nasional tidak wajib memiliki izin edar BPOM' },
    ],
    correctLabel: 'A',
    fastTrick: 'SE-MO-SE: Premis 1 (Semua) + Premis 2 (Sebagian) -> coret frasa penghubung "produk pangan olahan yang dipasarkan secara nasional", simpulan PASTI "Sebagian..."!',
    explanation:
      'Irisan antara sebagian produk UMKM koperasi dan himpunan produk pangan olahan nasional otomatis mewarisi kewajiban izin edar BPOM, sehingga sebagian produk UMKM tersebut wajib berizin edar BPOM.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-4',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Negasi / Ingkaran Implikasi',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Ingkaran Pernyataan "Jika P maka Q"',
    mnemonic: 'INGKAR IMPLIKASI = DEPAN TETAP + TETAPI/DAN + BELAKANG BANTAH (~(P->Q) = P ^ ~Q)',
    type: 'mcq',
    prompt:
      'Ingkaran (negasi) yang secara logika paling tepat dari pernyataan: "Jika tingkat literasi digital ASN meningkat, maka kebocoran data instansi dapat dicegah" adalah:',
    options: [
      { label: 'A', text: 'Jika tingkat literasi digital ASN tidak meningkat, maka kebocoran data instansi tidak dapat dicegah' },
      { label: 'B', text: 'Jika kebocoran data instansi tidak dapat dicegah, maka tingkat literasi digital ASN tidak meningkat' },
      { label: 'C', text: 'Tingkat literasi digital ASN tidak meningkat dan kebocoran data instansi tetap dapat dicegah' },
      { label: 'D', text: 'Tingkat literasi digital ASN tidak meningkat atau kebocoran data instansi dapat dicegah' },
      { label: 'E', text: 'Tingkat literasi digital ASN meningkat, tetapi kebocoran data instansi tidak dapat dicegah' },
    ],
    correctLabel: 'E',
    fastTrick: 'Ingkaran "Jika P maka Q" BUKAN "Jika ~P maka ~Q"! Rumus mutlak: P terjadi TETAPI/DAN Q tidak terjadi (P ^ ~Q).',
    explanation:
      'Sebuah implikasi P -> Q bernilai salah (terbantahkan) hanya pada satu kondisi, yakni saat syarat P terpenuhi (literasi digital meningkat) namun akibat Q gagal terjadi (kebocoran data tidak dapat dicegah).',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-5',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Analogi Kalimat S-P-O (Profesi & Instrumen)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analogi Kalimat Setara (CPNS 2023-2026)',
    mnemonic: 'JEMBATAN SEARAH = [Ahli] memantau/mengukur [Fenomena] dengan [Alat Ukur Khusus]',
    type: 'mcq',
    prompt:
      'Kalimat yang memiliki pola hubungan paling setara dengan "Meteorolog memantau pola angin dengan menggunakan anemometer" adalah:',
    options: [
      { label: 'A', text: 'Dokter merawat pasien rawat inap di dalam ruang rumah sakit' },
      { label: 'B', text: 'Tukang kayu mengolah papan jati menjadi lemari pakaian' },
      { label: 'C', text: 'Seismolog mendeteksi getaran gempa dengan menggunakan seismograf' },
      { label: 'D', text: 'Pustakawan menata ribuan buku baru bersama para relawan' },
      { label: 'E', text: 'Barometer digunakan untuk mengukur tekanan udara di wilayah pegunungan' },
    ],
    correctLabel: 'C',
    fastTrick: 'Cek urutan dan peran: [Ahli/Profesi] + [verba aktif mendeteksi fenomena alam] + [alat ukur spesifik]. Opsi E terbalik (pasif, alat di depan)!',
    explanation:
      'Meteorolog (ahli) memantau pola angin (fenomena alam) memakai anemometer (alat ukur khusus), sejajar persis dengan Seismolog mendeteksi getaran gempa memakai seismograf.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-6',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Analogi Kalimat S-P-O (Sebab-Dampak Berantai)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analogi Kalimat Setara (CPNS 2023-2026)',
    mnemonic: 'JEMBATAN SEARAH = [Pemicu] merusak [Objek Antara] sehingga memicu [Dampak Lanjutan]',
    type: 'mcq',
    prompt:
      'Hubungan sebab-akibat pada kalimat "Pemanasan global mencairkan gletser kutub sehingga menaikkan permukaan air laut" paling setara dengan:',
    options: [
      { label: 'A', text: 'Petani memupuk tanaman padi agar hasil panen musim ini melimpah' },
      { label: 'B', text: 'Penebangan liar menggunduli hutan hulu sehingga memicu banjir bandang di hilir' },
      { label: 'C', text: 'Banjir bandang merusak jembatan desa karena hujan turun sejak malam' },
      { label: 'D', text: 'Pemerintah membangun bendungan irigasi untuk mengatasi kekeringan sawah' },
      { label: 'E', text: 'Masyarakat membersihkan saluran drainase setiap akhir pekan secara bergotong royong' },
    ],
    correctLabel: 'B',
    fastTrick: 'Urutan acuan: [Faktor perusak] -> [perubahan fisik lingkungan] -> "sehingga" -> [dampak bencana lanjutan]. Opsi C urutannya terbalik (akibat dulu baru sebab)!',
    explanation:
      'Pemanasan global -> mencairkan gletser -> menaikkan muka air laut memiliki struktur rantai sebab-akibat negatif searah yang identik dengan penebangan liar -> menggunduli hutan hulu -> memicu banjir bandang di hilir.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-7',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Analogi Kalimat S-P-O (Pelaku-Lokasi-Alat-Hasil)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analogi Kalimat Setara (CPNS 2023-2026)',
    mnemonic: 'JEMBATAN SEARAH = [Pelaku] ke [Lokasi] membawa [Alat] untuk mengambil [Hasil Alam]',
    type: 'mcq',
    prompt:
      'Kalimat yang paling paralel strukturnya dengan "Nelayan melaut membawa jala untuk menangkap ikan" adalah:',
    options: [
      { label: 'A', text: 'Kurir mengendarai sepeda motor melintasi jalan raya untuk pulang ke rumah' },
      { label: 'B', text: 'Ikan segar dijual oleh pedagang di pasar pelelangan sejak subuh' },
      { label: 'C', text: 'Siswa membawa tas sekolah berisi buku tulis dan penggaris plastik' },
      { label: 'D', text: 'Petani ke sawah membawa sabit untuk memanen padi' },
      { label: 'E', text: 'Sabit dan cangkul disimpan petani di dalam gudang peralatan' },
    ],
    correctLabel: 'D',
    fastTrick: 'Cocokkan 4 simpul: Nelayan->Petani, melaut->ke sawah, membawa jala->membawa sabit, menangkap ikan->memanen padi!',
    explanation:
      'Pola [Pekerja primer] menuju [lokasi kerja] membawa [alat kerja] untuk memperoleh [hasil alam] terpenuhi utuh pada opsi D.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-8',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Penalaran Analitis Jadwal Piket',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Penalaran Analitis Jadwal & Urutan',
    mnemonic: 'KUNCI JANGKAR DULU (Slot Pasti + Pasangan Gandeng -> Baru Saring Larangan)',
    type: 'mcq',
    prompt:
      'Lima pegawai loket (Dita, Eko, Fajar, Gita, dan Hadi) mendapat jadwal piket masing-masing satu hari dari Senin hingga Jumat dengan ketentuan: (1) Hadi piket pada hari Rabu; (2) Eko piket tepat satu hari sebelum Gita; (3) Dita piket setelah Gita; (4) Fajar tidak piket pada hari Senin maupun hari Jumat. Pegawai yang bertugas piket pada hari Kamis adalah:',
    options: [
      { label: 'A', text: 'Dita' },
      { label: 'B', text: 'Eko' },
      { label: 'C', text: 'Fajar' },
      { label: 'D', text: 'Gita' },
      { label: 'E', text: 'Hadi' },
    ],
    correctLabel: 'C',
    fastTrick: 'Rabu=Hadi. Pasangan gandeng (Eko-Gita) tinggal (Sen-Sel) atau (Kam-Jum). Karena Dita SETELAH Gita, Gita tak mungkin Jumat -> maka Sen=Eko, Sel=Gita! Sisa Kam & Jum untuk Fajar & Dita; Fajar != Jumat -> Kam=Fajar, Jum=Dita!',
    explanation:
      'Urutan jadwal lengkap yang memenuhi semua syarat adalah: Senin = Eko, Selasa = Gita, Rabu = Hadi, Kamis = Fajar, Jumat = Dita. Jadi jadwal hari Kamis adalah Fajar.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-9',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Penalaran Analitis Urutan Lantai Gedung',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Penalaran Analitis Jadwal & Urutan',
    mnemonic: 'KUNCI JANGKAR DULU (Gambar Lantai 1-6 Vertikal, Isi Posisi Tetap, Baru Pasang Selisih)',
    type: 'mcq',
    prompt:
      'Enam unit kerja (Arsip, Hukum, Keuangan, Pengadaan, SDM, dan TI) menempati lantai 1 hingga 6 sebuah gedung kantor (tiap lantai tepat satu unit) dengan aturan: (1) Unit Arsip berada di lantai 1; (2) Unit Pengadaan berada di lantai 3; (3) Unit Keuangan berada tepat dua lantai di atas unit SDM; (4) Unit TI berada tepat satu lantai di bawah unit Hukum, dan keduanya berada di atas unit Keuangan. Unit kerja yang menempati lantai 2 dan lantai 5 berturut-turut adalah:',
    options: [
      { label: 'A', text: 'Keuangan dan Hukum' },
      { label: 'B', text: 'SDM dan Hukum' },
      { label: 'C', text: 'TI dan Keuangan' },
      { label: 'D', text: 'Hukum dan TI' },
      { label: 'E', text: 'SDM dan TI' },
    ],
    correctLabel: 'E',
    fastTrick: 'L1=Arsip, L3=Pengadaan. Sisa {2,4,5,6}. Karena TI & Hukum di atas Keuangan, Keuangan maksimal L4. Pasangan selisih 2 (Keu = SDM+2) di {2,4,5,6} dengan Keu<=4 hanyalah SDM=L2 dan Keu=L4! Sisa L5=TI, L6=Hukum.',
    explanation:
      'Susunan lantai dari bawah ke atas: L1 Arsip, L2 SDM, L3 Pengadaan, L4 Keuangan, L5 TI, L6 Hukum. Maka lantai 2 ditempati SDM dan lantai 5 ditempati TI.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-10',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Verbal: Penalaran Analitis Posisi Duduk 8 Orang',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Penalaran Analitis Posisi Berhadapan',
    mnemonic: 'KUNCI SEBERANG, IKAT GANDENG (Gambar 2 Baris Kursi 1-4, Kunci Ujung & Pasangan Berhadapan)',
    type: 'mcq',
    prompt:
      'Delapan delegasi rapat duduk pada dua baris kursi saling berhadapan, masing-masing bernomor 1 hingga 4 berurutan dari barat ke timur. Baris utara diisi A, B, C, D, sedangkan baris selatan diisi P, Q, R, S. Diketahui: (1) A duduk di kursi 1 dan berhadapan langsung dengan R; (2) D duduk di kursi 4, sedangkan C duduk tepat di antara B dan D; (3) S duduk tepat di antara R dan P. Peserta yang duduk berhadapan langsung dengan C adalah:',
    options: [
      { label: 'A', text: 'P' },
      { label: 'B', text: 'Q' },
      { label: 'C', text: 'R' },
      { label: 'D', text: 'S' },
      { label: 'E', text: 'B' },
    ],
    correctLabel: 'A',
    fastTrick: 'Utara (1-4): A=1, D=4, C di antara B & D -> A(1)-B(2)-C(3)-D(4). Selatan (1-4): R=1, S di antara R & P -> R(1)-S(2)-P(3)-Q(4). Jadi kursi 3: C berhadapan dengan P!',
    explanation:
      'Pada baris utara urutan kursi 1 sampai 4 adalah A, B, C, D. Pada baris selatan R di kursi 1, sehingga S tepat di antara R dan P memaksa S di kursi 2, P di kursi 3, dan Q di kursi 4. Dengan demikian C (kursi 3) berhadapan dengan P.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-11',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Berhitung Cepat Aljabar (Selisih Kuadrat)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Aljabar Cepat Selisih Kuadrat',
    mnemonic: 'KUADRAT KURANG = (TAMBAH) x (KURANG) -> a^2 - b^2 = (a+b)(a-b)',
    type: 'mcq',
    prompt: 'Nilai dari (84^2 - 16^2) / 68 adalah:',
    options: [
      { label: 'A', text: '68' },
      { label: 'B', text: '100' },
      { label: 'C', text: '116' },
      { label: 'D', text: '168' },
      { label: 'E', text: '680' },
    ],
    correctLabel: 'B',
    fastTrick: 'Jangan kuadratkan manual! (84^2 - 16^2)/68 = (84+16)(84-16)/68 = (100 x 68)/68 -> coret 68 = 100!',
    explanation:
      'Gunakan identitas a^2 - b^2 = (a + b)(a - b). Diperoleh (84 + 16)(84 - 16) / 68 = (100 x 68) / 68 = 100.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-12',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Berhitung Cepat Akar & Pangkat Desimal',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Akar Kuadrat Desimal & Eksponen',
    mnemonic: 'AKAR DESIMAL = JUMLAH DIGIT BELAKANG KOMA DIBAGI 2 (4 digit -> 2 digit: akar 0,0064 = 0,08)',
    type: 'mcq',
    prompt: 'Hasil dari akar(169) + akar(0,0064) x 100 - 3^2 adalah:',
    options: [
      { label: 'A', text: '4' },
      { label: 'B', text: '8' },
      { label: 'C', text: '10' },
      { label: 'D', text: '12' },
      { label: 'E', text: '84' },
    ],
    correctLabel: 'D',
    fastTrick: 'akar(169)=13; akar(0,0064)=0,08 (4 angka di belakang koma jadi 2 angka!) x 100 = 8; 3^2=9. Hitung: 13 + 8 - 9 = 12!',
    explanation:
      'akar(169) = 13, akar(0,0064) = 0,08 sehingga 0,08 x 100 = 8, dan 3^2 = 9. Maka 13 + 8 - 9 = 12.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-13',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Berhitung Cepat Kuadrat Penjumlahan',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Identitas Aljabar (a + b)^2',
    mnemonic: 'a^2 + 2ab + b^2 = (a + b)^2 (Jumlahkan Dulu, Baru Kuadratkan)',
    type: 'mcq',
    prompt: 'Nilai dari 37^2 + 2(37)(13) + 13^2 adalah:',
    options: [
      { label: 'A', text: '1.600' },
      { label: 'B', text: '2.025' },
      { label: 'C', text: '2.500' },
      { label: 'D', text: '2.600' },
      { label: 'E', text: '3.025' },
    ],
    correctLabel: 'C',
    fastTrick: 'Kenali pola a^2 + 2ab + b^2 = (a + b)^2! Langsung hitung (37 + 13)^2 = 50^2 = 2.500 dalam 3 detik.',
    explanation:
      'Dengan identitas kuadrat sempurna (a + b)^2 = a^2 + 2ab + b^2, maka 37^2 + 2(37)(13) + 13^2 = (37 + 13)^2 = 50^2 = 2.500.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-14',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Kuantitatif Pecahan Istimewa (X > Y)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Pecahan Istimewa X vs Y',
    mnemonic: 'PER-8 = 12,5% (3/8=37,5%) | PER-3 = 33 1/3% (1/3) & 66 2/3% (2/3)',
    type: 'mcq',
    prompt: 'Diketahui X = 33 1/3% dari 84 dan Y = 37,5% dari 72. Hubungan yang tepat antara X dan Y adalah:',
    options: [
      { label: 'A', text: 'X > Y' },
      { label: 'B', text: 'X < Y' },
      { label: 'C', text: 'X = Y' },
      { label: 'D', text: 'X = 2Y' },
      { label: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan' },
    ],
    correctLabel: 'A',
    fastTrick: 'Ubah ke pecahan: X = (1/3) x 84 = 28; Y = (3/8) x 72 = 3 x 9 = 27. Karena 28 > 27, maka X > Y!',
    explanation:
      '33 1/3% setara tepat dengan 1/3 sehingga X = 84 / 3 = 28. Sementara 37,5% = 3/8 sehingga Y = (3/8) x 72 = 27. Jadi X > Y.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-15',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Kuantitatif Pecahan Istimewa (P < Q)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Pecahan Istimewa X vs Y',
    mnemonic: 'PER-8 = 12,5% (5/8=62,5%) | PER-6 = 16 2/3% (5/6 = 83 1/3%)',
    type: 'mcq',
    prompt: 'Diketahui P = 62,5% dari 64 dan Q = 83 1/3% dari 54. Manakah pernyataan yang benar?',
    options: [
      { label: 'A', text: 'P > Q' },
      { label: 'B', text: 'P < Q' },
      { label: 'C', text: 'P = Q' },
      { label: 'D', text: 'P - Q = 5' },
      { label: 'E', text: '2P = Q' },
    ],
    correctLabel: 'B',
    fastTrick: 'P = (5/8) x 64 = 5 x 8 = 40; Q = (5/6) x 54 = 5 x 9 = 45. Jelas 40 < 45 sehingga P < Q!',
    explanation:
      '62,5% = 5/8 maka P = (5/8) x 64 = 40. Adapun 83 1/3% = 5/6 maka Q = (5/6) x 54 = 45. Oleh karena itu P < Q.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-16',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Diskon Bertingkat (Aritmetika Sosial)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Diskon Bertingkat Anti-Jebakan',
    mnemonic: 'BAYAR = SISA1 x SISA2 x HARGA (25% + 20% -> 3/4 x 4/5 = 3/5, BUKAN 55%!)',
    type: 'mcq',
    prompt:
      'Harga sebuah mesin pencetak dokumen kantor adalah Rp1.200.000. Toko memberikan diskon 25% lalu tambahan diskon 20% bagi pembayaran nontunai. Berapakah jumlah yang harus dibayar jika membayar secara nontunai?',
    options: [
      { label: 'A', text: 'Rp540.000' },
      { label: 'B', text: 'Rp600.000' },
      { label: 'C', text: 'Rp660.000' },
      { label: 'D', text: 'Rp700.000' },
      { label: 'E', text: 'Rp720.000' },
    ],
    correctLabel: 'E',
    fastTrick: 'BAYAR = (100%-25%) x (100%-20%) x 1.200.000 = (3/4) x (4/5) x 1.200.000 = (3/5) x 1.200.000 = Rp720.000! Jangan jumlahkan 25%+20%=45%.',
    explanation:
      'Setelah diskon pertama 25% (Rp300.000), harga menjadi Rp900.000. Diskon kedua 20% dihitung dari Rp900.000 yaitu Rp180.000, sehingga harga akhir = Rp900.000 - Rp180.000 = Rp720.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-17',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Bunga Tunggal Bank / Koperasi',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Bunga Tunggal (Bulan/12)',
    mnemonic: 'BUNGA = (BULAN / 12) x %BUNGA x MODAL | Cek yang Ditanya: Bunga Saja atau Total Tabungan!',
    type: 'mcq',
    prompt:
      'Sinta menyimpan uang di koperasi pegawai sebesar Rp6.000.000 dengan bunga tunggal sebesar 8% per tahun. Berapakah total tabungan Sinta seluruhnya setelah 9 bulan?',
    options: [
      { label: 'A', text: 'Rp360.000' },
      { label: 'B', text: 'Rp480.000' },
      { label: 'C', text: 'Rp6.240.000' },
      { label: 'D', text: 'Rp6.360.000' },
      { label: 'E', text: 'Rp6.480.000' },
    ],
    correctLabel: 'D',
    fastTrick: 'Bunga 9 bulan = (9/12) x 8% x 6.000.000 = (3/4) x 8% x 6.000.000 = 6% x 6.000.000 = Rp360.000. Total tabungan = 6.000.000 + 360.000 = Rp6.360.000!',
    explanation:
      'Bunga tunggal selama 9 bulan adalah (9/12) x (8/100) x Rp6.000.000 = Rp360.000. Maka jumlah tabungan seluruhnya menjadi Rp6.000.000 + Rp360.000 = Rp6.360.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-18',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Aritmetika Sosial (Mencari Harga Beli dari Harga Jual)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Balik Harga Beli dari Untung/Rugi',
    mnemonic: 'BELI = (100 / (100 + %U)) x JUAL (Jangan Kalikan 85% x Jual!)',
    type: 'mcq',
    prompt:
      'Seorang pedagang menjual satu unit pemindai dokumen seharga Rp1.380.000 dan memperoleh keuntungan sebesar 15% dari harga beli. Berapakah harga beli pemindai dokumen tersebut?',
    options: [
      { label: 'A', text: 'Rp1.150.000' },
      { label: 'B', text: 'Rp1.173.000' },
      { label: 'C', text: 'Rp1.200.000' },
      { label: 'D', text: 'Rp1.230.000' },
      { label: 'E', text: 'Rp1.250.000' },
    ],
    correctLabel: 'C',
    fastTrick: 'Harga jual = 115% dari beli -> Beli = (100/115) x 1.380.000. Karena 138 : 115 = 6 : 5 (bagi 23), Beli = 1.380.000 / 1,15 = Rp1.200.000!',
    explanation:
      '115% x Harga Beli = Rp1.380.000, sehingga Harga Beli = Rp1.380.000 x (100/115) = Rp1.200.000. Bukti: 15% x Rp1.200.000 = Rp180.000; Rp1.200.000 + Rp180.000 = Rp1.380.000.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-19',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Rata-Rata Gabungan (Mencari Rata-Rata Kelompok Baru)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Rata-Rata Gabungan (Statistika Dasar)',
    mnemonic: 'RATA GABUNG = (n1.x1 + n2.x2) / (n1 + n2) | Trik Cepat: Surplus Kelompok 1 = Defisit Kelompok 2',
    type: 'mcq',
    prompt:
      'Rata-rata skor TWK dari 12 peserta kelas pagi adalah 95. Setelah digabung dengan 8 peserta kelas sore, rata-rata skor keseluruhan 20 peserta menjadi 91. Berapakah rata-rata skor TWK 8 peserta kelas sore tersebut?',
    options: [
      { label: 'A', text: '85' },
      { label: 'B', text: '86' },
      { label: 'C', text: '87' },
      { label: 'D', text: '88' },
      { label: 'E', text: '89' },
    ],
    correctLabel: 'A',
    fastTrick: 'Trik jungkat-jungkit: 12 orang unggul +4 dari rata gabungan 91 -> total surplus = 12 x 4 = 48. Dibagi 8 orang kelas sore = defisit 6 -> 91 - 6 = 85!',
    explanation:
      'Total skor 20 peserta = 20 x 91 = 1.820. Total skor 12 peserta kelas pagi = 12 x 95 = 1.140. Sisa skor 8 peserta kelas sore = 1.820 - 1.140 = 680, sehingga rata-ratanya = 680 / 8 = 85.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-20',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Senilai (Kapasitas Produksi)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Perbandingan Senilai vs Berbalik Nilai',
    mnemonic: 'SENILAI = KALI SILANG (Waktu Naik -> Hasil Naik) | BERBALIK = KALI SEJAJAR',
    type: 'mcq',
    prompt:
      'Sebuah mesin cetak berkecepatan konstan mampu mencetak 450 lembar formulir dalam waktu 15 menit. Berapa lembar formulir yang dapat dicetak mesin tersebut dalam waktu 40 menit?',
    options: [
      { label: 'A', text: '900 lembar' },
      { label: 'B', text: '1.050 lembar' },
      { label: 'C', text: '1.100 lembar' },
      { label: 'D', text: '1.150 lembar' },
      { label: 'E', text: '1.200 lembar' },
    ],
    correctLabel: 'E',
    fastTrick: 'Cari laju per menit: 450 / 15 = 30 lembar/menit. Dalam 40 menit = 30 x 40 = 1.200 lembar!',
    explanation:
      'Jumlah lembar cetak berbanding lurus (senilai) dengan waktu: (40 / 15) x 450 = 40 x 30 = 1.200 lembar.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-21',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Berbalik Nilai (Proyek Berhenti)',
    frYear: 'FR 2021-2025',
    patternName: 'Pola Proyek Berhenti di Tengah Jalan',
    mnemonic: 'TAMBAH = (PEKERJA AWAL x HARI STOP) / SISA HARI EFEKTIF',
    type: 'mcq',
    prompt:
      'Renovasi aula diklat direncanakan selesai dalam 36 hari oleh 15 pekerja. Setelah dikerjakan selama 12 hari, pekerjaan terpaksa terhenti selama 4 hari karena cuaca ekstrem. Agar renovasi tetap selesai tepat waktu, berapa tambahan pekerja yang dibutuhkan?',
    options: [
      { label: 'A', text: '2 pekerja' },
      { label: 'B', text: '3 pekerja' },
      { label: 'C', text: '4 pekerja' },
      { label: 'D', text: '5 pekerja' },
      { label: 'E', text: '18 pekerja' },
    ],
    correctLabel: 'B',
    fastTrick: 'Sisa hari efektif = 36 - 12 - 4 = 20 hari. TAMBAH = (15 x 4) / 20 = 60 / 20 = 3 pekerja! Awas jebakan total pekerja (18) di opsi E.',
    explanation:
      'Total beban kerja = 36 x 15 = 540 hari-orang. Sudah selesai 12 x 15 = 180 hari-orang, tersisa 360 hari-orang dalam 20 hari efektif, sehingga perlu 360 / 20 = 18 pekerja. Tambahan pekerja = 18 - 15 = 3 orang.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-22',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Berbalik Nilai (Persediaan Pangan)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Perbandingan Senilai vs Berbalik Nilai',
    mnemonic: 'BERBALIK = KALI SEJAJAR (Orang Naik -> Hari Turun: Orang1 x Hari1 = Orang2 x Hari2)',
    type: 'mcq',
    prompt:
      'Asrama peserta pelatihan memiliki persediaan beras yang cukup untuk 60 orang selama 18 hari. Jika datang 12 orang peserta tambahan dengan porsi konsumsi yang sama, berapa hari persediaan beras tersebut akan habis?',
    options: [
      { label: 'A', text: '12 hari' },
      { label: 'B', text: '13 hari' },
      { label: 'C', text: '14 hari' },
      { label: 'D', text: '15 hari' },
      { label: 'E', text: '21,6 hari' },
    ],
    correctLabel: 'D',
    fastTrick: 'Total orang baru = 60 + 12 = 72 orang. Kali sejajar: 60 x 18 = 72 x H -> H = 1.080 / 72 = 15 hari!',
    explanation:
      'Semakin banyak orang, semakin cepat beras habis (berbalik nilai). Dengan total 72 orang, lama persediaan = (60 x 18) / 72 = (5/6) x 18 = 15 hari.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-23',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Jarak-Kecepatan Berpapasan (Waktu Sama)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Jarak-Kecepatan Berpapasan & Menyusul',
    mnemonic: 'PAPASAN = TAMBAH (J / (V1+V2)) | SUSUL = KURANG (Selisih Jarak / (V2-V1))',
    type: 'mcq',
    prompt:
      'Jarak antara Kantor Wilayah A dan Kantor Wilayah B adalah 315 km. Pukul 08.00 WIB, mobil dinas pertama berangkat dari A ke B dengan kecepatan 60 km/jam. Pada saat yang sama, mobil dinas kedua berangkat dari B ke A melalui rute yang sama dengan kecepatan 45 km/jam. Pada pukul berapakah kedua mobil tersebut berpapasan?',
    options: [
      { label: 'A', text: '10.00 WIB' },
      { label: 'B', text: '10.30 WIB' },
      { label: 'C', text: '11.00 WIB' },
      { label: 'D', text: '11.30 WIB' },
      { label: 'E', text: '12.00 WIB' },
    ],
    correctLabel: 'C',
    fastTrick: 'PAPASAN = TAMBAH! t = 315 / (60 + 45) = 315 / 105 = 3 jam. Berangkat 08.00 + 3 jam = 11.00 WIB!',
    explanation:
      'Kecepatan saling mendekat = 60 + 45 = 105 km/jam. Waktu tempuh hingga berpapasan = 315 / 105 = 3 jam, sehingga bertemu pukul 08.00 + 3 jam = 11.00 WIB.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-24',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Jarak-Kecepatan Susul-Menyusul',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Jarak-Kecepatan Berpapasan & Menyusul',
    mnemonic: 'PAPASAN = TAMBAH (J / (V1+V2)) | SUSUL = KURANG (Selisih Jarak / (V2-V1))',
    type: 'mcq',
    prompt:
      'Sebuah truk logistik berangkat dari gudang pukul 06.30 WIB dengan kecepatan 50 km/jam. Pukul 07.30 WIB, mobil pengawal berangkat dari gudang yang sama melalui jalur yang sama untuk menyusul truk dengan kecepatan 75 km/jam. Pada pukul berapakah mobil pengawal berhasil menyusul truk logistik?',
    options: [
      { label: 'A', text: '09.30 WIB' },
      { label: 'B', text: '08.30 WIB' },
      { label: 'C', text: '09.00 WIB' },
      { label: 'D', text: '10.00 WIB' },
      { label: 'E', text: '10.30 WIB' },
    ],
    correctLabel: 'A',
    fastTrick: 'Selisih waktu = 1 jam -> selisih jarak = 1 x 50 = 50 km. SUSUL = KURANG -> t = 50 / (75 - 50) = 2 jam. Tambahkan ke jam penyusul (07.30 + 2 jam = 09.30 WIB)!',
    explanation:
      'Saat mobil pengawal berangkat pukul 07.30, truk sudah menempuh 50 km. Kecepatan pengejaran relatif = 75 - 50 = 25 km/jam, sehingga waktu susul = 50 / 25 = 2 jam setelah 07.30, yaitu pukul 09.30 WIB.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-25',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Umur (Jebakan Waktu Depan)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Rasio & Selisih Umur',
    mnemonic: 'RASIO SELISIH = (DITANYA / SELISIH RASIO) x SELISIH ASLI + CEK "N TAHUN LAGI"',
    type: 'mcq',
    prompt:
      'Perbandingan usia Rani dan ayahnya saat ini adalah 2 : 5. Jika selisih usia mereka adalah 27 tahun, berapakah usia Rani 4 tahun yang akan datang?',
    options: [
      { label: 'A', text: '18 tahun' },
      { label: 'B', text: '19 tahun' },
      { label: 'C', text: '20 tahun' },
      { label: 'D', text: '21 tahun' },
      { label: 'E', text: '22 tahun' },
    ],
    correctLabel: 'E',
    fastTrick: 'Selisih rasio = 5 - 2 = 3 bagian = 27 tahun -> 1 bagian = 9 tahun. Rani sekarang = 2 x 9 = 18 tahun. Jangan terjebak opsi A! 4 tahun lagi = 18 + 4 = 22 tahun.',
    explanation:
      'Selisih 3 satuan rasio bernilai 27 tahun sehingga 1 satuan = 9 tahun. Usia Rani sekarang = 2 x 9 = 18 tahun (ayah = 45 tahun). Empat tahun mendatang usia Rani = 18 + 4 = 22 tahun.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-26',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Persentase Perubahan Luas Bertingkat',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Persentase Perubahan Dua Faktor',
    mnemonic: 'UBAH GABUNG = a + b + (a x b / 100) atau Kalikan Faktornya (1,2 x 0,9 = 1,08)',
    type: 'mcq',
    prompt:
      'Dalam rencana renovasi ruang rapat, panjang ruangan diperbesar 20% sedangkan lebarnya dikurangi 10%. Perubahan luas ruang rapat tersebut adalah:',
    options: [
      { label: 'A', text: 'Bertambah 10%' },
      { label: 'B', text: 'Bertambah 8%' },
      { label: 'C', text: 'Tetap tidak berubah' },
      { label: 'D', text: 'Berkurang 8%' },
      { label: 'E', text: 'Berkurang 10%' },
    ],
    correctLabel: 'B',
    fastTrick: 'Kalikan faktor langsung: (+20% -> 1,2) x (-10% -> 0,9) = 1,08 = 108% -> BERTAMBAH 8%! Awas jebakan +20% - 10% = +10%.',
    explanation:
      'Misalkan panjang dan lebar awal masing-masing 10 (luas awal 100). Setelah diubah, panjang = 12 dan lebar = 9 sehingga luas baru = 108, artinya bertambah 8%.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-27',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Tiga Variabel Berantai',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Rasio Berantai A:B dan B:C',
    mnemonic: 'SAMAKAN JEMBATAN TENGAH (KPK B) -> Baru Hitung Bagian dari Total',
    type: 'mcq',
    prompt:
      'Perbandingan jumlah peserta pelatihan dari wilayah Barat dan Tengah adalah 3 : 4, sedangkan perbandingan jumlah peserta wilayah Tengah dan Timur adalah 6 : 5. Jika total seluruh peserta adalah 124 orang, berapakah jumlah peserta dari wilayah Timur?',
    options: [
      { label: 'A', text: '30 orang' },
      { label: 'B', text: '36 orang' },
      { label: 'C', text: '38 orang' },
      { label: 'D', text: '40 orang' },
      { label: 'E', text: '48 orang' },
    ],
    correctLabel: 'D',
    fastTrick: 'Samakan Tengah (KPK 4 & 6 = 12): Barat:Tengah = 9:12, Tengah:Timur = 12:10 -> rasio 9:12:10 (jumlah 31 bagian). 124 / 31 = 4 -> Timur = 10 x 4 = 40 orang!',
    explanation:
      'Menyamakan rasio Tengah menjadi 12 menghasilkan Barat : Tengah : Timur = 9 : 12 : 10 dengan total 31 bagian. Nilai 1 bagian = 124 / 31 = 4 orang, sehingga wilayah Timur = 10 x 4 = 40 orang.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-28',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Deret Angka Bertingkat (Tingkat 2)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Deret Angka Bertingkat & Kuadrat',
    mnemonic: 'DERET 3-CEK = (1) Selisih Bertingkat, (2) Loncat 1/2, (3) Fibo/Kuadrat',
    type: 'mcq',
    prompt: 'Tentukan dua bilangan berikutnya pada deret: 3, 6, 11, 18, 27, 38, ...',
    options: [
      { label: 'A', text: '49 dan 62' },
      { label: 'B', text: '50 dan 64' },
      { label: 'C', text: '51 dan 66' },
      { label: 'D', text: '52 dan 68' },
      { label: 'E', text: '53 dan 70' },
    ],
    correctLabel: 'C',
    fastTrick: 'Cek selisih: +3, +5, +7, +9, +11 (bilangan ganjil naik +2). Lanjutkan +13 dan +15: 38+13 = 51, lalu 51+15 = 66!',
    explanation:
      'Selisih antar suku membentuk barisan aritmetika +3, +5, +7, +9, +11, sehingga dua selisih berikutnya adalah +13 (38 + 13 = 51) dan +15 (51 + 15 = 66). Pola ini juga setara n^2 + 2.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-29',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Deret Fibonacci Variasi',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Deret Fibonacci',
    mnemonic: 'FIBO = Suku Baru = Jumlah 2 Suku Tepat di Depannya',
    type: 'mcq',
    prompt: 'Tentukan dua bilangan berikutnya pada deret: 1, 4, 5, 9, 14, 23, 37, ...',
    options: [
      { label: 'A', text: '60 dan 97' },
      { label: 'B', text: '58 dan 95' },
      { label: 'C', text: '60 dan 96' },
      { label: 'D', text: '61 dan 98' },
      { label: 'E', text: '62 dan 99' },
    ],
    correctLabel: 'A',
    fastTrick: 'Cek jumlah 2 angka sebelumnya: 1+4=5, 4+5=9, 5+9=14, 9+14=23, 14+23=37 -> berikutnya 23+37 = 60 dan 37+60 = 97!',
    explanation:
      'Setiap bilangan mulai suku ketiga merupakan penjumlahan dua suku sebelumnya. Maka dua angka selanjutnya adalah 23 + 37 = 60 dan 37 + 60 = 97.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-30',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Deret Dua Larik (Geometri + Aritmetika)',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Deret Dua Larik (Loncat 1)',
    mnemonic: 'NAIK-TURUN = LONCAT 1 (Pecah Larik Ganjil & Genap, Perhatikan Urutan Posisi Akhir!)',
    type: 'mcq',
    prompt: 'Tentukan dua bilangan berikutnya pada deret: 64, 7, 32, 11, 16, 15, 8, ...',
    options: [
      { label: 'A', text: '4 dan 19' },
      { label: 'B', text: '18 dan 4' },
      { label: 'C', text: '19 dan 2' },
      { label: 'D', text: '20 dan 4' },
      { label: 'E', text: '19 dan 4' },
    ],
    correctLabel: 'E',
    fastTrick: 'Larik ganjil (pos 1,3,5,7): 64, 32, 16, 8 (bagi 2 -> pos 9 = 4). Larik genap (pos 2,4,6): 7, 11, 15 (+4 -> pos 8 = 19). Urut pos 8 dulu lalu pos 9 = 19 dan 4!',
    explanation:
      'Deret memiliki 7 suku sehingga dua suku berikutnya adalah posisi ke-8 (lanjutan larik genap: 15 + 4 = 19) dan posisi ke-9 (lanjutan larik ganjil: 8 / 2 = 4). Jadi jawabannya 19 dan 4.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-31',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Numerik: Deret Huruf Dua Larik',
    frYear: 'FR 2022-2025',
    patternName: 'Pola Deret Huruf (Konversi Indeks A=1..Z=26)',
    mnemonic: 'EJOTY = 5-10-15-20-25 (Ubah Huruf ke Angka, Pecah Larik Ganjil & Genap)',
    type: 'mcq',
    prompt: 'Tentukan dua huruf berikutnya pada deret: A, Z, C, X, E, V, G, ...',
    options: [
      { label: 'A', text: 'I dan T' },
      { label: 'B', text: 'T dan I' },
      { label: 'C', text: 'U dan I' },
      { label: 'D', text: 'T dan H' },
      { label: 'E', text: 'S dan I' },
    ],
    correctLabel: 'B',
    fastTrick: 'Pecah loncat 1: Ganjil (pos 1,3,5,7): A(1), C(3), E(5), G(7) (+2 -> pos 9 = I(9)). Genap (pos 2,4,6): Z(26), X(24), V(22) (-2 -> pos 8 = T(20)). Urut pos 8 lalu 9 = T dan I!',
    explanation:
      'Larik genap mundur 2 huruf dari Z(26), X(24), V(22) menjadi T(20) pada posisi ke-8. Larik ganjil maju 2 huruf dari A(1), C(3), E(5), G(7) menjadi I(9) pada posisi ke-9. Jadi dua huruf berikutnya adalah T dan I.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-32',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Figural: Serial Rotasi 2 Elemen Berlawanan',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Serial Rotasi Dua Elemen Independen',
    mnemonic: 'KUNCI 1 ELEMEN -> CORET 3 OPSI (Lacak Panah CW & Persegi CCW Secara Terpisah)',
    type: 'mcq',
    svgFigure: S2_FIGURAL_ROTATION_SVG,
    prompt:
      'Perhatikan urutan 3 kotak figural di atas. Panah merah berputar 90 derajat searah jarum jam pada setiap langkah, sedangkan persegi hitam kecil berpindah satu sudut berlawanan arah jarum jam. Kombinasi posisi yang tepat untuk mengisi kotak tanda tanya (?) adalah:',
    options: [
      { label: 'A', text: 'Panah merah menunjuk ke kiri, persegi hitam di sudut kiri atas', svgFigure: optLegacyArrowCorner(270, 'TL', 'Opsi A') },
      { label: 'B', text: 'Panah merah menunjuk ke atas, persegi hitam di sudut kanan bawah', svgFigure: optLegacyArrowCorner(0, 'BR', 'Opsi B') },
      { label: 'C', text: 'Panah merah menunjuk ke kanan, persegi hitam di sudut kanan bawah', svgFigure: optLegacyArrowCorner(90, 'BR', 'Opsi C') },
      { label: 'D', text: 'Panah merah menunjuk ke kiri, persegi hitam di sudut kanan bawah', svgFigure: optLegacyArrowCorner(270, 'BR', 'Opsi D') },
      { label: 'E', text: 'Panah merah menunjuk ke bawah, persegi hitam di sudut kanan atas', svgFigure: optLegacyArrowCorner(180, 'TR', 'Opsi E') },
    ],
    correctLabel: 'D',
    fastTrick: 'Panah CW: Atas -> Kanan -> Bawah -> KIRI (coret B, C, E). Persegi CCW: Kanan Atas -> Kiri Atas -> Kiri Bawah -> KANAN BAWAH (kunci D)!',
    explanation:
      'Pada langkah ke-4, panah merah menyelesaikan rotasi 270 derajat searah jarum jam sehingga menunjuk ke kiri, sementara persegi hitam berpindah ke sudut keempat secara berlawanan arah jarum jam yakni kanan bawah.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-33',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Figural: Analogi Tukar Luar-Dalam',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Analogi Figural (Tukar Posisi & Skala)',
    mnemonic: 'LUAR JADI DALAM PUTIH, DALAM MERAH JADI LUAR MERAH (Cek 2 Transformasi Sekaligus)',
    type: 'mcq',
    svgFigure: S2_FIGURAL_ANALOGY_SVG,
    prompt:
      'Perhatikan analogi gambar di atas: belah ketupat kosong besar berisi lingkaran merah kecil berubah menjadi lingkaran merah besar berisi belah ketupat putih kecil. Dengan aturan transformasi yang sama, persegi kosong besar berisi segitiga merah kecil akan berubah menjadi:',
    options: [
      { label: 'A', text: 'Segitiga merah besar dengan persegi putih kecil di dalamnya', svgFigure: optLegacyNestedSwap('triangle', 'red', 'square', 'white', 'Opsi A') },
      { label: 'B', text: 'Persegi merah besar dengan segitiga putih kecil di dalamnya', svgFigure: optLegacyNestedSwap('square', 'red', 'triangle', 'white', 'Opsi B') },
      { label: 'C', text: 'Segitiga kosong besar dengan persegi merah kecil di dalamnya', svgFigure: optLegacyNestedSwap('triangle', 'empty', 'square', 'red', 'Opsi C') },
      { label: 'D', text: 'Lingkaran merah besar dengan segitiga putih kecil di dalamnya', svgFigure: optLegacyNestedSwap('circle', 'red', 'triangle', 'white', 'Opsi D') },
      { label: 'E', text: 'Segitiga merah besar dengan belah ketupat putih kecil di dalamnya', svgFigure: optLegacyNestedSwap('triangle', 'red', 'diamond', 'white', 'Opsi E') },
    ],
    correctLabel: 'A',
    fastTrick: 'Aturan: bangun DALAM (merah) membesar jadi bangun LUAR (tetap merah), bangun LUAR (kosong) mengecil masuk ke DALAM (putih). Maka segitiga merah di luar, persegi putih di dalam -> opsi A!',
    explanation:
      'Transformasi menukar posisi dan ukuran kedua bangun sembari mempertahankan identitas warna merah pada bangun yang semula di dalam. Karena bangun dalam kotak 3 adalah segitiga merah dan luarnya persegi kosong, hasilnya adalah segitiga merah besar berisi persegi putih kecil.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-34',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Figural: Ketidaksamaan (Odd One Out Rotasi vs Cermin)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Ketidaksamaan Bentuk Asimetris',
    mnemonic: 'PUTAR BUKAN BALIK (4 gambar = rotasi 2D huruf P, 1 gambar beda = cermin/flip)',
    type: 'mcq',
    svgFigure: S2_FIGURAL_ODD_ONE_SVG,
    prompt:
      'Perhatikan kelima gambar (A sampai E) di atas. Empat gambar merupakan hasil rotasi 2 dimensi dari bentuk huruf P bertitik merah yang identik, sedangkan tepat satu gambar berbeda karena mengalami pencerminan (flip). Gambar manakah yang BERBEDA?',
    options: [
      { label: 'A', text: 'Gambar A', svgFigure: optLegacyOddP('rot0', 'Opsi A') },
      { label: 'B', text: 'Gambar B', svgFigure: optLegacyOddP('rot90', 'Opsi B') },
      { label: 'C', text: 'Gambar C', svgFigure: optLegacyOddP('mirror', 'Opsi C') },
      { label: 'D', text: 'Gambar D', svgFigure: optLegacyOddP('rot180', 'Opsi D') },
      { label: 'E', text: 'Gambar E', svgFigure: optLegacyOddP('rot270', 'Opsi E') },
    ],
    correctLabel: 'C',
    fastTrick: 'Ikuti arah batang dari titik merah (kaki) menuju ujung atas: pada A, B, D, E lengkung perut P selalu berada di sebelah KANAN arah gerak. Hanya pada C lengkung perut berbalik ke KIRI (hasil pencerminan)!',
    explanation:
      'Gambar A (0 derajat), B (90 derajat CW), D (180 derajat), dan E (270 derajat CW) seluruhnya merupakan rotasi murni huruf P normal. Gambar C adalah hasil pencerminan horizontal sehingga tidak mungkin diperoleh melalui rotasi bidang datar.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tiu-35',
    examSet: 2,
    category: 'TIU',
    subtopic: 'Figural: Matriks 3x3 (Bentuk x Jumlah Titik x Bingkai)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Matriks 3x3 Multi-Atribut',
    mnemonic: 'BARIS = BENTUK TETAP | KOLOM = JUMLAH TITIK & GAYA BINGKAI (Kunci 3 Atribut Sekaligus)',
    type: 'mcq',
    svgFigure: S2_FIGURAL_MATRIX_SVG,
    prompt:
      'Perhatikan matriks figural 3x3 di atas. Setiap baris memuat satu jenis bangun yang konsisten, sedangkan setiap kolom menunjukkan pola jumlah titik merah dan gaya bingkai tertentu. Gambar yang paling tepat untuk menggantikan tanda tanya (?) pada baris ke-3 kolom ke-3 adalah:',
    options: [
      { label: 'A', text: 'Segitiga bergaris hitam solid dengan 3 titik merah di dalamnya', svgFigure: optLegacyMatrixDotsFrame('triangle', 'solid_black', 3, 'Opsi A') },
      { label: 'B', text: 'Segitiga bergaris hitam putus-putus dengan 3 titik merah di dalamnya', svgFigure: optLegacyMatrixDotsFrame('triangle', 'dashed_black', 3, 'Opsi B') },
      { label: 'C', text: 'Persegi berlatar krem bergaris tepi merah dengan 3 titik merah di dalamnya', svgFigure: optLegacyMatrixDotsFrame('square', 'cream_red', 3, 'Opsi C') },
      { label: 'D', text: 'Segitiga berlatar krem bergaris tepi merah dengan 2 titik merah di dalamnya', svgFigure: optLegacyMatrixDotsFrame('triangle', 'cream_red', 2, 'Opsi D') },
      { label: 'E', text: 'Segitiga berlatar krem bergaris tepi merah dengan 3 titik merah di dalamnya', svgFigure: optLegacyMatrixDotsFrame('triangle', 'cream_red', 3, 'Opsi E') },
    ],
    correctLabel: 'E',
    fastTrick: 'Cek 3 atribut: Baris 3 = SEGITIGA (coret C); Kolom 3 = 3 TITIK MERAH (coret D) + LATAR KREM GARIS MERAH (coret A, B) -> kunci E!',
    explanation:
      'Baris 1 persegi, baris 2 lingkaran, dan baris 3 segitiga. Kolom 1 selalu 1 titik (garis hitam solid), kolom 2 selalu 2 titik (garis putus-putus), dan kolom 3 selalu 3 titik (latar krem bergaris tepi merah). Jadi sel (3,3) adalah segitiga berlatar krem bergaris tepi merah dengan 3 titik merah.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },

  // ======================== 45 TKP (s2-tkp-1 .. s2-tkp-45) ========================
  // --- PELAYANAN PUBLIK (8 Soal: s2-tkp-1 .. s2-tkp-8) ---
  {
    id: 's2-tkp-1',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Pemohon dari Pelosok Salah Instansi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik Berorientasi Solusi',
    mnemonic: 'RA-SO-SOP = Ramah + Solutif + Tetap Taat SOP',
    type: 'tkp_weighted',
    prompt:
      'Seorang warga datang menempuh perjalanan jauh dari kecamatan terpencil untuk mengurus perizinan usaha, tetapi ternyata urusan tersebut merupakan kewenangan dinas lain yang letaknya di gedung berbeda. Sebagai petugas loket, tindakan Anda adalah:',
    options: [
      { label: 'A', text: 'Menyampaikan secara singkat bahwa ia salah gedung dan memintanya mencari sendiri instansi yang tepat.', weight: 2 },
      { label: 'B', text: 'Menyebutkan nama dinas yang seharusnya dituju tanpa memeriksa kelengkapan berkasnya terlebih dahulu.', weight: 3 },
      { label: 'C', text: 'Menyambut dengan ramah, menjelaskan instansi tujuan disertai alamat dan kontak resmi, serta membantu mengecek kelengkapan berkas umumnya agar ia tidak perlu bolak-balik.', weight: 5 },
      { label: 'D', text: 'Memberikan alamat dinas tujuan dan menyarankan ia datang kembali besok pagi.', weight: 4 },
      { label: 'E', text: 'Memintanya segera meninggalkan antrean agar tidak menghambat pemohon lain di belakangnya.', weight: 1 },
    ],
    correctLabel: 'C',
    fastTrick: 'RA-SO-SOP: bukan cuma memberi tahu "salah tempat", tapi memberi arahan konkret + bantu cek kelengkapan umum agar warga tidak bolak-balik!',
    explanation:
      'Pelayanan prima menuntut empati dan inisiatif membantu kepastian informasi warga tanpa melampaui kewenangan instansi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-2',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Pencegahan Percaloan di Area Kantor)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik Anti-Pungli & Transparan',
    mnemonic: 'RA-SO-SOP = Ramah + Solutif + Transparan Bebas Calo',
    type: 'tkp_weighted',
    prompt:
      'Saat menuju ruang kerja, Anda melihat seorang pemohon layanan tampak kebingungan dan sedang dibujuk oleh seseorang di area parkir agar menggunakan jasa perantara berbayar supaya dokumennya cepat selesai. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Mengabaikannya karena kejadian tersebut berlangsung di area parkir di luar meja loket Anda.', weight: 1 },
      { label: 'B', text: 'Langsung memarahi perantara tersebut di depan umum hingga menimbulkan keributan.', weight: 2 },
      { label: 'C', text: 'Mencatat kejadian tersebut tanpa menghampiri pemohon untuk dilaporkan saat rapat bulanan.', weight: 3 },
      { label: 'D', text: 'Menyapa pemohon dan memberi tahu bahwa layanan resmi tersedia di dalam loket tanpa melapor ke petugas keamanan.', weight: 4 },
      { label: 'E', text: 'Menghampiri pemohon secara sopan, mengedukasi bahwa pengurusan mandiri mudah serta transparan tanpa biaya tambahan, mendampinginya ke loket resmi, dan melaporkan indikasi percaloan ke keamanan serta atasan.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Skor 5 selalu melindungi warga secara santun + memandu ke jalur resmi + menindaklanjuti indikasi percaloan lewat mekanisme kantor.',
    explanation:
      'Edukasi langsung kepada masyarakat dan pelaporan kepada petugas keamanan/atasan memutus praktik percaloan sekaligus menjaga integritas layanan publik.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-3',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Layanan Kelompok Rentan di Ruang Padat)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Inklusif Kelompok Rentan',
    mnemonic: 'PRIORITAS RENTAN = Ibu Hamil, Lansia, Disabilitas -> Fasilitasi Cepat Sesuai SOP',
    type: 'tkp_weighted',
    prompt:
      'Ruang tunggu pelayanan publik sedang sangat penuh dan sebagian pendingin udara mengalami gangguan, sementara seorang ibu hamil yang menggendong balita kesulitan berdiri menunggu giliran. Tindakan Anda sebagai petugas pelayanan adalah:',
    options: [
      { label: 'A', text: 'Memintanya tetap berdiri menunggu nomor antrean biasa demi keadilan seluruh pemohon.', weight: 1 },
      { label: 'B', text: 'Segera memfasilitasi kursi prioritas di area yang lebih nyaman, mengarahkan ke jalur layanan kelompok rentan sesuai SOP, dan berkoordinasi dengan teknisi terkait perbaikan pendingin udara.', weight: 5 },
      { label: 'C', text: 'Menawarkan air minum saja sambil memintanya bersabar menunggu antrean reguler.', weight: 3 },
      { label: 'D', text: 'Meminta salah satu pemohon lain memberikan kursinya tanpa mengarahkan ke jalur layanan prioritas.', weight: 4 },
      { label: 'E', text: 'Menyarankannya pulang dulu dan kembali sore hari saat ruang tunggu lebih sepi.', weight: 2 },
    ],
    correctLabel: 'B',
    fastTrick: 'Sesuai UU Pelayanan Publik, kelompok rentan (ibu hamil, lansia, disabilitas) berhak atas layanan dan fasilitas prioritas!',
    explanation:
      'Menyediakan tempat duduk nyaman, menerapkan loket prioritas kelompok rentan, dan memperbaiki sarana ruang tunggu menunjukkan responsivitas pelayanan yang menyeluruh.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-4',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Permohonan Informasi Publik PPID)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Pelayanan Publik Berorientasi Solusi',
    mnemonic: 'RA-SO-SOP = Ramah + Transparan + Taat Klasifikasi PPID (UU KIP)',
    type: 'tkp_weighted',
    prompt:
      'Seorang jurnalis mendatangi meja informasi instansi dengan nada mendesak meminta salinan rincian anggaran proyek infrastruktur saat itu juga untuk berita sore. Sebagai petugas informasi, sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menolak mentah-mentah karena seluruh data anggaran kantor dianggap rahasia.', weight: 1 },
      { label: 'B', text: 'Langsung menyerahkan seluruh berkas internal mentah tanpa verifikasi agar ia cepat pergi.', weight: 2 },
      { label: 'C', text: 'Memintanya kembali minggu depan saat pimpinan berada di tempat tanpa mencatat permohonannya.', weight: 3 },
      { label: 'D', text: 'Melayani dengan tenang, mencatat permohonan melalui formulir resmi PPID, serta menjelaskan secara transparan jenis informasi publik yang tersedia dan jangka waktu pemenuhan sesuai UU KIP.', weight: 5 },
      { label: 'E', text: 'Menjelaskan bahwa permohonan informasi hanya dilayani lewat surat pos resmi tanpa membantu pendaftaran PPID.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'RA-SO-SOP pada permintaan data publik: jangan menolak arogan, jangan sembarangan beri data mentah; arahkan lewat kanal resmi PPID dengan estimasi waktu jelas!',
    explanation:
      'Mekanisme PPID menjamin hak publik atas informasi secara transparan sekaligus melindungi data yang dikecualikan sesuai peraturan perundang-undangan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-5',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Gangguan Listrik Saat Jam Layanan Puncak)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik Saat Krisis Operasional',
    mnemonic: 'RA-SO-SOP = Infokan Transparan + Aktifkan Rencana Kontingensi + Koordinasi Teknisi',
    type: 'tkp_weighted',
    prompt:
      'Pada jam pelayanan paling padat, terjadi pemadaman listrik mendadak yang membuat mesin nomor antrean digital dan komputer loket padam sementara puluhan warga menunggu. Langkah terbaik yang Anda ambil adalah:',
    options: [
      { label: 'A', text: 'Segera menyampaikan permohonan maaf serta estimasi penanganan kepada warga, menerapkan pencatatan antrean dan verifikasi berkas manual sementara sesuai SOP darurat, sambil berkoordinasi dengan teknisi genset.', weight: 5 },
      { label: 'B', text: 'Menunggu hingga listrik menyala kembali sambil tetap diam di balik meja loket.', weight: 2 },
      { label: 'C', text: 'Langsung menutup loket pelayanan dan meminta semua warga datang lagi keesokan harinya.', weight: 1 },
      { label: 'D', text: 'Meminta petugas keamanan saja yang menjelaskan kepada warga sementara Anda menunggu di ruang belakang.', weight: 3 },
      { label: 'E', text: 'Menghubungi teknisi genset terlebih dahulu tanpa memberikan informasi apa pun kepada warga yang gelisah.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Saat layanan terganggu: komunikasikan cepat ke warga + tetap jalankan langkah darurat (cek berkas manual) + eskalasi teknisi.',
    explanation:
      'Komunikasi proaktif menenangkan pemohon dan verifikasi berkas awal secara manual menjaga kontinuitas layanan hingga sistem kembali normal.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-6',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Menindaklanjuti Penurunan Survei IKM)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Perbaikan Mutu Layanan Berbasis Data',
    mnemonic: 'EVALUASI DATA -> BEDAH BOTTLENECK -> PERBAIKI SOP TERUKUR',
    type: 'tkp_weighted',
    prompt:
      'Hasil Survei Indeks Kepuasan Masyarakat (IKM) triwulan terakhir di unit pelayanan Anda menurun karena warga mengeluhkan lamanya tahap verifikasi kelengkapan berkas. Sikap Anda menanggapi laporan tersebut adalah:',
    options: [
      { label: 'A', text: 'Menganggap penurunan skor hal biasa karena jumlah pemohon memang sedang meningkat.', weight: 2 },
      { label: 'B', text: 'Menyalahkan warga yang sering datang membawa dokumen belum lengkap.', weight: 1 },
      { label: 'C', text: 'Mengajak tim memetakan titik hambatan alur verifikasi berdasarkan data survei, menyusun daftar periksa awal yang jelas bagi pemohon, serta menetapkan standar waktu layanan yang terukur.', weight: 5 },
      { label: 'D', text: 'Menambah jam lembur petugas loket tanpa mengevaluasi penyebab lamanya proses verifikasi.', weight: 4 },
      { label: 'E', text: 'Menunggu instruksi tertulis dari pimpinan pusat sebelum melakukan perbaikan apa pun.', weight: 3 },
    ],
    correctLabel: 'C',
    fastTrick: 'TKP Pelayanan Publik modern selalu memilih perbaikan sistemik berbasis akar masalah (bukan sekadar lembur atau menyalahkan pemohon).',
    explanation:
      'Analisis hambatan alur dan penyediaan daftar periksa awal menyentuh akar keluhan masyarakat sehingga mempercepat layanan secara berkelanjutan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-7',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Solusi Warga Lupa Membawa Fotokopi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik Berorientasi Solusi',
    mnemonic: 'RA-SO-SOP = Ramah + Solutif + Tetap Taat SOP',
    type: 'tkp_weighted',
    prompt:
      'Seorang pemohon datang mengurus administrasi dengan membawa seluruh dokumen asli yang sah, tetapi lupa membawa salinan fotokopi padahal tempat fotokopi terdekat berjarak dua kilometer dari kantor. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menolak berkasnya secara dingin dan memintanya mengambil nomor antrean baru setelah fotokopi.', weight: 1 },
      { label: 'B', text: 'Memproses permohonannya tanpa melampirkan bukti dokumen sama sekali meski melanggar syarat arsip.', weight: 2 },
      { label: 'C', text: 'Memintanya keluar mencari fotokopi terlebih dahulu sambil menahan dokumen aslinya di meja.', weight: 3 },
      { label: 'D', text: 'Mengizinkannya memfotokopi dulu lalu boleh langsung kembali ke loket tanpa mengantre ulang.', weight: 4 },
      { label: 'E', text: 'Memanfaatkan fasilitas pemindai digital di loket atau membantu pencetakan salinan sesuai ketentuan fasilitas layanan kantor agar berkas tetap tertib tanpa menyulitkan warga bolak-balik.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'RA-SO-SOP: cari solusi langsung di tempat (scan digital / fasilitas kantor) yang meringankan warga TANPA melanggar kelengkapan arsip!',
    explanation:
      'Memanfaatkan pemindaian digital di loket memenuhi syarat dokumentasi SOP sekaligus menghilangkan beban perjalanan yang tidak perlu bagi warga.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-8',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Klarifikasi Kesalahpahaman Tarif PNBP)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Pelayanan Publik Anti-Pungli & Transparan',
    mnemonic: 'RA-SO-SOP = Tenang + Tunjukkan Dasar Hukum + Bayar Non-Tunai ke Kas Negara',
    type: 'tkp_weighted',
    prompt:
      'Seorang pemohon menuduh Anda melakukan pungutan liar dengan suara keras di ruang layanan karena ada kewajiban membayar biaya sertifikasi, padahal biaya tersebut adalah tarif resmi Penerimaan Negara Bukan Pajak (PNBP). Respon Anda adalah:',
    options: [
      { label: 'A', text: 'Membalas dengan nada tinggi karena merasa harga diri dan kejujuran Anda dihina di depan umum.', weight: 1 },
      { label: 'B', text: 'Tetap tenang dan sopan, menunjukkan papan informasi serta dasar peraturan tarif PNBP resmi, lalu menjelaskan bahwa pembayaran disetor langsung ke kas negara melalui kode billing bank tanpa uang tunai kepada petugas.', weight: 5 },
      { label: 'C', text: 'Meminta petugas keamanan segera mengeluarkan pemohon tersebut dari ruang layanan.', weight: 2 },
      { label: 'D', text: 'Mendiamkannya saja dan langsung memanggil nomor antrean berikutnya.', weight: 3 },
      { label: 'E', text: 'Menyuruhnya membaca sendiri peraturan di laman internet kementerian tanpa menjelaskan cara setor kode billing.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Hadapi tuduhan keliru dengan tenang, bukti regulasi transparan, dan mekanisme billing nontunai agar warga yakin dan suasana kondusif.',
    explanation:
      'Transparansi dasar hukum dan penegasan bahwa dana masuk langsung ke kas negara lewat kode billing meredakan kecurigaan sekaligus membangun kepercayaan publik.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },

  // --- JEJARING KERJA (8 Soal: s2-tkp-9 .. s2-tkp-16) ---
  {
    id: 's2-tkp-9',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Sinkronisasi Data Lintas Pemerintah Daerah)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Kolaborasi Lintas Unit & Instansi',
    mnemonic: 'KO-TER-SIN = Koordinasi, Terbuka, Sinergi',
    type: 'tkp_weighted',
    prompt:
      'Tim Anda membutuhkan rekonsiliasi data penerima bantuan dari beberapa dinas kabupaten yang format tabelnya berbeda-beda dan surat elektronik resmi sering terlambat dibalas. Langkah paling efektif yang Anda lakukan adalah:',
    options: [
      { label: 'A', text: 'Melaporkan seluruh dinas kabupaten tersebut kepada pimpinan pusat karena dianggap tidak kooperatif.', weight: 2 },
      { label: 'B', text: 'Menunggu balasan email mereka sampai melewati tenggat tanpa inisiatif komunikasi lain.', weight: 1 },
      { label: 'C', text: 'Mengirimkan surat teguran berulang kali setiap hari tanpa menawarkan kemudahan format.', weight: 3 },
      { label: 'D', text: 'Menghubungi narahubung resmi di tiap dinas secara proaktif, menyepakati templat standar data yang praktis bersama, dan menyediakan sesi koordinasi daring singkat untuk mengatasi kendala teknis.', weight: 5 },
      { label: 'E', text: 'Menyusun laporan dengan data lama saja sambil mencatat bahwa dinas daerah belum mengirim pembaruan.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'KO-TER-SIN lintas instansi: bangun komunikasi personal lewat narahubung resmi + sepakati templat standar + fasilitasi kendala teknis!',
    explanation:
      'Kolaborasi lintas instansi berjalan efektif ketika hambatan teknis dijembatani dengan standar kerja sederhana dan komunikasi dua arah yang responsif.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-10',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Membantu Anggota Tim Tertinggal Target)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Kolaborasi & Dukungan Rekan Tim',
    mnemonic: 'KO-TER-SIN = Koordinasi, Terbuka, Sinergi (Bimbing Rekan, Bukan Ambil Alih Total atau Biarkan)',
    type: 'tkp_weighted',
    prompt:
      'Dalam proyek penyusunan laporan kinerja gabungan, salah satu anggota tim tampak kewalahan mengejar tenggat karena baru pertama kali menangani modul analisis risiko. Sikap Anda sebagai rekan satu tim adalah:',
    options: [
      { label: 'A', text: 'Berinisiatif mengajaknya berdiskusi memetakan hambatan, membagikan contoh kerangka analisis yang jelas, dan membantu menyusun tahapan penyelesaian agar target tim tercapai bersama.', weight: 5 },
      { label: 'B', text: 'Langsung mengambil alih seluruh bagian pekerjaannya tanpa mengajarinya agar cepat selesai.', weight: 3 },
      { label: 'C', text: 'Menawarkan bantuan hanya apabila ia datang meminta tolong terlebih dahulu.', weight: 4 },
      { label: 'D', text: 'Membiarkannya menyelesaikan sendiri karena setiap orang harus bertanggung jawab atas porsinya.', weight: 2 },
      { label: 'E', text: 'Menyampaikan kepada ketua tim agar anggota tersebut segera diganti karena menghambat progres.', weight: 1 },
    ],
    correctLabel: 'A',
    fastTrick: 'Proaktif membimbing + memberdayakan rekan agar bisa menyelesaikan tugasnya selalu bernilai 5 (lebih tinggi daripada pasif menunggu atau mengambil alih diam-diam).',
    explanation:
      'Dukungan proaktif melalui transfer pengetahuan meningkatkan kapasitas rekan sekaligus memastikan kualitas target kolektif tercapai tepat waktu.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-11',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Miskomunikasi Tugas Antar-Subtim)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Kolaborasi Lintas Unit & Instansi',
    mnemonic: 'KO-TER-SIN = Koordinasi, Terbuka, Sinergi',
    type: 'tkp_weighted',
    prompt:
      'Anda mendapati dua subtim di unit kerja ternyata mengolah kelompok data yang sama secara tumpang tindih karena arahan pembagian tugas di awal rapat kurang terperinci. Langkah yang Anda ambil adalah:',
    options: [
      { label: 'A', text: 'Membiarkan kedua subtim terus bekerja lalu memilih hasil terbaik di akhir proyek.', weight: 2 },
      { label: 'B', text: 'Menyalahkan subtim lain karena dianggap mengambil wilayah kerja subtim Anda.', weight: 1 },
      { label: 'C', text: 'Menghentikan pekerjaan subtim Anda sepihak tanpa memberi tahu subtim lainnya.', weight: 3 },
      { label: 'D', text: 'Melaporkan tumpang tindih tersebut ke pimpinan dan menunggu surat revisi pembagian tugas.', weight: 4 },
      { label: 'E', text: 'Segera menginisiasi rapat penyelarasan singkat antara kedua subtim, menggabungkan progres yang sudah ada agar tidak sia-sia, serta mendokumentasikan batas peran tertulis pada papan kerja bersama.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Miskomunikasi tim diselesaikan lewat sinkronisasi cepat, pemanfaatan hasil kerja yang sudah ada, dan dokumentasi peran yang jelas.',
    explanation:
      'Inisiatif menyelaraskan peran secara terbuka mencegah pemborosan energi tim dan memperkuat tata kelola kolaborasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-12',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Relasi Profesional dengan Mitra Swasta)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Jejaring Kerja Berintegritas',
    mnemonic: 'KO-TER-SIN + JOKER = Relasi Hangat Profesional, Tolak Gratifikasi Halus Tanpa Merusak Kemitraan',
    type: 'tkp_weighted',
    prompt:
      'Seusai rapat evaluasi sistem informasi, perwakilan penyedia jasa teknologi mitra instansi mengajak Anda makan malam pribadi di restoran mewah dengan alasan ingin mempererat jejaring kerja sama. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menerima ajakan tersebut agar hubungan baik dengan mitra tetap terjaga.', weight: 1 },
      { label: 'B', text: 'Menerima ajakan dengan syarat mengajak rekan kerja lain agar tidak terlihat mencurigakan.', weight: 2 },
      { label: 'C', text: 'Menolak tawaran makan malam pribadi secara santun dan tegas, menegaskan komitmen menjaga integritas kemitraan, serta mengusulkan komunikasi lanjutan tetap dilakukan pada forum resmi kantor.', weight: 5 },
      { label: 'D', text: 'Menolak dengan sikap curiga dan memutus seluruh komunikasi kerja sama dengan mitra tersebut.', weight: 3 },
      { label: 'E', text: 'Menolak secara singkat dengan alasan sedang sibuk tanpa menegaskan batasan etika profesional.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Jejaring kerja tetap dijaga tetap hangat, tetapi batas integritas (tolak fasilitas pribadi vendor + arahkan ke forum resmi) wajib tegas!',
    explanation:
      'Menolak ajakan pribadi secara santun dan mengarahkan komunikasi ke kanal resmi menjaga sekaligus relasi kemitraan yang sehat dan kepatuhan antikorupsi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-13',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Sinergi dengan Unit Pengawas Internal)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Terbuka terhadap Masukan Lintas Unit',
    mnemonic: 'KO-TER-SIN = Terima Masukan Terbuka + Gali Solusi + Tindak Lanjut Nyata',
    type: 'tkp_weighted',
    prompt:
      'Tim pengawas internal menyampaikan catatan evaluasi bahwa penataan arsip pengadaan di unit kerja Anda masih belum seragam sehingga menyulitkan penelusuran. Sikap Anda menerima catatan tersebut adalah:',
    options: [
      { label: 'A', text: 'Membantah temuan tersebut karena menurut Anda tim sudah bekerja sekuat tenaga.', weight: 1 },
      { label: 'B', text: 'Menerima catatan evaluasi dengan sikap terbuka sebagai peluang perbaikan, berdiskusi menggali standar arsip terbaik dari tim pengawas, lalu menyusun rencana pembenahan bersama rekan unit.', weight: 5 },
      { label: 'C', text: 'Mencatat rekomendasi tersebut hanya sebagai kelengkapan berkas balasan tanpa rencana perubahan nyata.', weight: 2 },
      { label: 'D', text: 'Menyerahkan urusan perbaikan sepenuhnya kepada staf administrasi termuda di unit.', weight: 3 },
      { label: 'E', text: 'Menerima catatan secara formal dan menunggu audit tahun berikutnya untuk mengevaluasi lagi.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Unit pengawas adalah mitra perbaikan kinerja; skor 5 = terbuka, berdialog konstruktif, dan menindaklanjuti bersama tim.',
    explanation:
      'Sikap terbuka terhadap masukan lintas unit mendorong perbaikan tata kelola secara kolaboratif daripada memicu sikap defensif.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-14',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Membangun Komunitas Praktisi Lintas Daerah)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Inisiatif Jejaring Pengetahuan',
    mnemonic: 'KO-TER-SIN = Bangun Wadah Berbagi Praktik Baik Lintas Wilayah',
    type: 'tkp_weighted',
    prompt:
      'Dalam beberapa rapat daring nasional, Anda menyadari banyak analis dari berbagai kantor daerah menghadapi kendala teknis serupa dalam membersihkan data survei lapangan. Inisiatif jejaring kerja yang paling bermanfaat adalah:',
    options: [
      { label: 'A', text: 'Menyimpan sendiri teknik pembersihan data yang Anda kuasai agar unit Anda selalu tampak paling unggul.', weight: 1 },
      { label: 'B', text: 'Hanya membantu kantor daerah yang pimpinannya sudah Anda kenal secara pribadi.', weight: 2 },
      { label: 'C', text: 'Mengirimkan file panduan mentah sekali saja di akhir rapat tanpa ruang diskusi lanjutan.', weight: 3 },
      { label: 'D', text: 'Mengusulkan kepada pimpinan pembentukan forum berbagi praktik baik (komunitas praktisi) lintas daerah di kanal resmi instansi agar solusi teknis terdokumentasi dan dapat dimanfaatkan bersama.', weight: 5 },
      { label: 'E', text: 'Menjawab pertanyaan rekan daerah satu per satu lewat pesan pribadi hanya jika sempat.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Inisiatif berdampak luas dan berkelanjutan (membangun komunitas praktisi di kanal resmi) mengungguli bantuan sporadis atau ego sektoral.',
    explanation:
      'Komunitas praktisi mempercepat penyebaran inovasi dan memperkuat jejaring kerja antarkantor daerah secara terstruktur.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-15',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Menghadapi Rekan Lintas Bidang yang Defensif)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Komunikasi Empatik Lintas Unit',
    mnemonic: 'KO-TER-SIN = Fokus Tujuan Bersama, Komunikasi Empatik, Non-Menyudutkan',
    type: 'tkp_weighted',
    prompt:
      'Setiap kali tim Anda meminta klarifikasi realisasi kegiatan kepada seorang rekan dari bidang lain, rekan tersebut selalu menjawab ketus dan bersikap defensif seolah merasa sedang dicari kesalahannya. Pendekatan Anda adalah:',
    options: [
      { label: 'A', text: 'Mengajaknya berbicara secara empatik tanpa nada menyudutkan, menjelaskan bahwa klarifikasi bertujuan menyukseskan laporan bersama instansi, serta menghargai beban kerjanya agar terjalin rasa saling percaya.', weight: 5 },
      { label: 'B', text: 'Membalas sikap ketusnya dengan bahasa yang sama kerasnya agar ia tidak meremehkan tim Anda.', weight: 1 },
      { label: 'C', text: 'Menghindari berkomunikasi dengannya dan mengambil perkiraan data sendiri tanpa konfirmasi.', weight: 2 },
      { label: 'D', text: 'Selalu meminta atasan yang menghubunginya tanpa pernah mencoba memperbaiki komunikasi langsung.', weight: 4 },
      { label: 'E', text: 'Membicarakan sikap tidak ramahnya kepada rekan-rekan lain di ruang istirahat.', weight: 3 },
    ],
    correctLabel: 'A',
    fastTrick: 'Cairkan sikap defensif dengan empati + penegasan tujuan bersama instansi (bukan mencari kesalahan pribadi).',
    explanation:
      'Membangun kesamaan tujuan dan menghargai kontribusi pihak lain menghilangkan prasangka dan memulihkan kelancaran koordinasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-16',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Transisi Ketua Tim di Tengah Proyek)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Menjaga Soliditas Tim Saat Transisi',
    mnemonic: 'KO-TER-SIN = Himpun Progres + Fasilitasi Serah Terima + Jaga Ritme Tim',
    type: 'tkp_weighted',
    prompt:
      'Dua minggu sebelum tenggat akhir proyek strategis, ketua tim Anda dimutasi ke unit lain secara mendadak sehingga koordinasi antaranggota sempat kebingungan dan melambat. Peran yang Anda ambil adalah:',
    options: [
      { label: 'A', text: 'Menghentikan seluruh pekerjaan sampai surat keputusan pengangkatan ketua tim baru terbit.', weight: 1 },
      { label: 'B', text: 'Fokus menyelesaikan bagian tugas sendiri saja tanpa peduli koordinasi anggota lain.', weight: 3 },
      { label: 'C', text: 'Mengeluhkan keputusan mutasi mendadak tersebut di grup obrolan tim.', weight: 2 },
      { label: 'D', text: 'Menanyakan kepastian pengganti ketua tim kepada pimpinan lalu menunggu arahan lebih lanjut.', weight: 4 },
      { label: 'E', text: 'Berinisiatif menghimpun rangkuman status pekerjaan seluruh anggota, berkoordinasi dengan pimpinan dan ketua tim baru untuk mempercepat transisi, serta menjaga ritme kolaborasi tim tetap berjalan.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Di masa transisi kepemimpinan, anggota tim berdaya guna mengambil inisiatif merapikan dokumentasi progres dan memperlancar serah terima.',
    explanation:
      'Inisiatif kolektif menyusun status proyek dan mendukung transisi ketua baru mencegah keterlambatan dan menjaga kekompakan tim.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },

  // --- SOSIAL BUDAYA (7 Soal: s2-tkp-17 .. s2-tkp-23) ---
  {
    id: 's2-tkp-17',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Adaptasi Gaya Komunikasi Daerah Penempatan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Adaptasi Sosial Budaya',
    mnemonic: 'HORMATI ADAT, JAGA NETRAL (Sesuaikan Tata Krama Lokal Tanpa Korbankan Substansi Kerja)',
    type: 'tkp_weighted',
    prompt:
      'Anda terbiasa berkomunikasi cepat dan lugas, namun kini ditempatkan di kantor perwakilan daerah yang masyarakat serta rekan kerjanya menjunjung tinggi tata krama bertutur halus dan tidak langsung. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Tetap mempertahankan gaya bicara lugas Anda dan meminta rekan setempat menyesuaikan diri.', weight: 1 },
      { label: 'B', text: 'Mengurangi komunikasi dengan rekan setempat agar tidak terjadi kesalahpahaman.', weight: 2 },
      { label: 'C', text: 'Mempelajari tata krama komunikasi setempat dan menyesuaikan cara penyampaian secara santun agar pesan diterima hangat tanpa mengurangi kejelasan substansi pekerjaan.', weight: 5 },
      { label: 'D', text: 'Mengikuti budaya komunikasi setempat hanya ketika berbicara dengan pimpinan daerah saja.', weight: 3 },
      { label: 'E', text: 'Berbicara singkat seperlunya lewat pesan tertulis agar tidak keliru menggunakan intonasi.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Adaptasi sosial budaya terbaik = lentur menyesuaikan norma komunikasi lokal sambil tetap menjaga kejelasan tujuan kerja.',
    explanation:
      'Kemampuan beradaptasi dengan kultur komunikasi lokal memperkuat penerimaan sosial dan efektivitas pelayanan di daerah penempatan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-18',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Toleransi Hari Besar Keagamaan di Jadwal Piket)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Toleransi & Keberagaman di Tempat Kerja',
    mnemonic: 'HORMATI ADAT, JAGA NETRAL (Adil, Saling Mendukung Ibadah, Layanan Tetap Jalan)',
    type: 'tkp_weighted',
    prompt:
      'Menjelang hari besar keagamaan yang dirayakan oleh dua rekan kerja dari golongan minoritas di unit Anda, jadwal pelayanan sedang cukup padat dan membutuhkan pembagian piket. Sebagai koordinator jadwal, langkah Anda adalah:',
    options: [
      { label: 'A', text: 'Tetap mewajibkan kedua rekan tersebut masuk piket seperti biasa tanpa mempertimbangkan hari besarnya.', weight: 1 },
      { label: 'B', text: 'Mengatur pembagian jadwal piket secara adil dan bergiliran bersama rekan lain yang tidak merayakan agar kedua rekan tersebut dapat beribadah dengan tenang tanpa mengganggu kelancaran layanan.', weight: 5 },
      { label: 'C', text: 'Meminta kedua rekan tersebut mencari sendiri pengganti piketnya tanpa dibantu koordinasi tim.', weight: 3 },
      { label: 'D', text: 'Meliburkan seluruh petugas unit sehingga layanan masyarakat ditutup sementara.', weight: 2 },
      { label: 'E', text: 'Mengizinkan hanya satu orang libur dan meminta satu lainnya tetap masuk meski keduanya merayakan hari besar yang sama.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Skor 5 memadukan toleransi nyata (beri ruang ibadah) + keadilan rotasi piket + layanan publik tetap lancar!',
    explanation:
      'Pengaturan piket saling mendukung antarpemeluk agama mewujudkan toleransi kerja nyata tanpa mengorbankan tanggung jawab pelayanan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-19',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Bakti Sosial Inklusif di Wilayah Multikultural)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Inklusivitas & Perekat Bangsa',
    mnemonic: 'PEREKAT BANGSA = Libatkan Lintas Elemen + Merata Tanpa Diskriminasi',
    type: 'tkp_weighted',
    prompt:
      'Anda ditunjuk menjadi ketua panitia bakti sosial instansi di sebuah kelurahan yang dihuni warga dari beragam latar belakang suku, agama, dan kondisi ekonomi. Agar kegiatan berjalan harmonis dan tepat sasaran, langkah Anda adalah:',
    options: [
      { label: 'A', text: 'Menyalurkan bantuan hanya melalui satu kelompok komunitas tertentu yang paling Anda kenal.', weight: 1 },
      { label: 'B', text: 'Membagikan bantuan secara acak di pinggir jalan tanpa pendataan bersama pengurus setempat.', weight: 2 },
      { label: 'C', text: 'Menyerahkan seluruh bantuan kepada satu orang tokoh saja tanpa memantau pemerataannya.', weight: 3 },
      { label: 'D', text: 'Berkoordinasi dengan pengurus kelurahan, RT/RW, dan tokoh lintas elemen warga agar pendataan penerima bantuan objektif, inklusif, serta merata tanpa memandang suku maupun agama.', weight: 5 },
      { label: 'E', text: 'Membagi bantuan hanya kepada warga yang mendaftar langsung ke kantor instansi Anda.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'ASN perekat bangsa wajib menjamin kegiatan sosial bersifat inklusif, transparan, dan menggandeng perwakilan lintas unsur masyarakat.',
    explanation:
      'Koordinasi inklusif dengan perangkat wilayah dan tokoh lintas elemen mencegah kecemburuan sosial serta menumbuhkan persatuan warga.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-20',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Bahasa Persatuan pada Forum Lintas Provinsi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Inklusivitas & Perekat Bangsa',
    mnemonic: 'BAHASA PERSATUAN DI FORUM RESMI = Ingatkan Santun & Cair Tanpa Mempermalukan',
    type: 'tkp_weighted',
    prompt:
      'Dalam lokakarya koordinasi yang dihadiri peserta dari 15 provinsi, beberapa peserta dari daerah yang sama berulang kali berdiskusi menggunakan bahasa daerah mereka saat sesi kelompok sehingga peserta lain merasa terasing. Sikap Anda sebagai fasilitator adalah:',
    options: [
      { label: 'A', text: 'Mengingatkan secara santun dengan suasana hangat agar selama sesi resmi semua peserta menggunakan Bahasa Indonesia supaya setiap anggota dapat terlibat setara dan memahami diskusi.', weight: 5 },
      { label: 'B', text: 'Menegur keras peserta tersebut di depan forum karena dianggap tidak nasionalis.', weight: 2 },
      { label: 'C', text: 'Membiarkannya saja agar tidak menyinggung perasaan peserta dari daerah tersebut.', weight: 3 },
      { label: 'D', text: 'Memindahkan peserta dari daerah lain ke kelompok berbeda agar tidak merasa terganggu.', weight: 4 },
      { label: 'E', text: 'Ikut berbicara dengan bahasa daerah Anda sendiri sebagai bentuk protes halus.', weight: 1 },
    ],
    correctLabel: 'A',
    fastTrick: 'Menjaga inklusivitas forum lintas daerah: ingatkan dengan hangat dan santun untuk memakai Bahasa Indonesia tanpa mempermalukan.',
    explanation:
      'Penggunaan Bahasa Indonesia dalam forum multidaerah menjamin kesetaraan partisipasi sambil tetap menghormati bahasa daerah di ranah informal.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-21',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Empati Lintas Keyakinan Saat Rekan Berduka)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Toleransi & Keberagaman di Tempat Kerja',
    mnemonic: 'HORMATI ADAT, JAGA NETRAL = Hadir Berempati + Hormati Tradisi Tanpa Melanggar Keyakinan Sendiri',
    type: 'tkp_weighted',
    prompt:
      'Orang tua seorang rekan kerja yang berbeda agama dengan mayoritas pegawai di unit Anda meninggal dunia. Beberapa rekan ragu datang melayat karena belum memahami tata cara berkabung tradisi keluarga rekan tersebut. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Cukup mengirim pesan singkat saja tanpa perlu datang agar terhindar dari rasa canggung.', weight: 3 },
      { label: 'B', text: 'Tidak ikut melayat maupun mengirim ucapan karena berbeda latar belakang keyakinan.', weight: 1 },
      { label: 'C', text: 'Mengajak rekan lain menitipkan sumbangan saja tanpa ada perwakilan yang hadir langsung.', weight: 2 },
      { label: 'D', text: 'Datang melayat sendirian tanpa mengajak rekan-rekan satu unit lainnya.', weight: 4 },
      { label: 'E', text: 'Mengajak rekan-rekan satu unit melayat bersama untuk menyampaikan belasungkawa tulus dengan tetap menghormati tata krama tradisi duka keluarga rekan tersebut sesuai batas keyakinan masing-masing.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Empati kemanusiaan lintas agama: hadir melayat bersama dengan santun, menghormati tradisi duka, tetap menjaga batas keyakinan diri.',
    explanation:
      'Kehadiran bersama saat rekan berduka memperkuat solidaritas sosial budaya dan mencerminkan toleransi berkeadaban di lingkungan kerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-22',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Mediasi Konflik Pemanfaatan Balai Desa)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Mediasi Sosial Berkeadilan',
    mnemonic: 'PEREKAT BANGSA = Netral + Dialog Setara + Jadwal/Solusi Win-Win',
    type: 'tkp_weighted',
    prompt:
      'Di desa binaan tempat Anda bertugas, kelompok tetua adat dan organisasi pemuda berselisih mengenai jadwal pemakaian balai desa pada akhir pekan karena keduanya merasa lebih berhak menggunakan gedung tersebut. Peran Anda sebagai ASN pendamping desa adalah:',
    options: [
      { label: 'A', text: 'Memihak kelompok tetua adat sepenuhnya dan melarang pemuda memakai balai desa.', weight: 2 },
      { label: 'B', text: 'Memihak organisasi pemuda karena kegiatan olahraga dinilai lebih modern.', weight: 1 },
      { label: 'C', text: 'Memfasilitasi dialog musyawarah yang setara bersama perangkat desa, tetua adat, dan perwakilan pemuda untuk menyusun jadwal pemakaian bergilir yang adil serta disepakati bersama.', weight: 5 },
      { label: 'D', text: 'Meminta kepala desa menutup sementara balai desa hingga perselisihan mereda sendiri.', weight: 3 },
      { label: 'E', text: 'Menyarankan kedua kelompok menyelesaikan sendiri tanpa perlu melibatkan perangkat desa.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Konflik sosial di masyarakat: ASN tampil sebagai mediator netral yang mendorong musyawarah adil dan win-win.',
    explanation:
      'Musyawarah partisipatif menghasilkan kesepakatan jadwal yang menghormati nilai adat sekaligus memberi ruang aktivitas generasi muda.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-23',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Meredam Generalisasi Negatif tentang Suku/Daerah)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Anti-Stereotip & Perekat Bangsa',
    mnemonic: 'PEREKAT BANGSA = Luruskan Stereotip dengan Objektif & Sejuk (Oknum != Seluruh Suku)',
    type: 'tkp_weighted',
    prompt:
      'Saat jam makan siang di kantin kantor, seorang rekan mengomentari sebuah berita kriminal viral dengan menyimpulkan bahwa seluruh penduduk dari daerah asal pelaku memang berwatak keras dan sulit dipercaya. Respon Anda adalah:',
    options: [
      { label: 'A', text: 'Mengiyakan komentarnya sambil tertawa agar obrolan kantin tetap ramai.', weight: 1 },
      { label: 'B', text: 'Meluruskan dengan tenang dan objektif bahwa tindakan kriminal merupakan tanggung jawab oknum pribadi bukan sifat satu daerah atau suku, serta mengajak menghindari prasangka demi menjaga persaudaraan.', weight: 5 },
      { label: 'C', text: 'Langsung memarahinya di depan seluruh pengunjung kantin hingga suasana memanas.', weight: 2 },
      { label: 'D', text: 'Mendiamkan komentar tersebut dan segera meninggalkan meja tanpa berkata apa-apa.', weight: 3 },
      { label: 'E', text: 'Mengalihkan topik pembicaraan ke urusan pekerjaan tanpa meluruskan stereotip tersebut.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Menghadapi stereotip SARA: jangan ikut tertawa (1), jangan marah agresif (2), jangan sekadar diam (3) -> luruskan dengan tenang dan objektif (5)!',
    explanation:
      'Meluruskan generalisasi keliru secara santun menjaga iklim kerja tetap inklusif dan mencegah tumbuhnya prasangka antardaerah.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },

  // --- TEKNOLOGI INFORMASI & KOMUNIKASI / TIK (7 Soal: s2-tkp-24 .. s2-tkp-30) ---
  {
    id: 's2-tkp-24',
    examSet: 2,
    category: 'TKP',
    subtopic: 'TIK (Keamanan Kata Sandi Akun Keuangan Dinas)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Keamanan Siber & Tata Kelola TIK',
    mnemonic: 'AMAN DATA + EDUKASI REKAN (Password Rahasia, 2FA, Kanal Resmi)',
    type: 'tkp_weighted',
    prompt:
      'Anda melihat seorang rekan kerja menempelkan catatan kata sandi akun sistem informasi keuangan instansi pada sudut layar monitornya agar mudah diingat. Tindakan paling tepat yang Anda lakukan adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya karena itu merupakan akun kerja pribadi milik rekan tersebut.', weight: 1 },
      { label: 'B', text: 'Diam-diam memotret kertas catatan tersebut lalu menyebarkannya di grup kantor sebagai peringatan.', weight: 2 },
      { label: 'C', text: 'Langsung mencabut dan membuang kertas tempel itu tanpa memberi tahu rekan Anda.', weight: 3 },
      { label: 'D', text: 'Mengingatkan rekan secara sopan mengenai risiko kebocoran akses keuangan negara, menyarankan penggantian kata sandi segera, serta membantu mengaktifkan pengelola kata sandi resmi atau autentikasi dua faktor.', weight: 5 },
      { label: 'E', text: 'Memintanya menyimpan kertas catatan kata sandi tersebut di dalam laci meja kerja saja.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Keamanan siber TKP: tegur secara sopan dan pribadi + dorong ganti password + pakai fitur keamanan modern (password manager/2FA).',
    explanation:
      'Menempelkan kata sandi secara terbuka membuka celah akses ilegal; edukasi santun disertai solusi 2FA memperkuat budaya keamanan informasi di unit kerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-25',
    examSet: 2,
    category: 'TKP',
    subtopic: 'TIK (Visualisasi Dasbor Serapan Anggaran)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Inovasi & Efisiensi Digital',
    mnemonic: 'ADAPTIF + AJARI TIM (Otomasi & Visualisasi Data + Dokumentasi agar Berkelanjutan)',
    type: 'tkp_weighted',
    prompt:
      'Setiap pekan pimpinan kesulitan memantau cepat perkembangan serapan anggaran lintas bidang karena laporan yang dikirim masih berupa puluhan halaman tabel teks mentah yang sulit dibandingkan. Inisiatif TIK terbaik yang Anda tawarkan adalah:',
    options: [
      { label: 'A', text: 'Merancang dasbor ringkas terhubung data terverifikasi dengan grafik indikator utama yang mudah dibaca pimpinan, sekaligus menyusun panduan pembaruannya agar seluruh tim bisa memakainya.', weight: 5 },
      { label: 'B', text: 'Menyusun dasbor interaktif pribadi lalu hanya Anda sendiri yang tahu cara memperbarui datanya.', weight: 3 },
      { label: 'C', text: 'Tetap mengirim tabel teks puluhan halaman seperti kebiasaan lama karena format tersebut sudah sah.', weight: 1 },
      { label: 'D', text: 'Mewarnai sebagian angka di tabel teks secara manual tanpa membuat ringkasan visual.', weight: 2 },
      { label: 'E', text: 'Mengusulkan ke pimpinan agar membeli aplikasi dasbor berbayar mahal tanpa mencoba memanfaatkan perangkat analitik yang sudah dimiliki kantor.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Inovasi TIK skor 5 = manfaatkan teknologi untuk solusi cepat bagi pimpinan + dokumentasikan agar berkelanjutan dan dikuasai tim!',
    explanation:
      'Dasbor terverifikasi dengan dokumentasi pembaruan mempercepat pengambilan keputusan pimpinan sekaligus mencegah ketergantungan pada satu pegawai.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-26',
    examSet: 2,
    category: 'TKP',
    subtopic: 'TIK (Kolaborasi Dokumen Cloud & Kontrol Versi)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Inovasi & Efisiensi Digital',
    mnemonic: 'ADAPTIF + AJARI TIM (Cloud Resmi + Kontrol Versi + Hak Akses Terkendali)',
    type: 'tkp_weighted',
    prompt:
      'Tim penyusun laporan tahunan sering keliru mengirimkan draf versi lama kepada pimpinan karena berkas disunting bergantian lewat pengiriman berulang di aplikasi pesan instan dengan banyak nama file serupa. Solusi berbasis TIK yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Meminta setiap anggota mencetak dokumen di kertas lalu menggabungkannya secara manual.', weight: 1 },
      { label: 'B', text: 'Membiarkan cara lama berjalan asalkan setiap orang lebih teliti membaca nama file.', weight: 2 },
      { label: 'C', text: 'Mengunggah dokumen rahasia instansi ke tautan penyimpanan pribadi yang dapat diakses publik bebas.', weight: 3 },
      { label: 'D', text: 'Menunjuk satu orang saja untuk mengetik ulang semua revisi anggota tim agar hanya ada satu file.', weight: 4 },
      { label: 'E', text: 'Mengusulkan kolaborasi dokumen pada penyimpanan cloud resmi instansi dengan hak akses terbatas bagi anggota tim dan aturan penamaan versi yang jelas agar semua menyunting sumber tunggal mutakhir.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Cloud kolaboratif RESMI + hak akses terkendali + standar penamaan versi menyelesaikan kacau versi tanpa mengorbankan keamanan dokumen!',
    explanation:
      'Penggunaan ruang kerja cloud resmi berizin meminimalkan kesalahan versi sekaligus menjaga kerahasiaan data instansi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-27',
    examSet: 2,
    category: 'TKP',
    subtopic: 'TIK (Pendampingan Tanda Tangan Elektronik bagi Pejabat Senior)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Transformasi Digital & Keamanan Kredensial',
    mnemonic: 'ADAPTIF + AJARI TIM (Dampingi Sabar + Jaga Kerahasiaan Passphrase Pribadi)',
    type: 'tkp_weighted',
    prompt:
      'Instansi mulai mewajibkan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE pada seluruh surat dinas. Seorang pejabat senior tampak kesulitan memahami menu verifikasi dan meminta Anda saja yang memegang frasa sandi (passphrase) akunnya agar cepat. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menerima frasa sandi tersebut dan menandatangani surat atas nama beliau agar pekerjaan cepat beres.', weight: 1 },
      { label: 'B', text: 'Menolak membantu sama sekali dan memintanya membaca buku manual teknis sendiri.', weight: 2 },
      { label: 'C', text: 'Menjelaskan dengan santun bahwa frasa sandi TTE bersifat rahasia pribadi yang sah secara hukum, lalu mendampingi beliau praktik langkah demi langkah dengan sabar serta membuatkan panduan visual ringkas.', weight: 5 },
      { label: 'D', text: 'Mengusulkan agar surat beliau tetap menggunakan tanda tangan basah dan stempel manual saja.', weight: 3 },
      { label: 'E', text: 'Meminta staf tata usaha lain yang memegang frasa sandi tersebut supaya Anda tidak menanggung risikonya.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Jebakan TIK + Keamanan: JANGAN PERNAH pegang passphrase/PIN TTE orang lain! Skor 5 = jaga kerahasiaan kredensial + dampingi sabar + beri panduan visual.',
    explanation:
      'Tanda tangan elektronik memiliki kekuatan hukum personal; mendampingi pengguna senior secara sabar tanpa mengambil alih kredensial menjaga keamanan sekaligus mendorong kemandirian digital.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-28',
    examSet: 2,
    category: 'TKP',
    subtopic: 'TIK (Adaptasi Pembaruan Antarmuka Aplikasi E-Kinerja)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Adaptasi Teknologi Baru',
    mnemonic: 'ADAPTIF + AJARI TIM (Pelajari Cepat + Bantu Rekan + Beri Masukan Konstruktif)',
    type: 'tkp_weighted',
    prompt:
      'Sistem pelaporan e-kinerja instansi baru saja diperbarui dengan perubahan tata letak menu yang cukup drastis sehingga banyak rekan mengeluh bingung dan berharap kembali ke sistem lama. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Ikut mengeluh dan menunda pengisian e-kinerja sampai sistem dikembalikan ke versi sebelumnya.', weight: 1 },
      { label: 'B', text: 'Segera mempelajari panduan pembaruan secara mandiri, membagikan catatan tips navigasi cepat kepada rekan satu unit, serta menyampaikan masukan penyempurnaan secara konstruktif kepada tim pengembang.', weight: 5 },
      { label: 'C', text: 'Mempelajari sistem baru untuk kepentingan sendiri saja tanpa peduli kesulitan rekan lain.', weight: 3 },
      { label: 'D', text: 'Menunggu diadakan bimbingan teknis tatap muka terlebih dahulu baru mulai mencoba aplikasinya.', weight: 2 },
      { label: 'E', text: 'Mengisi data seadanya dulu di aplikasi baru sambil berharap tidak ada evaluasi mendalam.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'ADAPTIF + AJARI TIM: cepat belajar mandiri + berbagi tips ke rekan + kirim feedback konstruktif untuk tim TI!',
    explanation:
      'Sikap proaktif beradaptasi, memberdayakan rekan kerja, dan memberikan umpan balik terstruktur mempercepat keberhasilan transformasi digital organisasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-29',
    examSet: 2,
    category: 'TKP',
    subtopic: 'TIK (Perlindungan Data Pribadi Warga UU PDP)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Keamanan Siber & Tata Kelola TIK',
    mnemonic: 'PRIVASI DATA = Tolak Share Grup Terbuka + Masking Kolom Sensitif + Kirim Jalur Resmi',
    type: 'tkp_weighted',
    prompt:
      'Seorang rekan dari bidang lain meminta Anda mengirimkan daftar lengkap Nomor Induk Kependudukan (NIK), alamat rumah, dan nomor rekening penerima bantuan sosial melalui grup obrolan lintas bidang beranggotakan ratusan orang agar cepat dicek. Langkah Anda adalah:',
    options: [
      { label: 'A', text: 'Langsung mengunggah berkas lengkap ke grup tersebut supaya rekan Anda dapat bekerja cepat.', weight: 1 },
      { label: 'B', text: 'Mengirimkan file lengkap di grup lalu menghapusnya setelah sepuluh menit.', weight: 2 },
      { label: 'C', text: 'Menolak memberikan data sama sekali meskipun rekan tersebut berwenang memverifikasinya.', weight: 3 },
      { label: 'D', text: 'Menolak mengirim ke grup terbuka demi perlindungan data pribadi warga, menyaring hanya kolom yang relevan, lalu mengirimkannya khusus kepada petugas berwenang melalui jalur resmi terenkripsi atau berproteksi kata sandi.', weight: 5 },
      { label: 'E', text: 'Mengirimkan data lengkap lewat pesan pribadi tanpa memastikan kewenangan penerimanya terlebih dahulu.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Sesuai prinsip UU Pelindungan Data Pribadi (PDP): batasi data seminimal mungkin (need-to-know) + kirim lewat kanal resmi terproteksi, JANGAN di grup umum!',
    explanation:
      'NIK dan nomor rekening termasuk data pribadi strategis yang wajib dilindungi dari penyebaran luas dengan pembatasan akses dan kanal pengiriman resmi.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-30',
    examSet: 2,
    category: 'TKP',
    subtopic: 'TIK (Pencadangan Data Kerja Sebelum Gangguan Perangkat)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Keamanan Siber & Tata Kelola TIK',
    mnemonic: 'CEGAH HILANG DATA = Backup Rutin ke Server Resmi + Eskalasi Tim TI Segera',
    type: 'tkp_weighted',
    prompt:
      'Menjelang minggu pelaporan triwulanan, komputer dinas yang menyimpan seluruh kertas kerja tim mulai melambat dan beberapa kali memunculkan peringatan kerusakan cakram penyimpanan (hard disk). Langkah cepat yang Anda ambil adalah:',
    options: [
      { label: 'A', text: 'Segera mencadangkan seluruh berkas kerja ke server penyimpanan resmi instansi sesuai prosedur keamanan informasi, lalu melaporkan kondisi perangkat kepada tim TI agar segera ditangani sebelum terjadi kehilangan data.', weight: 5 },
      { label: 'B', text: 'Menyalin seluruh dokumen rahasia kantor ke flashdisk pribadi tanpa izin untuk dibawa pulang.', weight: 2 },
      { label: 'C', text: 'Tetap memaksakan komputer bekerja sampai benar-benar rusak baru melapor ke tim TI.', weight: 1 },
      { label: 'D', text: 'Melaporkan ke tim TI terlebih dahulu tanpa segera mencadangkan data penting yang sedang dikerjakan.', weight: 4 },
      { label: 'E', text: 'Mematikan notifikasi peringatan komputer agar tidak mengganggu konsentrasi mengetik.', weight: 3 },
    ],
    correctLabel: 'A',
    fastTrick: 'Mitigasi risiko TIK: langsung backup ke server/cloud RESMI (bukan flashdisk pribadi sembarangan!) + eskalasi ke tim TI.',
    explanation:
      'Pencadangan dini ke repositori resmi mencegah hilangnya dokumen penting dan menjaga kelangsungan pelaporan tanpa melanggar keamanan data.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },

  // --- PROFESIONALISME (8 Soal: s2-tkp-31 .. s2-tkp-38) ---
  {
    id: 's2-tkp-31',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Penggunaan Fasilitas Negara / BMN)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Integritas & Kepatuhan Etika ASN',
    mnemonic: 'TUGAS DULU, ATURAN TEGAS (BMN Hanya untuk Dinas, Bukan Kepentingan Pribadi)',
    type: 'tkp_weighted',
    prompt:
      'Setelah tugas dinas di luar kota selesai pada hari Jumat sore, seorang rekan mengajak Anda mampir sekaligus menggunakan mobil dinas operasional sepanjang akhir pekan untuk menghadiri acara keluarga karena searah jalan pulang. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menyetujuinya karena bahan bakar akan patungan bersama sehingga tidak merugikan kantor.', weight: 2 },
      { label: 'B', text: 'Menyetujuinya asalkan tidak ada pejabat kantor yang melihat penggunaan kendaraan tersebut.', weight: 1 },
      { label: 'C', text: 'Membiarkan rekan memakai mobil dinas tersebut sementara Anda pulang naik angkutan umum tanpa mengingatkannya.', weight: 3 },
      { label: 'D', text: 'Menolak ajakan tersebut dengan alasan lelah tanpa menjelaskan aturan pemakaian kendaraan dinas.', weight: 4 },
      { label: 'E', text: 'Menolak dengan sopan dan tegas, mengingatkan bahwa kendaraan dinas merupakan Barang Milik Negara khusus kepentingan kedinasan, serta mengembalikannya ke kantor tepat sesuai surat tugas.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Profesionalisme + BMN: tolak tegas secara santun + ingatkan aturan bahwa fasilitas negara HANYA untuk kepentingan dinas!',
    explanation:
      'Disiplin menjaga peruntukan Barang Milik Negara mencerminkan profesionalisme, akuntabilitas, dan integritas aparatur.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-32',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menjaga Kerahasiaan Informasi Seleksi Tender)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Integritas & Kerahasiaan Jabatan',
    mnemonic: 'TUGAS DULU, ATURAN TEGAS (Rahasia Jabatan Haram Dibocorkan -> Arahkan ke Pengumuman Resmi)',
    type: 'tkp_weighted',
    prompt:
      'Anda tergabung dalam tim evaluasi teknis pengadaan barang. Sehari sebelum pengumuman resmi, seorang sahabat lama menghubungi Anda menanyakan bocoran apakah perusahaan tempatnya bekerja lolos penilaian. Tindakan Anda adalah:',
    options: [
      { label: 'A', text: 'Memberi tahu hasilnya secara diam-diam dengan pesan agar ia tidak bercerita kepada siapa pun.', weight: 1 },
      { label: 'B', text: 'Memberikan isyarat samar mengenai peringkat perusahaannya agar tetap menjaga persahabatan.', weight: 2 },
      { label: 'C', text: 'Menolak memberikan informasi apa pun dengan sopan namun tegas karena terikat sumpah kerahasiaan jabatan, serta mengarahkannya menunggu pengumuman resmi pada portal pengadaan.', weight: 5 },
      { label: 'D', text: 'Memblokir nomor telepon sahabat tersebut tanpa memberikan penjelasan profesional.', weight: 3 },
      { label: 'E', text: 'Mengalihkan pembicaraan dan tidak membalas pesannya hingga pengumuman selesai.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Menjaga rahasia jabatan: tolak santun + tegas + arahkan ke kanal pengumuman resmi (jangan beri kode/isyarat apa pun!).',
    explanation:
      'Kerahasiaan proses evaluasi menjamin persaingan usaha yang sehat dan objektivitas pengadaan barang/jasa pemerintah.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-33',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menjaga Mutu di Tengah Tugas Rutin Monoton)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Konsistensi Mutu & Etos Kerja',
    mnemonic: 'TUGAS DULU, MUTU KONSISTEN (Jaga Teliti + Buat Kerja Sistematis + Tetap Berkembang)',
    type: 'tkp_weighted',
    prompt:
      'Selama tiga bulan berturut-turut Anda ditugaskan melakukan verifikasi kelengkapan dokumen administratif yang sifatnya berulang sehingga Anda mulai merasakan kejenuhan. Sikap profesional yang Anda tunjukkan adalah:',
    options: [
      { label: 'A', text: 'Mengurangi ketelitian pemeriksaan agar pekerjaan cepat selesai dan rasa jenuh berkurang.', weight: 1 },
      { label: 'B', text: 'Tetap menjaga ketelitian serta standar mutu verifikasi, menyusun daftar periksa kerja yang lebih sistematis agar efisien, dan memanfaatkan waktu di luar tugas untuk meningkatkan kompetensi diri.', weight: 5 },
      { label: 'C', text: 'Mengajukan protes terbuka kepada atasan agar segera dipindahkan sebelum tugas tuntas.', weight: 2 },
      { label: 'D', text: 'Mengerjakan verifikasi sekadar memenuhi target minimum tanpa berupaya meningkatkan kualitas kerja.', weight: 3 },
      { label: 'E', text: 'Tetap menyelesaikan tugas dengan baik sambil sesekali menanyakan peluang rotasi di masa depan.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Rasa jenuh tidak boleh menurunkan standar mutu! Skor 5 = jaga ketelitian + sistematisasi kerja + kembangkan kompetensi.',
    explanation:
      'Profesionalisme teruji justru pada pekerjaan rutin yang menuntut konsistensi ketelitian dan perbaikan metode kerja secara berkelanjutan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-34',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Respons Cepat terhadap Perubahan Kebijakan)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Ketangkasan & Akurasi Kinerja',
    mnemonic: 'TUGAS DULU, KOMUNIKASI JELAS (Cepat Pahami Aturan Baru + Perbarui Materi + Jaga Akurasi)',
    type: 'tkp_weighted',
    prompt:
      'Satu hari sebelum Anda menjadi narasumber sosialisasi teknis bagi pemerintah daerah, instansi pusat menerbitkan surat edaran baru yang mengubah sebagian kriteria persyaratan program. Langkah profesional Anda adalah:',
    options: [
      { label: 'A', text: 'Tetap menyampaikan materi lama karena salindia paparan sudah selesai dicetak dan disiapkan.', weight: 1 },
      { label: 'B', text: 'Membatalkan seluruh acara sosialisasi secara sepihak karena waktu persiapan terlalu singkat.', weight: 2 },
      { label: 'C', text: 'Menyampaikan materi lama dulu lalu menyuruh peserta membaca sendiri surat edaran barunya nanti.', weight: 3 },
      { label: 'D', text: 'Segera mempelajari poin perubahan pada surat edaran terbaru, berkoordinasi dengan tim penyusun kebijakan untuk memastikan pemahaman akurat, lalu memperbarui materi paparan sebelum acara dimulai.', weight: 5 },
      { label: 'E', text: 'Menambahkan lampiran surat edaran di akhir salindia tanpa memperbarui bagian materi yang berubah.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'Perubahan kebijakan mendadak: jangan sampaikan informasi usang! Verifikasi aturan baru + perbarui materi agar peserta menerima panduan akurat.',
    explanation:
      'Ketangkasan memperbarui materi sesuai regulasi mutakhir mencegah kesalahan implementasi di daerah dan mencerminkan akuntabilitas ASN.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-35',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Deklarasi Konflik Kepentingan dalam Penilaian)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Integritas & Anti Konflik Kepentingan',
    mnemonic: 'KONFLIK KEPENTINGAN = Deklarasi Terbuka + Undur Diri dari Penilaian Terkait',
    type: 'tkp_weighted',
    prompt:
      'Anda ditunjuk masuk dalam tim penilai kelayakan proposal hibah penelitian. Saat membuka daftar pengusul, Anda mendapati salah satu lembaga pengusul dipimpin langsung oleh saudara kandung Anda. Langkah profesional yang harus Anda ambil adalah:',
    options: [
      { label: 'A', text: 'Segera melaporkan potensi konflik kepentingan secara tertulis kepada ketua tim dan atasan, serta mengajukan pengunduran diri dari penilaian proposal tersebut agar objektivitas terjaga.', weight: 5 },
      { label: 'B', text: 'Tetap menilai proposal saudara Anda dan berjanji di dalam hati akan memberi nilai secara objektif.', weight: 3 },
      { label: 'C', text: 'Memberikan nilai lebih tinggi agar lembaga saudara Anda lolos seleksi.', weight: 1 },
      { label: 'D', text: 'Sengaja memberikan nilai rendah secara tidak objektif supaya tidak dicurigai melakukan nepotisme.', weight: 2 },
      { label: 'E', text: 'Meminta rekan setim saja yang menilai proposal saudara Anda secara informal tanpa melapor ke ketua tim.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Waspada jebakan opsi B ("berjanji tetap objektif")! Dalam tata kelola konflik kepentingan, potensi benturan WAJIB dideklarasikan tertulis dan menarik diri dari penilaian!',
    explanation:
      'Deklarasi tertulis dan penarikan diri (recusal) melindungi objektivitas penilaian sekaligus mencegah persepsi konflik kepentingan di mata publik.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-36',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Pengembangan Kompetensi Mandiri)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP ASN Pembelajar Berkelanjutan',
    mnemonic: 'ASN PEMBELAJAR = Belajar Mandiri Sumber Resmi + Terapkan + Tidak Menunggu Disuapi',
    type: 'tkp_weighted',
    prompt:
      'Pemerintah menerbitkan pembaruan standar akuntansi pelaporan keuangan yang mulai berlaku tahun depan, sementara jadwal diklat tatap muka dari pusat baru tersedia enam bulan lagi. Sikap profesional Anda adalah:',
    options: [
      { label: 'A', text: 'Menunggu hingga jadwal diklat tatap muka tiba baru mulai membuka dokumen standar baru.', weight: 2 },
      { label: 'B', text: 'Menganggap aturan baru tidak perlu dipelajari dulu sebelum ada teguran dari auditor.', weight: 1 },
      { label: 'C', text: 'Hanya membaca ringkasan tidak resmi dari media sosial tanpa mengecek dokumen regulasinya.', weight: 3 },
      { label: 'D', text: 'Mengunduh dokumen regulasi resmi dan menyimpannya sebagai bacaan jika nanti ada waktu luang.', weight: 4 },
      { label: 'E', text: 'Secara mandiri mempelajari dokumen standar resmi, mengikuti webinar atau pembelajaran daring kredibel, serta mendiskusikan dampaknya bersama tim agar unit siap menerapkan aturan sejak awal.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'ASN profesional tidak pasif menunggu diklat formal: aktif belajar mandiri dari sumber resmi + ajak tim bersiap lebih dini!',
    explanation:
      'Inisiatif pengembangan kompetensi mandiri meningkatkan kesiapan organisasi menghadapi pembaruan regulasi secara akurat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-37',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Tenggat Dipercepat dengan Sumber Daya Terbatas)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Manajemen Prioritas & Target',
    mnemonic: 'TUGAS DULU, KOMUNIKASI JELAS (Peta Prioritas + Kerja Efektif + Jaga Akurasi)',
    type: 'tkp_weighted',
    prompt:
      'Karena jadwal rapat kerja dengan DPR dimajukan, pimpinan meminta laporan evaluasi kinerja unit Anda selesai tiga hari lebih cepat dari jadwal semula dengan jumlah personel yang ada. Sikap Anda sebagai penanggung jawab laporan adalah:',
    options: [
      { label: 'A', text: 'Menolak permintaan tersebut karena tidak sesuai jadwal awal yang telah disepakati.', weight: 1 },
      { label: 'B', text: 'Menyelesaikan cepat dengan memangkas proses verifikasi kebenaran data agar mengejar waktu.', weight: 2 },
      { label: 'C', text: 'Memetakan ulang prioritas komponen kritis bersama tim, menata pembagian kerja lebih fokus, menjaga akurasi verifikasi data inti, serta melaporkan progres berkala secara transparan kepada pimpinan.', weight: 5 },
      { label: 'D', text: 'Mengerjakan seluruh laporan sendirian sampai larut malam tanpa membagi peran dengan anggota tim.', weight: 3 },
      { label: 'E', text: 'Menyanggupi tenggat baru tanpa menyusun rencana pembagian prioritas sehingga berisiko keteteran.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Tenggat dipercepat: jangan tolak (1), jangan korbankan validitas data (2) -> reprioritasi tim terukur + komunikasi progres jelas (5)!',
    explanation:
      'Manajemen prioritas dan kolaborasi terencana memungkinkan target mendesak tercapai tepat waktu tanpa mengorbankan integritas data.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-38',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Profesionalisme (Kedaruratan Keluarga di Hari Tenggat Kerja)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Tanggung Jawab & Komunikasi Transparan',
    mnemonic: 'TUGAS DULU, KOMUNIKASI JELAS (Jujur ke Atasan + Serah Terima Progres Jelas + Tuntaskan Komitmen)',
    type: 'tkp_weighted',
    prompt:
      'Pada pagi hari tenggat pengumpulan laporan triwulanan yang Anda susun, anak Anda mendadak mengalami demam tinggi sehingga harus segera dibawa ke klinik. Tindakan profesional yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Langsung pergi ke klinik tanpa memberi kabar kepada atasan maupun rekan kerja sampai sore.', weight: 1 },
      { label: 'B', text: 'Segera menghubungi atasan secara jujur untuk mengajukan izin darurat, mengirimkan draf progres beserta catatan rinci bagian tersisa agar koordinasi tim tidak terhambat, lalu menuntaskan finalisasi sesuai kesepakatan.', weight: 5 },
      { label: 'C', text: 'Membiarkan kondisi darurat anak tanpa penanganan dan memaksakan tetap di kantor seharian.', weight: 2 },
      { label: 'D', text: 'Mengajukan izin ke atasan tanpa menyerahkan file progres yang sedang Anda pegang.', weight: 3 },
      { label: 'E', text: 'Menitipkan seluruh penyelesaian laporan kepada rekan lewat pesan singkat tanpa memberi tahu atasan.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Kedaruratan pribadi saat tenggat: izin resmi jujur ke atasan + serahkan progres rapi agar tugas kantor tetap aman + tuntaskan komitmen!',
    explanation:
      'Komunikasi jujur dan kesiapan handoff dokumen menjaga keseimbangan tanggung jawab kemanusiaan keluarga serta akuntabilitas pekerjaan.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },

  // --- ANTI-RADIKALISME (7 Soal: s2-tkp-39 .. s2-tkp-45) ---
  {
    id: 's2-tkp-39',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Konten Intoleran Rekan di Media Sosial)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Deteksi & Pencegahan Radikalisme ASN',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Tolak Intoleransi + Dialog Persuasif + Kanal Pembinaan Resmi)',
    type: 'tkp_weighted',
    prompt:
      'Anda mendapati akun media sosial publik milik rekan satu unit beberapa kali menuliskan komentar yang merendahkan pemeluk agama lain serta menyudutkan dasar negara Pancasila. Tindakan terbaik Anda sebagai sesama ASN adalah:',
    options: [
      { label: 'A', text: 'Membiarkannya saja karena akun media sosial dianggap sepenuhnya ranah pribadi di luar kantor.', weight: 1 },
      { label: 'B', text: 'Langsung berdebat kasar dan mempermalukannya di kolom komentar publik.', weight: 2 },
      { label: 'C', text: 'Menyebarkan tangkapan layar komentarnya ke seluruh grup pegawai untuk bahan perbincangan.', weight: 3 },
      { label: 'D', text: 'Mengajaknya berdialog secara pribadi dengan bahasa sejuk untuk mengingatkan kode etik serta sumpah kesetiaan ASN pada Pancasila, dan meneruskan melalui mekanisme pembinaan resmi pimpinan bila perilaku terus berulang.', weight: 5 },
      { label: 'E', text: 'Berhenti berteman di media sosial dengannya agar tidak melihat unggahan serupa lagi.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'TEGAS-FAKTA-SEJUK: tegur pribadi persuasif ingatkan sumpah ASN -> jika tetap berlanjut, tempuh mekanisme pembinaan resmi (bukan gosip atau diam!).',
    explanation:
      'Pendekatan dialogis yang sejuk disertai kesiapan eskalasi pembinaan menjaga kesetiaan ASN terhadap Pancasila dan NKRI secara terukur.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-40',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Penolakan Pemasangan Bendera Merah Putih)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Wawasan Kebangsaan & Moderasi',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Tegas Bela Simbol Negara + Edukasi Sejuk + Sinergi Pengurus Wilayah)',
    type: 'tkp_weighted',
    prompt:
      'Saat kerja bakti persiapan peringatan HUT Kemerdekaan RI di lingkungan tempat tinggal Anda, seorang warga menghasut tetangga lain agar menolak mengibarkan bendera Merah Putih karena dianggap bertentangan dengan paham kelompoknya. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menanggapi dengan tenang dan tegas bahwa menghormati bendera negara adalah wujud syukur serta persatuan bangsa yang selaras dengan nilai luhur agama, lalu berkoordinasi dengan pengurus RT dan tokoh masyarakat untuk dialog pembinaan.', weight: 5 },
      { label: 'B', text: 'Mengusir warga tersebut secara paksa dari lingkungan perumahan saat itu juga.', weight: 2 },
      { label: 'C', text: 'Ikut tidak memasang bendera agar terhindar dari perselisihan dengan tetangga.', weight: 1 },
      { label: 'D', text: 'Diam saja dan hanya memasang bendera di rumah sendiri tanpa melaporkan hasutan tersebut kepada pengurus RT.', weight: 3 },
      { label: 'E', text: 'Berdebat panjang di tengah jalan tanpa melibatkan pengurus lingkungan setempat.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Hadapi penolakan simbol negara dengan ketegasan ideologis, penjelasan kebangsaan yang sejuk, dan koordinasi pengurus RT/tokoh masyarakat.',
    explanation:
      'Ketegasan sikap disertai pendekatan dialogis melibatkan tokoh lingkungan mencegah penyebaran paham anti-NKRI tanpa memicu tindakan main hakim sendiri.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-41',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Menolak Penyebaran Materi Anti-Pancasila)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Ketegasan Ideologi Pancasila',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Tolak Tegas Ideologi Pengganti Pancasila + Santun + Tidak Sebarkan)',
    type: 'tkp_weighted',
    prompt:
      'Seorang teman lama berkunjung ke rumah Anda dan menitipkan sejumlah brosur serta buku yang berisi ajakan mengganti dasar negara Pancasila dan sistem NKRI dengan ideologi tertentu untuk dibagikan kepada rekan kantor Anda. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Menerima dan ikut membagikannya kepada rekan kantor sebagai bahan bacaan tambahan.', weight: 1 },
      { label: 'B', text: 'Menerima buku tersebut dan menyimpannya di meja kantor agar dibaca sendiri oleh siapa saja yang berminat.', weight: 2 },
      { label: 'C', text: 'Menerimanya dulu karena sungkan kepada teman lama lalu membuangnya diam-diam tanpa menyatakan penolakan.', weight: 3 },
      { label: 'D', text: 'Menolak membagikannya di kantor tetapi bersedia menyimpannya di rumah untuk dibaca sewaktu-waktu.', weight: 4 },
      { label: 'E', text: 'Menolak dengan tegas namun santun, menyampaikan komitmen penuh Anda menjaga Pancasila dan keutuhan NKRI, serta tidak menerima maupun menyebarluaskan materi tersebut.', weight: 5 },
    ],
    correctLabel: 'E',
    fastTrick: 'Dalam soal ideologi anti-Pancasila, jangan bersikap sungkan atau abu-abu! Skor 5 selalu menolak secara tegas, jelas, dan santun.',
    explanation:
      'Kesetiaan ASN pada Pancasila dan UUD 1945 menuntut sikap tegas menolak segala bentuk propaganda yang bertujuan mengganti ideologi negara.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-42',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Edukasi Pemuda Terpapar Narasi Ekstrem Digital)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Kontra-Narasi & Literasi Digital',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Dialogis + Literasi Digital Saring Propaganda + Penguatan Bhinneka)',
    type: 'tkp_weighted',
    prompt:
      'Saat Anda menjadi relawan pengajar literasi digital bagi remaja di sebuah kecamatan, beberapa peserta mengutip potongan video media sosial yang menyebarkan kebencian dan membenarkan kekerasan atas nama pembelaan kelompok. Langkah edukatif Anda adalah:',
    options: [
      { label: 'A', text: 'Mengabaikan kutipan tersebut dan cepat-cepat mengganti topik agar kelas selesai tepat waktu.', weight: 2 },
      { label: 'B', text: 'Memarahi remaja tersebut dan mengeluarkannya dari ruang kelas.', weight: 1 },
      { label: 'C', text: 'Meluruskan secara dialogis tanpa menghakimi, mengajarkan cara mengenali propaganda ekstremisme serta memverifikasi sumber informasi, dan menanamkan nilai toleransi dalam bingkai Bhinneka Tunggal Ika.', weight: 5 },
      { label: 'D', text: 'Menyuruh peserta menghapus aplikasi media sosial mereka tanpa memberikan pemahaman kritis.', weight: 3 },
      { label: 'E', text: 'Menyampaikan secara singkat bahwa kekerasan melanggar hukum tanpa membuka ruang diskusi klarifikasi.', weight: 4 },
    ],
    correctLabel: 'C',
    fastTrick: 'Menghadapi generasi muda terpapar radikalisme digital: jangan usir/marahi, tetapi luruskan dialogis + bekali literasi saring propaganda + perkuat nilai toleransi!',
    explanation:
      'Pendekatan dialogis dan penguatan berpikir kritis membangun daya tangkal alami remaja terhadap konten propaganda ekstremisme daring.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-43',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Sikap Eksklusif Menolak Upacara & Kerja Sama)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Deteksi & Pencegahan Radikalisme ASN',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Rangkul Persuasif + Ingatkan Kewajiban ASN + Koordinasi Pembinaan)',
    type: 'tkp_weighted',
    prompt:
      'Seorang pegawai baru di unit Anda secara konsisten menolak mengikuti upacara bendera hari besar nasional dan enggan berkoordinasi pekerjaan secara langsung dengan rekan yang berbeda keyakinan. Sebagai senior satu tim, tindakan Anda adalah:',
    options: [
      { label: 'A', text: 'Ikut menjauhinya dan meminta rekan lain tidak lagi mengajaknya bekerja sama.', weight: 1 },
      { label: 'B', text: 'Membangun komunikasi personal yang hangat untuk memahami kendalanya, mengingatkan kewajiban kedinasan serta nilai kebersamaan ASN tanpa diskriminasi, dan berkoordinasi dengan atasan atau pembina kepegawaian jika penolakan kewajiban terus berlangsung.', weight: 5 },
      { label: 'C', text: 'Membiarkannya bekerja terpisah sendiri selama tugas administratifnya tetap dikumpulkan.', weight: 2 },
      { label: 'D', text: 'Langsung melabelinya sebagai anggota kelompok terlarang di hadapan rekan kerja lain.', weight: 3 },
      { label: 'E', text: 'Hanya menugaskannya bersama rekan yang sekeyakinan agar suasana kerja tidak canggung.', weight: 4 },
    ],
    correctLabel: 'B',
    fastTrick: 'Jangan biarkan eksklusivisme membelah kantor (opsi E keliru karena memfasilitasi segregasi!). Skor 5 = dialog hangat + tegakkan kewajiban ASN + koordinasi pembinaan resmi.',
    explanation:
      'Kombinasi rangkulan persuasif dan penegakan disiplin kedinasan mencegah sikap eksklusif berkembang menjadi intoleransi struktural di lingkungan kerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-44',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Meredam Provokasi Boikot Layanan Berbasis SARA)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola TKP Kontra-Narasi & Moderasi Publik',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Klarifikasi Fakta Kinerja + Tolak Sentimen SARA + Gandeng Tokoh)',
    type: 'tkp_weighted',
    prompt:
      'Di grup percakapan warga kecamatan beredar ajakan memboikot layanan puskesmas setempat hanya karena kepala puskesmas yang baru dilantik berasal dari latar belakang agama berbeda dari mayoritas warga. Sikap Anda adalah:',
    options: [
      { label: 'A', text: 'Keluar dari grup percakapan tersebut agar tidak ikut terlibat perdebatan.', weight: 3 },
      { label: 'B', text: 'Ikut meneruskan pesan ajakan tersebut supaya warga mengetahui adanya isu baru.', weight: 1 },
      { label: 'C', text: 'Membiarkan saja karena Anda bukan pegawai puskesmas tersebut.', weight: 2 },
      { label: 'D', text: 'Menyampaikan klarifikasi menyejukkan berbasis fakta bahwa pelayanan kesehatan publik bersifat netral bagi seluruh warga, mengajak menilai aparatur dari mutu kinerjanya bukan latar belakang SARA, serta berkoordinasi dengan tokoh setempat meredam provokasi.', weight: 5 },
      { label: 'E', text: 'Menuliskan komentar singkat menolak boikot tanpa memberikan penjelasan fakta maupun koordinasi lanjutan.', weight: 4 },
    ],
    correctLabel: 'D',
    fastTrick: 'TEGAS-FAKTA-SEJUK: lawan provokasi SARA secara aktif dengan fakta layanan netral + bahasa sejuk + gandeng tokoh masyarakat.',
    explanation:
      'Kontra-narasi berbasis kinerja pelayanan publik dan pelibatan tokoh lokal efektif meredam polarisasi SARA sebelum merugikan akses kesehatan masyarakat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
  {
    id: 's2-tkp-45',
    examSet: 2,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Pembekalan Pencegahan Dini bagi CPNS Baru)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola TKP Penguatan Wawasan Kebangsaan Instansi',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Preventif + Studi Kasus Nyata + Etika Digital + Saluran Resmi)',
    type: 'tkp_weighted',
    prompt:
      'Anda ditunjuk menyusun rangkaian materi orientasi bagi CPNS baru di unit kerja agar mereka memiliki ketahanan ideologi yang kuat terhadap paparan paham radikal di era digital. Rancangan materi paling efektif yang Anda usulkan adalah:',
    options: [
      { label: 'A', text: 'Merancang sesi interaktif penguatan wawasan kebangsaan Pancasila, etika bermedia sosial ASN, simulasi studi kasus deteksi propaganda radikal, serta pengenalan saluran konsultasi dan pelaporan resmi instansi.', weight: 5 },
      { label: 'B', text: 'Cukup membagikan tautan undang-undang ASN tanpa sesi diskusi atau studi kasus.', weight: 3 },
      { label: 'C', text: 'Menganggap materi pencegahan radikalisme tidak diperlukan karena seluruh CPNS sudah lulus tes SKD.', weight: 1 },
      { label: 'D', text: 'Mewajibkan peserta menghafal daftar sanksi disiplin saja tanpa membangun pemahaman nilai kebangsaan.', weight: 2 },
      { label: 'E', text: 'Mengadakan ceramah satu arah singkat mengenai sejarah kemerdekaan tanpa membahas tantangan media digital.', weight: 4 },
    ],
    correctLabel: 'A',
    fastTrick: 'Pencegahan radikalisme paling kuat bersifat interaktif, aplikatif (studi kasus era digital), menanamkan nilai Pancasila, dan memberi tahu kanal resmi.',
    explanation:
      'Pembekalan komprehensif berbasis studi kasus nyata membekali pegawai baru dengan ketangguhan ideologi dan keterampilan merespons paparan radikal secara tepat.',
    sourceFormat: 'STARTER',
    sourceName: 'Simulasi Real SKD Sesi 2',
  },
];
