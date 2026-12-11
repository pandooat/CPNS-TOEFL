export const SITE_URL = 'https://cpnstoefl.pages.dev';
export const SITE_NAME = 'LokaUji';

export interface EdgeRouteSeo {
  canonicalPath: string;
  canonicalUrl: string;
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType: 'website' | 'article';
  h1: string;
  jsonLd: Record<string, unknown>;
}

export interface SitelinkHub {
  name: string;
  path: string;
  description: string;
}

export const PRIMARY_SITELINK_HUBS: readonly SitelinkHub[] = [
  {
    name: 'Formasi CPNS 2026',
    path: '/formasi',
    description: 'Bandingkan kuota, rasio pelamar, batas lolos 3x SKB, dan syarat TOEFL instansi CPNS 2026.',
  },
  {
    name: 'Kalkulator Gaji ASN',
    path: '/kalkulator-gaji',
    description: 'Hitung estimasi take-home pay CPNS, PNS (PP 5/2024), dan PPPK plus Tukin 30 instansi pusat.',
  },
  {
    name: 'Tes IQ Psikometri',
    path: '/tes-iq',
    description: 'Tes IQ standar SD 15 mode Raven/Mensa 35 matriks dan Baterai CFIT-IST dengan Kurva Bel.',
  },
  {
    name: 'Jadwal Resmi CPNS 2026',
    path: '/jadwal-cpns',
    description: 'Linimasa resmi 15 tahapan seleksi CASN 2026 sesuai Surat Kepala BKN lengkap dengan kalender .ics.',
  },
  {
    name: 'Blog & Playbook CPNS',
    path: '/blog',
    description: 'Panduan strategi lulus CPNS 2026, checklist anti-TMS SSCASN, kisi-kisi SKD, dan TOEFL ITP 500+.',
  },
] as const;

interface BlogMetaEntry {
  title: string;
  description: string;
  isoPublished: string;
  isoModified: string;
}

const BLOG_EDGE_META: Record<string, BlogMetaEntry> = {
  'playbook-lulus-cpns-2026-1x-tes': {
    title: 'Playbook Mentor: Strategi Lulus CPNS 2026 dalam 1x Tes',
    description:
      'Panduan taktis lulus CPNS 2026 dalam 1x tes: analisis keketatan formasi 154.052 kuota, target skor aman SKD 430+, dan dominasi SKB bobot 60%.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
  },
  'resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026': {
    title: 'Resmi Dibuka: Jadwal Lengkap Seleksi CPNS 2026, Video Tutorial & Buku Panduan SSCASN',
    description:
      'Jadwal resmi seleksi CPNS 2026 sesuai Surat BKN 7758/2026 (Nov 2026 hingga Mei 2027), dilengkapi panduan pendaftaran akun SSCASN dan kalender .ics.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
  },
  'checklist-administrasi-sscasn-2026-anti-tms': {
    title: 'Checklist Administrasi SSCASN CPNS 2026 Anti-TMS',
    description:
      'Checklist verifikasi berkas SSCASN CPNS 2026 anti-TMS: penyederhanaan dokumen BKN 2026, aturan e-Meterai resmi, dan syarat TOEFL instansi.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
  },
  'bedah-kisi-kisi-skd-2026-twk-tiu-tkp': {
    title: 'Bedah Kisi-Kisi SKD CPNS 2026: Pola HOTS TWK, TIU, dan TKP',
    description:
      'Bedah lengkap kisi-kisi SKD CPNS 2026 (TWK, TIU, TKP) termasuk pola HOTS penalaran induktif dan matriks 3x3 beserta target skor per subtes.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
  },
  'info-terbaru-cpns-2026-formasi-jadwal-bkn': {
    title: 'Info Terbaru CPNS 2026: Peta 154.052 Formasi & 15 Tahap Resmi BKN',
    description:
      'Ringkasan terbaru CPNS 2026: peta 154.052 formasi nasional, sebaran instansi pusat prioritas, syarat TOEFL, dan ringkasan 15 tahap resmi BKN.',
    isoPublished: '2026-12-01',
    isoModified: '2026-12-03',
  },
  'panduan-rekrutmen-bersama-bumn-rbb': {
    title: 'Panduan Lengkap Rekrutmen Bersama BUMN (RBB): Alur TKD, AKHLAK & Bahasa Inggris',
    description:
      'Panduan lengkap Rekrutmen Bersama BUMN (RBB) FHCI: tahapan Tes Online 1 (TKD, AKHLAK, Wawasan Kebangsaan), Tes Online 2 Bahasa Inggris, dan tips lolos.',
    isoPublished: '2026-11-30',
    isoModified: '2026-12-03',
  },
  'strategi-toefl-itp-target-500-cpns-bumn': {
    title: 'Strategi Tembus TOEFL ITP 500+ untuk Syarat CPNS, BUMN & Beasiswa',
    description:
      'Strategi tembus skor TOEFL ITP 500+ untuk syarat CPNS, BUMN, dan beasiswa: konversi skor ETS 310-677, teknik Listening, 10 pola Structure, dan skimming Reading.',
    isoPublished: '2026-11-30',
    isoModified: '2026-12-03',
  },
  'panduan-ielts-academic-general-band-7': {
    title: 'IELTS Academic vs General Training: Peta Strategi Menuju Band 6.5–7.5',
    description:
      'Perbedaan IELTS Academic vs General Training, rubrik penilaian 4 skill (Listening, Reading, Writing, Speaking), dan peta strategi menuju Band 6.5 sampai 7.5.',
    isoPublished: '2026-11-29',
    isoModified: '2026-12-03',
  },
  'perbandingan-jalur-cpns-bumn-lpdp-2026': {
    title: 'CPNS 2026 vs RBB BUMN vs Beasiswa LPDP: Strategi Belajar Sekali Jalan',
    description:
      'Perbandingan jalur CPNS 2026, Rekrutmen Bersama BUMN, dan Beasiswa LPDP: irisan 70% materi tes (TIU/TKD/TBS & TOEFL) dan jadwal belajar paralel 90 menit.',
    isoPublished: '2026-11-29',
    isoModified: '2026-12-03',
  },
};

