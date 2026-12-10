import { describe, expect, it } from 'vitest';
import { IQ_BATTERY_BY_SUBTEST, IQ_BATTERY_QUESTIONS } from '../data/iqBatteryQuestions';
import { IQ_RAVEN_QUESTIONS } from '../data/iqRavenMatrices';
import type { IqAnswerRecord } from '../types/iqTest';
import {
  CFIT_IST_SUBTESTS,
  classifyIqScore,
  evaluateIqAttempt,
  iqToPercentile,
  normalCdf,
} from './iqPsychometrics';

describe('Real IQ Test Question Bank Integrity (83 items)', () => {
  it('contains exactly 35 Raven/Mensa 3x3 SVG matrices with 6 unique options A-F and visual solutions', () => {
    expect(IQ_RAVEN_QUESTIONS).toHaveLength(35);
    const ids = new Set<string>();
    const labelCounts: Record<string, number> = {};

    for (const q of IQ_RAVEN_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(6);
      expect(q.options.map((o) => o.label)).toEqual(['A', 'B', 'C', 'D', 'E', 'F']);
      expect(['A', 'B', 'C', 'D', 'E', 'F']).toContain(q.correctLabel);
      labelCounts[q.correctLabel] = (labelCounts[q.correctLabel] ?? 0) + 1;

      // Every option must have a unique SVG tile (zero duplicate distractors!)
      const optSvgs = q.options.map((o) => o.svgFigure ?? '');
      expect(optSvgs.every((s) => s.includes('<svg') && s.includes('</svg>'))).toBe(true);
      expect(new Set(optSvgs).size).toBe(6);

      // Stimulus & solved visual matrix must both exist and be valid SVGs
      expect(q.stimulusSvg).toContain('<svg');
      expect(q.solutionSvg).toContain('<svg');
      expect(q.patternName.length).toBeGreaterThan(4);
      expect(q.ruleSummary.length).toBeGreaterThan(10);
      expect(q.ruleSteps.length).toBeGreaterThanOrEqual(2);
      expect(q.fastTip.length).toBeGreaterThan(10);
    }

    // Balanced answer key distribution across A..F
    for (const lbl of ['A', 'B', 'C', 'D', 'E', 'F']) {
      expect(labelCounts[lbl]).toBeGreaterThanOrEqual(5);
    }
  });

  it('contains exactly 48 CFIT+IST battery items (12 per subtest) with unique options & visual explanations', () => {
    expect(IQ_BATTERY_QUESTIONS).toHaveLength(48);
    expect(CFIT_IST_SUBTESTS).toHaveLength(4);
    expect(IQ_BATTERY_BY_SUBTEST.cfit_series).toHaveLength(12);
    expect(IQ_BATTERY_BY_SUBTEST.cfit_classification).toHaveLength(12);
    expect(IQ_BATTERY_BY_SUBTEST.ist_numeric).toHaveLength(12);
    expect(IQ_BATTERY_BY_SUBTEST.cfit_topology).toHaveLength(12);

    const ids = new Set<string>();
    for (const q of IQ_BATTERY_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(5);
      expect(q.options.map((o) => o.label)).toEqual(['A', 'B', 'C', 'D', 'E']);
      expect(['A', 'B', 'C', 'D', 'E']).toContain(q.correctLabel);

      if (q.subtestId === 'ist_numeric') {
        const texts = q.options.map((o) => o.text ?? '');
        expect(texts.every((t) => t.length > 0)).toBe(true);
        expect(new Set(texts).size).toBe(5);
        expect(q.explanationVisual).toBeDefined();
      } else {
        const svgs = q.options.map((o) => o.svgFigure ?? '');
        expect(svgs.every((s) => s.includes('<svg') && s.includes('</svg>'))).toBe(true);
        expect(new Set(svgs).size).toBe(5);
        expect(q.solutionSvg).toContain('<svg');
      }

      expect(q.ruleSteps.length).toBeGreaterThanOrEqual(2);
      expect(q.fastTip.length).toBeGreaterThan(10);
    }
  });
});

