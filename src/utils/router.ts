import type { AppView } from '../types/question';

export interface ParsedRoute {
  view: AppView;
  blogSlug: string | null;
}

const VIEW_TO_PATH: Record<AppView, string> = {
  dashboard: '/',
  exam: '/ujian',
  formations: '/formasi',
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
  '/latihan': 'dashboard',
  '/ujian': 'exam',
  '/formasi': 'formations',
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

export function buildPathForView(view: AppView, blogSlug?: string | null): string {
  if (view === 'blog' && blogSlug) {
    return `/blog/${encodeURIComponent(blogSlug)}`;
  }
  return VIEW_TO_PATH[view] ?? '/';
}

export function pushAppRoute(view: AppView, blogSlug?: string | null): void {
  const target = buildPathForView(view, blogSlug);
  const current = normalizePathname(window.location.pathname);
  if (current === target && !window.location.search) return;
  window.history.pushState({ view, blogSlug: blogSlug ?? null }, '', target);
}

export function replaceAppRoute(view: AppView, blogSlug?: string | null): void {
  const target = buildPathForView(view, blogSlug);
  window.history.replaceState({ view, blogSlug: blogSlug ?? null }, '', target);
}

export function getDocumentTitleForRoute(view: AppView): string {
  switch (view) {
    case 'formations':
      return 'Katalog & Analisis Formasi CPNS 2026 | LokaUji';
    case 'materials':
      return 'Materi CPNS & TOEFL Sering Keluar | LokaUji 2026';
    case 'timeline':
      return 'Jadwal Resmi CPNS 2026 & Checklist SSCASN | LokaUji';
    case 'blog':
      return 'Blog & Playbook Lulus CPNS 2026 & TOEFL | LokaUji';
    case 'progress':
      return 'Dashboard Peserta CPNS VIP | LokaUji 2026';
    case 'mnemonics':
      return 'Rumus & Jembatan Keledai CPNS & TOEFL | LokaUji';
    case 'onboarding':
      return 'Lengkapi Biodata Peserta CPNS VIP | LokaUji 2026';
    case 'profile':
      return 'Profil Akun Peserta CPNS VIP | LokaUji 2026';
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
      return 'LokaUji 2026 | Latihan Ujian CAT CPNS & Simulasi TOEFL ITP';
  }
}
