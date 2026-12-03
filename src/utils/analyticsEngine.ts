import type {
  ExamCategory,
  ExamSessionResult,
  ExamSetNumber,
  LeaderboardEntry,
  LeaderboardResponse,
  UniversalQuestion,
} from '../types/question';
import type { CloudUser } from '../services/cloudAuth';
import type { ParticipantProgressSummary } from './formationAdvisor';
import { classifyQuestionSubtest, type SubtestBucketDef } from './practiceTaxonomy';
import { CATEGORY_META, scoreSingleQuestion } from './scoring';

export interface CalendarDayCell {
  isoDate: string; // YYYY-MM-DD (local)
  dayShort: string; // Sen, Sel, ...
  dayNum: number;
  sessionsCount: number;
  questionsAnswered: number;
  minutesStudied: number;
  intensity: 0 | 1 | 2 | 3;
  isToday: boolean;
}

export interface StudyStreakSummary {
  currentStreakDays: number;
  longestStreakDays: number;
  studiedToday: boolean;
  activeDaysLast30: number;
  totalMinutesLast30: number;
  last7Days: CalendarDayCell[];
  last30Days: CalendarDayCell[];
}

export interface SubtopicPerformanceItem {
  bucket: SubtestBucketDef;
  answered: number;
  correctOrFull: number;
  scoreEarned: number;
  scorePossible: number;
  accuracyPct: number;
  avgTimeSec: number;
}

export interface TkpChoiceDistribution {
  totalTkpAnswered: number;
  counts: Record<1 | 2 | 3 | 4 | 5, number>;
  pcts: Record<1 | 2 | 3 | 4 | 5, number>;
  avgPointsPerQuestion: number;
  insight: string;
}

export interface SpeedAccuracyMetric {
  category: ExamCategory;
  label: string;
  answered: number;
  accuracyPct: number;
  avgSecPerQuestion: number;
  benchmarkSec: number;
  quadrant: 'CEPAT_TEPAT' | 'LAMBAT_TEPAT' | 'TERBURU_BURU' | 'PERLU_LATIHAN';
  quadrantLabel: string;
}

export interface WeeklyRecommendation {
  title: string;
  detail: string;
  ctaLabel: string;
  targetView: 'tryout' | 'practice' | 'materials';
  practiceCategory?: 'TWK' | 'TIU' | 'TKP' | 'CAMPUR' | 'SKB' | 'TOEFL';
  badge: string;
}

const DAY_SHORTS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const;

function toLocalIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computeStudyStreakAndHeatmap(
  sessions: ExamSessionResult[],
  now = new Date()
): StudyStreakSummary {
  const byDay = new Map<string, { sessions: number; questions: number; seconds: number }>();
  for (const s of sessions) {
    const dt = new Date(s.completedAt);
    if (Number.isNaN(dt.getTime())) continue;
    const key = toLocalIsoDate(dt);
    const cur = byDay.get(key) ?? { sessions: 0, questions: 0, seconds: 0 };
    cur.sessions += 1;
    cur.questions += s.breakdown.reduce((acc, b) => acc + b.answered, 0);
    cur.seconds += Math.max(0, s.durationSec || 0);
    byDay.set(key, cur);
  }

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayIso = toLocalIsoDate(todayStart);

  // Build 30-day calendar (oldest -> today)
  const last30Days: CalendarDayCell[] = [];
  for (let offset = 29; offset >= 0; offset -= 1) {
    const d = new Date(todayStart);
    d.setDate(todayStart.getDate() - offset);
    const iso = toLocalIsoDate(d);
    const stat = byDay.get(iso);
    const q = stat?.questions ?? 0;
    const intensity: 0 | 1 | 2 | 3 = q === 0 ? 0 : q < 15 ? 1 : q < 45 ? 2 : 3;
    last30Days.push({
      isoDate: iso,
      dayShort: DAY_SHORTS_ID[d.getDay()],
      dayNum: d.getDate(),
      sessionsCount: stat?.sessions ?? 0,
      questionsAnswered: q,
      minutesStudied: Math.round((stat?.seconds ?? 0) / 60),
      intensity,
      isToday: iso === todayIso,
    });
  }

  const last7Days = last30Days.slice(-7);
  const studiedToday = (byDay.get(todayIso)?.sessions ?? 0) > 0;

  // Current streak (includes today, or yesterday if today not yet studied)
  let currentStreakDays = 0;
  const cursor = new Date(todayStart);
  if (!studiedToday) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (byDay.has(toLocalIsoDate(cursor))) {
    currentStreakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Longest streak across all recorded dates
  const allDates = Array.from(byDay.keys()).sort();
  let longestStreakDays = 0;
  let running = 0;
  let prevTime: number | null = null;
  for (const iso of allDates) {
    const [y, m, d] = iso.split('-').map(Number);
    const t = Date.UTC(y, m - 1, d);
    if (prevTime !== null && t - prevTime === 86_400_000) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreakDays) longestStreakDays = running;
    prevTime = t;
  }

  const activeDaysLast30 = last30Days.filter((c) => c.sessionsCount > 0).length;
  const totalMinutesLast30 = last30Days.reduce((sum, c) => sum + c.minutesStudied, 0);

  return {
    currentStreakDays,
    longestStreakDays,
    studiedToday,
    activeDaysLast30,
    totalMinutesLast30,
    last7Days,
    last30Days,
  };
}

