import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildBknAgencyLookup,
  classifyBknRatioTier,
  computeBknNationalSummary,
  enrichBknAgencyRows,
  findAgencyBknStat,
  formatBknRatio,
  parseBknStatsPayload,
} from './bknApplicantStats';

const BKN_JSON_PATH = path.resolve(process.cwd(), 'public/data-formasi/bkn-stats.json');

describe('bknApplicantStats', () => {
  it('parses the static public/data-formasi/bkn-stats.json accurately and computes exact national totals', () => {
    const raw = JSON.parse(fs.readFileSync(BKN_JSON_PATH, 'utf-8'));
    const bundle = parseBknStatsPayload(raw);
    expect(bundle).not.toBeNull();
    expect(bundle!.agencies).toHaveLength(23);

    const summary = computeBknNationalSummary(bundle!);
    expect(summary.agencyCount).toBe(23);
    expect(summary.totalApplicants).toBe(886583);
    expect(summary.totalSubmitted).toBe(359451);
    expect(summary.totalSeats).toBe(142954);
    expect(summary.totalGrowth).toBe(316037);
    expect(Number(summary.avgRatio.toFixed(1))).toBe(6.2);
    expect(Number(summary.submittedPct.toFixed(1))).toBe(40.5);
  });

  it('classifies semantic competition tiers and formats ratios properly', () => {
    expect(classifyBknRatioTier(81.7)).toBe('SANGAT_KETAT');
    expect(classifyBknRatioTier(15)).toBe('KETAT_SEDANG');
    expect(classifyBknRatioTier(4.4)).toBe('LONGGAR');
    expect(formatBknRatio(81.685)).toBe('82');
    expect(formatBknRatio(5.83)).toBe('5,8');
    expect(formatBknRatio(1.0)).toBe('1');
  });

  it('enriches agency rows and matches both exact and normalized agency names', () => {
    const raw = JSON.parse(fs.readFileSync(BKN_JSON_PATH, 'utf-8'));
    const bundle = parseBknStatsPayload(raw)!;
    const rows = enrichBknAgencyRows(bundle);
    const lookup = buildBknAgencyLookup(rows);

    const bssn = findAgencyBknStat(lookup, 'Badan Siber dan Sandi Negara');
    expect(bssn).not.toBeNull();
    expect(bssn!.tier).toBe('SANGAT_KETAT');
    expect(Math.round(bssn!.ratio)).toBe(91);

    const kemenhut = findAgencyBknStat(lookup, 'Kementerian Kehutanan');
    expect(kemenhut).not.toBeNull();
    expect(kemenhut!.tier).toBe('LONGGAR');
    expect(kemenhut!.growth).toBe(49077);

    const kemendiktisaintek = findAgencyBknStat(
      lookup,
      'Kementerian Pendidikan Tinggi, Sains, dan Teknologi'
    );
    expect(kemendiktisaintek).not.toBeNull();
    expect(kemendiktisaintek!.seats).toBe(10456);
    expect(kemendiktisaintek!.tier).toBe('LONGGAR');

    const bkkbn = findAgencyBknStat(
      lookup,
      'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional'
    );
    expect(bkkbn).not.toBeNull();
    expect(bkkbn!.shortName).toContain('BKKBN');
  });
});
