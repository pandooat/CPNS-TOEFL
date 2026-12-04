import {
  getFormationSeatRatio,
  splitUniqueMajors,
  type OpportunityTier,
  type SscasnFormationRecord,
} from './sscasnFormationLoader';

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

export type MajorBreadthLabel = 'Sangat luas' | 'Luas' | 'Terbatas' | 'Sempit';
export type MajorPathwayFilter = '' | 'UMUM' | 'CUMLAUDE' | 'DISABILITAS' | 'PAPUA';
export type MajorRecommendSort = 'ratio' | 'opportunity' | 'salary';

export interface MajorProfileFilter {
  educationLevel: string;
  applicantAge: number | null;
  pathway: MajorPathwayFilter;
  noStrOnly: boolean;
}

export const DEFAULT_MAJOR_PROFILE: MajorProfileFilter = {
  educationLevel: '',
  applicantAge: null,
  pathway: '',
  noStrOnly: false,
};

export interface MajorVariantSummary {
  major: string;
  primaryLevel: string;
  formations: number;
  totalQuota: number;
  totalJatahKursi: number;
  bestRatio: number;
  agencyCount: number;
  topAgencies: string[];
  exclusiveCount: number;
  exclusiveQuota: number;
  rankInLevel: number;
  totalInLevel: number;
  topPct: number;
  breadth: MajorBreadthLabel;
  specialQuotas: { cumlaude: number; disabilitas: number; papua: number };
  salaryMin: number | null;
  salaryMax: number | null;
}

export interface PersonalMajorReport {
  query: string;
  exactMajor: string | null;
  matchedFormations: number;
  totalQuota: number;
  totalJatahKursi: number;
  bestRatio: number;
  agencyCount: number;
  exclusiveCount: number;
  exclusiveQuota: number;
  breadth: MajorBreadthLabel;
  rankInLevel: number | null;
  totalInLevel: number | null;
  topPct: number | null;
  specialQuotas: { cumlaude: number; disabilitas: number; papua: number };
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

export function matchesMajorPathway(
  item: Pick<SscasnFormationRecord, 'jenisFormasi' | 'disabilitas'>,
  pathway: MajorPathwayFilter
): boolean {
  if (!pathway) return true;
  const jf = (item.jenisFormasi || '').toUpperCase();
  if (pathway === 'UMUM') return jf === 'UMUM';
  if (pathway === 'CUMLAUDE') return jf.includes('TERBAIK') || jf.includes('CUMLAUDE');
  if (pathway === 'DISABILITAS') return Boolean(item.disabilitas) || jf.includes('DISABILITAS');
  if (pathway === 'PAPUA') return jf.includes('PAPUA');
  return true;
}

export function filterItemsByMajorProfile(
  items: SscasnFormationRecord[],
  profile?: Partial<MajorProfileFilter>
): SscasnFormationRecord[] {
  if (!profile) return items;
  const edu = profile.educationLevel?.trim() ?? '';
  const age =
    typeof profile.applicantAge === 'number' && Number.isFinite(profile.applicantAge) && profile.applicantAge > 0
      ? profile.applicantAge
      : null;
  const pathway = profile.pathway ?? '';
  const noStrOnly = Boolean(profile.noStrOnly);
  if (!edu && age === null && !pathway && !noStrOnly) return items;

  return items.filter((item) => {
    if (edu && item.jenjang !== edu) return false;
    if (age !== null && (age < item.usiaMin || age > item.usiaMax)) return false;
    if (pathway && !matchesMajorPathway(item, pathway)) return false;
    if (noStrOnly && item.butuhStr) return false;
    return true;
  });
}

export function classifyMajorBreadth(formations: number, agencyCount: number): MajorBreadthLabel {
  if (formations >= 40 || agencyCount >= 8) return 'Sangat luas';
  if (formations >= 12 || agencyCount >= 4) return 'Luas';
  if (formations >= 4) return 'Terbatas';
  return 'Sempit';
}

export function buildMajorVariantIndex(
  items: SscasnFormationRecord[],
  profile?: Partial<MajorProfileFilter>
): MajorVariantSummary[] {
  const scoped = filterItemsByMajorProfile(items, profile);
  type Acc = {
    major: string;
    formations: number;
    totalQuota: number;
    totalJatahKursi: number;
    bestRatio: number;
    agencies: Map<string, number>;
    levels: Map<string, number>;
    exclusiveCount: number;
    exclusiveQuota: number;
    cumlaude: number;
    disabilitas: number;
    papua: number;
    salaryMin: number;
    salaryMax: number;
  };

  const map = new Map<string, Acc>();
  for (const item of scoped) {
    const majors = splitUniqueMajors(item.pendidikan);
    if (majors.length === 0) continue;
    const ratio = getFormationSeatRatio(item);
    const isExclusive = item.competingMajorsCount <= 3;
    const jf = (item.jenisFormasi || '').toUpperCase();
    const isCumlaude = jf.includes('TERBAIK') || jf.includes('CUMLAUDE');
    const isDisab = jf.includes('DISABILITAS');
    const isPapua = jf.includes('PAPUA');

    for (const mName of majors) {
      const key = mName.toUpperCase();
      let acc = map.get(key);
      if (!acc) {
        acc = {
          major: mName,
          formations: 0,
          totalQuota: 0,
          totalJatahKursi: 0,
          bestRatio: 0,
          agencies: new Map(),
          levels: new Map(),
          exclusiveCount: 0,
          exclusiveQuota: 0,
          cumlaude: 0,
          disabilitas: 0,
          papua: 0,
          salaryMin: Infinity,
          salaryMax: 0,
        };
        map.set(key, acc);
      }
      acc.formations += 1;
      acc.totalQuota += item.alokasi;
      acc.totalJatahKursi += ratio;
      if (ratio > acc.bestRatio) acc.bestRatio = ratio;
      acc.agencies.set(item.instansi, (acc.agencies.get(item.instansi) ?? 0) + 1);
      acc.levels.set(item.jenjang, (acc.levels.get(item.jenjang) ?? 0) + 1);
      if (isExclusive) {
        acc.exclusiveCount += 1;
        acc.exclusiveQuota += item.alokasi;
      }
      if (isCumlaude) acc.cumlaude += item.alokasi;
      if (isDisab) acc.disabilitas += item.alokasi;
      if (isPapua) acc.papua += item.alokasi;
      if (item.gajiMin && item.gajiMin < acc.salaryMin) acc.salaryMin = item.gajiMin;
      if (item.gajiMax && item.gajiMax > acc.salaryMax) acc.salaryMax = item.gajiMax;
    }
  }

  const summaries: MajorVariantSummary[] = [];
  for (const acc of map.values()) {
    let primaryLevel = 'D-IV / S-1';
    let bestLvlCount = -1;
    for (const [lvl, cnt] of acc.levels.entries()) {
      if (cnt > bestLvlCount) {
        bestLvlCount = cnt;
        primaryLevel = lvl;
      }
    }
    const topAgencies = Array.from(acc.agencies.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name]) => name);

