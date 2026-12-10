import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IQ_BATTERY_BY_SUBTEST, IQ_BATTERY_QUESTIONS } from '../data/iqBatteryQuestions';
import { IQ_RAVEN_QUESTIONS } from '../data/iqRavenMatrices';
import type { CloudUser } from '../services/cloudAuth';
import type {
  IqAgeGroup,
  IqAnswerRecord,
  IqAttemptResult,
  IqDifficultyTier,
  IqDomainBreakdown,
  IqQuestion,
  IqSubtestId,
  IqTestMode,
} from '../types/iqTest';
import { isVipMember } from '../utils/accessControl';
import {
  CFIT_IST_SUBTESTS,
  IQ_AGE_GROUPS,
  IQ_TIER_LABELS,
  RAVEN_SUBTEST_META,
  downloadIqResultCardPng,
  evaluateIqAttempt,
  formatDurationCompact,
  loadIqHistory,
  saveIqHistory,
} from '../utils/iqPsychometrics';
import { ExplanationVisualCard } from './ExplanationVisualCard';
import { LockIcon } from './Icons';

interface IqTestViewProps {
  user: CloudUser | null;
  onRequireLogin: (context: { title: string; description: string; returnTo: string }) => void;
  onRunningChange?: (running: boolean) => void;
}

type IqStage = 'hub' | 'briefing' | 'running' | 'result';
type ReviewStatusFilter = 'ALL' | 'WRONG' | 'CORRECT';

function getQuestionsForMode(mode: IqTestMode): IqQuestion[] {
  return mode === 'raven_mensa' ? IQ_RAVEN_QUESTIONS : IQ_BATTERY_QUESTIONS;
}

/** Interactive SVG Bell Curve (SD = 15, Mean = 100, range 55..145) */
function IqBellCurveSvg({
  iqScore,
  percentile,
  mensaEligible,
}: {
  iqScore: number;
  percentile: number;
  mensaEligible: boolean;
}) {
  const width = 620;
  const height = 220;
  const padL = 32;
  const padR = 32;
  const padT = 36;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const minIq = 55;
  const maxIq = 145;

  const mapX = (v: number) => padL + ((v - minIq) / (maxIq - minIq)) * plotW;
  const mapY = (v: number) => {
    const z = (v - 100) / 15;
    const pdf = Math.exp(-0.5 * z * z);
    return padT + plotH - pdf * (plotH - 12);
  };

  const fullPts: string[] = [];
  const fillPts: string[] = [`${mapX(minIq).toFixed(1)},${(padT + plotH).toFixed(1)}`];
  const clampedScore = Math.max(minIq, Math.min(maxIq, iqScore));

  for (let x = minIq; x <= maxIq; x += 1) {
    const px = mapX(x).toFixed(1);
    const py = mapY(x).toFixed(1);
    fullPts.push(`${px},${py}`);
    if (x <= clampedScore) {
      fillPts.push(`${px},${py}`);
    }
  }
  fillPts.push(`${mapX(clampedScore).toFixed(1)},${(padT + plotH).toFixed(1)}`);

  const ux = mapX(clampedScore);
  const uy = mapY(clampedScore);
  const mensaX = mapX(130);
  const meanX = mapX(100);
  const accentStroke = mensaEligible ? '#10b981' : '#2563eb';
  const accentFill = mensaEligible ? 'rgba(16, 185, 129, 0.24)' : 'rgba(37, 99, 235, 0.22)';
  const ticks = [70, 85, 100, 115, 130, 145];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="iq-bell-svg"
      role="img"
      aria-label={`Kurva distribusi normal IQ dengan posisi skor ${iqScore} di persentil ${percentile} persen`}
    >
      {/* Band guides */}
      <line
        x1={meanX}
        y1={padT}
        x2={meanX}
        y2={padT + plotH}
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeDasharray="4 4"
      />
      <line
        x1={mensaX}
        y1={padT + 8}
        x2={mensaX}
        y2={padT + plotH}
        stroke="#10b981"
        strokeOpacity="0.55"
        strokeDasharray="4 3"
      />
      <text
        x={mensaX}
        y={padT + 2}
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="#10b981"
      >
        Mensa (130)
      </text>

      {/* Shaded percentile area */}
      <polygon points={fillPts.join(' ')} fill={accentFill} />

      {/* Bell curve stroke */}
      <polyline
        points={fullPts.join(' ')}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="2.4"
      />

      {/* Baseline */}
      <line
        x1={padL}
        y1={padT + plotH}
        x2={width - padR}
        y2={padT + plotH}
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />

      {/* SD ticks */}
      {ticks.map((tick) => {
        const tx = mapX(tick);
        const sdLabel =
          tick === 100
            ? 'Mean'
            : tick > 100
              ? `+${(tick - 100) / 15}σ`
              : `${(tick - 100) / 15}σ`;
        return (
          <g key={tick}>
            <line
              x1={tx}
              y1={padT + plotH}
              x2={tx}
              y2={padT + plotH + 5}
              stroke="currentColor"
              strokeOpacity="0.4"
            />
            <text
              x={tx}
              y={padT + plotH + 19}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={tick === 100 || tick === 130 ? '700' : '500'}
              fill="currentColor"
              fillOpacity="0.78"
            >
              {tick}
            </text>
            <text
              x={tx}
              y={padT + plotH + 33}
              textAnchor="middle"
              fontSize="9.5"
              fill="currentColor"
              fillOpacity="0.5"
            >
              {sdLabel}
            </text>
          </g>
        );
      })}

      {/* User marker line & glowing dot */}
      <line x1={ux} y1={padT + plotH} x2={ux} y2={uy} stroke={accentStroke} strokeWidth="2.6" />
      <circle cx={ux} cy={uy} r="10" fill={accentStroke} fillOpacity="0.22" />
      <circle cx={ux} cy={uy} r="5.5" fill={accentStroke} stroke="#ffffff" strokeWidth="1.8" />

      {/* User score callout pill */}
      <g
        transform={`translate(${Math.min(width - 96, Math.max(96, ux))}, ${Math.max(20, uy - 18)})`}
      >
        <rect x="-56" y="-14" width="112" height="22" rx="11" fill={accentStroke} />
        <text
          x="0"
          y="1"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#ffffff"
        >
          IQ {iqScore} · P{percentile}
        </text>
      </g>
    </svg>
  );
}

