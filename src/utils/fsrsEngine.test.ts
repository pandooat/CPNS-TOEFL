import { describe, expect, it } from 'vitest';
import {
  buildStudyQueue,
  computeSrsStats,
  createEmptyFlashcardStore,
  DEFAULT_FLASHCARD_SETTINGS,
  formatIntervalLabel,
  getLocalDateKey,
  isCardLeech,
  mergeFlashcardStores,
  previewRatingIntervals,
  scheduleFsrsCard,
  summarizeDeckQueue,
} from './fsrsEngine';
import {
  evaluateClozeTypedAnswer,
  exportCardsToAnkiTxt,
  exportCardsToCsv,
  extractClozeAnswers,
  parseClozeSegments,
  parseImportedFlashcards,
} from './flashcardIo';
import type { FlashcardItem, FsrsReviewLog } from '../types/flashcard';

const DAY_MS = 24 * 60 * 60 * 1000;
const BASE_NOW = Date.parse('2026-12-12T08:00:00.000Z');

const SAMPLE_CARDS: FlashcardItem[] = [
  {
    id: 'c-1',
    deckId: 'deck-twk',
    track: 'SKD',
    category: 'TWK',
    format: 'cloze',
    front: 'Pasal {{c1::28D ayat (1)::HAM}} menjamin kepastian hukum yang adil.',
    back: 'Pasal 28D ayat (1) UUD 1945',
    tags: ['UUD 1945', 'HAM'],
  },
  {
    id: 'c-2',
    deckId: 'deck-twk',
    track: 'SKD',
    category: 'TWK',
    format: 'basic',
    front: 'Asas otonomi daerah yang menyerahkan urusan pusat ke daerah otonom disebut?',
    back: 'Desentralisasi',
    tags: ['NKRI'],
  },
  {
    id: 'c-3',
    deckId: 'deck-toefl',
    track: 'TOEFL',
    category: 'TOEFL_STRUCTURE',
    format: 'basic',
    front: 'Pola inversi setelah "Not only" di awal kalimat?',
    back: 'Not only + Auxiliary + Subject + Verb',
    audioText: 'Not only did she pass the test, but she also achieved the highest score.',
    tags: ['Inversion'],
  },
];

