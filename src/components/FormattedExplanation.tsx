import { Fragment, useMemo } from 'react';
import type { UniversalQuestion } from '../types/question';
import { FormattedFormulaText } from './FormattedFormulaText';
import { ExplanationVisualCard } from './ExplanationVisualCard';
import { resolveExplanationVisual } from '../utils/explanationVisualInfer';

interface FormattedExplanationProps {
  text: string;
  question?: UniversalQuestion;
  selectedLabel?: string;
  className?: string;
}

export type CalloutTone = 'answer' | 'law' | 'concept' | 'summary';
export type SectionTone = 'steps' | 'traps' | 'tkp' | 'default';

export type ExplanationBlock =
  | { kind: 'callout'; label: string; body: string; tone?: CalloutTone }
  | { kind: 'heading'; label: string; tone?: SectionTone }
  | { kind: 'steps'; items: { num: string; body: string }[] }
  | {
      kind: 'bullets';
      items: { weight?: number; optionTag?: string; lead?: string; body: string }[];
    }
  | { kind: 'paragraph'; body: string };

const HEADING_PREFIX_RE =
  /^(Inti Jawaban|Konsep Kunci|Dasar Hukum|Langkah Analisis|Langkah Penyelesaian|Analisis Opsi(?: & Jebakan)?|Analisis Pengecoh|Peringkat Bobot Skor|Kesimpulan)\s*:\s*(.*)$/i;

const NUMBERED_STEP_RE = /^(\d+)[.)]\s+(.+)$/;
const BULLET_LINE_RE = /^[-•]\s+(.+)$/;
const TKP_WEIGHT_RE = /^Skor\s*([1-5])(?:\s*\((?:Opsi\s*)?([A-E])\))?\s*:\s*(.+)$/i;

function classifyCalloutTone(label: string): CalloutTone {
  const low = label.toLowerCase();
  if (low.includes('dasar hukum')) return 'law';
  if (low.includes('konsep kunci')) return 'concept';
  if (low.includes('kesimpulan')) return 'summary';
  return 'answer';
}

function classifySectionTone(label: string): SectionTone {
  const low = label.toLowerCase();
  if (low.includes('jebakan') || low.includes('pengecoh') || low.includes('analisis opsi')) {
    return 'traps';
  }
  if (low.includes('peringkat bobot')) return 'tkp';
  if (low.includes('langkah')) return 'steps';
  return 'default';
}

export function parseExplanationBlocks(raw: string): ExplanationBlock[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks: ExplanationBlock[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }

    const headMatch = line.match(HEADING_PREFIX_RE);
    if (headMatch) {
      const label = headMatch[1].trim();
      const rest = headMatch[2].trim();
      if (rest) {
        blocks.push({ kind: 'callout', label, body: rest, tone: classifyCalloutTone(label) });
      } else {
        blocks.push({ kind: 'heading', label, tone: classifySectionTone(label) });
      }
      i += 1;
      continue;
    }

    if (NUMBERED_STEP_RE.test(line)) {
      const items: { num: string; body: string }[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const m = cur.match(NUMBERED_STEP_RE);
        if (!m) break;
        items.push({ num: m[1], body: m[2].trim() });
        i += 1;
      }
      blocks.push({ kind: 'steps', items });
      continue;
    }

    if (BULLET_LINE_RE.test(line)) {
      const items: { weight?: number; optionTag?: string; lead?: string; body: string }[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const m = cur.match(BULLET_LINE_RE);
        if (!m) break;
        const content = m[1].trim();
        const tkpMatch = content.match(TKP_WEIGHT_RE);
        if (tkpMatch) {
          items.push({
            weight: Number(tkpMatch[1]),
            optionTag: tkpMatch[2]?.toUpperCase(),
            body: tkpMatch[3].trim(),
          });
        } else {
          const colonIdx = content.indexOf(':');
          if (colonIdx > 1 && colonIdx <= 34 && !content.slice(0, colonIdx).includes('http')) {
            items.push({
              lead: content.slice(0, colonIdx).trim(),
              body: content.slice(colonIdx + 1).trim(),
            });
          } else {
            items.push({ body: content });
          }
        }
        i += 1;
      }
      blocks.push({ kind: 'bullets', items });
      continue;
    }

    // Collect plain paragraph lines until blank line or structured block
    const paraParts: string[] = [line];
    i += 1;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        HEADING_PREFIX_RE.test(next) ||
        NUMBERED_STEP_RE.test(next) ||
        BULLET_LINE_RE.test(next)
      ) {
        break;
      }
      paraParts.push(next);
      i += 1;
    }
    blocks.push({ kind: 'paragraph', body: paraParts.join(' ') });
  }

  return blocks;
}

