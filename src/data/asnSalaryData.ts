export type AsnStatus = 'CPNS' | 'PNS' | 'PPPK';

export interface GradeSalarySpec {
  code: string;
  groupNum: 1 | 2 | 3 | 4; // Used for Tunjangan Umum mapping (Perpres 12/2006)
  label: string;
  eduHint: string;
  minMkg: number;
  maxMkg: number;
  minSalary: number;
  maxSalary: number;
}

/**
 * Tabel Gaji Pokok PNS (PP Nomor 5 Tahun 2024) — 17 Golongan (I/a – IV/e)
 * Kenaikan berkala setiap 2 tahun MKG mengikuti skala geometris resmi PP 5/2024.
 */
export const PNS_GRADES_PP5_2024: readonly GradeSalarySpec[] = [
  { code: 'I/a', groupNum: 1, label: 'I/a · Juru Muda', eduHint: 'SD sederajat', minMkg: 0, maxMkg: 26, minSalary: 1_685_700, maxSalary: 2_522_600 },
  { code: 'I/b', groupNum: 1, label: 'I/b · Juru Muda Tk. I', eduHint: 'SMP sederajat', minMkg: 0, maxMkg: 27, minSalary: 1_840_800, maxSalary: 2_670_700 },
  { code: 'I/c', groupNum: 1, label: 'I/c · Juru', eduHint: 'SMP sederajat', minMkg: 0, maxMkg: 27, minSalary: 1_918_700, maxSalary: 2_783_700 },
  { code: 'I/d', groupNum: 1, label: 'I/d · Juru Tk. I', eduHint: 'SMP sederajat', minMkg: 0, maxMkg: 27, minSalary: 1_999_900, maxSalary: 2_901_400 },
  { code: 'II/a', groupNum: 2, label: 'II/a · Pengatur Muda', eduHint: 'SLTA / SMA / SMK', minMkg: 0, maxMkg: 33, minSalary: 2_184_000, maxSalary: 3_643_400 },
  { code: 'II/b', groupNum: 2, label: 'II/b · Pengatur Muda Tk. I', eduHint: 'D-II', minMkg: 0, maxMkg: 33, minSalary: 2_385_000, maxSalary: 3_797_500 },
  { code: 'II/c', groupNum: 2, label: 'II/c · Pengatur', eduHint: 'D-III', minMkg: 0, maxMkg: 33, minSalary: 2_485_900, maxSalary: 3_958_200 },
  { code: 'II/d', groupNum: 2, label: 'II/d · Pengatur Tk. I', eduHint: 'D-III lanjutan', minMkg: 0, maxMkg: 33, minSalary: 2_591_100, maxSalary: 4_125_600 },
  { code: 'III/a', groupNum: 3, label: 'III/a · Penata Muda', eduHint: 'S-1 / D-IV', minMkg: 0, maxMkg: 32, minSalary: 2_785_700, maxSalary: 4_575_200 },
  { code: 'III/b', groupNum: 3, label: 'III/b · Penata Muda Tk. I', eduHint: 'S-2 / Dokter / Apoteker', minMkg: 0, maxMkg: 32, minSalary: 2_903_600, maxSalary: 4_768_800 },
  { code: 'III/c', groupNum: 3, label: 'III/c · Penata', eduHint: 'S-3 / Doktor', minMkg: 0, maxMkg: 32, minSalary: 3_026_400, maxSalary: 4_970_500 },
  { code: 'III/d', groupNum: 3, label: 'III/d · Penata Tk. I', eduHint: 'Penata senior', minMkg: 0, maxMkg: 32, minSalary: 3_154_400, maxSalary: 5_180_700 },
  { code: 'IV/a', groupNum: 4, label: 'IV/a · Pembina', eduHint: 'Pembina', minMkg: 0, maxMkg: 32, minSalary: 3_287_800, maxSalary: 5_399_900 },
  { code: 'IV/b', groupNum: 4, label: 'IV/b · Pembina Tk. I', eduHint: 'Pembina Tk. I', minMkg: 0, maxMkg: 32, minSalary: 3_426_900, maxSalary: 5_628_300 },
  { code: 'IV/c', groupNum: 4, label: 'IV/c · Pembina Utama Muda', eduHint: 'Pembina Utama Muda', minMkg: 0, maxMkg: 32, minSalary: 3_571_900, maxSalary: 5_866_400 },
  { code: 'IV/d', groupNum: 4, label: 'IV/d · Pembina Utama Madya', eduHint: 'Pembina Utama Madya', minMkg: 0, maxMkg: 32, minSalary: 3_723_000, maxSalary: 6_114_500 },
  { code: 'IV/e', groupNum: 4, label: 'IV/e · Pembina Utama', eduHint: 'Pembina Utama', minMkg: 0, maxMkg: 32, minSalary: 3_880_400, maxSalary: 6_373_200 },
] as const;

