import type { ExplanationVisualSpec, UniversalQuestion } from '../types/question';
import { classifyQuestionSubtest } from './practiceTaxonomy';

function truncate(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function stripOptionLetterRefs(text: string): string {
  return text
    .replace(/\bOpsi\s+[A-E](?:\s*(?:,|dan|atau|\/)\s*[A-E])*\b\s*(?:\([^)]*\))?\s*:?\s*/gi, '')
    .replace(/^\([A-E]\)\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCorrectOptionText(q: UniversalQuestion): string | undefined {
  if (!q.correctLabel) return undefined;
  const target = q.correctLabel.trim().toUpperCase();
  return q.options.find((o) => o.label.trim().toUpperCase() === target)?.text?.trim();
}

function formatJumpLabel(a: number, b: number): string {
  const diff = b - a;
  if (a !== 0 && Number.isFinite(b / a)) {
    const ratio = b / a;
    if (Number.isInteger(ratio) && Math.abs(ratio) >= 2 && Math.abs(ratio) <= 6 && Math.abs(diff) > 3) {
      return `×${ratio}`;
    }
    if (a % b === 0 && b !== 0) {
      const div = a / b;
      if (Number.isInteger(div) && Math.abs(div) >= 2 && Math.abs(div) <= 6 && Math.abs(diff) > 3) {
        return `÷${div}`;
      }
    }
  }
  const rounded = Math.round(diff * 100) / 100;
  return rounded >= 0 ? `+${rounded}` : `${rounded}`;
}

function tryInferNumberSequence(q: UniversalQuestion): ExplanationVisualSpec | null {
  // Match a sequence of at least 4 comma-separated numbers in prompt
  const seqMatch = q.prompt.match(
    /(-?\d+(?:[.,]\d+)?(?:\s*,\s*-?\d+(?:[.,]\d+)?){3,})(?:\s*,\s*(?:\.\.\.|…|\?|_+|x|y))*/i
  );
  if (!seqMatch) return null;

  const rawTokens = seqMatch[1]
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  if (rawTokens.length < 4 || rawTokens.length > 10) return null;

  const parsedNums = rawTokens.map((t) => Number(t.replace(',', '.')));
  if (parsedNums.some((n) => Number.isNaN(n))) return null;

  const correctText = getCorrectOptionText(q);
  const answerNums: number[] = [];
  if (correctText) {
    const cleanAns = correctText.replace(/\b(dan|serta)\b/gi, ',');
    const ansTokens = cleanAns.match(/-?\d+(?:[.,]\d+)?/g) ?? [];
    if (ansTokens.length >= 1 && ansTokens.length <= 2) {
      for (const tok of ansTokens) {
        const val = Number(tok.replace(',', '.'));
        if (!Number.isNaN(val)) answerNums.push(val);
      }
    }
  }

  const allNums = [...parsedNums, ...answerNums].slice(0, 9);
  const targetIndices: number[] = [];
  for (let i = parsedNums.length; i < allNums.length; i += 1) {
    targetIndices.push(i);
  }

  // Check if skip-2 (larik) pattern is cleaner than consecutive diffs
  const consecDiffs: number[] = [];
  for (let i = 0; i < allNums.length - 1; i += 1) {
    consecDiffs.push(allNums[i + 1] - allNums[i]);
  }
  const signChanges = consecDiffs.reduce((acc, d, idx) => {
    if (idx === 0) return acc;
    return acc + (Math.sign(d) !== Math.sign(consecDiffs[idx - 1]) ? 1 : 0);
  }, 0);

  const jumps: { from: number; to: number; label: string; tier?: 1 | 2 }[] = [];
  if (signChanges >= 2 && allNums.length >= 6) {
    // 2-larik alternating jump arcs
    for (let i = 0; i < allNums.length - 2; i += 2) {
      jumps.push({ from: i, to: i + 2, label: formatJumpLabel(allNums[i], allNums[i + 2]), tier: 1 });
    }
    for (let i = 1; i < allNums.length - 2; i += 2) {
      jumps.push({ from: i, to: i + 2, label: formatJumpLabel(allNums[i], allNums[i + 2]), tier: 2 });
    }
  } else {
    for (let i = 0; i < allNums.length - 1; i += 1) {
      jumps.push({ from: i, to: i + 1, label: formatJumpLabel(allNums[i], allNums[i + 1]), tier: 1 });
    }
  }

  return {
    kind: 'number_sequence',
    title: 'Visual Pola Lompatan Deret',
    subtitle: q.patternName ? truncate(q.patternName, 54) : 'Hubungan antarsuku menuju nilai target',
    terms: allNums.map((n) => String(n)),
    jumps,
    targetIndices: targetIndices.length > 0 ? targetIndices : undefined,
    ruleSummary: q.fastTrick ? truncate(stripOptionLetterRefs(q.fastTrick), 95) : undefined,
  };
}

function tryInferComparisonScale(q: UniversalQuestion): ExplanationVisualSpec | null {
  const pairPatterns: [RegExp, RegExp, string, string][] = [
    [/\bX\s*=\s*([^.,;\n]+)/i, /\bY\s*=\s*([^.,;\n]+)/i, 'Kuantitas X', 'Kuantitas Y'],
    [/\bP\s*=\s*([^.,;\n]+)/i, /\bQ\s*=\s*([^.,;\n]+)/i, 'Kuantitas P', 'Kuantitas Q'],
    [/\bA\s*=\s*([^.,;\n]+)/i, /\bB\s*=\s*([^.,;\n]+)/i, 'Kuantitas A', 'Kuantitas B'],
  ];

  let leftLabel = '';
  let rightLabel = '';
  let leftValue = '';
  let rightValue = '';

  for (const [reL, reR, lblL, lblR] of pairPatterns) {
    const mL = q.prompt.match(reL);
    const mR = q.prompt.match(reR);
    if (mL && mR) {
      leftLabel = lblL;
      rightLabel = lblR;
      leftValue = truncate(mL[1].replace(/\bdan\s*$/i, '').trim(), 34);
      rightValue = truncate(mR[1].trim(), 34);
      break;
    }
  }

  if (!leftValue || !rightValue) return null;

  const correctText = getCorrectOptionText(q) ?? '';
  let relation: '<' | '=' | '>' | '?' = '?';
  if (/tidak dapat ditentukan|hubungan.*tidak/i.test(correctText)) {
    relation = '?';
  } else if (/>|lebih besar/i.test(correctText)) {
    relation = '>';
  } else if (/<|lebih kecil/i.test(correctText)) {
    relation = '<';
  } else if (/=|sama dengan/i.test(correctText)) {
    relation = '=';
  }

  return {
    kind: 'comparison_scale',
    title: 'Neraca Perbandingan Kuantitatif',
    subtitle: q.patternName ? truncate(q.patternName, 54) : 'Bandingkan nilai ruas kiri vs kanan',
    leftLabel,
    leftValue,
    rightLabel,
    rightValue,
    relation,
    conclusion: truncate(correctText || (q.fastTrick ? stripOptionLetterRefs(q.fastTrick) : 'Bandingkan kedua ruas'), 80),
  };
}

function tryInferVennLogic(q: UniversalQuestion): ExplanationVisualSpec | null {
  const prompt = q.prompt;
  const correctText = getCorrectOptionText(q);
  if (!correctText) return null;

  const hasConditional = /\bjika\b.+\bmaka\b/i.test(prompt);
  const hasAll = /\b(semua|seluruh|setiap)\b/i.test(prompt);
  const hasSome = /\b(sebagian|beberapa|ada)\b/i.test(prompt);
  const hasNone = /\b(tidak ada|tak ada|bukan)\b/i.test(prompt);

  if (!hasConditional && !hasAll && !hasSome && !hasNone) return null;

  const sentences = prompt
    .replace(/\n+/g, '. ')
    .split(/[.?!]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12 && !/kesimpulan|manakah|pernyataan yang/i.test(s));

  if (sentences.length < 2) return null;

  let mode: 'subset' | 'overlap' | 'disjoint' | 'chain' = 'subset';
  if (hasConditional) {
    mode = 'chain';
  } else if (hasNone && !hasSome) {
    mode = 'disjoint';
  } else if (hasSome) {
    mode = 'overlap';
  }

  const nodes = sentences.slice(0, 3).map((s, idx) => `Premis ${idx + 1}: ${truncate(s, 44)}`);

  return {
    kind: 'venn_logic',
    title: mode === 'chain' ? 'Alur Implikasi Logika' : 'Diagram Relasi Premis',
    subtitle: q.patternName ? truncate(q.patternName, 54) : 'Pemetaan himpunan & simpulan sah',
    mode,
    nodes,
    highlightConclusion: truncate(correctText, 92),
  };
}

function tryInferFiguralTransform(q: UniversalQuestion): ExplanationVisualSpec | null {
  if (!q.svgFigure && !/figural|matriks|rotasi|serial/i.test(q.subtopic)) return null;
  const exp = q.explanation ?? '';
  const rules: { axis: string; change: string; badge?: string }[] = [];

  if (/baris|horizontal/i.test(exp)) {
    rules.push({ axis: 'Arah Baris', change: 'Amati perubahan elemen dari kiri ke kanan', badge: '→' });
  }
  if (/kolom|vertikal/i.test(exp)) {
    rules.push({ axis: 'Arah Kolom', change: 'Cocokkan konsistensi pola dari atas ke bawah', badge: '↓' });
  }
  if (/rotasi|putar|derajat|90°|45°|180°|searah|berlawanan/i.test(exp)) {
    const degMatch = exp.match(/(45|90|135|180)\s*(?:°|derajat)/i);
    rules.push({
      axis: 'Rotasi',
      change: degMatch ? `Perputaran konsisten ${degMatch[1]}° tiap langkah` : 'Periksa arah putar jarum jam / berlawanan',
      badge: '↻',
    });
  }
  if (/cermin|refleksi|flip|pantul/i.test(exp)) {
    rules.push({ axis: 'Refleksi', change: 'Cek pencerminan sumbu horizontal/vertikal', badge: '⇄' });
  }
  if (/jumlah|sisi|titik|arsir|hitam|putih|warna|isi/i.test(exp)) {
    rules.push({ axis: 'Atribut Elemen', change: 'Lacak perubahan jumlah sisi, titik, atau arsiran', badge: '◈' });
  }

  if (rules.length === 0) return null;

  return {
    kind: 'figural_transform',
    title: 'Peta Transformasi Figural',
    subtitle: q.patternName ? truncate(q.patternName, 54) : 'Pisahkan aturan pola satu per satu',
    rules: rules.slice(0, 3),
    resultSummary: truncate(
      stripOptionLetterRefs(q.fastTrick || 'Eliminasi opsi yang melanggar aturan paling mudah dahulu'),
      95
    ),
  };
}

function tryInferConceptMap(q: UniversalQuestion): ExplanationVisualSpec | null {
  const exp = q.explanation ?? '';
  const lawMatch = exp.match(/Dasar Hukum\s*:\s*([^\n]+)/i);
  const conceptMatch = exp.match(/Konsep Kunci\s*:\s*([^\n]+)/i);
  const coreMatch = exp.match(/Inti Jawaban\s*:\s*([^\n]+)/i);

  // For TKP weighted questions, build a crisp 2-3 pillar comparison of Skor 5 vs prinsip utama
  if (q.type === 'tkp_weighted' && q.options.length >= 3 && q.options.every((o) => typeof o.weight === 'number')) {
    const sorted = [...q.options].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0));
    const best = sorted[0];
    const second = sorted[1];
    const lowest = sorted[sorted.length - 1];
    const aspect = q.subtopic.split(/[-–:]/)[0]?.trim() || 'TKP ASN';

    return {
      kind: 'concept_map',
      title: `Kompas Keputusan ${aspect}`,
      subtitle: q.patternName ? truncate(q.patternName, 54) : 'Perbandingan tindakan ideal vs jebakan',
      coreLabel: aspect,
      pillars: [
        {
          tag: 'Skor 5 · Ideal',
          title: 'Tindakan Paling Solutif',
          detail: truncate(best.text, 86),
          highlight: true,
        },
        {
          tag: 'Skor 4 · Alternatif',
          title: 'Baik Namun Belum Optimal',
          detail: truncate(second.text, 78),
        },
        {
          tag: 'Skor 1 · Hindari',
          title: 'Kontraproduktif / Pasif',
          detail: truncate(lowest.text, 74),
        },
      ],
    };
  }

  if (!lawMatch && !conceptMatch && !coreMatch) return null;

  const pillars: { tag: string; title: string; detail: string; highlight?: boolean }[] = [];
  if (coreMatch) {
    pillars.push({
      tag: 'Inti',
      title: 'Simpulan Kunci',
      detail: truncate(stripOptionLetterRefs(coreMatch[1]), 90),
      highlight: true,
    });
  }
  if (conceptMatch) {
    pillars.push({
      tag: 'Prinsip',
      title: 'Konsep Utama',
      detail: truncate(stripOptionLetterRefs(conceptMatch[1]), 88),
    });
  }
  if (q.fastTrick) {
    pillars.push({
      tag: 'Filter Cepat',
      title: 'Indikator Soal',
      detail: truncate(stripOptionLetterRefs(q.fastTrick), 86),
    });
  }

  if (pillars.length < 2) return null;

  return {
    kind: 'concept_map',
    title: `Peta Konsep ${q.category === 'TWK' ? q.subtopic.split(/[-–:]/)[0].trim() : q.category}`,
    subtitle: q.patternName ? truncate(q.patternName, 54) : 'Ringkasan struktur materi kunci',
    coreLabel: truncate(q.subtopic.split(/[-–:]/)[0].trim() || q.category, 28),
    pillars: pillars.slice(0, 3),
    legalBasis: lawMatch ? truncate(lawMatch[1], 95) : undefined,
  };
}

