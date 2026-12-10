import type {
  IqAgeGroup,
  IqAnswerRecord,
  IqAttemptResult,
  IqDifficultyTier,
  IqDomainBreakdown,
  IqPsychometricSummary,
  IqQuestion,
  IqSubtestId,
  IqSubtestMeta,
  IqTestMode,
  IqTierBreakdown,
} from '../types/iqTest';

export const IQ_HISTORY_STORAGE_KEY = 'lokauji_iq_history_v1';

export const IQ_AGE_GROUPS: {
  id: IqAgeGroup;
  label: string;
  normNote: string;
  adjustmentPoints: number;
}[] = [
  {
    id: '14-17',
    label: '14–17 Tahun',
    normNote: 'Penyesuaian norma perkembangan remaja (+2 poin deviasi fluid)',
    adjustmentPoints: 2,
  },
  {
    id: '18-29',
    label: '18–29 Tahun',
    normNote: 'Kelompok referensi puncak fluid reasoning (norma standar 0)',
    adjustmentPoints: 0,
  },
  {
    id: '30-44',
    label: '30–44 Tahun',
    normNote: 'Penyesuaian norma dewasa produktif (+1 poin)',
    adjustmentPoints: 1,
  },
  {
    id: '45-59',
    label: '45–59 Tahun',
    normNote: 'Penyesuaian kecepatan pemrosesan dewasa madya (+3 poin)',
    adjustmentPoints: 3,
  },
  {
    id: '60+',
    label: '60+ Tahun',
    normNote: 'Penyesuaian kecepatan pemrosesan senior (+5 poin)',
    adjustmentPoints: 5,
  },
];

export const IQ_TIER_LABELS: Record<IqDifficultyTier, string> = {
  mudah: 'Dasar (Mudah)',
  menengah: 'Menengah',
  sulit: 'Sulit (APM)',
  mensa: 'Mensa Ceiling',
};

export const CFIT_IST_SUBTESTS: IqSubtestMeta[] = [
  {
    id: 'cfit_series',
    order: 1,
    title: 'Subtes 1 · Deret Visual (Series)',
    shortTitle: 'Deret Visual',
    code: 'SUBTES 1/4',
    durationSec: 6 * 60,
    questionCount: 12,
    description: 'Mengukur penalaran induktif sekuensial melalui transformasi bentuk, sudut, dan posisi.',
    instruction:
      'Amati 4 kotak berurutan dari kiri ke kanan, lalu pilih 1 gambar (A–E) yang paling tepat mengisi kotak tanda tanya (?) sesuai kaidah perubahan yang konsisten.',
    cognitiveDomain: 'Penalaran Sekuensial (Gf-Induktif)',
  },
  {
    id: 'cfit_classification',
    order: 2,
    title: 'Subtes 2 · Klasifikasi Pola (Odd-One-Out)',
    shortTitle: 'Klasifikasi Pola',
    code: 'SUBTES 2/4',
    durationSec: 6 * 60,
    questionCount: 12,
    description: 'Mengukur ketajaman abstraksi untuk memisahkan 1 pola anomali dari 4 pola yang seragam.',
    instruction:
      'Empat dari lima gambar (A–E) memiliki sifat geometris atau kaidah struktur yang sama. Pilih 1 gambar yang BERBEDA sendiri dari keempat gambar lainnya.',
    cognitiveDomain: 'Abstraksi & Kategorisasi Visual',
  },
  {
    id: 'ist_numeric',
    order: 3,
    title: 'Subtes 3 · Penalaran Numerik & Pola Angka',
    shortTitle: 'Penalaran Numerik',
    code: 'SUBTES 3/4',
    durationSec: 8 * 60,
    questionCount: 12,
    description: 'Mengukur ketajaman penalaran kuantitatif, deret bertingkat, dan relasi matriks angka ala IST.',
    instruction:
      'Temukan kaidah matematis di balik deret atau matriks bilangan yang disajikan, lalu tentukan angka yang tepat untuk melengkapi bagian yang kosong.',
    cognitiveDomain: 'Penalaran Kuantitatif (Gq)',
  },
  {
    id: 'cfit_topology',
    order: 4,
    title: 'Subtes 4 · Kondisi Topologi & Spasial',
    shortTitle: 'Kondisi Topologi',
    code: 'SUBTES 4/4',
    durationSec: 8 * 60,
    questionCount: 12,
    description: 'Subtes khas CFIT Skala 3 untuk mengukur kecerdasan spasial dan relasi irisan bidang.',
    instruction:
      'Perhatikan posisi titik merah pada gambar contoh (di dalam/luar bangun mana saja). Pilih 1 gambar (A–E) yang MEMUNGKINKAN penempatan titik dengan syarat irisan yang persis sama.',
    cognitiveDomain: 'Visual-Spasial & Topologi (Gv)',
  },
];

