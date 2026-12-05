export type BknCompetitionTier = 'SANGAT_KETAT' | 'KETAT_SEDANG' | 'LONGGAR';

export interface BknAgencyRaw {
  name: string;
  shortName: string;
  seats: number;
  applicantsPrev: number;
  applicantsNow: number;
  submitted: number;
}

export interface BknStatsBundle {
  releasedAt: string;
  releasedLabel: string;
  previousAt: string;
  previousLabel: string;
  source: string;
  disclaimer: string;
  agencies: BknAgencyRaw[];
}

export interface BknAgencyEnriched extends BknAgencyRaw {
  normalizedKey: string;
  unsubmitted: number;
  submittedPct: number;
  ratio: number; // applicantsNow / seats
  growth: number; // applicantsNow - applicantsPrev
  growthPct: number; // percentage vs applicantsPrev
  tier: BknCompetitionTier;
}

export interface BknNationalSummary {
  agencyCount: number;
  totalSeats: number;
  totalApplicantsPrev: number;
  totalApplicants: number;
  totalSubmitted: number;
  totalUnsubmitted: number;
  submittedPct: number;
  totalGrowth: number;
  totalGrowthPct: number;
  avgRatio: number;
}

export const BKN_TIER_META: Record<
  BknCompetitionTier,
  { label: string; shortLabel: string; tone: 'err' | 'warn' | 'pass'; barColor: string }
> = {
  SANGAT_KETAT: {
    label: 'Sangat Ketat',
    shortLabel: 'Sangat ketat',
    tone: 'err',
    barColor: '#DC2626',
  },
  KETAT_SEDANG: {
    label: 'Ketat–Sedang',
    shortLabel: 'Sedang',
    tone: 'warn',
    barColor: '#D97706',
  },
  LONGGAR: {
    label: 'Peluang Longgar',
    shortLabel: 'Longgar',
    tone: 'pass',
    barColor: '#059669',
  },
};

export const DEFAULT_BKN_STATS_URL = '/data-formasi/bkn-stats.json';

export function normalizeAgencyKey(name: string): string {
  return (name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function classifyBknRatioTier(ratio: number): BknCompetitionTier {
  if (ratio > 20) return 'SANGAT_KETAT';
  if (ratio >= 5) return 'KETAT_SEDANG';
  return 'LONGGAR';
}

export function formatBknRatio(ratio: number): string {
  if (!Number.isFinite(ratio) || ratio <= 0) return '0';
  if (ratio >= 10) return String(Math.round(ratio));
  const rounded = Math.round(ratio * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace('.', ',');
}

export function formatBknInt(n: number): string {
  return Math.round(n).toLocaleString('id-ID');
}

export function formatBknPct(pct: number): string {
  return `${pct.toFixed(1).replace('.', ',')}%`;
}

export function parseBknStatsPayload(raw: unknown): BknStatsBundle | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.agencies) || obj.agencies.length === 0) return null;

  const agencies: BknAgencyRaw[] = [];
  for (const item of obj.agencies) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Record<string, unknown>;
    const name = String(r.name ?? '').trim();
    if (!name) continue;
    const shortName = String(r.shortName ?? name).trim() || name;
    const seats = Math.max(1, Number(r.seats) || 0);
    const applicantsPrev = Math.max(0, Number(r.applicantsPrev) || 0);
    const applicantsNow = Math.max(0, Number(r.applicantsNow) || 0);
    const submitted = Math.max(0, Math.min(applicantsNow, Number(r.submitted) || 0));
    agencies.push({ name, shortName, seats, applicantsPrev, applicantsNow, submitted });
  }

  if (agencies.length === 0) return null;

  return {
    releasedAt: String(obj.releasedAt ?? ''),
    releasedLabel: String(obj.releasedLabel ?? 'Rilis BKN Terbaru'),
    previousAt: String(obj.previousAt ?? ''),
    previousLabel: String(obj.previousLabel ?? 'Periode Sebelumnya'),
    source: String(obj.source ?? 'BKN (@BKNgoid)'),
    disclaimer: String(
      obj.disclaimer ??
        'Pelamar = sudah memilih formasi, Submit = pendaftaran selesai. Angka bersifat per instansi.'
    ),
    agencies,
  };
}

