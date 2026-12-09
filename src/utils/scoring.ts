import type {
  BloomLevel,
  CategoryScoreBreakdown,
  CognitiveLevel,
  ErrorTag,
  ExamCategory,
  ExamSessionResult,
  ExamSetNumber,
  ToeflScoreSummary,
  UniversalQuestion,
  UserAnswerRecord,
} from '../types/question';
import { inferCognitiveLevel } from '../data/questionLevels';

export const ALL_COGNITIVE_LEVELS: CognitiveLevel[] = ['LOTS', 'MOTS', 'HOTS', 'HOTS_PLUS'];

export const LEVEL_META: Record<
  CognitiveLevel,
  {
    label: string;
    short: string;
    bloomRange: string;
    description: string;
    badgeClass: string;
  }
> = {
  LOTS: {
    label: 'LOTS (Dasar)',
    short: 'LOTS',
    bloomRange: 'C1-C2',
    description: 'Mengingat & Memahami (definisi, pasal, fakta regulasi, operasi dasar)',
    badgeClass: 'tag-level-lots',
  },
  MOTS: {
    label: 'MOTS (Menengah)',
    short: 'MOTS',
    bloomRange: 'C3',
    description: 'Menerapkan (rumus 1-2 langkah, prosedur rutin, SJT standar)',
    badgeClass: 'tag-level-mots',
  },
  HOTS: {
    label: 'HOTS (Analisis)',
    short: 'HOTS',
    bloomRange: 'C4',
    description: 'Menganalisis (studi kasus, jebakan regulasi, logika multi-tahap, figural)',
    badgeClass: 'tag-level-hots',
  },
  HOTS_PLUS: {
    label: 'HOTS+ (Evaluasi/Kompleks)',
    short: 'HOTS+',
    bloomRange: 'C5-C6',
    description: 'Evaluasi & Sintesis (analitis kompleks, matriks 3x3, forensik, CAATs ML/Graph/IoT, anti-radikalisme)',
    badgeClass: 'tag-level-hots-plus',
  },
};

export function getEffectiveLevel(q: UniversalQuestion): {
  difficultyLevel: CognitiveLevel;
  bloomCode: BloomLevel;
} {
  if (q.difficultyLevel && q.bloomCode) {
    return { difficultyLevel: q.difficultyLevel, bloomCode: q.bloomCode };
  }
  const inferred = inferCognitiveLevel(q);
  return {
    difficultyLevel: q.difficultyLevel ?? inferred.difficultyLevel,
    bloomCode: q.bloomCode ?? inferred.bloomCode,
  };
}

export const CATEGORY_META: Record<
  ExamCategory,
  {
    label: string;
    short: string;
    passingGrade?: number;
    officialCount?: number;
    group: 'SKD' | 'SKB' | 'RECALL' | 'TOEFL';
    track: 'CPNS' | 'TOEFL';
  }
> = {
  TWK: { label: 'Tes Wawasan Kebangsaan', short: 'TWK', passingGrade: 65, officialCount: 30, group: 'SKD', track: 'CPNS' },
  TIU: { label: 'Tes Intelegensia Umum', short: 'TIU', passingGrade: 80, officialCount: 35, group: 'SKD', track: 'CPNS' },
  TKP: { label: 'Tes Karakteristik Pribadi', short: 'TKP', passingGrade: 166, officialCount: 45, group: 'SKD', track: 'CPNS' },
  SKB_BPKP: { label: 'SKB BPKP (Audit & SPIP)', short: 'SKB BPKP', group: 'SKB', track: 'CPNS' },
  SKB_KEMENKEU: { label: 'SKB Kemenkeu (APBN & PBJ)', short: 'SKB Kemenkeu', group: 'SKB', track: 'CPNS' },
  CAATS: { label: 'CAATs & Audit Data Analytics', short: 'CAATs & AI', group: 'SKB', track: 'CPNS' },
  CLOZE: { label: 'Kartu Active Recall (Anki Cloze)', short: 'Anki Cloze', group: 'RECALL', track: 'CPNS' },
  TOEFL_LISTENING: {
    label: 'TOEFL Section 1: Listening Comprehension',
    short: 'TOEFL Listening',
    officialCount: 50,
    group: 'TOEFL',
    track: 'TOEFL',
  },
  TOEFL_STRUCTURE: {
    label: 'TOEFL Section 2: Structure & Written Expression',
    short: 'TOEFL Structure',
    officialCount: 40,
    group: 'TOEFL',
    track: 'TOEFL',
  },
  TOEFL_READING: {
    label: 'TOEFL Section 3: Reading Comprehension',
    short: 'TOEFL Reading',
    officialCount: 50,
    group: 'TOEFL',
    track: 'TOEFL',
  },
  UMUM: { label: 'Bank Soal Kustom', short: 'Kustom', group: 'SKB', track: 'CPNS' },
};