/**
 * Tabel Gaji Pokok PPPK (Perpres Nomor 11 Tahun 2024) — 17 Golongan (I – XVII)
 */
export const PPPK_GRADES_PERPRES11_2024: readonly GradeSalarySpec[] = [
  { code: 'I', groupNum: 1, label: 'Golongan I', eduHint: 'SD sederajat', minMkg: 0, maxMkg: 26, minSalary: 1_938_500, maxSalary: 2_900_900 },
  { code: 'II', groupNum: 1, label: 'Golongan II', eduHint: 'SMP sederajat', minMkg: 0, maxMkg: 27, minSalary: 2_116_900, maxSalary: 3_071_200 },
  { code: 'III', groupNum: 1, label: 'Golongan III', eduHint: 'SMP lanjutan', minMkg: 0, maxMkg: 27, minSalary: 2_206_500, maxSalary: 3_201_200 },
  { code: 'IV', groupNum: 1, label: 'Golongan IV', eduHint: 'SMP senior', minMkg: 0, maxMkg: 27, minSalary: 2_299_800, maxSalary: 3_336_600 },
  { code: 'V', groupNum: 2, label: 'Golongan V', eduHint: 'SLTA / SMA / D-I', minMkg: 0, maxMkg: 33, minSalary: 2_511_500, maxSalary: 4_189_900 },
  { code: 'VI', groupNum: 2, label: 'Golongan VI', eduHint: 'D-II', minMkg: 0, maxMkg: 33, minSalary: 2_742_800, maxSalary: 4_367_100 },
  { code: 'VII', groupNum: 2, label: 'Golongan VII', eduHint: 'D-III', minMkg: 0, maxMkg: 33, minSalary: 2_858_800, maxSalary: 4_551_800 },
  { code: 'VIII', groupNum: 2, label: 'Golongan VIII', eduHint: 'D-III lanjutan', minMkg: 0, maxMkg: 33, minSalary: 2_979_700, maxSalary: 4_744_400 },
  { code: 'IX', groupNum: 3, label: 'Golongan IX', eduHint: 'S-1 / D-IV', minMkg: 0, maxMkg: 32, minSalary: 3_203_600, maxSalary: 5_261_500 },
  { code: 'X', groupNum: 3, label: 'Golongan X', eduHint: 'S-2 / Profesi', minMkg: 0, maxMkg: 32, minSalary: 3_339_100, maxSalary: 5_484_000 },
  { code: 'XI', groupNum: 3, label: 'Golongan XI', eduHint: 'S-3 / Doktor', minMkg: 0, maxMkg: 32, minSalary: 3_480_300, maxSalary: 5_716_000 },
  { code: 'XII', groupNum: 3, label: 'Golongan XII', eduHint: 'Ahli Madya', minMkg: 0, maxMkg: 32, minSalary: 3_627_500, maxSalary: 5_957_800 },
  { code: 'XIII', groupNum: 4, label: 'Golongan XIII', eduHint: 'Ahli Madya II', minMkg: 0, maxMkg: 32, minSalary: 3_781_000, maxSalary: 6_209_800 },
  { code: 'XIV', groupNum: 4, label: 'Golongan XIV', eduHint: 'Ahli Utama I', minMkg: 0, maxMkg: 32, minSalary: 3_940_900, maxSalary: 6_472_500 },
  { code: 'XV', groupNum: 4, label: 'Golongan XV', eduHint: 'Ahli Utama II', minMkg: 0, maxMkg: 32, minSalary: 4_107_600, maxSalary: 6_746_200 },
  { code: 'XVI', groupNum: 4, label: 'Golongan XVI', eduHint: 'Ahli Utama III', minMkg: 0, maxMkg: 32, minSalary: 4_281_400, maxSalary: 7_031_600 },
  { code: 'XVII', groupNum: 4, label: 'Golongan XVII', eduHint: 'Ahli Utama IV', minMkg: 0, maxMkg: 32, minSalary: 4_462_500, maxSalary: 7_329_000 },
] as const;

