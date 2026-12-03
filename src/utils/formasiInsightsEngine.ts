import type { OpportunityTier, SscasnFormationRecord } from './sscasnFormationLoader';

export interface SscasnEventCatalogItem {
  eventId: string;
  name: string;
  isPrimary: boolean;
  datasetUrl: string;
  totalFormations: number;
  totalQuota: number;
  totalAgencies: number;
  pengadaan: string[];
}

export interface OpportunityTierStat {
  tier: OpportunityTier;
  label: string;
  count: number;
  quota: number;
  pct: number;
  avgScore: number;
}

export interface MajorInsightRow {
  major: string;
  formations: number;
  quota: number;
  avgCompetingMajors: number;
  avgSalaryMax: number | null;
  topAgency: string;
}

export interface AgencyInsightRow {
  instansi: string;
  formations: number;
  quota: number;
  shareQuotaPct: number;
  shareFormationsPct: number;
  avgSalaryMin: number | null;
  avgSalaryMax: number | null;
  maxSalary: number | null;
}

export interface EduSalaryStat {
  jenjang: string;
  formations: number;
  quota: number;
  avgSalaryMin: number | null;
  avgSalaryMax: number | null;
  maxSalary: number | null;
}

export interface QuotaBucketStat {
  bucket: string;
  label: string;
  formations: number;
  quota: number;
  pctFormations: number;
  pctQuota: number;
}

export interface SpotlightFormationRow {
  id: string;
  instansi: string;
  jabatan: string;
  unitKerja: string;
  jenjang: string;
  alokasi: number;
  competingMajorsCount: number;
  gajiMin: number | null;
  gajiMax: number | null;
  opportunityScore: number;
  opportunityTier: OpportunityTier;
  butuhStr?: boolean;
  submitBkn: number | null;
}

export interface TopJobRow {
  jabatan: string;
  formations: number;
  quota: number;
  avgSalaryMax: number | null;
  topAgency: string;
}

export interface EventInsightsData {
  eventId: string;
  eventName: string;
  kpis: {
    totalFormations: number;
    totalQuota: number;
    totalAgencies: number;
    totalJobs: number;
    totalLocations: number;
    avgQuotaPerFormation: number;
    avgSalaryMin: number | null;
    avgSalaryMax: number | null;
    minSalary: number | null;
    maxSalary: number | null;
    withSalaryCount: number;
  };
  submitBkn: {
    available: boolean;
    totalSubmitted: number;
    coveredFormations: number;
    updatedAt: string | null;
    note: string;
  };
  opportunityDistribution: OpportunityTierStat[];
  topMajorsByFormasi: MajorInsightRow[];
  topMajorsByKebutuhan: MajorInsightRow[];
  topAgenciesByQuota: AgencyInsightRow[];
  topAgenciesBySalary: AgencyInsightRow[];
  educationSalaryStats: EduSalaryStat[];
  quotaBuckets: QuotaBucketStat[];
  formationTypes: { name: string; formations: number; quota: number; pct: number }[];
  barriers: {
    butuhStrCount: number;
    disabilitasFriendlyCount: number;
    disabilitasDedicatedCount: number;
    ageOver35Count: number;
    ageMax40Count: number;
    topRequirements: { name: string; mandatory: boolean; count: number }[];
  };
  hiddenGems: {
    totalCount: number;
    byLevel: Record<string, SpotlightFormationRow[]>;
  };
  competitionTraps: {
    totalCount: number;
    maxCompetingMajors: number;
    items: SpotlightFormationRow[];
  };
  topJobsByQuota: TopJobRow[];
  majorIndex: { major: string; formations: number; quota: number }[];
}

export interface SscasnInsightsBundle {
  schemaVersion: number;
  updatedAtWib: string;
  updatedAtDisplay: string;
  cutoffDateWib: string;
  source: string;
  primaryEventId: string;
  payloadSha256: string;
  diffFromPrevious: {
    isInitialRun: boolean;
    previousCount: number;
    currentCount: number;
    addedCount: number;
    removedCount: number;
    modifiedCount: number;
  };
  events: SscasnEventCatalogItem[];
  byEvent: Record<string, EventInsightsData>;
}

export interface PersonalMajorReport {
  query: string;
  matchedFormations: number;
  totalQuota: number;
  avgCompetingMajors: number;
  avgOpportunityScore: number;
  salaryMin: number | null;
  salaryMax: number | null;
  tierCounts: Record<OpportunityTier, number>;
  topRecommendations: SscasnFormationRecord[];
}

export interface OpportunityTierMeta {
  tier: OpportunityTier;
  label: string;
  shortLabel: string;
  color: string;
  softBg: string;
  tagClass: string;
  description: string;
}

export const OPPORTUNITY_TIER_META: Record<OpportunityTier, OpportunityTierMeta> = {
  PELUANG_TINGGI: {
    tier: 'PELUANG_TINGGI',
    label: 'Peluang tinggi',
    shortLabel: 'Tinggi',
    color: '#047857',
    softBg: '#ecfdf5',
    tagClass: 'tag-pass',
    description: 'Skor 70-100. Kuota relatif longgar atau syarat jurusan spesifik.',
  },
  SEDANG: {
    tier: 'SEDANG',
    label: 'Sedang',
    shortLabel: 'Sedang',
    color: '#005ec4',
    softBg: 'rgba(0, 145, 255, 0.08)',
    tagClass: 'tag-blue',
    description: 'Skor 45-69. Keseimbangan wajar antara kuota dan jumlah jurusan pesaing.',
  },
  KETAT: {
    tier: 'KETAT',
    label: 'Ketat',
    shortLabel: 'Ketat',
    color: '#b45309',
    softBg: '#fffbeb',
    tagClass: 'tag-warn',
    description: 'Skor 25-44. Kuota terbatas atau cukup banyak jurusan lain yang bisa melamar.',
  },
  SANGAT_KETAT: {
    tier: 'SANGAT_KETAT',
    label: 'Sangat ketat',
    shortLabel: 'Sgt ketat',
    color: '#b91c1c',
    softBg: '#fef2f2',
    tagClass: 'tag-err',
    description: 'Skor 0-24. Kuota sangat kecil (1-3 kursi) atau diperebutkan puluhan jurusan.',
  },
};

