import { describe, expect, it } from 'vitest';
import {
  computeDaysUntilCutoff,
  computePersonalMajorReport,
  formatDecimalId,
  formatMillionsRupiah,
  formatUpdatedDateId,
  getShortEventLabel,
} from './formasiInsightsEngine';
import { parseSscasnDatasetPayload } from './sscasnFormationLoader';

describe('formasiInsightsEngine', () => {
  const sampleBundle = parseSscasnDatasetPayload({
    items: [
      {
        id: '1',
        jabatan: 'Auditor Ahli Pertama',
        instansi: 'BPKP',
        unitKerja: 'Pusat',
        jenjang: 'D-IV / S-1',
        pendidikan: 'S-1 AKUNTANSI | D-IV AKUNTANSI',
        alokasi: 50,
        gajiMin: 8000000,
        gajiMax: 11000000,
        opportunityScore: 84,
        opportunityTier: 'PELUANG_TINGGI',
      },
      {
        id: '2',
        jabatan: 'Auditor Ahli Pertama',
        instansi: 'BPKP',
        unitKerja: 'Perwakilan Jateng',
        jenjang: 'D-IV / S-1',
        pendidikan: 'S-1 AKUNTANSI | D-IV AKUNTANSI',
        alokasi: 10,
        gajiMin: 8000000,
        gajiMax: 10500000,
        opportunityScore: 72,
        opportunityTier: 'PELUANG_TINGGI',
      },
      {
        id: '3',
        jabatan: 'Analis Keuangan',
        instansi: 'Kementerian Keuangan',
        unitKerja: 'DJPb',
        jenjang: 'D-IV / S-1',
        pendidikan: 'S-1 AKUNTANSI | S-1 MANAJEMEN | S-1 HUKUM | S-1 EKONOMI',
        alokasi: 2,
        gajiMin: 7500000,
        gajiMax: 11200000,
        opportunityScore: 42,
        opportunityTier: 'KETAT',
      },
      {
        id: '4',
        jabatan: 'Dokter Umum',
        instansi: 'Kementerian Kesehatan',
        unitKerja: 'RS Vertikal',
        jenjang: 'Profesi',
        pendidikan: 'PROFESI DOKTER',
        alokasi: 1,
        gajiMin: 6200000,
        gajiMax: 12700000,
        opportunityScore: 54,
        opportunityTier: 'SEDANG',
      },
    ],
  });

  it('computes accurate personal major report and deduplicates top 3 recommendations', () => {
    const report = computePersonalMajorReport(sampleBundle.items, 'S-1 Akuntansi');
    expect(report).not.toBeNull();
    expect(report?.matchedFormations).toBe(3);
    expect(report?.totalQuota).toBe(62);
    expect(report?.tierCounts.PELUANG_TINGGI).toBe(2);
    expect(report?.tierCounts.KETAT).toBe(1);
    expect(report?.salaryMin).toBe(7500000);
    expect(report?.salaryMax).toBe(11200000);
    // Deduplicates (BPKP, Auditor Ahli Pertama) so only 2 distinct roles remain
    expect(report?.topRecommendations.map((r) => r.id)).toEqual(['1', '3']);
  });

  it('returns zero-match report for nonexistent major and null for blank query', () => {
    expect(computePersonalMajorReport(sampleBundle.items, '   ')).toBeNull();
    const empty = computePersonalMajorReport(sampleBundle.items, 'S-1 Astrofisika Kuantum');
    expect(empty?.matchedFormations).toBe(0);
    expect(empty?.totalQuota).toBe(0);
  });

  it('formats millions Rupiah, Indonesian decimals, dates, short event labels, and cutoff accurately', () => {
    expect(formatMillionsRupiah(12714000)).toBe('Rp 12,71 jt');
    expect(formatMillionsRupiah(null)).toBe('–');
    expect(formatDecimalId(1.28)).toBe('1,28');
    expect(formatDecimalId(5.2, 1)).toBe('5,2');
    expect(formatUpdatedDateId('2026-12-04T02:23:30+07:00')).toBe('4 Des 2026, 02.23 WIB');
    expect(getShortEventLabel('Seleksi CASN Nasional 2026')).toBe('CASN Nasional');
    expect(getShortEventLabel('Seleksi CASN Guru Agama Sekolah Rakyat 2026')).toBe('Guru Agama SR');
    expect(getShortEventLabel('Seleksi CASN Sekolah Rakyat 2026')).toBe('Sekolah Rakyat');
    expect(computeDaysUntilCutoff('2026-12-21', new Date('2026-12-04T08:00:00+07:00'))).toBe(18);
    expect(computeDaysUntilCutoff('2026-12-21', new Date('2026-12-23T08:00:00+07:00'))).toBe(0);
  });
});
