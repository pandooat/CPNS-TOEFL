import type { ExamCategory, FrequencyTier, StudyMaterialItem, UniversalQuestion } from '../types/question';

export interface BlueprintSummaryItem {
  code: string;
  title: string;
  questionCount: string;
  passingGrade: string;
  scoringRule: string;
  timeNote: string;
}

export const OFFICIAL_BLUEPRINT_SUMMARY: BlueprintSummaryItem[] = [
  {
    code: 'TWK',
    title: 'Tes Wawasan Kebangsaan',
    questionCount: '30 Soal',
    passingGrade: 'PG 65 (Maks 150)',
    scoringRule: 'Benar +5 · Salah/Kosong 0',
    timeNote: 'Dominan studi kasus HOTS (~25 menit)',
  },
  {
    code: 'TIU',
    title: 'Tes Intelegensia Umum',
    questionCount: '35 Soal',
    passingGrade: 'PG 80 (Maks 175)',
    scoringRule: 'Benar +5 · Salah/Kosong 0',
    timeNote: 'Krusial manajemen waktu (~40 menit)',
  },
  {
    code: 'TKP',
    title: 'Tes Karakteristik Pribadi',
    questionCount: '45 Soal',
    passingGrade: 'PG 166 (Maks 225)',
    scoringRule: 'Skala 1–5 · Kosong 0',
    timeNote: 'Cari penciri ASN (~35 menit)',
  },
  {
    code: 'SKB',
    title: 'SKB CAT BPKP / Kemenkeu',
    questionCount: '100 Soal',
    passingGrade: 'Bobot 60% Nilai Akhir',
    scoringRule: 'Benar +5 · Salah/Kosong 0',
    timeNote: 'Durasi 90 menit (HOTS Regulasi & Kasus)',
  },
];

export const FREQUENCY_META: Record<
  FrequencyTier,
  { label: string; badgeClass: string; description: string }
> = {
  WAJIB_KUASAI: {
    label: 'Wajib Kuasai (Frekuensi Tertinggi)',
    badgeClass: 'tag-err',
    description: 'Hampir selalu muncul di setiap sesi CAT berdasarkan kisi-kisi BKN & FR terbaru.',
  },
  SERING_KELUAR: {
    label: 'Sering Keluar',
    badgeClass: 'tag-flag',
    description: 'Rutin muncul dalam variasi studi kasus HOTS dan soal cerita.',
  },
  LUMBUNG_POIN: {
    label: 'Lumbung Poin Cepat',
    badgeClass: 'tag-pass',
    description: 'Pola terstruktur yang cepat dikerjakan dan tinggi peluang benar jika teliti.',
  },
};

