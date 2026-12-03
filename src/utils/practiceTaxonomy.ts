import type {
  ExamCategory,
  ExamSessionResult,
  PracticeCategoryFilter,
  UniversalQuestion,
} from '../types/question';

export interface SubtestBucketDef {
  id: string;
  label: string;
  group: 'TWK' | 'TIU' | 'TKP' | 'SKB' | 'TOEFL';
  categories: ExamCategory[];
}

export const OFFICIAL_SUBTEST_BUCKETS: SubtestBucketDef[] = [
  // TWK (5 sub-tes resmi)
  { id: 'twk_nasionalisme', label: 'Nasionalisme', group: 'TWK', categories: ['TWK'] },
  { id: 'twk_integritas', label: 'Integritas', group: 'TWK', categories: ['TWK'] },
  { id: 'twk_bela_negara', label: 'Bela Negara', group: 'TWK', categories: ['TWK'] },
  { id: 'twk_pilar_negara', label: 'Pilar Negara & UUD 1945', group: 'TWK', categories: ['TWK'] },
  { id: 'twk_bahasa', label: 'Bahasa Indonesia', group: 'TWK', categories: ['TWK'] },

  // TIU (10 sub-tes resmi)
  { id: 'tiu_induktif', label: 'Penalaran Induktif', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_silogisme', label: 'Silogisme & Logika', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_analitis', label: 'Penalaran Analitis', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_berhitung', label: 'Berhitung & Aritmetika', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_deret', label: 'Deret & Pola Bilangan', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_perbandingan', label: 'Perbandingan Kuantitatif', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_cerita', label: 'Soal Cerita', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_figural_analogi', label: 'Analogi Figural', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_figural_matriks', label: 'Penalaran Matriks 3×3', group: 'TIU', categories: ['TIU'] },
  { id: 'tiu_figural_serial', label: 'Serial & Ketidaksamaan Figural', group: 'TIU', categories: ['TIU'] },

  // TKP (6 sub-tes resmi)
  { id: 'tkp_pelayanan', label: 'Pelayanan Publik', group: 'TKP', categories: ['TKP'] },
  { id: 'tkp_jejaring', label: 'Jejaring Kerja', group: 'TKP', categories: ['TKP'] },
  { id: 'tkp_sosbud', label: 'Sosial Budaya', group: 'TKP', categories: ['TKP'] },
  { id: 'tkp_tik', label: 'Teknologi Informasi & Komunikasi', group: 'TKP', categories: ['TKP'] },
  { id: 'tkp_profesional', label: 'Profesionalisme', group: 'TKP', categories: ['TKP'] },
  { id: 'tkp_radikalisme', label: 'Anti Radikalisme', group: 'TKP', categories: ['TKP'] },

  // SKB (3 sub-tes)
  { id: 'skb_bpkp', label: 'Audit & SPIP (BPKP)', group: 'SKB', categories: ['SKB_BPKP'] },
  { id: 'skb_kemenkeu', label: 'APBN & Keuangan Negara (Kemenkeu)', group: 'SKB', categories: ['SKB_KEMENKEU'] },
  { id: 'skb_caats', label: 'CAATs & Audit Data Analytics', group: 'SKB', categories: ['CAATS'] },

  // TOEFL ITP (3 section)
  { id: 'toefl_listening', label: 'Listening Comprehension', group: 'TOEFL', categories: ['TOEFL_LISTENING'] },
  { id: 'toefl_structure', label: 'Structure & Written Expression', group: 'TOEFL', categories: ['TOEFL_STRUCTURE'] },
  { id: 'toefl_reading', label: 'Reading Comprehension', group: 'TOEFL', categories: ['TOEFL_READING'] },
];

const BUCKET_MAP = new Map(OFFICIAL_SUBTEST_BUCKETS.map((b) => [b.id, b]));

export function getSubtestBucketById(id: string): SubtestBucketDef | undefined {
  return BUCKET_MAP.get(id);
}

/**
 * Deterministically maps any UniversalQuestion into one of the official clean sub-test buckets.
 */
