import { useMemo } from 'react';
import { FormattedFormulaText } from './FormattedFormulaText';

interface FormattedExplanationProps {
  text: string;
  className?: string;
}

type ExplanationBlock =
  | { kind: 'callout'; label: string; body: string }
  | { kind: 'heading'; label: string }
  | { kind: 'steps'; items: { num: string; body: string }[] }
  | { kind: 'bullets'; items: { weight?: number; optionTag?: string; lead?: string; body: string }[] }
  | { kind: 'paragraph'; body: string };

const HEADING_PREFIX_RE =
  /^(Inti Jawaban|Konsep Kunci|Dasar Hukum|Langkah Analisis|Langkah Penyelesaian|Analisis Opsi(?: & Jebakan)?|Analisis Pengecoh|Peringkat Bobot Skor|Kesimpulan)\s*:\s*(.*)$/i;

const NUMBERED_STEP_RE = /^(\d+)[.)]\s+(.+)$/;
const BULLET_LINE_RE = /^[-•]\s+(.+)$/;
const TKP_WEIGHT_RE = /^Skor\s*([1-5])(?:\s*\((?:Opsi\s*)?([A-E])\))?\s*:\s*(.+)$/i;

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
        blocks.push({ kind: 'callout', label, body: rest });
      } else {
        blocks.push({ kind: 'heading', label });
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
      if (!next || HEADING_PREFIX_RE.test(next) || NUMBERED_STEP_RE.test(next) || BULLET_LINE_RE.test(next)) {
        break;
      }
      paraParts.push(next);
      i += 1;
    }
    blocks.push({ kind: 'paragraph', body: paraParts.join(' ') });
  }

  return blocks;
}

export function FormattedExplanation({ text, className = '' }: FormattedExplanationProps) {
  const blocks = useMemo(() => parseExplanationBlocks(text), [text]);

  if (blocks.length === 0) return null;

  return (
    <div className={`exp-structured ${className}`.trim()}>
      {blocks.map((block, idx) => {
        if (block.kind === 'callout') {
          return (
            <div key={idx} className="exp-callout-lead">
              <span className="exp-lead-badge">{block.label}</span>
              <span className="exp-lead-body">
                <FormattedFormulaText text={block.body} variant="inline" />
              </span>
            </div>
          );
        }

        if (block.kind === 'heading') {
          return (
            <div key={idx} className="exp-section-title">
              {block.label}
            </div>
          );
        }

        if (block.kind === 'steps') {
          return (
            <ol key={idx} className="exp-steps">
              {block.items.map((step, sIdx) => (
                <li key={sIdx} className="exp-step-item">
                  <span className="exp-step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <span className="exp-step-text">
                    <FormattedFormulaText text={step.body} variant="inline" />
                  </span>
                </li>
              ))}
            </ol>
          );
        }

        if (block.kind === 'bullets') {
          return (
            <ul key={idx} className="exp-bullets">
              {block.items.map((item, bIdx) => (
                <li key={bIdx} className="exp-bullet-item">
                  {item.weight !== undefined ? (
                    <>
                      <span className={`exp-weight-badge is-w${item.weight}`}>
                        Skor {item.weight}
                        {item.optionTag ? ` · ${item.optionTag}` : ''}
                      </span>
                      <span className="exp-bullet-text">
                        <FormattedFormulaText text={item.body} variant="inline" />
                      </span>
                    </>
                  ) : item.lead ? (
                    <span className="exp-bullet-text">
                      <strong className="exp-bullet-lead">{item.lead}:</strong>{' '}
                      <FormattedFormulaText text={item.body} variant="inline" />
                    </span>
                  ) : (
                    <span className="exp-bullet-text">
                      <FormattedFormulaText text={item.body} variant="inline" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="exp-paragraph">
            <FormattedFormulaText text={block.body} variant="inline" />
          </p>
        );
      })}
    </div>
  );
}
