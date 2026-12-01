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

interface MenuEntry {
  id: string;
  label: string;
  desc: string;
  badge?: string;
  target: DropdownNavTarget;
}

export function TopBar({
  activeView,
  activeTrack,
  activeMaterialGroup,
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
  const [openMenu, setOpenMenu] = useState<'CPNS' | 'TOEFL' | 'TOOLS' | 'PROFILE' | null>(null);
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

  const cpnsMenu: MenuEntry[] = [
    {
      id: 'cpns-home',
      label: 'Beranda Latihan CPNS',
      desc: 'Pilih Tryout SKD, SKB, dan cek target ambang batas',
      target: { view: 'dashboard', track: 'CPNS' },
    },
    {
      id: 'cpns-exam',
      label: hasActiveExam ? 'Lanjutkan Ujian Aktif' : 'Simulasi CAT SKD & SKB',
      desc: '3 paket soal berbeda (SKD 110 soal, SKB 100 soal)',
      badge: '3 Sesi',
      target: { view: 'exam', track: 'CPNS' },
    },
    {
      id: 'cpns-mat-skd',
      label: 'Materi Sering Keluar SKD',
      desc: 'Ringkasan TWK, TIU, dan TKP lengkap dengan trik cepat',
      badge: 'SKD',
      target: { view: 'materials', track: 'CPNS', materialGroup: 'SKD' },
    },
    {
      id: 'cpns-mat-skb',
      label: 'Materi Sering Keluar SKB',
      desc: 'Ringkasan BPKP, Kemenkeu, dan audit berbasis komputer',
      badge: 'SKB',
      target: { view: 'materials', track: 'CPNS', materialGroup: 'SKB' },
    },
    {
      id: 'cpns-timeline',
      label: 'Jadwal Resmi SSCASN 2026',
      desc: '15 tahap seleksi BKN, hitung mundur, dan sesi harian CAT',
      badge: 'Resmi BKN',
      target: { view: 'timeline', track: 'CPNS' },
    },
  ];

  const toeflMenu: MenuEntry[] = [
    {
      id: 'toefl-home',
      label: 'Beranda Persiapan TOEFL',
      desc: 'Latihan Listening, Structure, Reading, dan proyeksi skor 310-677',
      target: { view: 'dashboard', track: 'TOEFL' },
    },
    {
      id: 'toefl-exam',
      label: hasActiveExam ? 'Lanjutkan Tes Aktif' : 'Simulasi TOEFL ITP Lengkap',
      desc: '3 sesi berbeda dengan pemutar audio dan penilaian skala ETS',
      badge: '3 Sesi',
      target: { view: 'exam', track: 'TOEFL' },
    },
    {
      id: 'toefl-materials',
      label: 'Materi Sering Keluar TOEFL',
      desc: '12 topik inti Listening, Structure, dan Reading Comprehension',
      badge: '12 Topik',
      target: { view: 'materials', track: 'TOEFL', materialGroup: 'TOEFL' },
    },
    {
      id: 'toefl-mnemonics',
      label: 'Rumus Cepat TOEFL',
      desc: 'Pola grammar, idiom Listening, dan teknik cepat Reading',
      target: { view: 'mnemonics', track: 'TOEFL' },
    },
  ];

  const toolsMenu: MenuEntry[] = [
    {
      id: 'tool-timeline',
      label: 'Jadwal SSCASN 2026',
      desc: 'Pantau 15 tahap pengadaan resmi dan checklist pendaftaran',
      badge: '15 Tahap',
      target: { view: 'timeline', track: 'CPNS' },
    },
    {
      id: 'tool-materials',
      label: 'Semua Materi Belajar',
      desc: '36 ringkasan materi CPNS dan TOEFL siap pelajari',
      badge: '36 Topik',
      target: { view: 'materials', track: 'ALL', materialGroup: 'ALL' },
    },
    {
      id: 'tool-mnemonics',
      label: 'Rumus & Jembatan Keledai',
      desc: 'Hafalan cepat pola soal yang paling sering diulang',
      target: { view: 'mnemonics', track: 'ALL' },
    },
    {
      id: 'tool-bank',
      label: 'Kelola Bank Soal',
      desc: `Cari, tambah, edit, atau ekspor ${totalQuestions} soal latihan`,
      badge: `${totalQuestions}`,
      target: { view: 'bank', track: 'ALL' },
    },
    {
      id: 'tool-import',
      label: 'Import Soal Sendiri',
      desc: 'Unggah soal dari PDF, Word, Excel, CSV, atau teks',
      target: { view: 'import', track: 'ALL' },
    },
  ];

  const isEntryActive = (entry: MenuEntry): boolean => {
    if (entry.target.view !== activeView) return false;
    if (entry.target.view === 'materials' && entry.target.materialGroup) {
      return activeMaterialGroup === entry.target.materialGroup;
    }
    return entry.target.track === activeTrack || entry.target.track === 'ALL';
  };

  const handleSelect = (target: DropdownNavTarget) => {
    onNavigateTarget(target);
    setOpenMenu(null);
    setMobileSheetOpen(false);
  };

  const isHomeActive = activeView === 'dashboard' && activeTrack === 'ALL';
  const isCpnsActive =
    (activeTrack === 'CPNS' && activeView !== 'timeline') ||
    (activeView === 'materials' && (activeMaterialGroup === 'SKD' || activeMaterialGroup === 'SKB'));
  const isToeflActive = activeTrack === 'TOEFL' || (activeView === 'materials' && activeMaterialGroup === 'TOEFL');
  const isToolsActive = ['timeline', 'mnemonics', 'bank', 'import'].includes(activeView);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner" ref={navRef}>
          {/* Left: Brand Capsule (design.md 4.1) */}
          <button
            type="button"
            className="brand-pill-btn"
            onClick={() => handleSelect({ view: 'dashboard', track: 'ALL' })}
            title="Kembali ke Beranda LokaUji"
          >
            <span className="brand-icon-circle" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </span>
            <span className="brand-pill-text">
              <span className="brand-title">LokaUji</span>
              <span className="brand-sub">CPNS & TOEFL 2026</span>
            </span>
          </button>

          {/* Center: Friendly 4-Item Desktop Navigation (design.md 4.1) */}
          <nav className="nav-main-links desktop-nav-only" aria-label="Navigasi utama">
            <button
              type="button"
              className={`nav-link-btn ${isHomeActive ? 'active' : ''}`}
              aria-current={isHomeActive ? 'page' : undefined}
              onClick={() => handleSelect({ view: 'dashboard', track: 'ALL' })}
            >
              Beranda
            </button>

            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-link-btn ${isCpnsActive ? 'active' : ''}`}
                aria-expanded={openMenu === 'CPNS'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'CPNS' ? null : 'CPNS'))}
              >
                <span>Latihan CPNS</span>
                <span className="nav-caret" aria-hidden="true">
                  {openMenu === 'CPNS' ? '▴' : '▾'}
                </span>
              </button>

              {openMenu === 'CPNS' && (
                <div className="nav-dropdown-panel" role="menu" aria-label="Menu Latihan CPNS">
                  <div className="nav-dropdown-header">
                    <span>Jalur Tes CPNS (SKD & SKB)</span>
                    <span className="mono">{cpnsCount} soal</span>
                  </div>
                  {cpnsMenu.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      role="menuitem"
                      className={`nav-dropdown-item ${isEntryActive(entry) ? 'active' : ''}`}
                      onClick={() => handleSelect(entry.target)}
                    >
                      <div className="nav-dropdown-item-top">
                        <strong>{entry.label}</strong>
                        {entry.badge && <span className="tag tag-blue">{entry.badge}</span>}
                      </div>
                      <span>{entry.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-link-btn ${isToeflActive ? 'active' : ''}`}
                aria-expanded={openMenu === 'TOEFL'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'TOEFL' ? null : 'TOEFL'))}
              >
                <span>Latihan TOEFL</span>
                <span className="nav-caret" aria-hidden="true">
                  {openMenu === 'TOEFL' ? '▴' : '▾'}
                </span>
              </button>

              {openMenu === 'TOEFL' && (
                <div className="nav-dropdown-panel" role="menu" aria-label="Menu Latihan TOEFL">
                  <div className="nav-dropdown-header">
                    <span>Jalur TOEFL ITP (3 Sesi)</span>
                    <span className="mono">{toeflCount} soal</span>
                  </div>
                  {toeflMenu.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      role="menuitem"
                      className={`nav-dropdown-item ${isEntryActive(entry) ? 'active' : ''}`}
                      onClick={() => handleSelect(entry.target)}
                    >
                      <div className="nav-dropdown-item-top">
                        <strong>{entry.label}</strong>
                        {entry.badge && <span className="tag tag-blue">{entry.badge}</span>}
                      </div>
                      <span>{entry.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-link-btn ${isToolsActive ? 'active' : ''}`}
                aria-expanded={openMenu === 'TOOLS'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'TOOLS' ? null : 'TOOLS'))}
              >
                <span>Jadwal & Alat</span>
                <span className="nav-caret" aria-hidden="true">
                  {openMenu === 'TOOLS' ? '▴' : '▾'}
                </span>
              </button>

              {openMenu === 'TOOLS' && (
                <div className="nav-dropdown-panel" role="menu" aria-label="Menu Jadwal dan Alat Belajar">
                  <div className="nav-dropdown-header">
                    <span>Alat Bantu & Pengelolaan</span>
                    <span className="mono">{totalQuestions} soal</span>
                  </div>
                  {toolsMenu.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      role="menuitem"
                      className={`nav-dropdown-item ${isEntryActive(entry) ? 'active' : ''}`}
                      onClick={() => handleSelect(entry.target)}
                    >
                      <div className="nav-dropdown-item-top">
                        <strong>{entry.label}</strong>
                        {entry.badge && <span className="tag">{entry.badge}</span>}
                      </div>
                      <span>{entry.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {hasActiveExam && activeView !== 'exam' && (
              <button
                type="button"
                className="nav-link-btn nav-link-live"
                onClick={() => handleSelect({ view: 'exam', track: activeTrack })}
              >
                Ujian Aktif
              </button>
            )}
          </nav>

          {/* Right: Yellow-in-Blue Account & Progress Ring Button (design.md 4.1) */}
          <div className="topbar-right desktop-nav-only">
            <div className="nav-dropdown">
              <button
                type="button"
                className="profile-ring-btn"
                aria-expanded={openMenu === 'PROFILE'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'PROFILE' ? null : 'PROFILE'))}
                title={user ? `Akun Google: ${user.email}` : 'Masuk Google atau lihat progres'}
              >
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    width={30}
                    height={30}
                    referrerPolicy="no-referrer"
                    className="profile-avatar-img"
                  />
                ) : (
                  <span className="profile-dot-core" aria-hidden="true">
                    {user ? user.name.charAt(0).toUpperCase() : sessionsCount}
                  </span>
                )}
                <span>{user ? user.name.split(' ')[0] : 'Masuk'}</span>
              </button>

              {openMenu === 'PROFILE' && (
                <div className="nav-dropdown-panel nav-dropdown-panel-right" role="menu" aria-label="Akun dan progres belajar">
                  {user ? (
                    <>
                      <div className="nav-dropdown-header">
                        <span style={{ color: 'var(--ink-primary)' }}>{user.name}</span>
                        <span className={`tag ${syncState === 'error' ? 'tag-err' : 'tag-pass'}`}>
                          {syncState === 'syncing'
                            ? 'Menyimpan'
                            : syncState === 'error'
                              ? 'Cek koneksi'
                              : 'Cloud aktif'}
                        </span>
                      </div>
                      <div style={{ padding: '4px 12px 8px', fontSize: '12px', color: 'var(--ink-muted)' }}>
                        {user.email} · {sessionsCount} riwayat tersimpan
                      </div>
                      <button
                        type="button"
                        role="menuitem"
                        className="nav-dropdown-item"
                        onClick={() => {
                          setOpenMenu(null);
                          onManualSync();
                        }}
                      >
                        <strong>Sinkronkan Riwayat Sekarang</strong>
                        <span>Perbarui data terbaru dengan Neon PostgreSQL</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="nav-dropdown-header">
                        <span>Mode Tamu Lokal</span>
                        <span className="mono">{sessionsCount} sesi</span>
                      </div>
                      <div style={{ padding: '6px 8px 8px' }}>
                        <button
                          type="button"
                          className="google-signin-btn google-signin-btn-sm"
                          onClick={() => {
                            setOpenMenu(null);
                            onOpenLogin();
                          }}
                        >
                          <GoogleLogoIcon />
                          <span>Masuk dengan Google</span>
                        </button>
                      </div>
                    </>
                  )}
                  <button
                    type="button"
                    role="menuitem"
                    className="nav-dropdown-item"
                    onClick={() => {
                      handleSelect({ view: 'dashboard', track: 'ALL' });
                      setTimeout(() => {
                        document.getElementById('progres-saya')?.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                  >
                    <strong>Lihat Riwayat Nilai</strong>
                    <span>Cek skor SKD, proyeksi TOEFL, dan catatan kesalahan</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className="nav-dropdown-item"
                    onClick={() => handleSelect({ view: 'bank', track: 'ALL' })}
                  >
                    <strong>Bank Soal ({totalQuestions})</strong>
                    <span>{cpnsCount} soal CPNS dan {toeflCount} soal TOEFL siap latih</span>
                  </button>
                  {user && (
                    <button
                      type="button"
                      role="menuitem"
                      className="nav-dropdown-item"
                      onClick={() => {
                        setOpenMenu(null);
                        onLogout();
                      }}
                    >
                      <strong style={{ color: 'var(--status-err)' }}>Keluar dari Akun Google</strong>
                      <span>Cabut sesi login dari browser ini</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Compact Header Actions */}
          <div className="mobile-header-actions">
            {hasActiveExam && activeView !== 'exam' && (
              <button
                type="button"
                className="mobile-live-btn"
                onClick={() => handleSelect({ view: 'exam', track: activeTrack })}
              >
                Ujian Aktif
              </button>
            )}
            <button
              ref={mobileTriggerRef}
              type="button"
              className="mobile-menu-trigger"
              aria-expanded={mobileSheetOpen}
              aria-controls="mobile-nav-sheet"
              onClick={() => setMobileSheetOpen((v) => !v)}
            >
              <span>{mobileSheetOpen ? 'Tutup' : 'Menu'}</span>
              <span className="nav-caret" aria-hidden="true">
                {mobileSheetOpen ? '✕' : '▾'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Categorized Sheet Drawer */}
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
            aria-label="Menu navigasi LokaUji"
          >
            <div className="mobile-sheet-top">
              <div>
                <div style={{ fontWeight: 700, fontSize: '16px' }}>Navigasi LokaUji</div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {totalQuestions} soal siap latih · {sessionsCount} sesi selesai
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
                  <span>Akun &amp; Sinkronisasi Cloud</span>
                  <span className="mono">{user ? 'Neon DB' : 'Tamu'}</span>
                </div>
                {user ? (
                  <div className="cloud-sync-bar" style={{ marginBottom: 0 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px' }}>{user.name}</div>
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
                  <span>Latihan CPNS (SKD & SKB)</span>
                  <span className="mono">{cpnsCount} soal</span>
                </div>
                {cpnsMenu.map((entry) => (
                  <button
                    key={`mob-${entry.id}`}
                    type="button"
                    className={`mobile-sheet-item ${isEntryActive(entry) ? 'active' : ''}`}
                    onClick={() => handleSelect(entry.target)}
                  >
                    <div className="nav-dropdown-item-top">
                      <strong>{entry.label}</strong>
                      {entry.badge && <span className="tag tag-blue">{entry.badge}</span>}
                    </div>
                    <span>{entry.desc}</span>
                  </button>
                ))}
              </div>

              <div className="mobile-sheet-section">
                <div className="mobile-sheet-label">
                  <span>Latihan TOEFL ITP</span>
                  <span className="mono">{toeflCount} soal</span>
                </div>
                {toeflMenu.map((entry) => (
                  <button
                    key={`mob-${entry.id}`}
                    type="button"
                    className={`mobile-sheet-item ${isEntryActive(entry) ? 'active' : ''}`}
                    onClick={() => handleSelect(entry.target)}
                  >
                    <div className="nav-dropdown-item-top">
                      <strong>{entry.label}</strong>
                      {entry.badge && <span className="tag tag-blue">{entry.badge}</span>}
                    </div>
                    <span>{entry.desc}</span>
                  </button>
                ))}
              </div>

              <div className="mobile-sheet-section">
                <div className="mobile-sheet-label">
                  <span>Alat Belajar & Bank Soal</span>
                  <span className="mono">Lengkap</span>
                </div>
                {toolsMenu.map((entry) => (
                  <button
                    key={`mob-${entry.id}`}
                    type="button"
                    className={`mobile-sheet-item ${isEntryActive(entry) ? 'active' : ''}`}
                    onClick={() => handleSelect(entry.target)}
                  >
                    <div className="nav-dropdown-item-top">
                      <strong>{entry.label}</strong>
                      {entry.badge && <span className="tag">{entry.badge}</span>}
                    </div>
                    <span>{entry.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar (hidden during active exam so Exam Action Dock owns bottom edge) */}
      {!hideMobileBottomNav && (
      <nav className="mobile-bottom-nav" aria-label="Navigasi bawah mobile">
        <button
          type="button"
          className={`mobile-bottom-item ${activeView === 'dashboard' && activeTrack === 'ALL' ? 'active' : ''}`}
          onClick={() => handleSelect({ view: 'dashboard', track: 'ALL' })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
          </svg>
          <span>Beranda</span>
        </button>

        <button
          type="button"
          className={`mobile-bottom-item ${activeTrack === 'CPNS' && activeView !== 'timeline' ? 'active' : ''}`}
          onClick={() => handleSelect({ view: 'dashboard', track: 'CPNS' })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M8 8h8M8 12h8M8 16h5" />
          </svg>
          <span>CPNS</span>
        </button>

        <button
          type="button"
          className={`mobile-bottom-item ${activeTrack === 'TOEFL' ? 'active' : ''}`}
          onClick={() => handleSelect({ view: 'dashboard', track: 'TOEFL' })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 14v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H4a1 1 0 0 1-1-1v-1a9 9 0 0 1 18 0v1a1 1 0 0 1-1 1h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3" />
          </svg>
          <span>TOEFL</span>
        </button>

        <button
          type="button"
          className={`mobile-bottom-item ${activeView === 'timeline' ? 'active' : ''}`}
          onClick={() => handleSelect({ view: 'timeline', track: 'CPNS' })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span>Jadwal</span>
        </button>
      </nav>
      )}
    </>
  );
}
