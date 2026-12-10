import {
  JKN_MAX_BASIS,
  PNS_GRADES_PP5_2024,
  PPPK_GRADES_PERPRES11_2024,
  TUKIN_AGENCIES,
  TUNJANGAN_PANGAN_PER_JIWA,
  TUNJANGAN_UMUM_BY_GROUP,
  type AsnStatus,
  type GradeSalarySpec,
  type TukinAgencySpec,
} from '../data/asnSalaryData';

export interface SalaryCalcInput {
  status: AsnStatus;
  gradeCode: string;
  mkgYears: number;
  agencyId: string | null; // null = Pemda / tanpa tukin pusat
  jobClass: number; // 1..17
  cpnsTukinMode: 'full' | '80'; // full = 100%, '80' = 80% selama CPNS
  tppPemdaMonthly: number; // opsional >= 0 (dipakai jika > 0 atau agencyId === null)
  functionalAllowance: number; // opsional >= 0 (menggantikan Tunjangan Umum jika > 0)
  married: boolean;
  childrenCount: number; // 0..2 efektif
}

export interface SalaryIncomeRow {
  id: 'gaji_pokok' | 'pasangan' | 'anak' | 'pangan' | 'umum_fungsional' | 'tukin_tpp';
  label: string;
  sublabel: string;
  amount: number;
  pct: number;
  color: string;
}

export interface SalaryDeductionRow {
  id: 'pensiun_tht' | 'jkn';
  label: string;
  sublabel: string;
  amount: number;
}

export interface SalaryCalcResult {
  grade: GradeSalarySpec;
  agency: TukinAgencySpec | null;
  effectiveMkg: number;
  effectiveChildren: number;
  jiwaCount: number;
  gajiPokokFull: number;
  gajiPokokActual: number;
  tunjanganPasangan: number;
  tunjanganAnak: number;
  tunjanganKeluarga: number;
  tunjanganPangan: number;
  tunjanganUmum: number;
  tunjanganFungsional: number;
  tukinOrTpp: number;
  isUsingTpp: boolean;
  penghasilanKotor: number;
  iuranPensiunTht: number;
  iuranJkn: number;
  totalPotongan: number;
  gajiBersihBulanan: number;
  estimasiThr: number;
  estimasiGaji13: number;
  proyeksiTahunan: number;
  incomeRows: SalaryIncomeRow[];
  deductionRows: SalaryDeductionRow[];
}

export function getGradesForStatus(status: AsnStatus): readonly GradeSalarySpec[] {
  return status === 'PPPK' ? PPPK_GRADES_PERPRES11_2024 : PNS_GRADES_PP5_2024;
}

export function lookupBaseSalary(grade: GradeSalarySpec, mkgYears: number): {
  effectiveMkg: number;
  salary: number;
} {
  const clamped = Math.max(grade.minMkg, Math.min(grade.maxMkg, Math.floor(mkgYears || 0)));
  // PP 5/2024 & Perpres 11/2024 step every 2 years of MKG
  const stepIndex = Math.floor((clamped - grade.minMkg) / 2);
  const totalSteps = Math.max(1, Math.floor((grade.maxMkg - grade.minMkg) / 2));

  if (stepIndex <= 0) {
    return { effectiveMkg: clamped, salary: grade.minSalary };
  }
  if (stepIndex >= totalSteps) {
    return { effectiveMkg: clamped, salary: grade.maxSalary };
  }

  const ratio = Math.pow(grade.maxSalary / grade.minSalary, stepIndex / totalSteps);
  const interpolated = Math.round((grade.minSalary * ratio) / 100) * 100;
  return { effectiveMkg: clamped, salary: interpolated };
}

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '−' : '';
  return `${sign}Rp${Math.abs(rounded).toLocaleString('id-ID')}`;
}