/** Tunjangan Umum per Golongan (Perpres 12/2006) */
export const TUNJANGAN_UMUM_BY_GROUP: Record<1 | 2 | 3 | 4, number> = {
  1: 175_000,
  2: 180_000,
  3: 185_000,
  4: 190_000,
};

/** Tunjangan Pangan / Beras per jiwa (PER-3/PB/2015: 10 kg × Rp7.242) */
export const TUNJANGAN_PANGAN_PER_JIWA = 72_420;

/** Batas atas basis perhitungan Iuran JKN 1% (Perpres 64/2020) */
export const JKN_MAX_BASIS = 12_000_000;

export interface FunctionalAllowancePreset {
  id: string;
  label: string;
  amount: number;
  basis: string;
}

export const FUNCTIONAL_ALLOWANCE_PRESETS: readonly FunctionalAllowancePreset[] = [
  { id: 'none', label: 'Tidak ada (pakai Tunjangan Umum)', amount: 0, basis: 'Perpres 12/2006' },
  { id: 'pelaksana-terampil', label: 'Fungsional Terampil / Pemula (umum)', amount: 360_000, basis: 'Rata-rata Perpres JF Terampil' },
  { id: 'ahli-pertama-umum', label: 'Ahli Pertama (Pranata Komputer / Arsiparis / Analis)', amount: 540_000, basis: 'Perpres JF Ahli Pertama' },
  { id: 'auditor-pertama', label: 'Auditor / Pemeriksa Ahli Pertama', amount: 540_000, basis: 'Perpres 5/2014 & penyesuaian JF' },
  { id: 'statistisi-pertama', label: 'Statistisi / Perencana Ahli Pertama', amount: 540_000, basis: 'Perpres JF Statistisi/Perencana' },
  { id: 'dokter-pertama', label: 'Dokter / Dokter Gigi Ahli Pertama', amount: 540_000, basis: 'Perpres 54/2007 (JF Kesehatan)' },
  { id: 'dosen-asisten', label: 'Dosen Asisten Ahli', amount: 375_000, basis: 'Perpres 65/2007 (Tunj. Dosen)' },
  { id: 'ahli-muda', label: 'Fungsional Ahli Muda (umum)', amount: 1_100_000, basis: 'Rata-rata Perpres JF Ahli Muda' },
] as const;

export interface TukinAgencySpec {
  id: string;
  name: string;
  shortName: string;
  regulation: string;
  cpnsDefaultPct: 80 | 100 | null; // null = belum tertulis eksplisit di Perpres
  cpnsNote: string;
  /** Nominal Tukin penuh untuk Kelas Jabatan 1 sampai 17 */
  classes: Record<number, number>;
}

/**
 * Standar 5 Band Tukin Nasional (Perpres resmi instansi pusat RI)
 * Setiap instansi dipetakan ke skala Perpres masing-masing yang berlaku per 2026.
 */
const TUKIN_BAND_STANDARD_2018: Record<number, number> = {
  1: 2_531_250, 2: 2_708_250, 3: 2_898_000, 4: 2_985_000, 5: 3_134_250,
  6: 3_510_400, 7: 3_915_950, 8: 4_595_150, 9: 5_079_200, 10: 5_979_200,
  11: 8_757_600, 12: 9_896_000, 13: 10_936_000, 14: 17_064_000, 15: 19_280_000,
  16: 27_577_500, 17: 33_240_000,
};

