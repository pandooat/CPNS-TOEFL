export interface SscasnFormationRecord {
  id: string;
  pengadaan: string; // e.g. 'CPNS'
  jenisFormasi: string; // e.g. 'UMUM', 'LULUSAN TERBAIK', 'PENYANDANG DISABILITAS'
  jabatan: string;
  instansi: string;
  unitKerja: string;
  jenjang: string; // 'SLTA' | 'D-III' | 'D-IV / S-1' | 'Profesi' | 'S-2' | 'S-3'
  pendidikan: string;
  alokasi: number;
  usiaMin: number;
  usiaMax: number;
  gajiMin: number | null;
  gajiMax: number | null;
  disabilitas: boolean;
  syarat?: string[];
  linkSscasn?: string;
}

export interface SscasnDatasetBundle {
  source: string;
  updatedAt: string;
  totalFormations: number;
  totalQuota: number;
  agencies: { name: string; count: number }[];
  educationLevels: string[];
  formationTypes: { name: string; count: number }[];
  items: SscasnFormationRecord[];
}

export interface SscasnFilterParams {
  query: string;
  educationLevel: string;
  agency: string;
  formationType: string;
  sortBy: 'relevant' | 'salary_desc' | 'quota_desc' | 'age_desc';
  onlyWithSalary: boolean;
  disabilityOnly: boolean;
  bookmarkedOnly: boolean;
  bookmarkedIds: ReadonlySet<string>;
}

const DEFAULT_DATASET_URL = '/data-formasi/formasi.json';

function normalizeEducationLevel(raw: string): string {
  const s = (raw || '').toUpperCase();
  if (/S-?3|DOKTOR/.test(s)) return 'S-3';
  if (/S-?2|MAGISTER/.test(s)) return 'S-2';
  if (/PROFESI|DOKTER|APOTEKER|NERS/.test(s)) return 'Profesi';
  if (/S-?1|D-?IV|D4|SARJANA/.test(s)) return 'D-IV / S-1';
  if (/D-?III|D3|DIPLOMA/.test(s)) return 'D-III';
  if (/SLTA|SMA|SMK|MA\b/.test(s)) return 'SLTA';
  return raw || 'D-IV / S-1';
}

function toNumberOrNull(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v) && v > 0) return Math.round(v);
  if (typeof v === 'string') {
    const cleaned = v.replace(/[^\d]/g, '');
    if (!cleaned) return null;
    const n = Number(cleaned);
    return Number.isFinite(n) && n > 0 ? n : null;
  }
  return null;
}

/**
 * Parses static SSCASN JSON into a normalized bundle.
 * Supports:
 * 1) Standard object format: { updatedAt, source, items: [...] }
 * 2) Plain JSON array of formation objects: [ { id, jabatan, instansi, ... } ]
 * 3) Compact dictionary-encoded SSCASN format: { updatedAt, instansi:[], pengadaan:[], jenis:[], jenjang:[], data:[...] }
 */
export function parseSscasnDatasetPayload(raw: unknown): SscasnDatasetBundle {
  let updatedAt = '2026-12-03';
  let source = 'SSCASN BKN 2026';
  let items: SscasnFormationRecord[] = [];

  if (Array.isArray(raw)) {
    items = raw.map((row, idx) => normalizePlainRow(row as Record<string, unknown>, idx));
  } else if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    if (typeof obj.updatedAt === 'string' && obj.updatedAt.trim()) updatedAt = obj.updatedAt.trim();
    if (typeof obj.updated_at === 'string' && obj.updated_at.trim()) updatedAt = obj.updated_at.trim();
    if (typeof obj.source === 'string' && obj.source.trim()) source = obj.source.trim();

    if (Array.isArray(obj.items)) {
      items = obj.items.map((row, idx) => normalizePlainRow(row as Record<string, unknown>, idx));
    } else if (Array.isArray(obj.data) && Array.isArray(obj.instansi)) {
      const instDict = obj.instansi as string[];
      const pengDict = Array.isArray(obj.pengadaan) ? (obj.pengadaan as string[]) : ['CPNS'];
      const jenisDict = Array.isArray(obj.jenis) ? (obj.jenis as string[]) : ['UMUM'];
      const jenjangDict = Array.isArray(obj.jenjang) ? (obj.jenjang as string[]) : [];

      items = (obj.data as unknown[]).map((entry, idx) => {
        if (Array.isArray(entry)) {
          // Compact tuple: [id, pengIdx, jenisIdx, jabatan, instIdx, unit, jenjangIdx, pend, alokasi, usiaMin, usiaMax, gajiMin, gajiMax, disabilitas]
          const jenjangVal =
            typeof entry[6] === 'number'
              ? (jenjangDict[entry[6]] ?? 'D-IV / S-1')
              : String(entry[6] ?? '');
          const pend = String(entry[7] ?? '');
          return {
            id: String(entry[0] ?? `sscasn-${idx + 1}`),
            pengadaan: pengDict[Number(entry[1]) || 0] ?? 'CPNS',
            jenisFormasi: jenisDict[Number(entry[2]) || 0] ?? 'UMUM',
            jabatan: String(entry[3] ?? 'Jabatan Fungsional'),
            instansi: instDict[Number(entry[4]) || 0] ?? 'Instansi Pusat',
            unitKerja: String(entry[5] ?? 'Unit Pusat'),
            jenjang: normalizeEducationLevel(jenjangVal || pend),
            pendidikan: pend || jenjangVal,
            alokasi: Math.max(1, Number(entry[8]) || 1),
            usiaMin: Number(entry[9]) || 18,
            usiaMax: Number(entry[10]) || 35,
            gajiMin: toNumberOrNull(entry[11]),
            gajiMax: toNumberOrNull(entry[12]),
            disabilitas: Boolean(entry[13]),
          };
        }
        return normalizePlainRow(entry as Record<string, unknown>, idx);
      });
    }
  }

  const agencyMap = new Map<string, number>();
  const typeMap = new Map<string, number>();
  const eduSet = new Set<string>();
  let totalQuota = 0;

  for (const item of items) {
    totalQuota += item.alokasi;
    agencyMap.set(item.instansi, (agencyMap.get(item.instansi) ?? 0) + 1);
    typeMap.set(item.jenisFormasi, (typeMap.get(item.jenisFormasi) ?? 0) + 1);
    eduSet.add(item.jenjang);
  }

  const eduOrder = ['SLTA', 'D-III', 'D-IV / S-1', 'Profesi', 'S-2', 'S-3'];
  const educationLevels = Array.from(eduSet).sort(
    (a, b) => (eduOrder.indexOf(a) === -1 ? 99 : eduOrder.indexOf(a)) - (eduOrder.indexOf(b) === -1 ? 99 : eduOrder.indexOf(b))
  );

  return {
    source,
    updatedAt,
    totalFormations: items.length,
    totalQuota,
    agencies: Array.from(agencyMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name, 'id')),
    educationLevels,
    formationTypes: Array.from(typeMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    items,
  };
}