export function computeSubtopicPerformance(
  sessions: ExamSessionResult[],
  questions: UniversalQuestion[]
): {
  all: SubtopicPerformanceItem[];
  weak: SubtopicPerformanceItem[];
  strong: SubtopicPerformanceItem[];
} {
  const qById = new Map(questions.map((q) => [q.id, q]));
  const acc = new Map<
    string,
    {
      bucket: SubtestBucketDef;
      answered: number;
      correctOrFull: number;
      scoreEarned: number;
      scorePossible: number;
      totalTimeSec: number;
    }
  >();

  for (const s of sessions) {
    if (!s.answers) continue;
    for (const [qId, rec] of Object.entries(s.answers)) {
      const q = qById.get(qId);
      if (!q || q.type === 'cloze') continue;
      const scored = scoreSingleQuestion(q, rec);
      if (!scored.isAnswered) continue;
      const bucket = classifyQuestionSubtest(q);
      const item = acc.get(bucket.id) ?? {
        bucket,
        answered: 0,
        correctOrFull: 0,
        scoreEarned: 0,
        scorePossible: 0,
        totalTimeSec: 0,
      };
      item.answered += 1;
      if (scored.isCorrect) item.correctOrFull += 1;
      item.scoreEarned += scored.score;
      item.scorePossible += scored.maxScore;
      item.totalTimeSec += Math.max(0, rec.timeSpentSec || 0);
      acc.set(bucket.id, item);
    }
  }

  const all: SubtopicPerformanceItem[] = Array.from(acc.values())
    .map((item) => ({
      bucket: item.bucket,
      answered: item.answered,
      correctOrFull: item.correctOrFull,
      scoreEarned: item.scoreEarned,
      scorePossible: item.scorePossible,
      accuracyPct:
        item.scorePossible > 0 ? Math.round((item.scoreEarned / item.scorePossible) * 100) : 0,
      avgTimeSec: item.answered > 0 ? Math.round(item.totalTimeSec / item.answered) : 0,
    }))
    .sort((a, b) => a.accuracyPct - b.accuracyPct || b.answered - a.answered);

  return {
    all,
    weak: all.filter((x) => x.accuracyPct < 70),
    strong: [...all.filter((x) => x.accuracyPct >= 70)].sort(
      (a, b) => b.accuracyPct - a.accuracyPct
    ),
  };
}