/** 4-Axis Cognitive Domain Radar Chart SVG for Mode 2 (CFIT + IST) */
function IqCognitiveRadarSvg({ domains }: { domains: IqDomainBreakdown[] }) {
  if (domains.length < 4) return null;
  const cx = 160;
  const cy = 148;
  const maxR = 96;
  const angles = [-90, 0, 90, 180]; // Top, Right, Bottom, Left

  const pointAt = (idx: number, ratio: number): [number, number] => {
    const rad = (angles[idx] * Math.PI) / 180;
    return [cx + maxR * ratio * Math.cos(rad), cy + maxR * ratio * Math.sin(rad)];
  };

  const rings = [0.25, 0.5, 0.75, 1.0];
  const polyPts = domains
    .slice(0, 4)
    .map((d, i) => {
      const ratio = Math.max(0.18, Math.min(1, (d.domainIq - 70) / 75));
      const [px, py] = pointAt(i, ratio);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(' ');

  const labelOffsets: [number, number, 'middle' | 'start' | 'end'][] = [
    [0, -18, 'middle'],
    [14, 4, 'start'],
    [0, 22, 'middle'],
    [-14, 4, 'end'],
  ];

  return (
    <svg
      viewBox="0 0 320 296"
      className="iq-radar-svg"
      role="img"
      aria-label="Radar profil kognitif 4 dimensi"
    >
      {rings.map((r) => {
        const pts = angles
          .map((_, i) => pointAt(i, r).map((v) => v.toFixed(1)).join(','))
          .join(' ');
        return (
          <polygon
            key={r}
            points={pts}
            fill="none"
            stroke="currentColor"
            strokeOpacity={r === 0.5 ? '0.28' : '0.14'}
            strokeWidth={r === 0.5 ? '1.4' : '1'}
            strokeDasharray={r === 0.5 ? '3 3' : undefined}
          />
        );
      })}
      {angles.map((_, i) => {
        const [ex, ey] = pointAt(i, 1);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={ex}
            y2={ey}
            stroke="currentColor"
            strokeOpacity="0.18"
          />
        );
      })}
      <polygon
        points={polyPts}
        fill="rgba(37, 99, 235, 0.22)"
        stroke="#2563eb"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {domains.slice(0, 4).map((d, i) => {
        const ratio = Math.max(0.18, Math.min(1, (d.domainIq - 70) / 75));
        const [px, py] = pointAt(i, ratio);
        const [lx, ly] = pointAt(i, 1);
        const [dx, dy, anchor] = labelOffsets[i];
        return (
          <g key={d.subtestId}>
            <circle cx={px} cy={py} r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.6" />
            <text
              x={lx + dx}
              y={ly + dy - 5}
              textAnchor={anchor}
              fontSize="11.5"
              fontWeight="700"
              fill="currentColor"
            >
              {d.shortLabel}
            </text>
            <text
              x={lx + dx}
              y={ly + dy + 10}
              textAnchor={anchor}
              fontSize="10.5"
              fontWeight="700"
              fill="#2563eb"
            >
              IQ {d.domainIq} ({d.accuracyPct}%)
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Well-formatted numeric stimulus box (formats number series & matrix rows into crisp monospace chips) */
function NumericPromptDisplay({ prompt }: { prompt: string }) {
  const lines = prompt.split('\n').map((l) => l.trim()).filter(Boolean);
  const header = lines[0] ?? prompt;
  const bodyLines = lines.slice(1);

  if (bodyLines.length === 1 && bodyLines[0].includes(',')) {
    const tokens = bodyLines[0].split(',').map((t) => t.trim()).filter(Boolean);
    return (
      <div className="iq-numeric-stage">
        <p className="iq-numeric-lead">{header}</p>
        <div className="iq-numeric-strip" role="list" aria-label="Deret bilangan">
          {tokens.map((tok, i) => {
            const isTarget = tok === '…' || tok === '?' || tok === '...';
            return (
              <span
                key={i}
                role="listitem"
                className={`iq-numeric-chip mono ${isTarget ? 'iq-numeric-chip-target' : ''}`}
              >
                {isTarget ? '?' : tok}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  if (bodyLines.length >= 2 && bodyLines[0].includes('[')) {
    return (
      <div className="iq-numeric-stage">
        <p className="iq-numeric-lead">{header}</p>
        <div className="iq-numeric-matrix">
          {bodyLines.map((line, i) => {
            const [rowLabel, rest] = line.split(':');
            const inner = (rest ?? line).replace(/[\[\]]/g, '').trim();
            const cols = inner.split('|').map((c) => c.trim());
            return (
              <div key={i} className="iq-numeric-matrix-row">
                <span className="iq-numeric-matrix-label">{rowLabel}</span>
                <div className="iq-numeric-matrix-cells">
                  {cols.map((c, j) => (
                    <span
                      key={j}
                      className={`iq-numeric-chip mono ${c === 'X' || c === '?' ? 'iq-numeric-chip-target' : ''}`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return <p className="iq-numeric-lead">{prompt}</p>;
}

export function IqTestView({ user, onRequireLogin, onRunningChange }: IqTestViewProps) {
  const isVip = isVipMember(user);

  const [stage, setStage] = useState<IqStage>('hub');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<IqAgeGroup>('18-29');
  const [activeMode, setActiveMode] = useState<IqTestMode>('raven_mensa');
  const [history, setHistory] = useState<IqAttemptResult[]>(() => loadIqHistory());

  // Runner state
  const [subtestIndex, setSubtestIndex] = useState(0); // 0 for raven, 0..3 for cfit_ist
  const [questionIndex, setQuestionIndex] = useState(0); // index within active subtest questions
  const [remainingSec, setRemainingSec] = useState(RAVEN_SUBTEST_META.durationSec);
  const [answers, setAnswers] = useState<Record<string, IqAnswerRecord>>({});
  const [sessionStartMs, setSessionStartMs] = useState<number>(Date.now());
  const [activeResult, setActiveResult] = useState<IqAttemptResult | null>(null);
  const [pngFeedback, setPngFeedback] = useState<string | null>(null);

  // Review filter state
  const [reviewStatusFilter, setReviewStatusFilter] = useState<ReviewStatusFilter>('ALL');
  const [reviewSubFilter, setReviewSubFilter] = useState<string>('ALL');

  // Silent per-question time tracker (resumes accurately when returning to a question)
  const questionStartRef = useRef<number>(Date.now());
  const currentQIdRef = useRef<string | null>(null);
  const answersRef = useRef<Record<string, IqAnswerRecord>>({});
  answersRef.current = answers;

  useEffect(() => {
    onRunningChange?.(stage === 'running' || stage === 'briefing');
    return () => onRunningChange?.(false);
  }, [stage, onRunningChange]);

  const activeSubtestMeta = useMemo(() => {
    if (activeMode === 'raven_mensa') return RAVEN_SUBTEST_META;
    return CFIT_IST_SUBTESTS[subtestIndex] ?? CFIT_IST_SUBTESTS[0];
  }, [activeMode, subtestIndex]);

  const activeSubtestQuestions = useMemo(() => {
    if (activeMode === 'raven_mensa') return IQ_RAVEN_QUESTIONS;
    const subId = activeSubtestMeta.id as keyof typeof IQ_BATTERY_BY_SUBTEST;
    return IQ_BATTERY_BY_SUBTEST[subId] ?? IQ_BATTERY_BY_SUBTEST.cfit_series;
  }, [activeMode, activeSubtestMeta.id]);

  const currentQuestion = activeSubtestQuestions[questionIndex] ?? activeSubtestQuestions[0];

  const flushCurrentQuestionTime = useCallback(
    (overrideMap?: Record<string, IqAnswerRecord>): Record<string, IqAnswerRecord> => {
      const base = overrideMap ? { ...overrideMap } : { ...answersRef.current };
      const qId = currentQIdRef.current;
      if (!qId) return base;
      const elapsedSec = Math.max(0, Math.round((Date.now() - questionStartRef.current) / 1000));
      const existing = base[qId] ?? { questionId: qId, timeSpentSec: 0 };
      base[qId] = {
        ...existing,
        timeSpentSec: existing.timeSpentSec + elapsedSec,
      };
      questionStartRef.current = Date.now();
      return base;
    },
    []
  );

  // Keep currentQIdRef synced whenever question changes during running stage
  useEffect(() => {
    if (stage === 'running' && currentQuestion) {
      currentQIdRef.current = currentQuestion.id;
      questionStartRef.current = Date.now();
    } else {
      currentQIdRef.current = null;
    }
  }, [stage, currentQuestion]);

  const finalizeTest = useCallback(
    (finalAnswersMap: Record<string, IqAnswerRecord>) => {
      const allQs = getQuestionsForMode(activeMode);
      const prevSameModeCount = history.filter((h) => h.mode === activeMode).length;
      const attemptNumber = prevSameModeCount + 1;
      const summary = evaluateIqAttempt(activeMode, allQs, finalAnswersMap, selectedAgeGroup);
      const totalDurationSec = Math.max(
        1,
        Math.round((Date.now() - sessionStartMs) / 1000)
      );
      const attempt: IqAttemptResult = {
        id: `iq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        mode: activeMode,
        modeTitle:
          activeMode === 'raven_mensa'
            ? 'Fluid IQ · Raven / Mensa Style (35 Soal)'
            : 'Baterai Lengkap · CFIT + IST (4 Subtes · 48 Soal)',
        attemptNumber,
        isBaseline: attemptNumber === 1,
        ageGroup: selectedAgeGroup,
        completedAt: new Date().toISOString(),
        totalDurationSec,
        answers: finalAnswersMap,
        summary,
      };

      const nextHistory = [attempt, ...history];
      setHistory(nextHistory);
      saveIqHistory(nextHistory);
      setActiveResult(attempt);
      setReviewStatusFilter('ALL');
      setReviewSubFilter('ALL');
      setStage('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeMode, history, selectedAgeGroup, sessionStartMs]
  );

  const advanceSubtestOrFinish = useCallback(() => {
    const flushed = flushCurrentQuestionTime();
    setAnswers(flushed);

    if (activeMode === 'cfit_ist' && subtestIndex < CFIT_IST_SUBTESTS.length - 1) {
      const nextSub = subtestIndex + 1;
      setSubtestIndex(nextSub);
      setQuestionIndex(0);
      setRemainingSec(CFIT_IST_SUBTESTS[nextSub].durationSec);
      setStage('briefing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    finalizeTest(flushed);
  }, [activeMode, subtestIndex, flushCurrentQuestionTime, finalizeTest]);

  // Strict countdown timer (NO pause; auto-advances subtest or finishes when reaching 0)
  useEffect(() => {
    if (stage !== 'running') return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          window.setTimeout(() => advanceSubtestOrFinish(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, advanceSubtestOrFinish]);

  const handleSelectOption = useCallback(
    (label: string) => {
      if (!currentQuestion || stage !== 'running') return;
      const flushed = flushCurrentQuestionTime();
      const prev = flushed[currentQuestion.id] ?? {
        questionId: currentQuestion.id,
        timeSpentSec: 0,
      };
      flushed[currentQuestion.id] = {
        ...prev,
        selectedLabel: label,
      };
      setAnswers(flushed);
    },
    [currentQuestion, stage, flushCurrentQuestionTime]
  );

  const handleGoQuestion = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= activeSubtestQuestions.length) return;
      const flushed = flushCurrentQuestionTime();
      setAnswers(flushed);
      setQuestionIndex(nextIdx);
    },
    [activeSubtestQuestions.length, flushCurrentQuestionTime]
  );

  // Keyboard navigation during test
  useEffect(() => {
    if (stage !== 'running' || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toUpperCase();
      const validLabels = currentQuestion.options.map((o) => o.label);
      if (validLabels.includes(key)) {
        e.preventDefault();
        handleSelectOption(key);
        return;
      }
      if (e.key === 'ArrowRight' && questionIndex < activeSubtestQuestions.length - 1) {
        e.preventDefault();
        handleGoQuestion(questionIndex + 1);
      } else if (e.key === 'ArrowLeft' && questionIndex > 0) {
        e.preventDefault();
        handleGoQuestion(questionIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, currentQuestion, questionIndex, activeSubtestQuestions.length, handleSelectOption, handleGoQuestion]);

  const handleLaunchMode = (mode: IqTestMode) => {
    if (mode === 'cfit_ist' && !isVip) {
      onRequireLogin({
        title: 'Masuk untuk membuka Baterai Lengkap CFIT + IST (4 Subtes)',
        description:
          'Mode 1 (Raven/Mensa 35 Soal) bisa langsung dikerjakan gratis tanpa login. Masuk dengan Google untuk membuka Baterai Lengkap 4 Subtes (48 soal), Radar Profil Kognitif, dan sinkronisasi riwayat.',
        returnTo: '/tes-iq',
      });
      return;
    }
    setActiveMode(mode);
    setSubtestIndex(0);
    setQuestionIndex(0);
    setAnswers({});
    setRemainingSec(
      mode === 'raven_mensa' ? RAVEN_SUBTEST_META.durationSec : CFIT_IST_SUBTESTS[0].durationSec
    );
    setSessionStartMs(Date.now());
    setActiveResult(null);
    setStage('briefing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBeginSubtest = () => {
    setRemainingSec(activeSubtestMeta.durationSec);
    setQuestionIndex(0);
    setStage('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSavedAttempt = (attempt: IqAttemptResult) => {
    setActiveMode(attempt.mode);
    setActiveResult(attempt);
    setReviewStatusFilter('ALL');
    setReviewSubFilter('ALL');
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPng = () => {
    if (!activeResult) return;
    const ok = downloadIqResultCardPng(activeResult, user?.name);
    if (ok) {
      setPngFeedback('Kartu Hasil IQ (PNG) berhasil diunduh!');
      window.setTimeout(() => setPngFeedback(null), 3500);
    }
  };

  const answeredInSubtest = useMemo(
    () => activeSubtestQuestions.filter((q) => Boolean(answers[q.id]?.selectedLabel)).length,
    [activeSubtestQuestions, answers]
  );

  // Filtered review items for Result view
  const reviewItems = useMemo(() => {
    if (!activeResult) return [];
    const allQs = getQuestionsForMode(activeResult.mode);
    return allQs.filter((q) => {
      const rec = activeResult.answers[q.id];
      const isCorrect = Boolean(rec?.selectedLabel && rec.selectedLabel === q.correctLabel);
      if (reviewStatusFilter === 'CORRECT' && !isCorrect) return false;
      if (reviewStatusFilter === 'WRONG' && isCorrect) return false;
      if (reviewSubFilter !== 'ALL') {
        if (activeResult.mode === 'raven_mensa') {
          if (q.difficulty !== (reviewSubFilter as IqDifficultyTier)) return false;
        } else {
          if (q.subtestId !== (reviewSubFilter as IqSubtestId)) return false;
        }
      }
      return true;
    });
  }, [activeResult, reviewStatusFilter, reviewSubFilter]);

  // ==========================================================================
  // VIEW 1: HUB / LANDING (/tes-iq)
  // ==========================================================================
  if (stage === 'hub') {
    const selectedAgeMeta =
      IQ_AGE_GROUPS.find((a) => a.id === selectedAgeGroup) ?? IQ_AGE_GROUPS[1];

    return (
      <section className="iq-shell" aria-label="Tes IQ Psikometri Real">
        {/* Hero */}
        <header className="iq-hero-card">
          <div className="iq-hero-top">
            <span className="iq-pill-badge iq-pill-blue">PSIKOMETRI REAL · SD = 15</span>
            <span className="iq-pill-badge iq-pill-emerald">83 SOAL VISUAL &amp; NUMERIK TERVERIFIKASI</span>
          </div>
          <h1 className="iq-hero-title">Tes IQ Psikometri Real (Raven / Mensa &amp; CFIT-IST)</h1>
          <p className="iq-hero-desc">
            Dirancang mengikuti standar psikometri internasional (<strong>norma deviasi Mean 100 · SD 15</strong>,
            pembobotan kesulitan progresif, koreksi tebakan acak, dan timer ketat tanpa jeda) — lengkap dengan{' '}
            <strong>Kurva Bel populasi</strong>, <strong>Radar 4 Dimensi Kognitif</strong>,{' '}
            <strong>Kartu Hasil PNG</strong>, serta <strong>pembahasan pola visual terstruktur</strong>.
          </p>

          {/* Age Group Calibration Selector */}
          <div className="iq-age-panel">
            <div className="iq-age-head">
              <strong>Kalibrasi Kelompok Usia (Opsional · Standar Mensa Norway / WAIS)</strong>
              <span className="iq-age-note">{selectedAgeMeta.normNote}</span>
            </div>
            <div className="iq-age-pills" role="radiogroup" aria-label="Pilih kelompok usia norma IQ">
              {IQ_AGE_GROUPS.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  role="radio"
                  aria-checked={selectedAgeGroup === grp.id}
                  className={`iq-age-pill ${selectedAgeGroup === grp.id ? 'active' : ''}`}
                  onClick={() => setSelectedAgeGroup(grp.id)}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* 2 Mode Cards */}
        <div className="iq-mode-grid">
          {/* Mode 1: Raven / Mensa */}
          <article className="iq-mode-card iq-mode-card-primary">
            <div className="iq-mode-card-top">
              <span className="iq-pill-badge iq-pill-emerald">GRATIS TANPA LOGIN</span>
              <span className="iq-mode-tag mono">MODE 1 · FLUID IQ (Gf)</span>
            </div>
            <h2 className="iq-mode-title">Raven / Mensa Norway Style</h2>
            <p className="iq-mode-desc">
              Tes penalaran fluida non-verbal murni bebas bias bahasa &amp; budaya. 35 matriks visual 3×3 berjenjang dari pola dasar hingga operasi XOR &amp; modular level <strong>Mensa Ceiling</strong>.
            </p>
            <dl className="iq-mode-specs">
              <div>
                <dt>Jumlah Soal</dt>
                <dd className="mono">35 Matriks 3×3</dd>
              </div>
              <div>
                <dt>Opsi Jawaban</dt>
                <dd className="mono">6 Opsi (A–F)</dd>
              </div>
              <div>
                <dt>Batas Waktu</dt>
                <dd className="mono">25 Menit Ketat</dd>
              </div>
              <div>
                <dt>Rentang Norma</dt>
                <dd className="mono">IQ 75–145 (SD 15)</dd>
              </div>
            </dl>
            <button
              type="button"
              className="btn btn-primary iq-start-btn"
              onClick={() => handleLaunchMode('raven_mensa')}
            >
              Mulai Tes Raven / Mensa (25 Menit)
            </button>
          </article>

          {/* Mode 2: CFIT + IST Battery */}
          <article className="iq-mode-card">
            <div className="iq-mode-card-top">
              {isVip ? (
                <span className="iq-pill-badge iq-pill-blue">TERBUKA · AKUN VIP</span>
              ) : (
                <span className="iq-pill-badge iq-pill-amber">
                  <LockIcon size={12} /> LOGIN GOOGLE GRATIS
                </span>
              )}
              <span className="iq-mode-tag mono">MODE 2 · 4 SUBTES</span>
            </div>
            <h2 className="iq-mode-title">Baterai Kognitif Lengkap (CFIT + IST)</h2>
            <p className="iq-mode-desc">
              Asesmen multi-dimensi dengan 4 subtes berbatas waktu terpisah yang mengunci otomatis saat waktu habis — menghasilkan <strong>IQ Komposit</strong> sekaligus <strong>Radar 4 Dimensi Kognitif</strong>.
            </p>
            <ul className="iq-subtest-preview-list">
              {CFIT_IST_SUBTESTS.map((sub) => (
                <li key={sub.id}>
                  <span>
                    <strong>{sub.order}. {sub.shortTitle}</strong> · {sub.cognitiveDomain}
                  </span>
                  <span className="mono iq-subtest-meta-pill">
                    {sub.questionCount} soal · {sub.durationSec / 60} mnt
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`btn ${isVip ? 'btn-primary' : 'btn-ghost'} iq-start-btn`}
              onClick={() => handleLaunchMode('cfit_ist')}
            >
              {isVip
                ? 'Mulai Baterai Lengkap (48 Soal · ~28 Menit)'
                : 'Masuk Google untuk Buka Baterai Lengkap'}
            </button>
          </article>
        </div>

        {/* Psychometric Scale Reference */}
        <section className="iq-norm-card" aria-label="Tabel klasifikasi skor deviasi IQ">
          <div className="iq-norm-head">
            <h3>Skala Norma Deviasi Psikometri (Mean 100 · SD = 15)</h3>
            <span className="iq-norm-sub">Mengacu konvensi Wechsler (WAIS) &amp; Mensa International</span>
          </div>
          <div className="iq-norm-bands">
            <div className="iq-norm-band">
              <strong className="mono">75 – 89</strong>
              <span>Rata-Rata Bawah</span>
              <small>Persentil 5 – 24%</small>
            </div>
            <div className="iq-norm-band iq-norm-band-mid">
              <strong className="mono">90 – 109</strong>
              <span>Rata-Rata Populasi</span>
              <small>~50% populasi dewasa</small>
            </div>
            <div className="iq-norm-band">
              <strong className="mono">110 – 119</strong>
              <span>Di Atas Rata-Rata</span>
              <small>Persentil 75 – 90%</small>
            </div>
            <div className="iq-norm-band">
              <strong className="mono">120 – 129</strong>
              <span>Superior</span>
              <small>Top 9% – 2%</small>
            </div>
            <div className="iq-norm-band iq-norm-band-mensa">
              <strong className="mono">130 – 145</strong>
              <span>Gifted · Ambang Mensa</span>
              <small>Top 2% (≥ Persentil 98)</small>
            </div>
          </div>
          <p className="iq-disclaimer-inline">
            <strong>Transparansi Psikometri:</strong> Skor di atas tidak digelembungkan secara artifisial (menebak acak akan jatuh di kisaran IQ 75–82). Instrumen ini adalah estimasi psikometrik terkalibrasi untuk evaluasi diri &amp; latihan penalaran, bukan pengganti pemeriksaan klinis psikolog berlisensi (HIMPSI).
          </p>
        </section>

        {/* Attempt History */}
        {history.length > 0 && (
          <section className="iq-history-card" aria-label="Riwayat hasil tes IQ">
            <div className="iq-norm-head">
              <h3>Riwayat Tes IQ Anda ({history.length})</h3>
              <span className="iq-norm-sub">
                Percobaan #1 ditandai sebagai Baseline Murni untuk menjaga transparansi terhadap efek hafalan.
              </span>
            </div>
            <div className="iq-history-list">
              {history.map((item) => (
                <div key={item.id} className="iq-history-row">
                  <div className="iq-history-score mono">{item.summary.iqScore}</div>
                  <div className="iq-history-info">
                    <div className="iq-history-title-line">
                      <strong>{item.modeTitle}</strong>
                      <span
                        className={`iq-pill-badge ${item.isBaseline ? 'iq-pill-emerald' : 'iq-pill-amber'}`}
                      >
                        {item.isBaseline ? 'Percobaan #1 · Baseline' : `Percobaan #${item.attemptNumber}`}
                      </span>
                    </div>
                    <div className="iq-history-meta">
                      <span>{item.summary.classification}</span>
                      <span>·</span>
                      <span>Persentil {item.summary.percentile}%</span>
                      <span>·</span>
                      <span>
                        Benar {item.summary.rawCorrect}/{item.summary.totalQuestions}
                      </span>
                      <span>·</span>
                      <span>
                        {new Date(item.completedAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleOpenSavedAttempt(item)}
                  >
                    Buka Laporan &amp; Pembahasan
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </section>
    );
  }

  // ==========================================================================
  // VIEW 2: PRE-SUBTEST BRIEFING INTERSTITIAL
  // ==========================================================================
  if (stage === 'briefing') {
    const isBattery = activeMode === 'cfit_ist';
    return (
      <section className="iq-briefing-shell" aria-label="Instruksi sebelum memulai subtes IQ">
        <div className="iq-briefing-card">
          <div className="iq-hero-top">
            <span className="iq-pill-badge iq-pill-blue">{activeSubtestMeta.code}</span>
            <span className="iq-pill-badge iq-pill-slate">
              NORMA USIA {selectedAgeGroup} TH · SD = 15
            </span>
          </div>
          <h1 className="iq-briefing-title">{activeSubtestMeta.title}</h1>
          <p className="iq-briefing-domain">{activeSubtestMeta.cognitiveDomain}</p>

          <div className="iq-briefing-metrics">
            <div className="iq-briefing-stat">
              <span>Jumlah Soal</span>
              <strong className="mono">{activeSubtestMeta.questionCount} Soal</strong>
            </div>
            <div className="iq-briefing-stat">
              <span>Batas Waktu Ketat</span>
              <strong className="mono">{Math.round(activeSubtestMeta.durationSec / 60)} Menit</strong>
            </div>
            <div className="iq-briefing-stat">
              <span>Opsi Jawaban</span>
              <strong className="mono">
                {activeMode === 'raven_mensa' ? '6 Opsi (A–F)' : '5 Opsi (A–E)'}
              </strong>
            </div>
          </div>

          <div className="iq-briefing-box">
            <h3>Cara Mengerjakan</h3>
            <p>{activeSubtestMeta.instruction}</p>
            <ul>
              <li>Timer berjalan mundur secara <strong>ketat tanpa tombol jeda (pause)</strong> seperti tes psikometri sungguhan.</li>
              <li>Tidak ada pengurangan poin untuk jawaban salah—jawablah seluruh soal yang mampu Anda analisis.</li>
              {isBattery && (
                <li>
                  Saat waktu subtes ini habis atau Anda menekan <strong>Selesaikan Subtes</strong>, sistem otomatis mengunci subtes ini dan melanjutkan ke subtes berikutnya.
                </li>
              )}
              <li>Anda dapat memakai tombol keyboard <code>A–{activeMode === 'raven_mensa' ? 'F' : 'E'}</code> dan panah <code>← →</code> untuk navigasi cepat.</li>
            </ul>
          </div>

          <div className="iq-briefing-actions">
            {subtestIndex === 0 && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setStage('hub')}
              >
                Kembali
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary iq-start-btn"
              onClick={handleBeginSubtest}
            >
              {isBattery
                ? `Mulai Subtes ${activeSubtestMeta.order} (${Math.round(activeSubtestMeta.durationSec / 60)} Menit)`
                : 'Mulai Tes IQ Sekarang (25:00)'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ==========================================================================
  // VIEW 3: STRICT TEST RUNNER
  // ==========================================================================
  if (stage === 'running' && currentQuestion) {
    const selectedLabel = answers[currentQuestion.id]?.selectedLabel;
    const isLastInSubtest = questionIndex === activeSubtestQuestions.length - 1;
    const isLastOverall =
      activeMode === 'raven_mensa' || subtestIndex === CFIT_IST_SUBTESTS.length - 1;
    const timerDanger = remainingSec <= 60;
    const timerWarn = !timerDanger && remainingSec <= 180;
    const isVisualOptions = currentQuestion.options.every((o) => Boolean(o.svgFigure));
    const isSixOptions = currentQuestion.options.length === 6;

    return (
      <section className="iq-runner-shell" aria-label="Ruang pengerjaan Tes IQ">
        {/* Sticky Top Runner Bar */}
        <div className="iq-runner-bar">
          <div className="iq-runner-bar-left">
            <span className="iq-pill-badge iq-pill-blue">{activeSubtestMeta.code}</span>
            <strong className="iq-runner-sub-title">{activeSubtestMeta.shortTitle}</strong>
            <span className="iq-runner-progress mono">
              Soal {questionIndex + 1} / {activeSubtestQuestions.length} · Terjawab {answeredInSubtest}
            </span>
          </div>

          <div className="iq-runner-bar-right">
            <div
              className={`iq-strict-timer mono ${
                timerDanger ? 'danger' : timerWarn ? 'warn' : ''
              }`}
              role="timer"
              aria-live="off"
              title="Timer mundur ketat tanpa jeda"
            >
              <span className="iq-timer-dot" aria-hidden="true" />
              <span>{formatDurationCompact(remainingSec)}</span>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={advanceSubtestOrFinish}
            >
              {isLastOverall ? 'Selesai & Hitung IQ' : `Lanjut Subtes ${subtestIndex + 2}/4`}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="iq-progress-track" aria-hidden="true">
          <div
            className="iq-progress-fill"
            style={{
              width: `${Math.round((answeredInSubtest / activeSubtestQuestions.length) * 100)}%`,
            }}
          />
        </div>

        {/* Main Question Stage */}
        <div className="iq-stage-card">
          <div className="iq-stage-header">
            <span className="iq-q-number-badge mono">
              NO. {String(currentQuestion.number).padStart(2, '0')}
            </span>
            {currentQuestion.subtestId !== 'ist_numeric' && (
              <p className="iq-q-prompt">{currentQuestion.prompt}</p>
            )}
          </div>

          {/* Stimulus Area */}
          {currentQuestion.subtestId === 'ist_numeric' ? (
            <NumericPromptDisplay prompt={currentQuestion.prompt} />
          ) : currentQuestion.stimulusSvg ? (
            <div
              className={`iq-stimulus-wrap ${
                currentQuestion.subtestId === 'cfit_series'
                  ? 'iq-stimulus-strip'
                  : currentQuestion.subtestId === 'cfit_topology'
                    ? 'iq-stimulus-topology'
                    : 'iq-stimulus-matrix'
              }`}
            >
              {currentQuestion.subtestId === 'cfit_topology' && (
                <div className="iq-topology-caption">
                  <strong>Gambar Contoh (Target Kondisi)</strong>
                  <span>Perhatikan posisi titik merah terhadap Persegi (Hitam), Lingkaran (Biru), &amp; Segitiga (Ungu).</span>
                </div>
              )}
              <div
                className="iq-svg-host"
                dangerouslySetInnerHTML={{ __html: currentQuestion.stimulusSvg }}
              />
            </div>
          ) : null}

          {/* Options Grid */}
          <div
            className={`iq-options-grid ${
              isVisualOptions
                ? isSixOptions
                  ? 'iq-options-visual-6'
                  : 'iq-options-visual-5'
                : 'iq-options-text-5'
            }`}
            role="radiogroup"
            aria-label="Pilihan jawaban"
          >
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedLabel === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`iq-option-btn ${isSelected ? 'selected' : ''} ${
                    opt.svgFigure ? 'iq-option-visual' : 'iq-option-numeric'
                  }`}
                  onClick={() => handleSelectOption(opt.label)}
                >
                  <span className="iq-option-letter mono">{opt.label}</span>
                  {opt.svgFigure ? (
                    <span
                      className="iq-option-svg-box"
                      dangerouslySetInnerHTML={{ __html: opt.svgFigure }}
                    />
                  ) : (
                    <span className="iq-option-text mono">{opt.text}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Prev / Next Controls */}
          <div className="iq-runner-footer">
            <button
              type="button"
              className="btn btn-ghost"
              disabled={questionIndex === 0}
              onClick={() => handleGoQuestion(questionIndex - 1)}
            >
              ← Sebelumnya
            </button>

            <span className="iq-kbd-hint">
              Shortcut: <code>A–{isSixOptions ? 'F' : 'E'}</code> · <code>← →</code>
            </span>

            {!isLastInSubtest ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleGoQuestion(questionIndex + 1)}
              >
                Selanjutnya →
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={advanceSubtestOrFinish}
              >
                {isLastOverall ? 'Selesaikan & Lihat Skor IQ →' : `Kunci & Lanjut Subtes ${subtestIndex + 2} →`}
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator Palette */}
        <nav className="iq-nav-palette" aria-label="Navigasi nomor soal">
          {activeSubtestQuestions.map((q, idx) => {
            const isAns = Boolean(answers[q.id]?.selectedLabel);
            const isCur = idx === questionIndex;
            return (
              <button
                key={q.id}
                type="button"
                className={`iq-nav-pill mono ${isCur ? 'current' : ''} ${isAns ? 'answered' : ''}`}
                onClick={() => handleGoQuestion(idx)}
                aria-label={`Soal ${q.number}${isAns ? ', sudah dijawab' : ''}`}
              >
                {q.number}
              </button>
            );
          })}
        </nav>
      </section>
    );
  }

  // ==========================================================================
  // VIEW 4: PSYCHOMETRIC REPORT + WELL-FORMATTED VISUAL PEMBAHASAN
  // ==========================================================================
  if (stage === 'result' && activeResult) {
    const { summary } = activeResult;
    const allModeQuestions = getQuestionsForMode(activeResult.mode);
    const wrongCount = allModeQuestions.length - summary.rawCorrect;

    return (
      <section className="iq-report-shell" aria-label="Laporan Hasil Tes IQ Psikometri">
        {/* Hero Score Card */}
        <header className="iq-result-hero">
          <div className="iq-result-hero-left">
            <div className="iq-hero-top">
              <span
                className={`iq-pill-badge ${
                  activeResult.isBaseline ? 'iq-pill-emerald' : 'iq-pill-amber'
                }`}
              >
                {activeResult.isBaseline
                  ? 'PERCOBAAN #1 · BASELINE MURNI'
                  : `PERCOBAAN #${activeResult.attemptNumber} · PENGULANGAN`}
              </span>
              <span className="iq-pill-badge iq-pill-slate">
                NORMA USIA {summary.ageGroup} TH · SD = 15
              </span>
              {summary.mensaEligible && (
                <span className="iq-pill-badge iq-pill-emerald">★ AMBANG MENSA (≥130)</span>
              )}
            </div>

            <div className="iq-score-display-row">
              <div className="iq-score-big-box">
                <span className="iq-score-caption">DEVIATION IQ</span>
                <strong className={`iq-score-number mono tone-${summary.classificationColor}`}>
                  {summary.iqScore}
                </strong>
              </div>
              <div className="iq-score-verdict">
                <h1 className="iq-verdict-title">{summary.classification}</h1>
                <p className="iq-verdict-en">{summary.classificationEn}</p>
                <p className="iq-verdict-rarity">{summary.rarityText}</p>
              </div>
            </div>

            <div className="iq-result-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleDownloadPng}
              >
                Unduh Kartu Hasil IQ (PNG)
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => handleLaunchMode(activeResult.mode)}
              >
                Ulangi Mode Ini
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setStage('hub')}
              >
                Kembali ke Menu Tes IQ
              </button>
            </div>
            {pngFeedback && <p className="iq-png-toast">{pngFeedback}</p>}
          </div>

          <div className="iq-result-hero-right">
            <div className="iq-bell-card">
              <div className="iq-bell-card-head">
                <strong>Kurva Distribusi Normal Populasi (SD = 15)</strong>
                <span className="mono">Persentil ke-{summary.percentile}%</span>
              </div>
              <IqBellCurveSvg
                iqScore={summary.iqScore}
                percentile={summary.percentile}
                mensaEligible={summary.mensaEligible}
              />
            </div>
          </div>
        </header>

        {/* 4 Key Metrics Strip */}
        <div className="iq-metrics-strip">
          <div className="iq-metric-tile">
            <span>Persentil Populasi</span>
            <strong className="mono">{summary.percentile}%</strong>
            <small>Di atas {summary.percentile}% populasi kelompok usia {summary.ageGroup}</small>
          </div>
          <div className="iq-metric-tile">
            <span>Akurasi Jawaban</span>
            <strong className="mono">
              {summary.rawCorrect} / {summary.totalQuestions}
            </strong>
            <small>
              Skor berbobot IRT: {summary.weightedScore} / {summary.maxWeightedScore}
            </small>
          </div>
          <div className="iq-metric-tile">
            <span>Kecepatan Rata-Rata</span>
            <strong className="mono">{summary.avgTimePerQuestionSec} dtk/soal</strong>
            <small>Total durasi: {formatDurationCompact(activeResult.totalDurationSec)}</small>
          </div>
          <div className="iq-metric-tile">
            <span>Profil Kecepatan-Akurasi</span>
            <strong>{summary.speedProfile.label}</strong>
            <small>{summary.speedProfile.detail}</small>
          </div>
        </div>

        {/* Domain / Tier Analytics Section */}
        <div className="iq-analytics-grid">
          {activeResult.mode === 'cfit_ist' && summary.domainBreakdown.length === 4 ? (
            <>
              <div className="iq-panel-card iq-radar-panel">
                <h3>Radar Profil Kognitif 4 Dimensi</h3>
                <IqCognitiveRadarSvg domains={summary.domainBreakdown} />
              </div>
              <div className="iq-panel-card">
                <h3>Skor Indeks per Subtes (CFIT + IST)</h3>
                <div className="iq-domain-bars">
                  {summary.domainBreakdown.map((d) => (
                    <div key={d.subtestId} className="iq-bar-row">
                      <div className="iq-bar-row-head">
                        <div>
                          <strong>{d.shortLabel}</strong>
                          <span className="iq-bar-sub">{d.cognitiveDomain}</span>
                        </div>
                        <div className="iq-bar-nums mono">
                          <strong>IQ {d.domainIq}</strong> · {d.correct}/{d.total} ({d.accuracyPct}%) · {d.avgTimeSec}s
                        </div>
                      </div>
                      <div className="iq-bar-track">
                        <div className="iq-bar-fill" style={{ width: `${d.accuracyPct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="iq-panel-card iq-panel-wide">
              <h3>Akurasi Progresif per Tingkat Kesulitan (Kurva Raven / Mensa)</h3>
              <div className="iq-tier-grid">
                {summary.tierBreakdown.map((t) => (
                  <div key={t.tier} className="iq-tier-card">
                    <div className="iq-tier-card-top">
                      <strong>{t.label}</strong>
                      <span className="mono">{t.accuracyPct}%</span>
                    </div>
                    <div className="iq-bar-track">
                      <div
                        className={`iq-bar-fill iq-bar-tier-${t.tier}`}
                        style={{ width: `${t.accuracyPct}%` }}
                      />
                    </div>
                    <div className="iq-tier-card-foot mono">
                      <span>Benar {t.correct}/{t.total}</span>
                      <span>Rata-rata {t.avgTimeSec} dtk</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Honest Methodology & Disclaimer */}
        <div className="iq-methodology-box">
          <strong>Metodologi &amp; Catatan Psikometri:</strong> Skor dihitung menggunakan pembobotan
          tingkat kesulitan progresif (bobot 1,0 pada soal dasar hingga 2,45 pada level Mensa Ceiling),
          koreksi peluang tebakan acak ({activeResult.mode === 'raven_mensa' ? '16,7%' : '20%'}), dan
          penyesuaian norma kelompok usia <code>{summary.ageGroup}</code> (+{summary.ageAdjustmentApplied}{' '}
          poin) ke skala deviasi <strong>Mean 100 · SD 15</strong>. Hasil ini adalah estimasi psikometrik
          mandiri dan bukan pengganti sertifikat pemeriksaan klinis oleh psikolog HIMPSI.
        </div>

        {/* ================================================================
            WELL-FORMATTED VISUAL PEMBAHASAN SUITE
           ================================================================ */}
        <section className="iq-review-section" aria-label="Pembahasan pola visual tiap soal">
          <div className="iq-review-head">
            <div>
              <h2>Pembahasan Pola Visual Terstruktur ({allModeQuestions.length} Soal)</h2>
              <p>
                Setiap soal menampilkan diagram solusi yang sudah dilengkapi, perbandingan jawaban Anda vs kunci benar, serta langkah analisis kaidah pola secara sistematis.
              </p>
            </div>
            <div className="iq-review-filters">
              <button
                type="button"
                className={`iq-filter-btn ${reviewStatusFilter === 'ALL' ? 'active' : ''}`}
                onClick={() => setReviewStatusFilter('ALL')}
              >
                Semua ({allModeQuestions.length})
              </button>
              <button
                type="button"
                className={`iq-filter-btn ${reviewStatusFilter === 'WRONG' ? 'active' : ''}`}
                onClick={() => setReviewStatusFilter('WRONG')}
              >
                Salah / Kosong ({wrongCount})
              </button>
              <button
                type="button"
                className={`iq-filter-btn ${reviewStatusFilter === 'CORRECT' ? 'active' : ''}`}
                onClick={() => setReviewStatusFilter('CORRECT')}
              >
                Benar ({summary.rawCorrect})
              </button>
            </div>
          </div>

          {/* Secondary Subtest / Difficulty Filter */}
          <div className="iq-subfilter-row">
            <button
              type="button"
              className={`iq-subfilter-pill ${reviewSubFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => setReviewSubFilter('ALL')}
            >
              Semua Bagian
            </button>
            {activeResult.mode === 'raven_mensa'
              ? (['mudah', 'menengah', 'sulit', 'mensa'] as IqDifficultyTier[]).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    className={`iq-subfilter-pill ${reviewSubFilter === tier ? 'active' : ''}`}
                    onClick={() => setReviewSubFilter(tier)}
                  >
                    {IQ_TIER_LABELS[tier]}
                  </button>
                ))
              : CFIT_IST_SUBTESTS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    className={`iq-subfilter-pill ${reviewSubFilter === sub.id ? 'active' : ''}`}
                    onClick={() => setReviewSubFilter(sub.id)}
                  >
                    {sub.order}. {sub.shortTitle}
                  </button>
                ))}
          </div>

          {reviewItems.length === 0 ? (
            <div className="iq-empty-review">
              Tidak ada soal yang cocok dengan filter ini.
            </div>
          ) : (
            <div className="iq-review-list">
              {reviewItems.map((q) => {
                const rec = activeResult.answers[q.id];
                const userLabel = rec?.selectedLabel;
                const isCorrect = Boolean(userLabel && userLabel === q.correctLabel);
                const userOpt = q.options.find((o) => o.label === userLabel);
                const correctOpt = q.options.find((o) => o.label === q.correctLabel);

                return (
                  <article
                    key={q.id}
                    className={`iq-review-card ${isCorrect ? 'status-correct' : 'status-wrong'}`}
                  >
                    {/* Review Header */}
                    <div className="iq-review-card-top">
                      <div className="iq-review-card-badges">
                        <span className="iq-q-number-badge mono">
                          {q.mode === 'raven_mensa'
                            ? `RAVEN #${String(q.number).padStart(2, '0')}`
                            : `${
                                CFIT_IST_SUBTESTS.find((s) => s.id === q.subtestId)?.shortTitle ??
                                ''
                              } #${String(q.number).padStart(2, '0')}`}
                        </span>
                        <span className={`iq-pill-badge iq-tier-pill-${q.difficulty}`}>
                          {IQ_TIER_LABELS[q.difficulty]}
                        </span>
                        <span
                          className={`iq-pill-badge ${
                            isCorrect ? 'iq-pill-emerald' : 'iq-pill-rose'
                          }`}
                        >
                          {isCorrect
                            ? '✓ Benar'
                            : userLabel
                              ? `✕ Salah (Pilih ${userLabel})`
                              : '○ Tidak Dijawab'}
                        </span>
                      </div>
                      <span className="iq-review-time mono">
                        Waktu: {rec?.timeSpentSec ?? 0} dtk
                      </span>
                    </div>

                    <h3 className="iq-review-pattern-title">{q.patternName}</h3>

                    {/* Visual Solution Body */}
                    <div className="iq-review-body">
                      {/* Left: Visual Diagram Solution */}
                      <div className="iq-review-visual-col">
                        {q.subtestId === 'ist_numeric' ? (
                          <div className="iq-review-numeric-wrap">
                            <NumericPromptDisplay prompt={q.prompt} />
                            {q.explanationVisual && (
                              <ExplanationVisualCard spec={q.explanationVisual} />
                            )}
                          </div>
                        ) : q.subtestId === 'cfit_topology' && q.stimulusSvg && q.solutionSvg ? (
                          <div className="iq-topology-solution-pair">
                            <div className="iq-sol-box">
                              <span className="iq-sol-caption">Contoh (Target Merah)</span>
                              <div
                                className="iq-svg-host"
                                dangerouslySetInnerHTML={{ __html: q.stimulusSvg }}
                              />
                            </div>
                            <span className="iq-sol-arrow" aria-hidden="true">→</span>
                            <div className="iq-sol-box iq-sol-box-valid">
                              <span className="iq-sol-caption">Solusi Opsi {q.correctLabel} (Titik Hijau Valid)</span>
                              <div
                                className="iq-svg-host"
                                dangerouslySetInnerHTML={{ __html: q.solutionSvg }}
                              />
                            </div>
                          </div>
                        ) : q.solutionSvg ? (
                          <div className="iq-sol-box iq-sol-box-valid">
                            <span className="iq-sol-caption">
                              {q.subtestId === 'raven_matrix'
                                ? `Matriks Lengkap (Kunci ${q.correctLabel} disorot hijau)`
                                : q.subtestId === 'cfit_series'
                                  ? `Deret Lengkap (Bingkai 5 = Opsi ${q.correctLabel})`
                                  : `Anomali Teridentifikasi (Opsi ${q.correctLabel})`}
                            </span>
                            <div
                              className={`iq-svg-host ${
                                q.subtestId === 'cfit_series'
                                  ? 'iq-svg-host-strip'
                                  : q.subtestId === 'cfit_classification'
                                    ? 'iq-svg-host-small'
                                    : 'iq-svg-host-matrix'
                              }`}
                              dangerouslySetInnerHTML={{ __html: q.solutionSvg }}
                            />
                          </div>
                        ) : null}

                        {/* Side-by-side Answer Comparison */}
                        <div className="iq-compare-row">
                          <div className={`iq-compare-chip ${isCorrect ? 'good' : 'bad'}`}>
                            <span className="iq-compare-label">Jawaban Anda</span>
                            {userOpt?.svgFigure ? (
                              <div className="iq-compare-tile-wrap">
                                <strong className="mono">{userOpt.label}</strong>
                                <span
                                  className="iq-mini-svg"
                                  dangerouslySetInnerHTML={{ __html: userOpt.svgFigure }}
                                />
                              </div>
                            ) : (
                              <strong className="mono">
                                {userOpt ? `${userOpt.label}. ${userOpt.text}` : '— Kosong'}
                              </strong>
                            )}
                          </div>

                          <div className="iq-compare-chip good">
                            <span className="iq-compare-label">Kunci Benar</span>
                            {correctOpt?.svgFigure ? (
                              <div className="iq-compare-tile-wrap">
                                <strong className="mono">{correctOpt.label}</strong>
                                <span
                                  className="iq-mini-svg"
                                  dangerouslySetInnerHTML={{ __html: correctOpt.svgFigure }}
                                />
                              </div>
                            ) : (
                              <strong className="mono">
                                {correctOpt ? `${correctOpt.label}. ${correctOpt.text}` : q.correctLabel}
                              </strong>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right: Well-Formatted Rule Breakdown */}
                      <div className="iq-review-steps-col">
                        <div className="iq-rule-summary-box">
                          <span className="iq-rule-tag">INTI KAIDAH POLA</span>
                          <p>{q.ruleSummary}</p>
                        </div>

                        <ol className="iq-rule-steps-list">
                          {q.ruleSteps.map((step, sIdx) => (
                            <li
                              key={sIdx}
                              className={`iq-rule-step ${step.highlight ? 'highlight' : ''}`}
                            >
                              <span className="iq-rule-step-num mono">{sIdx + 1}</span>
                              <div className="iq-rule-step-content">
                                <strong>{step.label}</strong>
                                <p>{step.detail}</p>
                              </div>
                            </li>
                          ))}
                        </ol>

                        <div className="iq-fast-tip-box">
                          <strong>Trik Pola Cepat:</strong> {q.fastTip}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </section>
    );
  }

  return null;
}