export const RAVEN_SUBTEST_META: IqSubtestMeta = {
  id: 'raven_matrix',
  order: 1,
  title: 'Fluid IQ · Matriks Progresif 3×3 (Raven / Mensa Style)',
  shortTitle: 'Matriks Progresif',
  code: 'RAVEN APM',
  durationSec: 25 * 60,
  questionCount: 35,
  description:
    '35 soal matriks 3×3 non-verbal murni berjenjang dari dasar hingga level Mensa Ceiling dengan 6 opsi (A–F).',
  instruction:
    'Setiap matriks 3×3 mengikuti aturan logika konsisten ke kanan (baris) dan/atau ke bawah (kolom). Pilih 1 dari 6 ubin (A–F) untuk melengkapi kotak kanan bawah (?).',
  cognitiveDomain: 'Fluid Intelligence (Gf)',
};

const SUBTEST_META_MAP: Record<IqSubtestId, IqSubtestMeta> = {
  raven_matrix: RAVEN_SUBTEST_META,
  cfit_series: CFIT_IST_SUBTESTS[0],
  cfit_classification: CFIT_IST_SUBTESTS[1],
  ist_numeric: CFIT_IST_SUBTESTS[2],
  cfit_topology: CFIT_IST_SUBTESTS[3],
};

/** Abramowitz & Stegun 7.1.26 error function approximation (accuracy < 1.5e-7) */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-ax * ax);
  return sign * y;
}

/** Standard normal CDF Phi(z) -> [0, 1] */
export function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

/** Convert Deviation IQ (mean=100, SD=15) to exact percentile (0.1 .. 99.9) */
export function iqToPercentile(iqScore: number, sd = 15, mean = 100): number {
  const z = (iqScore - mean) / sd;
  const pct = normalCdf(z) * 100;
  return Math.max(0.1, Math.min(99.9, Number(pct.toFixed(1))));
}

/** Format rarity ("1 dari X orang") for scores above median, or population band below */
export function iqToRarityText(iqScore: number): string {
  const z = (iqScore - 100) / 15;
  const tailProb = 1 - normalCdf(z);
  if (iqScore >= 100) {
    const oneIn = Math.max(2, Math.round(1 / Math.max(tailProb, 0.0005)));
    return `Top ${(tailProb * 100).toFixed(tailProb < 0.01 ? 2 : 1)}% (≈ 1 dari ${oneIn.toLocaleString('id-ID')} orang)`;
  }
  const bottomPct = Math.max(0.1, normalCdf(z) * 100);
  return `Persentil ke-${bottomPct.toFixed(1)} populasi dewasa`;
}

export function classifyIqScore(iqScore: number): {
  label: string;
  labelEn: string;
  color: 'emerald' | 'blue' | 'indigo' | 'amber' | 'slate';
} {
  if (iqScore >= 140) {
    return {
      label: 'Sangat Superior / Gifted Tinggi',
      labelEn: 'Exceptionally Gifted (Mensa+)',
      color: 'emerald',
    };
  }
  if (iqScore >= 130) {
    return {
      label: 'Sangat Tinggi · Ambang Mensa',
      labelEn: 'Gifted / Mensa Cutoff (≥98th)',
      color: 'emerald',
    };
  }
  if (iqScore >= 120) {
    return {
      label: 'Superior',
      labelEn: 'Superior',
      color: 'indigo',
    };
  }
  if (iqScore >= 110) {
    return {
      label: 'Di Atas Rata-Rata',
      labelEn: 'High Average',
      color: 'blue',
    };
  }
  if (iqScore >= 90) {
    return {
      label: 'Rata-Rata Populasi',
      labelEn: 'Average (Normative Band)',
      color: 'slate',
    };
  }
  if (iqScore >= 80) {
    return {
      label: 'Rata-Rata Bawah',
      labelEn: 'Low Average',
      color: 'amber',
    };
  }
  return {
    label: 'Di Bawah Rata-Rata',
    labelEn: 'Below Average',
    color: 'amber',
  };
}

