import { describe, expect, it } from 'vitest';
import { STARTER_QUESTIONS } from './starterQuestions';
import {
  TIU_FAST_FORMULAS,
  TIU_FORMULA_GROUP_META,
  matchQuestionsForFormula,
} from './tiuFastFormulas';

describe('TIU Fast Formulas Cheat-Sheet (2026)', () => {
  it('contains 20 unique, well-formed TIU fast-formula cards covering all 4 TIU groups', () => {
    expect(TIU_FAST_FORMULAS).toHaveLength(20);
    const ids = new Set(TIU_FAST_FORMULAS.map((f) => f.id));
    expect(ids.size).toBe(20);

    const coveredGroups = new Set(TIU_FAST_FORMULAS.map((f) => f.group));
    expect(coveredGroups.size).toBe(Object.keys(TIU_FORMULA_GROUP_META).length);

    for (const card of TIU_FAST_FORMULAS) {
      expect(card.title.trim().length).toBeGreaterThan(6);
      expect(card.formula.trim().length).toBeGreaterThan(8);
      expect(card.whenToUse.trim().length).toBeGreaterThan(15);
      expect(card.exampleProblem.trim().length).toBeGreaterThan(10);
      expect(card.exampleSteps.trim().length).toBeGreaterThan(10);
      expect(card.exampleAnswer.trim().length).toBeGreaterThan(0);
      expect(card.trapWarning.trim().length).toBeGreaterThan(10);
      expect(card.matchKeywords.length).toBeGreaterThan(0);
    }
  });

  it('matches relevant TIU practice questions for every single formula card', () => {
    for (const card of TIU_FAST_FORMULAS) {
      const matched = matchQuestionsForFormula(card, STARTER_QUESTIONS);
      expect(matched.length, `No questions matched for ${card.id}`).toBeGreaterThanOrEqual(3);
      expect(matched.every((q) => q.category === 'TIU')).toBe(true);
    }
  });
});
