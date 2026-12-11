import type {
  DeckQueueSummary,
  FlashcardItem,
  FlashcardSettings,
  FlashcardStoreState,
  FsrsCardState,
  FsrsRating,
  FsrsReviewLog,
  SrsForecastDay,
  SrsHeatmapDay,
  SrsStatistics,
} from '../types/flashcard';

/**
 * FSRS v5 default calibrated parameters (19 weights).
 * Reference: open-spaced-repetition FSRS-5 specification.
 */
const W = [
  0.40255, 1.18385, 3.173, 15.69105,
  7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925, 1.9395,
  0.11, 0.29605, 2.2698, 0.2315,
  2.9898, 0.51655, 0.6621,
] as const;

const FSRS_FACTOR = 19 / 81;
const FSRS_DECAY = -0.5;
const MS_PER_MINUTE = 60 * 1000;
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MAX_INTERVAL_DAYS = 36500;
const LEARNING_STEPS_MIN = [1, 10] as const;
const RELEARNING_STEPS_MIN = [10] as const;

export const DEFAULT_FLASHCARD_SETTINGS: FlashcardSettings = {
  desiredRetention: 0.9,
  newCardsPerDay: 20,
  maxReviewsPerDay: 150,
  leechThreshold: 4,
  clozeTypingMode: false,
  showIntervalHints: true,
};

export function createEmptyFlashcardStore(nowMs = Date.now()): FlashcardStoreState {
  return {
    version: 1,
    cardStates: {},
    customDecks: [],
    customCards: [],
    deletedCustomCardIds: [],
    reviewLogs: [],
    settings: { ...DEFAULT_FLASHCARD_SETTINGS },
    updatedAt: nowMs,
  };
}

export function getLocalDateKey(ms = Date.now()): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getEndOfLocalDayMs(ms = Date.now()): number {
  const d = new Date(ms);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function createInitialCardState(cardId: string, nowMs = Date.now()): FsrsCardState {
  return {
    cardId,
    phase: 'new',
    stability: 0,
    difficulty: 5,
    learningStep: 0,
    dueAt: nowMs,
    lastReviewedAt: null,
    intervalDays: 0,
    reps: 0,
    lapses: 0,
    suspended: false,
    buriedUntilDate: null,
    updatedAt: nowMs,
  };
}

export function initStability(rating: FsrsRating): number {
  return Math.max(0.1, W[rating - 1]);
}

export function initDifficulty(rating: FsrsRating): number {
  const d = W[4] - Math.exp(W[5] * (rating - 1)) + 1;
  return clamp(d, 1, 10);
}

export function computeRetrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0) return 0;
  const t = Math.max(0, elapsedDays);
  return Math.pow(1 + (FSRS_FACTOR * t) / stability, FSRS_DECAY);
}

export function nextDifficulty(currentD: number, rating: FsrsRating): number {
  const deltaD = -W[6] * (rating - 3);
  const damped = currentD + deltaD * ((10 - currentD) / 9);
  const d0Easy = initDifficulty(4);
  const meanReverted = W[7] * d0Easy + (1 - W[7]) * damped;
  return clamp(meanReverted, 1, 10);
}

export function nextRecallStability(
  d: number,
  s: number,
  r: number,
  rating: FsrsRating
): number {
  const hardPenalty = rating === 2 ? W[15] : 1;
  const easyBonus = rating === 4 ? W[16] : 1;
  const inc =
    Math.exp(W[8]) *
    (11 - d) *
    Math.pow(Math.max(0.1, s), -W[9]) *
    (Math.exp((1 - r) * W[10]) - 1) *
    hardPenalty *
    easyBonus;
  return Math.max(0.1, s * (1 + inc));
}

export function nextForgetStability(d: number, s: number, r: number): number {
  const nextS =
    W[11] *
    Math.pow(d, -W[12]) *
    (Math.pow(Math.max(0.1, s) + 1, W[13]) - 1) *
    Math.exp((1 - r) * W[14]);
  return Math.max(0.1, Math.min(s, nextS));
}