export function computeTkpChoicePattern(
  sessions: ExamSessionResult[],
  questions: UniversalQuestion[]
): TkpChoiceDistribution {
  const qById = new Map(questions.map((q) => [q.id, q]));
  const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalTkpAnswered = 0;
  let totalPoints = 0;

  for (const s of sessions) {
    if (!s.answers) continue;
    for (const [qId, rec] of Object.entries(s.answers)) {
      const q = qById.get(qId);
      if (!q || q.category !== 'TKP' || !rec.selectedLabel) continue;
      const scored = scoreSingleQuestion(q, rec);
      if (!scored.isAnswered) continue;
      const w = Math.max(1, Math.min(5, Math.round(scored.score))) as 1 | 2 | 3 | 4 | 5;
      counts[w] += 1;
      totalTkpAnswered += 1;
      totalPoints += w;
    }
  }

  const pct = (w: 1 | 2 | 3 | 4 | 5) =>
    totalTkpAnswered > 0 ? Math.round((counts[w] / totalTkpAnswered) * 100) : 0;

  const pcts: Record<1 | 2 | 3 | 4 | 5, number> = {
    1: pct(1),
    2: pct(2),
    3: pct(3),
    4: pct(4),
    5: pct(5),
  };

  const avgPointsPerQuestion =
    totalTkpAnswered > 0 ? Math.round((totalPoints / totalTkpAnswered) * 100) / 100 : 0;

  let insight = 'Kerjakan Try Out SKD atau Latihan TKP untuk melihat distribusi pilihan poin 1–5 kamu.';
  if (totalTkpAnswered > 0) {
    if (pcts[5] >= 55) {
      insight = `Sangat tajam! ${pcts[5]}% jawaban TKP kamu meraih poin maksimal (5). Pertahankan perspektif pelayanan publik proaktif & BerAKHLAK.`;
    } else if (pcts[4] + pcts[5] >= 75) {
      insight = `Sudah stabil di area aman (${pcts[4] + pcts[5]}% meraih poin 4–5). Bedah perbedaan opsi poin 4 vs 5 agar tembus skor TKP ≥ 200.`;
    } else {
      insight = `Masih ${pcts[1] + pcts[2] + pcts[3]}% pilihan berada di poin 1–3. Biasakan memilih opsi yang solutif, proaktif, dan taat SOP tanpa menyalahkan pihak lain.`;
    }
  }

  return { totalTkpAnswered, counts, pcts, avgPointsPerQuestion, insight };
}

export function computeSpeedAccuracyMetrics(
  sessions: ExamSessionResult[],
  questions: UniversalQuestion[]
): SpeedAccuracyMetric[] {
  const qById = new Map(questions.map((q) => [q.id, q]));
  const trackedCats: ExamCategory[] = [
    'TWK',
    'TIU',
    'TKP',
    'SKB_BPKP',
    'SKB_KEMENKEU',
    'TOEFL_LISTENING',
    'TOEFL_STRUCTURE',
    'TOEFL_READING',
  ];

  const buckets = new Map<
    ExamCategory,
    { answered: number; scoreEarned: number; scorePossible: number; totalSec: number }
  >();

  for (const s of sessions) {
    if (!s.answers) continue;
    for (const [qId, rec] of Object.entries(s.answers)) {
      const q = qById.get(qId);
      if (!q || !trackedCats.includes(q.category)) continue;
      const scored = scoreSingleQuestion(q, rec);
      if (!scored.isAnswered) continue;
      const cur = buckets.get(q.category) ?? {
        answered: 0,
        scoreEarned: 0,
        scorePossible: 0,
        totalSec: 0,
      };
      cur.answered += 1;
      cur.scoreEarned += scored.score;
      cur.scorePossible += scored.maxScore;
      cur.totalSec += Math.max(0, rec.timeSpentSec || 0);
      buckets.set(q.category, cur);
    }
  }

  const benchmarkByCat = (cat: ExamCategory): number => {
    if (cat === 'TWK') return 44;
    if (cat === 'TIU') return 60;
    if (cat === 'TKP') return 47;
    if (cat === 'TOEFL_LISTENING') return 35;
    if (cat === 'TOEFL_STRUCTURE') return 38;
    if (cat === 'TOEFL_READING') return 65;
    return 54;
  };

  return trackedCats
    .filter((cat) => (buckets.get(cat)?.answered ?? 0) > 0)
    .map((cat) => {
      const stat = buckets.get(cat)!;
      const accuracyPct =
        stat.scorePossible > 0 ? Math.round((stat.scoreEarned / stat.scorePossible) * 100) : 0;
      const avgSecPerQuestion = Math.round(stat.totalSec / Math.max(1, stat.answered));
      const benchmarkSec = benchmarkByCat(cat);
      const fast = avgSecPerQuestion <= benchmarkSec;
      const accurate = accuracyPct >= 70;

      const quadrant: SpeedAccuracyMetric['quadrant'] =
        fast && accurate
          ? 'CEPAT_TEPAT'
          : !fast && accurate
            ? 'LAMBAT_TEPAT'
            : fast && !accurate
              ? 'TERBURU_BURU'
              : 'PERLU_LATIHAN';

      const quadrantLabel =
        quadrant === 'CEPAT_TEPAT'
          ? 'Cepat & Tepat'
          : quadrant === 'LAMBAT_TEPAT'
            ? 'Akurat, Perlu Percepatan'
            : quadrant === 'TERBURU_BURU'
              ? 'Terburu-buru, Kurang Teliti'
              : 'Perlu Penguatan Konsep';

      return {
        category: cat,
        label: CATEGORY_META[cat].short,
        answered: stat.answered,
        accuracyPct,
        avgSecPerQuestion,
        benchmarkSec,
        quadrant,
        quadrantLabel,
      };
    });
}