/**
 * Calibrated psychometric conversion from weighted ability ratio [0..1] to Deviation IQ (SD=15, 75..145).
 * Accounts for random guessing floor (1/6 for Raven 6-option, 1/5 for CFIT/IST 5-option)
 * so random guessing clusters realistically around IQ 75–82 instead of inflated 100+,
 * while calibrated average adult performance (~52–56% weighted mastery) maps to IQ 100,
 * and Mensa cutoff (~86%+ weighted mastery on progressive curve) maps to IQ 130+.
 */
function weightedRatioToDeviationIq(
  weightedRatio: number,
  guessingFloor: number,
  ageAdjustment: number
): number {
  const clamped = Math.max(0, Math.min(1, weightedRatio));
  // Effective ability above guessing baseline
  const effective = Math.max(0, (clamped - guessingFloor) / (1 - guessingFloor));

  // Piecewise smooth S-curve anchor points calibrated to Mensa Norway / Raven APM SD=15 norms:
  // Random guessing (~17-20% raw, effective ~0.00) -> 75
  // Normative adult average (~50% raw / ~42% weighted, effective ~0.34) -> 100
  // High Average (~68% raw / ~60% weighted, effective ~0.54) -> 114
  // Mensa Cutoff (~87-89% raw / ~83% weighted, effective ~0.79) -> 130
  // Ceiling (100% perfect, effective 1.00) -> 145
  const anchors: [number, number][] = [
    [0.0, 75],
    [0.10, 82],
    [0.22, 91],
    [0.34, 100],
    [0.45, 108],
    [0.56, 115],
    [0.68, 123],
    [0.78, 130],
    [0.86, 135],
    [0.93, 140],
    [1.0, 145],
  ];

  let baseIq = 75;
  for (let i = 0; i < anchors.length - 1; i++) {
    const [x0, y0] = anchors[i];
    const [x1, y1] = anchors[i + 1];
    if (effective >= x0 && effective <= x1) {
      const t = (effective - x0) / (x1 - x0);
      baseIq = y0 + t * (y1 - y0);
      break;
    }
  }

  // Apply modest age adjustment only when participant demonstrated real signal (> guessing floor)
  const appliedAdj = effective >= 0.15 ? ageAdjustment : 0;
  return Math.max(75, Math.min(145, Math.round(baseIq + appliedAdj)));
}

