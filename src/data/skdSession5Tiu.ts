import type { UniversalQuestion } from '../types/question';
import {
  S5_ANALOGY_1_SVG,
  S5_ANALOGY_2_SVG,
  S5_ANALOGY_3_SVG,
  S5_MATRIX_1_SVG,
  S5_MATRIX_2_SVG,
  S5_MATRIX_3_SVG,
  S5_SERIAL_1_SVG,
  S5_SERIAL_2_SVG,
  S5_SERIAL_3_SVG,
  optArcHatchBar,
  optArrowBeadCell,
  optDualCompass,
  optEmblemMatrixCell,
  optGridPerimeterWalk,
  optLBlockCell,
  optNestedStarPoly,
  optOctaXorCell,
  optPetalGrowth,
} from './skdSession5FiguralSvg';

const S5_SOURCE = 'Simulasi Real SKD Sesi 5 (FR 2024-2025 & Kisi-Kisi 2026)';
const S5_FR_YEAR = 'FR 2024-2025 · Kisi-Kisi 2026';

/**
 * 35 Soal TIU HOTS Sesi 5 (s5-tiu-1 .. s5-tiu-35)
 * Komposisi sub-tes resmi CAT BKN:
 * - Verbal (11): 4 Silogisme + 3 Penalaran Induktif + 4 Penalaran Analitis
 * - Numerik (15): 3 Berhitung Cepat + 4 Deret + 4 Perbandingan Kuantitatif + 4 Soal Cerita
 * - Figural (9): 3 Analogi Figural + 3 Serial Figural + 3 Matriks 3x3 (seluruh 9 soal dilengkapi SVG stimulus + 5 opsi SVG A-E)
 * Sebaran kunci jawaban tepat seimbang: 7 A, 7 B, 7 C, 7 D, 7 E.
 */
