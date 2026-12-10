import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import type { AppView, ExamTrack } from '../types/question';
import type { CloudUser } from '../services/cloudAuth';
import { isVipMember } from '../utils/accessControl';
import { buildPathForView } from '../utils/router';
import { GoogleLogoIcon } from './AuthModal';
import { LockIcon } from './Icons';

export type MaterialGroupPreset = 'ALL' | 'SKD' | 'SKB' | 'TOEFL';

export interface DropdownNavTarget {
  view: AppView;
  track: ExamTrack;
  materialGroup?: MaterialGroupPreset;
}

interface TopBarProps {
  activeView: AppView;
  activeTrack: ExamTrack;
  activeMaterialGroup: MaterialGroupPreset;
  onNavigateTarget: (target: DropdownNavTarget) => void;
  totalQuestions: number;
  cpnsCount: number;
  toeflCount: number;
  sessionsCount: number;
  hasActiveExam: boolean;
  hideMobileBottomNav?: boolean;
  useDesktopSidebar?: boolean;
  user: CloudUser | null;
  syncState: 'idle' | 'syncing' | 'saved' | 'error';
  onOpenLogin: () => void;
  onGoOnboarding: () => void;
  onLogout: () => void;
  onManualSync: () => void;
}

export function TopBar({
  activeView,
  activeTrack,
  onNavigateTarget,
  totalQuestions,
  cpnsCount,
  toeflCount,
  sessionsCount,
  hasActiveExam,
  hideMobileBottomNav = false,
  useDesktopSidebar = false,
  user,
  syncState,
  onOpenLogin,
  onGoOnboarding,
  onLogout,
  onManualSync,
}: TopBarProps) {
  const [openMenu, setOpenMenu] = useState<'MORE' | 'ADMIN' | 'ACCOUNT' | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const sidebarRef = useRef<HTMLElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isSuperadmin = Boolean(user?.isSuperadmin);
  const isVip = isVipMember(user);
  const needsProfile = Boolean(user && !isVip);
  const homeView: AppView = isVip ? 'progress' : 'dashboard';

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const targetNode = e.target as Node;
      const insideHeader = navRef.current?.contains(targetNode) ?? false;
      const insideSidebar = sidebarRef.current?.contains(targetNode) ?? false;
      if (!insideHeader && !insideSidebar) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        if (mobileSheetOpen) {
          setMobileSheetOpen(false);
          mobileTriggerRef.current?.focus();
        }
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileSheetOpen]);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileSheetOpen]);

  const safeTrack: ExamTrack = activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS';

  const handleSelect = (target: DropdownNavTarget) => {
    onNavigateTarget(target);
    setOpenMenu(null);
    setMobileSheetOpen(false);
  };

  const handleLinkClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    target: DropdownNavTarget
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    handleSelect(target);
  };

  const isAdminActive = activeView === 'bank' || activeView === 'import';
  const isMoreActive =
    activeView === 'materials' ||
    activeView === 'mnemonics' ||
    activeView === 'timeline' ||
    activeView === 'blog';

  return (
    <>
      {useDesktopSidebar && isVip && user && (
        <aside className="lu-sidebar" ref={sidebarRef} aria-label="Sidebar navigasi utama">
          <div className="lu-sidebar-head">
            <a
              href={buildPathForView('progress')}
              className="brand-wordmark-btn"
              style={{ textDecoration: 'none' }}
              onClick={(e) => handleLinkClick(e, { view: 'progress', track: safeTrack })}
              title="Dashboard Latihan LokaUji"
            >
              <span className="brand-mark-square" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </span>
              <span className="brand-title">LokaUji</span>
            </a>
            <span className="lu-sidebar-badge">2026</span>
          </div>

          <div className="lu-sidebar-scroll">
            {hasActiveExam && activeView !== 'exam' && (
              <a
                href={buildPathForView('exam')}
                className="lu-sidebar-live-cta"
                onClick={(e) => handleLinkClick(e, { view: 'exam', track: safeTrack })}
              >
                <span className="lu-sidebar-live-dot" aria-hidden="true" />
                <span>Lanjutkan Ujian Aktif</span>
              </a>
            )}

            <div className="lu-sidebar-group">
              <div className="lu-sidebar-label">Menu Utama</div>
              <nav className="lu-sidebar-nav" aria-label="Navigasi utama desktop">
                <a
                  href={buildPathForView('progress')}
                  className={`lu-sidebar-link ${activeView === 'progress' ? 'active' : ''}`}
                  aria-current={activeView === 'progress' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'progress', track: safeTrack })}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                  <span>Dashboard</span>
                </a>

                <a
                  href={buildPathForView('tryout')}
                  className={`lu-sidebar-link ${activeView === 'tryout' ? 'active' : ''}`}
                  aria-current={activeView === 'tryout' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'tryout', track: safeTrack })}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="9" y1="13" x2="15" y2="13" />
                    <line x1="9" y1="17" x2="13" y2="17" />
                  </svg>
                  <span>Try Out</span>
                </a>

                <a
                  href={buildPathForView('practice')}
                  className={`lu-sidebar-link ${activeView === 'practice' ? 'active' : ''}`}
                  aria-current={activeView === 'practice' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'practice', track: safeTrack })}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  <span>Latihan</span>
                </a>

                <a
                  href={buildPathForView('iqtest')}
                  className={`lu-sidebar-link ${activeView === 'iqtest' ? 'active' : ''}`}
                  aria-current={activeView === 'iqtest' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'iqtest', track: safeTrack })}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z" />
                    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z" />
                  </svg>
                  <span>Tes IQ</span>
                </a>

                <a
                  href={buildPathForView('analytics')}
                  className={`lu-sidebar-link ${activeView === 'analytics' ? 'active' : ''}`}
                  aria-current={activeView === 'analytics' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'analytics', track: safeTrack })}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                  <span>Analisis</span>
                </a>

                <a
                  href={buildPathForView('leaderboard')}
                  className={`lu-sidebar-link ${activeView === 'leaderboard' ? 'active' : ''}`}
                  aria-current={activeView === 'leaderboard' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'leaderboard', track: safeTrack })}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                    <path d="M4 22h16" />
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                  </svg>
                  <span>Leaderboard</span>
                </a>

                <a
                  href={buildPathForView('formations')}
                  className={`lu-sidebar-link ${activeView === 'formations' ? 'active' : ''}`}
                  aria-current={activeView === 'formations' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'formations', track: 'CPNS' })}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                  </svg>
                  <span>Formasi</span>
                </a>
              </nav>
            </div>

            <div className="lu-sidebar-divider" />

            <div className="lu-sidebar-group">
              <div className="lu-sidebar-label">Referensi &amp; Panduan</div>
              <nav className="lu-sidebar-nav" aria-label="Menu referensi">
                <a
                  href={buildPathForView('materials')}
                  className={`lu-sidebar-link lu-sidebar-link-sub ${activeView === 'materials' ? 'active' : ''}`}
                  aria-current={activeView === 'materials' ? 'page' : undefined}
                  onClick={(e) =>
                    handleLinkClick(e, {
                      view: 'materials',
                      track: safeTrack,
                      materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                    })
                  }
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                  <span>Materi</span>
                </a>

                <a
                  href={buildPathForView('mnemonics')}
                  className={`lu-sidebar-link lu-sidebar-link-sub ${activeView === 'mnemonics' ? 'active' : ''}`}
                  aria-current={activeView === 'mnemonics' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'mnemonics', track: safeTrack })}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                  </svg>
                  <span>Rumus Cepat</span>
                </a>

                <a
                  href={buildPathForView('timeline')}
                  className={`lu-sidebar-link lu-sidebar-link-sub ${activeView === 'timeline' ? 'active' : ''}`}
                  aria-current={activeView === 'timeline' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'timeline', track: 'CPNS' })}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>Jadwal 2026</span>
                </a>

                <a
                  href={buildPathForView('blog')}
                  className={`lu-sidebar-link lu-sidebar-link-sub ${activeView === 'blog' ? 'active' : ''}`}
                  aria-current={activeView === 'blog' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                  <span>Blog &amp; Playbook</span>
                </a>
              </nav>
            </div>

            {isSuperadmin && (
              <>
                <div className="lu-sidebar-divider" />
                <div className="lu-sidebar-group">
                  <div className="lu-sidebar-label">Admin</div>
                  <nav className="lu-sidebar-nav" aria-label="Menu Superadmin">
                    <a
                      href={buildPathForView('bank')}
                      className={`lu-sidebar-link lu-sidebar-link-sub ${activeView === 'bank' ? 'active' : ''}`}
                      onClick={(e) => handleLinkClick(e, { view: 'bank', track: safeTrack })}
                    >
                      <span>Bank Soal</span>
                      <span className="lu-sidebar-count mono">{totalQuestions}</span>
                    </a>
                    <a
                      href={buildPathForView('import')}
                      className={`lu-sidebar-link lu-sidebar-link-sub ${activeView === 'import' ? 'active' : ''}`}
                      onClick={(e) => handleLinkClick(e, { view: 'import', track: safeTrack })}
                    >
                      <span>Import Soal</span>
                    </a>
                  </nav>
                </div>
              </>
            )}
          </div>

          <div className="lu-sidebar-footer">
            {openMenu === 'ACCOUNT' && (
              <div className="lu-sidebar-account-menu" role="menu" aria-label="Menu akun sidebar">
                <div className="nav-dropdown-header">
                  <span style={{ color: 'var(--ink-primary)' }}>{user.name}</span>
                  <span className={`tag ${syncState === 'error' ? 'tag-err' : 'tag-pass'}`}>
                    {isSuperadmin ? 'Superadmin' : syncState === 'syncing' ? 'Menyimpan' : 'VIP Aktif'}
                  </span>
                </div>
                <div style={{ padding: '2px 10px 8px', fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                  {user.email}
                </div>
                <a
                  href={buildPathForView('profile')}
                  role="menuitem"
                  className={`nav-dropdown-item ${activeView === 'profile' ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, { view: 'profile', track: safeTrack })}
                >
                  <strong>Profil &amp; Biodata</strong>
                  <span>Nama, WhatsApp, Domisili &amp; Target</span>
                </a>
                <button
                  type="button"
                  role="menuitem"
                  className="nav-dropdown-item"
                  onClick={() => {
                    setOpenMenu(null);
                    onManualSync();
                  }}
                >
                  <strong>Sinkronkan Sekarang</strong>
                  <span>Perbarui riwayat dengan cloud</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="nav-dropdown-item"
                  onClick={() => {
                    setOpenMenu(null);
                    onLogout();
                  }}
                >
                  <strong style={{ color: 'var(--status-err)' }}>Keluar</strong>
                  <span>Tutup sesi akun di browser ini</span>
                </button>
              </div>
            )}

            <button
              type="button"
              className={`lu-sidebar-account-btn ${openMenu === 'ACCOUNT' ? 'open' : ''}`}
              aria-expanded={openMenu === 'ACCOUNT'}
              aria-haspopup="menu"
              onClick={() => setOpenMenu((cur) => (cur === 'ACCOUNT' ? null : 'ACCOUNT'))}
            >
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  width={34}
                  height={34}
                  referrerPolicy="no-referrer"
                  className="profile-avatar-img"
                />
              ) : (
                <span className="lu-sidebar-avatar" aria-hidden="true">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="lu-sidebar-account-meta">
                <strong>{user.name}</strong>
                <span>{sessionsCount} sesi · {syncState === 'syncing' ? 'Menyimpan…' : 'Tersinkron'}</span>
              </span>
              <span className="nav-caret" aria-hidden="true">
                {openMenu === 'ACCOUNT' ? '▾' : '▴'}
              </span>
            </button>
          </div>
        </aside>
      )}

      <header className="topbar">
        <div className="topbar-inner" ref={navRef}>
          {/* Left: Clean Flat App Wordmark */}
          <a
            href={buildPathForView(homeView)}
            className="brand-wordmark-btn"
            style={{ textDecoration: 'none' }}
            onClick={(e) => handleLinkClick(e, { view: homeView, track: safeTrack })}
            title={isVip ? 'Dashboard Latihan LokaUji' : 'Beranda LokaUji'}
          >
            <span className="brand-mark-square" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </span>
            <span className="brand-title">LokaUji</span>
          </a>

          {/* Center: Adaptive Nav — Open & Quietly Locked Items for Guest, Full Access After Login */}
          <nav className="nav-main-links desktop-nav-only" aria-label="Navigasi utama">
            {isVip ? (
              <>
                <a
                  href={buildPathForView('progress')}
                  className={`nav-link-btn ${activeView === 'progress' ? 'active' : ''}`}
                  aria-current={activeView === 'progress' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'progress', track: safeTrack })}
                >
                  Dashboard
                </a>

                <a
                  href={buildPathForView('tryout')}
                  className={`nav-link-btn ${activeView === 'tryout' ? 'active' : ''}`}
                  aria-current={activeView === 'tryout' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'tryout', track: safeTrack })}
                >
                  Try Out
                </a>

                <a
                  href={buildPathForView('practice')}
                  className={`nav-link-btn ${activeView === 'practice' ? 'active' : ''}`}
                  aria-current={activeView === 'practice' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'practice', track: safeTrack })}
                >
                  Latihan
                </a>

                <a
                  href={buildPathForView('iqtest')}
                  className={`nav-link-btn ${activeView === 'iqtest' ? 'active' : ''}`}
                  aria-current={activeView === 'iqtest' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'iqtest', track: safeTrack })}
                >
                  Tes IQ
                </a>

                <a
                  href={buildPathForView('analytics')}
                  className={`nav-link-btn ${activeView === 'analytics' ? 'active' : ''}`}
                  aria-current={activeView === 'analytics' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'analytics', track: safeTrack })}
                >
                  Analisis
                </a>

                <a
                  href={buildPathForView('leaderboard')}
                  className={`nav-link-btn ${activeView === 'leaderboard' ? 'active' : ''}`}
                  aria-current={activeView === 'leaderboard' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'leaderboard', track: safeTrack })}
                >
                  Leaderboard
                </a>

                <a
                  href={buildPathForView('formations')}
                  className={`nav-link-btn ${activeView === 'formations' ? 'active' : ''}`}
                  aria-current={activeView === 'formations' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'formations', track: 'CPNS' })}
                >
                  Formasi
                </a>

                <div className="nav-dropdown">
                  <button
                    type="button"
                    className={`nav-link-btn ${isMoreActive ? 'active' : ''}`}
                    aria-expanded={openMenu === 'MORE'}
                    aria-haspopup="menu"
                    onClick={() => setOpenMenu((cur) => (cur === 'MORE' ? null : 'MORE'))}
                  >
                    <span>Lainnya</span>
                    <span className="nav-caret" aria-hidden="true">
                      {openMenu === 'MORE' ? '▴' : '▾'}
                    </span>
                  </button>

                  {openMenu === 'MORE' && (
                    <div className="nav-dropdown-panel" role="menu" aria-label="Menu referensi lainnya">
                      <a
                        href={buildPathForView('materials')}
                        role="menuitem"
                        className={`nav-dropdown-item ${activeView === 'materials' ? 'active' : ''}`}
                        onClick={(e) =>
                          handleLinkClick(e, {
                            view: 'materials',
                            track: safeTrack,
                            materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                          })
                        }
                      >
                        <strong>Materi Sering Keluar</strong>
                        <span>36 topik CPNS &amp; 12 topik TOEFL ITP</span>
                      </a>
                      <a
                        href={buildPathForView('mnemonics')}
                        role="menuitem"
                        className={`nav-dropdown-item ${activeView === 'mnemonics' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'mnemonics', track: safeTrack })}
                      >
                        <strong>Rumus &amp; Jembatan Keledai</strong>
                        <span>Pola cepat hitungan, silogisme &amp; grammar</span>
                      </a>
                      <a
                        href={buildPathForView('timeline')}
                        role="menuitem"
                        className={`nav-dropdown-item ${activeView === 'timeline' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'timeline', track: 'CPNS' })}
                      >
                        <strong>Jadwal Resmi CPNS 2026</strong>
                        <span>15 tahapan SSCASN BKN + kalender .ics</span>
                      </a>
                      <a
                        href={buildPathForView('blog')}
                        role="menuitem"
                        className={`nav-dropdown-item ${activeView === 'blog' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
                      >
                        <strong>Blog &amp; Playbook</strong>
                        <span>Panduan strategi lulus CPNS 1× tes &amp; TOEFL</span>
                      </a>
                    </div>
                  )}
                </div>

                {isSuperadmin && (
                  <div className="nav-dropdown">
                    <button
                      type="button"
                      className={`nav-link-btn ${isAdminActive ? 'active' : ''}`}
                      aria-expanded={openMenu === 'ADMIN'}
                      aria-haspopup="menu"
                      onClick={() => setOpenMenu((cur) => (cur === 'ADMIN' ? null : 'ADMIN'))}
                    >
                      <span>Admin</span>
                      <span className="nav-caret" aria-hidden="true">
                        {openMenu === 'ADMIN' ? '▴' : '▾'}
                      </span>
                    </button>

                    {openMenu === 'ADMIN' && (
                      <div className="nav-dropdown-panel" role="menu" aria-label="Menu Superadmin">
                        <a
                          href={buildPathForView('bank')}
                          role="menuitem"
                          className={`nav-dropdown-item ${activeView === 'bank' ? 'active' : ''}`}
                          onClick={(e) => handleLinkClick(e, { view: 'bank', track: safeTrack })}
                        >
                          <div className="nav-dropdown-item-top">
                            <strong>Bank Soal (Admin)</strong>
                            <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                              {totalQuestions}
                            </span>
                          </div>
                          <span>Cari, edit, atau ekspor {cpnsCount} CPNS dan {toeflCount} TOEFL</span>
                        </a>
                        <a
                          href={buildPathForView('import')}
                          role="menuitem"
                          className={`nav-dropdown-item ${activeView === 'import' ? 'active' : ''}`}
                          onClick={(e) => handleLinkClick(e, { view: 'import', track: safeTrack })}
                        >
                          <strong>Import Soal Sendiri (Admin)</strong>
                          <span>Unggah PDF, Word, Excel, CSV, atau teks</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                <a
                  href={buildPathForView('dashboard')}
                  className={`nav-link-btn ${activeView === 'dashboard' ? 'active' : ''}`}
                  aria-current={activeView === 'dashboard' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'dashboard', track: safeTrack })}
                >
                  Beranda
                </a>

                <a
                  href={buildPathForView('iqtest')}
                  className={`nav-link-btn ${activeView === 'iqtest' ? 'active' : ''}`}
                  aria-current={activeView === 'iqtest' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'iqtest', track: safeTrack })}
                >
                  Tes IQ
                </a>

                <a
                  href={buildPathForView('formations')}
                  className={`nav-link-btn ${activeView === 'formations' ? 'active' : ''}`}
                  aria-current={activeView === 'formations' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'formations', track: 'CPNS' })}
                >
                  Formasi
                </a>

                <a
                  href={buildPathForView('timeline')}
                  className={`nav-link-btn ${activeView === 'timeline' ? 'active' : ''}`}
                  aria-current={activeView === 'timeline' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'timeline', track: 'CPNS' })}
                >
                  Jadwal 2026
                </a>

                <a
                  href={buildPathForView('blog')}
                  className={`nav-link-btn ${activeView === 'blog' ? 'active' : ''}`}
                  aria-current={activeView === 'blog' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
                >
                  Blog
                </a>

                <button
                  type="button"
                  className="nav-link-btn nav-link-locked"
                  aria-label="Leaderboard Tryout Akbar, terkunci, klik untuk masuk"
                  onClick={() => handleSelect({ view: 'leaderboard', track: safeTrack })}
                >
                  <span>Leaderboard</span>
                  <LockIcon size={13} />
                </button>

                <button
                  type="button"
                  className="nav-link-btn nav-link-locked"
                  aria-label="Materi, terkunci, klik untuk masuk"
                  onClick={() =>
                    handleSelect({
                      view: 'materials',
                      track: safeTrack,
                      materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                    })
                  }
                >
                  <span>Materi</span>
                  <LockIcon size={13} />
                </button>

                <button
                  type="button"
                  className="nav-link-btn nav-link-locked"
                  aria-label="Rumus, terkunci, klik untuk masuk"
                  onClick={() => handleSelect({ view: 'mnemonics', track: safeTrack })}
                >
                  <span>Rumus</span>
                  <LockIcon size={13} />
                </button>
              </>
            )}

            {hasActiveExam && activeView !== 'exam' && (
              <a
                href={buildPathForView('exam')}
                className="nav-link-btn nav-link-live"
                onClick={(e) => handleLinkClick(e, { view: 'exam', track: safeTrack })}
              >
                Lanjutkan Ujian
              </a>
            )}
          </nav>

          {/* Right: Direct Google Sign-In or Account Menu */}
          <div className="topbar-right desktop-nav-only">
            {user ? (
              <div className="nav-dropdown">
                <button
                  type="button"
                  className="account-trigger-btn"
                  aria-expanded={openMenu === 'ACCOUNT'}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenu((cur) => (cur === 'ACCOUNT' ? null : 'ACCOUNT'))}
                >
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      width={24}
                      height={24}
                      referrerPolicy="no-referrer"
                      className="profile-avatar-img"
                    />
                  ) : (
                    <span className="profile-dot-core" aria-hidden="true">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span>{user.name.split(' ')[0]}</span>
                  {needsProfile && (
                    <span className="lock-pill lock-pill-warn">Isi Profil</span>
                  )}
                </button>

                {openMenu === 'ACCOUNT' && (
                  <div className="nav-dropdown-panel nav-dropdown-panel-right" role="menu" aria-label="Menu akun">
                    <div className="nav-dropdown-header">
                      <span style={{ color: 'var(--ink-primary)' }}>{user.name}</span>
                      <span
                        className={`tag ${
                          needsProfile
                            ? 'tag-warn'
                            : syncState === 'error'
                              ? 'tag-err'
                              : 'tag-pass'
                        }`}
                      >
                        {needsProfile
                          ? 'Belum Lengkap'
                          : isSuperadmin
                            ? 'Superadmin'
                            : syncState === 'syncing'
                              ? 'Menyimpan'
                              : 'Aktif'}
                      </span>
                    </div>
                    <div style={{ padding: '4px 10px 8px', fontSize: '12px', color: 'var(--ink-muted)' }}>
                      {user.email} · {sessionsCount} riwayat
                    </div>

                    {needsProfile ? (
                      <button
                        type="button"
                        role="menuitem"
                        className="nav-dropdown-item"
                        style={{ background: 'var(--status-flag-soft)' }}
                        onClick={() => {
                          setOpenMenu(null);
                          onGoOnboarding();
                        }}
                      >
                        <strong style={{ color: 'var(--status-flag)' }}>Lengkapi Biodata Sekarang</strong>
                        <span>Isi WhatsApp, domisili, dan tanggal lahir untuk membuka latihan</span>
                      </button>
                    ) : (
                      <a
                        href={buildPathForView('progress')}
                        role="menuitem"
                        className={`nav-dropdown-item ${activeView === 'progress' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'progress', track: safeTrack })}
                      >
                        <strong>Dashboard Latihan</strong>
                        <span>Pusat semua paket CPNS &amp; TOEFL, target skor, dan analisis</span>
                      </a>
                    )}

                    <a
                      href={buildPathForView('profile')}
                      role="menuitem"
                      className={`nav-dropdown-item ${activeView === 'profile' ? 'active' : ''}`}
                      onClick={(e) => handleLinkClick(e, { view: 'profile', track: safeTrack })}
                    >
                      <strong>Profil &amp; Biodata</strong>
                      <span>Nama, WhatsApp, Domisili &amp; Tanggal Lahir</span>
                    </a>

                    <button
                      type="button"
                      role="menuitem"
                      className="nav-dropdown-item"
                      onClick={() => {
                        setOpenMenu(null);
                        onManualSync();
                      }}
                    >
                      <strong>Sinkronkan Sekarang</strong>
                      <span>Perbarui riwayat dengan database cloud</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      className="nav-dropdown-item"
                      onClick={() => {
                        setOpenMenu(null);
                        onLogout();
                      }}
                    >
                      <strong style={{ color: 'var(--status-err)' }}>Keluar</strong>
                      <span>Tutup sesi akun Google di browser ini</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="google-signin-btn google-signin-btn-sm"
                style={{ width: 'auto' }}
                onClick={onOpenLogin}
              >
                <GoogleLogoIcon />
                <span>Masuk</span>
              </button>
            )}
          </div>

          {/* Mobile Compact Actions */}
          <div className="mobile-header-actions">
            {hasActiveExam && activeView !== 'exam' && (
              <a
                href={buildPathForView('exam')}
                className="mobile-live-btn"
                aria-label="Lanjutkan ujian yang sedang berlangsung"
                title="Lanjutkan Ujian"
                onClick={(e) => handleLinkClick(e, { view: 'exam', track: safeTrack })}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span className="mobile-live-label">Lanjut</span>
              </a>
            )}
            <button
              ref={mobileTriggerRef}
              type="button"
              className={`mobile-menu-trigger ${mobileSheetOpen ? 'active' : ''}`}
              aria-expanded={mobileSheetOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={mobileSheetOpen ? 'Tutup menu' : 'Buka menu'}
              onClick={() => setMobileSheetOpen((v) => !v)}
            >
              {mobileSheetOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Left Sidebar Drawer (Matches Desktop Sidebar Visual Language) */}
      {mobileSheetOpen && (
        <div
          className="lu-mobile-drawer-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileSheetOpen(false);
              mobileTriggerRef.current?.focus();
            }
          }}
        >
          <aside
            id="mobile-nav-sheet"
            className="lu-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi LokaUji"
          >
            <div className="lu-sidebar-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a
                  href={buildPathForView(homeView)}
                  className="brand-wordmark-btn"
                  style={{ textDecoration: 'none' }}
                  onClick={(e) => handleLinkClick(e, { view: homeView, track: safeTrack })}
                >
                  <span className="brand-mark-square" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                  </span>
                  <span className="brand-title">LokaUji</span>
                </a>
                <span className="lu-sidebar-badge">2026</span>
              </div>
              <button
                type="button"
                className="lu-mobile-drawer-close"
                aria-label="Tutup menu"
                onClick={() => {
                  setMobileSheetOpen(false);
                  mobileTriggerRef.current?.focus();
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="lu-sidebar-scroll">
              {hasActiveExam && activeView !== 'exam' && (
                <a
                  href={buildPathForView('exam')}
                  className="lu-sidebar-live-cta"
                  onClick={(e) => handleLinkClick(e, { view: 'exam', track: safeTrack })}
                >
                  <span className="lu-sidebar-live-dot" aria-hidden="true" />
                  <span>Lanjutkan Ujian Aktif</span>
                </a>
              )}

              {isVip ? (
                <>
                  <div className="lu-sidebar-group">
                    <div className="lu-sidebar-label">Menu Utama</div>
                    <nav className="lu-sidebar-nav" aria-label="Menu utama mobile">
                      <a
                        href={buildPathForView('progress')}
                        className={`lu-sidebar-link ${activeView === 'progress' ? 'active' : ''}`}
                        aria-current={activeView === 'progress' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, { view: 'progress', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="3" width="7" height="7" rx="1.5" />
                          <rect x="14" y="3" width="7" height="7" rx="1.5" />
                          <rect x="14" y="14" width="7" height="7" rx="1.5" />
                          <rect x="3" y="14" width="7" height="7" rx="1.5" />
                        </svg>
                        <span>Dashboard</span>
                      </a>

                      <a
                        href={buildPathForView('tryout')}
                        className={`lu-sidebar-link ${activeView === 'tryout' ? 'active' : ''}`}
                        aria-current={activeView === 'tryout' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, { view: 'tryout', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="9" y1="13" x2="15" y2="13" />
                          <line x1="9" y1="17" x2="13" y2="17" />
                        </svg>
                        <span>Try Out</span>
                      </a>

                      <a
                        href={buildPathForView('practice')}
                        className={`lu-sidebar-link ${activeView === 'practice' ? 'active' : ''}`}
                        aria-current={activeView === 'practice' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, { view: 'practice', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                        </svg>
                        <span>Latihan</span>
                      </a>

                      <a
                        href={buildPathForView('iqtest')}
                        className={`lu-sidebar-link ${activeView === 'iqtest' ? 'active' : ''}`}
                        aria-current={activeView === 'iqtest' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, { view: 'iqtest', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z" />
                          <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z" />
                        </svg>
                        <span>Tes IQ</span>
                      </a>

                      <a
                        href={buildPathForView('analytics')}
                        className={`lu-sidebar-link ${activeView === 'analytics' ? 'active' : ''}`}
                        aria-current={activeView === 'analytics' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, { view: 'analytics', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="18" y1="20" x2="18" y2="10" />
                          <line x1="12" y1="20" x2="12" y2="4" />
                          <line x1="6" y1="20" x2="6" y2="14" />
                        </svg>
                        <span>Analisis</span>
                      </a>

                      <a
                        href={buildPathForView('leaderboard')}
                        className={`lu-sidebar-link ${activeView === 'leaderboard' ? 'active' : ''}`}
                        aria-current={activeView === 'leaderboard' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, { view: 'leaderboard', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                          <path d="M4 22h16" />
                          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                        </svg>
                        <span>Leaderboard</span>
                      </a>

                      <a
                        href={buildPathForView('formations')}
                        className={`lu-sidebar-link ${activeView === 'formations' ? 'active' : ''}`}
                        aria-current={activeView === 'formations' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, { view: 'formations', track: 'CPNS' })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                        </svg>
                        <span>Formasi</span>
                      </a>
                    </nav>
                  </div>

                  <div className="lu-sidebar-divider" />

                  <div className="lu-sidebar-group">
                    <div className="lu-sidebar-label">Referensi &amp; Panduan</div>
                    <nav className="lu-sidebar-nav" aria-label="Menu referensi mobile">
                      <a
                        href={buildPathForView('materials')}
                        className={`lu-sidebar-link ${activeView === 'materials' ? 'active' : ''}`}
                        onClick={(e) =>
                          handleLinkClick(e, {
                            view: 'materials',
                            track: safeTrack,
                            materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                          })
                        }
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                        </svg>
                        <span>Materi</span>
                      </a>

                      <a
                        href={buildPathForView('mnemonics')}
                        className={`lu-sidebar-link ${activeView === 'mnemonics' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'mnemonics', track: safeTrack })}
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M9 18h6" />
                          <path d="M10 22h4" />
                          <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                        </svg>
                        <span>Rumus Cepat</span>
                      </a>

                      <a
                        href={buildPathForView('timeline')}
                        className={`lu-sidebar-link ${activeView === 'timeline' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'timeline', track: 'CPNS' })}
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        <span>Jadwal 2026</span>
                      </a>

                      <a
                        href={buildPathForView('blog')}
                        className={`lu-sidebar-link ${activeView === 'blog' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                        </svg>
                        <span>Blog &amp; Playbook</span>
                      </a>
                    </nav>
                  </div>
                </>
              ) : (
                <>
                  <div className="lu-sidebar-group">
                    <div className="lu-sidebar-label">Jelajahi</div>
                    <nav className="lu-sidebar-nav" aria-label="Menu publik mobile">
                      <a
                        href={buildPathForView('dashboard')}
                        className={`lu-sidebar-link ${activeView === 'dashboard' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'dashboard', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="3" width="7" height="7" rx="1.5" />
                          <rect x="14" y="3" width="7" height="7" rx="1.5" />
                          <rect x="14" y="14" width="7" height="7" rx="1.5" />
                          <rect x="3" y="14" width="7" height="7" rx="1.5" />
                        </svg>
                        <span>Beranda</span>
                      </a>
                      <a
                        href={buildPathForView('iqtest')}
                        className={`lu-sidebar-link ${activeView === 'iqtest' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'iqtest', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z" />
                          <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z" />
                        </svg>
                        <span>Tes IQ Real</span>
                      </a>
                      <a
                        href={buildPathForView('formations')}
                        className={`lu-sidebar-link ${activeView === 'formations' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'formations', track: 'CPNS' })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                        </svg>
                        <span>Formasi 2026</span>
                      </a>
                      <a
                        href={buildPathForView('timeline')}
                        className={`lu-sidebar-link ${activeView === 'timeline' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'timeline', track: 'CPNS' })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        <span>Jadwal 2026</span>
                      </a>
                      <a
                        href={buildPathForView('blog')}
                        className={`lu-sidebar-link ${activeView === 'blog' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                        </svg>
                        <span>Blog &amp; Playbook</span>
                      </a>
                    </nav>
                  </div>

                  <div className="lu-sidebar-divider" />

                  <div className="lu-sidebar-group">
                    <div className="lu-sidebar-label">Fitur Peserta VIP</div>
                    <nav className="lu-sidebar-nav" aria-label="Menu terkunci">
                      <button
                        type="button"
                        className="lu-sidebar-link lu-sidebar-link-btn"
                        aria-label="Dashboard Latihan, terkunci, klik untuk masuk"
                        onClick={() => handleSelect({ view: 'progress', track: safeTrack })}
                      >
                        <span>Dashboard Latihan</span>
                        <span className="lu-sidebar-lock"><LockIcon size={14} /></span>
                      </button>
                      <button
                        type="button"
                        className="lu-sidebar-link lu-sidebar-link-btn"
                        aria-label="Leaderboard Tryout Akbar, terkunci, klik untuk masuk"
                        onClick={() => handleSelect({ view: 'leaderboard', track: safeTrack })}
                      >
                        <span>Leaderboard</span>
                        <span className="lu-sidebar-lock"><LockIcon size={14} /></span>
                      </button>
                      <button
                        type="button"
                        className="lu-sidebar-link lu-sidebar-link-btn"
                        aria-label="Materi Sering Keluar, terkunci, klik untuk masuk"
                        onClick={() =>
                          handleSelect({
                            view: 'materials',
                            track: safeTrack,
                            materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                          })
                        }
                      >
                        <span>Materi Sering Keluar</span>
                        <span className="lu-sidebar-lock"><LockIcon size={14} /></span>
                      </button>
                      <button
                        type="button"
                        className="lu-sidebar-link lu-sidebar-link-btn"
                        aria-label="Rumus Cepat, terkunci, klik untuk masuk"
                        onClick={() => handleSelect({ view: 'mnemonics', track: safeTrack })}
                      >
                        <span>Rumus Cepat</span>
                        <span className="lu-sidebar-lock"><LockIcon size={14} /></span>
                      </button>
                    </nav>
                  </div>
                </>
              )}

              {isSuperadmin && (
                <>
                  <div className="lu-sidebar-divider" />
                  <div className="lu-sidebar-group">
                    <div className="lu-sidebar-label">Admin</div>
                    <nav className="lu-sidebar-nav" aria-label="Menu Superadmin mobile">
                      <a
                        href={buildPathForView('bank')}
                        className={`lu-sidebar-link ${activeView === 'bank' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'bank', track: safeTrack })}
                      >
                        <span>Bank Soal</span>
                        <span className="lu-sidebar-count mono">{totalQuestions}</span>
                      </a>
                      <a
                        href={buildPathForView('import')}
                        className={`lu-sidebar-link ${activeView === 'import' ? 'active' : ''}`}
                        onClick={(e) => handleLinkClick(e, { view: 'import', track: safeTrack })}
                      >
                        <span>Import Soal</span>
                      </a>
                    </nav>
                  </div>
                </>
              )}
            </div>

            <div className="lu-sidebar-footer lu-mobile-drawer-footer">
              {user ? (
                <div className="lu-mobile-account-box">
                  <div className="lu-mobile-account-row">
                    {user.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        width={36}
                        height={36}
                        referrerPolicy="no-referrer"
                        className="profile-avatar-img"
                      />
                    ) : (
                      <span className="lu-sidebar-avatar" aria-hidden="true">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="lu-sidebar-account-meta">
                      <strong>{user.name}</strong>
                      <span>
                        {needsProfile
                          ? 'Biodata belum lengkap'
                          : `${sessionsCount} sesi · ${syncState === 'syncing' ? 'Menyimpan…' : 'Tersinkron'}`}
                      </span>
                    </div>
                  </div>

                  {needsProfile ? (
                    <div className="lu-mobile-account-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => {
                          setMobileSheetOpen(false);
                          onGoOnboarding();
                        }}
                      >
                        Lengkapi Biodata
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          setMobileSheetOpen(false);
                          onLogout();
                        }}
                      >
                        Keluar
                      </button>
                    </div>
                  ) : (
                    <div className="lu-mobile-account-actions">
                      <a
                        href={buildPathForView('profile')}
                        className="btn btn-ghost btn-sm"
                        style={{ flex: 1 }}
                        onClick={(e) => handleLinkClick(e, { view: 'profile', track: safeTrack })}
                      >
                        Profil
                      </a>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          onManualSync();
                        }}
                      >
                        Sinkron
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          setMobileSheetOpen(false);
                          onLogout();
                        }}
                      >
                        Keluar
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  className="google-signin-btn"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setMobileSheetOpen(false);
                    onOpenLogin();
                  }}
                >
                  <GoogleLogoIcon />
                  <span>Masuk dengan Google</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar — Adaptive Guest vs VIP */}
      {!hideMobileBottomNav && (
        <nav className="mobile-bottom-nav" aria-label="Navigasi bawah">
          {isVip ? (
            <>
              <a
                href={buildPathForView('progress')}
                className={`mobile-bottom-item ${activeView === 'progress' ? 'active' : ''}`}
                aria-current={activeView === 'progress' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'progress', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="9" rx="1" />
                  <rect x="14" y="3" width="7" height="5" rx="1" />
                  <rect x="14" y="12" width="7" height="9" rx="1" />
                  <rect x="3" y="16" width="7" height="5" rx="1" />
                </svg>
                <span>Beranda</span>
              </a>

              <a
                href={buildPathForView('tryout')}
                className={`mobile-bottom-item ${activeView === 'tryout' ? 'active' : ''}`}
                aria-current={activeView === 'tryout' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'tryout', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
                <span>Try Out</span>
              </a>

              <a
                href={buildPathForView('practice')}
                className={`mobile-bottom-item ${activeView === 'practice' ? 'active' : ''}`}
                aria-current={activeView === 'practice' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'practice', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Latihan</span>
              </a>

              <a
                href={buildPathForView('analytics')}
                className={`mobile-bottom-item ${activeView === 'analytics' ? 'active' : ''}`}
                aria-current={activeView === 'analytics' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'analytics', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
                <span>Analisis</span>
              </a>

              <a
                href={buildPathForView('leaderboard')}
                className={`mobile-bottom-item ${activeView === 'leaderboard' ? 'active' : ''}`}
                aria-current={activeView === 'leaderboard' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'leaderboard', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
                <span>Rank</span>
              </a>
            </>
          ) : (
            <>
              <a
                href={buildPathForView('dashboard')}
                className={`mobile-bottom-item ${activeView === 'dashboard' ? 'active' : ''}`}
                aria-current={activeView === 'dashboard' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'dashboard', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
                <span>Beranda</span>
              </a>

              <a
                href={buildPathForView('iqtest')}
                className={`mobile-bottom-item ${activeView === 'iqtest' ? 'active' : ''}`}
                aria-current={activeView === 'iqtest' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'iqtest', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z" />
                  <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z" />
                </svg>
                <span>Tes IQ</span>
              </a>

              <a
                href={buildPathForView('formations')}
                className={`mobile-bottom-item ${activeView === 'formations' ? 'active' : ''}`}
                aria-current={activeView === 'formations' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'formations', track: 'CPNS' })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
                <span>Formasi</span>
              </a>

              <a
                href={buildPathForView('timeline')}
                className={`mobile-bottom-item ${activeView === 'timeline' ? 'active' : ''}`}
                aria-current={activeView === 'timeline' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'timeline', track: 'CPNS' })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <span>Jadwal</span>
              </a>

              <a
                href={buildPathForView('blog')}
                className={`mobile-bottom-item ${activeView === 'blog' ? 'active' : ''}`}
                aria-current={activeView === 'blog' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M18 14h-8" />
                  <path d="M15 18h-5" />
                  <path d="M10 6h8v4h-8V6z" />
                </svg>
                <span>Blog</span>
              </a>
            </>
          )}
        </nav>
      )}
    </>
  );
}
