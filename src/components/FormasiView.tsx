import { useEffect, useMemo, useState } from 'react';
import {
  CPNS_2026_FORMATIONS,
  type CpnsFormationPreset,
  type EducationLevel,
  type TightnessLevel,
} from '../data/cpnsFormations';
import type { CloudUser } from '../services/cloudAuth';
import { isVipMember } from '../utils/accessControl';
import {
  analyzeFormationTightness,
  loadParticipantProfile,
  saveParticipantProfile,
  type CustomFormationInput,
} from '../utils/formationAdvisor';
import {
  filterAndSortSscasnFormations,
  formatRupiahShort,
  loadSscasnStaticDataset,
  type SscasnDatasetBundle,
  type SscasnFormationRecord,
} from '../utils/sscasnFormationLoader';
import { LockIcon } from './Icons';

interface FormasiViewProps {
  initialQuery?: string;
  initialEducationLevel?: string;
  user: CloudUser | null;
  hasUsedFreeTryout: boolean;
  bookmarkedFormationIds: string[];
  onToggleBookmarkFormation: (formationId: string) => void;
  onStartFreeTryout: () => void;
  onOpenVipDashboard: () => void;
  onGoTimeline: () => void;
  onGoBlog: () => void;
}

const TIGHTNESS_LABELS: Record<TightnessLevel, { label: string; tagClass: string }> = {
  PELUANG_BESAR: { label: 'Peluang Besar', tagClass: 'tag-pass' },
  SEDANG: { label: 'Persaingan Sedang', tagClass: 'tag-blue' },
  KETAT: { label: 'Ketat', tagClass: 'tag-warn' },
  SANGAT_KETAT: { label: 'Sangat Ketat', tagClass: 'tag-err' },
};

const PAGE_SIZE = 24;

