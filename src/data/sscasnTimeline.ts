export type TimelinePhase = 'ADMINISTRASI' | 'SKD' | 'SKB' | 'PEMBERKASAN';

export type TimelineStageStatus = 'DONE' | 'ACTIVE' | 'UPCOMING';

export interface SscasnTimelineStage {
  step: number;
  id: string;
  title: string;
  dateLabel: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  phase: TimelinePhase;
  detail: string;
  actionTip?: string;
}

export interface SscasnAgencyItem {
  id: string;
  name: string;
  shortName: string;
  focusTag: string;
  portalUrl: string;
  portalLabel: string;
  toeflNote?: string;
}

export interface RegistrationFlowStep {
  step: number;
  id: string;
  title: string;
  summary: string;
  checklistNote: string;
}

export interface CatDailySession {
  session: string;
  dayType: 'REGULAR' | 'FRIDAY';
  registrationTime: string;
  examTime: string;
  notes: string;
}

export const SSCASN_2026_METADATA = {
  programTitle: 'Seleksi CASN Nasional 2026',
  programSubtitle: 'Pemenuhan SDM PHTC dan Sektor Prioritas Nasional',
  legalBasis: 'Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026',
  totalFormations: '154.052 formasi nasional',
  officialPortalUrl: 'https://sscasn.bkn.go.id/',
  formasiUrl: 'https://sscasn.bkn.go.id/daftar-formasi',
  helpdeskUrl: 'https://helpdesk-sscasn.bkn.go.id/',
  faqUrl: 'https://sscasn.bkn.go.id/faq',
  dasarHukumUrl: 'https://sscasn.bkn.go.id/dasar-hukum',
  contactPhone: '021-8093008 / 021-80882815 (Humas BKN)',
  contactEmail: 'helpdesk.casn@bkn.go.id',
  lastVerifiedLabel: 'Disinkronkan dari sscasn.bkn.go.id · 1 Desember 2026',
};

export const TIMELINE_PHASE_META: Record<TimelinePhase, { label: string; short: string }> = {
  ADMINISTRASI: { label: 'Pendaftaran & Seleksi Administrasi', short: 'Administrasi' },
  SKD: { label: 'Seleksi Kompetensi Dasar (SKD)', short: 'SKD' },
  SKB: { label: 'Seleksi Kompetensi Bidang (SKB)', short: 'SKB' },
  PEMBERKASAN: { label: 'Integrasi Nilai & Pemberkasan DRH', short: 'Integrasi & DRH' },
};

/**
 * 15 tahapan resmi Seleksi CASN Nasional 2026 sesuai portal https://sscasn.bkn.go.id/
 */
