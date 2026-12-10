import { describe, expect, it } from 'vitest';
import { STARTER_QUESTIONS } from '../data/starterQuestions';
import { TOEFL_STARTER_QUESTIONS } from '../data/toeflQuestions';
import {
  parseStructuredFormulaBlocks,
  tokenizeInlineMath,
  type InlineMathToken,
} from './formulaFormatter';

function collectTokens(tokens: InlineMathToken[], type: InlineMathToken['type']): InlineMathToken[] {
  const out: InlineMathToken[] = [];
  for (const t of tokens) {
    if (t.type === type) out.push(t);
    if (t.type === 'fraction') {
      out.push(...collectTokens(t.num, type), ...collectTokens(t.den, type));
    } else if (t.type === 'sqrt') {
      out.push(...collectTokens(t.content, type));
    }
  }
  return out;
}

describe('formulaFormatter — structured math & non-fraction guards', () => {
  it('formats Papasan/Susul mnemonic into two clauses with stacked fractions and V1/V2 subscripts', () => {
    const raw = 'PAPASAN = TAMBAH (J / (V1+V2)) | SUSUL = KURANG (Selisih Jarak / (V2-V1))';
    const block = parseStructuredFormulaBlocks(raw, 'mnemonic');
    expect(block.kind).toBe('clauses');
    if (block.kind !== 'clauses') return;

    expect(block.items).toHaveLength(2);
    const fracs1 = collectTokens(block.items[0], 'fraction');
    const fracs2 = collectTokens(block.items[1], 'fraction');
    expect(fracs1).toHaveLength(1);
    expect(fracs2).toHaveLength(1);

    const subs1 = collectTokens(block.items[0], 'sub');
    expect(subs1.map((s) => (s.type === 'sub' ? `${s.base}${s.index}` : ''))).toEqual(['V1', 'V2']);
  });

  it('formats Papasan fastTrick numeric divisions into stacked fractions', () => {
    const raw =
      'PAPASAN = TAMBAH kecepatan! t = 240 / (50 + 70) = 240 / 120 = 2 jam. Berangkat 07.00 + 2 jam = 09.00 WIB.';
    const tokens = tokenizeInlineMath(raw);
    const fracs = collectTokens(tokens, 'fraction');
    expect(fracs).toHaveLength(2);
    if (fracs[0].type === 'fraction' && fracs[1].type === 'fraction') {
      expect(fracs[0].rawNum).toBe('240');
      expect(fracs[0].rawDen).toBe('50 + 70');
      expect(fracs[1].rawNum).toBe('240');
      expect(fracs[1].rawDen).toBe('120');
    }
  });

  it('formats PER-8 mnemonic into headline + 4 fraction conversion chips', () => {
    const raw = 'PER-8 = 12,5% (1/8=12,5 | 3/8=37,5 | 5/8=62,5 | 7/8=87,5)';
    const block = parseStructuredFormulaBlocks(raw, 'mnemonic');
    expect(block.kind).toBe('rule_with_chips');
    if (block.kind !== 'rule_with_chips') return;
    expect(block.chips).toHaveLength(4);
    expect(collectTokens(block.chips[0], 'fraction')).toHaveLength(1);
  });

  it('formats Pekerja formula with multiplication sign and stacked fraction', () => {
    const raw = 'TAMBAH = (PEKERJA AWAL x HARI STOP) / SISA HARI EFEKTIF';
    const tokens = tokenizeInlineMath(raw);
    const fracs = collectTokens(tokens, 'fraction');
    expect(fracs).toHaveLength(1);
    const ops = collectTokens(tokens, 'op');
    expect(ops.some((o) => o.type === 'op' && o.symbol === '×')).toBe(true);
  });

  it('splits explicit Langkah 1 / Langkah 2 fast tricks into numbered steps', () => {
    const raw =
      'Langkah 1: Selisih jarak = 40 x 0,5 jam = 20 km. Langkah 2: SUSUL = KURANG -> t = 20 / (60 - 40) = 1 jam.';
    const block = parseStructuredFormulaBlocks(raw, 'trick');
    expect(block.kind).toBe('steps');
    if (block.kind !== 'steps') return;
    expect(block.steps).toHaveLength(2);
    expect(block.steps[0].label).toBe('Langkah 1');
    expect(block.steps[1].label).toBe('Langkah 2');
    expect(collectTokens(block.steps[1].tokens, 'fraction')).toHaveLength(1);
    expect(collectTokens(block.steps[1].tokens, 'arrow')).toHaveLength(1);
  });

  it('NEVER turns law numbers, word alternatives, Pareto ratios, or Loncat 1/2 into stacked fractions', () => {
    const nonFractions = [
      'UU 15/2004 tentang Pemeriksaan Keuangan Negara',
      'PP 46/2025 dan PMK 1/2023 wajib dipahami',
      '2-HAM (Individu/Empati) vs 5-RATA (Fasilitas/Keadilan Sosial)',
      'PDTT / INVESTIGATIF dan Pindahkan / Transfer',
      'DERET 3-CEK = (1) Selisih, (2) Loncat 1/2, (3) Fibo/Kuadrat',
      'Prinsip Pareto 80/20 untuk fokus belajar',
      'Pasal 28A-28J Bab XA dan S1 Teknologi Pangan',
      'Sudut 90 derajat (arah kanan / pukul 03.00) searah jarum jam',
    ];
    for (const sample of nonFractions) {
      const tokens = tokenizeInlineMath(sample);
      expect(collectTokens(tokens, 'fraction'), `False fraction in: ${sample}`).toHaveLength(0);
    }
    // Verify multi-word Title-Case denominator captures full phrase ("Total Baru")
    const titleDenFracs = collectTokens(
      tokenizeInlineMath('Sisa Hari Baru = (Awal x Sisa Hari) / Total Baru'),
      'fraction'
    );
    expect(titleDenFracs).toHaveLength(1);
    if (titleDenFracs[0].type === 'fraction') {
      expect(titleDenFracs[0].rawDen).toBe('Total Baru');
    }
    // Also verify S1 and C2 are never subscripted
    expect(collectTokens(tokenizeInlineMath('S1 dan C2 serta 3T'), 'sub')).toHaveLength(0);
  });

  it('strips trailing pipes from Langkah 1 | Langkah 2 fastTricks and converts logic negation ~P to ¬P', () => {
    const raw =
      'Langkah 1: Rangkai A -> B -> (C dan D). | Langkah 2: Fakta ~C membuat ~B dan ~A benar. | Langkah 3: Pilih D.';
    const block = parseStructuredFormulaBlocks(raw, 'trick');
    expect(block.kind).toBe('steps');
    if (block.kind !== 'steps') return;
    expect(block.steps).toHaveLength(3);
    for (const st of block.steps) {
      const flat = st.tokens.map((t) => (t.type === 'text' ? t.value : '')).join('');
      expect(flat.trim().endsWith('|')).toBe(false);
    }
    const ops = collectTokens(block.steps[1].tokens, 'op');
    expect(ops.some((o) => o.type === 'op' && o.symbol === '¬')).toBe(true);
    // Numeric approximation ~50% must stay plain text
    expect(collectTokens(tokenizeInlineMath('sekitar ~50% anggaran'), 'op')).toHaveLength(0);
  });

  it('smoke-tests all starter questions without throwing or hanging', () => {
    const all = [...STARTER_QUESTIONS, ...TOEFL_STARTER_QUESTIONS];
    expect(all.length).toBeGreaterThanOrEqual(800);
    for (const q of all) {
      if (q.mnemonic) {
        const m = parseStructuredFormulaBlocks(q.mnemonic, 'mnemonic');
        expect(m).toBeDefined();
      }
      if (q.fastTrick) {
        const t = parseStructuredFormulaBlocks(q.fastTrick, 'trick');
        expect(t).toBeDefined();
      }
    }
  });
});