/**
 * Resolves the best structured visual explanation for any question:
 * 1) Uses explicit `question.explanationVisual` if authored (100% precision).
 * 2) Otherwise deterministically infers a safe visual diagram for existing bank questions.
 * 3) Returns null gracefully when not enough structured signal exists (never guesses misleading visuals).
 */
export function resolveExplanationVisual(question?: UniversalQuestion): ExplanationVisualSpec | null {
  if (!question) return null;
  if (question.explanationVisual) return question.explanationVisual;

  const bucket = classifyQuestionSubtest(question);

  if (bucket.id === 'tiu_deret') {
    return tryInferNumberSequence(question);
  }
  if (bucket.id === 'tiu_perbandingan') {
    return tryInferComparisonScale(question);
  }
  if (bucket.id === 'tiu_silogisme') {
    return tryInferVennLogic(question);
  }
  if (
    bucket.id === 'tiu_figural_analogi' ||
    bucket.id === 'tiu_figural_serial' ||
    bucket.id === 'tiu_figural_matriks'
  ) {
    return tryInferFiguralTransform(question);
  }
  if (
    question.category === 'TWK' ||
    question.category === 'TKP' ||
    question.category === 'SKB_BPKP' ||
    question.category === 'SKB_KEMENKEU' ||
    question.category === 'CAATS'
  ) {
    return tryInferConceptMap(question);
  }

  return null;
}