    summaries.push({
      major: acc.major,
      primaryLevel,
      formations: acc.formations,
      totalQuota: acc.totalQuota,
      totalJatahKursi: Math.round(acc.totalJatahKursi * 10) / 10,
      bestRatio: Math.round(acc.bestRatio * 10) / 10,
      agencyCount: acc.agencies.size,
      topAgencies,
      exclusiveCount: acc.exclusiveCount,
      exclusiveQuota: acc.exclusiveQuota,
      rankInLevel: 1,
      totalInLevel: 1,
      topPct: 100,
      breadth: classifyMajorBreadth(acc.formations, acc.agencies.size),
      specialQuotas: {
        cumlaude: acc.cumlaude,
        disabilitas: acc.disabilitas,
        papua: acc.papua,
      },
      salaryMin: Number.isFinite(acc.salaryMin) ? acc.salaryMin : null,
      salaryMax: acc.salaryMax > 0 ? acc.salaryMax : null,
    });
  }

  // Rank within each education level by totalJatahKursi desc
  const byLevel = new Map<string, MajorVariantSummary[]>();
  for (const s of summaries) {
    const arr = byLevel.get(s.primaryLevel) ?? [];
    arr.push(s);
    byLevel.set(s.primaryLevel, arr);
  }
  for (const arr of byLevel.values()) {
    arr.sort(
      (a, b) =>
        b.totalJatahKursi - a.totalJatahKursi ||
        b.formations - a.formations ||
        b.totalQuota - a.totalQuota
    );
    const total = arr.length;
    arr.forEach((s, idx) => {
      s.rankInLevel = idx + 1;
      s.totalInLevel = total;
      s.topPct = Math.max(1, Math.ceil(((idx + 1) / total) * 100));
    });
  }

  return summaries.sort(
    (a, b) => b.totalJatahKursi - a.totalJatahKursi || b.formations - a.formations
  );
}

export function findMatchingMajorVariants(
  index: MajorVariantSummary[],
  query: string
): MajorVariantSummary[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const matched = index.filter((v) => {
    const lower = v.major.toLowerCase();
    return tokens.every((t) => lower.includes(t));
  });

  return matched.sort((a, b) => {
    const al = a.major.toLowerCase();
    const bl = b.major.toLowerCase();
    const aExact = al === q ? 1 : 0;
    const bExact = bl === q ? 1 : 0;
    if (aExact !== bExact) return bExact - aExact;
    return b.totalJatahKursi - a.totalJatahKursi || b.formations - a.formations;
  });
}

