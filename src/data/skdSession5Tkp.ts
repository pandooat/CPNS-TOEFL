import type { UniversalQuestion } from '../types/question';

const S5_SOURCE = 'Simulasi Real SKD Sesi 5 (FR 2024-2025 & Kisi-Kisi 2026)';

/**
 * 45 Soal TKP HOTS Sesi 5 (s5-tkp-1 .. s5-tkp-45)
 * Komposisi resmi BKN:
 * - 8 Pelayanan Publik (1..8)
 * - 7 Jejaring Kerja (9..15)
 * - 7 Sosial Budaya (16..22)
 * - 8 Teknologi Informasi & Komunikasi / TIK (23..30)
 * - 8 Profesionalisme (31..38)
 * - 7 Anti-Radikalisme (39..45)
 * Distribusi kunci skor 5 tepat seimbang: 9A, 9B, 9C, 9D, 9E.
 */
export const SKD_SESSION_5_TKP: UniversalQuestion[] = [
  // ======================== PELAYANAN PUBLIK (8 SOAL: 1..8) ========================
  {
    id: 's5-tkp-1',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Antrean Prioritas Ibu Hamil Saat Mesin Tiket Rusak)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Manajemen Antrean Manual & Afirmasi Kelompok Rentan',
    mnemonic: 'DARURAT ANTREAN = Ambil Alih Tertib + Prioritaskan Kelompok Rentan + Komunikasikan Transparan',
    type: 'tkp_weighted',
    prompt:
      'Pada pagi hari ketika ruang tunggu kantor pelayanan terpadu mulai padat, mesin pencetak nomor antrean elektronik tiba-tiba rusak sehingga antrean menjadi tidak teratur. Di antara kerumunan, terlihat seorang ibu hamil tua tampak kelelahan berdiri sementara beberapa pengantre lain mulai saling berebut menuju loket. Langkah paling tepat yang Anda lakukan sebagai petugas jaga adalah:',
    options: [
      {
        label: 'A',
        text: 'Meminta seluruh pemohon duduk kembali sampai teknisi selesai memperbaiki mesin antrean tanpa memulai pencatatan manual.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Segera membuka pencatatan nomor antrean manual yang tertib, mengarahkan ibu hamil ke kursi dan jalur prioritas kelompok rentan sambil menjelaskan ketentuannya secara ramah kepada pemohon lain, lalu melaporkan kerusakan mesin ke bagian teknis.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Langsung mengajak ibu hamil masuk ke loket terdepan tanpa memberi penjelasan kepada pemohon lain yang sudah menunggu lama.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Membagikan kartu nomor manual kepada seluruh pengantre sesuai urutan kedatangan dan menawarkan kursi kepada ibu hamil tanpa mengatur jalur prioritas loket.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Membiarkan pemohon mengatur barisan sendiri terlebih dahulu karena memperbaiki mesin tiket bukan tanggung jawab petugas loket.',
        weight: 1,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Dua isu simultan: mesin tiket rusak (butuh penertiban manual) + ibu hamil kelelahan (butuh jalur prioritas yang dikomunikasikan santun). | Langkah 2: Skor 5 menyelesaikan ketertiban, afirmasi kelompok rentan, dan eskalasi teknis sekaligus pada Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena langsung memulihkan ketertiban layanan dengan nomor manual, menerapkan standar afirmasi bagi kelompok rentan secara komunikatif, dan menindaklanjuti perbaikan sarana.\n\nKonsep Kunci: Standar Pelayanan Publik (UU No. 25 Tahun 2009) mewajibkan perlakuan khusus bagi kelompok rentan (ibu hamil, lansia, penyandang disabilitas) serta keberlanjutan layanan meski sarana mengalami kendala.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menertibkan antrean manual, memprioritaskan ibu hamil dengan komunikasi transparan agar tak memicu gesekan, dan melapor ke teknisi.\n- Skor 4 (Opsi D): Sudah sigap menertibkan antrean manual dan peduli kenyamanan tempat duduk, tetapi belum mengaktifkan jalur layanan prioritas.\n- Skor 3 (Opsi C): Peka pada kondisi ibu hamil, namun ketiadaan komunikasi terbuka berpotensi menimbulkan kegaduhan di ruang tunggu.\n- Skor 2 (Opsi A): Menahan layanan terlalu kaku sehingga menambah antrean dan ketidaknyamanan warga.\n- Skor 1 (Opsi E): Lepas tangan terhadap ketertiban ruang layanan publik.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-2',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Penanganan Komplain Viral Akibat Miskomunikasi Syarat)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Pemulihan Krisis Reputasi & Evaluasi Informasi Layanan',
    mnemonic: 'VIRAL KOMPLAIN = Verifikasi Fakta -> Klarifikasi Santun + Solusi Pemohon -> Perbaiki Kanal Info',
    type: 'tkp_weighted',
    prompt:
      'Sebuah video keluhan warga mengenai penolakan berkas izin usaha di kantor Anda menjadi viral di media sosial. Setelah diperiksa, warga tersebut ternyata mengikuti panduan syarat versi lama yang belum diperbarui pada laman web instansi, sementara petugas loket sempat merespons dengan nada kurang sabar. Sebagai koordinator layanan, tindakan paling tepat Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Membalas kolom komentar video tersebut dengan melampirkan peraturan terbaru agar warganet tahu pemohon yang keliru membaca syarat.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menghubungi pemohon secara pribadi untuk meminta maaf dan membantu melengkapi berkas, namun tidak mengoreksi informasi usang di laman web instansi.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Menunggu arahan dari bagian humas pusat tanpa melakukan pengecekan internal atau pendampingan kepada pemohon yang mengeluh.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Segera menghubungi pemohon secara santun untuk memohon maaf atas ketidaknyamanan, memfasilitasi pemenuhan syarat terbarunya sesuai prosedur, memutakhirkan laman informasi layanan bersama tim humas, serta mengevaluasi standar komunikasi loket.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Melaporkan unggahan warga tersebut ke pihak berwenang atas dugaan pencemaran nama baik instansi.',
        weight: 1,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Akar masalah ada di sisi internal instansi (web usang + komunikasi petugas kurang sabar). | Langkah 2: Skor 5 selalu rendah hati mengakui kekurangan, membantu pemohon, memutakhirkan info publik, dan memperbaiki internal pada Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menyelesaikan masalah pemohon secara konkret, meredam krisis komunikasi publik dengan sikap bertanggung jawab, dan menutup akar penyebab pada kanal informasi serta etika loket.\n\nKonsep Kunci: Penanganan keluhan publik yang prima bersifat non-defensif, berorientasi pemulihan hak pemohon (service recovery), dan menjadikan keluhan sebagai pemicu perbaikan sistem.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Meminta maaf tulus, memfasilitasi penyelesaian berkas, memperbarui informasi laman web, dan mengevaluasi komunikasi loket.\n- Skor 4 (Opsi B): Sudah memulihkan layanan pemohon dengan baik, tetapi membiarkan informasi usang berisiko memicu keluhan serupa.\n- Skor 3 (Opsi C): Terlalu pasif dan lamban di tengah krisis kepercayaan publik.\n- Skor 2 (Opsi A): Bersifat defensif dan menyalahkan warga padahal sumber miskomunikasi berasal dari laman instansi sendiri.\n- Skor 1 (Opsi E): Pendekatan represif terhadap kritik layanan publik yang justru memperburuk reputasi instansi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-3',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Pendampingan Pemohon Lansia pada E-Layanan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Inklusi Digital bagi Pemohon Lanjut Usia',
    mnemonic: 'E-LAYANAN INKLUSIF = Dampingi Sabar + Jaga OTP/Privasi + Beri Panduan Sederhana',
    type: 'tkp_weighted',
    prompt:
      'Sejak pengajuan bantuan renovasi rumah dialihkan sepenuhnya ke portal daring, seorang warga berusia 72 tahun datang membawa map dokumen fisik karena belum terbiasa memakai ponsel pintar dan kesulitan membaca tampilan huruf kecil pada aplikasi. Sikap terbaik Anda di meja bantuan layanan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mendampingi pemohon secara sabar di meja asistensi digital untuk memindai berkas dan mengisikan formulir sesuai data yang dikonfirmasi langsung olehnya tanpa mengambil alih kata sandi pribadi, lalu mencetak bukti pendaftaran beserta nomor kontak pantauan.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Meminta ponsel dan nomor PIN akun pemohon agar Anda bisa mengurus seluruh pendaftarannya di waktu senggang tanpa perlu menunggu.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Membantu membukakan situs pendaftaran di ponsel pemohon lalu menyerahkan brosur petunjuk teknis agar ia meneruskan sendiri di rumah.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Menyarankan pemohon meminta jasa warung internet atau calo pendaftaran di sekitar kantor supaya berkasnya cepat terunggah.',
        weight: 1,
      },
      {
        label: 'E',
        text: 'Menjelaskan bahwa kantor kini hanya menerima pengajuan daring sehingga pemohon diminta datang lagi bersama anggota keluarga yang paham internet.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Digitalisasi layanan tidak boleh memutus akses warga lansia. | Langkah 2: Pilih opsi asistensi langsung yang menjaga keamanan akun/privasi dan memberi bukti pendaftaran jelas, yakni Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menjembatani kesenjangan literasi digital pemohon lansia melalui pendampingan terpadu tanpa mengorbankan privasi akun maupun kepastian layanan.\n\nKonsep Kunci: Transformasi digital pelayanan publik wajib disertai kanal layanan berbantuan (assisted digital service) agar kelompok rentan tidak terpinggirkan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Mendampingi pemindaian dan pengisian dengan persetujuan pemohon, menjaga kerahasiaan sandi, serta memberi bukti cetak yang jelas.\n- Skor 4 (Opsi C): Berupaya membantu memulai proses, tetapi pemohon lansia masih berisiko gagal saat menyelesaikan sendiri di rumah.\n- Skor 3 (Opsi E): Terlalu prosedural dan menyulitkan lansia yang mungkin tinggal seorang diri.\n- Skor 2 (Opsi B): Niat mempercepat justru melanggar keamanan akun dan kerahasiaan PIN pribadi pemohon.\n- Skor 1 (Opsi D): Mengarahkan warga kepada perantara tidak resmi/calo yang rawan pungutan liar dan kebocoran data.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-4',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Transparansi Estimasi SLA Saat Gangguan Jaringan Pusat)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Kepastian Standar Waktu (SLA) Saat Gangguan Teknis',
    mnemonic: 'GANGGUAN SLA = Info Jujur + Catat Berkas Lengkap + Kanal Notifikasi Real-Time',
    type: 'tkp_weighted',
    prompt:
      'Jaringan validasi data dari server kementerian pusat mengalami gangguan sejak siang hari sehingga penerbitan surat keterangan yang biasanya selesai dalam 30 menit diperkirakan baru normal esok pagi. Puluhan pemohon masih menunggu kepastian di ruang layanan. Langkah paling profesional yang Anda ambil adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengatakan kepada pemohon bahwa jaringan akan pulih lima menit lagi agar mereka tetap tenang menunggu sampai sore.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menempelkan kertas bertuliskan "Sistem Sedang Gangguan" di kaca loket lalu meminta pemohon pulang tanpa memeriksa kelengkapan berkas mereka.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menyampaikan adanya gangguan server pusat dan meminta pemohon memeriksa kabar pemulihan secara mandiri besok pagi.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menjelaskan penyebab gangguan secara jujur dan memeriksa berkas warga yang sudah datang agar besok tinggal masuk antrean cetak ulang.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menginformasikan kondisi gangguan beserta perkiraan waktu penyelesaian secara transparan, tetap memverifikasi kelengkapan berkas hari itu dengan tanda terima resmi, serta menyediakan notifikasi pesan singkat dan opsi pengiriman dokumen digital begitu server pulih.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Gangguan di luar kendali loket daerah menuntut transparansi SLA + solusi agar warga tidak bolak-balik sia-sia. | Langkah 2: Pilihan E menggabungkan kejujuran estimasi, verifikasi berkas tuntas, tanda terima, dan notifikasi otomatis.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menjaga kepastian layanan (SLA) melalui komunikasi transparan, efisiensi proses pra-verifikasi, dan kemudahan penerimaan hasil bagi pemohon.\n\nKonsep Kunci: Asas kepastian waktu dan keterbukaan dalam pelayanan publik menuntut petugas menyampaikan hambatan secara jujur disertai alternatif layanan yang menghemat waktu masyarakat.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Jujur mengenai estimasi pemulihan, menuntaskan verifikasi berkas dengan tanda terima resmi, dan mempermudah warga lewat notifikasi/pengiriman digital.\n- Skor 4 (Opsi D): Sudah jujur dan membantu memeriksa berkas, tetapi pemohon masih harus datang ulang keesokan hari.\n- Skor 3 (Opsi C): Transparan soal gangguan namun membebani pemohon untuk memantau sendiri tanpa kepastian.\n- Skor 2 (Opsi B): Kurang komunikatif dan membiarkan perjalanan warga ke kantor menjadi sia-sia.\n- Skor 1 (Opsi A): Memberikan janji palsu yang merusak kepercayaan publik saat gangguan berlangsung lama.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-5',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Penolakan Jalur Cepat dari Kenalan Pejabat)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Asas Kesamaan Perlakuan & Tolak Intervensi',
    mnemonic: 'SETARA TANPA JALUR BELAKANG = Tolak Santun + Jelaskan Prosedur Transparan + Bantu Cek Kelengkapan',
    type: 'tkp_weighted',
    prompt:
      'Seorang pengusaha yang mengaku sahabat akrab kepala dinas mendatangi meja Anda sambil menyelipkan kartu nama pejabat tersebut dan meminta agar berkas izin usahanya didahulukan melewati empat puluh pemohon lain yang sudah antre tertib sejak pagi. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Segera mendahulukan berkas tersebut secara diam-diam agar tidak menimbulkan ketegangan dengan atasan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menegurnya dengan suara keras di depan ruang tunggu agar pemohon lain mengetahui Anda menolak praktik nepotisme.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menolak permintaan jalur cepat secara sopan namun tegas dengan menjelaskan asas kesetaraan antrean, tetap melayani pemeriksaan awal kelengkapan berkasnya secara ramah sesuai urutan resmi, serta melaporkan potensi intervensi kepada atasan bila diperlukan.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Mengarahkan pengusaha tersebut mengambil nomor antrean reguler tanpa menawarkan bantuan informasi mengenai alur layanan resmi yang tersedia.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menitipkan berkasnya kepada rekan loket lain agar bukan Anda yang berhadapan langsung dengan kenalan pejabat tersebut.',
        weight: 3,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Tolak jalur belakang (asas kesamaan perlakuan), tetapi tetap santun dan solutif sesuai prosedur resmi. | Langkah 2: Pilih penolakan tegas yang elegan tanpa mempermalukan pemohon, yaitu Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menegakkan asas keadilan dan non-diskriminasi pelayanan publik dengan ketegasan berintegritas sekaligus menjaga kesantunan komunikasi.\n\nKonsep Kunci: Asas kesamaan perlakuan (non-diskriminatif) melarang segala bentuk keistimewaan antrean berdasarkan relasi pribadi atau kekuasaan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menolak jalur pintas secara santun dan tegas, tetap membantu pengecekan berkas pada alur resmi, dan siap melaporkan intervensi secara berjenjang.\n- Skor 4 (Opsi D): Sudah menegakkan ketertiban antrean, tetapi komunikasi pelayanannya masih kaku.\n- Skor 3 (Opsi E): Menghindari tanggung jawab dan hanya memindahkan tekanan kepada rekan kerja.\n- Skor 2 (Opsi B): Niat menegakkan aturan tetapi dilakukan secara arogan sehingga mempermalukan pemohon di ruang publik.\n- Skor 1 (Opsi A): Melanggar integritas dan asas keadilan pelayanan publik.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-6',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Penyampaian Penolakan Berkas Secara Empatik & Solutif)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Komunikasi Penolakan Administratif yang Konstruktif',
    mnemonic: 'TOLAK BERKAS EMPATIK = Sebut Dasar Aturan Jelas + Daftar Kekurangan Tertulis + Arahkan Jalur Pengajuan Ulang',
    type: 'tkp_weighted',
    prompt:
      'Hasil verifikasi menunjukkan permohonan bantuan modal usaha kecil milik seorang perajin belum memenuhi dua persyaratan administratif wajib sehingga harus dikembalikan. Pemohon datang dari desa yang cukup jauh dengan harapan besar berkasnya langsung disetujui hari itu. Cara penyampaian terbaik yang Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyampaikan keputusan secara empatik dan tenang, merinci secara tertulis dua dokumen yang kurang beserta contoh format benarnya, serta menginformasikan jadwal batas perbaikan dan kanal unggah daring agar ia tidak perlu menempuh perjalanan jauh kembali.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Mengembalikan map berkas disertai penjelasan lisan singkat mengenai dokumen yang belum terpenuhi tanpa panduan tertulis maupun alternatif pengiriman.',
        weight: 4,
      },
      {
        label: 'C',
        text: 'Meloloskan berkas tersebut meski persyaratannya kurang lengkap karena merasa iba atas jarak tempuh pemohon.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menyerahkan surat pemberitahuan penolakan baku melalui petugas keamanan depan tanpa menemui pemohon agar suasana tidak emosional.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Meminta pemohon membaca kembali pengumuman syarat di dinding ruang tunggu agar memahami sendiri kekurangan berkasnya.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Syarat wajib tidak boleh dilanggar (coret Opsi C), tetapi penolakan harus empatik, spesifik, dan meringankan beban pemohon jauh. | Langkah 2: Pilihan A memuat empati, daftar tertulis + contoh, serta opsi unggah daring.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menyeimbangkan kepatuhan penuh pada syarat hukum dengan empati tinggi dan solusi praktis yang memangkas biaya serta waktu pemohon.\n\nKonsep Kunci: Pelayanan publik yang bermutu bukan berarti meloloskan semua permohonan tanpa syarat, melainkan memberikan kejelasan alasan penolakan serta panduan perbaikan yang memudahkan warga.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Empatik, menjelaskan kekurangan secara tertulis lengkap dengan contoh, dan memfasilitasi perbaikan jarak jauh via kanal resmi.\n- Skor 4 (Opsi B): Sudah patuh aturan dan menyampaikan alasan, tetapi belum memberi panduan tertulis atau alternatif efisiensi jarak.\n- Skor 3 (Opsi E): Terkesan dingin dan kurang membantu pemohon memahami bagian spesifik yang keliru.\n- Skor 2 (Opsi D): Menghindari tanggung jawab komunikasi langsung kepada warga.\n- Skor 1 (Opsi C): Melanggar prosedur verifikasi yang dapat menjadi temuan audit dan ketidakadilan bagi pemohon lain.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-7',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Layanan Pengaduan Darurat Warga Terdampak Banjir)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Respons Cepat Layanan Kependudukan Pascabencana',
    mnemonic: 'PASCABENCANA = Jemput Bola di Posko + Prioritaskan Dokumen Penting + Sinergi Tim Lapangan',
    type: 'tkp_weighted',
    prompt:
      'Banjir bandang merendam tiga kelurahan sehingga banyak warga kehilangan kartu identitas, kartu keluarga, dan surat keterangan penting yang dibutuhkan untuk mengakses bantuan pengobatan serta pemulihan. Akses menuju gedung dinas utama masih tergenang lumpur. Sebagai anggota tim layanan masyarakat, inisiatif terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap menunggu di gedung dinas hingga seluruh jalan kering agar warga datang mengajukan permohonan cetak ulang secara normal.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menutup sementara layanan pengaduan dan pencetakan dokumen selama masa tanggap darurat karena petugas fokus merapikan arsip kantor.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menerima aduan kehilangan dokumen lewat pesan singkat pribadi tanpa terintegrasi ke sistem pencatatan resmi posko bencana.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengusulkan dan menjalankan layanan jemput bola di posko pengungsian bersama tim lintas instansi untuk mendata kehilangan dokumen, menerbitkan surat pengganti darurat bebas biaya, serta memprioritaskan warga yang butuh akses medis segera.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menyebarkan tautan formulir pelaporan daring ke grup pengurus RT agar warga yang memiliki akses internet dapat mendaftar lebih dulu.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Kondisi bencana = warga kehilangan dokumen + akses ke kantor terputus + butuh cepat untuk bantuan medis. | Langkah 2: Skor 5 = proaktif jemput bola di posko pengungsian, gratis, dan terkoordinasi pada Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menghadirkan pelayanan publik adaptif dan jemput bola di tengah kondisi darurat bencana agar hak administratif dan kesehatan penyintas segera pulih.\n\nKonsep Kunci: Dalam situasi tanggap darurat, aparatur negara dituntut bergeser dari pola menunggu pasif menjadi layanan keliling proaktif (mobile service) yang menyentuh langsung kebutuhan mendesak masyarakat.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Proaktif membuka layanan jemput bola di posko, bebas biaya, terkoordinasi lintas tim, dan memprioritaskan kebutuhan medis.\n- Skor 4 (Opsi E): Sudah inovatif memanfaatkan kanal daring, tetapi warga terdampak banjir sering kehilangan ponsel atau jaringan listrik.\n- Skor 3 (Opsi C): Berinisiatif membantu, namun pencatatan melalui jalur pribadi rawan tercecer dan tidak akuntabel.\n- Skor 2 (Opsi A): Pasif menunggu di kantor saat warga terhambat akses fisik.\n- Skor 1 (Opsi B): Menghentikan layanan justru di saat masyarakat paling membutuhkan kehadiran negara.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-8',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Pelayanan Publik (Penyesuaian Loket Ramah Ibu Menyusui & Anak)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Pelayanan Publik: Peningkatan Kualitas Sarana Inklusif & Berkelanjutan',
    mnemonic: 'RAMAH IBU & ANAK = Solusi Cepat Hari Ini + Usulan Ruang Laktasi & Pojok Ramah Anak Permanen',
    type: 'tkp_weighted',
    prompt:
      'Seorang ibu yang menggendong bayi merasa canggung karena harus menyusui di ruang tunggu terbuka yang penuh sesak sementara anak balitanya mulai rewel menunggu antrean berkas. Di gedung kantor Anda saat ini belum tersedia ruang laktasi maupun sudut bermain anak. Tindakan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyarankan ibu tersebut menunggu di kendaraan pribadi atau area luar gedung hingga nomor antreannya hampir dipanggil.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Segera mengarahkan ibu tersebut ke ruang konsultasi tertutup yang bersih dan nyaman sambil memastikan antreannya tetap terjaga, lalu menyusun usulan tertulis penataan ruang laktasi dan pojok ramah anak kepada bagian sarana prasarana.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Mengizinkan ibu tersebut menggunakan ruang rapat kosong saat itu saja tanpa menindaklanjuti perbaikan fasilitas ruang tunggu ke depannya.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Menyampaikan permohonan maaf bahwa fasilitas ruang menyusui memang belum dianggarkan tahun ini sehingga pemohon dimohon memaklumi.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Menawarkan kursi di sudut belakang ruang tunggu yang agak sepi tanpa mencarikan ruang tertutup yang menjaga privasi.',
        weight: 3,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Cari solusi taktis hari itu (ruang tertutup bersih + jaga urutan antrean) PLUS solusi sistemik (usulkan ruang laktasi & pojok anak). | Langkah 2: Kedua unsur lengkap ada di Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena memberikan kenyamanan dan privasi segera bagi ibu menyusui sekaligus mendorong pemenuhan standar sarana pelayanan publik ramah kelompok rentan secara permanen.\n\nKonsep Kunci: Evaluasi indeks pelayanan publik Kementerian PANRB menjadikan ketersediaan ruang laktasi dan area bermain anak sebagai indikator penting layanan inklusif.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Solutif segera dengan ruang tertutup nyaman tanpa kehilangan antrean, disertai usulan pengadaan fasilitas permanen.\n- Skor 4 (Opsi C): Tanggap mengatasi kebutuhan sesaat, tetapi belum mendorong perbaikan kelembagaan jangka panjang.\n- Skor 3 (Opsi E): Menunjukkan kepedulian, namun belum menjaga privasi yang memadai bagi ibu menyusui.\n- Skor 2 (Opsi D): Sekadar meminta pemakluman tanpa upaya solusi nyata.\n- Skor 1 (Opsi A): Mengusir secara halus dan tidak ramah terhadap pemohon pembawa bayi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== JEJARING KERJA (7 SOAL: 9..15) ========================
  {
    id: 's5-tkp-9',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Kolaborasi Lintas Kementerian Menyusun SOP Satu Pintu)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Harmonisasi Prosedur Lintas Kementerian/Lembaga',
    mnemonic: 'SOP SATU PINTU = Peta Irisan Kewenangan -> Integrasi Alur Tanpa Duplikasi -> Kesepakatan Bersama',
    type: 'tkp_weighted',
    prompt:
      'Anda ditunjuk mewakili instansi dalam tim kerja lintas tiga kementerian guna menyusun standar operasional prosedur (SOP) perizinan ekspor satu pintu. Pada rapat perdana, setiap perwakilan kementerian bersikukuh mempertahankan formulir dan alur verifikasi internal masing-masing sehingga pemohon tetap harus mengunggah dokumen sama berulang kali. Peran kolaboratif terbaik yang Anda ambil adalah:',
    options: [
      {
        label: 'A',
        text: 'Mempertahankan formulir instansi Anda sekuat mungkin agar kewenangan verifikasi unit sendiri tidak berkurang.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mengalah sepenuhnya dengan menyerahkan penyusunan SOP kepada kementerian lain agar rapat cepat selesai.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Meminta penundaan rapat tanpa batas waktu sampai masing-masing menteri mengeluarkan keputusan terpisah.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengusulkan penggabungan sebagian formulir yang mudah disepakati sambil membiarkan dokumen teknis lain tetap diminta terpisah.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menginisiasi pemetaan bersama seluruh persyaratan dari ketiga kementerian untuk menghilangkan duplikasi dokumen, menyepakati standar pertukaran data tunggal, dan menyusun draf SOP terpadu yang menghormati mandat teknis tiap instansi.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Prinsip Whole-of-Government (WoG) dalam jejaring kerja adalah memangkas silo dan duplikasi sambil menghormati kewenangan teknis tiap pihak. | Langkah 2: Pilih solusi integrasi data tunggal yang inklusif pada Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menghadirkan kepemimpinan kolaboratif lintas lembaga (Whole-of-Government) yang berfokus pada manfaat publik tanpa menggerus substansi pengawasan tiap kementerian.\n\nKonsep Kunci: Jejaring kerja lintas instansi yang efektif menggeser fokus dari mempertahankan wilayah kewenangan (silo) menuju penyatuan tujuan akhir bagi pengguna layanan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Memetakan irisan syarat secara objektif, menghapus duplikasi lewat pertukaran data tunggal, dan menjaga mandat teknis semua pihak.\n- Skor 4 (Opsi D): Mulai membuka ruang kompromi, tetapi belum menyelesaikan inti persoalan duplikasi unggahan.\n- Skor 3 (Opsi C): Memperlambat kinerja tim dengan melempar kebuntuan ke level puncak tanpa menawarkan rancangan solusi.\n- Skor 2 (Opsi B): Pasif dan melepaskan kontribusi substansi teknis instansi sendiri.\n- Skor 1 (Opsi A): Memelihara ego sektoral yang menggagalkan tujuan layanan satu pintu.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-10',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Mediasi Konflik Ego Sektoral Dua Tim Proyek)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Resolusi Konflik Berbasis Tujuan Bersama & Pembagian Peran',
    mnemonic: 'MEDIASIKAN EGO = Dengar Netral Kedua Pihak -> Fokus Target Bersama -> Matriks RACI Jelas',
    type: 'tkp_weighted',
    prompt:
      'Proyek pemutakhiran sistem peta bencana daerah terancam mundur karena tim analis geospasial dan tim pengembangan aplikasi saling menyalahkan soal keterlambatan format data di grup koordinasi. Kedua ketua tim kini enggan berkomunikasi langsung. Sebagai koordinator penghubung proyek, langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memihak tim yang menurut Anda paling sedikit melakukan kesalahan agar tim lainnya segera merasa tertekan untuk bekerja lebih cepat.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Membiarkan kedua tim menyelesaikan ketegangan sendiri sambil berharap mendekati tenggat mereka kembali bekerja sama.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Memfasilitasi pertemuan mediasi yang netral dan konstruktif untuk memetakan kendala teknis secara objektif, mengingatkan sasaran bersama keselamatan warga, serta menyepakati standar format data dan pembagian tanggung jawab yang terukur.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menjadi perantara pesan bolak-balik di antara kedua ketua tim hingga proyek selesai tanpa mempertemukan mereka.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Mengirimkan surat teguran tertulis kepada kedua ketua tim agar menghentikan perdebatan di grup dan langsung fokus menyelesaikan bagian masing-masing.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Konflik antar-tim disebabkan ego sektoral & ketidakjelasan standar serah terima data. | Langkah 2: Skor 5 selalu memediasi secara netral, menyatukan tujuan bersama, dan mengunci kesepakatan teknis pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menyelesaikan akar konflik teknis dan relasional secara objektif, memulihkan saluran komunikasi langsung, serta mengikat kedua tim pada standar kerja bersama.\n\nKonsep Kunci: Resolusi konflik kolaboratif (win-win problem solving) berfokus pada perbaikan proses kerja, bukan mencari siapa yang paling bersalah.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Netral, mempertemukan kedua tim, menyelaraskan sasaran bersama, dan menyepakati standar data serta tanggung jawab jelas.\n- Skor 4 (Opsi E): Berupaya menghentikan perdebatan terbuka, tetapi belum memecahkan akar ketidakcocokan format data.\n- Skor 3 (Opsi D): Menjaga pekerjaan tetap berjalan sementara, namun membiarkan sekat komunikasi tidak sehat berlarut.\n- Skor 2 (Opsi B): Bersikap abai terhadap risiko kegagalan tenggat proyek strategis.\n- Skor 1 (Opsi A): Memihak secara subjektif yang justru memperuncing perpecahan tim.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-11',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Membangun Community of Practice Antar-Unit)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Komunitas Praktik & Transfer Pengetahuan Berkelanjutan',
    mnemonic: 'COMMUNITY OF PRACTICE = Forum Rutin Lintas Unit + Repositori Praktik Baik + Akses Terbuka',
    type: 'tkp_weighted',
    prompt:
      'Anda mengamati bahwa unit perencanaan di lima balai teknis sering mengulang kesalahan penyusunan kerangka acuan yang sebenarnya sudah berhasil dipecahkan oleh salah satu balai lain. Belum ada wadah berbagi pengalaman rutin di antara para analis tersebut. Inisiatif jejaring kerja paling bernilai tambah yang dapat Anda dorong adalah:',
    options: [
      {
        label: 'A',
        text: 'Menggagas komunitas praktik (community of practice) antar-unit secara berkala beserta pustaka bersama templat dan pembelajaran kasus agar solusi terbaik cepat direplikasi seluruh balai.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menyimpan catatan solusi unit Anda secara rapi di folder pribadi dan hanya membagikannya jika ada rekan dari balai lain yang meminta langsung.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Mengirimkan satu kali berkas contoh kerangka acuan yang benar lewat surel ke seluruh balai tanpa membuka ruang diskusi penerapan.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Menunggu bagian pengembangan SDM pusat menyelenggarakan diklat formal baru tahun depan karena lintas unit bukan wewenang langsung Anda.',
        weight: 2,
      },
      {
        label: 'E',
        text: 'Menjaga keunggulan metode unit Anda agar penilaian kinerja balai sendiri tampak lebih menonjol dibanding balai lainnya.',
        weight: 1,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Masalah = pembelajaran terisolasi di tiap unit (reinventing the wheel). | Langkah 2: Skor 5 membangun ekosistem berbagi pengetahuan berkelanjutan (forum + pustaka bersama) pada Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena membangun jejaring pembelajaran kolaboratif yang sistematis dan berkelanjutan untuk mengangkat mutu kinerja seluruh organisasi secara kolektif.\n\nKonsep Kunci: Community of Practice (CoP) memperkuat jejaring kerja melalui pertukaran pengetahuan praktis antarpraktisi lintas unit kerja secara sukarela dan terstruktur.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Menginisiasi forum komunitas praktik berkala dan repositori praktik baik lintas balai.\n- Skor 4 (Opsi C): Sudah mau berbagi contoh kerja, tetapi belum membangun interaksi dua arah yang berkelanjutan.\n- Skor 3 (Opsi B): Bersedia membantu secara reaktif, namun kurang proaktif menyebarkan nilai tambah organisasi.\n- Skor 2 (Opsi D): Pasif menunggu struktur formal meski kolaborasi antarsesama analis bisa segera dimulai.\n- Skor 1 (Opsi E): Menimbun pengetahuan (knowledge hoarding) demi persaingan tidak sehat antar-unit.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-12',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Koordinasi Data Darurat dengan Relawan & LSM Lokal)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Kemitraan Pentahelix Pemerintah-Relawan Secara Akuntabel',
    mnemonic: 'SINERGI RELAWAN = Verifikasi Data Bersama + Jaga Privasi Korban + Distribusi Tanpa Tumpang Tindih',
    type: 'tkp_weighted',
    prompt:
      'Saat masa pemulihan pascagempa, sejumlah komunitas relawan dan lembaga swadaya masyarakat (LSM) lokal memiliki peta kebutuhan lapangan dusun terpencil yang sangat rinci, tetapi distribusi bantuan mereka sering tumpang tindih dengan posko pemerintah karena belum ada sinkronisasi data. Langkah jejaring kerja terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Melarang relawan dan LSM menyalurkan bantuan ke dusun terpencil agar seluruh penyaluran hanya dilakukan aparat pemerintah.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Membiarkan relawan bergerak dengan peta masing-masing karena sumber dana bantuan mereka berasal dari sumbangan masyarakat.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menyerahkan seluruh basis data kependudukan mentah korban bencana secara bebas kepada setiap kelompok relawan tanpa perjanjian kerahasiaan.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Membangun meja koordinasi harian bersama perwakilan relawan dan LSM untuk menyinkronkan peta kebutuhan dusun, menetapkan standar pertukaran data agregat yang menjaga privasi korban, serta membagi zona distribusi agar bantuan merata.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Meminta relawan mengirimkan laporan tertulis daftar penerima bantuan setiap pekan tanpa membuka ruang rapat koordinasi bersama.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Relawan adalah mitra strategis (pentahelix), bukan pesaing, namun berbagi data tetap harus melindungi privasi korban (data agregat). | Langkah 2: Pilih sinergi terstruktur dan akuntabel pada Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena memaksimalkan kekuatan kolaborasi pemerintah dan masyarakat sipil untuk pemerataan bantuan sambil tetap mematuhi prinsip perlindungan data pribadi.\n\nKonsep Kunci: Kemitraan pentahelix dalam penanganan darurat menggabungkan jangkauan akar rumput relawan dengan tata kelola terpadu pemerintah agar tidak terjadi wilayah yang kelebihan atau kekurangan bantuan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Membentuk koordinasi harian, menyatukan peta kebutuhan, melindungi privasi lewat data agregat, dan membagi zona adil.\n- Skor 4 (Opsi E): Sudah mengupayakan pelaporan, tetapi bersifat satu arah dan kurang responsif untuk kondisi darurat harian.\n- Skor 3 (Opsi C): Niat terbuka bekerja sama namun lalai menjaga keamanan data pribadi warga terdampak.\n- Skor 2 (Opsi B): Mengabaikan koordinasi yang mengakibatkan ketimpangan distribusi bantuan.\n- Skor 1 (Opsi A): Menolak partisipasi sosial dan menghambat percepatan pertolongan korban.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-13',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Kontinuitas Proyek Saat Pergantian Pimpinan Unit)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Tata Kelola Transisi Kepemimpinan & Keselarasan Mitra',
    mnemonic: 'GANTI PIMPINAN = Ringkasan Progres + Kenalkan Mitra Kunci + Jaga Komitmen Berjalan',
    type: 'tkp_weighted',
    prompt:
      'Di tengah pelaksanaan program kemitraan pelatihan vokasi yang melibatkan dinas tenaga kerja, perguruan tinggi, dan asosiasi industri, kepala bidang Anda dimutasi dan digantikan pimpinan baru dari instansi lain. Para mitra mulai khawatir jadwal pelatihan yang sudah disepakati akan berhenti mendadak. Tindakan terbaik Anda sebagai anggota tim pelaksana adalah:',
    options: [
      {
        label: 'A',
        text: 'Menunda seluruh komunikasi dengan mitra eksternal sampai pimpinan baru secara resmi menanyakan progres program tersebut.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Segera menyusun ringkasan status program, daftar komitmen mitra, dan risiko jadwal untuk dipaparkan kepada pimpinan baru, sekaligus menginisiasi pertemuan perkenalan resmi dengan para mitra guna menyelaraskan kelanjutan pelaksanaan.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Menjelaskan kepada pimpinan baru mengenai progres program secara lisan sambil membiarkan mitra menunggu informasi resmi sendiri.',
        weight: 4,
      },
      {
        label: 'D',
        text: 'Tetap menjalankan seluruh kegiatan di lapangan bersama mitra tanpa melibatkan pimpinan baru karena naskah kerja sama diteken pejabat sebelumnya.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menyarankan mitra mencari mitra pemerintah lain karena biasanya pergantian pimpinan akan mengganti seluruh program lama.',
        weight: 1,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Transisi kepemimpinan rawan memutus kepercayaan mitra eksternal jika tidak dikelola proaktif. | Langkah 2: Skor 5 = siapkan briefing terstruktur untuk pimpinan baru + jembatan komunikasi/perkenalan dengan mitra pada Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena menjaga keberlanjutan jejaring kemitraan sekaligus menghormati otoritas pimpinan baru melalui serah terima informasi yang rapi dan pertemuan penyelarasan.\n\nKonsep Kunci: Keberlanjutan kelembagaan (institutional continuity) memastikan kerja sama lintas pihak bertumpu pada sistem dan komitmen institusi, bukan semata hubungan personal pejabat.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menyiapkan ringkasan terukur bagi pimpinan baru dan memfasilitasi forum perkenalan dengan mitra agar ritme kerja tetap mulus.\n- Skor 4 (Opsi C): Sudah melapor ke pimpinan baru, namun kurang terstruktur dan belum meredakan kekhawatiran mitra.\n- Skor 3 (Opsi D): Menjaga kegiatan tetap jalan tetapi mengabaikan peran koordinasi pimpinan baru.\n- Skor 2 (Opsi A): Pasif sehingga memperpanjang ketidakpastian jadwal bagi seluruh mitra.\n- Skor 1 (Opsi E): Merusak kepercayaan mitra dan melemahkan kesinambungan program negara.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-14',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Berbagi Sumber Daya Pelatihan dengan Cabang Daerah)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Pemerataan Kapasitas Pusat-Daerah Secara Inklusif',
    mnemonic: 'BERBAGI KAPASITAS = Akses Hibrida/Rekaman + Materi Terbuka + Sesi Tanya Jawab Cabang',
    type: 'tkp_weighted',
    prompt:
      'Kantor pusat tempat Anda bertugas mendapatkan alokasi pelatihan intensif penyusunan laporan keuangan berbasis akrual dengan narasumber ahli, sementara beberapa kantor cabang di daerah terpencil tidak memperoleh anggaran perjalanan dinas untuk ikut serta secara luring. Langkah kolaboratif terbaik yang dapat Anda usulkan adalah:',
    options: [
      {
        label: 'A',
        text: 'Menikmati pelatihan secara eksklusif bagi pegawai kantor pusat karena kuota luring sudah ditetapkan dalam daftar anggaran.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mengirimkan salinan salindia materi pelatihan kepada kantor cabang setelah acara selesai tanpa penjelasan lanjutan.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Meminta kantor cabang mencari narasumber lokal sendiri menggunakan anggaran operasional rutin mereka.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Membagikan rekaman video pelatihan kepada kantor cabang melalui folder bersama instansi tanpa membuka sesi pendampingan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Berkoordinasi dengan panitia dan narasumber untuk membuka akses siaran langsung interaktif bagi cabang daerah, menyediakan rekaman serta modul ringkas di repositori bersama, dan menjadwalkan klinik tanya jawab pascapelatihan.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Keterbatasan anggaran perjalanan daerah bisa diatasi lewat kolaborasi hibrida tanpa melanggar pagu biaya. | Langkah 2: Skor 5 menghadirkan akses interaktif, materi terstruktur, dan pendampingan lanjutan pada Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena secara kreatif meruntuhkan kesenjangan akses belajar antara pusat dan daerah melalui optimalisasi jejaring kerja dan sarana kolaborasi daring.\n\nKonsep Kunci: Kinerja organisasi nasional sangat bergantung pada kesetaraan kompetensi seluruh unit cabang, bukan hanya keunggulan kantor pusat.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Mengoordinasikan akses hibrida interaktif, berbagi rekaman dan modul ringkas, serta membuka sesi klinik konsultasi.\n- Skor 4 (Opsi D): Sudah berbagi rekaman secara terbuka, tetapi belum memberi ruang tanya jawab bagi kendala spesifik daerah.\n- Skor 3 (Opsi B): Berbagi salindia tanpa konteks penjelasan kurang memadai untuk materi teknis akrual.\n- Skor 2 (Opsi C): Kurang menunjukkan solidaritas kelembagaan kepada unit daerah beranggaran terbatas.\n- Skor 1 (Opsi A): Bersikap eksklusif dan mengabaikan kebutuhan peningkatan mutu jaringan organisasi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-15',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Jejaring Kerja (Sinkronisasi Tim Kerja Hibrida Beda Zona Waktu)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Jejaring Kerja: Tata Kerja Asinkron & Adil Lintas Zona Waktu',
    mnemonic: 'WIB-WITA-WIT = Jam Irisan Adil + Dokumen Asinkron Terpusat + Notula Tindak Lanjut Jelas',
    type: 'tkp_weighted',
    prompt:
      'Anda memimpin gugus tugas penyusunan panduan pelayanan nasional yang beranggotakan perwakilan dari zona waktu WIB, WITA, dan WIT secara hibrida. Akhir-akhir ini muncul keluhan karena rapat daring sering dijadwalkan pukul 16.00 WIB yang berarti sudah pukul 18.00 WIT, sementara catatan revisi dokumen tercecer di banyak pesan singkat. Solusi koordinasi terbaik yang Anda terapkan adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap memakai jadwal sore WIB karena mayoritas anggota berada di wilayah barat dan meminta anggota wilayah timur menyesuaikan diri.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menghapus seluruh rapat daring dan meminta setiap anggota menyelesaikan bagian masing-masing secara terpisah hingga tenggat akhir.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menetapkan jendela rapat sinkron pada jam kerja irisan bersama yang adil bagi WIB, WITA, dan WIT, memusatkan seluruh draf serta komentar pada satu dokumen kolaboratif asinkron, dan membagikan notula keputusan beserta penanggung jawab tiap tugas.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menggeser rapat ke pukul 09.00 WIB tanpa merapikan penyimpanan draf revisi yang masih tersebar di grup pesan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Meminta anggota dari wilayah WIT menyimak hasil rapat lewat rekaman saja sementara keputusan diambil oleh peserta WIB dan WITA.',
        weight: 3,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Dua kendala: jam rapat tidak adil bagi zona WIT + revisi dokumen tercecer. | Langkah 2: Skor 5 menyelesaikan keadilan waktu irisan + pusat kerja asinkron + notula akuntabel pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menunjukkan kepemimpinan tim hibrida yang inklusif lintas wilayah Indonesia serta disiplin pada dokumentasi kerja asinkron.\n\nKonsep Kunci: Kolaborasi jarak jauh lintas zona waktu membutuhkan penghormatan pada jam kerja bersama (misalnya 09.00-14.00 WIB / 11.00-16.00 WIT) serta satu sumber kebenaran dokumen (single source of truth).\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menetapkan jam irisan yang adil, memusatkan kolaborasi asinkron dalam satu dokumen, dan menerbitkan notula tindak lanjut jelas.\n- Skor 4 (Opsi D): Sudah memperbaiki jadwal rapat menjadi adil, tetapi belum membenahi kekacauan versi dokumen.\n- Skor 3 (Opsi E): Berupaya menghormati waktu pulang wilayah timur, namun meminggirkan partisipasi aktif mereka dalam pengambilan keputusan.\n- Skor 2 (Opsi B): Menghilangkan koordinasi yang justru berisiko membuat bagian panduan saling bertabrakan.\n- Skor 1 (Opsi A): Mengabaikan keadilan lintas wilayah dan kesejahteraan rekan kerja di zona waktu timur.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== SOSIAL BUDAYA (7 SOAL: 16..22) ========================
  {
    id: 's5-tkp-16',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Adaptasi Penugasan di Daerah Rawan Gesekan Pascapilkada)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Perekat Sosial & Netralitas di Wilayah Terpolarisasi',
    mnemonic: 'PASCA-GESEKAN = Jaga Netralitas Total + Rangkul Semua Tokoh + Layani Setara Tanpa Sekat',
    type: 'tkp_weighted',
    prompt:
      'Anda baru ditugaskan menjadi kepala seksi layanan masyarakat di sebuah kecamatan yang masih mengalami ketegangan sosial antarwarga pendukung dua kubu pascapemilihan kepala daerah. Beberapa tokoh masyarakat dari kedua belah pihak mencoba mendekati Anda untuk memastikan kubunya diprioritaskan dalam program pemberdayaan desa. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menjaga netralitas secara konsisten, bersilaturahmi secara setara dengan tokoh dari seluruh kelompok warga, serta menyalurkan program pemberdayaan secara transparan berbasis kriteria objektif guna memulihkan kerukunan sosial.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Membatasi interaksi dengan seluruh tokoh masyarakat dan hanya berkoordinasi lewat surat dinas resmi agar tidak dituduh berpihak.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Menjalin komunikasi erat dengan tokoh kubu pemenang pilkada saja karena dianggap paling mendukung kelancaran program pemerintah.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Tetap menyalurkan program sesuai aturan objektif kepada semua warga, tetapi menghindari pertemuan dialog langsung dengan tokoh kedua kubu.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Membagi kuota bantuan secara informal di belakang layar agar kedua kubu sama-sama merasa memperoleh perlakuan khusus.',
        weight: 2,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: ASN di wilayah rawan gesekan wajib menjadi perekat sosial yang netral sekaligus aktif merangkul semua pihak. | Langkah 2: Pilih netralitas + silaturahmi setara + transparansi kriteria objektif pada Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menempatkan ASN sebagai jembatan pemersatu masyarakat pascakontestasi politik melalui komunikasi inklusif yang setara dan akuntabilitas program.\n\nKonsep Kunci: Kompetensi sosial kultural ASN mencakup kepekaan terhadap potensi konflik sosial, kenetralan tanpa keberpihakan, dan kemampuan membangun kepercayaan seluruh elemen warga.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Netral, merangkul seluruh tokoh secara setara, dan membuka kriteria program secara transparan untuk meredakan polarisasi.\n- Skor 4 (Opsi D): Sudah objektif dalam penyaluran, tetapi melewatkan peran dialog sosial untuk mencairkan ketegangan.\n- Skor 3 (Opsi B): Menjaga jarak aman namun terkesan kaku dan kurang hadir secara sosial di tengah masyarakat.\n- Skor 2 (Opsi E): Transaksional dan melanggar prinsip transparansi publik.\n- Skor 1 (Opsi C): Memperdalam pembelahan sosial dan melanggar asas netralitas ASN.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-17',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Penjadwalan Rapat Menghormati Ritual Adat Lokal)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Kepekaan Kearifan Lokal dalam Perencanaan Agenda Kerja',
    mnemonic: 'HORMATI ADAT = Cek Kalender Lokal + Geser Agenda Secara Musyawarah + Target Kerja Tetap Tercapai',
    type: 'tkp_weighted',
    prompt:
      'Sebagai ketua panitia sosialisasi program pertanian di sebuah kabupaten, Anda baru mengetahui bahwa tanggal rapat koordinasi besar yang direncanakan pekan depan bertepatan dengan puncak ritual adat tahunan masyarakat setempat yang melibatkan hampir seluruh perangkat desa dan petani. Langkah paling bijak yang Anda ambil adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap menyelenggarakan sosialisasi sesuai jadwal awal karena undangan sudah dirancang lebih dulu dan acara adat bersifat nonformal.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Membatalkan program sosialisasi untuk kabupaten tersebut sepanjang tahun karena khawatir bentrok dengan tradisi setempat.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Tetap menggelar acara pada hari ritual adat dengan mempersilakan peserta yang sempat saja hadir.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menggeser jadwal sosialisasi ke hari lain yang tersedia tanpa terlebih dahulu berkonsultasi dengan tokoh masyarakat atau pemerintah desa.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Segera berkoordinasi dengan pimpinan, perangkat desa, dan tokoh adat untuk menjadwalkan ulang sosialisasi ke waktu yang kondusif sehingga ritual adat dihormati sekaligus partisipasi warga maksimal.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Hormati tradisi lokal tanpa mengorbankan target program publik! | Langkah 2: Skor 5 = koordinasi partisipatif mengatur ulang jadwal bersama tokoh desa/adat agar semua berjalan optimal, yakni Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menunjukkan penghormatan tulus terhadap kearifan lokal sekaligus memastikan efektivitas capaian program pemerintah lewat penjadwalan partisipatif.\n\nKonsep Kunci: Kepekaan sosial budaya menuntut aparatur menyelaraskan agenda kerja dengan ritme kultural masyarakat sehingga program negara diterima dengan antusias.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Berkoordinasi dengan pimpinan, perangkat desa, dan tokoh adat untuk mencari jadwal baru yang optimal dan partisipatif.\n- Skor 4 (Opsi D): Sudah peka menggeser jadwal, tetapi belum melibatkan masukan lokal agar tidak kembali berbenturan dengan agenda adat lanjutan.\n- Skor 3 (Opsi C): Mengurangi efektivitas sosialisasi karena mayoritas sasaran sedang mengikuti ritual adat.\n- Skor 2 (Opsi B): Menyerah pada target kinerja padahal penjadwalan ulang mudah dilakukan.\n- Skor 1 (Opsi A): Meremehkan tradisi masyarakat lokal dan berisiko menimbulkan resistensi sosial.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-18',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Inklusi Rekan Kerja Beraksen dan Suku Minoritas)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Lingkungan Kerja Inklusif & Anti-Diskriminasi Mikro',
    mnemonic: 'INKLUSI KERJA = Apresiasi Gagasan Substantif + Hentikan Ejakan Halus + Ciptakan Ruang Aman',
    type: 'tkp_weighted',
    prompt:
      'Seorang pegawai baru yang berasal dari suku minoritas dengan logat daerah kental tampak mulai enggan berbicara dalam rapat evaluasi karena dua rekan kerja lain kerap menirukan aksen bicaranya sambil tertawa pelan di sela diskusi. Sikap terbaik Anda sebagai rekan satu tim adalah:',
    options: [
      {
        label: 'A',
        text: 'Ikut tersenyum sekadar mencairkan suasana agar tidak dianggap terlalu kaku oleh rekan kerja lama.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mengalihkan fokus rapat kembali pada bobot gagasan rekan baru tersebut dengan apresiasi terbuka, mengingatkan dua rekan lain secara santun dan pribadi bahwa menirukan aksen dapat melukai perasaan dan mengganggu kolaborasi, serta mendukung ruang diskusi yang setara.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Menasihati pegawai baru tersebut secara pribadi agar segera berlatih menghilangkan logat daerahnya supaya tidak lagi diejek.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Menyemangati pegawai baru usai rapat agar tetap percaya diri, tetapi memilih diam terhadap perilaku dua rekan yang menirukan aksennya.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Membiarkan dinamika tersebut karena menganggap candaan antarpegawai akan mereda dengan sendirinya seiring waktu.',
        weight: 3,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Menirukan aksen daerah adalah mikroagresi yang merusak inklusi tim; jangan menyalahkan korban (coret Opsi C) dan jangan pasif membiarkan (Opsi E). | Langkah 2: Apresiasi gagasan + tegur konstruktif pelaku secara santun = Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena aktif menjaga keamanan psikologis (psychological safety), menghargai keberagaman identitas budaya, dan meluruskan perilaku tidak inklusif secara dewasa.\n\nKonsep Kunci: Lingkungan kerja ASN yang harmonis menghargai kompetensi dan gagasan setiap pegawai tanpa merendahkan logat, asal daerah, maupun latar belakang suku.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menguatkan partisipasi rekan baru secara terbuka, mengingatkan pelaku secara pribadi dan santun, serta merawat iklim kerja inklusif.\n- Skor 4 (Opsi D): Menunjukkan empati kepada korban, tetapi tidak menghentikan sumber perilaku yang tidak pantas.\n- Skor 3 (Opsi E): Sikap pembiaran yang membuat rekan minoritas kian terpinggirkan.\n- Skor 2 (Opsi C): Menyalahkan korban (victim blaming) dengan memaksa penyeragaman identitas kultural.\n- Skor 1 (Opsi A): Ikut melegitimasi perundungan berbasis aksen dan suku.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-19',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Dialog Budaya atas Penolakan Infrastruktur Digital Warga Adat)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Pendekatan Persuasif & Penghormatan Situs Adat dalam Pembangunan',
    mnemonic: 'DIALOG ADAT = Dengarkan Kekhawatiran -> Tinjau Lokasi Alternatif -> Manfaat Nyata Tanpa Gusur Nilai Sakral',
    type: 'tkp_weighted',
    prompt:
      'Rencana pembangunan menara pemancar sinyal telekomunikasi untuk memperluas akses pendidikan dan kesehatan di wilayah pedalaman mendapat penolakan dari tetua adat karena titik koordinat awal berdekatan dengan bukit yang mereka hormati sebagai kawasan keramat leluhur. Sebagai anggota tim lapangan, pendekatan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memaksakan pembangunan tepat di titik awal dengan pengawalan ketat karena proyek tersebut sudah masuk daftar prioritas nasional.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Langsung membatalkan pembangunan menara di kecamatan tersebut dan mengalihkan seluruh anggarannya ke wilayah perkotaan.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menjelaskan manfaat sinyal internet secara sepihak lewat selebaran tanpa membuka dialog mengenai lokasi bukit keramat.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menggelar musyawarah penuh penghormatan bersama tetua adat dan warga guna mendengarkan batas kawasan sakral, lalu bersama tim teknis mencari titik koordinat alternatif di luar area keramat yang tetap menjangkau layanan kesehatan dan sekolah desa.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menghentikan sementara pengerjaan proyek lalu melaporkan penolakan warga kepada atasan pusat tanpa mengajak warga mencari opsi lokasi baru.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Penolakan bukan anti-kemajuan, melainkan kekhawatiran atas situs keramat leluhur. | Langkah 2: Skor 5 memadukan dialog budaya yang santun + solusi teknis relokasi titik di luar kawasan sakral, yaitu Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menyelaraskan percepatan pembangunan infrastruktur digital dengan penghormatan mendalam terhadap nilai sakral masyarakat adat melalui musyawarah solutif.\n\nKonsep Kunci: Pembangunan inklusif mengedepankan persetujuan atas dasar informasi awal tanpa paksaan (Free, Prior, and Informed Consent) sehingga modernisasi berjalan harmonis dengan kelestarian budaya.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Mendengar aspirasi tetua adat secara hormat dan mencari solusi teknis titik alternatif yang tetap melayani kebutuhan desa.\n- Skor 4 (Opsi E): Menghindari pemaksaan fisik dengan menunda proyek, tetapi belum berinisiatif menggali solusi alternatif bersama warga.\n- Skor 3 (Opsi C): Komunikasi satu arah yang mengabaikan pokok kekhawatiran budaya masyarakat.\n- Skor 2 (Opsi B): Merugikan warga pedalaman yang tetap membutuhkan akses pendidikan dan layanan medis.\n- Skor 1 (Opsi A): Pendekatan koersif yang mencederai martabat masyarakat adat dan memicu konflik berkepanjangan.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-20',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Etika Komunikasi Lintas Generasi di Lingkungan Kerja)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Sinergi Antargenerasi ASN Senior dan Generasi Muda',
    mnemonic: 'LINTAS GENERASI = Hormati Pengalaman Senior + Serap Ketangkasan Muda -> Bahasa Santun & Saling Melengkapi',
    type: 'tkp_weighted',
    prompt:
      'Dalam satu tim perumusan kebijakan, pegawai muda generasi Z merasa pegawai senior terlalu lambat mengambil keputusan dan bertele-tele dalam tata surat, sedangkan pegawai senior menilai pegawai muda kurang memperhatikan etika komunikasi formal serta tergesa-gesa tanpa membaca konteks regulasi lama. Sebagai anggota tim yang melihat ketegangan tersebut, langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengelompokkan tugas terpisah sepenuhnya agar pegawai muda dan senior tidak perlu lagi berdiskusi dalam satu forum.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Mendukung gaya kerja cepat generasi muda secara terbuka dan menyarankan pegawai senior segera mengikuti pola serba instan.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Membangun jembatan komunikasi yang saling menghargai dengan menyepakati etika diskusi santun, memadukan ketajaman pengalaman regulasi pegawai senior dengan kelincahan alat kerja digital pegawai muda dalam pembagian peran saling melengkapi.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Mengingatkan pegawai muda untuk selalu mengikuti seluruh arahan pegawai senior tanpa perlu mengusulkan pembaruan metode kerja.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Mengajak kedua kelompok makan siang bersama untuk mencairkan suasana tanpa menyepakati pola kolaborasi kerja harian.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Keberagaman generasi adalah aset (senior kaya pengalaman regulasi + muda tangkas teknologi). | Langkah 2: Skor 5 selalu menyinergikan keunggulan kedua generasi dengan etika saling menghormati pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena mengubah gesekan gaya kerja lintas generasi menjadi kolaborasi saling melengkapi berbasis saling menghormati dan pembagian kekuatan.\n\nKonsep Kunci: Kemajemukan budaya kerja mencakup keragaman generasi; organisasi unggul memadukan kebijaksanaan institusional senior dengan adaptivitas digital generasi muda.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menjembatani komunikasi santun sekaligus merancang pembagian peran yang memadukan kelebihan senior dan muda.\n- Skor 4 (Opsi E): Niat baik mengakrabkan hubungan personal, namun belum menyentuh tata cara kolaborasi kerja.\n- Skor 3 (Opsi D): Menghormati senioritas tetapi mematikan inovasi metode kerja yang sehat.\n- Skor 2 (Opsi A): Segregasi antargenerasi yang menghambat transfer pengetahuan organisasi.\n- Skor 1 (Opsi B): Bersikap bias terhadap satu generasi dan merendahkan kontribusi rekan senior.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-21',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Fasilitasi Kerja Bakti Lintas Komunitas Agama)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Gotong Royong Inklusif & Penguatan Kohesi Sosial',
    mnemonic: 'KERJA BAKTI LINTAS IMAN = Libatkan Semua Unsur + Atur Waktu Tak Bentrok Ibadah + Akomodasi Konsumsi Bersama',
    type: 'tkp_weighted',
    prompt:
      'Kelurahan tempat Anda bertugas merencanakan gerakan bersih saluran air menjelang musim hujan yang melibatkan pengurus berbagai rumah ibadah, karang taruna, dan majelis warga. Agar seluruh komunitas lintas agama dapat berpartisipasi nyaman dan penuh keakraban, langkah perencanaan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyusun jadwal kegiatan secara musyawarah bersama seluruh perwakilan komunitas agar tidak berbenturan dengan waktu ibadah masing-masing, membentuk regu kerja campuran lintas latar belakang, serta menyiapkan konsumsi bersama yang ramah bagi seluruh peserta.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menetapkan jadwal kerja bakti sepihak pada pagi hari libur lalu mengajak pengurus rumah ibadah menyesuaikan waktu ibadah mereka.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Mengundang seluruh komunitas agama untuk ikut serta, namun membagi zona kerja terpisah berdasarkan kelompok agama agar masing-masing merasa lebih nyaman.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menyelaraskan jadwal agar tidak bentrok dengan waktu ibadah utama, tetapi menyerahkan urusan pembagian regu dan konsumsi tanpa perhatian khusus pada keberagaman peserta.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Hanya melibatkan karang taruna kelurahan saja agar panitia tidak repot menyesuaikan jadwal lintas komunitas agama.',
        weight: 2,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Kerja bakti inklusif memperhatikan detail praktis keberagaman: jadwal tak bentrok ibadah + regu campuran mempererat keakraban + konsumsi ramah semua peserta. | Langkah 2: Pilihan A mencakup seluruh aspek tersebut.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena memperhatikan secara menyeluruh kebutuhan teknis dan kultural lintas komunitas agama untuk mengubah kegiatan kebersihan lingkungan menjadi ruang kohesi sosial.\n\nKonsep Kunci: Toleransi aktif diwujudkan lewat desain kegiatan bersama yang sensitif pada jadwal ibadah, menghindari segregasi, dan peduli detail seperti pilihan konsumsi inklusif (halal/vegetarian sesuai kebutuhan peserta).\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Musyawarah jadwal ramah ibadah, membaurkan regu kerja lintas komunitas, dan memperhatikan kesesuaian konsumsi bagi semua.\n- Skor 4 (Opsi D): Sudah peka soal waktu ibadah, tetapi masih kurang cermat pada detail inklusi konsumsi dan pembauran regu.\n- Skor 3 (Opsi C): Melibatkan semua pihak namun pemisahan regu justru mengurangi kesempatan interaksi antarwarga.\n- Skor 2 (Opsi E): Menghindari kerja sama lintas komunitas demi kemudahan panitia.\n- Skor 1 (Opsi B): Tidak sensitif terhadap kewajiban ibadah warga.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-22',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Sosial Budaya (Respons atas Candaan Stereotip Daerah di Grup Kantor)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Sosial Budaya: Penanganan Stereotip Etnis di Ruang Digital Kerja',
    mnemonic: 'STOP STEREOTIP = Jangan Ikut Tertawa -> Ingatkan Elegan Tanpa Mempermalukan -> Jaga Etika Grup',
    type: 'tkp_weighted',
    prompt:
      'Di grup percakapan informal pegawai unit kerja Anda, seorang rekan membagikan gambar lelucon (meme) yang menyudutkan sifat stereotip penduduk dari provinsi tertentu. Beberapa pegawai yang berasal dari provinsi tersebut terdiam di grup dan mulai enggan berinteraksi. Sikap paling tepat yang Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Membalas dengan stiker tertawa agar suasana grup tetap santai dan tidak terkesan terlalu serius.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Membalas dengan gambar lelucon balasan yang menyindir daerah asal pengirim pertama supaya terasa impas.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Langsung keluar dari grup percakapan tersebut sebagai bentuk protes tanpa menyampaikan alasan apa pun.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengalihkan pembicaraan grup ke topik pekerjaan tanpa mengingatkan pengirim mengenai ketidaktepatan candaan stereotipnya.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Meredakan suasana grup secara bijak dengan mengajak menjaga candaan tetap sehat dan saling menghormati keragaman daerah, serta menghubungi rekan pengirim secara pribadi dan santun agar lebih peka tidak membagikan konten stereotip.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Candaan stereotip daerah merusak keharmonisan lintas suku di kantor. | Langkah 2: Skor 5 menjaga etika publik grup dengan tenang sekaligus memberi pengingat empatik secara pribadi kepada pengirim pada Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena mengambil sikap tegas menolak stereotip etnis sambil menjaga martabat semua pihak melalui pengingat publik yang sejuk dan komunikasi pribadi yang santun.\n\nKonsep Kunci: Kepekaan sosial budaya mencakup keberanian mengoreksi stereotip atau prasangka daerah secara elegan agar ruang komunikasi kerja tetap aman dan menghormati kebhinekaan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Mengajak menjaga etika ruang grup secara sejuk sekaligus menegur pengirim secara pribadi dan konstruktif.\n- Skor 4 (Opsi D): Berupaya meredam canggung di grup, tetapi tidak memberikan edukasi agar perilaku serupa tidak berulang.\n- Skor 3 (Opsi C): Menunjukkan ketidaksetujuan secara pasif tanpa memperbaiki iklim komunikasi tim.\n- Skor 2 (Opsi B): Membalas stereotip dengan stereotip baru yang memperluas ketersinggungan.\n- Skor 1 (Opsi A): Mendukung normalisasi candaan diskriminatif terhadap daerah tertentu.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== TEKNOLOGI INFORMASI & KOMUNIKASI / TIK (8 SOAL: 23..30) ========================
  {
    id: 's5-tkp-23',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Migrasi Arsip Kertas Menuju Sistem e-Arsip Terstruktur)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Digitalisasi Kearsipan Berbasis Indeks & Keamanan Akses',
    mnemonic: 'MIGRASI E-ARSIP = Klasifikasi + Pindai OCR/Penamaan Baku + Cek Mutu + Hak Akses Berjenjang',
    type: 'tkp_weighted',
    prompt:
      'Satuan kerja Anda mulai mengalihkan ribuan berkas perizinan fisik sepuluh tahun terakhir ke dalam sistem e-Arsip nasional agar pencarian dokumen tidak lagi memakan waktu berjam-jam. Sebagian staf khawatir pemindaian massal malah membuat berkas digital berantakan dan sulit ditemukan kembali. Sebagai penanggung jawab alih media arsip, langkah kerja terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memindai seluruh tumpukan kertas secepat mungkin lalu menyimpannya ke dalam satu folder umum dengan nama berkas otomatis dari mesin pemindai.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menunda proyek alih media e-Arsip karena dokumen fisik dinilai masih lebih aman disimpan di lemari besi.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menyusun pedoman penamaan berkas, kode klasifikasi, dan metadata baku bersama tim, melakukan pemindaian bertahap dengan kendali mutu keterbacaan serta pengaturan hak akses pengguna, lalu menguji kecepatan temu kembali arsip.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Memindai arsip berdasarkan urutan tahun saja tanpa melengkapi metadata pencarian maupun pengaturan hak akses dokumen.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menyusun struktur folder per jenis layanan dan kode klasifikasi yang rapi sebelum memindai, tetapi belum menetapkan uji mutu keterbacaan maupun pembatasan hak akses.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Digitalisasi bukan sekadar "scan lalu simpan", melainkan tata kelola metadata, kualitas hasil pindai, hak akses, dan uji temu kembali. | Langkah 2: Skor 5 lengkap ada pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menerapkan prinsip tata kelola kearsipan elektronik yang sistematis mulai dari standardisasi metadata, kendali mutu pindaian, keamanan akses, hingga verifikasi kemudahan pencarian.\n\nKonsep Kunci: Transformasi e-Arsip yang andal bertumpu pada konsistensi klasifikasi, metadata baku (indeks), integritas dokumen digital, dan pengaturan kewenangan akses.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menggabungkan standar penamaan dan metadata, kendali mutu keterbacaan, hak akses berjenjang, serta uji temu kembali.\n- Skor 4 (Opsi E): Sudah menata struktur klasifikasi dengan baik, namun belum melengkapi aspek verifikasi mutu dan keamanan akses.\n- Skor 3 (Opsi D): Pengelompokan per tahun masih terlalu kasar untuk pencarian cepat ribuan dokumen.\n- Skor 2 (Opsi A): Menumpuk berkas tanpa penamaan jelas justru memindahkan kekacauan fisik ke ruang digital.\n- Skor 1 (Opsi B): Menolak modernisasi tata kelola arsip berbasis TIK.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-24',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Mitigasi Kebocoran Kredensial Aplikasi Layanan Publik)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Respons Insiden Keamanan Akun & Prinsip Zero-Delay Escalation',
    mnemonic: 'BOCOR KREDENSIAL = Cabut Akses/Reset Sandi + Aktifkan MFA + Lapor CSIRT/TI + Audit Log Aktivitas',
    type: 'tkp_weighted',
    prompt:
      'Saat memeriksa log aktivitas aplikasi layanan publik, Anda menemukan indikasi bahwa akun operator salah satu loket diakses dari lokasi jaringan mencurigakan pada tengah malam dan diduga kata sandinya pernah bocor akibat dipakai bersama di beberapa komputer. Langkah keamanan informasi paling tepat yang segera Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengabaikan catatan log tersebut karena selama jam kerja hari ini aplikasi terlihat berjalan normal tanpa keluhan pemohon.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Segera melaporkan insiden ke tim keamanan TI/CSIRT instansi untuk menonaktifkan sementara sesi mencurigakan, mewajibkan penggantian kata sandi unik beserta autentikasi dua faktor (MFA), mengaudit jejak perubahan data, serta menertibkan larangan berbagi akun antarpetugas.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Mengirimkan pesan ke grup pegawai untuk meminta pemilik akun mengganti kata sandi pekan depan saat tidak sibuk.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Langsung meminta operator mengganti kata sandi akun tersebut tanpa melaporkan ke tim keamanan TI atau memeriksa apakah ada data warga yang sempat diakses.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mengamati aktivitas akun tersebut selama beberapa hari ke depan untuk memastikan apakah akses mencurigakan muncul kembali sebelum melapor.',
        weight: 3,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Indikasi kebocoran kredensial menuntut respons seketika (containment): hentikan sesi, reset sandi + MFA, lapor CSIRT/TI, audit log, dan hentikan praktik berbagi akun. | Langkah 2: Pilih Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena menjalankan prosedur tanggap insiden siber secara menyeluruh mulai dari pembatasan akses cepat, pelaporan CSIRT, audit dampak data, hingga pembenahan budaya keamanan akun (non-sharing & MFA).\n\nKonsep Kunci: Keamanan informasi instansi menerapkan prinsip akuntabilitas per individu (satu akun satu pengguna), autentikasi multifaktor (MFA), dan eskalasi cepat atas anomali log akses.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Eskalasi cepat ke CSIRT/TI, pemutusan sesi, reset sandi + MFA, audit perubahan data, dan larangan berbagi akun.\n- Skor 4 (Opsi D): Tanggap mengganti sandi, tetapi melewatkan investigasi forensik log dan pelaporan insiden resmi.\n- Skor 3 (Opsi E): Menunda tindakan membuka celah kebocoran data warga yang lebih luas.\n- Skor 2 (Opsi C): Terlalu lamban sekaligus membuka informasi kerentanan secara tidak aman di grup umum.\n- Skor 1 (Opsi A): Lalai terhadap ancaman kebocoran sistem layanan publik.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-25',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Pemanfaatan Dashboard Analitik untuk Mengurai Bottleneck Layanan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Pengambilan Keputusan Berbasis Data (Data-Driven Governance)',
    mnemonic: 'DASHBOARD ANALITIK = Pantau Titik Macet Real-Time -> Evaluasi Akar Masalah -> Realokasi Beban Kerja',
    type: 'tkp_weighted',
    prompt:
      'Instansi Anda baru meluncurkan dasbor analitik yang menampilkan rata-rata waktu proses pada tiap tahapan pengajuan izin secara waktu nyata (real-time). Data dasbor menunjukkan 70 persen keterlambatan menumpuk di tahap verifikasi teknis bidang kedua, bukan di loket pendaftaran seperti dugaan lama. Langkah paling optimal memanfaatkan temuan TIK tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Menutup tampilan dasbor dari unit lain agar bidang kedua tidak merasa tersudut oleh angka keterlambatan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menyalahkan petugas bidang kedua dalam rapat terbuka dengan menampilkan tangkapan layar grafik keterlambatan mereka.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Mencatat angka dasbor tersebut dalam lampiran laporan bulanan tanpa mengusulkan penyesuaian alur kerja verifikasi.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menggunakan temuan objektif dasbor sebagai dasar diskusi solutif bersama bidang kedua untuk memetakan penyebab penumpukan, menyederhanakan daftar periksa digital, serta menyeimbangkan distribusi beban verifikator secara berkala.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Mengirimkan ringkasan angka dasbor kepada kepala bidang kedua agar ia mencari cara sendiri mempercepat verifikasi.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Tujuan analitik data adalah perbaikan proses berbasis bukti, bukan alat menyalahkan (coret Opsi B) atau disembunyikan (coret Opsi A). | Langkah 2: Pilih diskusi berbasis bukti + penyederhanaan proses + pemerataan beban kerja pada Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena memanfaatkan data analitik secara objektif dan kolaboratif untuk mengurai simpul kemacetan (bottleneck) proses bisnis demi peningkatan mutu layanan.\n\nKonsep Kunci: Pemerintahan berbasis data (data-driven governance) mengubah pemantauan indikator digital menjadi aksi perbaikan operasional yang terukur dan konstruktif.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Menjadikan data dasbor sebagai pijakan diskusi solutif, menyederhanakan alur digital, dan menyeimbangkan beban kerja verifikator.\n- Skor 4 (Opsi E): Sudah berbagi data dengan unit terkait, namun belum menawarkan dukungan kolaboratif lintas alur.\n- Skor 3 (Opsi C): Menganggap dasbor sebatas alat pelaporan administratif pasif.\n- Skor 2 (Opsi B): Memakai data secara menghakimi yang dapat memicu sikap defensif dan manipulasi laporan.\n- Skor 1 (Opsi A): Menyembunyikan fakta kinerja sehingga menghambat perbaikan layanan.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-26',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Tata Kelola Cloud Publik vs Server Internal Data Sensitif Warga)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Kepatuhan Perlindungan Data Pribadi & Klasifikasi Penyimpanan',
    mnemonic: 'DATA SENSITIF = Tolak Cloud Pribadi/Gratis -> Pakai Server Resmi Terenkripsi + Akses Minimum',
    type: 'tkp_weighted',
    prompt:
      'Untuk mempercepat rekapitulasi data penerima bantuan sosial yang memuat Nomor Induk Kependudukan (NIK), alamat lengkap, dan riwayat penyakit kronis warga, seorang rekan mengusulkan mengunggah tabel mentah tersebut ke layanan penyimpanan awan (cloud) gratis milik akun pribadi dengan tautan berbagi terbuka agar semua anggota tim mudah mengedit dari ponsel. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak pengunggahan data sensitif ke cloud publik akun pribadi secara santun, menjelaskan risiko kebocoran dan pelanggaran UU Pelindungan Data Pribadi, serta mengarahkan kolaborasi melalui server internal resmi instansi yang terenkripsi dengan hak akses terbatas.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Menyetujui penggunaan cloud akun pribadi asalkan tautan berbagi hanya dikirimkan ke grup percakapan tim internal.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Mengunggah data mentah tersebut ke cloud gratis terlebih dahulu selama dua hari lalu berjanji segera menghapusnya setelah rekap selesai.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menolak usulan rekan tanpa menjelaskan bahaya keamanan data maupun menawarkan sarana kerja sama resmi pengganti.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Mengusulkan penyamaran kolom NIK dan nama lengkap sebelum diunggah ke ruang kerja daring, namun tetap memakai akun penyimpanan non-instansi.',
        weight: 4,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: NIK + riwayat penyakit = data pribadi spesifik (sangat sensitif) -> dilarang keras ditaruh di cloud gratis pribadi / public link! | Langkah 2: Tolak dengan edukasi UU PDP + alihkan ke infrastruktur resmi terenkripsi pada Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena melindungi kerahasiaan data pribadi warga secara tegas, mengedukasi rekan mengenai regulasi keamanan data, dan menghadirkan solusi kolaborasi aman di infrastruktur resmi.\n\nKonsep Kunci: Pengolahan data sensitif warga wajib memenuhi prinsip keamanan data (enkripsi, kontrol akses berbasis peran, dan penyimpanan pada platform resmi yang patuh hukum).\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Menolak penggunaan cloud pribadi secara konstruktif, mengedukasi risiko UU PDP, dan menyediakan alternatif server resmi terenkripsi.\n- Skor 4 (Opsi E): Sudah sadar pentingnya anonimisasi/masking data, namun masih menggunakan akun non-instansi di luar kendali audit.\n- Skor 3 (Opsi D): Sikap kehati-hatian sudah benar tetapi kurang solutif untuk kebutuhan kerja tim.\n- Skor 2 (Opsi B): Tautan berbagi terbuka tetap berisiko tinggi diteruskan atau terindeks pihak luar.\n- Skor 1 (Opsi C): Melanggar tata kelola keamanan informasi meski diklaim bersifat sementara.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-27',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Pendampingan Rekan Senior pada Aplikasi Presensi & e-Kinerja)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Transfer Keterampilan Digital & Pemberdayaan Rekan Kerja',
    mnemonic: 'AJARI MANDIRI = Panduan Langkah Visual + Latihan Langsung + Jangan Ambil Alih Akun Rekan',
    type: 'tkp_weighted',
    prompt:
      'Instansi baru mewajibkan pengisian laporan harian melalui aplikasi presensi dan e-Kinerja terintegrasi. Dua pegawai senior yang dua tahun lagi pensiun tampak kebingungan menavigasi menu unggah bukti dukung sehingga meminta Anda saja yang memasukkan seluruh laporan mereka menggunakan akun mereka setiap sore. Sikap terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak membantu sama sekali karena setiap ASN wajib menguasai aplikasi kepegawaian secara mandiri.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mengambil alih nama pengguna dan kata sandi mereka lalu mengisikan seluruh laporan e-Kinerja setiap hari agar urusan cepat beres.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Mengirimkan berkas buku manual resmi aplikasi setebal 80 halaman agar mereka membacanya perlahan di rumah.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Membantu menunjukkan langkah pengisian satu kali saat jam istirahat tanpa menyiapkan catatan ringkas yang bisa mereka lihat kembali.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menjelaskan dengan sopan bahwa akun pribadi harus tetap dikelola masing-masing demi keamanan, lalu meluangkan waktu mendampingi praktik langsung langkah demi langkah serta membuatkan panduan bergambar ringkas agar mereka percaya diri mengoperasikannya secara mandiri.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Mengambil alih akun & sandi rekan melanggar keamanan akun (coret Opsi B), sedangkan menolak total tidak kolaboratif (coret Opsi A). | Langkah 2: Dampingi sabar + panduan visual ringkas menuju kemandirian = Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menggabungkan kepatuhan keamanan akun pribadi dengan empati dan pemberdayaan literasi digital yang membuat rekan senior benar-benar mandiri.\n\nKonsep Kunci: Adopsi teknologi yang sukses di birokrasi membutuhkan pendampingan ramah (peer coaching) tanpa melanggar prinsip kerahasiaan kredensial pengguna.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Menjaga batas keamanan akun, melatih langsung dengan sabar, dan menyediakan panduan visual praktis untuk kemandirian.\n- Skor 4 (Opsi D): Sudah mau meluangkan waktu membimbing, tetapi kurang dilengkapi alat bantu pengingat bagi pengguna baru.\n- Skor 3 (Opsi C): Memberikan manual tebal tanpa bimbingan praktis sering membuat pegawai senior tetap kesulitan.\n- Skor 2 (Opsi B): Niat menolong tetapi melanggar kerahasiaan akun serta menumbuhkan ketergantungan jangka panjang.\n- Skor 1 (Opsi A): Kurang berempati dan menghambat keberhasilan transformasi digital unit kerja.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-28',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Pencegahan Phishing Tautan Pembaruan Sistem Palsu)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Kewaspadaan Rekayasa Sosial & Mitigasi Serangan Phishing',
    mnemonic: 'ANTI PHISHING = Cek Domain Pengirim -> Jangan Klik/Isi Kredensial -> Lapor TI + Peringatkan Rekan',
    type: 'tkp_weighted',
    prompt:
      'Anda menerima surel mendesak yang mengatasnamakan pusat data kepegawaian meminta seluruh pegawai segera memperbarui data akun dalam waktu dua jam melalui tautan eksternal berdomain asing, disertai ancaman pemblokiran tunjangan bila terlambat. Beberapa rekan di ruangan Anda hampir mengklik tautan tersebut. Tindakan paling tepat Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Segera mengeklik tautan dan mengisi data akun lebih dulu agar tunjangan tidak terblokir, baru kemudian mengecek kebenarannya.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Meneruskan surel tersebut ke grup besar instansi sambil bertanya apakah tautannya asli sehingga makin banyak pegawai melihat tautan berbahaya itu.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Tidak mengeklik tautan maupun mengunduh lampiran, memverifikasi domain resmi lewat kanal komunikasi TI instansi, segera melaporkan dugaan phishing ke tim keamanan siber, serta mengingatkan rekan sekantor agar tidak mengakses tautan palsu tersebut.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Langsung menghapus surel tersebut dari kotak masuk pribadi tanpa melaporkan ke tim TI atau memperingatkan rekan lain di ruangan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Membalas surel pengirim tersebut untuk menanyakan apakah pemberitahuan pemblokiran tunjangan itu benar berasal dari pusat data.',
        weight: 3,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Ciri klasik phishing = urgensi palsu ("2 jam lagi diblokir") + domain asing di luar .go.id resmi. | Langkah 2: Skor 5 melindungi diri sekaligus organisasi: jangan klik + verifikasi kanal resmi + lapor TI + ingatkan rekan, yakni Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menunjukkan literasi keamanan siber yang matang, mencegah kompromi akun massal di unit kerja, dan mematuhi jalur pelaporan insiden resmi.\n\nKonsep Kunci: Serangan phishing memanfaatkan kepanikan buatan (social engineering); pertahanan terbaik adalah verifikasi keluar-jalur (out-of-band verification), pelaporan cepat, dan peringatan kolektif tanpa meneruskan tautan aktif.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menahan diri tidak mengeklik, memverifikasi via kanal resmi, melapor ke tim TI/CSIRT, dan mencegah rekan lain menjadi korban.\n- Skor 4 (Opsi D): Berhasil melindungi akun pribadi, namun membiarkan rekan kerja yang hampir tertipu tetap berisiko tinggi.\n- Skor 3 (Opsi E): Membalas surel phishing justru mengonfirmasi kepada penyerang bahwa alamat surel dinas aktif.\n- Skor 2 (Opsi B): Meneruskan tautan berbahaya ke grup besar berisiko memicu klik tidak sengaja oleh pegawai lain.\n- Skor 1 (Opsi A): Langsung masuk jebakan phishing yang membahayakan akun dan jaringan instansi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-29',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Konsistensi Standar Metadata Satu Data Indonesia)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Interoperabilitas & Kualitas Data Sektoral (Satu Data Indonesia)',
    mnemonic: 'SATU DATA = Standar Format + Metadata Lengkap + Kode Referensi Baku -> Interoperabilitas Tinggi',
    type: 'tkp_weighted',
    prompt:
      'Unit Anda diminta mengunggah dataset capaian infrastruktur desa ke portal Satu Data daerah untuk dipakai lintas dinas dalam perencanaan anggaran. Saat pengecekan akhir, Anda melihat kolom kode wilayah masih memakai singkatan buatan sendiri, format tanggal tidak seragam, dan dokumen metadata penjelasan variabel belum diisi. Langkah terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Tetap mengunggah berkas mentah tersebut apa adanya agar kewajiban setor data tepat waktu terpenuhi.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menyelaraskan kode wilayah sesuai kode referensi resmi, menyeragamkan format tanggal dan tipe variabel, melengkapi metadata baku sesuai standar Satu Data Indonesia, serta memvalidasi keterbacaan berkas bersama walidata sebelum dipublikasikan.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Mengunggah data dalam bentuk tangkapan gambar tabel di berkas PDF agar tampilannya rapi meski tidak bisa diolah ulang oleh sistem lain.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Merapikan format tanggal saja namun tetap mempertahankan singkatan wilayah buatan sendiri karena sudah dipahami oleh tim internal.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menyeragamkan kode wilayah dan format tanggal dengan baik, tetapi menunda pengisian dokumen metadata hingga ada dinas lain yang menanyakan arti kolom.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Prinsip Satu Data Indonesia (Perpres 39/2019): standar data + metadata + interoperabilitas (format terbuka terbaca mesin, bukan PDF gambar!) + kode referensi tunggal. | Langkah 2: Pilihan B memenuhi keempat prinsip tersebut.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena memenuhi seluruh pilar Satu Data Indonesia (standar data, kode referensi, metadata, dan validasi walidata) sehingga dataset langsung interoperabel lintas instansi.\n\nKonsep Kunci: Data pemerintah yang berkualitas tidak cukup sekadar diunggah cepat, melainkan harus dapat dibaca mesin (machine-readable), seragam kode referensinya, dan dilengkapi metadata yang jelas.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Memenuhi standar kode referensi resmi, menyeragamkan format, melengkapi metadata, dan memvalidasi bersama walidata.\n- Skor 4 (Opsi E): Sudah membersihkan struktur data dengan baik, tetapi ketiadaan metadata menghambat interpretasi akurat lintas dinas.\n- Skor 3 (Opsi D): Singkatan lokal tetap menggagalkan penggabungan (join) otomatis data antarinstansi.\n- Skor 2 (Opsi C): Mengunggah tabel sebagai PDF gambar merusak prinsip interoperabilitas dan keterbukaan data olahan.\n- Skor 1 (Opsi A): Mengorbankan akurasi perencanaan anggaran demi sekadar menggugurkan kewajiban unggah.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-30',
    examSet: 5,
    category: 'TKP',
    subtopic: 'TIK (Kontinuitas Operasional Cadangan Saat Server Otomatis Padam)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'TIK: Rencana Keberlangsungan Bisnis (BCP) & Mitigasi Kegagalan Sistem',
    mnemonic: 'SERVER PADAM = Aktifkan SOP Luring Cadangan + Rekonsiliasi Data Saat Pulih + Evaluasi Redundansi',
    type: 'tkp_weighted',
    prompt:
      'Kantor pelayanan yang seluruh prosesnya sudah serba otomatis tiba-tiba lumpuh selama tiga jam akibat pemutusan kabel serat optik di jalan raya sehingga server lokal tidak tersambung ke sistem pusat. Sebagian petugas hanya duduk menunggu koneksi kembali karena menganggap tidak ada yang bisa dikerjakan tanpa sistem otomatis. Langkah adaptif terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Ikut menghentikan seluruh pekerjaan dan memulangkan seluruh pemohon sampai penyedia jaringan memastikan koneksi normal.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mencatat permohonan warga di kertas catatan lepas tanpa nomor register baku sehingga rawan hilang saat input ulang.',
        weight: 3,
      },
      {
        label: 'C',
        text: 'Mengecek kelengkapan berkas pemohon secara lisan lalu meminta mereka datang kembali esok hari ketika jaringan sudah tersambung.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Mengaktifkan prosedur cadangan luring terstruktur dengan formulir bernomor urut resmi agar pelayanan dasar tetap berjalan, melakukan rekonsiliasi input segera setelah jaringan pulih, serta mengusulkan penyediaan jalur internet cadangan dan dokumen rencana kontinuitas layanan (BCP).',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menggunakan formulir luring sementara untuk melayani warga yang sudah berada di loket hari itu, tanpa mengusulkan mitigasi jaringan cadangan untuk gangguan mendatang.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Ketergantungan penuh pada sistem otomatis berbahaya bila tanpa Business Continuity Plan (BCP). | Langkah 2: Skor 5 = jalankan SOP cadangan luring terstruktur + sinkronkan data saat pulih + usulkan jalur internet cadangan/BCP pada Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menunjukkan kematangan tata kelola TIK yang tidak lumpuh saat sistem otomatis padam, menjaga integritas rekonsiliasi data, sekaligus mendorong ketahanan infrastruktur jangka panjang.\n\nKonsep Kunci: Business Continuity Planning (BCP) menjamin layanan publik tetap berjalan melalui prosedur darurat terukur dan jalur cadangan (redundancy) saat terjadi gangguan infrastruktur TIK.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Mengaktifkan SOP cadangan luring bernomor resmi, menuntaskan rekonsiliasi data saat pulih, dan mengusulkan redundansi jaringan serta BCP.\n- Skor 4 (Opsi E): Sudah tanggap menjaga layanan berjalan sementara, tetapi belum mendorong perbaikan ketahanan sistem jangka panjang.\n- Skor 3 (Opsi B): Berusaha melayani tetapi pencatatan tidak terstruktur berisiko menimbulkan kehilangan atau duplikasi data.\n- Skor 2 (Opsi C): Mengurangi kepastian layanan dan menyulitkan pemohon.\n- Skor 1 (Opsi A): Pasrah sepenuhnya pada gangguan teknis dan melumpuhkan pelayanan publik.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== PROFESIONALISME (8 SOAL: 31..38) ========================
  {
    id: 's5-tkp-31',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Manajemen Dua Tenggat Krusial Tanpa Menurunkan Mutu)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Prioritas Strategis, Kendali Mutu & Komunikasi Risiko Beban',
    mnemonic: '2 TENGGAT SERENTAK = Peta Prioritas -> Jadwal Kerja Terukur -> Koordinasi Dukungan Tanpa Korbankan Mutu',
    type: 'tkp_weighted',
    prompt:
      'Pada pekan yang sama, Anda memegang dua penugasan sama-sama krusial dengan tenggat berdekatan: merampungkan laporan telaah kebijakan untuk rapat pimpinan pusat dan menyusun kertas kerja evaluasi anggaran triwulan yang menjadi syarat pencairan kegiatan. Jika dikerjakan tergesa-gesa tanpa perencanaan, kualitas analisis berisiko menurun. Langkah profesional terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyelesaikan kedua dokumen seadanya dengan menyalin bagian besar laporan periode lalu agar keduanya terkumpul tepat waktu.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mengerjakan satu laporan yang Anda anggap paling mudah dulu lalu menyerahkan laporan satunya melewati tenggat tanpa pemberitahuan sebelumnya.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Meminta atasan memindahkan salah satu tugas sepenuhnya kepada rekan lain sejak awal tanpa menyusun rencana pengerjaan sendiri.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Bekerja lembur sendirian hingga larut malam demi menyelesaikan keduanya sambil berharap tidak ada kesalahan hitung yang terlewat.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Memetakan rincian pekerjaan berdasarkan urgensi dan ketergantungan jadwal, menyusun alokasi waktu disiplin dengan tahap pemeriksaan mutu, serta berkomunikasi proaktif dengan atasan mengenai pembagian dukungan teknis data agar kedua keluaran tuntas tepat waktu dan akurat.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Profesionalisme = tepat waktu + mutu terjaga + manajemen prioritas & komunikasi risiko yang matang (bukan nekat kerja asal-asalan atau lempar tugas). | Langkah 2: Pilih Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menunjukkan kematangan manajemen waktu, disiplin penjaminan mutu, dan komunikasi profesional terhadap kapasitas beban kerja agar kedua target strategis tercapai tanpa cacat.\n\nKonsep Kunci: Aparatur profesional mengelola tekanan tenggat ganda lewat pemetaan prioritas, kontrol kualitas (quality check), dan koordinasi sumber daya yang transparan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Menyusun jadwal prioritas, memasang tahap cek mutu, dan mengoordinasikan dukungan teknis secara proaktif.\n- Skor 4 (Opsi D): Berdedikasi tinggi menyelesaikan tugas, tetapi kurang mengelola risiko kelelahan yang rawan memicu kesalahan analisis.\n- Skor 3 (Opsi C): Terlalu cepat melempar tanggung jawab sebelum berupaya mengelola prioritas.\n- Skor 2 (Opsi B): Tidak akuntabel karena membiarkan tenggat terlewati tanpa pemberitahuan.\n- Skor 1 (Opsi A): Mengorbankan integritas mutu laporan dengan menyalin data lama.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-32',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Akuntabilitas Koreksi Kesalahan Laporan Terkirim)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Tanggung Jawab Penuh & Ralat Proaktif atas Kekeliruan Kerja',
    mnemonic: 'SALAH KIRIM LAPORAN = Akui Jujur Segera + Siapkan Ralat Akurat + Pasang Kontrol Agar Tak Terulang',
    type: 'tkp_weighted',
    prompt:
      'Dua jam setelah mengirimkan laporan rekapitulasi proyeksi belanja ke biro perencanaan, Anda baru menyadari adanya kekeliruan rumus penjumlahan pada satu tabel lampiran yang menyebabkan selisih angka cukup signifikan. Sejauh ini pihak biro belum menyadari kesalahan tersebut. Tindakan profesional terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Segera mengakui kekeliruan secara terbuka kepada atasan dan biro perencanaan, mengirimkan berkas ralat yang sudah diverifikasi ulang disertai catatan bagian yang diperbaiki, serta menambahkan daftar periksa verifikasi rumus pada prosedur kerja pribadi.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Diam saja sambil berharap pihak biro perencanaan tidak memeriksa rincian tabel lampiran tersebut.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Menyalahkan rekan yang mengirimkan data mentah sebelumnya apabila nanti biro perencanaan menemukan selisih angka.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Memperbaiki angka di berkas komputer Anda sendiri lalu menunggu hingga ada permintaan klarifikasi resmi baru mengirim versi perbaikan.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Langsung mengirimkan ulang berkas revisi melalui surel dengan judul "Versi Terbaru" tanpa menjelaskan adanya kesalahan hitung pada berkas sebelumnya.',
        weight: 4,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Akuntabilitas profesional diuji saat kesalahan belum ketahuan orang lain! | Langkah 2: Skor 5 = proaktif melapor + kirim ralat jelas + perbaiki kontrol agar tak terulang, yakni Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menunjukkan keberanian bertanggung jawab, transparansi dalam koreksi angka penting, serta pembelajaran sistematis mencegah kesalahan serupa.\n\nKonsep Kunci: Integritas dan akuntabilitas profesional menuntut keterbukaan segera atas kesalahan kerja sebelum berdampak pada keputusan anggaran atau kebijakan yang keliru.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Mengakui jujur seketika, mengirim ralat terverifikasi beserta ringkasan perubahan, dan memasang kontrol pencegahan.\n- Skor 4 (Opsi E): Sudah segera memperbaiki berkas, namun kurang transparan menandai letak kesalahan sehingga berisiko terlewat oleh pembaca.\n- Skor 3 (Opsi D): Bersikap reaktif dan membiarkan risiko keputusan berbasis angka keliru.\n- Skor 2 (Opsi C): Melempar kesalahan kepada orang lain dan menghindari tanggung jawab pribadi.\n- Skor 1 (Opsi B): Menyembunyikan kesalahan yang berpotensi merugikan keuangan maupun perencanaan instansi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-33',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Batas Profesional Terhadap Tawaran Proyek Mitra Binaan)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Menjaga Independensi & Bebas Benturan Kepentingan',
    mnemonic: 'TAWARAN MITRA BINAAN = Tolak Tegas & Santun + Jaga Independensi Pembinaan + Lapor Jika Perlu',
    type: 'tkp_weighted',
    prompt:
      'Anda adalah fasilitator dan penilai kelayakan program sertifikasi mutu bagi perusahaan mitra binaan daerah. Salah satu pemilik perusahaan binaan yang sedang Anda evaluasi menawari Anda pekerjaan konsultasi berbayar di akhir pekan untuk menyusun dokumen standar mutu perusahaannya sendiri dengan honor menarik. Sikap profesional terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menerima tawaran tersebut karena dilakukan pada hari libur di luar jam kantor sehingga tidak mengganggu absensi kerja.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menerima pekerjaan konsultasi tersebut secara diam-diam menggunakan nama rekan luar instansi sebagai penandatangan kontrak.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menolak tawaran tersebut secara tegas namun santun karena menimbulkan benturan kepentingan langsung dengan tugas penilaian Anda, serta tetap memberikan bimbingan umum sesuai batasan program resmi yang setara bagi seluruh mitra binaan.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menolak tawaran tersebut secara singkat tanpa menjelaskan batasan etika profesi dan menjauh dari komunikasi pembinaan resmi dengan perusahaan bersangkutan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menunda jawaban sampai proses penilaian sertifikasi perusahaan tersebut selesai agar baru mempertimbangkan honor konsultasi setelahnya.',
        weight: 3,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Menjadi konsultan berbayar bagi objek yang sedang kita nilai sendiri = benturan kepentingan (self-review threat) yang merusak objektivitas! | Langkah 2: Tolak tegas dan santun sambil tetap melayani pembinaan resmi secara setara pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menjaga batas profesional dan independensi penilaian secara utuh tanpa bersikap dingin dalam menjalankan kewajiban pembinaan resmi yang setara.\n\nKonsep Kunci: Profesionalisme aparatur menuntut bebas dari benturan kepentingan (conflict of interest), khususnya ancaman telaah sendiri (self-review) saat penilai juga menerima imbalan sebagai penyusun dokumen objek penilaian.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menolak tegas dan santun demi menjaga independensi, serta tetap memberi bimbingan resmi yang setara bagi semua mitra.\n- Skor 4 (Opsi D): Sudah tegas menolak benturan kepentingan, tetapi kurang menjaga komunikasi pembinaan resmi secara profesional.\n- Skor 3 (Opsi E): Menunda tawaran tetap menciptakan potensi pengaruh subjektif terhadap hasil penilaian saat ini.\n- Skor 2 (Opsi B): Menyamarkan konflik kepentingan lewat nama pihak lain merupakan pelanggaran etika berat.\n- Skor 1 (Opsi A): Secara langsung merusak objektivitas dan integritas jabatan penilai.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-34',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Konsistensi SOP Pengawasan dalam Keterbatasan Anggaran)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Pengawasan Berbasis Risiko & Efisiensi Tanpa Korbankan Standar',
    mnemonic: 'ANGGARAN TERBATAS = Pertahankan Inti SOP + Prioritas Berbasis Risiko + Manfaatkan Verifikasi Jarak Jauh',
    type: 'tkp_weighted',
    prompt:
      'Akibat kebijakan efisiensi anggaran perjalanan dinas tahun ini, dana kunjungan lapangan tim pengawasan mutu proyek di unit Anda berkurang 40 persen dibandingkan tahun sebelumnya. Beberapa anggota tim mengusulkan mengurangi jumlah indikator pemeriksaan dan langsung menyetujui laporan kontraktor di daerah jauh tanpa verifikasi. Langkah profesional terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyetujui usulan penghapusan sebagian besar indikator pengawasan supaya pekerjaan tetap terasa ringan sesuai sisa anggaran.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Mempertahankan standar inti SOP pengawasan dengan menerapkan strategi berbasis risiko: memprioritaskan kunjungan fisik pada proyek berisiko tinggi, memanfaatkan verifikasi bukti geospasial dan rapat video terverifikasi untuk lokasi risiko rendah, serta berkoordinasi dengan pengawas setempat.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Menghentikan seluruh kegiatan pengawasan proyek di kecamatan jauh hingga tersedia tambahan anggaran perubahan di akhir tahun.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Tetap mengunjungi seluruh lokasi proyek secara bergantian dengan memotong durasi pemeriksaan di lapangan menjadi sangat singkat.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Melakukan pemeriksaan fisik hanya pada proyek bernilai terbesar dan meminta laporan tertulis bermeterai dari kontraktor untuk proyek lainnya tanpa verifikasi silang.',
        weight: 4,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Efisiensi anggaran TIDAK boleh mengorbankan substansi pengawasan (coret Opsi A dan C). | Langkah 2: Solusi cerdas = risk-based supervision + teknologi verifikasi jarak jauh + kolaborasi pengawas lokal pada Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena menjaga keteguhan pada standar pengawasan sembari berinovasi secara cerdas melalui pendekatan berbasis risiko dan pemanfaatan teknologi verifikasi.\n\nKonsep Kunci: Profesionalisme dalam keterbatasan sumber daya mengutamakan efektivitas dan efisiensi melalui alokasi berbasis risiko (risk-based approach), bukan pemangkasan standar kepatuhan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menjaga standar inti SOP lewat prioritas risiko tinggi, verifikasi digital/geospasial terukur, dan sinergi pengawas lokal.\n- Skor 4 (Opsi E): Sudah mulai memprioritaskan nilai proyek besar, namun kurang melakukan verifikasi silang pada proyek lainnya.\n- Skor 3 (Opsi D): Memaksakan kunjungan singkat berisiko membuat pemeriksaan dangkal dan tidak akurat.\n- Skor 2 (Opsi C): Menghentikan pengawasan membuka celah penyimpangan di lapangan.\n- Skor 1 (Opsi A): Melemahkan standar SOP dan mengabaikan fungsi kendali mutu anggaran negara.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-35',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Adaptasi Profesional Menerima Mutasi Mendadak)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Loyalitas Organisasi, Adaptabilitas & Serah Terima Tertib',
    mnemonic: 'MUTASI MENDADAK = Terima Lapang Dada + Serah Terima Rapi + Akselerasi Belajar Bidang Baru',
    type: 'tkp_weighted',
    prompt:
      'Menjelang akhir semester, Anda menerima surat keputusan mutasi mendadak dari bagian kehumasan yang telah Anda tekuni empat tahun ke bidang perencanaan program dan anggaran yang benar-benar baru bagi Anda. Pengumuman tersebut cukup mengejutkan karena Anda baru saja merancang agenda promosi tahunan unit lama. Sikap paling profesional yang Anda tunjukkan adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak melaksanakan surat keputusan mutasi dan melobi sejumlah pejabat agar Anda tetap dipertahankan di bidang kehumasan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menerima mutasi dengan berat hati lalu bekerja sekadar menggugurkan kewajiban di bidang baru sambil terus membandingkannya dengan unit lama.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Segera pindah ke meja bidang baru pada hari itu juga tanpa menyusun dokumen serah terima agenda promosi yang sedang berjalan di unit lama.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menerima keputusan mutasi dengan sikap positif sebagai bagian pengembangan kompetensi, menuntaskan berita acara serah terima pekerjaan unit lama secara rapi, serta segera mempelajari regulasi dan berdiskusi dengan rekan senior di bidang perencanaan agar cepat berkontribusi optimal.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menyelesaikan serah terima tugas unit lama dengan tertib, lalu di unit baru menunggu jadwal pelatihan resmi sebelum mulai mempelajari alur kerja perencanaan.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Profesionalisme saat mutasi mendadak punya 3 pilar: sikap positif terhadap keputusan organisasi + serah terima unit lama rapi + proaktif belajar di unit baru. | Langkah 2: Semua pilar ada pada Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena memadukan kepatuhan pada penugasan organisasi, tanggung jawab penuh menuntaskan serah terima unit lama, dan inisiatif belajar cepat di bidang baru.\n\nKonsep Kunci: Mutasi merupakan instrumen penyegaran dan pengembangan talenta ASN; profesionalisme diukur dari ketertiban transisi dan kecepatan beradaptasi (adaptability).\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Lapang dada menerima penugasan, menuntaskan serah terima dengan rapi, dan proaktif mempelajari bidang baru.\n- Skor 4 (Opsi E): Sudah tertib pada serah terima, tetapi kurang inisiatif belajar mandiri sambil menunggu pelatihan formal.\n- Skor 3 (Opsi C): Patuh berpindah, namun meninggalkan pekerjaan lama tanpa dokumentasi serah terima yang baik.\n- Skor 2 (Opsi B): Menunjukkan demotivasi yang menurunkan kinerja tim baru.\n- Skor 1 (Opsi A): Membangkang terhadap keputusan kedinasan yang sah.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-36',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Refleksi dan Perbaikan Kinerja Pascaskor Evaluasi Rendah)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Growth Mindset & Tindak Lanjut Umpan Balik Kinerja',
    mnemonic: 'NILAI EVALUASI RENDAH = Terima Objektif Tanpa Defensif -> Peta Kesenjangan -> Rencana Aksi Terukur',
    type: 'tkp_weighted',
    prompt:
      'Pada penilaian kinerja semester ini, Anda memperoleh nilai di bawah ekspektasi dengan catatan utama bahwa ketepatan analisis data dan ketelitian penyusunan naskah dinas Anda masih perlu ditingkatkan. Padahal Anda merasa selama ini sudah bekerja cukup keras setiap hari. Respons profesional terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Memprotes hasil penilaian di depan rekan-rekan kerja dan menganggap penilai bersikap subjektif terhadap Anda.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Merasa patah semangat dan mengurangi keterlibatan dalam proyek tim pada semester berikutnya agar tidak kembali mendapat kritik.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menerima nilai tersebut secara diam-diam tanpa menanyakan detail kekurangannya dan tetap bekerja menggunakan cara lama.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menerima hasil evaluasi dengan tenang lalu berjanji dalam hati akan bekerja lebih berhati-hati tanpa menyusun target peningkatan keterampilan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menerima umpan balik dengan sikap terbuka dan objektif, berdiskusi dengan atasan untuk memetakan contoh spesifik yang perlu diperbaiki, lalu menyusun rencana pengembangan diri terukur seperti pelatihan analisis data dan kebiasaan swaperiksa naskah sebelum dikirim.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Umpan balik kinerja rendah adalah cermin perbaikan, bukan alasan defensif (Opsi A) atau mundur (Opsi B). | Langkah 2: Skor 5 = terbuka + minta rincian spesifik + rencana aksi pengembangan diri terukur pada Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menunjukkan pola pikir bertumbuh (growth mindset) yang menerjemahkan umpan balik evaluatif menjadi langkah peningkatan kompetensi nyata dan terukur.\n\nKonsep Kunci: Nilai Kompeten dalam core values ASN BerAKHLAK menuntut aparatur terus belajar, menerima kritik secara dewasa, dan memperbaiki kualitas hasil kerja secara berkelanjutan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Terbuka menerima umpan balik, menggali rincian perbaikan bersama atasan, dan menjalankan rencana peningkatan kompetensi terukur.\n- Skor 4 (Opsi D): Sikap penerimaan sudah baik, tetapi niat perbaikan belum diterjemahkan ke langkah konkret.\n- Skor 3 (Opsi C): Pasif menerima tanpa kemauan menggali akar kelemahan untuk berubah.\n- Skor 2 (Opsi B): Menarik diri dari tanggung jawab tim akibat tidak tahan kritik.\n- Skor 1 (Opsi A): Defensif, tidak dewasa secara emosional, dan merusak suasana kerja.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-37',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Kerahasiaan Informasi Tender Internal dari Pihak Keluarga)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Sumpah Jabatan, Kerahasiaan Pengadaan & Deklarasi Konflik',
    mnemonic: 'RAHASIA TENDER = Tutup Rapat HPS/Dokumen Internal + Deklarasi Konflik Jika Keluarga Ikut + Profesional',
    type: 'tkp_weighted',
    prompt:
      'Anda merupakan anggota kelompok kerja pemilihan pengadaan gedung kantor. Saat acara pertemuan keluarga besar, kakak kandung Anda menanyakan kisaran rincian Harga Perkiraan Sendiri (HPS) dan bobot penilaian teknis karena perusahaan tempatnya bekerja berencana ikut menawar paket tender tersebut pekan depan. Sikap paling profesional yang wajib Anda ambil adalah:',
    options: [
      {
        label: 'A',
        text: 'Menolak dengan santun namun tegas memberikan informasi rahasia tender apa pun, mengarahkan agar perusahaan memperoleh informasi hanya lewat portal pengadaan resmi yang terbuka bagi seluruh peserta, serta melaporkan potensi benturan kepentingan keluarga kepada pimpinan unit pengadaan untuk pengunduran diri dari paket tersebut bila dipersyaratkan.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Memberikan gambaran kisaran angka secara garis besar saja tanpa menunjukkan berkas cetak supaya tidak merusak hubungan kekeluargaan.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Membocorkan rincian kriteria teknis dan angka HPS karena menganggap perusahaan kakak Anda cukup kompeten mengerjakan proyek tersebut.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Menolak membocorkan rincian tender kepada kakak Anda, tetapi tetap bertahan sebagai penilai paket tersebut tanpa memberitahukan adanya hubungan keluarga kepada ketua kelompok kerja.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mengalihkan pembicaraan keluarga tanpa menegaskan larangan serta membiarkan dokumen catatan rapat tender tersimpan di gawai yang mudah diakses di rumah.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Dua kewajiban profesional sekaligus: (1) jaga kerahasiaan mutlak dokumen tender, DAN (2) deklarasikan konflik kepentingan keluarga ke pimpinan/ketua pokja! | Langkah 2: Pilihan A mencakup keduanya secara paripurna.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menjaga kerahasiaan informasi pengadaan negara secara mutlak sekaligus menerapkan transparansi deklarasi konflik kepentingan kekeluargaan sesuai etika pengadaan barang/jasa.\n\nKonsep Kunci: Prinsip persaingan sehat dalam pengadaan barang/jasa pemerintah melarang kebocoran informasi internal serta mewajibkan pejabat/pokja mendeklarasikan hubungan afiliasi keluarga dengan calon penyedia.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Menolak tegas pembocoran informasi, mengarahkan ke portal publik setara, dan melaporkan potensi benturan kepentingan keluarga secara prosedural.\n- Skor 4 (Opsi D): Sudah menjaga rahasia dengan baik, namun melalaikan kewajiban deklarasi konflik kepentingan afiliasi keluarga.\n- Skor 3 (Opsi E): Kurang tegas menetapkan batas profesional dan lalai terhadap keamanan perangkat penyimpanan dokumen.\n- Skor 2 (Opsi B): Memberikan petunjuk garis besar tetap mencederai keadilan persaingan antarpeserta tender.\n- Skor 1 (Opsi C): Pelanggaran berat sumpah jabatan dan tindak pidana persekongkolan pengadaan.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-38',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Profesionalisme (Penolakan Penandatanganan Berita Acara Pekerjaan Fiktif)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Profesionalisme: Keteguhan Hukum Menolak Perintah Fiktif Akhir Tahun',
    mnemonic: 'TOLAK BAST FIKTIF = Cek Fisik Riil -> Tolak Tegas & Santun -> Catat Fakta + Solusi Adendum/Lapor',
    type: 'tkp_weighted',
    prompt:
      'Dua hari menjelang tutup buku tahun anggaran, seorang pejabat meminta Anda selaku anggota tim pemeriksa hasil pekerjaan menandatangani Berita Acara Serah Terima (BAST) 100 persen selesai untuk pengadaan perangkat laboratorium, padahal separuh peralatan baru akan tiba di gudang bulan depan. Dalihnya agar serapan anggaran unit tidak turun dan rekanan berjanji mengirim sisanya tepat waktu. Sikap profesional paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Menandatangani BAST 100 persen sesuai permintaan pejabat demi menjaga angka serapan anggaran instansi akhir tahun.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menandatangani BAST dengan syarat penyedia menyerahkan surat pernyataan bermeterai pribadi bahwa sisa barang pasti dikirim bulan depan.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menolak tegas namun santun menandatangani BAST 100 persen yang tidak sesuai kondisi fisik riil, mendokumentasikan jumlah barang yang benar-benar telah diterima, serta menyampaikan opsi penyelesaian sah sesuai aturan pengadaan seperti pembayaran sesuai progres riil atau pemberian kesempatan penyelesaian dengan jaminan resmi.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menolak menandatangani BAST lalu langsung mengambil cuti mendadak pada hari terakhir tahun anggaran agar tidak kembali didesak pejabat tersebut.',
        weight: 3,
      },
      {
        label: 'E',
        text: 'Menolak menandatangani BAST fiktif secara tegas tanpa memberikan catatan dokumentasi barang yang sudah diterima maupun rekomendasi mekanisme penyelesaian kontrak yang sah.',
        weight: 4,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Menandatangani BAST 100% padahal barang belum datang = dokumen fiktif / potensi kerugian negara (tindak pidana korupsi!). | Langkah 2: Skor 5 = tolak tegas & santun + catat fakta riil + ajukan mekanisme kontrak yang sah pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menunjukkan keberanian moral menolak pemalsuan dokumen keuangan negara sambil tetap memberikan solusi prosedural yang sah menurut regulasi pengadaan barang/jasa.\n\nKonsep Kunci: Pembayaran belanja negara menganut prinsip prestatie (dibayar sesuai barang/jasa yang benar-benar telah diterima dan diperiksa); BAST fiktif merupakan pelanggaran hukum serius meski disertai janji tertulis rekanan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Menolak tegas BAST fiktif, mendokumentasikan penerimaan riil, dan mengarahkan pada skema penyelesaian kontrak sah (progres riil/pemberian kesempatan berjaminan).\n- Skor 4 (Opsi E): Sudah berintegritas menolak tanda tangan fiktif, tetapi kurang melengkapi solusi administratif yang konstruktif.\n- Skor 3 (Opsi D): Menghindari pelanggaran namun kabur dari tanggung jawab penyelesaian administrasi.\n- Skor 2 (Opsi B): Surat janji pribadi penyedia tidak menghapus sifat fiktif BAST dan tetap melanggar hukum keuangan negara.\n- Skor 1 (Opsi A): Terlibat langsung dalam pengesahan dokumen fiktif demi pencitraan serapan anggaran.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== ANTI-RADIKALISME (7 SOAL: 39..45) ========================
  {
    id: 's5-tkp-39',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Penanganan Selebaran Ujaran Kebencian Simbol Negara)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Pengamanan Barang Bukti & Penertiban Ruang Publik Kantor',
    mnemonic: 'SELEBARAN KEBENCIAN = Amankan Tanpa Sebar Ulang + Dokumentasi Bukti + Lapor Pengamanan/Pimpinan',
    type: 'tkp_weighted',
    prompt:
      'Setibanya di kantor pada pagi hari, Anda mendapati beberapa lembar selebaran anonim tertempel di papan pengumuman ruang tunggu publik yang berisi penghinaan terhadap lambang negara serta ajakan memboikot seluruh aturan pemerintahan sah. Belum banyak pengunjung yang membacanya. Langkah paling tepat yang segera Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Memotret selebaran tersebut lalu mengunggahnya ke media sosial pribadi dengan komentar marah agar masyarakat mengetahui adanya provokasi di kantor Anda.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Segera mendokumentasikan posisi selebaran sebagai barang bukti, mencabut dan mengamankannya agar tidak terus dibaca pengunjung, lalu melaporkan temuan tersebut kepada petugas keamanan gedung dan pimpinan unit untuk penelusuran CCTV serta tindak lanjut berwenang.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Membiarkan selebaran tersebut tetap tertempel di papan pengumuman sampai pimpinan datang siang hari agar beliau dapat melihatnya sendiri.',
        weight: 2,
      },
      {
        label: 'D',
        text: 'Langsung mencabut dan merobek selebaran tersebut lalu membuangnya ke tempat sampah tanpa melaporkan kepada bagian keamanan atau pimpinan.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Membagikan foto selebaran ke seluruh grup percakapan pegawai untuk menanyakan siapa yang menempelkannya sebelum mencabutnya.',
        weight: 3,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Selebaran kebencian di ruang publik harus segera dihentikan penyebarannya TANPA menghilangkan barang bukti dan TANPA memviralkannya ulang! | Langkah 2: Dokumentasi bukti + cabut & amankan + lapor keamanan/pimpinan = Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena menggabungkan respons cepat mencegah paparan provokasi kepada warga, pelestarian barang bukti untuk penelusuran, serta pelaporan berjenjang ke pihak berwenang.\n\nKonsep Kunci: Penanganan propaganda anti-NKRI di lingkungan kerja mengutamakan pemutusan rantai penyebaran (containment) disertai akuntabilitas pelaporan keamanan internal.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Mendokumentasikan bukti, segera mencabut agar tidak menyebar, dan melapor ke keamanan serta pimpinan untuk penelusuran.\n- Skor 4 (Opsi D): Cepat menghentikan paparan visual kepada publik, tetapi menghilangkan barang bukti dan tidak melaporkan potensi ancaman keamanan gedung.\n- Skor 3 (Opsi E): Niat menyelidiki sendiri justru ikut menyebarkan materi provokatif dan menunda pencabutan.\n- Skor 2 (Opsi C): Membiarkan ujaran kebencian terhadap simbol negara terpampang di ruang pelayanan publik.\n- Skor 1 (Opsi A): Mengunggah ke media sosial justru memperluas jangkauan propaganda pelaku.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-40',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Respons Terhadap Narasi Anti-Pancasila di Grup Kerja)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Kontra-Narasi Sejuk & Pembinaan Berjenjang Sesuai Kode Etik',
    mnemonic: 'NARASI ANTI-PANCASILA = Jangan Terpancing Emosi -> Tegaskan Konsensus & Etika Grup -> Pendekatan Persuasif + Lapor Berjenjang',
    type: 'tkp_weighted',
    prompt:
      'Dalam beberapa pekan terakhir, seorang rekan kerja di unit Anda berulang kali meneruskan artikel dan potongan video ceramah di grup WhatsApp internal kantor yang menyatakan Pancasila bertentangan dengan keyakinan dan mengajak ASN menolak sistem hukum NKRI. Rekan-rekan lain merasa resah tetapi ragu menegur karena khawatir memicu perdebatan keras. Sikap paling tepat Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mendiamkan unggahan tersebut dan mematikan notifikasi grup karena menganggap kebebasan berpendapat mencakup segala jenis paham.',
        weight: 2,
      },
      {
        label: 'B',
        text: 'Menyerang rekan tersebut dengan kata-kata kasar di grup dan melabelinya pengkhianat di hadapan seluruh pegawai.',
        weight: 1,
      },
      {
        label: 'C',
        text: 'Langsung mengeluarkan rekan tersebut dari grup tanpa penjelasan maupun komunikasi tindak lanjut ke pimpinan pembinaan pegawai.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengingatkan secara tenang dan tegas mengenai aturan grup kerja serta sumpah setia ASN pada Pancasila dan UUD 1945, mengajak rekan tersebut berdialog persuasif secara pribadi, serta bila perilaku terus berulang melaporkan bukti tangkapan layar secara berjenjang kepada atasan dan tim pembinaan kepegawaian.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Mengingatkan etika grup secara umum tanpa menyinggung substansi kesetiaan pada Pancasila dan berharap rekan tersebut sadar sendiri.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: ASN terikat sumpah setia pada Pancasila, UUD 1945, dan NKRI -> penyebaran paham anti-Pancasila tidak boleh dibiarkan (coret Opsi A) dan jangan dibalas makian (coret Opsi B). | Langkah 2: Skor 5 = tegaskan komitmen kebangsaan secara sejuk + dialog pribadi + eskalasi berjenjang bila berulang pada Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menunjukkan sikap tegas membela ideologi Pancasila, bijaksana menjaga kondusivitas ruang kerja lewat pendekatan persuasif, sekaligus disiplin pada mekanisme pembinaan ASN bila indikasi paparan berlanjut.\n\nKonsep Kunci: Berdasarkan UU No. 20 Tahun 2023 dan PP No. 94 Tahun 2021 tentang Disiplin PNS, kesetiaan dan ketaatan penuh kepada Pancasila, UUD 1945, dan NKRI merupakan kewajiban mutlak ASN.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Menegaskan etika dan komitmen Pancasila secara tenang, membuka dialog persuasif pribadi, serta menyiapkan pelaporan berjenjang berbasis bukti bila berulang.\n- Skor 4 (Opsi E): Berupaya meredam keresahan grup, namun belum menyentuh inti pelanggaran ideologis dan mekanisme pembinaan.\n- Skor 3 (Opsi C): Menghentikan pesan sesaat tetapi tidak mengatasi paparan paham ekstrem pada pegawai tersebut.\n- Skor 2 (Opsi A): Pembiaran terhadap propaganda anti-Pancasila di lingkungan birokrasi.\n- Skor 1 (Opsi B): Konfrontasi emosional dan pelabelan kasar justru memperkuat sikap defensif dan polarisasi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-41',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Penolakan Penggunaan Fasilitas Kantor oleh Kelompok Ekstrem)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Sterilisasi Aset Negara dari Aktivitas Organisasi Ekstrem',
    mnemonic: 'FASILITAS NEGARA = Verifikasi Legalitas -> Tolak Tegas Kelompok Ekstrem -> Lapor Pimpinan & Keamanan',
    type: 'tkp_weighted',
    prompt:
      'Anda bertugas mengelola peminjaman aula pertemuan kantor pemerintahan yang kadang dimanfaatkan untuk kegiatan sosial masyarakat di akhir pekan. Seorang kenalan lama mengajukan permohonan meminjam aula untuk acara tertutup sebuah komunitas yang setelah Anda verifikasi terafiliasi dengan kelompok ekstrem yang tercatat mempromosikan intoleransi serta penolakan terhadap NKRI. Keputusan terbaik Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Menyetujui peminjaman aula demi menjaga hubungan baik dengan kenalan lama asalkan tidak memasang spanduk di luar gedung.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Menyetujui peminjaman dengan syarat panitia menandatangani surat tidak akan membahas topik politik di dalam aula.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Membiarkan permohonan tersebut tanpa jawaban tertulis sambil berharap kenalan Anda mencari lokasi lain sendiri.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Menolak permohonan tersebut secara lisan kepada kenalan Anda tanpa mencatat atau melaporkan indikasi permintaan tersebut kepada pimpinan pengelola aset.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menolak permohonan secara tegas, profesional, dan tertulis berdasarkan ketentuan pemanfaatan aset negara yang melarang kegiatan bertentangan dengan Pancasila dan peraturan hukum, serta melaporkan temuan verifikasi tersebut kepada pimpinan dan satuan pengamanan.',
        weight: 5,
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Aset/fasilitas negara DILARANG digunakan oleh kelompok ekstrem/intoleran meski pemohon adalah kenalan lama! | Langkah 2: Tolak tegas berbasis aturan tertulis + laporkan ke pimpinan & keamanan pada Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E meraih skor 5 karena menjaga sterilitas fasilitas negara dari kegiatan ekstremisme secara profesional, objektif berdasarkan regulasi, dan akuntabel melalui pelaporan resmi.\n\nKonsep Kunci: Pencegahan radikalisme di instansi pemerintah mencakup pengawasan ketat pemanfaatan ruang rapat, aula, dan rumah ibadah kantor agar tidak menjadi sarana konsolidasi kelompok intoleran.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi E): Menolak tegas secara tertulis berlandaskan aturan pemanfaatan aset negara dan melapor ke pimpinan serta keamanan.\n- Skor 4 (Opsi D): Sudah mengambil keputusan menolak yang benar, namun kurang tertib dokumentasi dan pelaporan kewaspadaan dini.\n- Skor 3 (Opsi C): Ragu-ragu mengambil sikap tegas atas prinsip kebangsaan.\n- Skor 2 (Opsi B): Surat janji panitia tidak menghapus risiko penyalahgunaan fasilitas negara oleh kelompok terafiliasi ekstrem.\n- Skor 1 (Opsi A): Mengutamakan relasi pribadi di atas keamanan negara dan komitmen ideologi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-42',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Edukasi Pencegahan Rekrutmen Radikalisme Daring)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Deteksi Dini & Pendampingan Humanis Anti-Rekrutmen Digital',
    mnemonic: 'REKRUTMEN DARING = Dekati Empatik -> Bangun Daya Kritis & Literasi Digital -> Libatkan Keluarga/Ahli',
    type: 'tkp_weighted',
    prompt:
      'Keponakan Anda yang masih mahasiswa bercerita bahwa ia baru bergabung dalam sebuah kanal pesan daring tertutup yang menjanjikan kajian eksklusif dan mulai meyakinkannya untuk menjauhi teman berbeda keyakinan serta memutus hubungan dengan keluarga yang dianggap tidak sepaham. Langkah pencegahan paling tepat yang Anda lakukan adalah:',
    options: [
      {
        label: 'A',
        text: 'Mendekatinya secara hangat dan empatik tanpa menghakimi, berdialog kritis membedah ciri manipulatif pola rekrutmen ekstremisme daring yang memutus ikatan keluarga, mengenalkannya pada ruang belajar moderat yang kredibel, serta berkoordinasi dengan orang tuanya dan pihak konseling atau aparat bila terindikasi jaringan berbahaya.',
        weight: 5,
      },
      {
        label: 'B',
        text: 'Memarahinya keras-keras dan langsung merampas ponselnya secara paksa tanpa memberi ruang penjelasan agar ia kapok.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Membiarkan saja karena menganggap keponakan sudah dewasa dan bebas memilih pergaulan daring apa pun yang disukainya.',
        weight: 1,
      },
      {
        label: 'D',
        text: 'Mengingatkannya singkat agar keluar dari kanal tersebut tanpa menggali alasannya bergabung atau memberi tahu orang tuanya.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mengirimkan puluhan artikel panjang tentang bahaya terorisme ke ponselnya tanpa pernah mengajaknya berbicara langsung.',
        weight: 3,
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Pola rekrutmen ekstremisme daring selalu mengisolasi korban dari keluarga & teman berbeda! | Langkah 2: Jangan memarahi keras yang malah mendorongnya makin terisolasi (coret Opsi B); pilih pendekatan empatik + dialog kritis + rujukan moderat + sinergi keluarga pada Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A meraih skor 5 karena menerapkan strategi kontra-radikalisasi preventif berbasis empati, penguatan literasi kritis terhadap manipulasi isolasi sosial, serta kolaborasi keluarga dan kanal rujukan resmi.\n\nKonsep Kunci: Perekrut jaringan radikal daring memanfaatkan kebutuhan pencarian jati diri anak muda dan mengisolasi mereka dari dukungan keluarga; pendekatan humanis dan kritis jauh lebih efektif memutus proses indoktrinasi dini.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi A): Empatik non-menghakimi, membangun nalar kritis atas pola isolasi, mengarahkan ke sumber moderat kredibel, dan melibatkan keluarga/ahli.\n- Skor 4 (Opsi D): Sudah peduli mengingatkan, tetapi terlalu singkat dan belum membangun jaring pengaman keluarga.\n- Skor 3 (Opsi E): Edukasi satu arah tanpa kedekatan emosional cenderung diabaikan oleh anak muda yang sedang terpapar.\n- Skor 2 (Opsi B): Pendekatan keras dan memaksa justru membuat keponakan merasa terasing dan makin dekat dengan perekrut daring.\n- Skor 1 (Opsi C): Acuh tak acuh terhadap sinyal bahaya radikalisasi dini di lingkup keluarga.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-43',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Ketegasan Sikap Terhadap Ajakan Menolak Hormat Bendera)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Keteguhan Identitas Kebangsaan & Penghormatan Simbol Negara',
    mnemonic: 'HORMAT BENDERA = Wujud Penghormatan Jasa Pahlawan & Simbol NKRI -> Tolak Ajakan + Luruskan Santun',
    type: 'tkp_weighted',
    prompt:
      'Menjelang upacara bendera bulanan instansi, seorang rekan kerja mengajak Anda berpura-pura terlambat atau berdiri diam tanpa memberi hormat saat pengibaran Sang Merah Putih karena ia meyakini penghormatan bendera merupakan bentuk pemujaan simbol yang tidak sejalan dengan pemahamannya. Sikap paling tepat Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Mengikuti ajakannya datang terlambat agar tidak menyinggung keyakinan pribadi rekan kerja tersebut.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Tetap ikut upacara namun ikut berdiri diam tanpa hormat bendera supaya terlihat netral di antara aturan kantor dan rekan tersebut.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Menolak ajakannya secara tegas namun santun, menjelaskan bahwa menghormati Sang Merah Putih adalah bentuk penghargaan atas perjuangan pahlawan dan identitas kebangsaan yang diatur undang-undang bukan penyembahan, serta tetap mengikuti upacara secara khidmat dan melaporkan bila ia terus menyebarkan ajakan serupa kepada pegawai lain.',
        weight: 5,
      },
      {
        label: 'D',
        text: 'Menolak ajakannya dan langsung menghadiri upacara secara khidmat tanpa memberi penjelasan persuasif mengenai makna penghormatan simbol negara.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Mendebat pemahamannya secara emosional di lapangan upacara menjelang barisan dimulai sehingga menarik perhatian banyak pegawai.',
        weight: 3,
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Hormat bendera adalah kewajiban penghormatan simbol negara (UU No. 24 Tahun 2009), bukan penyembahan. | Langkah 2: Skor 5 = tolak tegas & santun + luruskan pemahaman + tetap khidmat ikut upacara + waspada penyebaran pada Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C meraih skor 5 karena menegaskan kesetiaan ASN pada simbol kedaulatan NKRI, meluruskan miskonsepsi secara argumentatif dan santun, serta menjaga kewaspadaan bila terjadi upaya memengaruhi pegawai lain.\n\nKonsep Kunci: Berdasarkan UU No. 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara serta Lagu Kebangsaan, sikap hormat kepada Sang Merah Putih adalah bentuk penghormatan terhadap kedaulatan bangsa dan pengorbanan para pahlawan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi C): Tegas menolak ajakan, meluruskan makna hormat bendera secara santun, tetap khidmat berupacara, dan peka terhadap penyebaran ajakan.\n- Skor 4 (Opsi D): Sudah teguh menjalankan kewajiban pribadi, namun belum meluruskan kekeliruan pemahaman rekan secara persuasif.\n- Skor 3 (Opsi E): Niat membela simbol negara tepat, tetapi cara berdebat emosional di lapangan mengganggu kekhidmatan upacara.\n- Skor 2 (Opsi B): Berkompromi terhadap pelanggaran kewajiban upacara kedinasan.\n- Skor 1 (Opsi A): Mengikuti ajakan yang bertentangan dengan komitmen kebangsaan ASN.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-44',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Pelaporan Penggalangan Dana Ilegal Berkedok Kemanusiaan)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Kewaspadaan Pendanaan Terorisme & Verifikasi Lembaga Filantropi',
    mnemonic: 'CEK DONASI = Verifikasi Izin Resmi Kemensos/BAZNAS -> Tolak Jalur Gelap -> Lapor Otoritas Resmi',
    type: 'tkp_weighted',
    prompt:
      'Anda melihat kotak sumbangan dan tautan rekening pribadi yang diedarkan diam-diam di lingkungan kerja dengan label bantuan kemanusiaan konflik luar negeri, tetapi tanpa izin pengumpulan uang dan barang resmi, tanpa laporan audit, serta terhubung dengan jaringan yang pernah masuk daftar peringatan pendanaan kelompok radikal. Langkah paling tepat Anda adalah:',
    options: [
      {
        label: 'A',
        text: 'Ikut menyumbang sedikit saja agar tidak dianggap kurang peduli terhadap isu kemanusiaan.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Tidak berpartisipasi, mengumpulkan informasi pendukung secara cermat, segera melaporkan indikasi penggalangan dana ilegal tersebut melalui saluran resmi pimpinan dan otoritas berwenang (seperti PPATK/Densus/BNPT atau kepolisian), serta mengarahkan rekan kerja yang ingin berdonasi ke lembaga kemanusiaan resmi yang terdaftar dan teraudit.',
        weight: 5,
      },
      {
        label: 'C',
        text: 'Cukup menolak menyumbang secara pribadi tanpa memperingatkan rekan lain yang sudah hampir mentransfer dana ke rekening mencurigakan tersebut.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengingatkan rekan sekantor agar berhati-hati memilih lembaga donasi terpercaya, tetapi enggan melaporkan indikasi penggalangan dana mencurigakan tersebut ke pihak berwenang karena takut repot.',
        weight: 4,
      },
      {
        label: 'E',
        text: 'Menuduh pengedar kotak sumbangan sebagai pelaku terorisme secara terbuka di lorong kantor tanpa melalui pemeriksaan aparat berwenang.',
        weight: 2,
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Penggalangan dana tak berizin yang terhubung daftar peringatan radikalisme berisiko masuk tindak pidana pendanaan terorisme (UU 9/2013). | Langkah 2: Skor 5 = tolak + lapor jalur resmi berwenang + arahkan niat baik rekan ke lembaga resmi teraudit pada Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B meraih skor 5 karena memutus potensi aliran dana ke jaringan radikal melalui jalur pelaporan hukum yang tepat sekaligus tetap memfasilitasi solidaritas kemanusiaan rekan kerja lewat saluran legal dan transparan.\n\nKonsep Kunci: UU No. 9 Tahun 2013 tentang Pencegahan dan Pemberantasan Tindak Pidana Pendanaan Terorisme menekankan kewaspadaan masyarakat dan aparatur terhadap penggalangan dana ilegal berkedok amal kemanusiaan.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi B): Menolak terlibat, melapor dengan bukti ke saluran resmi berwenang, dan mengarahkan donasi rekan ke lembaga legal teraudit.\n- Skor 4 (Opsi D): Sudah melindungi rekan kerja lewat edukasi, tetapi gagal menghentikan sumber jaringan penggalangan ilegal lewat jalur hukum.\n- Skor 3 (Opsi C): Hanya menyelamatkan diri sendiri sementara rekan lain tetap rentan tertipu.\n- Skor 2 (Opsi E): Main hakim sendiri tanpa prosedur hukum yang dapat memicu kericuhan dan menggagalkan penelusuran aparat.\n- Skor 1 (Opsi A): Secara tidak langsung berisiko ikut membiayai aktivitas ilegal atau radikal.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tkp-45',
    examSet: 5,
    category: 'TKP',
    subtopic: 'Anti-Radikalisme (Menjaga Ruang Dialog Moderat di Tengah Perdebatan Intoleran)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: 'FR 2024-2025 · Kisi-Kisi 2026',
    patternName: 'Anti-Radikalisme: Moderasi Forum Publik & Penolakan Ujaran Intoleransi',
    mnemonic: 'DIALOG MODERAT = Jaga Etika Forum -> Hentikan Ujaran Intoleran Secara Tegas -> Kembalikan Fokus Persatuan',
    type: 'tkp_weighted',
    prompt:
      'Anda menjadi moderator diskusi forum warga kecamatan mengenai penyusunan kalender kegiatan seni dan budaya daerah. Di tengah forum, dua peserta mulai melontarkan pernyataan bernada intoleran yang merendahkan tradisi budaya kelompok minoritas lain hingga suasana memanas dan beberapa peserta bersiap meninggalkan ruangan. Tindakan terbaik Anda sebagai moderator adalah:',
    options: [
      {
        label: 'A',
        text: 'Membiarkan perdebatan keras berlanjut terus tanpa batas karena menganggap moderator tidak boleh memotong pembicaraan peserta.',
        weight: 1,
      },
      {
        label: 'B',
        text: 'Langsung membubarkan forum diskusi saat itu juga dan membatalkan rencana penyusunan kalender kegiatan seni kecamatan.',
        weight: 2,
      },
      {
        label: 'C',
        text: 'Meminta peserta dari kelompok minoritas bersabar menerima pernyataan keras tersebut agar pembahasan jadwal bisa dilanjutkan.',
        weight: 3,
      },
      {
        label: 'D',
        text: 'Mengambil alih kendali forum secara tenang namun tegas untuk menghentikan ujaran merendahkan, mengingatkan kesepakatan etika dialog yang saling menghormati kebhinekaan, memberi ruang bicara setara bagi seluruh perwakilan warga, serta memandu kembali diskusi menuju kalender kegiatan yang inklusif.',
        weight: 5,
      },
      {
        label: 'E',
        text: 'Menenangkan suasana dengan mengajak jeda istirahat sepuluh menit tanpa menegaskan batasan etika terhadap ujaran intoleran yang baru terjadi.',
        weight: 4,
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Menjaga ruang dialog moderat berarti tegas menghentikan ujaran intoleran, melindungi kesetaraan hak bicara semua warga, dan menjaga tujuan forum tetap tercapai. | Langkah 2: Pilih Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D meraih skor 5 karena menunjukkan kepemimpinan moderat yang tegas menolak ujaran intoleransi, adil menjamin ruang suara seluruh kelompok, dan berhasil menjaga keberlangsungan musyawarah warga.\n\nKonsep Kunci: Ruang publik yang sehat membutuhkan moderasi aktif: kebebasan berpendapat dihormati selama tidak berubah menjadi ujaran kebencian atau perendahan terhadap identitas kelompok lain.\n\nPeringkat Bobot Skor:\n- Skor 5 (Opsi D): Tenang dan tegas menghentikan ujaran intoleran, menegakkan etika saling hormat, memberi ruang setara semua kelompok, dan mengarahkan hasil inklusif.\n- Skor 4 (Opsi E): Sudah berupaya mendinginkan tensi lewat jeda, tetapi tidak menegaskan norma anti-intoleransi dalam forum.\n- Skor 3 (Opsi C): Tidak adil karena meminta pihak yang direndahkan untuk mengalah terhadap intoleransi.\n- Skor 2 (Opsi B): Menyerah pada provokasi sehingga agenda pelayanan dan persatuan warga gagal terlaksana.\n- Skor 1 (Opsi A): Membiarkan forum publik berubah menjadi panggung penyebaran kebencian.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
];