const PRIVATE_PATHS = new Set([
  '/dashboard',
  '/tryout',
  '/tryout-skd',
  '/tryout-skb',
  '/latihan',
  '/analisis',
  '/leaderboard',
  '/materi',
  '/rumus',
  '/ujian',
  '/profil',
  '/lengkapi-profil',
  '/bank-soal',
  '/import-soal',
]);

function normalizeEdgePathname(pathname: string): string {
  const clean = pathname.trim() || '/';
  if (clean === '/') return '/';
  return clean.replace(/\/+$/, '');
}

function buildOrgNode(): Record<string, unknown> {
  return {
    '@type': 'EducationalOrganization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ['LokaUji 2026', 'cpnstoefl.pages.dev'],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon-96x96.png`,
    description:
      'Platform simulasi CAT CPNS 2026 (SKD TWK, TIU, TKP, SKB), TOEFL ITP Prediction skala ETS 310-677, Tes IQ psikometri, katalog formasi, dan kalkulator gaji ASN.',
    inLanguage: 'id-ID',
    sameAs: ['https://github.com/pandooat/CPNS-TOEFL'],
  };
}

function buildSiteNavNode(): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#navigation`,
    name: 'Navigasi Utama LokaUji',
    itemListElement: PRIMARY_SITELINK_HUBS.map((hub, index) => ({
      '@type': 'SiteNavigationElement',
      position: index + 1,
      name: hub.name,
      description: hub.description,
      url: `${SITE_URL}${hub.path}`,
    })),
  };
}

