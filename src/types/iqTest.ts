import type { ExplanationVisualSpec } from './question';

export type IqTestMode = 'raven_mensa' | 'cfit_ist';

export type IqAgeGroup = '14-17' | '18-29' | '30-44' | '45-59' | '60+';

export type IqDifficultyTier = 'mudah' | 'menengah' | 'sulit' | 'mensa';

export type IqSubtestId =
  | 'raven_matrix'
  | 'cfit_series'
  | 'cfit_classification'
  | 'ist_numeric'
  | 'cfit_topology';

export interface IqQuestionOption {
  label: string; // 'A'..'F' for Raven (6 options), 'A'..'E' for CFIT/IST (5 options)
  text?: string;
  svgFigure?: string;
}

export interface IqRuleStep {
  label: string;
  detail: string;
  highlight?: boolean;
}

export interface IqQuestion {
  id: string;
  number: number; // 1-based within mode (or subtest)
  mode: IqTestMode;
  subtestId: IqSubtestId;
  difficulty: IqDifficultyTier;
  /** IRT-inspired difficulty weight (1.0 easy -> 2.4 Mensa ceiling) */
  weight: number;
  prompt: string;
  /** Main stimulus SVG (e.g., 3x3 matrix, 4-frame sequence, topology reference) */
  stimulusSvg?: string;
  options: IqQuestionOption[];
  correctLabel: string;
  /** Structured explanation metadata for well-formatted visual review */
  patternName: string;
  ruleSummary: string;
  ruleSteps: IqRuleStep[];
  /** Optional solved visual SVG (e.g., completed 3x3 matrix or highlighted topology region) */
  solutionSvg?: string;
  /** Optional structured visual diagram (used especially for IST Numeric sequences) */
  explanationVisual?: ExplanationVisualSpec;
  fastTip: string;
}

export interface IqSubtestMeta {
  id: IqSubtestId;
  order: number;
  title: string;
  shortTitle: string;
  code: string;
  durationSec: number;
  questionCount: number;
  description: string;
  instruction: string;
  cognitiveDomain: string;
}

export interface IqAnswerRecord {
  questionId: string;
  selectedLabel?: string;
  flagged?: boolean;
  timeSpentSec: number;
}

export interface IqTierBreakdown {
  tier: IqDifficultyTier;
  label: string;
  correct: number;
  total: number;
  accuracyPct: number;
  avgTimeSec: number;
}

export interface IqDomainBreakdown {
  subtestId: IqSubtestId;
  label: string;
  shortLabel: string;
  cognitiveDomain: string;
  correct: number;
  total: number;
  accuracyPct: number;
  /** Standardized domain index score (75..145, SD=15) */
  domainIq: number;
  avgTimeSec: number;
}

export interface IqPsychometricSummary {
  iqScore: number; // 75..145, SD=15
  sd: 15;
  mean: 100;
  percentile: number; // 0.1..99.9
  rarityText: string; // e.g. "1 dari 44 orang"
  classification: string;
  classificationEn: string;
  classificationColor: 'emerald' | 'blue' | 'indigo' | 'amber' | 'slate';
  mensaEligible: boolean;
  rawCorrect: number;
  totalQuestions: number;
  weightedScore: number;
  maxWeightedScore: number;
  ageGroup: IqAgeGroup;
  ageAdjustmentApplied: number;
  avgTimePerQuestionSec: number;
  speedProfile: {
    label: string;
    detail: string;
  };
  tierBreakdown: IqTierBreakdown[];
  domainBreakdown: IqDomainBreakdown[];
}

export interface IqAttemptResult {
  id: string;
  mode: IqTestMode;
  modeTitle: string;
  attemptNumber: number; // 1 = Baseline, 2+ = Pengulangan
  isBaseline: boolean;
  ageGroup: IqAgeGroup;
  completedAt: string;
  totalDurationSec: number;
  answers: Record<string, IqAnswerRecord>;
  summary: IqPsychometricSummary;
}