export function classifyQuestionSubtest(q: UniversalQuestion): SubtestBucketDef {
  const s = `${q.subtopic ?? ''} ${q.patternName ?? ''}`.toLowerCase();

  const subOnly = (q.subtopic ?? '').toLowerCase().trim();

  if (q.category === 'TWK') {
    if (subOnly.startsWith('nasionalisme')) return BUCKET_MAP.get('twk_nasionalisme')!;
    if (subOnly.startsWith('integritas')) return BUCKET_MAP.get('twk_integritas')!;
    if (subOnly.startsWith('bela negara')) return BUCKET_MAP.get('twk_bela_negara')!;
    if (subOnly.startsWith('bahasa indonesia')) return BUCKET_MAP.get('twk_bahasa')!;
    if (/bahasa|ejaan|kalimat|paragraf|eyd|puebi|diksi|ide pokok|simpulan bacaan/.test(s)) {
      return BUCKET_MAP.get('twk_bahasa')!;
    }
    if (/integritas|antikorupsi|kpk|gratifikasi|benturan kepentingan|kode etik|kejujuran/.test(s)) {
      return BUCKET_MAP.get('twk_integritas')!;
    }
    if (/bela negara|hankam|ancaman|kedaulatan|sishankamrata|wawasan nusantara|ketahanan/.test(s)) {
      return BUCKET_MAP.get('twk_bela_negara')!;
    }
    if (/uud|pancasila|pilar|bhinneka|nkri|lembaga negara|mpr|dpr|mk\b|ma\b|pasal|otonomi|konstitusi/.test(s)) {
      return BUCKET_MAP.get('twk_pilar_negara')!;
    }
    return BUCKET_MAP.get('twk_nasionalisme')!;
  }

  if (q.category === 'TIU') {
    if (/matriks|3x3|3×3/.test(s)) return BUCKET_MAP.get('tiu_figural_matriks')!;
    if (/analogi figural|figural.*analogi/.test(s)) return BUCKET_MAP.get('tiu_figural_analogi')!;
    if (/figural|serial|rotasi|pencerminan|pola gambar|ketidaksamaan/.test(s) || Boolean(q.svgFigure)) {
      return BUCKET_MAP.get('tiu_figural_serial')!;
    }
    if (/induktif|penguatan|pelemahan|argumen/.test(s)) return BUCKET_MAP.get('tiu_induktif')!;
    if (/silogisme|kuantifikator|ekuivalensi|negasi|modus|deduktif|verbal.*analogi/.test(s)) {
      return BUCKET_MAP.get('tiu_silogisme')!;
    }
    if (/analitis|urutan|posisi|meja|jadwal|kombinasi/.test(s)) return BUCKET_MAP.get('tiu_analitis')!;
    if (/deret|barisan|pola angka|pola bilangan/.test(s)) return BUCKET_MAP.get('tiu_deret')!;
    if (/soal cerita/.test(subOnly)) return BUCKET_MAP.get('tiu_cerita')!;
    if (/perbandingan|rasio|senilai|berbalik nilai|x dan y|kuantitatif/.test(s)) {
      return BUCKET_MAP.get('tiu_perbandingan')!;
    }
    if (/cerita|jarak|kecepatan|waktu|diskon|untung|rugi|bunga|pekerja|persediaan|umur/.test(s)) {
      return BUCKET_MAP.get('tiu_cerita')!;
    }
    return BUCKET_MAP.get('tiu_berhitung')!;
  }

  if (q.category === 'TKP') {
    if (subOnly.startsWith('pelayanan publik')) return BUCKET_MAP.get('tkp_pelayanan')!;
    if (subOnly.startsWith('jejaring kerja')) return BUCKET_MAP.get('tkp_jejaring')!;
    if (subOnly.startsWith('sosial budaya')) return BUCKET_MAP.get('tkp_sosbud')!;
    if (subOnly.startsWith('tik') || subOnly.startsWith('teknologi informasi')) return BUCKET_MAP.get('tkp_tik')!;
    if (subOnly.startsWith('anti-radikalisme') || subOnly.startsWith('anti radikalisme')) {
      return BUCKET_MAP.get('tkp_radikalisme')!;
    }
    if (subOnly.startsWith('profesionalisme')) return BUCKET_MAP.get('tkp_profesional')!;
    if (/pelayanan publik|loket|warga|masyarakat|keluhan/.test(s)) return BUCKET_MAP.get('tkp_pelayanan')!;
    if (/jejaring|kerja sama|kolaborasi|\btim\b|rekan|koordinasi|sinergi/.test(s)) {
      return BUCKET_MAP.get('tkp_jejaring')!;
    }
    if (/sosial budaya|adat|keberagaman|\btoleransi\b|budaya|tradisi/.test(s)) {
      return BUCKET_MAP.get('tkp_sosbud')!;
    }
    if (/\btik\b|teknologi|digital|aplikasi|sistem informasi|siber|daring/.test(s)) {
      return BUCKET_MAP.get('tkp_tik')!;
    }
    if (/radikal|intoleran|hoaks|ujaran kebencian|ekstrem/.test(s)) {
      return BUCKET_MAP.get('tkp_radikalisme')!;
    }
    return BUCKET_MAP.get('tkp_profesional')!;
  }

  if (q.category === 'SKB_BPKP') return BUCKET_MAP.get('skb_bpkp')!;
  if (q.category === 'SKB_KEMENKEU') return BUCKET_MAP.get('skb_kemenkeu')!;
  if (q.category === 'CAATS') return BUCKET_MAP.get('skb_caats')!;
  if (q.category === 'TOEFL_LISTENING') return BUCKET_MAP.get('toefl_listening')!;
  if (q.category === 'TOEFL_STRUCTURE') return BUCKET_MAP.get('toefl_structure')!;
  if (q.category === 'TOEFL_READING') return BUCKET_MAP.get('toefl_reading')!;

  return BUCKET_MAP.get('skb_bpkp')!;
}