export const SSCASN_2026_STAGES: SscasnTimelineStage[] = [
  {
    step: 1,
    id: 'pengumuman-lowongan',
    title: 'Pengumuman Lowongan',
    dateLabel: '25 Nov – 9 Des 2026',
    startDate: '2026-11-25',
    endDate: '2026-12-09',
    phase: 'ADMINISTRASI',
    detail: 'Rilis resmi rincian formasi, kualifikasi pendidikan, dan persyaratan khusus tiap instansi pusat maupun daerah di portal SSCASN.',
    actionTip: 'Cek syarat sertifikat TOEFL ITP/IELTS dan akreditasi program studi pada pengumuman resmi instansi tujuan.',
  },
  {
    step: 2,
    id: 'pendaftaran',
    title: 'Pendaftaran',
    dateLabel: '27 Nov – 21 Des 2026',
    startDate: '2026-11-27',
    endDate: '2026-12-21',
    phase: 'ADMINISTRASI',
    detail: 'Pembuatan akun SSCASN, pemilihan 1 instansi & 1 jabatan, unggah dokumen persyaratan yang disederhanakan, dan finalisasi pendaftaran.',
    actionTip: 'Hindari finalisasi di hari terakhir untuk mencegah antrean server; pastikan resume bebas salah ketik sebelum klik Akhiri Pendaftaran.',
  },
  {
    step: 3,
    id: 'pengumuman-administrasi',
    title: 'Pengumuman Hasil Seleksi Administrasi',
    dateLabel: '5 – 8 Jan 2027',
    startDate: '2027-01-05',
    endDate: '2027-01-08',
    phase: 'ADMINISTRASI',
    detail: 'Pengumuman status Memenuhi Syarat (MS) atau Tidak Memenuhi Syarat (TMS) pasca verifikasi berkas oleh panitia instansi.',
    actionTip: 'Login ke akun SSCASN untuk mengecek rincian hasil verifikasi dokumen dan alasan apabila berstatus TMS.',
  },
  {
    step: 4,
    id: 'masa-sanggah-administrasi',
    title: 'Masa Sanggah Administrasi',
    dateLabel: '9 – 11 Jan 2027',
    startDate: '2027-01-09',
    endDate: '2027-01-11',
    phase: 'ADMINISTRASI',
    detail: 'Kesempatan pelamar TMS mengajukan sanggahan jika kesalahan verifikasi berasal dari verifikator instansi (bukan untuk unggah ulang dokumen baru).',
    actionTip: 'Ajukan sanggahan dengan argumen objektif dan merujuk langsung pada berkas yang sudah terunggah.',
  },
  {
    step: 5,
    id: 'pasca-sanggah-administrasi',
    title: 'Pengumuman Pasca Sanggah Administrasi',
    dateLabel: '14 – 16 Jan 2027',
    startDate: '2027-01-14',
    endDate: '2027-01-16',
    phase: 'ADMINISTRASI',
    detail: 'Penetapan daftar final peserta yang lulus seleksi administrasi dan berhak mengikuti tahapan SKD CAT BKN.',
  },
  {
    step: 6,
    id: 'pengumuman-jadwal-skd',
    title: 'Pengumuman Jadwal SKD/Selkom',
    dateLabel: '27 Jan – 1 Feb 2027',
    startDate: '2027-01-27',
    endDate: '2027-02-01',
    phase: 'SKD',
    detail: 'Rilis titik lokasi (tilok), tanggal ujian, dan pembagian sesi harian (Sesi 1–4) untuk masing-masing peserta.',
    actionTip: 'Cetak Kartu Peserta Ujian berwarna dan survei rute titik lokasi minimal H-1 sebelum jadwal sesi.',
  },
  {
    step: 7,
    id: 'pelaksanaan-skd',
    title: 'Pelaksanaan SKD/Selkom',
    dateLabel: '2 – 21 Feb 2027',
    startDate: '2027-02-02',
    endDate: '2027-02-21',
    phase: 'SKD',
    detail: 'Ujian CAT BKN 110 soal dalam 100 menit: TWK (30 soal, PG 65), TIU (35 soal, PG 80), dan TKP (45 soal, PG 166).',
    actionTip: 'Gunakan Simulasi Real SKD Sesi 1–3 di aplikasi ini untuk membiasakan ritme 100 menit dan tembus skor aman di atas PG.',
  },
  {
    step: 8,
    id: 'pengumuman-hasil-skd',
    title: 'Pengumuman Hasil SKD/Selkom',
    dateLabel: '1 – 7 Mar 2027',
    startDate: '2027-03-01',
    endDate: '2027-03-07',
    phase: 'SKD',
    detail: 'Rilis peringkat nilai SKD dan penentuan peserta yang lolos ke SKB (maksimal 3× jumlah kebutuhan formasi yang memenuhi PG).',
  },
  {
    step: 9,
    id: 'pengumuman-jadwal-skb',
    title: 'Pengumuman Jadwal SKB/SKT/SKTT',
    dateLabel: '24 – 29 Mar 2027',
    startDate: '2027-03-24',
    endDate: '2027-03-29',
    phase: 'SKB',
    detail: 'Pengumuman titik lokasi, pembagian sesi SKB CAT BKN, serta rincian jadwal SKB tambahan non-CAT bagi instansi pusat tertentu.',
  },
  {
    step: 10,
    id: 'pelaksanaan-skb-cat',
    title: 'Pelaksanaan SKB CAT/SKT CAT/SKTT CAT Metode CAT',
    dateLabel: '30 Mar – 6 Apr 2027',
    startDate: '2027-03-30',
    endDate: '2027-04-06',
    phase: 'SKB',
    detail: 'Ujian SKB berbasis CAT BKN (100 soal, 90 menit, bobot 60% dari nilai akhir integrasi) sesuai kompetensi teknis jabatan.',
    actionTip: 'Latih paket Simulasi Real SKB BPKP/Kemenkeu/CAATs Sesi 1–3 serta materi regulasi utama (SAIPI, SPIP, APBN, PBJ, SAP).',
  },
  {
    step: 11,
    id: 'pelaksanaan-skb-tambahan',
    title: 'Pelaksanaan SKB Tambahan/SKT non CAT/SKTT non CAT',
    dateLabel: '3 – 12 Apr 2027',
    startDate: '2027-04-03',
    endDate: '2027-04-12',
    phase: 'SKB',
    detail: 'Pelaksanaan SKB tambahan pada instansi yang menyelenggarakan psikotes, wawancara, tes bahasa asing, praktik kerja, atau kesehatan/kesamaptaan.',
  },
  {
    step: 12,
    id: 'pengumuman-pra-sanggah-akhir',
    title: 'Pengumuman Pra Sanggah Hasil Integrasi Akhir',
    dateLabel: '15 – 20 Apr 2027',
    startDate: '2027-04-15',
    endDate: '2027-04-20',
    phase: 'PEMBERKASAN',
    detail: 'Pengumuman hasil integrasi akhir nilai SKD (40%) dan SKB (60%) sebelum masa sanggah.',
  },
  {
    step: 13,
    id: 'masa-sanggah-akhir',
    title: 'Masa Sanggah Hasil Integrasi Akhir',
    dateLabel: '21 – 23 Apr 2027',
    startDate: '2027-04-21',
    endDate: '2027-04-23',
    phase: 'PEMBERKASAN',
    detail: 'Periode pengajuan sanggah terhadap hasil integrasi nilai akhir SKD + SKB melalui portal SSCASN.',
  },
  {
    step: 14,
    id: 'pengumuman-pasca-sanggah-akhir',
    title: 'Pengumuman Pasca Sanggah Hasil Integrasi Akhir',
    dateLabel: '29 Apr – 2 Mei 2027',
    startDate: '2027-04-29',
    endDate: '2027-05-02',
    phase: 'PEMBERKASAN',
    detail: 'Penetapan kelulusan final CPNS 2026 pasca jawaban sanggah panitia seleksi.',
  },
  {
    step: 15,
    id: 'pengisian-drh',
    title: 'Pengisian DRH',
    dateLabel: '3 – 17 Mei 2027',
    startDate: '2027-05-03',
    endDate: '2027-05-17',
    phase: 'PEMBERKASAN',
    detail: 'Pengisian Daftar Riwayat Hidup (DRH) dan unggah berkas pemberkasan usul penetapan NIP CPNS (target rampung Juni 2027).',
    actionTip: 'Siapkan SKCK, surat keterangan sehat jasmani & rohani, bebas NAPZA, dan surat pernyataan 5 poin sejak pengumuman final.',
  },
];