export function formatMillionsRupiah(amount: number | null): string {
  if (!amount || amount <= 0) return '–';
  const jt = amount / 1_000_000;
  return `Rp ${jt.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 2 })} jt`;
}

export function formatCompactId(n: number): string {
  return n.toLocaleString('id-ID');
}

export function formatDecimalId(n: number, maxFractionDigits = 2): string {
  return n.toLocaleString('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

const ID_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function formatUpdatedDateId(isoOrDisplay: string): string {
  const isoMatch = isoOrDisplay.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (isoMatch) {
    const [, year, monthStr, dayStr, hour, minute] = isoMatch;
    const monthIdx = Number(monthStr) - 1;
    const day = Number(dayStr);
    const monthName = ID_MONTHS_SHORT[monthIdx] ?? monthStr;
    return `${day} ${monthName} ${year}, ${hour}.${minute} WIB`;
  }
  return isoOrDisplay
    .replace(/\bDec\b/g, 'Des')
    .replace(/\bMay\b/g, 'Mei')
    .replace(/\bAug\b/g, 'Agu')
    .replace(/\bOct\b/g, 'Okt');
}

export function getShortEventLabel(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('nasional')) return 'CASN Nasional';
  if (lower.includes('guru agama')) return 'Guru Agama SR';
  if (lower.includes('sekolah rakyat')) return 'Sekolah Rakyat';
  return name.replace(/^Seleksi\s+/i, '').replace(/\s+2026$/, '');
}

export function computeDaysUntilCutoff(cutoffIso: string, now = new Date()): number {
  const cutoff = new Date(`${cutoffIso}T23:59:59+07:00`);
  const diffMs = cutoff.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / 86_400_000));
}

export function computePersonalMajorReport(
  items: SscasnFormationRecord[],
  majorQuery: string
): PersonalMajorReport | null {
  const q = majorQuery.trim();
  if (!q) return null;
  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return null;

  const matched = items.filter((item) => {
    const pendLower = item.pendidikan.toLowerCase();
    return tokens.every((t) => pendLower.includes(t));
  });

  if (matched.length === 0) {
    return {
      query: q,
      matchedFormations: 0,
      totalQuota: 0,
      avgCompetingMajors: 0,
      avgOpportunityScore: 0,
      salaryMin: null,
      salaryMax: null,
      tierCounts: { PELUANG_TINGGI: 0, SEDANG: 0, KETAT: 0, SANGAT_KETAT: 0 },
      topRecommendations: [],
    };
  }

  let totalQuota = 0;
  let sumCompeting = 0;
  let sumScore = 0;
  let minSal = Infinity;
  let maxSal = 0;
  const tierCounts: Record<OpportunityTier, number> = {
    PELUANG_TINGGI: 0,
    SEDANG: 0,
    KETAT: 0,
    SANGAT_KETAT: 0,
  };

  for (const item of matched) {
    totalQuota += item.alokasi;
    sumCompeting += item.competingMajorsCount;
    sumScore += item.opportunityScore;
    tierCounts[item.opportunityTier] += 1;
    if (item.gajiMin && item.gajiMin < minSal) minSal = item.gajiMin;
    if (item.gajiMax && item.gajiMax > maxSal) maxSal = item.gajiMax;
  }

  // Pick top 3 distinct (instansi, jabatan) recommendations with highest opportunity score
  const sorted = [...matched].sort(
    (a, b) =>
      b.opportunityScore - a.opportunityScore ||
      b.alokasi - a.alokasi ||
      (b.gajiMax ?? 0) - (a.gajiMax ?? 0)
  );
  const topRecommendations: SscasnFormationRecord[] = [];
  const seen = new Set<string>();
  for (const rec of sorted) {
    const key = `${rec.instansi}::${rec.jabatan}`;
    if (seen.has(key)) continue;
    seen.add(key);
    topRecommendations.push(rec);
    if (topRecommendations.length >= 3) break;
  }

  return {
    query: q,
    matchedFormations: matched.length,
    totalQuota,
    avgCompetingMajors: Math.round((sumCompeting / matched.length) * 10) / 10,
    avgOpportunityScore: Math.round((sumScore / matched.length) * 10) / 10,
    salaryMin: Number.isFinite(minSal) ? minSal : null,
    salaryMax: maxSal > 0 ? maxSal : null,
    tierCounts,
    topRecommendations,
  };
}

let cachedInsights: SscasnInsightsBundle | null = null;

export async function loadSscasnInsightsBundle(
  url = '/data-formasi/insights.json',
  forceReload = false
): Promise<SscasnInsightsBundle | null> {
  if (cachedInsights && !forceReload) return cachedInsights;
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const raw = (await res.json()) as SscasnInsightsBundle;
    if (!raw || typeof raw !== 'object' || !raw.byEvent) return null;
    cachedInsights = raw;
    return raw;
  } catch {
    return null;
  }
}
