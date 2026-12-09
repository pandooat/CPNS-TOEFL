import type { UniversalQuestion } from '../types/question';
import { SKD_EXPANSION_QUESTIONS } from './skdExpansion';
import { SKB_EXPANSION_QUESTIONS } from './skbExpansion';
import { SKD_SESSION_2_QUESTIONS } from './skdSession2';
import { SKD_SESSION_3_QUESTIONS } from './skdSession3';
import { SKD_SESSION_4_QUESTIONS } from './skdSession4';
import { SKD_SESSION_5_QUESTIONS } from './skdSession5';
import { SKB_SESSION_2_QUESTIONS } from './skbSession2';
import { SKB_SESSION_3_QUESTIONS } from './skbSession3';
import { SKB_SESSION_4_QUESTIONS } from './skbSession4';
import { TIU_2026_EXPANSION_QUESTIONS } from './tiu2026Expansion';
import { PRACTICE_VISUAL_QUESTIONS } from './practiceVisualPack';
import { STARTER_QUESTION_LEVELS, inferCognitiveLevel } from './questionLevels';
import { optLegacyOddF, optLegacyTiu5 } from './figuralSvgBuilders';

const FIGURAL_ROTATION_SVG = `<svg viewBox="0 0 360 96" width="360" height="96" role="img" aria-label="Serial rotasi gambar figural 3 langkah dan kotak tanda tanya" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="10" width="72" height="72" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="42" y1="10" x2="42" y2="82" stroke="#D8D2C5" stroke-width="1"/>
  <line x1="6" y1="46" x2="78" y2="46" stroke="#D8D2C5" stroke-width="1"/>
  <circle cx="24" cy="28" r="8" fill="#A62626"/>
  <polygon points="60,54 68,70 52,70" fill="#171A1F"/>

  <rect x="96" y="10" width="72" height="72" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="132" y1="10" x2="132" y2="82" stroke="#D8D2C5" stroke-width="1"/>
  <line x1="96" y1="46" x2="168" y2="46" stroke="#D8D2C5" stroke-width="1"/>
  <circle cx="150" cy="28" r="8" fill="#A62626"/>
  <polygon points="114,54 122,70 106,70" fill="#171A1F"/>

  <rect x="186" y="10" width="72" height="72" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
  <line x1="222" y1="10" x2="222" y2="82" stroke="#D8D2C5" stroke-width="1"/>
  <line x1="186" y1="46" x2="258" y2="46" stroke="#D8D2C5" stroke-width="1"/>
  <circle cx="240" cy="64" r="8" fill="#A62626"/>
  <polygon points="204,20 212,36 196,36" fill="#171A1F"/>

  <rect x="276" y="10" width="72" height="72" rx="4" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="312" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="600" fill="#A62626">?</text>
</svg>`;

const FIGURAL_ODD_ONE_SVG = `<svg viewBox="0 0 430 106" width="430" height="106" role="img" aria-label="Lima gambar A sampai E berbentuk bendera F asimetris untuk mencari satu gambar pencerminan berbeda" xmlns="http://www.w3.org/2000/svg">
  <!-- A: 0 deg rotation (huruf F menghadap kanan, titik merah di ujung lengan atas) -->
  <g transform="translate(8,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <path d="M22,60 V18 H52 M22,38 H38" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square"/>
    <circle cx="54" cy="18" r="5.5" fill="#A62626"/>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">A</text>
  </g>
  <!-- B: 90 deg CW -->
  <g transform="translate(92,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(90 37 37)">
      <path d="M22,60 V18 H52 M22,38 H38" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square"/>
      <circle cx="54" cy="18" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">B</text>
  </g>
  <!-- C: 180 deg CW -->
  <g transform="translate(176,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(180 37 37)">
      <path d="M22,60 V18 H52 M22,38 H38" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square"/>
      <circle cx="54" cy="18" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">C</text>
  </g>
  <!-- D: MIRROR FLIP (Odd one out! Bendera F terbalik ke kiri) -->
  <g transform="translate(260,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="translate(74,0) scale(-1,1)">
      <path d="M22,60 V18 H52 M22,38 H38" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square"/>
      <circle cx="54" cy="18" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">D</text>
  </g>
  <!-- E: 270 deg CW -->
  <g transform="translate(344,8)">
    <rect width="74" height="74" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <g transform="rotate(270 37 37)">
      <path d="M22,60 V18 H52 M22,38 H38" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square"/>
      <circle cx="54" cy="18" r="5.5" fill="#A62626"/>
    </g>
    <text x="37" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171A1F">E</text>
  </g>
</svg>`;