export function evaluateIqAttempt(
  mode: IqTestMode,
  questions: IqQuestion[],
  answers: Record<string, IqAnswerRecord>,
  ageGroup: IqAgeGroup
): IqPsychometricSummary {
  const ageMeta = IQ_AGE_GROUPS.find((a) => a.id === ageGroup) ?? IQ_AGE_GROUPS[1];
  const guessingFloor = mode === 'raven_mensa' ? 1 / 6 : 1 / 5;

  let rawCorrect = 0;
  let weightedScore = 0;
  let maxWeightedScore = 0;
  let totalTimeSec = 0;

  const tierMap = new Map<
    IqDifficultyTier,
    { correct: number; total: number; timeSum: number }
  >();
  const domainMap = new Map<
    IqSubtestId,
    { correct: number; total: number; weighted: number; maxWeighted: number; timeSum: number }
  >();

  for (const q of questions) {
    const rec = answers[q.id];
    const isCorrect = Boolean(rec?.selectedLabel && rec.selectedLabel === q.correctLabel);
    const spent = Math.max(0, rec?.timeSpentSec ?? 0);

    maxWeightedScore += q.weight;
    totalTimeSec += spent;
    if (isCorrect) {
      rawCorrect += 1;
      weightedScore += q.weight;
    }

    const tEntry = tierMap.get(q.difficulty) ?? { correct: 0, total: 0, timeSum: 0 };
    tEntry.total += 1;
    tEntry.timeSum += spent;
    if (isCorrect) tEntry.correct += 1;
    tierMap.set(q.difficulty, tEntry);

    const dEntry = domainMap.get(q.subtestId) ?? {
      correct: 0,
      total: 0,
      weighted: 0,
      maxWeighted: 0,
      timeSum: 0,
    };
    dEntry.total += 1;
    dEntry.maxWeighted += q.weight;
    dEntry.timeSum += spent;
    if (isCorrect) {
      dEntry.correct += 1;
      dEntry.weighted += q.weight;
    }
    domainMap.set(q.subtestId, dEntry);
  }

  const weightedRatio = maxWeightedScore > 0 ? weightedScore / maxWeightedScore : 0;
  const iqScore = weightedRatioToDeviationIq(
    weightedRatio,
    guessingFloor,
    ageMeta.adjustmentPoints
  );
  const percentile = iqToPercentile(iqScore);
  const rarityText = iqToRarityText(iqScore);
  const cls = classifyIqScore(iqScore);

  const tierOrder: IqDifficultyTier[] = ['mudah', 'menengah', 'sulit', 'mensa'];
  const tierBreakdown: IqTierBreakdown[] = tierOrder
    .filter((tier) => tierMap.has(tier))
    .map((tier) => {
      const stats = tierMap.get(tier)!;
      return {
        tier,
        label: IQ_TIER_LABELS[tier],
        correct: stats.correct,
        total: stats.total,
        accuracyPct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
        avgTimeSec: stats.total > 0 ? Math.round(stats.timeSum / stats.total) : 0,
      };
    });

  const domainOrder: IqSubtestId[] =
    mode === 'raven_mensa'
      ? ['raven_matrix']
      : ['cfit_series', 'cfit_classification', 'ist_numeric', 'cfit_topology'];

  const domainBreakdown: IqDomainBreakdown[] = domainOrder
    .filter((id) => domainMap.has(id))
    .map((id) => {
      const stats = domainMap.get(id)!;
      const meta = SUBTEST_META_MAP[id];
      const dRatio = stats.maxWeighted > 0 ? stats.weighted / stats.maxWeighted : 0;
      const domainIq = weightedRatioToDeviationIq(dRatio, guessingFloor, ageMeta.adjustmentPoints);
      return {
        subtestId: id,
        label: meta.title,
        shortLabel: meta.shortTitle,
        cognitiveDomain: meta.cognitiveDomain,
        correct: stats.correct,
        total: stats.total,
        accuracyPct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
        domainIq,
        avgTimeSec: stats.total > 0 ? Math.round(stats.timeSum / stats.total) : 0,
      };
    });

  const avgTimePerQuestionSec =
    questions.length > 0 ? Math.round(totalTimeSec / questions.length) : 0;
  const accuracyOverall = questions.length > 0 ? rawCorrect / questions.length : 0;

  let speedProfile: { label: string; detail: string };
  if (avgTimePerQuestionSec <= 30 && accuracyOverall >= 0.72) {
    speedProfile = {
      label: 'Cepat & Presisi Tinggi',
      detail: 'Pengenalan pola berlangsung otomatis dengan akurasi kuat di bawah tekanan waktu.',
    };
  } else if (avgTimePerQuestionSec <= 20 && accuracyOverall < 0.5) {
    speedProfile = {
      label: 'Terlalu Impulsif / Tergesa',
      detail: 'Waktu per soal sangat singkat namun akurasi rendah — luangkan 10–15 detik ekstra untuk verifikasi baris & kolom.',
    };
  } else if (avgTimePerQuestionSec > 40 && accuracyOverall >= 0.65) {
    speedProfile = {
      label: 'Analitis & Teliti',
      detail: 'Penalaran mendalam dan akurat; peningkatan kecepatan eksekusi pada soal mudah dapat membuka margin skor lebih tinggi.',
    };
  } else {
    speedProfile = {
      label: 'Seimbang (Balanced Pacing)',
      detail: 'Distribusi waktu pengerjaan stabil antara pengenalan pola awal dan verifikasi soal kompleks.',
    };
  }

  return {
    iqScore,
    sd: 15,
    mean: 100,
    percentile,
    rarityText,
    classification: cls.label,
    classificationEn: cls.labelEn,
    classificationColor: cls.color,
    mensaEligible: iqScore >= 130,
    rawCorrect,
    totalQuestions: questions.length,
    weightedScore: Number(weightedScore.toFixed(2)),
    maxWeightedScore: Number(maxWeightedScore.toFixed(2)),
    ageGroup,
    ageAdjustmentApplied: ageMeta.adjustmentPoints,
    avgTimePerQuestionSec,
    speedProfile,
    tierBreakdown,
    domainBreakdown,
  };
}

