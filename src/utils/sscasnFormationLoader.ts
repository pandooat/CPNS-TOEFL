import {
  TUKIN_TIER_META,
  getAgencyTukin,
  type AgencyTukinTier,
} from '../data/agencyIcons';

export type OpportunityTier = 'PELUANG_TINGGI' | 'SEDANG' | 'KETAT' | 'SANGAT_KETAT';

export interface SscasnFormationRecord {
  id: string;
  pengadaan: string; // e.g. 'CPNS', 'PPPK GURU', 'PPPK TEKNIS'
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
  competingMajorsCount: number;
  opportunityScore: number;
  opportunityTier: OpportunityTier;
  butuhStr: boolean;
  submitBkn: number | null;
  syarat?: string[];
  linkSscasn?: string;
}

export interface SscasnDatasetBundle {
  source: string;
  eventId?: string;
  eventName?: string;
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
  exactMajor?: string;
  educationLevel: string;
  agency: string;
  agencyCategory?: '' | 'kementerian' | 'lembaga';
  tukinTier?: '' | AgencyTukinTier;
  formationType: string;
  opportunityTier?: '' | OpportunityTier;
  applicantAge?: number | null;
  province?: string;
  locationQuery?: string;
  sortBy:
    | 'relevant'
    | 'ratio_desc'
    | 'salary_desc'
    | 'quota_desc'
    | 'age_desc'
    | 'opportunity_desc'
    | 'majors_asc'
    | 'bkn_ratio_asc'
    | 'bkn_ratio_desc'
    | 'tukin_desc';
  bknRatioByAgency?: ReadonlyMap<string, number>;
  onlyWithSalary: boolean;
  disabilityOnly: boolean;
  butuhStrOnly?: boolean;
  noStrOnly?: boolean;
  noToeflOnly?: boolean;
  bookmarkedOnly: boolean;
  bookmarkedIds: ReadonlySet<string>;
}

const DEFAULT_DATASET_URL = '/data-formasi/formasi.json';
const DEFAULT_TIERS: OpportunityTier[] = ['PELUANG_TINGGI', 'SEDANG', 'KETAT', 'SANGAT_KETAT'];

function normalizeEducationLevel(raw: string): string {
  const s = (raw || '').toUpperCase();
  if (/S-?3|DOKTOR|SUBSPESIALIS/.test(s)) return 'S-3';
  if (/S-?2|MAGISTER/.test(s)) return 'S-2';
  if (/PROFESI|DOKTER|APOTEKER|NERS/.test(s)) return 'Profesi';
  if (/S-?1|D-?IV|D4|DIPLOMA IV/.test(s)) return 'D-IV / S-1';
  if (/D-?III|D3|DIPLOMA III|SARJANA MUDA/.test(s)) return 'D-III';
  if (/SARJANA/.test(s)) return 'D-IV / S-1';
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

function toNonNegIntOrNull(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v) && v >= 0) return Math.round(v);
  return null;
}

export function splitUniqueMajors(pendidikan: string): string[] {
  if (!pendidikan) return [];
  const seen = new Set<string>();
  const list: string[] = [];
  for (const part of pendidikan.split('|')) {
    const trimmed = part.trim();
    const key = trimmed.toUpperCase();
    if (key && !seen.has(key)) {
      seen.add(key);
      list.push(trimmed);
    }
  }
  return list;
}

export function countUniqueMajors(pendidikan: string): number {
  return Math.max(1, splitUniqueMajors(pendidikan).length);
}

export function getFormationSeatRatio(
  item: Pick<SscasnFormationRecord, 'alokasi' | 'competingMajorsCount'>
): number {
  return item.alokasi / Math.max(1, item.competingMajorsCount);
}

export interface MajorOptionSummary {
  name: string;
  count: number;
  quota: number;
}

export function extractMajorOptions(items: SscasnFormationRecord[]): MajorOptionSummary[] {
  const map = new Map<string, MajorOptionSummary>();
  for (const item of items) {
    for (const raw of splitUniqueMajors(item.pendidikan)) {
      const key = raw.toUpperCase();
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
        existing.quota += item.alokasi;
      } else {
        map.set(key, { name: raw, count: 1, quota: item.alokasi });
      }
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => b.count - a.count || b.quota - a.quota || a.name.localeCompare(b.name, 'id')
  );
}

export type MajorDensityTier = 'sedikit' | 'sedang' | 'ramai';

