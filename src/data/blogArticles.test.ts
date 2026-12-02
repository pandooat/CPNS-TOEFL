import { describe, expect, it } from 'vitest';
import { BLOG_ARTICLES, BLOG_CATEGORY_META, type BlogCategory } from './blogArticles';

const EMOJI_RE = /[\u{1F300}-\u{1FAFF}]/u;

describe('blogArticles catalog integrity', () => {
  it('contains 8 curated articles with unique slugs covering all categories', () => {
    expect(BLOG_ARTICLES.length).toBeGreaterThanOrEqual(8);
    const slugs = new Set(BLOG_ARTICLES.map((a) => a.slug));
    expect(slugs.size).toBe(BLOG_ARTICLES.length);

    const categoriesPresent = new Set(BLOG_ARTICLES.map((a) => a.category));
    const expected: BlogCategory[] = ['PLAYBOOK', 'CPNS', 'BUMN', 'TOEFL', 'IELTS', 'KARIER'];
    for (const cat of expected) {
      expect(categoriesPresent.has(cat), `Missing blog category: ${cat}`).toBe(true);
      expect(BLOG_CATEGORY_META[cat]).toBeDefined();
    }
  });

  it('includes the featured Playbook Mentor 1x Tes Lolos article with all 4 phases, SKD table, and 40/60 formula', () => {
    const playbook = BLOG_ARTICLES.find((a) => a.slug === 'playbook-lulus-cpns-2026-1x-tes');
    expect(playbook).toBeDefined();
    expect(playbook?.featured).toBe(true);
    expect(playbook?.sections.length).toBeGreaterThanOrEqual(5);

    const allBlocks = playbook!.sections.flatMap((s) => s.blocks);
    expect(allBlocks.some((b) => b.type === 'table')).toBe(true);
    expect(
      allBlocks.some((b) => b.type === 'formula' && b.expression.includes('60%'))
    ).toBe(true);
  });

  it('includes the interactive CPNS 2026 Official Schedule article with BKN video embed and PDF v1.1 guide', () => {
    const official = BLOG_ARTICLES.find(
      (a) => a.slug === 'resmi-dibuka-jadwal-lengkap-seleksi-cpns-2026'
    );
    expect(official).toBeDefined();
    const allBlocks = official!.sections.flatMap((s) => s.blocks);
    expect(
      allBlocks.some(
        (b) =>
          b.type === 'video' &&
          b.src === 'https://sscasn.bkn.go.id/assets/video/tutorial_pendaftaran_akun_sscasn_v1_0.mp4'
      )
    ).toBe(true);
    expect(
      allBlocks.some(
        (b) =>
          b.type === 'document' &&
          b.officialUrl ===
            'https://sscasn.bkn.go.id/assets/dokumen/buku_panduan_pendaftaran_sscasn_v1_1.pdf'
      )
    ).toBe(true);
    expect(allBlocks.some((b) => b.type === 'interactive_schedule')).toBe(true);
  });

  it('keeps titles and section headings free of decorative emoji slop', () => {
    for (const article of BLOG_ARTICLES) {
      expect(EMOJI_RE.test(article.title), `Emoji in title: ${article.title}`).toBe(false);
      for (const sec of article.sections) {
        expect(EMOJI_RE.test(sec.heading), `Emoji in heading: ${sec.heading}`).toBe(false);
      }
    }
  });
});