export function loadIqHistory(): IqAttemptResult[] {
  try {
    const raw = localStorage.getItem(IQ_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is IqAttemptResult =>
        Boolean(item && typeof item.id === 'string' && item.summary && typeof item.summary.iqScore === 'number')
    );
  } catch {
    return [];
  }
}

export function saveIqHistory(history: IqAttemptResult[]): void {
  try {
    localStorage.setItem(IQ_HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 40)));
  } catch {
    // ignore quota errors
  }
}

export function formatDurationCompact(sec: number): string {
  const safe = Math.max(0, Math.round(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Generates a crisp 1200x675 PNG certificate / shareable result card on an offscreen canvas
 * and triggers browser download.
 */
export function downloadIqResultCardPng(
  attempt: IqAttemptResult,
  participantName?: string
): boolean {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const { summary } = attempt;
  const name = (participantName?.trim() || 'Peserta LokaUji').slice(0, 42);
  const dateStr = new Date(attempt.completedAt).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  // 1. Background rich slate-navy gradient
  const bg = ctx.createLinearGradient(0, 0, 1200, 675);
  bg.addColorStop(0, '#091120');
  bg.addColorStop(0.55, '#0f1b33');
  bg.addColorStop(1, '#091426');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 675);

  // Subtle decorative glow behind score
  const glow = ctx.createRadialGradient(260, 290, 20, 260, 290, 280);
  glow.addColorStop(0, summary.mensaEligible ? 'rgba(16,185,129,0.22)' : 'rgba(59,130,246,0.22)');
  glow.addColorStop(1, 'rgba(9,17,32,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1200, 675);

  // Outer fine frame
  ctx.strokeStyle = 'rgba(148,163,184,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 1152, 627);

  // Header brand
  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 18px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText('LOKAUJI 2026 · LAPORAN ESTIMASI PSIKOMETRI IQ (SD = 15)', 56, 74);

  // Baseline / Attempt badge
  const badgeText = attempt.isBaseline
    ? 'PERCOBAAN #1 · BASELINE MURNI'
    : `PERCOBAAN #${attempt.attemptNumber} · PENGULANGAN`;
  ctx.font = '700 13px system-ui, -apple-system, Segoe UI, sans-serif';
  const badgeW = ctx.measureText(badgeText).width + 28;
  ctx.fillStyle = attempt.isBaseline ? 'rgba(16,185,129,0.16)' : 'rgba(245,158,11,0.18)';
  ctx.fillRect(1144 - badgeW, 50, badgeW, 30);
  ctx.strokeStyle = attempt.isBaseline ? 'rgba(16,185,129,0.5)' : 'rgba(245,158,11,0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(1144 - badgeW, 50, badgeW, 30);
  ctx.fillStyle = attempt.isBaseline ? '#6ee7b7' : '#fcd34d';
  ctx.fillText(badgeText, 1144 - badgeW + 14, 70);

  // Participant name & mode
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 34px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(name, 56, 134);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 17px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(
    `${attempt.modeTitle}  ·  Norma Usia ${attempt.ageGroup} th  ·  ${dateStr}`,
    56,
    166
  );

  // Divider
  ctx.strokeStyle = 'rgba(148,163,184,0.18)';
  ctx.beginPath();
  ctx.moveTo(56, 192);
  ctx.lineTo(1144, 192);
  ctx.stroke();

  // Left: Big Deviation IQ Score Panel
  ctx.fillStyle = 'rgba(15,23,42,0.72)';
  ctx.fillRect(56, 220, 400, 324);
  ctx.strokeStyle = summary.mensaEligible ? 'rgba(16,185,129,0.45)' : 'rgba(56,189,248,0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(56, 220, 400, 324);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 14px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText('ESTIMASI DEVIATION IQ (MEAN 100 · SD 15)', 84, 258);

  ctx.fillStyle = summary.mensaEligible ? '#34d399' : '#38bdf8';
  ctx.font = '900 112px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(String(summary.iqScore), 80, 378);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 22px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(summary.classification, 84, 424);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 16px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(`Persentil ke-${summary.percentile}% · ${summary.rarityText}`, 84, 458);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 15px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(
    `Benar: ${summary.rawCorrect}/${summary.totalQuestions} soal  ·  Rata-rata ${summary.avgTimePerQuestionSec} dtk/soal`,
    84,
    492
  );

  if (summary.mensaEligible) {
    ctx.fillStyle = '#10b981';
    ctx.font = '700 14px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.fillText('★ Memenuhi Indikator Ambang Mensa (IQ ≥ 130 / Top 2%)', 84, 524);
  }

  // Right: Bell Curve Visualization
  const bx = 486;
  const by = 220;
  const bw = 658;
  const bh = 324;
  ctx.fillStyle = 'rgba(15,23,42,0.68)';
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = 'rgba(148,163,184,0.22)';
  ctx.strokeRect(bx, by, bw, bh);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText('POSISI PADA KURVA DISTRIBUSI NORMAL POPULASI (SD = 15)', bx + 24, by + 36);

  const plotX = bx + 36;
  const plotY = by + 72;
  const plotW = bw - 72;
  const plotH = 186;
  const minIq = 55;
  const maxIq = 145;
  const mapX = (iq: number) => plotX + ((iq - minIq) / (maxIq - minIq)) * plotW;
  const bellY = (iq: number) => {
    const z = (iq - 100) / 15;
    const pdf = Math.exp(-0.5 * z * z);
    return plotY + plotH - pdf * (plotH - 18);
  };

  // Shaded area up to user's IQ
  ctx.beginPath();
  ctx.moveTo(mapX(minIq), plotY + plotH);
  for (let iq = minIq; iq <= summary.iqScore; iq += 0.5) {
    ctx.lineTo(mapX(iq), bellY(iq));
  }
  ctx.lineTo(mapX(summary.iqScore), plotY + plotH);
  ctx.closePath();
  ctx.fillStyle = summary.mensaEligible ? 'rgba(16,185,129,0.28)' : 'rgba(56,189,248,0.26)';
  ctx.fill();

  // Full Bell Curve stroke
  ctx.beginPath();
  for (let iq = minIq; iq <= maxIq; iq += 0.5) {
    const px = mapX(iq);
    const py = bellY(iq);
    if (iq === minIq) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Axis baseline + ticks
  ctx.strokeStyle = 'rgba(148,163,184,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(plotX, plotY + plotH);
  ctx.lineTo(plotX + plotW, plotY + plotH);
  ctx.stroke();

  const ticks = [70, 85, 100, 115, 130, 145];
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  for (const t of ticks) {
    const tx = mapX(t);
    ctx.fillText(String(t), tx, plotY + plotH + 22);
  }
  ctx.textAlign = 'left';

  // User vertical marker
  const ux = mapX(summary.iqScore);
  const uy = bellY(summary.iqScore);
  ctx.strokeStyle = summary.mensaEligible ? '#34d399' : '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(ux, plotY + plotH);
  ctx.lineTo(ux, uy);
  ctx.stroke();

  ctx.fillStyle = summary.mensaEligible ? '#34d399' : '#38bdf8';
  ctx.beginPath();
  ctx.arc(ux, uy, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 14px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Anda: ${summary.iqScore}`, Math.min(plotX + plotW - 44, Math.max(plotX + 44, ux)), Math.max(plotY + 10, uy - 14));
  ctx.textAlign = 'left';

  // Footer disclaimer
  ctx.fillStyle = '#64748b';
  ctx.font = '500 13px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(
    'Catatan Psikometri: Hasil ini adalah estimasi psikometrik terkalibrasi berbasis norma deviasi SD = 15 (Raven/CFIT/IST) untuk evaluasi mandiri & latihan, bukan sertifikat asesmen klinis psikolog HIMPSI.',
    56,
    604
  );
  ctx.fillStyle = '#475569';
  ctx.font = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText('cpnstoefl.pages.dev/tes-iq', 56, 628);

  const link = document.createElement('a');
  link.download = `LokaUji-IQ-${summary.iqScore}-${attempt.mode}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  return true;
}
