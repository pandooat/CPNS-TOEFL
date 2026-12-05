import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CPNS_2026_FORMATIONS, type EducationLevel } from '../data/cpnsFormations';
import type { CloudUser } from '../services/cloudAuth';
import { isVipMember } from '../utils/accessControl';
import {
  analyzeFormationTightness,
  loadParticipantProfile,
  saveParticipantProfile,
  type CustomFormationInput,
} from '../utils/formationAdvisor';
import {
  OPPORTUNITY_TIER_META,
  formatCompactId,
  formatDecimalId,
  formatMillionsRupiah,
  formatUpdatedDateId,
  getShortEventLabel,
  loadSscasnInsightsBundle,
  type SpotlightFormationRow,
  type SscasnInsightsBundle,
} from '../utils/formasiInsightsEngine';
import {
  filterAndSortSscasnFormations,
  formatRupiahShort,
  getFormationSeatRatio,
  loadSscasnStaticDataset,
  type OpportunityTier,
  type SscasnDatasetBundle,
  type SscasnFormationRecord,
} from '../utils/sscasnFormationLoader';
import {
  BKN_TIER_META,
  buildBknAgencyLookup,
  buildBknRatioMap,
  enrichBknAgencyRows,
  findAgencyBknStat,
  formatBknRatio,
  loadBknApplicantStats,
  normalizeAgencyKey,
  type BknStatsBundle,
} from '../utils/bknApplicantStats';
import { BknApplicantsPanel } from './BknApplicantsPanel';
import { FormasiInsightsPanel, type InsightDrillDownParams } from './FormasiInsightsPanel';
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

