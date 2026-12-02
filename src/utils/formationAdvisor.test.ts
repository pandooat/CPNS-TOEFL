import { describe, expect, it } from 'vitest';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
import type { ExamSessionResult } from '../types/question';
import {
  DEFAULT_PARTICIPANT_PROFILE,
  analyzeFormationTightness,
  computeParticipantProgress,
} from './formationAdvisor';

describe('formationAdvisor — tightness classification, mentor advice & progress gap', () => {
  it('classifies single-seat wide-major formation (BKKBN) and 350-major formation (Kemenhut) as SANGAT_KETAT with concrete advice and looser alternatives', () => {
    const bkkbn = CPNS_2026_FORMATIONS.find((f) => f.id === 'bkkbn-penata-kb')!;
    const reportBkkbn = analyzeFormationTightness(bkkbn);
    expect(reportBkkbn.level).toBe('SANGAT_KETAT');
    expect(reportBkkbn.isTight).toBe(true);
    expect(reportBkkbn.recommendedSkdTotal).toBeGreaterThanOrEqual(455);
    expect(reportBkkbn.adviceList.length).toBeGreaterThanOrEqual(3);
    expect(reportBkkbn.alternatives.length).toBeGreaterThanOrEqual(2);

    const kemenhut = CPNS_2026_FORMATIONS.find((f) => f.id === 'kemenhut-arsiparis')!;
    const reportKemenhut = analyzeFormationTightness(kemenhut);
    expect(reportKemenhut.level).toBe('SANGAT_KETAT');
    expect(reportKemenhut.adviceList.some((a) => /350 prodi/i.test(a.title))).toBe(true);
  });

  it('classifies narrow-major KKP Pembina Mutu (3 competing majors, 10 quota) as PELUANG_BESAR', () => {
    const kkp = CPNS_2026_FORMATIONS.find((f) => f.id === 'kkp-pembina-mutu')!;
    const report = analyzeFormationTightness(kkp);
    expect(report.level).toBe('PELUANG_BESAR');
    expect(report.isTight).toBe(false);
    expect(report.skbCutoffSeats).toBe(30);
    expect(report.alternatives).toHaveLength(0);
  });

  it('evaluates custom user-entered tight formation ratio accurately and includes TOEFL + extra SKB advice', () => {
    const report = analyzeFormationTightness({
      agency: 'Kementerian Impian',
      roleTitle: 'Analis Kebijakan',
      quota: 2,
      estimatedApplicants: 120,
      competingMajorsCount: 40,
      toeflMinScore: 500,
      hasExtraSkb: true,
    });
    expect(report.ratioPerSeat).toBe(60);
    expect(report.skbCutoffSeats).toBe(6);
    expect(report.level).toBe('SANGAT_KETAT');
    expect(report.adviceList.some((a) => /TOEFL ITP ≥ 500/i.test(a.title))).toBe(true);
    expect(report.adviceList.some((a) => /SKB Tambahan/i.test(a.title))).toBe(true);
  });

  it('computes participant progress gaps, weakest subtest, and 7-day session count accurately', () => {
    const now = new Date('2026-12-02T12:00:00Z').getTime();
    const sessions: ExamSessionResult[] = [
      {
        id: 's1',
        title: 'Tryout SKD 1',
        mode: 'cat',
        completedAt: '2026-12-01T10:00:00Z',
        durationSec: 3600,
        totalScore: 390,
        maxScore: 550,
        breakdown: [
          { category: 'TWK', score: 110, maxScore: 150, answered: 30, total: 30, correctCount: 22, passed: true },
          { category: 'TIU', score: 90, maxScore: 175, answered: 35, total: 35, correctCount: 18, passed: true },
          { category: 'TKP', score: 190, maxScore: 225, answered: 45, total: 45, correctCount: 30, passed: true },
        ],
        errorCounts: { 'Lupa Regulasi': 2, 'Jebakan Soal': 4, 'Logika Audit/Hitungan': 5, 'Kurang Teliti': 1 },
        answers: {},
        questionIds: [],
      },
    ];

    const summary = computeParticipantProgress(DEFAULT_PARTICIPANT_PROFILE, sessions, now);
    expect(summary.totalSessions).toBe(1);
    expect(summary.sessionsLast7Days).toBe(1);
    expect(summary.projectedSkdTotal).toBe(390);
    expect(summary.weakestSubtest?.category).toBe('TIU');
    expect(summary.weakestSubtest?.gap).toBe(50); // target 140 - 90
  });
});
