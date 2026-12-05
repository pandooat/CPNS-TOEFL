import { normalizeAgencyKey } from '../utils/bknApplicantStats';

export type AgencyCategory = 'kementerian' | 'lembaga';

export interface AgencyMeta {
  canonicalName: string;
  shortName: string;
  slug: string;
  iconUrl: string;
  category: AgencyCategory;
  categoryLabel: string;
}

export const AGENCY_REGISTRY: AgencyMeta[] = [
  {
    canonicalName: 'Badan Gizi Nasional',
    shortName: 'BGN',
    slug: 'bgn',
    iconUrl: '/assets/instansi/bgn.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Badan Intelijen Negara',
    shortName: 'BIN',
    slug: 'bin',
    iconUrl: '/assets/instansi/bin.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Badan Pemeriksa Keuangan',
    shortName: 'BPK',
    slug: 'bpk',
    iconUrl: '/assets/instansi/bpk.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Badan Pengawasan Keuangan dan Pembangunan',
    shortName: 'BPKP',
    slug: 'bpkp',
    iconUrl: '/assets/instansi/bpkp.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Badan Pusat Statistik',
    shortName: 'BPS',
    slug: 'bps',
    iconUrl: '/assets/instansi/bps.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Badan Siber dan Sandi Negara',
    shortName: 'BSSN',
    slug: 'bssn',
    iconUrl: '/assets/instansi/bssn.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Kejaksaan Republik Indonesia',
    shortName: 'Kejaksaan RI',
    slug: 'kejagung',
    iconUrl: '/assets/instansi/kejagung.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Kementerian Agama',
    shortName: 'Kemenag',
    slug: 'kemenag',
    iconUrl: '/assets/instansi/kemenag.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Hak Asasi Manusia',
    shortName: 'KemenHAM',
    slug: 'kemenham',
    iconUrl: '/assets/instansi/kemenham.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Hukum',
    shortName: 'Kemenkum',
    slug: 'kemenkum',
    iconUrl: '/assets/instansi/kemenkum.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Imigrasi dan Pemasyarakatan',
    shortName: 'Kemenimipas',
    slug: 'kemenimipas',
    iconUrl: '/assets/instansi/kemenimipas.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Kehutanan',
    shortName: 'Kemenhut',
    slug: 'kemenhut',
    iconUrl: '/assets/instansi/kemenhut.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Kelautan dan Perikanan',
    shortName: 'KKP',
    slug: 'kkp',
    iconUrl: '/assets/instansi/kkp.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName:
      'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional',
    shortName: 'Kemendukbangga',
    slug: 'kemendukbangga',
    iconUrl: '/assets/instansi/kemendukbangga.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Kesehatan',
    shortName: 'Kemenkes',
    slug: 'kemenkes',
    iconUrl: '/assets/instansi/kemenkes.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Keuangan',
    shortName: 'Kemenkeu',
    slug: 'kemenkeu',
    iconUrl: '/assets/instansi/kemenkeu.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Koperasi',
    shortName: 'Kemenkop',
    slug: 'kemenkop',
    iconUrl: '/assets/instansi/kemenkop.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Luar Negeri',
    shortName: 'Kemlu',
    slug: 'kemlu',
    iconUrl: '/assets/instansi/kemlu.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Pendidikan Dasar dan Menengah',
    shortName: 'Kemendikdasmen',
    slug: 'kemendikdasmen',
    iconUrl: '/assets/instansi/kemendikdasmen.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kementerian Pertanian',
    shortName: 'Kementan',
    slug: 'kementan',
    iconUrl: '/assets/instansi/kementan.webp',
    category: 'kementerian',
    categoryLabel: 'Kementerian',
  },
  {
    canonicalName: 'Kepolisian Negara',
    shortName: 'Polri',
    slug: 'polri',
    iconUrl: '/assets/instansi/polri.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
  },
  {
    canonicalName: 'Mahkamah Agung RI',
    shortName: 'Mahkamah Agung',
    slug: 'ma',
    iconUrl: '/assets/instansi/ma.webp',
    category: 'lembaga',
    categoryLabel: 'Lembaga',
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

export function getAgencyShortLabel(agencyName: string): string {
  const meta = getAgencyMeta(agencyName);
  if (meta) return meta.shortName;
  return agencyName
    .replace(/^Kementerian\s+/i, 'Kemen. ')
    .replace(/^Badan\s+/i, 'Badan ');
}
