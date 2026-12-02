export type BlogCategory =
  | 'PLAYBOOK'
  | 'CPNS'
  | 'BUMN'
  | 'TOEFL'
  | 'IELTS'
  | 'KARIER';

export interface BlogListItem {
  lead?: string;
  body: string;
}

export type SchedulePhaseKey = 'ADMINISTRASI' | 'SKD' | 'SKB' | 'NIP';

export interface InteractiveScheduleItem {
  id: string;
  phase: SchedulePhaseKey;
  title: string;
  dateLabel: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  note: string;
}

export type BlogContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'callout'; tone: 'blue' | 'lime' | 'warn'; title: string; text: string }
  | { type: 'list'; ordered?: boolean; items: BlogListItem[] }
  | { type: 'formula'; label: string; expression: string; note?: string }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'checklist'; groupId: string; title?: string; items: { id: string; text: string; hint?: string }[] }
  | {
      type: 'video';
      title: string;
      src: string;
      sourceLabel: string;
      fileMeta: string;
      caption?: string;
    }
  | {
      type: 'document';
      title: string;
      officialUrl: string;
      previewUrl?: string;
      fileMeta: string;
      summary: string;
      highlights?: string[];
    }
  | {
      type: 'interactive_schedule';
      title: string;
      legalBasis: string;
      items: InteractiveScheduleItem[];
    };

export interface BlogSection {
  id: string;
  kicker?: string;
  heading: string;
  blocks: BlogContentBlock[];
}

export type BlogCtaAction =
  | { type: 'skd'; label: string }
  | { type: 'toefl'; label: string }
  | { type: 'timeline'; label: string }
  | { type: 'materials_cpns'; label: string }
  | { type: 'materials_toefl'; label: string }
  | { type: 'mnemonics'; label: string };

export interface BlogArticle {
  slug: string;
  category: BlogCategory;
  featured?: boolean;
  badge: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  updatedAt: string;
  readMinutes: number;
  tags: string[];
  sections: BlogSection[];
  ctaTitle: string;
  ctaDesc: string;
  primaryCta: BlogCtaAction;
  secondaryCta?: BlogCtaAction;
}

export const BLOG_CATEGORY_META: Record<BlogCategory, { label: string; tagClass: string }> = {
  PLAYBOOK: { label: 'Playbook Mentor', tagClass: 'tag-lime' },
  CPNS: { label: 'Info CPNS', tagClass: 'tag-blue' },
  BUMN: { label: 'BUMN (RBB)', tagClass: 'tag-pass' },
  TOEFL: { label: 'TOEFL ITP', tagClass: 'tag-blue' },
  IELTS: { label: 'IELTS', tagClass: 'tag-flag' },
  KARIER: { label: 'Karier & Beasiswa', tagClass: 'tag' },
};

