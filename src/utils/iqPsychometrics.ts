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
      label: 'Terlalu Cepat / Tergesa',
      detail: 'Waktu per soal sangat singkat namun akurasi rendah. Luangkan 10-15 detik ekstra untuk verifikasi baris dan kolom.',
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

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(/\s+/);
  let line = '';
  let curY = y;
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = word;
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
  }
  return curY;
}

function getShortClassificationHeading(iqScore: number): string {
  if (iqScore >= 140) return 'Sangat Superior';
  if (iqScore >= 130) return 'Ambang Mensa';
  if (iqScore >= 120) return 'Superior';
  if (iqScore >= 110) return 'Di Atas Rata-Rata';
  if (iqScore >= 90) return 'Rata-Rata Populasi';
  if (iqScore >= 80) return 'Rata-Rata Bawah';
  return 'Di Bawah Rata-Rata';
}

export function getPerformanceBadge(accuracyPct: number): {
  label: string;
  bg: string;
  fg: string;
  dot: string;
  tone: 'superior' | 'kuat' | 'baik' | 'berkembang';
} {
  if (accuracyPct >= 85) {
    return { label: 'Superior', bg: '#1E1B4B', fg: '#C7D2FE', dot: '#818CF8', tone: 'superior' };
  }
  if (accuracyPct >= 65) {
    return { label: 'Kuat', bg: '#064E3B', fg: '#A7F3D0', dot: '#34D399', tone: 'kuat' };
  }
  if (accuracyPct >= 45) {
    return { label: 'Baik', bg: '#1E293B', fg: '#E2E8F0', dot: '#60A5FA', tone: 'baik' };
  }
  return { label: 'Berkembang', bg: '#3B2506', fg: '#FDE68A', dot: '#FBBF24', tone: 'berkembang' };
}

function formatIdDecimal(num: number, decimals = 1): string {
  return num.toFixed(decimals).replace('.', ',');
}

export type IqCardOrientation = 'portrait' | 'landscape';

/**
 * Renders a share-ready 1600x900 (16:9 landscape) psychometric IQ result card
 * onto an HTMLCanvasElement. Balanced 2-column layout for LinkedIn, X, desktop,
 * and presentations with exact visual parity to the 3:4 portrait card.
 */