export function isToeflCategory(category: ExamCategory): boolean {
  return CATEGORY_META[category].track === 'TOEFL';
}

// Standard ETS TOEFL ITP Level 1 Conversion Tables (Raw Correct -> Scaled Section Score)
const ETS_LISTENING_SCALE = [
  24, 25, 26, 27, 28, 29, 30, 31, 32, 32,
  33, 35, 37, 37, 38, 41, 41, 42, 43, 44,
  45, 45, 46, 47, 47, 48, 48, 49, 49, 50,
  51, 51, 52, 52, 53, 54, 54, 55, 56, 57,
  57, 58, 59, 60, 61, 62, 63, 65, 66, 67,
  68,
];

const ETS_STRUCTURE_SCALE = [
  20, 20, 21, 22, 23, 25, 26, 27, 29, 31,
  33, 35, 36, 37, 38, 40, 40, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 50, 51, 52, 53,
  54, 55, 56, 57, 58, 60, 61, 63, 65, 67,
  68,
];

const ETS_READING_SCALE = [
  21, 22, 23, 23, 24, 25, 26, 27, 28, 28,
  29, 30, 31, 32, 34, 35, 36, 37, 38, 39,
  40, 41, 42, 43, 43, 44, 45, 46, 46, 47,
  48, 48, 49, 50, 51, 52, 52, 53, 54, 54,
  55, 56, 57, 58, 59, 60, 61, 63, 65, 66,
  67,
];

export function convertToeflSectionScore(
  section: 'TOEFL_LISTENING' | 'TOEFL_STRUCTURE' | 'TOEFL_READING',
  rawCorrect: number,
  totalInExam: number
): number {
  const table =
    section === 'TOEFL_LISTENING'
      ? ETS_LISTENING_SCALE
      : section === 'TOEFL_STRUCTURE'
        ? ETS_STRUCTURE_SCALE
        : ETS_READING_SCALE;
  const maxOfficial = table.length - 1; // 50, 40, 50
  if (totalInExam <= 0) return 31;
  const ratio = Math.max(0, Math.min(1, rawCorrect / totalInExam));
  const projectedRaw = Math.round(ratio * maxOfficial);
  return Math.max(31, table[Math.min(maxOfficial, projectedRaw)] ?? 31);
}