function buildBreadcrumbNode(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function shouldBypassEdgeSeo(pathname: string, method: string): boolean {
  if (method !== 'GET' && method !== 'HEAD') return true;
  if (pathname.startsWith('/api/')) return true;
  if (pathname.startsWith('/assets/') || pathname.startsWith('/audio/') || pathname.startsWith('/data-formasi/')) {
    return true;
  }
  // Static file with extension (e.g. .js, .css, .png, .xml, .txt, .json, .ico, .svg)
  const lastSegment = pathname.split('/').pop() ?? '';
  if (lastSegment.includes('.')) return true;
  return false;
}

export function resolveEdgeRouteSeo(pathname: string, search = ''): EdgeRouteSeo {
  const normalized = normalizeEdgePathname(pathname);
  const params = new URLSearchParams(search);
  const orgNode = buildOrgNode();
  const navNode = buildSiteNavNode();

  // Legacy ?blog=<slug> or clean /blog/:slug
  const legacyBlogSlug = params.get('blog')?.trim();
  const slugFromPath = normalized.startsWith('/blog/')
    ? decodeURIComponent(normalized.slice('/blog/'.length)).trim()
    : '';
  const blogSlug = slugFromPath && !slugFromPath.includes('/') ? slugFromPath : legacyBlogSlug || '';

  if (blogSlug && BLOG_EDGE_META[blogSlug]) {
    const post = BLOG_EDGE_META[blogSlug];
    const canonicalPath = `/blog/${encodeURIComponent(blogSlug)}`;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    return {
      canonicalPath,
      canonicalUrl,
      title: `${post.title} · ${SITE_NAME}`,
      description: post.description,
      robots: 'index, follow',
      ogType: 'article',
      h1: post.title,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'BlogPosting',
            '@id': `${canonicalUrl}#article`,
            headline: post.title,
            description: post.description,
            datePublished: post.isoPublished,
            dateModified: post.isoModified,
            inLanguage: 'id-ID',
            mainEntityOfPage: canonicalUrl,
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: 'Blog & Playbook', path: '/blog' },
            { name: post.title, path: canonicalPath },
          ]),
        ],
      },
    };
  }

  if (normalized === '/formasi' || normalized === '/cari-formasi') {
    const canonicalUrl = `${SITE_URL}/formasi`;
    return {
      canonicalPath: '/formasi',
      canonicalUrl,
      title: `Formasi CPNS 2026 & Analisis Keketatan · ${SITE_NAME}`,
      description:
        'Bandingkan kuota, rasio pelamar, batas lolos SKB (3x kuota), syarat skor TOEFL ITP, dan target skor SKD aman untuk formasi CPNS 2026.',
      robots: 'index, follow',
      ogType: 'website',
      h1: 'Formasi CPNS 2026 & Analisis Keketatan',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#page`,
            name: 'Formasi CPNS 2026 & Analisis Keketatan',
            url: canonicalUrl,
            inLanguage: 'id-ID',
          },
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: 'Formasi CPNS 2026', path: '/formasi' },
          ]),
        ],
      },
    };
  }

  if (normalized === '/kalkulator-gaji' || normalized === '/gaji' || normalized === '/gaji/kalkulator') {
    const canonicalUrl = `${SITE_URL}/kalkulator-gaji`;
    return {
      canonicalPath: '/kalkulator-gaji',
      canonicalUrl,
      title: `Kalkulator Gaji CPNS, PNS & PPPK 2026 · ${SITE_NAME}`,
      description:
        'Hitung estimasi take-home pay CPNS, PNS (PP 5/2024), dan PPPK (Perpres 11/2024) lengkap dengan Tukin 30 instansi pusat, potongan JKN, THR, Gaji ke-13, dan bandingkan 2 instansi.',
      robots: 'index, follow',
      ogType: 'website',
      h1: 'Kalkulator Gaji CPNS, PNS & PPPK 2026',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'WebApplication',
            '@id': `${canonicalUrl}#calculator`,
            name: 'Kalkulator Gaji CPNS, PNS & PPPK 2026 LokaUji',
            url: canonicalUrl,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Web',
            inLanguage: 'id-ID',
            provider: { '@id': `${SITE_URL}/#organization` },
          },
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: 'Kalkulator Gaji ASN', path: '/kalkulator-gaji' },
          ]),
        ],
      },
    };
  }

  if (normalized === '/flashcard' || normalized === '/flashcards' || normalized === '/anki' || normalized === '/srs') {
    const canonicalUrl = `${SITE_URL}/flashcard`;
    return {
      canonicalPath: '/flashcard',
      canonicalUrl,
      title: `Flashcard Spaced Repetition (Anki FSRS) SKD, SKB & TOEFL · ${SITE_NAME}`,
      description:
        'Kuasai pasal UUD 1945, rumus cepat TIU, audit BPKP/APBN, dan grammar/vocab TOEFL dengan sistem Flashcard Spaced Repetition FSRS-5 ala Anki lengkap dengan Cloze, Audio TTS, Mode Cram, dan Heatmap.',
      robots: 'index, follow',
      ogType: 'website',
      h1: 'Flashcard Spaced Repetition (Anki FSRS)',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'WebApplication',
            '@id': `${canonicalUrl}#flashcards`,
            name: 'Flashcard SRS FSRS-5 LokaUji',
            url: canonicalUrl,
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web',
            inLanguage: 'id-ID',
            provider: { '@id': `${SITE_URL}/#organization` },
          },
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: 'Flashcard SRS', path: '/flashcard' },
          ]),
        ],
      },
    };
  }

  if (normalized === '/tes-iq' || normalized === '/iq') {
    const canonicalUrl = `${SITE_URL}/tes-iq`;
    return {
      canonicalPath: '/tes-iq',
      canonicalUrl,
      title: `Tes IQ Psikometri (Raven / Mensa & CFIT-IST) · ${SITE_NAME}`,
      description:
        'Tes IQ psikometri standar SD 15: Mode Raven/Mensa (35 matriks 3x3, 25 menit) dan Baterai CFIT-IST (4 subtes, 48 soal) lengkap dengan Kurva Bel, Radar 4 Dimensi, dan pembahasan pola.',
      robots: 'index, follow',
      ogType: 'website',
      h1: 'Tes IQ Psikometri',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'WebApplication',
            '@id': `${canonicalUrl}#iqtest`,
            name: 'Tes IQ Psikometri LokaUji (SD 15)',
            url: canonicalUrl,
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web',
            inLanguage: 'id-ID',
            provider: { '@id': `${SITE_URL}/#organization` },
          },
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: 'Tes IQ Psikometri', path: '/tes-iq' },
          ]),
        ],
      },
    };
  }

  if (normalized === '/jadwal-cpns' || normalized === '/jadwal') {
    const canonicalUrl = `${SITE_URL}/jadwal-cpns`;
    return {
      canonicalPath: '/jadwal-cpns',
      canonicalUrl,
      title: `Jadwal Resmi CPNS 2026 & Checklist SSCASN · ${SITE_NAME}`,
      description:
        'Jadwal resmi 15 tahapan seleksi CPNS 2026 sesuai Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026 lengkap dengan hitung mundur, checklist berkas, dan file kalender .ics.',
      robots: 'index, follow',
      ogType: 'website',
      h1: 'Jadwal Resmi CPNS 2026',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: 'Jadwal CPNS 2026', path: '/jadwal-cpns' },
          ]),
        ],
      },
    };
  }

  if (normalized === '/blog' || normalized.startsWith('/blog/')) {
    const canonicalUrl = `${SITE_URL}/blog`;
    return {
      canonicalPath: '/blog',
      canonicalUrl,
      title: `Blog & Playbook Lulus CPNS 2026 & TOEFL · ${SITE_NAME}`,
      description:
        'Kumpulan 9 panduan mendalam CPNS 2026, jadwal resmi SSCASN BKN, checklist administrasi anti-TMS, kisi-kisi SKD, TOEFL ITP 500+, IELTS, dan RBB BUMN.',
      robots: 'index, follow',
      ogType: 'website',
      h1: 'Blog & Playbook Lulus CPNS 2026 & TOEFL',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'Blog',
            '@id': `${canonicalUrl}#blog`,
            name: 'Blog & Playbook LokaUji',
            url: canonicalUrl,
            inLanguage: 'id-ID',
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: 'Blog & Playbook', path: '/blog' },
          ]),
        ],
      },
    };
  }

  if (normalized === '/kebijakan-privasi' || normalized === '/syarat-ketentuan') {
    const isPrivacy = normalized === '/kebijakan-privasi';
    const label = isPrivacy ? 'Kebijakan Privasi' : 'Syarat & Ketentuan';
    const canonicalUrl = `${SITE_URL}${normalized}`;
    return {
      canonicalPath: normalized,
      canonicalUrl,
      title: `${label} · ${SITE_NAME}`,
      description: `${label} penggunaan platform simulasi CAT CPNS 2026, TOEFL ITP, dan Tes IQ LokaUji.`,
      robots: 'index, follow',
      ogType: 'website',
      h1: label,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          buildBreadcrumbNode([
            { name: 'Beranda', path: '/' },
            { name: label, path: normalized },
          ]),
        ],
      },
    };
  }

  if (PRIVATE_PATHS.has(normalized)) {
    const canonicalUrl = `${SITE_URL}${normalized}`;
    return {
      canonicalPath: normalized,
      canonicalUrl,
      title: `Ruang Belajar Member · ${SITE_NAME}`,
      description: 'Dashboard dan ruang latihan member LokaUji untuk persiapan CAT CPNS 2026 & TOEFL ITP.',
      robots: 'noindex, nofollow',
      ogType: 'website',
      h1: 'Ruang Belajar Member LokaUji',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [orgNode],
      },
    };
  }

  // Homepage (/) and fallback
  return {
    canonicalPath: '/',
    canonicalUrl: `${SITE_URL}/`,
    title: `Tryout SKD CPNS 2026 & TOEFL ITP Gratis, Langsung Dibahas · ${SITE_NAME}`,
    description:
      'Kerjakan tryout SKD CPNS 2026 (CAT BKN 110 soal) dan TOEFL ITP Prediction skala ETS 310-677 dengan audio Listening, analisis formasi, kalkulator gaji ASN, dan Tes IQ gratis.',
    robots: 'index, follow',
    ogType: 'website',
    h1: 'Tryout SKD CPNS 2026 & TOEFL ITP, langsung dibahas.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: SITE_NAME,
          alternateName: ['LokaUji 2026', 'cpnstoefl.pages.dev'],
          url: `${SITE_URL}/`,
          inLanguage: 'id-ID',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        navNode,
        {
          '@type': 'WebApplication',
          name: 'LokaUji Simulasi CAT CPNS & TOEFL ITP',
          url: `${SITE_URL}/`,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Web',
          inLanguage: 'id-ID',
          provider: { '@id': `${SITE_URL}/#organization` },
        },
      ],
    },
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildNoscriptFallbackHtml(seo: EdgeRouteSeo): string {
  const links = PRIMARY_SITELINK_HUBS.map(
    (h) => `<li><a href="${h.path}">${escapeHtml(h.name)}</a>: ${escapeHtml(h.description)}</li>`
  ).join('');
  return `<noscript><main><h1>${escapeHtml(seo.h1)}</h1><p>${escapeHtml(seo.description)}</p><nav aria-label="Navigasi utama"><ul>${links}</ul></nav></main></noscript>`;
}
