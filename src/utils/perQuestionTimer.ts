import type {
  ExamCategory,
  PerQuestionTimerConfig,
  PracticeCategoryFilter,
} from '../types/question';

export const PER_QUESTION_TIMER_PREFS_KEY = 'lokauji_per_question_timer_prefs_v2';
const LEGACY_PER_QUESTION_TIMER_PREFS_KEY = 'lokauji_per_question_timer_prefs_v1';

export const MIN_QUESTION_TIMER_SEC = 10;
export const MAX_QUESTION_TIMER_SEC = 600;
export const TIMER_PRESET_SECS = [30, 45, 50, 60, 90] as const;

export const DEFAULT_CATEGORY_TIMER_SEC: Record<ExamCategory, number> = {
  TWK: 45,
  TIU: 50,
  TKP: 45,
  SKB_BPKP: 54,
  SKB_KEMENKEU: 54,
  CAATS: 54,
  CLOZE: 45,
  TOEFL_LISTENING: 40,
  TOEFL_STRUCTURE: 35,
  TOEFL_READING: 65,
  UMUM: 50,
};

export function clampQuestionTimerSec(value: number, fallback = 50): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(MIN_QUESTION_TIMER_SEC, Math.min(MAX_QUESTION_TIMER_SEC, Math.round(value)));
}

export function createDefaultPerQuestionTimerPrefs(): PerQuestionTimerConfig {
  return {
    enabled: true,
    defaultSec: 50,
    byCategory: { ...DEFAULT_CATEGORY_TIMER_SEC },
  };
}

export function sanitizePerQuestionTimerConfig(
  raw: Partial<PerQuestionTimerConfig> | null | undefined
): PerQuestionTimerConfig {
  const base = createDefaultPerQuestionTimerPrefs();
  if (!raw || typeof raw !== 'object') return base;

  const byCategory: Partial<Record<ExamCategory, number>> = { ...DEFAULT_CATEGORY_TIMER_SEC };
  if (raw.byCategory && typeof raw.byCategory === 'object') {
    for (const [key, val] of Object.entries(raw.byCategory)) {
      if (typeof val === 'number' && Number.isFinite(val)) {
        const cat = key as ExamCategory;
        byCategory[cat] = clampQuestionTimerSec(val, DEFAULT_CATEGORY_TIMER_SEC[cat] ?? 50);
      }
    }
  }

  return {
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : base.enabled,
    defaultSec: clampQuestionTimerSec(
      typeof raw.defaultSec === 'number' ? raw.defaultSec : base.defaultSec,
      base.defaultSec
    ),
    byCategory,
  };
}

export function loadPerQuestionTimerPrefs(): PerQuestionTimerConfig {
  try {
    if (typeof localStorage === 'undefined') return createDefaultPerQuestionTimerPrefs();
    const raw = localStorage.getItem(PER_QUESTION_TIMER_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PerQuestionTimerConfig> | null;
      return sanitizePerQuestionTimerConfig(parsed);
    }
    // Migrate custom category seconds from v1 while upgrading default to enabled: true
    const legacyRaw = localStorage.getItem(LEGACY_PER_QUESTION_TIMER_PREFS_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw) as Partial<PerQuestionTimerConfig> | null;
      return sanitizePerQuestionTimerConfig({
        ...legacyParsed,
        enabled: true,
      });
    }
    return createDefaultPerQuestionTimerPrefs();
  } catch {
    return createDefaultPerQuestionTimerPrefs();
  }
}

export function savePerQuestionTimerPrefs(config: PerQuestionTimerConfig): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      PER_QUESTION_TIMER_PREFS_KEY,
      JSON.stringify(sanitizePerQuestionTimerConfig(config))
    );
  } catch {
    // Ignore restricted storage errors
  }
}

export function getCategoriesForPracticeFilter(filter: PracticeCategoryFilter): ExamCategory[] {
  switch (filter) {
    case 'TWK':
      return ['TWK'];
    case 'TIU':
      return ['TIU'];
    case 'TKP':
      return ['TKP'];
    case 'CAMPUR':
      return ['TWK', 'TIU', 'TKP'];
    case 'SKB':
      return ['SKB_BPKP', 'SKB_KEMENKEU', 'CAATS'];
    case 'TOEFL':
      return ['TOEFL_LISTENING', 'TOEFL_STRUCTURE', 'TOEFL_READING'];
  }
}

