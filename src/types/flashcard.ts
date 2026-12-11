import type { ExamCategory } from './question';

export type FlashcardTrack = 'SKD' | 'SKB' | 'TOEFL' | 'CUSTOM';

export type FlashcardFormat = 'basic' | 'cloze';

export type FsrsRating = 1 | 2 | 3 | 4; // 1=Lagi, 2=Sulit, 3=Baik, 4=Mudah

export type FsrsCardPhase = 'new' | 'learning' | 'review' | 'relearning';

export interface FlashcardDeck {
  id: string;
  title: string;
  subtitle: string;
  track: FlashcardTrack;
  category?: ExamCategory;
  accent: 'blue' | 'emerald' | 'amber' | 'violet' | 'rose';
  /** Guest (belum login) boleh mempelajari deck starter ini secara gratis */
  isStarterFree?: boolean;
  /** Deck khusus yang dibuat secara dinamis dari soal salah/bookmark */
  isDynamic?: boolean;
  /** Deck buatan user sendiri */
  isCustom?: boolean;
  createdAt?: string;
}

export interface FlashcardItem {
  id: string;
  deckId: string;
  track: FlashcardTrack;
  category?: ExamCategory;
  format: FlashcardFormat;
  /** Depan kartu (atau teks dengan sintaks {{c1::...}} untuk tipe cloze) */
  front: string;
  /** Belakang kartu / jawaban inti */
  back: string;
  /** Jembatan keledai / rumus cepat / catatan tambahan (opsional, mendukung FormattedFormulaText) */
  mnemonic?: string;
  /** Penjelasan singkat / jebakan HOTS */
  note?: string;
  /** Teks bahasa Inggris untuk diputar lewat Web Speech API (khusus TOEFL) */
  audioText?: string;
  /** Opsional inline SVG visual (mis. dari soal figural/matriks yang disimpan) */
  svgFigure?: string;
  tags: string[];
  /** Jika kartu berasal dari bank soal LokaUji */
  sourceQuestionId?: string;
  isCustom?: boolean;
  updatedAt?: number;
}

export interface FsrsCardState {
  cardId: string;
  phase: FsrsCardPhase;
  /** FSRS Stability (days) */
  stability: number;
  /** FSRS Difficulty (1..10) */
  difficulty: number;
  /** Step index during learning/relearning (0 or 1) */
  learningStep: number;
  /** Scheduled next review timestamp (ms epoch) */
  dueAt: number;
  /** Last review timestamp (ms epoch) */
  lastReviewedAt: number | null;
  /** Last scheduled interval in days (fractional for minutes) */
  intervalDays: number;
  reps: number;
  lapses: number;
  suspended?: boolean;
  /** YYYY-MM-DD local date until which card is buried */
  buriedUntilDate?: string | null;
  updatedAt: number;
}

export interface FsrsReviewLog {
  id: string;
  cardId: string;
  deckId: string;
  rating: FsrsRating;
  phaseBefore: FsrsCardPhase;
  intervalDaysAfter: number;
  reviewedAt: number;
  /** YYYY-MM-DD local day key */
  dateKey: string;
}

export interface FlashcardSettings {
  desiredRetention: number; // default 0.90 (0.80..0.97)
  newCardsPerDay: number; // default 20
  maxReviewsPerDay: number; // default 150
  leechThreshold: number; // default 4 lapses
  clozeTypingMode: boolean; // default false (tap to reveal; true = ketik jawaban)
  showIntervalHints: boolean; // default true
}

export interface FlashcardStoreState {
  version: 1;
  cardStates: Record<string, FsrsCardState>;
  customDecks: FlashcardDeck[];
  customCards: FlashcardItem[];
  deletedCustomCardIds: string[];
  reviewLogs: FsrsReviewLog[];
  settings: FlashcardSettings;
  updatedAt: number;
}

export interface DeckQueueSummary {
  deckId: string;
  totalCards: number;
  newDue: number;
  learningDue: number;
  reviewDue: number;
  totalDue: number;
  matureCount: number;
  leechCount: number;
  masteryPct: number;
}

export interface SrsHeatmapDay {
  dateKey: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface SrsForecastDay {
  dateKey: string;
  label: string;
  count: number;
}

export interface SrsStatistics {
  totalCards: number;
  newCount: number;
  learningCount: number;
  youngCount: number;
  matureCount: number;
  suspendedCount: number;
  leechCount: number;
  reviewedToday: number;
  newStudiedToday: number;
  dueTodayTotal: number;
  trueRetentionPct: number | null;
  retentionSampleSize: number;
  streakDays: number;
  heatmap84Days: SrsHeatmapDay[];
  forecast14Days: SrsForecastDay[];
}
