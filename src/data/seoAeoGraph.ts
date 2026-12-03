export const SITE_URL = 'https://cpnstoefl.pages.dev';
export const SITE_NAME = 'LokaUji 2026';

export type InternalLinkType =
  | 'cluster-to-pillar'
  | 'pillar-to-cluster'
  | 'cluster-to-cluster'
  | 'contextual-boost';

export interface ArticleFaqItem {
  question: string;
  answer: string; // Strictly <= 50 words, self-contained for AEO extraction
}

export interface ContextualInternalLink {
  type: InternalLinkType;
  targetPath: string; // e.g. '/formasi', '/jadwal-cpns', '/blog/...'
  anchorText: string; // Unique descriptive anchor per target (no cannibalization)
  contextBefore: string;
  contextAfter: string;
}

export interface OfficialCitation {
  label: string;
  url: string;
  authority: string;
}

export interface AuthorEditorialProfile {
  name: string;
  role: string;
  credentials: string;
  reviewStandard: string;
}

export interface BlogAeoEnrichment {
  slug: string;
  cluster: 'CPNS 2026' | 'TOEFL & Bahasa' | 'Karier & BUMN';
  clusterRole: 'pillar' | 'cluster';
  primaryKeyword: string;
  metaDescription: string;
  isoPublished: string;
  isoModified: string;
  tldr: string;
  definition: string;
  faqs: ArticleFaqItem[];
  contextualLinks: ContextualInternalLink[];
  officialSources: OfficialCitation[];
  relatedSlugs: [string, string, string];
}

export const AUTHOR_PROFILES: Record<string, AuthorEditorialProfile> = {
  'Tim Mentor LokaUji': {
    name: 'Tim Mentor LokaUji',
    role: 'Penyusun Kurikulum CAT CPNS & Strategi Seleksi',
    credentials:
      'Menyusun bank soal SKD/SKB berbasis KepmenPANRB 2026 serta analisis rasio keketatan formasi instansi pusat dan daerah.',
    reviewStandard:
      'Diverifikasi terhadap Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026 dan portal resmi sscasn.bkn.go.id.',
  },
  'Redaksi LokaUji': {
    name: 'Redaksi LokaUji',
    role: 'Tim Verifikasi Regulasi & Jadwal CASN',
    credentials:
      'Memantau rilis resmi BKN, Kementerian PAN-RB, dan buku panduan pendaftaran SSCASN untuk pembaruan jadwal berkala.',
    reviewStandard:
      'Setiap tanggal dan syarat dokumen dirujuk langsung dari dokumen resmi BKN serta diperbarui saat ada adendum.',
  },
  'Redaksi Karier LokaUji': {
    name: 'Redaksi Karier LokaUji',
    role: 'Analis Seleksi CPNS, BUMN, dan Beasiswa',
    credentials:
      'Menganalisis struktur tes kompetensi dasar, asesmen nilai inti AKHLAK, dan pemetaan persiapan paralel lintas jalur karier.',
    reviewStandard:
      'Disusun berdasarkan alur resmi FHCI BUMN, ketentuan BKN, serta struktur seleksi akademik terkini.',
  },
  'Tim Mentor Bahasa LokaUji': {
    name: 'Tim Mentor Bahasa LokaUji',
    role: 'Spesialis Persiapan TOEFL ITP & IELTS',
    credentials:
      'Merancang simulasi Listening, Structure, Reading berskala ETS 310-677 serta panduan rubrik skor IELTS Band 6.5-7.5.',
    reviewStandard:
      'Mengacu pada format resmi ETS TOEFL ITP dan kriteria penilaian publik IELTS Academic serta General Training.',
  },
};

export const HOME_AEO_FAQS: ArticleFaqItem[] = [
  {
    question: 'Apa itu LokaUji 2026?',
    answer:
      'LokaUji 2026 adalah platform simulasi CAT CPNS (SKD TWK, TIU, TKP, dan SKB) serta TOEFL ITP Prediction berbasis web dengan timer otomatis, pembahasan soal, katalog formasi, dan jadwal resmi SSCASN 2026.',
  },
  {
    question: 'Berapa ambang batas atau passing grade SKD CPNS 2026?',
    answer:
      'Ambang batas SKD jalur umum adalah TWK minimal 65, TIU minimal 80, dan TKP minimal 166 dari total 110 soal yang dikerjakan dalam waktu 100 menit.',
  },
  {
    question: 'Bagaimana cara menghitung batas peserta lolos ke tahap SKB CPNS?',
    answer:
      'Peserta yang berhak lanjut ke SKB adalah pelamar yang memenuhi seluruh passing grade SKD dan masuk peringkat terbaik maksimal 3 kali jumlah kebutuhan kuota formasi pada jabatan yang dilamar.',
  },
  {
    question: 'Berapa rentang skor resmi pada simulasi TOEFL ITP?',
    answer:
      'Skor TOEFL ITP menggunakan skala konversi ETS dari 310 hingga 677 yang dihitung dari tiga bagian utama: Listening Comprehension, Structure and Written Expression, serta Reading Comprehension.',
  },
  {
    question: 'Di mana saya bisa melihat jadwal resmi 15 tahapan CPNS 2026?',
    answer:
      'Jadwal lengkap 15 tahapan seleksi CASN 2026 sesuai Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026 beserta file kalender .ics dan checklist pendaftaran tersedia di halaman Jadwal CPNS LokaUji.',
  },
];

