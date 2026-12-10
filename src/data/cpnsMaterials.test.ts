import { describe, expect, it } from 'vitest';
import {
  CPNS_HIGH_FREQ_MATERIALS,
  OFFICIAL_BLUEPRINT_SUMMARY,
  matchQuestionsForMaterial,
} from './cpnsMaterials';
import { STARTER_QUESTIONS } from './starterQuestions';

describe('CPNS High-Frequency Materials', () => {
  it('contains all official SKD and SKB blueprint summaries', () => {
    expect(OFFICIAL_BLUEPRINT_SUMMARY).toHaveLength(4);
    expect(OFFICIAL_BLUEPRINT_SUMMARY.map((b) => b.code)).toEqual(['TWK', 'TIU', 'TKP', 'SKB']);
  });

  it('has unique IDs and complete metadata across all 32 high-frequency materials (including 15 TIU 2026 materials)', () => {
    expect(CPNS_HIGH_FREQ_MATERIALS).toHaveLength(32);
    expect(CPNS_HIGH_FREQ_MATERIALS.filter((m) => m.category === 'TIU')).toHaveLength(15);
    expect(CPNS_HIGH_FREQ_MATERIALS.some((m) => m.id === 'mat-tiu-induktif')).toBe(true);
    expect(CPNS_HIGH_FREQ_MATERIALS.some((m) => m.id === 'mat-tiu-perbandingan-3var')).toBe(true);
    expect(CPNS_HIGH_FREQ_MATERIALS.some((m) => m.id === 'mat-tiu-figural-matriks')).toBe(true);
    const ids = new Set(CPNS_HIGH_FREQ_MATERIALS.map((m) => m.id));
    expect(ids.size).toBe(CPNS_HIGH_FREQ_MATERIALS.length);

    for (const mat of CPNS_HIGH_FREQ_MATERIALS) {
      expect(mat.title.trim().length).toBeGreaterThan(5);
      expect(mat.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(mat.hotsTrap.trim().length).toBeGreaterThan(10);
      expect(mat.fastStrategy.trim().length).toBeGreaterThan(10);
      expect(mat.matchKeywords.length).toBeGreaterThan(0);
    }
  });

  it('matches relevant practice questions from STARTER_QUESTIONS for every material', () => {
    for (const mat of CPNS_HIGH_FREQ_MATERIALS) {
      const matched = matchQuestionsForMaterial(mat, STARTER_QUESTIONS);
      expect(matched.length).toBeGreaterThan(0);
      expect(matched.every((q) => q.category === mat.category)).toBe(true);
    }
  });
});