export function generateWeeklyRecommendation(
  progress: ParticipantProgressSummary,
  weakSubtopics: SubtopicPerformanceItem[],
  sessions: ExamSessionResult[]
): WeeklyRecommendation {
  const hasFullSkd = sessions.some((s) => s.officialType === 'skd_real' && s.mode === 'cat');
  if (!hasFullSkd) {
    return {
      badge: 'Prioritas Utama',
      title: 'Kerjakan Tryout Akbar SKD Pertama (Mode CAT)',
      detail:
        'Ambil baseline skor resmi 110 soal (100 menit) untuk masuk Leaderboard Nasional Tryout Akbar dan membuka peta kelemahan sub-materi.',
      ctaLabel: 'Buka Tryout Akbar',
      targetView: 'tryout',
    };
  }

  if (weakSubtopics.length > 0) {
    const weakest = weakSubtopics[0];
    return {
      badge: `Akurasi ${weakest.accuracyPct}%`,
      title: `Perkuat Sub-Tes ${weakest.bucket.label} (${weakest.bucket.group})`,
      detail: `Dari ${weakest.answered} soal yang sudah dijawab, sub-tes ini masih di bawah zona aman 70%. Latih 10 soal fokus dengan pembahasan langsung.`,
      ctaLabel: `Latih ${weakest.bucket.group} 10 Soal`,
      targetView: 'practice',
      practiceCategory: weakest.bucket.group,
    };
  }

  if (progress.weakestSubtest && progress.weakestSubtest.gap > 0) {
    return {
      badge: `Gap -${progress.weakestSubtest.gap} poin`,
      title: `Kejar Target ${progress.weakestSubtest.category} Menuju ${progress.weakestSubtest.target}`,
      detail: `Proyeksi ${progress.weakestSubtest.category} saat ini ${progress.weakestSubtest.currentProjected ?? 0}. Tambah 1 sesi latihan fokus minggu ini untuk menutup selisih target.`,
      ctaLabel: `Latih ${progress.weakestSubtest.category}`,
      targetView: 'practice',
      practiceCategory: progress.weakestSubtest.category,
    };
  }

  return {
    badge: 'Zona Aman',
    title: 'Pertahankan Performa dengan Simulasi Sesi Berikutnya',
    detail:
      'Semua sub-materi yang kamu latih sudah berada di atas 70%. Uji konsistensimu di paket Tryout Akbar sesi lain atau simulasi TOEFL ITP.',
    ctaLabel: 'Pilih Try Out',
    targetView: 'tryout',
  };
}

/**
 * Local fallback leaderboard builder (used when running locally without Neon DB configured)
 * strictly enforcing Decision #2A: First CAT attempt for rank + bestScore & bestAttemptNumber.
 */
