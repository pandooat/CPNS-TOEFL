import { useMemo, useState } from 'react';
import {
  FUNCTIONAL_ALLOWANCE_PRESETS,
  SALARY_DIFFERENCE_REASONS,
  SALARY_KEY_RULES,
  SALARY_LEGAL_BASIS_ROWS,
  TUKIN_AGENCIES,
  type AsnStatus,
} from '../data/asnSalaryData';
import type { CloudUser } from '../services/cloudAuth';
import type { AppView } from '../types/question';
import { isVipMember } from '../utils/accessControl';
import {
  calculateAsnSalary,
  DEFAULT_PREVIEW_SALARY_INPUT,
  formatRupiah,
  getGradesForStatus,
  type SalaryCalcInput,
} from '../utils/salaryCalculator';
import { GoogleLogoIcon } from './AuthModal';
import { LockIcon } from './Icons';
import '../styles/salaryCalculator.css';

interface SalaryCalculatorViewProps {
  user: CloudUser | null;
  onOpenLogin: () => void;
  onNavigateView: (view: AppView) => void;
}

type CalculatorModeTab = 'single' | 'compare';

const JOB_CLASSES = Array.from({ length: 17 }, (_, i) => i + 1);

const EDU_PRESETS: { label: string; pnsGrade: string; pppkGrade: string; defaultClass: number }[] = [
  { label: 'SLTA / SMA', pnsGrade: 'II/a', pppkGrade: 'V', defaultClass: 5 },
  { label: 'D-III', pnsGrade: 'II/c', pppkGrade: 'VII', defaultClass: 6 },
  { label: 'S-1 / D-IV', pnsGrade: 'III/a', pppkGrade: 'IX', defaultClass: 8 },
  { label: 'S-2 / Profesi', pnsGrade: 'III/b', pppkGrade: 'X', defaultClass: 8 },
];

const TPP_QUICK_PRESETS = [0, 3_000_000, 5_000_000, 8_000_000, 12_000_000];

function mapGradeBetweenStatuses(currentGrade: string, nextStatus: AsnStatus): string {
  const targetGrades = getGradesForStatus(nextStatus);
  if (targetGrades.some((g) => g.code === currentGrade)) return currentGrade;

  const pnsToPppk: Record<string, string> = {
    'I/a': 'I',
    'I/b': 'II',
    'I/c': 'III',
    'I/d': 'IV',
    'II/a': 'V',
    'II/b': 'VI',
    'II/c': 'VII',
    'II/d': 'VIII',
    'III/a': 'IX',
    'III/b': 'X',
    'III/c': 'XI',
    'III/d': 'XII',
    'IV/a': 'XIII',
    'IV/b': 'XIV',
    'IV/c': 'XV',
    'IV/d': 'XVI',
    'IV/e': 'XVII',
  };

  if (nextStatus === 'PPPK') {
    return pnsToPppk[currentGrade] ?? 'IX';
  }
  const reverseEntry = Object.entries(pnsToPppk).find(([, pppk]) => pppk === currentGrade);
  return reverseEntry ? reverseEntry[0] : 'III/a';
}

function parseDigitsToInt(raw: string): number {
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return 0;
  return Math.min(200_000_000, Number.parseInt(digits, 10) || 0);
}

