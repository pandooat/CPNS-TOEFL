export type ExamTrack = 'ALL' | 'CPNS' | 'TOEFL';

export type ExamCategory =
  | 'TWK'
  | 'TIU'
  | 'TKP'
  | 'SKB_BPKP'
  | 'SKB_KEMENKEU'
  | 'CAATS'
  | 'CLOZE'
  | 'TOEFL_LISTENING'
  | 'TOEFL_STRUCTURE'
  | 'TOEFL_READING'
  | 'UMUM';

export type ToeflPart =
  | 'Part A'
  | 'Part B'
  | 'Part C'
  | 'Structure'
  | 'Written Expression'
  | 'Reading';

export type QuestionFormatType = 'mcq' | 'tkp_weighted' | 'cloze';

export type CognitiveLevel = 'LOTS' | 'MOTS' | 'HOTS' | 'HOTS_PLUS';

export type BloomLevel = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6';

export type ErrorTag =
  | 'Lupa Regulasi'
  | 'Jebakan Soal'
  | 'Logika Audit/Hitungan'
  | 'Kurang Teliti';

export type ExamSetNumber = 1 | 2 | 3 | 4 | 5;

export interface QuestionOption {
  label: string; // 'A' | 'B' | 'C' | 'D' | 'E'
  text: string;
  svgFigure?: string; // Optional inline SVG picture option for TIU Figural (replaces text description visually)
  weight?: number; // 1-5 for TKP weighted questions
}

export type ExplanationVisualSpec =
  | {
      kind: 'number_sequence';
      title: string;
      subtitle?: string;
      /** Sequence values (use highlightTargetIndex for the answer node) */
      terms: string[];
      /** Jump labels between consecutive terms or skip-step arcs */
      jumps: {
        from: number;
        to: number;
        label: string;
        tier?: 1 | 2;
      }[];
      targetIndices?: number[];
      ruleSummary?: string;
    }
  | {
      kind: 'trend_chart';
      title: string;
      subtitle?: string;
      mode?: 'bar' | 'line';
      unit?: string;
      points: {
        label: string;
        value: number;
        displayValue?: string;
        highlight?: 'target' | 'anomaly' | 'normal';
      }[];
      takeaway?: string;
    }
  | {
      kind: 'ranking_grid';
      title: string;
      subtitle?: string;
      layout?: 'row' | 'circle' | 'table';
      slots: {
        position: string;
        entity: string;
        note?: string;
        highlight?: boolean;
      }[];
      constraints?: string[];
    }
  | {
      kind: 'comparison_scale';
      title: string;
      subtitle?: string;
      leftLabel: string;
      leftValue: string;
      leftNumeric?: number;
      rightLabel: string;
      rightValue: string;
      rightNumeric?: number;
      relation: '<' | '=' | '>' | '?';
      conclusion: string;
    }
  | {
      kind: 'calc_pipeline';
      title: string;
      subtitle?: string;
      stages: {
        label: string;
        expression: string;
        note?: string;
        highlight?: boolean;
      }[];
    }
  | {
      kind: 'figural_transform';
      title: string;
      subtitle?: string;
      rules: {
        axis: string;
        change: string;
        badge?: string;
      }[];
      resultSummary: string;
    }
  | {
      kind: 'venn_logic';
      title: string;
      subtitle?: string;
      mode: 'subset' | 'overlap' | 'disjoint' | 'chain';
      nodes: string[];
      highlightConclusion: string;
    }
  | {
      kind: 'concept_map';
      title: string;
      subtitle?: string;
      coreLabel: string;
      pillars: {
        tag: string;
        title: string;
        detail: string;
        highlight?: boolean;
      }[];
      legalBasis?: string;
    };

export interface UniversalQuestion {
  id: string;
  examSet?: ExamSetNumber; // Official simulation session (Sesi 1, Sesi 2, Sesi 3, Sesi 4, Sesi 5)
  difficultyLevel?: CognitiveLevel; // LOTS (C1-C2), MOTS (C3), HOTS (C4), HOTS_PLUS (C5-C6)
  bloomCode?: BloomLevel; // Anderson & Krathwohl revised Bloom taxonomy code
  category: ExamCategory;
  subtopic: string;
  type: QuestionFormatType;
  prompt: string;
  options: QuestionOption[];
  correctLabel?: string; // 'A'-'E' for mcq
  clozeAnswers?: string[]; // Expected answers for cloze cards
  clozeHint?: string;
  frYear?: string; // e.g. 'FR 2021-2024', 'FR 2023-2024', 'FR 2024-2025'
  patternName?: string; // Pattern archetype name for instant recognition
  mnemonic?: string; // Jembatan keledai / mnemonic hook
  fastTrick?: string;
  explanation?: string;
  explanationVisual?: ExplanationVisualSpec; // Optional structured visual diagram inside explanation suite
  svgFigure?: string; // Optional safe inline SVG for TIU figural
  passageTitle?: string; // Academic reading passage or listening talk title (TOEFL)
  passageText?: string; // Multi-paragraph passage for TOEFL Reading
  audioScript?: string; // Spoken transcript for TOEFL Listening (Web Speech API)
  toeflPart?: ToeflPart;
  lockOptionOrder?: boolean; // Prevent A-D shuffling on TOEFL Written Expression
  sourceFormat?: string; // e.g. 'PDF', 'DOCX', 'XLSX', 'CSV', 'JSON', 'ANKI', 'TXT', 'STARTER'
  sourceName?: string;
}