export const CPNS_HIGH_FREQ_MATERIALS: StudyMaterialItem[] = [
  // ======================== SKD — TWK (5 MATERI UTAMA) ========================
  {
    id: 'mat-twk-pancasila',
    category: 'TWK',
    group: 'SKD',
    title: 'Pengamalan Butir Pancasila & Empat Konsensus Kebangsaan',
    subtopicTag: 'Pilar Negara · Pancasila',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · Dominan HOTS',
    estimatedShare: '6–9 dari 30 soal TWK',
    summary:
      'Topik paling mendominasi TWK. Soal hampir selalu berbentuk narasi kasus sosial atau dilema kerja, lalu meminta identifikasi Sila Pancasila (terutama pembedaan Sila ke-2, ke-4, dan ke-5).',
    keyPoints: [
      'Sila 1: Ketuhanan, toleransi antarumat beragama, tidak memaksakan agama/kepercayaan.',
      'Sila 2: Kemanusiaan, empati sosial, hak asasi manusia, kesetaraan derajat tanpa diskriminasi.',
      'Sila 3: Persatuan Indonesia, cinta produk/budaya lokal, rela berkorban di atas kepentingan golongan.',
      'Sila 4: Musyawarah mufakat, menghargai pendapat berbeda, tidak memaksakan kehendak, menjalankan hasil keputusan bersama dengan itikad baik.',
      'Sila 5: Keadilan sosial, keseimbangan hak & kewajiban, tidak boros/hedonis, menghargai hasil karya orang lain, menjaga fasilitas umum.',
    ],
    formulasOrRules: [
      'Sila 2 vs Sila 5: Sila 2 = empati/martabat individu (kemanusiaan); Sila 5 = hak-kewajiban kolektif, keadilan distribusi & fasilitas publik.',
      '4 Konsensus: Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika.',
    ],
    hotsTrap:
      'Sering menukar jebakan antara Sila 2 (membantu korban bencana = kemanusiaan) dengan Sila 5 (gotong royong/adil membagi bantuan/menjaga fasilitas umum).',
    fastStrategy:
      'Baca kalimat terakhir soal dulu, lalu cari kata kunci utama kasus: ibadah (S1), empati/HAM (S2), persatuan/bangsa (S3), musyawarah/rapat (S4), adil/fasilitas/hak-kewajiban (S5).',
    matchKeywords: ['pancasila', 'sila', 'pilar', 'bhinneka', 'konsensus'],
  },
  {
    id: 'mat-twk-uud',
    category: 'TWK',
    group: 'SKD',
    title: 'UUD 1945, Lembaga Negara & Tata Urutan Perundang-undangan',
    subtopicTag: 'Pilar Negara · UUD 1945',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · Penalaran Pasal',
    estimatedShare: '5–7 dari 30 soal TWK',
    summary:
      'Bukan sekadar hafalan bunyi pasal, melainkan penerapan pasal krusial UUD 1945 (hak & kewajiban warga negara, kedaulatan, lambang negara) serta mekanisme checks and balances antarlembaga negara.',
    keyPoints: [
      'Pasal 27–34 UUD 1945: Hak & kewajiban warga negara (Pasal 27 ayat 3 Bela Negara, Pasal 28A–28J HAM, Pasal 29 Agama, Pasal 30 Hankam, Pasal 31 Pendidikan, Pasal 33 Ekonomi, Pasal 34 Fakir Miskin).',
      'Pasal 35–36C: Bendera (35), Bahasa (36), Lambang Negara Garuda Pancasila & Bhinneka Tunggal Ika (36A), Lagu Kebangsaan (36B).',
      'Checks & Balances: DPR (legislasi, anggaran, pengawasan), MK (uji materi UU terhadap UUD, sengketa pemilu/lembaga), MA (uji peraturan di bawah UU), BPK (audit keuangan negara).',
      'Hierarki UU No. 12/2011: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota.',
    ],
    formulasOrRules: [
      'Uji UU terhadap UUD 1945 = Mahkamah Konstitusi (MK).',
      'Uji peraturan di bawah UU (PP/Perpres/Perda) terhadap UU = Mahkamah Agung (MA).',
    ],
    hotsTrap:
      'Opsi sering mencampur kewenangan MK vs MA, atau menukar hak presiden dengan pertimbangan DPR (amnesti/abolisi) vs MA (grasi/rehabilitasi).',
    fastStrategy:
      'Ingat jembatan keledai: "Grasi-Rehab = MA (Masalah Hukum), Amnesti-Abolisi = DPR (Politik)".',
    matchKeywords: ['uud', 'pasal', 'lembaga', 'mk', 'ma', 'dpr', 'undang', 'hierarki'],
  },
  {
    id: 'mat-twk-bela-negara',
    category: 'TWK',
    group: 'SKD',
    title: 'Nasionalisme & Bela Negara di Era Ancaman Non-Militer',
    subtopicTag: 'Nasionalisme & Bela Negara',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2023–2026 · Studi Kasus Modern',
    estimatedShare: '6–8 dari 30 soal TWK',
    summary:
      'Menguji kemampuan membedakan sikap Nasionalisme, Patriotisme, dan Bela Negara dalam menghadapi ancaman modern non-militer seperti hoaks, radikalisme digital, disintegrasi, dan lunturnya budaya lokal.',
    keyPoints: [
      '5 Nilai Dasar Bela Negara: Cinta tanah air, sadar berbangsa & bernegara, setia pada Pancasila, rela berkorban untuk bangsa & negara, serta kemampuan awal bela negara.',
      'Nasionalisme (sikap cinta & bangga terhadap bangsa/identitas) vs Patriotisme (sikap rela berkorban/pantang menyerah mempertahankan bangsa) vs Bela Negara (aksi nyata mempertahankan kedaulatan dari ancaman militer & non-militer).',
      'Ancaman Non-Militer: Disinformasi/hoaks, serangan siber, penyalahgunaan narkoba, korupsi, degradasi budaya, dan intoleransi.',
      'Implementasi ASN: Melayani publik tanpa diskriminasi, menggunakan produk dalam negeri, menangkal hoaks, dan menjaga netralitas ASN.',
    ],
    hotsTrap:
      'Peserta sering bingung membedakan Bela Negara (ada unsur ancaman/kontribusi profesi mempertahankan negara) dengan Nasionalisme umum (rasa bangga/identitas).',
    fastStrategy:
      'Jika soal menyebut ancaman (hoaks, budaya asing, krisis, konflik) + tindakan nyata sesuai profesi → pilih Bela Negara. Jika fokus pada persatuan & bangga berbangsa → Nasionalisme.',
    matchKeywords: ['bela negara', 'nasionalisme', 'patriotisme', 'ancaman', 'hoaks', 'nkri'],
  },
  {
    id: 'mat-twk-integritas',
    category: 'TWK',
    group: 'SKD',
    title: 'Integritas, 9 Nilai Anti-Korupsi KPK & Penolakan Gratifikasi',
    subtopicTag: 'Integritas & Anti-Korupsi',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · Kasus Dilema Kerja',
    estimatedShare: '5–6 dari 30 soal TWK',
    summary:
      'Studi kasus dilema etika di kantor mengenai suap, gratifikasi, konflik kepentingan, penyalahgunaan wewenang, dan konsistensi antara ucapan serta perbuatan sebagai pelayan publik.',
    keyPoints: [
      '9 Nilai Integritas KPK (JuPeManDiTangKeSeBeAd): Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab, Kerja Keras, Sederhana, Berani, Adil.',
      'Tiga Dimensi Integritas: Inti (Jujur, Disiplin, Tanggung Jawab), Etos Kerja (Mandiri, Kerja Keras, Sederhana), Sikap (Berani, Peduli, Adil).',
      'Gratifikasi (UU Tipikor Pasal 12B): Pemberian dalam arti luas kepada pegawai negeri/penyelenggara negara yang berhubungan dengan jabatan — wajib ditolak atau dilaporkan ke KPK maksimal 30 hari kerja.',
      'Konflik Kepentingan: Wajib mendeklarasikan dan menarik diri dari proses pengambilan keputusan/pengadaan jika melibatkan keluarga atau kerabat.',
    ],
    formulasOrRules: [
      'Batas lapor gratifikasi ke KPK: paling lambat 30 hari kerja sejak diterima.',
    ],
    hotsTrap:
      'Opsi jebakan sering tampak "sopan" (misal: menerima hadiah agar tidak menyinggung lalu disumbangkan ke panti asuhan) — ini SALAH, gratifikasi harus ditolak atau dilaporkan ke UPG/KPK.',
    fastStrategy:
      'Pilih jawaban yang paling tegas menjaga integritas, transparan, taat SOP, dan melaporkan potensi pelanggaran lewat jalur resmi.',
    matchKeywords: ['integritas', 'korupsi', 'gratifikasi', 'kpk', 'suap', 'etik'],
  },
  {
    id: 'mat-twk-bahasa',
    category: 'TWK',
    group: 'SKD',
    title: 'Bahasa Indonesia: Ide Pokok, Kalimat Efektif & EYD V',
    subtopicTag: 'Bahasa Indonesia',
    frequency: 'LUMBUNG_POIN',
    frCoverage: 'FR 2022–2026 · 4–6 Soal Rutin',
    estimatedShare: '4–6 dari 30 soal TWK',
    summary:
      'Menguji ketelitian membaca paragraf panjang untuk menemukan gagasan utama, memperbaiki kalimat tidak efektif (pleonasme/tanpa subjek), serta menerapkan kaidah EYD V dan kata baku.',
    keyPoints: [
      'Gagasan Utama: Cek kalimat pertama (deduktif) dan kalimat terakhir (induktif — sering ditandai "oleh karena itu", "jadi", "dengan demikian").',
      'Syarat Kalimat Efektif: Minimal punya Subjek (S) + Predikat (P), hemat kata (hindari "agar supaya", "para hadirin sekalian", "sangat ... sekali"), kesejajaran bentuk, dan tidak rancu.',
      'Jebakan Tanpa Subjek: Kalimat yang diawali preposisi ("Dalam rapat tersebut membahas..." → salah; benar: "Rapat tersebut membahas...").',
      'EYD V & Kata Baku: Penulisan "di-" sebagai kata depan dipisah (di kantor) vs awalan digabung (dilaksanakan); kata baku populer (risiko, analisis, sistem, praktik, apotek, karier, autentik, hierarki).',
    ],
    hotsTrap:
      'Paragraf panjang dibuat agar peserta kehabisan waktu; kalimat jebakan sering terlihat formal padahal tidak memiliki Subjek karena diawali "Bagi...", "Dalam...", atau "Untuk...".',
    fastStrategy:
      'Untuk soal ide pokok, langsung skimming kalimat pertama & terakhir. Untuk kalimat efektif, coret opsi yang punya kata mubazir atau diawali preposisi tanpa koma pemisah.',
    matchKeywords: ['bahasa', 'eyd', 'kalimat', 'paragraf', 'ide pokok', 'baku', 'puebi'],
  },

  // ======================== SKD — TIU (7 MATERI UTAMA) ========================
  {
    id: 'mat-tiu-silogisme',
    category: 'TIU',
    group: 'SKD',
    title: 'Verbal: Silogisme & Penarikan Kesimpulan Logis',
    subtopicTag: 'TIU Verbal · Silogisme',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · 4–6 Soal Wajib',
    estimatedShare: '4–6 dari 35 soal TIU',
    summary:
      'Menarik kesimpulan sah dari 2–3 premis berantai (implikasi "Jika P maka Q" serta kuantor "Semua" dan "Sebagian"). Sering dibuat panjang dan mengecoh secara bahasa.',
    keyPoints: [
      'Modus Ponens: (P → Q) dan P, maka Q.',
      'Modus Tollens: (P → Q) dan ~Q, maka ~P.',
      'Silogisme Hipotetis: (P → Q) dan (Q → R), maka (P → R).',
      'Ekuivalensi Implikasi: (P → Q) ≡ (~Q → ~P) ≡ (~P ∨ Q).',
      'Aturan Kuantor: "Semua + Sebagian" menghasilkan kesimpulan "Sebagian/Beberapa". Negasi dari "Semua A adalah B" adalah "Ada/Sebagian A bukan B".',
    ],
    formulasOrRules: [
      'P → Q tidak sama dengan Q → P, dan tidak sama dengan ~P → ~Q (kesalahan logika paling sering jadi pengecoh!).',
    ],
    hotsTrap:
      'Jebakan klasik: premis "Jika hujan maka jalan basah", lalu fakta "Tidak hujan" — kesimpulan "Jalan tidak basah" adalah SALAH (tidak dapat disimpulkan).',
    fastStrategy:
      'Ubah kalimat panjang menjadi simbol P, Q, R di kertas buram, lalu cocokkan dengan aturan Ponens, Tollens, atau Kontraposisi (~Q → ~P).',
    matchKeywords: ['silogisme', 'premis', 'kesimpulan', 'logika', 'modus'],
  },
  {
    id: 'mat-tiu-analitis',
    category: 'TIU',
    group: 'SKD',
    title: 'Verbal: Penalaran Analitis (Posisi Duduk, Urutan & Jadwal)',
    subtopicTag: 'TIU Verbal · Analitis',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · Pemakan Waktu Terbesar',
    estimatedShare: '4–6 dari 35 soal TIU',
    summary:
      'Soal cerita logika posisi duduk (sejajar atau meja bundar), urutan peringkat/antrean, dan penjadwalan piket/rapat dengan syarat saling terkait.',
    keyPoints: [
      'Meja Bundar (Sirkular): Gambar lingkaran dengan titik kursi bernomor searah jarum jam; kunci posisi "berhadapan" dan "di sebelah kanan/kiri".',
      'Urutan/Peringkat: Gunakan notasi pertidaksamaan (A > B > C) dari kiri ke kanan atau atas ke bawah.',
      'Penjadwalan/Kombinasi: Buat tabel mini (Hari vs Orang) dan tandai syarat mutlak ("harus", "tidak boleh berdampingan") lebih dulu.',
      'Mulai dari syarat paling spesifik/terikat, bukan syarat yang masih punya banyak kemungkinan.',
    ],
    hotsTrap:
      'Peserta sering membayangkan di kepala tanpa coretan sehingga tertukar kiri/kanan pada meja bundar atau lupa satu syarat negatif ("X tidak boleh bersebelahan dengan Y").',
    fastStrategy:
      'Wajib buat sketsa 10 detik di kertas buram. Jika satu soal analitis butuh >90 detik dan buntu, tandai ragu-ragu lalu lanjut ke figural/hitung cepat dulu.',
    matchKeywords: ['analitis', 'duduk', 'urutan', 'jadwal', 'meja', 'posisi'],
  },
  {
    id: 'mat-tiu-induktif',
    category: 'TIU',
    group: 'SKD',
    title: 'Verbal 2026 (Model Baru): Penalaran Induktif (Pola, Tren & Generalisasi)',
    subtopicTag: 'TIU Verbal · Penalaran Induktif 2026',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'Update KepmenPANRB 674/2026 · Model Baru',
    estimatedShare: '4–5 dari 35 soal TIU 2026',
    summary:
      'Model soal verbal baru pada kisi-kisi TIU CPNS 2026 yang menguji kemampuan membaca pola keteraturan data, tren multi-periode, faktor pembeda (metode kesesuaian/perbedaan), dan menarik generalisasi paling valid tanpa klaim ekstrem.',
    keyPoints: [
      'Pola Data Observasi: Urutkan nilai variabel utama (misal rendah → tinggi) lalu cek apakah variabel lain konsisten naik atau turun.',
      'Analisis Tren Multi-Periode: Baca arah kecenderungan antar tahun tanpa melakukan over-extrapolation ("pasti 0" atau rasio konstan 1:1 padahal selisih berubah).',
      'Generalisasi Valid: Rangkum syarat bersama dari kasus berhasil sekaligus kasus pengecualiannya; hindari kata absolut ("semua", "pasti", "satu-satunya", "dijamin").',
      'Metode Kesesuaian & Perbedaan (Mill): Faktor penyebab paling konsisten adalah faktor yang selalu hadir pada seluruh kasus sukses dan selalu absen pada kasus gagal.',
    ],
    formulasOrRules: [
      'Rumus Eliminasi Induktif: Coret opsi berklaim mutlak ("pasti/selalu/100%") dan opsi yang membawa informasi di luar data teks.',
    ],
    hotsTrap:
      'Peserta sering memilih opsi yang terdengar logis menurut pengetahuan umum tetapi tidak tercantum di data, atau memilih ekstrapolasi ekstrem dari korelasi parsial.',
    fastStrategy:
      'Urutkan angka di data, tandai faktor pembeda unik, lalu langsung coret opsi ekstrem ("semua/dijamin/nol mutlak") untuk mengunci simpulan paling proporsional.',
    matchKeywords: ['induktif', 'generalisasi', 'tren', 'pola data', 'faktor pembeda', 'sampel'],
  },
  {
    id: 'mat-tiu-analogi',
    category: 'TIU',
    group: 'SKD',
    title: 'Verbal: Analogi Padanan Hubungan Kata',
    subtopicTag: 'TIU Verbal · Analogi',
    frequency: 'LUMBUNG_POIN',
    frCoverage: 'FR 2021–2026 · 3–4 Soal Cepat',
    estimatedShare: '3–4 dari 35 soal TIU',
    summary:
      'Menemukan pola hubungan sebab-akibat, fungsi, profesi-alat, bagian-keseluruhan, atau analogi kalimat setara antar pasangan kata.',
    keyPoints: [
      'Buat satu kalimat penghubung yang persis menghubungkan kata kiri ke kata kanan.',
      'Perhatikan arah hubungan (Kiri → Kanan tidak boleh terbalik menjadi Kanan → Kiri).',
      'Pola paling sering: Profesi–Hasil/Alat, Sebab–Akibat, Bagian–Utuh, Sifat–Intensitas, dan Analogi Kalimat 3 unsur (Subjek–Predikat–Objek).',
    ],
    hotsTrap:
      'Opsi pengecoh biasanya punya hubungan yang sama tetapi arahnya terbalik (misal soal "Dokter : Stetoskop", pengecoh "Kuas : Pelukis").',
    fastStrategy:
      'Target selesai ≤ 25 detik per soal. Uji opsi dengan kalimat penghubung yang sama persis dan pastikan arahnya identik.',
    matchKeywords: ['analogi', 'padanan', 'hubungan kata', 'verbal'],
  },
  {
    id: 'mat-tiu-deret',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Deret Angka & Pola Bilangan Bertingkat',
    subtopicTag: 'TIU Numerik · Deret',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · 4–5 Soal Wajib',
    estimatedShare: '4–5 dari 35 soal TIU',
    summary:
      'Mencari 1 atau 2 suku berikutnya/hilang dari deret aritmetika bertingkat, geometri, Fibonacci, deret larik (loncat 1/2), atau kombinasi operasi.',
    keyPoints: [
      'Cek selisih antar suku berdekatan dulu (+, −). Jika belum konstan, cek selisih tingkat kedua.',
      'Jika angka naik-turun tidak beraturan, hampir pasti itu Deret Larik (loncat 1 suku atau loncat 2 suku).',
      'Waspadai pola Fibonacci (U3 = U1 + U2), bilangan kuadrat/kubik (n²±1, n³±1), dan perkalian bergantian (×2, +3, ×2, +3).',
      'Untuk deret huruf, hafalkan jangkar posisi alfabet: E=5, J=10, O=15, T=20, Y=25 (EJOTY).',
    ],
    formulasOrRules: [
      'Jangkar Alfabet: E(5) - J(10) - O(15) - T(20) - Y(25).',
    ],
    hotsTrap:
      'Deret dengan 2 angka yang hilang di tengah sering mengecoh karena peserta hanya mengecek pola dari kiri tanpa memverifikasi kesesuaian dengan angka di sisi kanan.',
    fastStrategy:
      'Urutan cek 15 detik: (1) Selisih berdekatan → (2) Loncat 1/2 larik → (3) Kali/bagi → (4) Fibonacci/Kuadrat.',
    matchKeywords: ['deret', 'barisan', 'pola bilangan', 'fibonacci', 'angka'],
  },
  {
    id: 'mat-tiu-perbandingan',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Perbandingan Kuantitatif (X vs Y), Senilai & Berbalik Nilai',
    subtopicTag: 'TIU Numerik · Perbandingan',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · Sangat Sering Keluar',
    estimatedShare: '5–7 dari 35 soal TIU',
    summary:
      'Menentukan hubungan kuantitatif X dan Y serta menyelesaikan soal cerita perbandingan senilai (bahan/hasil) dan berbalik nilai (jumlah pekerja vs waktu proyek/terhenti).',
    keyPoints: [
      'Perbandingan Senilai (makin banyak → makin banyak): A1/B1 = A2/B2 (kali silang).',
      'Perbandingan Berbalik Nilai (makin banyak pekerja → waktu makin cepat): A1 × B1 = A2 × B2 (kali lurus).',
      'Proyek Terhenti (FR Favorit!): Tambahan Pekerja = (Pekerja Awal × Hari Terhenti) / Sisa Hari Setelah Libur.',
      'Hubungan X vs Y: Cek apakah variabel bisa bernilai negatif, nol, atau pecahan sebelum menyimpulkan X > Y atau "Tidak dapat ditentukan".',
    ],
    formulasOrRules: [
      'Tambahan Pekerja = (P × H_libur) / H_sisa_aktual',
      'Gabungan 2 pekerja bersama: T_gab = (T1 × T2) / (T1 + T2)',
    ],
    hotsTrap:
      'Pada soal X vs Y seperti "X² = 16 dan Y = 4", banyak yang menjawab X = Y padahal X bisa −4 sehingga hubungan tidak dapat ditentukan!',
    fastStrategy:
      'Selalu uji nilai negatif, 0, dan 1 pada soal X vs Y. Untuk proyek terhenti, langsung pakai rumus cepat (P × Libur) / Sisa Hari.',
    matchKeywords: ['perbandingan', 'pekerja', 'berbalik', 'senilai', 'kuantitatif', 'x dan y'],
  },
  {
    id: 'mat-tiu-aritmetika',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Hitung Cepat, Kecepatan-Jarak-Waktu & Aritmetika Sosial',
    subtopicTag: 'TIU Numerik · Hitung & Sosial',
    frequency: 'SERING_KELUAR',
    frCoverage: 'FR 2021–2026 · Soal Cerita Rutin',
    estimatedShare: '5–6 dari 35 soal TIU',
    summary:
      'Operasi pecahan/persentase cepat, soal berpapasan & menyusul (Jarak-Kecepatan-Waktu), serta aritmetika sosial (diskon bertingkat, untung-rugi, bruto-neto, bunga tunggal).',
    keyPoints: [
      'Pecahan Istimewa Wajib Hafal: 1/8 = 12,5%, 1/6 = 16,67%, 1/3 = 33,33%, 3/8 = 37,5%, 5/8 = 62,5%, 2/3 = 66,67%, 7/8 = 87,5%.',
      'Berpapasan (berangkat bersamaan): t_papasan = Jarak Total / (V1 + V2). Jika berangkat beda waktu, kurangi dulu jarak yang sudah ditempuh orang pertama.',
      'Menyusul: t_susul = Selisih Jarak Awal / (V_cepat − V_lambat).',
      'Diskon Bertingkat (a% + b%): Diskon Total = a + b − (a × b)/100 (bukan langsung a + b!).',
      'Harga Awal sebelum diskon d%: Harga Awal = Harga Akhir / (1 − d%).',
    ],
    formulasOrRules: [
      'Berpapasan = J / (V1 + V2) · Menyusul = ΔJ / (V2 − V1)',
      'Diskon ganda 50% + 20% = 50 + 20 − 10 = 60% (bukan 70%).',
    ],
    hotsTrap:
      'Peserta sering menjumlahkan diskon 50% + 20% menjadi 70%, atau lupa mengonversi satuan menit ke jam pada soal kecepatan.',
    fastStrategy:
      'Gunakan pendekatan angka (estimasi) dan cek digit terakhir pada soal hitung cepat panjang tanpa menghitung sampai desimal ke-4.',
    matchKeywords: ['kecepatan', 'jarak', 'papasan', 'susul', 'diskon', 'untung', 'pecahan', 'hitung', 'aritmetika'],
  },
  {
    id: 'mat-tiu-figural',
    category: 'TIU',
    group: 'SKD',
    title: 'Figural 2026: Analogi, Serial & Penalaran Matriks 3×3 Multi-Perspektif',
    subtopicTag: 'TIU Figural · Analogi, Serial & Matriks 3×3',
    frequency: 'LUMBUNG_POIN',
    frCoverage: 'Update KepmenPANRB 674/2026 · 6–9 Soal',
    estimatedShare: '6–9 dari 35 soal TIU',
    summary:
      'Subtes figural 2026 berfokus pada Analogi Figural, Serial Figural 4 langkah, dan model baru Penalaran Matriks 3×3 yang harus dibaca dari berbagai perspektif (baris, kolom, maupun diagonal).',
    keyPoints: [
      'Analogi Figural: Identifikasi 2–3 transformasi serentak (tukar luar–dalam, inversi isi, tambah sisi +1, rotasi 90°/135°, atau pencerminan horizontal).',
      'Serial Figural 2026: Pisahkan orbit tiap elemen (misal panah +45° CW vs titik sudut CCW, atau rotasi akseleratif +45°, +90°, +135°, +180°).',
      'Penalaran Matriks 3×3 Multi-Perspektif (Model Baru): Uji dari perspektif Baris, Kolom, dan Diagonal — meliputi distribusi Latin Square (3 bentuk × 3 isi × 3 posisi), Superimpose/XOR garis (garis sama hilang), penjumlahan elemen (Sel 1 + Sel 2 = Sel 3), dan sumbu gerak berlawanan.',
    ],
    hotsTrap:
      'Pada Matriks 3×3 2026, melihat dari 1 baris saja sering terkecoh oleh 2 opsi mirip. Selalu lakukan verifikasi silang melalui Kolom ke-3 atau Diagonal Utama.',
    fastStrategy:
      'Isolasi 1 atribut paling mencolok dulu (misal bentuk atau jumlah titik) untuk mengeliminasi 3 opsi dalam 10 detik, lalu verifikasi silang baris × kolom untuk mengunci jawaban pasti.',
    matchKeywords: ['figural', 'gambar', 'rotasi', 'matriks', 'cermin', 'serial', 'analogi figural'],
  },
  {
    id: 'mat-tiu-aljabar-pecahan',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Aljabar Cepat, Pecahan Istimewa & Trik Digit Satuan',
    subtopicTag: 'TIU Numerik · Aljabar & Pecahan',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · Penghemat Waktu Utama',
    estimatedShare: '4–5 dari 35 soal TIU',
    summary:
      'Operasi hitung campuran pecahan–desimal–persen, bentuk aljabar kuadrat (a²−b²), serta teknik estimasi angka dan digit satuan agar soal hitungan besar selesai dalam ≤ 20 detik.',
    keyPoints: [
      'Tabel Pecahan Istimewa: 1/8 = 12,5%, 1/6 = 16,67%, 1/3 = 33,33%, 3/8 = 37,5%, 5/8 = 62,5%, 2/3 = 66,67%, 7/8 = 87,5%, 1/7 ≈ 14,28%, 1/9 ≈ 11,11%.',
      'Identitas Aljabar Wajib: a² − b² = (a + b)(a − b), (a + b)² = a² + 2ab + b², dan sifat distributif a×b + a×c = a(b + c) untuk memfaktorkan angka besar.',
      'Trik Digit Satuan: Jika opsi jawaban punya angka terakhir berbeda, cukup kalikan/jumlahkan digit paling belakang saja tanpa menghitung penuh.',
      'Akar & Pangkat Cepat: Kelompokkan 2 digit dari belakang untuk akar kuadrat dan hafalkan kuadrat 1² sampai 25².',
    ],
    formulasOrRules: [
      'a² − b² = (a + b)(a − b) · Contoh: 2026² − 2024² = 4050 × 2 = 8.100',
      'a×b + a×c = a(b + c) · Ubah 37,5% → 3/8 agar langsung habis dicoret',
    ],
    hotsTrap:
      'Peserta sering menganggap (a − b)² = a² − b² (lupa suku tengah −2ab) atau terjebak mengalikan desimal panjang secara manual hingga kehabisan waktu.',
    fastStrategy:
      'Ubah persen aneh ke pecahan istimewa dulu, cek faktor bersama (distributif), lalu eliminasi opsi memakai digit terakhir dan pembulatan cepat.',
    matchKeywords: ['pecahan', 'desimal', 'kuadrat', 'aljabar', 'berhitung', 'pangkat', 'akar', 'persen'],
  },
  {
    id: 'mat-tiu-perbandingan-3var',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik 2026: Perbandingan 3 Variabel (P–W–O) & 3 Data (P–Q–R)',
    subtopicTag: 'TIU Numerik · Perbandingan 2026',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'Update KepmenPANRB 674/2026 · 2–3 Data',
    estimatedShare: '3–5 dari 35 soal TIU 2026',
    summary:
      'Variasi perbandingan tingkat lanjut pada kisi-kisi TIU 2026 yang menggabungkan tiga besaran sekaligus (Pekerja–Waktu–Output) serta perbandingan kuantitatif tiga kuantitas P, Q, dan R.',
    keyPoints: [
      'Rumus 3 Variabel (Subjek–Waktu–Output): (P1 × W1) / O1 = (P2 × W2) / O2. Subjek (pekerja/mesin) dan Waktu selalu di pembilang (ATAS), sedangkan Hasil/Output/Objek selalu di penyebut (BAWAH).',
      'Perbandingan 3 Data (P, Q, R): Cek relasi transitif antar kuantitas atau sederhanakan dengan membagi/mengali konstanta positif yang sama pada ketiganya.',
      'Uji Batas Variabel: Untuk variabel tanpa syarat positif, selalu uji nilai negatif (−2), nol (0), pecahan (1/2), dan positif besar (2) sebelum mengunci relasi.',
      'Rasio Berantai A:B dan B:C: Samakan angka variabel perantara (B) dengan KPK-nya agar terbentuk rasio tunggal A:B:C.',
    ],
    formulasOrRules: [
      '(P1 × W1) / O1 = (P2 × W2) / O2  (Pekerja × Waktu di ATAS, Hasil/Output di BAWAH)',
      'Rasio berantai A:B = 2:3 dan B:C = 4:5 → samakan B jadi 12 → A:B:C = 8:12:15',
    ],
    hotsTrap:
      'Kesalahan tersering adalah membalik posisi Output ke pembilang, atau menyimpulkan P > Q > R hanya dari 1 angka uji positif padahal nilai x bisa negatif.',
    fastStrategy:
      'Tulis tabel kecil (P, W, O) kondisi 1 vs 2 lalu coret angka yang bisa disederhanakan sebelum mengalikan. Pada P–Q–R, gunakan substitusi angka kecil & batas negatif.',
    matchKeywords: ['perbandingan', 'kuantitatif', 'rasio', 'pekerja', 'mesin', 'senilai', 'berbalik'],
  },
  {
    id: 'mat-tiu-statistika-rata',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Statistika, Rata-Rata Gabungan (Jungkat-Jungkit) & Nilai Susulan',
    subtopicTag: 'TIU Numerik · Statistika & Rata-Rata',
    frequency: 'SERING_KELUAR',
    frCoverage: 'FR 2022–2026 · Soal Cerita Data',
    estimatedShare: '2–3 dari 35 soal TIU',
    summary:
      'Menghitung rata-rata gabungan dua kelompok, mencari perbandingan jumlah peserta (pria vs wanita), serta menentukan nilai siswa susulan/keluar secara instan tanpa mengalikan total besar.',
    keyPoints: [
      'Metode Jungkat-Jungkit (Selisih Silang): Rasio jumlah anggota berbanding terbalik dengan jarak rata-ratanya ke rata-rata gabungan → n1 / n2 = |x2 − x_gab| / |x_gab − x1|.',
      'Mencari Rata-Rata Gabungan Cepat: Bagi selisih (x2 − x1) dengan total rasio (a + b), lalu geser dari nilai terkecil sejauh bagian rasio lawan.',
      'Nilai Susulan 1 Orang: x_susulan = x_baru + n_lama × (x_baru − x_lama). Jika rata-rata naik Δ, orang baru membawa modal x_baru ditambah subsidi n_lama × Δ.',
      'Median & Modus: Wajib urutkan data dari terkecil ke terbesar dulu sebelum mengambil nilai tengah (median).',
    ],
    formulasOrRules: [
      'Jungkat-Jungkit: n1 : n2 = (x2 − x_gab) : (x_gab − x1)',
      'Nilai Susulan 1 Orang: x_susulan = x_baru + n_lama × (x_baru − x_lama)',
    ],
    hotsTrap:
      'Banyak peserta terbalik menaruh rasio jungkat-jungkit (kelompok yang lebih banyak anggotanya PASTI lebih dekat jaraknya ke rata-rata gabungan).',
    fastStrategy:
      'Hindari mengalikan 35 × 78 + 25 × 84 secara manual! Sederhanakan rasio 35:25 menjadi 7:5, lalu pakai metode selisih silang dalam 15 detik.',
    matchKeywords: ['rata-rata', 'statistika', 'gabungan', 'median', 'nilai', 'susulan', 'peserta'],
  },
  {
    id: 'mat-tiu-himpunan-venn',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Himpunan & Diagram Venn (2–3 Variabel)',
    subtopicTag: 'TIU Numerik · Himpunan & Venn',
    frequency: 'SERING_KELUAR',
    frCoverage: 'FR 2021–2026 · Soal Cerita Survei',
    estimatedShare: '1–2 dari 35 soal TIU',
    summary:
      'Menyelesaikan soal cerita irisan dua atau tiga kelompok (hobi, keikutsertaan pelatihan, kepemilikan sertifikasi) dengan rumus semesta cepat dan pengisian Diagram Venn dari dalam ke luar.',
    keyPoints: [
      'Rumus Cepat 2 Himpunan ("S + I = L" / Semesta + Irisan = Lainnya): S + n(A ∩ B) = n(A) + n(B) + n(Tidak Keduanya).',
      'Rumus 3 Himpunan: S = (A + B + C) − (irisan 2 kelompok) + (irisan ketiganya) + Tidak Semua.',
      'Urutan Isi Diagram Venn: SELALU mulai dari angka paling dalam (irisan ketiganya), lalu kurangkan ke irisan 2 kelompok, terakhir baru hitung yang "hanya A saja".',
      'Perhatikan Kata "Hanya": "Suka A" mencakup irisan, sedangkan "Hanya suka A" = n(A) − Irisan.',
    ],
    formulasOrRules: [
      '2 Himpunan (S + I = L): Semesta + Irisan = A + B + Tidak Keduanya',
      'Hanya A = A − Irisan · Hanya B = B − Irisan',
    ],
    hotsTrap:
      'Jebakan klasik: soal menanyakan jumlah orang yang "HANYA menyukai A", sementara peserta berhenti pada nilai Irisan atau lupa mengurangi Irisan dari A.',
    fastStrategy:
      'Untuk 2 himpunan langsung masukkan ke rumus satu baris S + I = A + B + X. Gambar 2–3 lingkaran hanya jika ditanya rincian "hanya A" atau 3 himpunan.',
    matchKeywords: ['himpunan', 'venn', 'keduanya', 'suka', 'irisan', 'mengikuti', 'kelompok'],
  },
  {
    id: 'mat-tiu-peluang-kombinatorika',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Kaidah Pencacahan, Permutasi, Kombinasi & Peluang',
    subtopicTag: 'TIU Numerik · Peluang & Kombinatorika',
    frequency: 'SERING_KELUAR',
    frCoverage: 'FR 2022–2026 · HOTS Numerik',
    estimatedShare: '2–3 dari 35 soal TIU',
    summary:
      'Menghitung banyaknya cara penyusunan tim, jabatan, kode sandi, duduk melingkar, serta peluang kejadian tunggal maupun komplemen tanpa terjebak tertukar antara Permutasi dan Kombinasi.',
    keyPoints: [
      'Aturan Pengisian Tempat (Filling Slots): Kalikan banyak pilihan di tiap posisi (untuk kode PIN, rute perjalanan, kombinasi pakaian).',
      'Permutasi P(n,r) — URUTAN PENTING: Dipakai untuk jabatan berbeda (Ketua, Sekretaris, Bendahara), juara 1–2–3, atau susunan angka/huruf.',
      'Kombinasi C(n,r) — URUTAN BEBAS: Dipakai untuk memilih anggota tim, panitia setara, jabat tangan C(n,2), atau mengambil bola sekaligus.',
      'Permutasi Siklis (Meja Bundar): (n − 1)! cara. Jika ada k orang harus selalu berdampingan, ikat mereka jadi 1 blok lalu kalikan k!.',
      'Peluang Komplemen: Untuk soal "peluang minimal 1 ...", hitung 1 − P(tidak ada sama sekali) agar jauh lebih cepat.',
    ],
    formulasOrRules: [
      'Kombinasi: C(n,r) = n! / [r!(n−r)!] · Jabat tangan n orang = n(n−1)/2',
      'Permutasi: P(n,r) = n! / (n−r)! · Duduk melingkar = (n−1)! · P(Aᶜ) = 1 − P(A)',
    ],
    hotsTrap:
      'Peserta paling sering tertukar memakai Permutasi saat memilih tim/panitia tanpa jabatan, atau lupa mengalikan 2! saat 2 orang di meja bundar bisa bertukar posisi kiri–kanan.',
    fastStrategy:
      'Tanya satu hal dulu: "Kalau A dan B dibalik urutannya, jadi beda arti tidak?" Jika BEDA → Permutasi; jika SAMA → Kombinasi.',
    matchKeywords: ['peluang', 'kombinasi', 'permutasi', 'cara', 'panitia', 'tim', 'jabat tangan', 'dadu'],
  },
  {
    id: 'mat-tiu-sosial-bunga',
    category: 'TIU',
    group: 'SKD',
    title: 'Numerik: Aritmetika Sosial (Untung–Rugi, Diskon Ganda, Bunga & Bruto–Neto)',
    subtopicTag: 'TIU Numerik · Aritmetika Sosial',
    frequency: 'LUMBUNG_POIN',
    frCoverage: 'FR 2021–2026 · 2–3 Soal Rutin',
    estimatedShare: '2–3 dari 35 soal TIU',
    summary:
      'Soal cerita transaksi sehari-hari meliputi balik modal dari persentase untung/rugi, diskon bertingkat, perhitungan bunga tunggal bulanan, serta berat bersih (neto) pada kemasan.',
    keyPoints: [
      'Basis Persentase: Persen Untung/Rugi SELALU dihitung dari Harga Beli (Modal = 100%), bukan dari Harga Jual.',
      'Balik Harga Beli: HB = Harga Jual × 100 / (100 + %Untung), atau dibagi (100 − %Rugi) jika rugi.',
      'Diskon Bertingkat (a% + b%): Diskon efektif = a + b − (a × b)/100. Harga bayar = Harga Awal × (1 − a%) × (1 − b%).',
      'Bunga Tunggal: B = Modal × (%bunga/tahun) × (lama bulan / 12). Total akhir = Modal + Bunga.',
      'Bruto–Neto–Tara: Bruto (berat kotor) = Neto (berat bersih) + Tara (kemasan). Harga beli bersih dihitung pada Neto.',
    ],
    formulasOrRules: [
      'HB = HJ × 100 / (100 ± %U/R) · Diskon a%+b% = a + b − (a×b)/100',
      'Bunga Bulanan = M × (p/100) × (b/12) · Neto = Bruto − Tara',
    ],
    hotsTrap:
      'Kesalahan paling sering: mengurangi Harga Jual dengan 15% × Harga Jual saat mencari Harga Beli, atau menjumlahkan diskon 50% + 20% menjadi 70% (seharusnya 60%).',
    fastStrategy:
      'Langsung ubah untung u% menjadi (100+u)% = Harga Jual, lalu cari 1% atau bagi faktornya agar ketemu 100% (Harga Beli) dalam 15 detik.',
    matchKeywords: ['untung', 'rugi', 'diskon', 'bunga', 'harga beli', 'harga jual', 'bruto', 'neto', 'pedagang'],
  },
  {
    id: 'mat-tiu-figural-matriks',
    category: 'TIU',
    group: 'SKD',
    title: 'Figural 2026 (Model Baru): Bedah Khusus Penalaran Matriks 3×3',
    subtopicTag: 'TIU Figural · Matriks 3×3 (2026)',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'Update KepmenPANRB 674/2026 · Pengganti Ketidaksamaan',
    estimatedShare: '3–4 dari 35 soal TIU 2026',
    summary:
      'Materi khusus subtes baru Penalaran Matriks 3×3 sesuai KepmenPANRB 674/2026. Menguasai 5 arketipe utama Matriks 3×3 membuat soal yang tampak rumit dapat diselesaikan sistematis di bawah 40 detik.',
    keyPoints: [
      'Arketipe 1 — Latin Square (Distribusi Unik): Setiap baris & kolom wajib memuat tepat 3 bentuk, 3 jenis arsiran/warna, dan 3 ukuran/posisi tanpa pengulangan.',
      'Arketipe 2 — Superimpose / XOR Garis: Gabungkan Sel 1 dan Sel 2 menjadi Sel 3; pada aturan XOR, garis/titik yang SAMA akan saling menghilangkan dan yang BEDA tetap bertahan.',
      'Arketipe 3 — Penjumlahan / Pengurangan Elemen: Hitung jumlah titik, garis, atau sisi pada Sel 1 ± Sel 2 = Sel 3 (cek baris maupun kolom).',
      'Arketipe 4 — Rotasi & Pencerminan Progresif: Elemen berputar konstan (+45° / +90° / +180°) atau dicerminkan sepanjang baris ke kanan dan kolom ke bawah.',
      'Arketipe 5 — Dual-Axis (Baris × Kolom Independen): Baris mengatur 1 atribut (mis. bentuk & rotasi), sedangkan Kolom mengatur atribut lain (mis. jumlah titik & warna isi).',
    ],
    formulasOrRules: [
      'Urutan Scan Matriks 3×3: Latin Square → XOR/Gabung → Jumlah (C1+C2=C3) → Rotasi → Verifikasi Kolom 3',
    ],
    hotsTrap:
      'Hanya memeriksa Baris 1–3 tanpa memverifikasi silang lewat Kolom 3 sering membuat peserta memilih opsi pengecoh yang mirip rotasi atau isinya.',
    fastStrategy:
      'Cek dulu apakah bentuk di Baris 1–2 berulang tepat 1× tiap jenis (Latin Square). Jika ya, temukan bentuk & isi yang hilang di Baris 3 untuk langsung eliminasi 3–4 opsi!',
    matchKeywords: ['matriks', '3x3', '3×3', 'xor', 'superimpose', 'latin square', 'figural'],
  },

  // ======================== SKD — TKP (6 ASPEK RESMI BKN) ========================
  {
    id: 'mat-tkp-pelayanan',
    category: 'TKP',
    group: 'SKD',
    title: 'TKP: Pelayanan Publik (Ramah, Cepat, Solutif & Taat SOP)',
    subtopicTag: 'TKP · Pelayanan Publik',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · 7–8 Soal Wajib',
    estimatedShare: '7–8 dari 45 soal TKP',
    summary:
      'Menguji respon terhadap masyarakat/pemohon layanan yang marah, antre panjang, memiliki keterbatasan, atau meminta perlakuan khusus di luar prosedur.',
    keyPoints: [
      'Poin 5 selalu menggabungkan: sikap tenang/empati + mendengarkan keluhan + memberi solusi nyata/alternatif + tetap mematuhi SOP tanpa diskriminasi.',
      'Prioritaskan kelompok rentan (lansia, ibu hamil, disabilitas) sesuai standar layanan publik.',
      'Tolak permintaan "jalan pintas" atau jalur belakang dengan bahasa santun sambil menjelaskan prosedur resmi.',
    ],
    hotsTrap:
      'Opsi yang terlihat "sangat baik hati" tetapi melanggar SOP (misal mendahulukan kenalan atau meloloskan berkas tidak lengkap karena kasihan) hanya mendapat poin rendah!',
    fastStrategy:
      'Cari opsi dengan kata kunci: "mendengarkan dengan sabar", "memberikan solusi sesuai prosedur", "menjelaskan dengan ramah dan transparan".',
    matchKeywords: ['pelayanan', 'publik', 'komplain', 'masyarakat', 'sop', 'antre'],
  },
  {
    id: 'mat-tkp-jejaring',
    category: 'TKP',
    group: 'SKD',
    title: 'TKP: Jejaring Kerja & Kolaborasi Lintas Unit',
    subtopicTag: 'TKP · Jejaring Kerja',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · 7–8 Soal Wajib',
    estimatedShare: '7–8 dari 45 soal TKP',
    summary:
      'Menguji kemampuan bekerja sama dalam tim, menangani rekan kerja yang pasif/egois, menerima kritik, dan membangun koordinasi lintas bidang.',
    keyPoints: [
      'Utamakan komunikasi terbuka, musyawarah mencari akar masalah, dan pembagian peran yang adil.',
      'Hindari sikap "pahlawan kesiangan" (mengambil alih semua tugas rekan tanpa koordinasi) maupun sikap pasif/melempar tanggung jawab.',
      'Jalin relasi profesional dengan unit lain dan berbagi informasi relevan untuk tujuan organisasi.',
    ],
    hotsTrap:
      'Jebakan klasik: opsi "Saya kerjakan sendiri seluruh bagian rekan yang malas agar cepat selesai" terlihat rajin, padahal di TKP Jejaring Kerja poin 5 adalah mengajak berdiskusi/koordinasi agar tim tetap solid.',
    fastStrategy:
      'Pilih opsi yang mengedepankan kolaborasi, dialog konstruktif, dan saling mendukung tanpa mengorbankan target tim.',
    matchKeywords: ['jejaring', 'tim', 'kolaborasi', 'rekan', 'koordinasi', 'kerjasama'],
  },
  {
    id: 'mat-tkp-sosbud',
    category: 'TKP',
    group: 'SKD',
    title: 'TKP: Sosial Budaya (Adaptasi, Toleransi & Kemajemukan)',
    subtopicTag: 'TKP · Sosial Budaya',
    frequency: 'SERING_KELUAR',
    frCoverage: 'FR 2021–2026 · 7–8 Soal Wajib',
    estimatedShare: '7–8 dari 45 soal TKP',
    summary:
      'Studi kasus penempatan kerja di daerah baru yang berbeda adat, bahasa, atau keyakinan, serta penyelesaian gesekan sosial budaya di lingkungan kerja.',
    keyPoints: [
      'Menghargai dan mempelajari budaya lokal tanpa menghilangkan jati diri, selama tidak bertentangan dengan hukum/nilai Pancasila.',
      'Menjadi penengah yang objektif saat terjadi gesekan SARA/budaya di kantor.',
      'Berbaur aktif dengan masyarakat sekitar dan tidak eksklusif hanya bergaul dengan kelompok asal.',
    ],
    hotsTrap:
      'Opsi "menghormati dari jauh saja tanpa ikut berinteraksi" biasanya hanya poin 3–4; poin 5 menunjukkan adaptasi aktif dan inklusif.',
    fastStrategy:
      'Cari opsi yang menunjukkan empati budaya, adaptasi aktif, netralitas, dan penghormatan terhadap keberagaman.',
    matchKeywords: ['sosial', 'budaya', 'adat', 'toleransi', 'daerah', 'majemuk'],
  },
  {
    id: 'mat-tkp-tik',
    category: 'TKP',
    group: 'SKD',
    title: 'TKP: Teknologi Informasi & Komunikasi (TIK) & Keamanan Data',
    subtopicTag: 'TKP · TIK',
    frequency: 'LUMBUNG_POIN',
    frCoverage: 'FR 2021–2026 · 7–8 Soal Wajib',
    estimatedShare: '7–8 dari 45 soal TKP',
    summary:
      'Menguji antusiasme mengadopsi aplikasi/sistem kerja digital baru, membantu rekan yang gagap teknologi, serta menjaga keamanan data dan etika bermedia sosial.',
    keyPoints: [
      'Antusias mempelajari sistem digital baru secara mandiri dan menerapkannya untuk efisiensi layanan.',
      'Aktif membimbing rekan kerja/senior yang kesulitan menggunakan teknologi baru.',
      'Menjaga kerahasiaan akun/password instansi, tidak menyebar dokumen internal di media sosial, dan waspada phishing/hoaks.',
    ],
    hotsTrap:
      'Opsi "menunggu pelatihan resmi dari kantor baru mau mencoba aplikasi baru" lebih rendah daripada opsi yang proaktif belajar mandiri + ikut pelatihan.',
    fastStrategy:
      'Pilih jawaban paling pro-digital, solutif, kolaboratif membantu rekan, dan sadar keamanan informasi (cyber hygiene).',
    matchKeywords: ['tik', 'teknologi', 'digital', 'aplikasi', 'sistem', 'data', 'siber'],
  },
  {
    id: 'mat-tkp-profesionalisme',
    category: 'TKP',
    group: 'SKD',
    title: 'TKP: Profesionalisme (Fokus Tugas, Disiplin & Anti-Konflik Kepentingan)',
    subtopicTag: 'TKP · Profesionalisme',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · 7–8 Soal Wajib',
    estimatedShare: '7–8 dari 45 soal TKP',
    summary:
      'Dilema antara urusan pribadi vs tugas kedinasan mendesak, bekerja di bawah tekanan tenggat waktu, menjaga mutu output, dan komitmen pengembangan diri.',
    keyPoints: [
      'Mendahulukan tugas kedinasan yang mendesak dibanding urusan pribadi non-darurat, atau mengatur skala prioritas secara terukur.',
      'Bertanggung jawab penuh atas kesalahan sendiri (mengakui, memperbaiki, dan mengevaluasi agar tidak terulang).',
      'Menjaga netralitas, disiplin waktu, dan konsisten menyelesaikan pekerjaan tuntas hingga standar mutu terbaik.',
    ],
    hotsTrap:
      'Saat soal memunculkan dilema keluarga vs kantor, bedakan apakah urusan keluarga bersifat darurat medis/mendesak atau sekadar acara santai/hobi.',
    fastStrategy:
      'Cari opsi yang menunjukkan tanggung jawab tuntas, inisiatif solusi, disiplin, dan objektivitas profesional.',
    matchKeywords: ['profesionalisme', 'tanggung jawab', 'disiplin', 'deadline', 'tugas', 'profesional'],
  },
  {
    id: 'mat-tkp-antiradikalisme',
    category: 'TKP',
    group: 'SKD',
    title: 'TKP: Anti-Radikalisme (Moderasi, Filter Ideologi & Lapor Berwenang)',
    subtopicTag: 'TKP · Anti-Radikalisme',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR 2021–2026 · 8–10 Soal Berbobot Tinggi',
    estimatedShare: '8–10 dari 45 soal TKP',
    summary:
      'Aspek krusial dengan jumlah soal terbanyak di TKP. Menguji ketegasan menolak intoleransi, ujaran kebencian, ajakan kajian/konten radikal, serta sikap moderat berlandaskan Pancasila.',
    keyPoints: [
      'Tolak secara tegas namun elegan segala bentuk paham kekerasan, eksklusivisme ekstrem, atau anti-Pancasila.',
      'Jangan main hakim sendiri atau diam saja: lakukan tabayyun/edukasi moderat bila memungkinkan, dan laporkan indikasi terorganisir ke atasan/pihak berwenang.',
      'Ciri konten/paham radikal: mengkafirkan/membenci kelompok lain, menolak Pancasila/NKRI, menghalalkan kekerasan, dan menutup diri dari dialog.',
    ],
    hotsTrap:
      'Opsi "diam saja karena itu urusan pribadi orang lain" atau "langsung membalas dengan emosi/kekerasan" mendapat poin rendah (1–2).',
    fastStrategy:
      'Poin 5 selalu memuat kombinasi: tegas menolak paham radikal + mengedepankan moderasi/dialog damai + koordinasi/melapor ke pihak berwenang jika berisiko.',
    matchKeywords: ['radikalisme', 'radikal', 'intoleran', 'moderasi', 'ekstrem', 'ideologi'],
  },

  // ======================== SKB — BPKP / AUDITOR INTERN (3 MATERI UTAMA) ========================
  {
    id: 'mat-skb-saipi',
    category: 'SKB_BPKP',
    group: 'SKB',
    title: 'SAIPI, Kode Etik Auditor Intern & Jenis Kegiatan Pengawasan',
    subtopicTag: 'SKB BPKP · SAIPI & Pengawasan',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR SKB Auditor BPKP 2021–2025',
    estimatedShare: '12–18 dari 100 soal SKB',
    summary:
      'Pondasi utama SKB Auditor BPKP: Standar Audit Intern Pemerintah Indonesia (SAIPI), 4 prinsip kode etik, serta pembedaan kegiatan Asurans vs Konsultansi.',
    keyPoints: [
      '4 Prinsip Kode Etik Auditor Intern (IOKK): Integritas, Objektivitas, Kerahasiaan, Kompetensi.',
      'Kegiatan Asurans (Assurance): Audit (Kinerja, Kepatuhan, PDTT), Reviu, Evaluasi, Pemantauan — memberikan keyakinan independen.',
      'Kegiatan Konsultansi (Consulting): Asistensi, Sosialisasi, Bimbingan Teknis — sifatnya membantu manajemen tanpa mengambil alih tanggung jawab manajemen.',
      'Independensi (posisi organisasi APIP) vs Objektivitas (sikap mental individu auditor tidak memihak).',
    ],
    formulasOrRules: [
      'Asurans = A-R-E-P (Audit, Reviu, Evaluasi, Pemantauan).',
      'Kode Etik = I-O-K-K (Integritas, Objektivitas, Kerahasiaan, Kompetensi).',
    ],
    hotsTrap:
      'Soal kasus sering menjebak auditor yang diminta mengaudit program yang 6 bulan lalu ia desain/implementasikan sendiri → melanggar objektivitas (cooling-off minimal 1 tahun).',
    fastStrategy:
      'Bedakan kata kunci: "keyakinan memadai/terbatas" = Asurans; "saran perbaikan/asistensi tanpa tanggung jawab manajemen" = Konsultansi.',
    matchKeywords: ['saipi', 'asurans', 'konsultansi', 'kode etik', 'independensi', 'objektivitas', 'audit'],
  },
  {
    id: 'mat-skb-spip-mr',
    category: 'SKB_BPKP',
    group: 'SKB',
    title: 'SPIP (PP 60/2008), Manajemen Risiko (ISO 31000) & PKPT Berbasis Risiko',
    subtopicTag: 'SKB BPKP · SPIP & Risiko',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR SKB Auditor BPKP 2021–2025',
    estimatedShare: '12–16 dari 100 soal SKB',
    summary:
      'Kerangka Sistem Pengendalian Intern Pemerintah (PP 60/2008), 5 unsur SPIP, level maturitas SPIP Terintegrasi, serta perencanaan audit tahunan berbasis risiko (Audit Universe & PKPT).',
    keyPoints: [
      '5 Unsur SPIP (PP 60/2008): Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi & Komunikasi, Pemantauan Pengendalian Intern.',
      '4 Tujuan SPIP: Efektivitas & efisiensi, Keandalan pelaporan keuangan, Pengamanan aset negara, Ketaatan peraturan perundang-undangan.',
      'Manajemen Risiko (ISO 31000): Penetapan konteks → Identifikasi risiko → Analisis risiko (dampak × kemungkinan) → Evaluasi risiko → Perlakuan risiko (hindari, kurangi, bagi/transfer, terima).',
      'Audit Universe → Penilaian Risiko Auditable Unit → PKPT (Program Kerja Pengawasan Tahunan) → PKA (Program Kerja Audit).',
    ],
    formulasOrRules: [
      '5 Unsur SPIP: Ling-Pe-Ke-In-Pe (Lingkungan, Penilaian Risiko, Kegiatan Pengendalian, Info-Kom, Pemantauan).',
      'Risiko Residual = Risiko Inheren setelah dikurangi efektivitas pengendalian intern.',
    ],
    hotsTrap:
      'Peserta sering tertukar antara Risiko Inheren (bawaan sebelum kontrol) vs Risiko Residual (sisa setelah kontrol), atau mengira SPIP adalah tanggung jawab APIP padahal tanggung jawab utama ada pada Pimpinan Instansi.',
    fastStrategy:
      'Ingat 3 Lini Pertahanan (Three Lines): Lini 1 = Manajemen Operasional, Lini 2 = Manajemen Risiko/Kepatuhan, Lini 3 = APIP (Audit Intern).',
    matchKeywords: ['spip', 'pp 60', 'risiko', 'iso 31000', 'pkpt', 'maturitas', 'pengendalian'],
  },
  {
    id: 'mat-skb-fraud-kka',
    category: 'SKB_BPKP',
    group: 'SKB',
    title: 'Risiko Fraud, Red Flags, Bukti Audit & Kertas Kerja Audit (KKA)',
    subtopicTag: 'SKB BPKP · Fraud & KKA',
    frequency: 'SERING_KELUAR',
    frCoverage: 'FR SKB Auditor BPKP 2022–2025',
    estimatedShare: '10–14 dari 100 soal SKB',
    summary:
      'Teori Fraud Triangle/Diamond, deteksi red flags kecurangan pengadaan/keuangan, syarat kecukupan & kompetensi bukti audit, serta penyusunan KKA & 5 unsur temuan audit.',
    keyPoints: [
      'Fraud Triangle (Donald Cressey): Pressure (Tekanan), Opportunity (Peluang — paling bisa dicegah lewat SPIP!), Rationalization (Pembenaran).',
      'Syarat Bukti Audit (Cukup, Kompeten, Relevan): Bukti eksternal independen lebih andal daripada bukti internal; bukti fisik/dokumenter lebih kuat dari sekadar wawancara.',
      '5 Unsur Temuan Audit (KKSA-R): Kondisi (fakta), Kriteria (aturan), Sebab (akar masalah), Akibat (dampak/kerugian), Rekomendasi (solusi terukur).',
      'KKA: Dokumentasi seluruh prosedur, bukti, dan simpulan audit — harus ditelaah berjenjang (reviu supervisi) sebelum LHA diterbitkan.',
    ],
    formulasOrRules: [
      '5 Unsur Temuan: Kondisi – Kriteria – Sebab – Akibat – Rekomendasi.',
    ],
    hotsTrap:
      'Soal kasus sering menyajikan temuan tanpa "Sebab" yang jelas; rekomendasi yang baik harus menyasar SEBAB (akar masalah), bukan sekadar gejala (Kondisi).',
    fastStrategy:
      'Jika ditanya bukti paling andal: pilih konfirmasi langsung pihak ketiga independen atau pemeriksaan fisik langsung oleh auditor.',
    matchKeywords: ['fraud', 'kecurangan', 'red flag', 'bukti', 'kka', 'temuan', 'kondisi', 'kriteria'],
  },

  // ======================== SKB — KEMENKEU / APBN & PBJ (2 MATERI UTAMA) ========================
  {
    id: 'mat-skb-apbn',
    category: 'SKB_KEMENKEU',
    group: 'SKB',
    title: 'Keuangan Negara, Siklus APBN, Perbendaharaan (UU 17/2003 & UU 1/2004)',
    subtopicTag: 'SKB Kemenkeu · APBN & Perbendaharaan',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR SKB Kemenkeu / Pranata Keuangan',
    estimatedShare: '18–25 dari 100 soal SKB',
    summary:
      'Regulasi inti keuangan negara: struktur & asas APBN, pembagian wewenang KPA, PPK, PPSPM, dan Bendahara, serta mekanisme pencairan anggaran (UP/GU/TU/LS, SPP, SPM, SP2D).',
    keyPoints: [
      'Asas APBN: Tahunan, Universalitas, Kesatuan, Spesialitas, plus asas baru (Akuntabilitas, Profesionalitas, Proporsionalitas, Keterbukaan, Pemeriksaan oleh BPK).',
      'Pemisahan Wewenang (Check & Balance): PPK (membuat komitmen/kontrak & menerbitkan SPP) ≠ PPSPM (menguji SPP & menerbitkan SPM) ≠ Bendahara (memegang kas, membayarkan, memungut pajak) — dilarang dirangkap!',
      'Mekanisme Pembayaran: LS (Langsung dari RKUN ke penyedia/penerima), UP (Uang Persediaan operasional rutin), TUP (Tambahan UP bersifat mendesak/habis 1 bulan), GUP (Penggantian UP).',
      'Siklus APBN: Perencanaan & Penganggaran → Penetapan (UU APBN bersama DPR) → Pelaksanaan (DIPA) → Pelaporan & Pertanggungjawaban (LKPP diaudit BPK maks 6 bulan setelah TA berakhir).',
    ],
    formulasOrRules: [
      'Alur Pencairan: PPK (SPP) → PPSPM (SPM) → KPPN (SP2D) → Rekening Penerima/Bendahara.',
    ],
    hotsTrap:
      'Jebakan klasik: menukar penerbit SPP (PPK) dengan penerbit SPM (PPSPM), atau mengira SP2D diterbitkan oleh KPA padahal oleh KPPN selaku Kuasa BUN.',
    fastStrategy:
      'Hafalkan urutan 3 huruf: PPK → SPP; PPSPM → SPM; KPPN → SP2D.',
    matchKeywords: ['apbn', 'uu 17', 'uu 1', 'ppk', 'ppspm', 'sp2d', 'bendahara', 'perbendaharaan', 'dipa'],
  },
  {
    id: 'mat-skb-pbj-sap-bmn',
    category: 'SKB_KEMENKEU',
    group: 'SKB',
    title: 'Pengadaan Barang/Jasa (PBJ), SAP Akrual & Pengelolaan BMN',
    subtopicTag: 'SKB Kemenkeu · PBJ, SAP & BMN',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'FR SKB Kemenkeu & BPKP 2022–2025',
    estimatedShare: '15–22 dari 100 soal SKB',
    summary:
      'Aturan PBJ Pemerintah (Perpres 16/2018 jo. Perpres 12/2021), 7 komponen Laporan Keuangan Pemerintah berbasis akrual (PP 71/2010), serta siklus pengelolaan Barang Milik Negara (BMN).',
    keyPoints: [
      'Metode Pemilihan PBJ: E-Purchasing, Pengadaan Langsung (Barang/Jasa Lainnya/Konstruksi ≤ Rp200 juta; Konsultansi ≤ Rp100 juta), Penunjukan Langsung (kondisi tertentu/darurat), Tender Cepat, Tender/Seleksi.',
      'HPS (Harga Perkiraan Sendiri): Ditetapkan PPK paling lama 28 hari kerja sebelum batas akhir pemasukan penawaran; tidak wajib untuk pengadaan ≤ Rp10 juta atau E-Purchasing.',
      'SAP (PP 71/2010) — 7 Laporan Keuangan: 2 Laporan Anggaran berbasis Kas (LRA, LPSAL) + 4 Laporan Finansial berbasis Akrual (Neraca, LO, LPE, LAK) + 1 CaLK.',
      'Siklus BMN: Perencanaan → Pengadaan → Penggunaan → Pemanfaatan (Sewa, Pinjam Pakai, KSP, BGS/BSG, KSPI) → Pengamanan & Pemeliharaan → Penilaian → Pemindahtanganan → Pemusnahan → Penghapusan.',
    ],
    formulasOrRules: [
      'Basis Kas = LRA & LPSAL · Basis Akrual = Neraca, LO, LPE, LAK (+ CaLK).',
      'Batas Pengadaan Langsung: ≤ Rp200 Juta (Barang/PK/JL) · ≤ Rp100 Juta (Jasa Konsultansi).',
    ],
    hotsTrap:
      'Sering muncul jebakan tentang siapa yang menetapkan HPS (PPK, bukan Pokja Pemilihan) dan laporan mana yang masih memakai Basis Kas (LRA & LPSAL).',
    fastStrategy:
      'Ingat: Pokja = memilih penyedia; PPK = menetapkan spek, HPS, & tanda tangan kontrak; PA/KPA = menetapkan pemenang di atas Rp100M (barang/PK/JL) atau >Rp10M (konsultansi).',
    matchKeywords: ['pbj', 'pengadaan', 'hps', 'sap', 'akrual', 'lra', 'bmn', 'tender', 'perpres'],
  },

  // ======================== SKB — CAATs & AUDIT DATA ANALYTICS ========================
  {
    id: 'mat-skb-caats',
    category: 'CAATS',
    group: 'SKB',
    title: 'CAATs & Audit Data Analytics (Benford’s Law, Duplikasi, Gap & Anomali)',
    subtopicTag: 'CAATs · Data Analytics',
    frequency: 'SERING_KELUAR',
    frCoverage: 'FR SKB Auditor Modern & BPKP',
    estimatedShare: '8–15 dari 100 soal SKB',
    summary:
      'Penggunaan teknik audit berbantuan komputer (CAATs/TABK) untuk mendeteksi pemecahan paket (split purchase), transaksi fiktif, duplikasi invoice, dan anomali angka keuangan.',
    keyPoints: [
      'Benford’s Law: Distribusi digit pertama angka alami (~30,1% diawali angka 1, ~17,6% angka 2, turun hingga ~4,6% angka 9). Lonjakan tak wajar pada digit 9/8 sering menandakan angka rekayasa atau pemecahan paket di bawah ambang batas (misal Rp198 juta < Rp200 juta).',
      'Uji Duplikasi (Duplicate Test): Mendeteksi pembayaran ganda berdasarkan kesamaan nomor invoice, tanggal, nilai, dan vendor.',
      'Uji Gap (Gap Analysis): Mendeteksi nomor urut dokumen/faktur/kuitansi yang hilang atau lompat.',
      'Stratifikasi & Join Table: Mengelompokkan populasi transaksi per rentang nilai serta mencocokkan daftar rekening pegawai dengan daftar rekening vendor (deteksi vendor fiktif/konflik kepentingan).',
    ],
    formulasOrRules: [
      'Digit 1 Benford ≈ 30,1% · Join Pegawai × Vendor (rekening/alamat sama) = Deteksi Konflik Kepentingan.',
    ],
    hotsTrap:
      'Benford’s Law TIDAK cocok diterapkan pada angka yang ditetapkan/dibatasi seragam (seperti nomor induk pegawai, harga satuan tetap, atau nomor urut kuitansi).',
    fastStrategy:
      'Cocokkan teknik CAATs dengan tujuan audit: nomor hilang → Gap; bayar ganda → Duplicate; pecah paket/angka rekayasa → Benford/Stratifikasi; vendor milik pegawai → Join/Match.',
    matchKeywords: ['caats', 'benford', 'duplikasi', 'gap', 'anomali', 'analytics', 'stratifikasi', 'tabk'],
  },
];

