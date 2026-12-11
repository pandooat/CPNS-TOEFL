import { useEffect, useMemo, useState, type MouseEvent as ReactMouseEvent } from 'react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORY_META,
  type BlogArticle,
  type BlogCategory,
  type BlogContentBlock,
  type BlogCtaAction,
  type SchedulePhaseKey,
} from '../data/blogArticles';
import { getAuthorProfile, getBlogAeoEnrichment } from '../data/seoAeoGraph';
import { getDaysUntil } from '../data/sscasnTimeline';
import { FormattedFormulaText } from './FormattedFormulaText';

const BOOKMARKS_KEY = 'lokauji_blog_bookmarks_v1';
const CHECKLISTS_KEY = 'lokauji_blog_checklists_v1';

interface BlogViewProps {
  initialSlug?: string | null;
  isVip?: boolean;
  hasUsedFreeTryout?: boolean;
  onActiveSlugChange?: (slug: string | null) => void;
  onNavigatePath?: (path: string) => void;
  onTriggerCta: (action: BlogCtaAction['type']) => void;
}

function loadStringList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveStringList(key: string, items: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore quota errors
  }
}

const ALL_CATEGORIES: ('ALL' | BlogCategory)[] = [
  'ALL',
  'PLAYBOOK',
  'CPNS',
  'BUMN',
  'TOEFL',
  'IELTS',
  'KARIER',
];