export function stabilityToIntervalDays(stability: number, desiredRetention = 0.9): number {
  const ret = clamp(desiredRetention, 0.75, 0.97);
  const raw = (stability / FSRS_FACTOR) * (Math.pow(ret, 1 / FSRS_DECAY) - 1);
  return clamp(Math.round(raw), 1, MAX_INTERVAL_DAYS);
}

export function isCardLeech(state: FsrsCardState | undefined, leechThreshold = 4): boolean {
  if (!state) return false;
  return state.lapses >= leechThreshold;
}

export function isCardBuried(state: FsrsCardState | undefined, nowMs = Date.now()): boolean {
  if (!state?.buriedUntilDate) return false;
  return state.buriedUntilDate >= getLocalDateKey(nowMs);
}

/**
 * Formats an interval (in days, fractional for minutes) into concise Indonesian Anki labels.
 */
export function formatIntervalLabel(intervalDays: number): string {
  if (intervalDays <= 0) return '< 1 mnt';
  const totalMinutes = Math.round(intervalDays * 24 * 60);
  if (totalMinutes < 60) {
    return `${Math.max(1, totalMinutes)} mnt`;
  }
  const totalHours = Math.round(intervalDays * 24);
  if (totalHours < 24) {
    return `${totalHours} jam`;
  }
  const days = Math.round(intervalDays);
  if (days < 30) {
    return `${days} hr`;
  }
  if (days < 365) {
    const months = Number((days / 30).toFixed(1));
    return `${String(months).replace('.', ',')} bln`;
  }
  const years = Number((days / 365).toFixed(1));
  return `${String(years).replace('.', ',')} thn`;
}

/**
 * Core FSRS-5 state transition for a single rating (1=Lagi, 2=Sulit, 3=Baik, 4=Mudah).
 * Pure function — does not mutate input state.
 */