export interface UserAnswerRecord {
  questionId: string;
  selectedLabel?: string;
  clozeInput?: string;
  rationale?: string;
  flagged: boolean;
  hintUsed: boolean;
  errorTag?: ErrorTag;
  timeSpentSec: number;
}

export interface CategoryScoreBreakdown {
  category: ExamCategory;
  score: number;
  maxScore: number;
  answered: number;
  total: number;
  correctCount: number;
  passingGrade?: number;
  passed?: boolean;
}

export interface ToeflScoreSummary {
  listeningRaw: number;
  listeningTotal: number;
  listeningScaled: number; // 31-68
  structureRaw: number;
  structureTotal: number;
  structureScaled: number; // 31-68
  readingRaw: number;
  readingTotal: number;
  readingScaled: number; // 31-67
  totalScaled: number; // 310-677
  cefrLevel: 'A2' | 'B1' | 'B2' | 'C1';
  cpnsEligibility: string;
}

export interface ExamSessionResult {
  id: string;
  title: string;
  mode: 'cat' | 'active';
  officialType?: 'skd_real' | 'skb_real' | 'toefl_real';
  examSet?: ExamSetNumber;
  completedAt: string;
  durationSec: number;
  totalScore: number;
  maxScore: number;
  toeflScore?: ToeflScoreSummary;
  breakdown: CategoryScoreBreakdown[];
  errorCounts: Record<ErrorTag, number>;
  answers: Record<string, UserAnswerRecord>;
  questionIds: string[];
}

export interface ImportReport {
  detectedFormat: string;
  sourceName: string;
  questions: UniversalQuestion[];
  warnings: string[];
  rawTextPreview?: string;
}

export type AppView =
  | 'dashboard'
  | 'landingpage'
  | 'progress'
  | 'tryout'
  | 'practice'
  | 'iqtest'
  | 'analytics'
  | 'leaderboard'
  | 'formations'
  | 'salary'
  | 'materials'
  | 'timeline'
  | 'blog'
  | 'exam'
  | 'mnemonics'
  | 'import'
  | 'bank'
  | 'onboarding'
  | 'profile'
  | 'privacy'
  | 'terms';

export type PracticeCategoryFilter = 'TWK' | 'TIU' | 'TKP' | 'CAMPUR' | 'SKB' | 'TOEFL';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  domicileProvince: string | null;
  domicileCity: string | null;
  avatarUrl: string | null;
  /** Skor resmi untuk peringkat: percobaan ke-1 Mode CAT (atau rata-rata di Peringkat Umum) */
  score: number;
  maxScore: number;
  twkScore?: number | null;
  tiuScore?: number | null;
  tkpScore?: number | null;
  toeflScaled?: number | null;
  listeningScaled?: number | null;
  structureScaled?: number | null;
  readingScaled?: number | null;
  passedPg: boolean;
  durationSec: number;
  completedAt: string;
  /** Keterangan skor terbaik + percobaan keberapa (Decision #2A) */
  bestScore: number;
  bestAttemptNumber: number;
  totalAttempts: number;
  isCurrentUser: boolean;
}

export interface LeaderboardResponse {
  configured: boolean;
  scope: 'package' | 'overall';
  officialType: 'skd_real' | 'skb_real' | 'toefl_real';
  examSet: ExamSetNumber;
  minDurationSec: number;
  totalParticipants: number;
  myRank: number | null;
  myPercentile: number | null;
  myEntry: LeaderboardEntry | null;
  entries: LeaderboardEntry[];
}

export type FrequencyTier = 'WAJIB_KUASAI' | 'SERING_KELUAR' | 'LUMBUNG_POIN';

export interface StudyMaterialItem {
  id: string;
  track?: 'CPNS' | 'TOEFL';
  category: ExamCategory;
  group: 'SKD' | 'SKB' | 'TOEFL';
  title: string;
  subtopicTag: string;
  frequency: FrequencyTier;
  frCoverage: string;
  estimatedShare: string;
  summary: string;
  keyPoints: string[];
  formulasOrRules?: string[];
  hotsTrap: string;
  fastStrategy: string;
  matchKeywords: string[];
}

export interface PerQuestionTimerConfig {
  enabled: boolean;
  /** Default target seconds per question when a category override is not provided */
  defaultSec: number;
  /** Optional per-category target seconds (e.g. { TIU: 50, TWK: 45, TKP: 45 }) */
  byCategory?: Partial<Record<ExamCategory, number>>;
}

export interface ExamLaunchConfig {
  sessionId?: string;
  title: string;
  mode: 'cat' | 'active';
  officialType?: 'skd_real' | 'skb_real' | 'toefl_real';
  examSet?: ExamSetNumber;
  shuffleOptions?: boolean;
  durationMin: number;
  questionIds: string[];
  perQuestionTimer?: PerQuestionTimerConfig;
}
