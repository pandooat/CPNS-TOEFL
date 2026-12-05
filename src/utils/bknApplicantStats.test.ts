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
    expect(bundle!.agencies).toHaveLength(22);

    const summary = computeBknNationalSummary(bundle!);
    expect(summary.agencyCount).toBe(22);
    expect(summary.totalApplicants).toBe(570546);
    expect(summary.totalSubmitted).toBe(191426);
    expect(summary.totalSeats).toBe(132498);
    expect(summary.totalGrowth).toBe(273485);
    expect(Number(summary.avgRatio.toFixed(1))).toBe(4.3);
    expect(Number(summary.submittedPct.toFixed(1))).toBe(33.6);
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
    expect(Math.round(bssn!.ratio)).toBe(82);

    const kemenhut = findAgencyBknStat(lookup, 'Kementerian Kehutanan');
    expect(kemenhut).not.toBeNull();
    expect(kemenhut!.tier).toBe('LONGGAR');
    expect(kemenhut!.growth).toBe(43131);

    const bkkbn = findAgencyBknStat(
      lookup,
      'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional'
    );
    expect(bkkbn).not.toBeNull();
    expect(bkkbn!.shortName).toContain('BKKBN');
  });
});
