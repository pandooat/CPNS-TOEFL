import { describe, expect, it } from 'vitest';
import { STARTER_QUESTIONS } from '../data/starterQuestions';
import { TOEFL_STARTER_QUESTIONS } from '../data/toeflQuestions';
import type { ExamSessionResult } from '../types/question';
import {
  buildEvenAllocation,
  buildPracticeQuestionIds,
  buildRandomAllocation,
  classifyQuestionSubtest,
  computeSubtestStocks,
} from './practiceTaxonomy';

const ALL_QUESTIONS = [...STARTER_QUESTIONS, ...TOEFL_STARTER_QUESTIONS];

describe('practiceTaxonomy', () => {
  it('classifies every non-cloze starter question into an official sub-test bucket', () => {
    const playable = ALL_QUESTIONS.filter((q) => q.type !== 'cloze' && q.category !== 'UMUM');
    expect(playable.length).toBeGreaterThan(700);
    for (const q of playable) {
      const bucket = classifyQuestionSubtest(q);
      expect(bucket.id).toBeTruthy();
      expect(bucket.label).toBeTruthy();
    }
  });

  it('tracks unseen questions accurately and prioritizes fresh questions first', () => {
    const stocksInitial = computeSubtestStocks(ALL_QUESTIONS, [], 'TWK');
    const totalInitial = stocksInitial.reduce((s, x) => s + x.totalCount, 0);
    const unseenInitial = stocksInitial.reduce((s, x) => s + x.unseenCount, 0);
    expect(totalInitial).toBeGreaterThanOrEqual(90);
    expect(unseenInitial).toBe(totalInitial);

    const firstId = stocksInitial.find((s) => s.questionIds.length > 0)!.questionIds[0];
    const mockSession: ExamSessionResult = {
      id: 'sess_1',
      title: 'Latihan TWK',
      mode: 'active',
      completedAt: new Date().toISOString(),
      durationSec: 120,
      totalScore: 5,
      maxScore: 5,
      breakdown: [],
      errorCounts: {
        'Lupa Regulasi': 0,
        'Jebakan Soal': 0,
        'Logika Audit/Hitungan': 0,
        'Kurang Teliti': 0,
      },
      answers: {
        [firstId]: {
          questionId: firstId,
          selectedLabel: 'A',
          flagged: false,
          hintUsed: false,
          timeSpentSec: 25,
        },
      },
      questionIds: [firstId],
    };

    const stocksAfter = computeSubtestStocks(ALL_QUESTIONS, [mockSession], 'TWK');
    const unseenAfter = stocksAfter.reduce((s, x) => s + x.unseenCount, 0);
    expect(unseenAfter).toBe(totalInitial - 1);

    const alloc = buildEvenAllocation(stocksAfter, 10);
    const picked = buildPracticeQuestionIds(stocksAfter, alloc, true, 42);
    expect(picked.length).toBe(10);
    expect(picked).not.toContain(firstId);
  });

  it('produces exact requested counts for random and even allocations across CAMPUR', () => {
    const stocks = computeSubtestStocks(ALL_QUESTIONS, [], 'CAMPUR');
    const randAlloc = buildRandomAllocation(stocks, 30, 123);
    const randTotal = Object.values(randAlloc).reduce((a, b) => a + b, 0);
    expect(randTotal).toBe(30);

    const evenAlloc = buildEvenAllocation(stocks, 20);
    const evenTotal = Object.values(evenAlloc).reduce((a, b) => a + b, 0);
    expect(evenTotal).toBe(20);
  });
});