export function scheduleFsrsCard(
  current: FsrsCardState | undefined,
  cardId: string,
  rating: FsrsRating,
  settings: FlashcardSettings = DEFAULT_FLASHCARD_SETTINGS,
  nowMs = Date.now()
): FsrsCardState {
  const state = current ? { ...current } : createInitialCardState(cardId, nowMs);
  const retention = clamp(settings.desiredRetention || 0.9, 0.75, 0.97);

  // 1. NEW CARD
  if (state.phase === 'new') {
    const s0 = initStability(rating);
    const d0 = initDifficulty(rating);

    if (rating === 1) {
      const mins = LEARNING_STEPS_MIN[0];
      return {
        ...state,
        phase: 'learning',
        stability: s0,
        difficulty: d0,
        learningStep: 0,
        intervalDays: mins / (24 * 60),
        dueAt: nowMs + mins * MS_PER_MINUTE,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        buriedUntilDate: null,
        updatedAt: nowMs,
      };
    }

    if (rating === 2) {
      const mins = 6;
      return {
        ...state,
        phase: 'learning',
        stability: s0,
        difficulty: d0,
        learningStep: 0,
        intervalDays: mins / (24 * 60),
        dueAt: nowMs + mins * MS_PER_MINUTE,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        buriedUntilDate: null,
        updatedAt: nowMs,
      };
    }

    if (rating === 3) {
      const mins = LEARNING_STEPS_MIN[1];
      return {
        ...state,
        phase: 'learning',
        stability: s0,
        difficulty: d0,
        learningStep: 1,
        intervalDays: mins / (24 * 60),
        dueAt: nowMs + mins * MS_PER_MINUTE,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        buriedUntilDate: null,
        updatedAt: nowMs,
      };
    }

    // rating === 4 (Easy) -> graduate immediately to review
    const easyDays = Math.max(4, stabilityToIntervalDays(s0, retention));
    return {
      ...state,
      phase: 'review',
      stability: s0,
      difficulty: d0,
      learningStep: 0,
      intervalDays: easyDays,
      dueAt: nowMs + easyDays * MS_PER_DAY,
      lastReviewedAt: nowMs,
      reps: state.reps + 1,
      buriedUntilDate: null,
      updatedAt: nowMs,
    };
  }

  // 2. LEARNING CARD
  if (state.phase === 'learning') {
    const nextD = nextDifficulty(state.difficulty, rating);

    if (rating === 1) {
      const mins = LEARNING_STEPS_MIN[0];
      return {
        ...state,
        phase: 'learning',
        difficulty: nextD,
        learningStep: 0,
        intervalDays: mins / (24 * 60),
        dueAt: nowMs + mins * MS_PER_MINUTE,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        updatedAt: nowMs,
      };
    }

    if (rating === 2) {
      const mins = state.learningStep === 0 ? 6 : 10;
      return {
        ...state,
        phase: 'learning',
        difficulty: nextD,
        learningStep: state.learningStep,
        intervalDays: mins / (24 * 60),
        dueAt: nowMs + mins * MS_PER_MINUTE,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        updatedAt: nowMs,
      };
    }

    if (rating === 3) {
      if (state.learningStep < LEARNING_STEPS_MIN.length - 1) {
        const nextStep = state.learningStep + 1;
        const mins = LEARNING_STEPS_MIN[nextStep];
        return {
          ...state,
          phase: 'learning',
          difficulty: nextD,
          learningStep: nextStep,
          intervalDays: mins / (24 * 60),
          dueAt: nowMs + mins * MS_PER_MINUTE,
          lastReviewedAt: nowMs,
          reps: state.reps + 1,
          updatedAt: nowMs,
        };
      }
      // Graduate to review
      const gradS = Math.max(state.stability, initStability(3));
      const days = stabilityToIntervalDays(gradS, retention);
      return {
        ...state,
        phase: 'review',
        stability: gradS,
        difficulty: nextD,
        learningStep: 0,
        intervalDays: days,
        dueAt: nowMs + days * MS_PER_DAY,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        updatedAt: nowMs,
      };
    }

    // rating === 4 (Easy) -> graduate with bonus
    const easyS = Math.max(state.stability * 1.4, initStability(4));
    const easyDays = Math.max(4, stabilityToIntervalDays(easyS, retention));
    return {
      ...state,
      phase: 'review',
      stability: easyS,
      difficulty: nextD,
      learningStep: 0,
      intervalDays: easyDays,
      dueAt: nowMs + easyDays * MS_PER_DAY,
      lastReviewedAt: nowMs,
      reps: state.reps + 1,
      updatedAt: nowMs,
    };
  }

  // 3. RELEARNING CARD
  if (state.phase === 'relearning') {
    const nextD = nextDifficulty(state.difficulty, rating);

    if (rating === 1) {
      const mins = RELEARNING_STEPS_MIN[0];
      return {
        ...state,
        phase: 'relearning',
        difficulty: nextD,
        learningStep: 0,
        intervalDays: mins / (24 * 60),
        dueAt: nowMs + mins * MS_PER_MINUTE,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        updatedAt: nowMs,
      };
    }

    if (rating === 2) {
      const mins = 15;
      return {
        ...state,
        phase: 'relearning',
        difficulty: nextD,
        learningStep: 0,
        intervalDays: mins / (24 * 60),
        dueAt: nowMs + mins * MS_PER_MINUTE,
        lastReviewedAt: nowMs,
        reps: state.reps + 1,
        updatedAt: nowMs,
      };
    }

    const baseDays = Math.max(1, stabilityToIntervalDays(Math.max(1, state.stability), retention));
    const days = rating === 4 ? Math.max(baseDays + 1, Math.round(baseDays * 1.3)) : baseDays;
    return {
      ...state,
      phase: 'review',
      stability: Math.max(1, state.stability),
      difficulty: nextD,
      learningStep: 0,
      intervalDays: days,
      dueAt: nowMs + days * MS_PER_DAY,
      lastReviewedAt: nowMs,
      reps: state.reps + 1,
      updatedAt: nowMs,
    };
  }

  // 4. REVIEW CARD
  const elapsedDays =
    state.lastReviewedAt !== null
      ? Math.max(0, (nowMs - state.lastReviewedAt) / MS_PER_DAY)
      : Math.max(1, state.intervalDays);
  const retrievability = computeRetrievability(elapsedDays, Math.max(0.1, state.stability));
  const nextD = nextDifficulty(state.difficulty, rating);

  if (rating === 1) {
    const forgetS = nextForgetStability(state.difficulty, state.stability, retrievability);
    const mins = RELEARNING_STEPS_MIN[0];
    return {
      ...state,
      phase: 'relearning',
      stability: forgetS,
      difficulty: nextD,
      learningStep: 0,
      intervalDays: mins / (24 * 60),
      dueAt: nowMs + mins * MS_PER_MINUTE,
      lastReviewedAt: nowMs,
      reps: state.reps + 1,
      lapses: state.lapses + 1,
      updatedAt: nowMs,
    };
  }

  const hardS = nextRecallStability(state.difficulty, state.stability, retrievability, 2);
  const goodS = nextRecallStability(state.difficulty, state.stability, retrievability, 3);
  const easyS = nextRecallStability(state.difficulty, state.stability, retrievability, 4);

  const hardDays = Math.max(1, stabilityToIntervalDays(hardS, retention));
  const goodDays = Math.max(hardDays + 1, stabilityToIntervalDays(goodS, retention));
  const easyDays = Math.max(goodDays + 1, stabilityToIntervalDays(easyS, retention));

  const chosenS = rating === 2 ? hardS : rating === 3 ? goodS : easyS;
  const chosenDays = rating === 2 ? hardDays : rating === 3 ? goodDays : easyDays;

  return {
    ...state,
    phase: 'review',
    stability: chosenS,
    difficulty: nextD,
    learningStep: 0,
    intervalDays: chosenDays,
    dueAt: nowMs + chosenDays * MS_PER_DAY,
    lastReviewedAt: nowMs,
    reps: state.reps + 1,
    updatedAt: nowMs,
  };
}

