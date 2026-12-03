import { describe, expect, it } from 'vitest';
import { BLOG_ARTICLES } from './blogArticles';
import { BLOG_AEO_DATA, getAuthorProfile, HOME_AEO_FAQS } from './seoAeoGraph';
import { buildRouteSeoPayload } from '../utils/seoManager';

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const GENERIC_ANCHORS = new Set([
  'klik di sini',
  'click here',
  'baca selengkapnya',
  'read more',
  'learn more',
  'pelajari lebih lanjut',
  'di sini',
]);

describe('SEO-AEO Blog Writer, Internal Linking & Authority Builder integrity', () => {
  it('provides complete AEO enrichment (TL;DR, definition, 5 FAQs <= 50 words, citations) for all 9 blog articles', () => {
    expect(BLOG_ARTICLES.length).toBeGreaterThanOrEqual(9);

    for (const art of BLOG_ARTICLES) {
      const aeo = BLOG_AEO_DATA[art.slug];
      expect(aeo, `Missing AEO enrichment for ${art.slug}`).toBeDefined();

      expect(aeo.tldr.length).toBeGreaterThan(80);
      expect(aeo.definition.length).toBeGreaterThan(40);
      expect(aeo.metaDescription.length).toBeLessThanOrEqual(165);
      expect(aeo.tldr).not.toContain('—');
      expect(aeo.definition).not.toContain('—');
      expect(aeo.metaDescription).not.toContain('—');

      // Exactly 5 FAQs, each answer strictly <= 50 words for AI engine extraction
      expect(aeo.faqs).toHaveLength(5);
      for (const faq of aeo.faqs) {
        expect(faq.question.trim().endsWith('?')).toBe(true);
        const words = countWords(faq.answer);
        expect(words, `FAQ answer too long (${words} words) in ${art.slug}: "${faq.question}"`).toBeLessThanOrEqual(50);
        expect(faq.answer).not.toContain('—');
      }

      // E-E-A-T author profile & authoritative official sources
      const author = getAuthorProfile(art.author);
      expect(author.credentials.length).toBeGreaterThan(20);
      expect(aeo.officialSources.length).toBeGreaterThanOrEqual(2);
      for (const src of aeo.officialSources) {
        expect(src.url.startsWith('https://')).toBe(true);
      }
    }

    // Home AEO FAQs also strictly <= 50 words
    expect(HOME_AEO_FAQS).toHaveLength(5);
    for (const faq of HOME_AEO_FAQS) {
      expect(countWords(faq.answer)).toBeLessThanOrEqual(50);
    }
  });

  it('maintains an orphan-free internal link graph with unique non-generic anchor texts and cluster->pillar links', () => {
    const incomingCounts = new Map<string, number>();
    const anchorTargetPairs = new Set<string>();
    const validTargets = new Set<string>([
      '/',
      '/formasi',
      '/jadwal-cpns',
      '/blog',
      ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
    ]);

    for (const art of BLOG_ARTICLES) {
      const aeo = BLOG_AEO_DATA[art.slug];
      expect(aeo.contextualLinks.length).toBeGreaterThanOrEqual(3);

      // Every cluster article must have at least one Cluster -> Pillar link
      if (aeo.clusterRole === 'cluster') {
        const hasPillarLink = aeo.contextualLinks.some((l) => l.type === 'cluster-to-pillar');
        expect(hasPillarLink, `Cluster article ${art.slug} missing cluster-to-pillar link`).toBe(true);
      }

      for (const lnk of aeo.contextualLinks) {
        expect(validTargets.has(lnk.targetPath), `Broken internal target ${lnk.targetPath}`).toBe(true);

        const normAnchor = lnk.anchorText.trim().toLowerCase();
        expect(GENERIC_ANCHORS.has(normAnchor), `Generic anchor found: ${lnk.anchorText}`).toBe(false);

        // Zero exact-match anchor cannibalization for the same target
        const pairKey = `${lnk.targetPath}::${normAnchor}`;
        expect(anchorTargetPairs.has(pairKey), `Duplicate exact anchor cannibalization: ${pairKey}`).toBe(false);
        anchorTargetPairs.add(pairKey);

        incomingCounts.set(lnk.targetPath, (incomingCounts.get(lnk.targetPath) ?? 0) + 1);
      }

      for (const relSlug of aeo.relatedSlugs) {
        const p = `/blog/${relSlug}`;
        incomingCounts.set(p, (incomingCounts.get(p) ?? 0) + 1);
      }
    }

    // Every single article and core public hub must have >= 1 incoming internal link (zero orphans)
    for (const target of ['/', '/formasi', '/jadwal-cpns', ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`)]) {
      expect(incomingCounts.get(target) ?? 0, `Orphan page detected: ${target}`).toBeGreaterThanOrEqual(1);
    }
  });

  it('builds valid JSON-LD schemas and proper index/noindex robots directives across routes', () => {
    const blogDetail = buildRouteSeoPayload('blog', 'playbook-lulus-cpns-2026-1x-tes');
    expect(blogDetail.robots).toBe('index, follow');
    expect(blogDetail.ogType).toBe('article');
    expect(blogDetail.canonicalUrl).toBe(
      'https://cpnstoefl.pages.dev/blog/playbook-lulus-cpns-2026-1x-tes'
    );
    const graph = blogDetail.jsonLd['@graph'] as Record<string, unknown>[];
    const types = graph.map((n) => n['@type']);
    expect(types).toContain('EducationalOrganization');
    expect(types).toContain('BlogPosting');
    expect(types).toContain('FAQPage');
    expect(types).toContain('BreadcrumbList');

    const homeSeo = buildRouteSeoPayload('dashboard', null);
    expect(homeSeo.robots).toBe('index, follow');

    // Private/auth/admin routes must be noindex
    for (const priv of ['exam', 'progress', 'onboarding', 'profile', 'bank', 'import'] as const) {
      expect(buildRouteSeoPayload(priv, null).robots).toBe('noindex, nofollow');
    }
  });
});