const TUKIN_BAND_MID_70: Record<number, number> = {
  1: 1_968_000, 2: 2_089_000, 3: 2_216_000, 4: 2_350_000, 5: 2_493_000,
  6: 2_702_000, 7: 2_928_000, 8: 3_319_000, 9: 3_781_000, 10: 4_551_000,
  11: 5_183_000, 12: 7_271_000, 13: 8_562_000, 14: 11_670_000, 15: 14_721_000,
  16: 20_695_000, 17: 29_085_000,
};

const TUKIN_BAND_KEMENKEU_NON_DJP: Record<number, number> = {
  1: 2_575_000, 2: 3_154_000, 3: 3_980_000, 4: 4_179_000, 5: 4_388_000,
  6: 4_837_000, 7: 5_362_000, 8: 6_349_000, 9: 7_474_000, 10: 8_457_500,
  11: 10_947_000, 12: 12_370_000, 13: 13_670_000, 14: 21_330_000, 15: 24_100_000,
  16: 32_540_000, 17: 46_950_000,
};

const TUKIN_BAND_DJP: Record<number, number> = {
  1: 5_361_800, 2: 5_361_800, 3: 5_361_800, 4: 5_361_800, 5: 6_470_100,
  6: 7_673_375, 7: 12_316_500, 8: 13_320_562, 9: 15_417_937, 10: 17_662_187,
  11: 21_567_900, 12: 25_162_550, 13: 28_757_200, 14: 37_219_800, 15: 42_058_000,
  16: 46_478_000, 17: 51_830_000,
};

const TUKIN_BAND_BPK: Record<number, number> = {
  1: 1_540_000, 2: 2_000_000, 3: 2_460_000, 4: 2_740_000, 5: 3_570_000,
  6: 4_400_000, 7: 5_870_000, 8: 7_340_000, 9: 8_810_000, 10: 10_760_000,
  11: 12_710_000, 12: 15_110_000, 13: 17_510_000, 14: 22_280_000, 15: 27_050_000,
  16: 34_290_000, 17: 41_550_000,
};

const TUKIN_BAND_BPKP_2023: Record<number, number> = {
  1: 2_575_000, 2: 3_154_000, 3: 3_980_000, 4: 4_179_000, 5: 4_388_000,
  6: 4_837_000, 7: 5_362_000, 8: 6_349_000, 9: 7_474_000, 10: 8_457_500,
  11: 10_947_000, 12: 12_370_000, 13: 13_670_000, 14: 21_330_000, 15: 24_100_000,
  16: 32_540_000, 17: 41_550_000,
};

const TUKIN_BAND_HIGH_2023: Record<number, number> = {
  1: 2_531_250, 2: 2_708_250, 3: 2_898_000, 4: 2_985_000, 5: 3_134_250,
  6: 3_510_400, 7: 3_915_950, 8: 4_595_150, 9: 5_079_200, 10: 5_979_200,
  11: 8_757_600, 12: 9_896_000, 13: 10_936_000, 14: 17_064_000, 15: 19_280_000,
  16: 27_577_500, 17: 33_240_000,
};

const TUKIN_BAND_MA: Record<number, number> = {
  1: 1_938_000, 2: 2_089_000, 3: 2_350_000, 4: 2_610_000, 5: 3_134_250,
  6: 3_510_400, 7: 3_915_950, 8: 4_595_150, 9: 5_079_200, 10: 5_979_200,
  11: 8_757_600, 12: 9_896_000, 13: 10_936_000, 14: 17_064_000, 15: 19_280_000,
  16: 27_577_500, 17: 37_560_000,
};

/**
 * 30 Instansi Pusat Prioritas CPNS 2026 beserta dasar Perpres Tukin resmi.
 */