export const BLOG_AEO_DATA: Record<string, BlogAeoEnrichment> = {
  'playbook-lulus-cpns-2026-1x-tes': {
    slug: 'playbook-lulus-cpns-2026-1x-tes',
    cluster: 'CPNS 2026',
    clusterRole: 'pillar',
    primaryKeyword: 'strategi lulus cpns 2026',
    metaDescription:
      'Panduan taktis lulus CPNS 2026 dalam 1x tes: analisis keketatan formasi 154.052 kuota, target skor aman SKD 430+, dan dominasi SKB bobot 60%.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
    tldr:
      'Lulus CPNS 2026 dalam satu kali tes membutuhkan kombinasi pemilihan formasi berasio rasional, skor SKD aman minimal 430 agar masuk 3x kuota SKB, dan keunggulan di SKB yang berbobot 60 persen. Pelamar yang hanya mengejar passing grade dasar sering tersisih pada tahap pemeringkatan.',
    definition:
      'Strategi lulus CPNS 2026 adalah pendekatan terukur yang menyelaraskan pemilihan instansi, manajemen waktu 54 detik per soal CAT, dan bobot integrasi 40 persen SKD serta 60 persen SKB.',
    faqs: [
      {
        question: 'Berapa skor SKD CPNS 2026 yang tergolong aman untuk lanjut SKB?',
        answer:
          'Untuk formasi persaingan sedang hingga ketat, target skor SKD aman berada di rentang 425 sampai 450. Skor ini memberi ruang aman agar masuk peringkat 3x kuota formasi.',
      },
      {
        question: 'Apakah lulus passing grade SKD otomatis lolos ke tahap SKB?',
        answer:
          'Tidak otomatis. Pelamar wajib memenuhi seluruh passing grade TWK, TIU, dan TKP sekaligus masuk peringkat teratas maksimal tiga kali jumlah kuota jabatan yang dilamar.',
      },
      {
        question: 'Berapa perbandingan bobot nilai SKD dan SKB dalam penentuan kelulusan CPNS?',
        answer:
          'Nilai akhir CPNS dihitung dari integrasi 40 persen nilai SKD dan 60 persen nilai SKB. Karena bobot SKB lebih besar, keunggulan skor SKB sangat menentukan perolehan NIP.',
      },
      {
        question: 'Bagaimana pembagian waktu ideal mengerjakan 110 soal SKD dalam 100 menit?',
        answer:
          'Gunakan patokan rata-rata 54 detik per soal: 35 menit untuk TKP, 35 menit untuk TIU, 22 menit untuk TWK, dan sisakan 8 menit terakhir guna memeriksa soal ragu-ragu.',
      },
      {
        question: 'Kapan waktu terbaik mulai menyiapkan materi SKB CPNS 2026?',
        answer:
          'Mulai petakan kisi-kisi jabatan SKB segera setelah memilih formasi, lalu tingkatkan intensitas latihan soal substansi bidang begitu simulasi SKD stabil di atas skor aman.',
      },
    ],
    contextualLinks: [
      {
        type: 'contextual-boost',
        targetPath: '/formasi',
        anchorText: 'katalog dan analisis keketatan 15 formasi CPNS 2026',
        contextBefore: 'Sebelum menentukan instansi tujuan, bandingkan kuota dan rasio pelamar melalui ',
        contextAfter: ' agar peluang masuk batas 3x SKB lebih terukur.',
      },
      {
        type: 'pillar-to-cluster',
        targetPath: '/blog/bedah-kisi-kisi-skd-2026-twk-tiu-tkp',
        anchorText: 'bedah kisi-kisi SKD CPNS 2026 terbaru',
        contextBefore: 'Untuk memahami perubahan soal penalaran induktif dan matriks 3x3, pelajari ',
        contextAfter: ' sebelum memulai latihan intensif.',
      },
      {
        type: 'pillar-to-cluster',
        targetPath: '/blog/checklist-administrasi-sscasn-2026-anti-tms',
        anchorText: 'checklist verifikasi administrasi SSCASN anti-TMS',
        contextBefore: 'Pastikan seluruh dokumen pendaftaran lolos seleksi awal dengan mengikuti ',
        contextAfter: ' sebelum menekan tombol finalisasi.',
      },
      {
        type: 'contextual-boost',
        targetPath: '/jadwal-cpns',
        anchorText: 'jadwal resmi 15 tahapan CPNS 2026',
        contextBefore: 'Sesuaikan kalender belajar mingguanmu dengan ',
        contextAfter: ' agar tidak melewatkan batas pendaftaran maupun jadwal SKD.',
      },
    ],
    officialSources: [
      {
        label: 'Portal Resmi SSCASN BKN',
        url: 'https://sscasn.bkn.go.id/',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
      {
        label: 'Regulasi Pengadaan ASN & Nilai Ambang Batas',
        url: 'https://www.menpan.go.id/',
        authority: 'Kementerian PAN-RB',
      },
    ],
    relatedSlugs: [
      'bedah-kisi-kisi-skd-2026-twk-tiu-tkp',
      'checklist-administrasi-sscasn-2026-anti-tms',
      'info-terbaru-cpns-2026-formasi-jadwal-bkn',
    ],
  },

  'resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026': {
    slug: 'resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026',
    cluster: 'CPNS 2026',
    clusterRole: 'cluster',
    primaryKeyword: 'jadwal lengkap seleksi cpns 2026',
    metaDescription:
      'Jadwal resmi seleksi CPNS 2026 sesuai Surat BKN 7758/2026 (Nov 2026 hingga Mei 2027), dilengkapi panduan pendaftaran akun SSCASN dan kalender .ics.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
    tldr:
      'Seleksi CPNS 2026 berlangsung dalam 15 tahapan resmi mulai 25 November 2026 hingga penetapan NIP pada Mei 2027 sesuai Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026. Batas akhir pendaftaran adalah 21 Desember 2026 dan pelaksanaan SKD dimulai 2 Februari 2027.',
    definition:
      'Jadwal seleksi CPNS 2026 adalah linimasa nasional resmi BKN yang mengatur periode pendaftaran SSCASN, seleksi administrasi, ujian CAT SKD, SKB, hingga usul penetapan NIP.',
    faqs: [
      {
        question: 'Kapan batas akhir pendaftaran akun dan submit berkas CPNS 2026?',
        answer:
          'Pendaftaran seleksi CPNS 2026 di portal SSCASN dibuka mulai 27 November 2026 dan ditutup pada 21 Desember 2026. Sebaiknya finalisasi dilakukan maksimal H-3 untuk menghindari antrean server.',
      },
      {
        question: 'Kapan pengumuman hasil seleksi administrasi CPNS 2026 dirilis?',
        answer:
          'Hasil seleksi administrasi diumumkan pada 5 hingga 8 Januari 2027, diikuti masa sanggah administrasi pada 9 hingga 11 Januari 2027 bagi pelamar yang berstatus TMS.',
      },
      {
        question: 'Tanggal berapa pelaksanaan ujian CAT SKD CPNS 2026 dimulai?',
        answer:
          'Pelaksanaan ujian SKD CAT BKN dijadwalkan berlangsung pada 2 hingga 21 Februari 2027 setelah pengumuman titik lokasi dan pembagian sesi pada 27 Januari hingga 1 Februari 2027.',
      },
      {
        question: 'Apa dasar hukum resmi jadwal seleksi CPNS 2026?',
        answer:
          'Jadwal nasional mengacu pada Surat Kepala BKN Nomor 7758/B-KS.04.01/SD/K/2026 tanggal 24 November 2026 tentang jadwal pelaksanaan seleksi pengadaan CASN.',
      },
      {
        question: 'Bagaimana cara mendapatkan pengingat otomatis jadwal CPNS 2026 di ponsel?',
        answer:
          'Kamu dapat mengunduh file kalender .ics dari halaman Jadwal CPNS LokaUji lalu mengimpornya langsung ke Google Calendar atau Apple Calendar.',
      },
    ],
    contextualLinks: [
      {
        type: 'contextual-boost',
        targetPath: '/jadwal-cpns',
        anchorText: 'tracker interaktif 15 tahap jadwal SSCASN dan unduhan .ics',
        contextBefore: 'Pantau sisa hari menuju penutupan pendaftaran dan SKD lewat ',
        contextAfter: ' yang diperbarui sesuai kalender BKN.',
      },
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/playbook-lulus-cpns-2026-1x-tes',
        anchorText: 'playbook strategi lulus CPNS 2026',
        contextBefore: 'Setelah mencatat tanggal penting, susun ritme belajar 90 hari menggunakan ',
        contextAfter: ' dari fase administrasi sampai SKB.',
      },
      {
        type: 'cluster-to-cluster',
        targetPath: '/blog/checklist-administrasi-sscasn-2026-anti-tms',
        anchorText: 'panduan penyederhanaan dokumen administrasi 2026',
        contextBefore: 'Sebelum mengakhiri pendaftaran di portal SSCASN, periksa berkasmu dengan ',
        contextAfter: ' agar terhindar dari status TMS.',
      },
    ],
    officialSources: [
      {
        label: 'Portal SSCASN BKN 2026',
        url: 'https://sscasn.bkn.go.id/',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
      {
        label: 'Pengumuman Resmi BKN',
        url: 'https://www.bkn.go.id/',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
    ],
    relatedSlugs: [
      'checklist-administrasi-sscasn-2026-anti-tms',
      'info-terbaru-cpns-2026-formasi-jadwal-bkn',
      'playbook-lulus-cpns-2026-1x-tes',
    ],
  },

  'checklist-administrasi-sscasn-2026-anti-tms': {
    slug: 'checklist-administrasi-sscasn-2026-anti-tms',
    cluster: 'CPNS 2026',
    clusterRole: 'cluster',
    primaryKeyword: 'checklist administrasi cpns 2026 anti tms',
    metaDescription:
      'Checklist verifikasi berkas SSCASN CPNS 2026 anti-TMS: penyederhanaan dokumen BKN 2026, aturan e-Meterai resmi, dan syarat TOEFL instansi.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
    tldr:
      'Kegagalan seleksi administrasi (TMS) paling sering dipicu salah format dokumen, ketidaksesuaian kualifikasi program studi, atau pembubuhan e-Meterai yang tidak valid. Pada CPNS 2026, BKN menggabungkan surat lamaran dan pernyataan menjadi satu berkas bermeterai dengan transkrip nilai sebagai bukti akademik utama.',
    definition:
      'Seleksi administrasi CPNS 2026 adalah verifikasi kesesuaian identitas, kualifikasi pendidikan, dan dokumen persyaratan pelamar terhadap ketentuan formasi sebelum berhak mengikuti SKD.',
    faqs: [
      {
        question: 'Apa perubahan penyederhanaan dokumen pada pendaftaran CPNS 2026?',
        answer:
          'BKN menyederhanakan unggahan dengan menggabungkan surat lamaran dan surat pernyataan ke dalam satu dokumen bermeterai, menggunakan transkrip nilai sebagai berkas akademik utama, serta menghapus unggahan pasfoto khusus terpisah.',
      },
      {
        question: 'Apa penyebab paling umum pelamar dinyatakan TMS di SSCASN?',
        answer:
          'Penyebab tersering meliputi salah penulisan nama atau nomor ijazah, kualifikasi prodi tidak linear dengan formasi, e-Meterai menimpa tanda tangan, serta dokumen buram atau terpotong.',
      },
      {
        question: 'Apakah e-Meterai boleh digunakan ulang untuk dua dokumen berbeda?',
        answer:
          'Tidak boleh. Satu nomor seri e-Meterai hanya sah untuk satu dokumen; penggunaan ulang otomatis terdeteksi tidak valid oleh verifikator instansi.',
      },
      {
        question: 'Apakah semua formasi CPNS 2026 mewajibkan sertifikat TOEFL ITP?',
        answer:
          'Tidak semua formasi. Hanya instansi tertentu seperti Kemenkeu, Kemenkum, BPKP, atau Kemenlu yang menetapkan syarat skor TOEFL ITP minimal 450 hingga 500 sesuai pengumuman resmi.',
      },
      {
        question: 'Apakah masa sanggah administrasi bisa dipakai untuk mengunggah ulang berkas salah?',
        answer:
          'Tidak bisa. Masa sanggah hanya ditujukan untuk mengoreksi kekeliruan verifikator apabila dokumen yang sudah diunggah sejak awal sebenarnya telah memenuhi persyaratan.',
      },
    ],
    contextualLinks: [
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/playbook-lulus-cpns-2026-1x-tes',
        anchorText: 'panduan lengkap lulus CPNS 2026 satu kali tes',
        contextBefore: 'Lolos administrasi hanyalah tahap awal; lanjutkan persiapan ujian dengan ',
        contextAfter: ' untuk menguasai strategi skor SKD dan SKB.',
      },
      {
        type: 'cluster-to-cluster',
        targetPath: '/blog/resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026',
        anchorText: 'linimasa pendaftaran dan masa sanggah CPNS 2026',
        contextBefore: 'Cek batas akhir unggah dokumen dan jadwal verifikasi berkas pada ',
        contextAfter: ' agar tidak terlambat submit.',
      },
      {
        type: 'contextual-boost',
        targetPath: '/formasi',
        anchorText: 'daftar syarat TOEFL dan kualifikasi formasi CPNS',
        contextBefore: 'Verifikasi apakah instansi tujuanmu mensyaratkan skor bahasa Inggris lewat ',
        contextAfter: ' sebelum mendaftar.',
      },
    ],
    officialSources: [
      {
        label: 'FAQ Resmi Pendaftaran SSCASN',
        url: 'https://sscasn.bkn.go.id/faq',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
      {
        label: 'Helpdesk SSCASN BKN',
        url: 'https://helpdesk-sscasn.bkn.go.id/',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
    ],
    relatedSlugs: [
      'resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026',
      'playbook-lulus-cpns-2026-1x-tes',
      'strategi-toefl-itp-target-500-cpns-bumn',
    ],
  },

  'bedah-kisi-kisi-skd-2026-twk-tiu-tkp': {
    slug: 'bedah-kisi-kisi-skd-2026-twk-tiu-tkp',
    cluster: 'CPNS 2026',
    clusterRole: 'cluster',
    primaryKeyword: 'kisi kisi skd cpns 2026',
    metaDescription:
      'Bedah lengkap kisi-kisi SKD CPNS 2026 (TWK, TIU, TKP) termasuk pola HOTS penalaran induktif dan matriks 3x3 beserta target skor per subtes.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
    tldr:
      'Kisi-kisi SKD CPNS 2026 menguji 110 soal dalam 100 menit yang terbagi atas 30 soal TWK berbasis penalaran studi kasus, 35 soal TIU dengan penajaman penalaran induktif serta matriks 3x3, dan 45 soal TKP berfokus pada pelayanan publik serta profesionalisme ASN.',
    definition:
      'Seleksi Kompetensi Dasar (SKD) CPNS adalah ujian berbasis komputer (CAT BKN) yang mengukur kesesuaian kompetensi dasar pelamar melalui tiga subtes: TWK, TIU, dan TKP.',
    faqs: [
      {
        question: 'Apa fokus utama perubahan soal TWK pada SKD CPNS 2026?',
        answer:
          'Soal TWK tidak lagi mengandalkan hafalan pasal semata, melainkan menekankan studi kasus penerapan nilai integritas, bela negara, pilar negara, dan penalaran paragraf bahasa Indonesia.',
      },
      {
        question: 'Materi baru apa yang perlu diwaspadai pada subtes TIU 2026?',
        answer:
          'Pelamar perlu memperdalam penalaran logis silogisme majemuk, penalaran analitis penjadwalan, deret pola bertingkat, serta figural serial dan matriks 3x3.',
      },
      {
        question: 'Bagaimana sistem penilaian untuk subtes TKP CPNS 2026?',
        answer:
          'Setiap soal TKP memiliki lima pilihan jawaban bernilai 1 hingga 5 poin tanpa nilai negatif, sedangkan jawaban kosong bernilai 0. Skor maksimal TKP adalah 225.',
      },
      {
        question: 'Apakah ada pengurangan nilai jika jawaban TWK atau TIU salah?',
        answer:
          'Tidak ada sistem minus. Jawaban benar pada TWK dan TIU bernilai 5 poin, sementara jawaban salah atau tidak dijawab bernilai 0 poin.',
      },
      {
        question: 'Subtes mana yang paling efektif untuk mendongkrak total skor SKD di atas 430?',
        answer:
          'TIU dan TKP adalah penyumbang poin paling stabil. Targetkan TIU minimal 135-150 dan TKP minimal 190-200 untuk menutup variasi tingkat kesulitan soal TWK.',
      },
    ],
    contextualLinks: [
      {
        type: 'contextual-boost',
        targetPath: '/',
        anchorText: 'simulasi CAT SKD CPNS 2026 110 soal',
        contextBefore: 'Langsung ukur kemampuanmu terhadap kisi-kisi terbaru dengan mengerjakan ',
        contextAfter: ' berdurasi 100 menit lengkap dengan pembahasan.',
      },
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/playbook-lulus-cpns-2026-1x-tes',
        anchorText: 'strategi manajemen waktu dan target skor CPNS 2026',
        contextBefore: 'Gabungkan penguasaan materi dengan ',
        contextAfter: ' agar skor totalmu tembus peringkat atas 3x kuota.',
      },
      {
        type: 'cluster-to-cluster',
        targetPath: '/blog/info-terbaru-cpns-2026-formasi-jadwal-bkn',
        anchorText: 'peta 154.052 formasi instansi pusat CPNS 2026',
        contextBefore: 'Sesuaikan target skor tiap subtes dengan tingkat keketatan pada ',
        contextAfter: ' sesuai instansi incaranmu.',
      },
    ],
    officialSources: [
      {
        label: 'Kementerian PAN-RB - Kebijakan Nilai Ambang Batas SKD',
        url: 'https://www.menpan.go.id/',
        authority: 'Kementerian PAN-RB',
      },
      {
        label: 'Portal CAT BKN & SSCASN',
        url: 'https://sscasn.bkn.go.id/',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
    ],
    relatedSlugs: [
      'playbook-lulus-cpns-2026-1x-tes',
      'info-terbaru-cpns-2026-formasi-jadwal-bkn',
      'perbandingan-jalur-cpns-bumn-lpdp-2026',
    ],
  },

  'info-terbaru-cpns-2026-formasi-jadwal-bkn': {
    slug: 'info-terbaru-cpns-2026-formasi-jadwal-bkn',
    cluster: 'CPNS 2026',
    clusterRole: 'cluster',
    primaryKeyword: 'info terbaru formasi cpns 2026',
    metaDescription:
      'Ringkasan terbaru CPNS 2026: peta 154.052 formasi nasional, sebaran instansi pusat prioritas, syarat TOEFL, dan ringkasan 15 tahap resmi BKN.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
    tldr:
      'Seleksi CASN 2026 membuka 154.052 formasi nasional yang tersebar pada sektor prioritas dan instansi pusat seperti Kemenkum, KKP, BGN, BPKP, dan Kemenkeu. Memilih unit dengan rasio prodi pesaing sempit dan kuota lebar meningkatkan peluang lolos SKB secara signifikan.',
    definition:
      'Peta formasi CPNS 2026 adalah sebaran kebutuhan jabatan ASN pada instansi pusat dan daerah lengkap dengan alokasi kuota, kualifikasi pendidikan, dan format seleksi SKB.',
    faqs: [
      {
        question: 'Berapa total kuota formasi nasional pada seleksi CASN 2026?',
        answer:
          'Total alokasi nasional yang dirilis untuk seleksi CASN 2026 mencapai 154.052 formasi yang difokuskan pada pemenuhan SDM sektor prioritas nasional dan instansi pusat.',
      },
      {
        question: 'Instansi pusat mana saja yang banyak diminati pada CPNS 2026?',
        answer:
          'Instansi prioritas dengan alokasi besar antara lain Kementerian Hukum, Kementerian Kelautan dan Perikanan, Badan Gizi Nasional, BPKP, Kementerian Keuangan, dan Kementerian Kesehatan.',
      },
      {
        question: 'Mengapa jumlah kuota formasi memengaruhi peluang lolos ke tahap SKB?',
        answer:
          'Batas peserta SKB dihitung 3 kali jumlah kuota. Formasi dengan 20 kuota meloloskan 60 peserta SKB, sedangkan formasi 1 kuota hanya meloloskan 3 orang teratas.',
      },
      {
        question: 'Apakah pelamar CPNS 2026 boleh mendaftar di lebih dari satu instansi?',
        answer:
          'Tidak diperbolehkan. Setiap pelamar hanya diizinkan memilih satu instansi dan satu formasi jabatan pada periode pendaftaran SSCASN yang sama.',
      },
      {
        question: 'Di mana mengecek syarat khusus seperti akreditasi atau TOEFL per instansi?',
        answer:
          'Cek rincian formasi resmi di portal daftar formasi SSCASN BKN atau gunakan halaman Katalog Formasi LokaUji untuk membandingkan rasio keketatan dan syarat TOEFL.',
      },
    ],
    contextualLinks: [
      {
        type: 'contextual-boost',
        targetPath: '/formasi',
        anchorText: 'alat perbandingan rasio keketatan formasi CPNS 2026',
        contextBefore: 'Bandingkan kuota, perkiraan pelamar, dan target skor SKD secara interaktif di ',
        contextAfter: ' sebelum menentukan pilihan jabatan.',
      },
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/playbook-lulus-cpns-2026-1x-tes',
        anchorText: 'strategi pemenangan 1x tes CPNS 2026',
        contextBefore: 'Setelah memilih instansi yang tepat, terapkan ',
        contextAfter: ' untuk mengoptimalkan skor SKD dan SKB.',
      },
      {
        type: 'cluster-to-cluster',
        targetPath: '/blog/resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026',
        anchorText: 'rincian 15 tanggal tahapan resmi BKN',
        contextBefore: 'Pastikan seluruh persiapanmu mengikuti ',
        contextAfter: ' mulai dari pendaftaran hingga pemberkasan DRH.',
      },
    ],
    officialSources: [
      {
        label: 'Daftar Formasi Resmi SSCASN BKN',
        url: 'https://sscasn.bkn.go.id/daftar-formasi',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
      {
        label: 'Portal Informasi BKN',
        url: 'https://www.bkn.go.id/',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
    ],
    relatedSlugs: [
      'playbook-lulus-cpns-2026-1x-tes',
      'resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026',
      'checklist-administrasi-sscasn-2026-anti-tms',
    ],
  },

  'panduan-rekrutmen-bersama-bumn-rbb': {
    slug: 'panduan-rekrutmen-bersama-bumn-rbb',
    cluster: 'Karier & BUMN',
    clusterRole: 'cluster',
    primaryKeyword: 'panduan rekrutmen bersama bumn rbb',
    metaDescription:
      'Panduan lengkap Rekrutmen Bersama BUMN (RBB) FHCI: tahapan Tes Online 1 (TKD, AKHLAK, Wawasan Kebangsaan), Tes Online 2 Bahasa Inggris, dan tips lolos.',
    isoPublished: '2026-11-30',
    isoModified: '2026-12-03',
    tldr:
      'Rekrutmen Bersama BUMN (RBB) oleh FHCI terdiri atas seleksi administrasi, Tes Online Tahap 1 (TKD, Core Values AKHLAK, dan Wawasan Kebangsaan), Tes Online Tahap 2 (Bahasa Inggris dan Learning Agility), serta Tes Kemampuan Bidang di masing-masing perusahaan BUMN.',
    definition:
      'Rekrutmen Bersama BUMN (RBB) adalah program seleksi terpadu yang diselenggarakan Forum Human Capital Indonesia (FHCI) untuk menjaring talenta bagi seluruh klaster perusahaan BUMN.',
    faqs: [
      {
        question: 'Apa saja materi yang diujikan pada Tes Online Tahap 1 RBB BUMN?',
        answer:
          'Tes Online Tahap 1 mengujikan Tes Kemampuan Dasar (TKD), Core Values AKHLAK, dan Wawasan Kebangsaan dengan sistem ambang batas kelulusan per komponen.',
      },
      {
        question: 'Apa kepanjangan nilai inti AKHLAK pada tes BUMN?',
        answer:
          'AKHLAK merupakan singkatan dari Amanah, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif yang menjadi standar perilaku seluruh insan BUMN.',
      },
      {
        question: 'Apakah format Bahasa Inggris RBB BUMN mirip dengan TOEFL ITP?',
        answer:
          'Ya, materi Bahasa Inggris pada Tes Online Tahap 2 banyak menguji tata bahasa (Structure and Written Expression) dan pemahaman bacaan (Reading) yang setara dengan format TOEFL ITP.',
      },
      {
        question: 'Apakah latihan TIU CPNS membantu persiapan TKD BUMN?',
        answer:
          'Sangat membantu. Soal TKD BUMN memiliki irisan kuat dengan TIU CPNS pada penalaran numerik, deret angka, diagram logika, serta pemahaman verbal.',
      },
      {
        question: 'Bagaimana alur seleksi setelah lulus Tes Online Tahap 2 RBB?',
        answer:
          'Peserta yang lulus Tes Online Tahap 2 akan mengikuti Tes Kemampuan Bidang (TKB) yang dilaksanakan langsung oleh masing-masing BUMN, meliputi wawancara, psikotes, dan pemeriksaan kesehatan.',
      },
    ],
    contextualLinks: [
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/perbandingan-jalur-cpns-bumn-lpdp-2026',
        anchorText: 'peta belajar paralel CPNS, BUMN, dan LPDP',
        contextBefore: 'Jika kamu mendaftar BUMN sekaligus CPNS, ikuti ',
        contextAfter: ' agar satu jadwal latihan menguasai kedua tes.',
      },
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/strategi-toefl-itp-target-500-cpns-bumn',
        anchorText: 'panduan tembus skor Bahasa Inggris setara TOEFL 500+',
        contextBefore: 'Tingkatkan skor Tes Online Tahap 2 dengan mempelajari ',
        contextAfter: ' khususnya pada bagian Structure dan Reading.',
      },
      {
        type: 'contextual-boost',
        targetPath: '/',
        anchorText: 'latihan simulasi logika TIU dan TOEFL ITP di LokaUji',
        contextBefore: 'Asah kecepatan hitung dan grammar secara berkala lewat ',
        contextAfter: ' dengan timer otomatis.',
      },
    ],
    officialSources: [
      {
        label: 'Portal Rekrutmen Bersama FHCI BUMN',
        url: 'https://rekrutmenbersama.fhcibumn.id/',
        authority: 'Forum Human Capital Indonesia (FHCI BUMN)',
      },
      {
        label: 'Kementerian BUMN Republik Indonesia',
        url: 'https://bumn.go.id/',
        authority: 'Kementerian BUMN',
      },
    ],
    relatedSlugs: [
      'perbandingan-jalur-cpns-bumn-lpdp-2026',
      'strategi-toefl-itp-target-500-cpns-bumn',
      'bedah-kisi-kisi-skd-2026-twk-tiu-tkp',
    ],
  },

  'strategi-toefl-itp-target-500-cpns-bumn': {
    slug: 'strategi-toefl-itp-target-500-cpns-bumn',
    cluster: 'TOEFL & Bahasa',
    clusterRole: 'pillar',
    primaryKeyword: 'strategi toefl itp 500 cpns bumn',
    metaDescription:
      'Strategi tembus skor TOEFL ITP 500+ untuk syarat CPNS, BUMN, dan beasiswa: konversi skor ETS 310-677, teknik Listening, 10 pola Structure, dan skimming Reading.',
    isoPublished: '2026-11-30',
    isoModified: '2026-12-03',
    tldr:
      'Mencapai skor TOEFL ITP 500+ membutuhkan rata-rata skor konversi minimal 50 pada masing-masing bagian Listening, Structure, dan Reading. Bagian Structure and Written Expression adalah penambah skor tercepat karena hanya memiliki 40 soal dengan pola tata bahasa yang sangat terukur.',
    definition:
      'TOEFL ITP (Institutional Testing Program) adalah tes kemampuan bahasa Inggris akademik terstandar ETS berskala 310 hingga 677 yang banyak dipakai untuk syarat seleksi CPNS, BUMN, dan beasiswa dalam negeri.',
    faqs: [
      {
        question: 'Berapa jumlah jawaban benar minimal agar mencapai skor TOEFL ITP 500?',
        answer:
          'Sebagai patokan aman, targetkan benar minimal 32 dari 50 soal Listening, 27 dari 40 soal Structure, dan 32 dari 50 soal Reading untuk menembus skor konversi 500+.',
      },
      {
        question: 'Berapa lama durasi resmi ujian TOEFL ITP Level 1?',
        answer:
          'Total durasi ujian sekitar 115 menit: 35 menit untuk Listening Comprehension (50 soal), 25 menit untuk Structure and Written Expression (40 soal), dan 55 menit untuk Reading Comprehension (50 soal).',
      },
      {
        question: 'Bagian mana yang paling cepat menaikkan skor TOEFL ITP dalam 2 minggu?',
        answer:
          'Structure and Written Expression paling cepat ditingkatkan karena pola ujinya berulang, seperti subject-verb agreement, parallel structure, reduced clauses, dan word form.',
      },
      {
        question: 'Apakah audio Listening TOEFL ITP bisa diputar ulang saat ujian?',
        answer:
          'Tidak bisa. Setiap rekaman percakapan dan kuliah hanya diputar satu kali, sehingga fokus pada pembicara kedua di Part A dan mencatat ide pokok di Part B-C sangat penting.',
      },
      {
        question: 'Berapa syarat skor TOEFL ITP rata-rata untuk formasi CPNS dan LPDP?',
        answer:
          'Instansi CPNS seperti Kemenkeu, Kemenkum, dan BPKP umumnya mensyaratkan skor 450 hingga 500, sedangkan beasiswa LPDP jalur dalam negeri umumnya mensyaratkan minimal 500.',
      },
    ],
    contextualLinks: [
      {
        type: 'contextual-boost',
        targetPath: '/',
        anchorText: 'simulasi TOEFL ITP Prediction dengan audio Listening dan konversi ETS',
        contextBefore: 'Ukur skor awalmu terlebih dahulu menggunakan ',
        contextAfter: ' untuk mengetahui bagian mana yang paling perlu dikejar.',
      },
      {
        type: 'pillar-to-cluster',
        targetPath: '/blog/panduan-ielts-academic-general-band-7',
        anchorText: 'perbandingan dan strategi IELTS Academic Band 6.5-7.5',
        contextBefore: 'Jika target studimu adalah universitas luar negeri, pelajari juga ',
        contextAfter: ' sebagai pelengkap dari TOEFL ITP.',
      },
      {
        type: 'contextual-boost',
        targetPath: '/formasi',
        anchorText: 'cek instansi CPNS 2026 yang mensyaratkan skor TOEFL',
        contextBefore: 'Pastikan target skormu sesuai ketentuan jabatan melalui ',
        contextAfter: ' dengan filter syarat TOEFL.',
      },
      {
        type: 'pillar-to-cluster',
        targetPath: '/blog/perbandingan-jalur-cpns-bumn-lpdp-2026',
        anchorText: 'strategi persiapan paralel CPNS, BUMN, dan LPDP',
        contextBefore: 'Sertifikat bahasa Inggris yang kuat membuka banyak pintu; lihat ',
        contextAfter: ' untuk memaksimalkan satu rutinitas belajar.',
      },
    ],
    officialSources: [
      {
        label: 'ETS Official TOEFL ITP Assessment Series',
        url: 'https://www.ets.org/toefl/itp.html',
        authority: 'Educational Testing Service (ETS)',
      },
      {
        label: 'Portal Beasiswa LPDP Kementerian Keuangan',
        url: 'https://lpdp.kemenkeu.go.id/',
        authority: 'LPDP Kemenkeu RI',
      },
    ],
    relatedSlugs: [
      'panduan-ielts-academic-general-band-7',
      'perbandingan-jalur-cpns-bumn-lpdp-2026',
      'panduan-rekrutmen-bersama-bumn-rbb',
    ],
  },

  'panduan-ielts-academic-general-band-7': {
    slug: 'panduan-ielts-academic-general-band-7',
    cluster: 'TOEFL & Bahasa',
    clusterRole: 'cluster',
    primaryKeyword: 'panduan ielts academic general band 7',
    metaDescription:
      'Perbedaan IELTS Academic vs General Training, rubrik penilaian 4 skill (Listening, Reading, Writing, Speaking), dan peta strategi menuju Band 6.5 sampai 7.5.',
    isoPublished: '2026-11-29',
    isoModified: '2026-12-03',
    tldr:
      'IELTS menilai empat keterampilan aktif dan pasif (Listening, Reading, Writing, Speaking) dengan skala Band 0 sampai 9. Pilih IELTS Academic untuk beasiswa LPDP dan studi S2/S3 luar negeri, atau General Training untuk jalur migrasi kerja.',
    definition:
      'IELTS (International English Language Testing System) adalah tes profisiensi bahasa Inggris internasional yang mengukur kemampuan komunikasi akademik maupun profesional secara menyeluruh.',
    faqs: [
      {
        question: 'Apa perbedaan utama antara IELTS Academic dan General Training?',
        answer:
          'Listening dan Speaking keduanya identik, tetapi Reading dan Writing pada Academic membahas teks ilmiah serta grafik, sedangkan General Training memakai teks keseharian dan surat praktis.',
      },
      {
        question: 'Berapa skor Band IELTS minimal untuk beasiswa LPDP luar negeri?',
        answer:
          'Beasiswa LPDP tujuan luar negeri umumnya mensyaratkan IELTS minimal Band 6.5 untuk jenjang Magister dan Band 7.0 untuk jenjang Doktor, tergantung ketentuan program dan kampus.',
      },
      {
        question: 'Bagaimana cara menghitung skor Overall Band IELTS?',
        answer:
          'Overall Band dihitung dari rata-rata empat skor Listening, Reading, Writing, dan Speaking, lalu dibulatkan ke setengah band terdekat (misalnya 6.25 menjadi 6.5 dan 6.75 menjadi 7.0).',
      },
      {
        question: 'Mengapa skor IELTS Writing sering menjadi yang paling rendah?',
        answer:
          'Banyak peserta kehilangan nilai pada Task Achievement dan Coherence karena tidak menjawab seluruh bagian prompt, kurang memberi data pembanding di Task 1, atau struktur paragraf tidak terfokus.',
      },
      {
        question: 'Berapa lama masa berlaku sertifikat resmi IELTS?',
        answer:
          'Sertifikat IELTS Test Report Form (TRF) berlaku selama dua tahun sejak tanggal pelaksanaan tes sesuai standar resmi penyelenggara.',
      },
    ],
    contextualLinks: [
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/strategi-toefl-itp-target-500-cpns-bumn',
        anchorText: 'panduan strategi skor TOEFL ITP 500+',
        contextBefore: 'Jika instansi CPNS atau program dalam negeri cukup menerima TOEFL ITP, bandingkan strateginya di ',
        contextAfter: ' untuk menghemat waktu persiapan.',
      },
      {
        type: 'cluster-to-pillar',
        targetPath: '/blog/perbandingan-jalur-cpns-bumn-lpdp-2026',
        anchorText: 'perbandingan jalur seleksi CPNS, BUMN, dan beasiswa LPDP',
        contextBefore: 'Rencanakan jadwal tes bahasa bersama target karier lain melalui ',
        contextAfter: ' agar persiapanmu saling mendukung.',
      },
      {
        type: 'contextual-boost',
        targetPath: '/',
        anchorText: 'simulasi Listening dan Reading bahasa Inggris akademik',
        contextBefore: 'Bangun kebiasaan membaca cepat dan menangkap ide utama audio lewat ',
        contextAfter: ' di beranda LokaUji.',
      },
    ],
    officialSources: [
      {
        label: 'IELTS Official Test Format & Band Descriptors',
        url: 'https://ielts.org/',
        authority: 'IELTS Partners (British Council, IDP, Cambridge)',
      },
      {
        label: 'Syarat Bahasa Beasiswa LPDP',
        url: 'https://lpdp.kemenkeu.go.id/',
        authority: 'LPDP Kemenkeu RI',
      },
    ],
    relatedSlugs: [
      'strategi-toefl-itp-target-500-cpns-bumn',
      'perbandingan-jalur-cpns-bumn-lpdp-2026',
      'panduan-rekrutmen-bersama-bumn-rbb',
    ],
  },

  'perbandingan-jalur-cpns-bumn-lpdp-2026': {
    slug: 'perbandingan-jalur-cpns-bumn-lpdp-2026',
    cluster: 'Karier & BUMN',
    clusterRole: 'pillar',
    primaryKeyword: 'perbandingan cpns bumn lpdp 2026',
    metaDescription:
      'Perbandingan jalur CPNS 2026, Rekrutmen Bersama BUMN, dan Beasiswa LPDP: irisan 70% materi tes (TIU/TKD/TBS & TOEFL) dan jadwal belajar paralel 90 menit.',
    isoPublished: '2026-11-29',
    isoModified: '2026-12-03',
    tldr:
      'Sekitar 70 persen materi inti CPNS 2026, RBB BUMN, dan Tes Bakat Skolastik LPDP saling beririsan pada penalaran verbal, numerik, logika analitis, serta bahasa Inggris akademik. Satu rutinitas belajar terstruktur selama 90 menit per hari cukup untuk membuka ketiga jalur secara paralel.',
    definition:
      'Persiapan karier paralel adalah metode belajar yang memanfaatkan kesamaan kompetensi kognitif dan bahasa Inggris di antara seleksi CPNS, BUMN, dan beasiswa LPDP.',
    faqs: [
      {
        question: 'Materi apa saja yang sama antara SKD CPNS, TKD BUMN, dan TBS LPDP?',
        answer:
          'Ketiganya menguji penalaran verbal (analogi, silogisme), penalaran kuantitatif (deret, aritmetika, aljabar dasar), dan pemecahan masalah logis di bawah batas waktu ketat.',
      },
      {
        question: 'Apakah aman menyiapkan CPNS dan RBB BUMN dalam waktu bersamaan?',
        answer:
          'Sangat aman dan efisien selama jadwal pendaftaran tidak saling membatasi. Fokuskan latihan harian pada TIU/TKD dan bahasa Inggris, lalu tambahkan modul spesifik TWK/TKP atau AKHLAK menjelang tes.',
      },
      {
        question: 'Sertifikat bahasa Inggris apa yang paling fleksibel untuk ketiganya?',
        answer:
          'TOEFL ITP skor 500+ diterima luas oleh instansi CPNS dan LPDP dalam negeri, sedangkan IELTS Band 6.5+ lebih fleksibel jika kamu menargetkan kampus luar negeri sekaligus instansi pusat.',
      },
      {
        question: 'Bagaimana membagi waktu belajar 90 menit per hari untuk tiga jalur?',
        answer:
          'Alokasikan 40 menit untuk latihan penalaran TIU/TKD/TBS, 30 menit untuk Structure/Reading/Listening TOEFL, dan 20 menit untuk evaluasi kesalahan serta catatan rumus cepat.',
      },
      {
        question: 'Mana yang harus diprioritaskan jika jadwal tes berdekatan?',
        answer:
          'Prioritaskan tahapan terdekat pada linimasa resmi. Misalnya jika pendaftaran SSCASN sedang dibuka, selesaikan audit berkas administrasi CPNS lebih dulu sambil menjaga rutinitas soal logika harian.',
      },
    ],
    contextualLinks: [
      {
        type: 'pillar-to-cluster',
        targetPath: '/blog/playbook-lulus-cpns-2026-1x-tes',
        anchorText: 'strategi fokus kelulusan CPNS 2026',
        contextBefore: 'Untuk jalur aparatur sipil negara, dalami fase SKD hingga SKB melalui ',
        contextAfter: ' dengan target skor aman.',
      },
      {
        type: 'pillar-to-cluster',
        targetPath: '/blog/panduan-rekrutmen-bersama-bumn-rbb',
        anchorText: 'alur lengkap Rekrutmen Bersama BUMN dan AKHLAK',
        contextBefore: 'Sementara untuk jalur korporasi negara, pelajari format tes FHCI pada ',
        contextAfter: ' agar siap sejak Tes Online Tahap 1.',
      },
      {
        type: 'pillar-to-cluster',
        targetPath: '/blog/strategi-toefl-itp-target-500-cpns-bumn',
        anchorText: 'panduan target skor TOEFL ITP 500 untuk CPNS dan LPDP',
        contextBefore: 'Lengkapi persyaratan bahasa Inggris ketiganya lewat ',
        contextAfter: ' beserta simulasi skala ETS.',
      },
      {
        type: 'contextual-boost',
        targetPath: '/jadwal-cpns',
        anchorText: 'kalender 15 tahapan resmi CPNS 2026',
        contextBefore: 'Cocokkan agenda belajar paralelmu dengan ',
        contextAfter: ' agar tidak bentrok dengan tenggat pendaftaran.',
      },
    ],
    officialSources: [
      {
        label: 'Portal SSCASN BKN',
        url: 'https://sscasn.bkn.go.id/',
        authority: 'Badan Kepegawaian Negara (BKN)',
      },
      {
        label: 'Portal Rekrutmen Bersama FHCI BUMN',
        url: 'https://rekrutmenbersama.fhcibumn.id/',
        authority: 'FHCI BUMN',
      },
      {
        label: 'Portal Resmi Beasiswa LPDP',
        url: 'https://lpdp.kemenkeu.go.id/',
        authority: 'LPDP Kemenkeu RI',
      },
    ],
    relatedSlugs: [
      'playbook-lulus-cpns-2026-1x-tes',
      'panduan-rekrutmen-bersama-bumn-rbb',
      'strategi-toefl-itp-target-500-cpns-bumn',
    ],
  },
};

export function getBlogAeoEnrichment(slug: string): BlogAeoEnrichment | null {
  return BLOG_AEO_DATA[slug] ?? null;
}

export function getAuthorProfile(authorName: string): AuthorEditorialProfile {
  return (
    AUTHOR_PROFILES[authorName] ?? {
      name: authorName,
      role: 'Tim Redaksi LokaUji',
      credentials: 'Menyusun panduan persiapan ujian CAT CPNS dan TOEFL ITP berbasis regulasi resmi.',
      reviewStandard: 'Diverifikasi terhadap sumber resmi BKN, Kementerian PAN-RB, dan ETS.',
    }
  );
}