export function getConfiguredSecForCategory(
  config: PerQuestionTimerConfig,
  category: ExamCategory
): number {
  const fromCat = config.byCategory?.[category];
  if (typeof fromCat === 'number' && Number.isFinite(fromCat)) {
    return clampQuestionTimerSec(fromCat, DEFAULT_CATEGORY_TIMER_SEC[category] ?? 50);
  }
  return clampQuestionTimerSec(
    config.defaultSec,
    DEFAULT_CATEGORY_TIMER_SEC[category] ?? 50
  );
}

/**
 * Returns the active target limit (in seconds) for a given question category,
 * or `null` when per-question timer is disabled.
 */
export function getQuestionTargetSec(
  config: PerQuestionTimerConfig | undefined,
  category: ExamCategory
): number | null {
  if (!config || !config.enabled) return null;
  return getConfiguredSecForCategory(config, category);
}

/**
 * Builds a clean session snapshot containing only the relevant categories
 * while preserving the configured fallback default.
 */
export function buildSessionTimerConfig(
  prefs: PerQuestionTimerConfig,
  categories: ExamCategory[]
): PerQuestionTimerConfig {
  const clean = sanitizePerQuestionTimerConfig(prefs);
  const byCategory: Partial<Record<ExamCategory, number>> = {};
  for (const cat of categories) {
    byCategory[cat] = getConfiguredSecForCategory(clean, cat);
  }
  return {
    enabled: clean.enabled,
    defaultSec: clean.defaultSec,
    byCategory,
  };
}

export function formatPerQuestionClock(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface QuestionTimerStatus {
  spentSec: number;
  targetSec: number | null;
  isOvertime: boolean;
  overtimeSec: number;
  isNearLimit: boolean;
  progressPct: number;
  tone: 'idle' | 'normal' | 'warning' | 'overtime';
}

export function getQuestionTimerStatus(
  spentSec: number,
  targetSec: number | null
): QuestionTimerStatus {
  const safeSpent = Math.max(0, Math.floor(spentSec));
  if (targetSec === null || targetSec <= 0) {
    return {
      spentSec: safeSpent,
      targetSec: null,
      isOvertime: false,
      overtimeSec: 0,
      isNearLimit: false,
      progressPct: 0,
      tone: 'idle',
    };
  }
  const isOvertime = safeSpent > targetSec;
  const overtimeSec = isOvertime ? safeSpent - targetSec : 0;
  const warningThreshold = Math.ceil(targetSec * 0.8);
  const isNearLimit = !isOvertime && safeSpent >= warningThreshold;
  const progressPct = Math.min(100, Math.round((safeSpent / targetSec) * 100));
  const tone: QuestionTimerStatus['tone'] = isOvertime
    ? 'overtime'
    : isNearLimit
      ? 'warning'
      : 'normal';

  return {
    spentSec: safeSpent,
    targetSec,
    isOvertime,
    overtimeSec,
    isNearLimit,
    progressPct,
    tone,
  };
}

/**
 * Pure helper to determine whether the active question's stopwatch should be running.
 * - Stops when paused, completed, or (in Mode Belajar / active) once the question's explanation is revealed.
 */
export function shouldTickQuestionTimer(params: {
  hasActiveExam: boolean;
  isCompleted: boolean;
  isPaused: boolean;
  mode: 'cat' | 'active';
  isCurrentQuestionRevealed: boolean;
}): boolean {
  if (!params.hasActiveExam || params.isCompleted || params.isPaused) return false;
  if (params.mode === 'active' && params.isCurrentQuestionRevealed) return false;
  return true;
}

/**
 * Formats a compact human-readable summary of active per-question targets
 * (e.g. "TIU 50d" or "TWK 45d · TIU 50d · TKP 45d").
 */
export function formatPerQuestionTimerSummary(
  config: PerQuestionTimerConfig | undefined,
  categories: ExamCategory[],
  shortLabelOf: (cat: ExamCategory) => string
): string | null {
  if (!config || !config.enabled || categories.length === 0) return null;
  const uniqueCats = Array.from(new Set(categories));
  return uniqueCats
    .map((cat) => `${shortLabelOf(cat)} ${getConfiguredSecForCategory(config, cat)}d`)
    .join(' · ');
}