export function computePersonalMajorReport(
  items: SscasnFormationRecord[],
  majorQuery: string,
  options?: {
    profile?: Partial<MajorProfileFilter>;
    exactMajor?: string | null;
    sortMode?: MajorRecommendSort;
    variantIndex?: MajorVariantSummary[];
    maxRecommendations?: number;
  }
): PersonalMajorReport | null {
  const q = majorQuery.trim();
  const exactMajor = options?.exactMajor?.trim() || null;
  if (!q && !exactMajor) return null;

  const scoped = filterItemsByMajorProfile(items, options?.profile);
  const exactKey = exactMajor ? exactMajor.toUpperCase() : null;
  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);

  const matched = scoped.filter((item) => {
    if (exactKey) {
      return splitUniqueMajors(item.pendidikan).some((m) => m.toUpperCase() === exactKey);
    }
    const pendLower = item.pendidikan.toLowerCase();
    return tokens.every((t) => pendLower.includes(t));
  });

  const matchedVariant =
    exactKey && options?.variantIndex
      ? options.variantIndex.find((v) => v.major.toUpperCase() === exactKey) ?? null
      : null;

  if (matched.length === 0) {
    return {
      query: exactMajor ?? q,
      exactMajor,
      matchedFormations: 0,
      totalQuota: 0,
      totalJatahKursi: 0,
      bestRatio: 0,
      agencyCount: 0,
      exclusiveCount: 0,
      exclusiveQuota: 0,
      breadth: 'Sempit',
      rankInLevel: matchedVariant?.rankInLevel ?? null,
      totalInLevel: matchedVariant?.totalInLevel ?? null,
      topPct: matchedVariant?.topPct ?? null,
      specialQuotas: { cumlaude: 0, disabilitas: 0, papua: 0 },
      avgCompetingMajors: 0,
      avgOpportunityScore: 0,
      salaryMin: null,
      salaryMax: null,
      tierCounts: { PELUANG_TINGGI: 0, SEDANG: 0, KETAT: 0, SANGAT_KETAT: 0 },
      topRecommendations: [],
    };
  }

  let totalQuota = 0;
  let totalJatahKursi = 0;
  let bestRatio = 0;
  let exclusiveCount = 0;
  let exclusiveQuota = 0;
  let cumlaude = 0;
  let disabilitas = 0;
  let papua = 0;
  let sumCompeting = 0;
  let sumScore = 0;
  let minSal = Infinity;
  let maxSal = 0;
  const agencies = new Set<string>();
  const tierCounts: Record<OpportunityTier, number> = {
    PELUANG_TINGGI: 0,
    SEDANG: 0,
    KETAT: 0,
    SANGAT_KETAT: 0,
  };

  for (const item of matched) {
    const ratio = getFormationSeatRatio(item);
    totalQuota += item.alokasi;
    totalJatahKursi += ratio;
    if (ratio > bestRatio) bestRatio = ratio;
    agencies.add(item.instansi);
    if (item.competingMajorsCount <= 3) {
      exclusiveCount += 1;
      exclusiveQuota += item.alokasi;
    }
    const jf = (item.jenisFormasi || '').toUpperCase();
    if (jf.includes('TERBAIK') || jf.includes('CUMLAUDE')) cumlaude += item.alokasi;
    if (jf.includes('DISABILITAS')) disabilitas += item.alokasi;
    if (jf.includes('PAPUA')) papua += item.alokasi;

    sumCompeting += item.competingMajorsCount;
    sumScore += item.opportunityScore;
    tierCounts[item.opportunityTier] += 1;
    if (item.gajiMin && item.gajiMin < minSal) minSal = item.gajiMin;
    if (item.gajiMax && item.gajiMax > maxSal) maxSal = item.gajiMax;
  }

  const sortMode = options?.sortMode ?? 'opportunity';
  const maxRecs = options?.maxRecommendations ?? 6;
  const sorted = [...matched].sort((a, b) => {
    if (sortMode === 'ratio') {
      return (
        getFormationSeatRatio(b) - getFormationSeatRatio(a) ||
        b.alokasi - a.alokasi ||
        b.opportunityScore - a.opportunityScore
      );
    }
    if (sortMode === 'salary') {
      return (
        (b.gajiMax ?? b.gajiMin ?? 0) - (a.gajiMax ?? a.gajiMin ?? 0) ||
        getFormationSeatRatio(b) - getFormationSeatRatio(a)
      );
    }
    return (
      b.opportunityScore - a.opportunityScore ||
      b.alokasi - a.alokasi ||
      (b.gajiMax ?? 0) - (a.gajiMax ?? 0)
    );
  });

  const topRecommendations: SscasnFormationRecord[] = [];
  const seen = new Set<string>();
  for (const rec of sorted) {
    const key = `${rec.instansi}::${rec.jabatan}`;
    if (seen.has(key)) continue;
    seen.add(key);
    topRecommendations.push(rec);
    if (topRecommendations.length >= maxRecs) break;
  }

  return {
    query: exactMajor ?? q,
    exactMajor,
    matchedFormations: matched.length,
    totalQuota,
    totalJatahKursi: Math.round(totalJatahKursi * 10) / 10,
    bestRatio: Math.round(bestRatio * 10) / 10,
    agencyCount: agencies.size,
    exclusiveCount,
    exclusiveQuota,
    breadth: classifyMajorBreadth(matched.length, agencies.size),
    rankInLevel: matchedVariant?.rankInLevel ?? null,
    totalInLevel: matchedVariant?.totalInLevel ?? null,
    topPct: matchedVariant?.topPct ?? null,
    specialQuotas: { cumlaude, disabilitas, papua },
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
