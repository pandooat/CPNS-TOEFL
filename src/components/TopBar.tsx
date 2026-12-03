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
  user,
  syncState,
  onOpenLogin,
  onGoOnboarding,
  onLogout,
  onManualSync,
}: TopBarProps) {
  const [openMenu, setOpenMenu] = useState<'ADMIN' | 'ACCOUNT' | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isSuperadmin = Boolean(user?.isSuperadmin);
  const isVip = isVipMember(user);
  const needsProfile = Boolean(user && !isVip);
  const homeView: AppView = isVip ? 'progress' : 'dashboard';

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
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

  return (
    <>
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
                  href={buildPathForView('materials')}
                  className={`nav-link-btn ${activeView === 'materials' ? 'active' : ''}`}
                  aria-current={activeView === 'materials' ? 'page' : undefined}
                  onClick={(e) =>
                    handleLinkClick(e, {
                      view: 'materials',
                      track: safeTrack,
                      materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                    })
                  }
                >
                  Materi
                </a>

                <a
                  href={buildPathForView('mnemonics')}
                  className={`nav-link-btn ${activeView === 'mnemonics' ? 'active' : ''}`}
                  aria-current={activeView === 'mnemonics' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'mnemonics', track: safeTrack })}
                >
                  Rumus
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
                  Jadwal
                </a>

                <a
                  href={buildPathForView('blog')}
                  className={`nav-link-btn ${activeView === 'blog' ? 'active' : ''}`}
                  aria-current={activeView === 'blog' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
                >
                  Blog
                </a>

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
              <span className="mobile-menu-label">{mobileSheetOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sheet Drawer */}
      {mobileSheetOpen && (
        <div
          className="mobile-sheet-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileSheetOpen(false);
              mobileTriggerRef.current?.focus();
            }
          }}
        >
          <div
            id="mobile-nav-sheet"
            className="mobile-sheet-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu LokaUji"
          >
            <div className="mobile-sheet-top">
              <div>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>Menu LokaUji</div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {user ? (isSuperadmin ? 'Superadmin' : 'Akun aktif') : 'Belum masuk'} · {sessionsCount} riwayat
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setMobileSheetOpen(false);
                  mobileTriggerRef.current?.focus();
                }}
              >
                Tutup
              </button>
            </div>

            <div className="mobile-sheet-scroll">
              <div className="mobile-sheet-section">
                <div className="mobile-sheet-label">
                  <span>Akun</span>
                  <span className="mono">
                    {user
                      ? needsProfile
                        ? 'Profil belum lengkap'
                        : isSuperadmin
                          ? 'Superadmin'
                          : 'Terhubung'
                      : 'Belum masuk'}
                  </span>
                </div>
                {user ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div className="cloud-sync-bar" style={{ marginBottom: 0 }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{user.name}</div>
                        <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>{user.email}</div>
                      </div>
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
                    {needsProfile && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          setMobileSheetOpen(false);
                          onGoOnboarding();
                        }}
                      >
                        Lengkapi Biodata Sekarang
                      </button>
                    )}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button
                      type="button"
                      className="google-signin-btn"
                      onClick={() => {
                        setMobileSheetOpen(false);
                        onOpenLogin();
                      }}
                    >
                      <GoogleLogoIcon />
                      <span>Masuk dengan Google</span>
                    </button>
                  </div>
                )}
              </div>

              {!isVip && (
                <div className="mobile-sheet-section">
                  <div className="mobile-sheet-label">
                    <span>Latihan &amp; Materi</span>
                  </div>
                  <button
                    type="button"
                    className="mobile-sheet-item mobile-sheet-item-locked"
                    aria-label="Dashboard Latihan, terkunci, klik untuk masuk"
                    onClick={() => handleSelect({ view: 'progress', track: safeTrack })}
                  >
                    <div className="mobile-sheet-item-row">
                      <strong>Dashboard Latihan</strong>
                      <LockIcon size={15} />
                    </div>
                    <span>Semua sesi CPNS &amp; TOEFL, target skor, dan riwayat</span>
                  </button>
                  <button
                    type="button"
                    className="mobile-sheet-item mobile-sheet-item-locked"
                    aria-label="Materi Sering Keluar, terkunci, klik untuk masuk"
                    onClick={() =>
                      handleSelect({
                        view: 'materials',
                        track: safeTrack,
                        materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                      })
                    }
                  >
                    <div className="mobile-sheet-item-row">
                      <strong>Materi Sering Keluar</strong>
                      <LockIcon size={15} />
                    </div>
                    <span>48 topik ringkasan materi CPNS dan TOEFL ITP</span>
                  </button>
                  <button
                    type="button"
                    className="mobile-sheet-item mobile-sheet-item-locked"
                    aria-label="Rumus dan Jembatan Keledai, terkunci, klik untuk masuk"
                    onClick={() => handleSelect({ view: 'mnemonics', track: safeTrack })}
                  >
                    <div className="mobile-sheet-item-row">
                      <strong>Rumus &amp; Jembatan Keledai</strong>
                      <LockIcon size={15} />
                    </div>
                    <span>Pola cepat hitungan, silogisme, dan struktur kalimat</span>
                  </button>
                </div>
              )}

              {isVip && (
                <div className="mobile-sheet-section">
                  <div className="mobile-sheet-label">
                    <span>Menu Latihan</span>
                  </div>
                  <a
                    href={buildPathForView('progress')}
                    className={`mobile-sheet-item ${activeView === 'progress' ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, { view: 'progress', track: safeTrack })}
                  >
                    <strong>Dashboard Latihan</strong>
                    <span>Pusat semua paket CPNS &amp; TOEFL, target skor, dan analisis</span>
                  </a>
                  <a
                    href={buildPathForView('materials')}
                    className={`mobile-sheet-item ${activeView === 'materials' ? 'active' : ''}`}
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
                    className={`mobile-sheet-item ${activeView === 'mnemonics' ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, { view: 'mnemonics', track: safeTrack })}
                  >
                    <strong>Rumus &amp; Jembatan Keledai</strong>
                    <span>Ringkasan pola soal CPNS dan TOEFL</span>
                  </a>
                  <a
                    href={buildPathForView('blog')}
                    className={`mobile-sheet-item ${activeView === 'blog' ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, { view: 'blog', track: safeTrack })}
                  >
                    <strong>Blog &amp; Playbook</strong>
                    <span>9 panduan strategi lulus CPNS &amp; TOEFL</span>
                  </a>
                  <a
                    href={buildPathForView('profile')}
                    className={`mobile-sheet-item ${activeView === 'profile' ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, { view: 'profile', track: safeTrack })}
                  >
                    <strong>Profil &amp; Biodata</strong>
                    <span>Nama, WhatsApp, Domisili &amp; Tanggal Lahir</span>
                  </a>
                </div>
              )}

              {isSuperadmin && (
                <div className="mobile-sheet-section">
                  <div className="mobile-sheet-label">
                    <span>Superadmin</span>
                  </div>
                  <a
                    href={buildPathForView('bank')}
                    className={`mobile-sheet-item ${activeView === 'bank' ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, { view: 'bank', track: safeTrack })}
                  >
                    <strong>Bank Soal Admin ({totalQuestions})</strong>
                    <span>Cari, edit, atau ekspor semua soal</span>
                  </a>
                  <a
                    href={buildPathForView('import')}
                    className={`mobile-sheet-item ${activeView === 'import' ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, { view: 'import', track: safeTrack })}
                  >
                    <strong>Import Soal Sendiri (Admin)</strong>
                    <span>Unggah PDF, Word, Excel, CSV, atau teks</span>
                  </a>
                </div>
              )}
            </div>
          </div>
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
                <span>Dashboard</span>
              </a>

              <a
                href={buildPathForView('materials')}
                className={`mobile-bottom-item ${activeView === 'materials' ? 'active' : ''}`}
                aria-current={activeView === 'materials' ? 'page' : undefined}
                onClick={(e) =>
                  handleLinkClick(e, {
                    view: 'materials',
                    track: safeTrack,
                    materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                  })
                }
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <span>Materi</span>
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