export function calculateAsnSalary(input: SalaryCalcInput): SalaryCalcResult {
  const grades = getGradesForStatus(input.status);
  const grade =
    grades.find((g) => g.code === input.gradeCode) ??
    (input.status === 'PPPK'
      ? grades.find((g) => g.code === 'IX') ?? grades[0]
      : grades.find((g) => g.code === 'III/a') ?? grades[0]);

  const { effectiveMkg, salary: gajiPokokFull } = lookupBaseSalary(grade, input.mkgYears);
  const gajiPokokActual =
    input.status === 'CPNS' ? Math.round(gajiPokokFull * 0.8) : gajiPokokFull;

  const effectiveChildren = Math.max(0, Math.min(2, Math.floor(input.childrenCount || 0)));
  const tunjanganPasangan = input.married ? Math.round(gajiPokokActual * 0.1) : 0;
  const tunjanganAnak = effectiveChildren > 0 ? Math.round(gajiPokokActual * 0.02 * effectiveChildren) : 0;
  const tunjanganKeluarga = tunjanganPasangan + tunjanganAnak;

  const jiwaCount = 1 + (input.married ? 1 : 0) + effectiveChildren;
  const tunjanganPangan = jiwaCount * TUNJANGAN_PANGAN_PER_JIWA;

  const cleanFunctional = Math.max(0, Math.round(input.functionalAllowance || 0));
  const tunjanganFungsional = cleanFunctional;
  const tunjanganUmum = cleanFunctional > 0 ? 0 : TUNJANGAN_UMUM_BY_GROUP[grade.groupNum];

  const agency = input.agencyId
    ? TUKIN_AGENCIES.find((a) => a.id === input.agencyId) ?? null
    : null;
  const clampedClass = Math.max(1, Math.min(17, Math.floor(input.jobClass || 8)));
  const cleanTpp = Math.max(0, Math.round(input.tppPemdaMonthly || 0));

  const isUsingTpp = cleanTpp > 0 || !agency;
  let tukinOrTpp = 0;
  if (cleanTpp > 0) {
    tukinOrTpp = cleanTpp;
  } else if (agency) {
    const rawTukin = agency.classes[clampedClass] ?? 0;
    const cpnsMultiplier = input.status === 'CPNS' && input.cpnsTukinMode === '80' ? 0.8 : 1;
    tukinOrTpp = Math.round(rawTukin * cpnsMultiplier);
  }

  const penghasilanKotor =
    gajiPokokActual +
    tunjanganKeluarga +
    tunjanganPangan +
    tunjanganUmum +
    tunjanganFungsional +
    tukinOrTpp;

  // Potongan 1: Iuran Pensiun (4,75%) + THT (3,25%) = 8% untuk PNS/CPNS; PPPK estimasi THT/JHT 3,25%
  const pensiunRate = input.status === 'PPPK' ? 0.0325 : 0.08;
  const iuranPensiunTht = Math.round((gajiPokokActual + tunjanganKeluarga) * pensiunRate);

  // Potongan 2: Iuran JKN peserta 1% (basis = penghasilan tetap di luar tunjangan pangan, maks Rp12.000.000)
  const jknBasis = Math.min(JKN_MAX_BASIS, Math.max(0, penghasilanKotor - tunjanganPangan));
  const iuranJkn = Math.round(jknBasis * 0.01);

  const totalPotongan = iuranPensiunTht + iuranJkn;
  const gajiBersihBulanan = Math.max(0, penghasilanKotor - totalPotongan);

  // Estimasi THR & Gaji ke-13 (PP THR & Gaji-13: gaji pokok + tunj. keluarga + pangan + jabatan/umum + tukin/TPP penuh)
  const estimasiThr = penghasilanKotor;
  const estimasiGaji13 = penghasilanKotor;
  const proyeksiTahunan = gajiBersihBulanan * 12 + estimasiThr + estimasiGaji13;

  const safePct = (n: number) =>
    penghasilanKotor > 0 ? Math.round((n / penghasilanKotor) * 100) : 0;

  const incomeRows: SalaryIncomeRow[] = [
    {
      id: 'gaji_pokok',
      label: input.status === 'CPNS' ? 'Gaji pokok (80% sebagai CPNS)' : `Gaji pokok (${input.status})`,
      sublabel: `${grade.code} · MKG ${effectiveMkg} th`,
      amount: gajiPokokActual,
      pct: safePct(gajiPokokActual),
      color: '#0091ff',
    },
  ];

  if (tunjanganPasangan > 0) {
    incomeRows.push({
      id: 'pasangan',
      label: 'Tunjangan pasangan (10%)',
      sublabel: '10% dari gaji pokok',
      amount: tunjanganPasangan,
      pct: safePct(tunjanganPasangan),
      color: '#38bdf8',
    });
  }

  if (tunjanganAnak > 0) {
    incomeRows.push({
      id: 'anak',
      label: `Tunjangan anak (${effectiveChildren * 2}%)`,
      sublabel: `${effectiveChildren} anak × 2% gaji pokok`,
      amount: tunjanganAnak,
      pct: safePct(tunjanganAnak),
      color: '#0ea5e9',
    });
  }

  incomeRows.push({
    id: 'pangan',
    label: 'Tunjangan pangan',
    sublabel: `${jiwaCount} jiwa × Rp72.420`,
    amount: tunjanganPangan,
    pct: safePct(tunjanganPangan),
    color: '#10b981',
  });

  if (tunjanganFungsional > 0) {
    incomeRows.push({
      id: 'umum_fungsional',
      label: 'Tunjangan jabatan fungsional',
      sublabel: 'Menggantikan tunjangan umum',
      amount: tunjanganFungsional,
      pct: safePct(tunjanganFungsional),
      color: '#f59e0b',
    });
  } else {
    incomeRows.push({
      id: 'umum_fungsional',
      label: 'Tunjangan umum',
      sublabel: `Golongan ${['I', 'II', 'III', 'IV'][grade.groupNum - 1]}`,
      amount: tunjanganUmum,
      pct: safePct(tunjanganUmum),
      color: '#f59e0b',
    });
  }

  if (tukinOrTpp > 0) {
    incomeRows.push({
      id: 'tukin_tpp',
      label: isUsingTpp
        ? 'TPP Pemerintah Daerah'
        : input.status === 'CPNS' && input.cpnsTukinMode === '80'
          ? 'Tunjangan kinerja (80% CPNS)'
          : 'Tunjangan kinerja (nominal penuh)',
      sublabel: isUsingTpp
        ? 'Tambahan penghasilan pegawai pemda'
        : `${agency?.shortName ?? 'Instansi'} · Kelas ${clampedClass}`,
      amount: tukinOrTpp,
      pct: safePct(tukinOrTpp),
      color: '#7c3aed',
    });
  }

  const deductionRows: SalaryDeductionRow[] = [
    {
      id: 'pensiun_tht',
      label:
        input.status === 'PPPK'
          ? 'Estimasi iuran JHT / THT (3,25%)'
          : 'Iuran pensiun dan tabungan hari tua (8%)',
      sublabel:
        input.status === 'PPPK'
          ? '3,25% dari gaji pokok dan tunjangan keluarga'
          : '4,75% + 3,25% dari gaji pokok dan tunjangan keluarga',
      amount: iuranPensiunTht,
    },
    {
      id: 'jkn',
      label: 'Iuran JKN peserta (1%)',
      sublabel: `1% × basis maks Rp12.000.000 (basis ${formatRupiah(jknBasis)})`,
      amount: iuranJkn,
    },
  ];

  return {
    grade,
    agency,
    effectiveMkg,
    effectiveChildren,
    jiwaCount,
    gajiPokokFull,
    gajiPokokActual,
    tunjanganPasangan,
    tunjanganAnak,
    tunjanganKeluarga,
    tunjanganPangan,
    tunjanganUmum,
    tunjanganFungsional,
    tukinOrTpp,
    isUsingTpp,
    penghasilanKotor,
    iuranPensiunTht,
    iuranJkn,
    totalPotongan,
    gajiBersihBulanan,
    estimasiThr,
    estimasiGaji13,
    proyeksiTahunan,
    incomeRows,
    deductionRows,
  };
}

export const DEFAULT_PREVIEW_SALARY_INPUT: SalaryCalcInput = {
  status: 'CPNS',
  gradeCode: 'III/a',
  mkgYears: 0,
  agencyId: 'kemenhut',
  jobClass: 8,
  cpnsTukinMode: 'full',
  tppPemdaMonthly: 0,
  functionalAllowance: 0,
  married: false,
  childrenCount: 0,
};
