import { describe, expect, it } from 'vitest';
import { parseStructuredFormulaBlocks, type InlineMathToken } from '../utils/formulaFormatter';
import { TOEFL_STARTER_QUESTIONS } from './toeflQuestions';
import {
  TOEFL_FAST_FORMULAS,
  TOEFL_FORMULA_GROUP_META,
  matchQuestionsForToeflFormula,
} from './toeflFastFormulas';

function countFractions(tokens: InlineMathToken[]): number {
  let count = 0;
  for (const t of tokens) {
    if (t.type === 'fraction') {
      count += 1 + countFractions(t.num) + countFractions(t.den);
    } else if (t.type === 'sqrt') {
      count += countFractions(t.content);
    }
  }
  return count;
}

describe('TOEFL ITP Fast Formulas Cheat-Sheet (Listening, Structure, Reading)', () => {
  it('contains 18 unique, well-formed TOEFL fast-formula cards covering Listening, Structure, and Reading', () => {
    expect(TOEFL_FAST_FORMULAS).toHaveLength(18);
    const ids = new Set(TOEFL_FAST_FORMULAS.map((f) => f.id));
    expect(ids.size).toBe(18);

    const groups = new Set(TOEFL_FAST_FORMULAS.map((f) => f.group));
    expect(groups.size).toBe(Object.keys(TOEFL_FORMULA_GROUP_META).length);
    expect(TOEFL_FAST_FORMULAS.filter((f) => f.group === 'TOEFL_LISTENING')).toHaveLength(6);
    expect(TOEFL_FAST_FORMULAS.filter((f) => f.group === 'TOEFL_STRUCTURE')).toHaveLength(7);
    expect(TOEFL_FAST_FORMULAS.filter((f) => f.group === 'TOEFL_READING')).toHaveLength(5);

    for (const card of TOEFL_FAST_FORMULAS) {
      expect(card.title.trim().length).toBeGreaterThan(8);
      expect(card.formula.trim().length).toBeGreaterThan(10);
      expect(card.whenToUse.trim().length).toBeGreaterThan(15);
      expect(card.exampleProblem.trim().length).toBeGreaterThan(10);
      expect(card.exampleSteps.trim().length).toBeGreaterThan(10);
      expect(card.exampleAnswer.trim().length).toBeGreaterThan(0);
      expect(card.trapWarning.trim().length).toBeGreaterThan(10);
      expect(card.matchKeywords.length).toBeGreaterThan(0);

      // Ensure formulaFormatter never misparses English slash alternatives as stacked fractions
      for (const [text, variant] of [
        [card.formula, 'mnemonic'],
        [card.subFormula ?? '', 'inline'],
        [card.exampleSteps, 'trick'],
      ] as const) {
        if (!text) continue;
        const b = parseStructuredFormulaBlocks(text, variant);
        const allToks: InlineMathToken[] =
          b.kind === 'paragraph'
            ? b.tokens
            : b.kind === 'clauses'
              ? b.items.flat()
              : b.kind === 'rule_with_chips'
                ? [...b.headline, ...b.chips.flat()]
                : [...(b.intro ?? []), ...b.steps.flatMap((s) => s.tokens)];
        expect(countFractions(allToks), `Unexpected fraction in ${card.id}: ${text}`).toBe(0);
      }
    }
  });

  it('matches relevant TOEFL practice questions in the same section for every card', () => {
    for (const card of TOEFL_FAST_FORMULAS) {
      const matched = matchQuestionsForToeflFormula(card, TOEFL_STARTER_QUESTIONS);
      expect(matched.length, `No questions matched for ${card.id}`).toBeGreaterThanOrEqual(3);
      expect(matched.every((q) => q.category === card.group)).toBe(true);
    }
  });
});