/**
 * Match questions in the user's bank relevant to a specific high-frequency material.
 * Prioritizes exact category + keyword matches; falls back to category questions if < 3 matched.
 */
export function matchQuestionsForMaterial(
  material: StudyMaterialItem,
  allQuestions: UniversalQuestion[]
): UniversalQuestion[] {
  const sameCategory = allQuestions.filter((q) => q.category === material.category);
  const keywords = material.matchKeywords.map((k) => k.toLowerCase());

  const strictMatches = sameCategory.filter((q) => {
    const haystack = `${q.subtopic} ${q.patternName ?? ''} ${q.prompt} ${q.mnemonic ?? ''}`.toLowerCase();
    return keywords.some((kw) => haystack.includes(kw));
  });

  if (strictMatches.length >= 3) {
    return strictMatches;
  }

  // Fallback: include strict matches first, then top up from same category (max 15)
  const seen = new Set(strictMatches.map((q) => q.id));
  const merged = [...strictMatches];
  for (const q of sameCategory) {
    if (!seen.has(q.id)) {
      merged.push(q);
      seen.add(q.id);
    }
    if (merged.length >= Math.min(12, sameCategory.length)) break;
  }
  return merged;
}

export const MATERIAL_CATEGORIES: ExamCategory[] = [
  'TWK',
  'TIU',
  'TKP',
  'SKB_BPKP',
  'SKB_KEMENKEU',
  'CAATS',
];