const PAGE_SIZE = 24;
const DEFAULT_EVENT_ID = '01a1f6d0-b9de-7098-8ffc-ea929f5ad285';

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
  const hasInitialFilter = Boolean(initialQuery.trim() || initialEducationLevel.trim());
  const [activeTab, setActiveTab] = useState<'insights' | 'catalog'>(
    hasInitialFilter ? 'catalog' : 'insights'
  );
  const [selectedEventId, setSelectedEventId] = useState<string>(DEFAULT_EVENT_ID);

  // Insights & Dataset State (with explicit error state per R-27)
  const [insightsBundle, setInsightsBundle] = useState<SscasnInsightsBundle | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(true);
  const [insightsError, setInsightsError] = useState(false);

  const [datasetBundle, setDatasetBundle] = useState<SscasnDatasetBundle | null>(null);
  const [datasetLoading, setDatasetLoading] = useState(true);
  const [datasetError, setDatasetError] = useState(false);
  const [bknBundle, setBknBundle] = useState<BknStatsBundle | null>(null);

  // Catalog Filters
  const [query, setQuery] = useState(initialQuery);
  const [exactMajorFilter, setExactMajorFilter] = useState<string>('');
  const [eduFilter, setEduFilter] = useState<string>(initialEducationLevel);
  const [agencyFilter, setAgencyFilter] = useState<string>('');
  const [formationTypeFilter, setFormationTypeFilter] = useState<string>('');
  const [tierFilter, setTierFilter] = useState<'' | OpportunityTier>('');
  const [applicantAgeFilter, setApplicantAgeFilter] = useState<number | null>(null);
  const [provinceFilter, setProvinceFilter] = useState<string>('');
  const [sortBy, setSortBy] = useState<
    | 'relevant'
    | 'ratio_desc'
    | 'opportunity_desc'
    | 'majors_asc'
    | 'salary_desc'
    | 'quota_desc'
    | 'age_desc'
    | 'bkn_ratio_asc'
  >('relevant');
  const [onlySalary, setOnlySalary] = useState(false);
  const [disabilityOnly, setDisabilityOnly] = useState(false);
  const [butuhStrOnly, setButuhStrOnly] = useState(false);
  const [noStrOnly, setNoStrOnly] = useState(false);
  const [noToeflOnly, setNoToeflOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [targetToast, setTargetToast] = useState<string | null>(null);
  const [detailRecord, setDetailRecord] = useState<SscasnFormationRecord | null>(null);

  const topRef = useRef<HTMLDivElement | null>(null);
  const isVip = isVipMember(user);
  const bookmarkSet = useMemo(() => new Set(bookmarkedFormationIds), [bookmarkedFormationIds]);

  const fetchInsights = useCallback((force = false) => {
    setInsightsLoading(true);
    setInsightsError(false);
    return loadSscasnInsightsBundle('/data-formasi/insights.json', force).then((bundle) => {
      if (!bundle) {
        setInsightsError(true);
        setInsightsLoading(false);
        return;
      }
      setInsightsBundle(bundle);
      if (bundle.primaryEventId) {
        setSelectedEventId((cur) => (bundle.byEvent[cur] ? cur : bundle.primaryEventId));
      }
      setInsightsLoading(false);
    });
  }, []);

  useEffect(() => {
    void fetchInsights(false);
    void loadBknApplicantStats().then((res) => {
      if (res) setBknBundle(res);
    });
  }, [fetchInsights]);

  const bknEnrichedRows = useMemo(
    () => (bknBundle ? enrichBknAgencyRows(bknBundle) : []),
    [bknBundle]
  );
  const bknAgencyLookup = useMemo(
    () => buildBknAgencyLookup(bknEnrichedRows),
    [bknEnrichedRows]
  );
  const bknRatioMap = useMemo(
    () => buildBknRatioMap(bknEnrichedRows),
    [bknEnrichedRows]
  );

  const activeEventMeta = useMemo(() => {
    if (!insightsBundle) return null;
    return (
      insightsBundle.events.find((e) => e.eventId === selectedEventId) ??
      insightsBundle.events[0] ??
      null
    );
  }, [insightsBundle, selectedEventId]);

  const activeInsights = useMemo(() => {
    if (!insightsBundle) return null;
    return (
      insightsBundle.byEvent[selectedEventId] ??
      insightsBundle.byEvent[insightsBundle.primaryEventId] ??
      null
    );
  }, [insightsBundle, selectedEventId]);

  const activeDatasetUrl = activeEventMeta?.datasetUrl ?? '/data-formasi/formasi.json';

  const fetchCatalog = useCallback((url: string, force = false) => {
    setDatasetLoading(true);
    setDatasetError(false);
    return loadSscasnStaticDataset(url, force).then((bundle) => {
      if (!bundle) {
        setDatasetError(true);
        setDatasetLoading(false);
        return;
      }
      setDatasetBundle(bundle);
      setDatasetLoading(false);
    });
  }, []);

  useEffect(() => {
    void fetchCatalog(activeDatasetUrl, false);
  }, [activeDatasetUrl, fetchCatalog]);

  // Close modal on Escape key (R-32)
  useEffect(() => {
    if (!detailRecord) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailRecord(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailRecord]);

  useEffect(() => {
    setPage(1);
  }, [
    selectedEventId,
    query,
    exactMajorFilter,
    eduFilter,
    agencyFilter,
    formationTypeFilter,
    tierFilter,
    applicantAgeFilter,
    provinceFilter,
    sortBy,
    onlySalary,
    disabilityOnly,
    butuhStrOnly,
    noStrOnly,
    noToeflOnly,
    bookmarkedOnly,
  ]);

  const filteredItems = useMemo(() => {
    if (!datasetBundle) return [];
    return filterAndSortSscasnFormations(datasetBundle.items, {
      query,
      exactMajor: exactMajorFilter,
      educationLevel: eduFilter,
      agency: agencyFilter,
      formationType: formationTypeFilter,
      opportunityTier: tierFilter,
      applicantAge: applicantAgeFilter,
      province: provinceFilter,
      sortBy,
      bknRatioByAgency: bknRatioMap,
      onlyWithSalary: onlySalary,
      disabilityOnly,
      butuhStrOnly,
      noStrOnly,
      noToeflOnly,
      bookmarkedOnly,
      bookmarkedIds: bookmarkSet,
    });
  }, [
    datasetBundle,
    query,
    exactMajorFilter,
    eduFilter,
    agencyFilter,
    formationTypeFilter,
    tierFilter,
    applicantAgeFilter,
    provinceFilter,
    sortBy,
    bknRatioMap,
    onlySalary,
    disabilityOnly,
    butuhStrOnly,
    noStrOnly,
    noToeflOnly,
    bookmarkedOnly,
    bookmarkSet,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const pageItems = useMemo(
    () => filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredItems, page]
  );

  // Active filters list for clear badge count and quick removal chips
  const activeFilterChips = useMemo(() => {
    const chips: { key: string; label: string; onClear: () => void }[] = [];
    if (exactMajorFilter) {
      chips.push({
        key: 'exactMajor',
        label: `Prodi: ${exactMajorFilter}`,
        onClear: () => setExactMajorFilter(''),
      });
    }
    if (eduFilter) chips.push({ key: 'edu', label: `Jenjang: ${eduFilter}`, onClear: () => setEduFilter('') });
    if (applicantAgeFilter !== null) {
      chips.push({
        key: 'age',
        label: `Usia: ${applicantAgeFilter} th`,
        onClear: () => setApplicantAgeFilter(null),
      });
    }
    if (provinceFilter) {
      chips.push({
        key: 'prov',
        label: `Wilayah: ${provinceFilter}`,
        onClear: () => setProvinceFilter(''),
      });
    }
    if (agencyFilter) chips.push({ key: 'agency', label: agencyFilter, onClear: () => setAgencyFilter('') });
    if (tierFilter) {
      chips.push({
        key: 'tier',
        label: `Peluang: ${OPPORTUNITY_TIER_META[tierFilter].label}`,
        onClear: () => setTierFilter(''),
      });
    }
    if (formationTypeFilter) {
      chips.push({ key: 'type', label: formationTypeFilter, onClear: () => setFormationTypeFilter('') });
    }
    if (onlySalary) chips.push({ key: 'sal', label: 'Ada kisaran gaji', onClear: () => setOnlySalary(false) });
    if (butuhStrOnly) chips.push({ key: 'str', label: 'Wajib STR', onClear: () => setButuhStrOnly(false) });
    if (noStrOnly) chips.push({ key: 'nostr', label: 'Tanpa STR', onClear: () => setNoStrOnly(false) });
    if (noToeflOnly) chips.push({ key: 'notoefl', label: 'Tanpa TOEFL', onClear: () => setNoToeflOnly(false) });
    if (disabilityOnly) {
      chips.push({ key: 'dis', label: 'Ramah disabilitas', onClear: () => setDisabilityOnly(false) });
    }
    if (bookmarkedOnly) chips.push({ key: 'bm', label: 'Disimpan', onClear: () => setBookmarkedOnly(false) });
    return chips;
  }, [
    exactMajorFilter,
    eduFilter,
    applicantAgeFilter,
    provinceFilter,
    agencyFilter,
    tierFilter,
    formationTypeFilter,
    onlySalary,
    butuhStrOnly,
    noStrOnly,
    noToeflOnly,
    disabilityOnly,
    bookmarkedOnly,
  ]);

  const hasAnyFilter = Boolean(query.trim() || activeFilterChips.length > 0 || sortBy !== 'relevant');

  const resetFilters = () => {
    setQuery('');
    setExactMajorFilter('');
    setEduFilter('');
    setAgencyFilter('');
    setFormationTypeFilter('');
    setTierFilter('');
    setApplicantAgeFilter(null);
    setProvinceFilter('');
    setSortBy('relevant');
    setOnlySalary(false);
    setDisabilityOnly(false);
    setButuhStrOnly(false);
    setNoStrOnly(false);
    setNoToeflOnly(false);
    setBookmarkedOnly(false);
  };

  const handleDrillDown = (params: InsightDrillDownParams) => {
    setQuery(params.query ?? '');
    setExactMajorFilter(params.exactMajor ?? '');
    setAgencyFilter(params.agency ?? '');
    setEduFilter(params.educationLevel ?? '');
    setFormationTypeFilter(params.formationType ?? '');
    setTierFilter(params.opportunityTier ?? '');
    setApplicantAgeFilter(params.applicantAge ?? null);
    setProvinceFilter(params.province ?? '');
    setButuhStrOnly(Boolean(params.butuhStrOnly));
    setNoStrOnly(Boolean(params.noStrOnly));
    setNoToeflOnly(Boolean(params.noToeflOnly));
    setDisabilityOnly(Boolean(params.disabilityOnly));
    setOnlySalary(false);
    setBookmarkedOnly(false);
    setSortBy(params.sortBy ?? 'opportunity_desc');
    setMobileFiltersOpen(false);
    setActiveTab('catalog');
    setPage(1);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSwitchEvent = (eventId: string) => {
    if (eventId === selectedEventId) return;
    setSelectedEventId(eventId);
    resetFilters();
    setDetailRecord(null);
  };

  const handleInspectFormationById = (id: string, fallback?: SpotlightFormationRow) => {
    const found = datasetBundle?.items.find((x) => x.id === id);
    if (found) {
      setDetailRecord(found);
      return;
    }
    if (fallback) {
      setDetailRecord({
        id: fallback.id,
        pengadaan: activeEventMeta?.pengadaan[0] ?? 'CPNS',
        jenisFormasi: 'UMUM',
        jabatan: fallback.jabatan,
        instansi: fallback.instansi,
        unitKerja: fallback.unitKerja,
        jenjang: fallback.jenjang,
        pendidikan: 'Sedang memuat daftar jurusan lengkap dari katalog.',
        alokasi: fallback.alokasi,
        usiaMin: 18,
        usiaMax: 35,
        gajiMin: fallback.gajiMin,
        gajiMax: fallback.gajiMax,
        disabilitas: false,
        competingMajorsCount: fallback.competingMajorsCount,
        opportunityScore: fallback.opportunityScore,
        opportunityTier: fallback.opportunityTier,
        butuhStr: Boolean(fallback.butuhStr),
        submitBkn: fallback.submitBkn,
      });
    }
  };

  const handleSetAsTarget = (rec: SscasnFormationRecord) => {
    const cur = loadParticipantProfile();
    const estApplicants =
      rec.submitBkn !== null
        ? Math.max(1, rec.submitBkn)
        : Math.max(rec.alokasi * 4, Math.round(rec.alokasi * ((115 - rec.opportunityScore) / 3.2)));
    const nextCustom: CustomFormationInput = {
      agency: rec.instansi,
      roleTitle: rec.jabatan,
      quota: rec.alokasi,
      estimatedApplicants: estApplicants,
      competingMajorsCount: rec.competingMajorsCount,
      toeflMinScore: 0,
      hasExtraSkb: false,
    };
    const report = analyzeFormationTightness(nextCustom, CPNS_2026_FORMATIONS);
    saveParticipantProfile({
      ...cur,
      formationMode: 'custom',
      customFormation: nextCustom,
      targetSkdTotal: Math.max(cur.targetSkdTotal, report.recommendedSkdTotal),
    });
    setTargetToast(
      `Target "${rec.jabatan}" di ${rec.instansi} tersimpan. Saran skor SKD minimal ${report.recommendedSkdTotal}.`
    );
    window.setTimeout(() => setTargetToast(null), 4200);
  };

  const kpiFormations = activeInsights?.kpis.totalFormations ?? datasetBundle?.totalFormations ?? 0;
  const kpiQuota = activeInsights?.kpis.totalQuota ?? datasetBundle?.totalQuota ?? 0;
  const kpiAgencies = activeInsights?.kpis.totalAgencies ?? datasetBundle?.agencies.length ?? 0;
  const diff = insightsBundle?.diffFromPrevious;
  const updatedLabel = insightsBundle
    ? formatUpdatedDateId(insightsBundle.updatedAtWib || insightsBundle.updatedAtDisplay)
    : null;

  return (
    <div ref={topRef} className="fi-page-root">
      {/* Header + Event Switcher Atas + KPI Ringkas + 2 Tab Utama */}
      <header className="ledger-panel fi-hero-panel">
        <div className="fi-hero-top">
          <div className="fi-hero-copy">
            <h1 className="fi-h1">Formasi SSCASN 2026</h1>
            {updatedLabel && <p className="fi-hero-meta">Diperbarui {updatedLabel}</p>}
            <p className="fi-hero-desc">
              Data resmi portal SSCASN BKN. Bandingkan kuota, pesaing jurusan, dan kisaran gaji sebelum memilih formasi.
            </p>
          </div>

          <div className="fi-hero-actions">
            {!isVip && !hasUsedFreeTryout ? (
              <button type="button" className="btn btn-primary btn-sm fi-touch-btn" onClick={onStartFreeTryout}>
                Mulai Tryout SKD
              </button>
            ) : (
              <button
                type="button"
                className={`btn btn-sm fi-touch-btn ${isVip ? 'btn-primary' : 'btn-locked'}`}
                onClick={onOpenVipDashboard}
              >
                {!isVip && <LockIcon size={14} />}
                <span>{isVip ? 'Buka Dashboard' : 'Dashboard Latihan'}</span>
              </button>
            )}
            <a
              href="https://sscasn.bkn.go.id/daftar-formasi/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm fi-touch-btn"
              style={{ textDecoration: 'none' }}
            >
              Portal BKN
            </a>
          </div>
        </div>

        {/* Event Switcher Ringkas di Atas */}
        {insightsBundle && insightsBundle.events.length > 1 && (
          <div className="fi-event-bar" role="group" aria-label="Pilih event seleksi">
            {insightsBundle.events.map((ev) => {
              const isActive = ev.eventId === selectedEventId;
              return (
                <button
                  key={ev.eventId}
                  type="button"
                  className={`fi-event-tab ${isActive ? 'active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => handleSwitchEvent(ev.eventId)}
                >
                  <span>{getShortEventLabel(ev.name)}</span>
                  <span className="fi-event-tab-count fi-num">{formatCompactId(ev.totalFormations)}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Ringkasan KPI Kompak (5 kolom desktop, 3+2 ringkas di mobile) */}
        <div className="fi-kpi-strip">
          <div className="fi-kpi-cell">
            <span className="fi-kpi-label">Formasi</span>
            <strong className="fi-num">{formatCompactId(kpiFormations)}</strong>
            {diff && activeEventMeta?.isPrimary && (diff.addedCount > 0 || diff.modifiedCount > 0) && (
              <span className="fi-kpi-sub">
                +{diff.addedCount} baru, {diff.modifiedCount} berubah
              </span>
            )}
          </div>
          <div className="fi-kpi-cell">
            <span className="fi-kpi-label">Kursi</span>
            <strong className="fi-num">{formatCompactId(kpiQuota)}</strong>
            {activeInsights && (
              <span className="fi-kpi-sub">
                Rerata {formatDecimalId(activeInsights.kpis.avgQuotaPerFormation, 2)} / formasi
              </span>
            )}
          </div>
          <div className="fi-kpi-cell">
            <span className="fi-kpi-label">Instansi</span>
            <strong className="fi-num">{formatCompactId(kpiAgencies)}</strong>
            {activeInsights && (
              <span className="fi-kpi-sub">{formatCompactId(activeInsights.kpis.totalJobs)} jabatan</span>
            )}
          </div>
          <div className="fi-kpi-cell fi-kpi-salary">
            <span className="fi-kpi-label">Rerata gaji</span>
            <strong className="fi-num">
              {activeInsights?.kpis.avgSalaryMin && activeInsights?.kpis.avgSalaryMax
                ? `${formatMillionsRupiah(activeInsights.kpis.avgSalaryMin)} s.d. ${formatMillionsRupiah(activeInsights.kpis.avgSalaryMax)}`
                : 'Belum dicantumkan'}
            </strong>
            {activeInsights?.kpis.maxSalary && (
              <span className="fi-kpi-sub">Tertinggi {formatMillionsRupiah(activeInsights.kpis.maxSalary)}</span>
            )}
          </div>
          <div className="fi-kpi-cell fi-kpi-saved">
            <span className="fi-kpi-label">Disimpan</span>
            <strong className="fi-num">{bookmarkedFormationIds.length}</strong>
            <span className="fi-kpi-sub">Incaranmu</span>
          </div>
        </div>

        {/* 2 Tab Utama: Ringkasan Data & Daftar Formasi */}
        <div className="fi-tabs-bar">
          <div className="segmented-group fi-main-tabs" role="tablist" aria-label="Tampilan halaman formasi">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'insights'}
              className={`segmented-btn ${activeTab === 'insights' ? 'active' : ''}`}
              onClick={() => setActiveTab('insights')}
            >
              Ringkasan data
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'catalog'}
              className={`segmented-btn ${activeTab === 'catalog' ? 'active' : ''}`}
              onClick={() => setActiveTab('catalog')}
            >
              Daftar formasi ({formatCompactId(kpiFormations)})
            </button>
          </div>
        </div>

        {/* Redesigned Filter Panel untuk Daftar Formasi */}
        {activeTab === 'catalog' && (
          <div className="fi-filter-panel">
            <div className="fi-filter-search-row">
              <label htmlFor="fi-catalog-search" className="fi-sr-only">
                Cari formasi berdasarkan jabatan, instansi, lokasi, atau jurusan
              </label>
              <input
                id="fi-catalog-search"
                type="search"
                className="form-input fi-search-input"
                placeholder="Cari jabatan, instansi, lokasi, atau jurusan"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className={`btn btn-sm fi-touch-btn fi-mobile-filter-toggle ${mobileFiltersOpen || activeFilterChips.length > 0 ? 'btn-primary' : 'btn-ghost'}`}
                aria-expanded={mobileFiltersOpen}
                onClick={() => setMobileFiltersOpen((v) => !v)}
              >
                Filter{activeFilterChips.length > 0 ? ` (${activeFilterChips.length})` : ''}
              </button>
              {hasAnyFilter && (
                <button type="button" className="btn btn-ghost btn-sm fi-touch-btn" onClick={resetFilters}>
                  Reset
                </button>
              )}
            </div>

            <div className={`fi-filter-drawer ${mobileFiltersOpen ? 'open' : ''}`}>
              <div className="fi-filter-grid">
                <div className="fi-field">
                  <label htmlFor="fi-f-edu">Jenjang</label>
                  <select
                    id="fi-f-edu"
                    className="form-input fi-select"
                    value={eduFilter}
                    onChange={(e) => setEduFilter(e.target.value)}
                  >
                    <option value="">Semua jenjang</option>
                    {(['SLTA', 'D-III', 'D-IV / S-1', 'Profesi', 'S-2', 'S-3'] as EducationLevel[]).map((ed) => (
                      <option key={ed} value={ed}>
                        {ed}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fi-field">
                  <label htmlFor="fi-f-agency">Instansi</label>
                  <select
                    id="fi-f-agency"
                    className="form-input fi-select"
                    value={agencyFilter}
                    onChange={(e) => setAgencyFilter(e.target.value)}
                  >
                    <option value="">Semua instansi ({datasetBundle?.agencies.length ?? 0})</option>
                    {(datasetBundle?.agencies ?? []).map((ag) => (
                      <option key={ag.name} value={ag.name}>
                        {ag.name} ({ag.count.toLocaleString('id-ID')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fi-field">
                  <label htmlFor="fi-f-tier">Tingkat peluang</label>
                  <select
                    id="fi-f-tier"
                    className="form-input fi-select"
                    value={tierFilter}
                    onChange={(e) => setTierFilter(e.target.value as '' | OpportunityTier)}
                  >
                    <option value="">Semua tingkat</option>
                    <option value="PELUANG_TINGGI">Peluang tinggi (70-100)</option>
                    <option value="SEDANG">Sedang (45-69)</option>
                    <option value="KETAT">Ketat (25-44)</option>
                    <option value="SANGAT_KETAT">Sangat ketat (0-24)</option>
                  </select>
                </div>

                <div className="fi-field">
                  <label htmlFor="fi-f-type">Jenis formasi</label>
                  <select
                    id="fi-f-type"
                    className="form-input fi-select"
                    value={formationTypeFilter}
                    onChange={(e) => setFormationTypeFilter(e.target.value)}
                  >
                    <option value="">Semua jenis</option>
                    {(datasetBundle?.formationTypes ?? []).map((ft) => (
                      <option key={ft.name} value={ft.name}>
                        {ft.name} ({ft.count.toLocaleString('id-ID')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fi-field">
                  <label htmlFor="fi-f-sort">Urutkan</label>
                  <select
                    id="fi-f-sort"
                    className="form-input fi-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  >
                    <option value="relevant">Bawaan</option>
                    {bknBundle && <option value="bkn_ratio_asc">Persaingan BKN terendah</option>}
                    <option value="ratio_desc">Rasio kursi/prodi terbesar</option>
                    <option value="opportunity_desc">Skor peluang tertinggi</option>
                    <option value="majors_asc">Pesaing jurusan tersedikit</option>
                    <option value="salary_desc">Gaji tertinggi</option>
                    <option value="quota_desc">Kursi terbanyak</option>
                    <option value="age_desc">Batas usia tertinggi</option>
                  </select>
                </div>
              </div>

              <div className="fi-toggle-chip-row" role="group" aria-label="Saringan cepat">
                <button
                  type="button"
                  className={`fi-toggle-chip ${onlySalary ? 'active' : ''}`}
                  aria-pressed={onlySalary}
                  onClick={() => setOnlySalary((v) => !v)}
                >
                  Ada kisaran gaji
                </button>
                <button
                  type="button"
                  className={`fi-toggle-chip ${butuhStrOnly ? 'active' : ''}`}
                  aria-pressed={butuhStrOnly}
                  onClick={() => {
                    setButuhStrOnly((v) => !v);
                    if (!butuhStrOnly) setNoStrOnly(false);
                  }}
                >
                  Wajib STR
                </button>
                <button
                  type="button"
                  className={`fi-toggle-chip ${noStrOnly ? 'active' : ''}`}
                  aria-pressed={noStrOnly}
                  onClick={() => {
                    setNoStrOnly((v) => !v);
                    if (!noStrOnly) setButuhStrOnly(false);
                  }}
                >
                  Tanpa STR
                </button>
                <button
                  type="button"
                  className={`fi-toggle-chip ${noToeflOnly ? 'active' : ''}`}
                  aria-pressed={noToeflOnly}
                  onClick={() => setNoToeflOnly((v) => !v)}
                >
                  Tanpa TOEFL
                </button>
                <button
                  type="button"
                  className={`fi-toggle-chip ${disabilityOnly ? 'active' : ''}`}
                  aria-pressed={disabilityOnly}
                  onClick={() => setDisabilityOnly((v) => !v)}
                >
                  Ramah disabilitas
                </button>
                <button
                  type="button"
                  className={`fi-toggle-chip ${bookmarkedOnly ? 'active' : ''}`}
                  aria-pressed={bookmarkedOnly}
                  onClick={() => setBookmarkedOnly((v) => !v)}
                >
                  Disimpan ({bookmarkedFormationIds.length})
                </button>
              </div>
            </div>

            {activeFilterChips.length > 0 && (
              <div className="fi-active-chips" aria-label="Saringan yang aktif">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="fi-active-chip"
                    onClick={chip.onClear}
                    aria-label={`Hapus saringan ${chip.label}`}
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </header>

      {targetToast && (
        <div className="ledger-panel fi-toast" role="status">
          {targetToast}
        </div>
      )}

      {/* Panel Infografis & Persaingan Pelamar BKN (Event Utama CPNS 2026) */}
      {bknBundle && (activeEventMeta?.isPrimary ?? selectedEventId === DEFAULT_EVENT_ID) && (
        <BknApplicantsPanel
          bundle={bknBundle}
          defaultOpen={activeTab === 'insights'}
          onSelectAgency={(agencyName) => {
            const targetKey = normalizeAgencyKey(agencyName);
            const matchedCatalogAgency =
              datasetBundle?.agencies.find(
                (ag) =>
                  normalizeAgencyKey(ag.name) === targetKey ||
                  normalizeAgencyKey(ag.name).includes(targetKey) ||
                  targetKey.includes(normalizeAgencyKey(ag.name))
              )?.name ?? agencyName;
            handleDrillDown({
              agency: matchedCatalogAgency,
              sortBy: 'opportunity_desc',
            });
          }}
        />
      )}

      {/* TAB 1: RINGKASAN DATA */}
      {activeTab === 'insights' && (
        <>
          {insightsLoading && !activeInsights ? (
            <section className="ledger-panel fi-state-box" role="status">
              <p className="fi-state-title">Memuat ringkasan formasi SSCASN 2026</p>
              <p className="fi-state-desc">Menyiapkan data instansi, jurusan, dan sebaran skor peluang.</p>
            </section>
          ) : insightsError && !activeInsights ? (
            <section className="ledger-panel fi-state-box" role="alert">
              <p className="fi-state-title">Gagal memuat berkas ringkasan formasi</p>
              <p className="fi-state-desc">
                Periksa koneksi lokal atau muat ulang halaman agar data ringkasan terbaca.
              </p>
              <div className="fi-state-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm fi-touch-btn"
                  onClick={() => void fetchInsights(true)}
                >
                  Coba muat ulang
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm fi-touch-btn"
                  onClick={() => setActiveTab('catalog')}
                >
                  Buka daftar formasi
                </button>
              </div>
            </section>
          ) : activeInsights ? (
            <FormasiInsightsPanel
              insights={activeInsights}
              catalogItems={datasetBundle?.items ?? []}
              catalogLoading={datasetLoading}
              bookmarkedIds={bookmarkSet}
              onToggleBookmark={onToggleBookmarkFormation}
              onInspectFormationById={handleInspectFormationById}
              onDrillDown={handleDrillDown}
            />
          ) : null}
        </>
      )}

      {/* TAB 2: DAFTAR FORMASI LENGKAP */}
      {activeTab === 'catalog' && (
        <section className="fi-stack" aria-label="Daftar formasi SSCASN">
          <div className="fi-catalog-meta-bar">
            <div className="fi-catalog-count fi-num">
              {datasetLoading ? (
                <span>Memuat seluruh {formatCompactId(kpiFormations)} formasi...</span>
              ) : datasetError ? (
                <span>Data daftar formasi gagal dimuat.</span>
              ) : (
                <>
                  Menampilkan <strong>{formatCompactId(filteredItems.length)}</strong> dari{' '}
                  <strong>{formatCompactId(datasetBundle?.totalFormations ?? 0)}</strong> formasi (halaman {page} dari{' '}
                  {totalPages})
                </>
              )}
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm fi-touch-btn"
              onClick={() => setActiveTab('insights')}
            >
              ← Ringkasan data
            </button>
          </div>

          {datasetLoading && pageItems.length === 0 ? (
            <div className="ledger-panel fi-state-box" role="status">
              <p className="fi-state-title">Memuat daftar formasi</p>
              <p className="fi-state-desc">Mengambil data formasi dan syarat administrasi untuk event terpilih.</p>
            </div>
          ) : datasetError && pageItems.length === 0 ? (
            <div className="ledger-panel fi-state-box" role="alert">
              <p className="fi-state-title">Daftar formasi tidak dapat dimuat</p>
              <p className="fi-state-desc">Berkas JSON formasi gagal dibaca. Coba muat ulang di bawah.</p>
              <div className="fi-state-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm fi-touch-btn"
                  onClick={() => void fetchCatalog(activeDatasetUrl, true)}
                >
                  Muat ulang daftar
                </button>
              </div>
            </div>
          ) : pageItems.length === 0 ? (
            <div className="ledger-panel fi-state-box">
              <p className="fi-state-title">Tidak ada formasi yang cocok</p>
              <p className="fi-state-desc">
                Kombinasi kata kunci atau saringan saat ini terlalu sempit. Hapus sebagian filter untuk melihat hasil
                lainnya.
              </p>
              <div className="fi-state-actions">
                <button type="button" className="btn btn-primary btn-sm fi-touch-btn" onClick={resetFilters}>
                  Tampilkan semua formasi
                </button>
              </div>
            </div>
          ) : (
            <div className="fi-catalog-grid">
              {pageItems.map((item) => {
                const tMeta = OPPORTUNITY_TIER_META[item.opportunityTier];
                const isSaved = bookmarkSet.has(item.id);
                const seatRatio = getFormationSeatRatio(item);
                const isExclusive = item.competingMajorsCount <= 3;
                const agencyBkn = findAgencyBknStat(bknAgencyLookup, item.instansi);
                const bknMeta = agencyBkn ? BKN_TIER_META[agencyBkn.tier] : null;
                return (
                  <article key={item.id} className="ledger-panel fi-card">
                    <div className="fi-card-badges">
                      <span className="tag tag-blue">{item.pengadaan}</span>
                      <span className="tag">{item.jenisFormasi}</span>
                      <span className={`tag ${tMeta.tagClass}`}>
                        {tMeta.label} · {item.opportunityScore}
                      </span>
                      {agencyBkn && bknMeta && (
                        <span className={`tag tag-${bknMeta.tone} mono`}>
                          Instansi {formatBknRatio(agencyBkn.ratio)}× · {bknMeta.shortLabel}
                        </span>
                      )}
                      {isExclusive && <span className="tag tag-pass">Eksklusif</span>}
                      {item.butuhStr && <span className="tag">Wajib STR</span>}
                    </div>

                    <h3 className="fi-card-title">{item.jabatan}</h3>
                    <div className="fi-card-agency">{item.instansi}</div>
                    <div className="fi-card-unit">{item.unitKerja}</div>

                    <div className="fi-card-metrics fi-num">
                      <div>
                        <span>Alokasi / SKB</span>
                        <strong>
                          {formatCompactId(item.alokasi)} / {formatCompactId(item.alokasi * 3)}
                        </strong>
                      </div>
                      <div>
                        <span>Rasio / pesaing</span>
                        <strong>
                          {formatDecimalId(seatRatio, 1)}/prodi · {item.competingMajorsCount} prodi
                        </strong>
                      </div>
                      <div>
                        <span>Kisaran gaji</span>
                        <strong>
                          {item.gajiMin || item.gajiMax
                            ? `${formatMillionsRupiah(item.gajiMin)} s.d. ${formatMillionsRupiah(item.gajiMax)}`
                            : 'Belum dicantumkan'}
                        </strong>
                      </div>
                      <div>
                        <span>{item.submitBkn !== null ? 'Submit BKN' : 'Persaingan BKN'}</span>
                        <strong>
                          {item.submitBkn !== null
                            ? `${formatCompactId(item.submitBkn)} (1:${Math.max(1, Math.round(item.submitBkn / item.alokasi))})`
                            : agencyBkn
                              ? `${formatBknRatio(agencyBkn.ratio)}×/kursi (${agencyBkn.shortName})`
                              : 'Belum dirilis'}
                        </strong>
                      </div>
                    </div>

                    <div className="fi-card-edu">
                      <strong>{item.jenjang}:</strong>{' '}
                      {item.pendidikan.length > 115 ? `${item.pendidikan.slice(0, 112)}...` : item.pendidikan}
                    </div>

                    <div className="fi-card-actions">
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm fi-touch-btn"
                        onClick={() => setDetailRecord(item)}
                      >
                        Lihat rincian
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm fi-touch-btn ${isSaved ? 'btn-lime' : 'btn-ghost'}`}
                        onClick={() => onToggleBookmarkFormation(item.id)}
                      >
                        {isSaved ? 'Tersimpan' : 'Simpan'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="fi-pagination" aria-label="Navigasi halaman daftar formasi">
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                disabled={page <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                ← Sebelumnya
              </button>
              <span className="fi-num fi-page-indicator">
                Halaman {page} / {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                disabled={page >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                Berikutnya →
              </button>
            </nav>
          )}
        </section>
      )}

      {/* Modal Detail Formasi (closable via button, backdrop, or Escape key) */}
      {detailRecord && (
        <div
          className="lu-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailRecord(null);
          }}
        >
          <div className="lu-modal-card" role="dialog" aria-modal="true" aria-labelledby="fi-modal-title">
            <div className="lu-modal-head fi-modal-head">
              <div className="fi-modal-head-copy">
                <div className="fi-card-badges" style={{ marginBottom: '8px' }}>
                  <span className="tag tag-blue">{detailRecord.pengadaan}</span>
                  <span className="tag">{detailRecord.jenisFormasi}</span>
                  <span className="tag">{detailRecord.jenjang}</span>
                  <span className={`tag ${OPPORTUNITY_TIER_META[detailRecord.opportunityTier].tagClass}`}>
                    {OPPORTUNITY_TIER_META[detailRecord.opportunityTier].label} · {detailRecord.opportunityScore}
                  </span>
                </div>
                <h2 id="fi-modal-title" style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>
                  {detailRecord.jabatan}
                </h2>
                <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', margin: '4px 0 0' }}>
                  {detailRecord.instansi} · {detailRecord.unitKerja}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost fi-modal-close-btn"
                aria-label="Tutup rincian formasi"
                title="Tutup"
                onClick={() => setDetailRecord(null)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="formasi-metrics-grid fi-num" style={{ marginBottom: '12px' }}>
              <div>
                <span className="formasi-metric-label">Alokasi / batas SKB</span>
                <strong>
                  {formatCompactId(detailRecord.alokasi)} / {formatCompactId(detailRecord.alokasi * 3)}
                </strong>
              </div>
              <div>
                <span className="formasi-metric-label">Pesaing jurusan</span>
                <strong>{detailRecord.competingMajorsCount} jurusan</strong>
              </div>
              <div>
                <span className="formasi-metric-label">Batas usia</span>
                <strong>
                  {detailRecord.usiaMin} s.d. {detailRecord.usiaMax} tahun
                </strong>
              </div>
              <div>
                <span className="formasi-metric-label">Submit BKN</span>
                <strong>
                  {detailRecord.submitBkn !== null
                    ? `${formatCompactId(detailRecord.submitBkn)} pelamar`
                    : 'Belum dirilis'}
                </strong>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <span className="formasi-metric-label">Kisaran penghasilan</span>
                <strong>
                  {detailRecord.gajiMin || detailRecord.gajiMax
                    ? `${formatRupiahShort(detailRecord.gajiMin)} s.d. ${formatRupiahShort(detailRecord.gajiMax)}`
                    : 'Belum dicantumkan instansi'}
                </strong>
              </div>
            </div>

            <div style={{ fontSize: '13.5px', marginBottom: '12px', lineHeight: 1.55 }}>
              <strong>Kualifikasi pendidikan ({detailRecord.competingMajorsCount} jurusan):</strong>{' '}
              {detailRecord.pendidikan}
            </div>

            {detailRecord.syarat && detailRecord.syarat.length > 0 && (
              <>
                <div style={{ fontSize: '13.5px', fontWeight: 600, marginBottom: '6px' }}>
                  Persyaratan administrasi ({detailRecord.syarat.length} dokumen)
                </div>
                <ul className="lu-briefing-list">
                  {detailRecord.syarat.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </>
            )}

            <div className="lu-modal-actions">
              <button
                type="button"
                className={`btn btn-sm fi-touch-btn ${bookmarkSet.has(detailRecord.id) ? 'btn-lime' : 'btn-ghost'}`}
                onClick={() => onToggleBookmarkFormation(detailRecord.id)}
              >
                {bookmarkSet.has(detailRecord.id) ? 'Tersimpan di incaran' : 'Simpan incaran'}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                onClick={() => {
                  handleSetAsTarget(detailRecord);
                  setDetailRecord(null);
                }}
              >
                Jadikan target SKD
              </button>
              <a
                href={detailRecord.linkSscasn ?? 'https://sscasn.bkn.go.id/daftar-formasi/'}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm fi-touch-btn"
                style={{ textDecoration: 'none' }}
              >
                Buka portal SSCASN
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tautan lanjutan */}
      <section className="ledger-panel fi-footer-cta">
        <div>
          <h2 className="fi-h2">Siap lanjut ke persiapan ujian?</h2>
          <p className="fi-subtitle">
            Cek jadwal resmi pendaftaran BKN atau ukur kemampuan awalmu lewat tryout SKD.
          </p>
        </div>
        <div className="fi-footer-cta-actions">
          <button type="button" className="btn btn-ghost btn-sm fi-touch-btn" onClick={onGoTimeline}>
            Lihat jadwal 2026
          </button>
          <button type="button" className="btn btn-ghost btn-sm fi-touch-btn" onClick={onGoBlog}>
            Baca panduan
          </button>
          <button
            type="button"
            className={`btn btn-sm fi-touch-btn ${!isVip && hasUsedFreeTryout ? 'btn-locked' : 'btn-primary'}`}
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
