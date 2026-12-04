import { describe, expect, it } from 'vitest';
import {
  detectProvinceBucket,
  extractExtraRequirements,
  filterAndSortSscasnFormations,
  formationRequiresToefl,
  parseSscasnDatasetPayload,
} from './sscasnFormationLoader';

describe('sscasnFormationLoader', () => {
  it('parses both v1 and v2 compact dictionary-encoded SSCASN datasets', () => {
    const compactV1 = parseSscasnDatasetPayload({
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

    expect(compactV1.totalFormations).toBe(2);
    expect(compactV1.totalQuota).toBe(125);
    expect(compactV1.agencies.length).toBe(2);
    expect(compactV1.items[0].jenjang).toBe('D-IV / S-1');
    expect(compactV1.items[1].disabilitas).toBe(true);
    expect(compactV1.items[0].opportunityScore).toBeGreaterThanOrEqual(70);

    const compactV2 = parseSscasnDatasetPayload({
      schemaVersion: 2,
      eventId: 'ev-1',
      eventName: 'Seleksi CASN Nasional 2026',
      updatedAt: '04 Dec 2026 08:00 WIB',
      pengadaan: ['CPNS'],
      jenis: ['UMUM'],
      instansi: ['Kejaksaan Republik Indonesia'],
      jenjang: ['Profesi'],
      tiers: ['PELUANG_TINGGI', 'SEDANG', 'KETAT', 'SANGAT_KETAT'],
      syarat: ['[Wajib] STR Aktif', '[Wajib] Transkrip Nilai'],
      data: [
        ['f-v2', 0, 0, 'Dokter Ahli Pertama', 0, 'Kejaksaan', 0, 'PROFESI DOKTER', 74, 18, 35, 7500000, 9777284, 0, 1, 96, 0, 1, 140, [0, 1]],
      ],
    });

    expect(compactV2.eventId).toBe('ev-1');
    expect(compactV2.items[0].competingMajorsCount).toBe(1);
    expect(compactV2.items[0].opportunityScore).toBe(96);
    expect(compactV2.items[0].opportunityTier).toBe('PELUANG_TINGGI');
    expect(compactV2.items[0].butuhStr).toBe(true);
    expect(compactV2.items[0].submitBkn).toBe(140);
    expect(compactV2.items[0].syarat).toEqual(['[Wajib] STR Aktif', '[Wajib] Transkrip Nilai']);
  });

  it('filters by multi-word query, agency, opportunity tier, STR, bookmark and sorts accurately', () => {
    const bundle = parseSscasnDatasetPayload({
      items: [
        {
          id: 'a',
          jabatan: 'Auditor Ahli Pertama',
          instansi: 'BPKP',
          unitKerja: 'Jakarta',
          jenjang: 'D-IV / S-1',
          pendidikan: 'S-1 Akuntansi | S-1 Manajemen | S-1 Hukum',
          alokasi: 25,
          gajiMin: 7200000,
          gajiMax: 9400000,
          disabilitas: true,
          butuhStr: false,
          opportunityScore: 76,
          opportunityTier: 'PELUANG_TINGGI',
        },
        {
          id: 'b',
          jabatan: 'Analis Keuangan',
          instansi: 'Kemenkeu',
          unitKerja: 'Jakarta',
          jenjang: 'D-IV / S-1',
          pendidikan: 'S-1 Akuntansi',
          alokasi: 158,
          gajiMin: 8500000,
          gajiMax: 12000000,
          disabilitas: false,
          butuhStr: true,
          opportunityScore: 88,
          opportunityTier: 'PELUANG_TINGGI',
        },
        {
          id: 'c',
          jabatan: 'Penata Kebijakan',
          instansi: 'BKKBN',
          unitKerja: 'Jakarta',
          jenjang: 'D-IV / S-1',
          pendidikan: 'S-1 Akuntansi | S-1 Hukum | S-1 Biologi | S-1 Sosiologi',
          alokasi: 1,
          gajiMin: 7000000,
          gajiMax: 9000000,
          disabilitas: false,
          butuhStr: false,
          opportunityScore: 18,
          opportunityTier: 'SANGAT_KETAT',
        },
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
    expect(sortedSalary.map((x) => x.id)).toEqual(['b', 'a', 'c']);

    const sortedOpportunity = filterAndSortSscasnFormations(bundle.items, {
      query: '',
      educationLevel: '',
      agency: '',
      formationType: '',
      opportunityTier: 'PELUANG_TINGGI',
      sortBy: 'opportunity_desc',
      onlyWithSalary: false,
      disabilityOnly: false,
      bookmarkedOnly: false,
      bookmarkedIds: new Set(),
    });
    expect(sortedOpportunity.map((x) => x.id)).toEqual(['b', 'a']);

    const onlyStr = filterAndSortSscasnFormations(bundle.items, {
      query: '',
      educationLevel: '',
      agency: '',
      formationType: '',
      sortBy: 'relevant',
      onlyWithSalary: false,
      disabilityOnly: false,
      butuhStrOnly: true,
      bookmarkedOnly: false,
      bookmarkedIds: new Set(),
    });
    expect(onlyStr.map((x) => x.id)).toEqual(['b']);

    const sortedMajorsAsc = filterAndSortSscasnFormations(bundle.items, {
      query: '',
      educationLevel: '',
      agency: '',
      formationType: '',
      sortBy: 'majors_asc',
      onlyWithSalary: false,
      disabilityOnly: false,
      bookmarkedOnly: false,
      bookmarkedIds: new Set(),
    });
    expect(sortedMajorsAsc.map((x) => x.id)).toEqual(['b', 'a', 'c']);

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

    const noStrRatio = filterAndSortSscasnFormations(bundle.items, {
      query: '',
      educationLevel: '',
      agency: '',
      formationType: '',
      sortBy: 'ratio_desc',
      onlyWithSalary: false,
      disabilityOnly: false,
      noStrOnly: true,
      bookmarkedOnly: false,
      bookmarkedIds: new Set(),
    });
    // b requires STR (excluded); a has ratio 25/3=8.33 > c ratio 1/4=0.25
    expect(noStrRatio.map((x) => x.id)).toEqual(['a', 'c']);

    const exactHukum = filterAndSortSscasnFormations(bundle.items, {
      query: '',
      exactMajor: 'S-1 Manajemen',
      educationLevel: '',
      agency: '',
      formationType: '',
      applicantAge: 30,
      sortBy: 'ratio_desc',
      onlyWithSalary: false,
      disabilityOnly: false,
      bookmarkedOnly: false,
      bookmarkedIds: new Set(),
    });
    expect(exactHukum.map((x) => x.id)).toEqual(['a']);

    const outOfAge = filterAndSortSscasnFormations(bundle.items, {
      query: '',
      educationLevel: '',
      agency: '',
      formationType: '',
      applicantAge: 42,
      sortBy: 'relevant',
      onlyWithSalary: false,
      disabilityOnly: false,
      bookmarkedOnly: false,
      bookmarkedIds: new Set(),
    });
    expect(outOfAge).toEqual([]);
  });

  it('detects Indonesian provinces and extracts real BKN extra requirements accurately', () => {
    expect(detectProvinceBucket('BALAI BESAR PENERAPAN MODERNISASI PERTANIAN MALUKU UTARA')).toBe('Maluku Utara');
    expect(detectProvinceBucket('Kantor Wilayah Kepulauan Riau')).toBe('Kepulauan Riau');
    expect(detectProvinceBucket('Perwakilan BPKP Provinsi Jawa Tengah')).toBe('Jawa Tengah');
    expect(detectProvinceBucket('Sekretariat Jenderal | Biro SDM')).toBe('Unit Pusat / Nasional');

    const reqs = extractExtraRequirements({
      butuhStr: true,
      syarat: [
        '[Wajib] Kartu Tanda Penduduk (KTP)',
        '[Wajib] Sertifikat TOEFL (ITP atau prediction) paling rendah 450 atau skor IELTS paling rendah 5.0',
        '[Wajib] Surat Keterangan Dokter yang memuat hasil pengukuran tinggi badan, berat badan, dan perhitungan Body Mass Index (BMI)',
        '[Wajib] SURAT KETERANGAN CATATAN KEPOLISIAN (SKCK)',
      ],
    });
    expect(reqs.map((r) => r.key)).toEqual(['str', 'toefl', 'bmi_height', 'skck']);
    expect(reqs.find((r) => r.key === 'toefl')?.label).toBe('TOEFL ≥450');
    expect(formationRequiresToefl({ butuhStr: false, syarat: ['[Wajib] Sertifikat TOEFL ITP minimal 500'] })).toBe(true);
    expect(formationRequiresToefl({ butuhStr: false, syarat: ['[Wajib] KTP'] })).toBe(false);
  });
});
