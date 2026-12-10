import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { STARTER_QUESTIONS } from '../data/starterQuestions';
import { TOEFL_STARTER_QUESTIONS } from '../data/toeflQuestions';
import type { ExplanationVisualSpec, UniversalQuestion } from '../types/question';
import { resolveExplanationVisual } from '../utils/explanationVisualInfer';
import { classifyQuestionSubtest } from '../utils/practiceTaxonomy';
import { ExplanationVisualCard } from './ExplanationVisualCard';
import { FormattedExplanation } from './FormattedExplanation';

const ALL_8_SPECS: ExplanationVisualSpec[] = [
  {
    kind: 'number_sequence',
    title: 'Deret Bertingkat',
    terms: ['3', '7', '13', '21', '31'],
    jumps: [
      { from: 0, to: 1, label: '+4', tier: 1 },
      { from: 1, to: 2, label: '+6', tier: 1 },
      { from: 2, to: 3, label: '+8', tier: 1 },
      { from: 3, to: 4, label: '+10', tier: 1 },
    ],
    targetIndices: [4],
    ruleSummary: 'Beda naik konstan +2 tiap suku',
  },
  {
    kind: 'trend_chart',
    title: 'Tren Kunjungan Layanan',
    mode: 'line',
    unit: 'org',
    points: [
      { label: 'Jan', value: 120 },
      { label: 'Feb', value: 145 },
      { label: 'Mar', value: 170 },
      { label: 'Apr', value: 195, highlight: 'target' },
    ],
    takeaway: 'Kenaikan linear +25 orang per bulan',
  },
  {
    kind: 'ranking_grid',
    title: 'Susunan Urutan Antrean',
    layout: 'row',
    slots: [
      { position: 'Ke-1', entity: 'Dina' },
      { position: 'Ke-2', entity: 'Bima', highlight: true, note: 'Target' },
      { position: 'Ke-3', entity: 'Cici' },
    ],
    constraints: ['Dina sebelum Bima', 'Cici terakhir'],
  },
  {
    kind: 'comparison_scale',
    title: 'Perbandingan Kuantitas X dan Y',
    leftLabel: 'Kuantitas X',
    leftValue: '0,625',
    rightLabel: 'Kuantitas Y',
    rightValue: '0,600',
    relation: '>',
    conclusion: 'X lebih besar dari Y (5/8 > 3/5)',
  },
  {
    kind: 'calc_pipeline',
    title: 'Alur Hitung Selisih Kuadrat',
    stages: [
      { label: 'Rumus', expression: 'a^2 - b^2 = (a-b)(a+b)' },
      { label: 'Substitusi', expression: '(85-15)(85+15)' },
      { label: 'Hasil', expression: '70 × 100 = 7.000', highlight: true },
    ],
  },
  {
    kind: 'figural_transform',
    title: 'Aturan Matriks 3×3',
    rules: [
      { axis: 'Baris', change: 'Rotasi 90° searah jarum jam', badge: '↻' },
      { axis: 'Kolom', change: 'Jumlah titik bertambah +1', badge: '↓' },
    ],
    resultSummary: 'Segitiga menghadap bawah dengan 3 titik hitam',
  },
  {
    kind: 'venn_logic',
    title: 'Diagram Himpunan Silogisme',
    mode: 'subset',
    nodes: ['Premis 1: Semua auditor adalah pegawai teliti', 'Premis 2: Sebagian pegawai teliti menguasai SQL'],
    highlightConclusion: 'Sebagian pegawai teliti adalah auditor',
  },
  {
    kind: 'concept_map',
    title: 'Peta Prinsip Integritas ASN',
    coreLabel: 'Pelaporan Gratifikasi',
    legalBasis: 'Pasal 12B & 12C UU Tipikor',
    pillars: [
      { tag: 'Batas Waktu', title: '30 Hari Kerja', detail: 'Wajib lapor ke KPK agar terbebas pidana', highlight: true },
      { tag: 'Prinsip', title: 'Transparansi', detail: 'Menolak konflik kepentingan sejak dini' },
    ],
  },
];