export function getBucketsForPracticeFilter(filter: PracticeCategoryFilter): SubtestBucketDef[] {
  if (filter === 'CAMPUR') {
    return OFFICIAL_SUBTEST_BUCKETS.filter((b) => b.group === 'TWK' || b.group === 'TIU' || b.group === 'TKP');
  }
  return OFFICIAL_SUBTEST_BUCKETS.filter((b) => b.group === filter);
}

export function getAnsweredQuestionIds(sessions: ExamSessionResult[]): Set<string> {
  const answered = new Set<string>();
  for (const s of sessions) {
    if (s.answers) {
      for (const [qId, rec] of Object.entries(s.answers)) {
        if (rec && (rec.selectedLabel || rec.clozeInput)) {
          answered.add(qId);
        }
      }
    }
  }
  return answered;
}

export interface SubtestStockItem {
  bucket: SubtestBucketDef;
  totalCount: number;
  unseenCount: number;
  questionIds: string[];
  unseenQuestionIds: string[];
}

export function computeSubtestStocks(
  questions: UniversalQuestion[],
  sessions: ExamSessionResult[],
  filter: PracticeCategoryFilter
): SubtestStockItem[] {
  const buckets = getBucketsForPracticeFilter(filter);
  const bucketSet = new Set(buckets.map((b) => b.id));
  const answeredIds = getAnsweredQuestionIds(sessions);

  const grouped = new Map<string, UniversalQuestion[]>();
  for (const b of buckets) grouped.set(b.id, []);

  for (const q of questions) {
    if (q.type === 'cloze' || q.category === 'CLOZE' || q.category === 'UMUM') continue;
    const b = classifyQuestionSubtest(q);
    if (bucketSet.has(b.id)) {
      grouped.get(b.id)!.push(q);
    }
  }

  return buckets.map((bucket) => {
    const list = grouped.get(bucket.id) ?? [];
    const unseen = list.filter((q) => !answeredIds.has(q.id));
    return {
      bucket,
      totalCount: list.length,
      unseenCount: unseen.length,
      questionIds: list.map((q) => q.id),
      unseenQuestionIds: unseen.map((q) => q.id),
    };
  });
}