export const BLOG_ARTICLES: BlogArticle[] = [
  // 1. FEATURED — Adapted faithfully from 01-Playbook-Lulus-CPNS-2026-Sekali-Tes.md
  {
    slug: 'playbook-lulus-cpns-2026-1x-tes',
    category: 'PLAYBOOK',
    featured: true,
    badge: 'Playbook Mentor 1x Tes Lolos',
    title: 'Playbook Mentor: Strategi Lulus CPNS 2026 dalam 1x Tes',
    subtitle: '4 fase taktis dari pemilihan formasi 154.052 kuota, keputusan nilai SKD 2024 vs 2026, target skor aman 430+, hingga menang mutlak di SKB bobot 60%.',
    excerpt: 'CPNS bukan hanya soal siapa paling pintar, melainkan 50% strategi (formasi, manajemen waktu, regulasi) dan 50% eksekusi terukur berbasis Error Log.',
    author: 'Tim Mentor LokaUji',
    updatedAt: '2 Des 2026',
    readMinutes: 7,
    tags: ['CPNS 2026', 'KepmenPANRB 674/2026', 'Strategi SKD', 'Strategi SKB'],
    sections: [
      {
        id: 'prinsip-utama',
        kicker: 'Fondasi',
        heading: 'Prinsip Utama Lulus dalam 1x Tes',
        blocks: [
          {
            type: 'callout',
            tone: 'lime',
            title: 'Rumus Emas Mentor',
            text: 'CPNS bukan cuma soal "siapa paling pintar", tetapi 50% Strategi (Formasi + Manajemen Waktu + Regulasi) dan 50% Eksekusi Terukur (Latihan CAT Berbasis Error Log).',
          },
        ],
      },
      {
        id: 'fase-1-formasi',
        kicker: 'Fase 01',
        heading: 'Strategi Memilih Formasi (Menang Sebelum Berperang)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Pada seleksi CPNS 2026, seluruh 154.052 formasi dibuka di 24 Instansi Pusat (15 Kementerian dan 9 Lembaga). Kesalahan terbesar pelamar pemula adalah memilih instansi hanya karena nama besar tanpa menghitung rasio keketatan.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                lead: 'Cek Kualifikasi Pendidikan Persis:',
                body: 'Pastikan nama program studi di ijazah dan transkrip cocok 100% dengan syarat instansi di portal SSCASN. Jangan berasumsi "mirip berarti boleh".',
              },
              {
                lead: 'Bandingkan Rasio Formasi vs Peminat:',
                body: 'Formasi berkuota besar seperti Kemenhut (70.000), Kemdiktisaintek / Dosen (26.614), Kemenkum / Kemenimipas / MA / Kejagung (19.016), Kemenkes (13.362), dan BPS (7.285) memberi peluang masuk top 3x formasi jauh lebih realistis dibanding 1 kuota di instansi super-favorit.',
              },
              {
                lead: 'Trik Cek Keketatan H-7 s.d. H-5:',
                body: 'Jangan buru-buru klik "Akhiri Pendaftaran" di minggu pertama. Buat akun lebih dulu, lengkapi berkas, pantau update jumlah pelamar pada 14–16 Desember 2026, lalu finalisasi paling lambat H-3 (18 Desember 2026) agar terhindar dari server down.',
              },
              {
                lead: 'Manfaatkan Jalur Khusus Jika Memenuhi Syarat:',
                body: 'Jalur Cumlaude memakai passing grade kumulatif 311 dan TIU ≥ 85 tanpa syarat minimum TWK/TKP terpisah (tetap diranking). Cek pula jalur Putra/Putri Papua, Disabilitas, dan Diaspora di Lampiran II KepmenPANRB 674/2026.',
              },
              {
                lead: 'Audit Jenis SKB Instansi Sejak Awal:',
                body: 'Instansi pusat dapat memakai SKB CAT ditambah hingga 3 tes tambahan (bobot tambahan maks 50%, wawancara maks 10%). Jika kuat di akademik/hafalan, pilih instansi SKB 100% CAT BKN. Jika kuat di fisik, bahasa Inggris, praktik kerja, atau wawancara, instansi seperti Kemlu, Kemenimipas, Kejagung, BPK, atau Kemenkeu menjadi keunggulanmu.',
              },
            ],
          },
        ],
      },
      {
        id: 'fase-2-skd-2024',
        kicker: 'Fase 02',
        heading: 'Keputusan Strategis: Nilai SKD 2024 vs Ikut SKD 2026',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sesuai KepmenPANRB No. 674 Tahun 2026, pelamar yang memiliki sertifikat SKD CPNS 2024 boleh memilih memakai nilai SKD 2024 selama NIK sama, jenjang pendidikan sama, dan memenuhi ambang batas 2026.',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Pakai Nilai SKD 2024:',
                body: 'Pilih opsi ini jika skor SKD 2024 kamu ≥ 435 (formasi ketat) atau ≥ 415 (formasi kuota besar) dan sulit menembus lebih tinggi dalam 9 minggu. Keuntungannya: kamu bisa langsung tancap gas belajar SKB (bobot 60%) sejak Desember.',
              },
              {
                lead: 'Ikut Tes SKD 2026:',
                body: 'Pilih tes ulang jika skor SKD 2024 masih di bawah 400 atau baru pertama kali ikut seleksi. Dengan persiapan terstruktur 9–10 minggu menuju 2–21 Februari 2027, skor 420–460 sangat realistis dicapai.',
              },
            ],
          },
        ],
      },
      {
        id: 'fase-3-ranking-skd',
        kicker: 'Fase 03',
        heading: 'Strategi Tembus Ranking SKD (Target ≥ 430, Bukan Cuma 311)',
        blocks: [
          {
            type: 'callout',
            tone: 'warn',
            title: 'Lulus Passing Grade ≠ Lanjut SKB',
            text: 'Hanya 3x jumlah formasi terbaik yang lolos ke tahap SKB (status P/L). Jangan menargetkan batas minimum 311 — bidik zona aman mentor di 430–470.',
          },
          {
            type: 'table',
            caption: 'Matriks Target Skor Aman Mentor SKD CPNS 2026',
            headers: ['Subtes', 'Soal', 'PG Umum', 'Maksimal', 'Target Aman Mentor'],
            rows: [
              ['TWK', '30 soal', '65 (13 benar)', '150', '≥ 105–120 (21–24 benar)'],
              ['TIU', '35 soal', '80 (16 benar)', '175', '≥ 135–155 (27–31 benar)'],
              ['TKP', '45 soal', '166', '225', '≥ 190–205 (rata-rata 4,2–4,5)'],
              ['TOTAL', '110 soal', '311', '550', '≥ 430–470'],
            ],
          },
          {
            type: 'formula',
            label: 'Aturan Emas Manajemen Waktu 100 Menit CAT BKN',
            expression: 'Rata-rata waktu = (100 menit x 60 detik) / 110 soal = 54 detik/soal',
            note: 'Opsi A (Direkomendasikan Mentor): TKP (35 mnt) -> TIU (35 mnt) -> TWK (22 mnt) -> Review (8 mnt). TKP dikerjakan saat pikiran masih segar agar skor mudah menembus 195+. Opsi B (untuk yang kuat hitung): TIU (35 mnt) -> TKP (35 mnt) -> TWK (22 mnt) -> Review (8 mnt).',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                lead: 'Hukum 45 Detik:',
                body: 'Jika soal TWK atau TIU belum ketemu polanya dalam 45 detik, isi jawaban terbaik sementara lalu tandai ragu dan lanjut. Jangan pernah terpaku lebih dari 1,5 menit pada 1 soal.',
              },
              {
                lead: 'Nol Soal Kosong:',
                body: 'Tidak ada sistem pengurangan nilai (minus) di SKD. 100% dari 110 soal wajib terisi sebelum timer habis.',
              },
              {
                lead: 'Prioritaskan Poin Pasti:',
                body: 'Pada subtes TIU, selesaikan lebih dulu soal Figural, Deret, dan Analogi (cepat dengan akurasi tinggi) sebelum masuk ke soal cerita panjang atau penalaran analitis.',
              },
            ],
          },
        ],
      },
      {
        id: 'fase-4-skb',
        kicker: 'Fase 04',
        heading: 'Strategi Menang Mutlak di SKB (Bobot 60% Penentu NIP)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Banyak peserta Ranking 1 SKD akhirnya tersingkir di pengumuman integrasi akhir karena meremehkan SKB. Pahami bobot resmi penentu kelulusan berikut:',
          },
          {
            type: 'formula',
            label: 'Rumus Nilai Akhir Integrasi SKD & SKB',
            expression: 'Nilai Akhir = (40% x Skor SKD) + (60% x Skor SKB)',
            note: 'Selisih 30 poin di SKD hanya setara ±2,18% nilai akhir, sedangkan keunggulan 10 poin di SKB langsung memberi selisih 6% di nilai akhir.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                lead: 'Mulai H+2 Setelah SKD (Jangan Tunggu Pengumuman 1–7 Mar 2027):',
                body: 'Skor CAT SKD langsung tampil di layar dan siaran YouTube BKN. Begitu skormu masuk proyeksi aman, langsung transisi ke latihan SKB dua hari kemudian.',
              },
              {
                lead: 'Bedah Kisi-Kisi Materi Pokok SKB KemenPANRB:',
                body: 'Unduh dokumen resmi Materi Pokok Soal SKB CAT BKN sesuai jabatanmu. Kuasai regulasi inti (UU/PP/Permen), tupoksi instansi, dan standar teknis jabatan.',
              },
              {
                lead: 'Latih SKB Tambahan Sejak Dini:',
                body: 'Untuk wawancara (maks 10%), siapkan jawaban terstruktur metode STAR (Situation, Task, Action, Result) selaras nilai BerAKHLAK. Untuk psikotes, praktik kerja, atau kesamaptaan, mulai rutin minimal 3 minggu sebelum 30 Maret 2027.',
              },
            ],
          },
        ],
      },
      {
        id: 'mindset-mentor',
        kicker: 'Eksekusi Harian',
        heading: 'Mindset Lulus 1x Tes (Pesan Mentor)',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              {
                lead: 'Konsisten 2–3 Jam/Hari:',
                body: 'Belajar harian yang stabil jauh lebih efektif membentuk refleks CAT dibanding sistem kebut semalam 10 jam seminggu sekali.',
              },
              {
                lead: 'Rasio Belajar 20 / 80:',
                body: 'Gunakan 20% waktu untuk membaca ringkasan materi, dan 80% waktu untuk latihan soal ber-timer plus bedah pembahasan soal salah (Error Log).',
              },
              {
                lead: 'Ritual H-3 Sebelum Ujian:',
                body: 'Kurangi materi baru, fokus simulasi ringan, cek lokasi tilok, cetak Kartu Ujian, dan siapkan KTP asli beserta pakaian putih-hitam sesuai tata tertib BKN.',
              },
            ],
          },
        ],
      },
    ],
    ctaTitle: 'Uji Strategi 100 Menit Playbook Ini Sekarang',
    ctaDesc: 'Terapkan aturan 54 detik dan urutan TKP → TIU → TWK langsung pada simulasi CAT 110 soal LokaUji.',
    primaryCta: { type: 'skd', label: 'Mulai Simulasi SKD 110 Soal' },
    secondaryCta: { type: 'timeline', label: 'Buka Jadwal 15 Tahap BKN' },
  },

  // 2. INTERACTIVE — Resmi Dibuka! Jadwal Lengkap CPNS 2026 + Video Tutorial BKN + Buku Panduan PDF v1.1
  {
    slug: 'resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026',
    category: 'CPNS',
    badge: 'Resmi BKN · Video & PDF',
    title: 'Resmi Dibuka: Jadwal Lengkap Seleksi CPNS 2026, Video Tutorial & Buku Panduan SSCASN',
    subtitle: 'Panduan interaktif jadwal resmi Surat BKN No. 7758/B-KS.04.01/SD/K/2026 (Nov 2026 – Mei 2027), dilengkapi video tutorial pendaftaran akun SSCASN dan buku panduan PDF v1.1 resmi BKN.',
    excerpt: 'BKN resmi merilis jadwal seleksi CPNS 2026 mulai pendaftaran 27 November 2026 hingga penetapan NIP Mei 2027. Tonton video tutorial resmi dan akses Buku Panduan SSCASN v1.1 langsung di sini.',
    author: 'Redaksi LokaUji',
    updatedAt: '3 Des 2026',
    readMinutes: 6,
    tags: ['Resmi BKN 2026', 'Jadwal CPNS', 'Tutorial SSCASN', 'Buku Panduan v1.1'],
    sections: [
      {
        id: 'ringkasan-resmi-bkn',
        kicker: 'Pengumuman Resmi',
        heading: 'Pendaftaran Dimulai 27 November 2026 hingga Penetapan NIP Mei 2027',
        blocks: [
          {
            type: 'callout',
            tone: 'blue',
            title: 'Dasar Hukum: Surat BKN No. 7758/B-KS.04.01/SD/K/2026 (24 November 2026)',
            text: 'Pengumuman seleksi berlangsung 25 November – 9 Desember 2026, dan pendaftaran akun serta pemilihan formasi dibuka resmi pada 27 November – 21 Desember 2026 di portal sscasn.bkn.go.id.',
          },
          {
            type: 'paragraph',
            text: 'Rangkaian pengadaan CPNS Tahun Anggaran 2026 berjalan berurutan mulai dari verifikasi administrasi hingga 4 Januari 2027, pelaksanaan SKD berbasis CAT BKN pada 2–21 Februari 2027, SKB CAT dan Non-CAT pada Maret–April 2027, sampai pengisian Daftar Riwayat Hidup (DRH) dan usul penetapan NIP pada Mei 2027.',
          },
        ],
      },
      {
        id: 'jadwal-interaktif-cpns-2026',
        kicker: 'Kalender Interaktif',
        heading: 'Eksplorasi Jadwal Lengkap Seleksi CPNS 2026 per Fase',
        blocks: [
          {
            type: 'interactive_schedule',
            title: 'Filter per fase atau klik tahap mana saja untuk melihat catatan pelaksanaannya',
            legalBasis: 'Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026',
            items: [
              {
                id: 'sch-1',
                phase: 'ADMINISTRASI',
                title: 'Pengumuman Seleksi CPNS 2026',
                dateLabel: '25 Nov – 9 Des 2026',
                startDate: '2026-11-25',
                endDate: '2026-12-09',
                note: 'Rilis rincian kebutuhan formasi, syarat kualifikasi prodi, batas usia, dan dokumen khusus masing-masing kementerian/lembaga.',
              },
              {
                id: 'sch-2',
                phase: 'ADMINISTRASI',
                title: 'Pendaftaran Seleksi di Portal SSCASN',
                dateLabel: '27 Nov – 21 Des 2026',
                startDate: '2026-11-27',
                endDate: '2026-12-21',
                note: 'Buat akun SSCASN, aktivasi MFA, pilih 1 instansi & 1 jabatan, unggah dokumen hasil scan asli berwarna, lalu finalisasi sebelum H-3 (18 Des) agar terhindar dari kepadatan server.',
              },
              {
                id: 'sch-3',
                phase: 'ADMINISTRASI',
                title: 'Seleksi Administrasi',
                dateLabel: '27 Nov 2026 – 4 Jan 2027',
                startDate: '2026-11-27',
                endDate: '2027-01-04',
                note: 'Verifikasi kesesuaian berkas pelamar oleh panitia instansi. Hasilnya diumumkan pada 5–8 Januari 2027.',
              },
              {
                id: 'sch-4',
                phase: 'ADMINISTRASI',
                title: 'Pengumuman Hasil Seleksi Administrasi',
                dateLabel: '5 – 8 Jan 2027',
                startDate: '2027-01-05',
                endDate: '2027-01-08',
                note: 'Cek status Memenuhi Syarat (MS) atau Tidak Memenuhi Syarat (TMS) langsung di dasbor akun SSCASN.',
              },
              {
                id: 'sch-5',
                phase: 'ADMINISTRASI',
                title: 'Masa Sanggah & Jawab Sanggah Administrasi',
                dateLabel: '9 – 13 Jan 2027',
                startDate: '2027-01-09',
                endDate: '2027-01-13',
                note: 'Pengajuan sanggah berlangsung 9–11 Jan 2027 dan jawaban sanggah instansi hingga 13 Jan 2027. Pengumuman pasca sanggah rilis 14–16 Jan 2027.',
              },
              {
                id: 'sch-6',
                phase: 'SKD',
                title: 'Pemetaan Lokasi & Penjadwalan SKD',
                dateLabel: '17 – 26 Jan 2027',
                startDate: '2027-01-17',
                endDate: '2027-01-26',
                note: 'Pemetaan titik lokasi SKD oleh BKN berlangsung 17–22 Jan 2027, dilanjutkan penjadwalan sesi 23–26 Jan 2027.',
              },
              {
                id: 'sch-7',
                phase: 'SKD',
                title: 'Pengumuman Daftar Peserta, Waktu & Tempat SKD',
                dateLabel: '27 Jan – 1 Feb 2027',
                startDate: '2027-01-27',
                endDate: '2027-02-01',
                note: 'Cetak Kartu Peserta Ujian berwarna dan cek titik lokasi ujian serta sesi CAT harian minimal H-1.',
              },
              {
                id: 'sch-8',
                phase: 'SKD',
                title: 'Pelaksanaan SKD CPNS (CAT BKN)',
                dateLabel: '2 – 21 Feb 2027',
                startDate: '2027-02-02',
                endDate: '2027-02-21',
                note: 'Ujian CAT 110 soal dalam 100 menit (TWK 30, TIU 35, TKP 45). Pengolahan nilai berlangsung 17–28 Feb 2027.',
              },
              {
                id: 'sch-9',
                phase: 'SKD',
                title: 'Pengumuman Hasil SKD CPNS',
                dateLabel: '1 – 7 Mar 2027',
                startDate: '2027-03-01',
                endDate: '2027-03-07',
                note: 'Peserta berstatus P/L (maksimal 3x kebutuhan formasi yang memenuhi passing grade) berhak melaju ke tahap SKB.',
              },
              {
                id: 'sch-10',
                phase: 'SKB',
                title: 'Pemetaan, Pemilihan Lokasi & Penjadwalan SKB CAT',
                dateLabel: '16 – 29 Mar 2027',
                startDate: '2027-03-16',
                endDate: '2027-03-29',
                note: 'Pemetaan tilok 16–17 Mar, peserta memilih tilok 18–20 Mar, penjadwalan 21–23 Mar, dan pengumuman jadwal SKB CAT pada 24–29 Mar 2027.',
              },
              {
                id: 'sch-11',
                phase: 'SKB',
                title: 'Pelaksanaan SKB CAT & SKB Non-CAT',
                dateLabel: '30 Mar – 12 Apr 2027',
                startDate: '2027-03-30',
                endDate: '2027-04-12',
                note: 'SKB dengan CAT BKN berlangsung 30 Mar – 6 Apr 2027, sedangkan SKB Non-CAT (wawancara/praktik/fisik/psikotes) dijadwalkan 3–12 Apr 2027.',
              },
              {
                id: 'sch-12',
                phase: 'NIP',
                title: 'Integrasi Nilai SKD–SKB & Pengumuman Hasil Akhir',
                dateLabel: '13 – 20 Apr 2027',
                startDate: '2027-04-13',
                endDate: '2027-04-20',
                note: 'Integrasi nilai (40% SKD + 60% SKB) pada 13–17 Apr 2027, disusul pengumuman kelulusan akhir 15–20 Apr 2027.',
              },
              {
                id: 'sch-13',
                phase: 'NIP',
                title: 'Masa Sanggah Akhir & Pengumuman Pasca Sanggah',
                dateLabel: '21 Apr – 2 Mei 2027',
                startDate: '2027-04-21',
                endDate: '2027-05-02',
                note: 'Sanggah hasil akhir 21–23 Apr, jawab sanggah hingga 24 Apr, pengolahan 25–28 Apr, dan pengumuman pasca sanggah 29 Apr – 2 Mei 2027.',
              },
              {
                id: 'sch-14',
                phase: 'NIP',
                title: 'Pengisian DRH & Usul Penetapan NIP CPNS',
                dateLabel: '3 – 22 Mei 2027',
                startDate: '2027-05-03',
                endDate: '2027-05-22',
                note: 'Peserta lulus wajib mengisi Daftar Riwayat Hidup (DRH) pada 3–17 Mei 2027 untuk proses usul penetapan NIP pada 8–22 Mei 2027.',
              },
            ],
          },
        ],
      },
      {
        id: 'video-tutorial-sscasn',
        kicker: 'Video Panduan Resmi BKN',
        heading: 'Tutorial Pendaftaran Akun SSCASN 2026 (v1.0)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tonton video tutorial resmi dari BKN di bawah ini sebelum membuat akun agar proses validasi NIK/KK Dukcapil, swafoto liveness detection, dan aktivasi keamanan akun (MFA) berjalan lancar tanpa kendala.',
          },
          {
            type: 'video',
            title: 'Video Tutorial Pendaftaran Akun SSCASN BKN (v1.0)',
            src: 'https://sscasn.bkn.go.id/assets/video/tutorial_pendaftaran_akun_sscasn_v1_0.mp4',
            sourceLabel: 'Sumber Resmi: sscasn.bkn.go.id',
            fileMeta: 'MP4 · 15,5 MB',
            caption: 'Ikuti urutan pengisian data kependudukan, swafoto aktif (liveness), dan pencetakan Kartu Informasi Akun persis seperti panduan video resmi BKN.',
          },
          {
            type: 'checklist',
            groupId: 'blog-tutorial-akun-sscasn',
            title: 'Checklist Sambil Menonton Video Pendaftaran Akun:',
            items: [
              { id: 'vid-1', text: 'Siapkan KTP asli dan Kartu Keluarga (NIK & Nomor KK valid Dukcapil).' },
              { id: 'vid-2', text: 'Gunakan email Gmail pribadi aktif dan nomor HP aktif untuk OTP/MFA.' },
              { id: 'vid-3', text: 'Pastikan pencahayaan cukup saat swafoto liveness detection tanpa masker/kacamata gelap.' },
              { id: 'vid-4', text: 'Simpan PDF Kartu Informasi Akun SSCASN dan catat kode cadangan MFA di tempat aman.' },
            ],
          },
        ],
      },
      {
        id: 'buku-panduan-pdf-sscasn',
        kicker: 'Lampiran Dokumen Resmi',
        heading: 'Buku Panduan Pendaftaran SSCASN 2026 (PDF v1.1)',
        blocks: [
          {
            type: 'document',
            title: 'Buku Panduan Pendaftaran SSCASN CPNS 2026 — Versi 1.1',
            officialUrl: 'https://sscasn.bkn.go.id/assets/dokumen/buku_panduan_pendaftaran_sscasn_v1_1.pdf',
            previewUrl: '/docs/buku_panduan_pendaftaran_sscasn_v1_1.pdf',
            fileMeta: 'PDF Resmi BKN · 2,87 MB',
            summary: 'Dokumen petunjuk teknis resmi dari BKN yang memuat langkah demi langkah registrasi akun, aktivasi MFA, pemilihan formasi, tata cara unggah berkas penyederhanaan 2026, hingga cetak kartu pendaftaran.',
            highlights: [
              'Alur lengkap registrasi akun SSCASN & pemecahan masalah data Dukcapil.',
              'Panduan aktivasi MFA (Multi-Factor Authentication) & swafoto liveness.',
              'Ketentuan penyederhanaan unggah berkas (gabungan Surat Lamaran + Pernyataan & Transkrip Nilai).',
              'Langkah verifikasi final di halaman Resume sebelum klik Akhiri Pendaftaran.',
            ],
          },
        ],
      },
      {
        id: 'strategi-persiapan-skd',
        kicker: 'Persiapan Menuju Februari 2027',
        heading: 'Waktu Persiapan SKD Semakin Dekat — Mulai Latihan CAT Terukur',
        blocks: [
          {
            type: 'paragraph',
            text: 'Dengan pendaftaran yang dibuka 27 November 2026 dan pelaksanaan SKD CAT pada 2–21 Februari 2027, peserta hanya memiliki waktu sekitar 8–9 minggu efektif. Membaca teori saja tidak cukup — kunci tembus ranking 3x formasi adalah membiasakan diri menghadapi timer 100 menit CAT, mengenali pola jebakan HOTS TWK/TIU/TKP, dan mengevaluasi soal yang salah secara rutin.',
          },
          {
            type: 'callout',
            tone: 'lime',
            title: 'Rekomendasi Ritme Mingguan LokaUji',
            text: 'Jalankan minimal 3 sesi latihan ber-timer per minggu, bedah pembahasan serta trik cepatnya, lalu pantau gap skor terhadap target formasi pilihanmu di Dashboard Peserta.',
          },
        ],
      },
    ],
    ctaTitle: 'Mulai Simulasi CAT SKD 110 Soal Sekarang',
    ctaDesc: 'Biasakan ritme 100 menit ujian resmi BKN lengkap dengan pembahasan, jembatan keledai matematis, dan analisis skor real-time.',
    primaryCta: { type: 'skd', label: 'Mulai Simulasi SKD 110 Soal' },
    secondaryCta: { type: 'timeline', label: 'Buka Diagram Alur 15 Tahap' },
  },

  // 2. Checklist Administrasi SSCASN 2026 Anti-TMS (adapted from 04-Checklist-Administrasi-SSCASN-2026-Anti-TMS.md)
  {
    slug: 'checklist-administrasi-sscasn-2026-anti-tms',
    category: 'PLAYBOOK',
    badge: 'Playbook Administrasi',
    title: 'Checklist Administrasi SSCASN CPNS 2026 Anti-TMS',
    subtitle: 'Panduan lengkap penyederhanaan berkas BKN 2026 (Surat Kepala BKN 7758/2026), audit e-Meterai, dan checklist verifikasi sebelum klik Akhiri Pendaftaran.',
    excerpt: 'Gagal di tahap administrasi (TMS) adalah kegagalan paling menyakitkan. Pastikan seluruh dokumen, MFA, dan e-Meterai lolos audit sebelum 18 Desember 2026.',
    author: 'Tim Mentor LokaUji',
    updatedAt: '2 Des 2026',
    readMinutes: 5,
    tags: ['SSCASN 2026', 'Anti-TMS', 'e-Meterai', 'Surat BKN 7758/2026'],
    sections: [
      {
        id: 'update-berkas-2026',
        kicker: 'Pembaruan Resmi BKN',
        heading: 'Penyederhanaan Berkas CPNS 2026',
        blocks: [
          {
            type: 'callout',
            tone: 'blue',
            title: 'Batas Aman Submit: 18 Desember 2026',
            text: 'Penutupan resmi pendaftaran jatuh pada 21 Desember 2026. Targetkan seluruh unggahan dan finalisasi tuntas paling lambat H-3 agar tidak terkendala antrean server.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                lead: 'Surat Lamaran & Surat Pernyataan Digabung:',
                body: 'Berdasarkan Surat Kepala BKN No. 7758/2026, kedua dokumen digabung menjadi 1 file sesuai template persis pada PDF pengumuman instansi pilihanmu.',
              },
              {
                lead: 'Transkrip Nilai sebagai Dokumen Akademik Utama:',
                body: 'Sistem pusat menyederhanakan unggahan inti ke Transkrip Nilai asli, namun tetap cek syarat khusus instansi (misalnya sertifikat TOEFL/IELTS, STR, atau surat keterangan sehat).',
              },
              {
                lead: 'Aktivasi MFA & Liveness Detection:',
                body: 'Akun SSCASN 2026 wajib memakai verifikasi swafoto aktif (liveness) dan Multi-Factor Authentication untuk keamanan data pelamar.',
              },
            ],
          },
        ],
      },
      {
        id: 'checklist-interaktif-tms',
        kicker: 'Checklist Interaktif',
        heading: 'Audit Mandiri 4 Tahap Sebelum Finalisasi',
        blocks: [
          {
            type: 'checklist',
            groupId: 'blog-anti-tms-2026',
            title: 'Centang setiap item setelah kamu memverifikasinya (tersimpan otomatis):',
            items: [
              { id: 'tms-1', text: 'NIK & Nomor KK sinkron 100% dengan data Dukcapil (tanpa salah eja nama/tanggal lahir).' },
              { id: 'tms-2', text: 'Akun SSCASN aktif dengan email pribadi permanen, MFA aktif, dan Kartu Informasi Akun sudah disimpan.' },
              { id: 'tms-3', text: 'Nama Program Studi, IPK minimal, akreditasi kampus/prodi, dan batas usia cocok persis dengan PDF pengumuman instansi.' },
              { id: 'tms-4', text: 'Seluruh dokumen adalah SCAN ASLI berwarna (bukan fotokopi, bukan foto HP miring/gelap/terpotong).' },
              { id: 'tms-5', text: 'Surat Lamaran + Pernyataan sesuai format instansi, tanggal/kota benar, dan QR e-Meterai tidak tertimpa tanda tangan.' },
              { id: 'tms-6', text: 'Transkrip Nilai terbaca utuh dari halaman pertama hingga akhir beserta IPK final & stempel resmi.' },
              { id: 'tms-7', text: 'Sudah klik tombol "Lihat" pada setiap berkas di halaman Resume SSCASN sebelum menekan Akhiri Pendaftaran.' },
            ],
          },
        ],
      },
    ],
    ctaTitle: 'Pantau 15 Tahap Jadwal & Checklist Pelamar BKN',
    ctaDesc: 'Cek tenggat pendaftaran, masa sanggah, hingga jadwal SKD dan SKB resmi per instansi di halaman Jadwal 2026.',
    primaryCta: { type: 'timeline', label: 'Buka Jadwal SSCASN 2026' },
    secondaryCta: { type: 'skd', label: 'Mulai Latihan SKD' },
  },

  // 3. Bedah Kisi-Kisi SKD 2026 (adapted from 03-Bedah-Kisi-Kisi-SKD-2026-TWK-TIU-TKP.md)
  {
    slug: 'bedah-kisi-kisi-skd-2026-twk-tiu-tkp',
    category: 'PLAYBOOK',
    badge: 'Bedah Kisi-Kisi',
    title: 'Bedah Kisi-Kisi SKD CPNS 2026: Pola HOTS TWK, TIU, dan TKP',
    subtitle: 'Rangkuman sub-materi resmi KepmenPANRB No. 674 Tahun 2026 termasuk penajaman Penalaran Induktif & Matriks Figural pada TIU.',
    excerpt: '80% soal TWK modern bukan hafalan pasal mentah melainkan studi kasus HOTS, sementara TIU 2026 menajamkan Penalaran Induktif dan Matriks.',
    author: 'Tim Mentor LokaUji',
    updatedAt: '2 Des 2026',
    readMinutes: 6,
    tags: ['Kisi-Kisi SKD', 'TWK HOTS', 'TIU Matriks', 'TKP'],
    sections: [
      {
        id: 'twk-2026',
        kicker: 'Subtes 1 · 30 Soal',
        heading: 'Tes Wawasan Kebangsaan (TWK) — Target ≥ 110',
        blocks: [
          {
            type: 'callout',
            tone: 'blue',
            title: 'Rahasia TWK 2024–2026',
            text: '80% soal TWK bukan lagi hafalan tanggal mentah, melainkan penalaran studi kasus penerapan nilai kebangsaan dalam peran ASN. Baca kalimat pertanyaan paling akhir dulu sebelum memindai teks panjang.',
          },
          {
            type: 'list',
            items: [
              { lead: 'Integritas vs Nasionalisme vs Bela Negara:', body: 'Tolak suap/jujur/disiplin = Integritas; cinta produk & persatuan bangsa = Nasionalisme; kontribusi profesi menjaga kedaulatan & layanan publik = Bela Negara.' },
              { lead: 'Empat Konsensus (Pancasila, UUD 1945, NKRI, Bhinneka):', body: 'Pahami batas Sila 2 (HAM/empati individu) vs Sila 5 (keadilan sosial/fasilitas umum), serta wewenang lembaga negara & Pasal 28A–28J.' },
              { lead: 'Bahasa Indonesia & EYD V:', body: 'Rutin menyumbang 4–6 soal: ide pokok, kalimat efektif (wajib S-P, anti pleonasme), serta kata baku (praktik, risiko, apotek, analisis, kualitas).' },
            ],
          },
        ],
      },
      {
        id: 'tiu-2026',
        kicker: 'Subtes 2 · 35 Soal',
        heading: 'Tes Intelegensia Umum (TIU) — Target ≥ 140',
        blocks: [
          {
            type: 'callout',
            tone: 'lime',
            title: 'Penajaman KepmenPANRB 674/2026',
            text: 'Terdapat penajaman khusus pada Penalaran Induktif (Verbal) dan Penalaran Matriks 3×3 (Figural). Latih identifikasi pola baris-kolom secara sistematis.',
          },
          {
            type: 'list',
            items: [
              { lead: 'Verbal (Analogi, Silogisme, Analitis, Induktif):', body: 'Kuasai Modus Tollens (~Q -> ~P) dan aturan Semua + Sebagian = Sebagian. Untuk analitis urutan/posisi duduk, buat sketsa coretan singkat.' },
              { lead: 'Numerik (Berhitung, Deret, Perbandingan Kuantitatif, Soal Cerita):', body: 'Hafalkan konversi pecahan istimewa (1/8 = 12,5% | 3/8 = 37,5% | 5/8 = 62,5% | 7/8 = 87,5%) dan rumus Papasan / Susul / Pekerja.' },
              { lead: 'Figural (Analogi, Ketidaksamaan, Serial, Matriks):', body: 'Kunci 1 elemen pembeda dulu (rotasi, jumlah titik, atau arsiran) untuk langsung mencoret 3 opsi pengecoh dalam 15 detik.' },
            ],
          },
        ],
      },
      {
        id: 'tkp-2026',
        kicker: 'Subtes 3 · 45 Soal',
        heading: 'Tes Karakteristik Pribadi (TKP) — Target ≥ 195',
        blocks: [
          {
            type: 'paragraph',
            text: 'Setiap opsi TKP bernilai 1 sampai 5 tanpa nilai nol. Poin 5 selalu mencerminkan tindakan proaktif, solutif, berorientasi pelayanan publik, kolaboratif, adaptif teknologi (TIK), serta tegas menolak radikalisme dan pelanggaran integritas.',
          },
        ],
      },
    ],
    ctaTitle: 'Pelajari 36 Materi Sering Keluar & Rumus Cepatnya',
    ctaDesc: 'Buka bank ringkasan materi terstruktur per subtes dan langsung uji dengan soal FR terbaru.',
    primaryCta: { type: 'materials_cpns', label: 'Buka Materi CPNS' },
    secondaryCta: { type: 'mnemonics', label: 'Lihat Hub Rumus & Mnemonik' },
  },

  // 4. Info Terbaru CPNS 2026
  {
    slug: 'info-terbaru-cpns-2026-formasi-jadwal-bkn',
    category: 'CPNS',
    badge: 'Update CPNS 2026',
    title: 'Info Terbaru CPNS 2026: Peta 154.052 Formasi & 15 Tahap Resmi BKN',
    subtitle: 'Rangkuman pembukaan 24 Instansi Pusat, kuota terbesar tiap kementerian/lembaga, dan tanggal krusial November 2026 – Mei 2027.',
    excerpt: 'Simak distribusi kuota terbesar CPNS 2026 (Kemenhut, Kemdiktisaintek, Kemenkum/Kemenimipas, Kemenkes, BPS) beserta kalender resmi 15 tahap.',
    author: 'Redaksi LokaUji',
    updatedAt: '2 Des 2026',
    readMinutes: 4,
    tags: ['Info CPNS 2026', 'Formasi Pusat', 'Jadwal BKN', 'SSCASN'],
    sections: [
      {
        id: 'peta-formasi-2026',
        kicker: 'Data Kuota 2026',
        heading: 'Instansi Pusat dengan Alokasi Kuota Terbesar',
        blocks: [
          {
            type: 'table',
            caption: 'Highlight Alokasi Formasi Besar CPNS 2026',
            headers: ['Instansi / Klaster', 'Estimasi Kuota', 'Catatan Peluang'],
            rows: [
              ['Kementerian Kehutanan (Kemenhut)', '70.000', 'Kuota nasional terbesar, mencakup teknis & lapangan'],
              ['Kemdiktisaintek (Dosen & Tendik)', '26.614', 'Terbuka luas bagi lulusan S2/S3 & tenaga teknis'],
              ['Kemenkum / Kemenimipas / MA / Kejagung', '19.016', 'Dominan formasi hukum, imigrasi, & pemasyarakatan'],
              ['Kementerian Kesehatan (Kemenkes)', '13.362', 'Tenaga kesehatan, laboratorium, & kesehatan masyarakat'],
              ['Badan Pusat Statistik (BPS)', '7.285', 'Kuat di statistika, data, & pranata komputer'],
            ],
          },
        ],
      },
      {
        id: 'tanggal-penting-bkn',
        kicker: 'Garis Waktu',
        heading: '5 Tanggal Kunci yang Tidak Boleh Terlewat',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: '27 Nov – 21 Des 2026:', body: 'Masa pendaftaran akun dan pemilihan 1 instansi & 1 jabatan di portal SSCASN.' },
              { lead: '5 – 8 Jan 2027:', body: 'Pengumuman hasil seleksi administrasi, diikuti masa sanggah 9–11 Januari 2027.' },
              { lead: '2 – 21 Feb 2027:', body: 'Pelaksanaan ujian CAT SKD secara serentak di titik lokasi BKN.' },
              { lead: '30 Mar – 18 Apr 2027:', body: 'Pelaksanaan SKB (CAT BKN dan/atau tes tambahan sesuai ketentuan instansi).' },
              { lead: 'Mei 2027:', body: 'Pengumuman kelulusan akhir integrasi SKD–SKB dan pengisian DRH usul penetapan NIP.' },
            ],
          },
        ],
      },
    ],
    ctaTitle: 'Lacak Progres 15 Tahap di Diagram Alur Interaktif',
    ctaDesc: 'Pilih instansi tujuanmu (BPKP, Kemenkeu, Kemenimipas, Kemlu, dll.) dan centang progres persiapanmu.',
    primaryCta: { type: 'timeline', label: 'Buka Diagram Alur Jadwal 2026' },
    secondaryCta: { type: 'skd', label: 'Latihan Soal SKD' },
  },

  // 5. Panduan Rekrutmen Bersama BUMN (RBB)
  {
    slug: 'panduan-rekrutmen-bersama-bumn-rbb',
    category: 'BUMN',
    badge: 'Info & Strategi BUMN',
    title: 'Panduan Lengkap Rekrutmen Bersama BUMN (RBB): Alur TKD, AKHLAK & Bahasa Inggris',
    subtitle: 'Mengenal tahapan seleksi FHCI BUMN, bobot tiap tes online, nilai inti AKHLAK, serta trik persiapan paralel bersama CPNS.',
    excerpt: 'Ingin memperbesar peluang karier selain CPNS? Pahami struktur tes online RBB BUMN (TKD, AKHLAK, Bahasa Inggris, Learning Agility) dan strategi lolosnya.',
    author: 'Redaksi Karier LokaUji',
    updatedAt: '1 Des 2026',
    readMinutes: 5,
    tags: ['RBB BUMN', 'FHCI', 'TKD', 'AKHLAK', 'Bahasa Inggris'],
    sections: [
      {
        id: 'tahapan-rbb',
        kicker: 'Alur Seleksi FHCI',
        heading: 'Struktur Tahapan Seleksi Rekrutmen Bersama BUMN',
        blocks: [
          {
            type: 'table',
            caption: 'Ringkasan Tahapan Utama Seleksi RBB BUMN',
            headers: ['Tahap', 'Materi Uji Utama', 'Fokus Penilaian'],
            rows: [
              ['Tahap 1 · Administrasi', 'Verifikasi ijazah, IPK, usia & surat rekomendasi', 'Kesesuaian prodi & batas usia jenjang SMA/D3/S1/S2'],
              ['Tahap 2 · Tes Online 1', 'TKD, Core Values AKHLAK, & Wawasan Kebangsaan', 'Kecepatan numerik/logika + konsistensi nilai AKHLAK'],
              ['Tahap 3 · Tes Online 2', 'Bahasa Inggris (setara TOEFL) & Learning Agility', 'Grammar/reading bahasa Inggris + adaptabilitas kerja'],
              ['Tahap 4 · Seleksi BUMN', 'TKB, User Interview, Psikotes, & MCU', 'Kompetensi bidang, studi kasus bisnis, & budaya perusahaan'],
            ],
          },
        ],
      },
      {
        id: 'strategi-akhlak-tkd',
        kicker: 'Trik Lolos',
        heading: 'Kunci Menaklukkan TKD, AKHLAK, dan Bahasa Inggris BUMN',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              { lead: 'Sinergi TKD BUMN = TIU CPNS:', body: 'Pola soal deret angka, diagram reasoning, verbal logical reasoning, dan word classification di TKD BUMN sangat beririsan dengan TIU CPNS. Latihan 15–20 soal/hari langsung mengangkat kedua skor.' },
              { lead: 'Kunci Nilai AKHLAK (Amanah, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif):', body: 'Saat menjawab kuesioner AKHLAK, pastikan jawaban konsisten dari awal hingga akhir (banyak pernyataan serupa diulang dengan kalimat terbalik untuk menguji konsistensi).' },
              { lead: 'Target Skor Bahasa Inggris ≥ 450–500 (Setara TOEFL ITP):', body: 'Tes Bahasa Inggris RBB menguji Structure, Written Expression, dan Reading Comprehension bergaya TOEFL. Latihan paket TOEFL ITP di LokaUji langsung melatih akurasi waktunya.' },
            ],
          },
        ],
      },
    ],
    ctaTitle: 'Latih Kemampuan Bahasa Inggris & Logika Sekaligus',
    ctaDesc: 'Gunakan paket simulasi TOEFL ITP dan latihan TIU/TKD di LokaUji untuk persiapan paralel BUMN dan CPNS.',
    primaryCta: { type: 'toefl', label: 'Mulai Simulasi TOEFL ITP' },
    secondaryCta: { type: 'skd', label: 'Latih TIU / Logika TKD' },
  },

  // 6. Strategi TOEFL ITP Target 500+
  {
    slug: 'strategi-toefl-itp-target-500-cpns-bumn',
    category: 'TOEFL',
    badge: 'Panduan TOEFL ITP',
    title: 'Strategi Tembus TOEFL ITP 500+ untuk Syarat CPNS, BUMN & Beasiswa',
    subtitle: 'Cara memetakan skor skala ETS (310–677), trik Listening Part A/B/C, 10 pola emas Structure & Written Expression, dan teknik skimming Reading.',
    excerpt: 'Banyak instansi pusat (Kemenkeu, Kemlu, BPKP, Kemenimipas) mensyaratkan skor TOEFL ITP 450–550. Ini strategi paling efisien menaikkan skor dalam 30 hari.',
    author: 'Tim Mentor Bahasa LokaUji',
    updatedAt: '1 Des 2026',
    readMinutes: 6,
    tags: ['TOEFL ITP', 'Skala ETS', 'Listening', 'Structure', 'Reading'],
    sections: [
      {
        id: 'peta-skor-toefl',
        kicker: 'Target Skor',
        heading: 'Berapa Benar yang Dibutuhkan untuk Tembus Skor 500?',
        blocks: [
          {
            type: 'formula',
            label: 'Rumus Konversi Skor Total ETS TOEFL ITP',
            expression: 'Skor Total = ((Skor Listening + Skor Structure + Skor Reading) x 10) / 3',
            note: 'Untuk mencapai total 500, kamu hanya perlu rata-rata skala 50 di tiap seksi (kira-kira 65% jawaban benar). Structure & Written Expression adalah lumbung poin tercepat untuk mendongkrak skor total.',
          },
          {
            type: 'table',
            caption: 'Target Jumlah Benar per Seksi (Format Standar ETS)',
            headers: ['Seksi', 'Total Soal', 'Waktu', 'Target Skor 450', 'Target Skor 520+'],
            rows: [
              ['Listening Comprehension', '50 soal', '35 menit', '24–27 benar', '34–38 benar'],
              ['Structure & Written Expression', '40 soal', '25 menit', '20–23 benar', '29–33 benar'],
              ['Reading Comprehension', '50 soal', '55 menit', '24–27 benar', '35–39 benar'],
            ],
          },
        ],
      },
      {
        id: 'trik-3-seksi',
        kicker: 'Trik Tiap Seksi',
        heading: '3 Fokus Utama yang Paling Cepat Menaikkan Skor',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              { lead: 'Listening Part A (Fokus Pembicara Kedua):', body: '75% jawaban benar berasal dari pernyataan pembicara kedua. Waspadai jebakan bunyi mirip (similar sounds) — jawaban benar hampir selalu berupa parafrase makna.' },
              { lead: 'Structure & Written Expression (Analisis Subjek + Verb Dulu):', body: 'Dalam 5 detik pertama, identifikasi Subject dan Main Verb. 60% soal error recognition jatuh pada subject-verb agreement, parallel structure, reduced clauses, dan word form.' },
              { lead: 'Reading Comprehension (Baca Soal Dulu, Baru Scan Paragraf):', body: 'Soal Reading hampir selalu berurutan dari paragraf atas ke bawah. Gunakan kata kunci pertanyaan untuk langsung melompat ke baris jawaban tanpa menerjemahkan seluruh bacaan.' },
            ],
          },
        ],
      },
    ],
    ctaTitle: 'Latihan Audio Studio ETS TOEFL ITP di LokaUji',
    ctaDesc: 'Coba simulasi lengkap Listening (audio standar ETS en-US), Structure, dan Reading dengan konversi skor otomatis 310–677.',
    primaryCta: { type: 'toefl', label: 'Mulai Simulasi TOEFL ITP' },
    secondaryCta: { type: 'materials_toefl', label: 'Buka Materi TOEFL' },
  },

  // 7. Panduan IELTS Band 6.5–7.5
  {
    slug: 'panduan-ielts-academic-general-band-7',
    category: 'IELTS',
    badge: 'Panduan IELTS',
    title: 'IELTS Academic vs General Training: Peta Strategi Menuju Band 6.5–7.5',
    subtitle: 'Memahami perbedaan format 4 skill (Listening, Reading, Writing, Speaking), rubrik penilaian resmi, dan kegunaan IELTS untuk LPDP, kampus luar negeri, serta CPNS.',
    excerpt: 'Berbeda dengan TOEFL ITP yang berbasis pilihan ganda, IELTS menguji 4 keterampilan aktif termasuk Writing & Speaking. Pelajari peta skor dan strateginya.',
    author: 'Tim Mentor Bahasa LokaUji',
    updatedAt: '30 Nov 2026',
    readMinutes: 6,
    tags: ['IELTS', 'Band 7.0', 'LPDP', 'Writing Task 2', 'Speaking'],
    sections: [
      {
        id: 'perbedaan-ielts',
        kicker: 'Pilih Jalur yang Tepat',
        heading: 'Perbandingan IELTS Academic vs General Training',
        blocks: [
          {
            type: 'table',
            caption: 'Perbedaan Utama Modul IELTS',
            headers: ['Aspek', 'IELTS Academic', 'IELTS General Training'],
            rows: [
              ['Tujuan Utama', 'Kuliah S2/S3, Beasiswa LPDP, & Syarat CPNS/Kemlu', 'Migrasi kerja, visa PR, & pelatihan non-akademik'],
              ['Listening & Speaking', 'Identik (30 mnt Listening + 11–14 mnt Speaking)', 'Identik dengan Academic'],
              ['Reading (60 mnt)', '3 teks akademik panjang dari jurnal/buku', 'Teks kehidupan sehari-hari, iklan, & kebijakan kerja'],
              ['Writing Task 1 (20 mnt)', 'Analisis grafik, tabel, peta, atau diagram proses', 'Menulis surat formal, semi-formal, atau informal'],
            ],
          },
        ],
      },
      {
        id: 'strategi-band-7',
        kicker: 'Blueprint Band 7.0',
        heading: '4 Strategi Kunci Meraih Band 6.5–7.5',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              { lead: 'Listening (30/40 Benar = Band 7.0):', body: 'Manfaatkan jeda 30 detik sebelum rekaman untuk memprediksi jenis kata (angka, nama tempat, kata benda tunggal/jamak) dan waspadai distractor saat pembicara meralat ucapannya.' },
              { lead: 'Reading (True / False / Not Given):', body: 'Bedakan tegas antara FALSE (teks menyatakan sebaliknya) dan NOT GIVEN (informasi tidak disebutkan sama sekali — jangan gunakan asumsi pribadi).' },
              { lead: 'Writing Task 2 (Bobot 2/3 Nilai Writing):', body: 'Selalu tulis Overview/Thesis yang jelas, pakai struktur 4 paragraf (Intro, Body 1, Body 2, Conclusion), dan prioritaskan kejelasan argumen (Task Response & Coherence) di atas kosakata rumit yang salah konteks.' },
              { lead: 'Speaking (Fokus Fluency, Bukan Aksen):', body: 'Penguji menilai kelancaran dan variasi struktur kalimat, bukan aksen British/American. Kembangkan jawaban dengan pola P-E-E (Point, Explanation, Example).' },
            ],
          },
        ],
      },
    ],
    ctaTitle: 'Bangun Fondasi Listening & Reading Akademik Hari Ini',
    ctaDesc: 'Latih ketahanan mendengar dialog akademik dan analisis teks panjang bahasa Inggris secara rutin di modul TOEFL LokaUji.',
    primaryCta: { type: 'toefl', label: 'Latih Listening & Reading' },
    secondaryCta: { type: 'materials_toefl', label: 'Pelajari Pola Grammar & Reading' },
  },

  // 8. Perbandingan Jalur CPNS vs BUMN vs LPDP 2026
  {
    slug: 'perbandingan-jalur-cpns-bumn-lpdp-2026',
    category: 'KARIER',
    badge: 'Strategi Karier 2026',
    title: 'CPNS 2026 vs RBB BUMN vs Beasiswa LPDP: Strategi Belajar Sekali Jalan',
    subtitle: 'Bagaimana memetakan irisan materi tes ketiganya sehingga 1 rutinitas belajar harian membuka tiga peluang sekaligus.',
    excerpt: 'Bingung memilih antara CPNS, BUMN, atau lanjut studi LPDP? Lihat matriks komparasi lengkap dan pola belajar paralel yang paling hemat energi.',
    author: 'Tim Mentor LokaUji',
    updatedAt: '29 Nov 2026',
    readMinutes: 5,
    tags: ['Karier 2026', 'CPNS', 'BUMN', 'LPDP', 'Strategi Belajar'],
    sections: [
      {
        id: 'komparasi-jalur',
        kicker: 'Peta Peluang',
        heading: 'Matriks Perbandingan 3 Jalur Seleksi Nasional',
        blocks: [
          {
            type: 'table',
            caption: 'Irisan Materi & Syarat Bahasa Inggris',
            headers: ['Jalur', 'Tes Kemampuan Dasar', 'Syarat Bahasa Inggris', 'Tahap Penentu Akhir'],
            rows: [
              ['CPNS 2026', 'SKD (TWK, TIU, TKP)', 'TOEFL ITP 450–550 / IELTS 5.5–6.5 (instansi tertentu)', 'SKB CAT & Tambahan (bobot 60%)'],
              ['RBB BUMN', 'TKD, AKHLAK, Wawasan Kebangsaan', 'Tes Online Bahasa Inggris (setara TOEFL) + Learning Agility', 'TKB, Wawancara User & MCU'],
              ['Beasiswa LPDP', 'Tes Bakat Skolastik (Verbal, Kuantitatif, Pemecahan Masalah)', 'TOEFL ITP ≥ 500–550 / IELTS ≥ 6.0–6.5', 'Seleksi Substansi / Wawancara Panel'],
            ],
          },
        ],
      },
      {
        id: 'strategi-paralel',
        kicker: 'Efisiensi 3-in-1',
        heading: 'Pola Belajar 90 Menit/Hari untuk Multi-Seleksi',
        blocks: [
          {
            type: 'callout',
            tone: 'lime',
            title: 'Irisan 70% Materi Sama',
            text: 'TIU CPNS = TKD BUMN = Tes Bakat Skolastik LPDP. Sementara persiapan TOEFL ITP / IELTS memenuhi syarat ketiga jalur sekaligus.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              { lead: '45 Menit Pagi — Penalaran & Numerik:', body: 'Latih 15–20 soal TIU/Silogisme/Deret/Perbandingan Kuantitatif ber-timer.' },
              { lead: '30 Menit Sore — Bahasa Inggris Akademik:', body: 'Bergantian antara Listening, Structure, dan Reading TOEFL/IELTS agar skor stabil di atas 500.' },
              { lead: '15 Menit Malam — Error Log & Wawasan Kebangsaan:', body: 'Tinjau ulang soal yang salah pada hari itu dan simpan polanya lewat jembatan keledai.' },
            ],
          },
        ],
      },
    ],
    ctaTitle: 'Mulai Rutinitas 90 Menit dari Satu Dashboard',
    ctaDesc: 'Latih paket CPNS dan TOEFL ITP secara terpadu dengan pencatatan riwayat dan error log otomatis.',
    primaryCta: { type: 'skd', label: 'Latihan Paket CPNS' },
    secondaryCta: { type: 'toefl', label: 'Latihan Paket TOEFL' },
  },
];