describe('ExplanationVisualCard & Auto-Visualizer Engine', () => {
  it('renders all 8 structured visual explanation templates cleanly without errors', () => {
    for (const spec of ALL_8_SPECS) {
      const html = renderToStaticMarkup(<ExplanationVisualCard spec={spec} />);
      expect(html, `Template ${spec.kind}`).toContain(`data-visual-kind="${spec.kind}"`);
      expect(html, `Title on ${spec.kind}`).toContain(spec.title);
      expect(html).toContain('Ringkasan Visual Pola');
    }
  });

  it('achieves 100% visual explanation coverage across all 1,328 CPNS + TOEFL questions and renders cleanly', () => {
    const allQuestions = [...STARTER_QUESTIONS, ...TOEFL_STARTER_QUESTIONS];
    expect(allQuestions).toHaveLength(1328);

    const missingIds: string[] = [];
    const seenCategories = new Set<string>();
    const sampleByCat: { id: string; spec: ExplanationVisualSpec }[] = [];

    for (const q of allQuestions) {
      const spec = resolveExplanationVisual(q);
      if (!spec) {
        missingIds.push(q.id);
        continue;
      }
      if (!seenCategories.has(q.category)) {
        seenCategories.add(q.category);
        sampleByCat.push({ id: q.id, spec });
      }
    }

    expect(missingIds).toEqual([]);
    expect(seenCategories.size).toBe(10);

    // Verify rendering one sample per category (all 10 categories: TWK, TIU, TKP, SKB BPKP/Kemenkeu/CAATs/Cloze, TOEFL L/S/R)
    for (const { id, spec } of sampleByCat) {
      const html = renderToStaticMarkup(<ExplanationVisualCard spec={spec} isAutoInferred />);
      expect(html, `Failed render for ${id}`).toContain(`data-visual-kind="${spec.kind}"`);
      expect(html, `NaN leak on ${id}`).not.toContain('NaN');
      expect(html, `undefined leak on ${id}`).not.toContain('undefined');
    }

    // Verify specialized templates per TIU subtest
    const byBucket = (id: string) =>
      STARTER_QUESTIONS.filter((q) => !q.explanationVisual && classifyQuestionSubtest(q).id === id);

    const deretSpecs = byBucket('tiu_deret').map(resolveExplanationVisual).filter(Boolean);
    expect(deretSpecs.length).toBe(byBucket('tiu_deret').length);
    expect(deretSpecs.some((s) => s?.kind === 'number_sequence')).toBe(true);

    const perbSpecs = byBucket('tiu_perbandingan').map(resolveExplanationVisual).filter(Boolean);
    expect(perbSpecs.length).toBe(byBucket('tiu_perbandingan').length);
    expect(
      perbSpecs.every((s) => s?.kind === 'comparison_scale' || s?.kind === 'calc_pipeline')
    ).toBe(true);

    const silogSpecs = byBucket('tiu_silogisme').map(resolveExplanationVisual).filter(Boolean);
    expect(silogSpecs.length).toBe(byBucket('tiu_silogisme').length);
    expect(silogSpecs.every((s) => s?.kind === 'venn_logic')).toBe(true);

    const tkpSpecs = STARTER_QUESTIONS.filter((q) => q.type === 'tkp_weighted')
      .map(resolveExplanationVisual)
      .filter(Boolean);
    expect(tkpSpecs.length).toBe(225);
    expect(tkpSpecs.every((s) => s?.kind === 'concept_map')).toBe(true);

    // Verify TOEFL specialized kinds
    expect(
      TOEFL_STARTER_QUESTIONS.filter((q) => q.category === 'TOEFL_STRUCTURE')
        .map(resolveExplanationVisual)
        .every((s) => s?.kind === 'calc_pipeline')
    ).toBe(true);
    expect(
      TOEFL_STARTER_QUESTIONS.filter(
        (q) => q.category === 'TOEFL_LISTENING' || q.category === 'TOEFL_READING'
      )
        .map(resolveExplanationVisual)
        .every((s) => s?.kind === 'concept_map')
    ).toBe(true);
  });

  it('gracefully skips auto-visual when a question lacks reliable structured signals', () => {
    const bareQuestion: UniversalQuestion = {
      id: 'test-bare',
      category: 'TIU',
      subtopic: 'Berhitung Dasar',
      type: 'mcq',
      prompt: 'Hitung hasil operasi sederhana berikut.',
      options: [
        { label: 'A', text: '1' },
        { label: 'B', text: '2' },
        { label: 'C', text: '3' },
        { label: 'D', text: '4' },
        { label: 'E', text: '5' },
      ],
      correctLabel: 'A',
      explanation: 'Hasilnya satu.',
    };
    expect(resolveExplanationVisual(bareQuestion)).toBeNull();
  });

  it('renders ExplanationVisualCard inside FormattedExplanation with Auto-Visual badge for legacy and without badge for authored specs', () => {
    const authoredQ: UniversalQuestion = {
      ...STARTER_QUESTIONS[0],
      explanationVisual: ALL_8_SPECS[0],
    };
    const authoredHtml = renderToStaticMarkup(
      <FormattedExplanation text="Inti Jawaban: Pola bertambah konstan." question={authoredQ} />
    );
    expect(authoredHtml).toContain('data-visual-kind="number_sequence"');
    expect(authoredHtml).not.toContain('Auto-Visual');

    const legacyTkp = STARTER_QUESTIONS.find((q) => q.type === 'tkp_weighted')!;
    const legacyHtml = renderToStaticMarkup(
      <FormattedExplanation text={legacyTkp.explanation ?? ''} question={legacyTkp} />
    );
    expect(legacyHtml).toContain('data-visual-kind="concept_map"');
    expect(legacyHtml).toContain('Auto-Visual');
  });
});