export function getMajorDensityTier(count: number): {
  tier: MajorDensityTier;
  label: string;
} {
  if (count <= 3) return { tier: 'sedikit', label: 'Sedikit' };
  if (count <= 10) return { tier: 'sedang', label: 'Sedang' };
  return { tier: 'ramai', label: 'Ramai' };
}

const PRESERVED_ACRONYMS = new Set([
  'S-1', 'S-2', 'S-3', 'D-I', 'D-II', 'D-III', 'D-IV', 'D1', 'D2', 'D3', 'D4',
  'SLTA', 'SLTP', 'SMA', 'SMK', 'MA', 'MAN', 'STM', 'SMEA', 'SPK', 'SAA',
  'RI', 'TI', 'IT', 'TIK', 'SDM', 'UPT', 'KPPG', 'BPKP', 'BPK', 'BPS', 'BGN',
  'BIN', 'BSSN', 'KKP', 'HAM', 'BKKBN', 'CPNS', 'PPPK', 'ASN', 'PNS', 'STR',
  'TOEFL', 'IELTS', 'SKCK', 'DRH', 'BMI', 'POLRI', 'TNI', 'RSUD', 'RSUP',
  'PAUD', 'PGSD', 'PGMI', 'BK', 'BKN', 'KUA', 'KPPN', 'DJBC', 'DJP', 'DJPB',
  'DJKN', 'LPNK', 'BUMN', 'GIS', 'SIG', 'SIM', 'AI', 'UI', 'UX', 'QA', 'HR',
  'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'SKM', 'SH', 'SE', 'ST', 'SP', 'SI', 'APT', 'DR', 'DRG',
]);

const LOWERCASE_CONNECTORS = new Set([
  'dan', 'atau', 'di', 'ke', 'dari', 'pada', 'untuk', 'yang', 'dengan', 'serta', 'dalam', 'terhadap',
]);

export function formatSscasnDisplayLabel(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  const letters = trimmed.replace(/[^A-Za-z]/g, '');
  if (!letters) return trimmed;
  const upperCount = (letters.match(/[A-Z]/g) ?? []).length;
  // Only normalize predominantly uppercase SSCASN strings; preserve already mixed-case labels
  if (upperCount / letters.length < 0.72) return trimmed;

  const words = trimmed.split(/\s+/);
  return words
    .map((word, idx) =>
      word
        .split(/(\/|\(|\)|,|&)/)
        .map((seg) => {
          if (!seg || /^(\/|\(|\)|,|&)$/.test(seg)) return seg;
          const upper = seg.toUpperCase();
          if (PRESERVED_ACRONYMS.has(upper)) return upper;
          // Handle degree prefixes like S-1, D-IV, D-III attached with punctuation
          if (/^[SD]-?(?:I{1,3}|IV|[1-4])$/i.test(seg)) return upper;
          const lower = seg.toLowerCase();
          if (idx > 0 && LOWERCASE_CONNECTORS.has(lower)) return lower;
          // Preserve hyphenated sub-words nicely
          if (seg.includes('-')) {
            return seg
              .split('-')
              .map((part) => {
                const pUp = part.toUpperCase();
                if (PRESERVED_ACRONYMS.has(pUp)) return pUp;
                const pLow = part.toLowerCase();
                return pLow ? pLow[0].toUpperCase() + pLow.slice(1) : '';
              })
              .join('-');
          }
          return lower[0].toUpperCase() + lower.slice(1);
        })
        .join('')
    )
    .join(' ');
}

export interface ExtraRequirementBadge {
  key: string;
  label: string;
  optional?: boolean;
}