export function enrichBknAgencyRows(bundle: BknStatsBundle): BknAgencyEnriched[] {
  return bundle.agencies.map((a) => {
    const unsubmitted = Math.max(0, a.applicantsNow - a.submitted);
    const submittedPct = a.applicantsNow > 0 ? (a.submitted / a.applicantsNow) * 100 : 0;
    const ratio = a.seats > 0 ? a.applicantsNow / a.seats : 0;
    const growth = a.applicantsNow - a.applicantsPrev;
    const growthPct = a.applicantsPrev > 0 ? (growth / a.applicantsPrev) * 100 : 0;
    return {
      ...a,
      normalizedKey: normalizeAgencyKey(a.name),
      unsubmitted,
      submittedPct,
      ratio,
      growth,
      growthPct,
      tier: classifyBknRatioTier(ratio),
    };
  });
}

export function computeBknNationalSummary(bundle: BknStatsBundle): BknNationalSummary {
  let totalSeats = 0;
  let totalApplicantsPrev = 0;
  let totalApplicants = 0;
  let totalSubmitted = 0;

  for (const a of bundle.agencies) {
    totalSeats += a.seats;
    totalApplicantsPrev += a.applicantsPrev;
    totalApplicants += a.applicantsNow;
    totalSubmitted += a.submitted;
  }

  const totalUnsubmitted = Math.max(0, totalApplicants - totalSubmitted);
  const submittedPct = totalApplicants > 0 ? (totalSubmitted / totalApplicants) * 100 : 0;
  const totalGrowth = totalApplicants - totalApplicantsPrev;
  const totalGrowthPct = totalApplicantsPrev > 0 ? (totalGrowth / totalApplicantsPrev) * 100 : 0;
  const avgRatio = totalSeats > 0 ? totalApplicants / totalSeats : 0;

  return {
    agencyCount: bundle.agencies.length,
    totalSeats,
    totalApplicantsPrev,
    totalApplicants,
    totalSubmitted,
    totalUnsubmitted,
    submittedPct,
    totalGrowth,
    totalGrowthPct,
    avgRatio,
  };
}

export function buildBknAgencyLookup(
  rows: BknAgencyEnriched[]
): ReadonlyMap<string, BknAgencyEnriched> {
  const map = new Map<string, BknAgencyEnriched>();
  for (const row of rows) {
    map.set(row.normalizedKey, row);
    const shortKey = normalizeAgencyKey(row.shortName);
    if (shortKey && !map.has(shortKey)) {
      map.set(shortKey, row);
    }
  }
  return map;
}

export function findAgencyBknStat(
  lookup: ReadonlyMap<string, BknAgencyEnriched> | null | undefined,
  agencyName: string
): BknAgencyEnriched | null {
  if (!lookup || !agencyName) return null;
  const key = normalizeAgencyKey(agencyName);
  const exact = lookup.get(key);
  if (exact) return exact;
  // Handle slight wording differences (e.g., BKKBN long slash name or RI suffix)
  for (const [k, row] of lookup.entries()) {
    if (k.length >= 10 && (key.includes(k) || k.includes(key))) {
      return row;
    }
  }
  return null;
}

export function buildBknRatioMap(rows: BknAgencyEnriched[]): ReadonlyMap<string, number> {
  const map = new Map<string, number>();
  for (const row of rows) {
    map.set(row.normalizedKey, row.ratio);
  }
  return map;
}

const bknCache = new Map<string, BknStatsBundle>();

export async function loadBknApplicantStats(
  url = DEFAULT_BKN_STATS_URL,
  forceReload = false
): Promise<BknStatsBundle | null> {
  if (!forceReload && bknCache.has(url)) {
    return bknCache.get(url) ?? null;
  }
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') ?? '';
    if (!ct.includes('application/json') && !ct.includes('text/plain')) return null;
    const raw = await res.json();
    const parsed = parseBknStatsPayload(raw);
    if (!parsed) return null;
    bknCache.set(url, parsed);
    return parsed;
  } catch {
    return null;
  }
}
