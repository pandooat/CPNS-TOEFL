export type TightnessLevel = 'PELUANG_BESAR' | 'SEDANG' | 'KETAT' | 'SANGAT_KETAT';

export interface CpnsFormationPreset {
  id: string;
  agency: string;
  agencyShort: string;
  roleTitle: string;
  locationNote: string;
  quota: number;
  estimatedApplicants: number;
  competingMajorsCount: number;
  salaryRange: string;
  skbFormat: string;
  hasExtraSkb: boolean;
  toeflMinScore?: number;
  mentorNote: string;
}

export const CPNS_2026_FORMATIONS: CpnsFormationPreset[] = [
  {
    id: 'kemenkum-paten',
    agency: 'Kementerian Hukum (Kemenkum)',
    agencyShort: 'Kemenkum',
    roleTitle: 'Pemeriksa Paten Ahli Pertama (DJKI)',
    locationNote: '100% Jakarta Pusat (unit terpusat)',
    quota: 38,
    estimatedApplicants: 460,
    competingMajorsCount: 30,
    salaryRange: 'Rp7,38 – 9,17 jt',
    skbFormat: 'SKB CAT BKN + Wawancara',
    hasExtraSkb: true,
    toeflMinScore: 450,
    mentorNote:
      'Kuota lebar (batas 3x = 114 peserta lolos SKB), penempatan pasti Jakarta Pusat, dan kisaran gaji kompetitif.',
  },
  {
    id: 'kkp-pembina-mutu',
    agency: 'Kementerian Kelautan dan Perikanan (KKP)',
    agencyShort: 'KKP',
    roleTitle: 'Pembina Mutu Hasil Kelautan & Perikanan (Dit. Pengolahan)',
    locationNote: '100% Jakarta Pusat (Ditjen PDSPKP)',
    quota: 10,
    estimatedApplicants: 48,
    competingMajorsCount: 3,
    salaryRange: 'Rp8,00 – 8,50 jt',
    skbFormat: 'SKB CAT BKN 100%',
    hasExtraSkb: false,
    mentorNote:
      'Hidden gem peluang lolos 1x tes tertinggi: hanya ~3 prodi pesaing se-Indonesia dan materi SKB sangat linear.',
  },
  {
    id: 'kkp-inspektur-mutu',
    agency: 'Kementerian Kelautan dan Perikanan (KKP)',
    agencyShort: 'KKP',
    roleTitle: 'Inspektur Mutu Hasil Perikanan Ahli Pertama',
    locationNote: 'Unit Induk Pusat + potensi UPT daerah',
    quota: 99,
    estimatedApplicants: 520,
    competingMajorsCount: 35,
    salaryRange: 'Rp8,00 – 8,50 jt',
    skbFormat: 'SKB CAT BKN 100%',
    hasExtraSkb: false,
    mentorNote:
      'Kuota sangat besar (297 peserta lanjut ke SKB). Wajib cek rincian unit penempatan pada PDF pengumuman KKP.',
  },
  {
    id: 'bgn-analis-kebijakan',
    agency: 'Badan Gizi Nasional (BGN)',
    agencyShort: 'BGN',
    roleTitle: 'Analis Kebijakan Ahli Pertama',
    locationNote: '100% Pusat Jakarta (6 Direktorat)',
    quota: 20,
    estimatedApplicants: 210,
    competingMajorsCount: 12,
    salaryRange: 'Rp6,90 – 8,73 jt',
    skbFormat: 'SKB CAT BKN + Wawancara',
    hasExtraSkb: true,
    mentorNote:
      'Prodi pesaing relatif sempit (9–13 prodi), 100% pusat Jakarta, dan tersedia jalur Cumlaude.',
  },
  {
    id: 'bgn-penelaah-teknis',
    agency: 'Badan Gizi Nasional (BGN)',
    agencyShort: 'BGN',
    roleTitle: 'Penelaah Teknis Kebijakan (Pusat & KPPG Jawa)',
    locationNote: 'Jakarta (36) + KPPG Jawa (12) + Dekat Jawa (14)',
    quota: 62,
    estimatedApplicants: 680,
    competingMajorsCount: 16,
    salaryRange: 'Rp6,36 – 7,70 jt',
    skbFormat: 'SKB CAT BKN 100%',
    hasExtraSkb: false,
    mentorNote:
      'Paling fleksibel jika ingin penempatan Jawa non-Jakarta. Pilih unit pusat (4 kuota/unit) daripada unit 1 kuota agar batas SKB lebih aman.',
  },
  {
    id: 'bpkp-auditor',
    agency: 'Badan Pengawasan Keuangan dan Pembangunan (BPKP)',
    agencyShort: 'BPKP',
    roleTitle: 'Auditor Ahli Pertama',
    locationNote: 'Pusat & Perwakilan Provinsi seluruh RI',
    quota: 25,
    estimatedApplicants: 620,
    competingMajorsCount: 28,
    salaryRange: 'Rp7,20 – 9,40 jt',
    skbFormat: 'SKB CAT BKN (SAIPI, SPIP, CAATs) + Psikotes',
    hasExtraSkb: true,
    toeflMinScore: 450,
    mentorNote:
      'Instansi favorit pengawasan intern. Kuasai 5 unsur SPIP, SAIPI, dan analisis data audit (CAATs) sejak awal.',
  },
  {
    id: 'kemenkeu-analis-apbn',
    agency: 'Kementerian Keuangan (Kemenkeu)',
    agencyShort: 'Kemenkeu',
    roleTitle: 'Analis Keuangan Negara / Pengelola APBN',
    locationNote: 'Pusat Jakarta & Kanwil DJPb / DJP',
    quota: 18,
    estimatedApplicants: 580,
    competingMajorsCount: 32,
    salaryRange: 'Rp8,50 – 12,00 jt',
    skbFormat: 'SKB CAT + Psikotes + Wawancara + Kesehatan',
    hasExtraSkb: true,
    toeflMinScore: 500,
    mentorNote:
      'Peminat tinggi dengan skor SKD kompetitif (445+). Wajib siapkan sertifikat TOEFL ITP ≥ 500 dan materi Keuangan Negara/PBJ.',
  },
  {
    id: 'kemenimipas-imigrasi',
    agency: 'Kementerian Imigrasi dan Pemasyarakatan (Kemenimipas)',
    agencyShort: 'Kemenimipas',
    roleTitle: 'Analis & Pemeriksa Keimigrasian Ahli Pertama',
    locationNote: 'Pusat & Kantor Imigrasi seluruh RI',
    quota: 40,
    estimatedApplicants: 1120,
    competingMajorsCount: 45,
    salaryRange: 'Rp6,80 – 8,60 jt',
    skbFormat: 'SKB CAT + Kesamaptaan + Wawancara + TOEFL',
    hasExtraSkb: true,
    toeflMinScore: 450,
    mentorNote:
      'Peminat besar dan memiliki tahap kesamaptaan/fisik serta syarat bahasa Inggris. Siapkan fisik & wawancara minimal 4 minggu sebelum SKB.',
  },
  {
    id: 'kemlu-diplomat',
    agency: 'Kementerian Luar Negeri (Kemlu)',
    agencyShort: 'Kemlu',
    roleTitle: 'Diplomat Ahli Pertama',
    locationNote: 'Jakarta Pusat & Perwakilan RI Luar Negeri',
    quota: 12,
    estimatedApplicants: 780,
    competingMajorsCount: 55,
    salaryRange: 'Rp7,80 – 10,50 jt',
    skbFormat: 'SKB Substansi + Bahasa Asing + Wawancara Panel',
    hasExtraSkb: true,
    toeflMinScore: 550,
    mentorNote:
      'Salah satu formasi paling selektif secara nasional. Syarat TOEFL ITP ≥ 550 / IELTS ≥ 6.5 dan penguasaan isu diplomasi global mutlak.',
  },
  {
    id: 'kejagung-jaksa',
    agency: 'Kejaksaan Agung RI (Kejagung)',
    agencyShort: 'Kejagung',
    roleTitle: 'Calon Jaksa / Pranata Komputer Ahli Pertama',
    locationNote: 'Kejagung Pusat & Kejati/Kejari RI',
    quota: 30,
    estimatedApplicants: 900,
    competingMajorsCount: 38,
    salaryRange: 'Rp7,00 – 9,20 jt',
    skbFormat: 'SKB CAT + Psikotes + Kesehatan + Wawancara',
    hasExtraSkb: true,
    toeflMinScore: 450,
    mentorNote:
      'Seleksi multi-tahap dengan peminat tinggi. Kunci skor SKD aman ≥ 445 agar tidak tergeser pada kuota 3x formasi.',
  },
  {
    id: 'bps-statistisi',
    agency: 'Badan Pusat Statistik (BPS)',
    agencyShort: 'BPS',
    roleTitle: 'Statistisi / Pranata Komputer Ahli Pertama',
    locationNote: 'Pusat & BPS Kabupaten/Kota (7.285 kuota nasional)',
    quota: 55,
    estimatedApplicants: 540,
    competingMajorsCount: 18,
    salaryRange: 'Rp6,50 – 8,20 jt',
    skbFormat: 'SKB CAT BKN 100%',
    hasExtraSkb: false,
    mentorNote:
      'Kuota nasional sangat lebar dan SKB 100% CAT BKN. Cocok bagi pelamar berlatar belakang data, statistika, atau komputasi.',
  },
  {
    id: 'kemenkes-nakes',
    agency: 'Kementerian Kesehatan (Kemenkes)',
    agencyShort: 'Kemenkes',
    roleTitle: 'Administrator Kesehatan / Tenaga Laboratorium',
    locationNote: 'RS Vertikal & UPT Kemenkes (13.362 kuota)',
    quota: 45,
    estimatedApplicants: 410,
    competingMajorsCount: 15,
    salaryRange: 'Rp6,40 – 8,50 jt',
    skbFormat: 'SKB CAT BKN 100%',
    hasExtraSkb: false,
    mentorNote:
      'Kuota besar dengan syarat kualifikasi teknis/STR spesifik sehingga persaingan prodi lebih terukur.',
  },
  {
    id: 'kemdiktisaintek-dosen',
    agency: 'Kemdiktisaintek (PTN Nasional)',
    agencyShort: 'Kemdiktisaintek',
    roleTitle: 'Dosen Asisten Ahli (S-2 / S-3)',
    locationNote: 'PTN seluruh Indonesia (26.614 kuota)',
    quota: 80,
    estimatedApplicants: 420,
    competingMajorsCount: 8,
    salaryRange: 'Rp6,20 – 8,80 jt',
    skbFormat: 'SKB CAT + Microteaching + Wawancara',
    hasExtraSkb: true,
    toeflMinScore: 500,
    mentorNote:
      'Alokasi terbesar kedua nasional dengan syarat S-2 spesifik prodi. Pastikan kesiapan microteaching dan riset.',
  },
  {
    id: 'kemenhut-arsiparis',
    agency: 'Kementerian Kehutanan (Kemenhut)',
    agencyShort: 'Kemenhut',
    roleTitle: 'Arsiparis Ahli Pertama (Terbuka ~350 Prodi)',
    locationNote: 'Pusat Jakarta (34) + Jawa (8) + Dekat Jawa (5)',
    quota: 7,
    estimatedApplicants: 560,
    competingMajorsCount: 350,
    salaryRange: 'Rp2,79 – 8,00 jt',
    skbFormat: 'SKB CAT BKN 100%',
    hasExtraSkb: false,
    mentorNote:
      'Waspada jebakan rasio keketatan! Meskipun total kuota nasional besar, jabatan ini dibuka untuk ~350 prodi S-1 sehingga pelamar membludak.',
  },
  {
    id: 'bkkbn-penata-kb',
    agency: 'Kemendukbangga / BKKBN',
    agencyShort: 'BKKBN',
    roleTitle: 'Penata Kependudukan & KB Ahli Pertama',
    locationNote: 'Pusat Jakarta (1 kuota/unit) & Perwakilan',
    quota: 1,
    estimatedApplicants: 135,
    competingMajorsCount: 94,
    salaryRange: 'Rp2,79 – 9,02 jt',
    skbFormat: 'SKB CAT BKN 100%',
    hasExtraSkb: false,
    mentorNote:
      'Sangat berisiko tinggi: kuota hanya 1 kursi per unit dengan ~94 prodi pesaing (hanya 3 orang lolos SKB).',
  },
];