const PROVINCE_PATTERNS: [string, RegExp][] = [
  ['Papua Barat Daya', /\b(papua barat daya|sorong|raja ampat|teminabuan|maybrat|tambrauw)\b/i],
  ['Papua Pegunungan', /\b(papua pegunungan|wamena|jayawijaya|yahukimo|tolikara|lanny jaya|nduga|yalimo|pegunungan bintang)\b/i],
  ['Papua Selatan', /\b(papua selatan|merauke|boven digoel|mappi|asmat)\b/i],
  ['Papua Tengah', /\b(papua tengah|nabire|timika|mimika|paniai|intan jaya|dogiyai|deiyai|puncak)\b/i],
  ['Papua Barat', /\b(papua barat(?! daya)|manokwari|fakfak|kaimana|bintuni|wondama)\b/i],
  ['Papua', /\b(papua(?! barat| selatan| tengah| pegunungan)|jayapura|biak|yapen|sarmi|keerom|waropen|supiori|mamberamo)\b/i],
  ['Kepulauan Riau', /\b(kepulauan riau|kepri|batam|tanjungpinang|tanjung pinang|bintan|karimun|natuna)\b/i],
  ['Bangka Belitung', /\b(bangka belitung|babel|pangkalpinang|pangkal pinang|belitung)\b/i],
  ['Maluku Utara', /\b(maluku utara|malut|ternate|tidore|sofifi|halmahera|morotai|bacan|sula)\b/i],
  ['Maluku', /\b(maluku(?! utara)|ambon|tual|masohi|seram|buru|tanimbar|kei)\b/i],
  ['Nusa Tenggara Barat', /\b(nusa tenggara barat|ntb|mataram|lombok|sumbawa|bima|dompu)\b/i],
  ['Nusa Tenggara Timur', /\b(nusa tenggara timur|ntt|kupang|flores|ende|maumere|sikka|labuan bajo|manggarai|sumba|alor|timor|atambua|belu|rote|sabu|lembata)\b/i],
  ['Sumatera Utara', /\b(sumatera utara|sumut|medan|deli serdang|pematangsiantar|binjai|sibolga|padangsidimpuan|nias)\b/i],
  ['Sumatera Barat', /\b(sumatera barat|sumbar|padang|bukittinggi|payakumbuh|solok)\b/i],
  ['Sumatera Selatan', /\b(sumatera selatan|sumsel|palembang|lubuklinggau|prabumulih|pagar alam)\b/i],
  ['Kalimantan Barat', /\b(kalimantan barat|kalbar|pontianak|singkawang|ketapang|sintang|sambas|sanggau|kapuas hulu)\b/i],
  ['Kalimantan Tengah', /\b(kalimantan tengah|kalteng|palangka raya|palangkaraya|sampit|kotawaringin|pangkalan bun|kapuas|barito)\b/i],
  ['Kalimantan Selatan', /\b(kalimantan selatan|kalsel|banjarmasin|banjarbaru|martapura|kotabaru|tanah bumbu|tabalong|hulu sungai)\b/i],
  ['Kalimantan Timur', /\b(kalimantan timur|kaltim|samarinda|balikpapan|bontang|kutai|berau|paser|penajam|nusantara|ikn)\b/i],
  ['Kalimantan Utara', /\b(kalimantan utara|kaltara|tarakan|tanjung selor|bulungan|nunukan|malinau|tana tidung)\b/i],
  ['Sulawesi Utara', /\b(sulawesi utara|sulut|manado|bitung|tomohon|kotamobagu|minahasa|sangihe|talaud|bolaang)\b/i],
  ['Sulawesi Tengah', /\b(sulawesi tengah|sulteng|palu|poso|luwuk|banggai|tolitoli|buol|donggala|morowali|parigi)\b/i],
  ['Sulawesi Barat', /\b(sulawesi barat|sulbar|mamuju|majene|polewali|mamasa)\b/i],
  ['Sulawesi Selatan', /\b(sulawesi selatan|sulsel|makassar|parepare|palopo|gowa|maros|bone|bulukumba|toraja|luwu|pinrang|wajo|sidrap|sinjai|bantaeng|jeneponto|takalar|barru|pangkep|soppeng|selayar)\b/i],
  ['Sulawesi Tenggara', /\b(sulawesi tenggara|sultra|kendari|baubau|bau-bau|kolaka|konawe|muna|buton|wakatobi|bombana)\b/i],
  ['DI Yogyakarta', /\b(yogyakarta|jogja|sleman|bantul|kulon progo|gunungkidul|gunung kidul)\b/i],
  ['DKI Jakarta', /\b(dki jakarta|jakarta pusat|jakarta selatan|jakarta barat|jakarta timur|jakarta utara|jakarta)\b/i],
  ['Jawa Barat', /\b(jawa barat|jabar|bandung|bogor|bekasi|depok|cirebon|sukabumi|tasikmalaya|garut|karawang|purwakarta|subang|sumedang|indramayu|majalengka|kuningan|ciamis|cianjur|banjar)\b/i],
  ['Jawa Tengah', /\b(jawa tengah|jateng|semarang|surakarta|solo|magelang|pekalongan|tegal|salatiga|purwokerto|banyumas|cilacap|kebumen|klaten|kudus|pati|pemalang|brebes|boyolali|sragen|wonogiri|jepara|rembang|blora|purworejo|temanggung|wonosobo|kendal|demak)\b/i],
  ['Jawa Timur', /\b(jawa timur|jatim|surabaya|malang|sidoarjo|kediri|madiun|jember|banyuwangi|mojokerto|pasuruan|probolinggo|blitar|tulungagung|lamongan|gresik|tuban|bojonegoro|nganjuk|jombang|ponorogo|lumajang|bondowoso|situbondo|madura|pamekasan|sumenep|bangkalan|sampang|pacitan|trenggalek|ngawi|magetan|batu)\b/i],
  ['Aceh', /\b(aceh|banda aceh|lhokseumawe|sabang)\b/i],
  ['Riau', /\b(riau|pekanbaru|dumai|bengkalis|siak)\b/i],
  ['Jambi', /\b(jambi|sungai penuh)\b/i],
  ['Bengkulu', /\b(bengkulu)\b/i],
  ['Lampung', /\b(lampung|bandar lampung|metro)\b/i],
  ['Banten', /\b(banten|serang|tangerang|cilegon|lebak|pandeglang)\b/i],
  ['Bali', /\b(bali|denpasar|badung|gianyar|singaraja|buleleng|tabanan|klungkung|karangasem|jembrana)\b/i],
  ['Gorontalo', /\b(gorontalo)\b/i],
];

