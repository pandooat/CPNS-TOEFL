import type { UniversalQuestion } from '../types/question';

const S4_SOURCE = 'Simulasi Real SKD Sesi 4 (FR 2024 & Kisi-Kisi 2026)';

/**
 * 45 Soal TKP HOTS Sesi 4 (s4-tkp-1 .. s4-tkp-45)
 * Komposisi resmi:
 * - 8 Pelayanan Publik (1..8)
 * - 7 Jejaring Kerja (9..15)
 * - 7 Sosial Budaya (16..22)
 * - 8 TIK (23..30)
 * - 8 Profesionalisme (31..38)
 * - 7 Anti-Radikalisme (39..45)
 * Distribusi kunci skor 5: 9A, 8B, 8C, 9D, 11E (menyeimbangkan Sesi 4 menjadi tepat 22A, 22B, 22C, 22D, 22E).
 */
export const SKD_SESSION_4_TKP: UniversalQuestion[] = [
  // ======================== PELAYANAN PUBLIK (8 SOAL: 1..8) ========================
  {
    id: 's4-tkp-1',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Pemohon Salah Alamat Layanan Pascapemekaran Wilayah)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Empati Solutif & Rujukan Terpadu',
    mnemonic: 'PANDU-HUBUNGKAN-TUNTAS = Jangan sekadar menolak, bantu verifikasi dan rujuk jelas!',
    type: 'tkp_weighted',
    prompt:
      'Pascapemekaran wilayah administratif, seorang warga lanjut usia datang ke loket layanan kependudukan kantor Anda untuk mengurus perubahan akta, padahal sejak bulan lalu kewenangan wilayah desanya telah beralih ke kantor kecamatan pemekaran yang berjarak 18 kilometer. Warga tersebut tampak lelah dan kecewa. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyambut dengan ramah, memeriksa kelengkapan berkasnya terlebih dahulu agar tidak bolak-balik, lalu menghubungi petugas loket kecamatan pemekaran untuk mengonfirmasi jadwal layanan atau opsi pendaftaran daring sambil memberikan panduan tertulis yang jelas.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menjelaskan dengan sopan bahwa wilayah desanya sudah berpindah kewenangan dan menuliskan alamat kantor kecamatan baru pada selembar kertas.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Meminta warga tersebut mengecek pengumuman pemekaran wilayah pada papan informasi di depan gedung agar memahami prosedurnya.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Menerima berkasnya secara sepihak lalu menyimpannya di meja tanpa koordinasi resmi karena kasihan melihat usianya.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menolak langsung di loket karena warga seharusnya mencari tahu lokasi kantor yang benar sebelum berangkat.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Identifikasi hambatan warga (salah wilayah + lansia + jarak jauh). | Langkah 2: Skor 5 selalu memadukan empati, cek berkas agar tak sia-sia, dan koordinasi rujukan nyata tanpa melanggar kewenangan.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menghadirkan pelayanan publik prima yang proaktif, empatik, solutif, namun tetap patuh batas kewenangan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Memeriksa kelengkapan berkas agar warga tidak bolak-balik, mengoordinasikan ke loket tujuan, dan memberi panduan tertulis jelas.\n- Skor 4 (Opsi B): Sopan dan informatif, tetapi belum memastikan berkas sudah lengkap atau membantu konfirmasi lintas loket.\n- Skor 3 (Opsi D): Niat baik namun melanggar kewenangan administratif dan berisiko membuat berkas terbengkalai.\n- Skor 2 (Opsi C): Terkesan pasif dan menyulitkan pemohon lanjut usia.\n- Skor 1 (Opsi E): Menyalahkan warga dan bertentangan dengan nilai Berorientasi Pelayanan.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-2',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Aksesibilitas Formulir bagi Pemohon Disabilitas Netra)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Layanan Inklusif & Aksesibel',
    mnemonic: 'RAMAH-PRIVASI-SISTEMIK = Dampingi langsung tanpa langgar privasi + usulkan fitur aksesibel!',
    type: 'tkp_weighted',
    prompt:
      'Seorang pemohon penyandang disabilitas netra datang seorang diri untuk mengajukan surat keterangan usaha, tetapi formulir pendaftaran daring di kios mandiri kantor belum dilengkapi pembaca layar (screen reader) dan panduan huruf braille. Sikap terbaik Anda sebagai petugas layanan adalah:',
    options: [
      {
        label: 'A',
        text: 'Meminta pemohon kembali besok dengan membawa anggota keluarga agar ada yang membacakan formulirnya.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mendampingi langsung di ruang konsultasi yang menjaga privasi data dengan membacakan setiap kolom isian secara akurat untuk disetujui pemohon, lalu mencatat kebutuhan fitur pembaca layar dan braille sebagai usulan perbaikan layanan kepada pimpinan.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Membacakan formulirnya dengan suara lantang di area antrean umum supaya proses pengisian cepat selesai.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Langsung mengisikan seluruh formulir atas nama pemohon tanpa membacakan ulang rincian data agar menghemat waktu.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Mendampingi pengisian formulir di meja loket dengan teliti sampai selesai tanpa menindaklanjuti perbaikan aksesibilitas kios mandiri.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Pemohon difabel netra membutuhkan akses setara sekaligus perlindungan privasi data. | Langkah 2: Skor 5 = pendampingan bermartabat + jaga privasi + eskalasi perbaikan sistemik.',
    explanation:
      'Inti Jawaban: Pilihan B memperoleh skor 5 karena menyelesaikan layanan saat itu secara inklusif, menjaga kerahasiaan data pribadi pemohon, sekaligus mendorong perbaikan infrastruktur aksesibilitas.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menggabungkan bantuan langsung yang akurat, perlindungan privasi, dan perbaikan jangka panjang.\n- Skor 4 (Opsi E): Sudah membantu dengan baik di loket, namun belum memikirkan perbaikan sistem bagi pemohon berikutnya.\n- Skor 3 (Opsi C): Membantu pengisian tetapi mengabaikan privasi data pribadi warga di ruang terbuka.\n- Skor 2 (Opsi D): Menghilangkan hak persetujuan sadar (informed consent) pemohon atas data dirinya.\n- Skor 1 (Opsi A): Menolak layanan secara tidak langsung dan bersikap diskriminatif.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-3',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Permintaan Legalisasi Darurat Medis di Luar Jam Loket)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Diskresi Kemanusiaan Sesuai Prosedur',
    mnemonic: 'EMPATI + KONFIRMASI-ATASAN + PROSEDUR = Tolong kondisi darurat tanpa langgar SOP!',
    type: 'tkp_weighted',
    prompt:
      'Sepuluh menit setelah loket pelayanan resmi ditutup dan petugas sedang merapikan berkas, seorang ibu datang tergesa-gesa sambil menangis meminta pengesahan surat rekomendasi rujukan jaminan kesehatan karena anaknya harus segera menjalani tindakan operasi malam itu juga di rumah sakit provinsi. Tindakan Anda yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak halus dan meminta ibu tersebut datang kembali besok pagi pukul 08.00 sesuai jadwal jam layanan.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menandatangani sendiri surat rekomendasi menggunakan cap kantor meskipun bukan pejabat berwenang agar cepat selesai.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menenangkan pemohon, memverifikasi kelengkapan dokumen daruratnya dengan cepat, dan segera berkoordinasi dengan pejabat penandatangan yang masih berada di kantor atau melalui tanda tangan elektronik sesuai prosedur layanan darurat.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menerima berkasnya terlebih dahulu dan berjanji akan meletakkannya di urutan paling atas besok pagi.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Membantu memeriksa kelengkapan berkasnya dan meminta ibu tersebut langsung menemui pejabat penandatangan sendiri di ruangannya.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Kondisi menyangkut keselamatan jiwa (darurat medis), sementara loket baru 10 menit tutup. | Langkah 2: Pilih opsi yang menolong segera lewat jalur pejabat berwenang/TTE, bukan melanggar wewenang atau kaku menolak.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menunjukkan respons kemanusiaan yang cepat dan solutif terhadap keadaan darurat medis dengan tetap menjaga keabsahan kewenangan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menenangkan warga, memverifikasi berkas, dan memfasilitasi pengesahan resmi yang sah secara hukum.\n- Skor 4 (Opsi E): Sudah berupaya membantu, namun masih melepas pemohon yang sedang panik untuk mencari pejabat sendiri.\n- Skor 3 (Opsi D): Menunjukkan perhatian, tetapi tidak menjawab urgensi tindakan operasi malam itu.\n- Skor 2 (Opsi A): Terlalu kaku terhadap aturan jam loket tanpa kepekaan pada kondisi darurat nyawa.\n- Skor 1 (Opsi B): Pelanggaran berat berupa pemalsuan/pelampauan wewenang yang membuat surat tidak sah secara hukum.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-4',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Lonjakan Pemohon Saat Pembaruan Sistem Kependudukan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Manajemen Krisis Antrean & Transparansi',
    mnemonic: 'INFO-Jujur + PILAH-BERKAS + PRIORITAS-RENTAN = Kendalikan antrean saat sistem melambat!',
    type: 'tkp_weighted',
    prompt:
      'Setelah pembaruan aplikasi pelayanan terpadu pusat, waktu pemrosesan tiap berkas melambat dari 5 menit menjadi 18 menit sehingga ruang tunggu penuh sesak dan warga mulai mengeluh tidak mendapat kepastian. Sebagai koordinator loket harian, langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menutup loket sementara sampai kantor pusat menyelesaikan pembaruan aplikasi tanpa memberi estimasi waktu.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Tetap melayani pemohon satu per satu dalam diam agar petugas tidak terganggu oleh pertanyaan warga.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Mengumumkan adanya gangguan sistem lewat pengeras suara dan meminta warga bersabar menunggu antrean.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menyampaikan permohonan maaf dan estimasi waktu layanan secara transparan, membuka meja pra-verifikasi berkas dan jalur prioritas kelompok rentan, serta menawarkan opsi pengambilan dokumen terjadwal atau pengiriman notifikasi digital saat selesai.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menyampaikan penyebab keterlambatan secara terbuka kepada warga dan menambah kursi tunggu sambil melaporkan kendala ke tim TI.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Warga resah karena ketidakpastian waktu tunggu. | Langkah 2: Skor 5 selalu menggabungkan komunikasi transparan + rekayasa alur antrean (pra-verifikasi/prioritas) + opsi efisien agar warga tak menunggu sia-sia.',
    explanation:
      'Inti Jawaban: Pilihan D memperoleh skor 5 karena mengelola antrean secara menyeluruh lewat transparansi informasi, efisiensi alur pra-verifikasi, perlindungan kelompok rentan, dan fleksibilitas pengambilan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Solusi komprehensif yang langsung menurunkan kepadatan dan ketidakpastian warga.\n- Skor 4 (Opsi E): Komunikatif dan responsif melaporkan gangguan, tetapi belum mengurai kemacetan alur layanan.\n- Skor 3 (Opsi C): Memberi tahu gangguan namun belum memberi kepastian estimasi maupun solusi antrean.\n- Skor 2 (Opsi B): Kurang komunikatif sehingga memicu ketegangan di ruang tunggu.\n- Skor 1 (Opsi A): Menghentikan layanan sepihak tanpa kejelasan bagi warga yang sudah datang.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-5',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Klarifikasi Perbedaan Tarif Baru dengan Brosur Lama)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Transparansi Regulasi & Koreksi Media Informasi',
    mnemonic: 'TUNJUKKAN-REGULASI + TARIK-BROSUR-LAMA = Jaga kepercayaan publik dengan bukti sah!',
    type: 'tkp_weighted',
    prompt:
      'Seorang pemohon memprotes besaran tarif resmi penerimaan negara bukan pajak (PNBP) yang tertera di loket karena masih memegang brosur lama yang baru saja diambilnya dari rak ruang tunggu dengan tarif lebih rendah sebelum peraturan baru berlaku. Sikap Anda yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Meminta pemohon mengikuti tarif baru tanpa perlu menjelaskan dasar hukumnya karena sistem pembayaran tidak bisa diubah.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menyalahkan bagian humas di depan pemohon karena lalai belum mengganti brosur lama di ruang tunggu.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menunjukkan dasar peraturan tarif terbaru dengan ramah dan meminta pemohon mengabaikan brosur lama tersebut.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Meminta pemohon menunggu sambil Anda mencari informasi dari rekan loket lain mengenai kapan tarif baru mulai berlaku.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Meminta maaf atas keberadaan brosur lama di rak informasi, menunjukkan dasar peraturan tarif terbaru beserta simulasi rincian pembayaran resminya secara ramah, serta segera menarik seluruh brosur usang dan memperbarui papan informasi.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Sumber masalah ada pada brosur usang milik instansi sendiri. | Langkah 2: Skor 5 = akui kekhilafan informasi tanpa saling menyalahkan + tunjukkan dasar regulasi + segera tarik brosur lama.',
    explanation:
      'Inti Jawaban: Pilihan E mendapat skor 5 karena menyelesaikan keluhan pemohon secara transparan dan beretika sekaligus langsung menutup akar masalah agar tidak membingungkan warga lain.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Bertanggung jawab atas kelalaian media informasi, edukatif dengan dasar hukum, dan langsung memperbaiki sarana informasi.\n- Skor 4 (Opsi C): Sudah menjelaskan regulasi dengan sopan, tetapi belum mencabut brosur lama yang masih beredar di rak.\n- Skor 3 (Opsi D): Kurang menguasai regulasi layanan sendiri sehingga memperlama pelayanan.\n- Skor 2 (Opsi A): Bersikap defensif dan tidak transparan kepada masyarakat.\n- Skor 1 (Opsi B): Tidak profesional karena melempar kesalahan ke unit internal di hadapan publik.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-6',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Pendampingan Pemohon Berbahasa Daerah di Loket)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Komunikasi Adaptif & Non-Diskriminatif',
    mnemonic: 'TENANG-JEMBATANI-PAHAM = Hilangkan hambatan bahasa tanpa merendahkan warga!',
    type: 'tkp_weighted',
    prompt:
      'Seorang nelayan sepuh datang ke loket pengurusan kartu pelaku usaha perikanan, namun ia hanya fasih berbahasa daerah setempat yang belum Anda kuasai sepenuhnya sehingga tampak bingung saat Anda menjelaskan persyaratan administrasi. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tersenyum ramah, meminta bantuan rekan petugas yang menguasai bahasa daerah tersebut sebagai penerjemah pendamping, menjelaskan tahapan menggunakan alat bantu visual sederhana, dan memastikan nelayan tersebut benar-benar memahami prosesnya hingga tuntas.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Berbicara lebih pelan dalam bahasa Indonesia sederhana dan menggunakan isyarat tangan sebisanya meskipun masih banyak syarat yang kurang jelas.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Menuliskan daftar persyaratan di kertas dengan huruf kapital dan menyerahkannya agar dibacakan orang lain di rumahnya.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Meminta nelayan tersebut pulang dulu dan kembali lagi jika sudah membawa pendamping yang bisa berbahasa Indonesia.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Mempersilakan pemohon berikutnya maju lebih dulu sambil membiarkan nelayan tersebut menunggu sampai ia mengerti sendiri.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Hambatan komunikasi bukan kesalahan pemohon. | Langkah 2: Skor 5 memanfaatkan sumber daya tim (rekan bilingual) + alat bantu visual agar layanan tuntas saat itu juga.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena secara aktif menjembatani kendala bahasa dengan kolaborasi internal dan alat bantu visual sehingga hak layanan warga terpenuhi setara.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Menjamin pemahaman utuh pemohon secara ramah, kolaboratif, dan tuntas.\n- Skor 4 (Opsi B): Menunjukkan kesabaran, namun risiko salah paham syarat administrasi masih tinggi.\n- Skor 3 (Opsi C): Mengalihkan beban pemahaman kepada warga di luar kantor.\n- Skor 2 (Opsi D): Menyulitkan warga dan membuang waktu perjalanan nelayan sepuh.\n- Skor 1 (Opsi E): Mengabaikan dan memperlakukan warga secara tidak setara.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-7',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Menjaga Kerahasiaan Data Kesehatan Pemohon Bantuan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Perlindungan Data Sensitif & Etika Layanan',
    mnemonic: 'PRIVASI-WAJIB + VERIFIKASI-TERTUTUP = Layanan akurat tanpa membuka aib atau data sensitif!',
    type: 'tkp_weighted',
    prompt:
      'Saat bertugas di loket verifikasi bantuan sosial kesehatan, Anda menerima berkas surat keterangan medis penyakit kronis milik seorang warga. Pengantre tepat di belakangnya ternyata adalah tetangga pemohon yang tampak mengintip berkas dan bertanya keras tentang penyakit yang diderita warga tersebut. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Meminta tetangga tersebut mundur dengan suara tegas sambil tetap menyebutkan jenis penyakit pemohon untuk verifikasi data.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menutup berkas medis dengan map pelindung, mengingatkan batas garis privasi antrean secara sopan kepada pengantre di belakang, dan melanjutkan verifikasi data sensitif pemohon dengan suara pelan atau di bilik konsultasi tertutup.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Menjawab singkat bahwa itu hanya pemeriksaan rutin biasa agar tetangganya tidak terus bertanya.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Tetap melanjutkan pemeriksaan berkas tanpa merespons pertanyaan tetangga tersebut dan membiarkannya berdiri tepat di belakang pemohon.',
        weight: 1,
      },
      {
        label: 'E',
        text: 'Mengingatkan pengantre di belakang agar menjaga jarak sesuai garis tunggu lalu memproses berkas pemohon dengan cepat di loket terbuka.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Data rekam medis adalah data pribadi spesifik (UU PDP). | Langkah 2: Skor 5 melindungi dokumen secara fisik (map) + jaga jarak antrean secara santun + verifikasi tertutup.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena melindungi martabat serta kerahasiaan data medis pemohon secara menyeluruh tanpa memicu keributan di ruang layanan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Mengamankan dokumen secara fisik, menegakkan garis privasi secara santun, dan memindahkan klarifikasi sensitif ke ruang/intonasi terjaga.\n- Skor 4 (Opsi E): Sudah menertibkan jarak antrean, namun perlindungan visual atas berkas medis belum optimal.\n- Skor 3 (Opsi C): Tetap membicarakan kondisi pemohon dengan pihak ketiga yang tidak berhak.\n- Skor 2 (Opsi A): Justru membocorkan informasi penyakit secara lisan di ruang terbuka.\n- Skor 1 (Opsi D): Lalai melindungi kerahasiaan data sensitif warga.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-8',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Inovasi Layanan Keliling bagi Wilayah Kepulauan)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Inovasi Jemput Bola Berbasis Data',
    mnemonic: 'JEMPUT-BOLA + JADWAL-TERPADU + KOLABORASI-DESA = Dekatkan negara ke warga terjauh!',
    type: 'tkp_weighted',
    prompt:
      'Data evaluasi tahunan menunjukkan angka kepemilikan dokumen administrasi dasar di tiga pulau terluar wilayah kerja Anda masih di bawah 45% karena biaya penyeberangan perahu menuju kantor kabupaten sangat mahal bagi warga. Gagasan inovasi layanan yang paling berdampak untuk Anda usulkan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mewajibkan pemerintah desa setempat mengumpulkan seluruh dokumen asli warga lalu mengirimkannya lewat jasa titipan setiap akhir bulan.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Memberikan potongan biaya administrasi bagi warga pulau yang bersedia datang langsung ke kantor kabupaten.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Menyusun program layanan keliling terpadu terjadwal langsung ke pulau terluar menggunakan perangkat perekaman portabel dengan menggandeng pemerintah desa untuk pra-pendataan warga sehingga dokumen dapat terbit tuntas di lokasi.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Membuat loket khusus warga kepulauan di kantor kabupaten agar saat menyeberang mereka tidak perlu mengantre lama.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menunggu anggaran pembangunan kantor cabang permanen di setiap pulau meskipun membutuhkan waktu bertahun-tahun.',
        weight: 1,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Akar masalah = biaya dan jarak penyeberangan warga pulau. | Langkah 2: Skor 5 menyelesaikan akar masalah langsung lewat layanan jemput bola portabel + pra-pendataan desa.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena langsung memotong hambatan geografis dan biaya warga melalui inovasi layanan jemput bola terpadu yang realistis dan terukur.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menghadirkan layanan tuntas di lokasi warga dengan dukungan perangkat portabel dan pra-pendataan desa.\n- Skor 4 (Opsi D): Membantu efisiensi di kantor kabupaten, tetapi belum mengatasi mahalnya ongkos penyeberangan warga.\n- Skor 3 (Opsi B): Kurang relevan karena dokumen dasar umumnya gratis dan beban terbesar adalah transportasi laut.\n- Skor 2 (Opsi A): Berisiko tinggi atas kehilangan dokumen asli dan belum mencakup perekaman biometrik langsung.\n- Skor 1 (Opsi E): Pasif dan menunda pemenuhan hak dasar masyarakat terlalu lama.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== JEJARING KERJA (7 SOAL: 9..15) ========================
  {
    id: 's4-tkp-9',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Integrasi Database Antar-OPD dalam Penanganan Stunting)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Kolaborasi Lintas Instansi & Standarisasi Data',
    mnemonic: 'SATU-STANDAR + FORUM-BERSAMA + DUKUNG-TERTINGGAL = Hapus ego sektoral lintas unit!',
    type: 'tkp_weighted',
    prompt:
      'Dalam program percepatan penurunan stunting daerah, dinas kesehatan, dinas sosial, dan dinas kependudukan masih memegang versi daftar sasaran berbeda sehingga bantuan gizi sering tumpang tindih. Sebagai analis perencana yang ditunjuk mengoordinasikan lintas perangkat daerah, langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memilih data milik satu dinas yang paling rapi lalu meminta dinas lain meninggalkan catatannya tanpa pembahasan.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Melaporkan perbedaan data tersebut ke kepala daerah dan menyerahkan sepenuhnya penyelesaian kepada masing-masing kepala dinas.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Membiarkan tiap dinas berjalan dengan basis data masing-masing agar tidak memicu konflik kewenangan.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menginisiasi rapat teknis pemadanan data lintas tiga dinas untuk menyepakati satu identitas rujukan tunggal berbasis NIK, pembagian peran pemutakhiran berkala, dan dasbor pemantauan bersama yang transparan.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Mengirim surat edaran resmi berisi tenggat waktu agar ketiga dinas menyerahkan rekap data dalam format seragam pekan depan.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Ego sektoral dan beda definisi data tidak selesai hanya dengan surat edaran. | Langkah 2: Skor 5 = duduk bersama lintas dinas + sepakati standar rujukan tunggal + mekanisme pemutakhiran berkelanjutan.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena membangun jejaring kerja kolaboratif yang menghilangkan ego sektoral melalui kesepakatan standar data tunggal dan tata kelola pembaruan bersama.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Memfasilitasi pemadanan bersama, standar tunggal berbasis NIK, dan pemantauan kolaboratif.\n- Skor 4 (Opsi E): Sudah menuntut keseragaman format, tetapi belum memfasilitasi penyelesaian beda definisi di lapangan.\n- Skor 3 (Opsi B): Cenderung melempar tanggung jawab koordinasi ke pimpinan puncak.\n- Skor 2 (Opsi A): Sepihak dan berpotensi memicu resistensi antar-OPD.\n- Skor 1 (Opsi C): Membiarkan pemborosan anggaran dan salah sasaran program publik.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-10',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Menyelesaikan Kebuntuan Rapat Lintas Sektor)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Mediasi Win-Win & Orientasi Tujuan Bersama',
    mnemonic: 'FOKUS-TUJUAN + DATA-OBJEKTIF + SOLUSI-TENGAH = Cairkan kebuntuan tanpa berpihak!',
    type: 'tkp_weighted',
    prompt:
      'Rapat lintas sektor penyusunan jalur distribusi bantuan logistik bencana menemui jalan buntu selama dua jam karena perwakilan unit perhubungan mengutamakan efisiensi biaya angkut, sedangkan perwakilan unit tanggap darurat mendesak kecepatan tempuh meski biaya lebih tinggi. Sebagai moderator teknis, langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menunda rapat hingga pekan depan agar kedua pihak mendinginkan suasana terlebih dahulu.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Langsung memihak unit tanggap darurat karena alasan kemanusiaan dan meminta unit perhubungan mengikuti.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Menghentikan perdebatan lalu memutuskan jadwal secara sepihak agar rapat cepat ditutup.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Meminta kedua perwakilan menuliskan usulan masing-masing untuk diserahkan ke pimpinan agar pimpinan yang memilih salah satu.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mengingatkan tujuan bersama penyelamatan korban dan akuntabilitas anggaran, lalu memetakan skema hibrida berbasis zonasi risiko: jalur cepat untuk wilayah darurat kritis dan jalur hemat biaya untuk suplai lanjutan agar kedua prinsip terpenuhi.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Kedua pihak membawa nilai valid (kecepatan vs efisiensi). | Langkah 2: Skor 5 mengintegrasikan kedua kebutuhan dalam solusi sintetis (skema zonasi hibrida) berbasis tujuan bersama.',
    explanation:
      'Inti Jawaban: Pilihan E memperoleh skor 5 karena menunjukkan kemampuan mediasi kolaboratif yang menjembatani kepentingan dua sektor menjadi keputusan operasional yang optimal.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Mengembalikan fokus pada misi bersama dan menyusun kompromi cerdas berbasis zonasi risiko.\n- Skor 4 (Opsi D): Netral dan tertib administrasi, tetapi belum berupaya mencari titik temu di forum teknis.\n- Skor 3 (Opsi B): Mengabaikan perspektif akuntabilitas anggaran mitra kerja.\n- Skor 2 (Opsi A): Menunda keputusan yang bersifat mendesak dalam kesiapsiagaan bencana.\n- Skor 1 (Opsi C): Otoriter dan merusak semangat jejaring kerja lintas sektor.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-11',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Menyambut Pegawai Pindahan dari Instansi Daerah)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Inklusi Tim & Pertukaran Pengalaman',
    mnemonic: 'SAMBUT-KENALKAN-GALI = Buat anggota baru cepat menyatu dan produktif!',
    type: 'tkp_weighted',
    prompt:
      'Unit kerja Anda di instansi pusat baru menerima seorang pegawai pindahan dari pemerintah kabupaten. Selama pekan pertama, ia tampak ragu menyampaikan pendapat dalam diskusi karena merasa belum mengenal ritme kerja pusat dan sebagian anggota tim masih berkelompok dengan rekan lama. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengajak berkenalan secara hangat, memperkenalkannya pada alur kerja serta kontak kunci unit, dan secara aktif mengundang perspektif pengalaman lapangannya dari daerah saat diskusi tim berlangsung.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Mengirimkan kumpulan dokumen panduan standar operasional melalui surel agar ia bisa mempelajarinya secara mandiri.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Menunggu ia bertanya terlebih dahulu supaya tidak terkesan menggurui pegawai yang sudah berpengalaman.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Memberinya tugas administratif ringan saja terlebih dahulu tanpa mengajaknya masuk rapat strategis tim.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Tetap fokus pada kelompok kerja lama karena ia seharusnya bisa beradaptasi sendiri sebagai ASN berpengalaman.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Pegawai mutasi daerah membawa wawasan lapangan yang berharga bagi pusat. | Langkah 2: Skor 5 = inisiatif membuka ruang inklusi + bimbing alur kerja + hargai kontribusinya di forum tim.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena membangun lingkungan kerja inklusif yang mempercepat adaptasi rekan baru sekaligus memanfaatkan pengalaman daerahnya untuk memperkaya kinerja tim.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Proaktif menyambut, mengenalkan jejaring internal, dan mengapresiasi sudut pandangnya dalam rapat.\n- Skor 4 (Opsi B): Membantu secara informasional, tetapi kurang sentuhan relasi sosial dan pelibatan aktif.\n- Skor 3 (Opsi C): Terlalu pasif dalam membangun kedekatan kerja.\n- Skor 2 (Opsi D): Membatasi ruang kontribusi rekan baru dan memperlambat integrasi tim.\n- Skor 1 (Opsi E): Mempertahankan klik/eksklusivitas yang melemahkan kekompakan organisasi.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-12',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Kemitraan Riset dengan Kampus Lokal dan Komunitas Tani)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Kolaborasi Pentahelix Berkelanjutan',
    mnemonic: 'PERAN-JELAS + KOMUNIKASI-RUTIN + MANFAAT-NYATA = Kemitraan eksternal tidak berhenti di MoU!',
    type: 'tkp_weighted',
    prompt:
      'Instansi Anda menggandeng fakultas pertanian universitas lokal dan kelompok tani untuk mengembangkan sistem peringatan dini hama tanaman. Agar kerja sama tidak berhenti sebatas penandatanganan nota kesepahaman (MoU), langkah paling strategis yang Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyerahkan seluruh proses riset kepada pihak kampus lalu meminta laporan akhir pada penutupan tahun anggaran.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menyusun rencana kerja bersama yang merinci peran tiap pihak, menetapkan indikator capaian lapangan, mengadakan pertemuan evaluasi berkala bersama petani penguji, dan mendokumentasikan hasil agar mudah direplikasi.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Membuat grup pesan singkat bersama dosen dan pengurus kelompok tani untuk berbagi foto kegiatan sewaktu-waktu.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menyusun jadwal kunjungan monitoring dari instansi setiap tiga bulan sekali untuk memeriksa perkembangan alat di kampus.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Memublikasikan seremoni penandatanganan MoU secara luas di media agar publik mengetahui adanya kerja sama.',
        weight: 1,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Ciri kemitraan bermakna = ada rencana kerja operasional + keterlibatan pengguna akhir (petani) + evaluasi terukur. | Langkah 2: Pilih Opsi B.',
    explanation:
      'Inti Jawaban: Pilihan B mendapat skor 5 karena menerjemahkan kemitraan formal menjadi kolaborasi operasional yang terukur, partisipatif melibatkan petani, dan berkelanjutan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menetapkan pembagian peran jelas, target lapangan terukur, umpan balik pengguna akhir, dan replikasi.\n- Skor 4 (Opsi D): Sudah ada pemantauan berkala, namun petani sebagai pengguna akhir belum dilibatkan aktif dalam uji coba.\n- Skor 3 (Opsi C): Komunikasi bersifat informal tanpa kerangka capaian kerja yang jelas.\n- Skor 2 (Opsi A): Melepas peran pendampingan dan tidak menyinergikan kebutuhan lapangan.\n- Skor 1 (Opsi E): Hanya mengejar pencitraan seremonial tanpa substansi pelaksanaan.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-13',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Menerima Masukan Kritis dari Rekan Muda dalam Proyek)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Keterbukaan Kolaboratif Lintas Senioritas',
    mnemonic: 'DENGAR-UJI-APRESIASI = Ide terbaik menang lewat data, bukan senioritas!',
    type: 'tkp_weighted',
    prompt:
      'Sebagai pegawai yang sudah delapan tahun menangani penyusunan jadwal distribusi logistik, rancangan alur kerja yang Anda presentasikan dikritisi secara terbuka oleh anggota tim termuda yang baru bergabung empat bulan karena dianggap memiliki potensi hambatan pada tahap verifikasi gudang. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menjelaskan bahwa pola tersebut sudah dipakai bertahun-tahun sehingga anggota baru sebaiknya mempelajari sistem terlebih dahulu sebelum mengkritik.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mencatat sarannya sekadar formalitas di notulen rapat namun tetap menjalankan rancangan awal Anda.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Mengapresiasi kejeliannya, memintanya memaparkan simulasi titik hambatan yang ditemukan, lalu menguji bersama tim untuk memadukan keunggulan alur lama dan perbaikan usulannya demi kinerja terbaik.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Langsung mengganti seluruh rancangan Anda dengan idenya tanpa pengujian agar tidak dianggap antikritik.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Mendengarkan kritiknya dengan tenang di rapat dan berjanji akan meninjau kembali rancangan tersebut secara pribadi selepas rapat.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Jangan terjebak ego senioritas maupun asal setuju tanpa uji data. | Langkah 2: Skor 5 = apresiasi + uji bersama berbasis fakta + integrasikan solusi terbaik.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menumbuhkan budaya psikologis yang aman dalam tim, objektif terhadap data, dan menghargai kontribusi lintas generasi.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Mengapresiasi kritik, menggali bukti simulasi, dan menyempurnakan alur secara kolaboratif.\n- Skor 4 (Opsi E): Terbuka dan tenang menerima masukan, tetapi belum melibatkan pemberi ide dalam proses perbaikan bersama.\n- Skor 3 (Opsi D): Tidak selektif karena langsung merombak tanpa validasi risiko.\n- Skor 2 (Opsi B): Bersikap semu dan menutup ruang inovasi tim.\n- Skor 1 (Opsi A): Defensif berbasis senioritas yang mematikan keberanian berpendapat.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-14',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Pembagian Peran Saat Anggota Tim Cuti Melahirkan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Solidaritas & Kontinuitas Operasional Tim',
    mnemonic: 'SERAH-TERIMA-TERTATA + BAGI-ADIL = Hak rekan terjaga, target tim tetap aman!',
    type: 'tkp_weighted',
    prompt:
      'Salah satu anggota tim Anda akan memasuki cuti melahirkan selama tiga bulan tepat saat proyek pendampingan UMKM sedang berjalan aktif. Beberapa rekan lain mengeluhkan potensi bertambahnya beban kerja apabila tugasnya dialihkan. Sebagai sesama anggota tim inti, sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Meminta rekan yang cuti tetap membalas pesan kerja dan menyelesaikan laporan ringan dari rumah agar tim tidak terbebani.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menawarkan diri mengambil alih seluruh pekerjaannya sendirian tanpa berdiskusi dengan tim meski berisiko membuat tugas utama Anda terlambat.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Menyerahkan seluruh pengaturan pembagian kerja kepada atasan dan hanya mengerjakan bagian yang ditugaskan kepada Anda.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Mengusulkan rapat transisi lebih awal untuk memetakan daftar pekerjaan prioritas, membuat catatan serah terima yang rapi, dan membagi dukungan tugas secara proporsional bersama tim sesuai kapasitas masing-masing agar hak cutinya terlindungi dan target tetap tercapai.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Mengusulkan agar seluruh pendampingan di wilayah kerjanya ditunda saja sampai ia selesai cuti melahirkan.',
        weight: 2,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Cuti melahirkan adalah hak penuh pegawai; mengorbankan diri sendirian juga bukan kerja tim sehat. | Langkah 2: Skor 5 = transisi terstruktur + pembagian proporsional lintas tim.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menyeimbangkan penghormatan atas hak cuti rekan kerja dengan kesinambungan kinerja tim melalui perencanaan serah terima yang adil dan terukur.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Mengatur transisi dini, dokumentasi serah terima, dan distribusi beban proporsional seluruh tim.\n- Skor 4 (Opsi C): Patuh arahan namun belum menunjukkan inisiatif meredakan keluhan dan merancang solusi kolektif.\n- Skor 3 (Opsi B): Niat solidaritas tinggi, tetapi tidak realistis dan berisiko menurunkan mutu kerja sendiri.\n- Skor 2 (Opsi E): Merugikan masyarakat penerima layanan UMKM.\n- Skor 1 (Opsi A): Melanggar hak cuti melahirkan pegawai.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-15',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Menyelaraskan Indikator Kerja Dua Direktorat)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Penyelarasan Kinerja Lintas Unit (Cascading)',
    mnemonic: 'SELA-SASARAN + JADWAL-SINKRON = Dua unit kuat saat saling mendukung indikator!',
    type: 'tkp_weighted',
    prompt:
      'Direktorat perencanaan tempat Anda bertugas membutuhkan data hasil pengawasan dari direktorat inspeksi paling lambat pekan kedua setiap triwulan, sementara direktorat inspeksi baru menargetkan finalisasi laporan pada akhir bulan. Akibatnya jadwal perencanaan kerap meleset. Langkah kolaboratif terbaik yang Anda tempuh adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyusun perencanaan tanpa menunggu data pengawasan lalu mencantumkan catatan bahwa keterlambatan disebabkan direktorat inspeksi.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mengirim surat teguran administratif setiap triwulan agar direktorat inspeksi mempercepat tenggatnya.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menunggu hingga laporan final keluar pada akhir bulan meskipun rencana kerja direktorat Anda selalu terlambat.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Meminta staf direktorat inspeksi secara personal mengirimkan draf mentah sebelum disetujui pimpinan mereka.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mengajak tim direktorat inspeksi duduk bersama menyepakati mekanisme rilis data bertahap (ringkasan temuan awal tervalidasi pada pekan kedua dan pembaruan final di akhir bulan) yang dituangkan dalam kesepakatan jadwal kerja lintas unit.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Benturan jadwal antarunit diselesaikan lewat desain alur kerja bertahap (staged handoff), bukan saling menyalahkan atau jalur informal tak resmi. | Langkah 2: Pilih Opsi E.',
    explanation:
      'Inti Jawaban: Pilihan E memperoleh skor 5 karena membangun sinergi kelembagaan yang realistis melalui skema berbagi data bertahap yang disepakati resmi oleh kedua direktorat.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Mengakomodasi ritme kerja kedua unit lewat ringkasan tervalidasi bertahap dalam kesepakatan resmi.\n- Skor 4 (Opsi D): Proaktif mencari solusi cepat, tetapi jalur informal tanpa validasi resmi berisiko menimbulkan kesalahan data dan gesekan tata kelola.\n- Skor 3 (Opsi C): Pasif menerima keterlambatan berulang tanpa inisiatif perbaikan.\n- Skor 2 (Opsi B): Pendekatan konfrontatif yang merusak hubungan antardirektorat.\n- Skor 1 (Opsi A): Ego sektoral yang menurunkan mutu perencanaan sekaligus menyalahkan unit lain.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== SOSIAL BUDAYA (7 SOAL: 16..22) ========================
  {
    id: 's4-tkp-16',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Penyesuaian Etika Busana dan Adat di Wilayah Penugasan Baru)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Adaptasi Norma Lokal Tanpa Hilang Identitas',
    mnemonic: 'PAHAMI-HORMATI-SESUAIKAN = Di mana bumi dipijak, di situ langit dijunjung!',
    type: 'tkp_weighted',
    prompt:
      'Anda baru dipindahtugaskan ke kabupaten yang memiliki tradisi adat kuat mengenai tata krama bertamu dan kesopanan berbusana saat menghadiri pertemuan desa. Gaya santai yang biasa Anda gunakan di kota asal sempat dipandang kurang santun oleh para tetua kampung. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Segera mempelajari tata krama dan etika berpakaian setempat dari pegawai senior atau tokoh lokal, menyesuaikan penampilan serta cara menyapa saat menghadiri kegiatan lapangan, dan tetap menjalankan tugas secara profesional.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Tetap berpakaian standar dinas seperti biasa dan hanya menyesuaikan cara menyapa ketika ditegur langsung.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Menjelaskan kepada tetua kampung bahwa sebagai aparatur modern yang terpenting adalah hasil kerja, bukan cara berpakaian.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menghindari pertemuan langsung di balai kampung dan memilih berkomunikasi lewat pesan tertulis saja.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Berusaha bersikap lebih sopan saat bertemu tetua kampung sambil perlahan mengamati kebiasaan lokal dari kejauhan.',
        weight: 4,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: ASN perekat bangsa wajib adaptif terhadap kearifan lokal tanpa defensif. | Langkah 2: Skor 5 = aktif belajar adat setempat + langsung menyesuaikan sikap dan busana.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menunjukkan kecerdasan kultural (cultural intelligence) yang cepat belajar dan menghormati norma lokal demi kelancaran pengabdian.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Aktif belajar etika lokal, cepat beradaptasi dalam sikap dan busana, serta menjaga profesionalitas.\n- Skor 4 (Opsi E): Sudah berniat menghormati, tetapi pendekatannya masih pasif dan lambat.\n- Skor 3 (Opsi B): Hanya berubah jika ditegur sehingga berpotensi mengulang kesalahpahaman.\n- Skor 2 (Opsi D): Menghindar justru memperlebar jarak sosial dengan lingkungan penugasan.\n- Skor 1 (Opsi C): Bersikap arogan dan tidak sensitif terhadap nilai budaya setempat.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-17',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Menghormati Tradisi Musyawarah Adat Sebelum Pembangunan Irigasi)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Integrasi Kearifan Lokal dalam Program Pemerintah',
    mnemonic: 'LIBATKAN-ADAT + SELARASKAN-TEKNIS = Program teknis sukses bila menyatu dengan tradisi!',
    type: 'tkp_weighted',
    prompt:
      'Saat merencanakan rehabilitasi saluran irigasi desa, kajian teknis menunjukkan jalur tercepat melintasi mata air yang secara turun-temurun dijaga melalui ritual adat sebagai kawasan sumber air sakral. Sebagian penduduk setempat cemas tradisi perlindungan alam mereka akan rusak. Langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap memulai konstruksi sesuai peta teknis demi mengejar target serapan anggaran semester berjalan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menggelar musyawarah terbuka bersama pemangku adat dan penduduk desa untuk memahami batas kawasan sakral, lalu menyelaraskan desain teknis saluran agar tidak merusak situs mata air sekaligus memperkuat nilai pelestarian lingkungan adat.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Membatalkan seluruh rencana perbaikan irigasi agar tidak terjadi gesekan sosial di desa tersebut.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Memberikan kompensasi dana kepada pengurus desa agar jalur teknis awal dapat tetap digunakan.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Mendengarkan aspirasi pemangku adat lalu meneruskannya ke konsultan perencana untuk dipertimbangkan bila anggaran memungkinkan.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Tradisi penjagaan mata air sebenarnya selaras dengan konservasi lingkungan. | Langkah 2: Skor 5 = dialog inklusif + modifikasi desain teknis yang menghormati kearifan lokal.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena menyinergikan tujuan pembangunan teknis dengan pelestarian kearifan lokal melalui dialog bermartabat dan solusi desain yang aman.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menghormati forum adat, melindungi situs sakral sekaligus konservasi air, dan tetap menuntaskan perbaikan irigasi.\n- Skor 4 (Opsi E): Mau mendengar aspirasi, tetapi komitmen penyelarasan desainnya masih belum tegas.\n- Skor 3 (Opsi D): Pendekatan transaksional yang tidak menghargai nilai sakral dan ekologis tradisi.\n- Skor 2 (Opsi C): Mengorbankan kebutuhan pengairan pertanian desa karena enggan bermusyawarah.\n- Skor 1 (Opsi A): Memaksakan proyek secara sepihak yang memicu konflik sosial berkepanjangan.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-18',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Menjaga Keharmonisan Keberagaman Kuliner di Asrama Diklat)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Empati & Pengaturan Ruang Bersama Multikultural',
    mnemonic: 'HARGAI-SELERA + ATUR-VENTILASI = Kebersamaan nyaman tanpa menyinggung identitas daerah!',
    type: 'tkp_weighted',
    prompt:
      'Selama mengikuti pelatihan klasikal di asrama yang dihuni peserta dari berbagai provinsi, seorang peserta sering membawa lauk tradisional daerah asalnya beraroma sangat tajam ke ruang makan bersama sehingga beberapa peserta lain tampak tidak nyaman dan mulai membicarakannya di belakang. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Ikut menegurnya keras di ruang makan agar tidak lagi membawa makanan beraroma menyengat.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Memilih makan di kamar sendiri supaya terhindar dari aroma makanan tersebut dan tidak terlibat masalah.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Meredam gunjingan dengan mengajak teman-teman menghargai kekayaan kuliner Nusantara, sekaligus mengajak dialog hangat bersama peserta tersebut dan pengelola asrama mengenai penataan tempat makan terbuka atau wadah tertutup agar semua tetap nyaman.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Melaporkan keluhan aroma makanan itu langsung kepada panitia asrama agar dibuat larangan membawa makanan dari luar.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menyampaikan secara pribadi dan sopan kepada peserta tersebut bahwa sebagian penghuni kurang terbiasa dengan aroma lauknya.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Ada dua isu: gunjingan di belakang + kenyamanan ruang bersama. | Langkah 2: Skor 5 menghentikan gunjingan dengan semangat Bhinneka sekaligus mencari solusi praktis penataan ruang yang adil.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menumbuhkan sikap saling menghormati keragaman budaya kuliner sekaligus menawarkan pengaturan praktis tanpa melukai perasaan siapa pun.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menghentikan perundungan pasif, menghargai kekayaan kuliner, dan memberi solusi teknis ruang bersama yang nyaman.\n- Skor 4 (Opsi E): Sudah menjaga etika komunikasi empat mata, namun belum menghentikan gunjingan dan menawarkan solusi ruang.\n- Skor 3 (Opsi D): Pendekatan larangan kaku yang kurang mengedepankan kekeluargaan.\n- Skor 2 (Opsi B): Menarik diri sehingga ketegangan antarpeserta dibiarkan membesar.\n- Skor 1 (Opsi A): Mempermalukan identitas budaya peserta lain di depan umum.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-19',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Meredam Prasangka Stereotip Gender di Lingkungan Birokrasi)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Kesetaraan Gender & Meritokrasi Penugasan',
    mnemonic: 'KOMPETENSI-BUKAN-STEREOTIP = Nilai kapasitas objektif, dukung keselamatan semua!',
    type: 'tkp_weighted',
    prompt:
      'Dalam pemilihan ketua lapangan survei infrastruktur daerah terpencil, seorang pegawai perempuan yang memiliki rekam jejak teknis terbaik dan menyatakan siap bertugas justru diragukan sebagian peserta rapat hanya karena anggapan stereotip bahwa tugas lapangan berat sebaiknya dipimpin laki-laki. Sikap Anda dalam forum tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Diam saja karena tidak ingin berdebat soal pandangan budaya tradisional di dalam rapat.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menyetujui pendapat mayoritas agar pemilihan ketua segera selesai tanpa perdebatan panjang.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Mengusulkan agar pegawai perempuan itu dijadikan wakil saja sementara ketuanya tetap laki-laki.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menyampaikan secara santun dan berbasis data bahwa penunjukan harus mengacu pada kompetensi, kesiapan, dan rekam jejak terbaik tanpa bias gender, serta mengusulkan dukungan logistik dan standar keselamatan lapangan yang memadai bagi seluruh petugas.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Membela hak pegawai perempuan tersebut dengan nada emosional dan menyindir rekan yang berpandangan konservatif.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Uji TKP Sosial Budaya menilai kesetaraan gender dan penghapusan stereotip secara santun. | Langkah 2: Skor 5 = tegaskan meritokrasi berbasis data + cara penyampaian elegan + dukung keselamatan lapangan.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menegakkan kesetaraan gender dan prinsip meritokrasi secara objektif, santun, serta konstruktif demi keberhasilan penugasan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Menolak bias gender dengan argumen berbasis kompetensi dan solusi keselamatan nyata bagi semua.\n- Skor 4 (Opsi E): Berpihak pada kesetaraan, namun cara penyampaian emosional dapat memicu polarisasi di ruang kerja.\n- Skor 3 (Opsi C): Masih berkompromi dengan bias gender meski terlihat moderat.\n- Skor 2 (Opsi A): Pasif membiarkan diskriminasi halus berlangsung.\n- Skor 1 (Opsi B): Menguatkan stereotip gender yang mencederai prinsip keadilan ASN.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-20',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Adaptasi Dialek dan Sopan Santun Lintas Budaya Nusantara)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Pengelolaan Salah Paham Komunikasi Antarbudaya',
    mnemonic: 'KLARIFIKASI-HANGAT + PAHAMI-KONTEKS = Beda makna kata bukan berarti kurang ajar!',
    type: 'tkp_weighted',
    prompt:
      'Dalam diskusi santai antarpegawai dari latar belakang daerah berbeda, seorang pegawai dari wilayah timur menggunakan kata sapaan akrab khas daerahnya yang oleh pegawai dari wilayah lain disalahartikan sebagai nada meremehkan sehingga suasana mendadak canggung. Tindakan terbaik Anda yang memahami kedua konteks budaya tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Membiarkan mereka menyelesaikannya sendiri supaya Anda tidak dianggap ikut campur.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menyalahkan pegawai dari wilayah timur karena seharusnya tidak memakai sapaan daerah di kantor.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Langsung mengalihkan topik pembicaraan ke urusan pekerjaan tanpa meluruskan salah paham yang terjadi.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mendatangi pegawai yang tersinggung setelah diskusi bubar untuk menjelaskan bahwa rekannya tidak bermaksud meremehkan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mencairkan suasana saat itu juga secara hangat dengan menjelaskan makna akrab sapaan tersebut dalam budaya asalnya sekaligus mengajak semua saling mengenal perbedaan nuansa bahasa daerah agar terjalin keakraban yang saling menghormati.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Anda memegang kunci pemahaman kedua budaya (jembatan kultural). | Langkah 2: Skor 5 meluruskan salah paham secara hangat saat itu juga dan menjadikannya momen belajar lintas budaya.',
    explanation:
      'Inti Jawaban: Pilihan E memperoleh skor 5 karena berperan aktif sebagai perekat sosial budaya yang mencairkan salah paham secara langsung dan edukatif tanpa menyudutkan pihak mana pun.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Meluruskan konteks budaya seketika dengan hangat sehingga keakraban pulih dan wawasan lintas budaya meningkat.\n- Skor 4 (Opsi D): Baik untuk meredakan salah paham secara privat, tetapi suasana canggung di forum sempat membekas.\n- Skor 3 (Opsi C): Mengalihkan topik tanpa menyelesaikan akar salah paham.\n- Skor 2 (Opsi A): Pasif meski memiliki kemampuan menjembatani.\n- Skor 1 (Opsi B): Bersikap etnosentris dan menyudutkan budaya daerah tertentu.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-21',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Toleransi Ruang Ibadah dan Hari Besar di Kantor Perwakilan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Fasilitasi Toleransi Beragama yang Adil',
    mnemonic: 'ADIL-FASILITASI + SALING-JAGA = Harmoni tumbuh saat semua keyakinan dihormati setara!',
    type: 'tkp_weighted',
    prompt:
      'Kantor perwakilan tempat Anda bertugas memiliki ruang serbaguna terbatas, sementara menjelang hari besar keagamaan, komunitas pegawai dari dua agama berbeda sama-sama ingin memanfaatkan ruangan tersebut untuk kegiatan pembinaan rohani pada pekan yang sama. Sebagai penanggung jawab sarana kantor, langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengajak perwakilan kedua komunitas rohani berdialog bersama menyusun jadwal pemakaian bergiliran yang adil serta penataan ruang yang saling menghormati sehingga seluruh kegiatan ibadah berjalan khidmat tanpa gesekan.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Memberikan prioritas penuh kepada kelompok dengan jumlah anggota paling banyak dan meminta kelompok lain mencari tempat di luar kantor.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menolak kedua pengajuan tersebut agar ruangan hanya dipakai untuk rapat dinas dan tidak menimbulkan kecemburuan.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Menentukan siapa yang berhak memakai ruangan berdasarkan urutan surat pengajuan yang lebih dahulu masuk meja Anda.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mengundi pemakaian ruangan di hadapan kedua perwakilan agar terlihat adil tanpa perlu mengatur ulang jadwal.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Prinsip toleransi Pancasila = keadilan proporsional + musyawarah, bukan mayoritas menang sendiri atau melarang semua. | Langkah 2: Pilih Opsi A.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena mewujudkan kerukunan umat beragama melalui musyawarah dan pengaturan jadwal adil sehingga seluruh pegawai mendapat ruang berekspresi yang setara.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Menjamin kedua komunitas terfasilitasi dengan adil lewat dialog dan penataan jadwal bersama.\n- Skor 4 (Opsi D): Prosedural, namun masih membuat salah satu pihak tidak terfasilitasi padahal jadwal bisa diatur bergiliran.\n- Skor 3 (Opsi E): Mengandalkan undian menggantikan solusi musyawarah yang lebih inklusif.\n- Skor 2 (Opsi C): Menghindari masalah dengan menutup hak kegiatan rohani pegawai.\n- Skor 1 (Opsi B): Diskriminatif berbasis mayoritas-minoritas.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-22',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Pendekatan Kultural dalam Penyuluhan Kesehatan Ibu dan Anak)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Edukasi Persuasif Tanpa Menghakimi Tradisi',
    mnemonic: 'HARGAI-NIAT-BAIK + EDUKASI-HALUS + GANDENG-TOKOH = Ubah kebiasaan berisiko tanpa perlawanan!',
    type: 'tkp_weighted',
    prompt:
      'Dalam program penyuluhan gizi balita di sebuah dusun adat, Anda mendapati sebagian keluarga masih mematuhi pantangan makanan tradisional tertentu bagi ibu hamil yang secara medis justru menghambat asupan protein penting. Pendekatan paling bijak untuk mendorong perubahan perilaku sehat adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyatakan secara langsung di forum dusun bahwa pantangan adat tersebut kuno dan membahayakan keselamatan ibu hamil.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menghormati niat baik tradisi menjaga keselamatan ibu, menggandeng tokoh perempuan adat serta bidan desa untuk mencari padanan bahan pangan bergizi lokal yang diterima adat, dan memberikan edukasi gizi secara persuasif dan bertahap.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Menghormati sepenuhnya pantangan tersebut tanpa memberi edukasi gizi agar tidak menyinggung kepercayaan lokal.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Membagikan brosur menu gizi seimbang dari kementerian kepada seluruh ibu hamil tanpa membahas kebiasaan lokal.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menjelaskan manfaat protein secara ilmiah dengan bahasa ramah kepada para ibu hamil saat pemeriksaan bulanan.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Menyerang tradisi secara frontal memicu penolakan; membiarkan risiko medis juga salah. | Langkah 2: Skor 5 = hargai maksud baik tradisi + gandeng tokoh lokal + tawarkan substitusi pangan bergizi yang selaras.',
    explanation:
      'Inti Jawaban: Pilihan B memperoleh skor 5 karena memadukan kepekaan sosial budaya dengan tujuan kesehatan publik melalui strategi substitusi pangan lokal dan pelibatan tokoh adat.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menggandeng tokoh lokal, menghargai nilai luhur di balik tradisi, dan menghadirkan alternatif pangan bergizi yang diterima budaya.\n- Skor 4 (Opsi E): Ramah dan edukatif, namun kurang kuat tanpa dukungan tokoh perempuan adat sebagai panutan setempat.\n- Skor 3 (Opsi D): Pendekatan satu arah yang sering gagal mengubah kebiasaan kultural.\n- Skor 2 (Opsi C): Mengabaikan kewajiban penyelamatan kesehatan ibu dan janin.\n- Skor 1 (Opsi A): Menghakimi adat secara frontal sehingga memicu penolakan program.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== TIK (8 SOAL: 23..30) ========================
  {
    id: 's4-tkp-23',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Penerapan Autentikasi Dua Faktor pada Akun Perbendaharaan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Keamanan Akses & Kepatuhan Proteksi Akun',
    mnemonic: 'AKTIFKAN-2FA + PANDUAN-MUDAH = Keamanan siber jangan dikorbankan demi kepraktisan sesaat!',
    type: 'tkp_weighted',
    prompt:
      'Instansi mewajibkan aktivasi autentikasi dua faktor (2FA) pada seluruh akun sistem perbendaharaan. Beberapa pengelola keuangan mengeluhkan proses masuk menjadi sedikit lebih lama dan berniat memakai satu ponsel bersama untuk menerima kode OTP seluruh akun. Sikap terbaik Anda sebagai analis sistem informasi adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyetujui penggunaan satu ponsel bersama supaya pencairan anggaran harian tetap cepat.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Membiarkan mereka mencoba cara tersebut selama belum ada insiden kebocoran saldo.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menjelaskan risiko besar pengambilalihan akun keuangan bila OTP dipusatkan di satu perangkat, menolak praktik akun bersama secara santun, serta mendampingi aktivasi aplikasi autentikator pribadi di perangkat masing-masing dengan panduan praktis.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menyampaikan larangan penggunaan ponsel bersama lewat pengumuman tertulis lalu menyerahkan pelaksanaannya pada tiap pengelola.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mengusulkan penonaktifan fitur 2FA khusus saat minggu sibuk pencairan anggaran.',
        weight: 3,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: OTP bersama menghancurkan prinsip non-repudiation (jejak pertanggungjawaban pribadi). | Langkah 2: Skor 5 = edukasi risiko + tegakkan kepatuhan + dampingi pemasangan autentikator pribadi.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menjaga integritas keamanan akun keuangan negara secara tegas namun suportif lewat edukasi risiko dan pendampingan teknis langsung.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menolak praktik berisiko secara persuasif dan langsung mempermudah adopsi 2FA pribadi.\n- Skor 4 (Opsi D): Patuh standar keamanan, tetapi belum membantu mengatasi kendala teknis pengguna.\n- Skor 3 (Opsi E): Membuka celah kebocoran justru pada periode transaksi paling rawan.\n- Skor 2 (Opsi B): Bersikap reaktif menunggu terjadinya insiden kerugian negara.\n- Skor 1 (Opsi A): Melanggar prinsip dasar keamanan siber dan jejak audit perbendaharaan.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-24',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Penggunaan Jaringan Wi-Fi Publik Saat Perjalanan Dinas)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Kebersihan Siber Mobilitas & Enkripsi Koneksi',
    mnemonic: 'HINDARI-WIFI-BEBAS + HOTSPOT-VPN = Data dinas wajib lewat jalur terenkripsi!',
    type: 'tkp_weighted',
    prompt:
      'Saat menunggu jadwal penerbangan perjalanan dinas di ruang tunggu bandara, Anda harus segera mengunggah draf dokumen pemeriksaan internal berstatus rahasia ke portal instansi. Jaringan Wi-Fi gratis bandara tanpa kata sandi tersedia dengan sinyal sangat kuat. Tindakan paling aman dan tepat yang Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Langsung mengunggah dokumen lewat Wi-Fi gratis bandara agar cepat terkirim sebelum jadwal naik pesawat.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menggunakan Wi-Fi gratis bandara dengan mode penyamaran (incognito) di peramban karena dianggap sudah aman.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menunda pengiriman hingga tiba di kota tujuan esok hari tanpa memberi tahu pengirim permintaan.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menghindari Wi-Fi publik terbuka, menggunakan tethering jaringan seluler pribadi yang dipadukan dengan VPN resmi instansi, memastikan dokumen terenkripsi, dan mengunggah melalui portal resmi dengan aman.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menggunakan tethering jaringan seluler pribadi langsung tanpa menyalakan VPN instansi agar unggahan cepat selesai.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Mode incognito TIDAK mengenkripsi lalu lintas Wi-Fi publik (jebakan klasik TIK!). | Langkah 2: Skor 5 = tethering seluler + VPN resmi instansi + unggah di portal resmi.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menerapkan standar keamanan siber terbaik (hotspot pribadi + VPN instansi + enkripsi) untuk menjaga kerahasiaan dokumen negara sekaligus memenuhi tenggat.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Perlindungan berlapis pada koneksi dan berkas rahasia tanpa mengorbankan ketepatan waktu.\n- Skor 4 (Opsi E): Jauh lebih aman dari Wi-Fi publik, tetapi belum memaksimalkan lapisan keamanan VPN resmi instansi.\n- Skor 3 (Opsi C): Mengutamakan kehati-hatian namun gagal memenuhi urgensi tanpa komunikasi.\n- Skor 2 (Opsi B): Miskonsepsi teknis karena mode penyamaran tidak mencegah penyadapan jaringan (MITM).\n- Skor 1 (Opsi A): Memaparkan dokumen rahasia negara pada risiko penyadapan tinggi.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-25',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Pemanfaatan Otomasi Skrip untuk Validasi Ribuan Baris Data)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Efisiensi Kerja Berbasis Otomasi & Dokumentasi Teruji',
    mnemonic: 'OTOMASI-UJI-BAGIKAN = Pangkas kerja repetitif dengan skrip akurat dan terverifikasi!',
    type: 'tkp_weighted',
    prompt:
      'Setiap awal bulan, pekerjaan validasi 15.000 baris data penerima subsidi dilakukan secara manual dengan memeriksa format kode wilayah satu per satu selama empat hari kerja sehingga rawan kesalahan ketik. Anda memahami cara menyusun rumus validasi otomatis dan skrip sederhana. Langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap mengerjakan secara manual sesuai kebiasaan lama agar tidak menyalahi rutinitas sebelumnya.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menggunakan skrip otomatis hanya untuk pekerjaan bagian Anda sendiri agar selesai lebih cepat tanpa memberi tahu orang lain.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Langsung menerapkan skrip baru pada seluruh data operasional tanpa uji coba silang terhadap sampel manual.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Membuat templat validasi otomatis, mengujinya sendiri pada data bulan ini, dan baru menyerahkannya jika diminta pimpinan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Merancang templat validasi otomatis, melakukan uji akurasi silang pada sampel data untuk menjamin bebas galat, menyusun panduan singkat penggunaan, serta mengajukannya agar dapat dimanfaatkan bersama seluruh unit.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Inovasi TIK unggulan harus melewati uji validasi (quality control) dan dibagikan untuk manfaat organisasi. | Langkah 2: Pilih Opsi E.',
    explanation:
      'Inti Jawaban: Pilihan E memperoleh skor 5 karena menggabungkan inovasi otomasi, pengendalian mutu lewat uji silang, dan transfer pengetahuan demi peningkatan produktivitas institusi.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Otomasi teruji, terdokumentasi rapi, dan dibagikan agar menjadi standar efisiensi bersama.\n- Skor 4 (Opsi D): Sudah inovatif dan berhati-hati menguji, tetapi belum proaktif membagikannya.\n- Skor 3 (Opsi C): Berisiko menghasilkan kesalahan massal jika ada kekeliruan logika skrip.\n- Skor 2 (Opsi B): Bersikap individualistis dan tidak membawa dampak bagi unit kerja.\n- Skor 1 (Opsi A): Menolak pemanfaatan teknologi untuk efisiensi kerja.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-26',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Penanganan Lampiran Mencurigakan Berformat Arsip Terkompresi)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Deteksi Dini Malware & Respons Insiden Siber',
    mnemonic: 'JANGAN-EKSTRAK + VERIFIKASI-KANAL-LAIN + LAPOR-CSIRT = Putus rantai serangan siber!',
    type: 'tkp_weighted',
    prompt:
      'Kotak masuk surel dinas Anda menerima pesan mendesak berkop surat kementerian pusat berisi lampiran berkas berformat arsip terkompresi (.zip) berlabel "Revisi_Anggaran_Segera.zip" dari alamat pengirim yang domainnya mirip tetapi memiliki tambahan satu huruf berbeda. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tidak mengunduh atau mengekstrak lampiran tersebut, memverifikasi keaslian informasi melalui saluran resmi instansi pengirim, serta segera melaporkan surel spoofing tersebut ke unit keamanan siber (CSIRT/TI) agar dapat diblokir secara menyeluruh.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Langsung menghapus surel tersebut tanpa membuka lampiran maupun melaporkannya kepada unit TI.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Membalas surel pengirim untuk menanyakan apakah berkas tersebut benar-benar berasal dari kementerian.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Meneruskan surel beserta lampirannya ke grup pesan kantor untuk menanyakan apakah ada yang menerima pesan serupa.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Mengunduh dan mengekstrak berkasnya sebentar karena judulnya menyangkut revisi anggaran mendesak.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Domain mirip beda 1 huruf (typosquatting) + lampiran .zip mendesak = ciri kuat phishing/ransomware. | Langkah 2: Skor 5 = jangan buka + verifikasi kanal resmi + lapor CSIRT/TI agar seluruh instansi terlindungi.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena melindungi perangkat pribadi sekaligus mencegah penyebaran serangan siber ke seluruh jaringan instansi melalui pelaporan dini ke unit TI.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Menahan klik/ekstraksi, memverifikasi lewat jalur resmi, dan melaporkan indikator ancaman ke CSIRT/TI.\n- Skor 4 (Opsi B): Aman untuk perangkat sendiri, tetapi pegawai lain berisiko tetap menjadi korban surel yang sama.\n- Skor 3 (Opsi C): Membalas surel mengonfirmasi alamat aktif Anda kepada penyerang.\n- Skor 2 (Opsi D): Menyebarkan berkas berbahaya ke banyak perangkat lain.\n- Skor 1 (Opsi E): Berisiko langsung menginfeksi jaringan kantor dengan malware atau ransomware.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-27',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Transisi Pencatatan Inventaris Berbasis Kode QR Terintegrasi)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Implementasi Bertahap & Manajemen Perubahan Digital',
    mnemonic: 'PILOT-RINGAN + PENDAMPINGAN + EVAL = Digitalisasi sukses bila ramah pengguna!',
    type: 'tkp_weighted',
    prompt:
      'Anda ditugaskan memimpin migrasi pencatatan barang milik negara (BMN) dari buku register manual ke sistem pelacakan berbasis kode QR. Sebagian petugas aset khawatir sistem baru merepotkan saat pemindaian di gudang yang sinyalnya kurang stabil. Pendekatan implementasi terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menghapus buku register manual mulai besok pagi agar semua petugas terpaksa langsung memakai kode QR.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Memilih aplikasi kode QR yang mendukung mode luring (offline sync), melakukan uji coba bertahap pada satu ruang gudang sambil menyusun panduan visual singkat, lalu melatih petugas langsung di lapangan dan menyempurnakan alur dari masukan mereka.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Menunda proyek digitalisasi sampai seluruh area gudang dipasangi pemancar jaringan berkecepatan tinggi.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menjalankan pencatatan manual dan pemindaian kode QR secara ganda terus-menerus tanpa batas waktu transisi.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Memberikan pelatihan penggunaan pemindai kode QR di ruang kelas lalu mewajibkan penerapannya bulan depan.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Kenali kendala nyata lapangan (sinyal gudang lemah + kekhawatiran petugas). | Langkah 2: Skor 5 = solusi teknis adaptif (offline sync) + pilot bertahap + pelatihan praktis.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena menyelesaikan hambatan teknis sinyal secara cerdas (sinkronisasi luring) sekaligus mengelola transisi pengguna secara manusiawi dan terukur.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menjawab akar kendala sinyal lewat mode offline sync, pilot bertahap, dan pendampingan langsung.\n- Skor 4 (Opsi E): Sudah ada pelatihan, namun belum menyelesaikan kendala sinyal di gudang.\n- Skor 3 (Opsi D): Pencatatan ganda berkepanjangan justru melipatgandakan beban kerja petugas.\n- Skor 2 (Opsi A): Pemaksaan mendadak tanpa mitigasi kendala lapangan memicu kegagalan adopsi.\n- Skor 1 (Opsi C): Menunda transformasi digital tanpa mencari alternatif teknis.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-28',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Verifikasi Fakta & Kepatuhan Etika pada Ringkasan Berbantuan AI)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Literasi Kecerdasan Buatan & Akuntabilitas Informasi',
    mnemonic: 'ANONIMKAN-DATA + CEK-SUMBER-ASLI + TANGGUNG-JAWAB = AI hanya alat bantu, ASN tetap akuntabel!',
    type: 'tkp_weighted',
    prompt:
      'Untuk mempercepat penyusunan telaah kebijakan publik dari sejumlah regulasi terbuka, Anda menggunakan perangkat kecerdasan buatan (AI) guna membuat ringkasan awal. Saat memeriksa hasilnya, Anda melihat satu nomor pasal dan kutipan angka statistik tampak meyakinkan namun tidak ada pada naskah asli. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap memasukkan kutipan tersebut karena tampilan bahasa ringkasannya sudah sangat rapi dan akademis.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menghapus satu pasal yang mencurigakan saja lalu langsung mengirim sisa ringkasan tanpa memeriksa kutipan lainnya.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Melakukan verifikasi menyeluruh atas setiap pasal, angka, dan rujukan terhadap dokumen regulasi resmi aslinya, memperbaiki seluruh kekeliruan (halusinasi AI), dan menetapkan prinsip bahwa AI hanya alat bantu draf dengan akuntabilitas penuh tetap di tangan penyusun.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menghentikan sama sekali pemanfaatan teknologi AI untuk segala jenis pekerjaan administratif karena dianggap tidak akurat.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Memeriksa ulang beberapa angka utama pada dokumen sumber sebelum menyerahkan telaah kepada pimpinan.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: AI generatif rentan halusinasi pasal/angka; menolak total teknologi juga bukan skor tertinggi. | Langkah 2: Skor 5 = manfaatkan bijak + verifikasi menyeluruh ke sumber resmi + jaga akuntabilitas manusia.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menunjukkan literasi AI yang matang: tetap adaptif memanfaatkan efisiensi teknologi sambil menegakkan verifikasi fakta menyeluruh dan akuntabilitas.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Memverifikasi seluruh rujukan ke naskah resmi dan memegang penuh tanggung jawab mutu telaah.\n- Skor 4 (Opsi E): Sudah ada pengecekan, tetapi hanya sebagian sehingga masih berpeluang meloloskan galat lain.\n- Skor 3 (Opsi D): Menghindari risiko secara berlebihan hingga menolak peluang efisiensi teknologi yang sah.\n- Skor 2 (Opsi B): Pengecekan parsial yang mengabaikan potensi halusinasi di bagian lain.\n- Skor 1 (Opsi A): Lalai dan berisiko menyesatkan pengambilan keputusan kebijakan publik.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-29',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Pemulihan Basis Data Melalui Prosedur Cadangan Terenkripsi)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Keberlangsungan Bisnis (BCP) & Uji Pemulihan Data',
    mnemonic: 'BACKUP-321 + UJI-RESTORE + OTOMATIS = Cadangan berguna hanya jika terbukti bisa dipulihkan!',
    type: 'tkp_weighted',
    prompt:
      'Evaluasi keamanan sistem informasi menemukan bahwa basis data aplikasi perizinan memang dicadangkan setiap minggu ke hard disk eksternal di ruang server yang sama, tetapi prosedur pemulihan (restore) belum pernah diuji selama dua tahun. Rekomendasi teknis paling tepat yang Anda susun adalah:',
    options: [
      {
        label: 'A',
        text: 'Menambah kapasitas hard disk eksternal di ruang server tersebut agar bisa menyimpan cadangan lebih banyak.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Mempertahankan pola pencadangan mingguan yang ada karena selama dua tahun terakhir belum pernah terjadi kerusakan server.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Mengganti jadwal pencadangan menjadi harian pada hard disk eksternal yang sama tanpa mengubah lokasi penyimpanan.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menerapkan jadwal pencadangan otomatis terenkripsi lintas lokasi (salinan lokal dan penyimpanan awan resmi pemerintah terpisah) disertai simulasi uji pemulihan (restore drill) berkala yang terdokumentasi.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menyimpan satu salinan cadangan tambahan di ruang kerja kepala bidang sambil merencanakan uji pemulihan di akhir tahun.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Dua celah kritis = lokasi tunggal (rawan kebakaran/bencana) + restore tak pernah diuji. | Langkah 2: Skor 5 menyelesaikan keduanya lewat backup otomatis terenkripsi lintas lokasi + uji restore berkala.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena memenuhi prinsip manajemen keberlangsungan TI modern (enkripsi, pemisahan lokasi/off-site, dan pengujian pemulihan berkala).\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Menutup celah lokasi tunggal, menjamin enkripsi, dan memvalidasi kesiapan pemulihan secara rutin.\n- Skor 4 (Opsi E): Sudah memisahkan lokasi penyimpanan, tetapi belum otomatis terenkripsi dan uji pemulihan masih ditunda.\n- Skor 3 (Opsi C): Tetap rentan kehilangan total bila ruang server mengalami insiden fisik.\n- Skor 2 (Opsi A): Menambah kapasitas tidak menyelesaikan risiko kegagalan pemulihan.\n- Skor 1 (Opsi B): Bersikap abai terhadap risiko kelumpuhan layanan publik.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-30',
    examSet: 4,
    category: 'TKP',
    subtopic: 'TIK (Optimalisasi Portal Satu Data untuk Keterbukaan Informasi)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'TIK: Keterbukaan Data Terstruktur (Open Data & Interoperabilitas)',
    mnemonic: 'TERSTRUKTUR + METADATA + AMAN-PRIVASI = Data terbuka mudah diolah, bukan sekadar pindaian PDF!',
    type: 'tkp_weighted',
    prompt:
      'Instansi Anda rutin memublikasikan statistik capaian pembangunan di situs web resmi, tetapi seluruh tabel masih diunggah sebagai gambar pindaian (scan PDF) sehingga peneliti dan pengambil keputusan kesulitan mengolah angkanya. Usulan peningkatan kualitas publikasi digital terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Meningkatkan resolusi gambar pindaian PDF agar angka di dalam tabel terlihat lebih tajam saat diperbesar.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Membiarkan format gambar pindaian karena dianggap paling aman agar angkanya tidak bisa disalin ulang.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Tetap mengunggah scan PDF namun menambahkan alamat surel bagi pihak yang ingin meminta file tabel mentah secara manual.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengunggah langsung file lembar kerja (spreadsheet) mentah beserta seluruh daftar nama rinci penerima program agar cepat.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Memublikasikan dataset teragregasi yang telah disaring dari data pribadi sensitif dalam format terbuka ramah mesin (CSV/XLSX/API) lengkap dengan metadata baku sesuai standar Satu Data Indonesia.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Prinsip Satu Data Indonesia = format terbuka ramah mesin (machine-readable) + metadata + tetap patuh perlindungan data pribadi (UU PDP). | Langkah 2: Hati-hati jebakan Opsi D (membocorkan nama rinci!), pilih Opsi E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena mewujudkan keterbukaan data modern (machine-readable + metadata) sekaligus melindungi privasi data pribadi melalui agregasi.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Format terbuka standar Satu Data Indonesia lengkap dengan metadata dan perlindungan privasi.\n- Skor 4 (Opsi D): Sudah ramah olah data, tetapi sangat berisiko melanggar privasi bila daftar nama rinci tidak disaring (agregasi).\n- Skor 3 (Opsi C): Masih menciptakan hambatan layanan manual berulang.\n- Skor 2 (Opsi A): Hanya memperbaiki tampilan visual tanpa memudahkan pengolahan data.\n- Skor 1 (Opsi B): Bertentangan dengan semangat keterbukaan informasi dan efisiensi data publik.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== PROFESIONALISME (8 SOAL: 31..38) ========================
  {
    id: 's4-tkp-31',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menjaga Objektivitas Penilaian Kinerja Bawahan Dekat)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Objektivitas Evaluasi & Pembinaan Terukur',
    mnemonic: 'NILAI-FAKTA + UMPAN-BALIK-KONSTRUKTIF = Sayang bawahan dengan membina, bukan memanipulasi skor!',
    type: 'tkp_weighted',
    prompt:
      'Saat menyusun penilaian kinerja tahunan staf, salah satu bawahan yang memiliki hubungan pertemanan sangat dekat dengan keluarga Anda ternyata belum memenuhi dua indikator capaian utama meskipun sudah beberapa kali diingatkan. Ia berharap nilai kinerjanya tetap diberi predikat "Sangat Baik" agar lolos promosi. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memberikan nilai secara objektif sesuai bukti capaian aktual, menyampaikan penjelasan empat mata secara jujur namun suportif mengenai aspek yang masih kurang, serta menyusun rencana pendampingan konkret untuk periode berikutnya.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Memberikan predikat "Sangat Baik" kali ini demi menjaga hubungan keluarga dengan syarat ia berjanji memperbaiki kinerjanya tahun depan.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menaikkan nilainya sedikit ke batas minimal aman agar tidak melukai perasaannya meski belum didukung bukti capaian.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Memberikan nilai objektif apa adanya pada sistem tanpa perlu berdiskusi dengannya supaya tidak menimbulkan kecanggungan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Meminta atasan lebih tinggi yang menilainya saja karena Anda merasa sungkan menilai teman dekat keluarga.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Profesionalisme memisahkan relasi personal dari penilaian kinerja berbasis bukti. | Langkah 2: Skor 5 = penilaian objektif + komunikasi pembinaan yang membangun.',
    explanation:
      'Inti Jawaban: Pilihan A memperoleh skor 5 karena menjaga keadilan dan integritas sistem merit sekaligus menjalankan peran pembinaan atasan yang membangun.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Objektif berbasis bukti, komunikatif empat mata, dan memberi peta jalan perbaikan nyata.\n- Skor 4 (Opsi D): Sudah objektif dan berintegritas, tetapi kehilangan aspek pembinaan dan umpan balik kinerja.\n- Skor 3 (Opsi E): Menghindari tanggung jawab struktural sebagai pejabat penilai.\n- Skor 2 (Opsi C): Tetap memanipulasi penilaian yang merusak keadilan terhadap pegawai lain.\n- Skor 1 (Opsi B): Bentuk nepotisme dan pelanggaran serius terhadap sistem merit ASN.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-32',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Pengelolaan Waktu Saat Penugasan Mendadak di Luar Kota)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Manajemen Prioritas & Tanggung Jawab Penuh',
    mnemonic: 'PETA-PRIORITAS + SERAH-TERIMA-AMAN + SIAP-TUGAS = Siap ditugaskan tanpa tinggalkan utang kerja!',
    type: 'tkp_weighted',
    prompt:
      'Pada Rabu siang Anda menerima surat tugas mendadak untuk menggantikan pejabat lain menghadiri rapat teknis penting di luar kota besok pagi selama dua hari, padahal pada Kamis sore ada tenggat pengiriman rekapitulasi berkas rutin yang menjadi tanggung jawab Anda. Langkah paling profesional adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak surat tugas mendadak tersebut karena Anda sudah memiliki jadwal pekerjaan rutin di kantor.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Berangkat dinas luar kota dan membiarkan rekapitulasi berkas rutin baru dikerjakan setelah pulang pekan depan.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Meminta izin berangkat dinas terlambat satu hari agar bisa menuntaskan pekerjaan rutin dahulu di kantor.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Segera memprioritaskan penyelesaian bagian utama rekapitulasi sebelum keberangkatan, melapor kepada atasan mengenai penyesuaian serah terima tahap akhir yang terukur kepada petugas cadangan atau diselesaikan daring sesuai jadwal, dan menyiapkan materi rapat luar kota secara matang.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menerima tugas luar kota dan membawa seluruh berkas rutin untuk dikerjakan malam hari di hotel tanpa memberi tahu atasan.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: ASN profesional siap menerima penugasan mendesak sekaligus bertanggung jawab menjaga agar tugas rutin tidak terbengkalai. | Langkah 2: Skor 5 = tuntaskan porsi kritis + koordinasi atasan/cadangan + siapkan bahan tugas baru.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menunjukkan ketangguhan manajemen prioritas, komunikasi terbuka dengan atasan, dan tanggung jawab menyeluruh atas kedua penugasan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Menyelesaikan bagian kritis lebih awal, mengamankan kesinambungan lewat koordinasi resmi, dan siap optimal di lokasi dinas.\n- Skor 4 (Opsi E): Bertanggung jawab tinggi, namun kurang koordinasi jika terjadi kendala di perjalanan dan berisiko menurunkan fokus rapat utama.\n- Skor 3 (Opsi C): Mengorbankan kehadiran tepat waktu pada rapat penting yang bersifat mandatori.\n- Skor 2 (Opsi B): Mengabaikan tenggat tanggung jawab rutin tanpa mitigasi.\n- Skor 1 (Opsi A): Menolak perintah dinas yang sah tanpa upaya mencari solusi.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-33',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Akuntabilitas Penggunaan Kendaraan Operasional Dinas)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Disiplin Aset Negara & Kepatuhan Etika',
    mnemonic: 'ASET-DINAS-UNTUK-DINAS + JAGA-KONDISI = Pisahkan tegas kepentingan kantor dan pribadi!',
    type: 'tkp_weighted',
    prompt:
      'Anda mendapat pinjaman kendaraan operasional dinas untuk memantau proyek lapangan di beberapa kecamatan selama tiga hari. Pada hari kedua, seorang kerabat meminta bantuan Anda meminjam mobil dinas tersebut pada malam hari untuk mengantar barang pindahan rumah yang lokasinya searah dengan penginapan Anda. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengizinkannya sebentar pada malam hari asalkan kerabat mengisi ulang bahan bakarnya.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menyetir sendiri mobil dinas tersebut untuk membantu pindahan agar tetap berada di bawah pengawasan Anda.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Meminta kerabat melepas sementara pelat dinas atau memarkirnya di tempat tersembunyi agar tidak terlihat warga.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menolak permintaan tersebut secara singkat dengan alasan mobil dinas sedang dipakai kerja terus-menerus.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menolak dengan santun dan jujur bahwa kendaraan operasional adalah aset negara yang hanya boleh digunakan untuk kepentingan dinas sesuai aturan, lalu menawarkan alternatif membantu memesankan jasa angkutan barang pribadi di luar jam tugas.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Kendaraan dinas adalah BMN yang wajib steril dari urusan pribadi. | Langkah 2: Skor 5 menolak tegas secara jujur dan santun sambil menawarkan solusi pribadi tanpa memakai aset negara.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena memisahkan secara tegas pemanfaatan barang milik negara dari kepentingan pribadi sambil tetap menjaga hubungan kekerabatan secara santun.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Menegakkan disiplin penggunaan aset negara dengan jujur dan menawarkan solusi bantuan pribadi yang etis.\n- Skor 4 (Opsi D): Sudah menolak penyalahgunaan aset negara, tetapi belum mengedukasi aturan secara transparan.\n- Skor 3 (Opsi B): Tetap menyalahgunakan aset negara meski disetir sendiri.\n- Skor 2 (Opsi A): Menyerahkan kendaraan dinas kepada pihak luar yang tidak berhak.\n- Skor 1 (Opsi C): Pelanggaran berat ganda karena menyalahgunakan aset sekaligus merekayasa identitas kendaraan dinas.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-34',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Menolak Tekanan Mengubah Hasil Uji Laboratorium)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Independensi Teknis & Integritas Mutu',
    mnemonic: 'DATA-SUCI + TOLAK-INTERVENSI + DOKUMENTASI = Keselamatan publik tak bisa dinegosiasikan!',
    type: 'tkp_weighted',
    prompt:
      'Sebagai penguji mutu laboratorium pangan daerah, hasil analisis Anda menunjukkan satu sampel produk usaha skala besar melebihi batas aman zat pengawet. Pengusaha tersebut menghubungi Anda secara pribadi dan meminta angka laporan "disesuaikan sedikit" agar izin edarnya tetap terbit bulan ini karena sudah terlanjur mencetak kemasan. Sikap Anda yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyesuaikan sedikit angkanya karena selisihnya dianggap tipis dan kasihan pada kerugian biaya kemasan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menolak dengan tegas dan santun, menerbitkan laporan hasil uji apa adanya sesuai bukti laboratorium, mendokumentasikan upaya intervensi tersebut kepada pimpinan/unit kepatuhan, serta menjelaskan prosedur resmi perbaikan formulasi dan uji ulang kepada pelaku usaha.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Menyarankan pengusaha tersebut menguji sampel baru saja terlebih dahulu sementara hasil uji gagal sebelumnya tidak perlu dicatat.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Menolak permintaan tersebut lalu memutuskan komunikasi tanpa memberikan penjelasan prosedur uji ulang yang sah.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Meminta atasan mengambil alih penandatanganan hasil uji tersebut agar Anda tidak berhadapan langsung dengan pengusaha.',
        weight: 3,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Mengubah hasil uji pangan membahayakan keselamatan masyarakat luas. | Langkah 2: Skor 5 = tolak tegas + lapor data faktual + dokumentasikan intervensi + arahkan jalur uji ulang resmi.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena mempertahankan integritas ilmiah dan keselamatan konsumen secara mutlak, melapor upaya intervensi, sekaligus tetap memberi edukasi prosedur perbaikan yang legal.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menjaga keabsahan hasil laboratorium, mencatat upaya intervensi, dan memberi panduan perbaikan resmi.\n- Skor 4 (Opsi D): Menjaga integritas hasil uji, namun belum melapor percobaan intervensi dan belum memberi informasi mekanisme uji ulang.\n- Skor 3 (Opsi E): Cenderung menghindari tanggung jawab profesi sebagai penguji.\n- Skor 2 (Opsi C): Menyembunyikan rekam jejak hasil uji gagal yang melanggar standar akreditasi laboratorium.\n- Skor 1 (Opsi A): Manipulasi data teknis yang membahayakan kesehatan publik dan melanggar hukum.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-35',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Kemandirian Belajar Regulasi Baru Pasca Perubahan Struktur)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Pembelajaran Mandiri & Adaptasi Kompetensi',
    mnemonic: 'BELAJAR-CEPAT + PRAKTIK-TERUKUR + BAGI-RINGKASAN = Kuasai aturan baru sebelum tertinggal!',
    type: 'tkp_weighted',
    prompt:
      'Pemerintah menerbitkan peraturan baru tentang standar penyusunan laporan kinerja instansi yang memiliki perubahan indikator cukup mendasar, sementara jadwal bimbingan teknis dari pusat baru akan diadakan dua bulan lagi padahal penyusunan rancangan awal dimulai bulan ini. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap memakai format laporan tahun lalu hingga bimbingan teknis dari pusat selesai dilaksanakan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menunggu contoh laporan dari instansi lain beredar terlebih dahulu baru mulai mempelajarinya.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Mengunduh naskah peraturan baru dan membacanya sekilas bagian daftar isinya saja.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mempelajari seluruh pasal peraturan baru secara mandiri untuk memastikan bagian tugas Anda pribadi sudah sesuai standar terbaru.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mempelajari naskah regulasi beserta petunjuk pelaksanaannya secara mandiri, menyusun matriks perbandingan perubahan indikator, mengonfirmasi poin krusial melalui kanal konsultasi resmi instansi pembina, dan membagikan ringkasannya untuk kesiapan kerja unit.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: ASN kompeten tidak pasif menunggu diklat formal. | Langkah 2: Skor 5 = belajar mandiri + petakan selisih aturan + konfirmasi resmi + bagikan hasil belajar.',
    explanation:
      'Inti Jawaban: Pilihan E memperoleh skor 5 karena menunjukkan orientasi pembelajaran berkelanjutan (continuous learning), ketelitian verifikasi regulasi, dan dampak positif bagi kinerja unit.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Proaktif membedah regulasi, menyusun matriks perubahan, memvalidasi poin kritis, dan membagikannya.\n- Skor 4 (Opsi D): Sudah mandiri dan profesional untuk diri sendiri, tetapi manfaatnya belum diperluas ke lingkungan kerja.\n- Skor 3 (Opsi C): Upaya belajar terlalu dangkal untuk menghadapi perubahan indikator mendasar.\n- Skor 2 (Opsi B): Pasif dan bergantung pada pihak lain.\n- Skor 1 (Opsi A): Mengabaikan peraturan baru yang berakibat ketidaksesuaian standar.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-36',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Konsistensi Mutu Pemeriksaan di Akhir Tahun Anggaran)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Ketelitian Berkelanjutan di Bawah Tekanan Tenggat',
    mnemonic: 'CEPAT-TANPA-LONCAT-SOP = Ketelitian akhir tahun mencegah temuan kerugian negara!',
    type: 'tkp_weighted',
    prompt:
      'Memasuki pekan terakhir penutupan tahun anggaran, ratusan berkas pertanggungjawaban belanja masuk secara bersamaan ke meja verifikasi Anda. Beberapa pengusul mendesak agar proses pengecekan bukti kuitansi dipersingkat dengan hanya memeriksa lembar ringkasan depan saja supaya dana segera cair. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memeriksa lembar ringkasan depan saja khusus bagi pengusul yang sudah dikenal baik agar antrean cepat selesai.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Memproses sebagian berkas tanpa mengecek kelengkapan bukti pajak karena batas waktu pencairan tinggal dua hari.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Tetap menegakkan daftar periksa verifikasi substansial secara konsisten, menerapkan pemilahan prioritas berbasis risiko nilai transaksi, menginformasikan kekurangan berkas seketika dengan daftar cek ringkas, serta mengatur jam kerja efektif agar selesai tepat waktu tanpa mengorbankan akurasi.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menolak menerima berkas tambahan yang masuk di pekan terakhir agar Anda bisa memeriksa berkas lama dengan tenang.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Tetap memeriksa seluruh berkas sesuai prosedur standar satu per satu sesuai urutan masuk meskipun sebagian berisiko lewat batas waktu.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Jangan pernah melonggarkan verifikasi keuangan; namun jangan juga kaku tanpa strategi efisiensi. | Langkah 2: Skor 5 = jaga ketelitian penuh + manajemen prioritas & umpan balik cepat agar tuntas tepat waktu.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena mempertahankan standar akuntabilitas keuangan negara di bawah tekanan puncak sekaligus mengelola alur kerja secara cerdas dan terukur.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menggabungkan kepatuhan pemeriksaan substansial, prioritas risiko, komunikasi kekurangan cepat, dan pengelolaan waktu efektif.\n- Skor 4 (Opsi E): Integritas dan ketelitian terjaga baik, tetapi belum mengoptimalkan strategi pemilahan untuk mengejar tenggat.\n- Skor 3 (Opsi D): Menghentikan penerimaan sebelum batas resmi merugikan hak pengajuan yang sah.\n- Skor 2 (Opsi B): Meloloskan potensi pelanggaran administrasi pajak.\n- Skor 1 (Opsi A): Diskriminatif sekaligus membuka celah penyimpangan anggaran.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-37',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Pengendalian Emosi Saat Ditegur Keras di Forum Evaluasi)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Kedewasaan Emosional & Orientasi Perbaikan',
    mnemonic: 'TENANG-CATAT-PERBAIKI = Jaga martabat profesional saat dikritik keras!',
    type: 'tkp_weighted',
    prompt:
      'Dalam rapat evaluasi kinerja bulanan, pimpinan menegur Anda dengan nada cukup tinggi di depan peserta lain karena kekeliruan interpretasi satu grafik tren pada bahan paparan Anda, padahal sebagian data mentahnya sebenarnya berasal dari laporan berkala yang belum dimutakhirkan unit lain. Sikap paling profesional adalah:',
    options: [
      {
        label: 'A',
        text: 'Langsung memotong pembicaraan pimpinan dan menyalahkan unit penyedia data di hadapan seluruh peserta rapat.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Terlihat murung sepanjang sisa rapat dan mengajukan permintaan pindah tugas setelah rapat berakhir.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Meminta maaf singkat lalu segera meninggalkan ruangan rapat setelah sesi selesai tanpa menindaklanjuti perbaikan data.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Tetap tenang dan menjaga sikap profesional, menerima tanggung jawab verifikasi bahan paparan dengan berlapang dada, mencatat poin koreksi secara rinci, lalu segera memutakhirkan data yang benar dan menyampaikan revisinya beserta mekanisme pengecekan ulang agar tidak terulang.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Tetap diam tenang selama ditegur dan segera memperbaiki grafik paparan selepas rapat selesai.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Di forum resmi, menyalahkan pihak lain atau baper menurunkan kredibilitas profesional. | Langkah 2: Skor 5 = kendali emosi matang + tanggung jawab verifikasi + kirim revisi + pasang pagar pencegahan.',
    explanation:
      'Inti Jawaban: Pilihan D memperoleh skor 5 karena menunjukkan kematangan emosional, akuntabilitas atas hasil kerja sendiri, dan komitmen perbaikan proses ke depan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Mengendalikan emosi, bertanggung jawab atas kurangnya verifikasi silang, segera memperbaiki bahan, dan mencegah pengulangan.\n- Skor 4 (Opsi E): Sudah tenang dan memperbaiki kekeliruan, tetapi belum membangun prosedur pengecekan data agar tidak berulang.\n- Skor 3 (Opsi C): Terlihat pasrah tanpa aksi perbaikan konkret.\n- Skor 2 (Opsi B): Reaktif emosional dan tidak dewasa menghadapi evaluasi.\n- Skor 1 (Opsi A): Tidak etis memotong pimpinan dan memicu konflik terbuka antarpihak.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-38',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Profesionalisme (Transparansi Pencatatan dan Penghapusan Barang Usang)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Tata Kelola Aset & Kepatuhan Regulasi Penghapusan',
    mnemonic: 'CATAT-RESMI + TIM-PENILAI + LELANG-SAH = Barang rusak tetap aset negara sampai sah dihapus!',
    type: 'tkp_weighted',
    prompt:
      'Saat menata gudang perlengkapan kantor, ditemukan puluhan unit komputer lama yang sudah rusak berat sejak lima tahun lalu. Seorang petugas mengusulkan agar barang-barang itu langsung dijual cepat ke pengepul barang bekas dan uangnya dimasukkan untuk kas kegiatan kantor agar gudang segera lapang. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyetujui penjualan ke pengepul asalkan kuitansi penjualannya disimpan dan uangnya dipakai bersama untuk kebutuhan kantor.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Membiarkan saja usulan itu dijalankan petugas gudang agar Anda tidak perlu repot mengurus administrasi.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Meminta komputer rusak tersebut dibagikan gratis kepada pegawai yang berminat untuk memanfaatkan komponennya.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menolak penjualan ke pengepul dan meminta seluruh komputer rusak itu tetap disimpan saja di gudang tanpa tindak lanjut.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menjelaskan bahwa barang rusak berat tetap berstatus barang milik negara yang tidak boleh dijual sepihak, lalu mengusulkan pendataan lengkap dan pengajuan proses penghapusan serta pemindahtanganan resmi melalui mekanisme penilaian dan lelang negara agar hasil masuk ke kas negara dan gudang tertata rapi.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: BMN rusak sekalipun dilarang dijual bebas/dibagikan sebelum ada SK penghapusan resmi! | Langkah 2: Skor 5 = cegah pelanggaran + dorong prosedur penghapusan/lelang resmi agar gudang rapi secara legal.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menegakkan kepatuhan pengelolaan BMN secara penuh sekaligus menyelesaikan masalah keterbatasan ruang gudang melalui jalur hukum yang benar.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Mengedukasi status hukum BMN dan menempuh prosedur pendataan, penilaian, penghapusan, serta penyetoran sah ke kas negara.\n- Skor 4 (Opsi D): Sudah mencegah tindakan ilegal, namun belum menginisiasi penyelesaian penumpukan aset usang secara prosedural.\n- Skor 3 (Opsi B): Bersikap permisif atas pelanggaran aturan pengelolaan aset negara.\n- Skor 2 (Opsi A): Menjual aset negara tanpa dasar hukum meski untuk kas internal tetap pelanggaran serius.\n- Skor 1 (Opsi C): Mengalihkan aset negara ke kepentingan pribadi pegawai secara ilegal.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },

  // ======================== ANTI-RADIKALISME (7 SOAL: 39..45) ========================
  {
    id: 's4-tkp-39',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Deteksi Dini Narasi Pengkafiran di Kajian Rutin)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Moderasi & Deteksi Dini Eksklusivisme',
    mnemonic: 'TEGAS-MODERAT + SELEKSI-NARASUMBER + LAPOR-PEMBINA = Jaga ruang rohani tetap sejuk & inklusif!',
    type: 'tkp_weighted',
    prompt:
      'Dalam kajian keagamaan rutin di lingkungan instansi yang mengundang penceramah dari luar, pembicara tersebut mulai menyampaikan narasi yang mengafirkan penganut paham berbeda serta menyindir sistem hukum negara sebagai sistem yang wajib ditinggalkan. Sikap paling tepat Anda sebagai peserta sekaligus pengurus kegiatan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mencatat poin pernyataan yang menyimpang secara objektif, segera berkoordinasi dengan ketua panitia dan pembina kerohanian untuk meluruskan pesan secara sejuk seusai acara, mengevaluasi daftar narasumber agar hanya mengundang tokoh moderat berwawasan kebangsaan, serta melaporkan temuan tersebut sesuai prosedur instansi.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Tetap mendengarkan sampai selesai dan memilih tidak hadir lagi pada kajian bulan berikutnya tanpa memberi masukan.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Berdiri di tengah ceramah lalu memaki penceramah dengan nada emosional sehingga suasana forum menjadi ricuh.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Menganggap pernyataan itu sekadar gaya ceramah tegas yang tidak perlu dipermasalahkan selama hanya di dalam ruangan.',
        weight: 1,
      },
      {
        label: 'E',
        text: 'Menyampaikan keberatan secara pribadi kepada panitia setelah acara selesai tanpa mendorong evaluasi kurasi narasumber maupun pelaporan pembinaan.',
        weight: 4,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Narasi takfiri dan anti-konstitusi adalah indikator inti radikalisme. | Langkah 2: Skor 5 = kendali situasi tanpa ricuh + luruskan sejuk + perketat kurasi narasumber moderat + lapor saluran pembina.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menangani infiltrasi paham ekstrem secara terukur, elegan, sistemik (kurasi narasumber), dan taat prosedur pembinaan ASN.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Mencatat bukti objektif, meluruskan secara sejuk, memperbaiki sistem kurasi pembicara, dan melapor lewat jalur resmi.\n- Skor 4 (Opsi E): Sudah peduli menyampaikan keberatan, tetapi belum mendorong langkah pencegahan struktural.\n- Skor 3 (Opsi B): Menyelamatkan diri sendiri namun membiarkan peserta lain tetap terpapar.\n- Skor 2 (Opsi C): Menolak paham ekstrem dengan cara emosional yang justru merusak ketertiban dan efektivitas pesan.\n- Skor 1 (Opsi D): Normalisasi terhadap narasi intoleran dan anti-konstitusi.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-40',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Sikap Tegas Terhadap Ajakan Boikot Berbasis Sentimen Kelompok)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Menolak Intoleransi & Menjaga Persatuan Ekonomi',
    mnemonic: 'TOLAK-DISKRIMINASI + EDUKASI-BHINNEKA = Tolak ajakan pemecah belah berdasar identitas!',
    type: 'tkp_weighted',
    prompt:
      'Menjelang kegiatan bazar kemerdekaan di lingkungan tempat tinggal Anda, beredar pesan ajakan di forum komunikasi untuk memboikot stan pedagang lokal tertentu semata-mata karena pemiliknya berasal dari latar belakang suku dan keyakinan minoritas. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Ikut menghindari stan pedagang tersebut agar tidak dianggap menentang arus sebagian penghuni lingkungan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Memilih keluar dari forum komunikasi lingkungan supaya tidak membaca pesan provokatif itu lagi.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Tetap berbelanja di stan pedagang tersebut secara diam-diam tanpa menyampaikan sikap apa pun terhadap ajakan boikot.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Menolak ajakan boikot tersebut secara santun namun tegas, mengajak pengurus lingkungan meluruskan semangat persatuan dan kesetaraan hak berusaha bagi seluruh penduduk tanpa diskriminasi, serta ikut meramaikan seluruh stan secara setara.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Membalas pesan di forum dengan menuduh pengirimnya sebagai pelaku kejahatan kebencian sebelum berkoordinasi dengan pengurus.',
        weight: 3,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Boikot berbasis identitas suku/agama merupakan praktik intoleransi yang memecah persatuan bangsa. | Langkah 2: Skor 5 = tolak santun tegas + gandeng pengurus + beri teladan nyata kesetaraan.',
    explanation:
      'Inti Jawaban: Pilihan D memperoleh skor 5 karena menunjukkan keberanian moral menentang intoleransi secara damai, merangkul pengurus lingkungan, dan memberi teladan nyata persatuan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Menyatakan sikap tegas namun sejuk, melibatkan pengurus untuk meredam provokasi, dan mencontohkan perlakuan setara.\n- Skor 4 (Opsi C): Menunjukkan dukungan personal, tetapi belum berperan aktif menghentikan penyebaran ajakan intoleran.\n- Skor 3 (Opsi E): Niat menolak baik, namun respons konfrontatif berisiko memperkeruh suasana.\n- Skor 2 (Opsi B): Bersikap apatis terhadap benih perpecahan sosial.\n- Skor 1 (Opsi A): Ikut melanggengkan diskriminasi berbasis identitas.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-41',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Menangkal Propaganda Ekstrem Melalui Literasi Kritis)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Verifikasi Sumber & Kontra-Narasi Damai',
    mnemonic: 'CEK-FAKTA + LURUSKAN-SEJUK + LAPOR-KANAL-RESMI = Matikan hoaks pemecah belah sejak dini!',
    type: 'tkp_weighted',
    prompt:
      'Beredar video potongan pendek yang disunting secara manipulatif di ruang obrolan alumni kampus, seolah-olah aparat negara sedang mendiskriminasi kelompok agama tertentu, disertai seruan emosional untuk melawan pemerintah secara inkonstitusional. Langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Ikut meneruskan video tersebut ke ruang obrolan lain sambil menulis keterangan "mohon dicek kebenarannya".',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mengabaikan pesan tersebut dan menghapus videonya dari ponsel Anda tanpa memberi klarifikasi.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Menyindir keras pengirim video sebagai penyebar fitnah di depan seluruh anggota obrolan.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Mengingatkan anggota agar berhati-hati menerima informasi viral tanpa melampirkan tautan klarifikasi resmi.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Memeriksa konteks utuh peristiwa melalui kanal cek fakta dan sumber resmi terpercaya, membagikan klarifikasi faktual secara tenang untuk meredam emosi, mengajak tetap mengedepankan jalur konstitusional, serta melaporkan tautan propaganda tersebut ke kanal aduan resmi.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Hati-hati jebakan "meneruskan sambil tanya benar/tidaknya" = tetap ikut menyebar hoaks (Skor 1)! | Langkah 2: Skor 5 = cek fakta resmi + bagikan klarifikasi sejuk + lapor kanal aduan.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena memutus rantai disinformasi provokatif dengan klarifikasi berbasis bukti, pesan konstitusional yang sejuk, dan pelaporan ke kanal resmi.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Verifikasi tuntas, kontra-narasi faktual yang menenangkan, dan pelaporan konten provokatif.\n- Skor 4 (Opsi D): Sudah mengingatkan kehati-hatian, tetapi belum cukup kuat meredam emosi tanpa bukti fakta pembanding.\n- Skor 3 (Opsi B): Aman untuk diri sendiri, tetapi membiarkan orang lain terprovokasi.\n- Skor 2 (Opsi C): Pendekatan agresif justru memicu perdebatan emosional.\n- Skor 1 (Opsi A): Memperluas jangkauan propaganda ekstremisme meski dibungkus kalimat pertanyaan.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-42',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Penolakan Manipulasi Dana Amal untuk Jaringan Terlarang)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Kewaspadaan Pendanaan Ekstremisme Terselubung',
    mnemonic: 'CEK-LEGALITAS + SALURKAN-LEMBAGA-RESMI + LAPOR-INDIKASI = Jangan sampai amal jadi dana ekstrem!',
    type: 'tkp_weighted',
    prompt:
      'Seorang relawan luar kantor menawarkan penggalangan dana kemanusiaan di lingkungan kerja menggunakan rekening pribadi tanpa izin resmi lembaga penyalur yang terdaftar, dan setelah Anda telusuri ternyata jaringan penggalangnya memiliki rekam jejak terafiliasi kelompok ekstrem terlarang. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak penggalangan tersebut secara tegas, mengingatkan lingkungan kerja agar selalu menyalurkan donasi kemanusiaan hanya melalui lembaga resmi berizin dan teraudit, serta melaporkan indikasi penggalangan mencurigakan tersebut kepada pimpinan keamanan instansi dan pihak berwenang.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Tetap menyumbang sedikit atas dasar niat kemanusiaan karena urusan penyaluran dianggap menjadi tanggung jawab pengumpul dana.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menolak menyumbang untuk diri sendiri saja tanpa memperingatkan orang lain di kantor.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Meminta relawan tersebut pergi dari area kantor secara baik-baik tanpa melaporkan temuan afiliasi mencurigakan kepada pihak berwenang.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menangkap sendiri relawan tersebut bersama petugas kebersihan lalu memublikasikan fotonya secara luas tanpa verifikasi aparat.',
        weight: 2,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Pendanaan terorisme sering berkedok donasi kemanusiaan rekening pribadi. | Langkah 2: Skor 5 = tolak tegas + edukasi jalur donasi resmi berizin + lapor pimpinan/aparat berwenang (jangan main hakim sendiri!).',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena melindungi integritas lingkungan kerja dari risiko penyalahgunaan dana amal sekaligus membantu pencegahan dini melalui jalur pelaporan hukum.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Menolak tegas, mengedukasi penyaluran melalui lembaga berizin, dan melaporkan indikasi jaringan terlarang ke pihak berwenang.\n- Skor 4 (Opsi D): Mencegah penggalangan di kantor, namun mengabaikan risiko jaringan tersebut berpindah ke lokasi lain.\n- Skor 3 (Opsi C): Tidak melindungi lingkungan kerja dari potensi penipuan/pendanaan ekstrem.\n- Skor 2 (Opsi E): Tindakan main hakim sendiri yang melampaui kewenangan hukum.\n- Skor 1 (Opsi B): Secara tidak langsung ikut mendanai jaringan terlarang.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-43',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Menjaga Moderasi dan Netralitas dalam Materi Pembinaan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Kurasi Materi Kebangsaan yang Inklusif',
    mnemonic: 'CEK-SUBSTANSI + INKLUSIF-KONSTITUSIONAL = Materi pembinaan wajib rekatkan bangsa!',
    type: 'tkp_weighted',
    prompt:
      'Anda ditunjuk sebagai penelaah modul orientasi wawasan kebangsaan bagi pegawai baru. Di dalam salah satu bab draf yang diserahkan penyusun sebelumnya, Anda menemukan contoh kasus yang menyudutkan identitas golongan tertentu secara generalisasi sehingga berpotensi menumbuhkan prasangka intoleran. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Membiarkan bab tersebut tetap dicetak karena modul sudah mendekati jadwal penggandaan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menghapus seluruh bab tersebut tanpa memberi tahu penyusunnya sehingga struktur modul menjadi pincang.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Meminta penyusun menggantinya sendiri tanpa memberikan catatan arah perbaikan yang jelas.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengganti sendiri contoh kasus yang bermasalah lalu langsung mengirimkannya ke percetakan tanpa konfirmasi.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menandai bagian yang mengandung generalisasi intoleran, mendiskusikan revisinya secara konstruktif bersama penyusun dan penanggung jawab program, serta menggantinya dengan studi kasus objektif yang memperkuat nilai Pancasila, Bhinneka Tunggal Ika, dan moderasi.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Modul pembinaan ASN tidak boleh memuat stereotip intoleran sedikit pun. | Langkah 2: Skor 5 = koreksi substantif ke nilai Pancasila/moderasi + koordinasi konstruktif dengan penyusun.',
    explanation:
      'Inti Jawaban: Pilihan E memperoleh skor 5 karena menjaga kemurnian pesan persatuan pada modul pembinaan sekaligus membangun proses penyuntingan yang kolaboratif dan akuntabel.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Merevisi substansi menjadi inklusif berbasis Pancasila melalui diskusi konstruktif dengan penyusun.\n- Skor 4 (Opsi D): Substansi terselamatkan, namun kurang komunikasi dan keselarasan editorial.\n- Skor 3 (Opsi C): Kurang proaktif memberi panduan standar moderasi.\n- Skor 2 (Opsi B): Merusak kelengkapan kurikulum pembinaan.\n- Skor 1 (Opsi A): Meloloskan materi yang justru menyemai prasangka intoleran.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-44',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Respons Hukum Terhadap Ancaman Kekerasan Berlatar Intoleransi)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Proteksi Korban & Penegakan Hukum Tanpa Kekerasan Balasan',
    mnemonic: 'LINDUNGI-KORBAN + BUKTI-SAH + SERAHKAN-APARAT = Lawan intimidasi lewat negara hukum!',
    type: 'tkp_weighted',
    prompt:
      'Di kecamatan tempat Anda bertugas, sekelompok oknum luar desa mengirimkan pesan ancaman akan membubarkan paksa kegiatan doa bersama yang sudah mengantongi izin resmi karena sentimen intoleransi. Pihak panitia kegiatan panik dan mendatangi kantor Anda untuk meminta perlindungan. Langkah paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Meminta panitia membatalkan saja kegiatannya supaya kecamatan tetap terlihat aman dan tenang.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menenangkan panitia, mendokumentasikan bukti pesan ancaman, segera melaporkan dan berkoordinasi dengan unsur pimpinan wilayah (Forkopimcam), kepolisian, serta forum kerukunan umat beragama untuk menjamin pengamanan hak konstitusional kegiatan yang sah secara hukum.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Mengajak pemuda setempat berkumpul membawa peralatan jaga sendiri untuk menghadapi oknum tersebut secara langsung.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menyarankan panitia memindahkan acara secara diam-diam ke lokasi terpencil tanpa melaporkan ancaman tersebut.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menyarankan panitia melapor sendiri ke kantor polisi terdekat sambil mendoakan acara berjalan lancar.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Negara tidak boleh kalah dari intimidasi intoleran; kekerasan balasan juga melanggar hukum. | Langkah 2: Skor 5 = tenangkan + kumpulkan bukti + gerak cepat koordinasi aparat hukum & FKUB untuk menjamin hak konstitusional.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena menegakkan supremasi hukum dan perlindungan hak konstitusional warga negara secara sigap melalui koordinasi resmi lintas aparat dan tokoh kerukunan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Melindungi hak warga secara aktif lewat dokumentasi bukti, aparat penegak hukum, Forkopimcam, dan FKUB.\n- Skor 4 (Opsi E): Sudah mengarahkan ke jalur hukum, tetapi terkesan lepas tangan dari peran fasilitasi aparatur wilayah.\n- Skor 3 (Opsi D): Tunduk pada tekanan intimidasi dan membiarkan pelaku ancaman bebas.\n- Skor 2 (Opsi A): Mengorbankan hak konstitusional kegiatan sah demi ketenangan semu.\n- Skor 1 (Opsi C): Memicu bentrokan fisik dan tindakan main hakim sendiri.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
  {
    id: 's4-tkp-45',
    examSet: 4,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Penguatan Ketahanan Ideologi Pancasila di Lingkungan Kerja)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Keteladanan & Pembiasaan Nilai Kebangsaan',
    mnemonic: 'TELADAN-NYATA + RUANG-DIALOG + KERJA-INKLUSIF = Cegah radikalisme lewat kebiasaan sehari-hari!',
    type: 'tkp_weighted',
    prompt:
      'Sebagai bagian dari upaya pencegahan jangka panjang terhadap polarisasi dan eksklusivisme di lingkungan kerja yang heterogen, pimpinan meminta usulan langkah paling berkelanjutan untuk memperkuat ketahanan ideologi Pancasila di kalangan ASN muda. Usulan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mewajibkan seluruh pegawai menghafal naskah pidato kebangsaan dan menyetorkannya setiap bulan.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Memasang spanduk larangan paham ekstrem di setiap sudut lorong gedung kantor saja.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Membangun kebiasaan dialog terbuka lintas latar belakang, proyek pelayanan lintas unit yang menumbuhkan empati sosial, keteladanan sikap adil dari pimpinan, serta kelas literasi kebangsaan yang kontekstual dengan tantangan masa kini.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Mengadakan upacara peringatan hari besar nasional satu tahun sekali dengan absensi ketat.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Membatasi interaksi sosial pegawai lintas bidang di luar jam rapat agar tidak terjadi perbedaan pandangan.',
        weight: 1,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Penguatan ideologi paling efektif = pembiasaan sehari-hari, dialog inklusif, aksi nyata, dan keteladanan, bukan hafalan kaku atau isolasi. | Langkah 2: Pilih Opsi C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena membumikan nilai Pancasila secara hidup dan berkelanjutan melalui dialog inklusif, kolaborasi sosial, keteladanan nyata, dan literasi relevan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Pendekatan menyeluruh yang membangun daya tangkal ideologis dari budaya kerja sehari-hari.\n- Skor 4 (Opsi D): Baik sebagai penguatan simbolik formal, tetapi kurang menyentuh pengamalan harian.\n- Skor 3 (Opsi B): Bersifat satu arah dan kurang membangun kesadaran kritis.\n- Skor 2 (Opsi A): Hafalan mekanis tidak menjamin penghayatan nilai moderasi.\n- Skor 1 (Opsi E): Isolasi justru memperbesar kecurigaan dan eksklusivisme.',
    sourceFormat: 'STARTER',
    sourceName: S4_SOURCE,
  },
];