const BASE_STARTER_QUESTIONS: UniversalQuestion[] = [
  // ======================== TWK (10 SOAL FR 2021-2024) ========================
  {
    id: 'twk-1',
    category: 'TWK',
    subtopic: 'Integritas',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Tolak Gratifikasi & Konflik Kepentingan',
    mnemonic: 'JOKER = Jujur, Obyektif, Konsisten, Etis, Regulasi',
    type: 'mcq',
    prompt:
      'Seorang pejabat pembuat komitmen menolak tawaran perjalanan dinas pribadi dari penyedia barang yang sedang mengikuti tender di instansinya dan segera melaporkan percobaan gratifikasi tersebut ke Unit Pengendalian Gratifikasi (UPG). Sikap pejabat tersebut paling tepat mencerminkan nilai:',
    options: [
      { label: 'A', text: 'Nasionalisme' },
      { label: 'B', text: 'Bela Negara' },
      { label: 'C', text: 'Integritas' },
      { label: 'D', text: 'Bhinneka Tunggal Ika' },
      { label: 'E', text: 'Ketahanan Nasional' },
    ],
    correctLabel: 'C',
    fastTrick: 'Kata kunci tolak gratifikasi, suap, nepotisme, atau conflict of interest selalu masuk Integritas.',
    explanation:
      'Integritas adalah keselarasan antara nilai moral, aturan hukum, dan tindakan nyata, termasuk menolak gratifikasi dan melaporkannya melalui saluran resmi.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-2',
    category: 'TWK',
    subtopic: 'Pilar Negara (Sila 2 vs Sila 5)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Jebakan Sila 2 vs Sila 5',
    mnemonic: '2-HAM (Individu/Empati) vs 5-RATA (Fasilitas/Keadilan Sosial)',
    type: 'mcq',
    prompt:
      'Pemerintah membangun jaringan distribusi pangan bersubsidi dan akses jalan logistik secara merata ke wilayah 3T agar masyarakat di daerah terpencil menikmati harga bahan pokok yang setara dengan kota besar. Kebijakan ini paling mencerminkan pengamalan Pancasila:',
    options: [
      { label: 'A', text: 'Sila pertama, karena menjamin kebebasan beribadah masyarakat daerah' },
      { label: 'B', text: 'Sila kedua, karena menghargai martabat manusia secara individual' },
      { label: 'C', text: 'Sila ketiga, karena memperkuat identitas budaya lokal' },
      { label: 'D', text: 'Sila keempat, karena dihasilkan melalui musyawarah mufakat' },
      { label: 'E', text: 'Sila kelima, karena mewujudkan pemerataan kesejahteraan dan keadilan sosial' },
    ],
    correctLabel: 'E',
    fastTrick: 'Jika soal membahas pemerataan akses, subsidi, kesenjangan wilayah, atau hak-kewajiban publik = Sila 5. Jika martabat individu/HAM/empati personal = Sila 2.',
    explanation:
      'Pemerataan akses fasilitas publik, distribusi sumber daya, dan pengurangan kesenjangan wilayah adalah inti butir Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-3',
    category: 'TWK',
    subtopic: 'Bela Negara',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Bela Negara Non-Fisik Sesuai Profesi',
    mnemonic: 'BELA-PRO = Bela Negara lewat Profesi (Pasal 27 ayat 3)',
    type: 'mcq',
    prompt:
      'Seorang analis data di lembaga pemerintah mengembangkan sistem deteksi dini hoaks dan disinformasi yang berpotensi memecah belah persatuan warga menjelang agenda nasional. Kontribusi sesuai profesi tersebut merupakan wujud nyata dari:',
    options: [
      { label: 'A', text: 'Bela Negara non-fisik sesuai profesi dan keahlian' },
      { label: 'B', text: 'Wajib militer bagi aparatur sipil negara' },
      { label: 'C', text: 'Sentralisasi kekuasaan informasi pemerintah' },
      { label: 'D', text: 'Otonomi khusus bidang komunikasi daerah' },
      { label: 'E', text: 'Diplomasi bilateral lintas negara' },
    ],
    correctLabel: 'A',
    fastTrick: 'Setiap aksi nyata mencegah ancaman non-militer (hoaks, korupsi, serangan siber) menggunakan keahlian profesi = Bela Negara non-fisik.',
    explanation:
      'Sesuai UU 23/2019 dan Pasal 27 ayat (3) UUD 1945, Bela Negara mencakup pengabdian sesuai profesi untuk menjaga kedaulatan dan keutuhan NKRI.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-4',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Kalimat Efektif)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Eliminasi Kalimat Efektif',
    mnemonic: 'S-P-HEMAT = Wajib S+P, Anti Preposisi Awal, Anti Kata Ganda',
    type: 'mcq',
    prompt: 'Manakah di antara kalimat berikut yang merupakan kalimat efektif sesuai kaidah Bahasa Indonesia baku?',
    options: [
      { label: 'A', text: 'Bagi para seluruh peserta ujian diharapkan segera memasuki ruangan.' },
      { label: 'B', text: 'Rapat evaluasi kinerja tersebut membahas mengenai realisasi anggaran triwulan pertama.' },
      { label: 'C', text: 'Tim auditor memeriksa dokumen kontrak pengadaan secara cermat dan objektif.' },
      { label: 'D', text: 'Agar supaya proses verifikasi berjalan lancar, semua berkas harus lengkap.' },
      { label: 'E', text: 'Dalam laporan audit itu menjelaskan sangat banyak sekali temuan administrasi.' },
    ],
    correctLabel: 'C',
    fastTrick: 'Scan 5 detik: coret opsi berawalan "Bagi.../Dalam..." yang menghilangkan Subjek, dan coret pleonasme ("para seluruh", "membahas mengenai", "agar supaya", "sangat banyak sekali").',
    explanation:
      'Opsi C memiliki struktur S-P-O-K lengkap, logis, dan hemat tanpa pemborosan kata.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-5',
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal Favorit 27-34)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Pemetaan Pasal UUD 27-34',
    mnemonic: '27-34 = Wa-HAM-A-Be-Pen-Bu-Ek-Sos (Warga, HAM, Agama, Bela/Hankam, Pendidikan, Budaya, Ekonomi, Sosial)',
    type: 'mcq',
    prompt:
      'Negara menguasai cabang-cabang produksi yang penting bagi negara serta bumi, air, dan kekayaan alam yang terkandung di dalamnya untuk dipergunakan bagi sebesar-besar kemakmuran rakyat. Ketentuan konstitusional tersebut diatur secara tegas dalam UUD 1945:',
    options: [
      { label: 'A', text: 'Pasal 27 ayat (2)' },
      { label: 'B', text: 'Pasal 29 ayat (2)' },
      { label: 'C', text: 'Pasal 31 ayat (1)' },
      { label: 'D', text: 'Pasal 33 ayat (2) dan (3)' },
      { label: 'E', text: 'Pasal 34 ayat (1)' },
    ],
    correctLabel: 'D',
    fastTrick: 'Pakai jembatan keledai 27-34: 27 Warga, 28 HAM, 29 Agama, 30 Hankam, 31 Pendidikan, 32 Budaya, 33 Ekonomi/SDA, 34 Fakir Miskin/Sosial. Jadi SDA pasti Pasal 33!',
    explanation:
      'Pasal 33 ayat (2) mengatur cabang produksi penting dan ayat (3) mengatur bumi, air, dan kekayaan alam dikuasai negara untuk kemakmuran rakyat.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-6',
    category: 'TWK',
    subtopic: 'Sejarah BPUPKI & Panitia Sembilan',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Kronologi BPUPKI I - Panitia 9 - BPUPKI II',
    mnemonic: 'B1-DA, P9-PI, B2-UD (BPUPKI 1 = Dasar Negara, Panitia 9 = Piagam Jakarta 22 Juni, BPUPKI 2 = Rancangan UUD)',
    type: 'mcq',
    prompt:
      'Dalam rangkaian persiapan kemerdekaan Indonesia tahun 1945, perbedaan agenda utama antara Sidang I BPUPKI (29 Mei - 1 Juni 1945) dan Sidang II BPUPKI (10 - 17 Juli 1945) adalah:',
    options: [
      { label: 'A', text: 'Sidang I menetapkan Presiden, sedangkan Sidang II membentuk 8 provinsi' },
      { label: 'B', text: 'Sidang I merumuskan Dasar Negara, sedangkan Sidang II membahas Rancangan UUD, bentuk negara, dan wilayah negara' },
      { label: 'C', text: 'Sidang I membentuk BKR, sedangkan Sidang II mengesahkan UUD 1945' },
      { label: 'D', text: 'Sidang I mengesahkan Piagam Jakarta, sedangkan Sidang II membubarkan PPKI' },
      { label: 'E', text: 'Sidang I membahas ekonomi nasional, sedangkan Sidang II membentuk KNIP' },
    ],
    correctLabel: 'B',
    fastTrick: 'Ingat B1-DA, B2-UD! Opsi yang menyebut "mengesahkan UUD" atau "memilih Presiden" adalah jebakan milik PPKI (18 Agustus), bukan BPUPKI.',
    explanation:
      'BPUPKI bertugas menyelidiki dan merancang (Sidang I: Dasar Negara; Sidang II: Rancangan UUD). Pengesahan resmi dilakukan oleh PPKI setelah proklamasi.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-7',
    category: 'TWK',
    subtopic: 'Sejarah Sidang PPKI',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Hasil Sidang PPKI 18, 19, 22 Agustus 1945',
    mnemonic: '18 = U-P-K (UUD, Presiden-Wapres, KNIP) | 19 = 8-12 (8 Provinsi, 12 Kementerian) | 22 = K-P-B (KNI, PNI, BKR)',
    type: 'mcq',
    prompt:
      'Manakah pasangan keputusan yang dihasilkan secara tepat pada Sidang II PPKI tanggal 19 Agustus 1945?',
    options: [
      { label: 'A', text: 'Mengesahkan UUD 1945 dan memilih Soekarno-Hatta sebagai Presiden dan Wakil Presiden' },
      { label: 'B', text: 'Membagi wilayah Indonesia menjadi 8 provinsi dan membentuk 12 kementerian departemen' },
      { label: 'C', text: 'Membentuk Badan Keamanan Rakyat (BKR) dan Partai Nasional Indonesia (PNI)' },
      { label: 'D', text: 'Merumuskan Piagam Jakarta melalui Panitia Sembilan' },
      { label: 'E', text: 'Membentuk BPUPKI dengan ketua Dr. Radjiman Wedyodiningrat' },
    ],
    correctLabel: 'B',
    fastTrick: 'Cukup ingat angka 19 = 8-12 (8 provinsi, 12 kementerian). Opsi A adalah 18 Agustus (U-P-K), opsi C adalah 22 Agustus (K-P-B).',
    explanation:
      'Sidang PPKI 19 Agustus 1945 menata struktur pemerintahan daerah (8 provinsi) dan kabinet awal (12 kementerian departemen plus menteri negara).',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-8',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (EYD V: di vs di-)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Ejaan EYD V Kata Depan & Huruf Kapital',
    mnemonic: 'TEMPAT PISAH, KERJA RAPAT (di kantor = pisah; diaudit = rapat)',
    type: 'mcq',
    prompt: 'Manakah penulisan kata depan, imbuhan, dan huruf kapital yang paling tepat sesuai EYD V?',
    options: [
      { label: 'A', text: 'Laporan keuangan itu sudah di periksa oleh auditor diKantor Pusat.' },
      { label: 'B', text: 'Presiden meresmikan bendungan baru di Provinsi Jawa Tengah pada hari Senin.' },
      { label: 'C', text: 'Seluruh dokumen harus diunggah di sistem sebelum Bulan Desember berakhir.' },
      { label: 'D', text: 'Masyarakat membeli gula jawa di Pasar tradisional dekat sungai brantas.' },
      { label: 'E', text: 'Proposal kegiatan itu di tolak karena belum ditanda tangani oleh Pimpinan.' },
    ],
    correctLabel: 'B',
    fastTrick: 'Cek 2 hal cepat: (1) "di" + kata kerja pasif HARUS digabung ("diperiksa", "ditolak", "ditandatangani"); (2) kata umum "bulan", "pasar" tanpa nama geografi/lembaga resmi huruf kecil. Langsung ketemu B!',
    explanation:
      'Pada opsi B, "di Provinsi Jawa Tengah" (tempat dipisah, nama geografis kapital) dan "hari Senin" ("hari" kecil, "Senin" kapital) seluruhnya sesuai EYD V.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-9',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Ide Pokok Paragraf)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Ide Pokok Deduktif vs Induktif',
    mnemonic: 'DE-ATAS, IN-BAWAH (Cek penanda simpulan "oleh karena itu / jadi" di kalimat terakhir)',
    type: 'mcq',
    prompt:
      'Bacalah paragraf berikut: "Audit berbasis kertas memakan waktu berminggu-minggu dan hanya mampu memeriksa sampel transaksi yang terbatas. Selain itu, kesalahan pencatatan manual sering lolos dari pengujian konvensional. Di sisi lain, volume belanja pemerintah terus meningkat setiap tahun. Oleh karena itu, penerapan teknik audit berbantuan komputer (CAATs) menjadi kebutuhan mendesak bagi auditor pemerintah." Gagasan utama paragraf tersebut adalah:',
    options: [
      { label: 'A', text: 'Audit berbasis kertas memakan waktu lama' },
      { label: 'B', text: 'Volume belanja pemerintah terus meningkat tiap tahun' },
      { label: 'C', text: 'Kesalahan pencatatan manual sulit dideteksi' },
      { label: 'D', text: 'Penerapan CAATs menjadi kebutuhan mendesak bagi auditor pemerintah' },
      { label: 'E', text: 'Pengujian sampel konvensional harus dihapuskan total' },
    ],
    correctLabel: 'D',
    fastTrick: 'Langsung lirik kalimat pertama dan kalimat terakhir! Ada konjungsi simpulan "Oleh karena itu" di akhir -> Paragraf Induktif (IN-BAWAH), maka ide pokok ada di kalimat terakhir.',
    explanation:
      'Kalimat 1 sampai 3 adalah uraian masalah (penjelas), sedangkan kalimat terakhir dengan penanda "Oleh karena itu" merangkum gagasan utamanya.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-10',
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 1 Ayat 3: Negara Hukum)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Implementasi Pasal 1 UUD 1945',
    mnemonic: 'PASAL 1 = KE-RA-HU (Ayat 1 Kesatuan Republik, Ayat 2 Kedaulatan Rakyat, Ayat 3 Negara Hukum)',
    type: 'mcq',
    prompt:
      'Seorang pejabat tinggi negara yang diduga melakukan tindak pidana korupsi tetap diproses di pengadilan terbuka dengan kedudukan yang sama di hadapan hukum tanpa perlakuan istimewa. Prinsip penyelenggaraan negara tersebut paling langsung merupakan perwujudan dari:',
    options: [
      { label: 'A', text: 'Pasal 1 ayat (1) UUD 1945 tentang bentuk negara kesatuan' },
      { label: 'B', text: 'Pasal 1 ayat (3) UUD 1945 bahwa Negara Indonesia adalah negara hukum' },
      { label: 'C', text: 'Pasal 2 ayat (1) UUD 1945 tentang susunan keanggotaan MPR' },
      { label: 'D', text: 'Pasal 30 ayat (1) UUD 1945 tentang pertahanan keamanan' },
      { label: 'E', text: 'Pasal 32 ayat (1) UUD 1945 tentang kebudayaan nasional' },
    ],
    correctLabel: 'B',
    fastTrick: 'Hafal 3 suku kata Pasal 1: KE-RA-HU (1=Kesatuan, 2=Rakyat, 3=Hukum). Penegakan hukum tanpa pandang bulu = Pasal 1 ayat (3) + Pasal 27 ayat (1).',
    explanation:
      'Pasal 1 ayat (3) menegaskan Indonesia sebagai negara hukum (rechtsstaat), di mana seluruh warga dan pejabat tunduk pada supremasi hukum.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-11',
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 29: Agama)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Pemetaan Pasal UUD 27-34',
    mnemonic: '27-34 = Wa-HAM-A-Be-Pen-Bu-Ek-Sos (Warga, HAM, Agama, Bela/Hankam, Pendidikan, Budaya, Ekonomi, Sosial)',
    type: 'mcq',
    prompt:
      'Pemerintah daerah memfasilitasi perizinan rumah ibadah secara adil dan melindungi warga yang menjalankan ibadah sesuai keyakinannya tanpa intimidasi. Jaminan konstitusional atas kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing diatur dalam:',
    options: [
      { label: 'A', text: 'Pasal 27 ayat (1) UUD 1945' },
      { label: 'B', text: 'Pasal 29 ayat (2) UUD 1945' },
      { label: 'C', text: 'Pasal 30 ayat (1) UUD 1945' },
      { label: 'D', text: 'Pasal 32 ayat (1) UUD 1945' },
      { label: 'E', text: 'Pasal 34 ayat (2) UUD 1945' },
    ],
    correctLabel: 'B',
    fastTrick: 'Hitung urutan 27-34 (Wa-HAM-A): 27 Warga, 28 HAM, 29 Agama -> langsung Pasal 29 ayat (2)!',
    explanation:
      'Pasal 29 ayat (2) UUD 1945 menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agama dan kepercayaannya itu.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-12',
    category: 'TWK',
    subtopic: 'UUD 1945 (Pasal 34: Jaminan Sosial)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Pemetaan Pasal UUD 27-34',
    mnemonic: '27-34 = Wa-HAM-A-Be-Pen-Bu-Ek-Sos (Warga, HAM, Agama, Bela/Hankam, Pendidikan, Budaya, Ekonomi, Sosial)',
    type: 'mcq',
    prompt:
      'Negara mengembangkan sistem jaminan sosial bagi seluruh rakyat, memberdayakan masyarakat lemah dan tidak mampu, serta memelihara fakir miskin dan anak terlantar. Amanat konstitusi tersebut tercantum dalam:',
    options: [
      { label: 'A', text: 'Pasal 28H UUD 1945' },
      { label: 'B', text: 'Pasal 31 ayat (2) UUD 1945' },
      { label: 'C', text: 'Pasal 32 ayat (2) UUD 1945' },
      { label: 'D', text: 'Pasal 33 ayat (1) UUD 1945' },
      { label: 'E', text: 'Pasal 34 ayat (1) dan (2) UUD 1945' },
    ],
    correctLabel: 'E',
    fastTrick: 'Ujung deret 27-34 = Sos (34 = Sosial: fakir miskin, anak terlantar, jaminan sosial/BPJS, fasilitas kesehatan).',
    explanation:
      'Pasal 34 ayat (1) mengatur pemeliharaan fakir miskin dan anak terlantar, sedangkan ayat (2) mengamanatkan sistem jaminan sosial nasional.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-13',
    category: 'TWK',
    subtopic: 'Sejarah Sidang I PPKI (18 Agustus)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Hasil Sidang PPKI 18, 19, 22 Agustus 1945',
    mnemonic: '18 = U-P-K (UUD, Presiden-Wapres, KNIP) | 19 = 8-12 (8 Provinsi, 12 Kementerian) | 22 = K-P-B (KNI, PNI, BKR)',
    type: 'mcq',
    prompt:
      'Sehari setelah Proklamasi Kemerdekaan, PPKI menggelar Sidang I pada tanggal 18 Agustus 1945. Manakah rangkaian keputusan resmi yang ditetapkan pada sidang tersebut?',
    options: [
      { label: 'A', text: 'Mengesahkan UUD 1945, memilih Soekarno-Hatta sebagai Presiden dan Wakil Presiden, serta membentuk KNIP' },
      { label: 'B', text: 'Membagi wilayah Indonesia menjadi 8 provinsi dan membentuk 12 kementerian' },
      { label: 'C', text: 'Membentuk BKR, PNI, dan Komite Nasional Indonesia' },
      { label: 'D', text: 'Menyusun Piagam Jakarta dan melantik anggota BPUPKI' },
      { label: 'E', text: 'Menetapkan Dekrit Presiden kembali ke UUD 1945' },
    ],
    correctLabel: 'A',
    fastTrick: 'Hafal 18 = U-P-K (UUD 1945, Presiden-Wapres, KNIP). Opsi B adalah 19 Agt (8-12), opsi C adalah 22 Agt (K-P-B).',
    explanation:
      'Sidang I PPKI 18 Agustus 1945 menghasilkan 3 keputusan fundamental negara baru: mengesahkan UUD 1945, memilih Presiden & Wapres, dan membentuk KNIP sebagai badan pembantu sementara.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-14',
    category: 'TWK',
    subtopic: 'Sejarah Sidang III PPKI (22 Agustus)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Hasil Sidang PPKI 18, 19, 22 Agustus 1945',
    mnemonic: '18 = U-P-K (UUD, Presiden-Wapres, KNIP) | 19 = 8-12 (8 Provinsi, 12 Kementerian) | 22 = K-P-B (KNI, PNI, BKR)',
    type: 'mcq',
    prompt:
      'Untuk menjaga keamanan umum di awal kemerdekaan sekaligus menampung bekas anggota PETA dan Heiho tanpa memancing reaksi militer Sekutu, Sidang III PPKI tanggal 22 Agustus 1945 memutuskan pembentukan:',
    options: [
      { label: 'A', text: 'Dewan Pertimbangan Agung dan Mahkamah Agung' },
      { label: 'B', text: 'Delapan provinsi dan dua belas kementerian' },
      { label: 'C', text: 'Komite Nasional Indonesia (KNI), Partai Nasional Indonesia (PNI), dan Badan Keamanan Rakyat (BKR)' },
      { label: 'D', text: 'Panitia Sembilan perumus dasar negara' },
      { label: 'E', text: 'Tentara Nasional Indonesia secara langsung' },
    ],
    correctLabel: 'C',
    fastTrick: 'Tanggal 22 = K-P-B (KNI, PNI, BKR). Jangan terkecoh opsi E (TNI baru berubah nama bertahap dari BKR -> TKR -> TRI -> TNI).',
    explanation:
      'Sidang III PPKI 22 Agustus 1945 menetapkan 3 badan utama: KNI, PNI, dan BKR sebagai wadah penjaga keamanan rakyat di daerah.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-15',
    category: 'TWK',
    subtopic: 'Pilar Negara (Sila 2: Martabat & Anti-Perundungan)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Jebakan Sila 2 vs Sila 5',
    mnemonic: '2-HAM (Individu/Empati) vs 5-RATA (Fasilitas/Keadilan Sosial)',
    type: 'mcq',
    prompt:
      'Di sebuah unit pelayanan publik, seorang pegawai baru penyandang disabilitas sering dijadikan bahan ejekan rekan kerjanya. Dina segera menegur pelaku dengan tegas, membela hak martabat rekan tersebut, dan melaporkannya ke tim kode etik agar tidak terjadi diskriminasi. Tindakan Dina paling mencerminkan pengamalan:',
    options: [
      { label: 'A', text: 'Sila pertama' },
      { label: 'B', text: 'Sila kedua' },
      { label: 'C', text: 'Sila ketiga' },
      { label: 'D', text: 'Sila keempat' },
      { label: 'E', text: 'Sila kelima' },
    ],
    correctLabel: 'B',
    fastTrick: '2-HAM vs 5-RATA: Fokusnya martabat manusia, anti-perundungan, dan empati terhadap perlakuan tidak manusiawi ke individu = Sila ke-2!',
    explanation:
      'Mengakui persamaan derajat, hak asasi, dan berani membela kebenaran serta menolak perundungan merupakan pengamalan Sila ke-2 (Kemanusiaan yang Adil dan Beradab).',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-16',
    category: 'TWK',
    subtopic: 'Pilar Negara (Sila 5: Anti Gaya Hidup Mewah)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Jebakan Sila 2 vs Sila 5',
    mnemonic: '2-HAM (Individu/Empati) vs 5-RATA (Fasilitas/Keadilan Sosial)',
    type: 'mcq',
    prompt:
      'Sebagai aparatur negara, Rendra selalu menerapkan hidup sederhana, tidak memamerkan kemewahan di media sosial, serta memastikan anggaran rapat kantor tidak digunakan untuk kegiatan seremonial yang boros agar dana dapat dialihkan untuk layanan masyarakat. Sikap Rendra selaras dengan butir:',
    options: [
      { label: 'A', text: 'Sila pertama' },
      { label: 'B', text: 'Sila kedua' },
      { label: 'C', text: 'Sila ketiga' },
      { label: 'D', text: 'Sila keempat' },
      { label: 'E', text: 'Sila kelima' },
    ],
    correctLabel: 'E',
    fastTrick: 'Kata kunci "tidak bergaya hidup mewah", "tidak bersifat pemborosan", dan "kepentingan umum/fasilitas publik" adalah butir khas Sila ke-5!',
    explanation:
      'Butir Sila ke-5 secara eksplisit memuat larangan menggunakan hak milik untuk hal yang bersifat pemborosan dan gaya hidup mewah demi keadilan sosial.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-17',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Keparalelan Kalimat Efektif)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Eliminasi Kalimat Efektif',
    mnemonic: 'S-P-HEMAT = Wajib S+P, Anti Preposisi Awal, Anti Kata Ganda',
    type: 'mcq',
    prompt:
      'Perhatikan kalimat tidak efektif berikut: "Tugas utama auditor intern meliputi perencanaan pengawasan, menguji bukti transaksi, dan penyusunan rekomendasi." Perbaikan paling tepat agar kalimat menjadi paralel dan efektif adalah:',
    options: [
      { label: 'A', text: 'Tugas utama auditor intern meliputi merencanakan pengawasan, menguji bukti transaksi, dan penyusunan rekomendasi.' },
      { label: 'B', text: 'Tugas utama auditor intern meliputi perencanaan pengawasan, pengujian bukti transaksi, dan penyusunan rekomendasi.' },
      { label: 'C', text: 'Dalam tugas utama auditor intern meliputi perencanaan, pengujian, dan menyusun rekomendasi.' },
      { label: 'D', text: 'Tugas utama auditor intern adalah meliputi perencanaan, menguji, dan menyusun rekomendasi.' },
      { label: 'E', text: 'Adapun tugas utama daripada auditor intern meliputi perencanaan, pengujian, dan penyusunan rekomendasi.' },
    ],
    correctLabel: 'B',
    fastTrick: 'Cek imbuhan sejajar: pe-an, pe-an, pe-an (perencanaan, pengujian, penyusunan). Coret opsi C ("Dalam..." hilang subjek), D ("adalah meliputi" ganda), dan E ("daripada" tidak baku).',
    explanation:
      'Syarat keparalelan kalimat efektif menuntut kesamaan kelas kata/imbuhan dalam perincian sejajar: seluruhnya nomina (pe-an) atau seluruhnya verba (me-).',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'twk-18',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Pleonasme Terselubung)',
    frYear: 'FR 2024',
    patternName: 'Pola Eliminasi Kalimat Efektif',
    mnemonic: 'S-P-HEMAT = Wajib S+P, Anti Preposisi Awal, Anti Kata Ganda',
    type: 'mcq',
    prompt: 'Manakah kalimat yang BEBAS dari pemborosan kata (pleonasme) sesuai kaidah kalimat efektif?',
    options: [
      { label: 'A', text: 'Bantuan pangan ini hanya diperuntukkan bagi warga kurang mampu saja.' },
      { label: 'B', text: 'Sejak dari tahun lalu, instansi kami sudah menerapkan sistem pelaporan elektronik.' },
      { label: 'C', text: 'Para pegawai saling bantu-membantu menyelesaikan rekapitulasi data akhir tahun.' },
      { label: 'D', text: 'Tim pengawas segera menindaklanjuti laporan masyarakat yang masuk melalui kanal resmi.' },
      { label: 'E', text: 'Kami melakukan verifikasi ulang demi untuk memastikan akurasi data penerima.' },
    ],
    correctLabel: 'D',
    fastTrick: 'Coret pasangan pleonasme langganan FR: A ("hanya...saja"), B ("sejak dari"), C ("saling bantu-membantu"), E ("demi untuk"). Sisa D dalam 7 detik!',
    explanation:
      'Opsi D lugas dan hemat tanpa pengulangan makna sinonim dalam satu klausa.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },

  // ======================== TIU (12 SOAL FR 2021-2024) ========================
  {
    id: 'tiu-1',
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Kuantifikator',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Silogisme Semua + Sebagian',
    mnemonic: 'SE-MO-SE = Semua + Sebagian PASTI Sebagian',
    type: 'mcq',
    prompt:
      'Semua auditor BPKP wajib mematuhi Standar Audit Intern Pemerintah Indonesia (SAIPI). Sebagian peserta lokakarya analitik data hari ini adalah auditor BPKP. Kesimpulan yang paling sah adalah:',
    options: [
      { label: 'A', text: 'Semua peserta lokakarya analitik data wajib mematuhi SAIPI.' },
      { label: 'B', text: 'Sebagian peserta lokakarya analitik data wajib mematuhi SAIPI.' },
      { label: 'C', text: 'Semua auditor BPKP adalah peserta lokakarya analitik data.' },
      { label: 'D', text: 'Tidak ada peserta lokakarya analitik data yang wajib mematuhi SAIPI.' },
      { label: 'E', text: 'Sebagian auditor BPKP tidak mematuhi SAIPI.' },
    ],
    correctLabel: 'B',
    fastTrick: 'Rumus 5 detik: Premis "Semua" + Premis "Sebagian" PASTI menghasilkan kesimpulan "Sebagian". Langsung coret opsi A dan C.',
    explanation:
      'Irisan antara peserta lokakarya dan auditor BPKP mewarisi sifat wajib mematuhi SAIPI, sehingga hanya berlaku untuk "sebagian peserta lokakarya".',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-2',
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Kuantitatif',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Pecahan Istimewa X vs Y',
    mnemonic: 'PER-8 = 12,5% (1/8=12,5 | 3/8=37,5 | 5/8=62,5 | 7/8=87,5)',
    type: 'mcq',
    prompt: 'Diketahui P = 62,5% dari 72 dan Q = (2/3) dari 66. Hubungan yang tepat antara P dan Q adalah:',
    options: [
      { label: 'A', text: 'P > Q' },
      { label: 'B', text: 'P < Q' },
      { label: 'C', text: 'P = Q' },
      { label: 'D', text: 'P = 2Q' },
      { label: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctLabel: 'A',
    fastTrick: 'Ubah 62,5% jadi 5/8. P = (5/8) x 72 = 5 x 9 = 45. Q = (2/3) x 66 = 2 x 22 = 44. Jadi P > Q dalam 6 detik.',
    explanation:
      'Mengubah persen menjadi pecahan istimewa (62,5% = 5/8) menghindari perkalian desimal yang lambat: P = 45, sedangkan Q = 44, maka P > Q.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-3',
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Berbalik Nilai',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Proyek Berhenti (Tambahan Pekerja)',
    mnemonic: 'TAMBAH = (PEKERJA AWAL x HARI STOP) / SISA HARI EFEKTIF',
    type: 'mcq',
    prompt:
      'Sebuah proyek renovasi gudang pangan direncanakan selesai dalam 30 hari oleh 12 pekerja. Setelah berjalan selama 10 hari, proyek terpaksa berhenti selama 5 hari akibat cuaca ekstrem. Agar proyek selesai tepat waktu, tambahan pekerja yang dibutuhkan adalah:',
    options: [
      { label: 'A', text: '2 orang' },
      { label: 'B', text: '3 orang' },
      { label: 'C', text: '4 orang' },
      { label: 'D', text: '6 orang' },
      { label: 'E', text: '16 orang' },
    ],
    correctLabel: 'C',
    fastTrick: 'Langsung masuk rumus: (12 x 5) / (30 - 10 - 5) = 60 / 15 = 4 orang. Hati-hati jebakan opsi E (16 adalah TOTAL pekerja, bukan TAMBAHAN!).',
    explanation:
      'Sisa beban kerja = 12 x 20 = 240 orang-hari. Sisa hari efektif = 15 hari, maka butuh 240 / 15 = 16 pekerja total -> tambahan 16 - 12 = 4 pekerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-4',
    category: 'TIU',
    subtopic: 'Numerik: Deret Angka Tingkat 1',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Deret Selisih Berlipat',
    mnemonic: 'DERET 3-CEK = (1) Selisih, (2) Loncat 1/2, (3) Fibo/Kuadrat',
    type: 'mcq',
    prompt: 'Tentukan dua angka berikutnya pada deret: 4, 7, 13, 25, 49, ...',
    options: [
      { label: 'A', text: '95, 189' },
      { label: 'B', text: '97, 193' },
      { label: 'C', text: '98, 196' },
      { label: 'D', text: '96, 192' },
      { label: 'E', text: '89, 177' },
    ],
    correctLabel: 'B',
    fastTrick: 'Cek selisih: +3, +6, +12, +24 (dikali 2 tiap langkah). Lanjutkan +48 -> 49 + 48 = 97, lalu +96 -> 97 + 96 = 193.',
    explanation:
      'Pola selisih berlipat dua (+3, +6, +12, +24, +48, +96) atau setara dengan rumus Un = 2 x U(n-1) - 1.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-5',
    category: 'TIU',
    subtopic: 'Figural: Serial Rotasi 2 Elemen',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Figural Serial (Tracking 1 Elemen)',
    mnemonic: 'KUNCI 1 ELEMEN -> CORET 3 OPSI',
    type: 'mcq',
    prompt:
      'Perhatikan urutan 3 kotak di atas. Lingkaran merah berpindah 1 kuadran searah jarum jam di setiap langkah, sedangkan segitiga hitam berpindah 1 kuadran berlawanan arah jarum jam. Pada kotak keempat (?), di kuadran manakah posisi masing-masing bangun?',
    svgFigure: FIGURAL_ROTATION_SVG,
    options: [
      { label: 'A', text: 'Lingkaran merah di kiri bawah, segitiga hitam di kanan atas', svgFigure: optLegacyTiu5('BL', 'TR', 'Opsi A') },
      { label: 'B', text: 'Lingkaran merah di kiri bawah, segitiga hitam di kiri bawah', svgFigure: optLegacyTiu5('BL', 'BL', 'Opsi B') },
      { label: 'C', text: 'Lingkaran merah di kiri atas, segitiga hitam di kanan bawah', svgFigure: optLegacyTiu5('TL', 'BR', 'Opsi C') },
      { label: 'D', text: 'Lingkaran merah di kanan bawah, segitiga hitam di kanan atas', svgFigure: optLegacyTiu5('BR', 'TR', 'Opsi D') },
      { label: 'E', text: 'Lingkaran merah di kanan atas, segitiga hitam di kiri atas', svgFigure: optLegacyTiu5('TR', 'TL', 'Opsi E') },
    ],
    correctLabel: 'A',
    fastTrick: 'Lacak lingkaran merah saja dulu (Kiri Atas -> Kanan Atas -> Kanan Bawah -> Kiri Bawah). Opsi C, D, E langsung gugur! Cek segitiga -> Kanan Atas. Ketemu A.',
    explanation:
      'Lingkaran merah bergerak searah jarum jam ke kiri bawah; segitiga hitam bergerak berlawanan arah jarum jam ke kanan atas.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-6',
    category: 'TIU',
    subtopic: 'Verbal: Analogi Kalimat Setara',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Analogi Kalimat S-P-O Searah',
    mnemonic: 'JEMBATAN SEARAH = [Subjek] menggunakan [Alat] untuk [Objek]',
    type: 'mcq',
    prompt:
      'Hubungan objek pada kalimat "Auditor menggunakan Kertas Kerja Audit untuk mendokumentasikan bukti pemeriksaan" setara dengan kalimat:',
    options: [
      { label: 'A', text: 'Pasien meminum resep untuk membeli obat di apotek.' },
      { label: 'B', text: 'Nelayan menggunakan jaring untuk menangkap ikan di laut.' },
      { label: 'C', text: 'Komputer menjalankan programmer untuk membuat aplikasi.' },
      { label: 'D', text: 'Buku dibaca perpustakaan untuk menyimpan pengetahuan.' },
      { label: 'E', text: 'Petani memanen pupuk untuk menanam padi di sawah.' },
    ],
    correctLabel: 'B',
    fastTrick: 'Buat kerangka [Profesi] + menggunakan [Alat] + untuk [Aktivitas pada Objek]. Opsi C & D posisinya terbalik; opsi A & E alat dan objeknya tertukar. Langsung B!',
    explanation:
      'Pola analitis kalimat FR 2023-2024 menuntut kesetaraan peran dan arah hubungan yang persis sama: Profesi (Nelayan) -> Alat (jaring) -> Aksi-Objek (menangkap ikan).',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-7',
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Modus Tollens',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Modus Tollens & Kontraposisi',
    mnemonic: 'TOLAK BELAKANG = TOLAK DEPAN (~Q pasti ~P | Q belum tentu P)',
    type: 'mcq',
    prompt:
      'Jika pengadaan bernilai di atas Rp200 juta untuk pengadaan barang, maka instansi wajib melaksanakan tender terbuka. Ternyata instansi X tidak wajib melaksanakan tender terbuka. Kesimpulan yang paling sah adalah:',
    options: [
      { label: 'A', text: 'Pengadaan barang instansi X bernilai di atas Rp200 juta.' },
      { label: 'B', text: 'Pengadaan barang instansi X tidak bernilai di atas Rp200 juta.' },
      { label: 'C', text: 'Instansi X pasti melanggar aturan pengadaan.' },
      { label: 'D', text: 'Semua pengadaan instansi X menggunakan swakelola.' },
      { label: 'E', text: 'Tidak dapat ditarik kesimpulan apa pun.' },
    ],
    correctLabel: 'B',
    fastTrick: 'P -> Q, diketahui ~Q (tidak wajib tender). Pakai Modus Tollens (Tolak Belakang = Tolak Depan) -> pasti ~P (tidak bernilai di atas Rp200 juta).',
    explanation:
      'Dalam logika proposisional, (P -> Q) dan (~Q) secara mutlak menurunkan (~P). Jangan menambah asumsi di luar premis seperti opsi C atau D.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-8',
    category: 'TIU',
    subtopic: 'Verbal: Penalaran Analitis Meja Bundar',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Meja Bundar (Anchor Berhadapan)',
    mnemonic: 'KUNCI SEBERANG, IKAT GANDENG (Gambar 6 titik, isi pasangan berhadapan dulu)',
    type: 'mcq',
    prompt:
      'Enam peserta rapat (A, B, C, D, E, F) duduk mengelilingi sebuah meja bundar dengan 6 kursi berjarak sama. Diketahui: (1) A duduk tepat berhadapan dengan D; (2) B duduk tepat di antara A dan C; (3) E duduk tepat berhadapan dengan B. Siapakah yang duduk tepat berhadapan dengan C?',
    options: [
      { label: 'A', text: 'A' },
      { label: 'B', text: 'B' },
      { label: 'C', text: 'D' },
      { label: 'D', text: 'E' },
      { label: 'E', text: 'F' },
    ],
    correctLabel: 'E',
    fastTrick: 'Coret cepat 6 kursi melingkar: 1-A berhadapan 4-D. B di antara A dan C -> 2-B, 3-C. E berhadapan B(2) -> 5-E. Kursi sisa (6) pasti F -> tepat berhadapan dengan C(3)!',
    explanation:
      'Karena 6 kursi selalu membentuk 3 pasangan berhadapan: (A-D), (B-E), maka pasangan tersisa mutlak adalah (C-F), tanpa bergantung searah atau berlawanan jarum jam.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-9',
    category: 'TIU',
    subtopic: 'Numerik: Jarak-Kecepatan Berpapasan (Waktu Sama)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Berpapasan & Susul-Menyusul (J-K-W)',
    mnemonic: 'PAPASAN = TAMBAH (J / (V1+V2)) | SUSUL = KURANG (Selisih Jarak / (V2-V1))',
    type: 'mcq',
    prompt:
      'Jarak antara Kota A dan Kota B adalah 240 km. Pukul 07.00 WIB, mobil logistik pertama berangkat dari Kota A menuju Kota B dengan kecepatan 50 km/jam. Pada waktu yang sama, mobil kedua berangkat dari Kota B menuju Kota A dengan kecepatan 70 km/jam. Pada pukul berapa kedua mobil akan berpapasan?',
    options: [
      { label: 'A', text: '08.30 WIB' },
      { label: 'B', text: '09.00 WIB' },
      { label: 'C', text: '09.30 WIB' },
      { label: 'D', text: '10.00 WIB' },
      { label: 'E', text: '10.30 WIB' },
    ],
    correctLabel: 'B',
    fastTrick: 'PAPASAN = TAMBAH kecepatan! t = 240 / (50 + 70) = 240 / 120 = 2 jam. Berangkat 07.00 + 2 jam = 09.00 WIB (selesai dalam 8 detik!).',
    explanation:
      'Karena bergerak saling mendekat pada waktu berangkat sama, kecepatan relatif adalah penjumlahan V1 + V2 = 120 km/jam.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-10',
    category: 'TIU',
    subtopic: 'Numerik: Jarak-Kecepatan Susul-Menyusul',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Berpapasan & Susul-Menyusul (J-K-W)',
    mnemonic: 'PAPASAN = TAMBAH (J / (V1+V2)) | SUSUL = KURANG (Selisih Jarak / (V2-V1))',
    type: 'mcq',
    prompt:
      'Raka berangkat mengendarai motor dari kantor pukul 08.00 WIB dengan kecepatan 40 km/jam. Setengah jam kemudian (08.30 WIB), Dika menyusul dari kantor yang sama dengan kecepatan 60 km/jam melewati rute yang sama. Pada pukul berapa Dika berhasil menyusul Raka?',
    options: [
      { label: 'A', text: '09.00 WIB' },
      { label: 'B', text: '09.15 WIB' },
      { label: 'C', text: '09.30 WIB' },
      { label: 'D', text: '10.00 WIB' },
      { label: 'E', text: '10.30 WIB' },
    ],
    correctLabel: 'C',
    fastTrick: 'Langkah 1: Selisih jarak = 40 x 0,5 jam = 20 km. Langkah 2: SUSUL = KURANG -> t = 20 / (60 - 40) = 1 jam. Tambahkan ke jam berangkat PENYUSUL: 08.30 + 1 jam = 09.30 WIB!',
    explanation:
      'Perhatikan jebakan klasik: waktu menyusul (1 jam) selalu ditambahkan ke jam berangkat orang KEDUA (08.30), bukan orang pertama (08.00).',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-11',
    category: 'TIU',
    subtopic: 'Numerik: Deret Dua Larik (Loncat 1)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Deret Naik-Turun (2 Larik)',
    mnemonic: 'NAIK-TURUN = LONCAT 1 (Pecah Larik Ganjil & Genap)',
    type: 'mcq',
    prompt: 'Tentukan dua bilangan berikutnya pada deret: 5, 20, 8, 17, 11, 14, 14, ...',
    options: [
      { label: 'A', text: '11, 17' },
      { label: 'B', text: '17, 11' },
      { label: 'C', text: '10, 17' },
      { label: 'D', text: '11, 16' },
      { label: 'E', text: '12, 18' },
    ],
    correctLabel: 'A',
    fastTrick: 'Angka naik-turun (5->20->8->17) pasti loncat 1! Larik 1 (posisi 1,3,5,7): 5, 8, 11, 14 (+3) -> berikutnya 17. Larik 2 (posisi 2,4,6): 20, 17, 14 (-3) -> berikutnya 11. Urutan posisi 8 & 9: 11, 17!',
    explanation:
      'Posisi ke-8 milik larik genap (14 - 3 = 11) dan posisi ke-9 milik larik ganjil (14 + 3 = 17). Awas terbalik dengan opsi B!',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-12',
    category: 'TIU',
    subtopic: 'Figural: Ketidaksamaan (Odd One Out)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Figural Rotasi vs Pencerminan (Flip)',
    mnemonic: 'PUTAR BUKAN BALIK (4 gambar = rotasi 2D, 1 gambar beda = cermin/flip)',
    type: 'mcq',
    prompt:
      'Perhatikan kelima gambar (A sampai E) di atas. Empat gambar merupakan hasil rotasi (perputaran) dari bentuk yang sama, sedangkan satu gambar berbeda karena dicerminkan (dibalik). Gambar manakah yang berbeda?',
    svgFigure: FIGURAL_ODD_ONE_SVG,
    options: [
      { label: 'A', text: 'Gambar A', svgFigure: optLegacyOddF('rot0', 'Opsi A') },
      { label: 'B', text: 'Gambar B', svgFigure: optLegacyOddF('rot90', 'Opsi B') },
      { label: 'C', text: 'Gambar C', svgFigure: optLegacyOddF('rot180', 'Opsi C') },
      { label: 'D', text: 'Gambar D', svgFigure: optLegacyOddF('mirror', 'Opsi D') },
      { label: 'E', text: 'Gambar E', svgFigure: optLegacyOddF('rot270', 'Opsi E') },
    ],
    correctLabel: 'D',
    fastTrick: 'Bayangkan berjalan dari pangkal tiang huruf F menuju ujung bertitik merah: pada A, B, C, dan E kedua lengan selalu menghadap ke KANAN. Pada D kedua lengan menghadap ke KIRI (hasil cermin)!',
    explanation:
      'Gambar B (90°), C (180°), dan E (270°) adalah rotasi murni dari huruf F pada A. Gambar D adalah hasil pencerminan horizontal sehingga tidak mungkin diperoleh hanya dengan memutar A di bidang datar.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-13',
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Kuantitatif (X = Y)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Pecahan Istimewa X vs Y',
    mnemonic: 'PER-8 = 12,5% (1/8=12,5 | 3/8=37,5 | 5/8=62,5 | 7/8=87,5)',
    type: 'mcq',
    prompt: 'Diketahui X = 37,5% dari 96 dan Y = 16,67% dari 216. Hubungan yang tepat antara X dan Y adalah:',
    options: [
      { label: 'A', text: 'X > Y' },
      { label: 'B', text: 'X < Y' },
      { label: 'C', text: 'X = Y' },
      { label: 'D', text: 'X = 2Y' },
      { label: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan' },
    ],
    correctLabel: 'C',
    fastTrick: 'Ubah 37,5% = 3/8 dan 16,67% = 1/6. Maka X = (3/8) x 96 = 3 x 12 = 36, dan Y = (1/6) x 216 = 36 -> X = Y!',
    explanation:
      'Menghafal pecahan istimewa per-8 dan per-6 (1/6 = 16,67%) membuat hitungan selesai di bawah 10 detik tanpa desimal.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-14',
    category: 'TIU',
    subtopic: 'Numerik: Perbandingan Kuantitatif (A < B)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Pecahan Istimewa X vs Y',
    mnemonic: 'PER-8 = 12,5% (1/8=12,5 | 3/8=37,5 | 5/8=62,5 | 7/8=87,5)',
    type: 'mcq',
    prompt: 'Diketahui A = 87,5% dari 48 dan B = 66,67% dari 66. Manakah pernyataan yang benar?',
    options: [
      { label: 'A', text: 'A > B' },
      { label: 'B', text: 'A < B' },
      { label: 'C', text: 'A = B' },
      { label: 'D', text: 'A - B = 4' },
      { label: 'E', text: 'Tidak dapat ditentukan' },
    ],
    correctLabel: 'B',
    fastTrick: '87,5% = 7/8 -> A = (7/8) x 48 = 7 x 6 = 42. 66,67% = 2/3 -> B = (2/3) x 66 = 44. Jadi A < B!',
    explanation:
      'Konversi langsung ke pecahan menghasilkan A = 42 dan B = 44, sehingga A < B.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-15',
    category: 'TIU',
    subtopic: 'Numerik: Proyek Berhenti (Variasi 2)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Proyek Berhenti (Tambahan Pekerja)',
    mnemonic: 'TAMBAH = (PEKERJA AWAL x HARI STOP) / SISA HARI EFEKTIF',
    type: 'mcq',
    prompt:
      'Pembangunan pos pemeriksaan mutu ditargetkan rampung dalam 40 hari oleh 15 pekerja. Setelah bekerja 16 hari, pekerjaan terhenti 4 hari karena keterlambatan material. Berapa tambahan pekerja yang dibutuhkan agar selesai tepat jadwal?',
    options: [
      { label: 'A', text: '2 pekerja' },
      { label: 'B', text: '3 pekerja' },
      { label: 'C', text: '4 pekerja' },
      { label: 'D', text: '5 pekerja' },
      { label: 'E', text: '18 pekerja' },
    ],
    correctLabel: 'B',
    fastTrick: 'Sisa hari efektif = 40 - 16 - 4 = 20 hari. TAMBAH = (15 x 4) / 20 = 60 / 20 = 3 pekerja!',
    explanation:
      'Sisa beban kerja = 15 x 24 = 360 orang-hari dibagi sisa waktu 20 hari = 18 pekerja total -> tambahan 18 - 15 = 3 pekerja.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-16',
    category: 'TIU',
    subtopic: 'Numerik: Proyek Berhenti (Jebakan Total Pekerja)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Proyek Berhenti (Tambahan Pekerja)',
    mnemonic: 'TAMBAH = (PEKERJA AWAL x HARI STOP) / SISA HARI EFEKTIF',
    type: 'mcq',
    prompt:
      'Tim pengembang sistem menargetkan modul audit selesai dalam 24 hari oleh 10 programmer. Setelah 8 hari berjalan, proyek tertunda 6 hari. Berapa JUMLAH TOTAL programmer yang harus bekerja agar proyek selesai tepat waktu?',
    options: [
      { label: 'A', text: '6 orang' },
      { label: 'B', text: '12 orang' },
      { label: 'C', text: '14 orang' },
      { label: 'D', text: '16 orang' },
      { label: 'E', text: '18 orang' },
    ],
    correctLabel: 'D',
    fastTrick: 'Hitung TAMBAH dulu: (10 x 6) / (24 - 8 - 6) = 60 / 10 = 6 orang. BACA PERTANYAANNYA: ditanya JUMLAH TOTAL -> 10 + 6 = 16 orang (jangan terjebak opsi A)!',
    explanation:
      'Sisa beban 10 x 16 = 160 orang-hari dikerjakan dalam sisa 10 hari memerlukan total 16 orang (10 awal + 6 tambahan).',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-17',
    category: 'TIU',
    subtopic: 'Numerik: Berpapasan Waktu Berangkat Berbeda',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Berpapasan & Susul-Menyusul (J-K-W)',
    mnemonic: 'PAPASAN = TAMBAH (J / (V1+V2)) | SUSUL = KURANG (Selisih Jarak / (V2-V1))',
    type: 'mcq',
    prompt:
      'Jarak gudang distribusi X dan Y adalah 250 km. Truk A berangkat dari X ke Y pukul 07.00 WIB dengan kecepatan 50 km/jam. Satu jam kemudian (08.00 WIB), Truk B berangkat dari Y menuju X dengan kecepatan 50 km/jam. Pada pukul berapa kedua truk berpapasan?',
    options: [
      { label: 'A', text: '09.00 WIB' },
      { label: 'B', text: '09.30 WIB' },
      { label: 'C', text: '10.00 WIB' },
      { label: 'D', text: '10.30 WIB' },
      { label: 'E', text: '11.00 WIB' },
    ],
    correctLabel: 'C',
    fastTrick: 'Samakan jam dulu ke 08.00: Truk A sudah jalan 1 jam x 50 = 50 km -> sisa jarak = 200 km. Lalu PAPASAN = TAMBAH -> t = 200 / (50+50) = 2 jam -> 08.00 + 2 jam = 10.00 WIB!',
    explanation:
      'Saat jam disamakan pukul 08.00, jarak tersisa tinggal 200 km. Dengan kecepatan gabungan 100 km/jam, keduanya bertemu 2 jam kemudian pukul 10.00 WIB.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-18',
    category: 'TIU',
    subtopic: 'Verbal: Kontraposisi Ekuivalen',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Modus Tollens & Kontraposisi',
    mnemonic: 'TOLAK BELAKANG = TOLAK DEPAN (~Q pasti ~P | Q belum tentu P)',
    type: 'mcq',
    prompt:
      'Pernyataan: "Jika seorang peserta lolos ambang batas SKD dan masuk peringkat 3 kali formasi, maka ia berhak mengikuti SKB." Pernyataan yang secara logika EKUIVALEN dengan pernyataan tersebut adalah:',
    options: [
      { label: 'A', text: 'Jika peserta berhak mengikuti SKB, maka ia tidak lolos ambang batas SKD.' },
      { label: 'B', text: 'Jika peserta tidak berhak mengikuti SKB, maka ia tidak lolos ambang batas SKD atau tidak masuk peringkat 3 kali formasi.' },
      { label: 'C', text: 'Jika peserta tidak lolos SKD, maka ia tetap berhak mengikuti SKB.' },
      { label: 'D', text: 'Semua peserta yang mendaftar CPNS berhak mengikuti SKB.' },
      { label: 'E', text: 'Jika peserta tidak masuk peringkat 3 kali formasi, maka ia pasti berhak mengikuti SKB.' },
    ],
    correctLabel: 'B',
    fastTrick: 'Ekuivalensi Implikasi (P dan R -> Q) adalah kontraposisinya (~Q -> ~P ATAU ~R). Ingat Hukum De Morgan: ingkaran "DAN" berubah menjadi "ATAU"!',
    explanation:
      'Kontraposisi dari (A ∧ B) → C adalah ¬C → (¬A ∨ ¬B), sehingga tidak berhak ikut SKB berarti salah satu syarat ("atau") tidak terpenuhi.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tiu-19',
    category: 'TIU',
    subtopic: 'Verbal: Silogisme Berantai + Modus Tollens',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Modus Tollens & Kontraposisi',
    mnemonic: 'TOLAK BELAKANG = TOLAK DEPAN (~Q pasti ~P | Q belum tentu P)',
    type: 'mcq',
    prompt:
      'Premis 1: Jika SPIP instansi matang, maka celah kecurangan pengadaan dapat ditekan. Premis 2: Jika celah kecurangan pengadaan dapat ditekan, maka opini laporan keuangan menjadi WTP. Fakta: Opini laporan keuangan instansi Z bukan WTP. Kesimpulan yang sah adalah:',
    options: [
      { label: 'A', text: 'SPIP instansi Z sudah matang.' },
      { label: 'B', text: 'SPIP instansi Z belum matang.' },
      { label: 'C', text: 'Celah kecurangan pengadaan di instansi Z berhasil ditekan.' },
      { label: 'D', text: 'Instansi Z pasti mengalami pembatasan ruang lingkup.' },
      { label: 'E', text: 'Tidak ada hubungan antara SPIP dan opini WTP.' },
    ],
    correctLabel: 'B',
    fastTrick: 'Coret tengah (A -> B -> C menjadi A -> C). Fakta ~C (bukan WTP), pakai TOLAK BELAKANG = TOLAK DEPAN -> pasti ~A (SPIP belum matang)!',
    explanation:
      'Silogisme transitif menghasilkan "SPIP matang -> WTP". Karena fakta menunjukkan "bukan WTP", Modus Tollens memastikan "SPIP belum matang".',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },

  // ======================== TKP (6 SOAL FR LENGKAP 6 ASPEK) ========================
  {
    id: 'tkp-1',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme & TIK',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Anti-Radikalisme (Grup Digital)',
    mnemonic: 'TEGAS-FAKTA-SEJUK (Tolak intoleransi + verifikasi fakta + bahasa persuasif)',
    type: 'tkp_weighted',
    prompt:
      'Di grup komunikasi internal unit kerja, seorang rekan membagikan artikel provokatif yang menyudutkan kelompok masyarakat tertentu tanpa sumber tepercaya dan mengajak rekan lain ikut menyebarkannya. Tindakan paling tepat yang Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengingatkan secara sopan untuk memverifikasi sumber informasi, meluruskan dengan data objektif, dan mengajak menjaga etika ruang digital serta moderasi keberagaman.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menghubungi rekan tersebut secara pribadi untuk menyarankan penghapusan pesan karena melanggar etika komunikasi ASN.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Menegur keras rekan tersebut di depan semua anggota grup agar tidak mengulanginya lagi.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengabaikan pesan tersebut dan keluar dari grup agar tidak terseret konflik.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Ikut meneruskan informasi tersebut ke grup lain agar banyak orang tahu.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Skor 5 Anti-Radikalisme selalu aktif meluruskan dengan fakta dan sopan. Opsi pasif (diam/keluar grup) selalu bernilai rendah (1-2).',
    explanation:
      'Opsi A memadukan ketegasan terhadap disinformasi, literasi digital (verifikasi fakta), serta komunikasi konstruktif tanpa memicu kegaduhan baru.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tkp-2',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Pelayanan Publik (Ramah, Solutif, Taat SOP)',
    mnemonic: 'RA-SO-SOP = Ramah + Solutif + Tetap Taat SOP',
    type: 'tkp_weighted',
    prompt:
      'Menjelang jam tutup loket layanan, datang seorang warga lansia dari desa jauh yang membawa berkas permohonan izin, namun satu dokumen pendukungnya kurang. Sikap Anda sebagai petugas pelayanan adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap menyambut dengan ramah, memeriksa berkas yang sudah ada, menjelaskan secara rinci dokumen yang kurang beserta cara tercepat melengkapinya (termasuk kanal daring jika tersedia), dan mencatat janji tindak lanjut.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menjelaskan dengan sopan berkas yang kurang dan memintanya kembali besok pagi saat loket dibuka.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Langsung meloloskan berkasnya tanpa syarat lengkap karena merasa kasihan.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Menyarankan warga tersebut membaca papan pengumuman syarat di ruang tunggu.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menolak melayani karena jam layanan tinggal lima menit lagi.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Awas jebakan "meloloskan demi kasihan" (opsi C)! Pelayanan publik ASN tidak boleh menabrak SOP; cari opsi paling membantu di dalam koridor aturan.',
    explanation:
      'Opsi A menunjukkan empati, proaktif memberi solusi kanal alternatif, sekaligus menjaga kepatuhan prosedur.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tkp-3',
    category: 'TKP',
    subtopic: 'Teknologi Informasi & Komunikasi (TIK)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Adaptasi Sistem Digital Baru',
    mnemonic: 'ADAPTIF + AJARI TIM (Bukan kerjakan sendiri terus-menerus)',
    type: 'tkp_weighted',
    prompt:
      'Instansi Anda baru saja mengganti sistem pelaporan manual berbasis spreadsheet menjadi aplikasi analitik terpadu berbasis cloud. Beberapa rekan senior kesulitan beradaptasi sehingga progres laporan tim melambat. Sikap Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mempelajari sistem baru dengan cepat, menyusun panduan ringkas langkah demi langkah, dan berinisiatif mendampingi rekan senior saat sesi praktik bersama.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menguasai aplikasi baru untuk menyelesaikan tugas pribadi tepat waktu lalu menawarkan bantuan jika diminta.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Mengusulkan kepada pimpinan agar tim tetap memakai spreadsheet lama sampai pelatihan resmi diadakan.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Mengerjakan semua laporan milik rekan senior agar target tim cepat selesai.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menunggu instruksi teknis dari bagian IT sebelum mulai menggunakan sistem baru.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Bedakan "mengajari/memberdayakan" (skor 5) dengan "mengambil alih kerjaan orang" (skor 3).',
    explanation:
      'Opsi A menyelesaikan akar masalah secara berkelanjutan dengan transfer pengetahuan dan kolaborasi tim.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tkp-4',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Kolaborasi Lintas Unit',
    mnemonic: 'KO-TER-SIN = Koordinasi, Terbuka, Sinergi',
    type: 'tkp_weighted',
    prompt:
      'Anda ditugaskan memimpin proyek sinkronisasi data lintas tiga direktorat yang selama ini jarang berkomunikasi dan masing-masing merasa format datanya paling benar. Langkah pertama yang paling efektif adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengadakan forum koordinasi terbuka bersama perwakilan ketiga direktorat, memetakan kebutuhan bersama secara objektif, dan menyepakati standar pertukaran data yang saling menguntungkan.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Mengumpulkan format data dari tiap direktorat lalu memilih satu format terbaik menurut penilaian pribadi.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Meminta pimpinan tertinggi menerbitkan surat perintah pemaksaan format tanpa diskusi agar cepat.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Membiarkan tiap direktorat tetap memakai format masing-masing untuk menghindari perdebatan.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Mengusulkan pengunduran diri dari posisi ketua tim karena ego sektoral terlalu tinggi.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Jejaring Kerja skor 5 selalu membangun dialog terbuka, mendengar semua pihak, dan mencapai kesepakatan kolaboratif.',
    explanation:
      'Kolaborasi lintas unit membutuhkan keterbukaan dan rasa kepemilikan bersama agar standar baru benar-benar dijalankan.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tkp-5',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Adaptasi Budaya Penempatan Baru',
    mnemonic: 'HORMATI ADAT, JAGA NETRAL (Berbaur tanpa melanggar kode etik)',
    type: 'tkp_weighted',
    prompt:
      'Anda baru saja ditempatkan di kantor perwakilan daerah yang memiliki tradisi dan bahasa lokal berbeda dengan daerah asal Anda. Beberapa warga berbicara memakai bahasa daerah saat rapat sosialisasi program. Sikap Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menghormati tradisi lokal, mulai mempelajari ungkapan dasar bahasa daerah setempat, serta meminta bantuan rekan lokal menerjemahkan agar komunikasi sosialisasi tetap hangat dan inklusif.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Meminta dengan sopan agar seluruh peserta hanya memakai Bahasa Indonesia selama rapat berlangsung.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Tetap diam dan tersenyum meski tidak memahami apa yang dibicarakan warga.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Meminta dipindahkan kembali ke kantor pusat karena merasa tidak cocok dengan budaya setempat.',
        weight: 1,
      },
      {
        label: 'E',
        text: 'Hanya berkomunikasi dengan rekan kantor yang berasal dari daerah sama dengan Anda.',
        weight: 2,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Sosial Budaya skor 5 selalu menunjukkan kemauan belajar budaya lokal + komunikasi inklusif, bukan eksklusif atau kaku.',
    explanation:
      'Kepekaan sosial budaya mempercepat penerimaan program pemerintah di daerah tanpa mengurangi profesionalisme ASN.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tkp-6',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Benturan Tugas Mendesak vs Acara Pribadi',
    mnemonic: 'TUGAS DULU, KOMUNIKASI JELAS (Prioritas integritas & target)',
    type: 'tkp_weighted',
    prompt:
      'Satu jam sebelum jam pulang, pimpinan meminta revisi data laporan audit yang wajib diserahkan besok pagi, padahal Anda sudah berjanji makan malam santai bersama teman lama. Sikap Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memprioritaskan penyelesaian revisi laporan secara cermat sampai tuntas, sekaligus mengabari teman dengan sopan untuk menjadwal ulang atau menyusul setelah tugas selesai.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Mengerjakan setengah revisi sekarang, lalu melanjutkannya besok pagi sebelum rapat dimulai.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Meminta rekan lain yang tidak punya acara menggantikan pekerjaan Anda.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menolak revisi tersebut karena sudah mendekati jam pulang kantor.',
        weight: 1,
      },
      {
        label: 'E',
        text: 'Mengerjakan seadanya dengan terburu-buru agar tetap bisa datang tepat waktu ke acara makan malam.',
        weight: 2,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Profesionalisme skor 5 = Tuntaskan tanggung jawab kantor dengan mutu terjaga + komunikasi sopan untuk urusan pribadi non-darurat.',
    explanation:
      'Opsi A menjaga akuntabilitas hasil kerja (tidak asal cepat seperti opsi E) sekaligus menjaga etika komunikasi pribadi.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tkp-7',
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Warga Marah di Antrean)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Pelayanan Publik (Ramah, Solutif, Taat SOP)',
    mnemonic: 'RA-SO-SOP = Ramah + Solutif + Tetap Taat SOP',
    type: 'tkp_weighted',
    prompt:
      'Sistem antrean elektronik di kantor pelayanan sempat mengalami gangguan 15 menit sehingga seorang pemohon marah dengan nada tinggi di depan loket. Tindakan Anda sebagai petugas pelayanan adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap tenang dan tersenyum ramah, menyampaikan permohonan maaf atas gangguan teknis, menjelaskan estimasi waktu pemulihan secara transparan, serta menawarkan mekanisme pencatatan antrean manual sementara agar urutan tetap adil.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Meminta maaf dan menyarankan pemohon menunggu dengan sabar hingga sistem normal kembali.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Langsung memproses berkas pemohon yang marah tersebut lebih dulu agar suasana cepat tenang.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Memanggil petugas keamanan untuk segera mengeluarkan pemohon dari ruang tunggu.',
        weight: 1,
      },
      {
        label: 'E',
        text: 'Menjelaskan dengan tegas bahwa gangguan berasal dari server pusat sehingga bukan salah petugas loket.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Pakai RA-SO-SOP: Jangan terpancing emosi (E), jangan langgar urutan antrean demi cepat diam (C). Pilih Ramah + Solusi konkret + Adil sesuai SOP (A)!',
    explanation:
      'Opsi A meredam emosi pemohon secara profesional, menjaga keadilan antrean, dan menyediakan solusi kontingensi manual.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },
  {
    id: 'tkp-8',
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Kerabat Minta Didahulukan)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola TKP Pelayanan Publik (Ramah, Solutif, Taat SOP)',
    mnemonic: 'RA-SO-SOP = Ramah + Solutif + Tetap Taat SOP',
    type: 'tkp_weighted',
    prompt:
      'Saat antrean loket perizinan sangat padat, seorang kerabat dekat Anda datang dan berbisik meminta berkasnya diproses lebih dulu tanpa mengambil nomor antrean. Sikap Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyambut dengan sopan, menjelaskan bahwa seluruh pemohon memiliki hak antrean yang sama sesuai SOP, lalu membantu mengarahkannya mengambil nomor antrean atau mendaftar lewat aplikasi antrean daring.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menolak permintaan tersebut secara singkat dan langsung memanggil nomor antrean berikutnya.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Memproses berkasnya diam-diam di sela-sela waktu istirahat siang tanpa sepengetahuan warga lain.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Langsung memproses berkas kerabat tersebut karena merasa tidak enak dengan keluarga.',
        weight: 1,
      },
      {
        label: 'E',
        text: 'Meminta rekan di loket sebelah untuk membantunya agar tidak terlihat oleh atasan.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick: 'Pakai RA-SO-SOP: Ramah menolak pelanggaran prosedur + tetap beri bantuan cara resmi yang cepat (aplikasi daring/nomor antrean).',
    explanation:
      'Opsi A menjaga integritas anti-nepotisme dan keadilan layanan tanpa bersikap kasar terhadap pemohon.',
    sourceFormat: 'STARTER',
    sourceName: 'Bank FR CPNS 2021-2024',
  },

  // ======================== SKB BPKP (9 SOAL FR) ========================
  {
    id: 'bpkp-1',
    category: 'SKB_BPKP',
    subtopic: 'SPIP (PP 60/2008)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola 5 Unsur SPIP (PP 60/2008)',
    mnemonic: 'SPIP = Li-Pe-Ke-In-Pe (Lingkungan, Penilaian Risiko, Kegiatan Pengendalian, Info-Kom, Pemantauan)',
    type: 'mcq',
    prompt:
      'Saat melakukan audit di satuan kerja daerah, auditor menemukan pejabat yang menandatangani perintah pembayaran adalah orang yang sama dengan petugas verifikasi penerimaan barang di gudang sekaligus pengelola master vendor. Berdasarkan PP No. 60 Tahun 2008 tentang SPIP, kelemahan ini paling langsung melanggar unsur:',
    options: [
      { label: 'A', text: 'Lingkungan Pengendalian' },
      { label: 'B', text: 'Penilaian Risiko' },
      { label: 'C', text: 'Kegiatan Pengendalian' },
      { label: 'D', text: 'Informasi dan Komunikasi' },
      { label: 'E', text: 'Pemantauan Pengendalian Intern' },
    ],
    correctLabel: 'C',
    fastTrick: 'Segregation of Duties (pemisahan fungsi otorisasi, pencatatan, dan penyimpanan aset) adalah sub-unsur klasik Kegiatan Pengendalian (unsur ke-3: Ke).',
    explanation:
      'Pasal 18 PP 60/2008 menempatkan pemisahan fungsi dan otorisasi transaksi secara eksplisit di dalam unsur Kegiatan Pengendalian.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-2',
    category: 'SKB_BPKP',
    subtopic: 'Jenis Pengendalian SPIP',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Preventif vs Detektif vs Korektif',
    mnemonic: 'PRE-DE-KO = Pre (Cegah Sebelum), De (Temukan Setelah), Ko (Perbaiki)',
    type: 'mcq',
    prompt:
      'Sebuah satuan kerja secara rutin mencocokkan mutasi rekening koran bank dengan Buku Kas Umum (BKU) bendahara pada setiap akhir bulan untuk menemukan selisih pencatatan. Jenis pengendalian ini termasuk:',
    options: [
      { label: 'A', text: 'Preventive Control (Pengendalian Preventif)' },
      { label: 'B', text: 'Detective Control (Pengendalian Detektif)' },
      { label: 'C', text: 'Corrective Control (Pengendalian Korektif)' },
      { label: 'D', text: 'Directive Control (Pengendalian Direktif)' },
      { label: 'E', text: 'Compensating Control (Pengendalian Kompensasi)' },
    ],
    correctLabel: 'B',
    fastTrick: 'Rekonsiliasi bank, stock opname, dan CAATs dilakukan SETELAH transaksi terjadi untuk MENEMUKAN selisih = Detektif (De).',
    explanation:
      'Pengendalian preventif mencegah sebelum terjadi (password, otorisasi); detektif menemukan yang sudah terjadi; korektif memperbaiki setelah ditemukan.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-3',
    category: 'SKB_BPKP',
    subtopic: 'KKA & Unsur Temuan Audit',
    frYear: 'FR 2021-2024',
    patternName: 'Pola 5 Unsur Temuan KKA',
    mnemonic: 'K-K-S-A-R (Kondisi, Kriteria, Sebab, Akibat, Rekomendasi) -> Rekomendasi Tembak SEBAB!',
    type: 'mcq',
    prompt:
      'Dalam penyusunan Kertas Kerja Audit (KKA) dengan lima unsur temuan (Kondisi, Kriteria, Sebab, Akibat, Rekomendasi), agar perbaikan tidak bersifat tambal sulam dan kesalahan tidak terulang, maka Rekomendasi audit wajib diarahkan untuk menghilangkan unsur:',
    options: [
      { label: 'A', text: 'Kondisi semata' },
      { label: 'B', text: 'Kriteria regulasi' },
      { label: 'C', text: 'Sebab (akar masalah)' },
      { label: 'D', text: 'Akibat finansial saja' },
      { label: 'E', text: 'Opini wajar tanpa pengecualian' },
    ],
    correctLabel: 'C',
    fastTrick: 'Aturan emas K-K-S-A-R: Kondisi = what is, Kriteria = what should be, Sebab = akar masalah -> Rekomendasi WAJIB menembak SEBAB.',
    explanation:
      'Menghilangkan sebab memastikan kesenjangan antara kondisi dan kriteria tidak muncul kembali pada periode anggaran berikutnya.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-4',
    category: 'SKB_BPKP',
    subtopic: 'Peran APIP: Assurance vs Consulting',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Batas Independensi APIP',
    mnemonic: 'AS-3, KON-2, NO-BOSS (Assurance 3 pihak, Consulting 2 pihak, Auditor bukan pengambil keputusan)',
    type: 'mcq',
    prompt:
      'Kepala dinas meminta tim auditor intern BPKP bukan hanya memberi asistensi penyusunan daftar risiko, tetapi juga langsung menetapkan keputusan akhir pemilihan vendor proyek agar lebih aman secara hukum. Sikap auditor yang sesuai SAIPI adalah:',
    options: [
      { label: 'A', text: 'Menerima permintaan tersebut demi mendukung keberhasilan proyek strategis' },
      { label: 'B', text: 'Menolak mengambil alih tanggung jawab keputusan manajemen karena merusak independensi dan objektivitas' },
      { label: 'C', text: 'Menyetujui secara lisan tanpa dicantumkan di KKA' },
      { label: 'D', text: 'Meminta izin tertulis dari vendor terlebih dahulu' },
      { label: 'E', text: 'Mengubah status penugasan menjadi audit investigatif' },
    ],
    correctLabel: 'B',
    fastTrick: 'NO-BOSS: Baik dalam Assurance maupun Consulting, auditor DILARANG mengambil alih keputusan manajemen.',
    explanation:
      'Jika auditor ikut membuat keputusan operasional manajemen, maka independensi dan objektivitasnya terganggu ketika aktivitas tersebut diaudit di masa depan.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-5',
    category: 'SKB_BPKP',
    subtopic: 'Perbedaan BPK vs BPKP',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Pembeda BPK vs BPKP',
    mnemonic: 'BPK = EKSTERNAL-OPINI | BPKP = INTERNAL-PRESIDEN',
    type: 'mcq',
    prompt:
      'Manakah pernyataan yang paling akurat membedakan kewenangan BPK dan BPKP dalam sistem pengawasan keuangan negara Indonesia?',
    options: [
      { label: 'A', text: 'BPKP merupakan auditor eksternal yang memberikan opini WTP atas LKPP' },
      { label: 'B', text: 'BPK berada langsung di bawah Presiden untuk melakukan asistensi SPIP' },
      { label: 'C', text: 'BPK adalah auditor eksternal independen pemberi opini laporan keuangan, sedangkan BPKP adalah auditor internal pemerintah (APIP) di bawah Presiden' },
      { label: 'D', text: 'BPK dan BPKP sama-sama bertanggung jawab langsung kepada Menteri Keuangan' },
      { label: 'E', text: 'BPKP hanya berwenang mengaudit perusahaan swasta, bukan K/L' },
    ],
    correctLabel: 'C',
    fastTrick: 'BPK (tanpa P di belakang) = Eksternal, pemberi Opini. BPKP (ada P = Pembangunan/Presiden) = Internal di bawah Presiden.',
    explanation:
      'Sesuai UUD 1945 dan PP 60/2008, BPK menjalankan pemeriksaan eksternal, sementara BPKP menjalankan pengawasan intern pemerintah lintas sektor.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-6',
    category: 'SKB_BPKP',
    subtopic: 'Audit Kinerja (Konsep 3E)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Audit Kinerja 3E (Ekonomis, Efisiensi, Efektivitas)',
    mnemonic: '3E = IN-PRO-OUT (Ekonomis = Input termurah, Efisiensi = Rasio Input-Output, Efektivitas = Output capai Outcome/Target)',
    type: 'mcq',
    prompt:
      'Dalam audit kinerja program bantuan bibit pangan, auditor menemukan bahwa seluruh anggaran telah terserap dengan harga pembelian bibit yang sangat murah, namun 70% bibit tidak cocok dengan tanah lokal sehingga target kenaikan panen petani tidak tercapai. Temuan ini paling utama menunjukkan kelemahan pada aspek:',
    options: [
      { label: 'A', text: 'Ekonomis (Input terlalu mahal)' },
      { label: 'B', text: 'Efektivitas (Tujuan/outcome program tidak tercapai)' },
      { label: 'C', text: 'Ketaatan jadwal lelang' },
      { label: 'D', text: 'Likuiditas kas bendahara' },
      { label: 'E', text: 'Kerahasiaan dokumen' },
    ],
    correctLabel: 'B',
    fastTrick: 'Pakai IN-PRO-OUT: Harga beli murah -> Ekonomis aman. Target panen (outcome/tujuan) gagal -> masalah EFEKTIVITAS!',
    explanation:
      'Ekonomis menilai biaya input; Efisiensi menilai rasio input ke output; Efektivitas menilai apakah output benar-benar mencapai target outcome program.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-7',
    category: 'SKB_BPKP',
    subtopic: '4 Jenis Opini BPK',
    frYear: 'FR 2021-2024',
    patternName: 'Pola 4 Opini Audit Laporan Keuangan',
    mnemonic: 'Wa-Wa-Ti-Ti = WTP (Bersih), WDP (Kecuali non-pervasif), TW (Salah saji pervasif), TMP (Bukti dibatasi/kosong)',
    type: 'mcq',
    prompt:
      'Dalam pemeriksaan laporan keuangan sebuah instansi, auditor mengalami pembatasan ruang lingkup yang sangat signifikan karena sebagian besar dokumen pertanggungjawaban belanja tidak ditemukan sehingga auditor tidak dapat memperoleh bukti pemeriksaan yang cukup dan tepat. Opini yang tepat diberikan oleh BPK adalah:',
    options: [
      { label: 'A', text: 'Wajar Tanpa Pengecualian (WTP)' },
      { label: 'B', text: 'Wajar Dengan Pengecualian (WDP)' },
      { label: 'C', text: 'Tidak Wajar (TW / Adverse)' },
      { label: 'D', text: 'Tidak Menyatakan Pendapat (TMP / Disclaimer)' },
      { label: 'E', text: 'Opini Bersyarat Sementara' },
    ],
    correctLabel: 'D',
    fastTrick: 'Bedakan TW vs TMP (sering ketukar!): Jika bukti LENGKAP tapi laporan salah saji luas = TW (Tidak Wajar). Jika bukti TIDAK ADA/dibatasi = TMP (Disclaimer).',
    explanation:
      'Pembatasan lingkup yang material dan pervasif sehingga auditor gagal memperoleh bukti cukup menghasilkan opini Tidak Menyatakan Pendapat (TMP).',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-8',
    category: 'SKB_BPKP',
    subtopic: 'Fraud Diamond (Wolfe & Hermanson)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Fraud Triangle vs Fraud Diamond',
    mnemonic: 'POR-C = Pressure, Opportunity, Rationalization + Capability (Kuasa/Keahlian menembus kontrol)',
    type: 'mcq',
    prompt:
      'Model Fraud Diamond yang dikembangkan oleh Wolfe dan Hermanson (2004) menambahkan satu elemen keempat pada Fraud Triangle (Pressure, Opportunity, Rationalization) yang menjelaskan bahwa kecurangan besar hanya terjadi jika pelaku memiliki posisi, kecerdasan, dan wewenang untuk menembus pengendalian. Elemen keempat tersebut adalah:',
    options: [
      { label: 'A', text: 'Collusion (Kolusi)' },
      { label: 'B', text: 'Capability (Kapabilitas)' },
      { label: 'C', text: 'Compliance (Kepatuhan)' },
      { label: 'D', text: 'Control Risk (Risiko Pengendalian)' },
      { label: 'E', text: 'Greed (Keserakahan)' },
    ],
    correctLabel: 'B',
    fastTrick: 'Triangle = POR (3 sisi). Diamond = POR-C (tambah Capability = kemampuan/wewenang pelaku meng-override sistem).',
    explanation:
      'Wolfe & Hermanson menegaskan bahwa peluang terbuka tidak berubah menjadi fraud besar tanpa Capability (posisi/otoritas, kecerdasan teknis, dan kemampuan menekan risiko terdeteksi).',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-9',
    category: 'SKB_BPKP',
    subtopic: 'Hierarki Keandalan Bukti Audit',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Urutan Keandalan Bukti Audit',
    mnemonic: 'FI-KON-EK-IN-LI = Fisik > Konfirmasi Pihak Ke-3 > Dokumen Eksternal > Dokumen Internal > Lisan',
    type: 'mcq',
    prompt:
      'Di antara bukti audit berikut yang dikumpulkan auditor untuk memverifikasi saldo kas dan persediaan bahan pangan di gudang, manakah yang memiliki tingkat keandalan (kompetensi) PALING TINGGI?',
    options: [
      { label: 'A', text: 'Pernyataan lisan kepala gudang saat wawancara' },
      { label: 'B', text: 'Catatan stok internal buatan staf gudang di spreadsheet' },
      { label: 'C', text: 'Hasil pemeriksaan fisik (stock opname) langsung oleh auditor bersama tim' },
      { label: 'D', text: 'Salinan fotokopi nota belanja tanpa stempel penyedia' },
      { label: 'E', text: 'Ringkasan laporan bulanan yang disusun bendahara' },
    ],
    correctLabel: 'C',
    fastTrick: 'Pakai FI-KON-EK-IN-LI: bukti yang diamati/dihitung langsung oleh auditor (Fisik) selalu di puncak; wawancara lisan selalu paling lemah.',
    explanation:
      'Bukti pemeriksaan fisik langsung oleh auditor bebas dari manipulasi pihak auditan, sehingga jauh lebih andal dibanding dokumen internal atau keterangan lisan.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-10',
    category: 'SKB_BPKP',
    subtopic: 'SPIP: Lingkungan Pengendalian',
    frYear: 'FR 2021-2024',
    patternName: 'Pola 5 Unsur SPIP (PP 60/2008)',
    mnemonic: 'SPIP = Li-Pe-Ke-In-Pe (Lingkungan, Penilaian Risiko, Kegiatan Pengendalian, Info-Kom, Pemantauan)',
    type: 'mcq',
    prompt:
      'Pimpinan instansi secara konsisten memberi teladan penegakan kode etik, menetapkan struktur organisasi yang jelas, dan mewajibkan peningkatan kompetensi pegawai secara berkala. Dalam PP No. 60 Tahun 2008 tentang SPIP, langkah ini merupakan penguatan unsur:',
    options: [
      { label: 'A', text: 'Lingkungan Pengendalian' },
      { label: 'B', text: 'Penilaian Risiko' },
      { label: 'C', text: 'Kegiatan Pengendalian' },
      { label: 'D', text: 'Informasi dan Komunikasi' },
      { label: 'E', text: 'Pemantauan Pengendalian Intern' },
    ],
    correctLabel: 'A',
    fastTrick: 'Pakai Li-Pe-Ke-In-Pe: keteladanan pimpinan (tone at the top), integritas, kode etik, dan struktur organisasi = fondasi pertama (Li = Lingkungan Pengendalian).',
    explanation:
      'Lingkungan Pengendalian (Pasal 4 PP 60/2008) mencakup penegakan integritas dan nilai etika, komitmen terhadap kompetensi, serta kepemimpinan yang kondusif.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-11',
    category: 'SKB_BPKP',
    subtopic: 'SPIP: Informasi & Komunikasi',
    frYear: 'FR 2023-2024',
    patternName: 'Pola 5 Unsur SPIP (PP 60/2008)',
    mnemonic: 'SPIP = Li-Pe-Ke-In-Pe (Lingkungan, Penilaian Risiko, Kegiatan Pengendalian, Info-Kom, Pemantauan)',
    type: 'mcq',
    prompt:
      'Untuk memastikan laporan penyimpangan internal tersampaikan dengan aman dan tepat waktu kepada pimpinan pengawasan, instansi membangun sistem pelaporan pelanggaran (whistleblowing system) terenkripsi yang mudah diakses pegawai. Upaya ini termasuk unsur SPIP:',
    options: [
      { label: 'A', text: 'Lingkungan Pengendalian' },
      { label: 'B', text: 'Penilaian Risiko' },
      { label: 'C', text: 'Kegiatan Pengendalian' },
      { label: 'D', text: 'Informasi dan Komunikasi' },
      { label: 'E', text: 'Pemantauan Pengendalian Intern' },
    ],
    correctLabel: 'D',
    fastTrick: 'Pakai Li-Pe-Ke-In-Pe: saluran komunikasi, sistem informasi relevan, dan kanal whistleblowing = unsur ke-4 (In = Informasi dan Komunikasi).',
    explanation:
      'Unsur Informasi dan Komunikasi menjamin tersedianya sarana komunikasi efektif baik internal maupun eksternal agar informasi penting segera ditindaklanjuti.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-12',
    category: 'SKB_BPKP',
    subtopic: 'Audit Kinerja 3E: Aspek Ekonomis',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Audit Kinerja 3E (Ekonomis, Efisiensi, Efektivitas)',
    mnemonic: '3E = IN-PRO-OUT (Ekonomis = Input termurah, Efisiensi = Rasio Input-Output, Efektivitas = Output capai Outcome/Target)',
    type: 'mcq',
    prompt:
      'Hasil audit kinerja menunjukkan bahwa sebuah satker membeli 50 unit laptop spesifikasi standar dengan harga Rp18 juta per unit melalui rekanan tertentu, padahal spesifikasi identik tersedia di e-katalog resmi seharga Rp10 juta per unit. Permasalahan utama temuan ini terletak pada aspek:',
    options: [
      { label: 'A', text: 'Ekonomis (pemborosan biaya perolehan input)' },
      { label: 'B', text: 'Efisiensi proses distribusi' },
      { label: 'C', text: 'Efektivitas capaian dampak jangka panjang' },
      { label: 'D', text: 'Kerahasiaan dokumen' },
      { label: 'E', text: 'Opini tidak menyatakan pendapat' },
    ],
    correctLabel: 'A',
    fastTrick: 'Pakai IN-PRO-OUT: Harga beli barang/input lebih mahal dari harga wajar pasar untuk kualitas sama = masalah EKONOMIS (IN)!',
    explanation:
      'Aspek ekonomis menguji apakah input diperoleh dengan kualitas dan kuantitas yang tepat pada biaya serendah mungkin.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-13',
    category: 'SKB_BPKP',
    subtopic: 'Audit Kinerja 3E: Aspek Efisiensi',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Audit Kinerja 3E (Ekonomis, Efisiensi, Efektivitas)',
    mnemonic: '3E = IN-PRO-OUT (Ekonomis = Input termurah, Efisiensi = Rasio Input-Output, Efektivitas = Output capai Outcome/Target)',
    type: 'mcq',
    prompt:
      'Untuk memverifikasi 100 berkas izin pangan olahan per minggu, Unit A mengerahkan 12 staf selama 5 hari kerja penuh dengan pencatatan manual berulang, sedangkan Unit B dengan standar layanan yang sama mampu menyelesaikan 100 berkas hanya dengan 3 staf dalam 1 hari menggunakan otomasi alur kerja. Kesenjangan kinerja Unit A terutama menunjukkan masalah:',
    options: [
      { label: 'A', text: 'Ekonomis pembelian bahan' },
      { label: 'B', text: 'Efisiensi (rasio penggunaan input terhadap output tidak optimal)' },
      { label: 'C', text: 'Efektivitas regulasi nasional' },
      { label: 'D', text: 'Kewenangan konstitusional BPK' },
      { label: 'E', text: 'Swakelola tipe IV' },
    ],
    correctLabel: 'B',
    fastTrick: 'Pakai IN-PRO-OUT: Output sama (100 berkas) tapi butuh tenaga/waktu jauh lebih besar = rasio input-output buruk = masalah EFISIENSI (PRO)!',
    explanation:
      'Efisiensi mengukur produktivitas proses: seberapa sedikit sumber daya (input) yang dipakai untuk menghasilkan satu unit keluaran (output).',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-14',
    category: 'SKB_BPKP',
    subtopic: 'Opini BPK: Wajar Dengan Pengecualian (WDP)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola 4 Opini Audit Laporan Keuangan',
    mnemonic: 'Wa-Wa-Ti-Ti = WTP (Bersih), WDP (Kecuali non-pervasif), TW (Salah saji pervasif), TMP (Bukti dibatasi/kosong)',
    type: 'mcq',
    prompt:
      'Laporan keuangan sebuah kementerian secara keseluruhan telah disajikan sesuai Standar Akuntansi Pemerintahan (SAP), namun terdapat salah saji material pada akun persediaan di satu unit pelaksana teknis yang dampaknya TERBATAS dan TIDAK PERVASIF terhadap keseluruhan laporan keuangan. Opini BPK yang tepat adalah:',
    options: [
      { label: 'A', text: 'Wajar Tanpa Pengecualian (WTP)' },
      { label: 'B', text: 'Wajar Dengan Pengecualian (WDP / Qualified)' },
      { label: 'C', text: 'Tidak Wajar (TW / Adverse)' },
      { label: 'D', text: 'Tidak Menyatakan Pendapat (TMP / Disclaimer)' },
      { label: 'E', text: 'Opini Kinerja Baik' },
    ],
    correctLabel: 'B',
    fastTrick: 'Kata kunci "material TAPI TIDAK PERVASIF" (hanya pos tertentu yang bermasalah) = WDP (Wajar Dengan Pengecualian)!',
    explanation:
      'Opini WDP diberikan ketika salah saji bersifat material pada akun tertentu tetapi tidak menyebar luas memengaruhi kewajaran laporan keuangan secara keseluruhan.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },
  {
    id: 'bpkp-15',
    category: 'SKB_BPKP',
    subtopic: 'Opini BPK: Tidak Wajar (TW / Adverse)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola 4 Opini Audit Laporan Keuangan',
    mnemonic: 'Wa-Wa-Ti-Ti = WTP (Bersih), WDP (Kecuali non-pervasif), TW (Salah saji pervasif), TMP (Bukti dibatasi/kosong)',
    type: 'mcq',
    prompt:
      'Auditor BPK berhasil memperoleh seluruh bukti pemeriksaan yang cukup dan tepat, tetapi bukti tersebut membuktikan adanya salah saji material dan PERVASIF (menyebar luas) pada hampir seluruh pos belanja, aset tetap, dan kewajiban sehingga laporan keuangan menyesatkan pengguna. Opini yang tepat diberikan adalah:',
    options: [
      { label: 'A', text: 'Wajar Tanpa Pengecualian (WTP)' },
      { label: 'B', text: 'Wajar Dengan Pengecualian (WDP)' },
      { label: 'C', text: 'Tidak Wajar (TW / Adverse)' },
      { label: 'D', text: 'Tidak Menyatakan Pendapat (TMP / Disclaimer)' },
      { label: 'E', text: 'Wajar dengan Paragraf Penekanan' },
    ],
    correctLabel: 'C',
    fastTrick: 'Bukti CUKUP + salah saji material & PERVASIF = TW (Tidak Wajar). Jangan ketukar dengan TMP (bukti tidak cukup)!',
    explanation:
      'Ketika bukti audit memadai dan menunjukkan ketidaksesuaian SAP secara material serta pervasif, auditor menyatakan opini Tidak Wajar (Adverse).',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR BPKP Core',
  },

  // ======================== SKB KEMENKEU (7 SOAL FR) ========================
  {
    id: 'kemenkeu-1',
    category: 'SKB_KEMENKEU',
    subtopic: 'PBJ & Fraud Triangle',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Pelanggaran Pemecahan Paket PBJ',
    mnemonic: 'PECAH PAKET = HILANGKAN TENDER = BUKA OPPORTUNITY',
    type: 'mcq',
    prompt:
      'Sebuah instansi merencanakan pengadaan bahan pangan kering senilai total Rp760 juta dalam satu bulan yang sama untuk kebutuhan identik. Agar menghindari tender, PPK memecahnya menjadi 4 paket pengadaan langsung ke penyedia yang sama masing-masing Rp190 juta. Tindakan ini melanggar aturan pemaketan PBJ sekaligus memicu risiko kecurangan terutama pada elemen:',
    options: [
      { label: 'A', text: 'Pressure, karena serapan anggaran rendah' },
      { label: 'B', text: 'Opportunity, karena menghindari mekanisme kontrol kompetitif tender' },
      { label: 'C', text: 'Rationalization semata tanpa celah sistem' },
      { label: 'D', text: 'Inherent Risk karena bahan pangan mudah rusak' },
      { label: 'E', text: 'Swakelola Tipe III' },
    ],
    correctLabel: 'B',
    fastTrick: 'Memecah paket (split purchasing) di bawah batas Pengadaan Langsung menghapus persaingan terbuka -> membuka celah Opportunity!',
    explanation:
      'Perpres PBJ melarang pemecahan paket untuk menghindari tender. Menghindari tender menciptakan peluang (Opportunity) terjadinya kolusi dan mark-up harga.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-2',
    category: 'SKB_KEMENKEU',
    subtopic: 'Keuangan Negara (UU 17/2003 & UU 1/2004)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola Pemegang Kekuasaan Keuangan Negara',
    mnemonic: 'PRES -> CFO(Menkeu/BUN) + COO(Menteri/PA) + KDH(APBD)',
    type: 'mcq',
    prompt:
      'Berdasarkan UU No. 17 Tahun 2003 dan UU No. 1 Tahun 2004, kekuasaan pengelolaan keuangan negara berada di tangan:',
    options: [
      { label: 'A', text: 'Menteri Keuangan secara penuh tanpa pendelegasian' },
      { label: 'B', text: 'Ketua BPK sebagai pemeriksa keuangan negara' },
      { label: 'C', text: 'Presiden yang sebagian kekuasaannya dikuasakan kepada Menteri Keuangan (BUN), Menteri/Pimpinan Lembaga (PA), dan Kepala Daerah' },
      { label: 'D', text: 'Gubernur Bank Indonesia selaku otoritas moneter' },
      { label: 'E', text: 'DPR RI selaku pemegang fungsi anggaran' },
    ],
    correctLabel: 'C',
    fastTrick: 'Jangan terkecoh opsi A! Pemegang kekuasaan tertinggi selalu PRESIDEN, lalu dikuasakan ke Menkeu (CFO/BUN) dan Menteri K/L (COO/PA).',
    explanation:
      'Pasal 6 UU 17/2003 menetapkan Presiden sebagai pemegang kekuasaan pengelolaan keuangan negara dengan prinsip pemisahan kewenangan CFO dan COO.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-3',
    category: 'SKB_KEMENKEU',
    subtopic: 'SPAN vs SAKTI',
    frYear: 'FR 2023-2024',
    patternName: 'Pola Sistem Perbendaharaan Digital',
    mnemonic: 'SAKT-I = Instansi/Satker (PA) | SPAN = Negara/KPPN (BUN)',
    type: 'mcq',
    prompt:
      'Dalam arsitektur sistem perbendaharaan negara digital Kemenkeu, aplikasi yang digunakan langsung oleh Satuan Kerja Kementerian/Lembaga (sisi PA/KPA) mulai dari penganggaran hingga pelaporan aset adalah _____, sedangkan sistem di sisi KPPN/BUN untuk memproses SP2D adalah _____.',
    options: [
      { label: 'A', text: 'SPAN ; SAKTI' },
      { label: 'B', text: 'SAKTI ; SPAN' },
      { label: 'C', text: 'SIINas ; SPAN' },
      { label: 'D', text: 'SAKIP ; SAKTI' },
      { label: 'E', text: 'SPAN ; E-Katalog' },
    ],
    correctLabel: 'B',
    fastTrick: 'Huruf akhir SAKT-I = Tingkat Instansi (Satker). SPAN = Perbendaharaan Negara (KPPN/BUN).',
    explanation:
      'SAKTI melayani seluruh modul pengelolaan keuangan di level satker K/L, lalu terhubung ke SPAN di KPPN/Kemenkeu untuk pencairan dana dan konsolidasi LKPP.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-4',
    category: 'SKB_KEMENKEU',
    subtopic: 'Manajemen Risiko (ERM)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola 4 Strategi Mitigasi Risiko ERM',
    mnemonic: 'HI-KU-PI-TE = Hindari (Avoid), Kurangi (Reduce), Pindahkan (Transfer), Terima (Accept)',
    type: 'mcq',
    prompt:
      'Untuk menekan risiko kerugian keuangan negara apabila penyedia gagal menyelesaikan pekerjaan konstruksi tepat waktu, PPK mensyaratkan penyedia menyerahkan Jaminan Pelaksanaan (performance bond) dari bank atau perusahaan asuransi. Dalam ERM, strategi penanganan risiko ini disebut:',
    options: [
      { label: 'A', text: 'Menghindari risiko (Avoid)' },
      { label: 'B', text: 'Menerima risiko (Accept)' },
      { label: 'C', text: 'Memindahkan atau berbagi risiko (Transfer/Share)' },
      { label: 'D', text: 'Mengabaikan risiko (Ignore)' },
      { label: 'E', text: 'Identifikasi risiko (Identify)' },
    ],
    correctLabel: 'C',
    fastTrick: 'Asuransi, jaminan bank (performance bond), atau pengalihan kerugian ke pihak ketiga = PI (Pindahkan / Transfer Risk).',
    explanation:
      'Jaminan pelaksanaan mengalihkan sebagian dampak finansial kegagalan kontrak kepada penjamin (bank/asuransi), sehingga termasuk mitigasi transfer/share.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-5',
    category: 'SKB_KEMENKEU',
    subtopic: 'Batas Pengadaan Langsung PBJ (Perpres 46/2025)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Ambang Batas Pengadaan Langsung PBJ Terbaru',
    mnemonic: 'K-4, B-2, L-2, Konsul-1 (Konstruksi 400 jt, Barang 200 jt, Jasa Lainnya 200 jt, Konsultansi 100 jt)',
    type: 'mcq',
    prompt:
      'Berdasarkan pemutakhiran ketentuan Pengadaan Barang/Jasa Pemerintah (Perpres No. 46 Tahun 2025 atas Perpres No. 16 Tahun 2018), batas maksimal nilai HPS untuk metode Pengadaan Langsung pada Pekerjaan Konstruksi dan Jasa Konsultansi secara berturut-turut adalah:',
    options: [
      { label: 'A', text: 'Rp200 juta dan Rp100 juta' },
      { label: 'B', text: 'Rp400 juta dan Rp100 juta' },
      { label: 'C', text: 'Rp400 juta dan Rp200 juta' },
      { label: 'D', text: 'Rp500 juta dan Rp200 juta' },
      { label: 'E', text: 'Rp100 juta dan Rp50 juta' },
    ],
    correctLabel: 'B',
    fastTrick: 'Awas jebakan aturan lama (opsi A)! Perpres 46/2025 menaikkan Konstruksi jadi Rp400 juta. Hafal K-4, B-2, L-2, Konsul-1!',
    explanation:
      'Perpres 46/2025 menyesuaikan batas Pengadaan Langsung Pekerjaan Konstruksi menjadi paling banyak Rp400 juta, sedangkan Barang/Jasa Lainnya Rp200 juta dan Jasa Konsultansi Rp100 juta.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-6',
    category: 'SKB_KEMENKEU',
    subtopic: '3 Fungsi APBN (Musgrave)',
    frYear: 'FR 2021-2024',
    patternName: 'Pola 3 Fungsi APBN (Alokasi, Distribusi, Stabilisasi)',
    mnemonic: 'A-DI-S = Alokasi (Bangun Publik), Distribusi (Subsidi/Bansos Merata), Stabilisasi (Redam Inflasi/Krisis)',
    type: 'mcq',
    prompt:
      'Ketika terjadi lonjakan harga pangan global dan tekanan inflasi, Kementerian Keuangan menerapkan kebijakan fiskal counter-cyclical melalui penyesuaian tarif bea masuk dan stimulus fiskal untuk menjaga daya beli serta keseimbangan ekonomi makro. Kebijakan APBN tersebut terutama menjalankan fungsi:',
    options: [
      { label: 'A', text: 'Fungsi Otorisasi' },
      { label: 'B', text: 'Fungsi Pengawasan' },
      { label: 'C', text: 'Fungsi Alokasi' },
      { label: 'D', text: 'Fungsi Distribusi' },
      { label: 'E', text: 'Fungsi Stabilisasi' },
    ],
    correctLabel: 'E',
    fastTrick: 'Cek kata kunci: bangun jalan/sekolah = Alokasi; bansos/subsidi pemerataan = Distribusi; redam inflasi/krisis/counter-cyclical = Stabilisasi!',
    explanation:
      'Fungsi stabilisasi APBN berperan menjaga keseimbangan fundamental ekonomi makro seperti inflasi, pertumbuhan ekonomi, dan stabilitas nilai tukar.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-7',
    category: 'SKB_KEMENKEU',
    subtopic: '4 Tipe Swakelola PBJ',
    frYear: 'FR 2023-2024',
    patternName: 'Pola 4 Tipe Swakelola PBJ',
    mnemonic: 'SE-K-OR-POK = Tipe I Sendiri, Tipe II K/L Lain, Tipe III Ormas, Tipe IV Pokmas',
    type: 'mcq',
    prompt:
      'Kementerian Pertanian merencanakan dan mengawasi kegiatan riset ketahanan pangan nasional, lalu menunjuk sebuah Perguruan Tinggi Negeri (PTN) sebagai pelaksana kegiatan swakelola tersebut. Berdasarkan Perpres PBJ, kegiatan ini termasuk Swakelola:',
    options: [
      { label: 'A', text: 'Tipe I' },
      { label: 'B', text: 'Tipe II' },
      { label: 'C', text: 'Tipe III' },
      { label: 'D', text: 'Tipe IV' },
      { label: 'E', text: 'Tipe V' },
    ],
    correctLabel: 'B',
    fastTrick: 'SE-K-OR-POK: PTN adalah instansi pemerintah/K-L lain (K), bukan Ormas (Or) atau Pokmas (Pok) -> pasti Swakelola Tipe II!',
    explanation:
      'Swakelola Tipe II direncanakan dan diawasi oleh K/L/PD penanggung jawab anggaran dan dilaksanakan oleh K/L/PD lain (termasuk PTN/BRIN).',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-8',
    category: 'SKB_KEMENKEU',
    subtopic: 'PBJ: Pilihan Metode Jasa Konsultansi',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Ambang Batas Pengadaan Langsung PBJ Terbaru',
    mnemonic: 'K-4, B-2, L-2, Konsul-1 (Konstruksi 400 jt, Barang 200 jt, Jasa Lainnya 200 jt, Konsultansi 100 jt)',
    type: 'mcq',
    prompt:
      'Sebuah direktorat merencanakan pengadaan Jasa Konsultansi perancangan sistem analitik risiko pangan dengan nilai HPS Rp150 juta. Metode pemilihan penyedia yang paling tepat sesuai batas Perpres PBJ adalah:',
    options: [
      { label: 'A', text: 'Pengadaan Langsung oleh Pejabat Pengadaan' },
      { label: 'B', text: 'Seleksi oleh Pokja Pemilihan (karena melebihi batas Pengadaan Langsung Jasa Konsultansi Rp100 juta)' },
      { label: 'C', text: 'Swakelola Tipe IV' },
      { label: 'D', text: 'Pemecahan menjadi dua paket Rp75 juta agar bisa Pengadaan Langsung' },
      { label: 'E', text: 'Penunjukan langsung tanpa kriteria darurat' },
    ],
    correctLabel: 'B',
    fastTrick: 'Cek K-4, B-2, L-2, Konsul-1! Konsultansi batas Pengadaan Langsung cuma Rp100 juta -> Rp150 juta sudah lewat batas, maka wajib SELEKSI (jangan terjebak batas Barang Rp200 jt)!',
    explanation:
      'Jasa Konsultansi di atas Rp100 juta menggunakan metode Seleksi oleh Pokja Pemilihan (bukan Tender dan bukan Pengadaan Langsung).',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-9',
    category: 'SKB_KEMENKEU',
    subtopic: 'PBJ: Pengadaan Langsung Konstruksi (Perpres 46/2025)',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Ambang Batas Pengadaan Langsung PBJ Terbaru',
    mnemonic: 'K-4, B-2, L-2, Konsul-1 (Konstruksi 400 jt, Barang 200 jt, Jasa Lainnya 200 jt, Konsultansi 100 jt)',
    type: 'mcq',
    prompt:
      'Sebuah balai pengujian pangan akan melaksanakan pekerjaan rehabilitasi gedung laboratorium (Pekerjaan Konstruksi) dengan nilai HPS Rp350 juta. Mengacu pada pemutakhiran Perpres No. 46 Tahun 2025, apakah paket ini dapat menggunakan metode Pengadaan Langsung?',
    options: [
      { label: 'A', text: 'Tidak dapat, karena batas Pekerjaan Konstruksi maksimal Rp200 juta' },
      { label: 'B', text: 'Dapat, karena batas Pengadaan Langsung Pekerjaan Konstruksi telah disesuaikan menjadi paling banyak Rp400 juta' },
      { label: 'C', text: 'Tidak dapat, karena seluruh konstruksi wajib Tender Cepat' },
      { label: 'D', text: 'Dapat, hanya jika dipecah menjadi dua paket Rp175 juta' },
      { label: 'E', text: 'Tidak dapat, karena di atas batas Jasa Konsultansi Rp100 juta' },
    ],
    correctLabel: 'B',
    fastTrick: 'Pakai K-4 (Konstruksi = Rp400 juta di Perpres 46/2025)! HPS Rp350 juta <= Rp400 juta -> DAPAT Pengadaan Langsung tanpa perlu memecah paket.',
    explanation:
      'Pembaruan Perpres 46/2025 menaikkan batas Pengadaan Langsung Pekerjaan Konstruksi hingga Rp400 juta sehingga paket Rp350 juta sah melalui Pengadaan Langsung.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-10',
    category: 'SKB_KEMENKEU',
    subtopic: 'Swakelola Tipe I (Dilaksanakan Sendiri)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola 4 Tipe Swakelola PBJ',
    mnemonic: 'SE-K-OR-POK = Tipe I Sendiri, Tipe II K/L Lain, Tipe III Ormas, Tipe IV Pokmas',
    type: 'mcq',
    prompt:
      'Sebuah direktorat di kementerian merencanakan, melaksanakan, dan mengawasi sendiri kegiatan penyusunan pedoman teknis keamanan pangan dengan seluruh tim pelaksana berasal dari pegawai internal instansi tersebut. Kegiatan ini termasuk Swakelola:',
    options: [
      { label: 'A', text: 'Tipe I' },
      { label: 'B', text: 'Tipe II' },
      { label: 'C', text: 'Tipe III' },
      { label: 'D', text: 'Tipe IV' },
      { label: 'E', text: 'Tender Terbuka' },
    ],
    correctLabel: 'A',
    fastTrick: 'SE-K-OR-POK: SE = Sendiri -> Tipe I!',
    explanation:
      'Swakelola Tipe I direncanakan, dilaksanakan, dan diawasi langsung oleh K/L/PD penanggung jawab anggaran sendiri.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },
  {
    id: 'kemenkeu-11',
    category: 'SKB_KEMENKEU',
    subtopic: 'Swakelola Tipe IV (Kelompok Masyarakat)',
    frYear: 'FR 2023-2024',
    patternName: 'Pola 4 Tipe Swakelola PBJ',
    mnemonic: 'SE-K-OR-POK = Tipe I Sendiri, Tipe II K/L Lain, Tipe III Ormas, Tipe IV Pokmas',
    type: 'mcq',
    prompt:
      'Program pembangunan saluran irigasi mikro dan lumbung pangan desa didanai APBN, diusulkan serta dilaksanakan langsung oleh Gabungan Kelompok Tani / Kelompok Masyarakat setempat di bawah pengawasan dinas terkait. Bentuk pengadaan ini termasuk Swakelola:',
    options: [
      { label: 'A', text: 'Tipe I' },
      { label: 'B', text: 'Tipe II' },
      { label: 'C', text: 'Tipe III' },
      { label: 'D', text: 'Tipe IV' },
      { label: 'E', text: 'Seleksi Umum' },
    ],
    correctLabel: 'D',
    fastTrick: 'SE-K-OR-POK: Kelompok Masyarakat / Poktan = POK -> Swakelola Tipe IV!',
    explanation:
      'Swakelola Tipe IV direncanakan oleh K/L/PD atau berdasarkan usulan Kelompok Masyarakat, dan dilaksanakan serta diawasi oleh Kelompok Masyarakat pelaksana.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul FR Kemenkeu Core',
  },

  // ======================== CAATS & AI (4 SOAL) ========================
  {
    id: 'caats-1',
    category: 'CAATS',
    subtopic: 'Deteksi Conflict of Interest (Cross-Table Join)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pemilihan Teknik CAATs (4 Jurus Audit Data)',
    mnemonic: 'CAATS-4 = JOIN (Afiliasi), GAP (Hilang), DUP (Ganda), BENFORD (Digit Manipulasi)',
    type: 'mcq',
    prompt:
      'Kamu mengaudit 250.000 baris transaksi penyaluran program pangan nasional menggunakan CAATs untuk mendeteksi indikasi benturan kepentingan (pegawai/PPK diam-diam terafiliasi dengan vendor penyedia). Langkah penyaringan data awal yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Uji Hukum Benford pada kolom nilai kontrak' },
      { label: 'B', text: 'Gap Analysis pada nomor urut SP2D' },
      { label: 'C', text: 'Cross-Table Matching (Join) antara tabel master vendor dan tabel SDM pegawai berdasarkan nomor rekening, NPWP, atau alamat yang dinormalisasi' },
      { label: 'D', text: 'Stratifikasi nilai transaksi ke dalam lima kelompok nominal' },
      { label: 'E', text: 'Menghitung rata-rata harga satuan per provinsi' },
    ],
    correctLabel: 'C',
    fastTrick: 'Pakai CAATS-4: Afiliasi tersembunyi vendor-pegawai selalu dicari lewat JOIN (rekening, NPWP, alamat, nomor telepon).',
    explanation:
      'Cross-table matching secara otomatis menyaring seluruh populasi vendor terhadap data pegawai untuk mengungkap kesamaan identitas finansial atau domisili.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul CAATs & AI',
  },
  {
    id: 'caats-2',
    category: 'CAATS',
    subtopic: 'Benford Law & Prinsip Red Flag',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pemilihan Teknik CAATs (4 Jurus Audit Data)',
    mnemonic: 'CAATS-4 = JOIN (Afiliasi), GAP (Hilang), DUP (Ganda), BENFORD (Digit Manipulasi)',
    type: 'mcq',
    prompt:
      'Pada pengujian CAATs terhadap 50.000 klaim biaya distribusi bahan pangan menggunakan Hukum Benford (Benford Law), auditor mendapati digit pertama "8" dan "9" muncul sebesar 38% dari total transaksi, jauh di atas ekspektasi alami (~9,7%). Kesimpulan audit awal yang paling tepat adalah:',
    options: [
      { label: 'A', text: 'Data terbukti 100% merupakan tindak pidana korupsi dan langsung ditetapkan tersangka' },
      { label: 'B', text: 'Muncul red flag kuat indikasi manipulasi atau pemecahan angka tepat di bawah ambang persetujuan sehingga perlu pengujian substantif lanjutan' },
      { label: 'C', text: 'Hukum Benford menyatakan angka 8 dan 9 memang seharusnya paling dominan' },
      { label: 'D', text: 'Auditor tidak perlu memeriksa dokumen fisik karena hasil statistik sudah final' },
      { label: 'E', text: 'Data tersebut pasti bebas dari kecurangan' },
    ],
    correctLabel: 'B',
    fastTrick: 'Pakai CAATS-4: BENFORD mendeteksi anomali digit buatan manusia (1 alami ~30%, 9 ~4,6%), tetapi hasilnya adalah RED FLAG awal, BUKAN vonis pidana final.',
    explanation:
      'Dalam distribusi Benford alami, digit 1 muncul ~30,1% sedangkan digit 8 (~5,1%) dan 9 (~4,6%). Lonjakan tajam digit tinggi menandakan red flag manipulasi di bawah threshold.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul CAATs & AI',
  },
  {
    id: 'caats-3',
    category: 'CAATS',
    subtopic: 'Gap Analysis (Deteksi Dokumen Hilang)',
    frYear: 'FR 2023-2025',
    patternName: 'Pola Pemilihan Teknik CAATs (4 Jurus Audit Data)',
    mnemonic: 'CAATS-4 = JOIN (Afiliasi), GAP (Hilang), DUP (Ganda), BENFORD (Digit Manipulasi)',
    type: 'mcq',
    prompt:
      'Auditor ingin menguji apakah ada nomor urut kuitansi penerimaan PNBP yang sengaja dihilangkan (dihapus) oleh kasir sehingga setoran tidak masuk ke kas negara. Teknik CAATs yang paling tepat digunakan adalah:',
    options: [
      { label: 'A', text: 'Duplicate Detection' },
      { label: 'B', text: 'Gap Analysis (Analisis Celah Nomor Urut)' },
      { label: 'C', text: 'Regression Forecasting' },
      { label: 'D', text: 'Cross-Table Join SDM' },
      { label: 'E', text: 'Sentiment Analysis' },
    ],
    correctLabel: 'B',
    fastTrick: 'Pakai CAATS-4: Nomor urut melompat/hilang = GAP (celah). Pembayaran kembar = DUP.',
    explanation:
      'Gap analysis memeriksa kelengkapan sekuens nomor dokumen (kuitansi, faktur, BAST, SP2D) untuk mendeteksi transaksi yang dihapus atau disembunyikan.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul CAATs & AI',
  },
  {
    id: 'caats-4',
    category: 'CAATS',
    subtopic: 'SQL Split-Purchase & Duplicate Grouping',
    frYear: 'FR 2024-2025',
    patternName: 'Pola Pemilihan Teknik CAATs (4 Jurus Audit Data)',
    mnemonic: 'CAATS-4 = JOIN (Afiliasi), GAP (Hilang), DUP (Ganda), BENFORD (Digit Manipulasi)',
    type: 'mcq',
    prompt:
      'Untuk mendeteksi indikasi pemecahan paket pengadaan barang berulang (di bawah batas Pengadaan Langsung Rp200 juta) pada tabel transaksi PBJ menggunakan SQL, kombinasi klausa penyaringan yang paling relevan adalah:',
    options: [
      { label: 'A', text: 'WHERE nilai_kontrak > 500000000 ORDER BY nama_vendor' },
      { label: 'B', text: 'WHERE nilai_kontrak BETWEEN 150000000 AND 200000000 GROUP BY vendor_id, satker_id, bulan HAVING COUNT(*) >= 3' },
      { label: 'C', text: 'SELECT DISTINCT vendor_id FROM transaksi_pbj LIMIT 10' },
      { label: 'D', text: 'DELETE FROM transaksi_pbj WHERE nilai_kontrak < 200000000' },
      { label: 'E', text: 'SELECT AVG(nilai_kontrak) FROM transaksi_pbj' },
    ],
    correctLabel: 'B',
    fastTrick: 'Split-purchase/DUP berulang cirinya: nominal mepet batas Rp200 jt + berulang ke vendor & satker sama -> BETWEEN + GROUP BY + HAVING COUNT.',
    explanation:
      'Penyaringan rentang nominal tepat di bawah threshold lalu pengelompokan per vendor, satker, dan periode waktu menyingkap pola pemecahan paket berulang.',
    sourceFormat: 'STARTER',
    sourceName: 'Modul CAATs & AI',
  },

  // ======================== ANKI CLOZE ACTIVE RECALL (8 KARTU) ========================
  {
    id: 'cloze-1',
    category: 'CLOZE',
    subtopic: 'Standar Audit Intern',
    frYear: 'FR 2021-2024',
    patternName: 'Kartu Recall Standar Audit',
    mnemonic: 'AAIPI terbitkan SAIPI',
    type: 'cloze',
    prompt: 'Standar ukuran mutu minimal pelaksanaan audit intern pemerintah di Indonesia disebut {{c1::SAIPI}}.',
    options: [],
    clozeAnswers: ['SAIPI', 'Standar Audit Intern Pemerintah Indonesia'],
    clozeHint: 'Singkatan 5 huruf, diterbitkan AAIPI',
    fastTrick: 'AAIPI menerbitkan SAIPI (Standar Audit Intern Pemerintah Indonesia).',
    explanation: 'SAIPI menjadi pedoman mutu minimal pelaksanaan audit intern bagi seluruh APIP termasuk BPKP.',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
  {
    id: 'cloze-2',
    category: 'CLOZE',
    subtopic: 'Regulasi SPIP',
    frYear: 'FR 2021-2024',
    patternName: 'Kartu Recall Dasar Hukum SPIP',
    mnemonic: 'SPIP = PP 60/2008 (Li-Pe-Ke-In-Pe)',
    type: 'cloze',
    prompt: 'Peraturan Pemerintah yang mengatur Sistem Pengendalian Intern Pemerintah (SPIP) adalah {{c1::PP Nomor 60 Tahun 2008}}.',
    options: [],
    clozeAnswers: ['PP Nomor 60 Tahun 2008', 'PP 60 Tahun 2008', 'PP 60/2008'],
    clozeHint: 'PP tahun 2008',
    fastTrick: 'Ingat angka keramat SPIP: 60 / 2008 (5 unsur pengendalian).',
    explanation: 'PP 60/2008 memuat 5 unsur SPIP: Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi & Komunikasi, dan Pemantauan.',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
  {
    id: 'cloze-3',
    category: 'CLOZE',
    subtopic: 'Pengadaan Barang/Jasa',
    frYear: 'FR 2023-2024',
    patternName: 'Kartu Recall Pelaku PBJ',
    mnemonic: 'PPK = Spek, HPS, Kontrak | Pokja = Pilih Penyedia',
    type: 'cloze',
    prompt: 'Pejabat PBJ yang berwenang menetapkan spesifikasi teknis, HPS, dan menandatangani kontrak adalah {{c1::PPK}}.',
    options: [],
    clozeAnswers: ['PPK', 'Pejabat Pembuat Komitmen'],
    clozeHint: 'Singkatan 3 huruf',
    fastTrick: 'PPK = Penentu Spek, HPS, Kontrak. Pokja = Pemilihan Penyedia.',
    explanation: 'Pejabat Pembuat Komitmen (PPK) bertanggung jawab sejak persiapan pengadaan hingga serah terima hasil pekerjaan (BAST).',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
  {
    id: 'cloze-4',
    category: 'CLOZE',
    subtopic: 'Swakelola PBJ',
    frYear: 'FR 2023-2024',
    patternName: 'Kartu Recall Swakelola',
    mnemonic: 'SE-K-OR-POK (I Sendiri, II K/L, III Ormas, IV Pokmas)',
    type: 'cloze',
    prompt: 'Pelaksanaan swakelola PBJ yang dikerjakan oleh Organisasi Kemasyarakatan (Ormas) termasuk Swakelola {{c1::Tipe III}}.',
    options: [],
    clozeAnswers: ['Tipe III', 'Tipe 3', 'III', '3'],
    clozeHint: 'SE-K-OR-POK',
    fastTrick: 'Urutan Swakelola: I = Sendiri, II = K/L lain, III = Ormas, IV = Pokmas.',
    explanation: 'Swakelola Tipe III direncanakan dan diawasi K/L penanggung jawab anggaran dan dilaksanakan oleh Ormas pelaksana swakelola.',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
  {
    id: 'cloze-5',
    category: 'CLOZE',
    subtopic: 'CAATs Statistik',
    frYear: 'FR 2023-2025',
    patternName: 'Kartu Recall Benford Law',
    mnemonic: 'Benford: Digit 1 ~30%, Digit 9 ~4,6%',
    type: 'cloze',
    prompt: 'Hukum statistik yang digunakan dalam CAATs untuk mendeteksi manipulasi digit pertama angka transaksi adalah {{c1::Benford Law}}.',
    options: [],
    clozeAnswers: ["Benford's Law", 'Benford Law', 'Hukum Benford'],
    clozeHint: 'Nama hukum distribusi digit pertama',
    fastTrick: 'Digit 1 alami ~30,1%, digit 9 alami ~4,6%.',
    explanation: 'Hukum Benford mendeteksi anomali distribusi angka pada data akuntansi, klaim, dan pengadaan berskala besar.',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
  {
    id: 'cloze-6',
    category: 'CLOZE',
    subtopic: 'Batas Pengadaan Langsung PBJ (Perpres 46/2025)',
    frYear: 'FR 2024-2025',
    patternName: 'Kartu Recall Threshold PBJ Terbaru',
    mnemonic: 'K-4, B-2, L-2, Konsul-1',
    type: 'cloze',
    prompt: 'Sesuai Perpres No. 46 Tahun 2025, batas maksimal Pengadaan Langsung Pekerjaan Konstruksi adalah paling banyak {{c1::Rp400 juta}}.',
    options: [],
    clozeAnswers: ['Rp400 juta', '400 juta', 'Rp400.000.000', '400000000'],
    clozeHint: 'Naik dari aturan lama Rp200 juta',
    fastTrick: 'K-4 (Konstruksi 400 jt), B-2 (Barang 200 jt), L-2 (Jasa Lainnya 200 jt), Konsul-1 (Konsultansi 100 jt).',
    explanation: 'Perpres 46/2025 menaikkan ambang Pengadaan Langsung Pekerjaan Konstruksi dari Rp200 juta menjadi Rp400 juta.',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
  {
    id: 'cloze-7',
    category: 'CLOZE',
    subtopic: 'Fraud Diamond',
    frYear: 'FR 2023-2024',
    patternName: 'Kartu Recall Fraud Diamond',
    mnemonic: 'POR-C = Pressure, Opportunity, Rationalization, Capability',
    type: 'cloze',
    prompt: 'Elemen keempat yang ditambahkan Wolfe dan Hermanson dalam Fraud Diamond selain Pressure, Opportunity, dan Rationalization adalah {{c1::Capability}}.',
    options: [],
    clozeAnswers: ['Capability', 'Kapabilitas'],
    clozeHint: 'Kemampuan/posisi pelaku menembus kontrol',
    fastTrick: 'Triangle = POR, Diamond = POR-C (Capability).',
    explanation: 'Capability menekankan bahwa pelaku fraud besar harus memiliki wewenang, kecerdasan, dan kemampuan mengabaikan kontrol.',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
  {
    id: 'cloze-8',
    category: 'CLOZE',
    subtopic: 'Opini BPK',
    frYear: 'FR 2021-2024',
    patternName: 'Kartu Recall Opini Disclaimer',
    mnemonic: 'Wa-Wa-Ti-Ti (Bukti dibatasi = TMP)',
    type: 'cloze',
    prompt: 'Apabila auditor BPK dibatasi ruang lingkupnya sehingga tidak memperoleh bukti pemeriksaan yang cukup, opini yang diberikan adalah {{c1::TMP}}.',
    options: [],
    clozeAnswers: ['TMP', 'Tidak Menyatakan Pendapat', 'Disclaimer'],
    clozeHint: 'Singkatan 3 huruf / Disclaimer',
    fastTrick: 'Salah saji luas = TW; Bukti kurang/dibatasi = TMP.',
    explanation: 'Opini Tidak Menyatakan Pendapat (Disclaimer) diberikan saat bukti audit yang cukup dan tepat tidak dapat diperoleh.',
    sourceFormat: 'ANKI',
    sourceName: 'Starter Anki Cloze BPKP/Kemenkeu',
  },
];

const CATEGORY_ORDER: Record<UniversalQuestion['category'], number> = {
  TWK: 1,
  TIU: 2,
  TKP: 3,
  SKB_BPKP: 4,
  SKB_KEMENKEU: 5,
  CAATS: 6,
  CLOZE: 7,
  TOEFL_LISTENING: 8,
  TOEFL_STRUCTURE: 9,
  TOEFL_READING: 10,
  UMUM: 11,
};

const SESSION_1_QUESTIONS: UniversalQuestion[] = [
  ...BASE_STARTER_QUESTIONS.filter((q) => q.category !== 'CLOZE'),
  ...SKD_EXPANSION_QUESTIONS,
  ...SKB_EXPANSION_QUESTIONS,
].map((q) => ({ ...q, examSet: 1 as const }));

const CLOZE_STARTER_QUESTIONS: UniversalQuestion[] = BASE_STARTER_QUESTIONS.filter(
  (q) => q.category === 'CLOZE'
);

export const STARTER_QUESTIONS: UniversalQuestion[] = [
  ...SESSION_1_QUESTIONS,
  ...SKD_SESSION_2_QUESTIONS,
  ...SKB_SESSION_2_QUESTIONS,
  ...SKD_SESSION_3_QUESTIONS,
  ...SKB_SESSION_3_QUESTIONS,
  ...SKD_SESSION_4_QUESTIONS,
  ...SKB_SESSION_4_QUESTIONS,
  ...SKD_SESSION_5_QUESTIONS,
  ...TIU_2026_EXPANSION_QUESTIONS,
  ...PRACTICE_VISUAL_QUESTIONS,
  ...CLOZE_STARTER_QUESTIONS,
]
  .map((q) => {
    const curated = STARTER_QUESTION_LEVELS[q.id] ?? inferCognitiveLevel(q);
    return {
      ...q,
      difficultyLevel: q.difficultyLevel ?? curated.difficultyLevel,
      bloomCode: q.bloomCode ?? curated.bloomCode,
    };
  })
  .sort((a, b) => {
    const setDiff = (a.examSet ?? 99) - (b.examSet ?? 99);
    if (setDiff !== 0) return setDiff;
    return CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category];
  });