export function detectProvinceBucket(unitKerja: string): string {
  const raw = (unitKerja || '').trim();
  if (!raw) return 'Unit Pusat / Nasional';
  for (const [name, re] of PROVINCE_PATTERNS) {
    if (re.test(raw)) return name;
  }
  if (/\b(pusat|sekretariat jenderal|direktorat jenderal|inspektorat jenderal|biro |deputi |unit utama|kantor pusat|badan pengawasan|kementerian hak asasi)\b/i.test(raw)) {
    return 'Unit Pusat / Nasional';
  }
  if (/\b(upt |wilayah|regional|balai besar|kantor wilayah|kanwil|mahkamah agung|peradilan)\b/i.test(raw)) {
    return 'Unit Wilayah / Seluruh Indonesia';
  }
  return 'Unit Pusat / Nasional';
}

export function extractExtraRequirements(
  item: Pick<SscasnFormationRecord, 'butuhStr' | 'syarat'>
): ExtraRequirementBadge[] {
  const out: ExtraRequirementBadge[] = [];
  const seen = new Set<string>();
  const add = (key: string, label: string, optional = false) => {
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ key, label, optional });
  };

  if (item.butuhStr) {
    add('str', 'Wajib STR');
  }

  for (const raw of item.syarat ?? []) {
    const s = raw.trim();
    if (!s) continue;
    const isOpt = /^\[Opsional\]/i.test(s);
    const low = s.toLowerCase();

    if (/\b(toefl|ielts|toeic|ept|bahasa asing|pte academic)\b/.test(low)) {
      const itp = s.match(/TOEFL\s*(?:ITP|PBT|\(ITP[^)]*\))?[^0-9]{0,20}(450|500|550|600)/i);
      const label = itp ? `TOEFL ≥${itp[1]}` : 'Sertifikat TOEFL/IELTS';
      add('toefl', label, isOpt);
    } else if (/bahasa\s+(spanyol|prancis|arab|mandarin|jepang)/i.test(low)) {
      add('foreign_lang', 'Sertifikat bahasa asing', isOpt);
    } else if (/(tinggi badan|berat badan|body mass index|indeks massa tubuh|\bbmi\b)/i.test(low)) {
      add('bmi_height', 'Surat dokter tinggi & BMI', isOpt);
    } else if (/tidak buta warna/i.test(low)) {
      add('color_blind', 'Bebas buta warna', isOpt);
    } else if (/belum.*menikah|tidak pernah menikah/i.test(low)) {
      add('unmarried', 'Belum menikah', isOpt);
    } else if (/skck|catatan kepolisian/i.test(low)) {
      add('skck', 'SKCK', isOpt);
    } else if (/(basic safety training|\bbst\b|\bankapin\b|\batkapin\b|rating dek)/i.test(low)) {
      add('maritime_cert', 'Sertifikat kelautan (BST/ANKAPIN)', isOpt);
    } else if (/scan rapor asli/i.test(low)) {
      add('rapor', 'Scan rapor asli', isOpt);
    } else if (/daftar riwayat hidup.*kementerian luar negeri/i.test(low)) {
      add('drh_kemlu', 'DRH khusus e-CASN', isOpt);
    } else if (/pengendalian kebakaran hutan/i.test(low)) {
      add('forestry_cert', 'Sertifikat kehutanan (opsional)', true);
    } else if (/bela diri/i.test(low)) {
      add('martial_arts', 'Sertifikat bela diri (opsional)', true);
    }
  }

  return out;
}

