import type { UniversalQuestion } from '../types/question';

const S5_SOURCE = 'Simulasi Real SKD Sesi 5 (FR 2024-2025 & Kisi-Kisi 2026)';

/**
 * 30 Soal TWK HOTS Sesi 5 (s5-twk-1 .. s5-twk-30)
 * Distribusi kunci seimbang: 6A, 6B, 6C, 6D, 6E.
 * Komposisi resmi BKN:
 * - 6 Nasionalisme (1..6)
 * - 6 Integritas (7..12)
 * - 6 Bela Negara (13..18)
 * - 6 Empat Konsensus Kebangsaan / Pilar Negara (19..24)
 * - 6 Bahasa Indonesia (25..30)
 */
export const SKD_SESSION_5_TWK: UniversalQuestion[] = [
  // ======================== NASIONALISME (6 SOAL: 1..6) ========================
  {
    id: 's5-twk-1',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Nasionalisme (Kebangkitan Nasional 1908 vs Sumpah Pemuda 1928)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Evolusi Kesadaran Kebangsaan & Kolaborasi Lintas Generasi',
    mnemonic: '1908 = Organisasi Modern & Pendidikan | 1928 = Peleburan Kedaerahan Jadi Satu Bangsa',
    type: 'mcq',
    prompt:
      'Dalam forum pembaruan birokrasi nasional, pegawai senior merancang kerangka organisasi dan tata kelola yang terstruktur, sementara pegawai muda dari beragam provinsi menyatukan gerakan lintas daerah tanpa sekat primordial demi target pembangunan bersama. Jika ditarik benang merah sejarah pergerakan nasional, perpaduan karakter tersebut mencerminkan kesinambungan antara Kebangkitan Nasional 1908 dan Sumpah Pemuda 1928 dalam hal:',
    options: [
      {
        label: 'A',
        text: 'Pergeseran dari perjuangan bersenjata gerilya menuju pembentukan partai tunggal negara.',
      },
      {
        label: 'B',
        text: 'Penghapusan seluruh organisasi kedaerahan agar kekuasaan terpusat pada satu wilayah saja.',
      },
      {
        label: 'C',
        text: 'Transformasi dari kesadaran berorganisasi modern dan kemajuan pendidikan menuju persatuan lintas daerah sebagai satu identitas bangsa.',
      },
      {
        label: 'D',
        text: 'Upaya mempertahankan struktur feodal birokrasi kolonial agar stabilitas pemerintahan terjaga.',
      },
      {
        label: 'E',
        text: 'Pembatasan peran generasi muda hanya pada kegiatan kebudayaan tanpa ruang pengambilan keputusan.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Ingat esensi 1908 (Budi Utomo = organisasi modern & pendidikan) lalu 1928 (Sumpah Pemuda = peleburan sekat daerah menjadi satu bangsa). | Langkah 2: Cari opsi yang memadukan keduanya secara kronologis dan inklusif, yaitu Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena merangkum kesinambungan sejarah dari lahirnya kesadaran berorganisasi modern pada 1908 menuju kristalisasi persatuan lintas kedaerahan pada 1928.\n\nKonsep Kunci: Kebangkitan Nasional 1908 (Budi Utomo) menandai awal perjuangan terorganisasi melalui pendidikan dan emansipasi, sedangkan Sumpah Pemuda 1928 menyatukan organisasi pemuda kedaerahan dalam satu tanah air, satu bangsa, dan satu bahasa.\n\nLangkah Analisis:\n1. Peran pegawai senior membangun kerangka organisasi modern paralel dengan semangat 1908 yang menekankan rasionalitas kelembagaan.\n2. Gerakan pegawai muda menanggalkan sekat provinsi paralel dengan ikrar 1928 yang menundukkan ego kedaerahan di bawah identitas Indonesia.\n3. Kolaborasi lintas generasi menjadi wujud aktualisasi nasionalisme yang progresif di tubuh birokrasi modern.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena baik 1908 maupun 1928 tidak melahirkan konsep partai tunggal negara.\n- Opsi B keliru karena Sumpah Pemuda menyatukan keberagaman, bukan memusatkan kekuasaan di satu wilayah.\n- Opsi D dan E bertentangan langsung dengan jiwa emansipasi pergerakan nasional.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-2',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Nasionalisme (Wawasan Nusantara & Kedaulatan Maritim ZEE/ALKI)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Penerapan Wawasan Nusantara dalam Hukum Laut Internasional (UNCLOS 1982)',
    mnemonic: 'LAUT PEMERSATU = Deklarasi Djuanda + UNCLOS 1982 -> ZEE Hak Berdaulat, ALKI Lintas Damai Teratur',
    type: 'mcq',
    prompt:
      'Sebagai negara kepulauan yang diakui konvensi hukum laut internasional, Indonesia menetapkan tiga Alur Laut Kepulauan Indonesia (ALKI) bagi pelayaran internasional sekaligus menindak tegas kapal penangkap ikan asing tanpa izin di Zona Ekonomi Eksklusif (ZEE). Kombinasi kebijakan maritim tersebut paling tepat dijelaskan melalui perspektif Wawasan Nusantara karena:',
    options: [
      {
        label: 'A',
        text: 'Memandang perairan nusantara sebagai penghubung kesatuan wilayah yang menegakkan hak berdaulat atas sumber daya alam sembari tetap menghormati hak lintas damai internasional.',
      },
      {
        label: 'B',
        text: 'Menutup seluruh jalur pelayaran niaga dunia di perairan kepulauan agar tidak ada kapal asing melintas.',
      },
      {
        label: 'C',
        text: 'Menyerahkan pengelolaan perikanan di ZEE kepada perusahaan multinasional demi menghindari sengketa diplomatik.',
      },
      {
        label: 'D',
        text: 'Memperlakukan laut antarpulau sebagai perairan bebas internasional agar biaya patroli maritim berkurang.',
      },
      {
        label: 'E',
        text: 'Menganggap daratan sebagai satu-satunya unsur wilayah negara yang memiliki nilai kedaulatan hukum.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Ingat prinsip Deklarasi Djuanda 1957 & UNCLOS 1982: laut menyatukan pulau, Indonesia punya hak berdaulat SDA di ZEE (200 mil laut), dan tetap membuka koridor ALKI untuk lintas damai. | Langkah 2: Eliminasi opsi ekstrem menutup total (Opsi B) atau melepas hak (Opsi C, D, E) sehingga kunci adalah Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A secara presisi memadukan konsep Wawasan Nusantara dengan rezim hukum negara kepulauan dalam UNCLOS 1982.\n\nDasar Hukum: Deklarasi Djuanda 13 Desember 1957, UU No. 17 Tahun 1985 (ratifikasi UNCLOS 1982), dan Pasal 25A UUD 1945 tentang NKRI sebagai negara kepulauan berciri Nusantara.\n\nLangkah Analisis:\n1. Wawasan Nusantara menempatkan laut bukan sebagai pemisah antarpulau, melainkan sebagai perekat satu kesatuan wilayah politik, ekonomi, sosial, dan pertahanan.\n2. Di ZEE (hingga 200 mil laut), Indonesia memiliki hak berdaulat untuk mengeksplorasi, mengeksploitasi, dan melestarikan sumber daya hayati maupun nonhayati, termasuk menindak pencurian ikan.\n3. Penetapan ALKI I, II, dan III memenuhi kewajiban internasional menjamin hak lintas alur laut kepulauan secara aman, terkendali, dan tidak mengancam kedaulatan.\n\nAnalisis Opsi & Jebakan:\n- Opsi B melanggar kewajiban negara kepulauan dalam UNCLOS 1982 terkait hak lintas alur laut kepulauan.\n- Opsi D mengulang konsep Ordonansi 1939 zaman kolonial yang telah digugurkan Deklarasi Djuanda.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-3',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Nasionalisme (Keteladanan Haji Agus Salim & Diplomasi Kedaulatan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Internalisasi Keteladanan Diplomat Pendiri Bangsa',
    mnemonic: 'AGUS SALIM = Leiden is Lijden (Memimpin Adalah Menderita) + Diplomasi Cerdas & Bersahaja',
    type: 'mcq',
    prompt:
      'Pada masa awal kemerdekaan, Haji Agus Salim memimpin misi diplomatik Indonesia memperoleh pengakuan kedaulatan secara de jure dari Mesir dan negara Liga Arab dengan kecerdasan retorika lintas bahasa serta martabat tinggi, meski kehidupan pribadinya di tanah air tetap bersahaja di rumah kontrakan sederhana. Nilai nasionalisme yang paling relevan diteladani aparatur negara modern dari kiprah beliau adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengutamakan kemewahan protokoler delegasi agar wibawa negara dipandang setara di forum luar negeri.',
      },
      {
        label: 'B',
        text: 'Membatasi penguasaan bahasa asing di lingkungan instansi supaya jati diri lokal tidak luntur.',
      },
      {
        label: 'C',
        text: 'Menghindari forum perundingan internasional karena kedaulatan cukup dipertahankan secara tertutup.',
      },
      {
        label: 'D',
        text: 'Menjadikan jabatan publik sebagai sarana menaikkan status sosial pribadi sekaligus keluarga besar.',
      },
      {
        label: 'E',
        text: 'Memperjuangkan kepentingan dan martabat bangsa lewat kompetensi global serta kesederhanaan hidup yang menempatkan kepemimpinan sebagai pengabdian.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Tangkap dua ciri utama Haji Agus Salim: kompetensi diplomasi global (pengakuan Mesir 1947) + hidup bersahaja ("leiden is lijden"). | Langkah 2: Pilih padanan perilaku ASN yang menyatukan kompetensi global dan pengabdian sederhana, yaitu Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E merangkum inti keteladanan Haji Agus Salim yang dikenal lewat prinsip "leiden is lijden" (memimpin adalah menderita/mengabdi) serta keberhasilan diplomasi cerdas bagi kedaulatan Republik Indonesia.\n\nKonsep Kunci: Misi diplomasi Haji Agus Salim tahun 1947 menghasilkan Perjanjian Persahabatan Indonesia-Mesir yang membuka jalan pengakuan kedaulatan de jure internasional pertama bagi RI.\n\nLangkah Analisis:\n1. Penguasaan sembilan bahasa asing oleh Haji Agus Salim membuktikan bahwa kecakapan global justru menjadi instrumen kuat membela kepentingan nasional.\n2. Gaya hidup bersahaja meskipun menduduki jabatan Menteri Luar Negeri menunjukkan integritas moral bahwa jabatan bukan alat memperkaya diri.\n3. Bagi ASN modern, teladan ini berarti meningkatkan kapasitas profesional berstandar global sambil menjaga kesederhanaan dan fokus pada pelayanan publik.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan D bertentangan langsung dengan prinsip kesederhanaan Haji Agus Salim.\n- Opsi B keliru karena wawasan global dan penguasaan bahasa asing justru memperkuat posisi tawar bangsa.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-4',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Nasionalisme (Nasionalisme Kultural & Pelestarian HAKI Komunal)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Perlindungan Warisan Budaya & Kekayaan Intelektual Komunal',
    mnemonic: 'KIK (Kekayaan Intelektual Komunal) = Inventarisasi Resmi + Pemberdayaan Perajin + Inovasi',
    type: 'mcq',
    prompt:
      'Sebuah motif tenun tradisional dan resep jamu herbal khas komunitas lokal di Indonesia timur mulai diproduksi massal oleh merek luar negeri tanpa mencantumkan asal budaya maupun berbagi manfaat ekonomi. Langkah paling strategis yang mencerminkan nasionalisme kultural untuk merespons persoalan tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Melarang seluruh perajin daerah menjual produk tenun dan jamu kepada pembeli mancanegara.',
      },
      {
        label: 'B',
        text: 'Mencatatkan motif dan pengetahuan tradisional tersebut dalam pangkalan data Kekayaan Intelektual Komunal (KIK) nasional serta membina perajin lokal naik kelas melalui inovasi desain.',
      },
      {
        label: 'C',
        text: 'Mengganti seluruh motif tradisional dengan pola modern internasional agar lebih mudah bersaing di pasar.',
      },
      {
        label: 'D',
        text: 'Membiarkan merek asing memproduksi massal motif tersebut tanpa pencatatan hukum supaya nama daerah cepat dikenal.',
      },
      {
        label: 'E',
        text: 'Menyimpan kain tenun dan catatan jamu secara tertutup di museum tanpa mewariskannya kepada generasi muda.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Masalahnya adalah klaim/eksploitasi warisan budaya tanpa perlindungan hukum & manfaat bagi komunitas. | Langkah 2: Solusi nasionalisme kultural aktif = proteksi hukum KIK/Indikasi Geografis + pemberdayaan perajin lokal, yaitu Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B memadukan perlindungan hukum defensif melalui pencatatan Kekayaan Intelektual Komunal (KIK) dan strategi ofensif berupa peningkatan daya saing perajin lokal.\n\nDasar Hukum: PP No. 56 Tahun 2022 tentang Kekayaan Intelektual Komunal (KIK) serta amanat Pasal 32 ayat (1) UUD 1945 tentang pemajuan kebudayaan nasional.\n\nLangkah Analisis:\n1. Pencatatan Ekspresi Budaya Tradisional (tenun) dan Pengetahuan Tradisional (jamu) pada Pusat Data Nasional KIK menjadi bukti kepemilikan kolektif bangsa Indonesia di tingkat internasional.\n2. Pembinaan dan inovasi desain menjaga warisan budaya tetap hidup secara ekonomi dan diminati generasi muda.\n3. Pendekatan ini melindungi jati diri bangsa secara rasional, bukan melalui isolasi ekstrem.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan E justru mematikan ekosistem ekonomi kreatif perajin lokal.\n- Opsi D berisiko menimbulkan klaim sepihak permanen (misappropriation) oleh pihak luar.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-5',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Nasionalisme (Solidaritas Fiskal Antardaerah & Dana Bagi Hasil)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Solidaritas Fiskal Nasional dalam Sistem Perimbangan Keuangan',
    mnemonic: 'DBH (Penghasil) + DAU/DAK (Pemerataan) = Satu Kesatuan Fiskal NKRI',
    type: 'mcq',
    prompt:
      'Dalam pembahasan perimbangan keuangan pusat dan daerah, sebuah kelompok kepentingan di provinsi kaya sumber daya mineral menuntut 100 persen penerimaan pajak dan royalti tambang ditahan sepenuhnya di daerah tersebut tanpa kontribusi untuk pemerataan layanan dasar di provinsi kepulauan lain yang miskin sumber daya alam. Ditinjau dari prinsip nasionalisme dalam NKRI, kebijakan fiskal yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengabulkan tuntutan penahanan 100 persen penerimaan agar setiap provinsi bersaing bebas seperti negara terpisah.',
      },
      {
        label: 'B',
        text: 'Menghapus total Dana Bagi Hasil bagi daerah penghasil supaya seluruh daerah menerima besaran dana identik tanpa memperhatikan kontribusi.',
      },
      {
        label: 'C',
        text: 'Membiarkan provinsi non-penghasil sumber daya alam membiayai pendidikan dan kesehatan semata-mata dari utang komersial.',
      },
      {
        label: 'D',
        text: 'Menerapkan pembagian berkeadilan melalui Dana Bagi Hasil yang proporsional bagi daerah penghasil sembari mengalokasikan dana pemerataan untuk mengurangi ketimpangan antarwilayah.',
      },
      {
        label: 'E',
        text: 'Menghentikan seluruh aktivitas pertambangan di provinsi tersebut untuk meredam perdebatan politik anggaran.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Kenali dua kutub ekstrem: egoisme fiskal 100% lokal (Opsi A) vs menghapus hak daerah penghasil (Opsi B). | Langkah 2: Prinsip NKRI adalah jalan tengah berkeadilan: DBH adil bagi penghasil + dana pemerataan nasional (DAU/DAK), yakni Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D mencerminkan solidaritas fiskal dalam bingkai NKRI yang menyeimbangkan penghargaan atas kontribusi daerah penghasil dengan pemerataan pembangunan seluruh wilayah Indonesia.\n\nDasar Hukum: Pasal 18A ayat (2) UUD 1945 (hubungan keuangan pusat-daerah diatur secara adil dan selaras) dan UU No. 1 Tahun 2022 tentang Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah (UU HKPD).\n\nLangkah Analisis:\n1. Dana Bagi Hasil (DBH) mengakui kontribusi dan beban eksternalitas lingkungan yang ditanggung daerah penghasil sumber daya alam.\n2. Pada saat yang sama, Dana Alokasi Umum (DAU) dan Dana Alokasi Khusus (DAK) berfungsi sebagai instrumen pemerataan kemampuan keuangan antardaerah agar standar layanan dasar merata di seluruh Indonesia.\n3. Solidaritas fiskal mencegah kecemburuan sosial dan memperkokoh keutuhan nasional.\n\nAnalisis Opsi & Jebakan:\n- Opsi A menumbuhkan egoisme kedaerahan yang bertentangan dengan asas NKRI dan Pasal 33 ayat (3) UUD 1945.\n- Opsi B tidak adil karena mengabaikan dampak lingkungan dan kebutuhan infrastruktur di wilayah penghasil.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-6',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Nasionalisme (Penolakan Etnosentrisme dalam Penempatan ASN)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'ASN Sebagai Perekat Bangsa & Sistem Merit Lintas Wilayah',
    mnemonic: 'ASN PEREKAT BANGSA = Tolak Etnosentrisme + Taat Sistem Merit + Adaptif di Mana Pun',
    type: 'mcq',
    prompt:
      'Ketika seorang ASN baru ditempatkan di kantor pelayanan publik di luar pulau asalnya, muncul desas-desus dari segelintir pihak bahwa posisi strategis di unit tersebut semestinya hanya diisi pegawai bersuku sama dengan mayoritas penduduk setempat. Sikap nasionalisme paling tepat untuk menyikapi pandangan tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak pandangan etnosentrisme tersebut secara elegan dengan menunjukkan kinerja profesional berbasis sistem merit serta merangkul kearifan budaya setempat.',
      },
      {
        label: 'B',
        text: 'Segera mengajukan mutasi pulang ke daerah asal agar seluruh posisi di kantor tersebut diisi penduduk lokal saja.',
      },
      {
        label: 'C',
        text: 'Membentuk kelompok eksklusif sesama pegawai perantau di kantor untuk mengimbangi pengaruh pegawai lokal.',
      },
      {
        label: 'D',
        text: 'Menuntut perubahan aturan agar jabatan struktural instansi pusat dibatasi berdasarkan kesamaan etnis.',
      },
      {
        label: 'E',
        text: 'Mengabaikan adat komunikasi masyarakat sekitar karena ASN cukup berpatokan pada prosedur tertulis saja.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Fungsi ASN menurut UU ASN adalah perekat dan pemersatu bangsa berbasis sistem merit (bukan suku/etnis). | Langkah 2: Pilih respons yang menolak etnosentrisme lewat kinerja objektif dan adaptasi budaya, yaitu Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A menegakkan peran ASN sebagai perekat dan pemersatu bangsa dengan mengedepankan kompetensi (meritokrasi) sekaligus kepekaan terhadap budaya lokal.\n\nDasar Hukum: UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (fungsi ASN sebagai pelaksana kebijakan publik, pelayan publik, serta perekat dan pemersatu bangsa).\n\nLangkah Analisis:\n1. Etnosentrisme menilai kelompok etnis sendiri lebih unggul atau lebih berhak daripada kelompok lain sehingga mencederai persatuan nasional.\n2. Penempatan ASN lintas wilayah justru dirancang untuk memperluas pertukaran keahlian dan memperkuat kohesi NKRI.\n3. Membuktikan integritas kerja sambil menghormati budaya lokal melunturkan prasangka tanpa memicu konflik.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan D justru membenarkan segregasi berbasis etnis yang melanggar sistem merit.\n- Opsi C memperparah polarisasi dengan menciptakan kubu eksklusif baru di ruang kerja.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== INTEGRITAS (6 SOAL: 7..12) ========================
  {
    id: 's5-twk-7',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Integritas (Whistleblowing System & Perlindungan Pelapor)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelaporan Kecurangan Terstruktur Melalui Jalur WBS Resmi',
    mnemonic: 'WBS = Bukti Akurat + Saluran Resmi Terenkripsi + Perlindungan Pelapor (Anti-Retaliasi)',
    type: 'mcq',
    prompt:
      'Seorang analis anggaran menemukan bukti dokumen penggelembungan harga berulang pada pengadaan alat kesehatan yang diduga melibatkan pejabat penentu penilaian kinerja di unitnya. Ia khawatir mengalami intimidasi karier jika melaporkan kasus tersebut secara terbuka di rapat internal. Langkah berintegritas yang paling tepat dilakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengunggah potongan dokumen mentah ke akun media sosial anonim agar kasus cepat menjadi sorotan publik.',
      },
      {
        label: 'B',
        text: 'Membiarkan temuan tersebut hingga ia dipindahkan ke satuan kerja lain demi menjaga keamanan jenjang kariernya.',
      },
      {
        label: 'C',
        text: 'Menemui penyedia alat kesehatan secara pribadi untuk meminta klarifikasi tanpa melibatkan unsur pengawas internal.',
      },
      {
        label: 'D',
        text: 'Menyusun bukti autentik secara sistematis dan melaporkannya melalui saluran resmi Whistleblowing System (WBS) Inspektorat atau KPK yang menjamin kerahasiaan identitas pelapor.',
      },
      {
        label: 'E',
        text: 'Membagikan kecurigaan tersebut secara lisan di grup percakapan pegawai agar rekan lain ikut mengawasi pejabat bersangkutan.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Ada indikasi korupsi melibatkan atasan + risiko intimidasi -> butuh mekanisme pelaporan aman dan sah secara hukum. | Langkah 2: Saluran resmi yang melindungi identitas pelapor adalah WBS Inspektorat/KPK dengan bukti valid, yakni Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D menunjukkan keberanian moral sekaligus kecerdasan prosedural dalam melaporkan dugaan tindak pidana korupsi melalui kanal Whistleblowing System (WBS) resmi.\n\nDasar Hukum: PP No. 43 Tahun 2018 tentang Tata Cara Pelaksanaan Peran Serta Masyarakat dan Pemberian Penghargaan dalam Pencegahan dan Pemberantasan Tipikor, serta UU No. 31 Tahun 2014 tentang Perlindungan Saksi dan Korban.\n\nLangkah Analisis:\n1. WBS dirancang khusus untuk menangani laporan dugaan pelanggaran oleh pihak internal berwenang dengan mekanisme kerahasiaan identitas dan perlindungan dari tindakan pembalasan (retaliation).\n2. Dokumentasi bukti autentik memastikan laporan dapat ditindaklanjuti secara audit forensik, bukan sekadar prasangka.\n3. Jalur resmi menjaga asas praduga tak bersalah sekaligus mencegah kebocoran penyelidikan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan E berisiko melanggar kerahasiaan dokumen negara, memicu pencemaran nama baik, serta membuat pelaku segera menghilangkan barang bukti.\n- Opsi B adalah sikap pembiaran yang bertentangan dengan nilai keberanian dalam integritas.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-8',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Integritas (Gratifikasi Terselubung Berbasis Aset Digital & Saldo Elektronik)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Deteksi & Pelaporan Gratifikasi Aset Digital (Pasal 12B-12C UU Tipikor)',
    mnemonic: 'GRATIFIKASI DIGITAL = Saldo/Voucher/Kripto dari Pihak Terkait Jabatan -> Lapor UPG/KPK <= 30 Hari Kerja',
    type: 'mcq',
    prompt:
      'Dua hari setelah menerbitkan rekomendasi teknis perizinan usaha, seorang verifikator instansi mendapati kiriman saldo dompet elektronik dan kode voucher aset digital bernilai jutaan rupiah ke nomor pribadinya dari konsultan pemohon dengan pesan "apresiasi hari raya". Karena dana sudah masuk otomatis ke akunnya, tindakan berintegritas yang wajib dilakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyumbangkan seluruh saldo elektronik tersebut secara diam-diam ke panti asuhan agar tidak dinikmati sendiri.',
      },
      {
        label: 'B',
        text: 'Tidak membelanjakan dana maupun kode voucher tersebut, mendokumentasikan bukti pengiriman, dan segera melaporkannya kepada UPG instansi atau KPK paling lambat 30 hari kerja.',
      },
      {
        label: 'C',
        text: 'Menganggap kiriman tersebut sah sebagai hadiah hari raya karena rekomendasi teknis sudah terbit sebelum transfer dilakukan.',
      },
      {
        label: 'D',
        text: 'Mengembalikan separuh saldo kepada pengirim dan melaporkan sisanya pada akhir tahun anggaran.',
      },
      {
        label: 'E',
        text: 'Menghapus pesan notifikasi dari konsultan agar tidak muncul kecurigaan saat pemeriksaan berkala.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Bentuk digital (e-wallet, voucher, kripto) tetap termasuk gratifikasi dalam arti luas (Pasal 12B UU 20/2001). | Langkah 2: Karena sudah masuk otomatis dan berhubungan dengan jabatan, kunci wajib = jangan dipakai + lapor UPG/KPK <= 30 hari kerja, yaitu Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena mematuhi prosedur hukum pelaporan gratifikasi terhadap pemberian berbentuk non-tunai maupun aset digital yang berhubungan dengan jabatan.\n\nDasar Hukum: Pasal 12B dan Pasal 12C UU No. 20 Tahun 2001 tentang Perubahan atas UU Pemberantasan Tindak Pidana Korupsi serta Peraturan KPK tentang Pelaporan Gratifikasi.\n\nLangkah Analisis:\n1. Pasal 12B mencakup pemberian dalam arti luas, termasuk uang, diskon, komisi, tiket, maupun fasilitas elektronik/aset digital.\n2. Meskipun diterima sesudah keputusan izin terbit, pemberian dari pihak yang memiliki relasi pelayanan tetap berisiko dianggap suap apabila tidak dilaporkan.\n3. Pasal 12C membebaskan ancaman pidana apabila penerima melapor kepada KPK/UPG maksimal 30 hari kerja sejak tanggal penerimaan agar status kepemilikannya ditetapkan negara.\n\nAnalisis Opsi & Jebakan:\n- Opsi A adalah jebakan populer: menyumbangkan gratifikasi sendiri tanpa melapor tetap membuat penerima secara hukum dianggap menerima dan menguasai gratifikasi tersebut.\n- Opsi C keliru karena dalih hari raya tidak menghapus hubungan gratifikasi dengan kewenangan jabatan.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-9',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Integritas (Konflik Kepentingan Pascajabatan & Revolving Door)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pencegahan Revolving Door & Penyalahgunaan Informasi Internal',
    mnemonic: 'REVOLVING DOOR = Regulator Pindah Jadi Konsultan Objek Regulasi -> Wajib Masa Jeda & Jaga Rahasia',
    type: 'mcq',
    prompt:
      'Satu bulan sebelum memasuki masa purnabakti, seorang pejabat pengawas sektor perizinan energi mendapat tawaran posisi penasihat senior dari perusahaan swasta yang rancangan kuota konsesinya baru saja ia evaluasi. Perusahaan berharap ia segera bergabung begitu pensiun guna membantu menyusun strategi menembus kebijakan kementerian berdasarkan data kajian internal yang belum dipublikasikan. Sikap berintegritas paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Menerima tawaran secara lisan sejak sekarang selama kontrak kerja baru ditandatangani sehari setelah tanggal pensiun.',
      },
      {
        label: 'B',
        text: 'Menerima posisi tersebut dengan syarat dokumen kajian internal cukup disampaikan secara lisan agar tidak meninggalkan jejak arsip.',
      },
      {
        label: 'C',
        text: 'Mengalihkan tawaran jabatan penasihat tersebut kepada anggota keluarga dekatnya agar tidak tercatat atas nama pribadi.',
      },
      {
        label: 'D',
        text: 'Meminta izin tidak resmi kepada sesama rekan pensiunan lalu tetap bergabung karena status ASN sudah berakhir.',
      },
      {
        label: 'E',
        text: 'Menolak tawaran yang mengandung konflik kepentingan pascajabatan (revolving door) serta memegang teguh kewajiban menjaga kerahasiaan informasi negara meskipun sudah purnabakti.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Kenali jebakan "sudah pensiun berarti bebas" -> salah! Kewajiban menjaga rahasia jabatan dan menghindari revolving door (konflik kepentingan pascajabatan) tetap mengikat. | Langkah 2: Pilih Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E menjaga integritas kelembagaan dengan menolak praktik pintu putar (revolving door) dan melindungi rahasia informasi negara meski jabatan formal akan berakhir.\n\nKonsep Kunci: Konflik kepentingan pascajabatan (post-employment conflict of interest / revolving door) terjadi saat mantan regulator langsung bekerja bagi entitas yang pernah diawasinya dengan memanfaatkan relasi dan informasi orang dalam (insider information).\n\nLangkah Analisis:\n1. Menerima janji pekerjaan menjelang pensiun dari objek pengawasan dapat mendistorsi objektivitas keputusan di masa akhir dinas.\n2. Informasi kajian strategis yang belum dipublikasikan tetap merupakan rahasia jabatan yang tidak boleh diperdagangkan setelah purnabakti.\n3. Tata kelola integritas modern menuntut masa jeda (cooling-off period) dan penolakan tegas atas pemanfaatan data internal untuk keuntungan privat.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan B adalah bentuk penyelundupan etika yang tetap melanggar kerahasiaan jabatan dan asas imparsialitas.\n- Opsi C hanya memindahkan konflik kepentingan melalui perantara keluarga (conflict by proxy).',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-10',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Integritas (Transparansi LHKPN & Kewajaran Profil Harta ASN)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Akuntabilitas Pelaporan Kekayaan Penyelenggara Negara',
    mnemonic: 'LHKPN JUJUR = Harta Sendiri + Pasangan + Anak Tanggungan -> Anti Nominee & Wajar Sesuai Penghasilan',
    type: 'mcq',
    prompt:
      'Dalam rangka kewajiban pelaporan berkala Laporan Harta Kekayaan Penyelenggara Negara (LHKPN), seorang pejabat baru menyadari bahwa dua bidang tanah yang dibelinya selama menjabat masih menggunakan nama adik iparnya untuk menghindari pertanyaan publik mengenai lonjakan nilai aset. Tindakan yang selaras dengan prinsip integritas dan transparansi adalah:',
    options: [
      {
        label: 'A',
        text: 'Tidak mencantumkan kedua aset tersebut dalam LHKPN karena secara sertifikat tidak tercantum atas nama pribadi.',
      },
      {
        label: 'B',
        text: 'Mencantumkan nilai taksiran tanah jauh di bawah harga pasar agar total kekayaan terlihat tetap sederhana.',
      },
      {
        label: 'C',
        text: 'Melaporkan seluruh harta yang secara riil dimiliki dan dikuasai secara jujur sesuai asal-usul perolehan yang sah serta bersiap diaudit kewajaran profil kekayaannya.',
      },
      {
        label: 'D',
        text: 'Menunda pelaporan LHKPN melewati batas waktu resmi sampai kepemilikan aset dialihkan ke perusahaan lain.',
      },
      {
        label: 'E',
        text: 'Meminta bantuan rekan di bagian kepegawaian agar laporan tahun lalu disalin ulang tanpa pembaruan aset.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Praktik pinjam nama (nominee) atau mengecilkan nilai aset (under-reporting) adalah modus penyamaran kekayaan tidak wajar. | Langkah 2: Integritas menuntut pelaporan riil, jujur, lengkap, dan siap diperiksa, yaitu Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C mencerminkan kejujuran dan akuntabilitas penyelenggara negara dalam melaporkan kekayaan riil beserta asal-usul perolehannya secara terbuka.\n\nDasar Hukum: UU No. 28 Tahun 1999 tentang Penyelenggara Negara yang Bersih dan Bebas dari KKN serta Peraturan KPK No. 2 Tahun 2020 tentang Tata Cara Pendaftaran, Pengumuman, dan Pemeriksaan Harta Kekayaan Penyelenggara Negara.\n\nLangkah Analisis:\n1. LHKPN berfungsi sebagai instrumen pencegahan korupsi melalui pengawasan publik atas kewajaran pertambahan harta dibandingkan profil penghasilan sah.\n2. Menyembunyikan aset melalui skema pinjam nama (nominee) mencederai asas keterbukaan dan mengindikasikan pelanggaran integritas serius.\n3. Keterbukaan informasi asal-usul perolehan aset membangun kepercayaan publik terhadap aparatur negara.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan D merupakan bentuk penyembunyian aset (concealment) yang bertentangan dengan substansi keterbukaan LHKPN.\n- Opsi B dan E memanipulasi akurasi data yang seharusnya diperbarui setiap periode pelaporan.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-11',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Integritas (Integritas Data Statistik & Kependudukan di Bawah Tekanan)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Independensi Data Publik Terhadap Tekanan Pencitraan Lokal',
    mnemonic: 'DATA JUJUR = Dasar Kebijakan Tepat Sasaran | Palsukan Angka = Rampas Hak Warga Rentan',
    type: 'mcq',
    prompt:
      'Menjelang penilaian kinerja daerah tingkat nasional, seorang koordinator pendataan sosial dan gizi daerah diminta secara tersirat oleh oknum pejabat lokal untuk menurunkan angka prevalensi balita kurang gizi dalam laporan rekapitulasi sebesar empat persen agar daerah memperoleh penghargaan kinerja. Respons berintegritas yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak pengubahan angka secara tegas namun profesional, menyajikan data lapangan sesuai metodologi baku, serta menjelaskan bahwa data akurat mutlak dibutuhkan agar alokasi bantuan gizi tepat sasaran.',
      },
      {
        label: 'B',
        text: 'Menurunkan angka sebesar dua persen saja sebagai jalan kompromi supaya pimpinan daerah tidak kecewa dan selisihnya tidak terlalu mencolok.',
      },
      {
        label: 'C',
        text: 'Mengeluarkan data desa-desa dengan angka kasus tertinggi dari tabel utama lalu memindahkannya ke catatan kaki internal.',
      },
      {
        label: 'D',
        text: 'Menyetujui penyesuaian angka sementara asalkan pejabat lokal bersedia menandatangani surat tanggung jawab terpisah.',
      },
      {
        label: 'E',
        text: 'Menunda pengiriman laporan rekapitulasi hingga selesai masa penilaian penghargaan agar tidak perlu mengambil sikap.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Prinsip integritas data bersifat mutlak (zero compromise): "turun 2% saja" tetap manipulasi! | Langkah 2: Pilih penolakan tegas, taat metodologi, dan argumentasi berbasis kepentingan warga, yakni Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A menegakkan integritas ilmiah dan pelayanan publik karena menolak segala bentuk rekayasa data statistik yang berdampak langsung pada nasib kelompok rentan.\n\nDasar Hukum: UU No. 16 Tahun 1997 tentang Statistik (prinsip objektivitas dan kebenaran data) serta Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (prinsip akurasi, mutakhir, dan dapat dipertanggungjawabkan).\n\nLangkah Analisis:\n1. Manipulasi angka kemiskinan atau gizi demi pencitraan akan menyesatkan alokasi anggaran dan memutus hak intervensi kesehatan bagi balita yang benar-benar membutuhkan.\n2. Menolak tekanan dengan argumen dampak kebijakan menunjukkan keberanian moral sekaligus komunikasi profesional yang konstruktif.\n3. Tidak ada kompromi persentase kecil dalam kejujuran data negara.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan C tetap merupakan pemalsuan data (cherry-picking) yang merusak validitas statistik nasional.\n- Opsi D keliru karena surat tanggung jawab oknum tidak membenarkan pelanggaran etika profesi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-12',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Integritas (Kode Etik Netralitas ASN di Media Sosial)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Batas Etis Netralitas ASN di Ruang Digital Pribadi',
    mnemonic: 'NETRAL DIGITAL = Anti Like/Share/Komen/Pose Simbol Paslon (Meski Akun Pribadi & Luar Jam Kerja)',
    type: 'mcq',
    prompt:
      'Pada akhir pekan menjelang pemilihan kepala daerah, seorang ASN menggunakan akun media sosial pribadi yang tidak mencantumkan nama instansinya untuk menyukai (like), membagikan ulang poster kampanye salah satu pasangan calon, serta mengunggah swafoto dengan gestur jari yang identik dengan nomor urut calon tersebut. Evaluasi integritas paling tepat terhadap tindakan tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Dibenarkan sepenuhnya karena dilakukan pada hari libur di luar jam kerja resmi instansi.',
      },
      {
        label: 'B',
        text: 'Diperbolehkan selama akun media sosial diatur bersifat privat dan tidak memasang logo instansi.',
      },
      {
        label: 'C',
        text: 'Hanya melanggar etika apabila ASN tersebut menduduki jabatan pimpinan tinggi pratama.',
      },
      {
        label: 'D',
        text: 'Tidak menjadi masalah selama ASN bersangkutan tidak menerima imbalan uang dari tim sukses pasangan calon.',
      },
      {
        label: 'E',
        text: 'Melanggar asas netralitas dan kode etik ASN karena dukungan terbuka maupun simbolik di media sosial dilarang bagi seluruh ASN guna menjaga objektivitas layanan publik.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Ingat jebakan klasik FR TWK: "akun pribadi" dan "hari libur" TIDAK membebaskan ASN dari kewajiban netralitas! | Langkah 2: Like, share, komen pro-calon, dan pose simbolik tetap melanggar netralitas ASN, sehingga kunci adalah Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat karena status dan kode etik netralitas ASN melekat penuh selama 24 jam, termasuk dalam aktivitas interaksi digital di akun pribadi.\n\nDasar Hukum: Pasal 2 huruf f dan Pasal 9 ayat (2) UU No. 20 Tahun 2023 tentang ASN (pegawai ASN harus bebas dari pengaruh dan intervensi semua golongan dan partai politik) serta SKB 5 Lembaga tentang Pedoman Pembinaan dan Pengawasan Netralitas Pegawai ASN.\n\nLangkah Analisis:\n1. SKB Netralitas ASN secara eksplisit melarang pegawai melakukan kampanye/sosialisasi di media sosial berupa unggahan, komentar, membagikan (share), menyukai (like), hingga berfoto dengan simbol/gestur dukungan pasangan calon.\n2. Netralitas melindungi birokrasi dari politisasi dan menjamin pelayanan publik tetap adil bagi seluruh warga tanpa memandang pilihan politik.\n3. ASN tetap memiliki hak pilih sebagai warga negara yang disalurkan secara langsung, bebas, dan rahasia di bilik suara.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan B keliru karena status netralitas ASN melekat penuh di luar jam dinas maupun pada akun pribadi.\n- Opsi C dan D merupakan dalih keliru karena kewajiban netralitas berlaku bagi seluruh jenjang ASN tanpa melihat ada tidaknya imbalan uang.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== BELA NEGARA (6 SOAL: 13..18) ========================
  {
    id: 's5-twk-13',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bela Negara (Ancaman Nir-Militer Ketahanan Energi & Transisi Hijau)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Penanganan Ancaman Nir-Militer Dimensi Energi & Kemandirian Bangsa',
    mnemonic: 'ENERGI MANDIRI = Hadapi Ancaman Nir-Militer (Geopolitik BBM) Lewat EBT & Efisiensi Lokal',
    type: 'mcq',
    prompt:
      'Gejolak konflik geopolitik internasional memicu lonjakan tajam harga bahan bakar fosil impor sehingga menekan biaya logistik nasional dan pasokan listrik wilayah kepulauan. Sebagai respons strategis, tim perekayasa teknik dan perencana daerah mempercepat pengembangan pembangkit listrik tenaga surya desa, mikrohidro, dan bahan bakar nabati berbasis sumber daya domestik. Upaya tersebut merupakan wujud bela negara karena:',
    options: [
      {
        label: 'A',
        text: 'Menggantikan seluruh fungsi komponen utama pertahanan militer dengan sektor energi swasta.',
      },
      {
        label: 'B',
        text: 'Menjawab ancaman nir-militer berdimensi ekonomi dan sumber daya strategis dengan memperkuat kemandirian energi nasional yang berkelanjutan.',
      },
      {
        label: 'C',
        text: 'Memutus seluruh hubungan perdagangan internasional Indonesia di bidang teknologi energi.',
      },
      {
        label: 'D',
        text: 'Menghapus kebutuhan perencanaan pertahanan siber pada infrastruktur kelistrikan nasional.',
      },
      {
        label: 'E',
        text: 'Menunda pemerataan akses listrik daerah terpencil sampai harga minyak dunia kembali rendah.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Krisis pasokan energi impor akibat konflik global = ancaman nir-militer dimensi ekonomi & sumber daya. | Langkah 2: Solusi transisi energi domestik memperkuat ketahanan & kemandirian nasional, yaitu Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena kerentanan pasokan energi impor merupakan ancaman nir-militer strategis yang harus dihadapi melalui kemandirian energi terbarukan berbasis potensi dalam negeri.\n\nDasar Hukum: UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (PSDN) dan UU No. 30 Tahun 2007 tentang Energi (prinsip kemandirian dan ketahanan energi nasional).\n\nLangkah Analisis:\n1. Ancaman terhadap negara tidak hanya berupa agresi bersenjata, melainkan juga ancaman nir-militer pada aspek ekonomi, pangan, dan energi.\n2. Pengembangan mikrohidro, surya desa, dan bioenergi menurunkan ketergantungan impor sekaligus menjaga stabilitas fiskal dan kelestarian lingkungan.\n3. Perekayasa dan perencana menjalankan bela negara sesuai profesi untuk menjaga kedaulatan energi bangsa.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena pertahanan nir-militer bersifat melengkapi sistem pertahanan semesta, bukan menggantikan peran TNI.\n- Opsi C salah karena kemandirian energi tidak berarti anti kerja sama teknologi internasional yang saling menguntungkan.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-14',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bela Negara (Penguatan Kawasan Perbatasan & Pulau Terluar)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Strategi Bela Negara di Beranda Depan NKRI (Kedaulatan Rupiah & Akses Publik)',
    mnemonic: 'PERBATASAN = Beranda Depan NKRI -> Hadirkan Layanan + Logistik + Rupiah + Ekonomi Warga',
    type: 'mcq',
    prompt:
      'Di sejumlah pulau kecil terluar dan kecamatan perbatasan darat, masyarakat masih sering memakai mata uang negara tetangga untuk transaksi harian karena mahalnya ongkos angkut bahan pokok dari ibu kota kabupaten dan minimnya layanan perbankan nasional. Strategi bela negara yang paling tepat dan berkelanjutan di kawasan beranda depan NKRI tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Memindahkan seluruh penduduk pulau terluar ke daratan utama agar pengawasan batas negara lebih mudah.',
      },
      {
        label: 'B',
        text: 'Menjatuhkan sanksi pidana berat kepada warga perbatasan tanpa memperbaiki jalur distribusi barang kebutuhan pokok.',
      },
      {
        label: 'C',
        text: 'Membiarkan penggunaan mata uang asing secara permanen demi kenyamanan perdagangan lintas batas.',
      },
      {
        label: 'D',
        text: 'Memperkuat kehadiran negara secara menyeluruh lewat konektivitas logistik, perluasan akses layanan perbankan dan pembayaran Rupiah, serta pemberdayaan ekonomi warga perbatasan.',
      },
      {
        label: 'E',
        text: 'Menutup total pintu lintas batas tradisional sehingga interaksi kekerabatan warga perbatasan terputus.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Akar masalah di perbatasan adalah ketimpangan akses logistik & keuangan, bukan semata niat melanggar. | Langkah 2: Pendekatan kesejahteraan (prosperity approach) + kedaulatan Rupiah adalah solusi strategis, yakni Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D menerapkan pendekatan kesejahteraan (prosperity approach) yang selaras dengan pengamanan kedaulatan wilayah dan kedaulatan mata uang Rupiah di kawasan perbatasan.\n\nDasar Hukum: UU No. 7 Tahun 2011 tentang Mata Uang (kewajiban penggunaan Rupiah di seluruh wilayah NKRI) dan UU No. 43 Tahun 2008 tentang Wilayah Negara.\n\nLangkah Analisis:\n1. Pengosongan pulau terluar justru melemahkan klaim efektif (effective occupation) dan pertahanan maritim NKRI.\n2. Rupiah merupakan simbol kedaulatan negara sehingga akses kas keliling perbankan dan distribusi barang pokok terjangkau menjadi kunci utama.\n3. Ketika kesejahteraan warga perbatasan meningkat, kesadaran bela negara dan kebanggaan sebagai bagian NKRI tumbuh secara organik.\n\nAnalisis Opsi & Jebakan:\n- Opsi A berbahaya bagi kedaulatan wilayah karena pulau terluar yang kosong rentan dimasuki pihak asing.\n- Opsi B hanya menindak gejala tanpa menyelesaikan akar persoalan akses logistik.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-15',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bela Negara (Kedaulatan Data Pribadi & Keamanan Cloud Nasional)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pertahanan Siber & Kedaulatan Data Strategis Negara',
    mnemonic: 'DATA STRATEGIS = Enkripsi + Patuh UU PDP 27/2022 + Infrastruktur Cloud Nasional Terverifikasi',
    type: 'mcq',
    prompt:
      'Sebuah lembaga pelayanan publik mengelola jutaan rekam biometrik, data kesehatan, dan identitas kependudukan warga. Ketika ancaman serangan ransomware lintas negara dan pemindahan data ilegal ke server luar yurisdiksi meningkat, langkah tata kelola sistem yang paling tepat sebagai wujud bela negara di ruang siber adalah:',
    options: [
      {
        label: 'A',
        text: 'Menerapkan enkripsi berlapis, pencadangan luring terjadwal, kepatuhan penuh pada UU Pelindungan Data Pribadi, serta menempatkan data strategis pada infrastruktur pusat data nasional yang tersertifikasi keamanannya.',
      },
      {
        label: 'B',
        text: 'Menyimpan seluruh salinan basis data kependudukan di layanan penyimpanan gratis luar negeri agar biaya operasional rendah.',
      },
      {
        label: 'C',
        text: 'Menghentikan total layanan digital pemerintahan dan kembali ke pencatatan manual kertas untuk selamanya.',
      },
      {
        label: 'D',
        text: 'Membayar uang tebusan secara diam-diam kepada pelaku ransomware supaya gangguan layanan tidak diketahui publik.',
      },
      {
        label: 'E',
        text: 'Membagikan akses penuh basis data biometrik warga kepada pihak ketiga komersial untuk mempercepat verifikasi.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Serangan ransomware & kebocoran data lintas yurisdiksi = ancaman nir-militer siber. | Langkah 2: Solusi bela negara digital = keamanan berlapis + patuh UU PDP 27/2022 + kedaulatan pusat data nasional, yaitu Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A merupakan wujud nyata bela negara di sektor teknologi informasi karena melindungi hak warga sekaligus menjaga kedaulatan data strategis nasional dari ancaman siber.\n\nDasar Hukum: UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan PP No. 71 Tahun 2019 tentang Penyelenggaraan Sistem dan Transaksi Elektronik (kewajiban pengelolaan data lingkup publik di wilayah Indonesia).\n\nLangkah Analisis:\n1. Data biometrik dan kependudukan tergolong data pribadi spesifik dan strategis yang bila bocor dapat mengancam keamanan nasional maupun keselamatan warga.\n2. Enkripsi berlapis dan pencadangan terisolasi (offline/immutable backup) memutus daya tekan serangan ransomware.\n3. Penempatan pada pusat data nasional tersertifikasi menjaga kendali yurisdiksi hukum Indonesia.\n\nAnalisis Opsi & Jebakan:\n- Opsi B melanggar prinsip kedaulatan data penyelenggara sistem elektronik lingkup publik.\n- Opsi D justru mendanai kejahatan siber dan melanggar tata kelola penanggulangan insiden BSSN.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-16',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bela Negara (Literasi Ekonomi Anti-Pinjol Ilegal & Judi Daring)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Ketahanan Sosial Ekonomi Melawan Kejahatan Keuangan Digital',
    mnemonic: 'ANTI JUDOL & PINJOL ILEGAL = Literasi Keuangan Legal (OJK) + Akses Modal Produktif + Lapor Konten',
    type: 'mcq',
    prompt:
      'Maraknya jeratan pinjaman daring ilegal dan praktik judi daring lintas negara menyebabkan aliran dana keluar negeri dalam jumlah besar, meningkatnya kejahatan domestik, dan rapuhnya ekonomi rumah tangga pekerja muda. Peran aktif penyuluh dan aparatur kelurahan menggencarkan edukasi literasi keuangan legal, pendampingan koperasi produktif, serta pelaporan kanal ilegal mencerminkan nilai dasar bela negara berupa:',
    options: [
      {
        label: 'A',
        text: 'Kesiapan mobilisasi komponen cadangan bersenjata untuk operasi lintas batas.',
      },
      {
        label: 'B',
        text: 'Upaya membatasi akses internet masyarakat secara menyeluruh agar transaksi digital berhenti.',
      },
      {
        label: 'C',
        text: 'Kesadaran berbangsa dan bernegara serta kemampuan awal bela negara dalam membangun ketahanan ekonomi dan sosial masyarakat dari ancaman nir-militer.',
      },
      {
        label: 'D',
        text: 'Bentuk persaingan usaha antara koperasi lokal dan lembaga perbankan nasional.',
      },
      {
        label: 'E',
        text: 'Kewajiban semata aparat penegak hukum sehingga masyarakat tidak perlu dilibatkan dalam pencegahan.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Pinjol ilegal & judi daring = ancaman nir-militer terhadap ketahanan sosial-ekonomi keluarga & devisa negara. | Langkah 2: Edukasi preventif dan penguatan ekonomi legal mencerminkan kesadaran berbangsa & kemampuan awal bela negara, yaitu Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena judi daring dan pinjaman daring ilegal merupakan ancaman nir-militer berdimensi sosial-ekonomi yang perlu dilawan melalui kesadaran kolektif dan pemberdayaan literasi keuangan.\n\nDasar Hukum: Pasal 7 ayat (3) UU No. 23 Tahun 2019 tentang PSDN (lima nilai dasar Bela Negara: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal bela negara).\n\nLangkah Analisis:\n1. Judi daring menguras daya beli produktif masyarakat dan mengalirkan dana ke jaringan ilegal lintas negara.\n2. Kemampuan awal bela negara mencakup kesiapan mental, literasi digital-finansial, serta ketangguhan sosial menghadapi ancaman nonfisik.\n3. Sinergi edukasi keuangan legal (OJK) dan koperasi produktif memutus ketergantungan warga pada rentenir digital.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena isu ini bukan ancaman agresi militer yang memerlukan mobilisasi bersenjata.\n- Opsi E keliru karena bela negara bersifat semesta dan membutuhkan partisipasi aktif warga serta aparatur sipil.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-17',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bela Negara (Kesiapsiagaan Ketahanan Kesehatan & Wabah Zoonosis)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Unsur Utama Pertahanan Nir-Militer Bidang Keselamatan Umum & Kesehatan',
    mnemonic: 'ANCAMAN WABAH = Ancaman Nir-Militer -> Kementerian/Lembaga Bidang Terkait Jadi Unsur Utama (UU 3/2002)',
    type: 'mcq',
    prompt:
      'Tim dokter hewan karantina, ahli epidemiologi daerah, dan laboratorium riset nasional bekerja sama membangun sistem deteksi dini wabah zoonosis lintas batas serta mendorong kemandirian produksi bahan baku vaksin di dalam negeri. Dalam arsitektur sistem pertahanan negara Indonesia, kolaborasi lintas sektor tersebut menempati posisi strategis karena:',
    options: [
      {
        label: 'A',
        text: 'Wabah penyakit menular hanya berdampak medis lokal sehingga tidak berkaitan dengan ketahanan nasional.',
      },
      {
        label: 'B',
        text: 'Penanganan wabah sepenuhnya berada di bawah kendali operasi tempur militer tanpa peran lembaga sipil.',
      },
      {
        label: 'C',
        text: 'Kemandirian produksi obat dan vaksin membuat Indonesia tidak perlu mematuhi standar kesehatan global.',
      },
      {
        label: 'D',
        text: 'Sistem peringatan dini kesehatan cukup diaktifkan sesudah terjadi lonjakan korban jiwa secara masif.',
      },
      {
        label: 'E',
        text: 'Ancaman biologis dan pandemi merupakan ancaman nir-militer berdimensi keselamatan umum yang menempatkan lembaga pemerintah di luar bidang pertahanan sebagai unsur utama didukung unsur bangsa lainnya.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Ingat Pasal 7 ayat (3) UU No. 3 Tahun 2002 tentang Pertahanan Negara: menghadapi ancaman nonmiliter, unsur utamanya adalah lembaga pemerintah di luar bidang pertahanan sesuai bentuk ancaman! | Langkah 2: Cocok tepat dengan Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E sesuai dengan doktrin pertahanan semesta Indonesia dalam menghadapi ancaman nir-militer berdimensi kesehatan dan keselamatan umum.\n\nDasar Hukum: Pasal 7 ayat (3) UU No. 3 Tahun 2002 tentang Pertahanan Negara (sistem pertahanan negara dalam menghadapi ancaman nonmiliter menempatkan lembaga pemerintah di luar bidang pertahanan sebagai unsur utama, sesuai bentuk dan sifat ancaman, didukung unsur lain kekuatan bangsa).\n\nLangkah Analisis:\n1. Pengalaman pandemi membuktikan bahwa ancaman biologis/zoonosis dapat melumpuhkan stabilitas ekonomi, pendidikan, dan keamanan sosial suatu negara.\n2. Pendekatan One Health (karantina hewan, epidemiologi manusia, dan kemandirian bahan baku farmasi) membangun daya tangkal sejak hulu.\n3. Kementerian Kesehatan, otoritas karantina, dan periset berperan sebagai unsur utama yang bersinergi dengan pemda, TNI/Polri, dan masyarakat.\n\nAnalisis Opsi & Jebakan:\n- Opsi B membalikkan ketentuan Pasal 7 UU No. 3 Tahun 2002 karena ancaman nonmiliter tidak dipimpin sebagai operasi tempur militer.\n- Opsi D keliru karena esensi ketahanan kesehatan terletak pada deteksi dini (preventif), bukan reaktif.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-18',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bela Negara (Pengabdian Profesi di Wilayah 3T)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Empat Bentuk Keikutsertaan Bela Negara (UU 3/2002 & UU 23/2019)',
    mnemonic: '4 BENTUK BELA NEGARA = PKn + Pelatihan Dasar Kemiliteran + Pengabdian TNI + Pengabdian Profesi',
    type: 'mcq',
    prompt:
      'Seorang perawat, guru matematika, dan teknisi jaringan satelit secara sadar memilih penugasan selama lima tahun di kecamatan Tertinggal, Terdepan, dan Terluar (3T) untuk memperluas akses layanan kesehatan, pendidikan, dan internet desa meski jauh dari kenyamanan kota besar. Bentuk keikutsertaan bela negara dan nilai dasar yang paling menonjol dalam tindakan mereka adalah:',
    options: [
      {
        label: 'A',
        text: 'Pelatihan dasar kemiliteran wajib dengan nilai dasar kepatuhan komando.',
      },
      {
        label: 'B',
        text: 'Pengabdian sesuai dengan profesi yang dilandasi nilai rela berkorban untuk bangsa dan negara.',
      },
      {
        label: 'C',
        text: 'Pendidikan kewarganegaraan formal dengan nilai dasar penguasaan teori konstitusi.',
      },
      {
        label: 'D',
        text: 'Pengabdian sebagai prajurit TNI sukarela untuk menjaga pos pengamanan perbatasan.',
      },
      {
        label: 'E',
        text: 'Mobilisasi logistik darurat perang dalam situasi darurat sipil.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Profesi sipil (perawat, guru, teknisi) berkarya nyata di wilayah 3T -> bentuk "pengabdian sesuai profesi". | Langkah 2: Meninggalkan kenyamanan pribadi demi warga 3T -> nilai "rela berkorban", yakni Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena pengabdian guru, tenaga kesehatan, dan teknisi di wilayah 3T merupakan perwujudan nyata bentuk bela negara "pengabdian sesuai profesi" dengan landasan nilai rela berkorban.\n\nDasar Hukum: Pasal 9 ayat (2) UU No. 3 Tahun 2002 tentang Pertahanan Negara jo. Pasal 6 ayat (2) UU No. 23 Tahun 2019 tentang PSDN.\n\nLangkah Analisis:\n1. Empat jalur keikutsertaan warga negara dalam bela negara: (a) pendidikan kewarganegaraan, (b) pelatihan dasar kemiliteran secara wajib, (c) pengabdian sebagai prajurit TNI secara sukarela/wajib, dan (d) pengabdian sesuai profesi.\n2. Memilih mengabdi di wilayah 3T dengan keterbatasan fasilitas mencerminkan kesediaan mengorbankan waktu, tenaga, dan kenyamanan pribadi demi kemajuan bangsa.\n3. Pemerataan kualitas SDM dan konektivitas di wilayah 3T memperkokoh daya rekat NKRI.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan D keliru karena merujuk pada jalur kemiliteran/prajurit TNI, bukan pengabdian profesi sipil.\n- Opsi C dan E keliru karena tidak menggambarkan pengabdian kerja nyata di wilayah 3T.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== EMPAT KONSENSUS / PILAR NEGARA (6 SOAL: 19..24) ========================
  {
    id: 's5-twk-19',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Empat Konsensus (UUD 1945 Pasal 7A-7B: Mekanisme Pemakzulan & MK)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Alur Konstitusional Pemberhentian Presiden (DPR-MK-MPR)',
    mnemonic: '7B ALUR MAKZUL: DPR (2/3 hadir, 2/3 setuju) -> MK (Putus 90 hari) -> MPR (Sidang 30 hari, 3/4 hadir, 2/3 setuju)',
    type: 'mcq',
    prompt:
      'Apabila DPR berpendapat bahwa Presiden telah melakukan pelanggaran hukum berupa penyuapan atau tindak pidana berat lainnya sebagaimana dimaksud Pasal 7A UUD 1945, bagaimanakah alur kewenangan konstitusional yang tepat antara DPR, Mahkamah Konstitusi (MK), dan MPR menurut Pasal 7B UUD 1945?',
    options: [
      {
        label: 'A',
        text: 'DPR langsung menyerahkan usul pemberhentian kepada MPR tanpa perlu putusan MK agar proses politik berjalan cepat.',
      },
      {
        label: 'B',
        text: 'MK berwenang langsung memberhentikan Presiden melalui putusan final yang bersifat otomatis tanpa sidang MPR.',
      },
      {
        label: 'C',
        text: 'MPR mengajukan pemeriksaan dugaan pelanggaran kepada Mahkamah Agung, lalu DPR mengesahkan pemberhentiannya.',
      },
      {
        label: 'D',
        text: 'DPR mengajukan permohonan ke MK cukup dengan persetujuan setengah tambah satu anggota hadir, lalu MK memutus maksimal 30 hari.',
      },
      {
        label: 'E',
        text: 'DPR mengajukan usul ke MK dengan dukungan sekurang-kurangnya 2/3 anggota yang hadir (kuorum 2/3), MK memutus secara hukum maksimal 90 hari, lalu bila terbukti DPR meneruskan ke MPR untuk diputus dalam sidang paripurna paling lambat 30 hari.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Cek urutan lembaga: DPR -> MK (uji hukum, 90 hari) -> DPR teruskan -> MPR (keputusan akhir, 30 hari). | Langkah 2: Cek angka kuorum DPR (2/3 hadir, 2/3 setuju) dan MK tidak langsung memberhentikan Presiden -> kunci Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E menguraikan secara presisi mekanisme checks and balances pemberhentian Presiden dan/atau Wakil Presiden dalam masa jabatan menurut Pasal 7B UUD 1945.\n\nDasar Hukum: Pasal 7A dan Pasal 7B ayat (1)-(7) UUD Negara Republik Indonesia Tahun 1945.\n\nLangkah Analisis:\n1. Pengajuan pendapat DPR ke MK hanya sah jika didukung minimal 2/3 dari jumlah anggota DPR yang hadir dalam sidang paripurna yang dihadiri minimal 2/3 dari seluruh anggota DPR (Pasal 7B ayat 3).\n2. MK wajib memeriksa, mengadili, dan memutus pendapat DPR paling lama 90 hari setelah permintaan diterima (Pasal 7B ayat 4).\n3. Jika MK memutus terbukti, DPR menyelenggarakan sidang paripurna untuk meneruskan usul ke MPR; MPR wajib bersidang memutus maksimal 30 hari sejak usul diterima dengan kuorum 3/4 anggota dan disetujui minimal 2/3 yang hadir (Pasal 7B ayat 5-7).\n\nAnalisis Opsi & Jebakan:\n- Opsi B adalah jebakan paling sering keluar di FR: MK hanya memutus aspek hukum (terbukti/tidak terbukti), bukan lembaga yang memberhentikan Presiden.\n- Opsi D keliru pada kuorum DPR (bukan 50%+1) dan tenggat MK (90 hari, bukan 30 hari).',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-20',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Empat Konsensus (UUD 1945 Pasal 18-18B: Otonomi Daerah & Masyarakat Hukum Adat)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Syarat Konstitusional Pengakuan Masyarakat Hukum Adat (Pasal 18B)',
    mnemonic: 'PASAL 18B(2) = 4 Syarat Adat: Masih Hidup + Sesuai Zaman + Sesuai Prinsip NKRI + Diatur UU',
    type: 'mcq',
    prompt:
      'Sebuah pemerintah kabupaten bersama DPRD sedang merumuskan pengakuan hukum atas wilayah hutan ulayat milik komunitas masyarakat hukum adat yang turun-temurun menjaga kelestarian mata air daerah tersebut. Berdasarkan Pasal 18B ayat (2) UUD 1945, pengakuan dan penghormatan negara terhadap kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya berlaku sepanjang memenuhi syarat konstitusional yaitu:',
    options: [
      {
        label: 'A',
        text: 'Komunitas adat tersebut membentuk pemerintahan terpisah di luar struktur peraturan perundang-undangan nasional.',
      },
      {
        label: 'B',
        text: 'Hak tradisional tersebut berlaku mutlak tanpa perlu diselaraskan dengan perkembangan masyarakat dan prinsip NKRI.',
      },
      {
        label: 'C',
        text: 'Masih hidup dan sesuai dengan perkembangan masyarakat serta prinsip Negara Kesatuan Republik Indonesia yang diatur dalam undang-undang.',
      },
      {
        label: 'D',
        text: 'Hanya diakui apabila wilayah adat berada di provinsi yang berstatus otonomi khusus saja.',
      },
      {
        label: 'E',
        text: 'Seluruh aturan adat secara otomatis membatalkan undang-undang nasional di wilayah kabupaten tersebut.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Hafal 4 frasa kunci Pasal 18B ayat (2): masih hidup + perkembangan masyarakat + prinsip NKRI + diatur dalam UU. | Langkah 2: Cocok persis pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C memuat secara utuh empat persyaratan konstitusional pengakuan masyarakat hukum adat sebagaimana ditegaskan dalam Pasal 18B ayat (2) UUD 1945.\n\nDasar Hukum: Pasal 18B ayat (2) UUD 1945 ("Negara mengakui dan menghormati kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya sepanjang masih hidup dan sesuai dengan perkembangan masyarakat dan prinsip Negara Kesatuan Republik Indonesia, yang diatur dalam undang-undang").\n\nLangkah Analisis:\n1. Pengakuan negara bukan cek kosong yang memisahkan komunitas adat dari NKRI, melainkan integrasi yang menghormati kearifan lokal.\n2. Syarat "masih hidup" dibuktikan lewat keberadaan kelembagaan adat, wilayah ulayat, serta pranata hukum yang masih ditaati warganya.\n3. Pengaturan dalam undang-undang (dan perda pelaksananya) memberi kepastian hukum terhadap hak ulayat agar terlindungi dari perampasan lahan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan E bertentangan dengan prinsip negara kesatuan dan hierarki peraturan perundang-undangan.\n- Opsi D keliru karena Pasal 18B ayat (2) berlaku di seluruh wilayah Indonesia, tidak terbatas pada daerah otonomi khusus.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-21',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Empat Konsensus (UUD 1945 Pasal 23-23E: Siklus APBN & Pemeriksaan BPK)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Konstitusi Keuangan Negara (Deadlock RAPBN & Hasil Pemeriksaan BPK)',
    mnemonic: 'PASAL 23(3) = DPR Tolak RAPBN -> Pakai APBN Tahun Lalu | PASAL 23E = BPK Serah Hasil ke DPR, DPD, DPRD',
    type: 'mcq',
    prompt:
      'Dalam tata kelola keuangan negara menurut Bab VIII UUD 1945, apabila Rancangan APBN yang diajukan Presiden tidak disetujui oleh DPR setelah memperhatikan pertimbangan DPD, dan pada akhir tahun anggaran BPK menyelesaikan pemeriksaan pengelolaan keuangan negara, manakah pernyataan konstitusional yang paling tepat?',
    options: [
      {
        label: 'A',
        text: 'Pemerintah menjalankan APBN tahun yang lalu, sedangkan hasil pemeriksaan BPK diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya untuk ditindaklanjuti.',
      },
      {
        label: 'B',
        text: 'Presiden dapat menetapkan RAPBN baru melalui Peraturan Pemerintah Pengganti Undang-Undang tanpa persetujuan DPR, sedangkan hasil BPK hanya diserahkan kepada Presiden.',
      },
      {
        label: 'C',
        text: 'Seluruh belanja operasional negara dihentikan sementara hingga tercapai kompromi baru, sedangkan BPK langsung menjatuhkan putusan pidana atas temuan kerugian negara.',
      },
      {
        label: 'D',
        text: 'DPD mengambil alih kewenangan pengesahan APBN dari DPR, sedangkan pemeriksaan BPK bersifat rahasia tertutup bagi DPRD.',
      },
      {
        label: 'E',
        text: 'Pemerintah menjalankan APBN dua tahun sebelumnya, sedangkan hasil pemeriksaan BPK diserahkan secara eksklusif kepada Mahkamah Agung.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Cek Pasal 23 ayat (3): jika DPR tidak setuju RAPBN -> jalankan APBN tahun lalu (mencegah government shutdown). | Langkah 2: Cek Pasal 23E ayat (2): hasil pemeriksaan BPK diserahkan ke DPR, DPD, dan DPRD -> kunci Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A akurat memadukan ketentuan konstitusional siklus APBN (Pasal 23 ayat 3) dan penyerahan laporan hasil pemeriksaan BPK (Pasal 23E ayat 2-3) dalam UUD 1945.\n\nDasar Hukum: Pasal 23 ayat (2)-(3) serta Pasal 23E ayat (1)-(3) UUD Negara Republik Indonesia Tahun 1945.\n\nLangkah Analisis:\n1. Pasal 23 ayat (3) menjamin kesinambungan pemerintahan: bila DPR tidak menyetujui RAPBN usulan Presiden, Pemerintah menjalankan APBN tahun lalu sehingga layanan publik tidak lumpuh.\n2. Pasal 23E ayat (1) menetapkan BPK sebagai satu-satunya badan pemeriksa keuangan negara yang bebas dan mandiri.\n3. Pasal 23E ayat (2) mewajibkan hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya, lalu ditindaklanjuti lembaga perwakilan dan/atau badan sesuai UU (ayat 3).\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru karena APBN harus ditetapkan dengan UU bersama DPR dan laporan BPK diserahkan ke lembaga perwakilan, bukan semata ke Presiden.\n- Opsi C keliru karena Indonesia tidak mengenal penghentian total pemerintahan (shutdown) akibat kebuntuan RAPBN dan BPK bukan lembaga peradilan pidana.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-22',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Empat Konsensus (UUD 1945 Pasal 28J Ayat 2: Pembatasan HAM oleh UU)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Batas Konstitusional Pelaksanaan HAM (Pasal 28J Ayat 2)',
    mnemonic: 'PASAL 28J(2) = HAM Bisa Dibatasi Oleh UNDANG-UNDANG (Bukan Perda/Surat Edaran) Demi Hak Orang Lain & Ketertiban',
    type: 'mcq',
    prompt:
      'Sebuah kelompok penyelenggara aksi unjuk rasa menolak aturan undang-undang mengenai pembatasan waktu dan larangan memblokade akses rumah sakit dengan alasan hak menyampaikan pendapat dijamin mutlak oleh konstitusi tanpa batas apa pun. Penilaian konstitusional paling tepat berdasarkan Pasal 28J ayat (2) UUD 1945 adalah:',
    options: [
      {
        label: 'A',
        text: 'Seluruh hak asasi manusia bersifat mutlak tidak dapat dibatasi dalam kondisi apa pun sehingga larangan blokade rumah sakit inkonstitusional.',
      },
      {
        label: 'B',
        text: 'Pembatasan hak berpendapat cukup ditetapkan melalui surat edaran pejabat setempat tanpa perlu dasar undang-undang.',
      },
      {
        label: 'C',
        text: 'Negara berwenang mencabut seluruh hak asasi warga termasuk hak untuk tidak disiksa demi menjaga kelancaran lalu lintas.',
      },
      {
        label: 'D',
        text: 'Pelaksanaan kebebasan wajib tunduk pada pembatasan yang ditetapkan dengan undang-undang demi menghormati hak orang lain serta memenuhi tuntutan adil sesuai pertimbangan moral, nilai agama, keamanan, dan ketertiban umum.',
      },
      {
        label: 'E',
        text: 'Hak menyampaikan pendapat hanya berlaku bagi warga yang mendukung kebijakan pemerintah daerah setempat.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Bedakan non-derogable rights (Pasal 28I ayat 1: hak hidup, tidak disiksa, beragama, dll.) vs pembatasan pelaksanaan hak di Pasal 28J ayat (2). | Langkah 2: Pembatasan sah HARUS melalui Undang-Undang demi hak orang lain & ketertiban umum -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D mengutip secara tepat prinsip pembatasan HAM yang sah menurut Pasal 28J ayat (2) UUD 1945 agar kebebasan satu kelompok tidak merampas hak hidup dan layanan kesehatan warga lain.\n\nDasar Hukum: Pasal 28J ayat (1)-(2) UUD 1945 tentang kewajiban menghormati HAM orang lain dan batas pembatasan hak oleh undang-undang.\n\nLangkah Analisis:\n1. Kebebasan menyampaikan pendapat di muka umum dijamin Pasal 28E ayat (3), namun pelaksanaannya dibatasi kewajiban menghormati hak pasien atas akses medis darurat.\n2. Pasal 28J ayat (2) mensyaratkan instrumen pembatasan harus berupa Undang-Undang (bukan aturan sepihak di bawahnya) dengan tujuan sah: menjamin pengakuan hak orang lain, pertimbangan moral, nilai agama, keamanan, dan ketertiban umum dalam masyarakat demokratis.\n3. Pembatasan yang proporsional justru melindungi keberlangsungan demokrasi yang tertib.\n\nAnalisis Opsi & Jebakan:\n- Opsi A mengabaikan Pasal 28J ayat (2) dan hak asasi warga lain yang terdampak blokade rumah sakit.\n- Opsi B salah instrumen hukum (surat edaran tidak boleh membatasi HAM); Opsi C melanggar non-derogable rights dalam Pasal 28I ayat (1).',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-23',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Empat Konsensus (Pancasila Sila 1 & Sila 3: Moderasi Beragama vs Eksklusivisme)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sinergi Nilai Ketuhanan Inklusif (Sila 1) dan Persatuan Bangsa (Sila 3)',
    mnemonic: 'MODERASI = Taat Agama (Sila 1) + Rangkul Keragaman & Tolak Eksklusivisme (Sila 3)',
    type: 'mcq',
    prompt:
      'Di sebuah kawasan permukiman baru yang majemuk, sebagian warga mengusulkan pembatasan penggunaan balai warga hanya bagi acara keagamaan kelompok mayoritas. Pengurus lingkungan bersama tokoh lintas iman menolak usulan eksklusif tersebut, lalu menyusun jadwal pemanfaatan ruang secara adil sekaligus membentuk tim gotong royong pengamanan bersama saat setiap hari besar keagamaan berlangsung. Praktik ini memadukan pengamalan Pancasila terutama:',
    options: [
      {
        label: 'A',
        text: 'Sila ke-1 saja karena menuntut seluruh warga menyamakan tata cara ibadah di ruang publik.',
      },
      {
        label: 'B',
        text: 'Sila ke-1 melalui sikap hormat dan jaminan kebebasan beribadah tanpa eksklusivisme, serta Sila ke-3 melalui penguatan persatuan lintas iman di lingkungan bersama.',
      },
      {
        label: 'C',
        text: 'Sila ke-2 dan Sila ke-4 karena menghapus seluruh simbol keagamaan dari kegiatan sosial warga.',
      },
      {
        label: 'D',
        text: 'Sila ke-5 saja karena semata-mata mengatur sewa tarif komersial fasilitas balai warga.',
      },
      {
        label: 'E',
        text: 'Sila ke-3 saja dengan mewajibkan kelompok minoritas mengalah demi ketenangan sementara.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Identifikasi dua nilai inti di skenario: hormati kebebasan beribadah/anti-eksklusivisme (Sila 1) + gotong royong lintas iman jaga kerukunan warga (Sila 3). | Langkah 2: Pilih Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena moderasi beragama memadukan keteguhan berkeyakinan yang saling menghormati (Sila ke-1) dengan komitmen merawat persatuan di tengah keberagaman (Sila ke-3).\n\nKonsep Kunci: Butir pengamalan Sila ke-1 menekankan toleransi dan kebebasan menjalankan ibadah sesuai agama dan kepercayaan masing-masing tanpa paksaan, sedangkan Sila ke-3 menempatkan persatuan bangsa di atas kepentingan golongan eksklusif.\n\nLangkah Analisis:\n1. Penolakan terhadap monopoli balai warga mencegah eksklusivisme sosial yang berpotensi memicu segregasi antarwarga.\n2. Penjadwalan adil dan pengamanan bersama lintas iman menunjukkan bahwa ketaatan beragama berjalan seiring dengan kerukunan sosial.\n3. Moderasi beragama tidak menyeragamkan ajaran agama, melainkan menolak sikap ekstrem dan intoleran dalam kehidupan bermasyarakat.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena toleransi bukan menyamakan tata cara ibadah, melainkan saling menghormati perbedaan.\n- Opsi E keliru karena persatuan sejati dibangun di atas keadilan setara, bukan pemaksaan kelompok minoritas untuk mengalah.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-24',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Empat Konsensus (NKRI & Desentralisasi Asimetris Berdasarkan Pasal 18B)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Negara Kesatuan dengan Satuan Pemerintahan Khusus dan Istimewa',
    mnemonic: 'DESENTRALISASI ASIMETRIS = Khusus/Istimewa (DIY, Aceh, Papua, DKI) TETAP NKRI (Pasal 1(1) + 18B(1))',
    type: 'mcq',
    prompt:
      'Indonesia mengakui kekhususan tata kelola pemerintahan pada Provinsi Daerah Istimewa Yogyakarta, Aceh, wilayah Papua, serta ibu kota negara melalui undang-undang tersendiri dengan kewenangan berbeda dari provinsi lainnya. Secara ketatanegaraan berdasarkan UUD 1945, pengaturan desentralisasi asimetris tersebut bermakna bahwa:',
    options: [
      {
        label: 'A',
        text: 'Indonesia secara diam-diam telah beralih dari negara kesatuan menjadi negara serikat (federal).',
      },
      {
        label: 'B',
        text: 'Daerah istimewa dan otonomi khusus berwenang merumuskan politik luar negeri serta menerbitkan mata uang sendiri.',
      },
      {
        label: 'C',
        text: 'NKRI tetap merupakan negara kesatuan yang secara konstitusional mengakui satuan pemerintahan daerah bersifat khusus atau istimewa demi menghormati sejarah dan mempercepat kesejahteraan.',
      },
      {
        label: 'D',
        text: 'Semua provinsi lain di Indonesia wajib menyeragamkan struktur pemerintahannya agar tidak ada kekhususan daerah.',
      },
      {
        label: 'E',
        text: 'Kekhususan daerah ditetapkan cukup melalui kesepakatan kepala daerah tanpa memerlukan undang-undang.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Ingat Pasal 1 ayat (1) (NKRI negara kesatuan) + Pasal 18B ayat (1) (negara mengakui satuan pemda khusus/istimewa yang diatur UU). | Langkah 2: Desentralisasi asimetris memperkuat NKRI, bukan negara federal -> kunci Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C menjelaskan secara tepat konsep desentralisasi asimetris dalam kerangka Negara Kesatuan Republik Indonesia berdasarkan Pasal 1 ayat (1) dan Pasal 18B ayat (1) UUD 1945.\n\nDasar Hukum: Pasal 1 ayat (1), Pasal 18, dan Pasal 18B ayat (1) UUD 1945 (negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa yang diatur dengan undang-undang).\n\nLangkah Analisis:\n1. Dalam negara kesatuan, kedaulatan tetap tunggal di tangan pemerintah pusat; kewenangan daerah khusus/istimewa bersumber dari pelimpahan undang-undang nasional.\n2. Urusan pemerintahan absolut (politik luar negeri, pertahanan, keamanan, yustisi, moneter-fiskal nasional, dan agama) tetap menjadi kewenangan pemerintah pusat.\n3. Desentralisasi asimetris mengakomodasi faktor historis (DIY, Aceh), percepatan kesejahteraan dan afirmasi (Papua), serta peran strategis pusat pemerintahan/perekonomian (DKI/DKJ).\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena daerah khusus tidak memiliki konstitusi negara bagian maupun kedaulatan asal seperti negara federal.\n- Opsi B keliru karena politik luar negeri dan mata uang adalah urusan absolut pemerintah pusat.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== BAHASA INDONESIA (6 SOAL: 25..30) ========================
  {
    id: 's5-twk-25',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Penalaran Inferensi Teks Kebijakan Publik)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Inferensi Logis Berbasis Teks Kebijakan Publik Panjang',
    mnemonic: 'INFERENSI SAH = Tersirat Pasti Dari Gabungan Kalimat Teks -> Coret Opsi Ekstrem / Luar Teks',
    type: 'mcq',
    prompt:
      'Bacalah teks kebijakan publik berikut dengan cermat:\n"Program peralihan armada angkutan kota menuju bus listrik di tiga kota metropolitan berhasil menurunkan emisi gas buang koridor utama hingga 38 persen dalam dua tahun pertama. Kendati demikian, kajian evaluasi menunjukkan tingkat perpindahan pengguna mobil pribadi baru mencapai 11 persen karena jadwal angkutan pengumpan dari kawasan permukiman pinggiran belum terintegrasi dengan jam sibuk koridor utama. Di sisi lain, biaya pengadaan awal baterai bus listrik masih lebih tinggi dibandingkan armada diesel, meskipun biaya perawatan dan energi hariannya jauh lebih rendah dalam jangka panjang. Oleh karena itu, pemerintah kota merancang skema pembiayaan bersama pihak swasta sekaligus menata ulang integrasi jadwal rute pengumpan."\nInferensi paling tepat yang didukung sepenuhnya oleh teks tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Program bus listrik dinilai gagal total menurunkan polusi udara di seluruh kota besar Indonesia.',
      },
      {
        label: 'B',
        text: 'Pengguna mobil pribadi menolak beralih ke bus listrik semata-mata karena tarif tiket koridor utama terlalu mahal.',
      },
      {
        label: 'C',
        text: 'Armada diesel secara keseluruhan lebih hemat biaya operasional harian dibandingkan bus listrik dalam jangka panjang.',
      },
      {
        label: 'D',
        text: 'Keberhasilan pengurangan emisi bus listrik belum cukup memaksimalkan peralihan pengguna mobil pribadi tanpa perbaikan integrasi jadwal angkutan pengumpan dan dukungan skema pembiayaan.',
      },
      {
        label: 'E',
        text: 'Pemerintah kota akan menghentikan operasional bus listrik sampai seluruh warga pinggiran memiliki kendaraan listrik pribadi.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Petakan 3 fakta teks: (1) emisi turun 38%, (2) perpindahan mobil pribadi baru 11% akibat rute pengumpan belum terintegrasi, (3) biaya awal tinggi -> butuh skema pembiayaan. | Langkah 2: Gabungkan ketiganya tanpa asumsi luar teks -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D merupakan inferensi yang paling utuh dan sah secara logis karena menyintesis capaian penurunan emisi dengan dua kendala struktural yang diuraikan teks (integrasi pengumpan dan pembiayaan awal).\n\nKonsep Kunci: Inferensi bacaan yang valid harus bertumpu ketat pada keterkaitan premis di dalam teks, tidak bertentangan dengan data eksplisit, serta tidak menambahkan penyebab baru di luar teks.\n\nLangkah Analisis:\n1. Fakta penurunan emisi 38 persen meniadakan klaim kegagalan total (Opsi A).\n2. Rendahnya perpindahan pengguna mobil pribadi (11 persen) dikaitkan langsung dengan jadwal angkutan pengumpan yang belum terintegrasi, bukan soal harga tiket (Opsi B).\n3. Biaya perawatan harian bus listrik justru lebih rendah jangka panjang, berlawanan dengan Opsi C.\n4. Rencana pembiayaan bersama swasta dan penataan ulang jadwal pengumpan menegaskan bahwa solusi harus menyentuh kedua sisi tersebut.\n\nAnalisis Opsi & Jebakan:\n- Opsi B menyisipkan faktor "tarif tiket terlalu mahal" yang sama sekali tidak disebut dalam teks.\n- Opsi C membalik fakta biaya operasional jangka panjang pada kalimat ketiga.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-26',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Pemilihan Diksi Baku KBBI VI)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Ketepatan Ejaan Kata Baku Naskah Dinas (KBBI VI)',
    mnemonic: 'BAKU KBBI VI: risiko (bukan resiko), praktik (bukan praktek), andal (bukan handal), analisis (bukan analisa)',
    type: 'mcq',
    prompt:
      'Manakah kalimat rekomendasi kebijakan berikut yang seluruh pilihan kata bakunya PALING TEPAT sesuai Kamus Besar Bahasa Indonesia (KBBI) edisi terbaru?',
    options: [
      {
        label: 'A',
        text: 'Tim pengawas melakukan analisa resiko secara menyeluruh agar praktek pengelolaan dana berjalan handal.',
      },
      {
        label: 'B',
        text: 'Tim pengawas melakukan analisis risiko secara menyeluruh agar praktik pengelolaan dana berjalan andal.',
      },
      {
        label: 'C',
        text: 'Tim pengawas melakukan analisis resiko secara menyeluruh agar praktik pengelolaan dana berjalan handal.',
      },
      {
        label: 'D',
        text: 'Tim pengawas melakukan analisa risiko secara menyeluruh agar praktek pengelolaan dana berjalan andal.',
      },
      {
        label: 'E',
        text: 'Tim pengawas melakukan analisis risiko secara menyeluruh agar praktek pengelolaan dana berjalan handal.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Cek cepat 4 kata langganan FR TWK: analisis (bukan analisa), risiko (bukan resiko), praktik (bukan praktek), andal (bukan handal). | Langkah 2: Hanya Pilihan B yang memuat keempat bentuk baku tersebut sekaligus.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena keempat kata serapan dan kata sifat kunci (analisis, risiko, praktik, andal) ditulis sesuai lema baku KBBI VI.\n\nDasar Hukum: Pedoman Umum Pembentukan Istilah dan Kamus Besar Bahasa Indonesia (KBBI) Daring Edisi VI, Badan Pengembangan dan Pembinaan Bahasa.\n\nLangkah Analisis:\n1. "analisis" (baku) diserap dari akhiran -is (analysis), bukan "analisa".\n2. "risiko" (baku) mempertahankan vokal "i" pada suku pertama, bukan "resiko".\n3. "praktik" (baku) sejalan dengan pola "praktikum" dan "praktisi", bukan "praktek".\n4. "andal" (baku) tanpa huruf "h" di awal sehingga turunannya adalah "keandalan" dan "mengandalkan", bukan "handal".\n\nAnalisis Opsi & Jebakan:\n- Opsi A salah pada seluruh keempat kata.\n- Opsi C, D, dan E masing-masing mencampur kata baku dan tidak baku untuk mengecoh pembaca yang hanya memeriksa kata pertama.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-27',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Tanda Baca EYD V: Koma Anak Kalimat & Titik Koma)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Penerapan Koma Klausa Bertingkat & Titik Koma Perincian Kompleks (EYD V)',
    mnemonic: 'ANAK DULU -> PAKAI KOMA | INDUK DULU -> TANPA KOMA | PERINCIAN BERKOMA -> PISAH DENGAN TITIK KOMA (;)',
    type: 'mcq',
    prompt:
      'Dalam penyuntingan risalah rapat koordinasi lintas bidang, seorang editor naskah menemukan deretan perincian berkas yang sudah mengandung koma internal serta klausa keterangan yang mendahului induk kalimat. Di antara rumusan berikut, suntingan dengan penempatan tanda baca yang tepat sesuai pedoman ejaan mutakhir terdapat pada:',
    options: [
      {
        label: 'A',
        text: 'Sebelum rapat evaluasi ditutup panitia membagikan tiga paket berkas, yakni laporan realisasi anggaran, neraca aset daerah, daftar hadir peserta rapat, notula sidang paripurna, dan jadwal tindak lanjut, surat tugas verifikasi.',
      },
      {
        label: 'B',
        text: 'Panitia membagikan tiga paket berkas, sebelum rapat evaluasi ditutup; yakni laporan anggaran; neraca aset; dan jadwal tindak lanjut.',
      },
      {
        label: 'C',
        text: 'Sebelum rapat evaluasi ditutup; panitia membagikan tiga paket berkas, yaitu laporan anggaran, neraca aset, daftar hadir, dan notula.',
      },
      {
        label: 'D',
        text: 'Sebelum rapat evaluasi ditutup, panitia membagikan tiga paket berkas: laporan realisasi anggaran; neraca aset daerah; dan jadwal tindak lanjut, tanpa rincian tambahan.',
      },
      {
        label: 'E',
        text: 'Sebelum rapat evaluasi ditutup, panitia membagikan tiga kelompok berkas, yaitu laporan keuangan, neraca aset, dan catatan kas; daftar hadir peserta, notula sidang, dan berita acara; serta jadwal verifikasi, surat tugas, dan daftar kontak.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Cek anak kalimat di depan ("Sebelum rapat evaluasi ditutup,") -> WAJIB diikuti koma (coret Opsi A dan C). | Langkah 2: Cek perincian yang di dalamnya sudah ada tanda koma -> pemisah antarkelompok wajib titik koma (;) -> kunci Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E memenuhi dua kaidah sekaligus dalam EYD V, yakni tanda koma sesudah anak kalimat yang mendahului induk kalimat serta tanda titik koma sebagai pemisah perincian yang telah mengandung tanda koma.\n\nDasar Hukum: Pedoman Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima (EYD V), Bab Penggunaan Tanda Baca (Tanda Koma dan Tanda Titik Koma).\n\nLangkah Analisis:\n1. Klausa "Sebelum rapat evaluasi ditutup" merupakan anak kalimat keterangan waktu di awal kalimat sehingga wajib diakhiri tanda koma sebelum induk kalimat "panitia membagikan...".\n2. Karena setiap kelompok berkas sudah memuat rincian internal yang dipisahkan tanda koma (misalnya "laporan keuangan, neraca aset, dan catatan kas"), batas antar-tiga kelompok besar tersebut wajib dipisahkan tanda titik koma (;).\n3. Struktur tersebut menghilangkan ambiguitas batas antarkelompok rincian.\n\nAnalisis Opsi & Jebakan:\n- Opsi A menghilangkan koma sesudah anak kalimat dan mencampuradukkan seluruh rincian dengan koma biasa sehingga kabur.\n- Opsi B salah menempatkan tanda koma sebelum anak kalimat yang berada sesudah induk kalimat ("...berkas, sebelum...").\n- Opsi C salah memakai titik koma sebagai pemisah anak kalimat dan induk kalimat.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-28',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Keefektifan & Kesejajaran Bentuk Aktif-Pasif)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Kesejajaran Bentuk (Paralelisme) Imbuhan dalam Kalimat Efektif',
    mnemonic: 'SEJAJAR / PARALEL = Semua Aktif (me-, me-, me-) ATAU Semua Pasif (di-, di-, di-) ATAU Semua Nomina (pe-an)',
    type: 'mcq',
    prompt:
      'Cermati kalimat tugas pokok satuan kerja berikut yang belum efektif:\n"Tim pemeriksa internal bertugas menyusun rencana audit, bukti transaksi diverifikasi secara berlapis, serta pelaporan rekomendasi perbaikan kepada pimpinan instansi."\nPerbaikan kalimat agar memenuhi syarat kesejajaran bentuk (paralelisme) kalimat efektif adalah:',
    options: [
      {
        label: 'A',
        text: 'Tim pemeriksa internal bertugas menyusun rencana audit, memverifikasi bukti transaksi secara berlapis, serta melaporkan rekomendasi perbaikan kepada pimpinan instansi.',
      },
      {
        label: 'B',
        text: 'Tim pemeriksa internal bertugas menyusun rencana audit, diverifikasinya bukti transaksi secara berlapis, serta pelaporan rekomendasi perbaikan kepada pimpinan instansi.',
      },
      {
        label: 'C',
        text: 'Tim pemeriksa internal bertugas penyusunan rencana audit, memverifikasi bukti transaksi secara berlapis, serta dilaporkan rekomendasi perbaikan kepada pimpinan instansi.',
      },
      {
        label: 'D',
        text: 'Tugas tim pemeriksa internal adalah rencana audit disusun, memverifikasi bukti transaksi secara berlapis, serta melaporkan rekomendasi perbaikan kepada pimpinan instansi.',
      },
      {
        label: 'E',
        text: 'Tim pemeriksa internal bertugas menyusun rencana audit, verifikasi bukti transaksi secara berlapis, serta dilaporkannya rekomendasi perbaikan kepada pimpinan instansi.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Periksa tiga unsur setara setelah kata "bertugas": kalimat asal mencampur aktif (menyusun), pasif (diverifikasi), dan nomina (pelaporan). | Langkah 2: Cari opsi dengan bentuk seragam semua aktif (menyusun, memverifikasi, melaporkan), yaitu Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A memperbaiki cacat paralelisme dengan menyeragamkan seluruh unsur perincian tugas ke dalam bentuk verba aktif transitif berimbuhan me-.\n\nKonsep Kunci: Kesejajaran (paralelisme) adalah salah satu syarat utama kalimat efektif yang mewajibkan kesamaan bentuk morfologis atau kategori kata pada unsur-unsur yang dirinci secara setara.\n\nLangkah Analisis:\n1. Kalimat asal tidak sejajar karena menggabungkan verba aktif ("menyusun"), klausa pasif ("bukti transaksi diverifikasi"), dan nomina ("pelaporan").\n2. Pada Pilihan A, ketiga rincian tugas seragam berbentuk verba aktif: "menyusun...", "memverifikasi...", dan "melaporkan...".\n3. Kesejajaran ini menjadikan kalimat dinas ringkas, jernih, dan mudah dibaca.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan C tetap mencampur bentuk aktif, pasif, dan nomina ("menyusun", "diverifikasinya", "pelaporan").\n- Opsi D dan E gagal menjaga kesetaraan imbuhan setelah predikat karena menggabungkan klausa pasif dengan verba aktif.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-29',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Konjungsi Intrakalimat vs Antarkalimat)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Ketepatan Pasangan Korelatif & Posisi Konjungsi Pertentangan',
    mnemonic: 'BUKAN..MELAINKAN | TIDAK..TETAPI | , SEDANGKAN (Intrakalimat) | AKAN TETAPI, / NAMUN, (Antarkalimat)',
    type: 'mcq',
    prompt:
      'Perhatikan lima pasangan kalimat berikut terkait laporan pengawasan sarana layanan. Manakah yang menerapkan konjungsi intrakalimat dan konjungsi antarkalimat secara PALING TEPAT?',
    options: [
      {
        label: 'A',
        text: 'Kendala utama keterlambatan bukan kurangnya jumlah petugas, tetapi belum terhubungnya basis data antarbidang. Sedangkan perangkat komputer loket sudah diperbarui bulan lalu.',
      },
      {
        label: 'B',
        text: 'Kendala utama keterlambatan tidak kurangnya jumlah petugas, melainkan belum terhubungnya basis data antarbidang, akan tetapi perangkat komputer loket sudah diperbarui bulan lalu.',
      },
      {
        label: 'C',
        text: 'Kendala utama keterlambatan bukan kurangnya jumlah petugas, melainkan belum terhubungnya basis data antarbidang. Akan tetapi, tim teknis telah menyiapkan integrasi sistem mulai pekan depan.',
      },
      {
        label: 'D',
        text: 'Kendala utama keterlambatan bukan kurangnya jumlah petugas, sedangkan belum terhubungnya basis data antarbidang. Namun tim teknis telah menyiapkan integrasi sistem mulai pekan depan.',
      },
      {
        label: 'E',
        text: 'Tim teknis telah menyiapkan integrasi sistem mulai pekan depan, namun jadwal migrasi data masih menunggu persetujuan kepala balai. Melainkan petugas loket tetap membuka layanan cadangan.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Cek pasangan wajib: "bukan ... melainkan ..." (bukan "bukan ... tetapi" atau "tidak ... melainkan"). | Langkah 2: Cek awal kalimat kedua: "Akan tetapi," (antarkalimat + koma), bukan "Sedangkan" atau "Melainkan" -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena mematuhi kaidah konjungsi korelatif intrakalimat ("bukan..., melainkan...") sekaligus penempatan konjungsi antarkalimat di awal kalimat baru dengan tanda koma ("Akan tetapi,").\n\nKonsep Kunci: Pasangan korelatif baku adalah "bukan... melainkan..." (untuk menyangkal nomina/frasa benda) dan "tidak... tetapi..." (untuk menyangkal verba/adjektiva). Konjungsi "sedangkan", "melainkan", dan "tetapi" hanya dipakai intrakalimat, sedangkan "Akan tetapi," dan "Namun," dipakai antarkalimat.\n\nLangkah Analisis:\n1. Frasa "kurangnya jumlah petugas" adalah frasa nominal sehingga pasangan korelatif yang tepat adalah "bukan..., melainkan...".\n2. "Akan tetapi," diletakkan di awal kalimat kedua dan langsung diikuti tanda koma untuk menyatakan pertentangan antarkalimat.\n3. Penggunaan tanda baca dan makna pertentangan antarkalimat tersusun logis.\n\nAnalisis Opsi & Jebakan:\n- Opsi A salah pasangan ("bukan... tetapi") dan salah meletakkan "Sedangkan" di awal kalimat.\n- Opsi B salah pasangan ("tidak... melainkan") dan menempatkan "akan tetapi" di tengah kalimat.\n- Opsi D menghilangkan koma setelah "Namun", sedangkan Opsi E memakai "namun" di tengah kalimat dan "Melainkan" di awal kalimat.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-twk-30',
    examSet: 5,
    category: 'TWK',
    subtopic: 'Bahasa Indonesia (Penentuan Judul & Ringkasan Paragraf)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pemilihan Judul Representatif & Penulisan Kapital Judul EYD V',
    mnemonic: 'JUDUL TEPAT = Wakili Seluruh Isi (Tidak Terlalu Luas/Sempit) + Kata Tugas (di/pada/untuk/dan) Huruf Kecil',
    type: 'mcq',
    prompt:
      'Bacalah paragraf eksposisi berikut:\n"Penerapan irigasi tetes bertenaga surya yang dilengkapi sensor kelembapan tanah di lahan pertanian kering Nusa Tenggara Timur mampu menekan penggunaan air hingga 45 persen dibandingkan penyiraman konvensional. Air dialirkan langsung ke zona akar sesuai kebutuhan tanaman sehingga penguapan di permukaan tanah berkurang drastis. Berkat efisiensi tersebut, kelompok tani setempat berhasil memperluas masa tanam hortikultura dari satu kali menjadi tiga kali panen dalam setahun serta menaikkan pendapatan keluarga."\nJudul karangan yang paling tepat isi dan penulisan huruf kapitalnya sesuai EYD V adalah:',
    options: [
      {
        label: 'A',
        text: 'Sejarah Pertanian Modern Di Seluruh Wilayah Indonesia',
      },
      {
        label: 'B',
        text: 'Cara Merakit Panel Surya Untuk Kebutuhan Rumah Tangga Pedesaan',
      },
      {
        label: 'C',
        text: 'Efisiensi Irigasi Tetes Bertenaga Surya Di Lahan Kering Nusa Tenggara Timur',
      },
      {
        label: 'D',
        text: 'Efisiensi Irigasi Tetes Bertenaga Surya di Lahan Kering Nusa Tenggara Timur',
      },
      {
        label: 'E',
        text: 'Penurunan Penguapan Permukaan Tanah Pada Musim Kemarau Panjang',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Singkirkan judul terlalu luas (Opsi A) atau menyimpang/terlalu sempit (Opsi B dan E). | Langkah 2: Bandingkan Opsi C vs D dengan aturan kapital judul EYD V: kata depan "di" di tengah judul wajib huruf kecil -> kunci Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D merupakan judul yang paling akurat mewakili gagasan utama seluruh paragraf sekaligus benar secara ortografis berdasarkan kaidah huruf kapital judul dalam EYD V.\n\nDasar Hukum: Pedoman EYD V mengenai Penggunaan Huruf Kapital pada judul buku, artikel, dan makalah (semua kata diawali huruf kapital kecuali kata tugas seperti di, ke, dari, dan, yang, untuk yang tidak terletak pada posisi awal).\n\nLangkah Analisis:\n1. Gagasan utama paragraf mencakup inovasi irigasi tetes bertenaga surya, efisiensi air dan panen, serta lokasi khusus lahan kering Nusa Tenggara Timur.\n2. Pilihan D merangkum keseluruhan fokus tersebut secara ringkas tanpa terlalu luas maupun terlalu sempit.\n3. Kata depan "di" pada Pilihan D ditulis menggunakan huruf kecil ("di Lahan Kering") sesuai kaidah EYD V.\n\nAnalisis Opsi & Jebakan:\n- Opsi C adalah jebakan ejaan yang isinya benar tetapi keliru mengkapitalkan kata depan "Di" di tengah judul.\n- Opsi A terlalu luas cakupannya (seluruh Indonesia), sedangkan Opsi B melenceng ke rumah tangga dan Opsi E hanya mengambil satu detail kalimat kedua.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
];
