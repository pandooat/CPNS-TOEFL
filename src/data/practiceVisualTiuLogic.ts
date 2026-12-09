import type { UniversalQuestion } from '../types/question';

const PV_SOURCE = 'Bank Latihan Visual HOTS 2026';
const PV_FR_YEAR = 'Latihan Visual HOTS 2026';

/**
 * 20 Soal Latihan Visual HOTS TIU CPNS 2026 (Tanpa examSet, Tanpa svgFigure)
 * - 10 Penalaran Induktif (pv-2026-ind-1 .. pv-2026-ind-10) -> visual trend_chart
 * - 10 Penalaran Analitis (pv-2026-ana-1 .. pv-2026-ana-10) -> visual ranking_grid
 * Sebaran kunci seimbang pada masing-masing kelompok: 2A, 2B, 2C, 2D, 2E.
 */
export const PRACTICE_VISUAL_TIU_LOGIC: UniversalQuestion[] = [
  // ==========================================================================
  // 1. PENALARAN INDUKTIF (10 SOAL: pv-2026-ind-1 .. pv-2026-ind-10)
  // ==========================================================================
  {
    id: 'pv-2026-ind-1',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Pola Tren Efisiensi Energi Gedung Publik',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Evaluasi Tren Data Berkala Lima Tahunan',
    mnemonic: 'Cek Selisih Tiap Tahap (-7, -8, -7, -8 MWh) dan Coret Klaim Ekstrem',
    type: 'mcq',
    prompt:
      'Laporan pemantauan efisiensi energi gedung kantor pelayanan publik selama 2021-2025 mencatat rata-rata konsumsi listrik bulanan seiring perluasan pemasangan sensor lampu dan pengatur suhu otomatis:\n- 2021 (cakupan sensor 0%): 92 MWh\n- 2022 (cakupan sensor 25%): 85 MWh\n- 2023 (cakupan sensor 50%): 77 MWh\n- 2024 (cakupan sensor 75%): 70 MWh\n- 2025 (cakupan sensor 100%): 62 MWh\nBerdasarkan pola tren data berkala tersebut, simpulan induktif yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Pada tahun 2026 konsumsi listrik gedung pasti turun di bawah 50 MWh karena laju penghematan terus berlanjut tanpa batas.',
      },
      {
        label: 'B',
        text: 'Setiap kenaikan 1% cakupan sensor energi selalu menurunkan konsumsi listrik tepat 1 MWh per bulan.',
      },
      {
        label: 'C',
        text: 'Perluasan cakupan sensor dari 0% hingga 100% sepanjang 2021-2025 konsisten disertai penurunan konsumsi listrik sekitar 7 hingga 8 MWh pada setiap tahap 25%.',
      },
      {
        label: 'D',
        text: 'Penurunan konsumsi listrik tahun 2025 semata-mata disebabkan berkurangnya jumlah pegawai yang hadir di gedung.',
      },
      {
        label: 'E',
        text: 'Seluruh gedung pemerintah di provinsi tersebut pasti menghemat tepat 30 MWh per bulan apabila memasang sensor serupa.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Hitung selisih antartahun: 92->85 (-7), 85->77 (-8), 77->70 (-7), 70->62 (-8). | Langkah 2: Perhatikan cakupan sensor 2025 sudah 100% sehingga tidak bisa ditambah lagi 25% di 2026 (coret A). | Langkah 3: Coret rasio palsu 1:1 (B), sebab luar data (D), dan klaim absolut gedung lain (E) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C merangkum arah dan besaran tren penurunan konsumsi listrik secara presisi sesuai data 2021-2025 tanpa melampaui batas bukti.\n\nKonsep Kunci: Penalaran induktif pada data berkala menuntut ketepatan membaca selisih antartahap sekaligus mewaspadai batas kejenuhan variabel (cakupan sensor sudah mencapai 100% pada 2025).\n\nLangkah Analisis:\n1. Hitung perubahan konsumsi listrik per kenaikan 25% cakupan sensor: 2021 ke 2022 turun 7 MWh, 2022 ke 2023 turun 8 MWh, 2023 ke 2024 turun 7 MWh, dan 2024 ke 2025 turun 8 MWh.\n2. Total penurunan dari 2021 (92 MWh) hingga 2025 (62 MWh) adalah 30 MWh ketika cakupan sensor naik dari 0% menjadi 100%.\n3. Karena pola penurunan berlangsung konsisten 7-8 MWh per tahap 25%, simpulan proporsional yang paling sah adalah keterkaitan konsisten antara perluasan sensor dan penurunan konsumsi pada rentang tersebut.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Melakukan over-extrapolation padahal pemasangan sensor telah mencapai 100% pada 2025 sehingga penambahan cakupan tidak lagi mungkin dilakukan.\n- Opsi B: Keliru secara matematis karena kenaikan 25% sensor hanya menurunkan 7-8 MWh, bukan 25 MWh.\n- Opsi D & E: Menambahkan asumsi jumlah pegawai di luar data dan menggeneralisasi angka 30 MWh secara mutlak ke gedung lain.',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Tren Konsumsi Listrik Bulanan Gedung (2021-2025)',
      subtitle: 'Penurunan konsisten -7 hingga -8 MWh tiap tahap +25% cakupan sensor',
      mode: 'line',
      unit: 'MWh',
      points: [
        { label: '2021 (0%)', value: 92, displayValue: '92 MWh', highlight: 'normal' },
        { label: '2022 (25%)', value: 85, displayValue: '85 MWh', highlight: 'normal' },
        { label: '2023 (50%)', value: 77, displayValue: '77 MWh', highlight: 'normal' },
        { label: '2024 (75%)', value: 70, displayValue: '70 MWh', highlight: 'normal' },
        { label: '2025 (100%)', value: 62, displayValue: '62 MWh', highlight: 'target' },
      ],
      takeaway: 'Total penghematan 30 MWh saat cakupan mencapai 100%; laju turun stabil -7 s.d. -8 MWh per tahap.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-2',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Generalisasi Sah vs Overgeneralization',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Generalisasi Terukur Berbasis Pembanding Wilayah',
    mnemonic: 'Bandingkan Cendana (Bukit + Sinyal Stabil = 89%) -> Topografi Bukan Penghambat Utama!',
    type: 'mcq',
    prompt:
      'Evaluasi operasional mobil layanan administrasi kependudukan keliling pada lima kecamatan mencatat persentase pemohon yang selesai dilayani dalam satu hari kunjungan sebagai berikut:\n- Kec. Meranti (datar, sinyal 4G stabil): 94%\n- Kec. Kenanga (datar, sinyal 4G stabil): 91%\n- Kec. Cendana (perbukitan, sinyal 4G stabil dengan penguat): 89%\n- Kec. Damar (perbukitan, sinyal putus-putus): 58%\n- Kec. Gaharu (pesisir terpencil, sinyal putus-putus): 61%\nGeneralisasi induktif yang paling sah berdasarkan data kelima kecamatan tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Pada kelima kecamatan yang diamati, capaian layanan keliling cenderung jauh lebih tinggi ketika kestabilan sinyal internet memadai, termasuk di wilayah perbukitan.',
      },
      {
        label: 'B',
        text: 'Layanan administrasi keliling tidak efektif diterapkan pada seluruh wilayah perbukitan tanpa pengecualian.',
      },
      {
        label: 'C',
        text: 'Seluruh kecamatan pesisir di Indonesia pasti hanya mampu melayani sekitar 61% pemohon per hari kunjungan.',
      },
      {
        label: 'D',
        text: 'Menambah jumlah armada mobil keliling otomatis menaikkan capaian Kecamatan Damar hingga melampaui 95%.',
      },
      {
        label: 'E',
        text: 'Kontur wilayah datar merupakan satu-satunya faktor penentu tingginya capaian layanan keliling.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Cek kelompok capaian tinggi (Meranti 94%, Kenanga 91%, Cendana 89%) -> semuanya punya sinyal 4G stabil. | Langkah 2: Cek kelompok rendah (Damar 58%, Gaharu 61%) -> keduanya sinyal putus-putus. | Langkah 3: Kehadiran Cendana (perbukitan tapi 89%) menggugurkan opsi B & E, sementara C & D overgeneralization -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A merupakan generalisasi induktif paling sah karena tepat mengidentifikasi variabel pembeda (kestabilan sinyal) sekaligus menjaga cakupan sampel pada lima kecamatan.\n\nKonsep Kunci: Generalisasi sah memisahkan faktor penentu yang konsisten dari faktor penyerta (kontur wilayah) serta menghindari klaim absolut atau di luar sampel.\n\nLangkah Analisis:\n1. Kelompokkan kecamatan dengan capaian tinggi: Meranti (94%), Kenanga (91%), dan Cendana (89%); ketiganya memiliki kesamaan berupa sinyal 4G stabil.\n2. Bandingkan Cendana (perbukitan, sinyal stabil, 89%) dengan Damar (perbukitan, sinyal putus-putus, 58%) untuk melihat bahwa wilayah perbukitan tetap dapat mencapai layanan tinggi apabila sinyalnya stabil.\n3. Bandingkan dengan Gaharu (pesisir, sinyal putus-putus, 61%) yang juga rendah, sehingga kestabilan sinyal internet paling konsisten membedakan kedua kelompok capaian.\n\nAnalisis Opsi & Jebakan:\n- Opsi B & E: Terbantahkan langsung oleh kasus pembanding Kecamatan Cendana yang berbukit namun meraih 89%.\n- Opsi C: Overgeneralization ekstrem dari satu kecamatan pesisir ke seluruh Indonesia.\n- Opsi D: Memasukkan variabel penambahan armada yang tidak diuji dalam data.',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Capaian Layanan Keliling per Kecamatan (%)',
      subtitle: 'Hijau: sinyal 4G stabil (89%-94%) | Kuning: sinyal putus-putus (58%-61%)',
      mode: 'bar',
      unit: '%',
      points: [
        { label: 'Meranti', value: 94, displayValue: '94%', highlight: 'target' },
        { label: 'Kenanga', value: 91, displayValue: '91%', highlight: 'target' },
        { label: 'Cendana', value: 89, displayValue: '89%', highlight: 'target' },
        { label: 'Damar', value: 58, displayValue: '58%', highlight: 'anomaly' },
        { label: 'Gaharu', value: 61, displayValue: '61%', highlight: 'anomaly' },
      ],
      takeaway: 'Kestabilan sinyal memisahkan capaian 89%-94% dari 58%-61%, bahkan saat kontur wilayah sama-sama perbukitan.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-3',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Pelemahan Hipotesis Berbasis Data Transaksi',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Pelemahan Klaim Kausal dengan Faktor Pembaur',
    mnemonic: 'Lonjakan Mendadak di April (+Rp96 Jt) -> Cari Kejadian Besar Lain yang Dimulai Tepat 1 April!',
    type: 'mcq',
    prompt:
      'Dinas Koperasi menyatakan bahwa pembagian spanduk edukasi pembayaran QRIS sejak awal April menjadi penyebab utama melonjaknya transaksi non-tunai di Pasar Sentral. Klaim tersebut merujuk pada data nilai transaksi QRIS bulanan:\n- Januari: Rp110 juta\n- Februari: Rp115 juta\n- Maret: Rp122 juta\n- April: Rp218 juta\n- Mei: Rp235 juta\n- Juni: Rp244 juta\nManakah temuan fakta berikut yang PALING MELEMAHKAN klaim Dinas Koperasi tersebut?',
    options: [
      {
        label: 'A',
        text: 'Spanduk edukasi QRIS dipasang di seluruh pintu masuk utama dengan ukuran huruf yang jelas terbaca.',
      },
      {
        label: 'B',
        text: 'Pertumbuhan nilai transaksi dari Mei ke Juni lebih kecil dibandingkan lonjakan dari Maret ke April.',
      },
      {
        label: 'C',
        text: 'Dinas Koperasi berencana memperluas pembagian spanduk serupa ke empat pasar lain pada semester berikutnya.',
      },
      {
        label: 'D',
        text: 'Sebagian besar pedagang pasar sudah memiliki rekening bank daerah sejak tahun sebelumnya.',
      },
      {
        label: 'E',
        text: 'Sejak 1 April, bank daerah meluncurkan program potongan harga belanja 20% khusus pembayaran QRIS di pasar tersebut sehingga pembeli berbondong-bondong beralih dari tunai.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Klaim = spanduk edukasi April (sebab) memicu lonjakan Rp122 jt -> Rp218 jt (akibat). | Langkah 2: Pelemahan terkuat memunculkan sebab alternatif yang aktif pada waktu persis sama (1 April). | Langkah 3: Promo diskon 20% QRIS mulai 1 April langsung menjelaskan lonjakan belanja tanpa peran spanduk -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E paling kuat melemahkan klaim Dinas Koperasi karena menghadirkan faktor pembaur (insentif diskon 20% mulai 1 April) yang langsung menjelaskan lonjakan transaksi.\n\nKonsep Kunci: Untuk melemahkan hipotesis sebab-akibat berbasis lonjakan data berkala, cari variabel pengganggu yang muncul bersamaan pada titik lonjakan dan memiliki daya dorong langsung terhadap hasil.\n\nLangkah Analisis:\n1. Data memperlihatkan pertumbuhan landai pada Jan-Mar (+Rp5 jt lalu +Rp7 jt), kemudian melompat drastis +Rp96 juta tepat pada bulan April (Rp122 juta menjadi Rp218 juta).\n2. Dinas Koperasi mengaitkan lompatan tersebut dengan pembagian spanduk edukasi awal April.\n3. Temuan bahwa bank daerah memulai promo diskon 20% khusus pembayaran QRIS pada 1 April menyediakan penjelasan alternatif yang jauh lebih kuat atas peralihan mendadak pembeli ke QRIS.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Justru menguatkan kualitas distribusi spanduk, bukan melemahkan argumen.\n- Opsi B: Hanya mengulang fakta perlambatan Mei-Juni tanpa menyentuh penyebab lonjakan April.\n- Opsi C & D: Membahas rencana masa depan atau kondisi prasyarat lama yang tidak menjelaskan lompatan bulan April.',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Nilai Transaksi QRIS Pasar Sentral (Rp Juta)',
      subtitle: 'Lompatan +Rp96 juta di April bertepatan dengan diskon 20% bank daerah',
      mode: 'bar',
      unit: 'Jt',
      points: [
        { label: 'Jan', value: 110, displayValue: '110', highlight: 'normal' },
        { label: 'Feb', value: 115, displayValue: '115', highlight: 'normal' },
        { label: 'Mar', value: 122, displayValue: '122', highlight: 'normal' },
        { label: 'Apr', value: 218, displayValue: '218', highlight: 'anomaly' },
        { label: 'Mei', value: 235, displayValue: '235', highlight: 'target' },
        { label: 'Jun', value: 244, displayValue: '244', highlight: 'target' },
      ],
      takeaway: 'Lonjakan tajam di April (+78,7%) rentan bias kausal akibat diskon 20% QRIS yang dimulai serentak pada 1 April.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-4',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Identifikasi Anomali Kuartalan',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Memisahkan Anomali Kuartalan dari Tren Dasar',
    mnemonic: 'Keluarkan 1 Titik Anomali (Q3 2024: 63%) -> Tren Normal Terlihat Rapi +4% Tiap Kuartal!',
    type: 'mcq',
    prompt:
      'Pusat Layanan Pengaduan Publik mencatat persentase laporan warga yang selesai tepat waktu (maksimal 3 hari kerja) serta total laporan masuk selama lima kuartal berturut-turut:\n- Q1 2024: 78% tepat waktu (420 laporan)\n- Q2 2024: 82% tepat waktu (440 laporan)\n- Q3 2024: 63% tepat waktu (910 laporan akibat migrasi sistem registrasi nasional yang memicu ratusan tiket ganda)\n- Q4 2024: 86% tepat waktu (460 laporan)\n- Q1 2025: 90% tepat waktu (475 laporan)\nSimpulan induktif yang paling akurat berdasarkan pola data tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Kinerja penyelesaian pengaduan mengalami penurunan permanen sejak pertengahan 2024 dan belum pulih pada awal 2025.',
      },
      {
        label: 'B',
        text: 'Penurunan tajam pada Q3 2024 bersifat anomali sementara akibat lonjakan volume laporan lebih dari dua kali lipat, sedangkan tren kinerja normal membaik konsisten dari 78% menuju 90%.',
      },
      {
        label: 'C',
        text: 'Lonjakan jumlah laporan masuk tidak memiliki keterkaitan sama sekali dengan persentase penyelesaian tepat waktu.',
      },
      {
        label: 'D',
        text: 'Pada Q2 2025 tingkat penyelesaian pasti mencapai 100% meskipun jumlah laporan melonjak melampaui 1.000 tiket.',
      },
      {
        label: 'E',
        text: 'Rata-rata ketepatan waktu pada empat kuartal normal masih berada di bawah angka 80%.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Tandai Q3 2024 (63%, 910 tiket = >2x beban normal) sebagai anomali migrasi sistem. | Langkah 2: Cek empat kuartal normal: 78% -> 82% -> 86% -> 90% (naik konsisten +4% dan rata-ratanya 84%). | Langkah 3: Coret klaim penurunan permanen (A), rata-rata <80% (E), dan pasti 100% (D) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B secara akurat memisahkan gangguan sementara pada Q3 2024 dari tren perbaikan struktural pada empat kuartal normal.\n\nKonsep Kunci: Dalam analisis data berkala, satu titik pencilan (outlier/anomali) akibat kejadian luar biasa tidak boleh dibaca sebagai pembalikan tren permanen apabila periode sesudahnya kembali mengikuti lintasan perbaikan.\n\nLangkah Analisis:\n1. Pada empat kuartal dengan beban normal (420 hingga 475 laporan), ketepatan waktu naik teratur: Q1 2024 (78%), Q2 2024 (82%), Q4 2024 (86%), dan Q1 2025 (90%), dengan rata-rata (78+82+86+90)/4 = 84%.\n2. Pada Q3 2024, volume laporan melonjak dari 440 menjadi 910 tiket (lebih dari 2 kali lipat) akibat migrasi sistem, menekan ketepatan waktu turun ke 63%.\n3. Segera setelah beban kembali normal pada Q4 2024 dan Q1 2025, kinerja langsung pulih bahkan melampaui capaian sebelum gangguan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Keliru membaca pencilan Q3 2024 sebagai kemerosotan permanen.\n- Opsi C: Bertentangan dengan fakta anjloknya capaian saat tiket melonjak menjadi 910.\n- Opsi D & E: Mengandung ekstrapolasi mustahil (100% walau >1.000 tiket) serta salah hitung rata-rata (84%, bukan di bawah 80%).',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Ketepatan Waktu Penyelesaian Pengaduan (%)',
      subtitle: 'Q3 2024 (63%) adalah anomali lonjakan 910 laporan; 4 kuartal normal naik stabil +4%',
      mode: 'line',
      unit: '%',
      points: [
        { label: "Q1'24", value: 78, displayValue: '78%', highlight: 'normal' },
        { label: "Q2'24", value: 82, displayValue: '82%', highlight: 'normal' },
        { label: "Q3'24", value: 63, displayValue: '63%', highlight: 'anomaly' },
        { label: "Q4'24", value: 86, displayValue: '86%', highlight: 'normal' },
        { label: "Q1'25", value: 90, displayValue: '90%', highlight: 'target' },
      ],
      takeaway: 'Tren normal naik teratur 78% -> 82% -> 86% -> 90% (rerata 84%); penurunan Q3 2024 murni anomali migrasi.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-5',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Proyeksi Tren Produktivitas Tim',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Proyeksi Linier Konstan vs Target Layanan',
    mnemonic: 'Beda Konstan +35/Bulan -> Bulan 6 = 450 + 35 = 485 (Defisit 15 dari Target 500)',
    type: 'mcq',
    prompt:
      'Setelah menerapkan sistem pra-cek dokumen otomatis, tim verifikasi pajak daerah mencatat rata-rata penyelesaian berkas per minggu selama lima bulan berturut-turut:\n- Bulan 1: 310 berkas/minggu\n- Bulan 2: 345 berkas/minggu\n- Bulan 3: 380 berkas/minggu\n- Bulan 4: 415 berkas/minggu\n- Bulan 5: 450 berkas/minggu\nPimpinan menetapkan target penyelesaian minimal 500 berkas/minggu pada Bulan 6.\nBerdasarkan proyeksi tren yang konsisten tersebut, simpulan induktif yang paling rasional adalah:',
    options: [
      {
        label: 'A',
        text: 'Dengan laju pertumbuhan yang sama, target 500 berkas/minggu pasti terlampaui pada Bulan 6 dengan surplus 15 berkas.',
      },
      {
        label: 'B',
        text: 'Laju peningkatan produktivitas tim terus melambat tiap bulan sehingga capaian Bulan 6 diperkirakan stagnan di 450 berkas/minggu.',
      },
      {
        label: 'C',
        text: 'Apabila tren konstan bertahan, target 500 berkas/minggu baru mungkin tercapai pada Bulan 9.',
      },
      {
        label: 'D',
        text: 'Jika kenaikan konstan 35 berkas per bulan berlanjut, proyeksi Bulan 6 berada di kisaran 485 berkas/minggu sehingga masih defisit 15 berkas dari target 500 dan butuh optimalisasi tambahan.',
      },
      {
        label: 'E',
        text: 'Total kenaikan produktivitas tim dari Bulan 1 hingga Bulan 5 mencapai 200 berkas/minggu.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Cek selisih antarbulan: 345-310 = 35; 380-345 = 35; 415-380 = 35; 450-415 = 35 (linier konstan +35). | Langkah 2: Proyeksi Bulan 6 = 450 + 35 = 485 berkas/minggu. | Langkah 3: Bandingkan dengan target 500 -> masih kurang 15 berkas (baru lewat di Bulan 7 = 520) -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D tepat menggabungkan hitungan proyeksi linier (485 berkas/minggu) dengan evaluasi celah terhadap target 500 berkas/minggu (defisit 15 berkas) secara kondisional.\n\nKonsep Kunci: Ekstrapolasi tren linier mengharuskan verifikasi selisih konstan antarperiode lalu membandingkan hasil proyeksi secara presisi terhadap ambang target.\n\nLangkah Analisis:\n1. Hitung selisih kenaikan setiap bulan: 345 - 310 = +35, 380 - 345 = +35, 415 - 380 = +35, dan 450 - 415 = +35 berkas/minggu.\n2. Jika tren kenaikan konstan +35 bertahan, proyeksi Bulan 6 adalah 450 + 35 = 485 berkas/minggu.\n3. Dibandingkan target 500 berkas/minggu, proyeksi 485 masih menyisakan kekurangan (defisit) sebesar 500 - 485 = 15 berkas/minggu sehingga dibutuhkan langkah optimalisasi tambahan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Membalik defisit 15 berkas menjadi surplus 15 berkas dan memakai kata absolut "pasti".\n- Opsi B: Keliru menyebut laju melambat padahal selisihnya konstan +35 setiap bulan.\n- Opsi C & E: Salah hitung bulan pencapaian (Bulan 7 sudah 520, bukan Bulan 9) dan salah hitung total kenaikan (450 - 310 = 140, bukan 200).',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Produktivitas Verifikasi Pajak (Berkas/Minggu)',
      subtitle: 'Kenaikan konstan +35/bulan -> proyeksi Bulan 6 sebesar 485 (Target: 500)',
      mode: 'line',
      unit: 'bks',
      points: [
        { label: 'Bln 1', value: 310, displayValue: '310', highlight: 'normal' },
        { label: 'Bln 2', value: 345, displayValue: '345', highlight: 'normal' },
        { label: 'Bln 3', value: 380, displayValue: '380', highlight: 'normal' },
        { label: 'Bln 4', value: 415, displayValue: '415', highlight: 'normal' },
        { label: 'Bln 5', value: 450, displayValue: '450', highlight: 'normal' },
        { label: 'Bln 6*', value: 485, displayValue: '485*', highlight: 'target' },
      ],
      takeaway: 'Proyeksi linier Bulan 6 mencapai 485 berkas/minggu, masih kurang 15 berkas dari target 500 (baru tercapai di Bulan 7: 520).',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-6',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Penguatan Hipotesis Berbasis Tabel',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Penguatan Hipotesis dengan Eliminasi Pembaur',
    mnemonic: 'Menguatkan Klaim Kausal = Pastikan Variabel Lingkungan Lain (Tanah, Iklim, Hama) Setara!',
    type: 'mcq',
    prompt:
      'Dinas Pertanian mengajukan hipotesis bahwa penerapan irigasi tetes meningkatkan hasil panen cabai sekaligus menghemat pemakaian air pada musim kemarau. Data uji coba pada empat kelompok tani dengan varietas benih dan luas lahan sama adalah:\n- Kel. Tani 1 (irigasi tetes, pupuk berimbang): panen 11,4 ton/ha, air 3.200 m3\n- Kel. Tani 2 (irigasi tetes, pupuk standar): panen 10,8 ton/ha, air 3.300 m3\n- Kel. Tani 3 (irigasi konvensional, pupuk berimbang): panen 8,2 ton/ha, air 5.400 m3\n- Kel. Tani 4 (irigasi konvensional, pupuk standar): panen 7,6 ton/ha, air 5.600 m3\nFakta tambahan manakah yang PALING MENGUATKAN hipotesis Dinas Pertanian tersebut?',
    options: [
      {
        label: 'A',
        text: 'Seluruh petak lahan pada keempat kelompok tani memiliki jenis tanah, kondisi iklim mikro, dan tingkat serangan hama yang setara sepanjang musim tanam.',
      },
      {
        label: 'B',
        text: 'Harga jual cabai di pasar induk meningkat 15% menjelang akhir musim panen dibandingkan tahun lalu.',
      },
      {
        label: 'C',
        text: 'Kelompok Tani 1 dan 2 memiliki pengalaman budidaya cabai dua kali lebih lama dibandingkan Kelompok Tani 3 dan 4.',
      },
      {
        label: 'D',
        text: 'Biaya pemasangan awal jaringan pipa irigasi tetes lebih tinggi daripada biaya pembuatan parit irigasi konvensional.',
      },
      {
        label: 'E',
        text: 'Pupuk berimbang hanya diberikan kepada kelompok tani yang pernah mengikuti pelatihan pemasaran daring.',
      },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Cek tabel: saat pupuk disamakan (KT1 vs KT3 dan KT2 vs KT4), irigasi tetes selalu unggul tepat +3,2 ton/ha dan hemat ~2.200 m3 air. | Langkah 2: Cara terkuat menguatkan hipotesis adalah menutup faktor pembaur lingkungan (tanah, iklim, hama). | Langkah 3: Coret fakta yang justru melemahkan (C) atau tak relevan ke produktivitas (B, D, E) -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A paling kuat menguatkan hipotesis karena menyingkirkan faktor pembaur agronomis (tanah, iklim mikro, dan hama) sehingga selisih +3,2 ton/ha dan penghematan air makin sah dikaitkan dengan irigasi tetes.\n\nKonsep Kunci: Dalam penalaran induktif tipe penguatan argumen (strengthening), bukti terbaik adalah fakta yang memastikan kelompok perlakuan dan kelompok kontrol setara pada variabel pengganggu.\n\nLangkah Analisis:\n1. Pada data pupuk berimbang, irigasi tetes (KT1: 11,4 ton/ha, 3.200 m3) mengungguli konvensional (KT3: 8,2 ton/ha, 5.400 m3) sebesar +3,2 ton/ha dan hemat 2.200 m3 air.\n2. Pada data pupuk standar, selisih yang sama berulang: KT2 (10,8 ton/ha, 3.300 m3) unggul +3,2 ton/ha dan hemat 2.300 m3 air dibanding KT4 (7,6 ton/ha, 5.600 m3).\n3. Kepastian bahwa jenis tanah, iklim mikro, dan serangan hama setara di keempat kelompok menutup kemungkinan bahwa lonjakan panen disebabkan faktor lingkungan di luar sistem irigasi.\n\nAnalisis Opsi & Jebakan:\n- Opsi C: Justru MELEMAHKAN hipotesis karena menghadirkan pembaur berupa perbedaan pengalaman petani.\n- Opsi B, D, & E: Membahas harga pasar, biaya investasi, dan syarat pemasaran yang tidak menguji hubungan kausal antara irigasi tetes dan hasil panen/penggunaan air.',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Hasil Panen Cabai Uji Coba Irigasi (Ton/Ha)',
      subtitle: 'Hijau: Irigasi Tetes (hemat ~40% air) | Biru: Konvensional (selisih konsisten +3,2 t/ha)',
      mode: 'bar',
      unit: 't/ha',
      points: [
        { label: 'KT-1 (Tetes+PB)', value: 11.4, displayValue: '11,4 t', highlight: 'target' },
        { label: 'KT-2 (Tetes+PS)', value: 10.8, displayValue: '10,8 t', highlight: 'target' },
        { label: 'KT-3 (Konv+PB)', value: 8.2, displayValue: '8,2 t', highlight: 'normal' },
        { label: 'KT-4 (Konv+PS)', value: 7.6, displayValue: '7,6 t', highlight: 'normal' },
      ],
      takeaway: 'Keunggulan +3,2 ton/ha konsisten pada kedua jenis pupuk; kesetaraan tanah, iklim, dan hama menguatkan kausalitas.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-7',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Kontrol Variabel Waktu Layanan Klinik',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Pembandingan Multi-Variabel pada Data Audit',
    mnemonic: 'Bandingkan Bougenvil (2 Apoteker + E-Resep = 13 mnt) vs Cempaka (4 Apoteker + Manual = 27 mnt)!',
    type: 'mcq',
    prompt:
      'Audit mutu layanan farmasi pada lima klinik pratama dengan beban harian hampir sama (sekitar 180 resep/hari) mencatat data rata-rata waktu tunggu pengambilan obat sebagai berikut:\n- Klinik Anggrek: 3 apoteker, resep elektronik aktif, waktu tunggu 11 menit.\n- Klinik Bougenvil: 2 apoteker, resep elektronik aktif, waktu tunggu 13 menit.\n- Klinik Edelweis: 3 apoteker, resep elektronik aktif, waktu tunggu 12 menit.\n- Klinik Cempaka: 4 apoteker, resep kertas manual, waktu tunggu 27 menit.\n- Klinik Dahlia: 2 apoteker, resep kertas manual, waktu tunggu 31 menit.\nSimpulan induktif yang paling tepat berdasarkan pola perbandingan lima klinik tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Menambah jumlah apoteker menjadi empat orang selalu menjamin waktu tunggu obat di bawah 15 menit.',
      },
      {
        label: 'B',
        text: 'Klinik yang hanya memiliki dua apoteker mustahil mencapai waktu tunggu obat di bawah 20 menit.',
      },
      {
        label: 'C',
        text: 'Jumlah apoteker terbukti tidak memiliki pengaruh sedikit pun terhadap kecepatan penyiapan obat di klinik mana pun.',
      },
      {
        label: 'D',
        text: 'Penerapan sistem resep elektronik lebih erat berkaitan dengan singkatnya waktu tunggu obat dibandingkan sekadar memperbanyak jumlah apoteker.',
      },
      {
        label: 'E',
        text: 'Waktu tunggu terlama di Klinik Dahlia terutama disebabkan volume resep hariannya dua kali lipat dari Klinik Anggrek.',
      },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Kelompokkan E-Resep (11, 12, 13 mnt) vs Manual (27, 31 mnt) -> selisihnya sangat lebar (>2x lebih cepat). | Langkah 2: Cek bukti silang: Bougenvil (2 apoteker, e-resep) = 13 mnt, jauh mengalahkan Cempaka (4 apoteker, manual) = 27 mnt. | Langkah 3: Coret klaim absolut "tidak berpengaruh sedikit pun" (C) karena 4 vs 2 apoteker di manual tetap beda 4 mnt -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D secara tepat menangkap faktor yang paling dominan membedakan kecepatan layanan tanpa menyangkal pengaruh sekunder jumlah apoteker.\n\nKonsep Kunci: Analisis induktif dua variabel bebas dilakukan dengan membandingkan pasangan silang (jumlah staf kecil + sistem digital vs jumlah staf besar + sistem manual).\n\nLangkah Analisis:\n1. Seluruh klinik dengan resep elektronik mencatat waktu tunggu sangat singkat (11-13 menit), termasuk Klinik Bougenvil yang hanya memiliki 2 apoteker (13 menit).\n2. Sebaliknya, seluruh klinik dengan resep kertas manual mencatat waktu tunggu lama (27-31 menit), termasuk Klinik Cempaka yang memiliki jumlah apoteker terbanyak yaitu 4 orang (27 menit).\n3. Walaupun tambahan apoteker tetap memberi sedikit percepatan dalam kelompok yang sama (misalnya 27 vs 31 menit pada sistem manual), penerapan resep elektronik jauh lebih menentukan.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & B: Langsung terbantahkan oleh data Klinik Cempaka (4 apoteker, 27 menit) dan Klinik Bougenvil (2 apoteker, 13 menit).\n- Opsi C: Terlalu ekstrem ("tidak memiliki pengaruh sedikit pun") padahal di dalam sistem yang sama penambahan apoteker tetap menurunkan durasi 1-4 menit.\n- Opsi E: Bertentangan dengan premis soal yang menyatakan beban harian kelima klinik hampir sama (~180 resep/hari).',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Rata-Rata Waktu Tunggu Obat per Klinik (Menit)',
      subtitle: 'Hijau: Resep Elektronik (11-13 mnt) | Kuning: Resep Manual (27-31 mnt)',
      mode: 'bar',
      unit: 'mnt',
      points: [
        { label: 'Anggrek (3)', value: 11, displayValue: '11 mnt', highlight: 'target' },
        { label: 'Edelweis (3)', value: 12, displayValue: '12 mnt', highlight: 'target' },
        { label: 'Bougenvil (2)', value: 13, displayValue: '13 mnt', highlight: 'target' },
        { label: 'Cempaka (4)', value: 27, displayValue: '27 mnt', highlight: 'anomaly' },
        { label: 'Dahlia (2)', value: 31, displayValue: '31 mnt', highlight: 'anomaly' },
      ],
      takeaway: 'Bougenvil (2 apoteker + e-resep: 13 mnt) mengungguli Cempaka (4 apoteker + manual: 27 mnt).',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-8',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Generalisasi Bersyarat Pelatihan Siber',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Generalisasi Efektivitas Metode Intervensi',
    mnemonic: 'Teori Saja (-4 s.d. -5 Poin) vs Simulasi + Umpan Balik (-18 s.d. -21 Poin) -> Beda 4x Lipat!',
    type: 'mcq',
    prompt:
      'Evaluasi program kesadaran keamanan siber pada lima direktorat mengukur penurunan tingkat klik tautan phishing palsu selama tiga bulan pascapelatihan (semua direktorat bermula di kisaran 26%-30%):\n- Dit. A (modul teori daring saja): turun 4 poin persentase (28% -> 24%)\n- Dit. B (modul teori daring saja): turun 5 poin persentase (30% -> 25%)\n- Dit. C (modul teori + simulasi berkala + umpan balik langsung): turun 21 poin (29% -> 8%)\n- Dit. D (modul teori + simulasi berkala + umpan balik langsung): turun 19 poin (27% -> 8%)\n- Dit. E (simulasi berkala + umpan balik langsung tanpa kelas teori panjang): turun 18 poin (26% -> 8%)\nSimpulan induktif yang paling valid dari hasil evaluasi tersebut adalah:',
    options: [
      {
        label: 'A',
        text: 'Modul teori daring tidak memberikan penurunan risiko klik phishing sama sekali pada seluruh direktorat.',
      },
      {
        label: 'B',
        text: 'Pelaksanaan simulasi phishing berkala yang disertai umpan balik langsung cenderung jauh lebih efektif menekan klik tautan berbahaya dibandingkan modul teori daring semata.',
      },
      {
        label: 'C',
        text: 'Setiap direktorat yang menerapkan simulasi berkala pasti mencapai tingkat klik phishing tepat 0% dalam enam bulan.',
      },
      {
        label: 'D',
        text: 'Penambahan kelas teori keamanan siber terbukti memperburuk kerentanan pegawai terhadap serangan phishing.',
      },
      {
        label: 'E',
        text: 'Pegawai Direktorat A dan B sejak awal memiliki tingkat literasi digital jauh lebih rendah dibandingkan Direktorat C, D, dan E.',
      },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Bandingkan penurunan poin: Dit. A-B (teori saja) hanya 4-5 poin, sedangkan Dit. C-D-E (ada simulasi + umpan balik) mencapai 18-21 poin. | Langkah 2: Coret penyangkalan ekstrem (A, D), ramalan nol mutlak (C), dan klaim kondisi awal salah (E, baseline semua mirip 26-30%) -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B merangkum perbedaan efektivitas antar-metode pelatihan secara terukur dan setia pada angka evaluasi lima direktorat.\n\nKonsep Kunci: Generalisasi induktif yang kuat membandingkan kelompok perlakuan dengan tetap mengakui efek kecil pada kelompok kontrol dan menghindari jaminan absolut.\n\nLangkah Analisis:\n1. Direktorat A dan B yang hanya memperoleh modul teori daring mencatat penurunan moderat sebesar 4 dan 5 poin persentase (tingkat akhir masih 24%-25%).\n2. Direktorat C, D, dan E yang menerapkan simulasi phishing berkala disertai umpan balik langsung mencatat penurunan tajam 18 hingga 21 poin persentase (tingkat akhir turun ke 8%).\n3. Bahkan Direktorat E yang tanpa kelas teori panjang tetap mencapai penurunan 18 poin, menegaskan peran besar komponen simulasi berkala dan umpan balik langsung.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Keliru menyatakan tidak ada penurunan sama sekali padahal Dit. A dan B tetap turun 4-5 poin.\n- Opsi C: Melakukan over-extrapolation menuju 0% mutlak.\n- Opsi D & E: Bertentangan dengan data karena Dit. C dan D (teori + simulasi) meraih penurunan tertinggi (19-21 poin) dan baseline awal seluruh direktorat hampir setara (26%-30%).',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Penurunan Klik Phishing per Direktorat (Poin %)',
      subtitle: 'Hijau: Ada simulasi berkala + umpan balik (18-21 poin) | Biru: Teori saja (4-5 poin)',
      mode: 'bar',
      unit: 'poin',
      points: [
        { label: 'Dit. A', value: 4, displayValue: '-4 poin', highlight: 'normal' },
        { label: 'Dit. B', value: 5, displayValue: '-5 poin', highlight: 'normal' },
        { label: 'Dit. C', value: 21, displayValue: '-21 poin', highlight: 'target' },
        { label: 'Dit. D', value: 19, displayValue: '-19 poin', highlight: 'target' },
        { label: 'Dit. E', value: 18, displayValue: '-18 poin', highlight: 'target' },
      ],
      takeaway: 'Simulasi berkala + umpan balik langsung menghasilkan penurunan risiko 3,6x hingga 5x lebih besar daripada teori daring semata.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-9',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Siklus Musiman dan Pertumbuhan Tahunan',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Membaca Pola Musiman dan Perbandingan Tahun-ke-Tahun',
    mnemonic: 'Bandingkan Kuartal Sama (Q1: 4,2->4,4; Q2: 4,8->5,0 = +0,2) + Ingat Puncak Kemarau Q3!',
    type: 'mcq',
    prompt:
      'Catatan volume distribusi air bersih PDAM Kota Lembah Biru selama enam kuartal terakhir adalah sebagai berikut:\n- Q1 2024 (musim hujan): 4,2 juta m3\n- Q2 2024 (pancaroba): 4,8 juta m3\n- Q3 2024 (puncak kemarau): 6,1 juta m3\n- Q4 2024 (awal hujan): 4,5 juta m3\n- Q1 2025 (musim hujan): 4,4 juta m3\n- Q2 2025 (pancaroba): 5,0 juta m3\nBerdasarkan pola data musiman dan perbandingan tahunan tersebut, simpulan induktif yang paling tepat adalah:',
    options: [
      {
        label: 'A',
        text: 'Penurunan volume dari Q3 2024 ke Q4 2024 membuktikan bahwa jumlah pelanggan PDAM menyusut drastis.',
      },
      {
        label: 'B',
        text: 'Kebutuhan air pada Q3 2025 dipastikan turun di bawah 4,5 juta m3 mengikuti rata-rata dua kuartal awal tahun.',
      },
      {
        label: 'C',
        text: 'Volume distribusi air meningkat secara linier sebesar 0,6 juta m3 setiap kuartal tanpa dipengaruhi faktor musim.',
      },
      {
        label: 'D',
        text: 'Volume distribusi air pada semester pertama 2025 mengalami penurunan dibandingkan periode yang sama tahun 2024.',
      },
      {
        label: 'E',
        text: 'Konsumsi air memperlihatkan siklus musiman yang memuncak pada kuartal kemarau (Q3) disertai pertumbuhan tahunan konsisten +0,2 juta m3, sehingga kebutuhan Q3 2025 berpotensi melampaui 6,1 juta m3.',
      },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Cek pola musiman 2024: memuncak tajam di Q3 kemarau (6,1 jt m3) lalu turun saat hujan. | Langkah 2: Bandingkan tahun-ke-tahun (YoY): Q1 naik 4,2 -> 4,4 (+0,2) dan Q2 naik 4,8 -> 5,0 (+0,2). | Langkah 3: Gabungkan siklus puncak Q3 + tren YoY +0,2 -> Q3 2025 berpotensi melampaui 6,1 jt m3 -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E secara tepat memadukan pola siklis musiman (lonjakan puncak Q3) dengan pertumbuhan tahun-ke-tahun (YoY +0,2 juta m3) untuk memproyeksikan potensi kebutuhan Q3 2025.\n\nKonsep Kunci: Data berkala yang dipengaruhi musim tidak boleh diekstrapolasi secara linier antar-kuartal berdekatan; perbandingan tren sejati dilakukan pada kuartal yang sama antar-tahun (YoY).\n\nLangkah Analisis:\n1. Pola intra-tahunan 2024 menunjukkan siklus musiman jelas: terendah saat hujan (Q1: 4,2 dan Q4: 4,5), naik pada pancaroba (Q2: 4,8), dan memuncak tajam pada kemarau (Q3: 6,1).\n2. Perbandingan tahunan pada kuartal sepadan menunjukkan pertumbuhan tipis namun konsisten: Q1 2025 (4,4) > Q1 2024 (4,2) sebesar +0,2 juta m3, serta Q2 2025 (5,0) > Q2 2024 (4,8) sebesar +0,2 juta m3.\n3. Jika siklus musiman dan tren tahunan +0,2 juta m3 berlanjut, kebutuhan puncak Q3 2025 berpotensi melampaui angka 6,1 juta m3 (mendekati 6,3 juta m3).\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Salah menafsirkan penurunan musiman awal hujan sebagai kehilangan pelanggan.\n- Opsi B & C: Mengabaikan pola lonjakan musiman Q3 atau memaksakan kenaikan linier konstan.\n- Opsi D: Terbalik secara faktual karena semester pertama 2025 (9,4 juta m3) lebih tinggi daripada semester pertama 2024 (9,0 juta m3).',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Distribusi Air Bersih PDAM (Juta m3)',
      subtitle: 'Puncak kemarau Q3 (6,1 jt) + pertumbuhan YoY stabil +0,2 jt m3 di Q1 & Q2 2025',
      mode: 'line',
      unit: 'Jt m3',
      points: [
        { label: "Q1'24", value: 4.2, displayValue: '4,2', highlight: 'normal' },
        { label: "Q2'24", value: 4.8, displayValue: '4,8', highlight: 'normal' },
        { label: "Q3'24", value: 6.1, displayValue: '6,1', highlight: 'anomaly' },
        { label: "Q4'24", value: 4.5, displayValue: '4,5', highlight: 'normal' },
        { label: "Q1'25", value: 4.4, displayValue: '4,4', highlight: 'target' },
        { label: "Q2'25", value: 5.0, displayValue: '5,0', highlight: 'target' },
      ],
      takeaway: 'Perbandingan tahun-ke-tahun konsisten naik +0,2 juta m3; lonjakan kemarau Q3 2025 berpotensi melampaui 6,1 juta m3.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ind-10',
    category: 'TIU',
    subtopic: 'Penalaran Induktif - Proyeksi Percepatan Beban dan Batas Server',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Penalaran Induktif: Ekstrapolasi Percepatan Bertingkat vs Ambang Kapasitas',
    mnemonic: 'Selisih Naik +100 Tiap Semester (+300, +400, +500, +600 -> +700) => 3.700 > Batas 3.500!',
    type: 'mcq',
    prompt:
      'Laporan pemantauan portal pembayaran PNBP digital mencatat rata-rata beban puncak transaksi per menit (TPM) selama lima semester terakhir:\n- Sem I 2023: 1.200 TPM\n- Sem II 2023: 1.500 TPM\n- Sem I 2024: 1.900 TPM\n- Sem II 2024: 2.400 TPM\n- Sem I 2025: 3.000 TPM\nBatas kapasitas aman infrastruktur server saat ini sebelum risiko pelambatan berat adalah 3.500 TPM.\nSimpulan induktif yang paling tepat untuk perencanaan Sem II 2025 adalah:',
    options: [
      {
        label: 'A',
        text: 'Beban puncak Sem II 2025 diproyeksikan hanya 3.300 TPM sehingga kapasitas server saat ini masih aman hingga dua tahun ke depan.',
      },
      {
        label: 'B',
        text: 'Kenaikan beban antarsemester selalu konstan sebesar 600 TPM sehingga beban Sem II 2025 tepat menyentuh 3.600 TPM.',
      },
      {
        label: 'C',
        text: 'Jika pola percepatan pertumbuhan beban berlanjut, beban puncak Sem II 2025 diproyeksikan mendekati 3.700 TPM sehingga melampaui batas aman 3.500 TPM dan perlu peningkatan kapasitas server.',
      },
      {
        label: 'D',
        text: 'Portal pembayaran PNBP dipastikan lumpuh total sepanjang seluruh bulan pada Sem II 2025 tanpa dapat diantisipasi.',
      },
      {
        label: 'E',
        text: 'Batas aman kapasitas server sebesar 3.500 TPM baru berpotensi terlampaui pada Sem II 2026.',
      },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Hitung lompatan antarsemester: +300, +400, +500, +600 (bertambah +100 tiap semester). | Langkah 2: Proyeksi lompatan Sem II 2025 = +700 -> 3.000 + 700 = 3.700 TPM. | Langkah 3: Karena 3.700 > batas aman 3.500 (+200 TPM), pilih proyeksi bersyarat 3.700 -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C menghitung proyeksi tren percepatan secara tepat (3.700 TPM), membandingkannya dengan ambang kapasitas aman (3.500 TPM), dan menyajikannya dengan kalimat induktif bersyarat.\n\nKonsep Kunci: Pada data dengan percepatan (selisih tingkat kedua konstan), proyeksi periode berikutnya diperoleh dengan menambah percepatan terbaru sebelum membandingkan dengan batas kapasitas.\n\nLangkah Analisis:\n1. Hitung pertumbuhan beban tiap semester: 1.500 - 1.200 = +300; 1.900 - 1.500 = +400; 2.400 - 1.900 = +500; dan 3.000 - 2.400 = +600 TPM.\n2. Kenaikan bertambah konstan +100 TPM setiap semester, sehingga proyeksi kenaikan Sem II 2025 adalah 600 + 100 = +700 TPM.\n3. Proyeksi beban puncak Sem II 2025 menjadi 3.000 + 700 = 3.700 TPM, melampaui ambang aman 3.500 TPM sebesar 200 TPM sehingga diperlukan ekspansi kapasitas sebelum periode tersebut.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Salah menganggap kenaikan tetap sebesar +300 TPM seperti periode awal.\n- Opsi B: Menganggap kenaikan tetap +600 TPM sehingga mengabaikan percepatan +100 per semester.\n- Opsi D & E: Mengandung klaim fatalistik absolut ("lumpuh total tanpa dapat diantisipasi") atau keliru mengundur waktu terlampauinya ambang aman.',
    explanationVisual: {
      kind: 'trend_chart',
      title: 'Beban Puncak Portal PNBP (Transaksi/Menit)',
      subtitle: 'Percepatan +300, +400, +500, +600 -> proyeksi S2 2025 di 3.700 TPM (Batas aman: 3.500)',
      mode: 'line',
      unit: 'TPM',
      points: [
        { label: "S1'23", value: 1200, displayValue: '1.200', highlight: 'normal' },
        { label: "S2'23", value: 1500, displayValue: '1.500', highlight: 'normal' },
        { label: "S1'24", value: 1900, displayValue: '1.900', highlight: 'normal' },
        { label: "S2'24", value: 2400, displayValue: '2.400', highlight: 'normal' },
        { label: "S1'25", value: 3000, displayValue: '3.000', highlight: 'normal' },
        { label: "S2'25*", value: 3700, displayValue: '3.700*', highlight: 'anomaly' },
      ],
      takeaway: 'Proyeksi Sem II 2025 (3.700 TPM) melewati batas aman 3.500 TPM (+200 TPM), menuntut peningkatan kapasitas server.',
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },

  // ==========================================================================
  // 2. PENALARAN ANALITIS (10 SOAL: pv-2026-ana-1 .. pv-2026-ana-10)
  // ==========================================================================
  {
    id: 'pv-2026-ana-1',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Urutan Antrean Loket 6 Pemohon',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PV_FR_YEAR,
    patternName: 'Urutan Linier 6 Posisi dengan Jangkar Ujung dan Jarak Tetap',
    mnemonic: 'Erna = 1 + Jarak 2 Orang (C _ _ D) + Fikri > Doni => Cici=2, Doni=5, Fikri=6!',
    type: 'mcq',
    prompt:
      'Enam pemohon paspor (Arman, Bella, Cici, Doni, Erna, dan Fikri) berdiri dalam satu antrean loket dari nomor urut 1 (paling depan) hingga nomor urut 6 (paling belakang) dengan ketentuan:\n(1) Arman berdiri tepat di depan Bella.\n(2) Di antara Cici dan Doni terdapat tepat dua orang pemohon lain, dengan Cici berada lebih depan daripada Doni.\n(3) Erna berada di antrean paling depan (nomor 1).\n(4) Fikri berada di belakang Doni.\nPemohon manakah yang berdiri pada urutan antrean ke-4?',
    options: [
      { label: 'A', text: 'Arman' },
      { label: 'B', text: 'Bella' },
      { label: 'C', text: 'Cici' },
      { label: 'D', text: 'Doni' },
      { label: 'E', text: 'Fikri' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Kunci nomor 1 = Erna. | Langkah 2: Jarak tepat 2 orang (Doni - Cici = 3) di slot 2..6 hanya (2,5) atau (3,6); karena Fikri di belakang Doni, Doni tidak mungkin 6 -> wajib Cici=2, Doni=5, Fikri=6! | Langkah 3: Blok [Arman, Bella] mengisi sisa (3,4) -> antrean ke-4 adalah Bella -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B (Bella) adalah satu-satunya jawaban sah karena seluruh enam posisi antrean terkunci tunggal menjadi Erna, Cici, Arman, Bella, Doni, Fikri.\n\nKonsep Kunci: Syarat "terdapat tepat 2 orang di antara Cici dan Doni" berarti selisih nomor urut adalah 3, dan syarat satu orang di belakang Doni langsung mengeliminasi posisi ujung belakang.\n\nLangkah Analisis:\n1. Ketentuan (3) mengunci posisi 1 = Erna.\n2. Ketentuan (2) mengharuskan posisi(Doni) - posisi(Cici) = 3 pada sisa slot {2, 3, 4, 5, 6}, sehingga pasangan (Cici, Doni) hanya mungkin (2, 5) atau (3, 6).\n3. Ketentuan (4) menempatkan Fikri di belakang Doni, sehingga Doni tidak boleh berada di nomor 6. Otomatis Cici = 2, Doni = 5, dan Fikri = 6.\n4. Dua posisi tersisa yaitu 3 dan 4 diisi tepat oleh pasangan berurutan [Arman, Bella] sesuai ketentuan (1), sehingga Arman = 3 dan Bella = 4.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Arman berada di antrean ke-3 (tepat di depan Bella), bukan ke-4.\n- Opsi C & D: Cici berada di nomor 2 dan Doni di nomor 5.\n- Opsi E: Fikri berada paling belakang di nomor 6.',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Susunan Final Antrean Loket Paspor (1 s.d. 6)',
      subtitle: 'Urutan tunggal dari depan (1) ke belakang (6)',
      layout: 'row',
      slots: [
        { position: 'Antrean 1', entity: 'Erna', note: 'Jangkar depan' },
        { position: 'Antrean 2', entity: 'Cici', note: 'Jarak 2 ke Doni' },
        { position: 'Antrean 3', entity: 'Arman', note: 'Depan Bella' },
        { position: 'Antrean 4', entity: 'Bella', note: 'Target posisi ke-4', highlight: true },
        { position: 'Antrean 5', entity: 'Doni', note: 'Depan Fikri' },
        { position: 'Antrean 6', entity: 'Fikri', note: 'Belakang Doni' },
      ],
      constraints: ['Erna = 1', 'Doni - Cici = 3', 'Fikri > Doni', 'Blok [Arman, Bella]'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-2',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Penataan Gedung 6 Lantai Laboratorium',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Posisi Vertikal 6 Lantai + Jarak Tetap dan Paritas Genap',
    mnemonic: 'Limbah = Tanah + 3 & Bising > Limbah => (Tanah, Limbah) Hanya (1,4) atau (2,5) -> Uji Pangan Genap!',
    type: 'mcq',
    prompt:
      'Enam laboratorium pengujian lingkungan (Lab Air, Lab Bising, Lab Limbah, Lab Pangan, Lab Tanah, dan Lab Udara) menempati sebuah gedung 6 lantai (Lantai 1 terbawah hingga Lantai 6 teratas), masing-masing satu lantai berbeda dengan ketentuan:\n(1) Lab Pangan berada tepat satu lantai di atas Lab Air.\n(2) Lab Limbah berada tepat tiga lantai di atas Lab Tanah.\n(3) Lab Bising berada di lantai yang lebih tinggi daripada Lab Limbah.\n(4) Lab Udara berada di lantai paling bawah (Lantai 1) atau paling atas (Lantai 6).\n(5) Lab Pangan berada di lantai bernomor genap.\nLaboratorium yang menempati Lantai 4 dan Lantai 6 secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Lab Limbah dan Lab Udara.' },
      { label: 'B', text: 'Lab Air dan Lab Bising.' },
      { label: 'C', text: 'Lab Pangan dan Lab Udara.' },
      { label: 'D', text: 'Lab Pangan dan Lab Bising.' },
      { label: 'E', text: 'Lab Limbah dan Lab Bising.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Limbah = Tanah + 3 dan Bising > Limbah -> Limbah maksimal Lantai 5, jadi (Tanah, Limbah) hanya (1,4) atau (2,5). | Langkah 2: Uji (1,4): Udara wajib L6, Bising = L5, sisa {2,3} memaksa Pangan = L3 (ganjil, gugur!). | Langkah 3: Wajib (Tanah, Limbah) = (2,5) -> Bising = L6, Udara = L1, sisa {3,4} = [Air, Pangan] -> L4 & L6 = Lab Pangan dan Lab Bising -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D (Lab Pangan dan Lab Bising) diperoleh karena syarat lantai genap untuk Lab Pangan menggugurkan satu-satunya kandidat alternatif dan mengunci seluruh enam lantai.\n\nKonsep Kunci: Kombinasi jarak vertikal tetap (selisih 3 lantai) dengan batas atas (ada unit lebih tinggi) langsung memotong ruang pencarian menjadi dua kasus saja.\n\nLangkah Analisis:\n1. Dari ketentuan (2) dan (3), Lab Limbah = Lab Tanah + 3 dan ada Lab Bising di atas Lab Limbah, sehingga Lab Limbah paling tinggi berada di Lantai 5. Pasangan (Tanah, Limbah) yang mungkin hanya (1, 4) atau (2, 5).\n2. Uji Kasus 1 (Tanah = 1, Limbah = 4): Karena Lantai 1 sudah terisi, ketentuan (4) memaksa Udara = 6, lalu ketentuan (3) memaksa Bising = 5. Sisa Lantai 2 dan 3 diisi [Air = 2, Pangan = 3], yang melanggar ketentuan (5) karena 3 ganjil.\n3. Uji Kasus 2 (Tanah = 2, Limbah = 5): Ketentuan (3) memaksa Bising = 6, lalu ketentuan (4) memaksa Udara = 1. Sisa Lantai 3 dan 4 diisi [Air = 3, Pangan = 4], memenuhi ketentuan (5) karena 4 genap.\n4. Susunan lengkap dari bawah ke atas: L1 Udara, L2 Tanah, L3 Air, L4 Pangan, L5 Limbah, L6 Bising.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & C: Terjebak pada Kasus 1 tanpa menguji syarat lantai genap untuk Lab Pangan.\n- Opsi B & E: Menukar posisi pasangan blok [Air, Pangan] atau menggeser posisi Lab Limbah.',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Denah Vertikal 6 Lantai Laboratorium Pengujian',
      subtitle: 'Hanya Kasus (Tanah=2, Limbah=5) yang memenuhi syarat Pangan di lantai genap',
      layout: 'row',
      slots: [
        { position: 'Lantai 1', entity: 'Lab Udara', note: 'Ujung bawah' },
        { position: 'Lantai 2', entity: 'Lab Tanah', note: 'Limbah - 3' },
        { position: 'Lantai 3', entity: 'Lab Air', note: 'Bawah Pangan' },
        { position: 'Lantai 4', entity: 'Lab Pangan', note: 'Genap (Target L4)', highlight: true },
        { position: 'Lantai 5', entity: 'Lab Limbah', note: 'Tanah + 3' },
        { position: 'Lantai 6', entity: 'Lab Bising', note: 'Di atas Limbah (Target L6)', highlight: true },
      ],
      constraints: ['Limbah = Tanah + 3', 'Bising > Limbah', 'Udara in {L1, L6}', 'Pangan = Air + 1 (Genap)'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-3',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Meja Melingkar 6 Narasumber Diskusi',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Penataan Meja Melingkar 6 Kursi + Arah Kiri-Kanan Menghadap Pusat',
    mnemonic: 'Menghadap Pusat Meja Bundar: Kiri = Searah Jarum Jam (+1), Kanan = Lawan Jarum Jam (-1)',
    type: 'mcq',
    prompt:
      'Enam narasumber diskusi panel (Nando, Oki, Putri, Qori, Raka, dan Sinta) duduk mengelilingi meja bundar berjumlah 6 kursi berjarak sama dan seluruhnya menghadap ke pusat meja dengan ketentuan:\n(1) Nando duduk tepat berhadapan dengan Putri.\n(2) Oki duduk tepat di sebelah kiri Nando.\n(3) Raka duduk tepat berhadapan dengan Oki.\n(4) Sinta tidak duduk bersebelahan dengan Putri.\nSiapakah yang duduk tepat berhadapan dengan Sinta dan siapakah yang duduk tepat di sebelah kiri Putri secara berurutan?',
    options: [
      { label: 'A', text: 'Qori dan Raka.' },
      { label: 'B', text: 'Qori dan Oki.' },
      { label: 'C', text: 'Raka dan Qori.' },
      { label: 'D', text: 'Nando dan Raka.' },
      { label: 'E', text: 'Oki dan Qori.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Nomor kursi 1-6 searah jarum jam (hadapan: 1-4, 2-5, 3-6). Kunci 1=Nando, 4=Putri. | Langkah 2: Menghadap pusat, kiri = searah jarum jam (+1), jadi 2=Oki dan hadapannya 5=Raka. | Langkah 3: Sisa {3,6}; Sinta jauh dari Putri(4) -> 6=Sinta, 3=Qori. Hadapan Sinta(6) = Qori(3), kiri Putri(4) = kursi 5 = Raka -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A (Qori dan Raka) adalah satu-satunya hasil deduksi konsisten pada tata letak meja bundar 6 kursi menghadap pusat.\n\nKonsep Kunci: Pada penomoran kursi 1 hingga 6 searah jarum jam dengan peserta menghadap ke pusat meja, posisi sebelah kiri selalu berada satu langkah searah jarum jam (+1) dan pasangan berhadapan berselisih 3 nomor.\n\nLangkah Analisis:\n1. Tetapkan pasangan berhadapan (1-4), (2-5), dan (3-6), lalu kunci Nando = 1 sehingga ketentuan (1) menempatkan Putri = 4.\n2. Sesuai ketentuan (2), sebelah kiri Nando (kursi 1, menghadap pusat) adalah kursi 2, maka Oki = 2. Ketentuan (3) langsung menempatkan Raka di hadapan Oki, yaitu kursi 5.\n3. Kursi tersisa adalah 3 dan 6 untuk Qori dan Sinta. Karena kursi 3 bersebelahan langsung dengan Putri (kursi 4), ketentuan (4) memaksa Sinta = 6 dan Qori = 3.\n4. Dari susunan lengkap searah jarum jam (1:Nando, 2:Oki, 3:Qori, 4:Putri, 5:Raka, 6:Sinta), yang berhadapan dengan Sinta (6) adalah Qori (3), dan sebelah kiri Putri (4 + 1 = 5) adalah Raka.\n\nAnalisis Opsi & Jebakan:\n- Opsi B & E: Keliru membaca arah kanan-kiri pada kursi Putri atau salah memetakan hadapan Sinta.\n- Opsi C: Menukar urutan antara jawaban pertama (Qori) dan jawaban kedua (Raka).',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Posisi Duduk Meja Bundar (Urutan Searah Jarum Jam)',
      subtitle: 'Pasangan berhadapan: K1-K4, K2-K5, K3-K6 | Arah kiri = +1 searah jarum jam',
      layout: 'row',
      slots: [
        { position: 'Kursi 1', entity: 'Nando', note: 'Hadapan Putri' },
        { position: 'Kursi 2', entity: 'Oki', note: 'Kiri Nando' },
        { position: 'Kursi 3', entity: 'Qori', note: 'Hadapan Sinta (Target 1)', highlight: true },
        { position: 'Kursi 4', entity: 'Putri', note: 'Hadapan Nando' },
        { position: 'Kursi 5', entity: 'Raka', note: 'Kiri Putri (Target 2)', highlight: true },
        { position: 'Kursi 6', entity: 'Sinta', note: 'Tidak dekat Putri' },
      ],
      constraints: ['Hadapan: Nando-Putri', 'Hadapan: Oki-Raka', 'Kiri(Nando) = Oki', 'Sinta != tetangga Putri'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-4',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Jadwal Kunjungan Inspeksi Senin sampai Jumat',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Penjadwalan 5 Hari dengan Jarak Tepat 2 Hari dan Blok Berurutan',
    mnemonic: 'Jarak Tepat 2 Hari di Rentang 5 Hari => Hanya (1,4) atau (2,5) -> Uji Stasiun < Pelabuhan!',
    type: 'mcq',
    prompt:
      'Tim pengawas keselamatan kerja menjadwalkan kunjungan ke lima lokasi berbeda (Bandara, Gudang, Pelabuhan, Stasiun, dan Terminal) masing-masing tepat satu hari dari Senin hingga Jumat dengan ketentuan:\n(1) Kunjungan ke Bandara dilaksanakan tepat satu hari setelah Pelabuhan.\n(2) Di antara jadwal kunjungan Terminal dan Gudang terdapat tepat dua hari lokasi lain.\n(3) Stasiun dikunjungi lebih awal daripada Pelabuhan.\n(4) Terminal tidak dikunjungi pada hari Jumat.\nLokasi yang dikunjungi pada hari Selasa dan hari Kamis secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Pelabuhan dan Gudang.' },
      { label: 'B', text: 'Terminal dan Gudang.' },
      { label: 'C', text: 'Stasiun dan Bandara.' },
      { label: 'D', text: 'Pelabuhan dan Bandara.' },
      { label: 'E', text: 'Terminal dan Bandara.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Beri indeks Senin=1..Jumat=5. Jarak 2 hari antara Terminal dan Gudang berarti selisih 3 -> pasangan {T,G} hanya {1,4} atau {2,5}. | Langkah 2: Jika {T,G}={1,4}, blok [Pelabuhan, Bandara] terpaksa di (2,3) dan Stasiun = 5 (melanggar Stasiun < Pelabuhan!). | Langkah 3: Wajib {T,G}={2,5} dengan Terminal != 5 -> Terminal=2, Gudang=5, Stasiun=1, [Pelabuhan, Bandara]=(3,4) -> Selasa & Kamis = Terminal dan Bandara -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E (Terminal dan Bandara) dihasilkan dari satu-satunya jadwal 5 hari yang memenuhi seluruh syarat jarak dan urutan.\n\nKonsep Kunci: Syarat "tepat dua hari di antara A dan B" pada jadwal 5 hari membatasi pasangan posisi menjadi dua pilihan ekstrem saja: (Senin, Kamis) atau (Selasa, Jumat).\n\nLangkah Analisis:\n1. Indeks hari Senin = 1 hingga Jumat = 5. Ketentuan (2) memberi |pos(Terminal) - pos(Gudang)| = 3, sehingga pasangan harinya hanya {1, 4} atau {2, 5}.\n2. Uji {1, 4}: Sisa hari {2, 3, 5} hanya menyediakan satu pasangan berurutan (2, 3) untuk blok [Pelabuhan, Bandara], sehingga Stasiun terpaksa jatuh pada hari ke-5 (Jumat). Ini melanggar ketentuan (3) karena Stasiun harus lebih awal daripada Pelabuhan.\n3. Uji {2, 5}: Ketentuan (4) melarang Terminal pada hari ke-5, maka Terminal = 2 (Selasa) dan Gudang = 5 (Jumat). Sisa hari {1, 3, 4} menempatkan blok [Pelabuhan, Bandara] di (3, 4) dan Stasiun = 1 (Senin), konsisten dengan Stasiun (1) < Pelabuhan (3).\n4. Jadwal final: Senin Stasiun, Selasa Terminal, Rabu Pelabuhan, Kamis Bandara, Jumat Gudang.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & D: Berasal dari kasus gagal {1, 4} yang melanggar posisi Stasiun sebelum Pelabuhan.\n- Opsi B: Mengira Gudang jatuh pada hari Kamis karena lupa jarak dua hari penuh dari Selasa (Selasa ke Jumat).',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Jadwal Kunjungan Inspeksi (Senin-Jumat)',
      subtitle: 'Hanya pasangan jarak 3 di (Selasa, Jumat) yang memungkinkan Stasiun < Pelabuhan',
      layout: 'row',
      slots: [
        { position: 'Senin', entity: 'Stasiun', note: 'Sebelum Pelabuhan' },
        { position: 'Selasa', entity: 'Terminal', note: 'Bukan Jumat (Target 1)', highlight: true },
        { position: 'Rabu', entity: 'Pelabuhan', note: 'Awal blok [P, B]' },
        { position: 'Kamis', entity: 'Bandara', note: 'Setelah Pelabuhan (Target 2)', highlight: true },
        { position: 'Jumat', entity: 'Gudang', note: 'Jarak 2 hari dari Terminal' },
      ],
      constraints: ['|Terminal - Gudang| = 3', 'Terminal != Jumat', 'Blok [Pelabuhan, Bandara]', 'Stasiun < Pelabuhan'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-5',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Jadwal Piket Layanan Senin sampai Sabtu',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Penjadwalan 6 Hari + Jangkar Tengah, Jarak 2 Hari & Blok Terikat',
    mnemonic: 'Ehsan=3 Kunci Tengah -> (Bayu, Clara) Hanya (2,4) atau (4,6) -> Uji Fira > Bayu!',
    type: 'mcq',
    prompt:
      'Pusat layanan informasi menjadwalkan giliran jaga untuk enam operator (Aditya, Bayu, Clara, Dewi, Ehsan, dan Fira) secara bergantian mulai Senin sampai Sabtu (masing-masing tepat sekali jaga) mengikuti ketentuan berikut:\n(1) Giliran Clara jatuh selang dua hari sesudah giliran Bayu.\n(2) Aditya selalu mendapat giliran sehari tepat menjelang Dewi.\n(3) Ehsan telah ditetapkan berjaga pada hari Rabu.\n(4) Jadwal Fira berada sesudah jadwal Bayu.\nPasangan operator yang mengisi giliran hari Selasa dan Jumat secara berturut-turut ialah:',
    options: [
      { label: 'A', text: 'Bayu dan Aditya.' },
      { label: 'B', text: 'Aditya dan Fira.' },
      { label: 'C', text: 'Dewi dan Fira.' },
      { label: 'D', text: 'Dewi dan Bayu.' },
      { label: 'E', text: 'Clara dan Fira.' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Kunci Rabu (3) = Ehsan. | Langkah 2: Clara = Bayu + 2 tanpa menabrak 3 hanya mungkin (2,4) atau (4,6). | Langkah 3: Jika (2,4), blok [Aditya, Dewi] terpaksa di (5,6) sehingga Fira = 1 (melanggar Fira > Bayu=2!). Maka wajib (Bayu, Clara) = (4,6), [Aditya, Dewi] = (1,2), dan Fira = 5 -> Selasa & Jumat = Dewi dan Fira -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C (Dewi dan Fira) merupakan hasil penjadwalan tunggal yang konsisten dari Senin sampai Sabtu.\n\nKonsep Kunci: Jangkar di hari tengah (Rabu = 3) memotong seluruh pasangan berjarak 2 menjadi dua kandidat saja, lalu syarat urutan Fira > Bayu menyingkirkan satu kandidat secara bersih.\n\nLangkah Analisis:\n1. Tetapkan Senin = 1 hingga Sabtu = 6, lalu kunci Ehsan = 3 (ketentuan 3).\n2. Ketentuan (1) mensyaratkan Clara = Bayu + 2 tanpa menempati hari ke-3. Kandidat (1, 3) dan (3, 5) gugur, menyisakan (2, 4) atau (4, 6).\n3. Uji Kasus 1 (Bayu = 2, Clara = 4): Slot tersisa adalah {1, 5, 6}. Blok berurutan [Aditya, Dewi] hanya muat di (5, 6), memaksa Fira = 1. Hal ini melanggar ketentuan (4) karena Fira (1) lebih awal daripada Bayu (2).\n4. Uji Kasus 2 (Bayu = 4, Clara = 6): Slot tersisa adalah {1, 2, 5}. Blok [Aditya, Dewi] menempati (1, 2) dan Fira menempati 5, memenuhi Fira (5) > Bayu (4). Susunan lengkap: Senin Aditya, Selasa Dewi, Rabu Ehsan, Kamis Bayu, Jumat Fira, Sabtu Clara.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Terjebak pada Kasus 1 yang melanggar ketentuan Fira lebih akhir daripada Bayu.\n- Opsi B: Menukar urutan blok [Aditya, Dewi] pada Senin dan Selasa.',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Jadwal Piket Pusat Panggilan (Senin-Sabtu)',
      subtitle: 'Jangkar Rabu (Ehsan) + Fira > Bayu mengunci Bayu=Kamis dan Clara=Sabtu',
      layout: 'row',
      slots: [
        { position: 'Senin', entity: 'Aditya', note: 'Awal blok [A, D]' },
        { position: 'Selasa', entity: 'Dewi', note: 'Target Selasa', highlight: true },
        { position: 'Rabu', entity: 'Ehsan', note: 'Jangkar hari ke-3' },
        { position: 'Kamis', entity: 'Bayu', note: 'Clara - 2' },
        { position: 'Jumat', entity: 'Fira', note: 'Setelah Bayu (Target Jumat)', highlight: true },
        { position: 'Sabtu', entity: 'Clara', note: 'Bayu + 2' },
      ],
      constraints: ['Ehsan = Rabu (3)', 'Clara = Bayu + 2', 'Blok [Aditya, Dewi]', 'Fira > Bayu'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-6',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Penempatan 6 Analis ke 3 Ruangan Kerja',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Distribusi Berkuota 2-2-2 dengan Syarat Berpasangan dan Kondisional',
    mnemonic: 'Irfan != Angsana -> Kamal != Trembesi & != Angsana => Kamal = Mahoni -> Blok {Gita, Irfan} = Trembesi!',
    type: 'mcq',
    prompt:
      'Enam analis kebijakan (Gita, Hendra, Irfan, Julia, Kamal, dan Lina) ditempatkan ke dalam tiga ruangan kerja: Ruang Angsana, Ruang Mahoni, dan Ruang Trembesi. Setiap ruangan diisi tepat 2 analis dengan ketentuan:\n(1) Gita dan Irfan wajib ditempatkan di ruangan yang sama.\n(2) Hendra ditempatkan di Ruang Angsana.\n(3) Jika Kamal ditempatkan di Ruang Trembesi, maka Irfan wajib ditempatkan di Ruang Angsana.\n(4) Jika Julia ditempatkan di Ruang Mahoni, maka Hendra wajib ditempatkan di Ruang Trembesi.\n(5) Kamal tidak boleh seruangan dengan Hendra.\nPasangan analis yang menempati Ruang Angsana dan Ruang Mahoni secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Hendra-Julia di Ruang Angsana dan Kamal-Lina di Ruang Mahoni.' },
      { label: 'B', text: 'Hendra-Lina di Ruang Angsana dan Kamal-Julia di Ruang Mahoni.' },
      { label: 'C', text: 'Hendra-Kamal di Ruang Angsana dan Gita-Irfan di Ruang Mahoni.' },
      { label: 'D', text: 'Hendra-Julia di Ruang Angsana dan Gita-Irfan di Ruang Mahoni.' },
      { label: 'E', text: 'Hendra-Irfan di Ruang Angsana dan Kamal-Lina di Ruang Mahoni.' },
    ],
    correctLabel: 'A',
    fastTrick:
      'Langkah 1: Hendra di Angsana menyisakan 1 kursi -> blok 2 orang {Gita, Irfan} mustahil di Angsana -> Irfan bukan di Angsana! | Langkah 2: Dari (3), Irfan bukan di Angsana memaksa Kamal bukan di Trembesi; dari (5), Kamal bukan di Angsana -> wajib Kamal = Mahoni! | Langkah 3: Angsana & Mahoni tinggal 1 kursi -> {Gita, Irfan} wajib di Trembesi. Dari (4), Hendra bukan di Trembesi -> Julia bukan di Mahoni -> Julia = Angsana, Lina = Mahoni -> Pilihan A.',
    explanation:
      'Inti Jawaban: Pilihan A (Hendra-Julia di Angsana dan Kamal-Lina di Mahoni) adalah satu-satunya pembagian 3 ruangan yang lolos seluruh lima syarat kuota dan kondisional.\n\nKonsep Kunci: Pada soal penempatan berkuota tetap (2-2-2), ruangan yang sudah terisi satu jangkar tidak lagi dapat menampung blok pasangan 2 orang; hasil ini lalu memicu dua syarat kondisional secara berantai.\n\nLangkah Analisis:\n1. Ketentuan (2) menempatkan Hendra di Ruang Angsana (sisa 1 kursi), sehingga blok 2 orang {Gita, Irfan} pada ketentuan (1) mustahil masuk Ruang Angsana. Akibatnya, Irfan dipastikan tidak di Ruang Angsana.\n2. Karena Irfan tidak di Ruang Angsana, ketentuan (3) memastikan Kamal tidak boleh ditempatkan di Ruang Trembesi. Ketentuan (5) juga melarang Kamal seruangan dengan Hendra (Angsana). Satu-satunya ruangan bagi Kamal adalah Ruang Mahoni.\n3. Karena Angsana (Hendra) dan Mahoni (Kamal) masing-masing hanya menyisakan 1 kursi, pasangan {Gita, Irfan} wajib mengisi penuh Ruang Trembesi.\n4. Karena Hendra tidak berada di Ruang Trembesi, ketentuan (4) melarang Julia berada di Ruang Mahoni. Akibatnya Julia menempati kursi sisa di Ruang Angsana bersama Hendra, dan Lina menempati kursi sisa di Ruang Mahoni bersama Kamal.\n\nAnalisis Opsi & Jebakan:\n- Opsi B: Melanggar ketentuan (4) dengan menaruh Julia di Ruang Mahoni saat Hendra di Ruang Angsana.\n- Opsi C & E: Melanggar larangan Kamal-Hendra (ketentuan 5) atau memecah blok wajib {Gita, Irfan}.',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Penempatan Final 6 Analis (Kuota 2 Orang/Ruang)',
      subtitle: 'Dua syarat kondisional mengunci posisi Kamal dan Julia secara tunggal',
      layout: 'table',
      slots: [
        { position: 'Ruang Angsana', entity: 'Hendra & Julia', note: 'Target Ruang 1', highlight: true },
        { position: 'Ruang Mahoni', entity: 'Kamal & Lina', note: 'Target Ruang 2', highlight: true },
        { position: 'Ruang Trembesi', entity: 'Gita & Irfan', note: 'Blok wajib 2 orang' },
      ],
      constraints: ['Hendra = Angsana', 'Blok {Gita, Irfan}', 'Kamal != Trembesi & != Angsana', 'Julia != Mahoni'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-7',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Perbandingan Skor 6 Kandidat Seleksi',
    difficultyLevel: 'HOTS',
    bloomCode: 'C4',
    frYear: PV_FR_YEAR,
    patternName: 'Pemeringkatan 6 Pihak dengan Jarak Tepat 2 Peringkat dan Blok Urutan',
    mnemonic: 'Qais=1 + (Prima, Rina) Selisih 3 => Uji (2,5) vs (3,6) dengan Blok [Nadia, Omar]!',
    type: 'mcq',
    prompt:
      'Enam kandidat formasi pranata komputer (Malik, Nadia, Omar, Prima, Qais, dan Rina) memperoleh skor ujian kompetensi yang seluruhnya berbeda, diurutkan dari Peringkat 1 (skor tertinggi) hingga Peringkat 6 (skor terendah) dengan ketentuan:\n(1) Skor Malik lebih tinggi daripada Nadia, sedangkan skor Nadia lebih tinggi daripada Omar.\n(2) Di antara peringkat Prima dan Rina terdapat tepat dua kandidat lain, dengan skor Prima lebih tinggi daripada Rina.\n(3) Qais meraih skor tertinggi (Peringkat 1).\n(4) Nadia menempati peringkat tepat satu tingkat di atas Omar.\nKandidat yang menempati Peringkat 2 dan Peringkat 5 secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Prima dan Rina.' },
      { label: 'B', text: 'Malik dan Nadia.' },
      { label: 'C', text: 'Prima dan Omar.' },
      { label: 'D', text: 'Malik dan Omar.' },
      { label: 'E', text: 'Nadia dan Rina.' },
    ],
    correctLabel: 'D',
    fastTrick:
      'Langkah 1: Kunci Peringkat 1 = Qais. | Langkah 2: Jarak 2 kandidat antara Prima > Rina berarti Rina - Prima = 3 -> di {2..6} hanya (2,5) atau (3,6). | Langkah 3: Jika (2,5), sisa {3,4,6} memaksa Malik=3, Nadia=4, Omar=6 (tidak berurutan, gugur!). Wajib (Prima, Rina) = (3,6), sisa {2,4,5} -> Malik=2, Nadia=4, Omar=5 -> Peringkat 2 & 5 = Malik dan Omar -> Pilihan D.',
    explanation:
      'Inti Jawaban: Pilihan D (Malik dan Omar) adalah hasil pemeringkatan tunggal karena syarat posisi berurutan [Nadia, Omar] hanya cocok pada satu dari dua posisi pasangan (Prima, Rina).\n\nKonsep Kunci: Ketika tiga pihak telah terurut mutlak (Malik > Nadia > Omar) dan dua di antaranya harus bersebelahan ([Nadia, Omar]), slot tersisa wajib memuat dua nomor berurutan di bagian bawah.\n\nLangkah Analisis:\n1. Ketentuan (3) mengunci Peringkat 1 = Qais.\n2. Ketentuan (2) menyatakan selisih peringkat Prima dan Rina adalah 3 (terdapat 2 kandidat di antara mereka) dengan Prima di atas Rina. Pada sisa peringkat {2, 3, 4, 5, 6}, pasangan (Prima, Rina) hanya mungkin (2, 5) atau (3, 6).\n3. Uji Kasus 1 (Prima = 2, Rina = 5): Sisa peringkat {3, 4, 6} harus diisi urutan Malik > Nadia > Omar, yakni Malik = 3, Nadia = 4, dan Omar = 6. Susunan ini melanggar ketentuan (4) karena Nadia (4) tidak tepat satu tingkat di atas Omar (6).\n4. Uji Kasus 2 (Prima = 3, Rina = 6): Sisa peringkat {2, 4, 5} diisi Malik = 2, Nadia = 4, dan Omar = 5, tepat memenuhi blok [Nadia, Omar] di (4, 5). Urutan final: 1 Qais, 2 Malik, 3 Prima, 4 Nadia, 5 Omar, 6 Rina.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Berasal dari Kasus 1 (Prima=2, Rina=5) tanpa memeriksa keterikatan blok [Nadia, Omar].\n- Opsi B & C: Keliru menukar posisi Malik dengan Prima atau Nadia dengan Omar.',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Peringkat Skor Kompetensi 6 Kandidat (Tertinggi -> Terendah)',
      subtitle: 'Blok berurutan [Nadia, Omar] hanya muat di Peringkat 4-5',
      layout: 'row',
      slots: [
        { position: 'Peringkat 1', entity: 'Qais', note: 'Skor tertinggi' },
        { position: 'Peringkat 2', entity: 'Malik', note: 'Target Peringkat 2', highlight: true },
        { position: 'Peringkat 3', entity: 'Prima', note: 'Jarak 2 ke Rina' },
        { position: 'Peringkat 4', entity: 'Nadia', note: 'Tepat di atas Omar' },
        { position: 'Peringkat 5', entity: 'Omar', note: 'Target Peringkat 5', highlight: true },
        { position: 'Peringkat 6', entity: 'Rina', note: 'Prima + 3' },
      ],
      constraints: ['Qais = 1', 'Rina - Prima = 3', 'Malik > Nadia > Omar', 'Blok [Nadia, Omar]'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-8',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Perbandingan Jarak 5 Pos Pemantauan',
    difficultyLevel: 'MOTS',
    bloomCode: 'C3',
    frYear: PV_FR_YEAR,
    patternName: 'Rantai Perbandingan Jarak 5 Pihak dengan Penyisipan Bersyarat',
    mnemonic: 'Beta Terdekat (1) + Gamma (4) & Delta (5) Terkunci => Sisa {2,3} Diputus oleh Alpha != 2!',
    type: 'mcq',
    prompt:
      'Lima pos pemantauan kualitas sungai (Pos Alpha, Pos Beta, Pos Gamma, Pos Delta, dan Pos Epsilon) memiliki jarak yang seluruhnya berbeda dari Kantor Pusat, diurutkan dari jarak terdekat (urutan 1) hingga terjauh (urutan 5) dengan data berikut:\n(1) Pos Gamma lebih jauh daripada Pos Alpha, tetapi lebih dekat daripada Pos Delta.\n(2) Pos Beta lebih dekat daripada Pos Alpha.\n(3) Pos Epsilon lebih jauh daripada Pos Beta, tetapi lebih dekat daripada Pos Gamma.\n(4) Pos Alpha bukan merupakan pos terdekat kedua dari Kantor Pusat.\nPos pemantauan yang berada pada urutan kedua terdekat dan ketiga terdekat dari Kantor Pusat secara berurutan adalah:',
    options: [
      { label: 'A', text: 'Pos Alpha dan Pos Epsilon.' },
      { label: 'B', text: 'Pos Epsilon dan Pos Alpha.' },
      { label: 'C', text: 'Pos Beta dan Pos Epsilon.' },
      { label: 'D', text: 'Pos Epsilon dan Pos Gamma.' },
      { label: 'E', text: 'Pos Alpha dan Pos Gamma.' },
    ],
    correctLabel: 'B',
    fastTrick:
      'Langkah 1: Rangkai perbandingan (1)-(3): Beta < Alpha < Gamma < Delta dan Beta < Epsilon < Gamma. | Langkah 2: Beta paling dekat (1), sementara Gamma (4) dan Delta (5) paling jauh. | Langkah 3: Di sisa {2,3}, Alpha != 2 -> wajib urutan 2 = Pos Epsilon dan urutan 3 = Pos Alpha -> Pilihan B.',
    explanation:
      'Inti Jawaban: Pilihan B (Pos Epsilon dan Pos Alpha) diperoleh setelah mengunci posisi ujung (Beta = 1, Gamma = 4, Delta = 5) lalu memutus cabang {Alpha, Epsilon} lewat syarat keempat.\n\nKonsep Kunci: Pada rantai perbandingan bercabang (dua objek sama-sama berada di antara A dan B), kunci dulu seluruh posisi pasti di luar cabang, baru terapkan syarat pengecualian.\n\nLangkah Analisis:\n1. Gabungkan ketentuan (1) dan (2) menjadi rantai: Beta < Alpha < Gamma < Delta.\n2. Tambahkan ketentuan (3): Beta < Epsilon < Gamma. Terlihat bahwa Beta lebih dekat daripada keempat pos lainnya sehingga Beta = urutan 1 (terdekat).\n3. Baik Alpha maupun Epsilon lebih dekat daripada Gamma, sedangkan Gamma lebih dekat daripada Delta. Artinya terdapat tiga pos lebih dekat daripada Gamma, sehingga Gamma = urutan 4 dan Delta = urutan 5 (terjauh).\n4. Dua slot tersisa (urutan 2 dan 3) diisi oleh {Alpha, Epsilon}. Karena ketentuan (4) menyatakan Alpha bukan urutan 2, maka urutan 2 = Pos Epsilon dan urutan 3 = Pos Alpha.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Menukar urutan Alpha dan Epsilon sehingga melanggar ketentuan (4).\n- Opsi C & D: Menggeser posisi Beta (seharusnya urutan 1) atau Gamma (seharusnya urutan 4).',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Urutan Jarak 5 Pos Pemantauan dari Kantor Pusat',
      subtitle: 'Dari jarak terdekat (1) hingga terjauh (5)',
      layout: 'row',
      slots: [
        { position: 'Urutan 1', entity: 'Pos Beta', note: 'Terdekat' },
        { position: 'Urutan 2', entity: 'Pos Epsilon', note: 'Target urutan 2', highlight: true },
        { position: 'Urutan 3', entity: 'Pos Alpha', note: 'Bukan urutan 2 (Target 3)', highlight: true },
        { position: 'Urutan 4', entity: 'Pos Gamma', note: 'Di atas Alpha & Epsilon' },
        { position: 'Urutan 5', entity: 'Pos Delta', note: 'Terjauh' },
      ],
      constraints: ['Beta < Alpha < Gamma < Delta', 'Beta < Epsilon < Gamma', 'Alpha != Urutan 2'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-9',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Seleksi Kombinasi Tim 4 dari 6 Personel',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Seleksi Kombinasi Berkuota (4 dari 6) dengan Pasangan Terkunci dan Konflik',
    mnemonic: 'Pilih 4 = Buang 2 -> Dua Pasangan Terkunci {T,U} dan {S,V} Menyisakan 3 Kasus Saja!',
    type: 'mcq',
    prompt:
      'Dari enam calon personel (Rama, Siska, Tari, Umar, Vina, dan Wawan), pimpinan akan memilih TEPAT 4 orang untuk membentuk Tim Reaksi Cepat Penanggulangan Bencana dengan syarat:\n(1) Jika Rama dipilih, maka Siska tidak boleh dipilih.\n(2) Tari dan Umar harus selalu bersama: keduanya sama-sama dipilih atau keduanya sama-sama tidak dipilih.\n(3) Jika Vina dipilih, maka Wawan wajib dipilih.\n(4) Siska dan Vina harus selalu bersama: keduanya sama-sama dipilih atau keduanya sama-sama tidak dipilih.\nKomposisi 4 personel Tim Reaksi Cepat yang pasti terbentuk adalah:',
    options: [
      { label: 'A', text: 'Rama, Siska, Vina, dan Wawan.' },
      { label: 'B', text: 'Siska, Tari, Umar, dan Vina.' },
      { label: 'C', text: 'Rama, Tari, Umar, dan Vina.' },
      { label: 'D', text: 'Rama, Siska, Tari, dan Umar.' },
      { label: 'E', text: 'Rama, Tari, Umar, dan Wawan.' },
    ],
    correctLabel: 'E',
    fastTrick:
      'Langkah 1: Memilih 4 dari 6 sama dengan membuang tepat 2 orang. | Langkah 2: Karena {Tari, Umar} dan {Siska, Vina} pasangan terkunci, yang dibuang hanya mungkin {T,U}, {S,V}, atau {R,W}. | Langkah 3: Buang {T,U} -> R & S bentrok (syarat 1 gugur); buang {R,W} -> V masuk tapi W keluar (syarat 3 gugur). Satu-satunya sah: buang {S,V} -> Tim = {Rama, Tari, Umar, Wawan} -> Pilihan E.',
    explanation:
      'Inti Jawaban: Pilihan E (Rama, Tari, Umar, dan Wawan) adalah satu-satunya kombinasi 4 personel dari 15 kemungkinan yang lolos seluruh empat syarat penugasan.\n\nKonsep Kunci: Pada seleksi memilih k dari n orang, mengubah sudut pandang menjadi memilih (n - k) orang yang TIDAK dipilih jauh mempercepat eliminasi ketika terdapat pasangan terkunci.\n\nLangkah Analisis:\n1. Memilih tepat 4 dari 6 personel berarti mengeluarkan tepat 2 orang. Syarat (2) mengunci pasangan {Tari, Umar} dan syarat (4) mengunci pasangan {Siska, Vina}, sehingga tidak ada satu pun pasangan yang boleh dipecah.\n2. Akibatnya, 2 orang yang dikeluarkan hanya menyisakan tiga kemungkinan: mengeluarkan {Tari, Umar}, mengeluarkan {Siska, Vina}, atau mengeluarkan {Rama, Wawan}.\n3. Uji buang {Tari, Umar}: Tim menjadi {Rama, Siska, Vina, Wawan}, melanggar syarat (1) karena Rama dan Siska dipilih bersama.\n4. Uji buang {Rama, Wawan}: Tim menjadi {Siska, Tari, Umar, Vina}, melanggar syarat (3) karena Vina terpilih sementara Wawan tidak terpilih.\n5. Uji buang {Siska, Vina}: Tim menjadi {Rama, Tari, Umar, Wawan}. Seluruh empat syarat terpenuhi sempurna.\n\nAnalisis Opsi & Jebakan:\n- Opsi A & D: Melanggar syarat (1) karena memasukkan Rama dan Siska bersamaan (Opsi D juga memecah pasangan Siska-Vina).\n- Opsi B: Melanggar syarat (3) karena Vina terpilih tanpa Wawan.\n- Opsi C: Memecah pasangan terkunci Siska-Vina pada syarat (4).',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Keputusan Seleksi Tim Reaksi Cepat (4 Terpilih / 2 Gugur)',
      subtitle: 'Hanya opsi mengeluarkan pasangan {Siska, Vina} yang bebas konflik syarat',
      layout: 'table',
      slots: [
        { position: 'Terpilih 1', entity: 'Rama', note: 'Aman saat Siska gugur', highlight: true },
        { position: 'Terpilih 2', entity: 'Tari', note: 'Pasangan terkunci {T, U}', highlight: true },
        { position: 'Terpilih 3', entity: 'Umar', note: 'Pasangan terkunci {T, U}', highlight: true },
        { position: 'Terpilih 4', entity: 'Wawan', note: 'Lolos syarat Vina -> Wawan', highlight: true },
        { position: 'Tidak Dipilih', entity: 'Siska', note: 'Gugur berpasangan {S, V}' },
        { position: 'Tidak Dipilih', entity: 'Vina', note: 'Gugur berpasangan {S, V}' },
      ],
      constraints: ['Buang 2 orang', 'Pasangan {T, U} & {S, V}', 'Rama -> ~Siska', 'Vina -> Wawan'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
  {
    id: 'pv-2026-ana-10',
    category: 'TIU',
    subtopic: 'Penalaran Analitis - Meja Melingkar 6 Delegasi Daerah',
    difficultyLevel: 'HOTS_PLUS',
    bloomCode: 'C5',
    frYear: PV_FR_YEAR,
    patternName: 'Penataan Meja Melingkar 6 Pihak dengan Arah Kiri-Kanan dan Larangan Tetangga',
    mnemonic: 'Bali=1, Papua=4 -> Kanan Bali = Jambi(6), Kiri Papua = Riau(5) -> Aceh Jauhi Bali => Aceh=3!',
    type: 'mcq',
    prompt:
      'Enam utusan provinsi (Aceh, Bali, Jambi, Lampung, Papua, dan Riau) menempati enam kursi melingkar menghadap tengah meja forum koordinasi nasional dengan formasi sebagai berikut:\n(1) Posisi Bali berada lurus di seberang Papua.\n(2) Jambi mengambil kursi persis di sisi kanan Bali.\n(3) Aceh tidak menempati kursi yang berdampingan dengan Bali ataupun Jambi.\n(4) Riau mengambil kursi persis di sisi kiri Papua.\nUtusan provinsi manakah yang berada lurus di seberang Jambi sekaligus diapit oleh dua provinsi mana saja?',
    options: [
      { label: 'A', text: 'Lampung, diapit oleh Bali dan Aceh.' },
      { label: 'B', text: 'Aceh, diapit oleh Riau dan Papua.' },
      { label: 'C', text: 'Aceh, diapit oleh Lampung dan Papua.' },
      { label: 'D', text: 'Riau, diapit oleh Papua dan Jambi.' },
      { label: 'E', text: 'Lampung, diapit oleh Bali dan Papua.' },
    ],
    correctLabel: 'C',
    fastTrick:
      'Langkah 1: Nomor kursi 1-6 searah jarum jam (hadap pusat: kanan = -1, kiri = +1). Kunci 1=Bali, 4=Papua. | Langkah 2: Kanan Bali(1) = kursi 6 (Jambi); kiri Papua(4) = kursi 5 (Riau). | Langkah 3: Sisa {2,3}; kursi 2 menempel Bali(1) -> Aceh wajib di kursi 3, Lampung di kursi 2. Hadapan Jambi(6) = Aceh(3), diapit Lampung(2) & Papua(4) -> Pilihan C.',
    explanation:
      'Inti Jawaban: Pilihan C (Aceh, diapit oleh Lampung dan Papua) merupakan posisi tunggal yang memenuhi seluruh empat aturan tata letak meja bundar.\n\nKonsep Kunci: Gunakan penomoran 1-6 searah jarum jam (hadapan: 1-4, 2-5, 3-6), di mana saat menghadap pusat meja arah kanan adalah -1 (berlawanan jarum jam) dan arah kiri adalah +1 (searah jarum jam).\n\nLangkah Analisis:\n1. Kunci Bali = 1 sehingga ketentuan (1) menempatkan Papua = 4.\n2. Ketentuan (2) menempatkan Jambi di sebelah kanan Bali (kursi 1 - 1 = kursi 6). Ketentuan (4) menempatkan Riau di sebelah kiri Papua (kursi 4 + 1 = kursi 5).\n3. Dua kursi kosong tersisa adalah 2 dan 3 untuk Aceh dan Lampung. Karena kursi 2 bersebelahan dengan Bali (kursi 1), ketentuan (3) melarang Aceh di kursi 2, sehingga Aceh = 3 dan Lampung = 2.\n4. Dari susunan searah jarum jam (1:Bali, 2:Lampung, 3:Aceh, 4:Papua, 5:Riau, 6:Jambi), delegasi yang tepat berhadapan dengan Jambi (kursi 6) adalah Aceh (kursi 3), yang diapit oleh Lampung (kursi 2) dan Papua (kursi 4).\n\nAnalisis Opsi & Jebakan:\n- Opsi A & E: Salah mengira Lampung yang berhadapan dengan Jambi padahal hadapan Lampung (2) adalah Riau (5).\n- Opsi B: Keliru menukar arah kanan dan kiri sehingga mengira Riau berada di sebelah kanan Papua (kursi 3).',
    explanationVisual: {
      kind: 'ranking_grid',
      title: 'Susunan Meja Bundar 6 Delegasi (Searah Jarum Jam)',
      subtitle: 'Hadapan: K1-K4, K2-K5, K3-K6 | Kanan = -1 (CCW), Kiri = +1 (CW)',
      layout: 'row',
      slots: [
        { position: 'Kursi 1', entity: 'Bali', note: 'Hadapan Papua' },
        { position: 'Kursi 2', entity: 'Lampung', note: 'Apit kiri Aceh' },
        { position: 'Kursi 3', entity: 'Aceh', note: 'Hadapan Jambi (Target)', highlight: true },
        { position: 'Kursi 4', entity: 'Papua', note: 'Apit kanan Aceh' },
        { position: 'Kursi 5', entity: 'Riau', note: 'Kiri Papua' },
        { position: 'Kursi 6', entity: 'Jambi', note: 'Kanan Bali' },
      ],
      constraints: ['Hadapan: Bali-Papua', 'Kanan(Bali) = Jambi', 'Kiri(Papua) = Riau', 'Aceh != tetangga Bali/Jambi'],
    },
    sourceFormat: 'STARTER',
    sourceName: PV_SOURCE,
  },
];