/**
 * Returns dynamic interval preview labels for all 4 Anki buttons.
 */
export function previewRatingIntervals(
  current: FsrsCardState | undefined,
  cardId: string,
  settings: FlashcardSettings = DEFAULT_FLASHCARD_SETTINGS,
  nowMs = Date.now()
): Record<FsrsRating, string> {
  return {
    1: formatIntervalLabel(scheduleFsrsCard(current, cardId, 1, settings, nowMs).intervalDays),
    2: formatIntervalLabel(scheduleFsrsCard(current, cardId, 2, settings, nowMs).intervalDays),
    3: formatIntervalLabel(scheduleFsrsCard(current, cardId, 3, settings, nowMs).intervalDays),
    4: formatIntervalLabel(scheduleFsrsCard(current, cardId, 4, settings, nowMs).intervalDays),
  };
}

export function getTodayCounts(
  reviewLogs: FsrsReviewLog[],
  nowMs = Date.now(),
  deckId?: string
): { reviewedToday: number; newStudiedToday: number } {
  const todayKey = getLocalDateKey(nowMs);
  let reviewedToday = 0;
  let newStudiedToday = 0;
  for (const log of reviewLogs) {
    if (log.dateKey !== todayKey) continue;
    if (deckId && log.deckId !== deckId) continue;
    reviewedToday += 1;
    if (log.phaseBefore === 'new') {
      newStudiedToday += 1;
    }
  }
  return { reviewedToday, newStudiedToday };
}

/**
 * Builds an Anki-style study queue respecting daily limits, buried/suspended flags,
 * and intra-session learning steps (cards due within 20 min lookahead stay in queue).
 */