export function computeToeflScoreSummary(
  breakdown: CategoryScoreBreakdown[]
): ToeflScoreSummary | undefined {
  const l = breakdown.find((b) => b.category === 'TOEFL_LISTENING');
  const s = breakdown.find((b) => b.category === 'TOEFL_STRUCTURE');
  const r = breakdown.find((b) => b.category === 'TOEFL_READING');

  if (!l && !s && !r) return undefined;

  const listeningRaw = l?.correctCount ?? 0;
  const listeningTotal = l?.total ?? 0;
  const structureRaw = s?.correctCount ?? 0;
  const structureTotal = s?.total ?? 0;
  const readingRaw = r?.correctCount ?? 0;
  const readingTotal = r?.total ?? 0;

  // For single-section drill, estimate total by mirroring active section(s) average
  const activeScaled: number[] = [];
  const lScaled = listeningTotal > 0 ? convertToeflSectionScore('TOEFL_LISTENING', listeningRaw, listeningTotal) : null;
  const sScaled = structureTotal > 0 ? convertToeflSectionScore('TOEFL_STRUCTURE', structureRaw, structureTotal) : null;
  const rScaled = readingTotal > 0 ? convertToeflSectionScore('TOEFL_READING', readingRaw, readingTotal) : null;

  if (lScaled !== null) activeScaled.push(lScaled);
  if (sScaled !== null) activeScaled.push(sScaled);
  if (rScaled !== null) activeScaled.push(rScaled);

  const avgActive =
    activeScaled.length > 0
      ? Math.round(activeScaled.reduce((a, b) => a + b, 0) / activeScaled.length)
      : 31;

  const listeningScaled = lScaled ?? avgActive;
  const structureScaled = sScaled ?? avgActive;
  const readingScaled = rScaled ?? avgActive;

  const totalScaled = Math.max(
    310,
    Math.min(677, Math.round(((listeningScaled + structureScaled + readingScaled) * 10) / 3))
  );

  let cefrLevel: ToeflScoreSummary['cefrLevel'] = 'A2';
  let cpnsEligibility = 'Belum memenuhi syarat minimal CPNS (target ≥ 450)';
  if (totalScaled >= 627) {
    cefrLevel = 'C1';
    cpnsEligibility = 'Lulus Unggul · Memenuhi Syarat Kemlu/LPDP/Beasiswa Internasional (≥ 550+)';
  } else if (totalScaled >= 543) {
    cefrLevel = 'B2';
    cpnsEligibility = 'Lulus Tinggi · Memenuhi Syarat Kemlu/Kemenkeu/BPKP/LPDP (≥ 500–550)';
  } else if (totalScaled >= 460) {
    cefrLevel = 'B1';
    cpnsEligibility =
      totalScaled >= 500
        ? 'Lulus Aman · Memenuhi Mayoritas Kementerian & Formasi S1 (≥ 500)'
        : 'Memenuhi Syarat CPNS Umum (≥ 450) · Tingkatkan menuju 500+ untuk instansi pusat';
  } else if (totalScaled >= 450) {
    cefrLevel = 'A2';
    cpnsEligibility = 'Batas Minimal CPNS (≥ 450) · Disarankan targetkan ≥ 500 agar aman';
  }

  return {
    listeningRaw,
    listeningTotal,
    listeningScaled,
    structureRaw,
    structureTotal,
    structureScaled,
    readingRaw,
    readingTotal,
    readingScaled,
    totalScaled,
    cefrLevel,
    cpnsEligibility,
  };
}

export const ALL_ERROR_TAGS: ErrorTag[] = [
  'Lupa Regulasi',
  'Jebakan Soal',
  'Logika Audit/Hitungan',
  'Kurang Teliti',
];

