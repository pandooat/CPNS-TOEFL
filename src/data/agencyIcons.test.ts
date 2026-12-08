import { describe, expect, it } from 'vitest';
import {
  AGENCY_REGISTRY,
  TUKIN_TIER_META,
  getAgencyMeta,
  getAgencyTukin,
} from './agencyIcons';

describe('Agency registry & official Perpres Tukin metadata', () => {
  it('covers all 23 CPNS 2026 central agencies with valid Tukin tier & Perpres regulation', () => {
    expect(AGENCY_REGISTRY).toHaveLength(23);

    const counts = { '100': 0, gt80: 0, '80': 0, lt80: 0 };
    for (const agency of AGENCY_REGISTRY) {
      expect(agency.tukin).toBeTruthy();
      expect(TUKIN_TIER_META[agency.tukin.tier]).toBeTruthy();
      expect(agency.tukin.badgeLabel).toMatch(/^Tukin /);
      expect(agency.tukin.regulation.length).toBeGreaterThan(5);
      expect(agency.tukin.class17Max).toMatch(/^Rp /);
      counts[agency.tukin.tier] += 1;
    }

    expect(counts).toEqual({ '100': 4, gt80: 1, '80': 16, lt80: 2 });
  });

  it('resolves Tukin accurately by canonical name and short name', () => {
    expect(getAgencyTukin('Kementerian Keuangan')?.tier).toBe('100');
    expect(getAgencyTukin('BPKP')?.tier).toBe('100');
    expect(getAgencyTukin('Mahkamah Agung RI')?.tier).toBe('gt80');
    expect(getAgencyTukin('Kementerian Kesehatan')?.tier).toBe('80');
    expect(getAgencyTukin('Kepolisian Negara')?.tier).toBe('lt80');
    expect(getAgencyTukin('Kementerian Agama')?.tier).toBe('lt80');
    expect(getAgencyMeta('Badan Gizi Nasional')?.shortName).toBe('BGN');
  });
});