export function formationRequiresToefl(
  item: Pick<SscasnFormationRecord, 'butuhStr' | 'syarat'>
): boolean {
  return extractExtraRequirements(item).some((r) => r.key === 'toefl' && !r.optional);
}

export function computeFallbackOpportunity(params: {
  alokasi: number;
  competingMajorsCount: number;
  jenisFormasi: string;
  gajiMax: number | null;
  butuhStr: boolean;
  reqCount: number;
  submitBkn: number | null;
}): { score: number; tier: OpportunityTier } {
  const { alokasi, competingMajorsCount, jenisFormasi, gajiMax, butuhStr, reqCount, submitBkn } = params;
  const jml = Math.max(1, alokasi);
  let score: number;

  if (submitBkn !== null && submitBkn >= 0) {
    const ratio = submitBkn / jml;
    if (ratio <= 5) score = Math.max(70, Math.min(100, Math.round(96 - ratio * 4)));
    else if (ratio <= 15) score = Math.max(45, Math.min(69, Math.round(70 - (ratio - 5) * 2.4)));
    else if (ratio <= 35) score = Math.max(25, Math.min(44, Math.round(45 - (ratio - 15) * 1.0)));
    else score = Math.max(0, Math.min(24, Math.round(25 - Math.min(25, (ratio - 35) * 0.4))));
  } else {
    let s = 50;
    if (jml === 1) s -= 18;
    else if (jml <= 3) s -= 6;
    else if (jml <= 10) s += 8;
    else if (jml <= 50) s += 18;
    else s += 26;

    if (competingMajorsCount === 1) s += 18;
    else if (competingMajorsCount <= 3) s += 10;
    else if (competingMajorsCount <= 6) s += 2;
    else if (competingMajorsCount <= 15) s -= 12;
    else s -= 24;

    if (butuhStr) s += 10;
    if (jenisFormasi !== 'UMUM') s += 14;
    if (reqCount >= 4) s += 4;
    if (gajiMax && gajiMax >= 12_000_000) s -= 8;
    else if (gajiMax && gajiMax >= 9_000_000) s -= 4;
    score = Math.max(0, Math.min(100, Math.round(s)));
  }

  const tier: OpportunityTier =
    score >= 70 ? 'PELUANG_TINGGI' : score >= 45 ? 'SEDANG' : score >= 25 ? 'KETAT' : 'SANGAT_KETAT';
  return { score, tier };
}

function isOpportunityTier(val: unknown): val is OpportunityTier {
  return val === 'PELUANG_TINGGI' || val === 'SEDANG' || val === 'KETAT' || val === 'SANGAT_KETAT';
}

/**
 * Parses static SSCASN JSON into a normalized bundle.
 * Supports:
 * 1) Standard object format: { updatedAt, source, items: [...] }
 * 2) Plain JSON array of formation objects: [ { id, jabatan, instansi, ... } ]
 * 3) Compact dictionary-encoded SSCASN format (v1 & v2 with opportunity metrics + syarat dictionary)
 */
