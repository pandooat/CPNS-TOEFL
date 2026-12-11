import { describe, expect, it } from 'vitest';
import {
  PRIMARY_SITELINK_HUBS,
  SITE_URL,
  buildNoscriptFallbackHtml,
  resolveEdgeRouteSeo,
  shouldBypassEdgeSeo,
} from './routeSeo';

describe('Cloudflare Edge SSR route SEO metadata', () => {
  it('bypasses API routes, static assets, and non-GET requests', () => {
    expect(shouldBypassEdgeSeo('/api/auth/me', 'GET')).toBe(true);
    expect(shouldBypassEdgeSeo('/assets/index-abc.js', 'GET')).toBe(true);
    expect(shouldBypassEdgeSeo('/sitemap.xml', 'GET')).toBe(true);
    expect(shouldBypassEdgeSeo('/robots.txt', 'GET')).toBe(true);
    expect(shouldBypassEdgeSeo('/formasi', 'POST')).toBe(true);

    expect(shouldBypassEdgeSeo('/', 'GET')).toBe(false);
    expect(shouldBypassEdgeSeo('/formasi', 'GET')).toBe(false);
    expect(shouldBypassEdgeSeo('/kalkulator-gaji', 'HEAD')).toBe(false);
    expect(shouldBypassEdgeSeo('/blog/playbook-lulus-cpns-2026-1x-tes', 'GET')).toBe(false);
  });

  it('resolves unique titles, descriptions, canonicals, and SiteNavigationElement for public sitelink routes', () => {
    const home = resolveEdgeRouteSeo('/');
    expect(home.robots).toBe('index, follow');
    expect(home.canonicalUrl).toBe(`${SITE_URL}/`);
    const homeGraph = home.jsonLd['@graph'] as Record<string, unknown>[];
    expect(homeGraph.some((n) => n['@type'] === 'WebSite' && n['name'] === 'LokaUji')).toBe(true);
    expect(homeGraph.some((n) => n['@type'] === 'ItemList' && n['@id'] === `${SITE_URL}/#navigation`)).toBe(true);

    const formasi = resolveEdgeRouteSeo('/formasi');
    const gaji = resolveEdgeRouteSeo('/gaji/kalkulator/');
    const iq = resolveEdgeRouteSeo('/tes-iq');
    const jadwal = resolveEdgeRouteSeo('/jadwal-cpns');
    const blog = resolveEdgeRouteSeo('/blog');

    expect(formasi.canonicalUrl).toBe(`${SITE_URL}/formasi`);
    expect(gaji.canonicalUrl).toBe(`${SITE_URL}/kalkulator-gaji`);
    expect(iq.canonicalUrl).toBe(`${SITE_URL}/tes-iq`);
    expect(jadwal.canonicalUrl).toBe(`${SITE_URL}/jadwal-cpns`);
    expect(blog.canonicalUrl).toBe(`${SITE_URL}/blog`);

    // Every sitelink hub has a distinct title and meta description
    const titles = new Set([home.title, formasi.title, gaji.title, iq.title, jadwal.title, blog.title]);
    const descs = new Set([home.description, formasi.description, gaji.description, iq.description, jadwal.description, blog.description]);
    expect(titles.size).toBe(6);
    expect(descs.size).toBe(6);
  });

  it('resolves blog article details and marks private/auth routes as noindex', () => {
    const article = resolveEdgeRouteSeo('/blog/playbook-lulus-cpns-2026-1x-tes');
    expect(article.ogType).toBe('article');
    expect(article.robots).toBe('index, follow');
    expect(article.canonicalUrl).toBe(`${SITE_URL}/blog/playbook-lulus-cpns-2026-1x-tes`);
    expect(article.title).toContain('Playbook Mentor');

    for (const priv of ['/dashboard', '/tryout', '/profil', '/ujian', '/bank-soal']) {
      const seo = resolveEdgeRouteSeo(priv);
      expect(seo.robots).toBe('noindex, nofollow');
    }
  });

  it('builds semantic noscript fallback containing all primary sitelink hubs', () => {
    const html = buildNoscriptFallbackHtml(resolveEdgeRouteSeo('/'));
    expect(html).toContain('<noscript>');
    for (const hub of PRIMARY_SITELINK_HUBS) {
      expect(html).toContain(`href="${hub.path}"`);
    }
  });
});
