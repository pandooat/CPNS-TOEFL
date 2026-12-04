import { describe, expect, it } from 'vitest';
import {
  buildAgencyExtraRequirements,
  buildAgencyMatrix,
  buildMajorVariantIndex,
  buildProvinceSeatStats,
  computeDaysUntilCutoff,
  computePersonalMajorReport,
  findMatchingMajorVariants,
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

  it('builds anti-TMS major variant rankings, jatah kursi, exclusive counts, and profile filtering', () => {
    const variantBundle = parseSscasnDatasetPayload({
      items: [
        {
          id: 'm1',
          jabatan: 'Analis HAM',
          instansi: 'KemenHAM',
          unitKerja: 'Pusat',
          jenjang: 'D-IV / S-1',
          jenisFormasi: 'UMUM',
          pendidikan: 'S-1 MANAJEMEN | S-1 HUKUM',
          alokasi: 100,
          usiaMin: 18,
          usiaMax: 35,
          gajiMin: 7000000,
          gajiMax: 10000000,
          butuhStr: false,
          opportunityScore: 86,
          opportunityTier: 'PELUANG_TINGGI',
        },
        {
          id: 'm2',
          jabatan: 'Polisi Kehutanan',
          instansi: 'Kemenhut',
          unitKerja: 'Balai',
          jenjang: 'D-IV / S-1',
          jenisFormasi: 'UMUM',
          pendidikan: 'S-1 MANAJEMEN HUTAN',
          alokasi: 200,
          usiaMin: 18,
          usiaMax: 35,
          gajiMin: 6000000,
          gajiMax: 8500000,
          butuhStr: false,
          opportunityScore: 92,
          opportunityTier: 'PELUANG_TINGGI',
        },
        {
          id: 'm3',
          jabatan: 'Auditor Senior',
          instansi: 'BPK',
          unitKerja: 'Pusat',
          jenjang: 'D-IV / S-1',
          jenisFormasi: 'LULUSAN TERBAIK',
          pendidikan: 'S-1 MANAJEMEN',
          alokasi: 20,
          usiaMin: 18,
          usiaMax: 40,
          gajiMin: 12000000,
          gajiMax: 18000000,
          butuhStr: true,
          opportunityScore: 80,
          opportunityTier: 'PELUANG_TINGGI',
        },
      ],
    });

    const idx = buildMajorVariantIndex(variantBundle.items);
    const variants = findMatchingMajorVariants(idx, 'manajemen');
    expect(variants.map((v) => v.major)).toEqual(['S-1 MANAJEMEN HUTAN', 'S-1 MANAJEMEN']);
    // S-1 MANAJEMEN HUTAN: 200/1 = 200 (rank #1 in D-IV / S-1)
    expect(variants[0].totalJatahKursi).toBe(200);
    expect(variants[0].rankInLevel).toBe(1);
    expect(variants[0].exclusiveCount).toBe(1);
    // S-1 MANAJEMEN: 100/2 + 20/1 = 70 (rank #2 in D-IV / S-1)
    expect(variants[1].totalJatahKursi).toBe(70);
    expect(variants[1].rankInLevel).toBe(2);
    expect(variants[1].specialQuotas.cumlaude).toBe(20);

    // Exact major match excludes S-1 MANAJEMEN HUTAN (Anti-TMS!)
    const exactRep = computePersonalMajorReport(variantBundle.items, 'manajemen', {
      exactMajor: 'S-1 MANAJEMEN',
      variantIndex: idx,
      sortMode: 'ratio',
    });
    expect(exactRep?.matchedFormations).toBe(2);
    expect(exactRep?.totalJatahKursi).toBe(70);
    expect(exactRep?.bestRatio).toBe(50);
    expect(exactRep?.rankInLevel).toBe(2);
    expect(exactRep?.topRecommendations.map((r) => r.id)).toEqual(['m1', 'm3']);

    // Profile filter: age 38 + noStrOnly -> excludes m1/m2 (usiaMax 35) and m3 (butuhStr true)
    const filteredEmpty = computePersonalMajorReport(variantBundle.items, 'manajemen', {
      exactMajor: 'S-1 MANAJEMEN',
      profile: { applicantAge: 38, noStrOnly: true },
    });
    expect(filteredEmpty?.matchedFormations).toBe(0);

    // Profile filter: age 38 (STR allowed) -> only m3 matches
    const age38 = computePersonalMajorReport(variantBundle.items, 'manajemen', {
      exactMajor: 'S-1 MANAJEMEN',
      profile: { applicantAge: 38, noStrOnly: false },
    });
    expect(age38?.matchedFormations).toBe(1);
    expect(age38?.topRecommendations[0].id).toBe('m3');
  });

  it('builds agency matrix, province seat distribution, and agency extra requirements ordered cleanly', () => {
    const p3Bundle = parseSscasnDatasetPayload({
      items: [
        {
          id: 'p1',
          jabatan: 'Analis',
          instansi: 'Kementerian Hukum',
          unitKerja: 'Kanwil Jawa Tengah',
          jenjang: 'D-IV / S-1',
          jenisFormasi: 'UMUM',
          pendidikan: 'S-1 HUKUM',
          alokasi: 20,
          butuhStr: false,
          syarat: ['[Wajib] KTP'],
        },
        {
          id: 'p2',
          jabatan: 'Diplomat',
          instansi: 'Kementerian Luar Negeri',
          unitKerja: 'Sekretariat Jenderal | Jakarta Pusat',
          jenjang: 'D-IV / S-1',
          jenisFormasi: 'LULUSAN TERBAIK',
          pendidikan: 'S-1 HUBUNGAN INTERNASIONAL',
          alokasi: 10,
          butuhStr: false,
          syarat: [
            '[Wajib] Sertifikat TOEFL ITP dengan skor minimal 550',
            '[Wajib] Daftar Riwayat Hidup e-CASN Kementerian Luar Negeri',
          ],
        },
        {
          id: 'p3',
          jabatan: 'Perawat',
          instansi: 'Kementerian Hukum',
          unitKerja: 'Lapas Maluku Utara',
          jenjang: 'D-III',
          jenisFormasi: 'PENYANDANG DISABILITAS',
          pendidikan: 'D-III KEPERAWATAN',
          alokasi: 5,
          butuhStr: false,
          syarat: ['[Wajib] KTP'],
        },
      ],
    });

    const matrix = buildAgencyMatrix(p3Bundle.items);
    expect(matrix[0].instansi).toBe('Kementerian Hukum');
    expect(matrix[0].totalQuota).toBe(25);
    expect(matrix[0].pathways.umum).toBe(20);
    expect(matrix[0].pathways.disabilitas).toBe(5);
    expect(matrix[0].levels.s1).toBe(20);
    expect(matrix[0].levels.d3).toBe(5);

    const provs = buildProvinceSeatStats(p3Bundle.items);
    expect(provs.map((p) => p.province)).toEqual(['Jawa Tengah', 'DKI Jakarta', 'Maluku Utara']);
    expect(provs[0].quota).toBe(20);

    const extras = buildAgencyExtraRequirements(p3Bundle.items);
    // Kementerian Hukum has 0 mandatory extra reqs -> comes before Kemenlu (2)
    expect(extras[0].instansi).toBe('Kementerian Hukum');
    expect(extras[0].mandatoryTypeCount).toBe(0);
    expect(extras[1].instansi).toBe('Kementerian Luar Negeri');
    expect(extras[1].mandatoryTypeCount).toBe(2);
    expect(extras[1].extraItems.map((x) => x.key)).toEqual(['toefl', 'drh_kemlu']);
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
