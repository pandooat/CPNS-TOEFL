import { BLOG_ARTICLES } from '../data/blogArticles';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
import {
  getAuthorProfile,
  getBlogAeoEnrichment,
  HOME_AEO_FAQS,
  SITE_NAME,
  SITE_URL,
} from '../data/seoAeoGraph';
import { SSCASN_2026_STAGES } from '../data/sscasnTimeline';
import type { AppView } from '../types/question';
import { buildPathForView, getDocumentTitleForRoute } from './router';

const INDEXABLE_VIEWS: ReadonlySet<AppView> = new Set([
  'dashboard',
  'flashcards',
  'iqtest',
  'formations',
  'salary',
  'timeline',
  'blog',
  'privacy',
  'terms',
]);

export interface RouteSeoPayload {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

function buildBreadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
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

function buildOrganizationNode(): Record<string, unknown> {
  return {
    '@type': 'EducationalOrganization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Platform latihan CAT CPNS 2026 (SKD TWK, TIU, TKP, dan SKB) serta simulasi TOEFL ITP berskala ETS 310-677 dengan katalog keketatan formasi dan jadwal resmi SSCASN.',
    inLanguage: 'id-ID',
    sameAs: ['https://github.com/pandooat/CPNS-TOEFL'],
  };
}

export function buildRouteSeoPayload(view: AppView, blogSlug: string | null): RouteSeoPayload {
  const path = buildPathForView(view, blogSlug);
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const robots = INDEXABLE_VIEWS.has(view) ? 'index, follow' : 'noindex, nofollow';
  const orgNode = buildOrganizationNode();

  // Blog article detail page (/blog/:slug)
  if (view === 'blog' && blogSlug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === blogSlug);
    const aeo = article ? getBlogAeoEnrichment(article.slug) : null;
    if (article && aeo) {
      const authorProfile = getAuthorProfile(article.author);
      const graph: Record<string, unknown>[] = [
        orgNode,
        {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          headline: article.title,
          description: aeo.metaDescription,
          datePublished: aeo.isoPublished,
          dateModified: aeo.isoModified,
          inLanguage: 'id-ID',
          mainEntityOfPage: canonicalUrl,
          keywords: [aeo.primaryKeyword, ...article.tags].join(', '),
          articleSection: aeo.cluster,
          author: {
            '@type': 'Organization',
            name: authorProfile.name,
            description: authorProfile.credentials,
            url: SITE_URL,
          },
          publisher: { '@id': `${SITE_URL}/#organization` },
          citation: aeo.officialSources.map((src) => src.url),
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: aeo.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
        buildBreadcrumbSchema([
          { name: 'Beranda', path: '/' },
          { name: 'Blog & Panduan', path: '/blog' },
          { name: article.title, path },
        ]),
      ];

      return {
        title: `${article.title} | ${SITE_NAME}`,
        description: aeo.metaDescription,
        canonicalUrl,
        robots,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph,
        },
      };
    }
  }

