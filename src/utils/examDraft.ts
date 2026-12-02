import type {
  ExamLaunchConfig,
  QuestionOption,
  UniversalQuestion,
  UserAnswerRecord,
} from '../types/question';
import { shuffleQuestionOptions } from './scoring';

export const ACTIVE_EXAM_DRAFT_KEY = 'lokauji_active_exam_draft_v1';

export interface SavedQuestionOrder {
  options: QuestionOption[];
  correctLabel?: string;
}

export interface ActiveExamDraft {
  sessionId: string;
  config: ExamLaunchConfig;
  optionSnapshots: Record<string, SavedQuestionOrder>;
  currentIndex: number;
  answers: Record<string, UserAnswerRecord>;
  revealedIds: Record<string, boolean>;
  audioPlays: Record<string, number>;
  secondsLeft: number;
  elapsedSec: number;
  isPaused: boolean;
  updatedAt: number;
}

export function createExamSessionId(): string {
  return `exam_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function loadActiveExamDraft(): ActiveExamDraft | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(ACTIVE_EXAM_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveExamDraft> | null;
    if (
      !parsed ||
      typeof parsed.sessionId !== 'string' ||
      !parsed.config ||
      !Array.isArray(parsed.config.questionIds) ||
      parsed.config.questionIds.length === 0 ||
      typeof parsed.secondsLeft !== 'number' ||
      parsed.secondsLeft < 0
    ) {
      return null;
    }
    return {
      sessionId: parsed.sessionId,
      config: { ...parsed.config, sessionId: parsed.sessionId },
      optionSnapshots:
        parsed.optionSnapshots && typeof parsed.optionSnapshots === 'object'
          ? parsed.optionSnapshots
          : {},
      currentIndex:
        typeof parsed.currentIndex === 'number' && parsed.currentIndex >= 0
          ? Math.min(parsed.currentIndex, parsed.config.questionIds.length - 1)
          : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      revealedIds:
        parsed.revealedIds && typeof parsed.revealedIds === 'object' ? parsed.revealedIds : {},
      audioPlays:
        parsed.audioPlays && typeof parsed.audioPlays === 'object' ? parsed.audioPlays : {},
      secondsLeft: Math.max(0, Math.floor(parsed.secondsLeft)),
      elapsedSec:
        typeof parsed.elapsedSec === 'number' && parsed.elapsedSec >= 0
          ? Math.floor(parsed.elapsedSec)
          : 0,
      isPaused: Boolean(parsed.isPaused),
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

/**
 * Computes real-time remaining & elapsed seconds from a saved draft.
 * - While NOT paused (`isPaused === false`), the clock keeps running using wall-clock delta.
 * - While paused (`isPaused === true`), the clock stays frozen at its saved value.
 */
export function computeLiveDraftTiming(
  draft: ActiveExamDraft,
  nowMs: number = Date.now()
): { secondsLeft: number; elapsedSec: number } {
  const baseLeft = Math.max(0, Math.floor(draft.secondsLeft));
  const baseElapsed = Math.max(0, Math.floor(draft.elapsedSec));
  if (draft.isPaused) {
    return { secondsLeft: baseLeft, elapsedSec: baseElapsed };
  }
  const deltaSec = Math.max(0, Math.floor((nowMs - draft.updatedAt) / 1000));
  const consumed = Math.min(deltaSec, baseLeft);
  return {
    secondsLeft: baseLeft - consumed,
    elapsedSec: baseElapsed + consumed,
  };
}

export function saveActiveExamDraft(draft: ActiveExamDraft): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(ACTIVE_EXAM_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function clearActiveExamDraft(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(ACTIVE_EXAM_DRAFT_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Reconstructs exam questions for a launch config, reusing saved shuffled option
 * order if resuming an existing draft so A-E choices never scramble on resume.
 */
export function buildExamQuestionsWithSnapshots(
  allQuestions: UniversalQuestion[],
  config: ExamLaunchConfig | null,
  existingSnapshots?: Record<string, SavedQuestionOrder>
): {
  questions: UniversalQuestion[];
  optionSnapshots: Record<string, SavedQuestionOrder>;
} {
  if (!config) return { questions: [], optionSnapshots: {} };

  const byId = new Map(allQuestions.map((q) => [q.id, q]));
  const nextSnapshots: Record<string, SavedQuestionOrder> = {};
  const resolved: UniversalQuestion[] = [];

  for (const id of config.questionIds) {
    const base = byId.get(id);
    if (!base) continue;

    const saved = existingSnapshots?.[id];
    if (saved && Array.isArray(saved.options) && saved.options.length > 0) {
      nextSnapshots[id] = saved;
      resolved.push({
        ...base,
        options: saved.options.map((o) => ({ ...o })),
        correctLabel: saved.correctLabel ?? base.correctLabel,
      });
    } else {
      const prepared = config.shuffleOptions ? shuffleQuestionOptions(base) : base;
      nextSnapshots[id] = {
        options: prepared.options.map((o) => ({ ...o })),
        correctLabel: prepared.correctLabel,
      };
      resolved.push(prepared);
    }
  }

  return { questions: resolved, optionSnapshots: nextSnapshots };
}

export function countDraftAnswered(draft: ActiveExamDraft | null): number {
  if (!draft) return 0;
  return Object.values(draft.answers).filter(
    (rec) => Boolean(rec?.selectedLabel) || Boolean(rec?.clozeInput?.trim())
  ).length;
}
