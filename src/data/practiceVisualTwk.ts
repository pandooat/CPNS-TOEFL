import type { UniversalQuestion } from '../types/question';

const PRACTICE_VISUAL_SOURCE = 'Bank Latihan Visual HOTS 2026';
const PRACTICE_VISUAL_FR_YEAR = 'Latihan Visual HOTS 2026';

/**
 * 20 Soal Latihan Visual HOTS CPNS 2026 TWK:
 * - 10 Soal Bela Negara (pv-2026-bela-1 .. pv-2026-bela-10): 2A, 2B, 2C, 2D, 2E
 * - 10 Soal Integritas (pv-2026-int-1 .. pv-2026-int-10): 2A, 2B, 2C, 2D, 2E
 * Setiap soal dilengkapi explanationVisual kind: 'concept_map' tanpa huruf opsi.
 */
export const PRACTICE_VISUAL_TWK: UniversalQuestion[] = [
  // ======================== BELA NEGARA (10 SOAL: pv-2026-bela-1 .. pv-2026-bela-10) ========================
  {
    id: 'pv-2026-bela-1',
    category: 'TWK',
    subtopic: 'Bela Negara - Ketahanan Siber & Kedaulatan Data Pemerintahan',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Pertahanan Nir-Militer Ruang Siber & Kedaulatan Sistem Pemerintahan',
    mnemonic: 'SIBER BERDAULAT = Zero-Trust + Audit CSIRT-BSSN + Kelola Data di Yurisdiksi RI',
    type: 'mcq',
    prompt:
      'Sebuah dinas pengelola pajak dan retribusi daerah mengintegrasikan aplikasi layanannya dalam ekosistem Sistem Pemerintahan Berbasis Elektronik (SPBE). Di tengah proses migrasi, pengelola menemukan upaya peretasan kredensial administrator melalui rekayasa sosial sekaligus tawaran integrasi gratis dari penyedia analitik luar negeri yang mensyaratkan penyalinan basis data wajib pajak ke server di luar wilayah Indonesia. Langkah paling tepat sebagai wujud bela negara menghadapi ancaman non-militer digital tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Menerima tawaran penyedia analitik luar negeri tersebut demi efisiensi anggaran sambil meminta perjanjian kerahasiaan secara lisan.',
      },
      {
        label: 'B',
        text: 'Menghentikan seluruh transformasi SPBE dan mengembalikan pencatatan pajak daerah ke buku manual agar bebas dari peretasan.',
      },
      {
        label: 'C',
        text: 'Menerapkan autentikasi berlapis (zero-trust), berkoordinasi dengan Tim Tanggap Insiden Siber (CSIRT) dan BSSN untuk audit keamanan, serta menolak pemindahan basis data wajib pajak ke luar yurisdiksi nasional.',
      },
      {
        label: 'D',
        text: 'Merahasiakan insiden percobaan peretasan kredensial agar reputasi kepala dinas tidak terganggu di hadapan pemerintah pusat.',
      },
      {
        label: 'E',
        text: 'Menyerahkan pengelolaan penuh keamanan jaringan pemerintahan daerah kepada konsultan pihak ketiga tanpa pengawasan internal.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Identifikasi ancaman non-militer ganda: peretasan kredensial SPBE + risiko lepasnya kedaulatan data ke server luar negeri. | Langkah 2: Solusi bela negara digital memadukan penguatan teknis (zero-trust), koordinasi CSIRT-BSSN, dan kedaulatan yurisdiksi data, yaitu Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena menjaga ketahanan siber SPBE dan kedaulatan data perpajakan daerah dari ancaman non-militer digital melalui pengamanan teknis, pelaporan terkoordinasi ke CSIRT-BSSN, serta kepatuhan yurisdiksi penyimpanan data.\n\nDasar Hukum: UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (ancaman non-militer), UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, PP No. 71 Tahun 2019 tentang PSTE, dan Perpres No. 95 Tahun 2018 tentang SPBE.\n\nKonsep Kunci: Kedaulatan data pemerintahan adalah bagian strategis dari pertahanan nir-militer. Penyelenggara Sistem Elektronik (PSE) lingkup publik wajib mengelola, memproses, dan menyimpan sistem serta data elektronik di wilayah Indonesia dengan pengawasan keamanan informasi terukur.\n\nLangkah Analisis:\n1. Percobaan peretasan kredensial melalui rekayasa sosial merupakan ancaman siber nyata yang harus dimitigasi dengan autentikasi multifaktor, prinsip hak akses minimum (zero-trust), dan eskalasi ke CSIRT/BSSN.\n2. Penyalinan basis data wajib pajak ke server luar yurisdiksi berisiko membuka celah spionase ekonomi dan melanggar kewajiban pelindungan data publik.\n3. Tindakan aparatur TI dalam melindungi infrastruktur vital pemerintahan merupakan aktualisasi bela negara sesuai profesi.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena perjanjian lisan tidak memberi perlindungan hukum atas kedaulatan data strategis negara.\n- Opsi B bersifat regresif karena meninggalkan digitalisasi justru menurunkan kualitas layanan dan akuntabilitas publik.\n- Opsi D memperbesar risiko kebocoran sistemik karena insiden siber yang disembunyikan tidak segera ditanggulangi.\n- Opsi E menghilangkan kendali negara atas sistem elektronik publik yang bersifat strategis.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Peta Konsep Ketahanan Siber & Kedaulatan Data',
      subtitle: 'Mitigasi ancaman non-militer pada ekosistem SPBE',
      coreLabel: 'Bela Negara Digital',
      pillars: [
        {
          tag: 'Ancaman Siber',
          title: 'Peretasan & Kebocoran Yurisdiksi',
          detail: 'Rekayasa sosial kredensial admin dan pemindahan data pajak ke server luar negeri mengancam kedaulatan.',
        },
        {
          tag: 'Pertahanan Utama',
          title: 'Zero-Trust, CSIRT-BSSN & Data Lokal',
          detail: 'Terapkan autentikasi berlapis, audit bersama CSIRT-BSSN, dan pertahankan basis data publik di yurisdiksi RI.',
          highlight: true,
        },
        {
          tag: 'Dampak Strategis',
          title: 'Keberlanjutan Layanan Publik',
          detail: 'Menjaga integritas fiskal daerah, kepercayaan warga, dan kedaulatan infrastruktur informasi vital.',
        },
      ],
      legalBasis: 'UU 23/2019 PSDN · UU 27/2022 PDP · PP 71/2019 PSTE',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-2',
    category: 'TWK',
    subtopic: 'Bela Negara - Sishankamrata & Komponen Pertahanan (UU 23/2019)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Pembedaan Peran Komponen Utama, Cadangan & Pendukung dalam Sishankamrata',
    mnemonic: 'UTAMA = TNI (Siap Tempur) | CADANGAN = Komcad (Mobilisasi Presiden + DPR) | PENDUKUNG = SDA/Sarpras/Warga',
    type: 'mcq',
    prompt:
      'Dalam simulasi kesiapsiagaan kontinjensi pertahanan negara di kawasan kepulauan strategis, pemerintah memetakan unsur: (1) prajurit TNI lintas matra yang bersiaga penuh menjaga kedaulatan, (2) aparatur sipil dan warga negara terlatih yang telah lulus pelatihan dasar kemiliteran secara sukarela dan siap dimobilisasi saat darurat, serta (3) armada kapal logistik niaga, rumah sakit rujukan, dan cadangan bahan bakar nasional. Berdasarkan UU No. 23 Tahun 2019 tentang PSDN, pengelompokan dan mekanisme pengerahan yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Unsur (1) adalah Komponen Utama, unsur (2) adalah Komponen Cadangan yang hanya dapat dimobilisasi oleh Presiden dengan persetujuan DPR, dan unsur (3) adalah Komponen Pendukung yang meningkatkan kekuatan komponen lainnya.',
      },
      {
        label: 'B',
        text: 'Unsur (1) dan (2) sama-sama berstatus Komponen Utama aktif harian, sedangkan unsur (3) dapat dimobilisasi langsung oleh gubernur setempat.',
      },
      {
        label: 'C',
        text: 'Unsur (2) adalah Komponen Pendukung yang wajib melaksanakan operasi tempur mandiri sepanjang tahun di wilayah perbatasan.',
      },
      {
        label: 'D',
        text: 'Unsur (3) merupakan Komponen Cadangan logistik yang secara otomatis mengambil alih komando pertahanan saat ancaman hibrida terjadi.',
      },
      {
        label: 'E',
        text: 'Unsur (1), (2), dan (3) seluruhnya berada dalam status mobilisasi aktif permanen tanpa memerlukan ketetapan Presiden maupun persetujuan DPR.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Petakan 3 komponen UU 23/2019: (1) TNI = Komponen Utama, (2) Warga terlatih sukarela = Komponen Cadangan, (3) Kapal/RS/BBM = Komponen Pendukung. | Langkah 2: Cek syarat krusial: mobilisasi Komcad HANYA oleh Presiden dengan persetujuan DPR -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A secara presisi membedakan Komponen Utama, Komponen Cadangan, dan Komponen Pendukung serta mekanisme mobilisasi konstitusionalnya menurut UU No. 23 Tahun 2019.\n\nDasar Hukum: Pasal 30 ayat (2) UUD 1945 serta UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (Pasal 1, Pasal 17, Pasal 28, dan Pasal 41 terkait mobilisasi).\n\nKonsep Kunci: Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) menempatkan TNI sebagai Komponen Utama yang selalu siap melaksanakan tugas pertahanan, Komponen Cadangan sebagai sumber daya nasional yang disiapkan secara sukarela untuk memperbesar kekuatan Komponen Utama melalui mobilisasi, dan Komponen Pendukung sebagai sumber daya yang dapat meningkatkan kekuatan dan kemampuan keduanya.\n\nLangkah Analisis:\n1. Prajurit TNI (unsur 1) merupakan Komponen Utama yang siap digunakan sepanjang waktu untuk mempertahankan kedaulatan dan keutuhan wilayah NKRI.\n2. Warga negara/ASN yang mengikuti pelatihan dasar kemiliteran sukarela (unsur 2) adalah Komponen Cadangan (Komcad); pada masa aktif di luar mobilisasi mereka kembali ke profesi sipil dan hanya dimobilisasi oleh Presiden dengan persetujuan DPR untuk menghadapi ancaman militer dan/atau hibrida.\n3. Armada niaga, rumah sakit, dan cadangan energi (unsur 3) termasuk sarana-prasarana nasional yang menjadi Komponen Pendukung.\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru karena Komcad bukan Komponen Utama aktif harian dan kewenangan mobilisasi bukan di tangan gubernur.\n- Opsi C menukar definisi Komponen Cadangan dengan Komponen Pendukung serta menyalahi sifat tidak aktifnya Komcad saat damai.\n- Opsi D salah karena Komponen Pendukung tidak pernah mengambil alih komando tempur.\n- Opsi E melanggar mekanisme checks and balances mobilisasi oleh Presiden dengan persetujuan DPR.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Arsitektur 3 Komponen Sishankamrata',
      subtitle: 'Pembagian peran strategis menurut UU No. 23 Tahun 2019',
      coreLabel: 'Sishankamrata (UU 23/2019)',
      pillars: [
        {
          tag: 'Komponen Utama',
          title: 'TNI (Siap Tempur Penuh)',
          detail: 'Kekuatan inti pertahanan negara yang selalu siap menjaga kedaulatan dan keutuhan NKRI.',
        },
        {
          tag: 'Komponen Cadangan',
          title: 'Komcad (Sukarela & Terlatih)',
          detail: 'Memperbesar kekuatan Komponen Utama; hanya dimobilisasi Presiden dengan persetujuan DPR saat darurat.',
          highlight: true,
        },
        {
          tag: 'Komponen Pendukung',
          title: 'Warga, SDA & Sarpras Nasional',
          detail: 'Fasilitas medis, logistik, energi, dan profesi sipil yang meningkatkan daya dukung pertahanan.',
        },
      ],
      legalBasis: 'Pasal 30 ayat (2) UUD 1945 · UU No. 23 Tahun 2019 PSDN',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-3',
    category: 'TWK',
    subtopic: 'Bela Negara - Lima Nilai Dasar Bela Negara dalam Dilema Layanan Publik',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Pembedaan Presisi Lima Nilai Dasar Bela Negara pada Situasi Dilematis',
    mnemonic: '5 NILAI BN = Cinta Tanah Air, Sadar Berbangsa, Setia Pancasila, RELA BERKORBAN (Dahulukan Negara), Kemampuan Awal',
    type: 'mcq',
    prompt:
      'Menjelang puncak arus mudik dan lonjakan layanan kesehatan nasional, seorang ASN koordinator layanan darurat mendapat jadwal cuti keluarga yang telah direncanakan jauh hari. Ketika terjadi gangguan operasional mendadak yang membuat tim piket kekurangan personel kunci, ia dengan sukarela menunda jadwal cutinya, membantu koordinasi posko hingga situasi terkendali, dan memastikan warga tetap terlayani tanpa menuntut kompensasi di luar ketentuan. Di antara lima nilai dasar Bela Negara, nilai yang paling spesifik tercermin dari inti keputusan tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Cinta Tanah Air karena berfokus pada pelestarian kekayaan alam dan penggunaan produk buatan dalam negeri.',
      },
      {
        label: 'B',
        text: 'Setia pada Pancasila sebagai Ideologi Negara karena menuntut penyusunan regulasi berbasis musyawarah mufakat.',
      },
      {
        label: 'C',
        text: 'Kemampuan Awal Bela Negara karena menyoroti kebugaran fisik dan penguasaan latihan baris-berbaris.',
      },
      {
        label: 'D',
        text: 'Sadar Berbangsa dan Bernegara semata karena berkaitan dengan kepatuhan membayar iuran jaminan sosial.',
      },
      {
        label: 'E',
        text: 'Rela Berkorban untuk Bangsa dan Negara karena bersedia mendahulukan kepentingan pelayanan publik dan keselamatan masyarakat di atas kepentingan pribadi secara tulus.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Tangkap konflik utamanya: kepentingan pribadi (cuti keluarga terjadwal) vs kepentingan bangsa/layanan darurat warga, lalu ia memilih mendahulukan publik tanpa pamrih. | Langkah 2: Mengorbankan waktu/kenyamanan pribadi demi kepentingan umum = Rela Berkorban untuk Bangsa dan Negara (Pilihan E).',
    explanation:
      'Inti Jawaban: Pilihan E tepat karena esensi dilema pada soal adalah kesediaan mengorbankan waktu, kenyamanan, dan kepentingan pribadi demi keberlangsungan layanan publik bagi masyarakat luas.\n\nDasar Hukum: Pasal 7 ayat (3) UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara yang menetapkan 5 nilai dasar Bela Negara.\n\nKonsep Kunci: Lima nilai dasar Bela Negara meliputi: (1) Cinta Tanah Air, (2) Sadar Berbangsa dan Bernegara, (3) Setia pada Pancasila sebagai Ideologi Negara, (4) Rela Berkorban untuk Bangsa dan Negara, dan (5) Kemampuan Awal Bela Negara. Indikator kunci Rela Berkorban adalah bersedia mengorbankan waktu, tenaga, pikiran, dan kenyamanan pribadi untuk kemajuan serta keselamatan bangsa.\n\nLangkah Analisis:\n1. Konflik utama bukan mengenai produk lokal atau pelestarian alam (Cinta Tanah Air), bukan pula soal latihan fisik/psikis (Kemampuan Awal).\n2. Menunda agenda cuti pribadi untuk mengisi kekosongan posko layanan darurat tanpa menuntut imbalan tambahan adalah manifestasi langsung kerelaan berkorban.\n3. Sikap tersebut memperkuat kepercayaan masyarakat bahwa negara selalu hadir dalam situasi krusial.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena Cinta Tanah Air lebih dekat dengan kebanggaan identitas wilayah, pelestarian lingkungan, dan mencintai produk bangsa.\n- Opsi B keliru karena fokus kasus bukan pada penjagaan nilai ideologi terhadap paham menyimpang.\n- Opsi C keliru karena tidak menonjolkan aspek kesiapan jasmani atau pelatihan keterampilan dasar.\n- Opsi D mempersempit makna kasus hanya pada kepatuhan administratif rutin, padahal inti dilemanya adalah pengorbanan kepentingan pribadi.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Pemetaan Lima Nilai Dasar Bela Negara',
      subtitle: 'Membedakan indikator spesifik dalam dilema ASN',
      coreLabel: '5 Nilai Dasar Bela Negara',
      pillars: [
        {
          tag: 'Identitas & Hukum',
          title: 'Cinta Tanah Air & Sadar Berbangsa',
          detail: 'Mencintai wilayah, budaya, produk lokal, serta patuh pada hukum dan hak-kewajiban warga negara.',
        },
        {
          tag: 'Nilai Kunci Kasus',
          title: 'Rela Berkorban untuk Bangsa',
          detail: 'Mendahulukan kepentingan publik di atas kenyamanan atau agenda pribadi secara tulus tanpa pamrih.',
          highlight: true,
        },
        {
          tag: 'Ideologi & Kesiapan',
          title: 'Setia Pancasila & Kemampuan Awal',
          detail: 'Menjadikan Pancasila filter nilai serta menjaga ketangguhan fisik, mental, dan keahlian profesi.',
        },
      ],
      legalBasis: 'Pasal 7 ayat (3) UU No. 23 Tahun 2019 tentang PSDN',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-4',
    category: 'TWK',
    subtopic: 'Bela Negara - Pasal 27 Ayat (3) vs Pasal 30 Ayat (1) UUD 1945',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Analisis Perbedaan Konstitusional Upaya Bela Negara vs Usaha Hankamneg',
    mnemonic: '27(3) = UPAYA Bela Negara (Bab X Warga Negara, Spektrum Luas Non-Fisik/Fisik) | 30(1) = USAHA Hankamneg (Bab XII Sishankamrata)',
    type: 'mcq',
    prompt:
      'Dalam penyusunan kurikulum orientasi CPNS, dua narasumber berdiskusi mengenai landasan konstitusional keikutsertaan warga negara dalam menjaga keutuhan NKRI. Narasumber pertama merujuk Pasal 27 ayat (3) UUD 1945, sedangkan narasumber kedua merujuk Pasal 30 ayat (1) UUD 1945. Analisis ketatanegaraan yang paling akurat untuk membedakan sekaligus menyinergikan kedua pasal tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Pasal 27 ayat (3) hanya berlaku bagi aparatur sipil negara, sedangkan Pasal 30 ayat (1) hanya berlaku bagi anggota TNI dan Polri.',
      },
      {
        label: 'B',
        text: 'Pasal 27 ayat (3) menegaskan hak dan kewajiban setiap warga negara dalam upaya pembelaan negara berspektrum luas termasuk pengabdian non-fisik sesuai profesi, sedangkan Pasal 30 ayat (1) menegaskan hak dan kewajiban dalam usaha pertahanan dan keamanan negara yang dioperasionalkan melalui Sishankamrata.',
      },
      {
        label: 'C',
        text: 'Pasal 27 ayat (3) mengatur kewajiban membayar pajak pertahanan, sedangkan Pasal 30 ayat (1) melarang keterlibatan warga sipil dalam sektor pertahanan.',
      },
      {
        label: 'D',
        text: 'Pasal 30 ayat (1) telah menghapus keberlakuan Pasal 27 ayat (3) sejak Perubahan Kedua UUD 1945 karena keduanya mengatur hal yang bertentangan.',
      },
      {
        label: 'E',
        text: 'Pasal 27 ayat (3) mewajibkan setiap warga negara mengikuti wajib militer aktif selama dua tahun, sedangkan Pasal 30 ayat (1) bersifat sukarela tanpa dasar hukum.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Hafal beda redaksi UUD 1945: Pasal 27(3) = "upaya pembelaan negara" (Bab X, hak-kewajiban warga negara, spektrum luas), Pasal 30(1) = "usaha pertahanan dan keamanan negara" (Bab XII, operasional Sishankamrata). | Langkah 2: Pilih analisis harmonis yang akurat secara teks konstitusi -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B memetakan secara tepat perbedaan redaksi, letak bab, serta hubungan komplementer antara Pasal 27 ayat (3) dan Pasal 30 ayat (1) UUD 1945.\n\nDasar Hukum: Pasal 27 ayat (3) UUD 1945 (Bab X tentang Warga Negara dan Penduduk) dan Pasal 30 ayat (1)-(2) UUD 1945 (Bab XII tentang Pertahanan dan Keamanan Negara), dijabarkan lebih lanjut dalam UU No. 3 Tahun 2002 dan UU No. 23 Tahun 2019.\n\nKonsep Kunci: Keduanya merupakan hak sekaligus kewajiban konstitusional seluruh warga negara. Pasal 27 ayat (3) menjadi payung luas bagi segala bentuk upaya pembelaan negara (termasuk pengabdian profesi sipil, pendidikan, ekonomi, dan budaya), sementara Pasal 30 ayat (1)-(2) menempatkan partisipasi warga dalam kerangka sistem pertahanan dan keamanan rakyat semesta (Sishankamrata) dengan TNI dan Polri sebagai kekuatan utama serta rakyat sebagai kekuatan pendukung.\n\nLangkah Analisis:\n1. Redaksi Pasal 27 ayat (3): "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."\n2. Redaksi Pasal 30 ayat (1): "Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara."\n3. Keduanya tidak saling meniadakan, melainkan saling melengkapi dari payung nilai kebangsaan warga negara hingga sistem kelembagaan pertahanan dan keamanan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena subjek kedua pasal sama-sama seluruh warga negara, bukan dipisah antara ASN dan TNI/Polri.\n- Opsi C salah karena pajak diatur di Pasal 23A dan Pasal 30 justru melibatkan rakyat sebagai kekuatan pendukung.\n- Opsi D keliru karena Pasal 27 ayat (3) justru lahir pada Perubahan Kedua UUD 1945 tahun 2000 dan tetap berlaku penuh bersama Pasal 30.\n- Opsi E salah karena Indonesia tidak menerapkan wajib militer permanen bagi seluruh warga, dan Pasal 30 adalah hak sekaligus kewajiban konstitusional.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Komparasi Konstitusional Bela Negara',
      subtitle: 'Sinergi Pasal 27 ayat (3) dan Pasal 30 ayat (1) UUD 1945',
      coreLabel: 'Hak & Kewajiban Warga Negara',
      pillars: [
        {
          tag: 'Pasal 27 Ayat (3)',
          title: 'Upaya Pembelaan Negara (Bab X)',
          detail: 'Cakupan luas: sikap, perilaku, dan pengabdian fisik maupun non-fisik sesuai profesi setiap warga.',
        },
        {
          tag: 'Sinergi Konstitusi',
          title: 'Saling Melengkapi dalam NKRI',
          detail: 'Menyatukan kesadaran bela negara lintas profesi dengan arsitektur pertahanan keamanan semesta.',
          highlight: true,
        },
        {
          tag: 'Pasal 30 Ayat (1)-(2)',
          title: 'Usaha Hankamneg (Bab XII)',
          detail: 'Operasionalisasi melalui Sishankamrata: TNI dan Polri kekuatan utama, rakyat kekuatan pendukung.',
        },
      ],
      legalBasis: 'Pasal 27 ayat (3) & Pasal 30 ayat (1)-(2) UUD 1945',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-5',
    category: 'TWK',
    subtopic: 'Bela Negara - Ketahanan Pangan & Substitusi Impor UMKM Lokal',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Bela Negara Non-Fisik Melalui Hilirisasi Pangan & Kemandirian UMKM',
    mnemonic: 'SUBSTITUSI IMPOR = Bahan Baku Lokal + Standar Mutu UMKM + Rantai Pasok Domestik Tangguh',
    type: 'mcq',
    prompt:
      'Fluktuasi nilai tukar dan pembatasan ekspor gandum serta bahan baku pangan dari negara pemasok utama membuat banyak UMKM kuliner dan katering sekolah terancam menaikkan harga atau berhenti beroperasi. Merespons kondisi tersebut, seorang ASN pembina industri pangan daerah memfasilitasi kemitraan antara koperasi pengolahan tepung lokal terfermentasi (mocaf) serta produsen kedelai domestik dengan jaringan UMKM pangan, lengkap dengan pendampingan sertifikasi mutu dan keamanan pangan. Langkah tersebut merupakan implementasi bela negara non-fisik karena:',
    options: [
      {
        label: 'A',
        text: 'Menghapus kewenangan badan pangan nasional dalam mengatur cadangan pangan pemerintah pusat.',
      },
      {
        label: 'B',
        text: 'Mewajibkan seluruh masyarakat menutup akses perdagangan lintas negara secara sepihak.',
      },
      {
        label: 'C',
        text: 'Menjadikan UMKM lokal sebagai pengganti komponen utama dalam operasi pertahanan wilayah.',
      },
      {
        label: 'D',
        text: 'Memperkuat daya tahan ekonomi domestik melalui substitusi bahan baku impor dan peningkatan nilai tambah UMKM lokal terhadap gejolak rantai pasok global.',
      },
      {
        label: 'E',
        text: 'Mengutamakan pencitraan produk lokal tanpa perlu memenuhi standar keamanan pangan maupun efisiensi biaya.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Gangguan ekspor gandum global = ancaman non-militer sektor pangan & ekonomi. | Langkah 2: Hilirisasi bahan baku lokal + sertifikasi mutu UMKM mengurangi ketergantungan impor dan menguatkan ketahanan nasional -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D tepat karena kebijakan substitusi bahan baku impor berbasis kemitraan UMKM dan sertifikasi mutu memperkuat ketahanan pangan serta kedaulatan ekonomi nasional menghadapi guncangan global.\n\nDasar Hukum: UU No. 18 Tahun 2012 tentang Pangan (asas kedaulatan dan kemandirian pangan) serta UU No. 23 Tahun 2019 tentang PSDN (bela negara non-fisik menghadapi ancaman berdimensi ekonomi).\n\nKonsep Kunci: Ketahanan ekonomi dan pangan merupakan fondasi ketahanan nasional. Penguatan rantai pasok domestik lewat substitusi impor yang bermutu menekan kerentanan inflasi pangan, menyelamatkan lapangan kerja UMKM, dan menumbuhkan nilai Cinta Tanah Air secara produktif.\n\nLangkah Analisis:\n1. Ketergantungan berlebihan pada bahan baku pangan impor menciptakan kerentanan strategis saat terjadi krisis geopolitik atau fluktuasi kurs.\n2. Menghubungkan produsen bahan baku lokal dengan UMKM olahan menciptakan ekosistem ekonomi sirkular di dalam negeri.\n3. Pendampingan sertifikasi mutu memastikan produk lokal mampu bersaing secara kualitas, bukan sekadar mengandalkan slogan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena pembinaan daerah bersinergi dengan kebijakan ketahanan pangan pusat, bukan menghapusnya.\n- Opsi B keliru karena substitusi impor rasional berbeda dari isolasi perdagangan total.\n- Opsi C salah karena UMKM berada di ranah ketahanan ekonomi non-militer, bukan pengganti TNI.\n- Opsi E bertentangan dengan fakta soal yang justru menekankan pendampingan sertifikasi mutu dan keamanan pangan.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Bela Negara Sektor Pangan & UMKM',
      subtitle: 'Substitusi impor untuk meredam guncangan rantai pasok global',
      coreLabel: 'Kemandirian Pangan Nasional',
      pillars: [
        {
          tag: 'Kerentanan Global',
          title: 'Fluktuasi Kurs & Restriksi Ekspor',
          detail: 'Ketergantungan tinggi pada bahan baku impor membuat biaya produksi UMKM mudah terguncang.',
        },
        {
          tag: 'Strategi Inti',
          title: 'Hilirisasi Bahan Lokal & Mutu UMKM',
          detail: 'Kemitraan produsen mocaf/kedelai domestik dengan UMKM disertai sertifikasi standar keamanan pangan.',
          highlight: true,
        },
        {
          tag: 'Ketahanan Bangsa',
          title: 'Nilai Tambah & Stabilitas Domestik',
          detail: 'Menjaga keterjangkauan pangan, melindungi tenaga kerja lokal, dan memperkuat kedaulatan ekonomi.',
        },
      ],
      legalBasis: 'UU No. 18 Tahun 2012 tentang Pangan · UU No. 23 Tahun 2019 PSDN',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-6',
    category: 'TWK',
    subtopic: 'Bela Negara - Penangkalan Perang Kognitif & Ancaman Hibrida Digital',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Mitigasi Operasi Disinformasi Terkoordinasi (Ancaman Hibrida)',
    mnemonic: 'PERANG KOGNITIF = Lawan dengan Pre-Bunking + Data Terbuka + Kolaborasi Lintas Komunitas',
    type: 'mcq',
    prompt:
      'Sebuah analisis komunikasi publik mendeteksi pola serangan informasi terkoordinasi oleh ribuan akun bot lintas negara yang menyebarkan kabar palsu mengenai kebangkrutan sistem perbankan nasional sekaligus mengadu domba sentimen antarwilayah untuk memicu kepanikan massal (bank run) dan ketidakpercayaan terhadap negara. Fenomena ini dikategorikan sebagai ancaman hibrida berdimensi perang kognitif. Strategi bela negara paling efektif yang semestinya dijalankan pranata humas pemerintahan adalah:',
    options: [
      {
        label: 'A',
        text: 'Membangun komunikasi krisis berbasis data terverifikasi secara cepat, menjalankan edukasi pra-penangkalan (pre-bunking) bersama komunitas lokal, serta berkoordinasi dengan otoritas komunikasi dan siber untuk memutus amplifikasi akun manipulatif.',
      },
      {
        label: 'B',
        text: 'Membuat jaringan akun anonim tandingan untuk menyebarkan kabar balasan yang sama-sama sensasional agar publik beralih perhatian.',
      },
      {
        label: 'C',
        text: 'Memutus akses internet di seluruh wilayah kabupaten dan kota selama sebulan penuh setiap kali muncul rumor di media sosial.',
      },
      {
        label: 'D',
        text: 'Menunggu hingga kepanikan masyarakat mereda sendiri karena setiap klarifikasi resmi dianggap justru membesarkan isu.',
      },
      {
        label: 'E',
        text: 'Meminta seluruh ASN berhenti menggunakan kanal digital resmi instansi agar tidak menjadi sasaran komentar negatif.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Perang kognitif menyasar kepercayaan publik dan kohesi sosial lewat amplifikasi bot & disinformasi. | Langkah 2: Lawan dengan transparansi data cepat, pre-bunking komunitas, dan penindakan teknis bersama otoritas siber -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A memadukan ketangguhan literasi publik (pre-bunking), transparansi data kredibel, dan koordinasi penegakan ruang siber secara proporsional tanpa melanggar prinsip demokrasi informasi.\n\nDasar Hukum: UU No. 23 Tahun 2019 tentang PSDN (ancaman hibrida sebagai keterpaduan ancaman militer dan non-militer/informasi), UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik, serta UU ITE.\n\nKonsep Kunci: Perang kognitif (cognitive warfare) memanfaatkan disinformasi terkoordinasi dan bias emosi publik untuk melumpuhkan stabilitas ekonomi maupun persatuan bangsa tanpa tembakan fisik. Daya tangkal utamanya adalah ketahanan informasi masyarakat dan komunikasi publik negara yang cepat, transparan, dan akurat.\n\nLangkah Analisis:\n1. Kepanikan finansial (bank run) akibat rumor terkoordinasi hanya bisa diredam oleh data resmi yang transparan, cepat, dan mudah dipahami masyarakat awam.\n2. Strategi pre-bunking membekali warga mengenali pola manipulasi bot sebelum terprovokasi sentimen adu domba.\n3. Koordinasi dengan otoritas komunikasi digital dan keamanan siber menghentikan amplifikasi artifisial secara terukur dan sah secara hukum.\n\nAnalisis Opsi & Jebakan:\n- Opsi B melanggar etika komunikasi publik dan justru merusak kredibilitas negara bila ikut menyebarkan konten manipulatif.\n- Opsi C merupakan tindakan tidak proporsional yang melumpuhkan ekonomi digital, layanan kesehatan, dan pendidikan warga.\n- Opsi D membiarkan kekosongan informasi diisi penuh oleh narasi destruktif.\n- Opsi E menyerahkan ruang informasi publik sepenuhnya kepada penyebar disinformasi.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Penangkalan Perang Kognitif & Ancaman Hibrida',
      subtitle: 'Strategi ketahanan informasi di ruang digital publik',
      coreLabel: 'Ketahanan Informasi Nasional',
      pillars: [
        {
          tag: 'Pola Ancaman',
          title: 'Botnet & Manipulasi Emosi',
          detail: 'Disinformasi terkoordinasi memicu kepanikan ekonomi dan polarisasi antarwilayah tanpa agresi fisik.',
        },
        {
          tag: 'Respons Strategis',
          title: 'Data Cepat, Pre-Bunking & Sinergi Siber',
          detail: 'Sajikan klarifikasi berbasis data sah, latih literasi komunitas, dan putus amplifikasi bot bersama otoritas.',
          highlight: true,
        },
        {
          tag: 'Tujuan Akhir',
          title: 'Stabilitas & Kepercayaan Publik',
          detail: 'Menjaga kohesi sosial, ketenangan sistem keuangan, dan wibawa informasi negara yang demokratis.',
        },
      ],
      legalBasis: 'UU 23/2019 PSDN (Ancaman Hibrida) · UU 14/2008 KIP',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-7',
    category: 'TWK',
    subtopic: 'Bela Negara - Pengabdian Profesi ASN di Wilayah 3T & Perbatasan',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Pengabdian Sesuai Profesi sebagai Wujud Kehadiran Negara di Perbatasan',
    mnemonic: '4 JALUR BN (UU 3/2002 & UU 23/2019) = PKn, Latsarmil, TNI, dan PENGABDIAN PROFESI di Beranda NKRI',
    type: 'mcq',
    prompt:
      'Seorang analis pertanahan dan penyuluh hukum ASN yang ditempatkan di kecamatan perbatasan darat berinisiatif membuka layanan jemput bola pencatatan hak tanah ulayat serta kepemilikan identitas kependudukan warga desa terpencil agar masyarakat memperoleh kepastian hukum dan terlindungi dari praktik klaim ilegal lintas batas. Berdasarkan UU No. 3 Tahun 2002 dan UU No. 23 Tahun 2019, tindakan ASN tersebut paling tepat dikategorikan sebagai bentuk keikutsertaan bela negara melalui:',
    options: [
      {
        label: 'A',
        text: 'Pelatihan dasar kemiliteran secara wajib bagi seluruh pegawai instansi pertanahan.',
      },
      {
        label: 'B',
        text: 'Pengabdian sebagai prajurit TNI secara sukarela untuk tugas patroli patok batas negara.',
      },
      {
        label: 'C',
        text: 'Pengabdian sesuai dengan profesi yang memperkuat kehadiran hukum negara dan kedaulatan wilayah di kawasan perbatasan.',
      },
      {
        label: 'D',
        text: 'Pendidikan kewarganegaraan formal tingkat perguruan tinggi melalui perkuliahan tatap muka.',
      },
      {
        label: 'E',
        text: 'Mobilisasi komponen cadangan bersenjata pada masa darurat sipil di daerah perbatasan.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Identifikasi pelakunya (analis pertanahan & penyuluh hukum ASN) dan aksinya (layanan kepastian hak tanah & adminduk warga perbatasan). | Langkah 2: Menjalankan keahlian profesi untuk menjaga kedaulatan & hak warga = Pengabdian Sesuai Profesi -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena layanan jemput bola pertanahan dan penyuluhan hukum di kawasan perbatasan merupakan wujud nyata pengabdian sesuai profesi yang memperkokoh kedaulatan administratif NKRI.\n\nDasar Hukum: Pasal 9 ayat (2) UU No. 3 Tahun 2002 tentang Pertahanan Negara dan Pasal 6 ayat (2) UU No. 23 Tahun 2019 tentang PSDN (empat jalur penyelenggaraan keikutsertaan Bela Negara).\n\nKonsep Kunci: Keikutsertaan warga negara dalam usaha Bela Negara diselenggarakan melalui: (1) pendidikan kewarganegaraan, (2) pelatihan dasar kemiliteran secara wajib, (3) pengabdian sebagai prajurit TNI secara sukarela atau wajib, dan (4) pengabdian sesuai dengan profesi. Pada wilayah 3T dan perbatasan, kepastian hukum atas tanah dan administrasi sipil memperkuat rasa memiliki warga terhadap NKRI.\n\nLangkah Analisis:\n1. Analis pertanahan dan penyuluh hukum bekerja menggunakan kompetensi sipilnya, bukan melalui tugas tempur militer.\n2. Kepastian sertifikasi hak tanah masyarakat adat dan kepemilikan dokumen kependudukan menutup celah penguasaan lahan ilegal di garis batas negara.\n3. Kehadiran pelayanan negara secara proaktif menumbuhkan loyalitas kebangsaan warga di beranda terdepan NKRI.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan E keliru karena kegiatan layanan hukum dan pertanahan tidak memerlukan pelatihan kemiliteran atau mobilisasi bersenjata.\n- Opsi B keliru karena patroli bersenjata merupakan tugas TNI sebagai komponen utama, bukan penyuluh hukum sipil.\n- Opsi D keliru karena konteks kasus adalah aksi pelayanan lapangan profesi ASN, bukan pembelajaran akademik di kelas.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Empat Jalur Keikutsertaan Bela Negara',
      subtitle: 'Aktualisasi profesi ASN di wilayah 3T dan perbatasan',
      coreLabel: 'Bela Negara di Wilayah 3T',
      pillars: [
        {
          tag: 'Jalur Edukasi & Militer',
          title: 'PKn, Latsarmil & Prajurit TNI',
          detail: 'Tiga jalur konstitusional melalui pembinaan kesadaran warga dan kekuatan pertahanan terlatih.',
        },
        {
          tag: 'Jalur Utama ASN',
          title: 'Pengabdian Sesuai Profesi',
          detail: 'Layanan jemput bola hukum dan pertanahan melindungi hak warga adat serta kedaulatan batas negara.',
          highlight: true,
        },
        {
          tag: 'Dampak Kedaulatan',
          title: 'Negara Hadir di Beranda NKRI',
          detail: 'Kepastian dokumen sipil dan agraria menutup celah klaim ilegal sekaligus menumbuhkan kebanggaan NKRI.',
        },
      ],
      legalBasis: 'Pasal 9 ayat (2) UU 3/2002 · Pasal 6 ayat (2) UU 23/2019',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-8',
    category: 'TWK',
    subtopic: 'Bela Negara - Mitigasi Krisis Iklim & Kebencanaan Nasional',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Ketangguhan Ekologis & Adaptasi Iklim sebagai Kemampuan Awal Bela Negara',
    mnemonic: 'KRISIS IKLIM = Ancaman Non-Militer Ekologis -> Mitigasi Tata Ruang + Ekosistem Pesisir = Kemampuan Awal BN',
    type: 'mcq',
    prompt:
      'Kenaikan muka air laut, abrasi ekstrem, dan anomali cuaca hidrometeorologi mengancam permukiman pesisir, pelabuhan logistik, serta lahan pertanian produktif di sejumlah kabupaten pantai utara. Seorang perencana tata ruang daerah bersama dinas lingkungan hidup mengintegrasikan peta risiko iklim ke dalam revisi rencana tata ruang, merehabilitasi sabuk hijau mangrove, dan membangun standar infrastruktur publik adaptif bencana. Ditinjau dari konsepsi Bela Negara, langkah tersebut mencerminkan:',
    options: [
      {
        label: 'A',
        text: 'Penghambatan pertumbuhan investasi properti pesisir yang bertentangan dengan pembangunan nasional.',
      },
      {
        label: 'B',
        text: 'Kewenangan eksklusif lembaga internasional lingkungan hidup sehingga pemerintah daerah cukup menunggu bantuan dana luar negeri.',
      },
      {
        label: 'C',
        text: 'Bentuk mobilisasi militer untuk mengevakuasi seluruh pelabuhan ke kawasan pegunungan.',
      },
      {
        label: 'D',
        text: 'Pemenuhan formalitas administrasi lingkungan tanpa keterkaitan dengan keselamatan dan ketahanan negara.',
      },
      {
        label: 'E',
        text: 'Kemampuan awal bela negara dan cinta tanah air dalam memitigasi ancaman non-militer krisis iklim guna melindungi ruang hidup serta aset vital bangsa.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Krisis iklim dan bencana hidrometeorologi = ancaman non-militer terhadap ruang hidup & infrastruktur vital. | Langkah 2: Tata ruang berbasis risiko + restorasi mangrove = pencegahan proaktif (Kemampuan Awal Bela Negara & Cinta Tanah Air) -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat karena perencanaan tata ruang berbasis risiko iklim dan rehabilitasi mangrove melindungi keselamatan rakyat, kedaulatan ruang pesisir, serta kelangsungan infrastruktur vital dari ancaman non-militer kebencanaan.\n\nDasar Hukum: UU No. 23 Tahun 2019 tentang PSDN (ancaman non-militer berdimensi keselamatan umum dan lingkungan), UU No. 24 Tahun 2007 tentang Penanggulangan Bencana, serta UU No. 32 Tahun 2009 tentang PPLH.\n\nKonsep Kunci: Kemampuan awal bela negara tidak terbatas pada kekuatan fisik individual, melainkan juga mencakup kapasitas intelektual, ketangguhan sistemik, dan kesiapsiagaan mencegah risiko bencana serta kerusakan ekologis. Cinta Tanah Air diwujudkan pula dengan menjaga kelestarian ruang hidup Nusantara bagi generasi mendatang.\n\nLangkah Analisis:\n1. Abrasi ekstrem dan banjir rob mengancam jalur logistik pelabuhan, lumbung pangan, dan keselamatan jutaan warga pesisir.\n2. Rehabilitasi sabuk hijau mangrove merupakan benteng ekologis alami (nature-based solution) yang menurunkan daya rusak gelombang sekaligus menyerap karbon.\n3. Mengunci tata ruang berbasis peta risiko iklim jauh lebih efektif dan hemat biaya negara dibanding sekadar penanganan pascabencana.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena pembangunan yang mengabaikan daya dukung iklim justru memicu kerugian ekonomi berlipat akibat bencana.\n- Opsi B keliru karena perlindungan ruang hidup warga merupakan tanggung jawab konstitusional negara.\n- Opsi C salah karena pendekatan mitigasi iklim bersifat sipil-ekologis, bukan mobilisasi militer.\n- Opsi D keliru karena krisis iklim berdampak langsung pada ketahanan pangan, infrastruktur, dan keselamatan nasional.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Mitigasi Krisis Iklim sebagai Bela Negara',
      subtitle: 'Kesiapsiagaan ekologis melindungi ruang hidup dan aset vital',
      coreLabel: 'Ketangguhan Iklim & Bencana',
      pillars: [
        {
          tag: 'Ancaman Ekologis',
          title: 'Abrasi, Rob & Cuaca Ekstrem',
          detail: 'Mengancam permukiman pesisir, pelabuhan logistik, dan sentra pangan produktif nasional.',
        },
        {
          tag: 'Aksi Proaktif ASN',
          title: 'Tata Ruang Risiko & Sabuk Mangrove',
          detail: 'Wujud kemampuan awal bela negara dan cinta tanah air melalui pencegahan struktural dan ekologis.',
          highlight: true,
        },
        {
          tag: 'Ketahanan Jangka Panjang',
          title: 'Ruang Hidup Aman & Berkelanjutan',
          detail: 'Menekan kerugian fiskal pascabencana sekaligus menjaga keberlanjutan wilayah pesisir NKRI.',
        },
      ],
      legalBasis: 'UU 23/2019 PSDN · UU 24/2007 Penanggulangan Bencana · UU 32/2009 PPLH',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-9',
    category: 'TWK',
    subtopic: 'Bela Negara - Ketahanan Ekonomi Digital & Kedaulatan Transaksi (QRIS/TKDN)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Kedaulatan Sistem Pembayaran Domestik & Penguatan Ekosistem Digital Nasional',
    mnemonic: 'QRIS + GPN + TKDN = Transaksi Efisien di Dalam Negeri + Data Keuangan Terjaga + UMKM Berdaya',
    type: 'mcq',
    prompt:
      'Dalam rangka memperkuat kemandirian ekosistem perdagangan digital daerah, pemerintah kota memfasilitasi ribuan pedagang pasar rakyat dan pelaku ekonomi kreatif agar terhubung dengan standar pembayaran nasional QRIS serta Gerbang Pembayaran Nasional (GPN), sekaligus memprioritaskan perangkat keras kasir dan piranti lunak ber-TKDN dalam belanja pendukung program. Kebijakan terpadu ini memperkuat bela negara di bidang ekonomi digital karena:',
    options: [
      {
        label: 'A',
        text: 'Melarang wisatawan mancanegara berbelanja di pasar lokal agar transaksi hanya berlangsung secara tunai.',
      },
      {
        label: 'B',
        text: 'Menjaga kedaulatan sistem pembayaran domestik, menekan ketergantungan pada infrastruktur transaksi asing, serta memperluas perputaran ekonomi di dalam negeri.',
      },
      {
        label: 'C',
        text: 'Menghapus peran perbankan nasional agar seluruh transaksi publik dikelola langsung oleh dinas perdagangan.',
      },
      {
        label: 'D',
        text: 'Memaksa pelaku usaha kecil beralih ke mata uang digital tak teregulasi demi menghindari pengawasan bank sentral.',
      },
      {
        label: 'E',
        text: 'Membatasi inovasi teknologi finansial sehingga seluruh gerai hanya diperbolehkan memakai satu aplikasi swasta tertentu.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Tangkap kata kunci QRIS, GPN, dan TKDN -> infrastruktur pembayaran & teknologi dalam negeri. | Langkah 2: Tujuannya menjaga kedaulatan transaksi domestik, efisiensi biaya, dan perputaran ekonomi nasional -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena integrasi QRIS, GPN, dan perangkat ber-TKDN menegakkan kedaulatan sistem pembayaran nasional serta mendorong pertumbuhan industri teknologi dan UMKM dalam negeri.\n\nDasar Hukum: UU No. 7 Tahun 2011 tentang Mata Uang, Peraturan Bank Indonesia tentang Gerbang Pembayaran Nasional (GPN) dan QRIS, serta kebijakan P3DN/TKDN berdasarkan UU No. 3 Tahun 2014 tentang Perindustrian.\n\nKonsep Kunci: Di era ekonomi digital, ketergantungan penuh pada jaringan pemrosesan pembayaran asing mengakibatkan aliran keluar biaya transaksi (switching fee) dan rentannya data pola konsumsi nasional. Standar terbuka seperti QRIS (termasuk QRIS lintas batas berbasis mata uang lokal) dan GPN memperkuat kedaulatan finansial sekaligus tetap ramah transaksi internasional.\n\nLangkah Analisis:\n1. Penggunaan GPN dan QRIS memproses transaksi ritel domestik di dalam negeri dengan biaya lebih efisien dan interoperabilitas lintas penyelenggara.\n2. Prioritas perangkat keras dan piranti lunak ber-TKDN menggerakkan industri teknologi lokal agar tidak sekadar menjadi pasar konsumsi.\n3. Keterlibatan pedagang pasar rakyat memastikan transformasi ekonomi digital bersifat inklusif dan menopang ketahanan ekonomi nasional.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena QRIS justru mendukung transaksi lintas batas (cross-border) bagi wisatawan negara mitra dengan penyelesaian mata uang lokal.\n- Opsi C salah karena GPN dan QRIS bekerja dalam ekosistem perbankan dan penyedia jasa pembayaran berizin Bank Indonesia.\n- Opsi D bertentangan dengan prinsip kedaulatan Rupiah sebagai alat pembayaran sah.\n- Opsi E justru terbalik karena QRIS adalah standar pemersatu yang menghilangkan monopoli satu aplikasi saja.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Kedaulatan Ekonomi Digital Nasional',
      subtitle: 'Peran strategis QRIS, GPN, dan perangkat ber-TKDN',
      coreLabel: 'Ketahanan Ekonomi Digital',
      pillars: [
        {
          tag: 'Pembayaran Domestik',
          title: 'QRIS & Gerbang Pembayaran Nasional',
          detail: 'Memproses transaksi ritel di dalam negeri secara interoperabel, efisien, dan terlindungi regulasi BI.',
          highlight: true,
        },
        {
          tag: 'Industri Dalam Negeri',
          title: 'Prioritas Perangkat Ber-TKDN',
          detail: 'Mengarahkan belanja teknologi publik untuk menumbuhkan produsen perangkat keras dan lunak nasional.',
        },
        {
          tag: 'Inklusi Ekonomi',
          title: 'Daya Saing Pasar Rakyat & UMKM',
          detail: 'Memperkuat pencatatan keuangan, akses pembiayaan formal, dan perputaran ekonomi lokal.',
        },
      ],
      legalBasis: 'UU 7/2011 Mata Uang · Regulasi BI (GPN/QRIS) · UU 3/2014 Perindustrian',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-bela-10',
    category: 'TWK',
    subtopic: 'Bela Negara - Diplomasi Budaya & Perlindungan Indikasi Geografis Global',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Soft Power Bela Negara Melalui Diplomasi Budaya & Proteksi HKI Internasional',
    mnemonic: 'SOFT POWER = Indikasi Geografis (Proteksi Hukum) + Gastrodiplomasi & Rumah Budaya (Citra Global)',
    type: 'mcq',
    prompt:
      'Sejumlah komoditas unggulan Nusantara seperti rempah khas kepulauan dan kerajinan logam tradisional memiliki reputasi tinggi di pasar Eropa, namun kerap dipasarkan ulang oleh perantara asing dengan label negara lain sehingga nilai ekonomi dan identitas asalnya hilang. Tim lintas instansi yang terdiri dari analis kekayaan intelektual, atase perdagangan, dan diplomasi budaya kemudian mendaftarkan Indikasi Geografis (IG) internasional, menelusuri asal-usul artefak sejarah di luar negeri, serta menggelar program gastrodiplomasi Indonesia. Sinergi ini merupakan aktualisasi bela negara kontemporer karena:',
    options: [
      {
        label: 'A',
        text: 'Menggantikan fungsi diplomasi politik luar negeri dengan kampanye komersial merek swasta tertentu.',
      },
      {
        label: 'B',
        text: 'Menutup kesempatan kerja sama kebudayaan antarnegara agar warisan Indonesia tidak dipelajari bangsa lain.',
      },
      {
        label: 'C',
        text: 'Memfokuskan anggaran negara semata pada pameran seremonial luar negeri tanpa pelindungan hukum bagi produsen daerah.',
      },
      {
        label: 'D',
        text: 'Menggabungkan pelindungan hukum kekayaan intelektual dan diplomasi budaya (soft power) untuk menjaga jati diri, martabat, serta nilai tambah ekonomi bangsa di kancah global.',
      },
      {
        label: 'E',
        text: 'Mengharuskan seluruh negara pengimpor mengubah sistem hukum dagangnya mengikuti peraturan daerah Indonesia.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Kasus menyatukan proteksi hukum (Indikasi Geografis + pelacakan artefak) dan promosi identitas global (gastrodiplomasi). | Langkah 2: Perpaduan proteksi HKI dan soft power budaya = bela negara kultural-ekonomi di kancah global -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D tepat karena memadukan perlindungan hukum internasional atas Indikasi Geografis dengan diplomasi budaya (soft power) demi mempertahankan jati diri bangsa dan nilai ekonomi bagi produsen Nusantara.\n\nDasar Hukum: Pasal 32 ayat (1) UUD 1945 (pemajuan kebudayaan nasional di tengah peradaban dunia), UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan, dan UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis.\n\nKonsep Kunci: Bela negara di panggung global tidak hanya bersifat defensif, melainkan juga proaktif melalui soft power. Indikasi Geografis melindungi tanda yang menunjukkan daerah asal suatu barang akibat faktor geografis dan keahlian lokal sehingga tidak mudah diklaim pihak lain, sementara gastrodiplomasi dan diplomasi budaya memperkuat posisi tawar Indonesia di dunia.\n\nLangkah Analisis:\n1. Pemasaran ulang komoditas khas dengan label negara lain menggerus hak ekonomi masyarakat penghasil sekaligus menghapus identitas budaya Indonesia.\n2. Pendaftaran Indikasi Geografis memberikan dasar hukum kuat bagi produsen lokal untuk menjaga keaslian dan harga premium di pasar internasional.\n3. Gastrodiplomasi dan pemajuan rumah budaya memperluas pengakuan internasional terhadap kekayaan peradaban Indonesia secara inklusif.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena diplomasi budaya melengkapi diplomasi politik dan ekonomi negara, bukan mempromosikan kepentingan privat semata.\n- Opsi B keliru karena Pasal 32 UUD 1945 justru mendorong kebudayaan Indonesia tampil aktif di tengah peradaban dunia.\n- Opsi C bertentangan dengan fakta soal yang secara tegas mencantumkan pendaftaran Indikasi Geografis.\n- Opsi E keliru karena perlindungan IG internasional ditempuh melalui perjanjian dan mekanisme hukum internasional yang diakui bersama.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Sinergi Soft Power & Proteksi Warisan Bangsa',
      subtitle: 'Bela negara kultural-ekonomi di panggung internasional',
      coreLabel: 'Diplomasi Budaya & HKI Global',
      pillars: [
        {
          tag: 'Proteksi Hukum',
          title: 'Indikasi Geografis Internasional',
          detail: 'Melindungi reputasi asal-usul komoditas khas Nusantara dari klaim label pihak asing.',
        },
        {
          tag: 'Sinergi Soft Power',
          title: 'Proteksi HKI + Gastrodiplomasi',
          detail: 'Memadukan kepastian hukum warisan bangsa dengan promosi budaya untuk martabat dan nilai tambah ekonomi.',
          highlight: true,
        },
        {
          tag: 'Pelestarian Sejarah',
          title: 'Diplomasi Artefak & Rumah Budaya',
          detail: 'Memperkuat posisi tawar peradaban Indonesia di dunia secara terbuka dan bermartabat.',
        },
      ],
      legalBasis: 'Pasal 32 ayat (1) UUD 1945 · UU 5/2017 · UU 20/2016 Merek & IG',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },

  // ======================== INTEGRITAS (10 SOAL: pv-2026-int-1 .. pv-2026-int-10) ========================
  {
    id: 'pv-2026-int-1',
    category: 'TWK',
    subtopic: 'Integritas - Konflik Kepentingan Pengadaan e-Katalog',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Penanganan Benturan Kepentingan pada Pengadaan Barang/Jasa Elektronik',
    mnemonic: 'ADA AFILIASI DI E-KATALOG -> Deklarasi Tertulis + Alihkan/Mundur dari Proses (Jangan Sok Netral Diam-Diam)',
    type: 'mcq',
    prompt:
      'Sebagai Pejabat Pembuat Komitmen (PPK) yang sedang melakukan mini-kompetisi dan negosiasi pengadaan perangkat laboratorium melalui e-Katalog, Anda mendapati salah satu penyedia berperingkat teratas ternyata dimiliki oleh saudara kandung Anda yang juga pernah bekerja sama dalam usaha keluarga beberapa tahun lalu. Meskipun spesifikasi produknya memenuhi syarat dan harganya bersaing, tindakan paling berintegritas sesuai tata kelola pencegahan benturan kepentingan adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap memimpin negosiasi hingga kontrak ditandatangani karena e-Katalog sudah merupakan sistem elektronik terbuka sehingga tidak mungkin ada kecurangan.',
      },
      {
        label: 'B',
        text: 'Langsung menggugurkan penyedia milik saudara kandung Anda secara sepihak tanpa dasar teknis agar Anda terlihat tegas di hadapan auditor.',
      },
      {
        label: 'C',
        text: 'Melanjutkan proses negosiasi secara diam-diam sambil meminta saudara kandung Anda menurunkan harga sedikit di bawah pesaing lainnya.',
      },
      {
        label: 'D',
        text: 'Menyampaikan deklarasi tertulis adanya potensi benturan kepentingan kepada Kuasa Pengguna Anggaran (KPA) dan mengajukan pengalihan penanganan paket pengadaan tersebut kepada pejabat berwenang lain yang independen.',
      },
      {
        label: 'E',
        text: 'Menyarankan saudara kandung Anda meminjam bendera perusahaan milik temannya agar hubungan keluarga tidak muncul pada dokumen penawaran.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Prinsip etika PBJ & benturan kepentingan melarang keterlibatan pejabat yang memiliki afiliasi keluarga, meski lewat e-Katalog. | Langkah 2: Solusi baku tata kelola = deklarasi tertulis (disclosure) + pengalihan/penarikan diri (recusal) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D menerapkan prinsip keterbukaan (disclosure) dan penarikan diri (recusal) sehingga proses pengadaan tetap objektif, akuntabel, serta adil bagi seluruh penyedia tanpa melanggar hak usaha warga negara.\n\nDasar Hukum: Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah (etika menghindari dan mencegah pertentangan kepentingan) serta PermenPANRB No. 37 Tahun 2012 tentang Pedoman Umum Penanganan Benturan Kepentingan.\n\nKonsep Kunci: Integritas pengadaan menuntut independensi dalam kenyataan (in fact) maupun dalam persepsi publik (in appearance). Sistem e-Katalog tidak otomatis menghapus benturan kepentingan apabila pejabat pengambil keputusan negosiasi memiliki relasi afiliasi keluarga dengan penyedia.\n\nLangkah Analisis:\n1. Hubungan saudara kandung dan riwayat usaha keluarga menciptakan potensi benturan kepentingan langsung pada tahap evaluasi dan negosiasi.\n2. Melaporkan secara tertulis kepada KPA dan mengalihkan wewenang paket terkait menjaga objektivitas keputusan sekaligus melindungi reputasi instansi dari temuan audit.\n3. Penyedia tetap dinilai secara objektif oleh pejabat pengganti yang tidak memiliki afiliasi.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena transparansi kanal digital tidak menghapus kewajiban deklarasi benturan kepentingan personal.\n- Opsi B melanggar prinsip persaingan usaha sehat dan keadilan karena menggugurkan peserta tanpa alasan teknis yang sah.\n- Opsi C merupakan persekongkolan informasi harga yang mencederai integritas pengadaan.\n- Opsi E justru mendorong praktik pinjam bendera ilegal untuk menyamarkan benturan kepentingan.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Penanganan Benturan Kepentingan e-Katalog',
      subtitle: 'Menjaga independensi nyata dan persepsi publik dalam PBJ',
      coreLabel: 'Tata Kelola Konflik Kepentingan',
      pillars: [
        {
          tag: 'Identifikasi Risiko',
          title: 'Afiliasi Keluarga & Usaha',
          detail: 'Relasi saudara kandung dengan penyedia memicu potensi bias pada tahap negosiasi dan penetapan.',
        },
        {
          tag: 'Prosedur Integritas',
          title: 'Deklarasi Tertulis & Pengalihan',
          detail: 'Laporkan benturan kepentingan kepada KPA dan alihkan paket ke pejabat pengadaan yang independen.',
          highlight: true,
        },
        {
          tag: 'Jaminan Keadilan',
          title: 'Objektif & Persaingan Sehat',
          detail: 'Semua penyedia tetap dinilai setara sesuai mutu dan harga tanpa intervensi personal.',
        },
      ],
      legalBasis: 'Perpres 16/2018 jo. 12/2021 PBJ · PermenPANRB 37/2012',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-2',
    category: 'TWK',
    subtopic: 'Integritas - Gratifikasi Terselubung & Kewajiban Lapor 30 Hari Kerja',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Penanganan Gratifikasi Non-Tunai yang Terlanjur Diterima di Rumah',
    mnemonic: 'TERLANJUR DITERIMA DI RUMAH -> JANGAN DIPAKAI + DOKUMENTASI + LAPOR UPG/KPK <= 30 HARI KERJA (Pasal 12C)',
    type: 'mcq',
    prompt:
      'Saat Anda sedang bertugas di luar kota, sebuah asosiasi kontraktor infrastruktur yang proyeknya sedang Anda awasi mengirimkan parsel eksklusif berisi perangkat elektronik dan surat undangan fasilitas perjalanan keluarga ke rumah Anda, lalu diterima oleh anggota keluarga karena mengira itu kiriman dinas. Setibanya di rumah dan mengetahui isi kiriman tersebut, langkah berintegritas dan sesuai ketentuan hukum yang wajib Anda ambil adalah:',
    options: [
      {
        label: 'A',
        text: 'Menggunakan perangkat elektronik tersebut untuk menunjang pekerjaan kantor agar dianggap tetap bermanfaat bagi kepentingan negara.',
      },
      {
        label: 'B',
        text: 'Menjaga keutuhan barang tanpa menggunakannya, menolak fasilitas perjalanan keluarga tersebut, mendokumentasikan bukti pengiriman, serta melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) atau KPK paling lambat 30 hari kerja sejak diterima.',
      },
      {
        label: 'C',
        text: 'Menyerahkan parsel tersebut kepada panitia acara sosial lingkungan secara diam-diam tanpa laporan tertulis agar tidak merepotkan unit pengawas.',
      },
      {
        label: 'D',
        text: 'Menyimpan barang tersebut terlebih dahulu dan baru melaporkannya pada akhir masa proyek agar hubungan kerja dengan asosiasi tetap harmonis.',
      },
      {
        label: 'E',
        text: 'Menganggap pemberian itu bukan gratifikasi karena dikirim ke alamat rumah pribadi dan diterima oleh anggota keluarga, bukan di kantor.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Parsel perangkat elektronik & fasilitas perjalanan keluarga dari objek pengawasan = gratifikasi terlarang (Pasal 12B UU Tipikor), meski diterima keluarga di rumah. | Langkah 2: Jangan dipakai + lapor UPG/KPK maksimal 30 hari kerja (Pasal 12C) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena mematuhi mekanisme hukum pelaporan gratifikasi yang tidak dapat ditolak langsung di tempat, dengan menjaga keutuhan barang dan melaporkannya maksimal 30 hari kerja ke KPK atau melalui UPG instansi.\n\nDasar Hukum: Pasal 12B dan Pasal 12C UU No. 20 Tahun 2001 tentang Perubahan atas UU Pemberantasan Tindak Pidana Korupsi serta Peraturan KPK No. 2 Tahun 2019 tentang Pelaporan Gratifikasi.\n\nKonsep Kunci: Gratifikasi dalam arti luas meliputi uang, barang, rabat, komisi, tiket perjalanan, fasilitas penginapan, perjalanan wisata, maupun fasilitas lain, baik diterima langsung oleh pegawai maupun melalui anggota keluarga. Pelaporan maksimal 30 hari kerja sejak tanggal penerimaan menggugurkan ancaman pidana sebagaimana diatur Pasal 12C.\n\nLangkah Analisis:\n1. Lokasi penerimaan (di rumah pribadi) maupun perantara (anggota keluarga) tidak menghapus keterkaitan pemberian dengan kewenangan pengawasan jabatan.\n2. Barang wajib dijaga utuh dan tidak boleh dimanfaatkan sebelum ada penetapan status kepemilikan dari KPK.\n3. Pelaporan resmi ke UPG (maksimal 10 hari kerja untuk diteruskan) atau langsung ke KPK (maksimal 30 hari kerja) memberikan kepastian hukum dan integritas.\n\nAnalisis Opsi & Jebakan:\n- Opsi A adalah jebakan rasionalisasi "untuk keperluan kantor", padahal memakai barang gratifikasi tetap melanggar ketentuan pengendalian gratifikasi.\n- Opsi C keliru karena menyumbangkan sendiri tanpa pelaporan resmi tidak menghapus status penerimaan gratifikasi secara hukum.\n- Opsi D melampaui batas waktu wajib 30 hari kerja dan berpotensi menjadi delik pidana.\n- Opsi E adalah kesalahpahaman klasik karena gratifikasi kepada keluarga inti yang berkaitan dengan jabatan tetap wajib dilaporkan.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Alur Hukum Pengendalian Gratifikasi',
      subtitle: 'Prosedur wajib saat pemberian terlanjur diterima di luar kantor',
      coreLabel: 'Kepatuhan Pasal 12B & 12C',
      pillars: [
        {
          tag: 'Cakupan Luas',
          title: 'Barang, Fasilitas & Jalur Keluarga',
          detail: 'Parsel elektronik dan perjalanan wisata dari pihak terkait jabatan tetap gratifikasi meski dikirim ke rumah.',
        },
        {
          tag: 'Tindakan Wajib',
          title: 'Utuh, Tolak Fasilitas & Lapor <= 30 HK',
          detail: 'Jangan gunakan barang, dokumentasikan bukti, dan laporkan ke UPG atau KPK maksimal 30 hari kerja.',
          highlight: true,
        },
        {
          tag: 'Perlindungan Hukum',
          title: 'Penetapan Status oleh KPK',
          detail: 'Pelaporan tepat waktu menggugurkan ancaman pidana suap dan menjaga independensi pengawasan.',
        },
      ],
      legalBasis: 'Pasal 12B & 12C UU 20/2001 Tipikor · Perkom KPK 2/2019',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-3',
    category: 'TWK',
    subtopic: 'Integritas - Keberanian Moral & Whistleblowing System (WBS)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Penolakan Perintah Tidak Sah & Pelaporan Terlindungi via WBS',
    mnemonic: 'PERINTAH SPPD FIKTIF -> Tolak Tegas & Santun + Amankan Bukti Sah + Lapor Kanal WBS Resmi',
    type: 'mcq',
    prompt:
      'Seorang staf pengelola keuangan kegiatan diminta oleh atasan langsungnya untuk menerbitkan tiga lembar kuitansi perjalanan dinas fiktif dan memotong 20 persen honor narasumber kegiatan sosialisasi dengan dalih untuk "dana taktis koordinasi unit". Saat staf tersebut mempertanyakan dasar aturannya, atasan menyiratkan bahwa penolakan dapat menghambat persetujuan izin belajarnya. Respons yang paling mencerminkan keberanian moral dan integritas prosedural adalah:',
    options: [
      {
        label: 'A',
        text: 'Memenuhi perintah tersebut kali ini saja demi mengamankan izin belajar sambil menyimpan catatan pribadi sebagai pembelaan bila nanti diaudit.',
      },
      {
        label: 'B',
        text: 'Menolak menandatangani dokumen, namun tidak melaporkan praktik pemotongan honor tersebut agar suasana kerja di ruangan tetap nyaman.',
      },
      {
        label: 'C',
        text: 'Merekam percakapan internal lalu menyebarkannya ke akun gosip media sosial agar atasan segera mendapat tekanan publik.',
      },
      {
        label: 'D',
        text: 'Meminta rekan kerja magang menandatangani kuitansi fiktif tersebut agar nama Anda tidak tercantum pada berkas pertanggungjawaban.',
      },
      {
        label: 'E',
        text: 'Menolak perintah tidak sah tersebut secara tegas dan profesional, mendokumentasikan bukti autentik secara tertib, serta melaporkannya melalui saluran resmi Whistleblowing System (WBS) APIP atau KPK yang menjamin perlindungan pelapor.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Kewajiban taat pada atasan HANYA berlaku untuk perintah kedinasan yang sah; SPPD fiktif & pemotongan honor adalah pelanggaran hukum. | Langkah 2: Tolak tegas + kumpulkan bukti autentik + laporkan via saluran WBS resmi terlindungi -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E menyatukan keberanian moral menolak perintah yang melanggar hukum dengan kecerdasan prosedural memanfaatkan saluran Whistleblowing System (WBS) yang melindungi kerahasiaan pelapor.\n\nDasar Hukum: PP No. 94 Tahun 2021 tentang Disiplin PNS (kewajiban menaati perintah kedinasan yang sah), PP No. 43 Tahun 2018 tentang Peran Serta Masyarakat dalam Pemberantasan Tipikor, serta UU No. 31 Tahun 2014 tentang Perlindungan Saksi dan Korban.\n\nKonsep Kunci: Keberanian dalam integritas berarti teguh menolak penyimpangan meski menghadapi tekanan hierarki atau ancaman karier. Namun keberanian harus diimbangi tata kelola bukti dan kanal resmi (WBS Inspektorat/APIP/KPK) agar penindakan sah secara hukum dan pelapor terlindungi dari retaliasi.\n\nLangkah Analisis:\n1. Perintah membuat kuitansi SPPD fiktif dan pemotongan honor narasumber bukan perintah kedinasan yang sah karena memenuhi unsur perbuatan melawan hukum dan kerugian keuangan negara.\n2. Dalih "dana taktis unit" tidak dibenarkan dalam prinsip akuntabilitas APBN/APBD.\n3. Pelaporan lewat WBS menyediakan enkripsi identitas, tindak lanjut audit forensik oleh APIP/KPK, serta jaminan perlindungan terhadap sanksi balasan yang sewenang-wenang.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena mengikuti perintah melanggar hukum tetap membuat pelaksana turut bertanggung jawab secara pidana maupun administratif.\n- Opsi B membiarkan praktik korupsi terus berlangsung terhadap hak narasumber dan uang negara.\n- Opsi C melanggar etika penanganan dokumen negara, membuka risiko pelaku menghilangkan bukti, dan tidak menjamin perlindungan hukum pelapor.\n- Opsi D merupakan tindakan tidak bertanggung jawab yang justru menjerumuskan rekan lain dalam pelanggaran hukum.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Keberanian Moral & Jalur WBS Resmi',
      subtitle: 'Menghadapi perintah melanggar hukum dari atasan langsung',
      coreLabel: 'Integritas Anti-Retaliasi',
      pillars: [
        {
          tag: 'Batas Kepatuhan',
          title: 'Hanya Taat Perintah Sah',
          detail: 'SPPD fiktif dan pemotongan honor berdalih dana taktis melanggar hukum keuangan negara.',
        },
        {
          tag: 'Langkah Tepat',
          title: 'Tolak, Dokumentasi & Lapor WBS',
          detail: 'Tolak secara profesional, simpan bukti autentik, dan laporkan lewat kanal WBS APIP atau KPK.',
          highlight: true,
        },
        {
          tag: 'Jaminan Sistem',
          title: 'Kerahasiaan & Perlindungan Pelapor',
          detail: 'WBS menjaga identitas pelapor dari retaliasi karier sekaligus memastikan tindak lanjut audit sah.',
        },
      ],
      legalBasis: 'PP 94/2021 Disiplin PNS · PP 43/2018 · UU 31/2014 LPSK',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-4',
    category: 'TWK',
    subtopic: 'Integritas - Kejujuran Serapan Anggaran & Penolakan BAST Fiktif',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Akuntabilitas Realisasi Belanja Negara Menjelang Tutup Tahun Anggaran',
    mnemonic: 'BAST WAJIB RIIL = Bayar Sesuai Prestasi Fisik (Pasal 21 UU 1/2004), Dilarang Fiktif Demi Serapan 100%',
    type: 'mcq',
    prompt:
      'Pada minggu terakhir bulan Desember, progres fisik pekerjaan renovasi gedung layanan publik baru mencapai 65 persen akibat keterlambatan material konstruksi. Karena khawatir peringkat serapan anggaran satuan kerja turun pada evaluasi akhir tahun, seorang pejabat struktural mendesak PPK segera menandatangani Berita Acara Serah Terima (BAST) 100 persen agar seluruh sisa pembayaran cair sebelum tutup kas, sementara kekurangan pekerjaan dijanjikan diselesaikan diam-diam pada bulan Februari. Tindakan yang paling tepat mencerminkan integritas pengelolaan keuangan negara adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak penandatanganan BAST 100 persen sebelum prestasi pekerjaan selesai riil, memproses pembayaran hanya sesuai progres fisik terverifikasi, serta menempuh mekanisme pemberian kesempatan penyelesaian atau adendum sesuai regulasi perbendaharaan negara.',
      },
      {
        label: 'B',
        text: 'Menandatangani BAST 100 persen dengan syarat penyedia menitipkan cek jaminan pribadi di laci kantor hingga Februari.',
      },
      {
        label: 'C',
        text: 'Mencairkan seluruh sisa dana lalu memindahkannya ke rekening penampungan pribadi panitia agar anggaran tidak hangus kembali ke kas negara.',
      },
      {
        label: 'D',
        text: 'Menaikkan angka progres fisik di berita acara menjadi 90 persen sebagai jalan tengah agar peringkat serapan tetap terlihat baik.',
      },
      {
        label: 'E',
        text: 'Meminta konsultan pengawas mengganti tanggal pemeriksaan lapangan menjadi akhir Januari agar BAST tetap dapat dicairkan penuh di bulan Desember.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Prinsip Pasal 21 UU 1/2004 (Perbendaharaan Negara): pembayaran atas beban APBN/APBD TIDAK BOLEH dilakukan sebelum barang/jasa diterima! | Langkah 2: Tolak BAST fiktif, bayar sesuai progres riil, tempuh mekanisme regulasi perbendaharaan -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A menegakkan kejujuran akuntabilitas keuangan negara dan prinsip prestasi riil sehingga tidak terjadi pembayaran fiktif yang merugikan negara maupun memalsukan laporan kinerja.\n\nDasar Hukum: Pasal 21 ayat (1) UU No. 1 Tahun 2004 tentang Perbendaharaan Negara (pembayaran atas beban APBN/APBD tidak boleh dilakukan sebelum barang dan/atau jasa diterima) serta regulasi pelaksanaan anggaran akhir tahun (PMK tentang Langkah-Langkah Akhir Tahun).\n\nKonsep Kunci: Serapan anggaran yang tinggi bukan tujuan yang membenarkan pemalsuan dokumen negara. BAST fiktif merupakan pelanggaran integritas berat sekaligus celah kerugian keuangan negara apabila penyedia wanprestasi di tahun berikutnya.\n\nLangkah Analisis:\n1. Pengujian lapangan menunjukkan progres fisik baru 65 persen, sehingga secara faktual belum ada serah terima pekerjaan 100 persen.\n2. Membayar hanya sesuai prestasi fisik terverifikasi atau menggunakan skema resmi jaminan bank/pemberian kesempatan lintas tahun sesuai PMK menjaga legalitas belanja dan keamanan uang negara.\n3. Kejujuran capaian akhir tahun juga menjadi dasar evaluasi perencanaan proyek agar lebih realistis pada periode berikutnya.\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru karena cek jaminan pribadi di laci kantor tidak sah menurut hukum perbendaharaan dan tidak menghapus pemalsuan BAST.\n- Opsi C merupakan pelanggaran berat pengelolaan kas negara (rekening penampungan non-resmi).\n- Opsi D dan E merupakan bentuk rekayasa dokumen resmi (backdating dan mark-up progres) yang melanggar nilai jujur dan hukum pidana.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Integritas Serapan Anggaran Akhir Tahun',
      subtitle: 'Prinsip pembayaran berbasis prestasi riil melawan BAST fiktif',
      coreLabel: 'Akuntabilitas Belanja Negara',
      pillars: [
        {
          tag: 'Tekanan Klasik',
          title: 'Kejar Target Serapan 100%',
          detail: 'Desakan menerbitkan BAST penuh meski progres fisik baru 65% memicu risiko kerugian negara.',
        },
        {
          tag: 'Standar Integritas',
          title: 'Tolak BAST Fiktif & Bayar Riil',
          detail: 'Verifikasi prestasi aktual dan gunakan mekanisme resmi perbendaharaan akhir tahun atau adendum.',
          highlight: true,
        },
        {
          tag: 'Kepatuhan Fiskal',
          title: 'Uang Negara Terlindungi',
          detail: 'Menjaga kebenaran laporan kinerja serta mencegah temuan audit dan pelanggaran Pasal 21 UU 1/2004.',
        },
      ],
      legalBasis: 'Pasal 21 ayat (1) UU No. 1 Tahun 2004 tentang Perbendaharaan Negara',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-5',
    category: 'TWK',
    subtopic: 'Integritas - Penerapan 9 Nilai Antikorupsi KPK dalam Dilema Pelayanan',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Analisis Aplikatif Dimensi Sikap 9 Nilai Antikorupsi KPK',
    mnemonic: '9 NILAI KPK = INTI (Ju-Di-Tang) | ETOS (Ma-Ke-Se) | SIKAP (ADIL, BERANI, PEDULI)',
    type: 'mcq',
    prompt:
      'Di ruang tunggu pelayanan bantuan sosial yang padat, seorang ASN melihat rekan seniornya hendak mendahulukan berkas milik kerabatnya melewati puluhan pemohon lain yang sudah antre sejak pagi. ASN tersebut segera mengingatkan rekannya secara tegas namun santun agar mengikuti urutan antrean tanpa pilih kasih, sekaligus berinisiatif menghampiri seorang pemohon lansia penyandang disabilitas di barisan belakang untuk memastikan ia mendapat akses loket prioritas resmi secara gratis. Dalam klasifikasi sembilan nilai antikorupsi KPK, rangkaian perilaku ASN tersebut secara terpadu merepresentasikan dimensi:',
    options: [
      {
        label: 'A',
        text: 'Dimensi Inti semata karena hanya menonjolkan ketepatan jam hadir dan penyusunan laporan tertulis.',
      },
      {
        label: 'B',
        text: 'Dimensi Etos Kerja karena berfokus pada gaya hidup sederhana dan penyelesaian tugas tanpa bantuan orang lain.',
      },
      {
        label: 'C',
        text: 'Dimensi Sikap yang memadukan nilai Adil (menolak hak istimewa kerabat), Berani (menegur penyimpangan rekan senior), dan Peduli (melayani pemohon rentan sesuai prosedur resmi).',
      },
      {
        label: 'D',
        text: 'Dimensi Struktural Birokrasi karena memprioritaskan senioritas pegawai dibandingkan standar operasional layanan.',
      },
      {
        label: 'E',
        text: 'Dimensi Efisiensi Fiskal semata karena bertujuan mengurangi biaya operasional ruang tunggu pelayanan.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Petakan 3 aksi nyata pada kasus: tolak serobot antrean kerabat (= Adil), tegur rekan senior (= Berani), bantu lansia disabilitas ke loket prioritas resmi (= Peduli). | Langkah 2: Adil + Berani + Peduli = Dimensi Sikap dalam 9 nilai KPK -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena ketiga perilaku spesifik dalam skenario tersebut langsung memetakan tiga nilai dalam Dimensi Sikap KPK, yakni Adil, Berani, dan Peduli.\n\nDasar Hukum: Pedoman Pendidikan dan Budaya Antikorupsi KPK (9 Nilai Integritas: Dimensi Inti, Dimensi Etos Kerja, dan Dimensi Sikap) serta UU No. 25 Tahun 2009 tentang Pelayanan Publik (asas kesamaan perlakuan dan fasilitas khusus kelompok rentan).\n\nKonsep Kunci: Sembilan nilai antikorupsi KPK terbagi menjadi 3 kelompok: (1) Inti: Jujur, Disiplin, Tanggung Jawab; (2) Etos Kerja: Kerja Keras, Mandiri, Sederhana; (3) Sikap: Adil, Berani, Peduli. Keadilan dalam pelayanan publik berarti menolak privilese hubungan pribadi sambil tetap memberikan afirmasi resmi bagi kelompok rentan sesuai standar.\n\nLangkah Analisis:\n1. Menolak mendahulukan kerabat rekan kerja menegakkan nilai Adil (setara di hadapan aturan tanpa nepotisme).\n2. Menegur rekan senior yang melanggar aturan secara santun dan tegas menunjukkan nilai Berani membela kebenaran.\n3. Membantu lansia penyandang disabilitas mengakses loket prioritas resmi tanpa pungutan mencerminkan nilai Peduli yang prosedural.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena Dimensi Inti berfokus pada Jujur, Disiplin, dan Tanggung Jawab, bukan tiga nilai sikap yang dominan dalam kasus.\n- Opsi B keliru karena narasi tidak membahas kesederhanaan gaya hidup maupun kemandirian kerja.\n- Opsi D dan E bukan merupakan klasifikasi 9 nilai antikorupsi KPK serta menyimpang dari substansi cerita.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Klasifikasi 9 Nilai Antikorupsi KPK',
      subtitle: 'Pemetaan aksi nyata pada Dimensi Sikap dalam pelayanan publik',
      coreLabel: '9 Nilai Integritas KPK',
      pillars: [
        {
          tag: 'Dimensi Inti',
          title: 'Jujur, Disiplin, Tanggung Jawab',
          detail: 'Fondasi perilaku pribadi yang patuh aturan, jujur pada data, dan menuntaskan amanah jabatan.',
        },
        {
          tag: 'Dimensi Etos Kerja',
          title: 'Kerja Keras, Mandiri, Sederhana',
          detail: 'Semangat produktif, berdikari tanpa ketergantungan tidak sehat, dan hidup bersahaja.',
        },
        {
          tag: 'Dimensi Sikap (Kasus)',
          title: 'Adil, Berani & Peduli',
          detail: 'Tolak nepotisme antrean (Adil), tegur senior (Berani), dan bantu lansia ke loket prioritas resmi (Peduli).',
          highlight: true,
        },
      ],
      legalBasis: '9 Nilai Integritas KPK · UU No. 25 Tahun 2009 Pelayanan Publik',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-6',
    category: 'TWK',
    subtopic: 'Integritas - Netralitas ASN Menghadapi Tekanan Politik Lokal',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Menjaga Independensi Birokrasi dari Politisasi Anggaran & Fasilitas Negara',
    mnemonic: 'NETRAL UU 20/2023 = Tolak Politisasi Bansos & Aset Negara + Lapor Bawaslu/BKN Jika Ada Intimidasi',
    type: 'mcq',
    prompt:
      'Dua bulan menjelang kontestasi pemilihan kepala daerah, seorang camat didatangi perwakilan tim pemenangan calon petahana yang meminta daftar rincian penerima bantuan sosial kecamatan sekaligus peminjaman aula kantor kecamatan dan pengerahan pegawai non-ASN untuk acara deklarasi terselubung bertajuk "silaturahmi pembangunan". Perwakilan tersebut menyiratkan ancaman mutasi ke wilayah terpencil apabila permintaan ditolak. Sikap paling tepat sesuai prinsip netralitas dan integritas ASN adalah:',
    options: [
      {
        label: 'A',
        text: 'Meminjamkan aula kantor kecamatan pada hari libur saja tanpa menyerahkan data penerima bantuan sosial sebagai bentuk kompromi aman.',
      },
      {
        label: 'B',
        text: 'Menyerahkan daftar penerima bantuan sosial secara terbatas karena program tersebut memang berasal dari anggaran daerah sebelumnya.',
      },
      {
        label: 'C',
        text: 'Memenuhi seluruh permintaan dengan syarat spanduk acara tidak mencantumkan foto resmi pasangan calon secara langsung.',
      },
      {
        label: 'D',
        text: 'Mengajukan cuti panjang hingga selesai masa pemungutan suara dan menyerahkan keputusan tersebut kepada staf pelaksana.',
      },
      {
        label: 'E',
        text: 'Menolak dengan tegas dan santun penggunaan data bantuan sosial, fasilitas negara, maupun pengerahan pegawai untuk kepentingan politik praktis, serta mendokumentasikan dan melaporkan indikasi tekanan tersebut melalui mekanisme pengawasan netralitas ASN.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Data bansos, aula kantor, dan pegawai pemerintahan adalah sumber daya negara yang haram dipolitisasi (meski di hari libur atau berkedok silaturahmi). | Langkah 2: Tolak tegas tanpa kompromi + dokumentasi & lapor kanal pengawasan netralitas ASN -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E menjaga prinsip netralitas mutlak birokrasi dengan menolak segala bentuk penyalahgunaan data bansos, aset kantor, dan SDM aparatur untuk kepentingan elektoral sekaligus menempuh perlindungan pengawasan resmi.\n\nDasar Hukum: Pasal 2 huruf f dan Pasal 9 ayat (2) UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (ASN wajib bebas dari pengaruh dan intervensi semua golongan dan partai politik), UU Pemilu/Pilkada tentang larangan penggunaan fasilitas negara untuk kampanye, serta UU No. 27 Tahun 2022 tentang PDP.\n\nKonsep Kunci: Netralitas ASN bukan hanya soal tidak berpose di media sosial, tetapi juga menjaga agar anggaran bantuan sosial, data warga, dan fasilitas negara tidak dijadikan alat kampanye terselubung oleh siapa pun. Ancaman mutasi sewenang-wenang dapat dilaporkan melalui sistem pengawasan sistem merit dan netralitas ASN.\n\nLangkah Analisis:\n1. Daftar penerima bansos mengandung data pribadi warga yang dilindungi hukum dan rawan dipolitisasi sebagai klaim bantuan personal calon.\n2. Aula kantor kecamatan merupakan aset negara yang dilarang digunakan untuk kegiatan kampanye terselubung meskipun digelar di hari libur.\n3. Dokumentasi kronologi dan pelaporan melalui mekanisme pengawasan netralitas (BKN/Inspektorat/Bawaslu) melindungi integritas jabatan camat dari potensi mutasi sewenang-wenang.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan C adalah jebakan kompromi semu karena fasilitas negara tetap dilarang untuk agenda elektoral terselubung pada hari libur sekalipun.\n- Opsi B melanggar netralitas ASN sekaligus melanggar perlindungan data pribadi warga penerima bansos.\n- Opsi D merupakan penghindaran tanggung jawab kepemimpinan yang justru membebankan risiko tekanan politik kepada bawahan.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Benteng Netralitas ASN dari Tekanan Politik',
      subtitle: 'Perlindungan aset negara, data bansos, dan independensi birokrasi',
      coreLabel: 'Netralitas ASN (UU 20/2023)',
      pillars: [
        {
          tag: 'Objek Dilindungi',
          title: 'Data Bansos, Aset & Pegawai',
          detail: 'Sumber daya negara dan data warga tidak boleh dipakai untuk kampanye terselubung meski saat libur.',
        },
        {
          tag: 'Sikap Berintegritas',
          title: 'Tolak Tegas & Lapor Pengawas',
          detail: 'Tolak politisasi tanpa kompromi, catat kronologi tekanan, dan lapor kanal pengawasan netralitas.',
          highlight: true,
        },
        {
          tag: 'Dampak Demokrasi',
          title: 'Layanan Publik Adil & Imparsial',
          detail: 'Menjamin bantuan sosial tetap tepat sasaran dan birokrasi berdiri di atas semua golongan.',
        },
      ],
      legalBasis: 'Pasal 2 & Pasal 9 ayat (2) UU No. 20 Tahun 2023 tentang ASN',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-7',
    category: 'TWK',
    subtopic: 'Integritas - Diskresi Administrasi Sah vs Penyalahgunaan Wewenang',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Pembedaan Tegas Diskresi (UU 30/2014) vs Abuse of Power',
    mnemonic: 'DISKRESI SAH = Tujuan Kepentingan Umum + Kekosongan/Stagnasi + Tanpa Konflik Kepentingan + Dilaporkan',
    type: 'mcq',
    prompt:
      'Banjir bandang memutus jembatan utama menuju tiga desa terisolasi. Untuk mencegah kelaparan warga, Kepala Dinas A mengambil keputusan darurat menyewa perahu angkut milik koperasi nelayan setempat sesuai tarif wajar pasar karena petunjuk teknis sewa angkutan air belum diatur dalam pedoman operasional, lalu segera melaporkan dan mempertanggungjawabkannya secara tertulis kepada kepala daerah. Sementara itu, Pejabat B di dinas lain memanfaatkan status tanggap darurat yang sama untuk menunjuk perusahaan milik keluarganya memasok tenda dengan harga 45 persen di atas kewajaran tanpa verifikasi. Perbandingan hukum administrasi yang paling tepat terhadap kedua tindakan tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Tindakan Kepala Dinas A dan Pejabat B sama-sama merupakan penyalahgunaan wewenang karena dilakukan di luar petunjuk teknis rutin.',
      },
      {
        label: 'B',
        text: 'Tindakan Kepala Dinas A memenuhi syarat diskresi administrasi yang sah demi kepentingan umum dan mengatasi stagnasi pemerintahan tanpa konflik kepentingan, sedangkan tindakan Pejabat B adalah penyalahgunaan wewenang (mencampuradukkan wewenang untuk keuntungan pribadi/kelompok).',
      },
      {
        label: 'C',
        text: 'Tindakan Pejabat B tetap sah sebagai diskresi karena dilakukan dalam status tanggap darurat bencana meskipun ada selisih harga 45 persen.',
      },
      {
        label: 'D',
        text: 'Tindakan Kepala Dinas A melanggar hukum karena pejabat pemerintahan tidak pernah diperbolehkan mengambil keputusan saat terjadi kekosongan petunjuk teknis.',
      },
      {
        label: 'E',
        text: 'Kedua tindakan tersebut sepenuhnya dibenarkan oleh UU Administrasi Pemerintahan selama seluruh anggaran darurat terserap cepat.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Cek 4 syarat diskresi sah (Pasal 24 UU 30/2014): sesuai tujuan kepentingan umum, tidak bertentangan hukum, sesuai AUPB, dan TIDAK ADA konflik kepentingan. | Langkah 2: Dinas A = diskresi sah; Pejabat B = konflik kepentingan + mark-up 45% = penyalahgunaan wewenang -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B secara tepat membedakan batas konstitusional antara diskresi administrasi yang sah untuk melayani kepentingan darurat rakyat dan penyalahgunaan wewenang yang bermotif keuntungan pribadi.\n\nDasar Hukum: UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan, khususnya Pasal 17-18 (larangan penyalahgunaan wewenang: melampaui, mencampuradukkan, atau bertindak sewenang-wenang) dan Pasal 22-24 (tujuan dan persyaratan penggunaan diskresi).\n\nKonsep Kunci: Diskresi diberikan hukum agar pemerintahan tidak lumpuh saat menghadapi kekosongan aturan, stagnasi, atau kebutuhan darurat kepentingan umum. Namun diskresi wajib memenuhi Asas-Asas Umum Pemerintahan yang Baik (AUPB), alasan objektif, bebas konflik kepentingan, dan itikad baik. Sebaliknya, memakai kewenangan darurat untuk menguntungkan perusahaan keluarga dengan harga tidak wajar adalah penyalahgunaan wewenang (detournement de pouvoir).\n\nLangkah Analisis:\n1. Kepala Dinas A bertindak karena stagnasi distribusi pangan akibat bencana, memilih tarif wajar pasar, tidak memiliki konflik kepentingan, dan melaporkan tertulis secara akuntabel -> memenuhi Pasal 22 dan 24 UU 30/2014.\n2. Pejabat B menyimpangkan tujuan kewenangan darurat demi memperkaya perusahaan keluarga dengan mark-up 45 persen -> melanggar Pasal 17 dan 18 UU 30/2014 serta berpotensi tindak pidana korupsi.\n3. Pemahaman batas ini mencegah ASN bersikap takut mengambil keputusan sah untuk rakyat sekaligus menutup celah korupsi berbalut "diskresi".\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan D keliru karena menyamakan diskresi sah untuk keselamatan warga dengan penyalahgunaan wewenang.\n- Opsi C dan E berbahaya karena menjadikan status darurat sebagai tameng untuk membenarkan konflik kepentingan dan penggelembungan harga.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Batas Tegas Diskresi Sah vs Penyalahgunaan Wewenang',
      subtitle: 'Parameter hukum administrasi menurut UU No. 30 Tahun 2014',
      coreLabel: 'Etika Penggunaan Wewenang',
      pillars: [
        {
          tag: 'Diskresi Sah (Pasal 22-24)',
          title: 'Atasi Stagnasi & Tanpa Bias',
          detail: 'Demi kepentingan umum, harga wajar, patuh AUPB, bebas konflik kepentingan, dan dilaporkan resmi.',
          highlight: true,
        },
        {
          tag: 'Garis Pemisah',
          title: 'Itikad Baik & Akuntabilitas',
          detail: 'Diskresi bertujuan menyelamatkan layanan publik, bukan membuka celah keuntungan pribadi.',
        },
        {
          tag: 'Abuse of Power (Pasal 17-18)',
          title: 'Mencampuradukkan Wewenang',
          detail: 'Memanfaatkan status darurat untuk menunjuk usaha keluarga dengan mark-up harga tidak wajar.',
        },
      ],
      legalBasis: 'Pasal 17-18 & Pasal 22-24 UU No. 30 Tahun 2014 Administrasi Pemerintahan',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-8',
    category: 'TWK',
    subtopic: 'Integritas - Konsistensi Ucapan-Tindakan & Gaya Hidup Sederhana',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Anti-Flexing, Kesederhanaan Pejabat Publik & Kepatuhan LHKPN',
    mnemonic: 'INTEGRITAS UTUH = Satu Kata & Perbuatan + Hidup Sederhana (Anti-Flexing) + LHKPN Akuntabel',
    type: 'mcq',
    prompt:
      'Seorang pejabat publik secara rutin menyampaikan pidato tentang empati terhadap masyarakat berpenghasilan rendah dan efisiensi belanja negara. Namun pada saat bersamaan, akun media sosial keluarganya kerap memamerkan koleksi tas mewah, jam tangan bernilai ratusan juta rupiah, serta perjalanan wisata eksklusif yang tampak tidak sepadan dengan profil penghasilan resmi jabatan dan sebagian asetnya belum dilaporkan dalam LHKPN. Ditinjau dari nilai integritas aparatur negara, persoalan mendasar dari fenomena tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Sekadar persoalan privasi keluarga yang sama sekali tidak berkaitan dengan etika jabatan maupun kepercayaan publik.',
      },
      {
        label: 'B',
        text: 'Dapat diselesaikan cukup dengan mengganti pengaturan akun media sosial menjadi tertutup tanpa perlu klarifikasi kewajaran harta.',
      },
      {
        label: 'C',
        text: 'Menunjukkan keberhasilan pejabat publik meningkatkan kesejahteraan keluarga sehingga patut ditiru pegawai muda.',
      },
      {
        label: 'D',
        text: 'Mencederai konsistensi antara ucapan dan tindakan, melanggar nilai kesederhanaan serta kepekaan sosial aparatur, sekaligus menimbulkan kecurigaan serius terhadap kepatuhan dan kewajaran profil LHKPN.',
      },
      {
        label: 'E',
        text: 'Hanya menjadi pelanggaran apabila barang mewah tersebut dibeli secara langsung menggunakan kartu kredit dinas di dalam gedung kantor.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Tangkap 3 pelanggaran sekaligus: kontradiksi pidato vs realitas, pamer kemewahan (melanggar nilai Sederhana), dan aset tak masuk LHKPN. | Langkah 2: Integritas = keselarasan kata-perbuatan + hidup sederhana + transparansi harta -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D mengidentifikasi akar masalah secara menyeluruh, yakni ketidakselarasan antara retorika dan perilaku nyata, pelanggaran etika kesederhanaan (anti-flexing), serta masalah akuntabilitas LHKPN.\n\nDasar Hukum: UU No. 28 Tahun 1999 tentang Penyelenggara Negara yang Bersih dan Bebas dari KKN, PP No. 94 Tahun 2021 tentang Disiplin PNS, serta SE MenPANRB dan ketentuan instansi tentang penerapan pola hidup sederhana bagi ASN.\n\nKonsep Kunci: Integritas berasal dari kata integer (utuh), artinya tidak ada celah antara nilai yang diucapkan di depan publik dan perilaku sehari-hari. Gaya hidup sederhana merupakan salah satu dari 9 nilai antikorupsi KPK yang mencegah dorongan perilaku koruptif sekaligus menjaga kepekaan sosial dan kepercayaan warga terhadap institusi negara.\n\nLangkah Analisis:\n1. Kontradiksi antara pidato empati/efisiensi dan perilaku pamer kemewahan meruntuhkan keteladanan serta kepercayaan publik (public trust).\n2. Pola hidup mewah yang tidak selaras dengan profil penghasilan resmi menjadi indikator awal (red flag) untuk pemeriksaan kewajaran kekayaan.\n3. Kelalaian mencantumkan aset signifikan dalam LHKPN melanggar asas transparansi penyelenggara negara.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena perilaku pejabat publik dan keluarga inti dalam memamerkan kekayaan berdampak langsung pada wibawa dan kepercayaan masyarakat terhadap lembaga negara.\n- Opsi B hanya menyembunyikan gejala di media sosial tanpa memperbaiki substansi kejujuran LHKPN dan kesederhanaan hidup.\n- Opsi C dan E meremehkan dampak etis maupun indikasi ketidakwajaran harta penyelenggara negara.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Integritas Utuh & Budaya Hidup Sederhana',
      subtitle: 'Keterkaitan keteladanan, anti-flexing, dan kewajaran LHKPN',
      coreLabel: 'Konsistensi Pejabat Publik',
      pillars: [
        {
          tag: 'Keteladanan Moral',
          title: 'Selaras Ucapan & Perbuatan',
          detail: 'Retorika empati dan efisiensi harus dibuktikan lewat perilaku nyata yang bersahaja tanpa standar ganda.',
          highlight: true,
        },
        {
          tag: 'Etos Antikorupsi',
          title: 'Nilai Sederhana (Anti-Flexing)',
          detail: 'Menjaga kepekaan sosial terhadap masyarakat serta menekan pemicu gaya hidup melampaui penghasilan sah.',
        },
        {
          tag: 'Akuntabilitas Aset',
          title: 'Kepatuhan & Kewajaran LHKPN',
          detail: 'Pelaporan harta secara lengkap dan jujur menjadi instrumen keterbukaan dan pencegahan KKN.',
        },
      ],
      legalBasis: 'UU 28/1999 Penyelenggara Negara · PP 94/2021 · 9 Nilai KPK',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-9',
    category: 'TWK',
    subtopic: 'Integritas - Pemberantasan Pungli & Percaloan (Zona Integritas WBK/WBBM)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Penutupan Celah Pungli Sistemik dalam Pembangunan Zona Integritas',
    mnemonic: 'ANTI PUNGLI WBK/WBBM = Tolak Calo + Digitalisasi Antrean & Non-Tunai + Transparansi Tarif & SLA',
    type: 'mcq',
    prompt:
      'Sebuah unit pelayanan perizinan terpadu sedang membangun Zona Integritas menuju Wilayah Bebas dari Korupsi (WBK) dan Wilayah Birokrasi Bersih dan Melayani (WBBM). Seorang koordinator layanan menemukan fakta bahwa oknum perantara (calo) masih beroperasi di sekitar halaman kantor dan diduga bersekongkol dengan petugas loket menawarkan "jalur percepatan" dengan imbalan tunai di luar tarif resmi. Solusi berintegritas yang paling efektif dan berkelanjutan untuk memutus praktik tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Menindak dan melaporkan oknum terlibat sesuai aturan disiplin, menertibkan praktik percaloan, menerapkan sistem antrean dan pelacakan berkas digital yang transparan, mewajibkan pembayaran retribusi resmi non-tunai langsung ke kas daerah/negara, serta mempublikasikan standar tarif dan waktu layanan secara terbuka.',
      },
      {
        label: 'B',
        text: 'Melegalkan biaya percepatan di loket sebagai kas kesejahteraan pegawai agar tidak lagi dikelola oleh perantara di luar gedung.',
      },
      {
        label: 'C',
        text: 'Memasang spanduk larangan pungutan liar di gerbang kantor tanpa memperbaiki antrean manual maupun menindak oknum petugas loket.',
      },
      {
        label: 'D',
        text: 'Memindahkan sementara petugas loket yang diduga terlibat ke bagian arsip secara diam-diam agar predikat WBK tidak gagal saat penilaian.',
      },
      {
        label: 'E',
        text: 'Meminta pemohon izin yang terburu-buru mengurus sendiri ke rumah pejabat penanda tangan supaya tidak bertemu calo di halaman kantor.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Pungli & calo subur karena 3 celah: interaksi tunai, ketidakpastian waktu/tarif, dan pembiaran oknum. | Langkah 2: Tutup celah secara sistemik (penindakan tegas + antrean/pelacakan digital + bayar non-tunai ke kas negara + SOP transparan) -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A memadukan penegakan disiplin tegas dengan perbaikan sistem (digitalisasi, pembayaran non-tunai langsung ke kas resmi, dan transparansi standar layanan) sebagai fondasi nyata Zona Integritas WBK/WBBM.\n\nDasar Hukum: UU No. 25 Tahun 2009 tentang Pelayanan Publik, PermenPANRB No. 90 Tahun 2021 tentang Pembangunan dan Evaluasi Zona Integritas Menuju WBK dan WBBM, serta Perpres No. 87 Tahun 2016 tentang Satgas Saber Pungli.\n\nKonsep Kunci: Pemberantasan pungutan liar tidak cukup bersifat seremonial. Pendekatan pencegahan korupsi modern meminimalkan pertemuan tatap muka transaksional, menghapus transaksi tunai di loket, membuka status pelacakan berkas real-time, serta menindak tegas kolusi internal.\n\nLangkah Analisis:\n1. Penindakan disiplin terhadap oknum petugas yang bersekongkol memberikan efek jera dan membuktikan keseriusan integritas unit.\n2. Pembayaran non-tunai langsung ke rekening kas negara/daerah menutup celah pemotongan atau pungutan tambahan di luar ketentuan PNBP/retribusi.\n3. Kepastian standar waktu (SLA), pelacakan berkas digital, dan publikasi tarif membuat warga tidak lagi terdorong menggunakan jasa calo.\n\nAnalisis Opsi & Jebakan:\n- Opsi B melanggar hukum karena setiap pungutan layanan publik wajib memiliki dasar peraturan perundang-undangan dan masuk kas negara/daerah, bukan kas pegawai.\n- Opsi C hanya bersifat simbolik tanpa menutup akar persoalan antrean buram dan kolusi.\n- Opsi D merupakan upaya menutupi pelanggaran demi predikat administratif semata.\n- Opsi E justru membuka ruang konflik kepentingan dan pungli baru di luar sistem kantor.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Pembangunan Zona Integritas Bebas Pungli',
      subtitle: 'Strategi sistemik memutus percaloan di loket perizinan terpadu',
      coreLabel: 'Zona Integritas WBK / WBBM',
      pillars: [
        {
          tag: 'Akar Celah Pungli',
          title: 'Transaksi Tunai & Alur Buram',
          detail: 'Ketidakpastian waktu layanan dan kolusi petugas membuka ruang bagi calo menawarkan jalur ilegal.',
        },
        {
          tag: 'Reformasi Sistemik',
          title: 'Tindak Tegas, Digital & Non-Tunai',
          detail: 'Tegakkan sanksi disiplin, digitalisasi antrean-pelacakan, bayar langsung ke kas resmi, dan buka SOP-SLA.',
          highlight: true,
        },
        {
          tag: 'Hasil Layanan',
          title: 'Birokrasi Bersih & Melayani',
          detail: 'Warga memperoleh kepastian biaya dan waktu tanpa perantara sehingga kepercayaan publik meningkat.',
        },
      ],
      legalBasis: 'UU 25/2009 Pelayanan Publik · PermenPANRB 90/2021 · Perpres 87/2016',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
  {
    id: 'pv-2026-int-10',
    category: 'TWK',
    subtopic: 'Integritas - Kerahasiaan Informasi Jabatan & Anti-Kebocoran Tender',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PRACTICE_VISUAL_FR_YEAR,
    patternName: 'Menjaga Rahasia Jabatan dari Permintaan Relasi Personal',
    mnemonic: 'RAHASIA JABATAN (HPS Rinci / Soal Seleksi) = Harga Mati! Tolak Relasi + Jaga Akses + Lapor Upaya Intervensi',
    type: 'mcq',
    prompt:
      'Sebagai anggota sekretariat kelompok kerja pemilihan pengadaan infrastruktur strategis yang memiliki akses terhadap rincian perhitungan Harga Perkiraan Sendiri (HPS) dan dokumen evaluasi sebelum jadwal pengumuman resmi, Anda dihubungi sahabat lama semasa kuliah yang kini bekerja di salah satu perusahaan peserta tender. Ia meminta salinan rincian komponen HPS tersebut secara "rahasia antarsahabat" dengan alasan hanya ingin mencocokkan kewajaran harga tanpa berniat curang. Sikap paling tepat yang mencerminkan integritas dan kepatuhan terhadap kewajiban menjaga rahasia jabatan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengirimkan sebagian angka rincian komponen tanpa kop surat instansi agar tidak mudah dilacak oleh panitia lain.',
      },
      {
        label: 'B',
        text: 'Memberikan kisaran angka secara lisan lewat panggilan telepon pribadi supaya tidak meninggalkan jejak pesan tertulis.',
      },
      {
        label: 'C',
        text: 'Menolak permintaan tersebut secara tegas namun profesional, menjelaskan bahwa rincian perhitungan HPS bersifat rahasia sesuai aturan pengadaan, menjaga keamanan akses dokumen, serta melaporkan indikasi upaya penggalian informasi rahasia tersebut kepada ketua pokja/atasan.',
      },
      {
        label: 'D',
        text: 'Membagikan rincian perhitungan HPS tersebut kepada seluruh peserta tender lewat pesan pribadi agar terasa adil bagi semua pihak.',
      },
      {
        label: 'E',
        text: 'Membiarkan sahabat Anda melihat layar komputer kerja sebentar saat ia berkunjung ke kantor tanpa mengirimkan berkas digital.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Nilai total HPS boleh diumumkan, tetapi RINCIAN perhitungan HPS bersifat RAHASIA! Membocorkannya (tertulis, lisan, atau intip layar) = pelanggaran rahasia jabatan. | Langkah 2: Tolak tegas + jaga akses + laporkan upaya permintaan tidak sah -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C menegakkan kewajiban menjaga rahasia jabatan secara penuh dengan menolak permintaan relasi personal, melindungi keamanan dokumen, dan melaporkannya kepada pimpinan pokja sebagai bentuk pengendalian risiko kecurangan.\n\nDasar Hukum: UU No. 20 Tahun 2023 tentang ASN, PP No. 94 Tahun 2021 tentang Disiplin PNS (kewajiban menyimpan rahasia jabatan), serta Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 tentang PBJ Pemerintah (nilai total HPS bersifat terbuka, sedangkan rincian perhitungan HPS bersifat rahasia).\n\nKonsep Kunci: Menjaga kerahasiaan informasi jabatan merupakan pilar integritas dan keadilan kompetisi publik. Informasi orang dalam (inside information) pada tender atau seleksi ASN yang bocor kepada satu pihak akan merusak persaingan sehat, membuka celah persekongkolan harga (bid rigging), dan berpotensi menimbulkan kerugian negara.\n\nLangkah Analisis:\n1. Rincian komponen perhitungan HPS termasuk informasi yang dikecualikan/rahasia dalam pengadaan pemerintah agar peserta bersaing secara murni berdasarkan efisiensi riilnya.\n2. Relasi persahabatan tidak boleh mengalahkan sumpah jabatan dan kepatuhan regulasi.\n3. Melaporkan adanya upaya penggalian informasi rahasia membantu pokja meningkatkan pengamanan sistem dan mencatat riwayat integritas peserta.\n\nAnalisis Opsi & Jebakan:\n- Opsi A, B, dan E semuanya tetap merupakan pembocoran rahasia jabatan meskipun dilakukan tanpa kop surat, lewat telepon, atau hanya melihat layar.\n- Opsi D keliru besar karena membagikan informasi yang secara hukum bersifat rahasia kepada semua pihak tetap melanggar peraturan pengadaan.',
    explanationVisual: {
      kind: 'concept_map',
      title: 'Kerahasiaan Jabatan & Integritas Tender',
      subtitle: 'Perlindungan informasi rahasia dari intervensi relasi personal',
      coreLabel: 'Pengamanan Rahasia Jabatan',
      pillars: [
        {
          tag: 'Batas Informasi',
          title: 'Total HPS Terbuka, Rincian Rahasia',
          detail: 'Rincian perhitungan HPS dan naskah evaluasi sebelum jadwal resmi wajib dijaga kerahasiaannya.',
        },
        {
          tag: 'Respons Integritas',
          title: 'Tolak Tegas, Amankan & Laporkan',
          detail: 'Tolak permintaan sahabat secara profesional, jaga akses dokumen, dan lapor ke ketua pokja/atasan.',
          highlight: true,
        },
        {
          tag: 'Integritas Pasar',
          title: 'Cegah Persekongkolan (Bid Rigging)',
          detail: 'Menjamin seluruh peserta tender bersaing sehat, setara, dan mencegah kerugian keuangan negara.',
        },
      ],
      legalBasis: 'UU 20/2023 ASN · PP 94/2021 Disiplin PNS · Perpres 16/2018 jo. 12/2021 PBJ',
    },
    sourceFormat: 'STARTER',
    sourceName: PRACTICE_VISUAL_SOURCE,
  },
];
