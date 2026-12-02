import { Fragment, useMemo } from 'react';
import {
  parseStructuredFormulaBlocks,
  type FormulaVariant,
  type InlineMathToken,
} from '../utils/formulaFormatter';

interface FormattedFormulaTextProps {
  text: string;
  variant?: FormulaVariant;
  className?: string;
}

function renderInlineTokens(tokens: InlineMathToken[], keyPrefix: string): React.ReactNode {
  return tokens.map((tok, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (tok.type) {
      case 'text':
        return <Fragment key={key}>{tok.value}</Fragment>;
      case 'fraction':
        return (
          <span
            key={key}
            className="math-frac"
            role="math"
            aria-label={`${tok.rawNum} per ${tok.rawDen}`}
          >
            <span className="math-num">{renderInlineTokens(tok.num, `${key}-n`)}</span>
            <span className="math-den">{renderInlineTokens(tok.den, `${key}-d`)}</span>
          </span>
        );
      case 'sub':
        return (
          <span key={key} className="math-var">
            {tok.base}
            <sub className="math-sub">{tok.index}</sub>
          </span>
        );
      case 'sup':
        return (
          <span key={key} className="math-var">
            {tok.base}
            <sup className="math-sup">{tok.exponent}</sup>
          </span>
        );
      case 'sqrt':
        return (
          <span key={key} className="math-sqrt">
            <span className="math-sqrt-sign" aria-hidden="true">
              √
            </span>
            <span className="math-sqrt-body">{renderInlineTokens(tok.content, `${key}-r`)}</span>
          </span>
        );
      case 'arrow':
        return (
          <span key={key} className="math-arrow" aria-hidden="true">
            {tok.symbol}
          </span>
        );
      case 'op':
        return (
          <span key={key} className="math-op">
            {tok.symbol}
          </span>
        );
      default:
        return null;
    }
  });
}

export function FormattedFormulaText({
  text,
  variant = 'inline',
  className = '',
}: FormattedFormulaTextProps) {
  const block = useMemo(() => parseStructuredFormulaBlocks(text, variant), [text, variant]);

  if (block.kind === 'rule_with_chips') {
    return (
      <div className={`formula-formatted formula-rule-wrap ${className}`.trim()}>
        <div className="formula-rule-headline">{renderInlineTokens(block.headline, 'hl')}</div>
        <div className="formula-chip-grid">
          {block.chips.map((chip, idx) => (
            <div key={idx} className="formula-chip">
              {renderInlineTokens(chip, `ch-${idx}`)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (block.kind === 'clauses') {
    return (
      <div className={`formula-formatted formula-clause-list ${className}`.trim()}>
        {block.items.map((item, idx) => (
          <div key={idx} className="formula-clause-item">
            {renderInlineTokens(item, `cl-${idx}`)}
          </div>
        ))}
      </div>
    );
  }

  if (block.kind === 'steps') {
    return (
      <div className={`formula-formatted formula-steps-wrap ${className}`.trim()}>
        {block.intro && (
          <p className="formula-paragraph">{renderInlineTokens(block.intro, 'intro')}</p>
        )}
        <ol className="formula-steps">
          {block.steps.map((step, idx) => (
            <li key={idx} className="formula-step-item">
              <span className="formula-step-badge">{step.label}</span>
              <span className="formula-step-body">
                {renderInlineTokens(step.tokens, `st-${idx}`)}
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <span className={`formula-formatted formula-inline-text ${className}`.trim()}>
      {renderInlineTokens(block.tokens, 'p')}
    </span>
  );
}
