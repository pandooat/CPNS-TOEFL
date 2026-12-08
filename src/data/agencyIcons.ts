import { normalizeAgencyKey } from '../utils/bknApplicantStats';

export type AgencyCategory = 'kementerian' | 'lembaga';
export type AgencyTukinTier = '100' | 'gt80' | '80' | 'lt80';

export interface AgencyTukinMeta {
  tier: AgencyTukinTier;
  badgeLabel: string;
  percentLabel: string;
  class17Max: string;
  regulation: string;
  note?: string;
}

export interface AgencyMeta {
  canonicalName: string;
  shortName: string;
  slug: string;
  iconUrl: string;
  category: AgencyCategory;
  categoryLabel: string;
  tukin: AgencyTukinMeta;
}

export const TUKIN_TIER_META: Record<
  AgencyTukinTier,
  {
    label: string;
    shortLabel: string;
    rank: number;
    tone: 'gold' | 'cobalt' | 'neutral' | 'warn';
  }
> = {
  '100': {
    label: 'Tukin 100%',
    shortLabel: '100%',
    rank: 4,
    tone: 'gold',
  },
  gt80: {
    label: 'Tukin >80%',
    shortLabel: '>80%',
    rank: 3,
    tone: 'cobalt',
  },
  '80': {
    label: 'Tukin 80%',
    shortLabel: '80%',
    rank: 2,
    tone: 'neutral',
  },
  lt80: {
    label: 'Tukin <80%',
    shortLabel: '<80%',
    rank: 1,
    tone: 'warn',
  },
};

const TUKIN_80_BASE = (regulation: string): AgencyTukinMeta => ({
  tier: '80',
  badgeLabel: 'Tukin 80%',
  percentLabel: '80%',
  class17Max: 'Rp 33,24 jt',
  regulation,
});