/**
 * Enhances legacy single-paragraph explanations at render time without mutating parseExplanationBlocks
 * behavior: splits inline `(1) ... (2) ...` sequences or multi-row semicolon lists into scannable steps/bullets.
 */
function enhanceLegacyParagraph(body: string): ExplanationBlock[] {
  const inlineNums = [...body.matchAll(/\((\d+)\)\s+/g)];
  if (inlineNums.length >= 2) {
    const nums = inlineNums.map((m) => Number(m[1]));
    const isSequential = nums[0] === 1 && nums.every((n, idx) => idx === 0 || n === nums[idx - 1] + 1);
    if (isSequential) {
      const out: ExplanationBlock[] = [];
      const firstIdx = inlineNums[0].index ?? 0;
      const intro = body
        .slice(0, firstIdx)
        .replace(/[:;\s]+$/, '')
        .trim();
      if (intro) {
        out.push({ kind: 'paragraph', body: intro });
      }
      const items = inlineNums.map((m, idx) => {
        const start = (m.index ?? 0) + m[0].length;
        const end =
          idx + 1 < inlineNums.length ? (inlineNums[idx + 1].index ?? body.length) : body.length;
        return {
          num: m[1],
          body: body
            .slice(start, end)
            .replace(/[;\s]+$/, '')
            .trim(),
        };
      });
      out.push({ kind: 'steps', items });
      return out;
    }
  }

  // Semicolon-separated labeled items: e.g. "Baris 1: ...; Baris 2: ...; Baris 3: ..."
  const semiParts = body
    .split(/;\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (semiParts.length >= 3 && semiParts.every((p) => p.length >= 10 && p.length <= 200)) {
    const labeledCount = semiParts.filter((p) => /^[A-Za-z0-9\s/-]{2,26}\s*[:=]/.test(p)).length;
    if (labeledCount >= 2) {
      const items = semiParts.map((part) => {
        const colonIdx = part.indexOf(':');
        if (colonIdx > 1 && colonIdx <= 26 && !part.slice(0, colonIdx).includes('http')) {
          return {
            lead: part.slice(0, colonIdx).trim(),
            body: part.slice(colonIdx + 1).trim(),
          };
        }
        return { body: part };
      });
      return [{ kind: 'bullets', items }];
    }
  }

  return [{ kind: 'paragraph', body }];
}

const INLINE_RICH_RE = /(\*\*[^*]+\*\*|\b(?:Pilihan|Opsi)\s+[A-E]\b)/gi;

function RichInlineText({ text, correctLabel }: { text: string; correctLabel?: string }) {
  const parts = useMemo(() => {
    const out: Array<
      | { type: 'plain'; val: string }
      | { type: 'bold'; val: string }
      | { type: 'opt'; val: string; letter: string }
    > = [];
    let last = 0;
    INLINE_RICH_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = INLINE_RICH_RE.exec(text)) !== null) {
      if (m.index > last) {
        out.push({ type: 'plain', val: text.slice(last, m.index) });
      }
      const token = m[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        out.push({ type: 'bold', val: token.slice(2, -2) });
      } else {
        const letter = token.trim().slice(-1).toUpperCase();
        out.push({ type: 'opt', val: token, letter });
      }
      last = m.index + token.length;
    }
    if (last < text.length) {
      out.push({ type: 'plain', val: text.slice(last) });
    }
    return out;
  }, [text]);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.type === 'bold') {
          return (
            <strong key={idx} className="exp-inline-strong">
              <FormattedFormulaText text={part.val} variant="inline" />
            </strong>
          );
        }
        if (part.type === 'opt') {
          const isKey = Boolean(correctLabel && part.letter === correctLabel.toUpperCase());
          return (
            <span key={idx} className={`exp-opt-chip ${isKey ? 'is-key' : ''}`}>
              {part.val}
            </span>
          );
        }
        return (
          <Fragment key={idx}>
            <FormattedFormulaText text={part.val} variant="inline" />
          </Fragment>
        );
      })}
    </>
  );
}