describe('Psychometric SD=15 Scoring Engine Calibration', () => {
  it('computes accurate normal CDF and SD=15 IQ percentiles', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 5);
    expect(iqToPercentile(100)).toBe(50);
    expect(iqToPercentile(115)).toBeCloseTo(84.1, 1);
    expect(iqToPercentile(130)).toBeGreaterThanOrEqual(97.7);
    expect(iqToPercentile(85)).toBeCloseTo(15.9, 1);
  });

  it('prevents fake score inflation on zero or random-guessing performance', () => {
    const emptySummary = evaluateIqAttempt('raven_mensa', IQ_RAVEN_QUESTIONS, {}, '18-29');
    expect(emptySummary.iqScore).toBe(75);
    expect(emptySummary.mensaEligible).toBe(false);

    // Simulate guessing ~17% (6 out of 35 easy items)
    const guessAnswers: Record<string, IqAnswerRecord> = {};
    IQ_RAVEN_QUESTIONS.slice(0, 6).forEach((q) => {
      guessAnswers[q.id] = { questionId: q.id, selectedLabel: q.correctLabel, timeSpentSec: 12 };
    });
    const guessSummary = evaluateIqAttempt('raven_mensa', IQ_RAVEN_QUESTIONS, guessAnswers, '18-29');
    expect(guessSummary.iqScore).toBeLessThanOrEqual(82);
  });

  it('maps perfect performance to ceiling 145 and Mensa-level mastery to >=130', () => {
    const allRight: Record<string, IqAnswerRecord> = {};
    for (const q of IQ_RAVEN_QUESTIONS) {
      allRight[q.id] = { questionId: q.id, selectedLabel: q.correctLabel, timeSpentSec: 32 };
    }
    const perfect = evaluateIqAttempt('raven_mensa', IQ_RAVEN_QUESTIONS, allRight, '18-29');
    expect(perfect.iqScore).toBe(145);
    expect(perfect.mensaEligible).toBe(true);
    expect(perfect.percentile).toBeGreaterThanOrEqual(99.5);
    expect(perfect.tierBreakdown).toHaveLength(4);

    // 31/35 correct (weighted high) -> Mensa cutoff >= 130
    const mensaAnswers: Record<string, IqAnswerRecord> = {};
    IQ_RAVEN_QUESTIONS.slice(0, 31).forEach((q) => {
      mensaAnswers[q.id] = { questionId: q.id, selectedLabel: q.correctLabel, timeSpentSec: 35 };
    });
    const mensa = evaluateIqAttempt('raven_mensa', IQ_RAVEN_QUESTIONS, mensaAnswers, '18-29');
    expect(mensa.iqScore).toBeGreaterThanOrEqual(130);
    expect(mensa.mensaEligible).toBe(true);
  });

  it('produces 4-domain standardized breakdown for Mode 2 CFIT+IST battery & applies age calibration', () => {
    const answers: Record<string, IqAnswerRecord> = {};
    // Answer 8 of 12 right per subtest (~67% accuracy)
    for (const sub of Object.values(IQ_BATTERY_BY_SUBTEST)) {
      sub.slice(0, 8).forEach((q) => {
        answers[q.id] = { questionId: q.id, selectedLabel: q.correctLabel, timeSpentSec: 25 };
      });
    }
    const young = evaluateIqAttempt('cfit_ist', IQ_BATTERY_QUESTIONS, answers, '18-29');
    const senior = evaluateIqAttempt('cfit_ist', IQ_BATTERY_QUESTIONS, answers, '60+');

    expect(young.domainBreakdown).toHaveLength(4);
    expect(young.iqScore).toBeGreaterThanOrEqual(102);
    expect(young.iqScore).toBeLessThanOrEqual(118);
    expect(senior.iqScore).toBe(young.iqScore + 5);
    expect(classifyIqScore(132).label).toContain('Mensa');
  });
});