export const TUKIN_AGENCIES: readonly TukinAgencySpec[] = [
  {
    id: 'kemenhut',
    name: 'Kementerian Kehutanan',
    shortName: 'Kemenhut',
    regulation: 'Perpres 18/2023 (tukin sektor LHK/Kehutanan)',
    cpnsDefaultPct: null,
    cpnsNote: 'Persentase tukin CPNS di Kementerian Kehutanan belum ditemukan di dokumen resmi, jadi default dihitung penuh (kamu bisa ubah ke 80%).',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenkeu-djp',
    name: 'Kementerian Keuangan — DJP (Pajak)',
    shortName: 'Kemenkeu (DJP)',
    regulation: 'Perpres 37/2015 tentang Tunjangan Kinerja Pegawai DJP',
    cpnsDefaultPct: 80,
    cpnsNote: 'Di lingkungan Kemenkeu/DJP, CPNS umumnya menerima 80% tukin kelas jabatannya sesuai PMK tukin.',
    classes: TUKIN_BAND_DJP,
  },
  {
    id: 'kemenkeu',
    name: 'Kementerian Keuangan (Non-DJP / DJBC / DJA / DJPB)',
    shortName: 'Kemenkeu',
    regulation: 'Perpres 156/2014 tentang Tunjangan Kinerja Kemenkeu',
    cpnsDefaultPct: 80,
    cpnsNote: 'CPNS Kemenkeu umumnya menerima 80% tukin selama masa percobaan sebelum diangkat PNS.',
    classes: TUKIN_BAND_KEMENKEU_NON_DJP,
  },
  {
    id: 'bpk',
    name: 'Badan Pemeriksa Keuangan (BPK RI)',
    shortName: 'BPK RI',
    regulation: 'Perpres 188/2014 tentang Tunjangan Kinerja Pegawai BPK',
    cpnsDefaultPct: 80,
    cpnsNote: 'CPNS BPK lazimnya menerima 80% tukin hingga pengangkatan penuh sebagai PNS.',
    classes: TUKIN_BAND_BPK,
  },
  {
    id: 'bpkp',
    name: 'Badan Pengawasan Keuangan dan Pembangunan (BPKP)',
    shortName: 'BPKP',
    regulation: 'Perpres 112/2023 tentang Tunjangan Kinerja Pegawai BPKP',
    cpnsDefaultPct: 80,
    cpnsNote: 'Tukin BPKP mengalami kenaikan signifikan di Perpres 112/2023; CPNS umumnya menerima 80%.',
    classes: TUKIN_BAND_BPKP_2023,
  },
  {
    id: 'kemenkum',
    name: 'Kementerian Hukum (Kemenkum)',
    shortName: 'Kemenkum',
    regulation: 'Perpres 130/2017 (eks Kemenkumham)',
    cpnsDefaultPct: 80,
    cpnsNote: 'Berdasarkan ketentuan teknis kepegawaian, CPNS umumnya menerima 80% tukin kelas jabatannya.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenimipas',
    name: 'Kementerian Imigrasi dan Pemasyarakatan (Kemenimipas)',
    shortName: 'Kemenimipas',
    regulation: 'Perpres 130/2017 (penyesuaian pasca-pemekaran)',
    cpnsDefaultPct: 80,
    cpnsNote: 'Untuk Penjaga Tahanan / Pemeriksa Keimigrasian Pemula (SLTA), kelas jabatan awal lazimnya Kelas 5.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenkes',
    name: 'Kementerian Kesehatan (Kemenkes)',
    shortName: 'Kemenkes',
    regulation: 'Perpres 138/2018 tentang Tunjangan Kinerja Kemenkes',
    cpnsDefaultPct: 80,
    cpnsNote: 'Pegawai BLU/RS vertikal dapat memiliki skema remunerasi BLU tersendiri di luar tukin reguler.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenag',
    name: 'Kementerian Agama (Kemenag)',
    shortName: 'Kemenag',
    regulation: 'Perpres 130/2018 tentang Tunjangan Kinerja Kemenag',
    cpnsDefaultPct: 80,
    cpnsNote: 'Guru/Dosen bersertifikasi profesi mengikuti aturan penyelarasan TPG/serdos dengan tukin.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'bps',
    name: 'Badan Pusat Statistik (BPS)',
    shortName: 'BPS',
    regulation: 'Perpres 150/2018 tentang Tunjangan Kinerja Pegawai BPS',
    cpnsDefaultPct: 80,
    cpnsNote: 'Statistisi Ahli Pertama umumnya menempati Kelas Jabatan 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'ma',
    name: 'Mahkamah Agung RI',
    shortName: 'Mahkamah Agung',
    regulation: 'Perpres 8/2020 tentang Tunjangan Kinerja Pegawai MA',
    cpnsDefaultPct: 80,
    cpnsNote: 'Jabatan Hakim memiliki ketentuan tunjangan jabatan hakim tersendiri di luar tukin staf.',
    classes: TUKIN_BAND_MA,
  },
  {
    id: 'kejaksaan',
    name: 'Kejaksaan Republik Indonesia',
    shortName: 'Kejaksaan RI',
    regulation: 'Perpres 29/2020 tentang Tunjangan Kinerja Kejaksaan RI',
    cpnsDefaultPct: 80,
    cpnsNote: 'Calon Jaksa (S-1 Hukum) umumnya Kelas 7–8; Pengawal Tahanan (SLTA) umumnya Kelas 5.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemlu',
    name: 'Kementerian Luar Negeri (Kemlu)',
    shortName: 'Kemlu',
    regulation: 'Perpres 105/2023 tentang Tunjangan Kinerja Kemlu',
    cpnsDefaultPct: 80,
    cpnsNote: 'Saat penugasan di Perwakilan RI luar negeri berlaku komponen Tunjangan Penghidupan Luar Negeri (TPLN).',
    classes: TUKIN_BAND_HIGH_2023,
  },
  {
    id: 'kemdiktisaintek',
    name: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi',
    shortName: 'Kemdiktisaintek',
    regulation: 'Perpres 136/2018 (tukin sektor Dikti)',
    cpnsDefaultPct: 80,
    cpnsNote: 'Dosen PTN mengikuti ketentuan tukin/remunerasi BLU/PTNBH masing-masing kampus.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemendikdasmen',
    name: 'Kementerian Pendidikan Dasar dan Menengah',
    shortName: 'Kemendikdasmen',
    regulation: 'Perpres 136/2018 (tukin sektor Dikdasmen)',
    cpnsDefaultPct: 80,
    cpnsNote: 'Guru ASN di daerah menerima TPG/TPP sesuai pemerintah daerah pembina.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kkp',
    name: 'Kementerian Kelautan dan Perikanan (KKP)',
    shortName: 'KKP',
    regulation: 'Perpres 115/2018 tentang Tunjangan Kinerja KKP',
    cpnsDefaultPct: 80,
    cpnsNote: 'CPNS KKP umumnya menerima 80% tukin selama masa percobaan.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'bkn',
    name: 'Badan Kepegawaian Negara (BKN)',
    shortName: 'BKN',
    regulation: 'Perpres 107/2018 tentang Tunjangan Kinerja Pegawai BKN',
    cpnsDefaultPct: 80,
    cpnsNote: 'Analis SDM Aparatur / Pranata Komputer Ahli Pertama umumnya berada di Kelas 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'bgn',
    name: 'Badan Gizi Nasional (BGN)',
    shortName: 'BGN',
    regulation: 'Acuan band tukin lembaga pusat setara (Perpres 2025/2026)',
    cpnsDefaultPct: null,
    cpnsNote: 'BGN adalah lembaga baru prioritas 2026; angka mengacu band tukin lembaga pusat standar hingga Perpres spesifik terbit.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'polri',
    name: 'Kepolisian Negara RI (PNS Polri)',
    shortName: 'PNS Polri',
    regulation: 'Perpres 103/2018 tentang Tunjangan Kinerja Pegawai Polri',
    cpnsDefaultPct: 80,
    cpnsNote: 'Berlaku untuk PNS sipil di lingkungan Kepolisian Negara RI.',
    classes: TUKIN_BAND_MID_70,
  },
  {
    id: 'bin',
    name: 'Badan Intelijen Negara (BIN)',
    shortName: 'BIN',
    regulation: 'Perpres 132/2018 tentang Tunjangan Kinerja Pegawai BIN',
    cpnsDefaultPct: 80,
    cpnsNote: 'Agen Intelijen Ahli Pertama umumnya menempati Kelas Jabatan 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenpanrb',
    name: 'Kementerian PANRB',
    shortName: 'KemenPANRB',
    regulation: 'Perpres 120/2018 & penyesuaian RB 100%',
    cpnsDefaultPct: 80,
    cpnsNote: 'KemenPANRB termasuk instansi dengan indeks reformasi birokrasi tertinggi.',
    classes: TUKIN_BAND_BPKP_2023,
  },
  {
    id: 'komdigi',
    name: 'Kementerian Komunikasi dan Digital (Komdigi)',
    shortName: 'Komdigi',
    regulation: 'Perpres 110/2018 (eks Kominfo)',
    cpnsDefaultPct: 80,
    cpnsNote: 'Pranata Humas & Pranata Komputer Ahli Pertama umumnya di Kelas 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kementan',
    name: 'Kementerian Pertanian (Kementan)',
    shortName: 'Kementan',
    regulation: 'Perpres 121/2018 tentang Tunjangan Kinerja Kementan',
    cpnsDefaultPct: 80,
    cpnsNote: 'Penyuluh Pertanian & Medik Veteriner Ahli Pertama lazimnya di Kelas 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenhub',
    name: 'Kementerian Perhubungan (Kemenhub)',
    shortName: 'Kemenhub',
    regulation: 'Perpres 119/2018 tentang Tunjangan Kinerja Kemenhub',
    cpnsDefaultPct: 80,
    cpnsNote: 'Penguji Kendaraan Bermotor & Pengawas Transportasi mengikuti kelas jabatan unit kerja.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenpu',
    name: 'Kementerian Pekerjaan Umum (KemenPU)',
    shortName: 'KemenPU',
    regulation: 'Perpres 116/2018 (sektor PUPR)',
    cpnsDefaultPct: 80,
    cpnsNote: 'Penata Kelola Jalan & Jembatan Ahli Pertama umumnya di Kelas 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemenperin',
    name: 'Kementerian Perindustrian (Kemenperin)',
    shortName: 'Kemenperin',
    regulation: 'Perpres 113/2018 tentang Tunjangan Kinerja Kemenperin',
    cpnsDefaultPct: 80,
    cpnsNote: 'CPNS Kemenperin umumnya menerima 80% tukin selama masa percobaan.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemendag',
    name: 'Kementerian Perdagangan (Kemendag)',
    shortName: 'Kemendag',
    regulation: 'Perpres 114/2018 tentang Tunjangan Kinerja Kemendag',
    cpnsDefaultPct: 80,
    cpnsNote: 'Pengawas Perdagangan & Analis Perdagangan Ahli Pertama umumnya di Kelas 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'kemnaker',
    name: 'Kementerian Ketenagakerjaan (Kemnaker)',
    shortName: 'Kemnaker',
    regulation: 'Perpres 118/2018 tentang Tunjangan Kinerja Kemnaker',
    cpnsDefaultPct: 80,
    cpnsNote: 'Pengawas Ketenagakerjaan & Mediator Hubungan Industrial Ahli Pertama di Kelas 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
  {
    id: 'bappenas',
    name: 'Kementerian PPN / Bappenas',
    shortName: 'Bappenas',
    regulation: 'Perpres 117/2018 & penyesuaian RB',
    cpnsDefaultPct: 80,
    cpnsNote: 'Perencana Ahli Pertama umumnya di Kelas 8.',
    classes: TUKIN_BAND_BPKP_2023,
  },
  {
    id: 'bpom',
    name: 'Badan Pengawas Obat dan Makanan (BPOM)',
    shortName: 'BPOM',
    regulation: 'Perpres 135/2018 tentang Tunjangan Kinerja BPOM',
    cpnsDefaultPct: 80,
    cpnsNote: 'Pengawas Farmasi dan Makanan (PFM) Ahli Pertama umumnya di Kelas 8.',
    classes: TUKIN_BAND_STANDARD_2018,
  },
] as const;

export const SALARY_LEGAL_BASIS_ROWS = [
  {
    title: 'Gaji pokok PNS / CPNS',
    detail: 'PP Nomor 5 Tahun 2024 (CPNS menerima 80% gaji pokok PNS selama masa percobaan berdasarkan PP 11/2017).',
  },
  {
    title: 'Gaji pokok PPPK',
    detail: 'Perpres Nomor 11 Tahun 2024 (Golongan I sampai XVII sesuai jenjang pendidikan & masa kerja).',
  },
  {
    title: 'Tunjangan keluarga',
    detail: 'PP 7/1977 Pasal 16 & perubahannya: pasangan 10% gaji pokok, anak 2% per anak (maksimal 2 anak).',
  },
  {
    title: 'Tunjangan pangan / beras',
    detail: 'PER-3/PB/2015 (10 kg × Rp7.242 = Rp72.420 per jiwa tertanggung); dasar PP 7/1977 Pasal 18.',
  },
  {
    title: 'Tunjangan umum / fungsional',
    detail: 'Perpres 12/2006 (Gol I Rp175rb, II Rp180rb, III Rp185rb, IV Rp190rb); bila menerima Tunjangan Jabatan Fungsional, Tunjangan Umum tidak dibayarkan ganda.',
  },
  {
    title: 'Iuran pensiun, THT & JKN',
    detail: 'Pensiun 4,75% + THT 3,25% = 8% dari gaji pokok & tunjangan keluarga; JKN 1% basis maksimal Rp12.000.000 (Perpres 64/2020).',
  },
  {
    title: 'PPh 21, THR & Gaji ke-13',
    detail: 'PPh 21 atas gaji pokok & tunjangan melekat ditanggung pemerintah; di sebagian instansi pajak tukin dipotong dari tukin. THR & Gaji ke-13 dibayarkan terpisah 2× setahun.',
  },
] as const;

export const SALARY_KEY_RULES = [
  {
    term: 'Gaji pokok CPNS',
    desc: '80% dari gaji pokok PNS di golongan dan masa kerja yang sama selama masa percobaan 1 tahun.',
  },
  {
    term: 'Tunjangan keluarga & pangan',
    desc: '10% gaji pokok untuk pasangan, 2% per anak (maksimal 2 anak), plus tunjangan pangan Rp72.420 per jiwa.',
  },
  {
    term: 'Tukin instansi pusat atau TPP Pemda',
    desc: 'Instansi pusat memakai Tukin sesuai kelas jabatan & Perpres instansi. Pemerintah daerah memakai TPP sesuai kemampuan fiskal daerah.',
  },
  {
    term: 'Potongan wajib (Iuran)',
    desc: 'Pensiun & THT 8% dari gaji pokok + tunjangan keluarga, serta iuran JKN BPJS Kesehatan 1% dengan batas atas penghasilan Rp12.000.000.',
  },
] as const;

export const SALARY_DIFFERENCE_REASONS = [
  {
    term: 'Tukin dipotong capaian kinerja',
    desc: 'Nominal di tabel adalah tukin 100% penuh. Instansi dapat memotong tukin berdasarkan presensi, SKP, atau disiplin kerja.',
  },
  {
    term: 'Persentase tukin selama masa CPNS',
    desc: 'Banyak instansi memberi 80% tukin selama status CPNS dan naik menjadi 100% setelah dilantik PNS penuh. Gunakan saklar 80%/100% di kalkulator untuk melihat keduanya.',
  },
  {
    term: 'Pajak penghasilan (PPh 21)',
    desc: 'PPh 21 belum dikurangkan dari angka bersih. Pajak gaji pokok & tunjangan melekat ditanggung APBN, namun beberapa instansi memotong pajak tukin langsung.',
  },
  {
    term: 'TPP Pemerintah Daerah bervariasi',
    desc: 'Jika kamu melamar Pemprov/Pemkab/Pemkot, kosongkan instansi pusat lalu isi estimasi TPP bulanan pemda tujuanmu.',
  },
] as const;
