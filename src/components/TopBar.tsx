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
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const cpnsMenu: MenuEntry[] = [
    {
      id: 'cpns-dashboard',
      label: 'Beranda & Analitik CPNS',
      desc: 'Proyeksi Passing Grade SKD (65/80/166) & Peluncur 3 Sesi',
      target: { view: 'dashboard', track: 'CPNS' },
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
  };

  return (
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

        <nav className="nav-dropdown-bar" aria-label="Navigasi berkategori CPNS dan TOEFL">
          {/* Dropdown 1: Tes CPNS (SKD & SKB) */}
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

          {/* Dropdown 2: Tes TOEFL ITP */}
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

          {/* Direct quick access to Active Exam when running */}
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

        <div className="topbar-meta" aria-label="Status jalur dan total soal">
          <button
            type="button"
            className={`btn btn-sm ${activeTrack === 'ALL' && activeView === 'dashboard' ? 'btn-ink' : 'btn-ghost'}`}
            onClick={() => handleSelect({ view: 'dashboard', track: 'ALL' })}
          >
            Semua
          </button>
          <span className="topbar-count">{totalQuestions} soal</span>
        </div>
      </div>
    </header>
  );
}
