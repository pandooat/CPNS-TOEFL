import { useEffect, useRef, useState } from 'react';
import type { AppView, ExamTrack } from '../types/question';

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
  hasActiveExam: boolean;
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
  hasActiveExam,
}: TopBarProps) {
  const [openMenu, setOpenMenu] = useState<'CPNS' | 'TOEFL' | null>(null);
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

  // Prevent background body scroll while mobile menu sheet is open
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
      id: 'cpns-dashboard',
      label: 'Beranda & Analitik CPNS',
      desc: 'Proyeksi Passing Grade SKD (65/80/166) & Peluncur 3 Sesi',
      target: { view: 'dashboard', track: 'CPNS' },
    },
    {
      id: 'cpns-timeline',
      label: 'Timeline Pengadaan SSCASN 2026',
      desc: '15 tahap resmi BKN, hitung mundur SKD/SKB, alur & sesi CAT',
      badge: 'Resmi BKN',
      target: { view: 'timeline', track: 'CPNS' },
    },
    {
      id: 'cpns-mat-skd',
      label: 'Materi Sering Keluar · SKD',
      desc: 'TWK, TIU & TKP (18 Topik Resmi BKN + FR Terbaru)',
      badge: 'SKD',
      target: { view: 'materials', track: 'CPNS', materialGroup: 'SKD' },
    },
    {
      id: 'cpns-mat-skb',
      label: 'Materi Sering Keluar · SKB',
      desc: 'BPKP (SAIPI/SPIP), Kemenkeu (APBN/PBJ/SAP) & CAATs',
      badge: 'SKB',
      target: { view: 'materials', track: 'CPNS', materialGroup: 'SKB' },
    },
    {
      id: 'cpns-exam',
      label: hasActiveExam ? 'Ruang Ujian CAT (Aktif)' : 'Simulasi Real CAT SKD & SKB',
      desc: '3 Sesi Real SKD (110 soal) & 3 Sesi Real SKB (100 soal)',
      badge: '3 Sesi',
      target: { view: 'exam', track: 'CPNS' },
    },
    {
      id: 'cpns-mnemonics',
      label: 'Pola & Mnemonik CPNS',
      desc: 'Jembatan keledai & klaster pola FR SKD/SKB',
      target: { view: 'mnemonics', track: 'CPNS' },
    },
    {
      id: 'cpns-bank',
      label: 'Bank Soal CPNS (SKD & SKB)',
      desc: `Kelola & ekspor ${cpnsCount} soal SKD, SKB, dan Anki Cloze`,
      target: { view: 'bank', track: 'CPNS' },
    },
    {
      id: 'cpns-import',
      label: 'Import Semua Format',
      desc: 'Parser PDF, DOCX, XLSX, CSV, TXT & Anki TSV',
      target: { view: 'import', track: 'CPNS' },
    },
  ];

  const toeflMenu: MenuEntry[] = [
    {
      id: 'toefl-dashboard',
      label: 'Beranda & Analitik TOEFL',
      desc: 'Proyeksi Skor Skala ETS (310–677), CEFR & Syarat CPNS',
      target: { view: 'dashboard', track: 'TOEFL' },
    },
    {
      id: 'toefl-materials',
      label: 'Materi yang Sering Keluar TOEFL',
      desc: 'Listening Part A/B/C, Structure & WE, Reading + Update iBT 2026',
      badge: '12 Topik',
      target: { view: 'materials', track: 'TOEFL', materialGroup: 'TOEFL' },
    },
    {
      id: 'toefl-exam',
      label: hasActiveExam ? 'Ruang Ujian Real (Aktif)' : 'Simulasi Real TOEFL ITP (3 Sesi)',
      desc: 'Audio Listening 1x Putar, Structure & Reading (Sesi 1 · 2 · 3)',
      badge: '3 Sesi',
      target: { view: 'exam', track: 'TOEFL' },
    },
    {
      id: 'toefl-mnemonics',
      label: 'Pola & Mnemonik TOEFL',
      desc: 'Rumus cepat Grammar, Idiom Listening & Scanning Reading',
      target: { view: 'mnemonics', track: 'TOEFL' },
    },
    {
      id: 'toefl-bank',
      label: 'Bank Soal TOEFL (3 Sesi)',
      desc: `Kelola & latih ${toeflCount} soal Listening, Structure & Reading`,
      target: { view: 'bank', track: 'TOEFL' },
    },
    {
      id: 'toefl-import',
      label: 'Import Semua Format',
      desc: 'Tambah soal TOEFL dari PDF, DOCX, XLSX, CSV atau TXT',
      target: { view: 'import', track: 'TOEFL' },
    },
  ];

  const isEntryActive = (entry: MenuEntry): boolean => {
    if (entry.target.view !== activeView) return false;
    if (activeTrack !== 'ALL' && entry.target.track !== activeTrack) return false;
    if (entry.target.view === 'materials' && entry.target.materialGroup) {
      return activeMaterialGroup === entry.target.materialGroup;
    }
    return entry.target.track === activeTrack;
  };

  const handleSelect = (target: DropdownNavTarget) => {
    onNavigateTarget(target);
    setOpenMenu(null);
    setMobileSheetOpen(false);
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner" ref={navRef}>
          <button
            type="button"
            className="brand-block brand-btn"
            onClick={() => handleSelect({ view: 'dashboard', track: 'ALL' })}
            title="Kembali ke Beranda Terpadu (CPNS + TOEFL)"
          >
            <span className="brand-mark" aria-hidden="true">
              LU
            </span>
            <div style={{ textAlign: 'left' }}>
              <div className="brand-title">LokaUji 2026</div>
              <div className="brand-sub">Tes CPNS (SKD·SKB) · Tes TOEFL ITP Real</div>
            </div>
          </button>

          {/* Desktop & Tablet Categorized Dropdown Navigation */}
          <nav className="nav-dropdown-bar desktop-nav-only" aria-label="Navigasi berkategori CPNS dan TOEFL">
            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-dropdown-trigger ${activeTrack === 'CPNS' ? 'active' : ''}`}
                aria-expanded={openMenu === 'CPNS'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'CPNS' ? null : 'CPNS'))}
              >
                <span>Tes CPNS (SKD · SKB)</span>
                <span className="nav-caret" aria-hidden="true">
                  {openMenu === 'CPNS' ? '▴' : '▾'}
                </span>
              </button>

              {openMenu === 'CPNS' && (
                <div className="nav-dropdown-panel" role="menu" aria-label="Menu Tes CPNS">
                  <div className="nav-dropdown-header">
                    <span>Tes CPNS · SKD & SKB</span>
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
                        {entry.badge && <span className="tag">{entry.badge}</span>}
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
                className={`nav-dropdown-trigger nav-dropdown-trigger-toefl ${
                  activeTrack === 'TOEFL' ? 'active' : ''
                }`}
                aria-expanded={openMenu === 'TOEFL'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'TOEFL' ? null : 'TOEFL'))}
              >
                <span>Tes TOEFL ITP (3 Sesi)</span>
                <span className="nav-caret" aria-hidden="true">
                  {openMenu === 'TOEFL' ? '▴' : '▾'}
                </span>
              </button>

              {openMenu === 'TOEFL' && (
                <div className="nav-dropdown-panel" role="menu" aria-label="Menu Tes TOEFL">
                  <div className="nav-dropdown-header">
                    <span>Tes TOEFL ITP · 3 Sesi</span>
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
                        {entry.badge && <span className="tag">{entry.badge}</span>}
                      </div>
                      <span>{entry.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {hasActiveExam && (
              <button
                type="button"
                className={`nav-tab nav-tab-live ${activeView === 'exam' ? 'active' : ''}`}
                aria-current={activeView === 'exam' ? 'page' : undefined}
                onClick={() => handleSelect({ view: 'exam', track: activeTrack })}
              >
                Ruang Ujian (Aktif)
              </button>
            )}
          </nav>

          {/* Desktop Meta */}
          <div className="topbar-meta desktop-nav-only" aria-label="Status jalur dan total soal">
            <button
              type="button"
              className={`btn btn-sm ${activeTrack === 'ALL' && activeView === 'dashboard' ? 'btn-ink' : 'btn-ghost'}`}
              onClick={() => handleSelect({ view: 'dashboard', track: 'ALL' })}
            >
              Semua
            </button>
            <span className="topbar-count">{totalQuestions} soal</span>
          </div>

          {/* Mobile Compact Actions (Single-row 56px header — never steals the screen) */}
          <div className="mobile-header-actions">
            {hasActiveExam && (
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

      {/* Mobile Categorized Sheet Drawer (CPNS SKD/SKB & TOEFL 3 Sesi) */}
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
            aria-label="Menu navigasi CPNS dan TOEFL"
          >
            <div className="mobile-sheet-top">
              <div>
                <div className="brand-title">Menu Kategori</div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {totalQuestions} soal tersimpan ({cpnsCount} CPNS · {toeflCount} TOEFL)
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
                  <span>Tes CPNS · SKD & SKB</span>
                  <span className="mono">{cpnsCount} soal</span>
                </div>
                {cpnsMenu.map((entry) => (
                  <button
                    key={`m-${entry.id}`}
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

              <div className="mobile-sheet-section">
                <div className="mobile-sheet-label">
                  <span>Tes TOEFL ITP · 3 Sesi</span>
                  <span className="mono">{toeflCount} soal</span>
                </div>
                {toeflMenu.map((entry) => (
                  <button
                    key={`m-${entry.id}`}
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

      {/* Mobile Bottom Navigation Bar (4 primary thumb destinations with safe-area support) */}
      <nav className="mobile-bottom-nav" aria-label="Navigasi cepat mobile">
        <button
          type="button"
          className={`mobile-bottom-item ${activeView === 'dashboard' ? 'active' : ''}`}
          aria-current={activeView === 'dashboard' ? 'page' : undefined}
          onClick={() => handleSelect({ view: 'dashboard', track: activeTrack })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="7" height="9" rx="1" />
            <rect x="14" y="3" width="7" height="5" rx="1" />
            <rect x="14" y="12" width="7" height="9" rx="1" />
            <rect x="3" y="16" width="7" height="5" rx="1" />
          </svg>
          <span>Beranda</span>
        </button>

        <button
          type="button"
          className={`mobile-bottom-item ${activeView === 'materials' ? 'active' : ''}`}
          aria-current={activeView === 'materials' ? 'page' : undefined}
          onClick={() =>
            handleSelect({
              view: 'materials',
              track: activeTrack,
              materialGroup: activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
            })
          }
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          </svg>
          <span>Materi</span>
        </button>

        <button
          type="button"
          className={`mobile-bottom-item ${activeView === 'exam' ? 'active' : ''}`}
          aria-current={activeView === 'exam' ? 'page' : undefined}
          onClick={() => handleSelect({ view: 'exam', track: activeTrack })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15 14" />
          </svg>
          <span>{hasActiveExam ? 'Ujian ●' : 'Simulasi'}</span>
        </button>

        <button
          type="button"
          className={`mobile-bottom-item ${activeView === 'bank' || activeView === 'mnemonics' ? 'active' : ''}`}
          aria-current={activeView === 'bank' ? 'page' : undefined}
          onClick={() => handleSelect({ view: 'bank', track: activeTrack })}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h10" />
          </svg>
          <span>Bank Soal</span>
        </button>
      </nav>
    </>
  );
}
