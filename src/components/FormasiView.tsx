import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getAgencyCategory,
  getAgencyMeta,
  getAgencyShortLabel,
  type AgencyCategory,
} from '../data/agencyIcons';
import { CPNS_2026_FORMATIONS, type EducationLevel } from '../data/cpnsFormations';
import type { CloudUser } from '../services/cloudAuth';
import { isVipMember } from '../utils/accessControl';
import {
  BKN_TIER_META,
  buildBknAgencyLookup,
  buildBknRatioMap,
  enrichBknAgencyRows,
  findAgencyBknStat,
  formatBknInt,
  formatBknRatio,
  loadBknApplicantStats,
  normalizeAgencyKey,
  type BknStatsBundle,
} from '../utils/bknApplicantStats';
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
  extractMajorOptions,
  filterAndSortSscasnFormations,
  formatRupiahShort,
  formatSscasnDisplayLabel,
  getMajorDensityTier,
  loadSscasnStaticDataset,
  splitUniqueMajors,
  type OpportunityTier,
  type SscasnDatasetBundle,
  type SscasnFormationRecord,
} from '../utils/sscasnFormationLoader';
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
const APPLICANT_AGES = Array.from({ length: 18 }, (_, i) => 18 + i); // 18..35

function formatFormationTypeLabel(raw: string): string {
  const s = (raw || 'UMUM').trim().toLowerCase();
  if (s === 'umum') return 'Umum';
  return s.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function parseSyaratItem(raw: string): { text: string; level: 'wajib' | 'opsional' | null } {
  const trimmed = raw.trim();
  if (/^\[Wajib\]/i.test(trimmed)) {
    return { text: trimmed.replace(/^\[Wajib\]\s*/i, ''), level: 'wajib' };
  }
  if (/^\[Opsional\]/i.test(trimmed)) {
    return { text: trimmed.replace(/^\[Opsional\]\s*/i, ''), level: 'opsional' };
  }
  return { text: trimmed, level: null };
}

function formatCompactSalaryRange(min: number | null, max: number | null): string {
  if (!min && !max) return 'Belum dicantumkan';
  const fmtJt = (v: number) => `${(v / 1_000_000).toFixed(1).replace('.', ',')} jt`;
  if (min && max) return `Rp ${fmtJt(min)} - ${fmtJt(max)}`;
  return `Rp ${fmtJt(min ?? max ?? 0)}`;
}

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

  // Insights & Dataset State
  const [insightsBundle, setInsightsBundle] = useState<SscasnInsightsBundle | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(true);
  const [insightsError, setInsightsError] = useState(false);

  const [datasetBundle, setDatasetBundle] = useState<SscasnDatasetBundle | null>(null);
  const [datasetLoading, setDatasetLoading] = useState(true);
  const [datasetError, setDatasetError] = useState(false);
  const [bknBundle, setBknBundle] = useState<BknStatsBundle | null>(null);

  // Catalog Filters
  const [query, setQuery] = useState(initialQuery);
  const [majorSearchInput, setMajorSearchInput] = useState('');
  const [majorDropdownOpen, setMajorDropdownOpen] = useState(false);
  const [majorActiveIndex, setMajorActiveIndex] = useState(-1);
  const [exactMajorFilter, setExactMajorFilter] = useState<string>('');
  const [eduFilter, setEduFilter] = useState<string>(initialEducationLevel);
  const [agencyFilter, setAgencyFilter] = useState<string>('');
  const [agencyCategoryFilter, setAgencyCategoryFilter] = useState<'' | AgencyCategory>('');
  const [formationTypeFilter, setFormationTypeFilter] = useState<string>('');
  const [tierFilter, setTierFilter] = useState<'' | OpportunityTier>('');
  const [applicantAgeFilter, setApplicantAgeFilter] = useState<number | null>(null);
  const [provinceFilter, setProvinceFilter] = useState<string>('');
  const [locationQuery, setLocationQuery] = useState<string>('');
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
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [targetToast, setTargetToast] = useState<string | null>(null);
  const [detailRecord, setDetailRecord] = useState<SscasnFormationRecord | null>(null);

  const topRef = useRef<HTMLDivElement | null>(null);
  const majorBoxRef = useRef<HTMLDivElement | null>(null);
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

  // Close major autocomplete dropdown on outside click
  useEffect(() => {
    if (!majorDropdownOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (majorBoxRef.current && !majorBoxRef.current.contains(e.target as Node)) {
        setMajorDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [majorDropdownOpen]);

  // Close modal/sheet on Escape key & lock body scroll on mobile sheet
  useEffect(() => {
    if (!detailRecord) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailRecord(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailRecord]);

  useEffect(() => {
    setPage(1);
  }, [
    selectedEventId,
    query,
    exactMajorFilter,
    eduFilter,
    agencyFilter,
    agencyCategoryFilter,
    formationTypeFilter,
    tierFilter,
    applicantAgeFilter,
    provinceFilter,
    locationQuery,
    sortBy,
    onlySalary,
    disabilityOnly,
    butuhStrOnly,
    noStrOnly,
    noToeflOnly,
    bookmarkedOnly,
  ]);

  // Precomputed sorted list of all real majors in active dataset for Education-First picker
  const allMajorOptions = useMemo(() => {
    if (!datasetBundle) return [];
    return extractMajorOptions(datasetBundle.items);
  }, [datasetBundle]);

  const matchingMajorOptions = useMemo(() => {
    const q = majorSearchInput.trim().toLowerCase();
    if (!q) return allMajorOptions.slice(0, 14);
    const tokens = q.split(/\s+/).filter(Boolean);
    return allMajorOptions
      .filter((m) => {
        const low = m.name.toLowerCase();
        return tokens.every((t) => low.includes(t));
      })
      .slice(0, 18);
  }, [allMajorOptions, majorSearchInput]);

  // Agency quick-pick strip items (sorted cleanly with icons & live BKN ratio)
  const agencyStripItems = useMemo(() => {
    const list = datasetBundle?.agencies ?? [];
    return list.map((ag) => {
      const meta = getAgencyMeta(ag.name);
      const bkn = findAgencyBknStat(bknAgencyLookup, ag.name);
      return {
        name: ag.name,
        shortName: meta?.shortName ?? getAgencyShortLabel(ag.name),
        iconUrl: meta?.iconUrl ?? null,
        count: ag.count,
        bknRatio: bkn?.ratio ?? null,
        bknTier: bkn?.tier ?? null,
      };
    });
  }, [datasetBundle, bknAgencyLookup]);

  const filteredItems = useMemo(() => {
    if (!datasetBundle) return [];
    return filterAndSortSscasnFormations(datasetBundle.items, {
      query,
      exactMajor: exactMajorFilter,
      educationLevel: eduFilter,
      agency: agencyFilter,
      agencyCategory: agencyCategoryFilter,
      formationType: formationTypeFilter,
      opportunityTier: tierFilter,
      applicantAge: applicantAgeFilter,
      province: provinceFilter,
      locationQuery,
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
    agencyCategoryFilter,
    formationTypeFilter,
    tierFilter,
    applicantAgeFilter,
    provinceFilter,
    locationQuery,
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

  const filteredTotalQuota = useMemo(
    () => filteredItems.reduce((sum, item) => sum + item.alokasi, 0),
    [filteredItems]
  );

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
        label: `Jurusan: ${formatSscasnDisplayLabel(exactMajorFilter)}`,
        onClear: () => {
          setExactMajorFilter('');
          setMajorSearchInput('');
          setMajorActiveIndex(-1);
        },
      });
    }
    if (eduFilter) chips.push({ key: 'edu', label: `Jenjang: ${eduFilter}`, onClear: () => setEduFilter('') });
    if (agencyFilter) {
      chips.push({
        key: 'agency',
        label: getAgencyShortLabel(agencyFilter),
        onClear: () => setAgencyFilter(''),
      });
    }
    if (agencyCategoryFilter) {
      chips.push({
        key: 'agencyCat',
        label: agencyCategoryFilter === 'kementerian' ? 'Kementerian Pusat' : 'Lembaga / LPNK',
        onClear: () => setAgencyCategoryFilter(''),
      });
    }
    if (applicantAgeFilter !== null) {
      chips.push({
        key: 'age',
        label: `Usia: ${applicantAgeFilter} thn`,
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
    if (locationQuery.trim()) {
      chips.push({
        key: 'loc',
        label: `Lokasi: ${locationQuery.trim()}`,
        onClear: () => setLocationQuery(''),
      });
    }
    if (tierFilter) {
      chips.push({
        key: 'tier',
        label: `Peluang: ${OPPORTUNITY_TIER_META[tierFilter].label}`,
        onClear: () => setTierFilter(''),
      });
    }
    if (formationTypeFilter) {
      chips.push({
        key: 'type',
        label: `Jalur: ${formatFormationTypeLabel(formationTypeFilter)}`,
        onClear: () => setFormationTypeFilter(''),
      });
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
    agencyFilter,
    agencyCategoryFilter,
    applicantAgeFilter,
    provinceFilter,
    locationQuery,
    tierFilter,
    formationTypeFilter,
    onlySalary,
    butuhStrOnly,
    noStrOnly,
    noToeflOnly,
    disabilityOnly,
    bookmarkedOnly,
  ]);

  const advancedActiveCount = useMemo(() => {
    let n = 0;
    if (query.trim()) n += 1;
    if (eduFilter) n += 1;
    if (agencyFilter) n += 1;
    if (agencyCategoryFilter) n += 1;
    if (formationTypeFilter) n += 1;
    if (tierFilter) n += 1;
    if (applicantAgeFilter !== null) n += 1;
    if (provinceFilter || locationQuery.trim()) n += 1;
    if (onlySalary) n += 1;
    if (disabilityOnly) n += 1;
    if (butuhStrOnly || noStrOnly) n += 1;
    if (noToeflOnly) n += 1;
    if (bookmarkedOnly) n += 1;
    return n;
  }, [
    query,
    eduFilter,
    agencyFilter,
    agencyCategoryFilter,
    formationTypeFilter,
    tierFilter,
    applicantAgeFilter,
    provinceFilter,
    locationQuery,
    onlySalary,
    disabilityOnly,
    butuhStrOnly,
    noStrOnly,
    noToeflOnly,
    bookmarkedOnly,
  ]);

  const hasAnyFilter = Boolean(query.trim() || activeFilterChips.length > 0 || sortBy !== 'relevant');

  const resetFilters = () => {
    setQuery('');
    setMajorSearchInput('');
    setExactMajorFilter('');
    setEduFilter('');
    setAgencyFilter('');
    setAgencyCategoryFilter('');
    setFormationTypeFilter('');
    setTierFilter('');
    setApplicantAgeFilter(null);
    setProvinceFilter('');
    setLocationQuery('');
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
    setMajorSearchInput(params.exactMajor ? formatSscasnDisplayLabel(params.exactMajor) : '');
    setMajorActiveIndex(-1);
    setAgencyFilter(params.agency ?? '');
    setAgencyCategoryFilter('');
    setEduFilter(params.educationLevel ?? '');
    setFormationTypeFilter(params.formationType ?? '');
    setTierFilter(params.opportunityTier ?? '');
    setApplicantAgeFilter(params.applicantAge ?? null);
    setProvinceFilter(params.province ?? '');
    setLocationQuery('');
    setButuhStrOnly(Boolean(params.butuhStrOnly));
    setNoStrOnly(Boolean(params.noStrOnly));
    setNoToeflOnly(Boolean(params.noToeflOnly));
    setDisabilityOnly(Boolean(params.disabilityOnly));
    setOnlySalary(false);
    setBookmarkedOnly(false);
    setSortBy(params.sortBy ?? 'opportunity_desc');
    setAdvancedFiltersOpen(false);
    setActiveTab('catalog');
    setPage(1);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuickAgencyPick = (agencyName: string) => {
    if (agencyFilter === agencyName && activeTab === 'catalog') {
      setAgencyFilter('');
      return;
    }
    setAgencyFilter(agencyName);
    setAgencyCategoryFilter('');
    setActiveTab('catalog');
    setPage(1);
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
      `Target "${rec.jabatan}" di ${getAgencyShortLabel(rec.instansi)} tersimpan. Saran skor SKD minimal ${report.recommendedSkdTotal}.`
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

  const pageStart = filteredItems.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const pageEnd = Math.min(filteredItems.length, page * PAGE_SIZE);

  const detailAgencyMeta = detailRecord ? getAgencyMeta(detailRecord.instansi) : null;
  const detailBknStat = detailRecord ? findAgencyBknStat(bknAgencyLookup, detailRecord.instansi) : null;
  const detailMajors = detailRecord ? splitUniqueMajors(detailRecord.pendidikan) : [];

  return (
    <div ref={topRef} className="fi-page-root">
      {/* Header + Event Switcher + KPI Berkontras + Strip 22 Instansi + 2 Tab Utama */}
      <header className={`ledger-panel fi-hero-panel ${activeTab === 'catalog' ? 'fi-hero-catalog' : ''}`}>
        <div className="fi-hero-top">
          <div className="fi-hero-copy">
            <h1 className="fi-h1">Formasi &amp; Keketatan CPNS 2026</h1>
            {updatedLabel && <p className="fi-hero-meta">Sinkron portal SSCASN BKN · Diperbarui {updatedLabel}</p>}
            <p className="fi-hero-desc">
              Saring peluang lolos berdasarkan jurusan ijazah, usia, lokasi penempatan, kisaran gaji, dan keketatan pelamar BKN.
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

        {/* Event Switcher */}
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

        {/* Mobile Compact Sync Bar (Menghemat tinggi layar pertama di <= 640px) */}
        <div className="fi-mobile-sync-bar" aria-label="Ringkasan data seleksi">
          <div className="fi-mobile-sync-main">
            <span className="fi-sync-dot" aria-hidden="true" />
            <span className="fi-num">
              <strong>{formatCompactId(kpiAgencies)}</strong> instansi ·{' '}
              <strong>{formatCompactId(kpiFormations)}</strong> formasi ·{' '}
              <strong>{formatCompactId(kpiQuota)}</strong> kursi
            </span>
          </div>
          <div className="fi-mobile-sync-sub">
            <span className="fi-num">
              Gaji:{' '}
              {activeInsights?.kpis.avgSalaryMin && activeInsights?.kpis.avgSalaryMax
                ? `${formatMillionsRupiah(activeInsights.kpis.avgSalaryMin)} - ${formatMillionsRupiah(activeInsights.kpis.avgSalaryMax)}`
                : 'Belum dicantumkan'}
            </span>
            <button
              type="button"
              className={`fi-mobile-saved-pill ${bookmarkedFormationIds.length > 0 ? 'has-saved' : ''}`}
              onClick={() => {
                setBookmarkedOnly(true);
                setActiveTab('catalog');
              }}
            >
              Disimpan: <strong className="fi-num">{bookmarkedFormationIds.length}</strong>
            </button>
          </div>
        </div>

        {/* Desktop & Tablet KPI Strip Berkontras (Selaras LokaUji Ink / Cobalt / Paper / Lime) */}
        <div className="fi-kpi-strip">
          <div className="fi-kpi-cell fi-kpi-lead">
            <span className="fi-kpi-label">Total kursi CPNS</span>
            <strong className="fi-num">{formatCompactId(kpiQuota)}</strong>
            {activeInsights && (
              <span className="fi-kpi-sub">
                Rerata {formatDecimalId(activeInsights.kpis.avgQuotaPerFormation, 2)} kursi / formasi
              </span>
            )}
          </div>

          <div className="fi-kpi-cell fi-kpi-cobalt">
            <span className="fi-kpi-label">Formasi dibuka</span>
            <strong className="fi-num">{formatCompactId(kpiFormations)}</strong>
            {diff && activeEventMeta?.isPrimary && (diff.addedCount > 0 || diff.modifiedCount > 0) ? (
              <span className="fi-kpi-sub">
                +{diff.addedCount} baru, {diff.modifiedCount} diperbarui
              </span>
            ) : (
              <span className="fi-kpi-sub">Terverifikasi SSCASN</span>
            )}
          </div>

          <div className="fi-kpi-cell fi-kpi-paper">
            <span className="fi-kpi-label">Instansi pusat</span>
            <strong className="fi-num">{formatCompactId(kpiAgencies)}</strong>
            {activeInsights && (
              <span className="fi-kpi-sub">{formatCompactId(activeInsights.kpis.totalJobs)} jenis jabatan</span>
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

          <button
            type="button"
            className={`fi-kpi-cell fi-kpi-saved ${bookmarkedFormationIds.length > 0 ? 'has-items' : ''}`}
            onClick={() => {
              setBookmarkedOnly(true);
              setActiveTab('catalog');
            }}
          >
            <span className="fi-kpi-label">Incaran tersimpan</span>
            <strong className="fi-num">{bookmarkedFormationIds.length}</strong>
            <span className="fi-kpi-sub">
              {bookmarkedFormationIds.length > 0 ? 'Buka daftar incaran' : 'Simpan dari katalog'}
            </span>
          </button>
        </div>

        {/* Strip Pintasan 22 Instansi dengan Ikon Resmi */}
        {agencyStripItems.length > 1 && (
          <div className="fi-agency-strip-wrap" role="region" aria-label="Pintasan filter instansi">
            <div className="fi-agency-strip-head">
              <span className="fi-agency-strip-title">
                Instansi {activeEventMeta?.isPrimary ? '2026' : ''} ({agencyStripItems.length})
              </span>
              {agencyFilter && (
                <button
                  type="button"
                  className="fi-agency-strip-clear"
                  onClick={() => setAgencyFilter('')}
                >
                  Tampilkan semua
                </button>
              )}
            </div>
            <div className="fi-agency-strip">
              <button
                type="button"
                className={`fi-agency-chip fi-agency-chip-all ${!agencyFilter && activeTab === 'catalog' ? 'active' : ''}`}
                onClick={() => {
                  setAgencyFilter('');
                  setActiveTab('catalog');
                }}
              >
                <span>Semua</span>
                <span className="fi-agency-chip-meta fi-num">{agencyStripItems.length}</span>
              </button>
              {agencyStripItems.map((ag) => {
                const isSelected = agencyFilter === ag.name;
                return (
                  <button
                    key={ag.name}
                    type="button"
                    className={`fi-agency-chip ${isSelected ? 'active' : ''}`}
                    aria-pressed={isSelected}
                    title={`${ag.name} (${formatCompactId(ag.count)} formasi)`}
                    onClick={() => handleQuickAgencyPick(ag.name)}
                  >
                    {ag.iconUrl ? (
                      <img
                        src={ag.iconUrl}
                        alt=""
                        width={22}
                        height={22}
                        className="fi-agency-chip-icon"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="fi-agency-chip-fallback" aria-hidden="true">
                        {ag.shortName.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <span className="fi-agency-chip-name">{ag.shortName}</span>
                    {ag.bknRatio !== null && (
                      <span
                        className={`fi-agency-chip-ratio fi-num ${ag.bknTier ? `tone-${BKN_TIER_META[ag.bknTier].tone}` : ''}`}
                      >
                        {formatBknRatio(ag.bknRatio)}×
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2 Tab Utama: Ringkasan Data (Default) & Daftar Formasi */}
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

        {/* Panel Filter "Jurusan Dulu" + Filter Lanjutan Progresif */}
        {activeTab === 'catalog' && (
          <div className="fi-filter-panel">
            <div className="fi-major-first-row">
              <div className="fi-major-picker" ref={majorBoxRef}>
                <label htmlFor="fi-major-input" className="fi-major-label">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                  <span>Pilih jurusan atau ijazah kamu dulu</span>
                </label>
                <div className="fi-major-input-wrap">
                  <svg
                    className="fi-major-search-ico"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    id="fi-major-input"
                    type="text"
                    role="combobox"
                    aria-expanded={majorDropdownOpen}
                    aria-controls="fi-major-listbox"
                    aria-autocomplete="list"
                    aria-activedescendant={
                      majorDropdownOpen && majorActiveIndex >= 0
                        ? `fi-major-opt-${majorActiveIndex}`
                        : undefined
                    }
                    className="form-input fi-major-input"
                    placeholder="Cari jurusan (mis. Hukum, Akuntansi, SLTA)"
                    value={majorSearchInput}
                    onFocus={() => setMajorDropdownOpen(true)}
                    onChange={(e) => {
                      const val = e.target.value;
                      setMajorSearchInput(val);
                      setMajorDropdownOpen(true);
                      setMajorActiveIndex(-1);
                      if (!val.trim()) {
                        setExactMajorFilter('');
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        if (!majorDropdownOpen) {
                          setMajorDropdownOpen(true);
                          setMajorActiveIndex(0);
                        } else if (matchingMajorOptions.length > 0) {
                          setMajorActiveIndex((idx) => (idx + 1) % matchingMajorOptions.length);
                        }
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        if (majorDropdownOpen && matchingMajorOptions.length > 0) {
                          setMajorActiveIndex((idx) =>
                            idx <= 0 ? matchingMajorOptions.length - 1 : idx - 1
                          );
                        }
                      } else if (e.key === 'Escape') {
                        setMajorDropdownOpen(false);
                        setMajorActiveIndex(-1);
                      } else if (e.key === 'Enter' && matchingMajorOptions.length > 0) {
                        e.preventDefault();
                        const picked =
                          matchingMajorOptions[majorActiveIndex >= 0 ? majorActiveIndex : 0] ??
                          matchingMajorOptions[0];
                        setExactMajorFilter(picked.name);
                        setMajorSearchInput(formatSscasnDisplayLabel(picked.name));
                        setMajorDropdownOpen(false);
                        setMajorActiveIndex(-1);
                      }
                    }}
                  />
                  {(majorSearchInput || exactMajorFilter) && (
                    <button
                      type="button"
                      className="fi-major-clear-btn"
                      aria-label="Hapus pilihan jurusan"
                      onClick={() => {
                        setMajorSearchInput('');
                        setExactMajorFilter('');
                        setMajorActiveIndex(-1);
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>

                {majorDropdownOpen && matchingMajorOptions.length > 0 && (
                  <ul id="fi-major-listbox" role="listbox" className="fi-major-dropdown">
                    {matchingMajorOptions.map((opt, idx) => {
                      const isPicked = exactMajorFilter.toUpperCase() === opt.name.toUpperCase();
                      const isHighlighted = idx === majorActiveIndex;
                      return (
                        <li
                          key={opt.name}
                          id={`fi-major-opt-${idx}`}
                          role="option"
                          aria-selected={isPicked || isHighlighted}
                        >
                          <button
                            type="button"
                            className={`fi-major-option ${isPicked ? 'active' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                            onMouseEnter={() => setMajorActiveIndex(idx)}
                            onClick={() => {
                              setExactMajorFilter(opt.name);
                              setMajorSearchInput(formatSscasnDisplayLabel(opt.name));
                              setMajorDropdownOpen(false);
                              setMajorActiveIndex(-1);
                            }}
                          >
                            <span className="fi-major-opt-name">{formatSscasnDisplayLabel(opt.name)}</span>
                            <span className="fi-major-opt-meta fi-num">
                              {formatCompactId(opt.count)} formasi · {formatCompactId(opt.quota)} kursi
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="fi-major-side-actions">
                <button
                  type="button"
                  className={`btn btn-sm fi-touch-btn fi-adv-toggle ${advancedFiltersOpen || advancedActiveCount > 0 ? 'btn-primary' : 'btn-ghost'}`}
                  aria-expanded={advancedFiltersOpen}
                  onClick={() => setAdvancedFiltersOpen((v) => !v)}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  <span>Filter lanjutan{advancedActiveCount > 0 ? ` (${advancedActiveCount})` : ''}</span>
                </button>
                {hasAnyFilter && (
                  <button type="button" className="btn btn-ghost btn-sm fi-touch-btn" onClick={resetFilters}>
                    Reset
                  </button>
                )}
              </div>
            </div>

            {advancedFiltersOpen && (
              <div className="fi-adv-panel">
                <div className="fi-filter-grid">
                  <div className="fi-field fi-field-wide">
                    <label htmlFor="fi-catalog-search">Nama jabatan atau kata kunci</label>
                    <input
                      id="fi-catalog-search"
                      type="search"
                      className="form-input fi-select"
                      placeholder="Mis. Auditor, Arsiparis, Pranata Komputer"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>

                  <div className="fi-field">
                    <label htmlFor="fi-f-agency">Instansi pemerintah</label>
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
                    <label htmlFor="fi-f-cat">Kategori instansi</label>
                    <select
                      id="fi-f-cat"
                      className="form-input fi-select"
                      value={agencyCategoryFilter}
                      onChange={(e) => setAgencyCategoryFilter(e.target.value as '' | AgencyCategory)}
                    >
                      <option value="">Semua kategori</option>
                      <option value="kementerian">Kementerian Pusat</option>
                      <option value="lembaga">Lembaga Negara / LPNK</option>
                    </select>
                  </div>

                  <div className="fi-field">
                    <label htmlFor="fi-f-loc">Lokasi atau penempatan</label>
                    <input
                      id="fi-f-loc"
                      type="search"
                      className="form-input fi-select"
                      placeholder="Mis. Jakarta, Jawa Tengah, Regional"
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                    />
                  </div>

                  <div className="fi-field">
                    <label htmlFor="fi-f-type">Jalur formasi</label>
                    <select
                      id="fi-f-type"
                      className="form-input fi-select"
                      value={formationTypeFilter}
                      onChange={(e) => setFormationTypeFilter(e.target.value)}
                    >
                      <option value="">Semua jalur</option>
                      {(datasetBundle?.formationTypes ?? []).map((ft) => (
                        <option key={ft.name} value={ft.name}>
                          {formatFormationTypeLabel(ft.name)} ({ft.count.toLocaleString('id-ID')})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="fi-field">
                    <label htmlFor="fi-f-age">Usia pelamar</label>
                    <select
                      id="fi-f-age"
                      className="form-input fi-select"
                      value={applicantAgeFilter ?? ''}
                      onChange={(e) => setApplicantAgeFilter(e.target.value ? Number(e.target.value) : null)}
                    >
                      <option value="">Semua usia</option>
                      {APPLICANT_AGES.map((a) => (
                        <option key={a} value={a}>
                          {a} tahun
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="fi-field">
                    <label htmlFor="fi-f-edu">Jenjang pendidikan</label>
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
            )}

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

      {/* TAB 1: RINGKASAN DATA (Default) */}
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
                Periksa koneksi atau muat ulang halaman agar data ringkasan terbaca.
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
                  Menampilkan <strong>{formatCompactId(pageStart)}-{formatCompactId(pageEnd)}</strong> dari{' '}
                  <strong>{formatCompactId(filteredItems.length)}</strong> formasi (
                  <strong>{formatCompactId(filteredTotalQuota)}</strong> kursi)
                </>
              )}
            </div>

            <div className="fi-catalog-sort-bar">
              <label htmlFor="fi-inline-sort" className="fi-inline-sort-label">
                Urutan
              </label>
              <select
                id="fi-inline-sort"
                className="form-input fi-inline-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="majors_asc">Saingan jurusan sedikit</option>
                {bknBundle && <option value="bkn_ratio_asc">Persaingan BKN terendah</option>}
                <option value="quota_desc">Kuota terbanyak</option>
                <option value="salary_desc">Gaji tertinggi</option>
                <option value="opportunity_desc">Skor peluang tertinggi</option>
                <option value="ratio_desc">Rasio kursi/prodi terbesar</option>
                <option value="relevant">Bawaan SSCASN</option>
              </select>
            </div>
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
                Kombinasi jurusan atau saringan saat ini terlalu sempit. Hapus sebagian filter untuk melihat hasil lainnya.
              </p>
              <div className="fi-state-actions">
                <button type="button" className="btn btn-primary btn-sm fi-touch-btn" onClick={resetFilters}>
                  Tampilkan semua formasi
                </button>
              </div>
            </div>
          ) : (
            <div className="fi-catalog-grid fi-catalog-grid-3">
              {pageItems.map((item) => {
                const isSaved = bookmarkSet.has(item.id);
                const agencyMeta = getAgencyMeta(item.instansi);
                const agencyCatLabel =
                  agencyMeta?.categoryLabel ??
                  (getAgencyCategory(item.instansi) === 'kementerian' ? 'Kementerian' : 'Lembaga');
                const agencyBkn = findAgencyBknStat(bknAgencyLookup, item.instansi);
                const bknMeta = agencyBkn ? BKN_TIER_META[agencyBkn.tier] : null;
                const majorsList = splitUniqueMajors(item.pendidikan);
                const majorDensity = getMajorDensityTier(item.competingMajorsCount);
                const previewMajors = majorsList
                  .slice(0, 3)
                  .map((m) => formatSscasnDisplayLabel(m))
                  .join(' / ');
                const remainingMajors = Math.max(0, majorsList.length - 3);

                return (
                  <article key={item.id} className="ledger-panel fi-card fi-card-v2">
                    {/* Baris atas tenang: maks 3 penanda */}
                    <div className="fi-card-top-row">
                      <div className="fi-card-top-tags">
                        <span className="fi-cat-pill">{agencyCatLabel}</span>
                        <span className="fi-jalur-pill">{formatFormationTypeLabel(item.jenisFormasi)}</span>
                      </div>
                      {agencyBkn && bknMeta ? (
                        <span className={`tag tag-${bknMeta.tone} fi-num fi-card-bkn-pill`}>
                          Instansi {formatBknRatio(agencyBkn.ratio)}×
                        </span>
                      ) : (
                        <span className="fi-card-year-meta">{item.pengadaan} 2026</span>
                      )}
                    </div>

                    {/* Instansi berikon + Jabatan + Lokasi */}
                    <div className="fi-card-identity">
                      <div className="fi-card-agency-row">
                        {agencyMeta?.iconUrl ? (
                          <img
                            src={agencyMeta.iconUrl}
                            alt=""
                            width={20}
                            height={20}
                            className="fi-card-emblem"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <span className="fi-card-emblem-fallback" aria-hidden="true">
                            {getAgencyShortLabel(item.instansi).slice(0, 2).toUpperCase()}
                          </span>
                        )}
                        <span className="fi-card-agency-name" title={item.instansi}>
                          {item.instansi}
                        </span>
                      </div>

                      <h3 className="fi-card-title">{formatSscasnDisplayLabel(item.jabatan)}</h3>

                      <div className="fi-card-unit-row" title={item.unitKerja}>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>{item.unitKerja}</span>
                      </div>
                    </div>

                    {/* Blok Jurusan Terdaftar + Indikator Kepadatan */}
                    <div className="fi-card-major-box">
                      <div className="fi-card-major-head">
                        <span className="fi-card-major-label">Jurusan terdaftar</span>
                        <span className={`fi-density-pill density-${majorDensity.tier} fi-num`}>
                          {item.competingMajorsCount} jurusan · {majorDensity.label}
                        </span>
                      </div>
                      <div className="fi-card-major-body">
                        <span className="fi-card-major-text">{previewMajors || item.jenjang}</span>
                        {remainingMajors > 0 && (
                          <button
                            type="button"
                            className="fi-more-majors-btn fi-num"
                            onClick={() => setDetailRecord(item)}
                          >
                            +{remainingMajors} jurusan lain
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Baris pemicu Rincian & Simpan */}
                    <div className="fi-card-trigger-row">
                      <button
                        type="button"
                        className="fi-detail-trigger-btn"
                        onClick={() => setDetailRecord(item)}
                      >
                        <span>Rincian &amp; syarat formasi</span>
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className={`fi-save-icon-btn ${isSaved ? 'is-saved' : ''}`}
                        aria-label={isSaved ? 'Hapus dari incaran tersimpan' : 'Simpan formasi incaran'}
                        aria-pressed={isSaved}
                        title={isSaved ? 'Tersimpan' : 'Simpan incaran'}
                        onClick={() => onToggleBookmarkFormation(item.id)}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill={isSaved ? 'currentColor' : 'none'}
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                        </svg>
                        <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
                      </button>
                    </div>

                    {/* Footer 3 kolom angka tabular */}
                    <div className="fi-card-footer-3 fi-num">
                      <div className="fi-cf-cell">
                        <span>Kuota</span>
                        <strong>{formatCompactId(item.alokasi)} kursi</strong>
                      </div>
                      <div className="fi-cf-cell">
                        <span>Batas usia</span>
                        <strong>
                          {item.usiaMin}-{item.usiaMax} thn
                        </strong>
                      </div>
                      <div className="fi-cf-cell">
                        <span>Est. gaji</span>
                        <strong>{formatCompactSalaryRange(item.gajiMin, item.gajiMax)}</strong>
                      </div>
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

      {/* Modal Desktop & Bottom Sheet Mobile Rincian Formasi */}
      {detailRecord && (
        <div
          className="lu-modal-backdrop fi-sheet-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailRecord(null);
          }}
        >
          <div
            className="fi-detail-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fi-modal-title"
          >
            {/* Header tetap berlatar ink gelap kontras */}
            <div className="fi-sheet-head">
              <div className="fi-sheet-grab" aria-hidden="true" />
              <div className="fi-sheet-head-row">
                <div className="fi-sheet-head-copy">
                  <div className="fi-sheet-head-tags">
                    <span className="fi-sheet-pill">
                      {detailAgencyMeta?.categoryLabel ??
                        (getAgencyCategory(detailRecord.instansi) === 'kementerian'
                          ? 'Kementerian'
                          : 'Lembaga')}
                    </span>
                    <span className="fi-sheet-pill fi-sheet-pill-light">
                      {formatFormationTypeLabel(detailRecord.jenisFormasi)}
                    </span>
                    <span className="fi-sheet-pill-text fi-num">
                      {formatCompactId(detailRecord.alokasi)} kebutuhan
                    </span>
                  </div>
                  <h2 id="fi-modal-title" className="fi-sheet-title">
                    {formatSscasnDisplayLabel(detailRecord.jabatan)}
                  </h2>
                </div>
                <button
                  type="button"
                  className="fi-sheet-close-btn"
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
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Area isi bergulir */}
            <div className="fi-sheet-body">
              {/* Kartu Instansi & Unit Penempatan */}
              <div className="fi-sheet-agency-card">
                <div className="fi-sheet-agency-row">
                  {detailAgencyMeta?.iconUrl ? (
                    <img
                      src={detailAgencyMeta.iconUrl}
                      alt=""
                      width={32}
                      height={32}
                      className="fi-sheet-emblem"
                    />
                  ) : (
                    <span className="fi-sheet-emblem-fallback" aria-hidden="true">
                      {getAgencyShortLabel(detailRecord.instansi).slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <div>
                    <span className="fi-sheet-field-label">Instansi pemerintah</span>
                    <div className="fi-sheet-agency-name">{detailRecord.instansi}</div>
                  </div>
                </div>
                <div className="fi-sheet-unit-block">
                  <span className="fi-sheet-field-label">Unit kerja dan lokasi penempatan</span>
                  <div className="fi-sheet-unit-text">{detailRecord.unitKerja}</div>
                </div>
              </div>

              {/* 3 Tile Metrik Utama */}
              <div className="fi-sheet-metrics-3 fi-num">
                <div className="fi-sheet-metric">
                  <span>Kuota / batas SKB</span>
                  <strong>
                    {formatCompactId(detailRecord.alokasi)} / {formatCompactId(detailRecord.alokasi * 3)}
                  </strong>
                  <small>Batas usia {detailRecord.usiaMin}-{detailRecord.usiaMax} thn</small>
                </div>
                <div className="fi-sheet-metric">
                  <span>Persaingan BKN instansi</span>
                  <strong>
                    {detailRecord.submitBkn !== null
                      ? `${formatCompactId(detailRecord.submitBkn)} pelamar`
                      : detailBknStat
                        ? `${formatBknRatio(detailBknStat.ratio)}×/kursi`
                        : 'Belum dirilis'}
                  </strong>
                  <small>
                    {detailBknStat
                      ? `${formatBknInt(detailBknStat.applicantsNow)} pelamar · ${detailBknStat.shortName}`
                      : `Skor peluang ${detailRecord.opportunityScore}/100`}
                  </small>
                </div>
                <div className="fi-sheet-metric">
                  <span>Kisaran penghasilan</span>
                  <strong>
                    {detailRecord.gajiMin || detailRecord.gajiMax
                      ? `${formatRupiahShort(detailRecord.gajiMin)} s.d. ${formatRupiahShort(detailRecord.gajiMax)}`
                      : 'Belum dicantumkan'}
                  </strong>
                  <small>Jenjang {detailRecord.jenjang}</small>
                </div>
              </div>

              {/* Daftar Jurusan Lengkap */}
              <div className="fi-sheet-section">
                <div className="fi-sheet-sec-head">
                  <h3>Kualifikasi pendidikan</h3>
                  <span
                    className={`fi-density-pill density-${getMajorDensityTier(detailRecord.competingMajorsCount).tier} fi-num`}
                  >
                    {detailRecord.competingMajorsCount} jurusan ·{' '}
                    {getMajorDensityTier(detailRecord.competingMajorsCount).label}
                  </span>
                </div>
                <div className="fi-sheet-major-tags">
                  {detailMajors.map((mj) => (
                    <span key={mj} className="fi-sheet-major-tag">
                      {formatSscasnDisplayLabel(mj)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Syarat Dokumen & Administrasi */}
              {detailRecord.syarat && detailRecord.syarat.length > 0 && (
                <div className="fi-sheet-section fi-sheet-syarat-box">
                  <div className="fi-sheet-sec-head">
                    <h3>Syarat dokumen dan administrasi</h3>
                    <span className="fi-num fi-sheet-sec-count">{detailRecord.syarat.length} butir</span>
                  </div>
                  <ul className="fi-sheet-syarat-list">
                    {detailRecord.syarat.map((s, idx) => {
                      const parsed = parseSyaratItem(s);
                      return (
                        <li key={idx} className="fi-sheet-syarat-item">
                          <svg
                            className="fi-sheet-check-ico"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="9 12 11 14 15 10" />
                          </svg>
                          <div className="fi-sheet-syarat-text">
                            <span>{parsed.text}</span>
                            {parsed.level === 'wajib' && <span className="fi-req-badge wajib">Wajib</span>}
                            {parsed.level === 'opsional' && <span className="fi-req-badge opsional">Opsional</span>}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer Aksi Tetap */}
            <div className="fi-sheet-footer">
              <button
                type="button"
                className={`btn btn-sm fi-touch-btn ${bookmarkSet.has(detailRecord.id) ? 'btn-lime' : 'btn-ghost'}`}
                onClick={() => onToggleBookmarkFormation(detailRecord.id)}
              >
                {bookmarkSet.has(detailRecord.id) ? 'Tersimpan' : 'Simpan'}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                onClick={() => {
                  handleSetAsTarget(detailRecord);
                  setDetailRecord(null);
                }}
              >
                Target SKD
              </button>
              <a
                href={detailRecord.linkSscasn ?? 'https://sscasn.bkn.go.id/daftar-formasi/'}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm fi-touch-btn"
                style={{ textDecoration: 'none' }}
              >
                Portal SSCASN
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tautan lanjutan */}
      <section className="ledger-panel fi-footer-cta">
        <div>
          <h2 className="fi-h2">Lanjut ke persiapan ujian</h2>
          <p className="fi-subtitle">
            Cek jadwal resmi pendaftaran BKN atau ukur skor awal lewat tryout SKD.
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
