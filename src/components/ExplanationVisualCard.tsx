import type { ExplanationVisualSpec } from '../types/question';

interface ExplanationVisualCardProps {
  spec: ExplanationVisualSpec;
  isAutoInferred?: boolean;
}

function NumberSequenceVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'number_sequence' }>;
}) {
  const count = spec.terms.length;
  const stepX = count <= 6 ? 88 : 74;
  const padX = 44;
  const width = Math.max(360, padX * 2 + Math.max(0, count - 1) * stepX);
  const hasTier2 = spec.jumps.some((j) => j.tier === 2);
  const cy = hasTier2 ? 84 : 74;
  const height = hasTier2 ? 154 : 118;
  const targetSet = new Set(spec.targetIndices ?? []);

  return (
    <div className="exp-visual-stack">
      <div className="exp-visual-scroll">
        <svg
          className={`exp-visual-svg ${count >= 7 ? 'is-wide-seq' : ''}`}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={spec.title}
          preserveAspectRatio="xMidYMid meet"
        >
        <defs>
          <marker
            id="exp-arrow-t1"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--brand-blue)" />
          </marker>
          <marker
            id="exp-arrow-t2"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--status-pass)" />
          </marker>
        </defs>

        {spec.jumps.map((jump, idx) => {
          const x1 = padX + jump.from * stepX;
          const x2 = padX + jump.to * stepX;
          const midX = (x1 + x2) / 2;
          const isTier2 = jump.tier === 2;
          const span = Math.abs(jump.to - jump.from);
          const arcLift = isTier2 ? 42 + span * 6 : 30 + span * 8;
          const ctrlY = isTier2 ? cy + arcLift + 16 : cy - arcLift - 12;
          const startY = isTier2 ? cy + 20 : cy - 20;
          const endY = isTier2 ? cy + 20 : cy - 20;
          const labelY = isTier2 ? cy + arcLift + 12 : cy - arcLift + 2;
          const stroke = isTier2 ? 'var(--status-pass)' : 'var(--brand-blue)';

          return (
            <g key={idx}>
              <path
                d={`M ${x1} ${startY} Q ${midX} ${ctrlY} ${x2} ${endY}`}
                fill="none"
                stroke={stroke}
                strokeWidth="1.9"
                strokeDasharray={isTier2 ? '4 3' : undefined}
                markerEnd={isTier2 ? 'url(#exp-arrow-t2)' : 'url(#exp-arrow-t1)'}
              />
              <rect
                x={midX - 24}
                y={labelY - 10}
                width="48"
                height="18"
                rx="9"
                fill="var(--bg-surface)"
                stroke={stroke}
                strokeWidth="1.1"
              />
              <text
                x={midX}
                y={labelY + 3}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
                fill={stroke}
              >
                {jump.label}
              </text>
            </g>
          );
        })}

        {spec.terms.map((term, idx) => {
          const cx = padX + idx * stepX;
          const isTarget = targetSet.has(idx);
          const boxW = Math.max(46, Math.min(64, term.length * 9 + 20));
          return (
            <g key={idx}>
              <rect
                x={cx - boxW / 2}
                y={cy - 18}
                width={boxW}
                height="36"
                rx="10"
                fill={isTarget ? 'var(--status-pass-soft)' : 'var(--bg-surface)'}
                stroke={isTarget ? 'var(--status-pass)' : 'var(--border-strong)'}
                strokeWidth={isTarget ? '2.2' : '1.4'}
              />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight={isTarget ? '800' : '700'}
                fontFamily="IBM Plex Mono, monospace"
                fill={isTarget ? 'var(--status-pass)' : 'var(--ink-primary)'}
              >
                {term}
              </text>
            </g>
          );
        })}
      </svg>
      </div>
      {spec.ruleSummary && <div className="exp-visual-foot">{spec.ruleSummary}</div>}
    </div>
  );
}

function TrendChartVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'trend_chart' }>;
}) {
  const pts = spec.points;
  const maxVal = Math.max(...pts.map((p) => p.value), 1);
  const minVal = Math.min(...pts.map((p) => p.value), 0);
  const range = Math.max(maxVal - Math.min(minVal, 0), 1);
  const width = Math.max(320, pts.length * 66 + 24);
  const height = 148;
  const chartTop = 26;
  const chartBottom = 114;
  const chartH = chartBottom - chartTop;
  const colW = (width - 28) / Math.max(pts.length, 1);

  const coords = pts.map((p, i) => {
    const x = 14 + colW * i + colW / 2;
    const ratio = (p.value - Math.min(minVal, 0)) / range;
    const y = chartBottom - Math.max(0.08, ratio) * chartH;
    return { x, y, p };
  });

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');

  return (
    <div className="exp-visual-stack">
      <div className="exp-visual-scroll">
        <svg
          className="exp-visual-svg"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={spec.title}
        >
        <line
          x1="18"
          y1={chartBottom}
          x2={width - 18}
          y2={chartBottom}
          stroke="var(--border-strong)"
          strokeWidth="1.2"
        />
        <line
          x1="18"
          y1={chartTop + chartH * 0.5}
          x2={width - 18}
          y2={chartTop + chartH * 0.5}
          stroke="var(--border-hairline)"
          strokeDasharray="4 4"
          strokeWidth="1"
        />

        {spec.mode === 'line' ? (
          <>
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="var(--brand-blue)"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {coords.map(({ x, y, p }, idx) => {
              const fill =
                p.highlight === 'target'
                  ? 'var(--status-pass)'
                  : p.highlight === 'anomaly'
                    ? '#d97706'
                    : 'var(--brand-blue)';
              return (
                <g key={idx}>
                  <circle cx={x} cy={y} r={p.highlight ? 6.5 : 4.8} fill={fill} stroke="var(--bg-surface)" strokeWidth="2" />
                  <text
                    x={x}
                    y={y - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                    fill={fill}
                  >
                    {p.displayValue ?? `${p.value}${spec.unit ? ` ${spec.unit}` : ''}`}
                  </text>
                  <text
                    x={x}
                    y={chartBottom + 18}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="var(--ink-secondary)"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </>
        ) : (
          coords.map(({ x, y, p }, idx) => {
            const barW = Math.min(38, colW * 0.56);
            const barH = Math.max(8, chartBottom - y);
            const fill =
              p.highlight === 'target'
                ? 'var(--status-pass)'
                : p.highlight === 'anomaly'
                  ? '#d97706'
                  : 'var(--brand-blue)';
            return (
              <g key={idx}>
                <rect
                  x={x - barW / 2}
                  y={y}
                  width={barW}
                  height={barH}
                  rx="6"
                  fill={fill}
                  fillOpacity={p.highlight ? 0.92 : 0.72}
                />
                <text
                  x={x}
                  y={y - 7}
                  textAnchor="middle"
                  fontSize="10.8"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={fill}
                >
                  {p.displayValue ?? `${p.value}${spec.unit ? ` ${spec.unit}` : ''}`}
                </text>
                <text
                  x={x}
                  y={chartBottom + 18}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="600"
                  fill="var(--ink-secondary)"
                >
                  {p.label}
                </text>
              </g>
            );
          })
        )}
      </svg>
      </div>
      {spec.takeaway && <div className="exp-visual-foot">{spec.takeaway}</div>}
    </div>
  );
}

function RankingGridVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'ranking_grid' }>;
}) {
  return (
    <div className="exp-visual-ranking-wrap">
      <div className={`exp-visual-ranking-grid ${spec.layout === 'table' ? 'is-table' : ''}`}>
        {spec.slots.map((slot, idx) => (
          <div key={idx} className={`exp-visual-slot ${slot.highlight ? 'is-highlight' : ''}`}>
            <span className="exp-visual-slot-pos">{slot.position}</span>
            <strong className="exp-visual-slot-entity">{slot.entity}</strong>
            {slot.note && <span className="exp-visual-slot-note">{slot.note}</span>}
          </div>
        ))}
      </div>
      {spec.constraints && spec.constraints.length > 0 && (
        <div className="exp-visual-chips">
          {spec.constraints.map((c, idx) => (
            <span key={idx} className="exp-visual-chip">
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function ComparisonScaleVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'comparison_scale' }>;
}) {
  const leftWins = spec.relation === '>';
  const rightWins = spec.relation === '<';
  const equal = spec.relation === '=';

  return (
    <div className="exp-visual-compare-wrap">
      <div className="exp-visual-compare-row">
        <div className={`exp-visual-compare-box ${leftWins ? 'is-win' : equal ? 'is-eq' : ''}`}>
          <span className="exp-visual-compare-lbl">{spec.leftLabel}</span>
          <strong className="exp-visual-compare-val">{spec.leftValue}</strong>
        </div>
        <div
          className={`exp-visual-compare-op ${
            spec.relation === '?' ? 'is-unknown' : equal ? 'is-eq' : 'is-decided'
          }`}
          aria-label={`Relasi ${spec.relation}`}
        >
          {spec.relation}
        </div>
        <div className={`exp-visual-compare-box ${rightWins ? 'is-win' : equal ? 'is-eq' : ''}`}>
          <span className="exp-visual-compare-lbl">{spec.rightLabel}</span>
          <strong className="exp-visual-compare-val">{spec.rightValue}</strong>
        </div>
      </div>
      <div className="exp-visual-foot">{spec.conclusion}</div>
    </div>
  );
}

function CalcPipelineVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'calc_pipeline' }>;
}) {
  return (
    <div className="exp-visual-pipeline">
      {spec.stages.map((st, idx) => (
        <div key={idx} className="exp-visual-pipe-item">
          <div className={`exp-visual-pipe-card ${st.highlight ? 'is-highlight' : ''}`}>
            <span className="exp-visual-pipe-lbl">{st.label}</span>
            <strong className="exp-visual-pipe-expr">{st.expression}</strong>
            {st.note && <span className="exp-visual-pipe-note">{st.note}</span>}
          </div>
          {idx < spec.stages.length - 1 && (
            <span className="exp-visual-pipe-arrow" aria-hidden="true">
              →
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function FiguralTransformVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'figural_transform' }>;
}) {
  return (
    <div className="exp-visual-figural-wrap">
      <div className="exp-visual-figural-rules">
        {spec.rules.map((r, idx) => (
          <div key={idx} className="exp-visual-figural-rule">
            <span className="exp-visual-figural-badge" aria-hidden="true">
              {r.badge ?? `${idx + 1}`}
            </span>
            <div className="exp-visual-figural-text">
              <strong>{r.axis}</strong>
              <span>{r.change}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="exp-visual-foot is-pass">
        <strong>Target Kunci:</strong> {spec.resultSummary}
      </div>
    </div>
  );
}

function VennLogicVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'venn_logic' }>;
}) {
  if (spec.mode === 'chain') {
    return (
      <div className="exp-visual-venn-wrap">
        <div className="exp-visual-pipeline">
          {spec.nodes.map((node, idx) => (
            <div key={idx} className="exp-visual-pipe-item">
              <div className="exp-visual-pipe-card">
                <span className="exp-visual-pipe-lbl">Langkah {idx + 1}</span>
                <strong className="exp-visual-pipe-expr is-text">{node}</strong>
              </div>
              {idx < spec.nodes.length - 1 && (
                <span className="exp-visual-pipe-arrow" aria-hidden="true">
                  ⇒
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="exp-visual-foot is-pass">
          <strong>Simpulan Sah:</strong> {spec.highlightConclusion}
        </div>
      </div>
    );
  }

  return (
    <div className="exp-visual-venn-wrap">
      <div className="exp-visual-venn-grid">
        <svg
          className="exp-visual-venn-svg"
          viewBox="0 0 220 112"
          role="img"
          aria-label={spec.title}
        >
          {spec.mode === 'subset' && (
            <>
              <ellipse
                cx="110"
                cy="56"
                rx="92"
                ry="46"
                fill="rgba(0, 145, 255, 0.1)"
                stroke="var(--brand-blue)"
                strokeWidth="1.8"
              />
              <ellipse
                cx="92"
                cy="58"
                rx="52"
                ry="28"
                fill="rgba(4, 120, 87, 0.16)"
                stroke="var(--status-pass)"
                strokeWidth="2"
              />
              <text x="92" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--status-pass)">
                Himpunan A
              </text>
              <text x="168" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--brand-blue)">
                B
              </text>
            </>
          )}
          {spec.mode === 'overlap' && (
            <>
              <circle
                cx="82"
                cy="56"
                r="42"
                fill="rgba(0, 145, 255, 0.12)"
                stroke="var(--brand-blue)"
                strokeWidth="1.8"
              />
              <circle
                cx="138"
                cy="56"
                r="42"
                fill="rgba(4, 120, 87, 0.14)"
                stroke="var(--status-pass)"
                strokeWidth="1.8"
              />
              <text x="64" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--brand-blue)">
                A
              </text>
              <text x="110" y="59" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--ink-primary)">
                A∩B
              </text>
              <text x="156" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--status-pass)">
                B
              </text>
            </>
          )}
          {spec.mode === 'disjoint' && (
            <>
              <circle
                cx="58"
                cy="56"
                r="38"
                fill="rgba(0, 145, 255, 0.12)"
                stroke="var(--brand-blue)"
                strokeWidth="1.8"
              />
              <circle
                cx="162"
                cy="56"
                r="38"
                fill="rgba(217, 119, 6, 0.12)"
                stroke="#d97706"
                strokeWidth="1.8"
              />
              <line x1="104" y1="42" x2="116" y2="70" stroke="#dc2626" strokeWidth="2.2" />
              <line x1="116" y1="42" x2="104" y2="70" stroke="#dc2626" strokeWidth="2.2" />
              <text x="58" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--brand-blue)">
                A
              </text>
              <text x="162" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
                B
              </text>
            </>
          )}
        </svg>
        <div className="exp-visual-venn-notes">
          {spec.nodes.map((n, idx) => (
            <div key={idx} className="exp-visual-venn-line">
              {n}
            </div>
          ))}
        </div>
      </div>
      <div className="exp-visual-foot is-pass">
        <strong>Simpulan Sah:</strong> {spec.highlightConclusion}
      </div>
    </div>
  );
}

function ConceptMapVisual({
  spec,
}: {
  spec: Extract<ExplanationVisualSpec, { kind: 'concept_map' }>;
}) {
  return (
    <div className="exp-visual-concept-wrap">
      <div className="exp-visual-concept-core">
        <span className="exp-visual-concept-dot" aria-hidden="true" />
        <strong>{spec.coreLabel}</strong>
        {spec.legalBasis && <span className="exp-visual-concept-law">{spec.legalBasis}</span>}
      </div>
      <div className="exp-visual-concept-grid">
        {spec.pillars.map((p, idx) => (
          <div key={idx} className={`exp-visual-pillar ${p.highlight ? 'is-highlight' : ''}`}>
            <span className="exp-visual-pillar-tag">{p.tag}</span>
            <strong className="exp-visual-pillar-title">{p.title}</strong>
            <p className="exp-visual-pillar-detail">{p.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExplanationVisualCard({ spec, isAutoInferred = false }: ExplanationVisualCardProps) {
  return (
    <section
      className="exp-visual-card"
      data-visual-kind={spec.kind}
      aria-label={`Visualisasi pembahasan: ${spec.title}`}
    >
      <div className="exp-visual-head">
        <div className="exp-visual-title-wrap">
          <span className="exp-visual-kicker">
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
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <path d="M14 17.5h7M17.5 14v7" />
            </svg>
            <span>Ringkasan Visual Pola</span>
          </span>
          <strong className="exp-visual-title">{spec.title}</strong>
          {spec.subtitle && <span className="exp-visual-subtitle">{spec.subtitle}</span>}
        </div>
        {isAutoInferred && <span className="exp-visual-badge">Auto-Visual</span>}
      </div>

      <div className="exp-visual-body">
        {spec.kind === 'number_sequence' && <NumberSequenceVisual spec={spec} />}
        {spec.kind === 'trend_chart' && <TrendChartVisual spec={spec} />}
        {spec.kind === 'ranking_grid' && <RankingGridVisual spec={spec} />}
        {spec.kind === 'comparison_scale' && <ComparisonScaleVisual spec={spec} />}
        {spec.kind === 'calc_pipeline' && <CalcPipelineVisual spec={spec} />}
        {spec.kind === 'figural_transform' && <FiguralTransformVisual spec={spec} />}
        {spec.kind === 'venn_logic' && <VennLogicVisual spec={spec} />}
        {spec.kind === 'concept_map' && <ConceptMapVisual spec={spec} />}
      </div>
    </section>
  );
}