export function buildLocalLeaderboardFallback(
  sessions: ExamSessionResult[],
  user: CloudUser | null,
  params: {
    scope: 'package' | 'overall';
    officialType: 'skd_real' | 'skb_real' | 'toefl_real';
    examSet: ExamSetNumber;
    minDurationSec: number;
  }
): LeaderboardResponse {
  const matching = sessions
    .filter((s) => {
      if (s.mode !== 'cat' || s.officialType !== params.officialType) return false;
      if (params.scope === 'package' && (s.examSet ?? 1) !== params.examSet) return false;
      return true;
    })
    .sort((a, b) => Date.parse(a.completedAt) - Date.parse(b.completedAt));

  if (matching.length === 0) {
    return {
      configured: false,
      ...params,
      totalParticipants: 0,
      myRank: null,
      myPercentile: null,
      myEntry: null,
      entries: [],
    };
  }

  const getScore = (s: ExamSessionResult) =>
    params.officialType === 'toefl_real' ? (s.toeflScore?.totalScaled ?? s.totalScore) : s.totalScore;

  const first = matching[0];
  if (first.durationSec < params.minDurationSec) {
    return {
      configured: false,
      ...params,
      totalParticipants: 0,
      myRank: null,
      myPercentile: null,
      myEntry: null,
      entries: [],
    };
  }

  let bestScore = getScore(first);
  let bestAttemptNumber = 1;
  matching.forEach((s, idx) => {
    const sc = getScore(s);
    if (sc > bestScore) {
      bestScore = sc;
      bestAttemptNumber = idx + 1;
    }
  });

  const twk = first.breakdown.find((b) => b.category === 'TWK')?.score ?? null;
  const tiu = first.breakdown.find((b) => b.category === 'TIU')?.score ?? null;
  const tkp = first.breakdown.find((b) => b.category === 'TKP')?.score ?? null;
  const passedPg =
    params.officialType === 'skd_real'
      ? twk !== null && tiu !== null && tkp !== null && twk >= 65 && tiu >= 80 && tkp >= 166
      : params.officialType === 'toefl_real'
        ? (first.toeflScore?.totalScaled ?? 0) >= 450
        : first.maxScore > 0 && first.totalScore / first.maxScore >= 0.7;

  const entry: LeaderboardEntry = {
    rank: 1,
    userId: user?.id ?? 'local_user',
    displayName: user?.name ?? 'Kamu (Sesi Lokal)',
    domicileProvince: user?.domicileProvince ?? null,
    domicileCity: user?.domicileCity ?? null,
    avatarUrl: user?.avatarUrl ?? null,
    score: getScore(first),
    maxScore: params.officialType === 'toefl_real' ? 677 : first.maxScore,
    twkScore: twk,
    tiuScore: tiu,
    tkpScore: tkp,
    toeflScaled: first.toeflScore?.totalScaled ?? null,
    listeningScaled: first.toeflScore?.listeningScaled ?? null,
    structureScaled: first.toeflScore?.structureScaled ?? null,
    readingScaled: first.toeflScore?.readingScaled ?? null,
    passedPg,
    durationSec: first.durationSec,
    completedAt: first.completedAt,
    bestScore,
    bestAttemptNumber,
    totalAttempts: matching.length,
    isCurrentUser: true,
  };

  return {
    configured: false,
    ...params,
    totalParticipants: 1,
    myRank: 1,
    myPercentile: 100,
    myEntry: entry,
    entries: [entry],
  };
}

export interface PackageAttemptStats {
  totalAttempts: number;
  firstScore: number;
  firstPassed: boolean;
  bestScore: number;
  bestAttemptNumber: number;
  maxScore: number;
}

export function summarizePackageAttempts(
  sessions: ExamSessionResult[],
  officialType: 'skd_real' | 'skb_real' | 'toefl_real',
  examSet: ExamSetNumber
): PackageAttemptStats | null {
  const list = sessions
    .filter((s) => s.mode === 'cat' && s.officialType === officialType && (s.examSet ?? 1) === examSet)
    .sort((a, b) => Date.parse(a.completedAt) - Date.parse(b.completedAt));

  if (list.length === 0) return null;

  const scoreOf = (s: ExamSessionResult) =>
    officialType === 'toefl_real' ? (s.toeflScore?.totalScaled ?? s.totalScore) : s.totalScore;

  const first = list[0];
  let bestScore = scoreOf(first);
  let bestAttemptNumber = 1;
  list.forEach((s, idx) => {
    const sc = scoreOf(s);
    if (sc > bestScore) {
      bestScore = sc;
      bestAttemptNumber = idx + 1;
    }
  });

  const breakdown = first.breakdown ?? [];
  const twk = breakdown.find((b) => b.category === 'TWK')?.score ?? 0;
  const tiu = breakdown.find((b) => b.category === 'TIU')?.score ?? 0;
  const tkp = breakdown.find((b) => b.category === 'TKP')?.score ?? 0;
  const firstPassed =
    officialType === 'skd_real'
      ? twk >= 65 && tiu >= 80 && tkp >= 166
      : officialType === 'toefl_real'
        ? scoreOf(first) >= 450
        : first.maxScore > 0 && first.totalScore / first.maxScore >= 0.7;

  return {
    totalAttempts: list.length,
    firstScore: scoreOf(first),
    firstPassed,
    bestScore,
    bestAttemptNumber,
    maxScore: officialType === 'toefl_real' ? 677 : first.maxScore,
  };
}
