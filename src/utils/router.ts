import type { AppView } from '../types/question';

export interface ParsedRoute {
  view: AppView;
  blogSlug: string | null;
}

const VIEW_TO_PATH: Record<AppView, string> = {
  dashboard: '/',
  exam: '/ujian',
  tryout: '/tryout',
  practice: '/latihan',
  flashcards: '/flashcard',
  iqtest: '/tes-iq',
  analytics: '/analisis',
  leaderboard: '/leaderboard',
  formations: '/formasi',
  salary: '/kalkulator-gaji',
  materials: '/materi',
  timeline: '/jadwal-cpns',
  blog: '/blog',
  progress: '/dashboard',
  mnemonics: '/rumus',
  bank: '/bank-soal',
  import: '/import-soal',
  onboarding: '/lengkapi-profil',
  profile: '/profil',
  privacy: '/kebijakan-privasi',
  terms: '/syarat-ketentuan',
};

const PATH_TO_VIEW: Record<string, AppView> = {
  '/': 'dashboard',
  '/landingpage': 'dashboard',
  '/tryout': 'tryout',
  '/tryout-skd': 'tryout',
  '/tryout-skb': 'tryout',
  '/latihan': 'practice',
  '/flashcard': 'flashcards',
  '/flashcards': 'flashcards',
  '/anki': 'flashcards',
  '/srs': 'flashcards',
  '/tes-iq': 'iqtest',
  '/iq': 'iqtest',
  '/analisis': 'analytics',
  '/leaderboard': 'leaderboard',
  '/ujian': 'exam',
  '/formasi': 'formations',
  '/cari-formasi': 'formations',
  '/kalkulator-gaji': 'salary',
  '/gaji': 'salary',
  '/gaji/kalkulator': 'salary',
  '/materi': 'materials',
  '/jadwal-cpns': 'timeline',
  '/jadwal': 'timeline',
  '/blog': 'blog',
  '/dashboard': 'progress',
  '/rumus': 'mnemonics',
  '/bank-soal': 'bank',
  '/import-soal': 'import',
  '/lengkapi-profil': 'onboarding',
  '/profil': 'profile',
  '/kebijakan-privasi': 'privacy',
  '/syarat-ketentuan': 'terms',
};

export function normalizePathname(pathname: string): string {
  const clean = pathname.trim() || '/';
  if (clean === '/') return '/';
  return clean.replace(/\/+$/, '');
}

export function parseAppLocation(pathname: string, search = ''): ParsedRoute {
  const normalized = normalizePathname(pathname);
  const params = new URLSearchParams(search);

  // Clean blog detail URL: /blog/:slug
  if (normalized.startsWith('/blog/')) {
    const slug = decodeURIComponent(normalized.slice('/blog/'.length)).trim();
    if (slug && !slug.includes('/')) {
      return { view: 'blog', blogSlug: slug };
    }
    return { view: 'blog', blogSlug: null };
  }

  // Backward compatibility with legacy ?blog=<slug>
  const legacyBlog = params.get('blog')?.trim();
  if (legacyBlog) {
    return { view: 'blog', blogSlug: legacyBlog };
  }

  const mapped = PATH_TO_VIEW[normalized];
  if (mapped) {
    return { view: mapped, blogSlug: null };
  }

  return { view: 'dashboard', blogSlug: null };
}

export function parseRouteQuery(search = ''): Record<string, string> {
  const params = new URLSearchParams(search);
  const out: Record<string, string> = {};
  params.forEach((v, k) => {
    const trimmed = v.trim();
    if (trimmed) out[k] = trimmed;
  });
  return out;
}

export function buildPathForView(
  view: AppView,
  blogSlug?: string | null,
  query?: Record<string, string | number | undefined | null>
): string {
  const base =
    view === 'blog' && blogSlug
      ? `/blog/${encodeURIComponent(blogSlug)}`
      : (VIEW_TO_PATH[view] ?? '/');
  if (!query) return base;
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return qs ? `${base}?${qs}` : base;
}

export function pushAppRoute(
  view: AppView,
  blogSlug?: string | null,
  query?: Record<string, string | number | undefined | null>
): void {
  const target = buildPathForView(view, blogSlug, query);
  const current = `${normalizePathname(window.location.pathname)}${window.location.search}`;
  if (current === target) return;
  window.history.pushState({ view, blogSlug: blogSlug ?? null }, '', target);
}

export function replaceAppRoute(
  view: AppView,
  blogSlug?: string | null,
  query?: Record<string, string | number | undefined | null>
): void {
  const target = buildPathForView(view, blogSlug, query);
  window.history.replaceState({ view, blogSlug: blogSlug ?? null }, '', target);
}

export function getDocumentTitleForRoute(view: AppView): string {
  switch (view) {
    case 'tryout':
      return 'Katalog Tryout Akbar SKD, SKB & TOEFL ITP | LokaUji 2026';
    case 'practice':
      return 'Latihan Soal Adaptif Per Subtes | LokaUji 2026';
    case 'flashcards':
      return 'Flashcard Spaced Repetition (Anki FSRS) SKD, SKB & TOEFL | LokaUji 2026';
    case 'iqtest':
      return 'Tes IQ Psikometri Real (Raven/Mensa & CFIT-IST · SD=15) | LokaUji 2026';
    case 'analytics':
      return 'Analisis Skor, Sub-Materi & Kalender Belajar | LokaUji 2026';
    case 'leaderboard':
      return 'Leaderboard Nasional Tryout Akbar | LokaUji 2026';
    case 'formations':
      return 'Katalog & Analisis Formasi CPNS 2026 | LokaUji';
    case 'salary':
      return 'Kalkulator Gaji CPNS, PNS & PPPK 2026 (PP 5/2024 + Tukin 30 Instansi) | LokaUji';
    case 'materials':
      return 'Materi CPNS & TOEFL Sering Keluar | LokaUji 2026';
    case 'timeline':
      return 'Jadwal Resmi CPNS 2026 & Checklist SSCASN | LokaUji';
    case 'blog':
      return 'Blog & Playbook Lulus CPNS 2026 & TOEFL | LokaUji';
    case 'progress':
      return 'Dashboard Latihan CPNS & TOEFL | LokaUji 2026';
    case 'mnemonics':
      return 'Rumus & Jembatan Keledai CPNS & TOEFL | LokaUji';
    case 'onboarding':
      return 'Lengkapi Profil Peserta | LokaUji 2026';
    case 'profile':
      return 'Profil Akun | LokaUji 2026';
    case 'privacy':
      return 'Kebijakan Privasi | LokaUji 2026';
    case 'terms':
      return 'Syarat & Ketentuan | LokaUji 2026';
    case 'exam':
      return 'Simulasi Ujian CAT CPNS & TOEFL ITP | LokaUji 2026';
    case 'bank':
      return 'Kelola Bank Soal (Admin) | LokaUji';
    case 'import':
      return 'Import Bank Soal (Admin) | LokaUji';
    default:
      return 'Tryout SKD CPNS 2026 & TOEFL ITP Gratis, Langsung Dibahas | LokaUji';
  }
}