export function buildStudyQueue(
  cards: FlashcardItem[],
  cardStates: Record<string, FsrsCardState>,
  reviewLogs: FsrsReviewLog[],
  settings: FlashcardSettings = DEFAULT_FLASHCARD_SETTINGS,
  nowMs = Date.now(),
  options?: {
    deckId?: string;
    cramMode?: boolean;
    leechOnly?: boolean;
    tagFilter?: string;
  }
): FlashcardItem[] {
  const deckId = options?.deckId;
  const tagFilter = options?.tagFilter?.trim().toLowerCase();

  const eligible = cards.filter((card) => {
    if (deckId && card.deckId !== deckId) return false;
    const st = cardStates[card.id];
    if (st?.suspended) return false;
    if (!options?.cramMode && isCardBuried(st, nowMs)) return false;
    if (options?.leechOnly && !isCardLeech(st, settings.leechThreshold)) return false;
    if (tagFilter && !card.tags.some((t) => t.toLowerCase().includes(tagFilter))) return false;
    return true;
  });

  if (options?.cramMode) {
    // In Cram mode: prioritize leeches & lower-stability cards first
    return [...eligible].sort((a, b) => {
      const sa = cardStates[a.id];
      const sb = cardStates[b.id];
      const la = sa?.lapses ?? 0;
      const lb = sb?.lapses ?? 0;
      if (lb !== la) return lb - la;
      return (sa?.stability ?? 0) - (sb?.stability ?? 0);
    });
  }

  const { reviewedToday, newStudiedToday } = getTodayCounts(reviewLogs, nowMs, deckId);
  const remainingNew = Math.max(0, settings.newCardsPerDay - newStudiedToday);
  const remainingReview = Math.max(0, settings.maxReviewsPerDay - reviewedToday);
  const learningLookaheadMs = nowMs + 20 * MS_PER_MINUTE;
  const endOfTodayMs = getEndOfLocalDayMs(nowMs);

  const learningDue: FlashcardItem[] = [];
  const reviewDue: FlashcardItem[] = [];
  const newDue: FlashcardItem[] = [];

  for (const card of eligible) {
    const st = cardStates[card.id];
    if (!st || st.phase === 'new') {
      newDue.push(card);
    } else if (st.phase === 'learning' || st.phase === 'relearning') {
      if (st.dueAt <= learningLookaheadMs) {
        learningDue.push(card);
      }
    } else if (st.phase === 'review') {
      if (st.dueAt <= endOfTodayMs) {
        reviewDue.push(card);
      }
    }
  }

  learningDue.sort((a, b) => (cardStates[a.id]?.dueAt ?? 0) - (cardStates[b.id]?.dueAt ?? 0));
  reviewDue.sort((a, b) => (cardStates[a.id]?.dueAt ?? 0) - (cardStates[b.id]?.dueAt ?? 0));

  return [
    ...learningDue,
    ...reviewDue.slice(0, remainingReview),
    ...newDue.slice(0, remainingNew),
  ];
}

export function summarizeDeckQueue(
  deckId: string,
  cards: FlashcardItem[],
  cardStates: Record<string, FsrsCardState>,
  reviewLogs: FsrsReviewLog[],
  settings: FlashcardSettings = DEFAULT_FLASHCARD_SETTINGS,
  nowMs = Date.now()
): DeckQueueSummary {
  const deckCards = cards.filter((c) => c.deckId === deckId);
  const { reviewedToday, newStudiedToday } = getTodayCounts(reviewLogs, nowMs, deckId);
  const remainingNew = Math.max(0, settings.newCardsPerDay - newStudiedToday);
  const remainingReview = Math.max(0, settings.maxReviewsPerDay - reviewedToday);
  const endOfTodayMs = getEndOfLocalDayMs(nowMs);
  const learningLookaheadMs = nowMs + 20 * MS_PER_MINUTE;

  let rawNew = 0;
  let learningDue = 0;
  let rawReviewDue = 0;
  let matureCount = 0;
  let masteredOrYoung = 0;
  let leechCount = 0;

  for (const card of deckCards) {
    const st = cardStates[card.id];
    if (st?.suspended) continue;
    if (isCardLeech(st, settings.leechThreshold)) leechCount += 1;

    if (!st || st.phase === 'new') {
      if (!isCardBuried(st, nowMs)) rawNew += 1;
      continue;
    }

    if (st.phase === 'learning' || st.phase === 'relearning') {
      if (!isCardBuried(st, nowMs) && st.dueAt <= learningLookaheadMs) {
        learningDue += 1;
      }
      continue;
    }

    if (st.phase === 'review') {
      masteredOrYoung += 1;
      if (st.intervalDays >= 21) matureCount += 1;
      if (!isCardBuried(st, nowMs) && st.dueAt <= endOfTodayMs) {
        rawReviewDue += 1;
      }
    }
  }

  const newDue = Math.min(rawNew, remainingNew);
  const reviewDue = Math.min(rawReviewDue, remainingReview);
  const totalDue = learningDue + reviewDue + newDue;
  const masteryPct =
    deckCards.length > 0 ? Math.round((masteredOrYoung / deckCards.length) * 100) : 0;

  return {
    deckId,
    totalCards: deckCards.length,
    newDue,
    learningDue,
    reviewDue,
    totalDue,
    matureCount,
    leechCount,
    masteryPct,
  };
}

