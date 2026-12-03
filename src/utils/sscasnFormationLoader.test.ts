import { describe, expect, it } from 'vitest';
import {
  filterAndSortSscasnFormations,
  parseSscasnDatasetPayload,
} from './sscasnFormationLoader';

describe('sscasnFormationLoader', () => {
  it('parses both standard object items and compact dictionary-encoded SSCASN datasets', () => {
    const compact = parseSscasnDatasetPayload({
      updatedAt: '2026-12-03 20:05 WIB',
      pengadaan: ['CPNS'],
      jenis: ['UMUM', 'PENYANDANG DISABILITAS'],
      instansi: ['Kementerian Keuangan', 'BPKP'],
      jenjang: ['SLTA', 'D-III', 'D-IV / S-1'],
      data: [
        ['f1', 0, 0, 'Analis Keuangan', 0, 'DJPb', 2, 'S-1 Akuntansi', 100, 18, 35, 8500000, 12000000, 1],
        ['f2', 0, 1, 'Auditor Ahli Pertama', 1, 'Pusat', 2, 'S-1 Akuntansi', 25, 18, 35, 7200000, 9400000, 1],
      ],
    });

    expect(compact.totalFormations).toBe(2);
    expect(compact.totalQuota).toBe(125);
    expect(compact.agencies.length).toBe(2);
    expect(compact.items[0].jenjang).toBe('D-IV / S-1');
    expect(compact.items[1].disabilitas).toBe(true);
  });

  it('filters by multi-word query, agency, bookmark and sorts by salary/quota', () => {
    const bundle = parseSscasnDatasetPayload({
      items: [
        { id: 'a', jabatan: 'Auditor Ahli Pertama', instansi: 'BPKP', unitKerja: 'Jakarta', jenjang: 'D-IV / S-1', pendidikan: 'S-1 Akuntansi', alokasi: 25, gajiMin: 7200000, gajiMax: 9400000, disabilitas: true },
        { id: 'b', jabatan: 'Analis Keuangan', instansi: 'Kemenkeu', unitKerja: 'Jakarta', jenjang: 'D-IV / S-1', pendidikan: 'S-1 Akuntansi', alokasi: 158, gajiMin: 8500000, gajiMax: 12000000, disabilitas: false },
      ],
    });

    const sortedSalary = filterAndSortSscasnFormations(bundle.items, {
      query: 'akuntansi jakarta',
      educationLevel: 'D-IV / S-1',
      agency: '',
      formationType: '',
      sortBy: 'salary_desc',
      onlyWithSalary: true,
      disabilityOnly: false,
      bookmarkedOnly: false,
      bookmarkedIds: new Set(),
    });
    expect(sortedSalary.map((x) => x.id)).toEqual(['b', 'a']);

    const onlyBookmarked = filterAndSortSscasnFormations(bundle.items, {
      query: '',
      educationLevel: '',
      agency: '',
      formationType: '',
      sortBy: 'relevant',
      onlyWithSalary: false,
      disabilityOnly: false,
      bookmarkedOnly: true,
      bookmarkedIds: new Set(['a']),
    });
    expect(onlyBookmarked.map((x) => x.id)).toEqual(['a']);
  });
});