type RenderGroup =
  | { kind: 'callout'; label: string; body: string; tone: CalloutTone }
  | { kind: 'steps_section'; title?: string; items: { num: string; body: string }[] }
  | {
      kind: 'tkp_section';
      title: string;
      autoGenerated?: boolean;
      items: { weight: number; optionTag?: string; body: string }[];
    }
  | {
      kind: 'traps_section';
      title: string;
      items: { lead?: string; body: string }[];
    }
  | {
      kind: 'bullets_section';
      title?: string;
      items: { weight?: number; optionTag?: string; lead?: string; body: string }[];
    }
  | { kind: 'heading'; label: string }
  | { kind: 'paragraph'; body: string };

export function FormattedExplanation({
  text,
  question,
  selectedLabel,
  className = '',
}: FormattedExplanationProps) {
  const normalizedSelected = selectedLabel?.trim().toUpperCase();
  const correctLabel = question?.correctLabel?.trim().toUpperCase();
  const visualSpec = useMemo(() => resolveExplanationVisual(question), [question]);
  const isAutoVisual = Boolean(visualSpec && !question?.explanationVisual);

  const groups = useMemo<RenderGroup[]>(() => {
    const rawBlocks = parseExplanationBlocks(text);
    const expanded: ExplanationBlock[] =
      rawBlocks.length === 1 && rawBlocks[0].kind === 'paragraph'
        ? enhanceLegacyParagraph(rawBlocks[0].body)
        : rawBlocks;

    const out: RenderGroup[] = [];
    let i = 0;
    let hasWeightedTkpBlock = false;

    while (i < expanded.length) {
      const b = expanded[i];
      if (b.kind === 'callout') {
        out.push({
          kind: 'callout',
          label: b.label,
          body: b.body,
          tone: b.tone ?? classifyCalloutTone(b.label),
        });
        i += 1;
        continue;
      }

      if (b.kind === 'heading') {
        const next = expanded[i + 1];
        const tone = b.tone ?? classifySectionTone(b.label);
        if (next && next.kind === 'steps') {
          out.push({ kind: 'steps_section', title: b.label, items: next.items });
          i += 2;
          continue;
        }
        if (next && next.kind === 'bullets') {
          const allWeighted = next.items.every((it) => it.weight !== undefined);
          if (tone === 'tkp' || allWeighted) {
            hasWeightedTkpBlock = true;
            out.push({
              kind: 'tkp_section',
              title: b.label,
              items: next.items.map((it) => ({
                weight: it.weight ?? 1,
                optionTag: it.optionTag,
                body: it.body,
              })),
            });
            i += 2;
            continue;
          }
          if (tone === 'traps') {
            out.push({
              kind: 'traps_section',
              title: b.label,
              items: next.items.map((it) => ({ lead: it.lead, body: it.body })),
            });
            i += 2;
            continue;
          }
          out.push({ kind: 'bullets_section', title: b.label, items: next.items });
          i += 2;
          continue;
        }
        out.push({ kind: 'heading', label: b.label });
        i += 1;
        continue;
      }

      if (b.kind === 'steps') {
        out.push({ kind: 'steps_section', items: b.items });
        i += 1;
        continue;
      }

      if (b.kind === 'bullets') {
        const allWeighted = b.items.every((it) => it.weight !== undefined);
        if (allWeighted) {
          hasWeightedTkpBlock = true;
          out.push({
            kind: 'tkp_section',
            title: 'Peringkat Bobot Skor',
            items: b.items.map((it) => ({
              weight: it.weight ?? 1,
              optionTag: it.optionTag,
              body: it.body,
            })),
          });
        } else {
          out.push({ kind: 'bullets_section', items: b.items });
        }
        i += 1;
        continue;
      }

      out.push({ kind: 'paragraph', body: b.body });
      i += 1;
    }

    // Auto-generate visual TKP Score Ladder (5 -> 1) for legacy TKP questions (Sesi 1-3)
    if (
      question?.type === 'tkp_weighted' &&
      !hasWeightedTkpBlock &&
      question.options.length > 0 &&
      question.options.every((o) => typeof o.weight === 'number')
    ) {
      const sortedOpts = [...question.options].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0));
      out.push({
        kind: 'tkp_section',
        title: 'Peringkat Bobot Skor (5 → 1)',
        autoGenerated: true,
        items: sortedOpts.map((opt) => ({
          weight: opt.weight ?? 1,
          optionTag: opt.label.toUpperCase(),
          body: opt.text,
        })),
      });
    }

    return out;
  }, [text, question]);

  if (groups.length === 0 && !visualSpec) return null;

  return (
    <div className={`exp-structured ${className}`.trim()}>
      {visualSpec && <ExplanationVisualCard spec={visualSpec} isAutoInferred={isAutoVisual} />}
      {groups.map((group, idx) => {
        if (group.kind === 'callout') {
          return (
            <div key={idx} className={`exp-callout-lead is-${group.tone}`}>
              <span className="exp-lead-badge">{group.label}</span>
              <div className="exp-lead-body">
                <RichInlineText text={group.body} correctLabel={correctLabel} />
              </div>
            </div>
          );
        }

        if (group.kind === 'steps_section') {
          return (
            <div key={idx} className="exp-section-box exp-steps-card">
              {group.title && <div className="exp-section-title">{group.title}</div>}
              <ol className="exp-steps">
                {group.items.map((step, sIdx) => (
                  <li key={sIdx} className="exp-step-item">
                    <span className="exp-step-num" aria-hidden="true">
                      {step.num}
                    </span>
                    <span className="exp-step-text">
                      <RichInlineText text={step.body} correctLabel={correctLabel} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          );
        }

        if (group.kind === 'tkp_section') {
          return (
            <div key={idx} className="exp-section-box exp-tkp-ladder">
              <div className="exp-section-head-row">
                <span className="exp-section-title">{group.title}</span>
                {group.autoGenerated && (
                  <span className="exp-section-hint">Urutan bobot resmi BKN</span>
                )}
              </div>
              <ul className="exp-bullets exp-tkp-list">
                {group.items.map((item, bIdx) => {
                  const isPicked = Boolean(
                    normalizedSelected &&
                      item.optionTag &&
                      item.optionTag === normalizedSelected
                  );
                  return (
                    <li
                      key={bIdx}
                      className={`exp-bullet-item exp-tkp-row ${isPicked ? 'is-user-picked' : ''}`}
                    >
                      <span className={`exp-weight-badge is-w${item.weight}`}>
                        Skor {item.weight}
                        {item.optionTag ? ` · ${item.optionTag}` : ''}
                      </span>
                      <span className="exp-bullet-text">
                        {isPicked && <span className="exp-picked-pill">Pilihanmu</span>}
                        <RichInlineText text={item.body} correctLabel={correctLabel} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        }

        if (group.kind === 'traps_section') {
          return (
            <div key={idx} className="exp-section-box exp-traps-card">
              <div className="exp-section-head-row">
                <span className="exp-trap-title">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  <span>{group.title}</span>
                </span>
              </div>
              <ul className="exp-bullets">
                {group.items.map((item, bIdx) => (
                  <li key={bIdx} className="exp-bullet-item exp-trap-item">
                    <span className="exp-trap-dot" aria-hidden="true" />
                    <span className="exp-bullet-text">
                      {item.lead && (
                        <>
                          <strong className="exp-bullet-lead">
                            <RichInlineText text={item.lead} correctLabel={correctLabel} />:
                          </strong>{' '}
                        </>
                      )}
                      <RichInlineText text={item.body} correctLabel={correctLabel} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        if (group.kind === 'bullets_section') {
          return (
            <div key={idx} className="exp-section-box">
              {group.title && <div className="exp-section-title">{group.title}</div>}
              <ul className="exp-bullets">
                {group.items.map((item, bIdx) => (
                  <li key={bIdx} className="exp-bullet-item">
                    <span className="exp-plain-dot" aria-hidden="true" />
                    <span className="exp-bullet-text">
                      {item.lead && (
                        <>
                          <strong className="exp-bullet-lead">
                            <RichInlineText text={item.lead} correctLabel={correctLabel} />:
                          </strong>{' '}
                        </>
                      )}
                      <RichInlineText text={item.body} correctLabel={correctLabel} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        if (group.kind === 'heading') {
          return (
            <div key={idx} className="exp-section-title">
              {group.label}
            </div>
          );
        }

        return (
          <p key={idx} className="exp-paragraph">
            <RichInlineText text={group.body} correctLabel={correctLabel} />
          </p>
        );
      })}
    </div>
  );
}