export function computeSrsStats(
  cards: FlashcardItem[],
  cardStates: Record<string, FsrsCardState>,
  reviewLogs: FsrsReviewLog[],
  settings: FlashcardSettings = DEFAULT_FLASHCARD_SETTINGS,
  nowMs = Date.now()
): SrsStatistics {
  let newCount = 0;
  let learningCount = 0;
  let youngCount = 0;
  let matureCount = 0;
  let suspendedCount = 0;
  let leechCount = 0;
  let dueTodayTotal = 0;

  const endOfTodayMs = getEndOfLocalDayMs(nowMs);
  const learningLookaheadMs = nowMs + 20 * MS_PER_MINUTE;

  for (const card of cards) {
    const st = cardStates[card.id];
    if (st?.suspended) {
      suspendedCount += 1;
      continue;
    }
    if (isCardLeech(st, settings.leechThreshold)) leechCount += 1;

    if (!st || st.phase === 'new') {
      newCount += 1;
      continue;
    }

    if (st.phase === 'learning' || st.phase === 'relearning') {
      learningCount += 1;
      if (!isCardBuried(st, nowMs) && st.dueAt <= learningLookaheadMs) {
        dueTodayTotal += 1;
      }
      continue;
    }

    if (st.intervalDays >= 21) {
      matureCount += 1;
    } else {
      youngCount += 1;
    }
    if (!isCardBuried(st, nowMs) && st.dueAt <= endOfTodayMs) {
      dueTodayTotal += 1;
    }
  }

  const { reviewedToday, newStudiedToday } = getTodayCounts(reviewLogs, nowMs);
  const remainingNew = Math.max(0, settings.newCardsPerDay - newStudiedToday);
  dueTodayTotal += Math.min(newCount, remainingNew);

  // True retention over last 30 days on review-phase cards
  const cutoff30d = nowMs - 30 * MS_PER_DAY;
  let reviewSamples = 0;
  let reviewPassed = 0;
  const countsByDate = new Map<string, number>();

  for (const log of reviewLogs) {
    countsByDate.set(log.dateKey, (countsByDate.get(log.dateKey) ?? 0) + 1);
    if (log.reviewedAt >= cutoff30d && log.phaseBefore === 'review') {
      reviewSamples += 1;
      if (log.rating >= 2) reviewPassed += 1;
    }
  }

  const trueRetentionPct =
    reviewSamples > 0 ? Math.round((reviewPassed / reviewSamples) * 100) : null;

  // Streak calculation
  let streakDays = 0;
  const cursor = new Date(nowMs);
  cursor.setHours(12, 0, 0, 0);
  const todayKey = getLocalDateKey(cursor.getTime());
  if ((countsByDate.get(todayKey) ?? 0) === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (streakDays < 365) {
    const key = getLocalDateKey(cursor.getTime());
    if ((countsByDate.get(key) ?? 0) > 0) {
      streakDays += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  // 84-day (12-week) heatmap
  const heatmap84Days: SrsHeatmapDay[] = [];
  const startHeat = new Date(nowMs);
  startHeat.setHours(12, 0, 0, 0);
  startHeat.setDate(startHeat.getDate() - 83);
  for (let i = 0; i < 84; i += 1) {
    const d = new Date(startHeat.getTime() + i * MS_PER_DAY);
    const key = getLocalDateKey(d.getTime());
    const count = countsByDate.get(key) ?? 0;
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count <= 5 ? 1 : count <= 15 ? 2 : count <= 30 ? 3 : 4;
    heatmap84Days.push({ dateKey: key, count, level });
  }

  // 14-day due forecast
  const forecastMap = new Map<string, number>();
  const forecastKeys: { key: string; label: string }[] = [];
  const baseDay = new Date(nowMs);
  baseDay.setHours(12, 0, 0, 0);
  for (let i = 0; i < 14; i += 1) {
    const d = new Date(baseDay.getTime() + i * MS_PER_DAY);
    const key = getLocalDateKey(d.getTime());
    const label =
      i === 0
        ? 'Hari ini'
        : i === 1
          ? 'Besok'
          : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    forecastKeys.push({ key, label });
    forecastMap.set(key, 0);
  }

  const todayForecastKey = forecastKeys[0].key;
  for (const card of cards) {
    const st = cardStates[card.id];
    if (!st || st.suspended || st.phase === 'new') continue;
    const dueKey = getLocalDateKey(st.dueAt);
    if (st.dueAt <= endOfTodayMs) {
      forecastMap.set(todayForecastKey, (forecastMap.get(todayForecastKey) ?? 0) + 1);
    } else if (forecastMap.has(dueKey)) {
      forecastMap.set(dueKey, (forecastMap.get(dueKey) ?? 0) + 1);
    }
  }

  const forecast14Days: SrsForecastDay[] = forecastKeys.map(({ key, label }) => ({
    dateKey: key,
    label,
    count: forecastMap.get(key) ?? 0,
  }));

  return {
    totalCards: cards.length,
    newCount,
    learningCount,
    youngCount,
    matureCount,
    suspendedCount,
    leechCount,
    reviewedToday,
    newStudiedToday,
    dueTodayTotal,
    trueRetentionPct,
    retentionSampleSize: reviewSamples,
    streakDays,
    heatmap84Days,
    forecast14Days,
  };
}

/**
 * Pure cloud + local merge helper:
 * - Card states: prefers the record with newest updatedAt (or higher reps on tie)
 * - Custom decks & cards: union by ID respecting deletedCustomCardIds
 * - Review logs: deduplicated by ID, sorted newest-first, capped to 1500
 */
export function mergeFlashcardStores(
  cloud: FlashcardStoreState | null | undefined,
  local: FlashcardStoreState
): FlashcardStoreState {
  if (!cloud) return local;

  const deletedSet = new Set<string>([
    ...(cloud.deletedCustomCardIds ?? []),
    ...(local.deletedCustomCardIds ?? []),
  ]);

  const mergedStates: Record<string, FsrsCardState> = { ...(cloud.cardStates ?? {}) };
  for (const [id, st] of Object.entries(local.cardStates ?? {})) {
    const prev = mergedStates[id];
    if (!prev || st.updatedAt > prev.updatedAt || (st.updatedAt === prev.updatedAt && st.reps >= prev.reps)) {
      mergedStates[id] = st;
    }
  }

  const deckMap = new Map(
    [...(cloud.customDecks ?? []), ...(local.customDecks ?? [])].map((d) => [d.id, d])
  );

  const cardMap = new Map<string, FlashcardItem>();
  for (const c of [...(cloud.customCards ?? []), ...(local.customCards ?? [])]) {
    if (deletedSet.has(c.id)) continue;
    const prev = cardMap.get(c.id);
    if (!prev || (c.updatedAt ?? 0) >= (prev.updatedAt ?? 0)) {
      cardMap.set(c.id, c);
    }
  }

  const logMap = new Map<string, FsrsReviewLog>();
  for (const log of [...(cloud.reviewLogs ?? []), ...(local.reviewLogs ?? [])]) {
    if (log && log.id) logMap.set(log.id, log);
  }
  const mergedLogs = Array.from(logMap.values())
    .sort((a, b) => b.reviewedAt - a.reviewedAt)
    .slice(0, 1500);

  const settings =
    (local.updatedAt ?? 0) >= (cloud.updatedAt ?? 0)
      ? { ...DEFAULT_FLASHCARD_SETTINGS, ...(local.settings ?? {}) }
      : { ...DEFAULT_FLASHCARD_SETTINGS, ...(cloud.settings ?? {}) };

  return {
    version: 1,
    cardStates: mergedStates,
    customDecks: Array.from(deckMap.values()),
    customCards: Array.from(cardMap.values()),
    deletedCustomCardIds: Array.from(deletedSet).slice(-500),
    reviewLogs: mergedLogs,
    settings,
    updatedAt: Math.max(cloud.updatedAt ?? 0, local.updatedAt ?? 0),
  };
}