export const SKD_SESSION_5_TIU: UniversalQuestion[] = [
  // ======================== VERBAL: SILOGISME (4 SOAL: 1..4) ========================
  {
    id: 's5-tiu-1',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Biimplikasi Dua Arah (FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Biimplikasi (P <-> Q) dengan Syarat Konjungsi',
    mnemonic: 'Jika dan Hanya Jika = Dua Arah Mutlak (Lulus <-> Syarat 1 DAN Syarat 2)',
    type: 'mcq',
    prompt:
      'Telaah tiga keterangan logika berikut:\n(1) Pengajuan klaim insentif ekspor komoditas rempah disetujui jika dan hanya jika dokumen asal barang terverifikasi bea cukai serta tidak melewati tenggat pelaporan triwulanan.\n(2) Pada triwulan kedua, berkas Koperasi Rempah Nusantara dinyatakan gagal verifikasi bea cukai.\n(3) Pada periode yang sama, pengajuan klaim insentif ekspor milik Koperasi Rempah Samudra disetujui.\nSimpulan deduktif yang pasti benar adalah:',
    options: [
      {
        label: 'A',
        text: 'Klaim Koperasi Rempah Nusantara masih bisa disetujui asalkan tidak melewati tenggat pelaporan triwulanan.',
      },
      {
        label: 'B',
        text: 'Koperasi Rempah Samudra kemungkinan melewati tenggat pelaporan tetapi tetap lolos verifikasi bea cukai.',
      },
      {
        label: 'C',
        text: 'Klaim Koperasi Rempah Nusantara tidak disetujui, sedangkan dokumen Koperasi Rempah Samudra terverifikasi bea cukai dan tidak melewati tenggat pelaporan triwulanan.',
      },
      {
        label: 'D',
        text: 'Koperasi Rempah Nusantara dipastikan melewati tenggat pelaporan triwulanan karena berkasnya gagal disetujui.',
      },
      {
        label: 'E',
        text: 'Setiap koperasi yang melaporkan berkas sebelum tenggat triwulanan otomatis menerima pencairan insentif ekspor.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Bentuk biimplikasi S <-> (V dan T) berlaku dua arah. | Langkah 2: Nusantara gagal V -> (V dan T) salah -> pasti ~S (tidak disetujui). | Langkah 3: Samudra berstatus S -> wajib memenuhi V dan T sekaligus -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C pasti sah secara deduktif karena biimplikasi "jika dan hanya jika" mengikat status persetujuan dan dua syarat konjungsi secara timbal balik.\n\nKonsep Kunci: Biimplikasi P <-> (Q dan R) bernilai benar hanya jika P dan (Q dan R) memiliki nilai kebenaran yang identik; gugurnya salah satu komponen konjungsi langsung menggugurkan P.\n\nLangkah Analisis:\n1. Definisikan S = klaim disetujui, V = terverifikasi bea cukai, dan T = tepat waktu dalam tenggat triwulanan, sehingga S <-> (V dan T).\n2. Untuk Koperasi Rempah Nusantara berlaku ~V, sehingga (V dan T) bernilai salah; konsekuensinya S wajib bernilai salah (klaim tidak disetujui).\n3. Untuk Koperasi Rempah Samudra berlaku S bernilai benar, sehingga (V dan T) wajib benar keduanya (terverifikasi bea cukai dan tidak melewati tenggat).\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru karena syarat menggunakan kata hubung "serta" (konjungsi), bukan disjungsi.\n- Opsi D keliru menarik kesimpulan terhadap status tenggat Nusantara yang tidak diketahui nilainya.\n- Opsi B dan E mengabaikan salah satu komponen konjungsi wajib.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-2',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Negasi Kuantor Berantai (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Negasi Kuantor Universal + Kontraposisi Implikasi',
    mnemonic: '"Tidak Semua A adalah B" = "Ada Sebagian A yang BUKAN B"',
    type: 'mcq',
    prompt:
      'Diberikan dua pernyataan berikut:\n(1) Tidak semua penyuluh pertanian di Kabupaten Sinar Karya telah menguasai pemetaan lahan berbasis citra satelit.\n(2) Setiap penyuluh pertanian yang memperoleh tunjangan lapangan khusus wajib telah menguasai pemetaan lahan berbasis citra satelit dan mengantongi izin operasi drone.\nSimpulan logis yang paling sah dari kedua pernyataan tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Seluruh penyuluh pertanian di Kabupaten Sinar Karya belum memperoleh tunjangan lapangan khusus.',
      },
      {
        label: 'B',
        text: 'Sebagian penyuluh pertanian yang mengantongi izin operasi drone pasti memperoleh tunjangan lapangan khusus.',
      },
      {
        label: 'C',
        text: 'Tidak ada satu pun penyuluh pertanian di Kabupaten Sinar Karya yang menguasai pemetaan lahan berbasis citra satelit.',
      },
      {
        label: 'D',
        text: 'Sebagian penyuluh pertanian di Kabupaten Sinar Karya memperoleh tunjangan lapangan khusus tanpa mengantongi izin operasi drone.',
      },
      {
        label: 'E',
        text: 'Terdapat sebagian penyuluh pertanian di Kabupaten Sinar Karya yang tidak memperoleh tunjangan lapangan khusus.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Ubah "Tidak semua penyuluh menguasai citra" menjadi "Ada sebagian penyuluh TIDAK menguasai citra (~C)". | Langkah 2: Dari T -> (C dan D), kontraposisi memberi ~C -> ~T. | Langkah 3: Maka sebagian penyuluh tersebut pasti ~T (tidak mendapat tunjangan) -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat karena menggabungkan negasi kuantor universal dengan kontraposisi implikasi berantai.\n\nKonsep Kunci: Ingkaran pernyataan "Semua x memenuhi P(x)" adalah "Ada sebagian x yang tidak memenuhi P(x)", bukan "Tidak ada satu pun x yang memenuhi P(x)".\n\nLangkah Analisis:\n1. Premis (1) ekuivalen dengan eksistensi minimal satu (sebagian) penyuluh pertanian di Kabupaten Sinar Karya yang belum menguasai pemetaan citra satelit (~C).\n2. Premis (2) berbentuk implikasi universal: Tunjangan khusus (T) -> (Citra satelit C dan Izin drone D).\n3. Kontraposisi premis (2) menyatakan (~C atau ~D) -> ~T. Karena sebagian penyuluh berstatus ~C, maka mereka pasti berstatus ~T (tidak memperoleh tunjangan lapangan khusus).\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan C melakukan jebakan klasik menyamakan "tidak semua" dengan "tidak ada satu pun".\n- Opsi B keliru membalik arah implikasi (konvers tidak sah).\n- Opsi D bertentangan langsung dengan syarat wajib izin drone pada premis (2).',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-3',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Disjungtif & Kontraposisi 3 Premis (FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Silogisme Disjungtif + Modus Tollens Berantai',
    mnemonic: 'Fakta ~S -> Runtuhkan N -> Paksa Disjungsi G -> Runtuhkan A',
    type: 'mcq',
    prompt:
      'Perhatikan rangkaian premis berikut:\n(1) Jika sistem cadangan daya gardu induk aktif, maka pasokan listrik rumah sakit daerah tidak terganggu.\n(2) Pasokan listrik rumah sakit daerah terganggu atau layanan laboratorium patologi berjalan normal sepanjang malam.\n(3) Jika layanan laboratorium patologi berjalan normal sepanjang malam, maka seluruh sampel rujukan tuntas diuji sebelum fajar.\n(4) Faktanya, terdapat sebagian sampel rujukan yang belum tuntas diuji hingga fajar tiba.\nKesimpulan yang pasti benar adalah:',
    options: [
      {
        label: 'A',
        text: 'Sistem cadangan daya gardu induk tetap aktif namun peralatan laboratorium rusak secara internal.',
      },
      {
        label: 'B',
        text: 'Pasokan listrik rumah sakit daerah terganggu dan sistem cadangan daya gardu induk tidak aktif.',
      },
      {
        label: 'C',
        text: 'Layanan laboratorium patologi tetap berjalan normal sepanjang malam walaupun pasokan listrik terganggu.',
      },
      {
        label: 'D',
        text: 'Seluruh sampel rujukan akan tuntas diuji sebelum fajar jika sistem cadangan daya dimatikan.',
      },
      {
        label: 'E',
        text: 'Pasokan listrik rumah sakit daerah tidak terganggu meskipun sebagian sampel belum tuntas diuji.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Fakta "sebagian belum tuntas" = ~S, sehingga dari (3) N -> S didapat ~N. | Langkah 2: Dari disjungsi (2) G atau N bersama ~N, wajib berlaku G (listrik terganggu). | Langkah 3: Dari (1) A -> ~G bersama G, kontraposisi memberi ~A (cadangan daya tidak aktif) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B adalah satu-satunya kesimpulan sah dari rangkaian dua kali Modus Tollens yang dijembatani Silogisme Disjungtif.\n\nKonsep Kunci: Pada disjungsi (G atau N), gugurnya satu cabang (~N) memaksa cabang lainnya (G) bernilai benar, lalu G memicu kontraposisi pada implikasi A -> ~G.\n\nLangkah Analisis:\n1. Fakta (4) "sebagian sampel belum tuntas diuji" merupakan ingkaran dari "seluruh sampel tuntas diuji" (~S). Melalui Modus Tollens pada premis (3) N -> S, diperoleh ~N (layanan laboratorium tidak berjalan normal sepanjang malam).\n2. Masukkan ~N ke premis disjungtif (2) G atau N, sehingga dengan Silogisme Disjungtif pasti berlaku G (pasokan listrik rumah sakit daerah terganggu).\n3. Karena premis (1) menyatakan A -> ~G (kontraposisinya G -> ~A), fakta G memastikan ~A (sistem cadangan daya gardu induk tidak aktif).\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan E bertentangan langsung dengan hasil deduksi G dan ~A.\n- Opsi C melanggar hasil Modus Tollens pertama yang telah memastikan ~N.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-4',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Silogisme Kategoris Himpunan Saling Lepas (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Silogisme Kategoris 2 Himpunan Disjoint (Tidak Ada A yang B)',
    mnemonic: 'R dan PL Saling Lepas + TP di Dalam PL => TP dan R Juga Nol Irisan',
    type: 'mcq',
    prompt:
      'Cermati tiga premis kategoris berikut:\n(1) Tidak ada satu pun proyek konstruksi berisiko tinggi yang boleh ditenderkan lewat penunjukan langsung tanpa evaluasi teknis berlapis.\n(2) Sebagian proyek rehabilitasi dermaga kepulauan tergolong proyek konstruksi berisiko tinggi.\n(3) Seluruh proyek yang ditangani tim percepatan darurat bulan ini memakai penunjukan langsung tanpa evaluasi teknis berlapis.\nKesimpulan yang pasti sah berdasarkan ketiga premis tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Tidak ada proyek tim percepatan darurat bulan ini yang merupakan proyek konstruksi berisiko tinggi, dan sebagian proyek rehabilitasi dermaga kepulauan tidak ditangani tim tersebut.',
      },
      {
        label: 'B',
        text: 'Seluruh proyek rehabilitasi dermaga kepulauan dilarang memakai penunjukan langsung tanpa evaluasi teknis berlapis.',
      },
      {
        label: 'C',
        text: 'Sebagian proyek tim percepatan darurat bulan ini termasuk proyek konstruksi berisiko tinggi.',
      },
      {
        label: 'D',
        text: 'Tidak ada satu pun proyek rehabilitasi dermaga kepulauan yang boleh ditangani tim percepatan darurat bulan ini.',
      },
      {
        label: 'E',
        text: 'Semua proyek yang melalui evaluasi teknis berlapis otomatis tergolong proyek konstruksi berisiko tinggi.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Gambar dua lingkaran terpisah: Risiko Tinggi (R) pisah total dari Penunjukan Langsung (PL). | Langkah 2: Tim Percepatan (TP) berada penuh di dalam PL -> TP pasti pisah total dari R. | Langkah 3: Sebagian Dermaga ada di dalam R -> sebagian itu pasti di luar TP -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A merangkum dua deduksi himpunan yang sama-sama pasti benar dari sifat dua himpunan saling lepas (disjoint).\n\nKonsep Kunci: Jika himpunan R dan PL saling lepas (irisan kosong) serta TP merupakan himpunan bagian dari PL, maka TP dan R juga pasti saling lepas.\n\nLangkah Analisis:\n1. Premis (1) menetapkan R (berisiko tinggi) dan PL (penunjukan langsung tanpa evaluasi berlapis) tidak beririsan sama sekali.\n2. Premis (3) menempatkan seluruh anggota TP (tim percepatan darurat bulan ini) di dalam himpunan PL, sehingga tidak ada satu pun proyek TP yang masuk himpunan R.\n3. Premis (2) memastikan ada sebagian proyek rehabilitasi dermaga di dalam himpunan R; karena R dan TP saling lepas, sebagian proyek dermaga tersebut pasti tidak ditangani TP.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan D melakukan overgeneralisasi dari kuantor "sebagian" menjadi "seluruh/tidak ada satu pun" untuk proyek dermaga.\n- Opsi C berkebalikan langsung dengan fakta bahwa R dan TP saling lepas.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== VERBAL: PENALARAN INDUKTIF 2026 (3 SOAL: 5..7) ========================
  {
    id: 's5-tiu-5',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Pelemahan Argumen Transportasi Publik)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Penalaran Induktif: Pelemahan Argumen (Weakening & Sebab Alternatif)',
    mnemonic: 'Cari Faktor Pembaur (Alternative Cause) yang Langsung Menjelaskan Dampak Tanpa Sebab Klaim',
    type: 'mcq',
    prompt:
      'Pemerintah Kota Samudra Raya menyatakan bahwa kebijakan tarif khusus Rp2.000 pada koridor bus raya terpadu sejak awal Januari terbukti berhasil mengurai kemacetan ruas protokol pusat kota. Argumen tersebut didasarkan pada catatan dinas perhubungan bahwa volume kendaraan pribadi di ruas protokol turun 24% selama kuartal pertama dibandingkan kuartal keempat tahun lalu.\nManakah temuan fakta berikut yang PALING MELEMAHKAN argumen pemerintah kota tersebut?',
    options: [
      {
        label: 'A',
        text: 'Mayoritas halte utama bus raya terpadu telah dipasangi layar informasi estimasi kedatangan armada secara waktu nyata.',
      },
      {
        label: 'B',
        text: 'Dinas perhubungan berencana menambah sepuluh unit bus listrik baru pada semester kedua tahun berjalan.',
      },
      {
        label: 'C',
        text: 'Survei pengguna menunjukkan kepuasan terhadap kebersihan kabin bus meningkat dari 76% menjadi 88% pada kuartal pertama.',
      },
      {
        label: 'D',
        text: 'Sejak awal Januari, dua akses masuk utama menuju ruas protokol ditutup total karena proyek galian saluran drainase sehingga kendaraan pribadi dialihkan ke jalan lingkar luar.',
      },
      {
        label: 'E',
        text: 'Tarif khusus Rp2.000 hanya dapat dibayar memakai kartu uang elektronik dan tidak melayani pembayaran tunai di dalam bus.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Klaim argumen = Tarif Rp2.000 (sebab) menurunkan mobil pribadi 24% di ruas protokol (akibat). | Langkah 2: Cara terkuat melemahkan klaim kausal adalah menghadirkan sebab alternatif yang langsung memotong lalu lintas di waktu yang sama. | Langkah 3: Penutupan akses akibat proyek galian sejak awal Januari menjelaskan turunnya mobil pribadi tanpa peran tarif bus -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D paling kuat melemahkan argumen karena menghadirkan faktor pembaur (sebab alternatif) yang langsung menjelaskan penurunan 24% kendaraan pribadi di ruas protokol.\n\nKonsep Kunci: Dalam penalaran induktif tipe pelemahan argumen (weakening), bukti terkuat adalah fakta pada periode yang sama yang memutus hubungan sebab-akibat antara kebijakan yang diklaim dan hasil yang diamati.\n\nLangkah Analisis:\n1. Premis argumen hanya mencatat penurunan 24% volume kendaraan pribadi di ruas protokol sejak Januari, lalu menyimpulkan tarif khusus bus Rp2.000 sebagai penyebabnya.\n2. Fakta penutupan total dua akses masuk ruas protokol akibat proyek drainase sejak awal Januari secara fisik mengalihkan kendaraan pribadi ke jalan lingkar luar.\n3. Dengan adanya pengalihan paksa tersebut, penurunan 24% tidak lagi dapat diklaim sebagai bukti keberhasilan perpindahan penumpang ke bus akibat tarif Rp2.000.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan C justru cenderung mendukung kualitas layanan bus, bukan melemahkan argumen.\n- Opsi B membicarakan rencana masa depan (semester kedua) sehingga tidak relevan terhadap data kuartal pertama.\n- Opsi E hanya menerangkan mekanisme pembayaran tanpa menjelaskan turunnya volume mobil pribadi.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-6',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Korelasi vs Kausalitas Survei Digital)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Penalaran Induktif: Kontrol Variabel & Korelasi Data Tabel',
    mnemonic: 'Bandingkan Baris yang Variabel X-nya Beda tapi Y-nya Sama -> Ketemu Variabel Penentu Asli!',
    type: 'mcq',
    prompt:
      'Hasil survei evaluasi portal perizinan digital pada lima kantor wilayah selama satu semester dirangkum sebagai berikut:\n- Kanwil Utara: fitur asisten obrolan aktif, durasi proses 1,8 hari, indeks kepuasan 89,4.\n- Kanwil Barat: fitur asisten obrolan aktif, durasi proses 2,1 hari, indeks kepuasan 86,2.\n- Kanwil Tengah: fitur asisten obrolan belum aktif, durasi proses 1,9 hari, indeks kepuasan 88,7.\n- Kanwil Timur: fitur asisten obrolan aktif, durasi proses 5,4 hari, indeks kepuasan 68,5.\n- Kanwil Selatan: fitur asisten obrolan belum aktif, durasi proses 5,1 hari, indeks kepuasan 70,1.\nSimpulan induktif yang paling tepat berdasarkan pola tabel survei tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Tingginya indeks kepuasan pengguna pada kelima kantor wilayah lebih erat berkorelasi dengan singkatnya durasi proses layanan dibandingkan sekadar keberadaan fitur asisten obrolan.',
      },
      {
        label: 'B',
        text: 'Aktivasi fitur asisten obrolan terbukti menjadi penyebab tunggal naiknya indeks kepuasan layanan di seluruh kantor wilayah.',
      },
      {
        label: 'C',
        text: 'Kantor wilayah yang belum mengaktifkan fitur asisten obrolan selalu memperoleh indeks kepuasan di bawah 75.',
      },
      {
        label: 'D',
        text: 'Durasi proses layanan di Kanwil Timur lambat karena minimnya pelatihan petugas loket tatap muka.',
      },
      {
        label: 'E',
        text: 'Menonaktifkan fitur asisten obrolan di Kanwil Utara pasti akan menaikkan indeks kepuasan hingga melampaui angka 95.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Cek Kanwil Tengah (tanpa asisten obrolan, 1,9 hari -> skor 88,7) vs Kanwil Timur (asisten obrolan aktif, 5,4 hari -> skor 68,5). | Langkah 2: Skor tinggi selalu menempel pada durasi <= 2,1 hari, terlepas dari status fitur obrolan. | Langkah 3: Pilih simpulan korelasi terukur tanpa klaim absolut -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A secara akurat membedakan korelasi nyata (durasi proses terhadap kepuasan) dari variabel yang tidak konsisten (keberadaan fitur asisten obrolan).\n\nKonsep Kunci: Pengujian korelasi multi-variabel dilakukan dengan melihat konsistensi arah antara kandidat variabel penjelas dan variabel hasil pada seluruh observasi sampel.\n\nLangkah Analisis:\n1. Kelompok berdurasi cepat (1,8; 1,9; 2,1 hari) seluruhnya meraih indeks kepuasan tinggi (89,4; 88,7; 86,2), termasuk Kanwil Tengah yang belum mengaktifkan fitur asisten obrolan.\n2. Kelompok berdurasi lambat (5,1 dan 5,4 hari) seluruhnya meraih indeks kepuasan rendah (70,1 dan 68,5), termasuk Kanwil Timur yang sudah mengaktifkan asisten obrolan.\n3. Pola ini menunjukkan kedekatan korelasi antara kecepatan proses dan kepuasan pengguna jauh lebih kuat daripada keberadaan fitur asisten obrolan semata.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan C terbantahkan langsung oleh data Kanwil Timur (fitur aktif tapi skor 68,5) dan Kanwil Tengah (fitur nonaktif tapi skor 88,7).\n- Opsi D dan E menambahkan sebab di luar tabel serta klaim prediksi absolut tanpa bukti.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-7',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Induktif 2026 (Ekstrapolasi Tren 4 Kuartal)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Penalaran Induktif: Ekstrapolasi Tren Percepatan & Kendala Kapasitas',
    mnemonic: 'Hitung Lonjakan Bertingkat (+25, +35, +45 -> +55 = 280) lalu Bandingkan dengan Batas Kapasitas 260',
    type: 'mcq',
    prompt:
      'Laporan operasional unit pengolahan sampah terpadu mencatat tonase kompos terserap pasar selama empat kuartal terakhir:\n- Kuartal I: 120 ton\n- Kuartal II: 145 ton\n- Kuartal III: 180 ton\n- Kuartal IV: 225 ton\nKapasitas maksimum mesin pencacah dan pengayak yang terpasang saat ini adalah 260 ton per kuartal.\nBerdasarkan ekstrapolasi pola tren dan kendala kapasitas tersebut, simpulan induktif yang paling rasional untuk Kuartal I tahun berikutnya adalah:',
    options: [
      {
        label: 'A',
        text: 'Realisasi produksi kompos otomatis mencapai tepat 300 ton tanpa memerlukan penambahan kapasitas mesin.',
      },
      {
        label: 'B',
        text: 'Permintaan kompos pasti berhenti tumbuh di angka 225 ton karena pasar telah mencapai batas jenuh permanen.',
      },
      {
        label: 'C',
        text: 'Jika pola percepatan pertumbuhan permintaan berlanjut, proyeksi serapan pasar mendekati 280 ton sehingga berpotensi melampaui kapasitas mesin 260 ton dan perlu antisipasi peningkatan kapasitas.',
      },
      {
        label: 'D',
        text: 'Pertumbuhan serapan pasar selalu konstan sebesar 25 ton per kuartal sehingga kapasitas 260 ton baru terlampaui tiga kuartal lagi.',
      },
      {
        label: 'E',
        text: 'Unit pengolahan sebaiknya menurunkan target produksi menjadi 180 ton agar mesin tidak pernah bekerja penuh.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Hitung kenaikan antarkuartal: 145-120 = +25; 180-145 = +35; 225-180 = +45 (bertambah +10 tiap kuartal). | Langkah 2: Proyeksi lonjakan berikutnya = +55 -> 225 + 55 = 280 ton. | Langkah 3: Karena 280 > kapasitas 260 ton, pilih proyeksi bersyarat yang akurat -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat menggabungkan ekstrapolasi matematis tren percepatan (280 ton) dengan batas kendala operasional (260 ton) menggunakan bahasa induktif yang terukur.\n\nKonsep Kunci: Ekstrapolasi induktif yang sah wajib menghitung pola perubahan data secara cermat sekaligus menyertakan syarat keberlanjutan tren ("jika pola berlanjut") dan batasan sumber daya.\n\nLangkah Analisis:\n1. Selisih serapan antarkuartal menunjukkan percepatan teratur: Q1 ke Q2 naik +25 ton, Q2 ke Q3 naik +35 ton, dan Q3 ke Q4 naik +45 ton (beda tingkat kedua konstan +10 ton).\n2. Jika tren percepatan berlanjut, kenaikan kuartal berikutnya adalah 45 + 10 = +55 ton, sehingga proyeksi permintaan menjadi 225 + 55 = 280 ton.\n3. Karena 280 ton melampaui kapasitas mesin terpasang sebesar 260 ton (defisit kapasitas 20 ton), pengelola perlu mengantisipasi ekspansi kapasitas.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru menghitung proyeksi (300 ton alih-alih 280 ton) dan mengabaikan batas kapasitas mesin.\n- Opsi D keliru menganggap kenaikan konstan +25 ton padahal data menunjukkan percepatan +25, +35, +45.\n- Opsi B dan E bertolak belakang dengan tren kenaikan permintaan pasar.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== VERBAL: PENALARAN ANALITIS (4 SOAL: 8..11) ========================
  {
    id: 's5-tiu-8',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (Penugasan 6 Auditor ke 3 Kota · FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Distribusi Kelompok Berkuota (6 Orang ke 3 Kota) + Blok Pasangan & Larangan',
    mnemonic: 'Isi Jangkar (Galih=Pontianak) -> Blok 2 Orang Tak Muat di Sisa 1 Slot -> Kunci Pasangan Terlarang!',
    type: 'mcq',
    prompt:
      'Enam auditor (Bima, Citra, Dimas, Farah, Galih, dan Hana) ditugaskan ke tiga kota audit: Makassar, Medan, dan Pontianak. Setiap kota menerima tepat 2 auditor dengan ketentuan:\n(1) Bima dan Citra wajib ditugaskan di kota yang sama.\n(2) Galih wajib ditugaskan di Pontianak.\n(3) Bima tidak ditugaskan di Makassar.\n(4) Dimas tidak boleh sekota dengan Farah.\n(5) Hana tidak boleh sekota dengan Farah.\nPasangan auditor yang bertugas di Makassar dan Pontianak secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Dimas-Farah di Makassar dan Galih-Hana di Pontianak.' },
      { label: 'B', text: 'Bima-Citra di Makassar dan Galih-Farah di Pontianak.' },
      { label: 'C', text: 'Farah-Hana di Makassar dan Galih-Dimas di Pontianak.' },
      { label: 'D', text: 'Dimas-Hana di Makassar dan Galih-Bima di Pontianak.' },
      { label: 'E', text: 'Dimas-Hana di Makassar dan Galih-Farah di Pontianak.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Galih di Pontianak menyisakan 1 kursi -> blok 2 orang {Bima, Citra} tidak muat di Pontianak, dan Bima bukan di Makassar -> wajib {Bima, Citra} = Medan! | Langkah 2: Tersisa Makassar (2 kursi) & Pontianak (1 kursi) untuk {Dimas, Farah, Hana}. | Langkah 3: Farah dilarang bersama Dimas maupun Hana -> Farah tidak mungkin mengisi Makassar (2 kursi), maka Farah ke Pontianak bersama Galih, sedangkan Makassar = {Dimas, Hana} -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E (Dimas-Hana di Makassar dan Galih-Farah di Pontianak) adalah satu-satunya konfigurasi penugasan yang memenuhi seluruh lima ketentuan.\n\nKonsep Kunci: Pada soal distribusi berkuota tetap (2-2-2), blok pasangan dua orang tidak dapat menempati kelompok yang sudah terisi satu jangkar.\n\nLangkah Analisis:\n1. Ketentuan (2) menempatkan Galih di Pontianak sehingga Pontianak hanya menyisakan 1 kursi kosong. Akibatnya, pasangan wajib {Bima, Citra} pada ketentuan (1) mustahil masuk Pontianak.\n2. Ketentuan (3) melarang Bima di Makassar, sehingga satu-satunya kota yang tersisa bagi pasangan {Bima, Citra} adalah Medan (penuh 2 auditor).\n3. Tersisa 2 kursi di Makassar dan 1 kursi di Pontianak untuk tiga auditor {Dimas, Farah, Hana}. Jika Farah ditempatkan di Makassar, rekannya pasti Dimas atau Hana, padahal keduanya dilarang sekota dengan Farah (ketentuan 4 dan 5).\n4. Oleh karena itu, Farah wajib menempati 1 kursi sisa di Pontianak bersama Galih, sedangkan Dimas dan Hana bertugas bersama di Makassar.\n\nAnalisis Opsi & Jebakan:\n- Opsi A dan C melanggar larangan sekota Farah dengan Dimas atau Hana.\n- Opsi B melanggar ketentuan (3) karena menempatkan Bima di Makassar; Opsi D memecah pasangan wajib Bima-Citra.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-9',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (Urutan Presentasi 6 Instansi · FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Urutan Linier 6 Slot dengan Jarak Eksak 2 Slot, Blok Berurutan & Batas Posisi',
    mnemonic: 'Jarak Tepat 2 Slot (R _ _ T) + Ada U di Kiri & S di Kanan => R=2, T=5 Terkunci Mutlak!',
    type: 'mcq',
    prompt:
      'Enam instansi (P, Q, R, S, T, dan U) tampil berurutan pada slot presentasi nomor 1 hingga 6 dalam rapat evaluasi kinerja dengan ketentuan:\n(1) Di antara R dan T terdapat tepat dua slot instansi lain.\n(2) U tampil lebih awal daripada R, sedangkan S tampil lebih akhir daripada T.\n(3) P tampil tepat satu slot sebelum Q.\n(4) R tampil lebih awal daripada P, dan T tidak tampil pada slot nomor 1 maupun nomor 2.\nInstansi yang tampil pada slot nomor 3 dan slot nomor 5 secara berurutan adalah:',
    options: [
      { label: 'A', text: 'R dan T.' },
      { label: 'B', text: 'P dan T.' },
      { label: 'C', text: 'Q dan T.' },
      { label: 'D', text: 'P dan S.' },
      { label: 'E', text: 'Q dan S.' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Jarak tepat 2 slot antara R dan T berarti selisih nomor slot = 3. Karena T != 1,2 dan R < P (maka R != 6), posisi T < R mustahil; wajib R < T. | Langkah 2: Karena U < R (minimal R=2) dan S > T (maksimal T=5), satu-satunya pasangan (R, T) adalah R=2 dan T=5! | Langkah 3: Otomatis U=1, S=6, dan blok [P, Q] mengisi sisa (3, 4) -> slot 3 dan 5 adalah P dan T -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B (P dan T) diperoleh karena seluruh enam slot presentasi terkunci dalam satu urutan tunggal: U, R, P, Q, T, S.\n\nKonsep Kunci: Syarat "terdapat tepat k slot di antara A dan B" berarti |posisi(A) - posisi(B)| = k + 1, lalu kombinasikan dengan syarat ujung kiri dan ujung kanan untuk memotong kasus.\n\nLangkah Analisis:\n1. Syarat (1) mensyaratkan |pos(R) - pos(T)| = 3. Uji kasus T < R: pasangan (T, R) yang mungkin hanya (1,4), (2,5), atau (3,6). Dua pasangan pertama gugur karena T bukan di slot 1 maupun 2 (syarat 4), sedangkan (3,6) gugur karena R di slot 6 tidak mungkin mendahului P (syarat 4).\n2. Maka wajib R < T dengan kandidat pasangan (R, T) yaitu (1,4), (2,5), atau (3,6).\n3. Syarat (2) mewajibkan U < R (sehingga R >= 2, menggugurkan 1,4) dan S > T (sehingga T <= 5, menggugurkan 3,6). Satu-satunya posisi sah adalah R = 2 dan T = 5.\n4. Akibatnya U wajib di slot 1 dan S wajib di slot 6. Sisa slot 3 dan 4 diisi tepat oleh blok berurutan [P, Q] (syarat 3), sehingga susunan final adalah 1:U, 2:R, 3:P, 4:Q, 5:T, 6:S.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru mengira jarak "dua instansi" berarti selisih nomor 2 (menaruh R di slot 3).\n- Opsi C menukar posisi blok [P, Q] menjadi Q terlebih dahulu.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-10',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (Denah Meja Rapat Dua Baris Berhadapan · FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Penataan Spasial 2 Baris x 3 Kursi Berhadapan (Utara vs Selatan)',
    mnemonic: 'Gambar Grid 2x3 (U1-U2-U3 di Atas, S1-S2-S3 di Bawah) -> Pasang Jangkar Ujung Barat Dulu!',
    type: 'mcq',
    prompt:
      'Enam pejabat pengawas (Alya, Bagus, Candra, Deni, Eka, dan Fajar) duduk mengitari meja rapat persegi panjang dengan dua baris saling berhadapan: Baris Utara (kursi U1, U2, U3 dari barat ke timur) dan Baris Selatan (kursi S1, S2, S3 dari barat ke timur), sehingga U1 berhadapan dengan S1, U2 dengan S2, dan U3 dengan S3.\nKetentuan posisi duduk:\n(1) Bagus duduk di kursi ujung barat Baris Utara (U1) dan berhadapan langsung dengan Candra.\n(2) Alya duduk di kursi tengah pada salah satu baris, namun tidak bersebelahan dengan Candra.\n(3) Fajar duduk tepat di sebelah timur Alya.\n(4) Deni duduk berhadapan langsung dengan Fajar.\nPejabat yang duduk berhadapan langsung dengan Alya dan pejabat yang duduk di kursi ujung timur Baris Selatan (S3) secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Deni dan Eka.' },
      { label: 'B', text: 'Fajar dan Deni.' },
      { label: 'C', text: 'Candra dan Fajar.' },
      { label: 'D', text: 'Eka dan Deni.' },
      { label: 'E', text: 'Eka dan Fajar.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Kunci U1=Bagus dan hadapannya S1=Candra. | Langkah 2: Alya di kursi tengah (U2 atau S2), tetapi S2 bersebelahan dengan Candra (S1) -> wajib U2=Alya! | Langkah 3: Timur Alya adalah U3=Fajar, hadapannya S3=Deni, dan sisa S2=Eka (berhadapan dengan Alya) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D (Eka dan Deni) adalah satu-satunya susunan yang memenuhi seluruh empat ketentuan denah meja rapat.\n\nKonsep Kunci: Pada denah dua baris berhadapan, kunci dulu pasangan kolom yang pasti, lalu eliminasi kursi tengah yang melanggar syarat larangan bersebelahan.\n\nLangkah Analisis:\n1. Dari ketentuan (1), kursi U1 ditempati Bagus dan kursi hadapannya S1 ditempati Candra.\n2. Ketentuan (2) menempatkan Alya di kursi tengah (U2 atau S2) tanpa bersebelahan dengan Candra (S1). Karena S2 bersebelahan langsung dengan S1, maka Alya wajib duduk di U2.\n3. Ketentuan (3) menempatkan Fajar tepat di sebelah timur Alya (U2), yaitu di kursi U3. Selanjutnya ketentuan (4) menempatkan Deni tepat berhadapan dengan Fajar (U3), yaitu di kursi S3.\n4. Satu-satunya kursi yang masih kosong adalah S2, sehingga Eka menempati S2 dan duduk berhadapan langsung dengan Alya (U2).\n\nAnalisis Opsi & Jebakan:\n- Opsi A menukar urutan pertanyaan antara posisi S2 (Eka) dan S3 (Deni).\n- Opsi B keliru membaca "sebelah timur Alya" (Fajar di U3) sebagai orang yang berhadapan dengan Alya.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-11',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis (Jadwal Piket 6 Hari & Jeda Wajib · FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Penjadwalan 6 Hari (Senin-Sabtu) dengan Jeda Minimal 3 Hari & Blok Terikat',
    mnemonic: 'Jeda Minimal 3 Hari di Antara I dan J => Selisih Hari >= 4 + Nanda > Joko Memaksa (Senin, Jumat)!',
    type: 'mcq',
    prompt:
      'Enam petugas posko siaga (Intan, Joko, Kartika, Lukman, Mira, dan Nanda) mendapat giliran piket masing-masing tepat satu hari dari Senin hingga Sabtu (hari ke-1 sampai hari ke-6) dengan aturan:\n(1) Di antara jadwal piket Intan dan Joko wajib terdapat jeda minimal 3 hari petugas lain (contohnya Senin dan Jumat), dengan Intan bertugas lebih awal daripada Joko.\n(2) Kartika bertugas tepat satu hari sebelum Lukman.\n(3) Mira bertugas pada hari Selasa.\n(4) Nanda bertugas lebih akhir daripada Joko.\nPetugas yang melaksanakan piket pada hari Kamis dan hari Sabtu secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Lukman dan Nanda.' },
      { label: 'B', text: 'Kartika dan Nanda.' },
      { label: 'C', text: 'Lukman dan Joko.' },
      { label: 'D', text: 'Kartika dan Joko.' },
      { label: 'E', text: 'Mira dan Nanda.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Jeda minimal 3 hari penuh di antara Intan < Joko berarti J - I >= 4 -> kandidat (1,5), (1,6), atau (2,6). | Langkah 2: Karena Nanda > Joko, Joko tidak mungkin hari ke-6 (Sabtu) -> wajib Intan = Senin (1), Joko = Jumat (5), dan Nanda = Sabtu (6)! | Langkah 3: Selasa = Mira, sehingga blok [Kartika, Lukman] mengisi Rabu (3) & Kamis (4) -> Kamis & Sabtu = Lukman dan Nanda -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A (Lukman dan Nanda) merupakan hasil penjadwalan tunggal yang konsisten dari Senin hingga Sabtu.\n\nKonsep Kunci: Aturan "jeda minimal 3 hari di antara dua petugas" dalam rentang 6 hari hanya menyediakan tiga pasangan hari, dan syarat satu orang lagi setelah petugas kedua langsung mengunci seluruh jadwal.\n\nLangkah Analisis:\n1. Beri nomor hari Senin = 1 hingga Sabtu = 6. Syarat (1) jeda minimal 3 hari penuh antara Intan (I) dan Joko (J) dengan I < J mensyaratkan J - I >= 4, sehingga pasangan (I, J) yang mungkin hanya (1, 5), (1, 6), atau (2, 6).\n2. Syarat (4) menyatakan Nanda lebih akhir daripada Joko (N > J), sehingga J <= 5. Dua kandidat dengan J = 6 gugur seketika, menyisakan Intan = Senin (1), Joko = Jumat (5), dan otomatis Nanda = Sabtu (6).\n3. Syarat (3) menempatkan Mira pada Selasa (2). Dua slot kosong tersisa adalah Rabu (3) dan Kamis (4), yang tepat diisi blok berurutan [Kartika, Lukman] sesuai syarat (2).\n4. Jadwal lengkap: Senin Intan, Selasa Mira, Rabu Kartika, Kamis Lukman, Jumat Joko, Sabtu Nanda.\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru menukar urutan Kartika dan Lukman pada hari Rabu dan Kamis.\n- Opsi C dan D lupa syarat (4) yang menempatkan Nanda setelah Joko.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== NUMERIK: BERHITUNG CEPAT (3 SOAL: 12..14) ========================
  {
    id: 's5-tiu-12',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Berhitung Cepat Pecahan Campuran & Distributif (FR 2024-2025)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: S5_FR_YEAR,
    patternName: 'Faktorisasi Distributif Pecahan Campuran (a x b + a x c)',
    mnemonic: 'Keluarkan Faktor Kembar (3 3/4) -> (17 + 23) = 40 -> Bagi 4 Langsung Habis!',
    type: 'mcq',
    prompt: 'Hasil dari (3 3/4) x 17 + (3 3/4) x 23 - (2 1/2) x 16 adalah:',
    options: [
      { label: 'A', text: '90' },
      { label: 'B', text: '95' },
      { label: 'C', text: '100' },
      { label: 'D', text: '105' },
      { label: 'E', text: '110' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Faktorkan suku kembar: (3 3/4) x (17 + 23) = (15/4) x 40 = 15 x 10 = 150. | Langkah 2: Hitung pengurang: (2 1/2) x 16 = (5/2) x 16 = 5 x 8 = 40. | Langkah 3: 150 - 40 = 110 -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E (110) dapat dihitung cepat dalam 10 detik memakai sifat distributif tanpa mengalikan desimal satu per satu.\n\nKonsep Kunci: Sifat distributif a x b + a x c = a x (b + c) mengubah perkalian pecahan yang rumit menjadi bilangan bulat kelipatan penyebut.\n\nLangkah Analisis:\n1. Kelompokkan dua suku pertama yang sama-sama memiliki faktor (3 3/4) = 15/4: (15/4) x (17 + 23) = (15/4) x 40.\n2. Sederhanakan 40 / 4 = 10, sehingga 15 x 10 = 150.\n3. Ubah (2 1/2) menjadi 5/2, lalu hitung (5/2) x 16 = 5 x 8 = 40.\n4. Kurangkan kedua hasil: 150 - 40 = 110.\n\nAnalisis Opsi & Jebakan:\n- Opsi C (100) sering muncul jika salah mengubah 2 1/2 menjadi pecahan biasa atau keliru menghitung 150 - 50.\n- Opsi A (90) muncul bila salah mengalikan 3 3/4 sebagai 13/4.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-13',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Berhitung Cepat Akar & Selisih Kuadrat Desimal (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Identitas Selisih Kuadrat (a^2 - b^2) = (a + b)(a - b) di Dalam Akar',
    mnemonic: 'Jangan Kuadratkan Manual -> Pecah (a+b)(a-b) = 24,3 x 2,7 = 8,1^2!',
    type: 'mcq',
    prompt: 'Nilai dari akar(13,5^2 - 10,8^2) + akar(0,0625) x 16 adalah:',
    options: [
      { label: 'A', text: '10,7' },
      { label: 'B', text: '11,5' },
      { label: 'C', text: '12,1' },
      { label: 'D', text: '12,9' },
      { label: 'E', text: '13,5' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Pakai a^2 - b^2 = (a+b)(a-b) -> (13,5 + 10,8)(13,5 - 10,8) = 24,3 x 2,7 = (8,1 x 3) x 2,7 = 8,1 x 8,1 -> akarnya 8,1. | Langkah 2: akar(0,0625) = 0,25, lalu 0,25 x 16 = 4. | Langkah 3: 8,1 + 4 = 12,1 -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C (12,1) diperoleh cepat dengan memfaktorkan selisih dua kuadrat dan membagi dua jumlah digit desimal di dalam akar.\n\nKonsep Kunci: Identitas selisih kuadrat a^2 - b^2 = (a + b)(a - b) serta sifat akar desimal 4 angka di belakang koma menghasilkan tepat 2 angka di belakang koma.\n\nLangkah Analisis:\n1. Faktorisasi di dalam akar pertama: 13,5^2 - 10,8^2 = (13,5 + 10,8)(13,5 - 10,8) = 24,3 x 2,7.\n2. Pecah 24,3 = 8,1 x 3 sehingga 24,3 x 2,7 = 8,1 x (3 x 2,7) = 8,1 x 8,1 = 8,1^2 (sekaligus merupakan tripel Pythagoras 3-4-5 dikali 2,7). Maka akar(8,1^2) = 8,1.\n3. Pada suku kedua, akar(0,0625) = akar(625/10.000) = 25/100 = 0,25, kemudian 0,25 x 16 = 4.\n4. Jumlahkan kedua suku: 8,1 + 4 = 12,1.\n\nAnalisis Opsi & Jebakan:\n- Opsi A (10,7) muncul jika peserta keliru menghitung akar(13,5^2 - 10,8^2) secara mentah menjadi 13,5 - 10,8 = 2,7 atau salah menggeser koma.\n- Opsi B (11,5) muncul bila salah menarik akar 65,61 menjadi 7,5.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-14',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Berhitung Cepat Eksponen & Pangkat Bulat (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Penyederhanaan Basis Prima (2 dan 3) pada Pembagian Eksponen',
    mnemonic: 'Ubah Semua ke Basis Prima 2 & 3 -> Kurangkan Pangkat Pembilang dan Penyebut',
    type: 'mcq',
    prompt: 'Bentuk paling sederhana dari operasi bilangan berpangkat (8^4 x 9^3) / (6^5 x 2^5) bernilai:',
    options: [
      { label: 'A', text: '6' },
      { label: 'B', text: '12' },
      { label: 'C', text: '18' },
      { label: 'D', text: '24' },
      { label: 'E', text: '36' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Ubah pembilang ke basis 2 & 3: 8^4 = 2^12 dan 9^3 = 3^6. | Langkah 2: Ubah penyebut: 6^5 x 2^5 = (2^5 x 3^5) x 2^5 = 2^10 x 3^5. | Langkah 3: Kurangkan pangkat: 2^(12-10) x 3^(6-5) = 2^2 x 3^1 = 4 x 3 = 12 -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B (12) didapat tanpa menghitung jutaan dengan menyatukan seluruh bilangan ke faktor prima 2 dan 3.\n\nKonsep Kunci: Gunakan sifat eksponen (a^m)^n = a^(m x n), (a x b)^n = a^n x b^n, serta a^m / a^n = a^(m - n).\n\nLangkah Analisis:\n1. Ubah pembilang: 8^4 = (2^3)^4 = 2^12 dan 9^3 = (3^2)^3 = 3^6, sehingga pembilang = 2^12 x 3^6.\n2. Ubah penyebut: 6^5 = (2 x 3)^5 = 2^5 x 3^5; dikalikan 2^5 menghasilkan 2^(5+5) x 3^5 = 2^10 x 3^5.\n3. Bagi pangkat pada basis sejenis: 2^(12 - 10) x 3^(6 - 5) = 2^2 x 3^1 = 4 x 3 = 12.\n\nAnalisis Opsi & Jebakan:\n- Opsi A (6) muncul bila lupa bahwa 8^4 = 2^12 (keliru menulis 2^11 atau 2^(3+4)).\n- Opsi D (24) muncul apabila lupa menjumlahkan pangkat 2^5 dari 6^5 dengan 2^5 di belakangnya.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== NUMERIK: DERET ANGKA (4 SOAL: 15..18) ========================
  {
    id: 's5-tiu-15',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Deret Operasi Bergantian (FR 2024-2025)',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: S5_FR_YEAR,
    patternName: 'Deret Operasi Bergantian (x2 lalu -3)',
    mnemonic: 'Gandakan Dua Kali lalu Kurangi Tiga Berulang: x2, -3, x2, -3',
    type: 'mcq',
    prompt:
      'Cermati pola perubahan angka: 8, 16, 13, 26, 23, 46, 43, ..., ...\nSepasang nilai yang melengkapi barisan tersebut secara tepat ialah:',
    options: [
      { label: 'A', text: '83 dan 80' },
      { label: 'B', text: '84 dan 81' },
      { label: 'C', text: '86 dan 89' },
      { label: 'D', text: '86 dan 83' },
      { label: 'E', text: '88 dan 85' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Cek pola bergantian antarsuku: 8 (x2) 16 (-3) 13 (x2) 26 (-3) 23 (x2) 46 (-3) 43. | Langkah 2: Giliran berikutnya adalah x2 lalu -3 -> 43 x 2 = 86, lalu 86 - 3 = 83 -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D (86 dan 83) konsisten mengikuti pola operasi bergantian x2 dan -3 (sekaligus terkonfirmasi oleh pola dua larik beda geometri).\n\nKonsep Kunci: Deret yang naik-turun secara ritmis biasanya dibentuk oleh sepasang operasi bergantian antarsuku berdekatan.\n\nLangkah Analisis:\n1. Hubungan antarsuku berurutan: 8 x 2 = 16, 16 - 3 = 13, 13 x 2 = 26, 26 - 3 = 23, 23 x 2 = 46, 46 - 3 = 43.\n2. Karena langkah terakhir adalah -3, operasi berikutnya adalah x2: 43 x 2 = 86.\n3. Operasi selanjutnya kembali -3: 86 - 3 = 83 (verifikasi larik ganjil 8, 13, 23, 43, 83 memiliki selisih +5, +10, +20, +40).\n\nAnalisis Opsi & Jebakan:\n- Opsi C (86 dan 89) keliru menambahkan +3 padahal pola pengurangan adalah -3.\n- Opsi A (83 dan 80) terbalik urutan suku ke-8 dan ke-9.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-16',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Deret Tiga Larik Sejajar (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Deret 3 Larik Sejajar Independen (+4, -5, x2)',
    mnemonic: 'Suku Panjang (9 Angka) & Loncat-Loncat => Lompat 3! Larik 1 (+4), Larik 2 (-5), Larik 3 (x2)',
    type: 'mcq',
    prompt:
      'Perhatikan susunan angka berselang berikut: 8, 45, 3, 12, 40, 6, 16, 35, 12, ..., ...\nAngka ke-10 dan ke-11 yang melanjutkan pola itu adalah:',
    options: [
      { label: 'A', text: '20 dan 30' },
      { label: 'B', text: '20 dan 24' },
      { label: 'C', text: '24 dan 30' },
      { label: 'D', text: '18 dan 30' },
      { label: 'E', text: '20 dan 32' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Pisah menjadi 3 larik (loncat 3). Larik 1 (suku 1,4,7,10): 8, 12, 16 -> +4 = 20. | Langkah 2: Larik 2 (suku 2,5,8,11): 45, 40, 35 -> -5 = 30. | Langkah 3: Dua suku yang diminta adalah suku ke-10 dan ke-11 = 20 dan 30 -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A (20 dan 30) berasal dari lanjutan Larik 1 (suku ke-10) dan Larik 2 (suku ke-11) secara tepat.\n\nKonsep Kunci: Deret panjang dengan fluktuasi ekstrem berulang setiap 3 angka menandakan tiga sub-barisan independen yang disisipkan sejajar.\n\nLangkah Analisis:\n1. Larik 1 (indeks 1, 4, 7, 10): 8, 12, 16 (pola konstan +4) -> suku ke-10 = 16 + 4 = 20.\n2. Larik 2 (indeks 2, 5, 8, 11): 45, 40, 35 (pola konstan -5) -> suku ke-11 = 35 - 5 = 30.\n3. Larik 3 (indeks 3, 6, 9, 12): 3, 6, 12 (pola x2) -> baru muncul kembali pada suku ke-12 (24), bukan ke-10 maupun ke-11.\n\nAnalisis Opsi & Jebakan:\n- Opsi B dan C menjebak peserta yang memasukkan suku ke-12 milik Larik 3 (24) ke salah satu kotak kosong.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-17',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Deret Selisih Bilangan Prima Berangkai (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Deret Selisih Bilangan Prima (+2, +3, +5, +7, +11, +13, +17)',
    mnemonic: 'Beda Lompat +7 ke +11 (9 Lewat!) = Fix Bilangan Prima -> Setelah +13 Wajib +17 (Bukan +15!)',
    type: 'mcq',
    prompt:
      'Amati lonjakan selisih pada barisan: 14, 16, 19, 24, 31, 42, ..., ...\nDua suku lanjutan yang sesuai dengan kaidah barisan di atas ialah:',
    options: [
      { label: 'A', text: '53 dan 68' },
      { label: 'B', text: '55 dan 70' },
      { label: 'C', text: '57 dan 74' },
      { label: 'D', text: '54 dan 71' },
      { label: 'E', text: '55 dan 72' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Hitung beda antarsuku: +2, +3, +5, +7, +11 (bilangan prima, angka 9 dilewati!). | Langkah 2: Dua bilangan prima berikutnya adalah +13 dan +17 (ingat 15 = 3 x 5 bukan prima!). | Langkah 3: 42 + 13 = 55 dan 55 + 17 = 72 -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E (55 dan 72) mengikuti pola penambahan deret bilangan prima berurutan tanpa terkecoh bilangan ganjil komposit 15.\n\nKonsep Kunci: Bilangan prima berurutan adalah 2, 3, 5, 7, 11, 13, 17, 19; angka 9 dan 15 bukan bilangan prima karena habis dibagi 3.\n\nLangkah Analisis:\n1. Selisih antarsuku berturut-turut: 16 - 14 = 2, 19 - 16 = 3, 24 - 19 = 5, 31 - 24 = 7, dan 42 - 31 = 11.\n2. Terlewatinya angka 9 setelah 7 memastikan pola selisih adalah bilangan prima, bukan bilangan ganjil biasa.\n3. Dua bilangan prima sesudah 11 adalah 13 dan 17 -> suku ke-7 = 42 + 13 = 55 dan suku ke-8 = 55 + 17 = 72.\n\nAnalisis Opsi & Jebakan:\n- Opsi B (55 dan 70) adalah jebakan paling sering: peserta benar pada +13, tetapi keliru menambah +15 (bukan prima) pada langkah terakhir.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-18',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Deret Pangkat Tiga Modifikasi (FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Deret Kubik Modifikasi (Un = n^3 - n)',
    mnemonic: 'Dekat 1, 8, 27, 64, 125, 216 Tapi Kurang n? Itu n^3 - n -> 7^3 - 7 = 343 - 7 = 336!',
    type: 'mcq',
    prompt:
      'Selidiki pola pertumbuhan kubik pada susunan angka 0, 6, 24, 60, 120, 210, ...\nNilai tunggal yang menempati suku ketujuh ialah:',
    options: [
      { label: 'A', text: '318' },
      { label: 'B', text: '324' },
      { label: 'C', text: '336' },
      { label: 'D', text: '343' },
      { label: 'E', text: '350' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Bandingkan tiap suku dengan bilangan kubik n^3 (1, 8, 27, 64, 125, 216): selalu kurang tepat n (1-1=0, 8-2=6, 27-3=24, 64-4=60, 125-5=120, 216-6=210). | Langkah 2: Suku ke-7 = 7^3 - 7 = 343 - 7 = 336 -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C (336) memenuhi rumus eksplisit Un = n^3 - n sekaligus konsisten dengan metode selisih bertingkat orde-3.\n\nKonsep Kunci: Deret kubik modifikasi n^3 - n = (n - 1) x n x (n + 1) selalu menghasilkan selisih tingkat ketiga yang konstan sebesar 6.\n\nLangkah Analisis:\n1. Cocokkan setiap suku dengan n^3 - n: n=1 -> 1 - 1 = 0; n=2 -> 8 - 2 = 6; n=3 -> 27 - 3 = 24; n=4 -> 64 - 4 = 60; n=5 -> 125 - 5 = 120; n=6 -> 216 - 6 = 210.\n2. Untuk suku ke-7 (n = 7): 7^3 - 7 = 343 - 7 = 336 (setara pula dengan 6 x 7 x 8 = 336).\n3. Verifikasi lewat beda bertingkat: beda tingkat-1 adalah 6, 18, 36, 60, 90; beda tingkat-2 adalah 12, 18, 24, 30 (naik +6); maka beda tingkat-2 berikutnya 36, beda tingkat-1 berikutnya 90 + 36 = 126, dan 210 + 126 = 336.\n\nAnalisis Opsi & Jebakan:\n- Opsi D (343) adalah nilai murni 7^3 yang lupa dikurangi 7.\n- Opsi E (350) keliru menggunakan rumus 7^3 + 7.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== NUMERIK: PERBANDINGAN KUANTITATIF 2026 (4 SOAL: 19..22) ========================
  {
    id: 's5-tiu-19',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif Syarat Kuadrat (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Perbandingan Kuantitatif Persamaan Kuadrat Dua Akar (+ dan -)',
    mnemonic: 'Pangkat Genap Tanpa Syarat x > 0 Selalu Punya 2 Akar (+ dan -) -> Uji Keduanya!',
    type: 'mcq',
    prompt:
      'Diketahui x adalah bilangan real yang memenuhi persamaan (x - 1)^2 = 49, sedangkan y = 6. Hubungan kuantitatif yang paling tepat antara x dan y adalah:',
    options: [
      { label: 'A', text: 'x > y' },
      { label: 'B', text: 'Hubungan x dan y tidak dapat ditentukan' },
      { label: 'C', text: 'x < y' },
      { label: 'D', text: 'x = y' },
      { label: 'E', text: 'x = 2y - 4' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Tarik akar dua tanda: x - 1 = +7 (diperoleh x = 8) ATAU x - 1 = -7 (diperoleh x = -6). | Langkah 2: Bandingkan dengan y = 6: jika x = 8 maka x > y, tetapi jika x = -6 maka x < y. | Langkah 3: Karena dua ketidaksamaan berlawanan sama-sama sah, hubungan tidak dapat ditentukan -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B tepat karena persamaan kuadrat tanpa pembatasan tanda menghasilkan dua nilai x real yang berada di kedua sisi nilai y = 6.\n\nKonsep Kunci: Untuk persamaan u^2 = k (dengan k > 0), solusi real selalu berjumlah dua, yaitu u = +akar(k) dan u = -akar(k).\n\nLangkah Analisis:\n1. Dari (x - 1)^2 = 49, tarik akar kuadrat dengan tanda positif dan negatif: x - 1 = 7 atau x - 1 = -7.\n2. Solusi pertama memberi x = 8 (lebih besar dari y = 6, sehingga x > y).\n3. Solusi kedua memberi x = -6 (lebih kecil dari y = 6, sehingga x < y).\n4. Karena tidak ada syarat tambahan seperti x > 0, hubungan tunggal antara x dan y tidak dapat dipastikan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A (x > y) adalah jebakan paling umum bagi peserta yang hanya mengambil akar positif x - 1 = +7.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-20',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif Rata-Rata Berbobot (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Perbandingan Kuantitatif Rata-Rata Gabungan 2 Kelompok Berbeda Bobot',
    mnemonic: 'Bobot Kelompok Lebih Besar Menarik Rata-Rata Gabungan ke Arahnya (18 Orang di 75 -> P < 80!)',
    type: 'mcq',
    prompt:
      'Dalam asesmen analis kebijakan, Kelompok Alpha beranggotakan 12 peserta dengan rata-rata skor 85, sedangkan Kelompok Beta beranggotakan 18 peserta dengan rata-rata skor 75. Jika P menyatakan rata-rata gabungan seluruh peserta kedua kelompok dan Q = 80, manakah hubungan kuantitatif yang benar antara P dan Q?',
    options: [
      { label: 'A', text: 'P > Q' },
      { label: 'B', text: 'P = Q' },
      { label: 'C', text: 'P = Q + 1' },
      { label: 'D', text: 'P < Q' },
      { label: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Titik tengah mentah (85 + 75)/2 = 80 (= Q). | Langkah 2: Karena anggota Kelompok Beta (18 orang, skor 75) lebih banyak daripada Alpha (12 orang, skor 85), rata-rata gabungan pasti tertarik ke bawah 80 (tepatnya (2x85 + 3x75)/5 = 79). | Langkah 3: P = 79 < 80 = Q -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D (P < Q) benar karena rata-rata gabungan bernilai 79, lebih kecil daripada Q = 80.\n\nKonsep Kunci: Rata-rata gabungan dua kelompok merupakan rata-rata berbobot berdasarkan jumlah anggota; nilainya selalu lebih dekat ke rata-rata kelompok yang jumlah pesertanya lebih besar.\n\nLangkah Analisis:\n1. Sederhanakan perbandingan jumlah anggota Alpha : Beta = 12 : 18 = 2 : 3.\n2. Hitung rata-rata berbobot P = (2 x 85 + 3 x 75) / (2 + 3) = (170 + 225) / 5 = 395 / 5 = 79 (cek total langsung: (1.020 + 1.350) / 30 = 2.370 / 30 = 79).\n3. Bandingkan P = 79 terhadap Q = 80 -> diperoleh P < Q.\n\nAnalisis Opsi & Jebakan:\n- Opsi B (P = Q) menjebak peserta yang merata-ratakan dua skor secara mentah (85 + 75)/2 = 80 tanpa memperhitungkan bobot 12 vs 18 peserta.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-21',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif Tabel 3 Indikator 2026 (Update 2026)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Perbandingan Kuantitatif P vs Q dari Indikator Produktivitas Tabel',
    mnemonic: 'Produktivitas = Total Berkas / (Verifikator x Hari Kerja) -> Coret Angka Dulu!',
    type: 'mcq',
    prompt:
      'Tabel evaluasi produktivitas tiga unit pelayanan perizinan semester pertama 2026 mencatat data berikut:\n- Unit Nusantara: 360 berkas tuntas oleh 15 verifikator dalam 6 hari kerja.\n- Unit Maritim: 540 berkas tuntas oleh 18 verifikator dalam 10 hari kerja.\n- Unit Khatulistiwa: 420 berkas tuntas oleh 12 verifikator dalam 7 hari kerja.\nJika P adalah rata-rata berkas tuntas per verifikator per hari pada Unit Khatulistiwa, dan Q adalah rata-rata berkas tuntas per verifikator per hari pada Unit Nusantara, manakah hubungan kuantitatif yang benar antara P dan Q?',
    options: [
      { label: 'A', text: 'P > Q' },
      { label: 'B', text: 'P < Q' },
      { label: 'C', text: 'P = Q' },
      { label: 'D', text: '2P = 3Q' },
      { label: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: P (Khatulistiwa) = 420 / (12 x 7) = 420 / 84 = 5 berkas/orang/hari. | Langkah 2: Q (Nusantara) = 360 / (15 x 6) = 360 / 90 = 4 berkas/orang/hari. | Langkah 3: 5 > 4 -> P > Q -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A (P > Q) benar karena produktivitas harian per verifikator Unit Khatulistiwa (5 berkas) lebih tinggi daripada Unit Nusantara (4 berkas).\n\nKonsep Kunci: Untuk membandingkan produktivitas antarunit yang berbeda tenaga dan durasi kerja, bagi total keluaran dengan hasil kali (jumlah petugas x jumlah hari kerja).\n\nLangkah Analisis:\n1. Hitung P (Unit Khatulistiwa): 420 / (12 x 7) = 420 / 84 = 5 berkas per verifikator per hari.\n2. Hitung Q (Unit Nusantara): 360 / (15 x 6) = 360 / 90 = 4 berkas per verifikator per hari (Unit Maritim sebesar 540 / 180 = 3 berfungsi sebagai data pembanding).\n3. Bandingkan P = 5 dengan Q = 4 -> terbukti P > Q.\n\nAnalisis Opsi & Jebakan:\n- Opsi D (2P = 3Q) bernilai salah karena 2(5) = 10 tidak sama dengan 3(4) = 12.\n- Opsi B muncul jika peserta keliru membagi berkas dengan jumlah hari saja tanpa membagi jumlah verifikator.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-22',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif Kecukupan Data (Update 2026)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Kecukupan Data 2 Pernyataan: Kuadrat Sempurna Berakar Tunggal',
    mnemonic: 'Jangan Asal Gabung (1)+(2) -> Cek Diskriminan Persamaan Kuadrat! (m - 5)^2 = 0 Cuma 1 Akar!',
    type: 'mcq',
    prompt:
      'Diberikan suatu bilangan bulat positif m. Berapakah nilai tunggal m?\nTentukan kecukupan dua informasi di bawah ini untuk menemukan nilai m secara pasti:\n(1) m merupakan bilangan prima kurang dari sepuluh.\n(2) m^2 - 10m + 25 = 0.',
    options: [
      {
        label: 'A',
        text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
      },
      {
        label: 'B',
        text: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
      },
      {
        label: 'C',
        text: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
      },
      {
        label: 'D',
        text: 'Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup.',
      },
      {
        label: 'E',
        text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Uji (1) saja: bilangan prima < 10 adalah {2, 3, 5, 7} -> masih 4 nilai, BELUM cukup. | Langkah 2: Uji (2) saja: m^2 - 10m + 25 = (m - 5)^2 = 0 -> akar tunggal m = 5 (unik!) -> SUDAH cukup! | Langkah 3: Hanya pernyataan (2) saja yang cukup -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat karena pernyataan (2) membentuk kuadrat sempurna dengan satu solusi tunggal m = 5, sedangkan pernyataan (1) menyisakan empat kandidat.\n\nKonsep Kunci: Pada soal Kecukupan Data (Data Sufficiency), sebuah pernyataan dianggap cukup hanya jika menghasilkan tepat satu nilai unik; tidak semua persamaan kuadrat memiliki dua akar berbeda.\n\nLangkah Analisis:\n1. Evaluasi pernyataan (1) secara mandiri: bilangan prima di bawah 10 adalah 2, 3, 5, dan 7. Karena ada empat kemungkinan nilai m, pernyataan (1) saja tidak cukup.\n2. Evaluasi pernyataan (2) secara mandiri: faktorkan m^2 - 10m + 25 = (m - 5)^2 = 0 (diskriminan D = 100 - 100 = 0), yang memberikan tepat satu solusi unik m = 5.\n3. Karena m = 5 sudah terkunci tunggal tanpa bantuan pernyataan (1), pernyataan (2) saja cukup.\n\nAnalisis Opsi & Jebakan:\n- Opsi B adalah jebakan terbesar: peserta mengira setiap persamaan kuadrat pasti memiliki 2 akar sehingga merasa perlu menggabungkannya dengan pernyataan (1).',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== NUMERIK: SOAL CERITA (4 SOAL: 23..26) ========================
  {
    id: 's5-tiu-23',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Gabungan Kerja 3 Mesin (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Laju Kerja Gabungan 3 Mesin dengan Penghentian di Tengah Proses',
    mnemonic: 'Pakai KPK (12,15,20) = 60 Unit Kerja -> Hitung Sisa Unit Lalu Bagi Laju (A + B)!',
    type: 'mcq',
    prompt:
      'Unit percetakan dokumen memiliki tiga mesin berkecepatan berbeda untuk menuntaskan satu paket penuh modul pelatihan. Jika beroperasi sendiri-sendiri, Mesin A tuntas dalam 12 jam, Mesin B dalam 15 jam, dan Mesin C dalam 20 jam. Ketiga mesin dinyalakan serentak selama 2 jam pertama, lalu Mesin C dimatikan karena gangguan sementara Mesin A dan Mesin B terus bekerja hingga selesai. Berapa jam LAGI waktu yang dibutuhkan Mesin A dan Mesin B untuk menuntaskan sisa pekerjaan tersebut?',
    options: [
      { label: 'A', text: '2,5 jam' },
      { label: 'B', text: '3 jam' },
      { label: 'C', text: '5 jam' },
      { label: 'D', text: '6 jam' },
      { label: 'E', text: '4 jam' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Misalkan total beban = KPK(12, 15, 20) = 60 unit -> laju A = 5, B = 4, C = 3 unit/jam. | Langkah 2: Selama 2 jam bertiga = 2 x (5+4+3) = 24 unit -> sisa = 60 - 24 = 36 unit. | Langkah 3: Laju A + B = 5 + 4 = 9 unit/jam -> waktu sisa = 36 / 9 = 4 jam -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E (4 jam) adalah waktu tambahan yang diperlukan Mesin A dan Mesin B untuk menyelesaikan sisa 3/5 paket modul.\n\nKonsep Kunci: Metode KPK (Kelipatan Persekutuan Terkecil) mengubah penjumlahan pecahan laju kerja (1/t1 + 1/t2 + 1/t3) menjadi bilangan bulat yang bebas salah hitung.\n\nLangkah Analisis:\n1. Tetapkan total beban kerja = KPK(12, 15, 20) = 60 unit. Diperoleh laju Mesin A = 60/12 = 5 unit/jam, Mesin B = 60/15 = 4 unit/jam, dan Mesin C = 60/20 = 3 unit/jam.\n2. Dalam 2 jam pertama bersama-sama, total keluaran = 2 x (5 + 4 + 3) = 2 x 12 = 24 unit, sehingga sisa pekerjaan = 60 - 24 = 36 unit.\n3. Setelah Mesin C berhenti, laju gabungan A dan B = 5 + 4 = 9 unit/jam, sehingga waktu tambahan = 36 / 9 = 4 jam.\n\nAnalisis Opsi & Jebakan:\n- Opsi D (6 jam) adalah jebakan membaca soal kurang teliti: 2 + 4 = 6 jam merupakan total durasi sejak awal, bukan waktu tambahan ("berapa jam lagi").',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-24',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Perbandingan Umur 3 Orang (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Sistem Persamaan Linier Umur 3 Orang pada Dua Titik Waktu',
    mnemonic: 'Samakan Titik Waktu Dulu: 5 Tahun Lalu Jumlah Umur 2 Orang Turun 2 x 5 = 10 Tahun!',
    type: 'mcq',
    prompt:
      'Lima tahun silam, rasio usia Raka terhadap Sinta sebesar 3 : 4. Pada tahun berjalan, total usia Raka dan Sinta genap 45 tahun. Adapun tiga tahun mendatang, usia Tono setara tepat 3/4 dari usia Sinta kala itu. Berapa tahun usia Tono sekarang?',
    options: [
      { label: 'A', text: '16 tahun' },
      { label: 'B', text: '18 tahun' },
      { label: 'C', text: '20 tahun' },
      { label: 'D', text: '21 tahun' },
      { label: 'E', text: '24 tahun' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: 5 tahun lalu, jumlah umur Raka + Sinta = 45 - 10 = 35 tahun; rasio 3 : 4 (7 bagian) -> 1 bagian = 5 tahun -> Sinta 5 tahun lalu = 20, sekarang Sinta = 25 tahun. | Langkah 2: 3 tahun lagi Sinta = 28 tahun -> Tono 3 tahun lagi = (3/4) x 28 = 21 tahun. | Langkah 3: Umur Tono sekarang = 21 - 3 = 18 tahun -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B (18 tahun) diperoleh dengan menyinkronkan setiap perbandingan pada titik waktunya masing-masing sebelum menarik umur Tono ke masa sekarang.\n\nKonsep Kunci: Ketika mundur k tahun, jumlah umur dua orang berkurang 2k tahun; setelah menemukan umur masa depan (t + 3), jangan lupa mengurangkan 3 untuk kembali ke umur saat ini.\n\nLangkah Analisis:\n1. Jumlah umur Raka dan Sinta saat ini = 45 tahun, sehingga 5 tahun yang lalu jumlah umur keduanya = 45 - (2 x 5) = 35 tahun.\n2. Rasio 5 tahun lalu adalah 3 : 4 (total 7 bagian), maka 1 bagian = 35 / 7 = 5 tahun. Umur Sinta 5 tahun lalu = 4 x 5 = 20 tahun, sehingga umur Sinta saat ini = 20 + 5 = 25 tahun (dan Raka = 20 tahun).\n3. Tiga tahun yang akan datang, umur Sinta = 25 + 3 = 28 tahun, sehingga umur Tono tiga tahun lagi = (3/4) x 28 = 21 tahun.\n4. Tarik kembali 3 tahun ke masa kini: umur Tono saat ini = 21 - 3 = 18 tahun.\n\nAnalisis Opsi & Jebakan:\n- Opsi D (21 tahun) adalah jebakan klasik lupa mengurangkan 3 tahun dari umur Tono tiga tahun yang akan datang.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-25',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Campuran Persentase Biji Kopi (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Aligasi / Rata-Rata Gabungan Konsentrasi Campuran',
    mnemonic: 'Selisih Silang Terhadap Target 1,6%: Arabika (0,4) vs Robusta (0,6) -> Balik Rasio Jadi 3 : 2!',
    type: 'mcq',
    prompt:
      'Sebuah koperasi eksportir meracik tepat 40 kg campuran biji kopi dari dua pasokan utama: Kopi Arabika Gayo berkadar kafein 1,2% dan Kopi Robusta Lampung berkadar kafein 2,2%. Jika campuran 40 kg tersebut menghasilkan kadar kafein rata-rata 1,6%, berapa kilogram Kopi Robusta Lampung yang digunakan dalam racikan itu?',
    options: [
      { label: 'A', text: '12 kg' },
      { label: 'B', text: '14 kg' },
      { label: 'C', text: '18 kg' },
      { label: 'D', text: '16 kg' },
      { label: 'E', text: '24 kg' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Pakai metode silang terhadap target 1,6%: selisih Arabika = |1,6 - 1,2| = 0,4; selisih Robusta = |2,2 - 1,6| = 0,6. | Langkah 2: Balik rasionya: Massa Arabika : Robusta = 0,6 : 0,4 = 3 : 2 (total 5 bagian). | Langkah 3: Massa Robusta = (2/5) x 40 = 16 kg -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D (16 kg) tepat memenuhi persamaan kesetimbangan kadar kafein campuran 1,6% pada total massa 40 kg.\n\nKonsep Kunci: Pada pencampuran dua konsentrasi C1 dan C2 menuju target Ct, perbandingan massa m1 : m2 selalu berbanding terbalik dengan jarak konsentrasinya: |C2 - Ct| : |Ct - C1|.\n\nLangkah Analisis:\n1. Misalkan massa Robusta = r kg dan massa Arabika = (40 - r) kg.\n2. Susun persamaan total kafein: 1,2%(40 - r) + 2,2%(r) = 1,6%(40).\n3. Hilangkan persen dan kalikan kedua ruas dengan 10: 12(40 - r) + 22r = 16 x 40 -> 480 + 10r = 640 -> 10r = 160 -> r = 16 kg.\n4. Verifikasi: Arabika 24 kg (0,288 kg kafein) + Robusta 16 kg (0,352 kg kafein) = 0,640 kg / 40 kg = 1,6%.\n\nAnalisis Opsi & Jebakan:\n- Opsi E (24 kg) adalah massa Kopi Arabika, jebakan bagi peserta yang tidak membalik rasio silang atau keliru membaca jenis kopi yang ditanyakan.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-26',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Numerik · Soal Cerita Peluang & Pemilihan Tim Bersyarat (FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Kaidah Pencacahan & Peluang Pembentukan Tim Pengawasan',
    mnemonic: 'Peluang Tim = [C(5,2) x C(4,1)] / C(9,3) = (10 x 4) / 84 = 10/21',
    type: 'mcq',
    prompt:
      'Inspektorat daerah akan membentuk tim pengawasan mendadak beranggotakan 3 orang yang dipilih secara acak dari 5 auditor senior dan 4 auditor muda (total 9 auditor). Berapakah peluang bahwa tim yang terbentuk memuat tepat 2 auditor senior dan 1 auditor muda?',
    options: [
      { label: 'A', text: '10/21' },
      { label: 'B', text: '5/14' },
      { label: 'C', text: '15/28' },
      { label: 'D', text: '5/21' },
      { label: 'E', text: '11/21' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Ruang sampel memilih 3 dari 9 orang: C(9,3) = (9 x 8 x 7) / 6 = 84. | Langkah 2: Banyak cara 2 senior dan 1 muda: C(5,2) x C(4,1) = 10 x 4 = 40. | Langkah 3: Peluang = 40 / 84 = 10/21 (bagi 4) -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A (10/21) adalah rasio antara banyak susunan tim yang memenuhi kuota (40 cara) dan seluruh kemungkinan pembentukan tim 3 orang (84 cara).\n\nKonsep Kunci: Karena pemilihan anggota tim tanpa jabatan khusus tidak memperhatikan urutan, gunakan kaidah pencacahan C(n, r) = n! / (r!(n - r)!) pada pembilang dan penyebut.\n\nLangkah Analisis:\n1. Hitung total ruang sampel n(S) memilih 3 orang dari 9 auditor: C(9, 3) = (9 x 8 x 7) / (3 x 2 x 1) = 3 x 4 x 7 = 84 cara.\n2. Hitung cara memilih 2 auditor senior dari 5 orang: C(5, 2) = (5 x 4) / 2 = 10 cara, dan 1 auditor muda dari 4 orang: C(4, 1) = 4 cara.\n3. Dengan aturan perkalian, kejadian yang diharapkan n(A) = 10 x 4 = 40 cara.\n4. Peluang P(A) = 40 / 84; sederhanakan dengan membagi pembilang dan penyebut oleh 4 menjadi 10/21.\n\nAnalisis Opsi & Jebakan:\n- Opsi D (5/21) muncul jika peserta lupa mengalikan dua hasil pencacahan atau keliru menghitung C(5, 2) menjadi 5.\n- Opsi B (5/14 = 30/84) adalah peluang untuk kebalikannya (1 senior dan 2 muda).',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== FIGURAL: ANALOGI (3 SOAL: 27..29 · OPSI GAMBAR SVG) ========================
  {
    id: 's5-tiu-27',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural Poligon Bintang Bersarang (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Analogi Figural 3 Perubahan: Tukar Bangun Luar-Dalam + Inversi Isi + Pindah Titik',
    mnemonic: 'Luar <-> Dalam Tukar | Isi Biru <-> Putih Tukar | Titik Merah Pindah Pusat <-> Sudut Luar',
    type: 'mcq',
    svgFigure: S5_ANALOGY_1_SVG,
    prompt:
      'Bandingkan perubahan bangun poligon dan bintang bersarang antara kotak pertama ke kotak kedua pada panel di atas. Terapkan kaidah identik pada kotak ketiga untuk menemukan gambar pengganti simbol (?):',
    options: [
      {
        label: 'A',
        text: 'Bintang lima putih di luar, segilima biru di dalam, titik merah di sudut luar kanan atas.',
        svgFigure: optNestedStarPoly('star5', 'pentagon', false, true, 'outside', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Bintang lima biru di luar, segilima putih di dalam, titik merah di pusat dalam.',
        svgFigure: optNestedStarPoly('star5', 'pentagon', true, false, 'inside', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Bintang lima putih di luar, segilima biru di dalam, titik merah di pusat dalam.',
        svgFigure: optNestedStarPoly('star5', 'pentagon', false, true, 'inside', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Segilima putih di luar, bintang lima biru di dalam, titik merah di pusat dalam.',
        svgFigure: optNestedStarPoly('pentagon', 'star5', false, true, 'inside', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Bintang empat putih di luar, segilima biru di dalam, titik merah di pusat dalam.',
        svgFigure: optNestedStarPoly('star4', 'pentagon', false, true, 'inside', 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Bentuk luar dan dalam bertukar -> segilima luar & bintang-5 dalam berubah jadi bintang-5 luar & segilima dalam (coret Opsi D dan E). | Langkah 2: Warna isi berbalik -> luar biru menjadi putih, dalam putih menjadi biru (coret Opsi B). | Langkah 3: Titik merah berpindah luar -> masuk ke pusat dalam (coret Opsi A) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C tepat menerapkan tiga aturan transformasi serentak dari pasangan gambar pertama ke kotak ketiga.\n\nKonsep Kunci: Pada analogi figural bangun bersarang, pecah perubahan menjadi tiga lapis terpisah: pertukaran geometri luar-dalam, inversi warna isi, dan perpindahan penanda titik.\n\nLangkah Analisis:\n1. Pada pasangan pertama, segienam (luar) dan bintang empat (dalam) bertukar posisi menjadi bintang empat (luar) dan segienam (dalam). Maka pada kotak ketiga, segilima (luar) dan bintang lima (dalam) bertukar menjadi bintang lima (luar) dan segilima (dalam).\n2. Warna isi bertukar kebalikan: luar kosong + dalam biru berubah menjadi luar biru + dalam kosong; maka kotak ketiga (luar biru + dalam kosong) berbalik menjadi luar kosong (putih) + dalam biru.\n3. Titik merah mengalami inversi ruang: dari pusat dalam berpindah ke sudut luar kanan atas, sehingga dari sudut luar pada kotak ketiga berpindah masuk tepat ke pusat dalam.\n\nAnalisis Opsi & Jebakan:\n- Opsi A lupa memindahkan titik merah dari luar ke pusat dalam.\n- Opsi B lupa membalik warna isi luar-dalam, sedangkan Opsi D lupa menukar bentuk segilima dan bintang lima.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-28',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural Refleksi Busur & Bilah Arsiran (FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Analogi Figural: Refleksi Vertikal (Atas-Bawah) + Geser Bilah Arsiran +1 Kanan',
    mnemonic: 'Cermin Mendatar Balik Atas-Bawah (Kiri/Kanan Titik TETAP!) | Bilah Arsiran Geser +1 Kanan',
    type: 'mcq',
    svgFigure: S5_ANALOGY_2_SVG,
    prompt:
      'Analisis pencerminan lengkung busur beserta pergeseran petak berarsir di bilah bawah pasangan pertama. Manakah visualisasi yang selaras bagi kotak keempat bertanda (?):',
    options: [
      {
        label: 'A',
        text: 'Busur merah melengkung ke atas dengan titik ujung di kiri dan bilah arsiran di petak kanan.',
        svgFigure: optArcHatchBar('up', 'left', '#A62626', 2, 's5-q28-optA', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Busur merah melengkung ke bawah dengan titik ujung di kanan dan bilah arsiran di petak kanan.',
        svgFigure: optArcHatchBar('down', 'right', '#A62626', 2, 's5-q28-optB', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Busur merah melengkung ke atas dengan titik ujung di kanan dan bilah arsiran di petak kiri.',
        svgFigure: optArcHatchBar('up', 'right', '#A62626', 0, 's5-q28-optC', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Busur merah melengkung ke atas dengan titik ujung di kanan dan bilah arsiran di petak tengah.',
        svgFigure: optArcHatchBar('up', 'right', '#A62626', 1, 's5-q28-optD', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Busur merah melengkung ke atas dengan titik ujung di kanan dan bilah arsiran di petak kanan.',
        svgFigure: optArcHatchBar('up', 'right', '#A62626', 2, 's5-q28-optE', 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Busur mengalami refleksi vertikal (atas <-> bawah) tanpa menukar sisi kiri-kanan titik ujung -> mangkuk bawah bertitik kanan menjadi kubah atas bertitik kanan (coret Opsi A dan B). | Langkah 2: Kotak arsiran pada bilah bawah bergeser 1 petak ke kanan (kiri -> tengah, maka tengah -> kanan; coret Opsi C dan D). | Langkah 3: Jawaban tepat adalah Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat karena membalik lengkungan busur secara vertikal dengan mempertahankan sisi kanan titik ujung serta menggeser bilah arsiran satu petak ke kanan.\n\nKonsep Kunci: Refleksi vertikal terhadap sumbu horizontal hanya membalik koordinat atas-bawah dan tidak pernah memindahkan penanda dari sisi kanan ke sisi kiri (berbeda dengan rotasi 180 derajat).\n\nLangkah Analisis:\n1. Pada pasangan pertama, kurva busur biru melengkung ke atas dengan titik hitam di ujung kiri berubah menjadi melengkung ke bawah dengan titik hitam tetap di ujung kiri (refleksi vertikal murni).\n2. Diterapkan ke kotak ketiga (busur merah melengkung ke bawah bertitik kanan), refleksi vertikal menghasilkan busur merah melengkung ke atas dengan titik tetap di ujung kanan.\n3. Pada bilah tiga petak di bagian bawah, daerah arsiran bergeser satu petak ke kanan (petak 1 ke petak 2), sehingga dari petak 2 (tengah) pada kotak ketiga bergeser ke petak 3 (kanan).\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru menerapkan rotasi 180 derajat sehingga titik berpindah ke kiri.\n- Opsi C dan D masing-masing salah arah pergeseran arsiran atau tidak menggesernya.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-29',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Analogi Figural Translasi & Rotasi Blok L (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Analogi Figural: Translasi Diagonal Kuadran + Rotasi Blok L 90° CW + Tukar Warna',
    mnemonic: 'Pindah Diagonal Seberang (TR -> BL) | Putar +90° CW (180° -> 270°) | Warna Merah -> Biru',
    type: 'mcq',
    svgFigure: S5_ANALOGY_3_SVG,
    prompt:
      'Telusuri perpindahan ruang kuadran, sudut putar, serta pergantian warna blok siku-L pada pasangan kiri. Visual mana yang menjadi padanan sah untuk posisi (?) di kanan:',
    options: [
      {
        label: 'A',
        text: 'Blok huruf-L biru di kuadran kiri bawah berorientasi 90 derajat (siku di kiri atas).',
        svgFigure: optLBlockCell('BL', 90, '#0074D9', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Blok huruf-L biru di kuadran kiri bawah berorientasi 270 derajat (siku di kanan bawah).',
        svgFigure: optLBlockCell('BL', 270, '#0074D9', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Blok huruf-L merah di kuadran kiri bawah berorientasi 270 derajat (siku di kanan bawah).',
        svgFigure: optLBlockCell('BL', 270, '#A62626', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Blok huruf-L biru di kuadran kanan bawah berorientasi 270 derajat (siku di kanan bawah).',
        svgFigure: optLBlockCell('BR', 270, '#0074D9', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Blok huruf-L biru di kuadran kiri bawah berorientasi 180 derajat (siku di kanan atas).',
        svgFigure: optLBlockCell('BL', 180, '#0074D9', 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Blok berpindah ke kuadran seberang diagonal (kiri atas -> kanan bawah, maka kanan atas -> kiri bawah; coret Opsi D). | Langkah 2: Warna bertukar biru <-> merah (merah -> biru; coret Opsi C). | Langkah 3: Blok berputar +90° searah jarum jam: siku kanan atas (180°) berputar +90° CW menjadi siku kanan bawah (270°) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B menyatukan tiga perubahan secara presisi: translasi diagonal ke kuadran kiri bawah, rotasi +90 derajat searah jarum jam, dan pertukaran warna menjadi biru.\n\nKonsep Kunci: Lacak titik siku sudut 90 derajat pada blok huruf-L untuk membaca sudut rotasi tanpa keliru membedakan arah searah dan berlawanan jarum jam.\n\nLangkah Analisis:\n1. Posisi kuadran berpindah menyilang diagonal (kiri atas ke kanan bawah). Pada kotak ketiga blok berada di kanan atas, sehingga tujuannya adalah kuadran kiri bawah.\n2. Orientasi blok L berputar +90 derajat searah jarum jam: pada pasangan pertama, siku kiri bawah (0 derajat) berputar menjadi siku kiri atas (90 derajat). Pada kotak ketiga, siku kanan atas (180 derajat) berputar +90 derajat CW menjadi siku kanan bawah (270 derajat).\n3. Warna blok bertukar antara biru dan merah, sehingga blok merah berubah menjadi biru.\n\nAnalisis Opsi & Jebakan:\n- Opsi A memutar blok 90 derajat berlawanan arah jarum jam (CCW) alih-alih searah jarum jam.\n- Opsi C melupakan perubahan warna, sedangkan Opsi D menggeser blok lurus ke bawah bukan menyilang diagonal.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== FIGURAL: SERIAL 4 LANGKAH (3 SOAL: 30..32 · OPSI GAMBAR SVG) ========================
  {
    id: 's5-tiu-30',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Serial Figural Kompas Jarum Ganda (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Serial 4 Langkah: Rotasi Jarum Ganda Beda Kecepatan (+45° CW & -90° CCW)',
    mnemonic: 'Biru Panjang +45° CW (0-45-90-135->180° Selatan) | Merah Pendek -90° CCW (90-0-270-180->90° Timur)',
    type: 'mcq',
    svgFigure: S5_SERIAL_1_SVG,
    prompt:
      'Dua jarum pada dial kompas di atas berotasi konstan dengan kecepatan serta arah berlawanan sepanjang empat tahap. Tentukan konfigurasi jarum yang muncul pada tahap kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Panah biru panjang mengarah ke selatan (180 derajat) dan jarum merah pendek ke barat (270 derajat).',
        svgFigure: optDualCompass(180, 270, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Panah biru panjang mengarah ke barat daya (225 derajat) dan jarum merah pendek ke timur (90 derajat).',
        svgFigure: optDualCompass(225, 90, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Panah biru panjang mengarah ke tenggara (135 derajat) dan jarum merah pendek ke timur (90 derajat).',
        svgFigure: optDualCompass(135, 90, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Panah biru panjang mengarah ke selatan (180 derajat) dan jarum merah pendek ke timur (90 derajat).',
        svgFigure: optDualCompass(180, 90, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Panah biru panjang mengarah ke selatan (180 derajat) dan jarum merah pendek ke utara (0 derajat).',
        svgFigure: optDualCompass(180, 0, 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Lacak panah biru panjang (+45° CW tiap langkah): Utara -> Timur Laut -> Timur -> Tenggara -> Selatan (180°; coret Opsi B dan C). | Langkah 2: Lacak jarum merah pendek (-90° CCW tiap langkah): Timur -> Utara -> Barat -> Selatan -> kembali Timur (90°; coret Opsi A dan E). | Langkah 3: Biru ke selatan & merah ke timur -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D akurat memadukan dua lintasan rotasi independen yang berbeda kecepatan sudut dan arah putarnya.\n\nKonsep Kunci: Pada serial dua jarum, pisahkan pelacakan masing-masing jarum dengan patokan derajat kompas (0° Utara, 90° Timur, 180° Selatan, 270° Barat) agar mata tidak tertukar.\n\nLangkah Analisis:\n1. Panah biru panjang bergerak +45 derajat searah jarum jam per kotak: 0° (Utara) -> 45° (Timur Laut) -> 90° (Timur) -> 135° (Tenggara) -> langkah ke-5 tepat pada 180° (Selatan).\n2. Jarum merah pendek bergerak -90 derajat berlawanan arah jarum jam per kotak: 90° (Timur) -> 0° (Utara) -> 270° (Barat) -> 180° (Selatan) -> langkah ke-5 kembali tepat pada 90° (Timur).\n3. Gabungan keduanya pada langkah ke-5 adalah panah biru ke selatan dan jarum merah ke timur.\n\nAnalisis Opsi & Jebakan:\n- Opsi A memutar jarum merah +90 derajat searah jarum jam dari selatan (ke barat) bukannya berlawanan jarum jam (ke timur).\n- Opsi B melompati dua langkah 45 derajat sekaligus pada panah biru.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-31',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Serial Figural Jalur Keliling Papan Sembilan Petak (FR 2024-2025)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Serial 4 Langkah: Orbit Berlawanan 2 Simbol di Keliling Papan & Flip Isi',
    mnemonic: 'Persegi Biru +2 Petak CW (TL-TR-BR-BL->TL) & Ganjil=Penuh | Segitiga Merah -1 Petak CCW (BC->TC)',
    type: 'mcq',
    svgFigure: S5_SERIAL_2_SVG,
    prompt:
      'Persegi biru dan segitiga merah menelusuri lintasan delapan petak tepi papan secara serentak dari tahap satu hingga empat. Bagaimanakah wujud papan pada langkah kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Persegi biru penuh di sudut kiri atas dan segitiga merah di petak tengah atas.',
        svgFigure: optGridPerimeterWalk(0, 1, true, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Persegi biru kosong di sudut kiri atas dan segitiga merah di petak tengah atas.',
        svgFigure: optGridPerimeterWalk(0, 1, false, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Persegi biru penuh di sudut kiri atas dan segitiga merah di petak tengah kanan.',
        svgFigure: optGridPerimeterWalk(0, 3, true, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Persegi biru penuh di petak tengah kiri dan segitiga merah di petak tengah atas.',
        svgFigure: optGridPerimeterWalk(7, 1, true, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Persegi biru penuh di sudut kiri atas dan segitiga merah di petak tengah kiri.',
        svgFigure: optGridPerimeterWalk(0, 7, true, 'Opsi E'),
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Persegi biru meloncat +2 petak tepi CW (selalu di sudut: kiri atas -> kanan atas -> kanan bawah -> kiri bawah -> kembali kiri atas; coret Opsi D) dan isinya bergantian penuh-kosong-penuh-kosong -> langkah 5 PENUH (coret Opsi B). | Langkah 2: Segitiga merah melangkah -1 petak CCW: bawah-tengah -> kanan-bawah -> kanan-tengah -> kanan-atas -> atas-tengah (coret Opsi C dan E). | Langkah 3: Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A akurat menempatkan persegi biru penuh di sudut kiri atas dan segitiga merah di petak tengah atas sesuai tiga aturan paralel.\n\nKonsep Kunci: Lintasan keliling papan terdiri atas tepat 8 petak tepi (indeks 0 sampai 7 searah jarum jam), sehingga langkah +2 CW berperiode 4 dan langkah -1 CCW mudah dihitung modulo 8.\n\nLangkah Analisis:\n1. Persegi biru melangkah +2 petak searah jarum jam: petak 0 (kiri atas) -> 2 (kanan atas) -> 4 (kanan bawah) -> 6 (kiri bawah) -> (6 + 2) mod 8 = 0 (kiri atas).\n2. Warna isi persegi biru berganti tiap langkah: langkah ganjil (1, 3, 5) selalu terisi penuh biru, sedangkan langkah genap (2, 4) kosong.\n3. Segitiga merah melangkah -1 petak berlawanan jarum jam: petak 5 (tengah bawah) -> 4 (kanan bawah) -> 3 (tengah kanan) -> 2 (kanan atas) -> petak 1 (tengah atas).\n\nAnalisis Opsi & Jebakan:\n- Opsi B keliru mempertahankan persegi biru dalam keadaan kosong seperti langkah ke-4.\n- Opsi C menggerakkan segitiga merah searah jarum jam (+1 CW) bukannya berlawanan jarum jam.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-32',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Serial Figural Pertumbuhan Kelopak & Penanda Warna (FR 2024-2025)',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: S5_FR_YEAR,
    patternName: 'Serial 4 Langkah: Penambahan Kelopak Berurutan (1->5) + Penanda Warna Bergantian',
    mnemonic: 'Kelopak +1 CW (1-2-3-4->5) | Kelopak Terbaru Berwarna | Ganjil=Biru, Genap=Merah',
    type: 'mcq',
    svgFigure: S5_SERIAL_3_SVG,
    prompt:
      'Cermati pertambahan helai kelopak searah putaran jam disertai perpindahan warna penanda pada empat tahapan tersebut. Pilihlah susunan kelopak yang melengkapi urutan kelima (?):',
    options: [
      {
        label: 'A',
        text: 'Lima kelopak dengan kelopak kelima (arah pukul 8) dan pusat berwarna merah.',
        svgFigure: optPetalGrowth(5, 4, '#A62626', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Lima kelopak dengan kelopak pertama (arah pukul 12) dan pusat berwarna biru.',
        svgFigure: optPetalGrowth(5, 0, '#0074D9', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Empat kelopak dengan kelopak keempat (arah pukul 6) dan pusat berwarna biru.',
        svgFigure: optPetalGrowth(4, 3, '#0074D9', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Enam kelopak penuh dengan kelopak keenam (arah pukul 10) dan pusat berwarna biru.',
        svgFigure: optPetalGrowth(6, 5, '#0074D9', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Lima kelopak dengan kelopak kelima (arah pukul 8) dan pusat berwarna biru.',
        svgFigure: optPetalGrowth(5, 4, '#0074D9', 'Opsi E'),
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Jumlah kelopak naik +1 searah jarum jam (1, 2, 3, 4 -> wajib 5 kelopak; coret Opsi C dan D). | Langkah 2: Warna penanda dan titik pusat bergantian Biru-Merah-Biru-Merah -> langkah 5 wajib BIRU (coret Opsi A). | Langkah 3: Kelopak yang diwarnai selalu kelopak terbaru (pukul 8, bukan pukul 12; coret Opsi B) -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E tepat menunjukkan 5 kelopak dengan penanda biru pada kelopak kelima (arah pukul 8) dan pusat biru.\n\nKonsep Kunci: Verifikasi tiga parameter serial secara berurutan: kuantitas elemen (+1), lokasi penanda (selalu elemen terbaru searah jarum jam), dan paritas warna (ganjil biru, genap merah).\n\nLangkah Analisis:\n1. Jumlah kelopak bertambah +1 tiap langkah mengikuti slot 60 derajat searah jarum jam (pukul 12, 2, 4, 6), sehingga pada langkah ke-5 terdapat 5 kelopak sampai arah pukul 8.\n2. Kelopak yang terisi warna selalu kelopak yang baru ditambahkan pada langkah tersebut (kelopak ke-5 di arah pukul 8).\n3. Warna pengisi kelopak penanda dan titik pusat bergantian setiap kotak (1:Biru, 2:Merah, 3:Biru, 4:Merah -> 5:Biru).\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru warna merah (paritas genap), sedangkan Opsi B memindahkan warna biru kembali ke kelopak pertama.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },

  // ======================== FIGURAL: MATRIKS 3x3 2026 (3 SOAL: 33..35 · OPSI GAMBAR SVG) ========================
  {
    id: 's5-tiu-33',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026 (Operasi XOR Garis Ortogonal & Diagonal)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: S5_FR_YEAR,
    patternName: 'Matriks 3x3 Multi-Perspektif: Operasi XOR Baris & Kolom (Sama Hilang, Beda Tetap)',
    mnemonic: 'Aturan XOR: Garis/Berlian yang Muncul di KEDUA Sel Saling Hapus; Muncul 1x = Bertahan!',
    type: 'mcq',
    svgFigure: S5_MATRIX_1_SVG,
    prompt:
      'Setiap baris dan kolom pada susunan kisi 3x3 di atas memadukan garis ortogonal hitam, garis diagonal biru, serta berlian merah tengah mengikuti operasi logika konsisten. Wujud sel pojok kanan bawah (?) adalah:',
    options: [
      {
        label: 'A',
        text: 'Garis vertikal hitam, diagonal kiri atas ke kanan bawah biru, dan belah ketupat merah.',
        svgFigure: optOctaXorCell(['V', 'D1', 'BOX'], 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Garis horizontal hitam dan garis diagonal kanan atas ke kiri bawah biru tanpa belah ketupat.',
        svgFigure: optOctaXorCell(['H', 'D2'], 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Garis horizontal hitam dan garis diagonal kiri atas ke kanan bawah biru tanpa belah ketupat.',
        svgFigure: optOctaXorCell(['H', 'D1'], 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Garis horizontal hitam, diagonal kanan atas ke kiri bawah biru, dan belah ketupat merah.',
        svgFigure: optOctaXorCell(['H', 'D2', 'BOX'], 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Garis vertikal hitam dan garis diagonal kanan atas ke kiri bawah biru tanpa belah ketupat.',
        svgFigure: optOctaXorCell(['V', 'D2'], 'Opsi E'),
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Uji Baris 1: {H, D1} digabung {H, V, D2} -> garis H yang kembar HILANG, tersisa {V, D1, D2} (aturan XOR!). | Langkah 2: Terapkan ke Baris 3: {H, V, D1, Berlian} XOR {V, D1, D2, Berlian} -> yang kembar (V, D1, Berlian) saling hapus, tersisa {H, D2}! | Langkah 3: Verifikasi Kolom 3: {V, D1, D2} XOR {H, V, D1} = {H, D2} -> cocok 100% -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B (garis horizontal hitam dan diagonal kanan atas ke kiri bawah biru tanpa belah ketupat) terkonfirmasi identik dari operasi XOR baris maupun kolom.\n\nKonsep Kunci: Operasi XOR (Exclusive OR) pada matriks figural menghilangkan setiap elemen yang muncul ganda pada dua sel pertama dan hanya menyisakan elemen yang muncul tepat satu kali.\n\nLangkah Analisis:\n1. Verifikasi Baris 1: sel (1,1) = {H, D1} dan sel (1,2) = {H, V, D2}. Elemen kembar H lenyap sehingga sel (1,3) = {V, D1, D2}. Baris 2 juga mengikuti aturan identik: {V, Berlian} XOR {H, D1, Berlian} = {H, V, D1}.\n2. Hitung Baris 3: sel (3,1) = {H, V, D1, Berlian} dan sel (3,2) = {V, D1, D2, Berlian}. Tiga elemen kembar (V, D1, dan Berlian merah) saling meniadakan, menyisakan tepat {H, D2}.\n3. Cek silang dari Kolom 3: sel (1,3) = {V, D1, D2} XOR sel (2,3) = {H, V, D1} menghapus V dan D1 sehingga menghasilkan hasil persis sama: {H, D2}.\n\nAnalisis Opsi & Jebakan:\n- Opsi A adalah jebakan operasi irisan (AND) yang justru menyimpan elemen kembar {V, D1, Berlian}.\n- Opsi D lupa menghapus belah ketupat merah yang muncul pada kedua sel Baris 3.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-34',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026 (Rotasi Panah & Penjumlahan Titik)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: S5_FR_YEAR,
    patternName: 'Matriks 3x3 Multi-Perspektif: Rotasi Panah (+45° Baris / +90° Kolom) & Jumlah Titik (C1 + C2 = C3)',
    mnemonic: 'Panah +45° CW ke Kanan (180°->225°->270° Kiri) | Kotak Merah: Sel 1 + Sel 2 = Sel 3 (2 + 3 = 5)',
    type: 'mcq',
    svgFigure: S5_MATRIX_2_SVG,
    prompt:
      'Selidiki hubungan rotasi panah dalam lingkar biru dan akumulasi kotak merah kecil di bawahnya pada diagram 3x3 tersebut. Mana gambar yang cocok mengisi petak kosong (?):',
    options: [
      {
        label: 'A',
        text: 'Panah mengarah ke kiri (270 derajat) dengan 4 kotak merah di bawah.',
        svgFigure: optArrowBeadCell(270, 4, 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Panah mengarah ke barat laut (315 derajat) dengan 5 kotak merah di bawah.',
        svgFigure: optArrowBeadCell(315, 5, 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Panah mengarah ke kiri (270 derajat) dengan 6 kotak merah di bawah.',
        svgFigure: optArrowBeadCell(270, 6, 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Panah mengarah ke kiri (270 derajat) dengan 5 kotak merah di bawah.',
        svgFigure: optArrowBeadCell(270, 5, 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Panah mengarah ke kanan (90 derajat) dengan 5 kotak merah di bawah.',
        svgFigure: optArrowBeadCell(90, 5, 'Opsi E'),
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Hitung jumlah kotak merah (C1 + C2 = C3 dan R1 + R2 = R3): Baris 3 memberi 2 + 3 = 5, Kolom 3 memberi 2 + 3 = 5 (coret Opsi A dan C). | Langkah 2: Cek rotasi panah: tiap geser kanan +45° CW (180° -> 225° -> 270° kiri) dan tiap turun baris +90° CW (90° -> 180° -> 270° kiri; coret Opsi B dan E). | Langkah 3: Panah ke kiri & 5 kotak merah -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D (panah mengarah ke kiri 270 derajat dengan 5 kotak merah) konsisten penuh saat dibaca secara horizontal maupun vertikal.\n\nKonsep Kunci: Matriks 3x3 dua atribut memadukan progresi sudut rotasi dengan operasi aritmetika sederhana pada jumlah penanda.\n\nLangkah Analisis:\n1. Arah panah ke kanan bertambah +45 derajat searah jarum jam per kolom: Baris 3 berurutan 180° (bawah) -> 225° (kiri bawah) -> 270° (kiri). Dicek vertikal pada Kolom 3 (+90 derajat CW per baris): 90° (kanan) -> 180° (bawah) -> 270° (kiri), hasilnya sama persis.\n2. Jumlah kotak merah memenuhi penjumlahan Sel 1 + Sel 2 = Sel 3 pada setiap baris maupun kolom: Baris 1 (1+1=2), Baris 2 (1+2=3), dan Baris 3 (2+3=5); verifikasi Kolom 3 (2+3=5).\n3. Gabungan keduanya mengunci jawaban pada panah menghadap kiri dengan 5 kotak merah.\n\nAnalisis Opsi & Jebakan:\n- Opsi B melompat +90 derajat ke kanan dari 225° padahal langkah antar-kolom adalah +45 derajat.\n- Opsi A dan C masing-masing meleset satu kotak merah dari hasil penjumlahan 2 + 3 = 5.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
  {
    id: 's5-tiu-35',
    examSet: 5,
    category: 'TIU',
    subtopic: 'Figural · Penalaran Matriks 3x3 2026 (Latin Square 3 Atribut Bingkai & Garis)',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C6',
    frYear: S5_FR_YEAR,
    patternName: 'Matriks 3x3 Multi-Perspektif: Latin Square Bingkai x Pola Garis x Warna',
    mnemonic: 'Setiap Baris & Kolom Lengkap 3x3: {Perisai, Kapsul, Oktagon} + {Vertikal, Horizontal, Silang} + {Biru, Merah, Hijau}',
    type: 'mcq',
    svgFigure: S5_MATRIX_3_SVG,
    prompt:
      'Kisi sembilan petak di atas mengikuti prinsip keseimbangan penuh antara jenis bingkai luar, corak garis dalam, dan tiga pilihan warna di tiap baris maupun kolom. Lengkapi kotak (?) dengan opsi yang tepat:',
    options: [
      {
        label: 'A',
        text: 'Bingkai kapsul biru dengan dua garis vertikal biru di dalamnya.',
        svgFigure: optEmblemMatrixCell('capsule', 'vertical', '#0074D9', 'Opsi A'),
      },
      {
        label: 'B',
        text: 'Bingkai kapsul merah dengan dua garis horizontal merah di dalamnya.',
        svgFigure: optEmblemMatrixCell('capsule', 'horizontal', '#A62626', 'Opsi B'),
      },
      {
        label: 'C',
        text: 'Bingkai kapsul merah dengan dua garis vertikal merah di dalamnya.',
        svgFigure: optEmblemMatrixCell('capsule', 'vertical', '#A62626', 'Opsi C'),
      },
      {
        label: 'D',
        text: 'Bingkai perisai merah dengan dua garis vertikal merah di dalamnya.',
        svgFigure: optEmblemMatrixCell('shield', 'vertical', '#A62626', 'Opsi D'),
      },
      {
        label: 'E',
        text: 'Bingkai kapsul merah dengan tanda silang merah di dalamnya.',
        svgFigure: optEmblemMatrixCell('capsule', 'cross', '#A62626', 'Opsi E'),
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Cek bingkai Baris 3 & Kolom 3: sudah ada Oktagon dan Perisai -> wajib KAPSUL (coret Opsi D). | Langkah 2: Cek warna Baris 3 & Kolom 3: sudah ada Hijau dan Biru -> wajib MERAH (coret Opsi A). | Langkah 3: Cek garis dalam Baris 3 & Kolom 3: sudah ada Horizontal dan Silang -> wajib VERTIKAL (coret Opsi B dan E) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C (bingkai kapsul merah bergaris vertikal) melengkapi ketiga atribut Latin Square secara unik dari arah baris, kolom, maupun diagonal.\n\nKonsep Kunci: Pada matriks Latin Square tiga atribut, inventarisasi satu atribut pada satu waktu di Baris 3 dan konfirmasi silang dengan Kolom 3 untuk memotong opsi pengecoh dalam hitungan detik.\n\nLangkah Analisis:\n1. Atribut Bingkai {Perisai, Kapsul, Oktagon}: Baris 3 dan Kolom 3 sama-sama sudah memiliki Oktagon dan Perisai, sehingga sel (3,3) wajib berbentuk Kapsul.\n2. Atribut Warna {Biru, Merah, Hijau}: Baris 3 dan Kolom 3 sudah memuat Hijau dan Biru, sehingga sel (3,3) wajib berwarna Merah.\n3. Atribut Garis Dalam {Vertikal, Horizontal, Silang}: Baris 3 dan Kolom 3 sudah memuat Horizontal dan Silang (dan seluruh diagonal utama bergaris Vertikal), sehingga sel (3,3) wajib bergaris Vertikal.\n\nAnalisis Opsi & Jebakan:\n- Opsi A keliru warna (biru), Opsi D keliru bingkai (perisai), sedangkan Opsi B dan E keliru pola garis dalam.',
    sourceFormat: 'STARTER',
    sourceName: S5_SOURCE,
  },
];
