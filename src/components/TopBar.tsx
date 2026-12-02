import { useEffect, useRef, useState } from 'react';
import type { AppView, ExamTrack } from '../types/question';
import type { CloudUser } from '../services/cloudAuth';
import { GoogleLogoIcon } from './AuthModal';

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
  onLogout,
  onManualSync,
}: TopBarProps) {
  const [openMenu, setOpenMenu] = useState<'MORE' | 'ACCOUNT' | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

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

  const isMoreActive = ['progress', 'mnemonics', 'bank', 'import'].includes(activeView);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner" ref={navRef}>
          {/* Left: Clean Flat App Wordmark */}
          <button
            type="button"
            className="brand-wordmark-btn"
            onClick={() => handleSelect({ view: 'dashboard', track: safeTrack })}
            title="Beranda Latihan LokaUji"
          >
            <span className="brand-mark-square" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </span>
            <span className="brand-title">LokaUji</span>
          </button>

          {/* Center: 4 Clean Direct App Destinations */}
          <nav className="nav-main-links desktop-nav-only" aria-label="Navigasi utama">
            <button
              type="button"
              className={`nav-link-btn ${activeView === 'dashboard' ? 'active' : ''}`}
              aria-current={activeView === 'dashboard' ? 'page' : undefined}
              onClick={() => handleSelect({ view: 'dashboard', track: safeTrack })}
            >
              Latihan
            </button>

            <button
              type="button"
              className={`nav-link-btn ${activeView === 'materials' ? 'active' : ''}`}
              aria-current={activeView === 'materials' ? 'page' : undefined}
              onClick={() =>
                handleSelect({
                  view: 'materials',
                  track: safeTrack,
                  materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                })
              }
            >
              Materi
            </button>

            <button
              type="button"
              className={`nav-link-btn ${activeView === 'timeline' ? 'active' : ''}`}
              aria-current={activeView === 'timeline' ? 'page' : undefined}
              onClick={() => handleSelect({ view: 'timeline', track: 'CPNS' })}
            >
              Jadwal 2026
            </button>

            <button
              type="button"
              className={`nav-link-btn ${activeView === 'blog' ? 'active' : ''}`}
              aria-current={activeView === 'blog' ? 'page' : undefined}
              onClick={() => handleSelect({ view: 'blog', track: safeTrack })}
            >
              Blog
            </button>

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
                <div className="nav-dropdown-panel" role="menu" aria-label="Alat belajar tambahan">
                  <button
                    type="button"
                    role="menuitem"
                    className={`nav-dropdown-item ${activeView === 'progress' ? 'active' : ''}`}
                    onClick={() => handleSelect({ view: 'progress', track: safeTrack })}
                  >
                    <strong>Dashboard Peserta</strong>
                    <span>Target skor, keketatan formasi &amp; riwayat latihan</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className={`nav-dropdown-item ${activeView === 'mnemonics' ? 'active' : ''}`}
                    onClick={() => handleSelect({ view: 'mnemonics', track: safeTrack })}
                  >
                    <strong>Rumus &amp; Jembatan Keledai</strong>
                    <span>Ringkasan pola soal CPNS dan TOEFL</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className={`nav-dropdown-item ${activeView === 'bank' ? 'active' : ''}`}
                    onClick={() => handleSelect({ view: 'bank', track: safeTrack })}
                  >
                    <div className="nav-dropdown-item-top">
                      <strong>Bank Soal</strong>
                      <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                        {totalQuestions}
                      </span>
                    </div>
                    <span>Cari, edit, atau ekspor {cpnsCount} CPNS dan {toeflCount} TOEFL</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className={`nav-dropdown-item ${activeView === 'import' ? 'active' : ''}`}
                    onClick={() => handleSelect({ view: 'import', track: safeTrack })}
                  >
                    <strong>Import Soal Sendiri</strong>
                    <span>Unggah PDF, Word, Excel, CSV, atau teks</span>
                  </button>
                </div>
              )}
            </div>

            {hasActiveExam && activeView !== 'exam' && (
              <button
                type="button"
                className="nav-link-btn nav-link-live"
                onClick={() => handleSelect({ view: 'exam', track: safeTrack })}
              >
                Lanjutkan Ujian
              </button>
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
                </button>

                {openMenu === 'ACCOUNT' && (
                  <div className="nav-dropdown-panel nav-dropdown-panel-right" role="menu" aria-label="Menu akun">
                    <div className="nav-dropdown-header">
                      <span style={{ color: 'var(--ink-primary)' }}>{user.name}</span>
                      <span className={`tag ${syncState === 'error' ? 'tag-err' : 'tag-pass'}`}>
                        {syncState === 'syncing'
                          ? 'Menyimpan'
                          : syncState === 'error'
                            ? 'Gagal sinkron'
                            : 'Tersinkron'}
                      </span>
                    </div>
                    <div style={{ padding: '4px 10px 8px', fontSize: '12px', color: 'var(--ink-muted)' }}>
                      {user.email} · {sessionsCount} riwayat
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      className={`nav-dropdown-item ${activeView === 'progress' ? 'active' : ''}`}
                      onClick={() => handleSelect({ view: 'progress', track: safeTrack })}
                    >
                      <strong>Dashboard Peserta</strong>
                      <span>Target skor, keketatan formasi &amp; tren latihan</span>
                    </button>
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
                <span>Masuk Google</span>
              </button>
            )}
          </div>

          {/* Mobile Compact Actions (Icon-first so narrow phones never clip text) */}
          <div className="mobile-header-actions">
            {hasActiveExam && activeView !== 'exam' && (
              <button
                type="button"
                className="mobile-live-btn"
                aria-label="Lanjutkan ujian yang sedang berlangsung"
                title="Lanjutkan Ujian"
                onClick={() => handleSelect({ view: 'exam', track: safeTrack })}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span className="mobile-live-label">Lanjut</span>
              </button>
            )}
            <button
              ref={mobileTriggerRef}
              type="button"
              className="mobile-menu-trigger"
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
                  {totalQuestions} soal · {sessionsCount} riwayat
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
                  <span>Akun &amp; Sinkronisasi</span>
                  <span className="mono">{user ? 'Cloud aktif' : 'Mode tamu'}</span>
                </div>
                {user ? (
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
                ) : (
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
                )}
              </div>

              <div className="mobile-sheet-section">
                <div className="mobile-sheet-label">
                  <span>Profil &amp; Dashboard</span>
                </div>
                <button
                  type="button"
                  className={`mobile-sheet-item ${activeView === 'progress' ? 'active' : ''}`}
                  onClick={() => handleSelect({ view: 'progress', track: safeTrack })}
                >
                  <strong>Dashboard Peserta</strong>
                  <span>Target skor, keketatan formasi &amp; riwayat latihan</span>
                </button>
              </div>

              <div className="mobile-sheet-section">
                <div className="mobile-sheet-label">
                  <span>Alat Belajar</span>
                </div>
                <button
                  type="button"
                  className={`mobile-sheet-item ${activeView === 'blog' ? 'active' : ''}`}
                  onClick={() => handleSelect({ view: 'blog', track: safeTrack })}
                >
                  <strong>Blog &amp; Playbook Mentor</strong>
                  <span>Strategi CPNS 1x tes, BUMN, TOEFL &amp; IELTS</span>
                </button>
                <button
                  type="button"
                  className={`mobile-sheet-item ${activeView === 'mnemonics' ? 'active' : ''}`}
                  onClick={() => handleSelect({ view: 'mnemonics', track: safeTrack })}
                >
                  <strong>Rumus &amp; Jembatan Keledai</strong>
                  <span>Ringkasan pola soal CPNS dan TOEFL</span>
                </button>
                <button
                  type="button"
                  className={`mobile-sheet-item ${activeView === 'bank' ? 'active' : ''}`}
                  onClick={() => handleSelect({ view: 'bank', track: safeTrack })}
                >
                  <strong>Bank Soal ({totalQuestions})</strong>
                  <span>Cari, edit, atau ekspor semua soal</span>
                </button>
                <button
                  type="button"
                  className={`mobile-sheet-item ${activeView === 'import' ? 'active' : ''}`}
                  onClick={() => handleSelect({ view: 'import', track: safeTrack })}
                >
                  <strong>Import Soal Sendiri</strong>
                  <span>Unggah PDF, Word, Excel, CSV, atau teks</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar (hidden during live exam) */}
      {!hideMobileBottomNav && (
        <nav className="mobile-bottom-nav" aria-label="Navigasi bawah">
          <button
            type="button"
            className={`mobile-bottom-item ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleSelect({ view: 'dashboard', track: safeTrack })}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="3" width="16" height="18" rx="2" />
              <path d="M8 8h8M8 12h8M8 16h5" />
            </svg>
            <span>Latihan</span>
          </button>

          <button
            type="button"
            className={`mobile-bottom-item ${activeView === 'materials' ? 'active' : ''}`}
            onClick={() =>
              handleSelect({
                view: 'materials',
                track: safeTrack,
                materialGroup: safeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
              })
            }
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span>Materi</span>
          </button>

          <button
            type="button"
            className={`mobile-bottom-item ${activeView === 'timeline' ? 'active' : ''}`}
            onClick={() => handleSelect({ view: 'timeline', track: 'CPNS' })}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>Jadwal</span>
          </button>

          <button
            type="button"
            className={`mobile-bottom-item ${activeView === 'blog' ? 'active' : ''}`}
            onClick={() => handleSelect({ view: 'blog', track: safeTrack })}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
              <path d="M18 14h-8" />
              <path d="M15 18h-5" />
              <path d="M10 6h8v4h-8V6z" />
            </svg>
            <span>Blog</span>
          </button>

          <button
            type="button"
            className={`mobile-bottom-item ${mobileSheetOpen ? 'active' : ''}`}
            onClick={() => setMobileSheetOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
            <span>Menu</span>
          </button>
        </nav>
      )}
    </>
  );
}