export function BlogView({
  initialSlug = null,
  isVip = false,
  hasUsedFreeTryout = false,
  onActiveSlugChange,
  onNavigatePath,
  onTriggerCta,
}: BlogViewProps) {
  const handleInternalLinkClick = (e: ReactMouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (path.startsWith('/blog/')) {
      const targetSlug = decodeURIComponent(path.slice('/blog/'.length)).trim();
      if (targetSlug) {
        openArticle(targetSlug);
        return;
      }
    }
    if (path === '/blog') {
      closeArticle();
      return;
    }
    if (onNavigatePath) {
      onNavigatePath(path);
    } else {
      window.location.assign(path);
    }
  };
  const formatCtaLabel = (cta: BlogCtaAction) => {
    if (isVip) return cta.label;
    if (
      cta.type === 'materials_cpns' ||
      cta.type === 'materials_toefl' ||
      cta.type === 'mnemonics'
    ) {
      return `${cta.label} (Login VIP)`;
    }
    if ((cta.type === 'skd' || cta.type === 'toefl') && hasUsedFreeTryout) {
      return `${cta.label} (Login VIP)`;
    }
    return cta.label;
  };
  const [activeSlug, setActiveSlug] = useState<string | null>(() => {
    if (initialSlug && BLOG_ARTICLES.some((a) => a.slug === initialSlug)) {
      return initialSlug;
    }
    return null;
  });
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | BlogCategory>('ALL');
  const [search, setSearch] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadStringList(BOOKMARKS_KEY));
  const [checkedItems, setCheckedItems] = useState<string[]>(() => loadStringList(CHECKLISTS_KEY));
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [schedulePhase, setSchedulePhase] = useState<'ALL' | SchedulePhaseKey>('ALL');
  const [expandedScheduleIds, setExpandedScheduleIds] = useState<string[]>(['sch-2']);
  const [openPdfPreviews, setOpenPdfPreviews] = useState<Record<string, boolean>>({});
  const [videoFailedUrls, setVideoFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    saveStringList(BOOKMARKS_KEY, bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveStringList(CHECKLISTS_KEY, checkedItems);
  }, [checkedItems]);

  useEffect(() => {
    onActiveSlugChange?.(activeSlug);
  }, [activeSlug, onActiveSlugChange]);

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);
  const checkedSet = useMemo(() => new Set(checkedItems), [checkedItems]);

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const toggleChecklistItem = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openArticle = (slug: string) => {
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setActiveSlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = (slug: string) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?blog=${encodeURIComponent(slug)}`;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(shareUrl).then(() => {
        setCopiedSlug(slug);
        window.setTimeout(() => setCopiedSlug(null), 2000);
      });
    }
  };

  const activeArticle: BlogArticle | null = useMemo(
    () => (activeSlug ? BLOG_ARTICLES.find((a) => a.slug === activeSlug) ?? null : null),
    [activeSlug]
  );

  const featuredArticle = useMemo(
    () => BLOG_ARTICLES.find((a) => a.featured) ?? BLOG_ARTICLES[0],
    []
  );

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      if (categoryFilter !== 'ALL' && article.category !== categoryFilter) return false;
      if (onlySaved && !bookmarkSet.has(article.slug)) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, onlySaved, bookmarkSet, search]);

  const showFeaturedHero =
    !search.trim() &&
    !onlySaved &&
    (categoryFilter === 'ALL' || categoryFilter === featuredArticle.category);

  const gridArticles = useMemo(
    () =>
      showFeaturedHero
        ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
        : filteredArticles,
    [filteredArticles, showFeaturedHero, featuredArticle.slug]
  );

  const renderBlock = (block: BlogContentBlock, key: string) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={key} className="blog-p">
            <FormattedFormulaText text={block.text} variant="inline" />
          </p>
        );

      case 'callout':
        return (
          <div key={key} className={`blog-callout blog-callout-${block.tone}`}>
            <div className="blog-callout-title">{block.title}</div>
            <p className="blog-callout-body">
              <FormattedFormulaText text={block.text} variant="inline" />
            </p>
          </div>
        );

      case 'list': {
        const ListTag = block.ordered ? 'ol' : 'ul';
        return (
          <ListTag
            key={key}
            className={block.ordered ? 'blog-list blog-list-ordered' : 'blog-list'}
          >
            {block.items.map((item, idx) => (
              <li key={idx} className="blog-list-item">
                {item.lead && <strong className="blog-list-lead">{item.lead} </strong>}
                <FormattedFormulaText text={item.body} variant="inline" />
              </li>
            ))}
          </ListTag>
        );
      }

      case 'formula':
        return (
          <div key={key} className="blog-formula-box">
            <div className="blog-formula-label">{block.label}</div>
            <div className="blog-formula-expr">
              <FormattedFormulaText text={block.expression} variant="mnemonic" />
            </div>
            {block.note && (
              <p className="blog-formula-note">
                <FormattedFormulaText text={block.note} variant="inline" />
              </p>
            )}
          </div>
        );

      case 'table':
        return (
          <div key={key} className="blog-table-wrap">
            {block.caption && <div className="blog-table-caption">{block.caption}</div>}
            <div className="blog-table-desktop">
              <table className="ledger-table blog-table">
                <thead>
                  <tr>
                    {block.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className={cIdx === 0 ? 'blog-td-lead' : ''}>
                          <FormattedFormulaText text={cell} variant="inline" />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="blog-table-mobile">
              {block.rows.map((row, rIdx) => (
                <div key={rIdx} className="blog-table-mcard">
                  <div className="blog-table-mtitle">{row[0]}</div>
                  <div className="blog-table-mgrid">
                    {row.slice(1).map((cell, cIdx) => (
                      <div key={cIdx} className="blog-table-mcell">
                        <span className="blog-table-mlabel">{block.headers[cIdx + 1]}</span>
                        <strong className="blog-table-mval">
                          <FormattedFormulaText text={cell} variant="inline" />
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'checklist': {
        const doneCount = block.items.filter((i) => checkedSet.has(i.id)).length;
        const pct = Math.round((doneCount / Math.max(1, block.items.length)) * 100);
        return (
          <div key={key} className="blog-checklist-box">
            <div className="blog-checklist-head">
              <span>{block.title ?? 'Checklist Peserta'}</span>
              <span className={`tag tag-nowrap ${doneCount === block.items.length ? 'tag-pass' : 'tag-blue'} mono`}>
                ✓ {doneCount}/{block.items.length} ({pct}%)
              </span>
            </div>
            <div className="meter-bar" aria-hidden="true" style={{ marginBottom: '12px' }}>
              <div
                className={`meter-fill ${doneCount === block.items.length ? 'passed' : ''}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="blog-checklist-items">
              {block.items.map((item) => {
                const isChecked = checkedSet.has(item.id);
                return (
                  <label
                    key={item.id}
                    className={`blog-checklist-row ${isChecked ? 'is-checked' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleChecklistItem(item.id)}
                    />
                    <span className="blog-checklist-text">{item.text}</span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      }

      case 'video': {
        const hasError = Boolean(videoFailedUrls[block.src]);
        return (
          <div key={key} className="blog-media-card">
            <div className="blog-media-head">
              <div style={{ minWidth: 0 }}>
                <div className="blog-media-kicker">{block.sourceLabel}</div>
                <div className="blog-media-title">{block.title}</div>
              </div>
              <span className="tag tag-blue tag-nowrap mono">{block.fileMeta}</span>
            </div>

            {hasError ? (
              <div className="state-box" style={{ margin: 0 }}>
                <p style={{ fontWeight: 600, marginBottom: '6px' }}>
                  Video tidak dapat diputar langsung pada jaringan ini
                </p>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '10px' }}>
                  Buka video tutorial resmi langsung dari server SSCASN BKN melalui tombol di bawah.
                </p>
                <a
                  href={block.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Putar Video Resmi BKN ↗
                </a>
              </div>
            ) : (
              <div className="blog-video-frame">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="blog-video-el"
                  onError={() =>
                    setVideoFailedUrls((prev) => ({ ...prev, [block.src]: true }))
                  }
                >
                  <source src={block.src} type="video/mp4" />
                  Browser Anda tidak mendukung pemutar video HTML5.
                </video>
              </div>
            )}

            <div className="blog-media-foot">
              {block.caption && <p className="blog-media-caption">{block.caption}</p>}
              <a
                href={block.src}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm blog-media-ext"
              >
                Buka Video di Tab Baru ↗
              </a>
            </div>
          </div>
        );
      }

      case 'document': {
        const previewOpen = Boolean(openPdfPreviews[key]);
        return (
          <div key={key} className="blog-doc-card">
            <div className="blog-doc-head">
              <div className="blog-doc-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="blog-media-kicker">Lampiran Resmi BKN</div>
                <div className="blog-media-title">{block.title}</div>
                <span className="mono blog-meta-text">{block.fileMeta}</span>
              </div>
            </div>

            <p className="blog-doc-summary">{block.summary}</p>

            {block.highlights && block.highlights.length > 0 && (
              <ul className="blog-doc-highlights">
                {block.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            )}

            <div className="blog-doc-actions">
              <a
                href={block.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Buka / Unduh PDF Resmi BKN</span>
              </a>

              {block.previewUrl && (
                <button
                  type="button"
                  className={`btn btn-sm ${previewOpen ? 'btn-lime' : 'btn-ghost'}`}
                  aria-expanded={previewOpen}
                  onClick={() =>
                    setOpenPdfPreviews((prev) => ({ ...prev, [key]: !prev[key] }))
                  }
                >
                  <span>{previewOpen ? 'Tutup Pratinjau PDF' : 'Pratinjau PDF di Sini'}</span>
                </button>
              )}
            </div>

            {previewOpen && block.previewUrl && (
              <div className="blog-pdf-viewer-wrap">
                <iframe
                  title={block.title}
                  src={`${block.previewUrl}#view=FitH`}
                  className="blog-pdf-iframe"
                />
                <div className="blog-pdf-fallback-note">
                  Jika pratinjau tidak tampil pada browser HP tertentu, gunakan tombol{' '}
                  <a href={block.officialUrl} target="_blank" rel="noopener noreferrer">
                    Buka / Unduh PDF Resmi BKN
                  </a>
                  .
                </div>
              </div>
            )}
          </div>
        );
      }

      case 'interactive_schedule': {
        const today = new Date();
        const phaseLabels: { id: 'ALL' | SchedulePhaseKey; label: string }[] = [
          { id: 'ALL', label: `Semua (${block.items.length})` },
          { id: 'ADMINISTRASI', label: 'Administrasi' },
          { id: 'SKD', label: 'SKD' },
          { id: 'SKB', label: 'SKB' },
          { id: 'NIP', label: 'Hasil & NIP' },
        ];
        const visibleItems =
          schedulePhase === 'ALL'
            ? block.items
            : block.items.filter((it) => it.phase === schedulePhase);

        return (
          <div key={key} className="blog-schedule-box">
            <div className="blog-schedule-head">
              <div>
                <div className="blog-media-kicker">{block.legalBasis}</div>
                <div className="blog-schedule-sub">{block.title}</div>
              </div>
            </div>

            <div className="blog-cat-bar" role="tablist" aria-label="Filter fase jadwal CPNS 2026">
              {phaseLabels.map((ph) => (
                <button
                  key={ph.id}
                  type="button"
                  role="tab"
                  aria-selected={schedulePhase === ph.id}
                  className={`blog-cat-pill ${schedulePhase === ph.id ? 'active' : ''}`}
                  onClick={() => setSchedulePhase(ph.id)}
                >
                  {ph.label}
                </button>
              ))}
            </div>

            <div className="blog-schedule-list">
              {visibleItems.map((item, idx) => {
                const startDays = getDaysUntil(item.startDate, today);
                const endDays = getDaysUntil(item.endDate, today);
                const statusLabel =
                  endDays < 0
                    ? 'Selesai'
                    : startDays <= 0
                      ? `Aktif · ${endDays}h lagi`
                      : `H-${startDays}`;
                const statusClass =
                  endDays < 0 ? 'tag' : startDays <= 0 ? 'tag tag-lime' : 'tag tag-blue';
                const isOpen = expandedScheduleIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`blog-schedule-item ${startDays <= 0 && endDays >= 0 ? 'is-active' : ''}`}
                  >
                    <button
                      type="button"
                      className="blog-schedule-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpandedScheduleIds((prev) =>
                          prev.includes(item.id)
                            ? prev.filter((x) => x !== item.id)
                            : [...prev, item.id]
                        )
                      }
                    >
                      <span className="blog-schedule-step mono">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="blog-schedule-main">
                        <div className="blog-schedule-meta">
                          <span className="mono blog-schedule-date">{item.dateLabel}</span>
                          <span className={`${statusClass} tag-nowrap`}>{statusLabel}</span>
                        </div>
                        <div className="blog-schedule-title">{item.title}</div>
                      </div>
                      <span className="blog-schedule-caret" aria-hidden="true">
                        {isOpen ? '▴' : '▾'}
                      </span>
                    </button>
                    {isOpen && <div className="blog-schedule-note">{item.note}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      default:
        return null;
    }
  };

  // ==================== ARTICLE READER VIEW ====================
  if (activeArticle) {
    const catMeta = BLOG_CATEGORY_META[activeArticle.category];
    const isBookmarked = bookmarkSet.has(activeArticle.slug);
    const aeo = getBlogAeoEnrichment(activeArticle.slug);
    const authorProfile = getAuthorProfile(activeArticle.author);
    const relatedArticles = aeo
      ? aeo.relatedSlugs
          .map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug))
          .filter((a): a is BlogArticle => Boolean(a))
      : BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(0, 3);

    return (
      <div className="blog-reader-shell">
        {/* Semantic Breadcrumb matching BreadcrumbList JSON-LD */}
        <nav className="aeo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={(e) => handleInternalLinkClick(e, '/')}>
            Beranda
          </a>
          <span aria-hidden="true">/</span>
          <a href="/blog" onClick={(e) => handleInternalLinkClick(e, '/blog')}>
            Blog &amp; Panduan
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{activeArticle.title}</span>
        </nav>

        <div className="blog-reader-topbar">
          <button
            type="button"
            className="btn btn-ghost btn-sm blog-back-btn"
            onClick={closeArticle}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>Semua Artikel</span>
          </button>

          <div className="blog-reader-top-actions">
            {copiedSlug === activeArticle.slug && (
              <span className="tag tag-pass tag-nowrap" role="status">
                Tersalin
              </span>
            )}
            <button
              type="button"
              className={`btn btn-icon-only ${
                copiedSlug === activeArticle.slug ? 'btn-pass-icon' : 'btn-ghost'
              }`}
              aria-label={
                copiedSlug === activeArticle.slug ? 'Tautan disalin' : 'Salin tautan artikel'
              }
              title={copiedSlug === activeArticle.slug ? 'Tautan disalin' : 'Salin tautan'}
              onClick={() => handleCopyLink(activeArticle.slug)}
            >
              {copiedSlug === activeArticle.slug ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className={`btn btn-icon-only ${isBookmarked ? 'btn-lime' : 'btn-ghost'}`}
              aria-label={isBookmarked ? 'Hapus dari tersimpan' : 'Simpan artikel'}
              title={isBookmarked ? 'Tersimpan' : 'Simpan artikel'}
              aria-pressed={isBookmarked}
              onClick={() => toggleBookmark(activeArticle.slug)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </button>
          </div>
        </div>

        <article className="ledger-panel blog-article-paper">
          <header className="blog-article-header">
            <div className="blog-meta-row">
              <span className={`tag tag-nowrap ${catMeta.tagClass}`}>{catMeta.label}</span>
              <span className="mono blog-meta-text">
                {activeArticle.updatedAt} · {activeArticle.readMinutes} mnt baca
              </span>
            </div>
            <h1 className="blog-article-title">{activeArticle.title}</h1>
            <p className="blog-article-subtitle">{activeArticle.subtitle}</p>

            {/* AEO Direct-Answer TL;DR Blockquote immediately after H1 */}
            {aeo && (
              <blockquote className="aeo-tldr-box" aria-label="Ringkasan jawaban langsung">
                <div className="aeo-tldr-label">Ringkasan Cepat (TL;DR)</div>
                <p className="aeo-tldr-text">{aeo.tldr}</p>
                <p className="aeo-definition-text">{aeo.definition}</p>
              </blockquote>
            )}

            <div className="blog-author-line">
              <span>
                Oleh <strong>{authorProfile.name}</strong> · {authorProfile.role}
              </span>
              <div className="blog-tag-row">
                {activeArticle.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </header>

          {activeArticle.sections.length >= 3 && (
            <nav className="blog-toc" aria-label="Daftar isi artikel">
              <div className="blog-toc-label">Lompat ke bagian</div>
              <div className="blog-toc-chips">
                {activeArticle.sections.map((sec) => (
                  <a key={sec.id} href={`#sec-${sec.id}`} className="blog-toc-chip">
                    {sec.kicker ? `${sec.kicker}: ` : ''}
                    {sec.heading}
                  </a>
                ))}
              </div>
            </nav>
          )}

          <div className="blog-article-body">
            {activeArticle.sections.map((sec) => (
              <section key={sec.id} id={`sec-${sec.id}`} className="blog-section">
                {sec.kicker && <div className="blog-section-kicker">{sec.kicker}</div>}
                <h2 className="blog-section-heading">{sec.heading}</h2>
                <div className="blog-section-blocks">
                  {sec.blocks.map((block, bIdx) => renderBlock(block, `${sec.id}-${bIdx}`))}
                </div>
              </section>
            ))}

            {/* SEO-AEO Contextual Internal Linking Block (Pillar & Cluster Graph) */}
            {aeo && aeo.contextualLinks.length > 0 && (
              <section className="aeo-internal-links" aria-labelledby="aeo-links-heading">
                <h2 id="aeo-links-heading" className="blog-section-heading">
                  Panduan &amp; Alat Lanjutan Terkait
                </h2>
                <ul className="aeo-link-list">
                  {aeo.contextualLinks.map((lnk) => (
                    <li key={`${lnk.targetPath}-${lnk.anchorText}`}>
                      {lnk.contextBefore}
                      <a
                        href={lnk.targetPath}
                        onClick={(e) => handleInternalLinkClick(e, lnk.targetPath)}
                      >
                        {lnk.anchorText}
                      </a>
                      {lnk.contextAfter}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* AEO 5-Question FAQ Section (mirrors FAQPage JSON-LD) */}
            {aeo && aeo.faqs.length > 0 && (
              <section className="aeo-faq-section" id="sec-faq" aria-labelledby="aeo-faq-heading">
                <h2 id="aeo-faq-heading" className="blog-section-heading">
                  Pertanyaan yang Sering Diajukan
                </h2>
                <div className="aeo-faq-list">
                  {aeo.faqs.map((faq, idx) => (
                    <details key={faq.question} className="aeo-faq-item" open={idx === 0}>
                      <summary className="aeo-faq-question">{faq.question}</summary>
                      <p className="aeo-faq-answer">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Author Credentials, Editorial Verification & Official Citations */}
            <aside className="eeat-author-card" aria-label="Profil redaksi dan referensi resmi">
              <div className="eeat-author-head">
                <div>
                  <span className="tag tag-pass">Terverifikasi Redaksi</span>
                  <h3 className="eeat-author-name">{authorProfile.name}</h3>
                  <div className="eeat-author-role">{authorProfile.role}</div>
                </div>
                {aeo && (
                  <span className="mono eeat-updated-date">
                    Diperbarui: {activeArticle.updatedAt}
                  </span>
                )}
              </div>
              <p className="eeat-author-bio">{authorProfile.credentials}</p>
              <p className="eeat-review-note">{authorProfile.reviewStandard}</p>

              {aeo && aeo.officialSources.length > 0 && (
                <div className="eeat-sources">
                  <div className="eeat-sources-label">Referensi Resmi:</div>
                  <ul className="eeat-sources-list">
                    {aeo.officialSources.map((src) => (
                      <li key={src.url}>
                        <a href={src.url} target="_blank" rel="noopener noreferrer">
                          {src.label}
                        </a>{' '}
                        <span className="eeat-source-org">({src.authority})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </article>

        {/* Contextual Practice CTA */}
        <section className="result-end-cta" aria-labelledby="blog-cta-heading">
          <div className="result-end-cta-copy">
            <div className="section-kicker">Praktikkan Langsung</div>
            <h2 id="blog-cta-heading" className="result-end-cta-title">
              {activeArticle.ctaTitle}
            </h2>
            <p className="result-end-cta-desc">{activeArticle.ctaDesc}</p>
          </div>
          <div className="result-end-cta-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onTriggerCta(activeArticle.primaryCta.type)}
            >
              <span>{formatCtaLabel(activeArticle.primaryCta)}</span>
            </button>
            {activeArticle.secondaryCta && (
              <button
                type="button"
                className="btn btn-lime"
                onClick={() => onTriggerCta(activeArticle.secondaryCta!.type)}
              >
                <span>{formatCtaLabel(activeArticle.secondaryCta)}</span>
              </button>
            )}
          </div>
        </section>

        {/* Related Articles */}
        <section className="blog-related-section" aria-labelledby="blog-related-heading">
          <h2 id="blog-related-heading" className="section-title" style={{ marginBottom: '12px' }}>
            Baca Panduan Lainnya
          </h2>
          <div className="blog-grid">
            {relatedArticles.map((art) => {
              const rMeta = BLOG_CATEGORY_META[art.category];
              return (
                <article key={art.slug} className="blog-card">
                  <div className="blog-card-top">
                    <span className={`tag tag-nowrap ${rMeta.tagClass}`}>{rMeta.label}</span>
                    <span className="mono blog-meta-text">{art.readMinutes} mnt</span>
                  </div>
                  <h3 className="blog-card-title">{art.title}</h3>
                  <p className="blog-card-excerpt">{art.excerpt}</p>
                  <div className="blog-card-foot">
                    <a
                      href={`/blog/${art.slug}`}
                      className="btn btn-ghost btn-sm"
                      onClick={(e) => handleInternalLinkClick(e, `/blog/${art.slug}`)}
                    >
                      Baca Artikel
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ==================== BLOG INDEX VIEW ====================
  return (
    <div className="blog-shell">
      <header className="blog-index-header">
        <div>
          <div className="section-kicker">Playbook Mentor &amp; Info Seleksi 2026</div>
          <h1 className="page-title">Blog &amp; Panduan Karier</h1>
          <p className="blog-index-sub">
            Strategi lulus CPNS 1x tes dari mentor, checklist anti-TMS, serta panduan terbaru BUMN (RBB), TOEFL ITP, IELTS, dan beasiswa.
          </p>
        </div>

        <div className="blog-search-row">
          <input
            type="search"
            className="input blog-search-input"
            aria-label="Cari artikel blog"
            name="blogSearch"
            autoComplete="off"
            placeholder="Cari playbook, CPNS, BUMN, TOEFL, IELTS…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="button"
            className={`btn btn-sm ${onlySaved ? 'btn-lime' : 'btn-ghost'}`}
            aria-pressed={onlySaved}
            onClick={() => setOnlySaved((v) => !v)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill={onlySaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span>Tersimpan ({bookmarks.length})</span>
          </button>
        </div>

        <div className="blog-cat-bar" role="tablist" aria-label="Filter kategori blog">
          {ALL_CATEGORIES.map((cat) => {
            const label = cat === 'ALL' ? `Semua (${BLOG_ARTICLES.length})` : BLOG_CATEGORY_META[cat].label;
            const isActive = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`blog-cat-pill ${isActive ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Featured Playbook Card */}
      {showFeaturedHero && (
        <section className="blog-featured-shell" aria-label="Artikel unggulan Playbook Mentor">
          <div className="blog-featured-card">
            <div className="blog-featured-copy">
              <div className="blog-meta-row">
                <span className="tag tag-lime tag-nowrap">{featuredArticle.badge}</span>
                <span className="mono blog-meta-text">
                  {featuredArticle.updatedAt} · {featuredArticle.readMinutes} mnt baca
                </span>
              </div>
              <h2 className="blog-featured-title">{featuredArticle.title}</h2>
              <p className="blog-featured-desc">{featuredArticle.subtitle}</p>

              <div className="blog-phase-chips" aria-label="Ringkasan 4 fase playbook">
                <span className="blog-phase-chip">01 · Formasi 154.052</span>
                <span className="blog-phase-chip">02 · SKD 2024 vs 2026</span>
                <span className="blog-phase-chip">03 · Target ≥ 430 &amp; 54 dtk</span>
                <span className="blog-phase-chip">04 · SKB Bobot 60%</span>
              </div>

              <div className="blog-featured-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => openArticle(featuredArticle.slug)}
                >
                  <span>Baca Playbook Lengkap</span>
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${bookmarkSet.has(featuredArticle.slug) ? 'btn-lime' : 'btn-ghost'}`}
                  onClick={() => toggleBookmark(featuredArticle.slug)}
                >
                  <span>{bookmarkSet.has(featuredArticle.slug) ? 'Tersimpan' : 'Simpan'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="state-box">
          <p style={{ fontWeight: 600, marginBottom: '6px' }}>Tidak ada artikel yang cocok</p>
          <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
            Coba ganti kata kunci pencarian atau pilih kategori lain.
          </p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setCategoryFilter('ALL');
              setSearch('');
              setOnlySaved(false);
            }}
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="blog-grid">
          {gridArticles.map((art) => {
            const cMeta = BLOG_CATEGORY_META[art.category];
            const isSaved = bookmarkSet.has(art.slug);
            return (
              <article key={art.slug} className="blog-card">
                <div className="blog-card-top">
                  <span className={`tag tag-nowrap ${cMeta.tagClass}`}>{cMeta.label}</span>
                  <div className="blog-card-top-right">
                    <span className="mono blog-meta-text">{art.readMinutes} mnt</span>
                    <button
                      type="button"
                      className={`btn btn-ghost btn-icon-only blog-bookmark-btn ${isSaved ? 'is-saved' : ''}`}
                      aria-label={isSaved ? `Hapus simpanan ${art.title}` : `Simpan ${art.title}`}
                      aria-pressed={isSaved}
                      onClick={() => toggleBookmark(art.slug)}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <h3 className="blog-card-title">{art.title}</h3>
                <p className="blog-card-excerpt">{art.excerpt}</p>

                <div className="blog-card-foot">
                  <span className="mono blog-meta-text">{art.updatedAt}</span>
                  <a
                    href={`/blog/${art.slug}`}
                    className="btn btn-primary btn-sm"
                    onClick={(e) => handleInternalLinkClick(e, `/blog/${art.slug}`)}
                  >
                    Baca Panduan
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