export function FormasiView({
  initialQuery = '',
  initialEducationLevel = '',
  user,
  hasUsedFreeTryout,
  bookmarkedFormationIds,
  onToggleBookmarkFormation,
  onStartFreeTryout,
  onOpenVipDashboard,
  onGoTimeline,
  onGoBlog,
}: FormasiViewProps) {
  const [sourceTab, setSourceTab] = useState<'curated' | 'sscasn' | 'custom'>('curated');
  const [query, setQuery] = useState(initialQuery);
  const [eduFilter, setEduFilter] = useState<string>(initialEducationLevel);
  const [agencyFilter, setAgencyFilter] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | TightnessLevel>('ALL');
  const [formationTypeFilter, setFormationTypeFilter] = useState<string>('');
  const [sortBy, setSortBy] = useState<'relevant' | 'salary_desc' | 'quota_desc' | 'chance_best'>('relevant');
  const [toeflOnly, setToeflOnly] = useState(false);
  const [disabilityOnly, setDisabilityOnly] = useState(false);
  const [onlySalary, setOnlySalary] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [sscasnPage, setSscasnPage] = useState(1);

  const [sscasnBundle, setSscasnBundle] = useState<SscasnDatasetBundle | null>(null);
  const [sscasnLoading, setSscasnLoading] = useState(false);

  const [selectedTargetId, setSelectedTargetId] = useState<string>(
    () => loadParticipantProfile().selectedFormationId
  );
  const [customForm, setCustomForm] = useState<CustomFormationInput>(
    () => loadParticipantProfile().customFormation
  );
  const [targetToast, setTargetToast] = useState<string | null>(null);
  const [detailPreset, setDetailPreset] = useState<CpnsFormationPreset | null>(null);
  const [detailSscasn, setDetailSscasn] = useState<SscasnFormationRecord | null>(null);

  const isVip = isVipMember(user);
  const bookmarkSet = useMemo(() => new Set(bookmarkedFormationIds), [bookmarkedFormationIds]);

  // Lazy-load static SSCASN dataset (/data-formasi/formasi.json) when user opens SSCASN tab or once in background
  useEffect(() => {
    let cancelled = false;
    setSscasnLoading(true);
    loadSscasnStaticDataset().then((bundle) => {
      if (cancelled) return;
      setSscasnBundle(bundle);
      setSscasnLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setSscasnPage(1);
  }, [query, eduFilter, agencyFilter, formationTypeFilter, sortBy, onlySalary, disabilityOnly, bookmarkedOnly]);

  const handleSelectFormationTarget = (
    formationId: string,
    roleTitle: string,
    recommendedSkd: number,
    toeflMin?: number
  ) => {
    const cur = loadParticipantProfile();
    saveParticipantProfile({
      ...cur,
      formationMode: 'preset',
      selectedFormationId: formationId,
      targetSkdTotal: Math.max(cur.targetSkdTotal, recommendedSkd),
      targetToefl: toeflMin ? Math.max(cur.targetToefl, toeflMin) : cur.targetToefl,
    });
    setSelectedTargetId(formationId);
    setTargetToast(
      `Target utama "${roleTitle}" disimpan. ${
        isVip
          ? 'Langsung aktif di Dashboard & Analisis.'
          : 'Otomatis tersambung ke Dashboard setelah kamu masuk.'
      }`
    );
    window.setTimeout(() => setTargetToast(null), 4200);
  };

  const curatedAgencies = useMemo(
    () => Array.from(new Set(CPNS_2026_FORMATIONS.map((f) => f.agency))).sort((a, b) => a.localeCompare(b, 'id')),
    []
  );

  const enrichedCurated = useMemo(
    () =>
      CPNS_2026_FORMATIONS.map((f) => ({
        formation: f,
        report: analyzeFormationTightness(f, CPNS_2026_FORMATIONS),
      })),
    []
  );

  const filteredCurated = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = enrichedCurated.filter(({ formation, report }) => {
      if (levelFilter !== 'ALL' && report.level !== levelFilter) return false;
      if (eduFilter && formation.educationLevel !== eduFilter) return false;
      if (agencyFilter && formation.agency !== agencyFilter) return false;
      if (toeflOnly && !formation.toeflMinScore) return false;
      if (disabilityOnly && !formation.isDisabilityFriendly) return false;
      if (bookmarkedOnly && !bookmarkSet.has(formation.id)) return false;
      if (!q) return true;
      return (
        formation.agency.toLowerCase().includes(q) ||
        formation.agencyShort.toLowerCase().includes(q) ||
        formation.roleTitle.toLowerCase().includes(q) ||
        formation.majorsPreview.toLowerCase().includes(q) ||
        formation.locationNote.toLowerCase().includes(q) ||
        formation.mentorNote.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'salary_desc') {
      return [...list].sort((a, b) => b.formation.salaryMax - a.formation.salaryMax);
    }
    if (sortBy === 'quota_desc') {
      return [...list].sort((a, b) => b.formation.quota - a.formation.quota);
    }
    if (sortBy === 'chance_best') {
      return [...list].sort((a, b) => a.report.ratioPerSeat - b.report.ratioPerSeat);
    }
    return list;
  }, [
    enrichedCurated,
    query,
    levelFilter,
    eduFilter,
    agencyFilter,
    toeflOnly,
    disabilityOnly,
    bookmarkedOnly,
    bookmarkSet,
    sortBy,
  ]);

  const filteredSscasn = useMemo(() => {
    if (!sscasnBundle) return [];
    return filterAndSortSscasnFormations(sscasnBundle.items, {
      query,
      educationLevel: eduFilter,
      agency: agencyFilter,
      formationType: formationTypeFilter,
      sortBy: sortBy === 'chance_best' ? 'quota_desc' : sortBy,
      onlyWithSalary: onlySalary,
      disabilityOnly,
      bookmarkedOnly,
      bookmarkedIds: bookmarkSet,
    });
  }, [
    sscasnBundle,
    query,
    eduFilter,
    agencyFilter,
    formationTypeFilter,
    sortBy,
    onlySalary,
    disabilityOnly,
    bookmarkedOnly,
    bookmarkSet,
  ]);

  const sscasnTotalPages = Math.max(1, Math.ceil(filteredSscasn.length / PAGE_SIZE));
  const sscasnPageItems = useMemo(
    () => filteredSscasn.slice((sscasnPage - 1) * PAGE_SIZE, sscasnPage * PAGE_SIZE),
    [filteredSscasn, sscasnPage]
  );

  const customReport = useMemo(
    () =>
      analyzeFormationTightness(
        {
          agency: customForm.agency,
          roleTitle: customForm.roleTitle,
          quota: customForm.quota,
          estimatedApplicants: customForm.estimatedApplicants,
          competingMajorsCount: customForm.competingMajorsCount,
          toeflMinScore: customForm.toeflMinScore > 0 ? customForm.toeflMinScore : undefined,
          hasExtraSkb: customForm.hasExtraSkb,
        },
        CPNS_2026_FORMATIONS
      ),
    [customForm]
  );

  const totalCuratedQuota = useMemo(
    () => CPNS_2026_FORMATIONS.reduce((sum, item) => sum + item.quota, 0),
    []
  );

  const resetFilters = () => {
    setQuery('');
    setEduFilter('');
    setAgencyFilter('');
    setLevelFilter('ALL');
    setFormationTypeFilter('');
    setSortBy('relevant');
    setToeflOnly(false);
    setDisabilityOnly(false);
    setOnlySalary(false);
    setBookmarkedOnly(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header + Stats + Mode Switcher */}
      <header className="ledger-panel">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div className="section-kicker">Katalog Formasi CASN 2026 · SSCASN BKN</div>
            <h1 className="page-title" style={{ marginBottom: '8px' }}>
              Eksplorasi Formasi &amp; Analisis Keketatan
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
              Bandingkan kuota, rasio pelamar, batas lolos SKB (3× kuota), syarat TOEFL ITP, serta tandai{' '}
              <strong>★ Formasi Incaran</strong> agar otomatis tersinkron ke Dashboard.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {!isVip && !hasUsedFreeTryout ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={onStartFreeTryout}>
                Mulai Tryout SKD
              </button>
            ) : (
              <button
                type="button"
                className={`btn btn-sm ${isVip ? 'btn-primary' : 'btn-locked'}`}
                onClick={onOpenVipDashboard}
              >
                {!isVip && <LockIcon size={14} />}
                <span>{isVip ? 'Buka Dashboard' : 'Dashboard Latihan'}</span>
              </button>
            )}
            <a
              href="https://sscasn.bkn.go.id/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
              style={{ textDecoration: 'none' }}
            >
              Portal SSCASN BKN
            </a>
          </div>
        </div>

        {/* Live Stats Strip */}
        <div className="lu-formasi-stats-strip mono">
          <div>
            <strong>{CPNS_2026_FORMATIONS.length}</strong>
            <span>Formasi Analisis Keketatan</span>
          </div>
          <div>
            <strong>
              {sscasnBundle
                ? sscasnBundle.totalFormations.toLocaleString('id-ID')
                : totalCuratedQuota.toLocaleString('id-ID')}
            </strong>
            <span>{sscasnBundle ? 'Baris Database SSCASN' : 'Alokasi Sampel'}</span>
          </div>
          <div>
            <strong>{sscasnBundle ? sscasnBundle.agencies.length : curatedAgencies.length}</strong>
            <span>Instansi Terdata</span>
          </div>
          <div>
            <strong>{bookmarkedFormationIds.length}</strong>
            <span>Formasi Incaranmu</span>
          </div>
        </div>

        {/* Source Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
          <div className="segmented-group" role="tablist" aria-label="Sumber data formasi">
            <button
              type="button"
              role="tab"
              aria-selected={sourceTab === 'curated'}
              className={`segmented-btn ${sourceTab === 'curated' ? 'active' : ''}`}
              onClick={() => setSourceTab('curated')}
            >
              Analisis Keketatan ({CPNS_2026_FORMATIONS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sourceTab === 'sscasn'}
              className={`segmented-btn ${sourceTab === 'sscasn' ? 'active' : ''}`}
              onClick={() => setSourceTab('sscasn')}
            >
              Database SSCASN ({sscasnBundle ? sscasnBundle.totalFormations.toLocaleString('id-ID') : 'JSON'})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sourceTab === 'custom'}
              className={`segmented-btn ${sourceTab === 'custom' ? 'active' : ''}`}
              onClick={() => setSourceTab('custom')}
            >
              Kalkulator Kustom
            </button>
          </div>

          {sourceTab !== 'custom' && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
              Atur Ulang Filter
            </button>
          )}
        </div>

        {/* Unified Filter Bar (for Curated & SSCASN tabs) */}
        {sourceTab !== 'custom' && (
          <div className="lu-formasi-filters-wrap">
            <input
              type="search"
              className="form-input"
              placeholder="Cari jabatan, instansi, lokasi, atau jurusan (mis. S-1 Akuntansi, BPKP, Jakarta)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari formasi CPNS 2026"
            />

            <div className="lu-formasi-select-row">
              <select
                className="form-input"
                value={eduFilter}
                onChange={(e) => setEduFilter(e.target.value)}
                aria-label="Filter jenjang pendidikan"
              >
                <option value="">Semua Jenjang</option>
                {(['SLTA', 'D-III', 'D-IV / S-1', 'Profesi', 'S-2', 'S-3'] as EducationLevel[]).map(
                  (ed) => (
                    <option key={ed} value={ed}>
                      {ed}
                    </option>
                  )
                )}
              </select>

              <select
                className="form-input"
                value={agencyFilter}
                onChange={(e) => setAgencyFilter(e.target.value)}
                aria-label="Filter instansi"
              >
                <option value="">Semua Instansi</option>
                {sourceTab === 'sscasn' && sscasnBundle
                  ? sscasnBundle.agencies.map((ag) => (
                      <option key={ag.name} value={ag.name}>
                        {ag.name} ({ag.count.toLocaleString('id-ID')})
                      </option>
                    ))
                  : curatedAgencies.map((ag) => (
                      <option key={ag} value={ag}>
                        {ag}
                      </option>
                    ))}
              </select>

              {sourceTab === 'curated' ? (
                <select
                  className="form-input"
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value as 'ALL' | TightnessLevel)}
                  aria-label="Filter tingkat keketatan"
                >
                  <option value="ALL">Semua Keketatan</option>
                  <option value="PELUANG_BESAR">Peluang Besar</option>
                  <option value="SEDANG">Persaingan Sedang</option>
                  <option value="KETAT">Ketat</option>
                  <option value="SANGAT_KETAT">Sangat Ketat</option>
                </select>
              ) : (
                <select
                  className="form-input"
                  value={formationTypeFilter}
                  onChange={(e) => setFormationTypeFilter(e.target.value)}
                  aria-label="Filter jenis formasi"
                >
                  <option value="">Semua Jenis Formasi</option>
                  {(sscasnBundle?.formationTypes ?? []).map((ft) => (
                    <option key={ft.name} value={ft.name}>
                      {ft.name} ({ft.count.toLocaleString('id-ID')})
                    </option>
                  ))}
                </select>
              )}

              <select
                className="form-input"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label="Urutkan formasi"
              >
                <option value="relevant">Urut: Relevan</option>
                <option value="salary_desc">Gaji Tertinggi</option>
                <option value="quota_desc">Kuota Terbanyak</option>
                {sourceTab === 'curated' && <option value="chance_best">Peluang Terbaik (1:N)</option>}
              </select>
            </div>

            <div className="lu-formasi-checks-row">
              {sourceTab === 'curated' ? (
                <label className="shuffle-toggle">
                  <input
                    type="checkbox"
                    checked={toeflOnly}
                    onChange={(e) => setToeflOnly(e.target.checked)}
                  />
                  <span>Hanya butuh TOEFL</span>
                </label>
              ) : (
                <label className="shuffle-toggle">
                  <input
                    type="checkbox"
                    checked={onlySalary}
                    onChange={(e) => setOnlySalary(e.target.checked)}
                  />
                  <span>Ada perkiraan gaji</span>
                </label>
              )}

              <label className="shuffle-toggle">
                <input
                  type="checkbox"
                  checked={disabilityOnly}
                  onChange={(e) => setDisabilityOnly(e.target.checked)}
                />
                <span>Terbuka disabilitas</span>
              </label>

              <label className="shuffle-toggle">
                <input
                  type="checkbox"
                  checked={bookmarkedOnly}
                  onChange={(e) => setBookmarkedOnly(e.target.checked)}
                />
                <span>★ Incaranku ({bookmarkedFormationIds.length})</span>
              </label>
            </div>
          </div>
        )}
      </header>

      {targetToast && (
        <div className="alert-success auth-notice-bar" role="status" style={{ marginBottom: 0 }}>
          <span>{targetToast}</span>
          <button
            type="button"
            className={`btn btn-sm ${!isVip && hasUsedFreeTryout ? 'btn-locked' : 'btn-primary'}`}
            onClick={!isVip && !hasUsedFreeTryout ? onStartFreeTryout : onOpenVipDashboard}
          >
            {!isVip && hasUsedFreeTryout && <LockIcon size={14} />}
            <span>{!isVip && !hasUsedFreeTryout ? 'Mulai Tryout' : 'Buka Dashboard'}</span>
          </button>
        </div>
      )}

      {/* ==================== TAB 1: KATALOG ANALISIS KEKETATAN (CURATED) ==================== */}
      {sourceTab === 'curated' && (
        filteredCurated.length === 0 ? (
          <div className="state-box">
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Formasi tidak ditemukan</p>
            <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
              Coba ubah kata kunci atau klik Atur Ulang Filter.
            </p>
          </div>
        ) : (
          <div className="formasi-card-grid">
            {filteredCurated.map(({ formation, report }) => {
              const meta = TIGHTNESS_LABELS[report.level];
              const isBookmarked = bookmarkSet.has(formation.id);
              return (
                <article key={formation.id} className="ledger-panel formasi-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="tag tag-blue">{formation.agencyShort}</span>
                      <span className="tag">{formation.educationLevel}</span>
                    </div>
                    <span className={`tag ${meta.tagClass}`}>{meta.label}</span>
                  </div>

                  <div>
                    <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>
                      {formation.roleTitle}
                    </h2>
                    <div style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                      {formation.agency} · {formation.locationNote}
                    </div>
                  </div>

                  <div className="formasi-metrics-grid mono">
                    <div>
                      <span className="formasi-metric-label">Kuota / Lolos SKB</span>
                      <strong>
                        {formation.quota} / {report.skbCutoffSeats}
                      </strong>
                    </div>
                    <div>
                      <span className="formasi-metric-label">Rasio Keketatan</span>
                      <strong>1 : {report.ratioPerSeat}</strong>
                    </div>
                    <div>
                      <span className="formasi-metric-label">Skor Aman SKD</span>
                      <strong style={{ color: 'var(--brand-blue-ink)' }}>
                        {report.recommendedSkdTotal}
                      </strong>
                    </div>
                    <div>
                      <span className="formasi-metric-label">Gaji / Bulan</span>
                      <strong>{formation.salaryRange}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', fontSize: '12px' }}>
                    <span className="tag">{formation.ageRange}</span>
                    {formation.toeflMinScore ? (
                      <span className="tag tag-lime">TOEFL Min. {formation.toeflMinScore}</span>
                    ) : (
                      <span className="tag">Tanpa Syarat TOEFL</span>
                    )}
                    {formation.isDisabilityFriendly && <span className="tag tag-pass">Ramah Disabilitas</span>}
                  </div>

                  <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: 'auto' }}>
                    {formation.mentorNote}
                  </p>

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', paddingTop: '6px' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${isBookmarked ? 'btn-lime' : 'btn-ghost'}`}
                      onClick={() => onToggleBookmarkFormation(formation.id)}
                      title="Tandai sebagai Formasi Incaran"
                    >
                      {isBookmarked ? '★ Incaran' : '☆ Incaran'}
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${selectedTargetId === formation.id ? 'btn-primary' : 'btn-ghost'}`}
                      style={{ flex: 1 }}
                      onClick={() =>
                        handleSelectFormationTarget(
                          formation.id,
                          formation.roleTitle,
                          report.recommendedSkdTotal,
                          formation.toeflMinScore
                        )
                      }
                    >
                      {selectedTargetId === formation.id ? '✓ Target Aktif' : 'Jadikan Target'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setDetailPreset(formation)}
                    >
                      Rincian
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )
      )}

      {/* ==================== TAB 2: DATABASE STATIS SSCASN 2026 ==================== */}
      {sourceTab === 'sscasn' && (
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head">
            <div>
              <div className="section-kicker">
                {sscasnBundle ? `${sscasnBundle.source} · Diperbarui ${sscasnBundle.updatedAt}` : 'Dataset Statis /data-formasi/formasi.json'}
              </div>
              <h2 className="section-title">
                {filteredSscasn.length.toLocaleString('id-ID')} formasi ditemukan
              </h2>
            </div>
            {sscasnTotalPages > 1 && (
              <div className="mono" style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '12.5px' }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={sscasnPage <= 1}
                  onClick={() => setSscasnPage((p) => Math.max(1, p - 1))}
                >
                  ←
                </button>
                <span>
                  Hal {sscasnPage}/{sscasnTotalPages}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={sscasnPage >= sscasnTotalPages}
                  onClick={() => setSscasnPage((p) => Math.min(sscasnTotalPages, p + 1))}
                >
                  →
                </button>
              </div>
            )}
          </div>

          {sscasnLoading ? (
            <div className="state-box">Memuat database statis formasi SSCASN...</div>
          ) : !sscasnBundle || sscasnPageItems.length === 0 ? (
            <div className="state-box">
              <p style={{ fontWeight: 600 }}>Tidak ada baris SSCASN yang cocok dengan filter</p>
              <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                Dataset statis membaca <code>public/data-formasi/formasi.json</code> (siap memuat hingga 20.000+ formasi).
              </p>
            </div>
          ) : (
            <div className="formasi-card-grid">
              {sscasnPageItems.map((item) => {
                const isBookmarked = bookmarkSet.has(item.id);
                return (
                  <article key={item.id} className="ledger-panel formasi-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <span className="tag tag-blue">{item.pengadaan}</span>
                        <span className="tag">{item.jenisFormasi}</span>
                      </div>
                      <span className="tag tag-lime">{item.jenjang}</span>
                    </div>

                    <div>
                      <h3 style={{ fontSize: '15.5px', fontWeight: 700, marginBottom: '4px' }}>
                        {item.jabatan}
                      </h3>
                      <div style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                        <strong>{item.instansi}</strong> · {item.unitKerja}
                      </div>
                    </div>

                    <div className="formasi-metrics-grid mono">
                      <div>
                        <span className="formasi-metric-label">Alokasi</span>
                        <strong>{item.alokasi.toLocaleString('id-ID')} kursi</strong>
                      </div>
                      <div>
                        <span className="formasi-metric-label">Usia Pelamar</span>
                        <strong>
                          {item.usiaMin} – {item.usiaMax} th
                        </strong>
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <span className="formasi-metric-label">Perkiraan Penghasilan</span>
                        <strong>
                          {item.gajiMin || item.gajiMax
                            ? `${formatRupiahShort(item.gajiMin)} – ${formatRupiahShort(item.gajiMax)}`
                            : 'Belum dicantumkan instansi'}
                        </strong>
                      </div>
                    </div>

                    <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                      <strong>Pendidikan:</strong> {item.pendidikan}
                    </div>

                    <div style={{ display: 'flex', gap: '6px', marginTop: 'auto', paddingTop: '6px' }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${isBookmarked ? 'btn-lime' : 'btn-ghost'}`}
                        onClick={() => onToggleBookmarkFormation(item.id)}
                      >
                        {isBookmarked ? '★ Incaran' : '☆ Jadikan Incaran'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => setDetailSscasn(item)}
                      >
                        Lihat Rincian &amp; Syarat
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 3: KALKULATOR FORMASI KUSTOM ==================== */}
      {sourceTab === 'custom' && (
        <div className="lu-two-col">
          <section className="ledger-panel pd-panel">
            <div className="pd-panel-head">
              <div>
                <div className="section-kicker">Simulasi Formasi Sendiri</div>
                <h2 className="section-title">Input Data Formasi SSCASN-mu</h2>
              </div>
            </div>
            <div className="lu-custom-form-grid">
              <label>
                <span>Instansi</span>
                <input
                  type="text"
                  className="form-input"
                  value={customForm.agency}
                  onChange={(e) => setCustomForm((p) => ({ ...p, agency: e.target.value }))}
                />
              </label>
              <label>
                <span>Nama Jabatan</span>
                <input
                  type="text"
                  className="form-input"
                  value={customForm.roleTitle}
                  onChange={(e) => setCustomForm((p) => ({ ...p, roleTitle: e.target.value }))}
                />
              </label>
              <label>
                <span>Kuota Formasi</span>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  value={customForm.quota}
                  onChange={(e) => setCustomForm((p) => ({ ...p, quota: Math.max(1, Number(e.target.value) || 1) }))}
                />
              </label>
              <label>
                <span>Estimasi Pelamar</span>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  value={customForm.estimatedApplicants}
                  onChange={(e) =>
                    setCustomForm((p) => ({ ...p, estimatedApplicants: Math.max(1, Number(e.target.value) || 1) }))
                  }
                />
              </label>
              <label>
                <span>Jumlah Prodi Pesaing</span>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  value={customForm.competingMajorsCount}
                  onChange={(e) =>
                    setCustomForm((p) => ({ ...p, competingMajorsCount: Math.max(1, Number(e.target.value) || 1) }))
                  }
                />
              </label>
              <label>
                <span>Syarat TOEFL Min. (0 jika tanpa syarat)</span>
                <input
                  type="number"
                  className="form-input"
                  min={0}
                  max={677}
                  value={customForm.toeflMinScore}
                  onChange={(e) =>
                    setCustomForm((p) => ({ ...p, toeflMinScore: Math.max(0, Number(e.target.value) || 0) }))
                  }
                />
              </label>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ marginTop: '14px' }}
              onClick={() => {
                const cur = loadParticipantProfile();
                saveParticipantProfile({
                  ...cur,
                  formationMode: 'custom',
                  customFormation: customForm,
                  targetSkdTotal: Math.max(cur.targetSkdTotal, customReport.recommendedSkdTotal),
                });
                setTargetToast('Formasi kustom disimpan sebagai target aktif di Dashboard.');
                window.setTimeout(() => setTargetToast(null), 3500);
              }}
            >
              Simpan Sebagai Target Aktif
            </button>
          </section>

          <section className="ledger-panel pd-panel">
            <div className="pd-panel-head">
              <div>
                <div className="section-kicker">Hasil Analisis Keketatan</div>
                <h2 className="section-title">{customForm.roleTitle}</h2>
              </div>
              <span className={`tag ${customReport.badgeClass}`}>{customReport.label}</span>
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
              {customReport.summary}
            </p>
            <div className="formasi-metrics-grid mono" style={{ marginBottom: '14px' }}>
              <div>
                <span className="formasi-metric-label">Rasio Keketatan</span>
                <strong>1 : {customReport.ratioPerSeat}</strong>
              </div>
              <div>
                <span className="formasi-metric-label">Batas Lolos SKB (3×)</span>
                <strong>{customReport.skbCutoffSeats} peserta</strong>
              </div>
              <div>
                <span className="formasi-metric-label">Skor Aman SKD</span>
                <strong style={{ color: 'var(--brand-blue-ink)' }}>{customReport.recommendedSkdTotal}</strong>
              </div>
              <div>
                <span className="formasi-metric-label">Rincian Target</span>
                <strong>
                  {customReport.recommendedTwk}/{customReport.recommendedTiu}/{customReport.recommendedTkp}
                </strong>
              </div>
            </div>
            <ul className="lu-briefing-list">
              {customReport.adviceList.map((a, idx) => (
                <li key={idx}>
                  <strong>{a.title}:</strong> {a.detail}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* Detail Modal for Curated Formation */}
      {detailPreset && (
        <div
          className="lu-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailPreset(null);
          }}
        >
          <div className="lu-modal-card" role="dialog" aria-modal="true">
            <div className="lu-modal-head">
              <div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
                  <span className="tag tag-blue">{detailPreset.agencyShort}</span>
                  <span className="tag">{detailPreset.educationLevel}</span>
                  <span className="tag tag-lime">{detailPreset.formationType}</span>
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800 }}>{detailPreset.roleTitle}</h2>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                  {detailPreset.agency} · {detailPreset.locationNote}
                </p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDetailPreset(null)}>
                Tutup
              </button>
            </div>
            <div className="formasi-metrics-grid mono" style={{ marginBottom: '12px' }}>
              <div>
                <span className="formasi-metric-label">Alokasi / SKB (3×)</span>
                <strong>
                  {detailPreset.quota} / {detailPreset.quota * 3}
                </strong>
              </div>
              <div>
                <span className="formasi-metric-label">Gaji / Bulan</span>
                <strong>{detailPreset.salaryRange}</strong>
              </div>
              <div>
                <span className="formasi-metric-label">Usia Pelamar</span>
                <strong>{detailPreset.ageRange}</strong>
              </div>
              <div>
                <span className="formasi-metric-label">Format SKB</span>
                <strong>{detailPreset.skbFormat}</strong>
              </div>
            </div>
            <div style={{ fontSize: '13px', marginBottom: '10px' }}>
              <strong>Kualifikasi Pendidikan:</strong> {detailPreset.majorsPreview}
            </div>
            <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
              Syarat &amp; Catatan Administrasi:
            </div>
            <ul className="lu-briefing-list">
              {detailPreset.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
            <div className="lu-modal-actions">
              <button
                type="button"
                className={`btn btn-sm ${bookmarkSet.has(detailPreset.id) ? 'btn-lime' : 'btn-ghost'}`}
                onClick={() => onToggleBookmarkFormation(detailPreset.id)}
              >
                {bookmarkSet.has(detailPreset.id) ? '★ Tersimpan di Incaran' : '☆ Tambah ke Incaran'}
              </button>
              <a
                href="https://sscasn.bkn.go.id/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
                style={{ textDecoration: 'none' }}
              >
                Cek Resmi di SSCASN →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal for SSCASN Static Record */}
      {detailSscasn && (
        <div
          className="lu-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailSscasn(null);
          }}
        >
          <div className="lu-modal-card" role="dialog" aria-modal="true">
            <div className="lu-modal-head">
              <div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
                  <span className="tag tag-blue">{detailSscasn.pengadaan}</span>
                  <span className="tag">{detailSscasn.jenisFormasi}</span>
                  <span className="tag tag-lime">{detailSscasn.jenjang}</span>
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800 }}>{detailSscasn.jabatan}</h2>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                  {detailSscasn.instansi} · {detailSscasn.unitKerja}
                </p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDetailSscasn(null)}>
                Tutup
              </button>
            </div>
            <div className="formasi-metrics-grid mono" style={{ marginBottom: '12px' }}>
              <div>
                <span className="formasi-metric-label">Alokasi</span>
                <strong>{detailSscasn.alokasi.toLocaleString('id-ID')} kursi</strong>
              </div>
              <div>
                <span className="formasi-metric-label">Usia</span>
                <strong>
                  {detailSscasn.usiaMin} – {detailSscasn.usiaMax} th
                </strong>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <span className="formasi-metric-label">Perkiraan Penghasilan</span>
                <strong>
                  {detailSscasn.gajiMin || detailSscasn.gajiMax
                    ? `${formatRupiahShort(detailSscasn.gajiMin)} – ${formatRupiahShort(detailSscasn.gajiMax)}`
                    : 'Belum dicantumkan instansi'}
                </strong>
              </div>
            </div>
            <div style={{ fontSize: '13px', marginBottom: '10px' }}>
              <strong>Kualifikasi Pendidikan:</strong> {detailSscasn.pendidikan}
            </div>
            {detailSscasn.syarat && detailSscasn.syarat.length > 0 && (
              <>
                <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
                  Persyaratan:
                </div>
                <ul className="lu-briefing-list">
                  {detailSscasn.syarat.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </>
            )}
            <div className="lu-modal-actions">
              <button
                type="button"
                className={`btn btn-sm ${bookmarkSet.has(detailSscasn.id) ? 'btn-lime' : 'btn-ghost'}`}
                onClick={() => onToggleBookmarkFormation(detailSscasn.id)}
              >
                {bookmarkSet.has(detailSscasn.id) ? '★ Tersimpan di Incaran' : '☆ Jadikan Incaran'}
              </button>
              <a
                href={detailSscasn.linkSscasn ?? 'https://sscasn.bkn.go.id/daftar-formasi/'}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
                style={{ textDecoration: 'none' }}
              >
                Buka di SSCASN BKN →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Cross-link footer CTA */}
      <section className="ledger-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
        <div>
          <div className="section-kicker">Langkah Berikutnya</div>
          <h2 className="section-title">Sudah Menemukan Formasi Incaranmu?</h2>
          <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
            Cek jadwal resmi pendaftaran BKN atau langsung ukur skor awalmu lewat Tryout Akbar.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onGoTimeline}>
            Lihat Jadwal CPNS 2026
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onGoBlog}>
            Baca Panduan
          </button>
          <button
            type="button"
            className={`btn btn-sm ${!isVip && hasUsedFreeTryout ? 'btn-locked' : 'btn-primary'}`}
            onClick={!isVip && !hasUsedFreeTryout ? onStartFreeTryout : onOpenVipDashboard}
          >
            {!isVip && hasUsedFreeTryout && <LockIcon size={14} />}
            <span>{!isVip && !hasUsedFreeTryout ? 'Mulai Tryout SKD' : 'Buka Dashboard'}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