export function parseSscasnDatasetPayload(raw: unknown): SscasnDatasetBundle {
  let updatedAt = '2026-12-04';
  let source = 'SSCASN BKN 2026';
  let eventId: string | undefined;
  let eventName: string | undefined;
  let items: SscasnFormationRecord[] = [];

  if (Array.isArray(raw)) {
    items = raw.map((row, idx) => normalizePlainRow(row as Record<string, unknown>, idx));
  } else if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    if (typeof obj.updatedAt === 'string' && obj.updatedAt.trim()) updatedAt = obj.updatedAt.trim();
    if (typeof obj.updated_at === 'string' && obj.updated_at.trim()) updatedAt = obj.updated_at.trim();
    if (typeof obj.source === 'string' && obj.source.trim()) source = obj.source.trim();
    if (typeof obj.eventId === 'string' && obj.eventId.trim()) eventId = obj.eventId.trim();
    if (typeof obj.eventName === 'string' && obj.eventName.trim()) eventName = obj.eventName.trim();

    if (Array.isArray(obj.items)) {
      items = obj.items.map((row, idx) => normalizePlainRow(row as Record<string, unknown>, idx));
    } else if (Array.isArray(obj.data) && Array.isArray(obj.instansi)) {
      const instDict = obj.instansi as string[];
      const pengDict = Array.isArray(obj.pengadaan) ? (obj.pengadaan as string[]) : ['CPNS'];
      const jenisDict = Array.isArray(obj.jenis) ? (obj.jenis as string[]) : ['UMUM'];
      const jenjangDict = Array.isArray(obj.jenjang) ? (obj.jenjang as string[]) : [];
      const tierDict = Array.isArray(obj.tiers) ? (obj.tiers as string[]) : DEFAULT_TIERS;
      const syaratDict = Array.isArray(obj.syarat) ? (obj.syarat as string[]) : [];

      items = (obj.data as unknown[]).map((entry, idx) => {
        if (Array.isArray(entry)) {
          // v1: [id, pengIdx, jenisIdx, jabatan, instIdx, unit, jenjangIdx, pend, alokasi, usiaMin, usiaMax, gajiMin, gajiMax, disabilitas]
          // v2: [...v1, competingMajorsCount, opportunityScore, tierIdx, butuhStr, submitBkn, syaratIdxs]
          const jenjangVal =
            typeof entry[6] === 'number'
              ? (jenjangDict[entry[6]] ?? 'D-IV / S-1')
              : String(entry[6] ?? '');
          const pend = String(entry[7] ?? '');
          const jenisFormasi = jenisDict[Number(entry[2]) || 0] ?? 'UMUM';
          const alokasi = Math.max(1, Number(entry[8]) || 1);
          const gajiMin = toNumberOrNull(entry[11]);
          const gajiMax = toNumberOrNull(entry[12]);
          const butuhStr = Boolean(entry[17]);
          const submitBkn = toNonNegIntOrNull(entry[18]);
          const syarat =
            Array.isArray(entry[19]) && syaratDict.length > 0
              ? (entry[19] as unknown[])
                  .map((si) => (typeof si === 'number' ? syaratDict[si] : undefined))
                  .filter((s): s is string => typeof s === 'string' && s.length > 0)
              : undefined;

          const competingMajorsCount =
            typeof entry[14] === 'number' && entry[14] > 0
              ? Math.round(entry[14])
              : countUniqueMajors(pend);

          const rawTier = typeof entry[16] === 'number' ? tierDict[entry[16]] : undefined;
          const fallback = computeFallbackOpportunity({
            alokasi,
            competingMajorsCount,
            jenisFormasi,
            gajiMax,
            butuhStr,
            reqCount: syarat?.length ?? 0,
            submitBkn,
          });
          const opportunityScore =
            typeof entry[15] === 'number' && Number.isFinite(entry[15])
              ? Math.max(0, Math.min(100, Math.round(entry[15])))
              : fallback.score;
          const opportunityTier: OpportunityTier = isOpportunityTier(rawTier) ? rawTier : fallback.tier;

          return {
            id: String(entry[0] ?? `sscasn-${idx + 1}`),
            pengadaan: pengDict[Number(entry[1]) || 0] ?? 'CPNS',
            jenisFormasi,
            jabatan: String(entry[3] ?? 'Jabatan Fungsional'),
            instansi: instDict[Number(entry[4]) || 0] ?? 'Instansi Pusat',
            unitKerja: String(entry[5] ?? 'Unit Pusat'),
            jenjang: normalizeEducationLevel(jenjangVal || pend),
            pendidikan: pend || jenjangVal,
            alokasi,
            usiaMin: Number(entry[9]) || 18,
            usiaMax: Number(entry[10]) || 35,
            gajiMin,
            gajiMax,
            disabilitas: Boolean(entry[13]),
            competingMajorsCount,
            opportunityScore,
            opportunityTier,
            butuhStr,
            submitBkn,
            syarat,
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
    eventId,
    eventName,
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
  const pend = String(row.pendidikan ?? row.nama_pendidikan ?? row.education ?? row.jurusan ?? 'D-IV / S-1').trim();
  const jenjangRaw = String(row.jenjang ?? row.group_pendidikan ?? row.educationLevel ?? pend).trim();
  const jenis = String(row.jenisFormasi ?? row.jenis_formasi ?? row.jenis ?? 'UMUM').trim().toUpperCase();
  const alokasi = Math.max(1, Number(row.alokasi ?? row.jumlah ?? row.quota ?? 1) || 1);
  const gajiMin = toNumberOrNull(row.gajiMin ?? row.gaji_min ?? row.penghasilan_min);
  const gajiMax = toNumberOrNull(row.gajiMax ?? row.gaji_max ?? row.penghasilan_max);
  const butuhStr = Boolean(row.butuhStr ?? (row.is_butuh_str === '1' || row.is_butuh_str === 1));
  const submitBkn = toNonNegIntOrNull(row.submitBkn ?? row.submit_bkn);
  const syarat = Array.isArray(row.syarat)
    ? row.syarat.filter((x): x is string => typeof x === 'string')
    : undefined;
  const competingMajorsCount =
    typeof row.competingMajorsCount === 'number' && row.competingMajorsCount > 0
      ? Math.round(row.competingMajorsCount)
      : countUniqueMajors(pend);
  const fallback = computeFallbackOpportunity({
    alokasi,
    competingMajorsCount,
    jenisFormasi: jenis,
    gajiMax,
    butuhStr,
    reqCount: syarat?.length ?? 0,
    submitBkn,
  });

  return {
    id: String(row.id ?? row.kunci ?? `sscasn-${idx + 1}`),
    pengadaan: String(row.pengadaan ?? row.jenis_pengadaan ?? 'CPNS').trim().toUpperCase(),
    jenisFormasi: jenis,
    jabatan: String(row.jabatan ?? row.nama_jabatan ?? row.roleTitle ?? 'Jabatan CPNS').trim(),
    instansi: String(row.instansi ?? row.agency ?? 'Instansi Pemerintah').trim(),
    unitKerja: String(row.unitKerja ?? row.unit_kerja ?? row.lokasi_formasi ?? row.lokasi ?? 'Unit Penempatan').trim(),
    jenjang: normalizeEducationLevel(jenjangRaw),
    pendidikan: pend,
    alokasi,
    usiaMin: Number(row.usiaMin ?? row.usia_min ?? 18) || 18,
    usiaMax: Number(row.usiaMax ?? row.usia_max ?? 35) || 35,
    gajiMin,
    gajiMax,
    disabilitas: Boolean(row.disabilitas ?? (row.is_disabilitas === '1' || jenis.includes('DISABILITAS'))),
    competingMajorsCount,
    opportunityScore:
      typeof row.opportunityScore === 'number' && Number.isFinite(row.opportunityScore)
        ? Math.max(0, Math.min(100, Math.round(row.opportunityScore)))
        : fallback.score,
    opportunityTier: isOpportunityTier(row.opportunityTier) ? row.opportunityTier : fallback.tier,
    butuhStr,
    submitBkn,
    syarat,
    linkSscasn: typeof row.linkSscasn === 'string' ? row.linkSscasn : undefined,
  };
}

const bundleCache = new Map<string, SscasnDatasetBundle>();

export async function loadSscasnStaticDataset(
  url = DEFAULT_DATASET_URL,
  forceReload = false
): Promise<SscasnDatasetBundle | null> {
  if (!forceReload && bundleCache.has(url)) return bundleCache.get(url) ?? null;
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') ?? '';
    if (!ct.includes('application/json') && !ct.includes('text/plain')) return null;
    const raw = await res.json();
    const bundle = parseSscasnDatasetPayload(raw);
    if (bundle.items.length === 0) return null;
    bundleCache.set(url, bundle);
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
  const exactMajorKey = params.exactMajor ? params.exactMajor.trim().toUpperCase() : '';
  const age =
    typeof params.applicantAge === 'number' && Number.isFinite(params.applicantAge) && params.applicantAge > 0
      ? params.applicantAge
      : null;

  const filtered = items.filter((item) => {
    if (params.educationLevel && item.jenjang !== params.educationLevel) return false;
    if (params.agency && item.instansi !== params.agency) return false;
    if (params.agencyCategory) {
      const isKementerian = item.instansi.toLowerCase().includes('kementerian');
      if (params.agencyCategory === 'kementerian' && !isKementerian) return false;
      if (params.agencyCategory === 'lembaga' && isKementerian) return false;
    }
    if (params.tukinTier) {
      const tukin = getAgencyTukin(item.instansi);
      if (!tukin || tukin.tier !== params.tukinTier) return false;
    }
    if (params.formationType && item.jenisFormasi !== params.formationType) return false;
    if (params.opportunityTier && item.opportunityTier !== params.opportunityTier) return false;
    if (age !== null && (age < item.usiaMin || age > item.usiaMax)) return false;
    if (params.onlyWithSalary && !item.gajiMin && !item.gajiMax) return false;
    if (params.disabilityOnly && !item.disabilitas) return false;
    if (params.butuhStrOnly && !item.butuhStr) return false;
    if (params.noStrOnly && item.butuhStr) return false;
    if (params.noToeflOnly && formationRequiresToefl(item)) return false;
    if (params.province && detectProvinceBucket(item.unitKerja) !== params.province) return false;
    if (params.locationQuery && params.locationQuery.trim()) {
      const locTokens = params.locationQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const locHay = `${item.unitKerja} ${detectProvinceBucket(item.unitKerja)}`.toLowerCase();
      for (const lt of locTokens) {
        if (!locHay.includes(lt)) return false;
      }
    }
    if (params.bookmarkedOnly && !params.bookmarkedIds.has(item.id)) return false;

    if (exactMajorKey) {
      const majorsUpper = splitUniqueMajors(item.pendidikan).map((m) => m.toUpperCase());
      if (!majorsUpper.includes(exactMajorKey)) return false;
    }

    if (tokens.length > 0) {
      const hay = `${item.jabatan} ${item.instansi} ${item.unitKerja} ${item.pendidikan} ${item.jenjang}`.toLowerCase();
      for (const t of tokens) {
        if (!hay.includes(t)) return false;
      }
    }
    return true;
  });

  if (params.sortBy === 'ratio_desc') {
    return [...filtered].sort(
      (a, b) =>
        getFormationSeatRatio(b) - getFormationSeatRatio(a) ||
        b.alokasi - a.alokasi ||
        b.opportunityScore - a.opportunityScore
    );
  }
  if (params.sortBy === 'opportunity_desc') {
    return [...filtered].sort(
      (a, b) => b.opportunityScore - a.opportunityScore || b.alokasi - a.alokasi
    );
  }
  if (params.sortBy === 'majors_asc') {
    return [...filtered].sort(
      (a, b) => a.competingMajorsCount - b.competingMajorsCount || b.alokasi - a.alokasi
    );
  }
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
  if ((params.sortBy === 'bkn_ratio_asc' || params.sortBy === 'bkn_ratio_desc') && params.bknRatioByAgency) {
    const ratioMap = params.bknRatioByAgency;
    const isDesc = params.sortBy === 'bkn_ratio_desc';
    const fallbackRatio = isDesc ? -1 : Number.POSITIVE_INFINITY;
    const lookupRatio = (instansi: string): number => {
      const key = instansi.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      const exact = ratioMap.get(key);
      if (exact !== undefined) return exact;
      for (const [k, v] of ratioMap.entries()) {
        if (k.length >= 10 && (key.includes(k) || k.includes(key))) return v;
      }
      return fallbackRatio;
    };
    return [...filtered].sort((a, b) => {
      const ra = lookupRatio(a.instansi);
      const rb = lookupRatio(b.instansi);
      const cmp = isDesc ? rb - ra : ra - rb;
      return cmp || b.alokasi - a.alokasi || b.opportunityScore - a.opportunityScore;
    });
  }
  if (params.sortBy === 'tukin_desc') {
    const getRank = (instansi: string) => {
      const t = getAgencyTukin(instansi);
      return t ? TUKIN_TIER_META[t.tier].rank : 0;
    };
    return [...filtered].sort(
      (a, b) =>
        getRank(b.instansi) - getRank(a.instansi) ||
        (b.gajiMax ?? b.gajiMin ?? 0) - (a.gajiMax ?? a.gajiMin ?? 0) ||
        b.alokasi - a.alokasi
    );
  }
  return filtered;
}

export function formatRupiahShort(amount: number | null): string {
  if (!amount || amount <= 0) return '–';
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