export function SalaryCalculatorView({
  user,
  onOpenLogin,
  onNavigateView,
}: SalaryCalculatorViewProps) {
  const isVip = isVipMember(user);

  const [modeTab, setModeTab] = useState<CalculatorModeTab>('single');
  const [input, setInput] = useState<SalaryCalcInput>(DEFAULT_PREVIEW_SALARY_INPUT);
  const [agencySearch, setAgencySearch] = useState('');
  const [functionalPresetId, setFunctionalPresetId] = useState<string>('none');

  // Side-by-side comparison agencies (Tab 2)
  const [compareA, setCompareA] = useState<{
    agencyId: string | null;
    jobClass: number;
    cpnsTukinMode: 'full' | '80';
    tppPemdaMonthly: number;
  }>({
    agencyId: 'kemenkeu',
    jobClass: 8,
    cpnsTukinMode: '80',
    tppPemdaMonthly: 0,
  });

  const [compareB, setCompareB] = useState<{
    agencyId: string | null;
    jobClass: number;
    cpnsTukinMode: 'full' | '80';
    tppPemdaMonthly: number;
  }>({
    agencyId: 'kemenhut',
    jobClass: 8,
    cpnsTukinMode: 'full',
    tppPemdaMonthly: 0,
  });

  // Expandable accordions
  const [legalOpen, setLegalOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(true);
  const [diffOpen, setDiffOpen] = useState(false);

  // Guests always see the verified default preview calculation
  const effectiveInput: SalaryCalcInput = isVip ? input : DEFAULT_PREVIEW_SALARY_INPUT;
  const result = useMemo(() => calculateAsnSalary(effectiveInput), [effectiveInput]);

  const activeGrades = useMemo(
    () => getGradesForStatus(effectiveInput.status),
    [effectiveInput.status]
  );

  const filteredAgencies = useMemo(() => {
    const q = agencySearch.trim().toLowerCase();
    if (!q) return TUKIN_AGENCIES;
    return TUKIN_AGENCIES.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.shortName.toLowerCase().includes(q) ||
        a.regulation.toLowerCase().includes(q)
    );
  }, [agencySearch]);

  // Comparison results (Tab 2)
  const compareResultA = useMemo(
    () =>
      calculateAsnSalary({
        ...effectiveInput,
        agencyId: compareA.agencyId,
        jobClass: compareA.jobClass,
        cpnsTukinMode: compareA.cpnsTukinMode,
        tppPemdaMonthly: compareA.tppPemdaMonthly,
      }),
    [effectiveInput, compareA]
  );

  const compareResultB = useMemo(
    () =>
      calculateAsnSalary({
        ...effectiveInput,
        agencyId: compareB.agencyId,
        jobClass: compareB.jobClass,
        cpnsTukinMode: compareB.cpnsTukinMode,
        tppPemdaMonthly: compareB.tppPemdaMonthly,
      }),
    [effectiveInput, compareB]
  );

  const handleStatusChange = (nextStatus: AsnStatus) => {
    setInput((prev) => {
      const nextGrade = mapGradeBetweenStatuses(prev.gradeCode, nextStatus);
      const gradeSpec = getGradesForStatus(nextStatus).find((g) => g.code === nextGrade);
      const nextMkg = gradeSpec
        ? Math.max(gradeSpec.minMkg, Math.min(gradeSpec.maxMkg, prev.mkgYears))
        : prev.mkgYears;
      return {
        ...prev,
        status: nextStatus,
        gradeCode: nextGrade,
        mkgYears: nextMkg,
      };
    });
  };

  const handleAgencyChange = (agencyId: string) => {
    if (!agencyId) {
      setInput((prev) => ({ ...prev, agencyId: null }));
      return;
    }
    const found = TUKIN_AGENCIES.find((a) => a.id === agencyId);
    setInput((prev) => ({
      ...prev,
      agencyId,
      tppPemdaMonthly: 0,
      cpnsTukinMode: found?.cpnsDefaultPct === 80 ? '80' : 'full',
    }));
  };

  const handleFunctionalPresetChange = (presetId: string) => {
    setFunctionalPresetId(presetId);
    const preset = FUNCTIONAL_ALLOWANCE_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setInput((prev) => ({ ...prev, functionalAllowance: preset.amount }));
    }
  };

  const handleReset = () => {
    setInput(DEFAULT_PREVIEW_SALARY_INPUT);
    setAgencySearch('');
    setFunctionalPresetId('none');
  };

  const compareMonthlyDiff = compareResultA.gajiBersihBulanan - compareResultB.gajiBersihBulanan;
  const compareAnnualDiff = compareResultA.proyeksiTahunan - compareResultB.proyeksiTahunan;
  const winnerSide: 'A' | 'B' | 'TIE' =
    compareMonthlyDiff > 0 ? 'A' : compareMonthlyDiff < 0 ? 'B' : 'TIE';

  return (
    <div className="sal-page">
      {/* Breadcrumb */}
      <nav className="sal-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={() => onNavigateView(isVip ? 'progress' : 'dashboard')}>
          Beranda
        </button>
        <span aria-hidden="true">›</span>
        <span>Kalkulator Gaji ASN</span>
      </nav>

      {/* Hero Header */}
      <header className="sal-hero">
        <div className="sal-hero-main">
          <div className="sal-eyebrow">
            <span className="sal-eyebrow-dot" aria-hidden="true" />
            <span>PP 5/2024 · Perpres 11/2024 · 30 Instansi Pusat</span>
          </div>
          <h1 className="sal-h1">Kalkulator Gaji CPNS, PNS, dan PPPK</h1>
          <p className="sal-lead">
            Hitung estimasi take-home pay bulanan, komposisi tunjangan kinerja (tukin) atau TPP pemda,
            potongan wajib pensiun/THT &amp; JKN, hingga proyeksi total penghasilan setahun termasuk THR &amp; Gaji ke-13.
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="sal-mode-tabs" role="tablist" aria-label="Mode kalkulator gaji">
          <button
            type="button"
            role="tab"
            aria-selected={modeTab === 'single'}
            className={`sal-mode-tab ${modeTab === 'single' ? 'active' : ''}`}
            onClick={() => setModeTab('single')}
          >
            <span>Hitung Gaji Saya</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modeTab === 'compare'}
            className={`sal-mode-tab ${modeTab === 'compare' ? 'active' : ''}`}
            onClick={() => setModeTab('compare')}
          >
            <span>Bandingkan 2 Instansi</span>
            <span className="sal-tab-pill-badge">{isVip ? 'BARU' : 'VIP'}</span>
          </button>
        </div>
      </header>

      {/* ==================== TAB 1: HITUNG GAJI SAYA ==================== */}
      {modeTab === 'single' && (
        <div className="sal-grid">
          {/* LEFT COLUMN: FORM (or Guest Preview Gate + Disabled Preview Form) */}
          <section className="sal-card sal-form-card" aria-label="Formulir perhitungan gaji ASN">
            {!isVip && (
              <div className="sal-vip-gate-banner" role="region" aria-label="Akses penuh Member VIP">
                <div className="sal-vip-gate-head">
                  <span className="sal-vip-badge">
                    <LockIcon size={12} />
                    <span>Khusus Member VIP · Gratis</span>
                  </span>
                  <span className="mono" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--brand-blue-ink)' }}>
                    Rp0 · Login Google
                  </span>
                </div>
                <h2 className="sal-vip-gate-title">
                  Buka simulasi penuh untuk golongan &amp; instansi incaranmu
                </h2>
                <p className="sal-vip-gate-desc">
                  Panel kanan menampilkan 1 contoh hitungan live (CPNS III/a Kemenhut Kelas 8). Masuk dengan akun Google untuk mengubah seluruh parameter secara bebas:
                </p>
                <ul className="sal-vip-gate-list">
                  <li>
                    <span className="sal-vip-check">✓</span>
                    <span>17 Golongan CPNS/PNS &amp; 17 PPPK</span>
                  </li>
                  <li>
                    <span className="sal-vip-check">✓</span>
                    <span>30 Instansi Pusat (Kelas 1–17)</span>
                  </li>
                  <li>
                    <span className="sal-vip-check">✓</span>
                    <span>Saklar Tukin CPNS 80% vs 100%</span>
                  </li>
                  <li>
                    <span className="sal-vip-check">✓</span>
                    <span>TPP Pemda &amp; Bandingkan 2 Instansi</span>
                  </li>
                </ul>
                <button
                  type="button"
                  className="sal-vip-cta-btn"
                  onClick={onOpenLogin}
                >
                  <GoogleLogoIcon />
                  <span>Masuk dengan Google — Buka Kalkulator Gratis</span>
                </button>
                <p className="sal-vip-cta-sub">
                  Sekaligus membuka 12 Paket Tryout Akbar SKD, SKB, TOEFL ITP &amp; Materi 2026.
                </p>
              </div>
            )}

            {!isVip && (
              <div className="sal-preview-ribbon">
                <span>Mode Pratinjau Contoh: CPNS · III/a · MKG 0 th · Kemenhut Kelas 8</span>
                <LockIcon size={14} />
              </div>
            )}

            <div className={!isVip ? 'sal-form-fields-locked' : undefined} aria-disabled={!isVip}>
              {/* GROUP 1: KEPEGAWAIAN */}
              <div className="sal-group">
                <div className="sal-group-head">
                  <h2 className="sal-group-title">1. Kepegawaian</h2>
                  {isVip && (
                    <button type="button" className="sal-reset-btn" onClick={handleReset}>
                      Reset contoh
                    </button>
                  )}
                </div>

                <div className="sal-field">
                  <div className="sal-label">
                    <span>Status kepegawaian</span>
                    <span className="sal-label-hint">
                      {effectiveInput.status === 'CPNS'
                        ? '80% gaji pokok PP 5/2024'
                        : effectiveInput.status === 'PNS'
                          ? '100% gaji pokok PP 5/2024'
                          : '100% gaji pokok Perpres 11/2024'}
                    </span>
                  </div>
                  <div className="sal-segmented" role="group" aria-label="Pilih status kepegawaian">
                    {(['CPNS', 'PNS', 'PPPK'] as AsnStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        disabled={!isVip}
                        className={`sal-seg-btn ${effectiveInput.status === st ? 'active' : ''}`}
                        onClick={() => handleStatusChange(st)}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sal-field">
                  <div className="sal-label">
                    <span>Preset ijazah cepat</span>
                    <span className="sal-label-hint">Otomatis pilih golongan &amp; kelas awal</span>
                  </div>
                  <div className="sal-chips">
                    {EDU_PRESETS.map((preset) => {
                      const targetGrade =
                        effectiveInput.status === 'PPPK' ? preset.pppkGrade : preset.pnsGrade;
                      const isActive = effectiveInput.gradeCode === targetGrade;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          disabled={!isVip}
                          className={`sal-chip ${isActive ? 'active' : ''}`}
                          onClick={() =>
                            setInput((prev) => ({
                              ...prev,
                              gradeCode: targetGrade,
                              jobClass: preset.defaultClass,
                            }))
                          }
                        >
                          {preset.label} ({targetGrade})
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="sal-two-col-inputs">
                  <div className="sal-field" style={{ marginBottom: 0 }}>
                    <label htmlFor="sal-grade" className="sal-label">
                      <span>Golongan</span>
                    </label>
                    <select
                      id="sal-grade"
                      className="sal-select"
                      disabled={!isVip}
                      value={effectiveInput.gradeCode}
                      onChange={(e) =>
                        setInput((prev) => ({ ...prev, gradeCode: e.target.value }))
                      }
                    >
                      {activeGrades.map((g) => (
                        <option key={g.code} value={g.code}>
                          {g.label} ({g.eduHint})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sal-field" style={{ marginBottom: 0 }}>
                    <label htmlFor="sal-mkg" className="sal-label">
                      <span>Masa kerja (MKG)</span>
                      <span className="sal-label-hint mono">{result.effectiveMkg} th</span>
                    </label>
                    <div className="sal-mkg-row">
                      <input
                        id="sal-mkg"
                        type="number"
                        min={result.grade.minMkg}
                        max={result.grade.maxMkg}
                        disabled={!isVip}
                        className="sal-input sal-mkg-num"
                        value={effectiveInput.mkgYears}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            mkgYears: Math.max(
                              0,
                              Math.min(result.grade.maxMkg, Number(e.target.value) || 0)
                            ),
                          }))
                        }
                      />
                      <input
                        type="range"
                        aria-label="Slider masa kerja golongan"
                        min={result.grade.minMkg}
                        max={result.grade.maxMkg}
                        step={2}
                        disabled={!isVip}
                        className="sal-range"
                        value={result.effectiveMkg}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            mkgYears: Number(e.target.value) || 0,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
                <p className="sal-helper">
                  Pelamar baru (fresh graduate) memakai MKG 0 tahun: S-1/D-IV → III/a (PPPK IX), D-III → II/c (PPPK VII), SLTA → II/a (PPPK V).
                </p>
              </div>

              {/* GROUP 2: TEMPAT KERJA */}
              <div className="sal-group">
                <div className="sal-group-head">
                  <h2 className="sal-group-title">2. Tempat Kerja &amp; Tunjangan</h2>
                  {effectiveInput.agencyId && isVip && (
                    <button
                      type="button"
                      className="sal-reset-btn"
                      onClick={() => handleAgencyChange('')}
                    >
                      Pakai Pemda
                    </button>
                  )}
                </div>

                <div className="sal-field">
                  <label htmlFor="sal-agency-search" className="sal-label">
                    <span>Instansi pusat (30 prioritas CPNS 2026)</span>
                    <span className="sal-label-hint">{filteredAgencies.length} instansi</span>
                  </label>
                  <input
                    id="sal-agency-search"
                    type="search"
                    disabled={!isVip}
                    className="sal-input"
                    style={{ marginBottom: 8 }}
                    placeholder="Cari instansi (mis. Kemenkeu, BPKP, BKN, Kejaksaan, Kemenhut...)"
                    value={agencySearch}
                    onChange={(e) => setAgencySearch(e.target.value)}
                  />
                  <select
                    id="sal-agency"
                    aria-label="Pilih instansi pusat"
                    className="sal-select"
                    disabled={!isVip}
                    value={effectiveInput.agencyId ?? ''}
                    onChange={(e) => handleAgencyChange(e.target.value)}
                  >
                    <option value="">— Tanpa tukin pusat (Pemerintah Daerah / TPP) —</option>
                    {filteredAgencies.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                {effectiveInput.agencyId && (
                  <div className="sal-two-col-inputs" style={{ marginBottom: 14 }}>
                    <div className="sal-field" style={{ marginBottom: 0 }}>
                      <label htmlFor="sal-class" className="sal-label">
                        <span>Kelas jabatan</span>
                        <span className="sal-label-hint">Umum S-1: Kelas 7–8</span>
                      </label>
                      <select
                        id="sal-class"
                        className="sal-select"
                        disabled={!isVip}
                        value={effectiveInput.jobClass}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            jobClass: Number(e.target.value) || 8,
                          }))
                        }
                      >
                        {JOB_CLASSES.map((cls) => {
                          const tukinVal = result.agency?.classes[cls] ?? 0;
                          return (
                            <option key={cls} value={cls}>
                              Kelas {cls} ({formatRupiah(tukinVal)})
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    {effectiveInput.status === 'CPNS' ? (
                      <div className="sal-field" style={{ marginBottom: 0 }}>
                        <div className="sal-label">
                          <span>Tukin selama CPNS</span>
                        </div>
                        <div className="sal-segmented sal-segmented-2" role="group" aria-label="Persentase tukin CPNS">
                          <button
                            type="button"
                            disabled={!isVip}
                            className={`sal-seg-btn ${effectiveInput.cpnsTukinMode === 'full' ? 'active' : ''}`}
                            onClick={() => setInput((prev) => ({ ...prev, cpnsTukinMode: 'full' }))}
                          >
                            100% Penuh
                          </button>
                          <button
                            type="button"
                            disabled={!isVip}
                            className={`sal-seg-btn ${effectiveInput.cpnsTukinMode === '80' ? 'active' : ''}`}
                            onClick={() => setInput((prev) => ({ ...prev, cpnsTukinMode: '80' }))}
                          >
                            80% CPNS
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="sal-field" style={{ marginBottom: 0 }}>
                        <div className="sal-label">
                          <span>Dasar Perpres Tukin</span>
                        </div>
                        <div
                          className="sal-input"
                          style={{
                            background: 'var(--bg-paper)',
                            fontSize: 12.5,
                            display: 'flex',
                            alignItems: 'center',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {result.agency?.regulation}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Optional Functional Allowance */}
                <div className="sal-field">
                  <label htmlFor="sal-func-preset" className="sal-label">
                    <span>Tunjangan jabatan fungsional (opsional)</span>
                    <span className="sal-label-hint">Gantikan Tunj. Umum</span>
                  </label>
                  <select
                    id="sal-func-preset"
                    className="sal-select"
                    disabled={!isVip}
                    value={functionalPresetId}
                    onChange={(e) => handleFunctionalPresetChange(e.target.value)}
                    style={{ marginBottom: 8 }}
                  >
                    {FUNCTIONAL_ALLOWANCE_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label} {p.amount > 0 ? `(${formatRupiah(p.amount)})` : ''}
                      </option>
                    ))}
                  </select>
                  <div className="sal-input-prefix-wrap">
                    <span className="sal-input-prefix">Rp</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label="Nominal kustom tunjangan jabatan fungsional"
                      disabled={!isVip}
                      placeholder="0 (pakai Tunjangan Umum otomatis)"
                      value={
                        effectiveInput.functionalAllowance > 0
                          ? effectiveInput.functionalAllowance.toLocaleString('id-ID')
                          : ''
                      }
                      onChange={(e) => {
                        setFunctionalPresetId('custom');
                        setInput((prev) => ({
                          ...prev,
                          functionalAllowance: parseDigitsToInt(e.target.value),
                        }));
                      }}
                    />
                  </div>
                </div>

                {/* Optional TPP Pemda */}
                <div className="sal-field">
                  <label htmlFor="sal-tpp" className="sal-label">
                    <span>TPP Pemerintah Daerah per bulan (opsional)</span>
                    <span className="sal-label-hint">Jika melamar Pemda</span>
                  </label>
                  <div className="sal-input-prefix-wrap">
                    <span className="sal-input-prefix">Rp</span>
                    <input
                      id="sal-tpp"
                      type="text"
                      inputMode="numeric"
                      disabled={!isVip}
                      placeholder="Kosongkan untuk pakai tukin instansi pusat"
                      value={
                        effectiveInput.tppPemdaMonthly > 0
                          ? effectiveInput.tppPemdaMonthly.toLocaleString('id-ID')
                          : ''
                      }
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          tppPemdaMonthly: parseDigitsToInt(e.target.value),
                        }))
                      }
                    />
                  </div>
                  <div className="sal-chips">
                    {TPP_QUICK_PRESETS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        disabled={!isVip}
                        className={`sal-chip ${effectiveInput.tppPemdaMonthly === amt && (amt > 0 || !effectiveInput.agencyId) ? 'active' : ''}`}
                        onClick={() =>
                          setInput((prev) => ({
                            ...prev,
                            tppPemdaMonthly: amt,
                          }))
                        }
                      >
                        {amt === 0 ? 'Pakai Tukin Pusat' : `TPP Rp${amt / 1_000_000} jt`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* GROUP 3: KELUARGA */}
              <div className="sal-group">
                <div className="sal-group-head">
                  <h2 className="sal-group-title">3. Keluarga &amp; Tanggungan</h2>
                </div>

                <div className="sal-family-row">
                  <div className="sal-family-meta">
                    <strong>Sudah menikah</strong>
                    <span>Tunjangan pasangan +10% gaji pokok &amp; +1 jiwa tunjangan pangan</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={effectiveInput.married}
                    aria-label="Status sudah menikah"
                    disabled={!isVip}
                    className={`sal-switch ${effectiveInput.married ? 'on' : ''}`}
                    onClick={() =>
                      setInput((prev) => ({ ...prev, married: !prev.married }))
                    }
                  >
                    <span className="sal-switch-knob" />
                  </button>
                </div>

                <div className="sal-family-row">
                  <div className="sal-family-meta">
                    <strong>Anak yang ditanggung</strong>
                    <span>+2% gaji pokok &amp; +Rp72.420 pangan per anak (maksimal 2 anak)</span>
                  </div>
                  <div className="sal-stepper">
                    <button
                      type="button"
                      className="sal-step-btn"
                      aria-label="Kurangi jumlah anak"
                      disabled={!isVip || effectiveInput.childrenCount <= 0}
                      onClick={() =>
                        setInput((prev) => ({
                          ...prev,
                          childrenCount: Math.max(0, prev.childrenCount - 1),
                        }))
                      }
                    >
                      −
                    </button>
                    <span className="sal-step-val" aria-live="polite">
                      {effectiveInput.childrenCount}
                    </span>
                    <button
                      type="button"
                      className="sal-step-btn"
                      aria-label="Tambah jumlah anak"
                      disabled={!isVip || effectiveInput.childrenCount >= 2}
                      onClick={() =>
                        setInput((prev) => ({
                          ...prev,
                          childrenCount: Math.min(2, prev.childrenCount + 1),
                        }))
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: STICKY LIVE RESULT */}
          <aside className="sal-result-col" aria-label="Hasil perhitungan gaji ASN">
            {/* Hero Take-Home Pay Card */}
            <div className="sal-card sal-hero-result">
              <div className="sal-hero-accent-bar" aria-hidden="true" />
              <div className="sal-hero-result-body">
                <div className="sal-result-top-row">
                  <span className="sal-result-kicker">Perkiraan diterima per bulan</span>
                  <span className="sal-result-profile-pill">
                    {effectiveInput.status} · {result.grade.code} · MKG {result.effectiveMkg}th
                  </span>
                </div>

                <div className="sal-big-number" data-testid="salary-take-home">
                  {formatRupiah(result.gajiBersihBulanan)}
                </div>
                <p className="sal-big-sub">
                  sebelum PPh 21 yang tidak ditanggung pemerintah
                </p>

                {/* Stacked Composition Bar */}
                <div className="sal-stack-wrap">
                  <div
                    className="sal-stack-bar"
                    role="img"
                    aria-label="Komposisi penghasilan kotor bulanan"
                  >
                    {result.incomeRows.map((row) => (
                      <div
                        key={row.id}
                        className="sal-stack-seg"
                        style={{
                          width: `${Math.max(2, row.pct)}%`,
                          backgroundColor: row.color,
                        }}
                        title={`${row.label}: ${formatRupiah(row.amount)} (${row.pct}%)`}
                      />
                    ))}
                  </div>
                  <div className="sal-stack-legend">
                    {result.incomeRows.map((row) => (
                      <span key={row.id} className="sal-legend-item">
                        <span className="sal-dot" style={{ backgroundColor: row.color }} />
                        <span>
                          {row.id === 'gaji_pokok'
                            ? 'Gaji pokok'
                            : row.id === 'tukin_tpp'
                              ? result.isUsingTpp
                                ? 'TPP'
                                : 'Tukin'
                              : row.id === 'umum_fungsional'
                                ? result.tunjanganFungsional > 0
                                  ? 'Fungsional'
                                  : 'Umum'
                                : row.id === 'pangan'
                                  ? 'Pangan'
                                  : row.id === 'pasangan'
                                    ? 'Pasangan'
                                    : 'Anak'}{' '}
                          <strong className="mono">{row.pct}%</strong>
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Gross vs Deductions Summary */}
                <div className="sal-summary-strip">
                  <div className="sal-summary-cell">
                    <span>Penghasilan kotor</span>
                    <strong>{formatRupiah(result.penghasilanKotor)}</strong>
                  </div>
                  <div className="sal-summary-cell deduct">
                    <span>Total potongan wajib</span>
                    <strong>−{formatRupiah(result.totalPotongan)}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Annual Projection Card (12 months + THR + Gaji 13) */}
            <div className="sal-annual-card">
              <div className="sal-annual-top">
                <span className="sal-annual-label">Proyeksi total penghasilan setahun</span>
                <span className="sal-annual-pill">Termasuk THR &amp; Gaji ke-13</span>
              </div>
              <div className="sal-annual-total" data-testid="salary-annual-total">
                {formatRupiah(result.proyeksiTahunan)}
              </div>
              <div className="sal-annual-grid">
                <div className="sal-annual-mini">
                  <span>12× Gaji bersih</span>
                  <strong>{formatRupiah(result.gajiBersihBulanan * 12)}</strong>
                </div>
                <div className="sal-annual-mini">
                  <span>Estimasi THR</span>
                  <strong>{formatRupiah(result.estimasiThr)}</strong>
                </div>
                <div className="sal-annual-mini">
                  <span>Estimasi Gaji ke-13</span>
                  <strong>{formatRupiah(result.estimasiGaji13)}</strong>
                </div>
              </div>
            </div>

            {/* Contextual Agency / CPNS Tukin Banner */}
            {result.agency && !result.isUsingTpp && (
              <div className="sal-info-banner" role="note">
                <span aria-hidden="true" style={{ fontSize: 16, lineHeight: 1.2 }}>
                  ℹ
                </span>
                <div>
                  <strong>
                    Catatan Tukin · {result.agency.shortName} ({result.agency.regulation})
                  </strong>
                  <span>{result.agency.cpnsNote}</span>
                </div>
              </div>
            )}

            {/* Detailed Income & Deductions Card */}
            <div className="sal-card sal-breakdown-card">
              <div className="sal-section-subhead">Penghasilan bulanan</div>
              <div className="sal-rows">
                {result.incomeRows.map((row) => (
                  <div key={row.id} className="sal-row">
                    <div className="sal-row-left">
                      <span className="sal-dot" style={{ backgroundColor: row.color }} />
                      <div>
                        <div className="sal-row-title">{row.label}</div>
                        <div className="sal-row-sub">{row.sublabel}</div>
                      </div>
                    </div>
                    <div className="sal-row-right">
                      <div className="sal-row-amount">{formatRupiah(row.amount)}</div>
                      <span className="sal-row-pct">{row.pct}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sal-total-line">
                <span>Penghasilan kotor</span>
                <span className="mono">{formatRupiah(result.penghasilanKotor)}</span>
              </div>

              <div className="sal-divider" />

              <div className="sal-section-subhead">Potongan wajib</div>
              <div className="sal-rows">
                {result.deductionRows.map((row) => (
                  <div key={row.id} className="sal-row">
                    <div className="sal-row-left">
                      <span className="sal-dot" style={{ backgroundColor: '#ef4444' }} />
                      <div>
                        <div className="sal-row-title">{row.label}</div>
                        <div className="sal-row-sub">{row.sublabel}</div>
                      </div>
                    </div>
                    <div className="sal-row-right">
                      <div className="sal-row-amount neg">−{formatRupiah(row.amount)}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sal-total-line net">
                <span>Diterima per bulan</span>
                <span className="mono">{formatRupiah(result.gajiBersihBulanan)}</span>
              </div>

              {/* Legal Basis Accordion */}
              <div className="sal-accordion" style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="sal-accordion-btn"
                  aria-expanded={legalOpen}
                  onClick={() => setLegalOpen((o) => !o)}
                >
                  <span>Dasar hukum setiap baris</span>
                  <span className="mono" style={{ color: 'var(--brand-blue-ink)', fontSize: 16 }}>
                    {legalOpen ? '−' : '+'}
                  </span>
                </button>
                {legalOpen && (
                  <div className="sal-accordion-body">
                    <div className="sal-legal-list">
                      {SALARY_LEGAL_BASIS_ROWS.map((item) => (
                        <div key={item.title} className="sal-legal-item">
                          <strong>{item.title}</strong>
                          <p>{item.detail}</p>
                        </div>
                      ))}
                      {result.agency && !result.isUsingTpp && (
                        <div className="sal-legal-item">
                          <strong>Tunjangan kinerja {result.agency.shortName}</strong>
                          <p>
                            {result.agency.regulation} (Kelas Jabatan {effectiveInput.jobClass}).
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Contextual Next Actions */}
              <div className="sal-action-strip">
                <button
                  type="button"
                  className="sal-action-btn"
                  onClick={() => onNavigateView('formations')}
                >
                  Cek Formasi 2026 →
                </button>
                <button
                  type="button"
                  className="sal-action-btn primary"
                  onClick={() => onNavigateView(isVip ? 'tryout' : 'landingpage')}
                >
                  {isVip ? 'Mulai Tryout SKD →' : 'Coba Soal SKD Gratis →'}
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ==================== TAB 2: BANDINGKAN 2 INSTANSI ==================== */}
      {modeTab === 'compare' && (
        <div className="sal-compare-wrap">
          {!isVip && (
            <div className="sal-vip-gate-banner" role="region" aria-label="Buka fitur bandingkan 2 instansi">
              <div className="sal-vip-gate-head">
                <span className="sal-vip-badge">
                  <LockIcon size={12} />
                  <span>Pratinjau Perbandingan · Khusus VIP</span>
                </span>
                <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-blue-ink)' }}>
                  Contoh: Kemenkeu Kelas 8 vs Kemenhut Kelas 8
                </span>
              </div>
              <h2 className="sal-vip-gate-title">
                Bandingkan take-home pay &amp; proyeksi tahunan 2 instansi incaranmu
              </h2>
              <p className="sal-vip-gate-desc">
                Di bawah ini adalah contoh perbandingan nyata untuk CPNS Golongan III/a MKG 0 tahun. Masuk dengan Google (Gratis) untuk mengganti kedua instansi, kelas jabatan, golongan, dan TPP pemda secara bebas.
              </p>
              <button
                type="button"
                className="sal-vip-cta-btn"
                style={{ maxWidth: 420 }}
                onClick={onOpenLogin}
              >
                <GoogleLogoIcon />
                <span>Masuk dengan Google untuk Kustomisasi Perbandingan</span>
              </button>
            </div>
          )}

          {/* Shared Profile Control Bar */}
          <div className={`sal-card sal-compare-profile-bar ${!isVip ? 'sal-form-fields-locked' : ''}`}>
            <div>
              <strong style={{ fontSize: 14, display: 'block' }}>Profil pegawai pembanding</strong>
              <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                Kedua instansi dihitung dengan status, golongan, MKG, dan tanggungan yang sama
              </span>
            </div>
            <div className="sal-compare-profile-controls">
              <select
                aria-label="Status kepegawaian pembanding"
                className="sal-compare-mini-select"
                disabled={!isVip}
                value={effectiveInput.status}
                onChange={(e) => handleStatusChange(e.target.value as AsnStatus)}
              >
                <option value="CPNS">CPNS</option>
                <option value="PNS">PNS</option>
                <option value="PPPK">PPPK</option>
              </select>
              <select
                aria-label="Golongan pembanding"
                className="sal-compare-mini-select"
                disabled={!isVip}
                value={effectiveInput.gradeCode}
                onChange={(e) => setInput((prev) => ({ ...prev, gradeCode: e.target.value }))}
              >
                {activeGrades.map((g) => (
                  <option key={g.code} value={g.code}>
                    Gol. {g.code}
                  </option>
                ))}
              </select>
              <select
                aria-label="Masa kerja pembanding"
                className="sal-compare-mini-select"
                disabled={!isVip}
                value={effectiveInput.mkgYears}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, mkgYears: Number(e.target.value) || 0 }))
                }
              >
                {[0, 2, 4, 6, 8, 10, 14, 20].map((y) => (
                  <option key={y} value={y}>
                    MKG {y} th
                  </option>
                ))}
              </select>
              <select
                aria-label="Status keluarga pembanding"
                className="sal-compare-mini-select"
                disabled={!isVip}
                value={`${effectiveInput.married ? 1 : 0}-${effectiveInput.childrenCount}`}
                onChange={(e) => {
                  const [m, c] = e.target.value.split('-').map(Number);
                  setInput((prev) => ({ ...prev, married: m === 1, childrenCount: c }));
                }}
              >
                <option value="0-0">Lajang · 0 anak</option>
                <option value="1-0">Menikah · 0 anak</option>
                <option value="1-1">Menikah · 1 anak</option>
                <option value="1-2">Menikah · 2 anak</option>
              </select>
            </div>
          </div>

          {/* Winner Delta Summary Banner */}
          <div className="sal-compare-winner" role="status">
            <div>
              <span className="sal-vip-badge" style={{ marginBottom: 6 }}>
                {winnerSide === 'TIE'
                  ? 'Setara'
                  : winnerSide === 'A'
                    ? `Instansi A lebih tinggi (${compareResultA.agency?.shortName ?? 'TPP Pemda A'})`
                    : `Instansi B lebih tinggi (${compareResultB.agency?.shortName ?? 'TPP Pemda B'})`}
              </span>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>
                {winnerSide === 'TIE'
                  ? 'Perkiraan take-home pay kedua pilihan sama persis'
                  : `Selisih penghasilan bersih ${formatRupiah(Math.abs(compareMonthlyDiff))} per bulan`}
              </h2>
            </div>

            <div className="sal-compare-winner-nums">
              <div className="sal-delta-chip">
                <span>Selisih per bulan</span>
                <strong>+{formatRupiah(Math.abs(compareMonthlyDiff))}</strong>
              </div>
              <div className="sal-delta-chip">
                <span>Selisih setahun (incl. THR &amp; Gaji 13)</span>
                <strong>+{formatRupiah(Math.abs(compareAnnualDiff))}</strong>
              </div>
            </div>
          </div>

          {/* Two Side-by-Side Agency Cards */}
          <div className="sal-compare-cards">
            {[
              {
                key: 'A' as const,
                label: 'Instansi A',
                cfg: compareA,
                setCfg: setCompareA,
                res: compareResultA,
                isWin: winnerSide === 'A',
              },
              {
                key: 'B' as const,
                label: 'Instansi B',
                cfg: compareB,
                setCfg: setCompareB,
                res: compareResultB,
                isWin: winnerSide === 'B',
              },
            ].map((side) => (
              <div
                key={side.key}
                className={`sal-card sal-compare-card ${side.isWin ? 'winner' : ''}`}
              >
                <div className="sal-compare-card-head">
                  <strong style={{ fontSize: 15 }}>{side.label}</strong>
                  <span className="sal-compare-tag">
                    {side.isWin ? 'Lebih Tinggi ★' : side.res.agency?.shortName ?? 'Pemda / TPP'}
                  </span>
                </div>

                <div className={!isVip ? 'sal-form-fields-locked' : undefined}>
                  <div className="sal-field">
                    <label htmlFor={`cmp-agency-${side.key}`} className="sal-label">
                      <span>Pilih instansi</span>
                    </label>
                    <select
                      id={`cmp-agency-${side.key}`}
                      className="sal-select"
                      disabled={!isVip}
                      value={side.cfg.agencyId ?? ''}
                      onChange={(e) => {
                        const val = e.target.value || null;
                        const found = TUKIN_AGENCIES.find((a) => a.id === val);
                        side.setCfg((prev) => ({
                          ...prev,
                          agencyId: val,
                          tppPemdaMonthly: val ? 0 : prev.tppPemdaMonthly || 5_000_000,
                          cpnsTukinMode: found?.cpnsDefaultPct === 80 ? '80' : 'full',
                        }));
                      }}
                    >
                      <option value="">— Pemda (isi TPP manual) —</option>
                      {TUKIN_AGENCIES.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {side.cfg.agencyId ? (
                    <div className="sal-two-col-inputs">
                      <div>
                        <label htmlFor={`cmp-cls-${side.key}`} className="sal-label">
                          <span>Kelas jabatan</span>
                        </label>
                        <select
                          id={`cmp-cls-${side.key}`}
                          className="sal-select"
                          disabled={!isVip}
                          value={side.cfg.jobClass}
                          onChange={(e) =>
                            side.setCfg((prev) => ({
                              ...prev,
                              jobClass: Number(e.target.value) || 8,
                            }))
                          }
                        >
                          {JOB_CLASSES.map((c) => (
                            <option key={c} value={c}>
                              Kelas {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      {effectiveInput.status === 'CPNS' && (
                        <div>
                          <div className="sal-label">
                            <span>Tukin CPNS</span>
                          </div>
                          <div className="sal-segmented sal-segmented-2">
                            <button
                              type="button"
                              disabled={!isVip}
                              className={`sal-seg-btn ${side.cfg.cpnsTukinMode === 'full' ? 'active' : ''}`}
                              onClick={() =>
                                side.setCfg((prev) => ({ ...prev, cpnsTukinMode: 'full' }))
                              }
                            >
                              100%
                            </button>
                            <button
                              type="button"
                              disabled={!isVip}
                              className={`sal-seg-btn ${side.cfg.cpnsTukinMode === '80' ? 'active' : ''}`}
                              onClick={() =>
                                side.setCfg((prev) => ({ ...prev, cpnsTukinMode: '80' }))
                              }
                            >
                              80%
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="sal-field" style={{ marginBottom: 0 }}>
                      <label htmlFor={`cmp-tpp-${side.key}`} className="sal-label">
                        <span>TPP Pemda per bulan</span>
                      </label>
                      <div className="sal-input-prefix-wrap">
                        <span className="sal-input-prefix">Rp</span>
                        <input
                          id={`cmp-tpp-${side.key}`}
                          type="text"
                          inputMode="numeric"
                          disabled={!isVip}
                          value={
                            side.cfg.tppPemdaMonthly > 0
                              ? side.cfg.tppPemdaMonthly.toLocaleString('id-ID')
                              : ''
                          }
                          onChange={(e) =>
                            side.setCfg((prev) => ({
                              ...prev,
                              tppPemdaMonthly: parseDigitsToInt(e.target.value),
                            }))
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Result Box for this Side */}
                <div
                  style={{
                    padding: '14px 16px',
                    borderRadius: 14,
                    background: 'var(--bg-paper)',
                    border: '1px solid var(--bg-subtle)',
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)' }}>
                    Perkiraan diterima / bulan
                  </span>
                  <div
                    className="mono"
                    style={{ fontSize: 26, fontWeight: 800, marginTop: 2, color: 'var(--ink-primary)' }}
                  >
                    {formatRupiah(side.res.gajiBersihBulanan)}
                  </div>
                  <div
                    className="sal-stack-bar"
                    style={{ marginTop: 10, height: 9 }}
                    aria-hidden="true"
                  >
                    {side.res.incomeRows.map((row) => (
                      <div
                        key={row.id}
                        className="sal-stack-seg"
                        style={{
                          width: `${Math.max(2, row.pct)}%`,
                          backgroundColor: row.color,
                        }}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: 10,
                      fontSize: 12,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <span>Proyeksi setahun (+THR &amp; Gaji 13)</span>
                    <strong className="mono">{formatRupiah(side.res.proyeksiTahunan)}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Component-by-Component Comparison Table */}
          <div className="sal-card sal-compare-table-wrap">
            <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>
              Perbandingan per komponen
            </h3>
            <table className="sal-compare-table">
              <thead>
                <tr>
                  <th>Komponen</th>
                  <th>{compareResultA.agency?.shortName ?? 'Pemda A'} (Kls {compareA.jobClass})</th>
                  <th>{compareResultB.agency?.shortName ?? 'Pemda B'} (Kls {compareB.jobClass})</th>
                  <th>Selisih (A − B)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gaji pokok ({effectiveInput.status} {result.grade.code})</td>
                  <td>{formatRupiah(compareResultA.gajiPokokActual)}</td>
                  <td>{formatRupiah(compareResultB.gajiPokokActual)}</td>
                  <td>{formatRupiah(compareResultA.gajiPokokActual - compareResultB.gajiPokokActual)}</td>
                </tr>
                <tr>
                  <td>Tunjangan keluarga &amp; pangan</td>
                  <td>{formatRupiah(compareResultA.tunjanganKeluarga + compareResultA.tunjanganPangan)}</td>
                  <td>{formatRupiah(compareResultB.tunjanganKeluarga + compareResultB.tunjanganPangan)}</td>
                  <td>Rp0</td>
                </tr>
                <tr>
                  <td>Tunjangan umum / fungsional</td>
                  <td>{formatRupiah(compareResultA.tunjanganUmum + compareResultA.tunjanganFungsional)}</td>
                  <td>{formatRupiah(compareResultB.tunjanganUmum + compareResultB.tunjanganFungsional)}</td>
                  <td>Rp0</td>
                </tr>
                <tr>
                  <td>Tunjangan kinerja / TPP</td>
                  <td>{formatRupiah(compareResultA.tukinOrTpp)}</td>
                  <td>{formatRupiah(compareResultB.tukinOrTpp)}</td>
                  <td>{formatRupiah(compareResultA.tukinOrTpp - compareResultB.tukinOrTpp)}</td>
                </tr>
                <tr>
                  <td>Total potongan wajib (Pensiun/THT + JKN)</td>
                  <td style={{ color: 'var(--status-err)' }}>−{formatRupiah(compareResultA.totalPotongan)}</td>
                  <td style={{ color: 'var(--status-err)' }}>−{formatRupiah(compareResultB.totalPotongan)}</td>
                  <td>{formatRupiah(compareResultB.totalPotongan - compareResultA.totalPotongan)}</td>
                </tr>
                <tr className="sal-tr-highlight">
                  <td>Perkiraan diterima / bulan</td>
                  <td>{formatRupiah(compareResultA.gajiBersihBulanan)}</td>
                  <td>{formatRupiah(compareResultB.gajiBersihBulanan)}</td>
                  <td style={{ color: compareMonthlyDiff >= 0 ? 'var(--status-pass)' : 'var(--status-err)' }}>
                    {compareMonthlyDiff > 0 ? '+' : ''}
                    {formatRupiah(compareMonthlyDiff)}
                  </td>
                </tr>
                <tr className="sal-tr-highlight">
                  <td>Proyeksi setahun (12 bln + THR + Gaji 13)</td>
                  <td>{formatRupiah(compareResultA.proyeksiTahunan)}</td>
                  <td>{formatRupiah(compareResultB.proyeksiTahunan)}</td>
                  <td style={{ color: compareAnnualDiff >= 0 ? 'var(--status-pass)' : 'var(--status-err)' }}>
                    {compareAnnualDiff > 0 ? '+' : ''}
                    {formatRupiah(compareAnnualDiff)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== BOTTOM EDUCATIONAL SECTION ==================== */}
      <section className="sal-bottom-section" aria-label="Cara menghitung dan batasannya">
        <h2 className="sal-h2">Cara menghitung dan batasannya</h2>
        <p className="sal-lead" style={{ maxWidth: 740 }}>
          Seluruh rumus mengikuti regulasi resmi Pemerintah RI yang berlaku per 2026 agar estimasi
          mendekati slip gaji nyata namun tetap transparan terhadap komponen yang bervariasi antar instansi.
        </p>

        <div className="sal-accordion-stack">
          <div className="sal-accordion">
            <button
              type="button"
              className="sal-accordion-btn"
              aria-expanded={rulesOpen}
              onClick={() => setRulesOpen((v) => !v)}
            >
              <span>Ketentuan utama yang dipakai</span>
              <span className="mono" style={{ color: 'var(--brand-blue-ink)', fontSize: 18 }}>
                {rulesOpen ? '−' : '+'}
              </span>
            </button>
            {rulesOpen && (
              <div className="sal-accordion-body">
                <div className="sal-legal-list">
                  {SALARY_KEY_RULES.map((item) => (
                    <div key={item.term} className="sal-legal-item">
                      <strong>{item.term}</strong>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="sal-accordion">
            <button
              type="button"
              className="sal-accordion-btn"
              aria-expanded={diffOpen}
              onClick={() => setDiffOpen((v) => !v)}
            >
              <span>Mengapa angka bisa berbeda dengan slip gaji</span>
              <span className="mono" style={{ color: 'var(--brand-blue-ink)', fontSize: 18 }}>
                {diffOpen ? '−' : '+'}
              </span>
            </button>
            {diffOpen && (
              <div className="sal-accordion-body">
                <div className="sal-legal-list">
                  {SALARY_DIFFERENCE_REASONS.map((item) => (
                    <div key={item.term} className="sal-legal-item">
                      <strong>{item.term}</strong>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== LANGKAH BERIKUTNYA ==================== */}
      <section className="sal-bottom-section" aria-label="Langkah berikutnya">
        <h2 className="sal-h2">Langkah berikutnya</h2>
        <div className="sal-next-grid">
          <button
            type="button"
            className="sal-next-card"
            onClick={() => onNavigateView('formations')}
          >
            <div>
              <strong>Katalog Formasi CPNS 2026</strong>
              <p>
                Cocokkan estimasi gaji instansi incaranmu dengan kuota, rasio pelamar, syarat TOEFL ITP, dan skor aman SKD.
              </p>
            </div>
            <span className="sal-next-go">Buka katalog formasi →</span>
          </button>

          <button
            type="button"
            className="sal-next-card"
            onClick={() => onNavigateView(isVip ? 'tryout' : 'landingpage')}
          >
            <div>
              <strong>Simulasi CAT SKD &amp; TOEFL ITP</strong>
              <p>
                Ukur skor awal TWK, TIU, TKP (110 soal · 100 menit) atau prediksi TOEFL ITP skala ETS 310–677 dengan pembahasan instan.
              </p>
            </div>
            <span className="sal-next-go">
              {isVip ? 'Buka Tryout Akbar →' : 'Coba tryout gratis →'}
            </span>
          </button>

          <button
            type="button"
            className="sal-next-card"
            onClick={() => onNavigateView('timeline')}
          >
            <div>
              <strong>Jadwal Resmi CPNS 2026 BKN</strong>
              <p>
                Pantau 15 tahapan seleksi SSCASN, hitung mundur pendaftaran, dan unduh kalender pengingat .ics.
              </p>
            </div>
            <span className="sal-next-go">Lihat linimasa resmi →</span>
          </button>
        </div>
      </section>
    </div>
  );
}
export default SalaryCalculatorView;
