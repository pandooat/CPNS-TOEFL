import {
  buildNoscriptFallbackHtml,
  resolveEdgeRouteSeo,
  shouldBypassEdgeSeo,
} from './_lib/routeSeo';

export const onRequest: PagesFunction = async (context) => {
  const { request } = context;
  const url = new URL(request.url);

  if (shouldBypassEdgeSeo(url.pathname, request.method)) {
    return context.next();
  }

  const response = await context.next();
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const seo = resolveEdgeRouteSeo(url.pathname, url.search);
  const safeJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
  const noscriptHtml = buildNoscriptFallbackHtml(seo);

  return new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(seo.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[name="robots"]', {
      element(el) {
        el.setAttribute('content', seo.robots);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', seo.canonicalUrl);
      },
    })
    .on('meta[property="og:type"]', {
      element(el) {
        el.setAttribute('content', seo.ogType);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', seo.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', seo.canonicalUrl);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', seo.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('script[type="application/ld+json"]', {
      element(el) {
        el.setInnerContent(safeJsonLd, { html: false });
      },
    })
    .on('body', {
      element(el) {
        el.append(noscriptHtml, { html: true });
      },
    })
    .transform(response);
};