/**
 * Daftar instansi prioritas yang tampil pada portal resmi https://sscasn.bkn.go.id/ (Seleksi CASN Nasional 2026)
 */
export const SSCASN_2026_AGENCIES: SscasnAgencyItem[] = [
  {
    id: 'umum',
    name: 'Umum · Seluruh Instansi CPNS Nasional 2026',
    shortName: 'Umum (Nasional)',
    focusTag: 'SKD & SKB Nasional (154.052 Formasi Pusat & Daerah)',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'sscasn.bkn.go.id',
    toeflNote: 'Acuan jadwal resmi BKN berlaku umum untuk seluruh instansi peserta SSCASN 2026',
  },
  {
    id: 'bpkp',
    name: 'Badan Pengawasan Keuangan dan Pembangunan',
    shortName: 'BPKP',
    focusTag: 'Audit Intern & SPIP',
    portalUrl: 'https://rekrutmen.bpkp.go.id',
    portalLabel: 'rekrutmen.bpkp.go.id',
    toeflNote: 'Cek ketentuan TOEFL ITP/setara pada pengumuman formasi Auditor BPKP',
  },
  {
    id: 'kemenkeu',
    name: 'Kementerian Keuangan',
    shortName: 'Kemenkeu',
    focusTag: 'APBN, Perbendaharaan & Fiskal',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN & Pengumuman Kemenkeu',
    toeflNote: 'Persiapkan TOEFL ITP ≥ 450–500 sesuai syarat jabatan',
  },
  {
    id: 'kemlu',
    name: 'Kementerian Luar Negeri',
    shortName: 'Kemlu',
    focusTag: 'Diplomasi & Hubungan Internasional',
    portalUrl: 'https://e-casn.kemlu.go.id/',
    portalLabel: 'e-casn.kemlu.go.id',
    toeflNote: 'Syarat bahasa Inggris ketat (umumnya setara TOEFL ITP ≥ 550 / iBT 80)',
  },
  {
    id: 'kemenkum',
    name: 'Kementerian Hukum',
    shortName: 'Kemenkum',
    focusTag: 'Hukum & Perundang-undangan',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kemenkop',
    name: 'Kementerian Koperasi',
    shortName: 'Kemenkop',
    focusTag: 'Pengembangan Koperasi',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kementan',
    name: 'Kementerian Pertanian',
    shortName: 'Kementan',
    focusTag: 'Ketahanan Pangan Nasional',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kemendikdasmen',
    name: 'Kementerian Pendidikan Dasar dan Menengah',
    shortName: 'Kemendikdasmen',
    focusTag: 'Pendidikan Nasional',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kemenkes',
    name: 'Kementerian Kesehatan',
    shortName: 'Kemenkes',
    focusTag: 'Layanan Kesehatan Prioritas',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kemenag',
    name: 'Kementerian Agama',
    shortName: 'Kemenag',
    focusTag: 'Moderasi & Pendidikan Keagamaan',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kemenhut',
    name: 'Kementerian Kehutanan',
    shortName: 'Kemenhut',
    focusTag: 'Kehutanan & Konservasi',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kkp',
    name: 'Kementerian Kelautan dan Perikanan',
    shortName: 'KKP',
    focusTag: 'Kelautan & Perikanan',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
  {
    id: 'kemenimipas',
    name: 'Kementerian Imigrasi dan Pemasyarakatan',
    shortName: 'Kemenimipas',
    focusTag: 'Keimigrasian & Pemasyarakatan',
    portalUrl: 'https://sscasn.bkn.go.id/',
    portalLabel: 'Portal SSCASN BKN',
  },
];

/**
 * Alur Pendaftaran Resmi di Portal SSCASN BKN 2026 (dengan penyederhanaan dokumen 2026)
 */
export const SSCASN_2026_REGISTRATION_FLOW: RegistrationFlowStep[] = [
  {
    step: 1,
    id: 'flow-akun',
    title: 'Registrasi Akun SSCASN',
    summary: 'Daftar di sscasn.bkn.go.id menggunakan NIK, Nomor KK, nama lengkap sesuai KTP/ijazah, serta unggah KTP dan swafoto.',
    checklistNote: 'Cetak Kartu Informasi Akun setelah validasi Dukcapil berhasil',
  },
  {
    step: 2,
    id: 'flow-login-mfa',
    title: 'Login & Aktivasi Keamanan (MFA)',
    summary: 'Masuk memakai NIK dan kata sandi, lengkapi biodata diri, serta aktifkan autentikasi keamanan jika diminta portal.',
    checklistNote: 'Pastikan alamat domisili dan kontak email/HP aktif',
  },
  {
    step: 3,
    id: 'flow-formasi',
    title: 'Pilih 1 Instansi & 1 Formasi Jabatan',
    summary: 'Pilih jenis seleksi CPNS, instansi pusat/daerah, jenis formasi (Umum/Cumlaude/Disabilitas/Putra-Putri), pendidikan, dan jabatan.',
    checklistNote: 'Pelamar hanya diperbolehkan melamar 1 instansi dan 1 jabatan pada periode yang sama',
  },
  {
    step: 4,
    id: 'flow-berkas',
    title: 'Unggah Berkas (Penyederhanaan 2026)',
    summary: 'Tahun 2026 BKN menyederhanakan dokumen: surat lamaran dan surat pernyataan digabung dalam 1 berkas bermeterai, transkrip nilai sebagai berkas akademik utama, serta tanpa kewajiban unggah pasfoto khusus.',
    checklistNote: 'Lampirkan sertifikat TOEFL ITP/IELTS resmi jika disyaratkan instansi tujuan',
  },
  {
    step: 5,
    id: 'flow-resume',
    title: 'Periksa Resume & Finalisasi',
    summary: 'Teliti ulang seluruh isian, ejaan nama, nomor ijazah, serta pratinjau PDF sebelum menekan tombol Akhiri Pendaftaran.',
    checklistNote: 'Data yang sudah difinalisasi terkunci permanen dan tidak bisa diubah',
  },
  {
    step: 6,
    id: 'flow-kartu',
    title: 'Cetak Kartu Pendaftaran & Pantau Verifikasi',
    summary: 'Unduh Kartu Tanda Bukti Pendaftaran SSCASN dan pantau pengumuman seleksi administrasi pada 5–8 Januari 2027.',
    checklistNote: 'Siapkan sanggahan 9–11 Jan 2027 hanya jika terjadi kekeliruan verifikator',
  },
  {
    step: 7,
    id: 'flow-cat',
    title: 'Cetak Kartu Ujian & Ikuti Sesi CAT SKD/SKB',
    summary: 'Setelah lulus administrasi, unduh Kartu Peserta Ujian (27 Jan – 1 Feb 2027) untuk melihat titik lokasi dan jam sesi harian CAT.',
    checklistNote: 'Hadir 90 menit sebelum jam tes untuk registrasi PIN dan pemeriksaan identitas',
  },
];

/**
 * Standar Pembagian Sesi Harian CAT BKN (SKD 100 Menit / SKB 90 Menit)
 */
export const CAT_BKN_DAILY_SESSIONS: CatDailySession[] = [
  {
    session: 'Sesi 1',
    dayType: 'REGULAR',
    registrationTime: '06.30 – 08.00',
    examTime: '08.00 – 09.40',
    notes: 'Registrasi, penitipan barang, body checking, pemberian PIN (90 menit) + Ujian SKD 100 menit',
  },
  {
    session: 'Sesi 2',
    dayType: 'REGULAR',
    registrationTime: '09.00 – 10.30',
    examTime: '10.30 – 12.10',
    notes: 'Registrasi & pemberian PIN (90 menit) + Ujian SKD 100 menit',
  },
  {
    session: 'Sesi 3',
    dayType: 'REGULAR',
    registrationTime: '11.30 – 13.00',
    examTime: '13.00 – 14.40',
    notes: 'Registrasi & pemberian PIN (90 menit) + Ujian SKD 100 menit',
  },
  {
    session: 'Sesi 4',
    dayType: 'REGULAR',
    registrationTime: '14.00 – 15.30',
    examTime: '15.30 – 17.10',
    notes: 'Registrasi & pemberian PIN (90 menit) + Ujian SKD 100 menit',
  },
  {
    session: 'Sesi 1 (Jumat)',
    dayType: 'FRIDAY',
    registrationTime: '06.30 – 08.00',
    examTime: '08.00 – 09.40',
    notes: 'Khusus hari Jumat: selesai sebelum waktu persiapan sholat Jumat',
  },
  {
    session: 'Sesi 2 (Jumat)',
    dayType: 'FRIDAY',
    registrationTime: '13.00 – 14.30',
    examTime: '14.30 – 16.10',
    notes: 'Khusus hari Jumat: registrasi dimulai pukul 13.00 waktu setempat',
  },
];

function toDateOnlyMs(isoOrDate: string | Date): number {
  if (typeof isoOrDate === 'string') {
    const [y, m, d] = isoOrDate.split('-').map(Number);
    return Date.UTC(y, (m ?? 1) - 1, d ?? 1);
  }
  return Date.UTC(isoOrDate.getFullYear(), isoOrDate.getMonth(), isoOrDate.getDate());
}

export function getStageStatus(
  stage: Pick<SscasnTimelineStage, 'startDate' | 'endDate'>,
  now: Date = new Date()
): TimelineStageStatus {
  const todayMs = toDateOnlyMs(now);
  const startMs = toDateOnlyMs(stage.startDate);
  const endMs = toDateOnlyMs(stage.endDate);
  if (todayMs > endMs) return 'DONE';
  if (todayMs >= startMs && todayMs <= endMs) return 'ACTIVE';
  return 'UPCOMING';
}

export function getDaysUntil(targetIsoDate: string, now: Date = new Date()): number {
  const diffMs = toDateOnlyMs(targetIsoDate) - toDateOnlyMs(now);
  return Math.round(diffMs / 86_400_000);
}

export function getActiveAndNextStages(now: Date = new Date()): {
  activeStages: SscasnTimelineStage[];
  nextStage: SscasnTimelineStage | null;
  completedCount: number;
} {
  const activeStages: SscasnTimelineStage[] = [];
  let nextStage: SscasnTimelineStage | null = null;
  let completedCount = 0;

  for (const stage of SSCASN_2026_STAGES) {
    const st = getStageStatus(stage, now);
    if (st === 'DONE') completedCount += 1;
    else if (st === 'ACTIVE') activeStages.push(stage);
    else if (!nextStage) nextStage = stage;
  }

  return { activeStages, nextStage, completedCount };
}
