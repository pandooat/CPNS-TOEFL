import type { ExplanationVisualSpec, UniversalQuestion } from '../types/question';
import { classifyQuestionSubtest } from './practiceTaxonomy';

function truncate(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function stripOptionLetterRefs(text: string): string {
  return text
    .replace(/\b(?:Opsi|Pilihan)\s+[A-E](?:\s*(?:,|dan|atau|\/)\s*[A-E])*\b\s*(?:\([^)]*\))?\s*:?\s*/gi, '')
    .replace(/^\([A-E]\)\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCorrectOptionText(q: UniversalQuestion): string | undefined {
  if (q.type === 'cloze') {
    const first = q.clozeAnswers?.find((a) => a.trim().length > 0);
    return first?.trim();
  }
  if (!q.correctLabel) return undefined;
  const target = q.correctLabel.trim().toUpperCase();
  return q.options.find((o) => o.label.trim().toUpperCase() === target)?.text?.trim();
}

function extractFirstSentence(text: string): string {
  const clean = text
    .replace(/^(?:Inti Jawaban|Dasar Hukum|Konsep Kunci|Langkah Analisis)\s*:\s*/gim, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return '';
  // Split at sentence end (. ! ?) followed by space+letter or end, skipping abbreviations like "No.", "Mr.", "vs.", "dll."
  const abbrev = /\b(?:No|Mr|Mrs|Ms|Dr|Prof|St|vs|dll|dkk|dsb|tgl|hlm|ay|ps)$/i;
  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (ch === '!' || ch === '?' || ch === '.') {
      const next = clean[i + 1];
      if (ch === '.' && next && /\d/.test(next)) continue; // decimal or thousands separator (e.g. 1.200)
      const prefix = clean.slice(0, i);
      if (ch === '.' && abbrev.test(prefix)) continue;
      if (!next || next === ' ') {
        return clean.slice(0, i + 1).trim();
      }
    }
  }
  return clean;
}

function extractLegalBasis(q: UniversalQuestion): string | undefined {
  const combined = `${q.explanation ?? ''}\n${q.fastTrick ?? ''}\n${q.prompt}`;
  const explicit = combined.match(/Dasar Hukum\s*:\s*([^\n]+)/i);
  if (explicit) return truncate(explicit[1], 95);

  const lawPatterns = [
    /(?:UU\s*(?:No\.?|Nomor)?\s*\d+\s*(?:Tahun\s*|\/)\s*\d{4}(?:\s+Pasal\s+\d+(?:\s*(?:ayat\s*\(\d+\)|angka\s*\d+))?)?)/i,
    /(?:PP\s*(?:No\.?|Nomor)?\s*\d+\s*(?:Tahun\s*|\/)\s*\d{4}(?:\s+Pasal\s+\d+(?:\s*ayat\s*\(\d+\))?)?)/i,
    /(?:Perpres\s*(?:No\.?|Nomor)?\s*\d+\s*(?:Tahun\s*|\/)\s*\d{4}|Perpres\s+PBJ)/i,
    /(?:PMK\s*(?:No\.?|Nomor)?\s*[\d/]+|PermenPANRB\s*(?:No\.?|Nomor)?\s*[\d/]+)/i,
    /(?:Pasal\s+\d+(?:\s*(?:ayat\s*\(\d+\)|angka\s*\d+))?(?:\s*(?:dan|&|-|s\.d\.)\s*(?:Pasal\s*)?\d+(?:\s*ayat\s*\(\d+\))?)?(?:\s*UUD\s*(?:NRI\s*)?(?:Tahun\s*)?1945)?)/i,
    /(?:SAIPI|UUD\s*(?:NRI\s*)?1945)/i,
  ];

  for (const re of lawPatterns) {
    const m = combined.match(re);
    if (m && m[0].trim().length >= 5) {
      return truncate(m[0].trim(), 90);
    }
  }
  return undefined;
}

function hasEnoughSignal(q: UniversalQuestion): boolean {
  const expLen = (q.explanation ?? '').trim().length;
  return Boolean(
    q.patternName?.trim() ||
      q.fastTrick?.trim() ||
      q.mnemonic?.trim() ||
      expLen >= 35
  );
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

function tryInferLetterSequence(q: UniversalQuestion): ExplanationVisualSpec | null {
  const seqMatch = q.prompt.match(
    /\b([A-Z](?:\s*,\s*[A-Z]){3,})(?:\s*,\s*(?:\.\.\.|…|\?|_+|x|y))*/
  );
  if (!seqMatch) return null;

  const rawLetters = seqMatch[1]
    .split(',')
    .map((t) => t.trim().toUpperCase())
    .filter((t) => /^[A-Z]$/.test(t));
  if (rawLetters.length < 4 || rawLetters.length > 9) return null;

  const correctText = getCorrectOptionText(q) ?? '';
  const ansLetters = (correctText.match(/\b[A-Z]\b/g) ?? []).slice(0, 2);
  const allLetters = [...rawLetters, ...ansLetters].slice(0, 9);
  const allNums = allLetters.map((ch) => ch.charCodeAt(0) - 64);

  const targetIndices: number[] = [];
  for (let i = rawLetters.length; i < allLetters.length; i += 1) {
    targetIndices.push(i);
  }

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
    for (let i = 0; i < allNums.length - 2; i += 2) {
      const diff = allNums[i + 2] - allNums[i];
      jumps.push({ from: i, to: i + 2, label: diff >= 0 ? `+${diff}` : `${diff}`, tier: 1 });
    }
    for (let i = 1; i < allNums.length - 2; i += 2) {
      const diff = allNums[i + 2] - allNums[i];
      jumps.push({ from: i, to: i + 2, label: diff >= 0 ? `+${diff}` : `${diff}`, tier: 2 });
    }
  } else {
    for (let i = 0; i < allNums.length - 1; i += 1) {
      const diff = allNums[i + 1] - allNums[i];
      jumps.push({ from: i, to: i + 1, label: diff >= 0 ? `+${diff}` : `${diff}`, tier: 1 });
    }
  }

  return {
    kind: 'number_sequence',
    title: 'Visual Pola Lompatan Deret Huruf',
    subtitle: q.patternName ? truncate(q.patternName, 54) : 'Konversi indeks alfabet A=1..Z=26',
    terms: allLetters.map((ch, idx) => `${ch}(${allNums[idx]})`),
    jumps,
    targetIndices: targetIndices.length > 0 ? targetIndices : undefined,
    ruleSummary: q.fastTrick ? truncate(stripOptionLetterRefs(q.fastTrick), 95) : undefined,
  };
}

function tryInferNumberSequence(q: UniversalQuestion): ExplanationVisualSpec | null {
  // Match a sequence of at least 4 comma-separated numbers in prompt
  const seqMatch = q.prompt.match(
    /(-?\d+(?:[.,]\d+)?(?:\s*,\s*-?\d+(?:[.,]\d+)?){3,})(?:\s*,\s*(?:\.\.\.|…|\?|_+|x|y))*/i
  );
  if (!seqMatch) {
    return tryInferLetterSequence(q);
  }

  const rawTokens = seqMatch[1]
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  if (rawTokens.length < 4 || rawTokens.length > 10) {
    return tryInferLetterSequence(q);
  }

  const parsedNums = rawTokens.map((t) => Number(t.replace(',', '.')));
  if (parsedNums.some((n) => Number.isNaN(n))) {
    return tryInferLetterSequence(q);
  }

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

function tryInferTrendChart(q: UniversalQuestion): ExplanationVisualSpec | null {
  const lines = q.prompt
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => /^[-•*]\s+/.test(l) || /^\(\d+\)\s+/.test(l));

  if (lines.length >= 3) {
    const points: {
      label: string;
      value: number;
      displayValue?: string;
      highlight?: 'target' | 'anomaly' | 'normal';
    }[] = [];

    for (const line of lines.slice(0, 6)) {
      const cleaned = line.replace(/^[-•*]\s+|^\(\d+\)\s+/, '').trim();
      const colonIdx = cleaned.indexOf(':');
      if (colonIdx <= 0) continue;
      const rawLabel = cleaned.slice(0, colonIdx).trim();
      const rest = cleaned.slice(colonIdx + 1).trim();

      // Prefer percentage or last salient numeric metric on the line (often the outcome variable)
      const numMatches = [...rest.matchAll(/(\d+(?:[.,]\d+)?)\s*(%|menit|jam|hari|km|ribu|juta|persen)?/gi)];
      if (numMatches.length === 0) continue;
      const chosen = numMatches[numMatches.length - 1];
      const numVal = Number(chosen[1].replace(',', '.'));
      if (Number.isNaN(numVal)) continue;

      const unitRaw = chosen[2] ?? '';
      const shortLabel = truncate(
        rawLabel.replace(/^(?:Puskesmas|Wilayah|Cabang|Unit|Tahun|Triwulan|Bulan|Kelompok)\s+/i, ''),
        12
      );
      points.push({
        label: shortLabel || truncate(rawLabel, 12),
        value: numVal,
        displayValue: `${chosen[1]}${unitRaw === '%' ? '%' : ''}`,
      });
    }

    if (points.length >= 3) {
      points[points.length - 1].highlight = 'target';
      const correctText = getCorrectOptionText(q);
      const isTimeSeries = points.every((p) => /^(20\d{2}|Q\d|T\d|Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)/i.test(p.label));
      return {
        kind: 'trend_chart',
        title: 'Visual Tren Data Observasi',
        subtitle: q.patternName ? truncate(q.patternName, 54) : 'Arah perubahan variabel pengamatan',
        mode: isTimeSeries ? 'line' : 'bar',
        points,
        takeaway: truncate(
          correctText || (q.fastTrick ? stripOptionLetterRefs(q.fastTrick) : extractFirstSentence(q.explanation ?? '')),
          96
        ),
      };
    }
  }

  return null;
}

function tryInferRankingGrid(q: UniversalQuestion): ExplanationVisualSpec | null {
  const combined = `${q.fastTrick ?? ''}\n${q.explanation ?? ''}`;
  const correctText = (getCorrectOptionText(q) ?? '').toLowerCase();

  // Extract constraints from prompt like (1) ...; (2) ...
  const constraintMatches = [...q.prompt.matchAll(/\(\d+\)\s*([^;.\n]+)/g)].map((m) =>
    truncate(m[1].trim(), 42)
  );

  // Pattern A: Explicit ">" chain (e.g., "Sari > Rina > Andi > Budi > Dodi")
  const gtChain = combined.match(
    /\b([A-Z][a-zA-Z0-9-]*(?:\s*>\s*[A-Z][a-zA-Z0-9-]*){2,6})\b/
  );
  if (gtChain) {
    const entities = gtChain[1]
      .split('>')
      .map((s) => s.trim())
      .filter(Boolean);
    if (entities.length >= 3 && entities.length <= 7) {
      return {
        kind: 'ranking_grid',
        title: 'Susunan Urutan Analitis',
        subtitle: q.patternName ? truncate(q.patternName, 54) : 'Pemetaan posisi dari syarat logika',
        layout: 'row',
        slots: entities.map((ent, idx) => ({
          position: `Ke-${idx + 1}`,
          entity: ent,
          highlight: Boolean(correctText && correctText.includes(ent.toLowerCase())),
        })),
        constraints: constraintMatches.slice(0, 3),
      };
    }
  }

  // Pattern B: Numbered order "(1) Sari, (2) Rina, (3) Andi..."
  const numOrder = [...combined.matchAll(/\((\d)\)\s*([A-Z][a-zA-Z0-9-]{0,16})/g)];
  if (numOrder.length >= 3 && numOrder.length <= 7) {
    const seen = new Set<string>();
    const slots = numOrder
      .filter((m) => {
        if (seen.has(m[1])) return false;
        seen.add(m[1]);
        return true;
      })
      .map((m) => ({
        position: `Ke-${m[1]}`,
        entity: m[2],
        highlight: Boolean(correctText && correctText.includes(m[2].toLowerCase())),
      }));
    if (slots.length >= 3) {
      return {
        kind: 'ranking_grid',
        title: 'Susunan Posisi Analitis',
        subtitle: q.patternName ? truncate(q.patternName, 54) : 'Urutan pasti hasil eliminasi syarat',
        layout: 'row',
        slots,
        constraints: constraintMatches.slice(0, 3),
      };
    }
  }

  // Pattern C: Opposite pairs "(A-D), (B-E), (C-F)" (Meja Bundar)
  const pairMatches = [...combined.matchAll(/\(([A-Z][a-zA-Z0-9]*\s*[-–]\s*[A-Z][a-zA-Z0-9]*)\)/g)];
  if (pairMatches.length >= 2 && pairMatches.length <= 5) {
    const uniqPairs = Array.from(new Set(pairMatches.map((m) => m[1].replace(/\s+/g, ''))));
    if (uniqPairs.length >= 2) {
      return {
        kind: 'ranking_grid',
        title: 'Pemetaan Pasangan Posisi',
        subtitle: q.patternName ? truncate(q.patternName, 54) : 'Pasangan kunci pada susunan melingkar',
        layout: 'table',
        slots: uniqPairs.map((pair, idx) => ({
          position: `Pasangan ${idx + 1}`,
          entity: pair.replace('-', ' ↔ '),
          highlight:
            Boolean(correctText) &&
            pair
              .split(/[-–]/)
              .some((part) => new RegExp(`\\b${part}\\b`, 'i').test(correctText)),
        })),
        constraints: constraintMatches.slice(0, 3),
      };
    }
  }

  return null;
}

function tryInferVennLogic(q: UniversalQuestion): ExplanationVisualSpec | null {
  const prompt = q.prompt;
  const correctText = getCorrectOptionText(q);
  if (!correctText) return null;

  const isAnalogy = /analogi|setara dengan|hubungan kata|hubungan objek/i.test(
    `${q.subtopic} ${q.patternName ?? ''} ${prompt}`
  );
  if (isAnalogy && hasEnoughSignal(q)) {
    const frame = q.mnemonic
      ? truncate(stripOptionLetterRefs(q.mnemonic), 52)
      : q.patternName
        ? truncate(q.patternName, 52)
        : 'Identifikasi arah & peran kata kunci';
    const trick = q.fastTrick
      ? truncate(stripOptionLetterRefs(q.fastTrick), 56)
      : truncate(extractFirstSentence(q.explanation ?? ''), 56);
    return {
      kind: 'venn_logic',
      title: 'Peta Kesetaraan Relasi',
      subtitle: q.patternName ? truncate(q.patternName, 54) : 'Cocokkan pola arah hubungan yang identik',
      mode: 'chain',
      nodes: [`Kerangka: ${frame}`, `Uji Arah: ${trick}`],
      highlightConclusion: truncate(correctText, 92),
    };
  }

  const hasConditional = /\bjika\b.+\bmaka\b|kontraposisi|ekuivalen|modus\s+(?:ponens|tollens)/i.test(
    `${prompt} ${q.subtopic} ${q.patternName ?? ''}`
  );
  const hasAll = /\b(semua|seluruh|setiap)\b/i.test(prompt);
  const hasSome = /\b(sebagian|beberapa|ada)\b/i.test(prompt);
  const hasNone = /\b(tidak ada|tak ada|bukan)\b/i.test(prompt);

  const sentences = prompt
    .replace(/\n+/g, '. ')
    .split(/[.?!]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12 && !/kesimpulan|manakah|pernyataan yang/i.test(s));

  if (hasConditional || hasAll || hasSome || hasNone) {
    let mode: 'subset' | 'overlap' | 'disjoint' | 'chain' = 'subset';
    if (hasConditional) {
      mode = 'chain';
    } else if (hasNone && !hasSome) {
      mode = 'disjoint';
    } else if (hasSome) {
      mode = 'overlap';
    }

    const nodes =
      sentences.length >= 2
        ? sentences.slice(0, 3).map((s, idx) => `Premis ${idx + 1}: ${truncate(s, 44)}`)
        : [
            `Premis: ${truncate(sentences[0] || prompt, 48)}`,
            `Aturan: ${truncate(stripOptionLetterRefs(q.mnemonic || q.fastTrick || extractFirstSentence(q.explanation ?? '')), 48)}`,
          ];

    return {
      kind: 'venn_logic',
      title: mode === 'chain' ? 'Alur Implikasi Logika' : 'Diagram Relasi Premis',
      subtitle: q.patternName ? truncate(q.patternName, 54) : 'Pemetaan himpunan & simpulan sah',
      mode,
      nodes,
      highlightConclusion: truncate(correctText, 92),
    };
  }

  if (hasEnoughSignal(q)) {
    return {
      kind: 'venn_logic',
      title: 'Alur Penalaran Deduktif',
      subtitle: q.patternName ? truncate(q.patternName, 54) : 'Premis utama menuju simpulan valid',
      mode: 'chain',
      nodes: [
        `Premis: ${truncate(sentences[0] || prompt, 48)}`,
        `Kaidah: ${truncate(stripOptionLetterRefs(q.fastTrick || q.mnemonic || extractFirstSentence(q.explanation ?? '')), 48)}`,
      ],
      highlightConclusion: truncate(correctText, 92),
    };
  }

  return null;
}

function tryInferCalcPipeline(
  q: UniversalQuestion,
  customTitle?: string,
  stageLabels?: [string, string, string]
): ExplanationVisualSpec | null {
  if (!hasEnoughSignal(q)) return null;

  const correctText = getCorrectOptionText(q);
  const labels = stageLabels ?? ['Pola / Rumus', 'Langkah Hitung', 'Hasil Akhir'];

  const formulaExpr = q.mnemonic
    ? truncate(stripOptionLetterRefs(q.mnemonic), 68)
    : q.patternName
      ? truncate(q.patternName, 68)
      : truncate(q.subtopic, 68);

  const stepSource = q.fastTrick
    ? stripOptionLetterRefs(q.fastTrick)
    : stripOptionLetterRefs(extractFirstSentence(q.explanation ?? ''));
  const stepExpr = truncate(stepSource || 'Substitusi nilai diketahui ke rumus utama', 78);

  const resultExpr = truncate(
    correctText || extractFirstSentence(q.explanation ?? '') || 'Lihat kunci jawaban',
    68
  );
  const resultNote = q.explanation
    ? truncate(stripOptionLetterRefs(extractFirstSentence(q.explanation)), 74)
    : undefined;

  return {
    kind: 'calc_pipeline',
    title: customTitle ?? 'Alur Penyelesaian Cepat',
    subtitle: q.patternName ? truncate(q.patternName, 54) : truncate(q.subtopic, 54),
    stages: [
      {
        label: labels[0],
        expression: formulaExpr,
      },
      {
        label: labels[1],
        expression: stepExpr,
      },
      {
        label: labels[2],
        expression: resultExpr,
        note: resultNote && resultNote !== stepExpr ? resultNote : undefined,
        highlight: true,
      },
    ],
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

  if (rules.length === 0) {
    if (!hasEnoughSignal(q)) return null;
    rules.push({
      axis: 'Pola Utama',
      change: truncate(stripOptionLetterRefs(extractFirstSentence(exp) || q.patternName || 'Amati perubahan bentuk tiap langkah'), 72),
      badge: '◈',
    });
  }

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

function tryInferToeflVisual(q: UniversalQuestion): ExplanationVisualSpec | null {
  if (!hasEnoughSignal(q)) return null;
  const correctText = getCorrectOptionText(q);
  const expFirst = stripOptionLetterRefs(extractFirstSentence(q.explanation ?? ''));
  const trickText = q.fastTrick ? stripOptionLetterRefs(q.fastTrick) : '';
  const mnemonicText = q.mnemonic ? stripOptionLetterRefs(q.mnemonic) : '';

  if (q.category === 'TOEFL_STRUCTURE') {
    const partLabel = q.toeflPart || 'Structure';
    return {
      kind: 'calc_pipeline',
      title: `Peta Grammar · ${partLabel}`,
      subtitle: q.patternName ? truncate(q.patternName, 54) : truncate(q.subtopic, 54),
      stages: [
        {
          label: 'Pola Grammar',
          expression: truncate(q.patternName || q.subtopic, 68),
        },
        {
          label: 'Aturan Kunci',
          expression: truncate(mnemonicText || trickText || expFirst, 78),
        },
        {
          label: 'Bentuk Tepat',
          expression: truncate(correctText || expFirst, 68),
          note: trickText && trickText !== mnemonicText ? truncate(trickText, 76) : undefined,
          highlight: true,
        },
      ],
    };
  }

  if (q.category === 'TOEFL_LISTENING') {
    const partLabel = q.toeflPart || 'Listening';
    const pillars: { tag: string; title: string; detail: string; highlight?: boolean }[] = [];
    if (correctText) {
      pillars.push({
        tag: 'Makna Tepat',
        title: 'Jawaban Kunci',
        detail: truncate(correctText, 88),
        highlight: true,
      });
    }
    if (trickText) {
      pillars.push({
        tag: 'Petunjuk Audio',
        title: 'Kata Kunci Pembicara',
        detail: truncate(trickText, 88),
      });
    }
    if (mnemonicText || expFirst) {
      pillars.push({
        tag: 'Strategi ETS',
        title: 'Hindari Jebakan',
        detail: truncate(mnemonicText || expFirst, 86),
      });
    }
    if (pillars.length < 2) return null;

    return {
      kind: 'concept_map',
      title: `Peta Makna Audio · ${partLabel}`,
      subtitle: q.patternName ? truncate(q.patternName, 54) : truncate(q.subtopic, 54),
      coreLabel: truncate(partLabel, 24),
      pillars: pillars.slice(0, 3),
    };
  }

  // TOEFL_READING
  const skill = q.subtopic.replace(/^Reading\s*[-–:]\s*/i, '').trim() || 'Reading';
  const pillars: { tag: string; title: string; detail: string; highlight?: boolean }[] = [];
  if (correctText) {
    pillars.push({
      tag: 'Jawaban Tepat',
      title: 'Didukung Teks',
      detail: truncate(correctText, 88),
      highlight: true,
    });
  }
  if (trickText || expFirst) {
    pillars.push({
      tag: 'Bukti Teks',
      title: 'Petunjuk Konteks',
      detail: truncate(trickText || expFirst, 88),
    });
  }
  if (mnemonicText) {
    pillars.push({
      tag: 'Strategi Baca',
      title: 'Eliminasi Opsi',
      detail: truncate(mnemonicText, 86),
    });
  }
  if (pillars.length < 2) return null;

  return {
    kind: 'concept_map',
    title: `Peta Bukti Bacaan · ${truncate(skill, 28)}`,
    subtitle: q.patternName ? truncate(q.patternName, 54) : truncate(q.passageTitle || q.subtopic, 54),
    coreLabel: truncate(skill, 24),
    pillars: pillars.slice(0, 3),
  };
}

function tryInferConceptMap(q: UniversalQuestion): ExplanationVisualSpec | null {
  const exp = q.explanation ?? '';
  const lawMatch = exp.match(/Dasar Hukum\s*:\s*([^\n]+)/i);
  const conceptMatch = exp.match(/Konsep Kunci\s*:\s*([^\n]+)/i);
  const coreMatch = exp.match(/Inti Jawaban\s*:\s*([^\n]+)/i);

  // For TKP weighted questions, build a crisp 3-pillar comparison of Skor 5 vs 4 vs 1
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

  // Structured v2 explanations (Sesi 4 / Sesi 5)
  const pillars: { tag: string; title: string; detail: string; highlight?: boolean }[] = [];
  if (coreMatch) {
    pillars.push({
      tag: 'Inti',
      title: 'Simpulan Kunci',
      detail: truncate(stripOptionLetterRefs(coreMatch[1]), 90),
      highlight: true,
    });
  } else {
    const correctText = getCorrectOptionText(q);
    if (correctText && hasEnoughSignal(q)) {
      pillars.push({
        tag: q.type === 'cloze' ? 'Kunci Recall' : 'Jawaban Tepat',
        title: q.type === 'cloze' ? 'Istilah / Regulasi Kunci' : 'Pilihan Benar',
        detail: truncate(correctText, 90),
        highlight: true,
      });
    }
  }

  if (conceptMatch) {
    pillars.push({
      tag: 'Prinsip',
      title: 'Konsep Utama',
      detail: truncate(stripOptionLetterRefs(conceptMatch[1]), 88),
    });
  } else if (hasEnoughSignal(q)) {
    const firstExp = stripOptionLetterRefs(extractFirstSentence(exp));
    if (firstExp) {
      pillars.push({
        tag: 'Analisis',
        title: 'Penjelasan Inti',
        detail: truncate(firstExp, 88),
      });
    }
  }

  if (q.fastTrick) {
    pillars.push({
      tag: 'Filter Cepat',
      title: 'Indikator Soal',
      detail: truncate(stripOptionLetterRefs(q.fastTrick), 86),
    });
  } else if (q.mnemonic) {
    pillars.push({
      tag: 'Ingat Cepat',
      title: 'Jembatan Keledai',
      detail: truncate(stripOptionLetterRefs(q.mnemonic), 86),
    });
  }

  if (pillars.length < 2) return null;

  const legalBasis = lawMatch ? truncate(lawMatch[1], 95) : extractLegalBasis(q);
  const categoryTitle =
    q.category === 'TWK'
      ? q.subtopic.split(/[-–:(]/)[0].trim()
      : q.category === 'CLOZE'
        ? 'Active Recall SKB'
        : q.category === 'SKB_BPKP'
          ? 'Audit & SPIP (BPKP)'
          : q.category === 'SKB_KEMENKEU'
            ? 'Keuangan Negara (Kemenkeu)'
            : q.category === 'CAATS'
              ? 'CAATs & Audit Data'
              : q.category;

  return {
    kind: 'concept_map',
    title: `Peta Konsep ${categoryTitle}`,
    subtitle: q.patternName ? truncate(q.patternName, 54) : 'Ringkasan struktur materi kunci',
    coreLabel: truncate(q.subtopic.split(/[-–:(]/)[0].trim() || categoryTitle, 28),
    pillars: pillars.slice(0, 3),
    legalBasis,
  };
}

/**
 * Resolves the best structured visual explanation for any question:
 * 1) Uses explicit `question.explanationVisual` if authored (100% precision).
 * 2) Otherwise deterministically infers a domain-matched visual diagram across all CPNS & TOEFL categories.
 * 3) Returns null gracefully only when a bare/imported question lacks sufficient structured signal.
 */
export function resolveExplanationVisual(question?: UniversalQuestion): ExplanationVisualSpec | null {
  if (!question) return null;
  if (question.explanationVisual) return question.explanationVisual;

  const bucket = classifyQuestionSubtest(question);

  if (bucket.id === 'tiu_deret') {
    return (
      tryInferNumberSequence(question) ??
      tryInferCalcPipeline(question, 'Alur Pola Deret', ['Pola Deret', 'Langkah Kunci', 'Suku Berikutnya'])
    );
  }
  if (bucket.id === 'tiu_perbandingan') {
    return (
      tryInferComparisonScale(question) ??
      tryInferCalcPipeline(question, 'Alur Perbandingan Kuantitatif', [
        'Jenis Perbandingan',
        'Rumus & Hitung',
        'Hasil Akhir',
      ])
    );
  }
  if (bucket.id === 'tiu_silogisme') {
    return tryInferVennLogic(question);
  }
  if (bucket.id === 'tiu_induktif') {
    return (
      tryInferTrendChart(question) ??
      tryInferCalcPipeline(question, 'Alur Penalaran Induktif', [
        'Pola Observasi',
        'Verifikasi Tren',
        'Simpulan Sah',
      ])
    );
  }
  if (bucket.id === 'tiu_analitis') {
    return (
      tryInferRankingGrid(question) ??
      tryInferCalcPipeline(question, 'Alur Pemetaan Analitis', [
        'Syarat Kunci',
        'Susunan & Eliminasi',
        'Posisi Pasti',
      ])
    );
  }
  if (bucket.id === 'tiu_berhitung') {
    return tryInferCalcPipeline(question, 'Alur Hitung Cepat Aritmetika', [
      'Rumus / Trik',
      'Substitusi & Hitung',
      'Hasil Akhir',
    ]);
  }
  if (bucket.id === 'tiu_cerita') {
    return tryInferCalcPipeline(question, 'Skema Penyelesaian Soal Cerita', [
      'Model / Rumus',
      'Langkah Hitung',
      'Jawaban Akhir',
    ]);
  }
  if (
    bucket.id === 'tiu_figural_analogi' ||
    bucket.id === 'tiu_figural_serial' ||
    bucket.id === 'tiu_figural_matriks'
  ) {
    return tryInferFiguralTransform(question);
  }
  if (
    question.category === 'TOEFL_LISTENING' ||
    question.category === 'TOEFL_STRUCTURE' ||
    question.category === 'TOEFL_READING'
  ) {
    return tryInferToeflVisual(question);
  }
  if (
    question.category === 'TWK' ||
    question.category === 'TKP' ||
    question.category === 'SKB_BPKP' ||
    question.category === 'SKB_KEMENKEU' ||
    question.category === 'CAATS' ||
    question.category === 'CLOZE' ||
    question.category === 'UMUM'
  ) {
    return tryInferConceptMap(question);
  }

  return tryInferConceptMap(question);
}