function shuffleCopy<T>(items: T[], seed?: number): T[] {
  const arr = [...items];
  let s = seed ?? Date.now();
  const nextRand = () => {
    if (seed === undefined) return Math.random();
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickFromStock(stock: SubtestStockItem, count: number, prioritizeUnseen: boolean, seed?: number): string[] {
  if (count <= 0 || stock.totalCount === 0) return [];
  const unseen = shuffleCopy(stock.unseenQuestionIds, seed);
  if (!prioritizeUnseen) {
    return shuffleCopy(stock.questionIds, seed).slice(0, count);
  }
  if (unseen.length >= count) {
    return unseen.slice(0, count);
  }
  const unseenSet = new Set(unseen);
  const seen = shuffleCopy(
    stock.questionIds.filter((id) => !unseenSet.has(id)),
    seed !== undefined ? seed + 7 : undefined
  );
  return [...unseen, ...seen].slice(0, count);
}

/**
 * Generates an evenly distributed random allocation across non-empty buckets for a total count.
 */
export function buildRandomAllocation(
  stocks: SubtestStockItem[],
  totalCount: number,
  seed?: number
): Record<string, number> {
  const alloc: Record<string, number> = {};
  const available = stocks.filter((s) => s.totalCount > 0);
  if (available.length === 0 || totalCount <= 0) return alloc;

  const maxPossible = available.reduce((sum, s) => sum + s.totalCount, 0);
  const target = Math.min(totalCount, maxPossible);
  const order = shuffleCopy(available, seed);

  let remaining = target;
  let guard = 0;
  while (remaining > 0 && guard < 2000) {
    guard += 1;
    let progress = false;
    for (const s of order) {
      if (remaining <= 0) break;
      const cur = alloc[s.bucket.id] ?? 0;
      if (cur < s.totalCount) {
        alloc[s.bucket.id] = cur + 1;
        remaining -= 1;
        progress = true;
      }
    }
    if (!progress) break;
  }

  return alloc;
}

/**
 * Evenly distributes `totalCount` across available sub-tests ("Bagi Rata").
 */
export function buildEvenAllocation(
  stocks: SubtestStockItem[],
  totalCount: number
): Record<string, number> {
  const alloc: Record<string, number> = {};
  const available = stocks.filter((s) => s.totalCount > 0);
  if (available.length === 0 || totalCount <= 0) return alloc;

  const maxPossible = available.reduce((sum, s) => sum + s.totalCount, 0);
  let remaining = Math.min(totalCount, maxPossible);
  let guard = 0;
  while (remaining > 0 && guard < 2000) {
    guard += 1;
    let progress = false;
    for (const s of available) {
      if (remaining <= 0) break;
      const cur = alloc[s.bucket.id] ?? 0;
      if (cur < s.totalCount) {
        alloc[s.bucket.id] = cur + 1;
        remaining -= 1;
        progress = true;
      }
    }
    if (!progress) break;
  }
  return alloc;
}

export function buildPracticeQuestionIds(
  stocks: SubtestStockItem[],
  allocation: Record<string, number>,
  prioritizeUnseen = true,
  seed?: number
): string[] {
  const picked: string[] = [];
  const seen = new Set<string>();
  stocks.forEach((stock, idx) => {
    const count = allocation[stock.bucket.id] ?? 0;
    if (count <= 0) return;
    const ids = pickFromStock(
      stock,
      count,
      prioritizeUnseen,
      seed !== undefined ? seed + idx * 31 : undefined
    );
    for (const id of ids) {
      if (!seen.has(id)) {
        seen.add(id);
        picked.push(id);
      }
    }
  });
  return picked;
}

export const BOOKMARKED_FORMATIONS_KEY = 'lokauji_bookmarked_formations_v1';
export const BOOKMARKED_QUESTIONS_KEY = 'lokauji_bookmarked_questions_v1';

export function loadBookmarkedIds(storageKey: string): string[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveBookmarkedIds(storageKey: string, ids: string[]): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // ignore quota errors
  }
}
