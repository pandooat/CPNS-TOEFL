import { beforeEach, describe, expect, it } from 'vitest';
import type { ExamLaunchConfig, UniversalQuestion } from '../types/question';
import {
  ACTIVE_EXAM_DRAFT_KEY,
  buildExamQuestionsWithSnapshots,
  clearActiveExamDraft,
  countDraftAnswered,
  createExamSessionId,
  loadActiveExamDraft,
  saveActiveExamDraft,
  type ActiveExamDraft,
} from './examDraft';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
}

const SAMPLE_QUESTIONS: UniversalQuestion[] = [
  {
    id: 'q1',
    category: 'TWK',
    subtopic: 'Pancasila',
    type: 'mcq',
    prompt: 'Contoh soal 1',
    options: [
      { label: 'A', text: 'Opsi satu' },
      { label: 'B', text: 'Opsi dua' },
      { label: 'C', text: 'Opsi tiga' },
      { label: 'D', text: 'Opsi empat' },
      { label: 'E', text: 'Opsi lima' },
    ],
    correctLabel: 'B',
  },
  {
    id: 'q2',
    category: 'TIU',
    subtopic: 'Silogisme',
    type: 'mcq',
    prompt: 'Contoh soal 2',
    options: [
      { label: 'A', text: 'Jawaban A' },
      { label: 'B', text: 'Jawaban B' },
      { label: 'C', text: 'Jawaban C' },
      { label: 'D', text: 'Jawaban D' },
      { label: 'E', text: 'Jawaban E' },
    ],
    correctLabel: 'D',
  },
];

describe('examDraft persistence', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    });
  });

  it('saves and restores answers, currentIndex, flagged state, and remaining timer without resetting', () => {
    const sessionId = createExamSessionId();
    const config: ExamLaunchConfig = {
      sessionId,
      title: 'Tryout Akbar SKD CPNS 2026',
      mode: 'cat',
      officialType: 'skd_real',
      examSet: 1,
      shuffleOptions: true,
      durationMin: 100,
      questionIds: ['q1', 'q2'],
    };

    const { questions, optionSnapshots } = buildExamQuestionsWithSnapshots(
      SAMPLE_QUESTIONS,
      config
    );

    const draft: ActiveExamDraft = {
      sessionId,
      config,
      optionSnapshots,
      currentIndex: 1,
      answers: {
        q1: {
          questionId: 'q1',
          selectedLabel: 'C',
          flagged: true,
          hintUsed: false,
          timeSpentSec: 42,
        },
      },
      revealedIds: {},
      audioPlays: {},
      secondsLeft: 5832, // 97:12 remaining (not reset to 6000)
      elapsedSec: 168,
      isPaused: false,
      updatedAt: Date.now(),
    };

    saveActiveExamDraft(draft);
    const loaded = loadActiveExamDraft();

    expect(loaded).not.toBeNull();
    expect(loaded?.sessionId).toBe(sessionId);
    expect(loaded?.currentIndex).toBe(1);
    expect(loaded?.secondsLeft).toBe(5832);
    expect(loaded?.elapsedSec).toBe(168);
    expect(loaded?.answers.q1?.selectedLabel).toBe('C');
    expect(loaded?.answers.q1?.flagged).toBe(true);
    expect(countDraftAnswered(loaded)).toBe(1);

    // Rebuilding questions with saved snapshots preserves exact shuffled option order & correctLabel
    const resumed = buildExamQuestionsWithSnapshots(
      SAMPLE_QUESTIONS,
      loaded!.config,
      loaded!.optionSnapshots
    );
    expect(resumed.questions[0].options).toEqual(questions[0].options);
    expect(resumed.questions[0].correctLabel).toBe(questions[0].correctLabel);
    expect(resumed.questions[1].options).toEqual(questions[1].options);
  });

  it('clears draft cleanly on submit or abandon and handles corrupt storage safely', () => {
    localStorage.setItem(ACTIVE_EXAM_DRAFT_KEY, '{invalid-json');
    expect(loadActiveExamDraft()).toBeNull();

    saveActiveExamDraft({
      sessionId: 'exam_test_1',
      config: {
        sessionId: 'exam_test_1',
        title: 'Mini Quiz',
        mode: 'active',
        durationMin: 15,
        questionIds: ['q1'],
      },
      optionSnapshots: {},
      currentIndex: 0,
      answers: {},
      revealedIds: {},
      audioPlays: {},
      secondsLeft: 800,
      elapsedSec: 100,
      isPaused: false,
      updatedAt: Date.now(),
    });
    expect(loadActiveExamDraft()?.secondsLeft).toBe(800);

    clearActiveExamDraft();
    expect(loadActiveExamDraft()).toBeNull();
  });
});