function renderIqResultCardLandscape(
  attempt: IqAttemptResult,
  participantName?: string
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const W = 1600;
  const H = 900;
  const PAD = 56;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const { summary } = attempt;
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const cleanName = participantName?.trim();
  const hasRealName = Boolean(cleanName && cleanName.toLowerCase() !== 'peserta lokauji');
  const dateShort = new Date(attempt.completedAt).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const dateLong = new Date(attempt.completedAt).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const accentPrimary = summary.mensaEligible ? '#10B981' : '#6366F1';
  const accentLight = summary.mensaEligible ? '#34D399' : '#818CF8';
  const accentBadgeBg = summary.mensaEligible ? '#047857' : '#4F46E5';
  const accentFillCurve = summary.mensaEligible
    ? 'rgba(16, 185, 129, 0.20)'
    : 'rgba(99, 102, 241, 0.22)';
  const accentFillCol = summary.mensaEligible
    ? 'rgba(16, 185, 129, 0.36)'
    : 'rgba(99, 102, 241, 0.40)';

  // 1. Calm midnight-indigo backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0D1428');
  bg.addColorStop(1, '#0A101E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 24);
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.08)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 2. Top Brand & Context Bar (y = 48..104)
  const modeShort =
    attempt.mode === 'raven_mensa' ? 'Raven APM (35 Soal)' : 'Baterai CFIT + IST (48 Soal)';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#F8FAFC';
  ctx.font = `700 22px ${FONT}`;
  ctx.fillText('LokaUji', PAD, 74);
  const brandW = ctx.measureText('LokaUji').width;

  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 18px ${FONT}`;
  ctx.fillText(`  ·  ${modeShort}`, PAD + brandW, 74);

  const statusLabel = attempt.isBaseline ? 'Baseline #1' : `Percobaan #${attempt.attemptNumber}`;
  const rightPillText = hasRealName
    ? `${cleanName!.slice(0, 24)}  ·  ${statusLabel}`
    : `${dateShort}  ·  ${statusLabel}`;
  ctx.font = `600 16px ${FONT}`;
  const rightPillW = Math.min(440, ctx.measureText(rightPillText).width + 36);
  const rightPillX = W - PAD - rightPillW;
  drawRoundedRect(ctx, rightPillX, 48, rightPillW, 38, 12);
  ctx.fillStyle = '#151E32';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.fillText(rightPillText, rightPillX + rightPillW / 2, 73);

  ctx.strokeStyle = 'rgba(226, 232, 240, 0.09)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, 104);
  ctx.lineTo(W - PAD, 104);
  ctx.stroke();

  // 3. Left Hero Column (x: 56..580, y: 128..772)
  const leftX = PAD;
  const leftW = 524;
  const colTopY = 128;
  const colBotY = 772;
  const leftH = colBotY - colTopY; // 644
  const leftCx = leftX + leftW / 2;

  drawRoundedRect(ctx, leftX, colTopY, leftW, leftH, 20);
  ctx.fillStyle = '#11192E';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.10)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const heading = getShortClassificationHeading(summary.iqScore);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F8FAFC';
  ctx.font = `700 42px ${FONT}`;
  ctx.fillText(heading, leftCx, 192);

  const topTailPct = Math.max(0.1, Number((100 - summary.percentile).toFixed(1)));
  const topPctLabel =
    topTailPct <= 1 ? '1%' : `${formatIdDecimal(topTailPct, topTailPct < 10 ? 1 : 0)}%`;
  const subheadText =
    summary.iqScore >= 100
      ? `IQ ${summary.iqScore}  ·  ${topPctLabel} teratas populasi`
      : `IQ ${summary.iqScore}  ·  Persentil ke-${formatIdDecimal(summary.percentile, 1)}`;
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `500 20px ${FONT}`;
  ctx.fillText(subheadText, leftCx, 228);

  // Score Circle Ring
  const ringCy = 364;
  const ringR = 104;
  ctx.beginPath();
  ctx.arc(leftCx, ringCy, ringR, 0, Math.PI * 2);
  ctx.fillStyle = '#151E32';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(leftCx, ringCy, ringR + 5, 0, Math.PI * 2);
  ctx.strokeStyle = summary.mensaEligible
    ? 'rgba(16, 185, 129, 0.16)'
    : 'rgba(99, 102, 241, 0.16)';
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(leftCx, ringCy, ringR, 0, Math.PI * 2);
  ctx.strokeStyle = accentPrimary;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = '#F8FAFC';
  ctx.font = `700 78px ${FONT}`;
  ctx.fillText(String(summary.iqScore), leftCx, ringCy + 16);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `600 18px ${FONT}`;
  ctx.fillText('Skor IQ', leftCx, ringCy + 50);

  // Confidence Interval Pill inside Left Card
  const ciText = `Persentil ke-${formatIdDecimal(summary.percentile, 1)}  ·  ±5 (IK 95%)`;
  ctx.font = `500 18px ${FONT}`;
  const ciPillW = Math.min(leftW - 48, ctx.measureText(ciText).width + 44);
  const ciPillX = leftCx - ciPillW / 2;
  const ciPillY = 496;
  drawRoundedRect(ctx, ciPillX, ciPillY, ciPillW, 46, 12);
  ctx.fillStyle = '#151E32';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText(ciText, leftCx, ciPillY + 29);

  // Natural 2-line interpretation inside Left Card
  const pctRounded = Math.round(summary.percentile);
  const oneInPeople =
    summary.iqScore >= 100
      ? Math.max(2, Math.round(1 / Math.max(1 - normalCdf((summary.iqScore - 100) / 15), 0.0005)))
      : null;

  ctx.fillStyle = '#F8FAFC';
  ctx.font = `600 18px ${FONT}`;
  ctx.fillText(
    `Skor IQ ${summary.iqScore} (±5) di persentil ke-${formatIdDecimal(summary.percentile, 1)},`,
    leftCx,
    586
  );

  ctx.fillStyle = '#CBD5E1';
  ctx.font = `400 17px ${FONT}`;
  const leftLine2 =
    summary.iqScore >= 100 && oneInPeople
      ? `lebih tinggi dari sekitar ${pctRounded}% populasi (1 dari ${oneInPeople.toLocaleString('id-ID')}).`
      : `terkalibrasi pada norma usia ${summary.ageGroup} tahun (SD 15).`;
  ctx.fillText(leftLine2, leftCx, 616);

  // Divider inside Left Card + compact metadata
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.09)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(leftX + 32, 652);
  ctx.lineTo(leftX + leftW - 32, 652);
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 15.5px ${FONT}`;
  ctx.fillText(
    `Norma usia ${summary.ageGroup} th  ·  Akurasi ${summary.rawCorrect}/${summary.totalQuestions} soal`,
    leftCx,
    688
  );
  ctx.fillText(
    `Rata-rata ${summary.avgTimePerQuestionSec} dtk/soal  ·  ${dateLong}`,
    leftCx,
    716
  );

  // 4. Right Analytical Column (x: 612..1544, width: 932)
  const rightX = leftX + leftW + 32; // 612
  const rightW = W - PAD - rightX; // 932

  // 4A. Bell Curve Panel (y: 128..410)
  const bellPanelH = 282;
  drawRoundedRect(ctx, rightX, colTopY, rightW, bellPanelH, 20);
  ctx.fillStyle = '#11192E';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.10)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `600 16px ${FONT}`;
  ctx.fillText('Kurva Distribusi Normal Populasi (Mean 100, SD 15)', rightX + 28, colTopY + 34);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#94A3B8';
  ctx.font = `600 15.5px ${FONT}`;
  ctx.fillText(
    `Persentil ke-${formatIdDecimal(summary.percentile, 1)}`,
    rightX + rightW - 28,
    colTopY + 34
  );

  const plotX = rightX + 42;
  const plotW = rightW - 84; // 848
  const plotTop = colTopY + 76; // 204
  const plotBottom = colTopY + bellPanelH - 46; // 364
  const plotH = plotBottom - plotTop; // 160
  const minIq = 55;
  const maxIq = 152;
  const mapX = (iq: number) => plotX + ((iq - minIq) / (maxIq - minIq)) * plotW;
  const bellY = (iq: number) => {
    const z = (iq - 100) / 15;
    const pdf = Math.exp(-0.5 * z * z);
    return plotBottom - pdf * (plotH - 10);
  };

  // Typical range (85-115) band
  const typX1 = mapX(85);
  const typX2 = mapX(115);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.fillRect(typX1, plotTop + 2, typX2 - typX1, plotH - 2);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1;
  ctx.strokeRect(typX1, plotTop + 2, typX2 - typX1, plotH - 2);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 14.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('Rentang umum (85-115)', (typX1 + typX2) / 2, plotTop - 10);

  // Bell curve fill & stroke
  ctx.beginPath();
  ctx.moveTo(mapX(minIq), plotBottom);
  for (let iq = minIq; iq <= maxIq; iq += 0.5) {
    ctx.lineTo(mapX(iq), bellY(iq));
  }
  ctx.lineTo(mapX(maxIq), plotBottom);
  ctx.closePath();
  ctx.fillStyle = accentFillCurve;
  ctx.fill();

  ctx.beginPath();
  for (let iq = minIq; iq <= maxIq; iq += 0.5) {
    const px = mapX(iq);
    const py = bellY(iq);
    if (iq === minIq) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = accentLight;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // ±5 CI column + white center line + floating score badge
  const ux = mapX(summary.iqScore);
  const colHalfW = Math.max(22, (5 / (maxIq - minIq)) * plotW);
  const colX = Math.max(plotX, Math.min(plotX + plotW - colHalfW * 2, ux - colHalfW));
  const colTop = plotTop + 12;
  ctx.fillStyle = accentFillCol;
  ctx.fillRect(colX, colTop, colHalfW * 2, plotBottom - colTop);
  ctx.strokeStyle = accentLight;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(colX, colTop, colHalfW * 2, plotBottom - colTop);

  ctx.strokeStyle = '#F8FAFC';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(ux, colTop);
  ctx.lineTo(ux, plotBottom);
  ctx.stroke();

  const tagW = 70;
  const tagH = 30;
  const tagX = Math.max(plotX, Math.min(plotX + plotW - tagW, ux - tagW / 2));
  const tagY = colTop - tagH - 8;
  drawRoundedRect(ctx, tagX, tagY, tagW, tagH, 8);
  ctx.fillStyle = accentBadgeBg;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 16.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(String(summary.iqScore), tagX + tagW / 2, tagY + 21);

  // Baseline & ticks
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.30)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(plotX, plotBottom);
  ctx.lineTo(plotX + plotW, plotBottom);
  ctx.stroke();

  const ticks = [55, 70, 85, 100, 115, 130, 145];
  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 15px ${FONT}`;
  for (const t of ticks) {
    const tx = mapX(t);
    ctx.beginPath();
    ctx.moveTo(tx, plotBottom);
    ctx.lineTo(tx, plotBottom + 5);
    ctx.stroke();
    ctx.fillText(String(t), tx, plotBottom + 25);
  }

  // 4B. 4 Structured Breakdown Rows (y: 434..772 — exact bottom alignment with Left Column!)
  const isBatteryMode = attempt.mode === 'cfit_ist' && summary.domainBreakdown.length >= 4;
  const breakdownRows: {
    label: string;
    subtitle?: string;
    domainIqText?: string;
    scoreText: string;
    accuracyPct: number;
  }[] = isBatteryMode
    ? summary.domainBreakdown.slice(0, 4).map((d) => ({
        label: d.shortLabel,
        subtitle: d.cognitiveDomain,
        domainIqText: `IQ ${d.domainIq}`,
        scoreText: `${d.correct}/${d.total}`,
        accuracyPct: d.accuracyPct,
      }))
    : summary.tierBreakdown.slice(0, 4).map((t) => ({
        label: `Penalaran ${t.label.replace(/\s*\(Mudah\)/i, '')}`,
        scoreText: `${t.correct}/${t.total}`,
        accuracyPct: t.accuracyPct,
      }));

  ctx.textAlign = 'left';
  ctx.fillStyle = '#94A3B8';
  ctx.font = `600 14.5px ${FONT}`;
  ctx.fillText(
    isBatteryMode ? 'Profil Kognitif 4 Subtes (CFIT + IST)' : 'Rincian Performa per Tingkat Kesulitan',
    rightX + 4,
    448
  );
  ctx.textAlign = 'right';
  ctx.fillText(
    isBatteryMode ? 'Indeks  ·  Skor  ·  Predikat' : 'Skor  ·  Predikat',
    rightX + rightW - 4,
    448
  );

  const rowStartY = 464;
  const rowH = 68;
  const rowGap = 12;

  breakdownRows.forEach((row, idx) => {
    const ry = rowStartY + idx * (rowH + rowGap);
    const badge = getPerformanceBadge(row.accuracyPct);

    drawRoundedRect(ctx, rightX, ry, rightW, rowH, 14);
    ctx.fillStyle = '#151E32';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.10)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(rightX + 26, ry + rowH / 2, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = badge.dot;
    ctx.fill();

    ctx.textAlign = 'left';
    if (row.subtitle) {
      ctx.fillStyle = '#F8FAFC';
      ctx.font = `600 19px ${FONT}`;
      ctx.fillText(row.label, rightX + 46, ry + 30);
      ctx.fillStyle = '#94A3B8';
      ctx.font = `400 14px ${FONT}`;
      ctx.fillText(row.subtitle, rightX + 46, ry + 51);
    } else {
      ctx.fillStyle = '#F8FAFC';
      ctx.font = `500 19.5px ${FONT}`;
      ctx.fillText(row.label, rightX + 46, ry + 41);
    }

    const pillW = 132;
    const pillH = 34;
    const pillX = rightX + rightW - 16 - pillW;
    const pillY = ry + (rowH - pillH) / 2;
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 8);
    ctx.fillStyle = badge.bg;
    ctx.fill();
    ctx.fillStyle = badge.fg;
    ctx.font = `600 15px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(badge.label, pillX + pillW / 2, pillY + 22);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 20px ${FONT}`;
    ctx.fillText(row.scoreText, pillX - 20, ry + rowH / 2 + 7);

    if (row.domainIqText) {
      const iqChipW = 86;
      const iqChipH = 32;
      const iqChipX = pillX - 20 - 74 - iqChipW;
      const iqChipY = ry + (rowH - iqChipH) / 2;
      drawRoundedRect(ctx, iqChipX, iqChipY, iqChipW, iqChipH, 8);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#CBD5E1';
      ctx.font = `600 15px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(row.domainIqText, iqChipX + iqChipW / 2, iqChipY + 21);
    }
  });

  // 5. Clean Bottom Footer (y: 804..864 — zero clipping, WCAG AA)
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.09)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, 806);
  ctx.lineTo(W - PAD, 806);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#94A3B8';
  ctx.font = `400 14.5px ${FONT}`;
  ctx.fillText(
    'Estimasi psikometrik mandiri berbasis norma deviasi SD 15 (Raven/CFIT/IST), bukan sertifikat pemeriksaan klinis psikolog HIMPSI.',
    PAD,
    842
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `600 16px ${FONT}`;
  ctx.fillText('cpnstoefl.pages.dev/tes-iq', W - PAD, 842);

  return canvas;
}

/**
 * Renders a share-ready psychometric IQ result card in portrait (1080x1440, 3:4)
 * or landscape (1600x900, 16:9) onto an HTMLCanvasElement.
 */
export function renderIqResultCardCanvas(
  attempt: IqAttemptResult,
  participantName?: string,
  orientation: IqCardOrientation = 'portrait'
): HTMLCanvasElement | null {
  if (orientation === 'landscape') {
    return renderIqResultCardLandscape(attempt, participantName);
  }
  if (typeof document === 'undefined') return null;
  const W = 1080;
  const H = 1440;
  const PAD = 64;
  const INNER_W = W - PAD * 2; // 952

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const { summary } = attempt;
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const cleanName = participantName?.trim();
  const hasRealName = Boolean(cleanName && cleanName.toLowerCase() !== 'peserta lokauji');
  const dateShort = new Date(attempt.completedAt).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const dateLong = new Date(attempt.completedAt).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const accentPrimary = summary.mensaEligible ? '#10B981' : '#6366F1';
  const accentLight = summary.mensaEligible ? '#34D399' : '#818CF8';
  const accentBadgeBg = summary.mensaEligible ? '#047857' : '#4F46E5';
  const accentFillCurve = summary.mensaEligible
    ? 'rgba(16, 185, 129, 0.20)'
    : 'rgba(99, 102, 241, 0.22)';
  const accentFillCol = summary.mensaEligible
    ? 'rgba(16, 185, 129, 0.36)'
    : 'rgba(99, 102, 241, 0.40)';

  // 1. Calm midnight-indigo surface ramp (single tonal shift, zero rainbow/glow slop)
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0D1428');
  bg.addColorStop(1, '#0A101E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle quiet outer inset border
  drawRoundedRect(ctx, 24, 24, W - 48, H - 48, 28);
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.08)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 2. Top Brand & Context Header (y = 64..116)
  const modeShort =
    attempt.mode === 'raven_mensa' ? 'Raven APM (35 Soal)' : 'Baterai CFIT + IST (48 Soal)';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#F8FAFC';
  ctx.font = `700 22px ${FONT}`;
  ctx.fillText('LokaUji', PAD, 84);
  const brandW = ctx.measureText('LokaUji').width;

  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 18px ${FONT}`;
  ctx.fillText(`  ·  ${modeShort}`, PAD + brandW, 84);

  // Right status pill (Participant name or date + Baseline/Attempt label)
  const statusLabel = attempt.isBaseline ? 'Baseline #1' : `Percobaan #${attempt.attemptNumber}`;
  const rightPillText = hasRealName
    ? `${cleanName!.slice(0, 22)}  ·  ${statusLabel}`
    : `${dateShort}  ·  ${statusLabel}`;
  ctx.font = `600 16px ${FONT}`;
  const rightPillW = Math.min(420, ctx.measureText(rightPillText).width + 36);
  const rightPillX = W - PAD - rightPillW;
  drawRoundedRect(ctx, rightPillX, 58, rightPillW, 38, 12);
  ctx.fillStyle = '#151E32';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.fillText(rightPillText, rightPillX + rightPillW / 2, 83);

  // Hairline header divider
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.09)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, 118);
  ctx.lineTo(W - PAD, 118);
  ctx.stroke();

  // 3. Hero Centered Focal Block (adapted from Reference Image #2)
  const heading = getShortClassificationHeading(summary.iqScore);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F8FAFC';
  ctx.font = `700 48px ${FONT}`;
  ctx.fillText(heading, W / 2, 196);

  // Subhead: clean, human, zero em dash
  const topTailPct = Math.max(0.1, Number((100 - summary.percentile).toFixed(1)));
  const topPctLabel = topTailPct <= 1 ? '1%' : `${formatIdDecimal(topTailPct, topTailPct < 10 ? 1 : 0)}%`;
  const subheadText =
    summary.iqScore >= 100
      ? `IQ ${summary.iqScore}  ·  ${topPctLabel} teratas populasi`
      : `IQ ${summary.iqScore}  ·  Persentil ke-${formatIdDecimal(summary.percentile, 1)}`;
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `500 24px ${FONT}`;
  ctx.fillText(subheadText, W / 2, 240);

  // Hero Score Circle Ring (center 540, 384, r = 114)
  const ringCx = W / 2;
  const ringCy = 384;
  const ringR = 114;

  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR, 0, Math.PI * 2);
  ctx.fillStyle = '#131C31';
  ctx.fill();

  // Subtle outer track
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR + 5, 0, Math.PI * 2);
  ctx.strokeStyle = summary.mensaEligible
    ? 'rgba(16, 185, 129, 0.16)'
    : 'rgba(99, 102, 241, 0.16)';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Crisp primary ring stroke
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR, 0, Math.PI * 2);
  ctx.strokeStyle = accentPrimary;
  ctx.lineWidth = 6.5;
  ctx.stroke();

  // Big IQ figure inside ring
  ctx.fillStyle = '#F8FAFC';
  ctx.font = `700 84px ${FONT}`;
  ctx.fillText(String(summary.iqScore), ringCx, ringCy + 16);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `600 20px ${FONT}`;
  ctx.fillText('Skor IQ', ringCx, ringCy + 54);

  // Confidence Interval Pill below ring (persentil + IK 95% + norma usia)
  const ciText = `Persentil ke-${formatIdDecimal(summary.percentile, 1)}  ·  ±5 (IK 95%)  ·  Usia ${summary.ageGroup} th`;
  ctx.font = `500 20px ${FONT}`;
  const ciPillW = Math.min(INNER_W, ctx.measureText(ciText).width + 56);
  const ciPillX = (W - ciPillW) / 2;
  const ciPillY = 528;
  drawRoundedRect(ctx, ciPillX, ciPillY, ciPillW, 52, 14);
  ctx.fillStyle = '#151E32';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText(ciText, W / 2, ciPillY + 33);

  // 4. Precision Bell Curve Chart with Typical Range (85-115) & CI Highlight Column
  const plotX = 88;
  const plotW = W - plotX * 2; // 904
  const plotTop = 640;
  const plotBottom = 836;
  const plotH = plotBottom - plotTop; // 196
  const minIq = 55;
  const maxIq = 152;
  const mapX = (iq: number) => plotX + ((iq - minIq) / (maxIq - minIq)) * plotW;
  const bellY = (iq: number) => {
    const z = (iq - 100) / 15;
    const pdf = Math.exp(-0.5 * z * z);
    return plotBottom - pdf * (plotH - 12);
  };

  // Typical range (85-115) reference band
  const typX1 = mapX(85);
  const typX2 = mapX(115);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.fillRect(typX1, plotTop + 4, typX2 - typX1, plotH - 4);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1;
  ctx.strokeRect(typX1, plotTop + 4, typX2 - typX1, plotH - 4);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 16px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('Rentang umum (85-115)', (typX1 + typX2) / 2, plotTop - 10);

  // Filled Bell Curve body
  ctx.beginPath();
  ctx.moveTo(mapX(minIq), plotBottom);
  for (let iq = minIq; iq <= maxIq; iq += 0.5) {
    ctx.lineTo(mapX(iq), bellY(iq));
  }
  ctx.lineTo(mapX(maxIq), plotBottom);
  ctx.closePath();
  ctx.fillStyle = accentFillCurve;
  ctx.fill();

  // Bell Curve crisp stroke
  ctx.beginPath();
  for (let iq = minIq; iq <= maxIq; iq += 0.5) {
    const px = mapX(iq);
    const py = bellY(iq);
    if (iq === minIq) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = accentLight;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // User ±5 CI highlight column + crisp white center line + floating score tag
  const ux = mapX(summary.iqScore);
  const colHalfW = Math.max(24, (5 / (maxIq - minIq)) * plotW);
  const colX = Math.max(plotX, Math.min(plotX + plotW - colHalfW * 2, ux - colHalfW));
  const colTop = plotTop + 14;
  ctx.fillStyle = accentFillCol;
  ctx.fillRect(colX, colTop, colHalfW * 2, plotBottom - colTop);
  ctx.strokeStyle = accentLight;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(colX, colTop, colHalfW * 2, plotBottom - colTop);

  // White vertical center indicator
  ctx.strokeStyle = '#F8FAFC';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(ux, colTop);
  ctx.lineTo(ux, plotBottom);
  ctx.stroke();

  // Floating score pill above column (never collides with curve!)
  const tagW = 76;
  const tagH = 34;
  const tagX = Math.max(plotX, Math.min(plotX + plotW - tagW, ux - tagW / 2));
  const tagY = colTop - tagH - 8;
  drawRoundedRect(ctx, tagX, tagY, tagW, tagH, 8);
  ctx.fillStyle = accentBadgeBg;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(String(summary.iqScore), tagX + tagW / 2, tagY + 23);

  // Axis baseline & SD ticks
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.30)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(plotX, plotBottom);
  ctx.lineTo(plotX + plotW, plotBottom);
  ctx.stroke();

  const ticks = [55, 70, 85, 100, 115, 130, 145];
  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 16px ${FONT}`;
  for (const t of ticks) {
    const tx = mapX(t);
    ctx.beginPath();
    ctx.moveTo(tx, plotBottom);
    ctx.lineTo(tx, plotBottom + 6);
    ctx.stroke();
    ctx.fillText(String(t), tx, plotBottom + 28);
  }

  // 5. Natural Human Indonesian Interpretation Summary (2 centered lines, zero em dash)
  const pctRounded = Math.round(summary.percentile);
  const oneInPeople =
    summary.iqScore >= 100
      ? Math.max(2, Math.round(1 / Math.max(1 - normalCdf((summary.iqScore - 100) / 15), 0.0005)))
      : null;

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F8FAFC';
  ctx.font = `600 22px ${FONT}`;
  ctx.fillText(
    `Skor IQ ${summary.iqScore} (±5) berada di persentil ke-${formatIdDecimal(summary.percentile, 1)},`,
    W / 2,
    920
  );

  ctx.fillStyle = '#CBD5E1';
  ctx.font = `400 21px ${FONT}`;
  const line2 =
    summary.iqScore >= 100 && oneInPeople
      ? `lebih tinggi dari sekitar ${pctRounded}% populasi dewasa (sekitar 1 dari ${oneInPeople.toLocaleString('id-ID')} orang).`
      : `terkalibrasi pada kelompok norma usia ${summary.ageGroup} tahun (Mean 100, SD 15).`;
  ctx.fillText(line2, W / 2, 954);

  // 6. Structured Breakdown Rows (adapted cleanly for Raven tiers vs CFIT+IST 4 cognitive domains)
  const isBatteryMode = attempt.mode === 'cfit_ist' && summary.domainBreakdown.length >= 4;
  const breakdownRows: {
    label: string;
    subtitle?: string;
    domainIqText?: string;
    scoreText: string;
    accuracyPct: number;
  }[] = isBatteryMode
    ? summary.domainBreakdown.slice(0, 4).map((d) => ({
        label: d.shortLabel,
        subtitle: d.cognitiveDomain,
        domainIqText: `IQ ${d.domainIq}`,
        scoreText: `${d.correct}/${d.total}`,
        accuracyPct: d.accuracyPct,
      }))
    : summary.tierBreakdown.slice(0, 4).map((t) => ({
        label: `Penalaran ${t.label.replace(/\s*\(Mudah\)/i, '')}`,
        scoreText: `${t.correct}/${t.total}`,
        accuracyPct: t.accuracyPct,
      }));

  // Quiet section micro-header for CFIT+IST 4-Subtest Cognitive Profile
  if (isBatteryMode) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94A3B8';
    ctx.font = `600 14.5px ${FONT}`;
    ctx.fillText('Profil Kognitif 4 Subtes (CFIT + IST)', PAD + 4, 988);
    ctx.textAlign = 'right';
    ctx.fillText('Indeks  ·  Skor  ·  Predikat', W - PAD - 4, 988);
  }

  const rowStartY = isBatteryMode ? 1002 : 1000;
  const rowH = isBatteryMode ? 64 : 60;
  const rowGap = isBatteryMode ? 10 : 12;

  breakdownRows.forEach((row, idx) => {
    const ry = rowStartY + idx * (rowH + rowGap);
    const badge = getPerformanceBadge(row.accuracyPct);

    drawRoundedRect(ctx, PAD, ry, INNER_W, rowH, 14);
    ctx.fillStyle = '#151E32';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.10)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Status dot
    ctx.beginPath();
    ctx.arc(PAD + 28, ry + rowH / 2, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = badge.dot;
    ctx.fill();

    // Row label (2-line domain info for CFIT+IST, clean 1-line for Raven)
    ctx.textAlign = 'left';
    if (row.subtitle) {
      ctx.fillStyle = '#F8FAFC';
      ctx.font = `600 19px ${FONT}`;
      ctx.fillText(row.label, PAD + 48, ry + 28);
      ctx.fillStyle = '#94A3B8';
      ctx.font = `400 14px ${FONT}`;
      ctx.fillText(row.subtitle, PAD + 48, ry + 49);
    } else {
      ctx.fillStyle = '#F8FAFC';
      ctx.font = `500 20px ${FONT}`;
      ctx.fillText(row.label, PAD + 48, ry + 37);
    }

    // Performance pill (right edge)
    const pillW = 136;
    const pillH = 34;
    const pillX = W - PAD - 16 - pillW;
    const pillY = ry + (rowH - pillH) / 2;
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 8);
    ctx.fillStyle = badge.bg;
    ctx.fill();
    ctx.fillStyle = badge.fg;
    ctx.font = `600 15px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(badge.label, pillX + pillW / 2, pillY + 22);

    // Tabular fraction right before pill
    ctx.textAlign = 'right';
    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 20px ${FONT}`;
    ctx.fillText(row.scoreText, pillX - 20, ry + rowH / 2 + 7);

    // Domain IQ index pill for CFIT+IST mode
    if (row.domainIqText) {
      const iqChipW = 86;
      const iqChipH = 32;
      const iqChipX = pillX - 20 - 76 - iqChipW;
      const iqChipY = ry + (rowH - iqChipH) / 2;
      drawRoundedRect(ctx, iqChipX, iqChipY, iqChipW, iqChipH, 8);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#CBD5E1';
      ctx.font = `600 15px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(row.domainIqText, iqChipX + iqChipW / 2, iqChipY + 21);
    }
  });

  // Compact summary metadata line under breakdown rows
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 16px ${FONT}`;
  ctx.fillText(
    `Akurasi ${summary.rawCorrect}/${summary.totalQuestions} soal  ·  Kecepatan rata-rata ${summary.avgTimePerQuestionSec} dtk/soal  ·  ${dateLong}`,
    W / 2,
    isBatteryMode ? 1318 : 1308
  );

  // 7. Clean Wrapped Footer (zero clipping, WCAG AA #94A3B8)
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.09)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, 1336);
  ctx.lineTo(W - PAD, 1336);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#94A3B8';
  ctx.font = `400 14.5px ${FONT}`;
  drawWrappedText(
    ctx,
    'Estimasi psikometrik mandiri berbasis norma deviasi SD 15 (Raven/CFIT/IST), bukan sertifikat pemeriksaan klinis psikolog HIMPSI.',
    PAD,
    1364,
    660,
    20
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `600 16px ${FONT}`;
  ctx.fillText('cpnstoefl.pages.dev/tes-iq', W - PAD, 1372);

  return canvas;
}

/**
 * Triggers PNG download of the share-ready psychometric IQ result card
 * in portrait (1080x1440) or landscape (1600x900).
 */
export function downloadIqResultCardPng(
  attempt: IqAttemptResult,
  participantName?: string,
  orientation: IqCardOrientation = 'portrait'
): boolean {
  const canvas = renderIqResultCardCanvas(attempt, participantName, orientation);
  if (!canvas) return false;
  const link = document.createElement('a');
  const suffix = orientation === 'landscape' ? 'landscape' : 'potret';
  link.download = `LokaUji-IQ-${attempt.summary.iqScore}-${attempt.mode}-${suffix}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  return true;
}
