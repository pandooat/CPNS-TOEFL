import { describe, expect, it } from 'vitest';
import {
  calculateAsnSalary,
  DEFAULT_PREVIEW_SALARY_INPUT,
  formatRupiah,
} from './salaryCalculator';

describe('ASN Salary Calculator (PP 5/2024 & Perpres 11/2024)', () => {
  it('matches exact official reference calculation for CPNS III/a MKG 0 Kemenhut Kelas 8', () => {
    const res = calculateAsnSalary(DEFAULT_PREVIEW_SALARY_INPUT);

    expect(res.gajiPokokFull).toBe(2_785_700);
    expect(res.gajiPokokActual).toBe(2_228_560);
    expect(res.tunjanganPangan).toBe(72_420);
    expect(res.tunjanganUmum).toBe(185_000);
    expect(res.tukinOrTpp).toBe(4_595_150);
    expect(res.penghasilanKotor).toBe(7_081_130);
    expect(res.iuranPensiunTht).toBe(178_285);
    expect(res.iuranJkn).toBe(70_087);
    expect(res.totalPotongan).toBe(248_372);
    expect(res.gajiBersihBulanan).toBe(6_832_758);
  });

  it('applies 80% CPNS tukin toggle accurately', () => {
    const res = calculateAsnSalary({
      ...DEFAULT_PREVIEW_SALARY_INPUT,
      cpnsTukinMode: '80',
    });
    expect(res.tukinOrTpp).toBe(Math.round(4_595_150 * 0.8));
    expect(res.gajiBersihBulanan).toBeLessThan(6_832_758);
  });

  it('caps dependent children at 2 and calculates family + pangan allowances for PNS', () => {
    const res = calculateAsnSalary({
      status: 'PNS',
      gradeCode: 'III/a',
      mkgYears: 0,
      agencyId: 'bpkp',
      jobClass: 8,
      cpnsTukinMode: 'full',
      tppPemdaMonthly: 0,
      functionalAllowance: 0,
      married: true,
      childrenCount: 4, // should clamp to 2
    });

    expect(res.effectiveChildren).toBe(2);
    expect(res.jiwaCount).toBe(4);
    expect(res.gajiPokokActual).toBe(2_785_700);
    expect(res.tunjanganPasangan).toBe(278_570);
    expect(res.tunjanganAnak).toBe(111_428);
    expect(res.tunjanganPangan).toBe(4 * 72_420);
  });

  it('caps JKN 1% deduction at Rp120.000 (max basis Rp12.000.000) for high tukin agencies', () => {
    const res = calculateAsnSalary({
      status: 'PNS',
      gradeCode: 'III/a',
      mkgYears: 4,
      agencyId: 'kemenkeu-djp',
      jobClass: 9,
      cpnsTukinMode: 'full',
      tppPemdaMonthly: 0,
      functionalAllowance: 540_000,
      married: false,
      childrenCount: 0,
    });

    expect(res.tunjanganUmum).toBe(0); // replaced by functional allowance
    expect(res.tunjanganFungsional).toBe(540_000);
    expect(res.iuranJkn).toBe(120_000);
  });

  it('supports PPPK Perpres 11/2024 grades and TPP Pemda override', () => {
    const res = calculateAsnSalary({
      status: 'PPPK',
      gradeCode: 'IX',
      mkgYears: 0,
      agencyId: null,
      jobClass: 8,
      cpnsTukinMode: 'full',
      tppPemdaMonthly: 5_500_000,
      functionalAllowance: 0,
      married: false,
      childrenCount: 0,
    });

    expect(res.gajiPokokActual).toBe(3_203_600);
    expect(res.isUsingTpp).toBe(true);
    expect(res.tukinOrTpp).toBe(5_500_000);
    expect(formatRupiah(res.gajiBersihBulanan)).toMatch(/^Rp/);
  });
});