function normalizePlainRow(row: Record<string, unknown>, idx: number): SscasnFormationRecord {
  const pend = String(row.pendidikan ?? row.education ?? row.jurusan ?? 'D-IV / S-1').trim();
  const jenjangRaw = String(row.jenjang ?? row.educationLevel ?? pend).trim();
  const jenis = String(row.jenisFormasi ?? row.jenis_formasi ?? row.jenis ?? 'UMUM').trim().toUpperCase();
  return {
    id: String(row.id ?? row.kunci ?? `sscasn-${idx + 1}`),
    pengadaan: String(row.pengadaan ?? 'CPNS').trim().toUpperCase(),
    jenisFormasi: jenis,
    jabatan: String(row.jabatan ?? row.roleTitle ?? 'Jabatan CPNS').trim(),
    instansi: String(row.instansi ?? row.agency ?? 'Instansi Pemerintah').trim(),
    unitKerja: String(row.unitKerja ?? row.unit_kerja ?? row.lokasi ?? 'Unit Penempatan').trim(),
    jenjang: normalizeEducationLevel(jenjangRaw),
    pendidikan: pend,
    alokasi: Math.max(1, Number(row.alokasi ?? row.jumlah ?? row.quota ?? 1) || 1),
    usiaMin: Number(row.usiaMin ?? row.usia_min ?? 18) || 18,
    usiaMax: Number(row.usiaMax ?? row.usia_max ?? 35) || 35,
    gajiMin: toNumberOrNull(row.gajiMin ?? row.gaji_min),
    gajiMax: toNumberOrNull(row.gajiMax ?? row.gaji_max),
    disabilitas: Boolean(row.disabilitas ?? jenis.includes('DISABILITAS')),
    syarat: Array.isArray(row.syarat)
      ? row.syarat.filter((x): x is string => typeof x === 'string')
      : undefined,
    linkSscasn: typeof row.linkSscasn === 'string' ? row.linkSscasn : undefined,
  };
}

let cachedBundle: SscasnDatasetBundle | null = null;

export async function loadSscasnStaticDataset(
  url = DEFAULT_DATASET_URL,
  forceReload = false
): Promise<SscasnDatasetBundle | null> {
  if (cachedBundle && !forceReload) return cachedBundle;
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') ?? '';
    if (!ct.includes('application/json') && !ct.includes('text/plain')) return null;
    const raw = await res.json();
    const bundle = parseSscasnDatasetPayload(raw);
    if (bundle.items.length === 0) return null;
    cachedBundle = bundle;
    return bundle;
  } catch {
    return null;
  }
}

export function filterAndSortSscasnFormations(
  items: SscasnFormationRecord[],
  params: SscasnFilterParams
): SscasnFormationRecord[] {
  const q = params.query.trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  const filtered = items.filter((item) => {
    if (params.educationLevel && item.jenjang !== params.educationLevel) return false;
    if (params.agency && item.instansi !== params.agency) return false;
    if (params.formationType && item.jenisFormasi !== params.formationType) return false;
    if (params.onlyWithSalary && !item.gajiMin && !item.gajiMax) return false;
    if (params.disabilityOnly && !item.disabilitas) return false;
    if (params.bookmarkedOnly && !params.bookmarkedIds.has(item.id)) return false;

    if (tokens.length > 0) {
      const hay = `${item.jabatan} ${item.instansi} ${item.unitKerja} ${item.pendidikan} ${item.jenjang}`.toLowerCase();
      for (const t of tokens) {
        if (!hay.includes(t)) return false;
      }
    }
    return true;
  });

  if (params.sortBy === 'salary_desc') {
    return [...filtered].sort(
      (a, b) => (b.gajiMax ?? b.gajiMin ?? 0) - (a.gajiMax ?? a.gajiMin ?? 0)
    );
  }
  if (params.sortBy === 'quota_desc') {
    return [...filtered].sort((a, b) => b.alokasi - a.alokasi);
  }
  if (params.sortBy === 'age_desc') {
    return [...filtered].sort((a, b) => b.usiaMax - a.usiaMax);
  }
  return filtered;
}

export function formatRupiahShort(amount: number | null): string {
  if (!amount || amount <= 0) return '–';
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
