import { describe, expect, it } from 'vitest';
import { STARTER_QUESTIONS } from '../data/starterQuestions';
import type { ExamSessionResult } from '../types/question';
import {
  buildLocalLeaderboardFallback,
  computeSpeedAccuracyMetrics,
  computeStudyStreakAndHeatmap,
  computeSubtopicPerformance,
  computeTkpChoicePattern,
} from './analyticsEngine';

const twkQ = STARTER_QUESTIONS.find((q) => q.category === 'TWK')!;
const tkpQ = STARTER_QUESTIONS.find((q) => q.category === 'TKP')!;

const makeSession = (
  id: string,
  daysAgo: number,
  totalScore: number,
  durationSec = 3900
): ExamSessionResult => {
  const dt = new Date(Date.now() - daysAgo * 86_400_000).toISOString();
  const bestOpt = tkpQ.options.find((o) => o.weight === 5)?.label ?? 'A';
  return {
    id,
    title: 'Tryout Akbar SKD CPNS 2026 Sesi 1',
    mode: 'cat',
    officialType: 'skd_real',
    examSet: 1,
    completedAt: dt,
    durationSec,
    totalScore,
    maxScore: 550,
    breakdown: [
      { category: 'TWK', score: 110, maxScore: 150, answered: 30, total: 30, correctCount: 22, passingGrade: 65, passed: true },
      { category: 'TIU', score: 130, maxScore: 175, answered: 35, total: 35, correctCount: 26, passingGrade: 80, passed: true },
      { category: 'TKP', score: totalScore - 240, maxScore: 225, answered: 45, total: 45, correctCount: 25, passingGrade: 166, passed: true },
    ],
    errorCounts: {
      'Lupa Regulasi': 2,
      'Jebakan Soal': 1,
      'Logika Audit/Hitungan': 0,
      'Kurang Teliti': 1,
    },
    answers: {
      [twkQ.id]: {
        questionId: twkQ.id,
        selectedLabel: twkQ.correctLabel ?? 'A',
        flagged: false,
        hintUsed: false,
        timeSpentSec: 35,
      },
      [tkpQ.id]: {
        questionId: tkpQ.id,
        selectedLabel: bestOpt,
        flagged: false,
        hintUsed: false,
        timeSpentSec: 40,
      },
    },
    questionIds: [twkQ.id, tkpQ.id],
  };
};

describe('analyticsEngine', () => {
  it('computes 30-day heatmap and consecutive streak correctly', () => {
    const sessions = [makeSession('s1', 0, 420), makeSession('s2', 1, 435), makeSession('s3', 2, 410)];
    const res = computeStudyStreakAndHeatmap(sessions);
    expect(res.studiedToday).toBe(true);
    expect(res.currentStreakDays).toBe(3);
    expect(res.longestStreakDays).toBe(3);
    expect(res.last7Days.length).toBe(7);
    expect(res.last30Days.length).toBe(30);
    expect(res.activeDaysLast30).toBe(3);
  });

  it('computes subtopic accuracy, TKP distribution, and speed metrics', () => {
    const sessions = [makeSession('s1', 0, 430)];
    const perf = computeSubtopicPerformance(sessions, STARTER_QUESTIONS);
    expect(perf.all.length).toBeGreaterThanOrEqual(2);
    expect(perf.strong.some((x) => x.accuracyPct === 100)).toBe(true);

    const tkp = computeTkpChoicePattern(sessions, STARTER_QUESTIONS);
    expect(tkp.totalTkpAnswered).toBe(1);
    expect(tkp.counts[5]).toBe(1);
    expect(tkp.pcts[5]).toBe(100);

    const speed = computeSpeedAccuracyMetrics(sessions, STARTER_QUESTIONS);
    expect(speed.find((m) => m.category === 'TWK')?.quadrant).toBe('CEPAT_TEPAT');
  });

  it('ranks local leaderboard by first attempt while tracking bestScore and bestAttemptNumber (Decision #2A)', () => {
    const firstAttempt = makeSession('s_first', 3, 410, 4200);
    const secondAttempt = makeSession('s_second', 2, 465, 3900);
    const thirdAttempt = makeSession('s_third', 1, 445, 3800);

    const lb = buildLocalLeaderboardFallback([thirdAttempt, firstAttempt, secondAttempt], null, {
      scope: 'package',
      officialType: 'skd_real',
      examSet: 1,
      minDurationSec: 3600,
    });

    expect(lb.myEntry).not.toBeNull();
    expect(lb.myEntry!.score).toBe(410); // Percobaan ke-1 untuk ranking resmi
    expect(lb.myEntry!.bestScore).toBe(465); // Skor terbaik
    expect(lb.myEntry!.bestAttemptNumber).toBe(2); // Dicapai pada percobaan ke-2
    expect(lb.myEntry!.totalAttempts).toBe(3);
  });
});