  // Blog index (/blog)
  if (view === 'blog') {
    return {
      title: getDocumentTitleForRoute('blog'),
      description:
        'Kumpulan 9 panduan mendalam CPNS 2026, jadwal resmi SSCASN BKN, checklist administrasi anti-TMS, kisi-kisi SKD, TOEFL ITP 500+, IELTS, dan RBB BUMN.',
      canonicalUrl,
      robots,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'Blog',
            '@id': `${canonicalUrl}#blog`,
            name: 'Blog & Panduan Seleksi LokaUji 2026',
            url: canonicalUrl,
            inLanguage: 'id-ID',
            publisher: { '@id': `${SITE_URL}/#organization` },
            blogPost: BLOG_ARTICLES.map((a) => ({
              '@type': 'BlogPosting',
              headline: a.title,
              url: `${SITE_URL}/blog/${a.slug}`,
            })),
          },
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Blog & Panduan', path: '/blog' },
          ]),
        ],
      },
    };
  }

  // Katalog & Analisis Formasi (/formasi)
  if (view === 'formations') {
    return {
      title: getDocumentTitleForRoute('formations'),
      description:
        'Bandingkan kuota, rasio pelamar, batas lolos SKB (3x kuota), syarat skor TOEFL ITP, dan target skor SKD aman untuk 15 instansi prioritas CPNS 2026.',
      canonicalUrl,
      robots,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#page`,
            name: 'Katalog & Analisis Keketatan Formasi CPNS 2026',
            url: canonicalUrl,
            inLanguage: 'id-ID',
            about: {
              '@type': 'Dataset',
              name: 'Data Perbandingan 15 Formasi Prioritas CPNS 2026',
              description: `Katalog ${CPNS_2026_FORMATIONS.length} formasi instansi pusat CPNS 2026 mencakup kuota, rasio keketatan, batas lolos SKB 3x, dan syarat TOEFL ITP.`,
              creator: { '@id': `${SITE_URL}/#organization` },
            },
          },
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Formasi CPNS 2026', path: '/formasi' },
          ]),
        ],
      },
    };
  }

  // Kalkulator Gaji ASN (/kalkulator-gaji)
  if (view === 'salary') {
    return {
      title: getDocumentTitleForRoute('salary'),
      description:
        'Hitung estimasi take-home pay CPNS, PNS (PP 5/2024), dan PPPK (Perpres 11/2024) lengkap dengan Tukin 30 instansi pusat, TPP pemda, potongan pensiun/THT & JKN 1%, proyeksi THR & Gaji ke-13, serta fitur bandingkan 2 instansi.',
      canonicalUrl,
      robots,
      ogType: 'website',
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
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Kalkulator Gaji ASN', path: '/kalkulator-gaji' },
          ]),
        ],
      },
    };
  }

  // Jadwal Resmi CPNS 2026 (/jadwal-cpns)
  if (view === 'timeline') {
    return {
      title: getDocumentTitleForRoute('timeline'),
      description:
        'Jadwal resmi 15 tahapan seleksi CPNS 2026 sesuai Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026 lengkap dengan hitung mundur, checklist berkas, dan file .ics.',
      canonicalUrl,
      robots,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#stages`,
            name: '15 Tahapan Resmi Seleksi CASN 2026 BKN',
            numberOfItems: SSCASN_2026_STAGES.length,
            itemListElement: SSCASN_2026_STAGES.map((stage) => ({
              '@type': 'ListItem',
              position: stage.step,
              name: `${stage.title} (${stage.dateLabel})`,
              description: stage.detail,
            })),
          },
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Jadwal CPNS 2026', path: '/jadwal-cpns' },
          ]),
        ],
      },
    };
  }

  // Flashcard Spaced Repetition FSRS (/flashcard)
  if (view === 'flashcards') {
    return {
      title: getDocumentTitleForRoute('flashcards'),
      description:
        'Belajar hafalan SKD (TWK, TIU, TKP), SKB (BPKP, Kemenkeu, CAATS), dan TOEFL ITP dengan Flashcard Spaced Repetition FSRS-5 ala Anki: Cloze Deletion, Audio TOEFL, Mode Cram, Auto-Deck Soal Salah, dan sinkronisasi cloud.',
      canonicalUrl,
      robots,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Flashcard SRS (Anki FSRS)', path: '/flashcard' },
          ]),
        ],
      },
    };
  }

  // Tes IQ Psikometri Real (/tes-iq)
  if (view === 'iqtest') {
    return {
      title: getDocumentTitleForRoute('iqtest'),
      description:
        'Tes IQ psikometri real berstandar SD = 15: Mode 1 Matriks Progresif 3×3 (Raven/Mensa 35 soal, 25 menit) & Mode 2 Baterai Lengkap CFIT + IST (4 subtes, 48 soal) lengkap dengan Kurva Bel, Radar Kognitif, Kartu Hasil PNG, dan pembahasan pola visual.',
      canonicalUrl,
      robots,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: 'Tes IQ Psikometri Real', path: '/tes-iq' },
          ]),
        ],
      },
    };
  }

  // Legal pages
  if (view === 'privacy' || view === 'terms') {
    const label = view === 'privacy' ? 'Kebijakan Privasi' : 'Syarat & Ketentuan';
    return {
      title: getDocumentTitleForRoute(view),
      description: `${label} penggunaan platform simulasi CAT CPNS 2026 dan TOEFL ITP LokaUji.`,
      canonicalUrl,
      robots,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          buildBreadcrumbSchema([
            { name: 'Beranda', path: '/' },
            { name: label, path },
          ]),
        ],
      },
    };
  }

  // Homepage (/) or non-indexed app routes
  return {
    title: getDocumentTitleForRoute(view),
    description:
      'Tryout SKD CPNS 2026 (CAT BKN 110 soal) & TOEFL ITP Prediction skala ETS 310-677 dengan audio Listening, analisis formasi, kalkulator gaji ASN, Tes IQ, dan pembahasan visual langsung.',
    canonicalUrl,
    robots,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: 'LokaUji',
          alternateName: [SITE_NAME, 'cpnstoefl.pages.dev'],
          url: `${SITE_URL}/`,
          inLanguage: 'id-ID',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_URL}/#navigation`,
          name: 'Navigasi Utama LokaUji',
          itemListElement: [
            { '@type': 'SiteNavigationElement', position: 1, name: 'Formasi CPNS 2026', url: `${SITE_URL}/formasi` },
            { '@type': 'SiteNavigationElement', position: 2, name: 'Kalkulator Gaji ASN', url: `${SITE_URL}/kalkulator-gaji` },
            { '@type': 'SiteNavigationElement', position: 3, name: 'Tes IQ Psikometri', url: `${SITE_URL}/tes-iq` },
            { '@type': 'SiteNavigationElement', position: 4, name: 'Jadwal Resmi CPNS 2026', url: `${SITE_URL}/jadwal-cpns` },
            { '@type': 'SiteNavigationElement', position: 5, name: 'Blog & Playbook CPNS', url: `${SITE_URL}/blog` },
          ],
        },
        {
          '@type': 'WebApplication',
          name: 'LokaUji Simulasi CAT CPNS & TOEFL ITP',
          url: SITE_URL,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Web',
          inLanguage: 'id-ID',
          provider: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_URL}/#faq`,
          mainEntity: HOME_AEO_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

function upsertMeta(selector: string, attrs: Record<string, string>, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, payload: Record<string, unknown>): void {
  let script = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function applyRouteSeoMetadata(view: AppView, blogSlug: string | null): RouteSeoPayload {
  const seo = buildRouteSeoPayload(view, blogSlug);

  if (typeof document !== 'undefined') {
    document.title = seo.title;
    upsertMeta('meta[name="description"]', { name: 'description' }, seo.description);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, seo.robots);
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, seo.ogType);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, seo.canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, seo.description);
    upsertCanonical(seo.canonicalUrl);
    upsertJsonLd('lokauji-route-schema', seo.jsonLd);
  }

  return seo;
}
