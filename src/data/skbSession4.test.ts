import { describe, expect, it } from 'vitest';
import { parseExplanationBlocks } from '../components/FormattedExplanation';
import { shuffleQuestionOptions } from '../utils/scoring';
import { SKB_SESSION_4_QUESTIONS } from './skbSession4';
import { STARTER_QUESTIONS } from './starterQuestions';
import { TOEFL_STARTER_QUESTIONS } from './toeflQuestions';

function normalizePrompt(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): Set<string> {
  return new Set(
    normalizePrompt(text)
      .split(' ')
      .filter((w) => w.length >= 2)
  );
}

function fourGrams(text: string): Set<string> {
  const words = normalizePrompt(text).split(' ').filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i <= words.length - 4; i += 1) {
    out.add(`${words[i]} ${words[i + 1]} ${words[i + 2]} ${words[i + 3]}`);
  }
  return out;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  let intersection = 0;
  for (const w of a) {
    if (b.has(w)) intersection += 1;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function shingleOverlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const g of a) {
    if (b.has(g)) intersection += 1;
  }
  return intersection / Math.min(a.size, b.size);
}

describe('SKB CPNS 2026 Sesi 4 (100 Soal HOTS Regulasi & CAATs · Anti-Duplikasi 4 Lapis)', () => {
  it('meets exact official SKB composition (45 BPKP + 40 Kemenkeu + 15 CAATs = 100) with balanced A-E keys', () => {
    expect(SKB_SESSION_4_QUESTIONS).toHaveLength(100);

    const byCat = { SKB_BPKP: 0, SKB_KEMENKEU: 0, CAATS: 0 };
    const keyDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };

    for (const q of SKB_SESSION_4_QUESTIONS) {
      expect(q.examSet, `${q.id} must have examSet=4`).toBe(4);
      if (q.category === 'SKB_BPKP' || q.category === 'SKB_KEMENKEU' || q.category === 'CAATS') {
        byCat[q.category] += 1;
      }
      if (q.correctLabel) {
        keyDist[q.correctLabel] = (keyDist[q.correctLabel] ?? 0) + 1;
      }
      const combined = [
        q.subtopic,
        q.patternName ?? '',
        q.prompt,
        q.mnemonic ?? '',
        q.fastTrick ?? '',
        q.explanation ?? '',
        ...q.options.map((o) => o.text),
      ].join(' ');
      expect(combined.includes('—'), `Em-dash found in ${q.id}`).toBe(false);
    }

    expect(byCat).toEqual({ SKB_BPKP: 45, SKB_KEMENKEU: 40, CAATS: 15 });
    expect(keyDist).toEqual({ A: 20, B: 20, C: 20, D: 20, E: 20 });
  });

  it('passes 4-layer zero-duplication check vs all 1,128 other website questions & pairwise internally', () => {
    const s4SkbIds = new Set(SKB_SESSION_4_QUESTIONS.map((q) => q.id));
    const existing = [
      ...STARTER_QUESTIONS.filter((q) => !s4SkbIds.has(q.id)),
      ...TOEFL_STARTER_QUESTIONS,
    ];
    expect(existing.length).toBeGreaterThanOrEqual(1128);

    const existingIds = new Set(existing.map((q) => q.id));
    const existingNorms = new Set(existing.map((q) => normalizePrompt(q.prompt)));
    const existingMeta = existing.map((q) => ({
      id: q.id,
      tokens: tokenize(q.prompt),
      grams: fourGrams(q.prompt),
    }));

    const skbMeta = SKB_SESSION_4_QUESTIONS.map((q) => ({
      q,
      norm: normalizePrompt(q.prompt),
      tokens: tokenize(q.prompt),
      grams: fourGrams(q.prompt),
    }));

    const seenIds = new Set<string>();
    const seenNorms = new Set<string>();

    for (let i = 0; i < skbMeta.length; i += 1) {
      const { q, norm, tokens, grams } = skbMeta[i]!;
      expect(existingIds.has(q.id), `Duplicate ID vs existing: ${q.id}`).toBe(false);
      expect(seenIds.has(q.id), `Internal duplicate ID: ${q.id}`).toBe(false);
      seenIds.add(q.id);

      expect(existingNorms.has(norm), `Exact prompt duplicate vs existing on ${q.id}`).toBe(false);
      expect(seenNorms.has(norm), `Internal exact prompt duplicate on ${q.id}`).toBe(false);
      seenNorms.add(norm);

      for (const ex of existingMeta) {
        const sim = jaccardSimilarity(tokens, ex.tokens);
        expect(sim, `High Jaccard (${sim.toFixed(2)}) between ${q.id} and ${ex.id}`).toBeLessThan(0.48);
        const overlap = shingleOverlap(grams, ex.grams);
        expect(
          overlap,
          `High 4-gram overlap (${overlap.toFixed(2)}) between ${q.id} and ${ex.id}`
        ).toBeLessThan(0.25);
      }

      for (let j = i + 1; j < skbMeta.length; j += 1) {
        const other = skbMeta[j]!;
        const sim = jaccardSimilarity(tokens, other.tokens);
        expect(
          sim,
          `High internal Jaccard (${sim.toFixed(2)}) between ${q.id} and ${other.q.id}`
        ).toBeLessThan(0.48);
        const overlap = shingleOverlap(grams, other.grams);
        expect(
          overlap,
          `High internal 4-gram overlap (${overlap.toFixed(2)}) between ${q.id} and ${other.q.id}`
        ).toBeLessThan(0.25);
      }
    }
  });

  it('has full v2 structured explanations and safe option-shuffle remapping on all 100 SKB Sesi 4 questions', () => {
    for (const q of SKB_SESSION_4_QUESTIONS) {
      expect(q.fastTrick?.trim().length ?? 0, `fastTrick missing on ${q.id}`).toBeGreaterThan(15);
      expect(q.mnemonic?.trim().length ?? 0, `mnemonic missing on ${q.id}`).toBeGreaterThan(6);

      const blocks = parseExplanationBlocks(q.explanation ?? '');
      expect(blocks.length, `Structured blocks missing on ${q.id}`).toBeGreaterThanOrEqual(4);
      expect(blocks[0]?.kind, `First block on ${q.id} must be callout`).toBe('callout');

      const shuffled = shuffleQuestionOptions(q);
      expect(shuffled.explanation).toContain(`Pilihan ${shuffled.correctLabel}`);
    }
  });
});