export function normalizeClozeString(val: string): string {
  return val
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function scoreSingleQuestion(
  question: UniversalQuestion,
  record?: UserAnswerRecord
): { score: number; maxScore: number; isCorrect: boolean; isAnswered: boolean } {
  const maxScore = 5;
  if (!record) {
    return { score: 0, maxScore, isCorrect: false, isAnswered: false };
  }

  if (question.type === 'cloze') {
    const input = normalizeClozeString(record.clozeInput ?? '');
    if (!input) return { score: 0, maxScore, isCorrect: false, isAnswered: false };
    const expectedList = (question.clozeAnswers ?? []).map(normalizeClozeString).filter(Boolean);
    const matched = expectedList.some(
      (exp) => input === exp || (exp.length >= 4 && input.includes(exp)) || (input.length >= 4 && exp.includes(input))
    );
    return { score: matched ? 5 : 0, maxScore, isCorrect: matched, isAnswered: true };
  }

  if (!record.selectedLabel) {
    return { score: 0, maxScore, isCorrect: false, isAnswered: false };
  }

  if (question.type === 'tkp_weighted') {
    const chosen = question.options.find((o) => o.label === record.selectedLabel);
    const weight = chosen?.weight ?? (record.selectedLabel === question.correctLabel ? 5 : 1);
    return { score: weight, maxScore: 5, isCorrect: weight === 5, isAnswered: true };
  }

  const isCorrect =
    Boolean(question.correctLabel) &&
    record.selectedLabel.toUpperCase() === question.correctLabel?.toUpperCase();
  return { score: isCorrect ? 5 : 0, maxScore, isCorrect, isAnswered: true };
}

export function evaluateExamSession(
  title: string,
  mode: 'cat' | 'active',
  durationSec: number,
  questions: UniversalQuestion[],
  answers: Record<string, UserAnswerRecord>,
  officialType?: 'skd_real' | 'skb_real' | 'toefl_real',
  examSet?: ExamSetNumber
): ExamSessionResult {
  const byCategory = new Map<ExamCategory, CategoryScoreBreakdown>();
  const errorCounts: Record<ErrorTag, number> = {
    'Lupa Regulasi': 0,
    'Jebakan Soal': 0,
    'Logika Audit/Hitungan': 0,
    'Kurang Teliti': 0,
  };

  let totalScore = 0;
  let maxScore = 0;

  for (const q of questions) {
    const rec = answers[q.id];
    const res = scoreSingleQuestion(q, rec);
    totalScore += res.score;
    maxScore += res.maxScore;

    if (rec?.errorTag) {
      errorCounts[rec.errorTag] = (errorCounts[rec.errorTag] ?? 0) + 1;
    }

    const existing = byCategory.get(q.category) ?? {
      category: q.category,
      score: 0,
      maxScore: 0,
      answered: 0,
      total: 0,
      correctCount: 0,
      passingGrade: CATEGORY_META[q.category].passingGrade,
    };

    existing.score += res.score;
    existing.maxScore += res.maxScore;
    existing.total += 1;
    if (res.isAnswered) existing.answered += 1;
    if (res.isCorrect) existing.correctCount += 1;

    byCategory.set(q.category, existing);
  }

  const breakdown = Array.from(byCategory.values()).map((item) => {
    const meta = CATEGORY_META[item.category];
    if (meta.passingGrade && meta.officialCount && item.total > 0) {
      const scaledThreshold = Math.round((meta.passingGrade / (meta.officialCount * 5)) * item.maxScore);
      return {
        ...item,
        passingGrade: item.total >= meta.officialCount ? meta.passingGrade : scaledThreshold,
        passed: item.score >= (item.total >= meta.officialCount ? meta.passingGrade : scaledThreshold),
      };
    }
    const passed = item.maxScore > 0 ? item.score / item.maxScore >= 0.7 : false;
    return { ...item, passed };
  });

  const toeflScore =
    officialType === 'toefl_real' || questions.every((q) => isToeflCategory(q.category))
      ? computeToeflScoreSummary(breakdown)
      : undefined;

  return {
    id: `sess_${Date.now()}`,
    title,
    mode,
    officialType,
    examSet,
    completedAt: new Date().toISOString(),
    durationSec,
    totalScore,
    maxScore,
    toeflScore,
    breakdown,
    errorCounts,
    answers,
    questionIds: questions.map((q) => q.id),
  };
}

const LABELS = ['A', 'B', 'C', 'D', 'E'] as const;

function remapOptionLabelsInText(
  text: string | undefined,
  labelMap: Map<string, string>
): string | undefined {
  if (!text) return text;
  // Single-pass remap supports 1..5 listed option letters (e.g. "Opsi A, B, dan C", "Pilihan D", "Opsi B/E")
  return text.replace(
    /\b(Pilihan|Opsi)\s+([A-E](?:(?:\s*,\s*(?:dan|atau)\s+|\s*,\s*|\s+(?:dan|atau)\s+|\s*[&/]\s*)[A-E])*)\b/gi,
    (_match, kw: string, listPart: string) => {
      const remappedList = listPart.replace(/\b([A-E])\b/g, (letter) => {
        return labelMap.get(letter.toUpperCase()) ?? letter;
      });
      return `${kw} ${remappedList}`;
    }
  );
}

export function shuffleQuestionOptions(q: UniversalQuestion): UniversalQuestion {
  // Never shuffle cloze cards, SVG figural questions, or locked-order Written Expression items
  if (q.type === 'cloze' || q.svgFigure || q.lockOptionOrder || q.options.length < 2) {
    return q;
  }
  const cloned = q.options.map((o) => ({ ...o }));
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  let newCorrectLabel = q.correctLabel;
  const labelMap = new Map<string, string>();
  const relabeled = cloned.map((opt, idx) => {
    const nextLabel = LABELS[idx] ?? String.fromCharCode(65 + idx);
    labelMap.set(opt.label.toUpperCase(), nextLabel);
    if (q.correctLabel && opt.label.toUpperCase() === q.correctLabel.toUpperCase()) {
      newCorrectLabel = nextLabel;
    }
    return { ...opt, label: nextLabel };
  });
  return {
    ...q,
    options: relabeled,
    correctLabel: newCorrectLabel,
    fastTrick: remapOptionLabelsInText(q.fastTrick, labelMap),
    explanation: remapOptionLabelsInText(q.explanation, labelMap) ?? q.explanation,
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

const STORAGE_BANK_KEY = 'lokauji_cpns2026_bank_v11';
const LEGACY_BANK_KEYS = [
  'lokauji_cpns2026_bank_v10',
  'lokauji_cpns2026_bank_v9',
  'lokauji_cpns2026_bank_v8',
  'lokauji_cpns2026_bank_v7',
  'lokauji_cpns2026_bank_v6',
  'lokauji_cpns2026_bank_v5',
  'lokauji_cpns2026_bank_v4',
  'lokauji_cpns2026_bank_v3',
  'lokauji_cpns2026_bank_v2',
  'lokauji_cpns2026_bank_v1',
];
const STORAGE_SESSIONS_KEY = 'lokauji_cpns2026_sessions_v1';

export function loadSavedBank(starter: UniversalQuestion[]): UniversalQuestion[] {
  try {
    const raw =
      localStorage.getItem(STORAGE_BANK_KEY) ??
      LEGACY_BANK_KEYS.map((k) => localStorage.getItem(k)).find(Boolean);
    if (!raw) return starter;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return starter;

    // Preserve user's custom/imported questions while seamlessly upgrading starter bank
    const starterById = new Map(starter.map((q) => [q.id, q]));
    const customUserQuestions = parsed
      .filter((q: UniversalQuestion) => q && typeof q.id === 'string' && !starterById.has(q.id))
      .map((q: UniversalQuestion) => {
        if (q.difficultyLevel && q.bloomCode) return q;
        const level = inferCognitiveLevel(q);
        return { ...q, difficultyLevel: q.difficultyLevel ?? level.difficultyLevel, bloomCode: q.bloomCode ?? level.bloomCode };
      });
    return [...starter, ...customUserQuestions];
  } catch {
    return starter;
  }
}

export function saveBank(questions: UniversalQuestion[]): void {
  try {
    localStorage.setItem(STORAGE_BANK_KEY, JSON.stringify(questions));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function loadSavedSessions(): ExamSessionResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSessions(sessions: ExamSessionResult[]): void {
  try {
    localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(sessions.slice(0, 30)));
  } catch {
    // Ignore storage quota errors
  }
}