export const AGENCY_REGISTRY: AgencyMeta[] = [
  {
    canonicalName: 'Badan Gizi Nasional',
    shortName: 'BGN',
    slug: 'bgn',
    iconUrl: '/assets/instansi/bgn.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: TUKIN_80_BASE('Perpres 74/2025'),
  },
  {
    canonicalName: 'Badan Intelijen Negara',
    shortName: 'BIN',
    slug: 'bin',
    iconUrl: '/assets/instansi/bin.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: {
      tier: '100',
      badgeLabel: 'Tukin 100%',
      percentLabel: '100%',
      class17Max: 'Rp 41,55 jt',
      regulation: 'Perpres 203/2024',
    },
  },
  {
    canonicalName: 'Badan Pemeriksa Keuangan',
    shortName: 'BPK',
    slug: 'bpk',
    iconUrl: '/assets/instansi/bpk.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: {
      tier: '100',
      badgeLabel: 'Tukin 100%',
      percentLabel: '100%',
      class17Max: 'Rp 41,55 jt',
      regulation: 'Perpres 188/2014',
    },
  },
  {
    canonicalName: 'Badan Pengawasan Keuangan dan Pembangunan',
    shortName: 'BPKP',
    slug: 'bpkp',
    iconUrl: '/assets/instansi/bpkp.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: {
      tier: '100',
      badgeLabel: 'Tukin 100%',
      percentLabel: '100%',
      class17Max: 'Rp 41,55 jt',
      regulation: 'Perpres 34/2023',
    },
  },
  {
    canonicalName: 'Badan Pusat Statistik',
    shortName: 'BPS',
    slug: 'bps',
    iconUrl: '/assets/instansi/bps.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: TUKIN_80_BASE('Perpres 99/2018'),
  },
  {
    canonicalName: 'Badan Siber dan Sandi Negara',
    shortName: 'BSSN',
    slug: 'bssn',
    iconUrl: '/assets/instansi/bssn.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: TUKIN_80_BASE('Perpres 12/2020'),
  },
  {
    canonicalName: 'Kejaksaan Republik Indonesia',
    shortName: 'Kejaksaan RI',
    slug: 'kejagung',
    iconUrl: '/assets/instansi/kejagung.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: TUKIN_80_BASE('Perpres 29/2020'),
  },
  {
    canonicalName: 'Kementerian Agama',
    shortName: 'Kemenag',
    slug: 'kemenag',
    iconUrl: '/assets/instansi/kemenag.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: {
      tier: 'lt80',
      badgeLabel: 'Tukin <80%',
      percentLabel: '70% (<80%)',
      class17Max: 'Rp 29,09 jt',
      regulation: 'Perpres 130/2018',
      note: 'Usulan kenaikan 80% disetujui KemenPANRB; plafon resmi Perpres masih mengacu Perpres 130/2018.',
    },
  },
  {
    canonicalName: 'Kementerian Hak Asasi Manusia',
    shortName: 'KemenHAM',
    slug: 'kemenham',
    iconUrl: '/assets/instansi/kemenham.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 29/2025'),
  },
  {
    canonicalName: 'Kementerian Hukum',
    shortName: 'Kemenkum',
    slug: 'kemenkum',
    iconUrl: '/assets/instansi/kemenkum.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Permenkum 39/2025'),
  },
  {
    canonicalName: 'Kementerian Imigrasi dan Pemasyarakatan',
    shortName: 'Kemenimipas',
    slug: 'kemenimipas',
    iconUrl: '/assets/instansi/kemenimipas.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 30/2025'),
  },
  {
    canonicalName: 'Kementerian Kehutanan',
    shortName: 'Kemenhut',
    slug: 'kemenhut',
    iconUrl: '/assets/instansi/kemenhut.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 34/2025'),
  },
  {
    canonicalName: 'Kementerian Kelautan dan Perikanan',
    shortName: 'KKP',
    slug: 'kkp',
    iconUrl: '/assets/instansi/kkp.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 131/2017'),
  },
  {
    canonicalName:
      'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional',
    shortName: 'Kemendukbangga',
    slug: 'kemendukbangga',
    iconUrl: '/assets/instansi/kemendukbangga.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 5/2024'),
  },
  {
    canonicalName: 'Kementerian Kesehatan',
    shortName: 'Kemenkes',
    slug: 'kemenkes',
    iconUrl: '/assets/instansi/kemenkes.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 127/2018'),
  },
  {
    canonicalName: 'Kementerian Keuangan',
    shortName: 'Kemenkeu',
    slug: 'kemenkeu',
    iconUrl: '/assets/instansi/kemenkeu.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: {
      tier: '100',
      badgeLabel: 'Tukin 100%',
      percentLabel: '100% (Khusus)',
      class17Max: 'Rp 46,95 jt+',
      regulation: 'Perpres 156/2014 jo. 111/2017 & 37/2015',
      note: 'Skema 27 peringkat jabatan Kemenkeu (DJP memiliki skema khusus hingga eselon I).',
    },
  },
  {
    canonicalName: 'Kementerian Koperasi',
    shortName: 'Kemenkop',
    slug: 'kemenkop',
    iconUrl: '/assets/instansi/kemenkop.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 38/2025'),
  },
  {
    canonicalName: 'Kementerian Luar Negeri',
    shortName: 'Kemlu',
    slug: 'kemlu',
    iconUrl: '/assets/instansi/kemlu.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 124/2018'),
  },
  {
    canonicalName: 'Kementerian Pendidikan Dasar dan Menengah',
    shortName: 'Kemendikdasmen',
    slug: 'kemendikdasmen',
    iconUrl: '/assets/instansi/kemendikdasmen.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 18/2025'),
  },
  {
    canonicalName: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi',
    shortName: 'Kemendiktisaintek',
    slug: 'kemendiktisaintek',
    iconUrl: '',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: {
      tier: '80',
      badgeLabel: 'Tukin 80%',
      percentLabel: '80%',
      class17Max: 'Rp 33,24 jt',
      regulation: 'Perpres 19/2025',
      note: 'Berlaku untuk pegawai & dosen ASN Kemendiktisaintek (penerima TPD mendapat mekanisme selisih).',
    },
  },
  {
    canonicalName: 'Kementerian Pertanian',
    shortName: 'Kementan',
    slug: 'kementan',
    iconUrl: '/assets/instansi/kementan.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
    tukin: TUKIN_80_BASE('Perpres 121/2018'),
  },
  {
    canonicalName: 'Kepolisian Negara',
    shortName: 'Polri',
    slug: 'polri',
    iconUrl: '/assets/instansi/polri.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: {
      tier: 'lt80',
      badgeLabel: 'Tukin <80%',
      percentLabel: '70% (<80%)',
      class17Max: 'Rp 29,09 jt',
      regulation: 'Perpres 103/2018',
    },
  },
  {
    canonicalName: 'Mahkamah Agung RI',
    shortName: 'Mahkamah Agung',
    slug: 'ma',
    iconUrl: '/assets/instansi/ma.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
    tukin: {
      tier: 'gt80',
      badgeLabel: 'Tukin >80%',
      percentLabel: '~90% (>80%)',
      class17Max: 'Rp 37,56 jt',
      regulation: 'Perpres 8/2020',
    },
  },
];

const AGENCY_LOOKUP = new Map<string, AgencyMeta>();
for (const entry of AGENCY_REGISTRY) {
  AGENCY_LOOKUP.set(normalizeAgencyKey(entry.canonicalName), entry);
  AGENCY_LOOKUP.set(normalizeAgencyKey(entry.shortName), entry);
}

export function getAgencyCategory(agencyName: string): AgencyCategory {
  const key = normalizeAgencyKey(agencyName);
  const direct = AGENCY_LOOKUP.get(key);
  if (direct) return direct.category;
  return key.includes('kementerian') ? 'kementerian' : 'lembaga';
}

export function getAgencyMeta(agencyName: string): AgencyMeta | null {
  const key = normalizeAgencyKey(agencyName);
  const direct = AGENCY_LOOKUP.get(key);
  if (direct) return direct;
  for (const [k, meta] of AGENCY_LOOKUP.entries()) {
    if (k.length >= 6 && (key.includes(k) || k.includes(key))) {
      return meta;
    }
  }
  return null;
}

export function getAgencyTukin(agencyName: string): AgencyTukinMeta | null {
  return getAgencyMeta(agencyName)?.tukin ?? null;
}

export function getAgencyShortLabel(agencyName: string): string {
  const meta = getAgencyMeta(agencyName);
  if (meta) return meta.shortName;
  return agencyName
    .replace(/^Kementerian\s+/i, 'Kemen. ')
    .replace(/^Badan\s+/i, 'Badan ');
}