describe('FSRS-5 Spaced Repetition Engine', () => {
  it('progresses a new card through learning steps and graduates to review', () => {
    const s1 = scheduleFsrsCard(undefined, 'c-1', 3, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW);
    expect(s1.phase).toBe('learning');
    expect(s1.learningStep).toBe(1);
    expect(formatIntervalLabel(s1.intervalDays)).toBe('10 mnt');

    const s2 = scheduleFsrsCard(s1, 'c-1', 3, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW + 10 * 60 * 1000);
    expect(s2.phase).toBe('review');
    expect(s2.intervalDays).toBeGreaterThanOrEqual(1);
    expect(s2.reps).toBe(2);
  });

  it('graduates a new card immediately on Easy (4) with >= 4 days interval', () => {
    const easy = scheduleFsrsCard(undefined, 'c-1', 4, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW);
    expect(easy.phase).toBe('review');
    expect(easy.intervalDays).toBeGreaterThanOrEqual(4);
  });

  it('enforces strictly monotonic review intervals Hard < Good < Easy', () => {
    const graduated = scheduleFsrsCard(undefined, 'c-1', 4, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW);
    const reviewTime = graduated.dueAt;

    const hard = scheduleFsrsCard(graduated, 'c-1', 2, DEFAULT_FLASHCARD_SETTINGS, reviewTime);
    const good = scheduleFsrsCard(graduated, 'c-1', 3, DEFAULT_FLASHCARD_SETTINGS, reviewTime);
    const easy = scheduleFsrsCard(graduated, 'c-1', 4, DEFAULT_FLASHCARD_SETTINGS, reviewTime);

    expect(hard.intervalDays).toBeLessThan(good.intervalDays);
    expect(good.intervalDays).toBeLessThan(easy.intervalDays);
  });

  it('triggers relearning, increments lapses, and detects Leech cards', () => {
    let st = scheduleFsrsCard(undefined, 'c-1', 4, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW);
    for (let i = 0; i < 4; i += 1) {
      // Lapse during review
      st = scheduleFsrsCard(st, 'c-1', 1, DEFAULT_FLASHCARD_SETTINGS, st.dueAt + DAY_MS);
      expect(st.phase).toBe('relearning');
      // Recover back to review
      st = scheduleFsrsCard(st, 'c-1', 3, DEFAULT_FLASHCARD_SETTINGS, st.dueAt + 10 * 60 * 1000);
      expect(st.phase).toBe('review');
    }
    expect(st.lapses).toBe(4);
    expect(isCardLeech(st, 4)).toBe(true);
  });

  it('produces readable interval preview labels for all 4 buttons', () => {
    const previews = previewRatingIntervals(undefined, 'c-1', DEFAULT_FLASHCARD_SETTINGS, BASE_NOW);
    expect(previews[1]).toBe('1 mnt');
    expect(previews[2]).toBe('6 mnt');
    expect(previews[3]).toBe('10 mnt');
    expect(previews[4]).toMatch(/hr|bln/);
  });

  it('respects daily new card limits and Cram mode ignores limits/bury', () => {
    const tightSettings = { ...DEFAULT_FLASHCARD_SETTINGS, newCardsPerDay: 1 };
    const queue = buildStudyQueue(SAMPLE_CARDS, {}, [], tightSettings, BASE_NOW, {
      deckId: 'deck-twk',
    });
    expect(queue).toHaveLength(1);

    const cramQueue = buildStudyQueue(SAMPLE_CARDS, {}, [], tightSettings, BASE_NOW, {
      deckId: 'deck-twk',
      cramMode: true,
    });
    expect(cramQueue).toHaveLength(2);
  });

  it('computes deck summary, retention, streak, heatmap, and 14-day forecast', () => {
    const st1 = scheduleFsrsCard(undefined, 'c-1', 4, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW - 25 * DAY_MS);
    const st1Mature = { ...st1, intervalDays: 28, dueAt: BASE_NOW + 3 * DAY_MS };
    const logs: FsrsReviewLog[] = [
      {
        id: 'log-1',
        cardId: 'c-1',
        deckId: 'deck-twk',
        rating: 3,
        phaseBefore: 'review',
        intervalDaysAfter: 28,
        reviewedAt: BASE_NOW,
        dateKey: getLocalDateKey(BASE_NOW),
      },
      {
        id: 'log-2',
        cardId: 'c-2',
        deckId: 'deck-twk',
        rating: 1,
        phaseBefore: 'review',
        intervalDaysAfter: 1,
        reviewedAt: BASE_NOW - DAY_MS,
        dateKey: getLocalDateKey(BASE_NOW - DAY_MS),
      },
    ];

    const summary = summarizeDeckQueue(
      'deck-twk',
      SAMPLE_CARDS,
      { 'c-1': st1Mature },
      logs,
      DEFAULT_FLASHCARD_SETTINGS,
      BASE_NOW
    );
    expect(summary.totalCards).toBe(2);
    expect(summary.matureCount).toBe(1);
    expect(summary.newDue).toBe(1);

    const stats = computeSrsStats(
      SAMPLE_CARDS,
      { 'c-1': st1Mature },
      logs,
      DEFAULT_FLASHCARD_SETTINGS,
      BASE_NOW
    );
    expect(stats.matureCount).toBe(1);
    expect(stats.trueRetentionPct).toBe(50);
    expect(stats.streakDays).toBe(2);
    expect(stats.heatmap84Days).toHaveLength(84);
    expect(stats.forecast14Days).toHaveLength(14);
  });

  it('merges cloud and local flashcard stores keeping newest card states & deduplicating logs', () => {
    const cloud = createEmptyFlashcardStore(BASE_NOW - 5000);
    const local = createEmptyFlashcardStore(BASE_NOW);
    cloud.cardStates['c-1'] = scheduleFsrsCard(undefined, 'c-1', 3, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW - 5000);
    local.cardStates['c-1'] = scheduleFsrsCard(cloud.cardStates['c-1'], 'c-1', 4, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW);
    cloud.cardStates['c-2'] = scheduleFsrsCard(undefined, 'c-2', 4, DEFAULT_FLASHCARD_SETTINGS, BASE_NOW - 1000);

    const merged = mergeFlashcardStores(cloud, local);
    expect(merged.cardStates['c-1'].reps).toBe(2);
    expect(merged.cardStates['c-2'].reps).toBe(1);
  });
});

describe('Flashcard Cloze & Anki Import/Export', () => {
  it('parses Anki cloze syntax with hints and validates typed answers', () => {
    const segs = parseClozeSegments('Pasal {{c1::28D ayat (1)::HAM}} menjamin kepastian hukum.');
    expect(segs).toHaveLength(3);
    expect(segs[1]).toMatchObject({ type: 'cloze', content: '28D ayat (1)', hint: 'HAM' });

    const answers = extractClozeAnswers('Pasal {{c1::28D ayat (1)::HAM}} menjamin kepastian hukum.');
    expect(evaluateClozeTypedAnswer('28d ayat 1', answers).matched).toBe(true);
    expect(evaluateClozeTypedAnswer('28E', answers).matched).toBe(false);
  });

  it('round-trips cards through Anki TSV (.txt) and CSV export/import', () => {
    const tsv = exportCardsToAnkiTxt(SAMPLE_CARDS);
    const impTsv = parseImportedFlashcards(tsv, 'deck-custom', BASE_NOW);
    expect(impTsv.cards).toHaveLength(3);
    expect(impTsv.cards[0].format).toBe('cloze');

    const csv = exportCardsToCsv(SAMPLE_CARDS);
    const impCsv = parseImportedFlashcards(csv, 'deck-custom', BASE_NOW);
    expect(impCsv.cards).toHaveLength(3);
    expect(impCsv.cards[1].back).toBe('Desentralisasi');
  });
});
