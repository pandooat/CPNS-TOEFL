import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  TUKIN_TIER_META,
  getAgencyCategory,
  getAgencyMeta,
  getAgencyShortLabel,
  getAgencyTukin,
  type AgencyCategory,
  type AgencyTukinTier,
} from '../data/agencyIcons';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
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
  formatUpdatedDateId,
  getShortEventLabel,
  loadSscasnInsightsBundle,
  type SpotlightFormationRow,
  type SscasnInsightsBundle,
} from '../utils/formasiInsightsEngine';
import {
  detectProvinceBucket,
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

type SortMode =
  | 'relevant'
  | 'ratio_desc'
  | 'opportunity_desc'
  | 'majors_asc'
  | 'salary_desc'
  | 'quota_desc'
  | 'age_desc'
  | 'bkn_ratio_asc'
  | 'bkn_ratio_desc'
  | 'tukin_desc';

type QuickPresetId =
  | 'loosest_agency'
  | 'tightest_agency'
  | 'tukin_100'
  | 'best_chance'
  | 'largest_quota'
  | 'light_reqs';

interface QuickPresetConfig {
  id: QuickPresetId;
  label: string;
  hint: string;
}

const PAGE_SIZE = 24;
const DEFAULT_EVENT_ID = '01a1f6d0-b9de-7098-8ffc-ea929f5ad285';
const APPLICANT_AGES = Array.from({ length: 18 }, (_, i) => 18 + i); // 18..35

const QUICK_PRESETS: QuickPresetConfig[] = [
  { id: 'loosest_agency', label: 'Instansi Terlonggar', hint: 'Rasio BKN terendah' },
  { id: 'tightest_agency', label: 'Instansi Terketat', hint: 'Rasio BKN tertinggi' },
  { id: 'tukin_100', label: 'Tukin 100%', hint: 'Kemenkeu, BPK, BPKP, BIN' },
  { id: 'best_chance', label: 'Peluang Tertinggi', hint: 'Kursi banyak, prodi sedikit' },
  { id: 'largest_quota', label: 'Kuota Terbanyak', hint: 'Formasi kursi terbesar' },
  { id: 'light_reqs', label: 'Tanpa TOEFL & STR', hint: 'Syarat paling ringkas' },
];

const TUKIN_OPTIONS: { value: '' | AgencyTukinTier; label: string }[] = [
  { value: '', label: 'Semua Tukin' },
  { value: '100', label: 'Tukin 100%' },
  { value: 'gt80', label: 'Tukin >80%' },
  { value: '80', label: 'Tukin 80%' },
  { value: 'lt80', label: 'Tukin <80%' },
];

function formatFormationTypeLabel(raw: string): string {
  const s = (raw || 'UMUM').trim().toLowerCase();
  if (s === 'umum') return 'Umum';
  if (s.includes('lulusan terbaik')) return 'Cumlaude';
  if (s.includes('disabilitas')) return 'Disabilitas';
  if (s.includes('papua')) return 'Putra/i Papua';
  if (s.includes('kalimantan')) return 'Putra/i Kalimantan';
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

function formatCardLocation(unitKerja: string, instansi: string): { region: string; unit: string } {
  const region = detectProvinceBucket(unitKerja);
  const rawParts = (unitKerja || '')
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);

  if (rawParts.length === 0) {
    return { region, unit: 'Unit Penempatan Pusat' };
  }

  // Drop redundant leading ministry/agency segment when pipe-delimited hierarchy is present
  const instNorm = (instansi || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const filteredParts =
    rawParts.length > 1 &&
    (() => {
      const firstNorm = rawParts[0].toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      return (
        firstNorm === instNorm ||
        (instNorm.length >= 8 && (firstNorm.includes(instNorm) || instNorm.includes(firstNorm))) ||
        firstNorm.startsWith('kementerian ') ||
        firstNorm.startsWith('kepolisian negara')
      );
    })()
      ? rawParts.slice(1)
      : rawParts;

  // Keep the most informative 2 segments (e.g. "Perwakilan BKKBN Provinsi Lampung" or "Polda Sumut · Bidkeu")
  const picked =
    filteredParts.length > 2 ? [filteredParts[0], filteredParts[filteredParts.length - 1]] : filteredParts;
  const formatted = picked
    .map((seg) => (seg === seg.toUpperCase() && seg.length > 6 ? formatSscasnDisplayLabel(seg) : seg))
    .join(' · ');

  return { region, unit: formatted };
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
  // Primary mode: 'finder' (default guided search), 'analytics' (Opsi 1 progressive disclosure)
  const [viewMode, setViewMode] = useState<'finder' | 'analytics'>('finder');
  const [selectedEventId, setSelectedEventId] = useState<string>(DEFAULT_EVENT_ID);

  // Loaded Datasets
  const [insightsBundle, setInsightsBundle] = useState<SscasnInsightsBundle | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(true);
  const [insightsError, setInsightsError] = useState(false);

  const [datasetBundle, setDatasetBundle] = useState<SscasnDatasetBundle | null>(null);
  const [datasetLoading, setDatasetLoading] = useState(true);
  const [datasetError, setDatasetError] = useState(false);
  const [bknBundle, setBknBundle] = useState<BknStatsBundle | null>(null);

  // Core Intake Inputs (always visible, live reactive)
  const [eduFilter, setEduFilter] = useState<string>(initialEducationLevel);
  const [majorSearchInput, setMajorSearchInput] = useState<string>(initialQuery);
  const [exactMajorFilter, setExactMajorFilter] = useState<string>('');
  const [majorDropdownOpen, setMajorDropdownOpen] = useState(false);
  const [majorActiveIndex, setMajorActiveIndex] = useState(-1);
  const [formationTypeFilter, setFormationTypeFilter] = useState<string>('');

  // Quick-Start Preset
  const [activePreset, setActivePreset] = useState<QuickPresetId | null>(null);

  // Manual Custom Filters (collapsible inline on desktop, bottom sheet on mobile)
  const [manualFilterOpen, setManualFilterOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [agencyFilter, setAgencyFilter] = useState<string>('');
  const [agencyCategoryFilter, setAgencyCategoryFilter] = useState<'' | AgencyCategory>('');
  const [tukinFilter, setTukinFilter] = useState<'' | AgencyTukinTier>('');
  const [tierFilter, setTierFilter] = useState<'' | OpportunityTier>('');
  const [applicantAgeFilter, setApplicantAgeFilter] = useState<number | null>(null);
  const [provinceFilter, setProvinceFilter] = useState<string>('');
  const [locationQuery, setLocationQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortMode>('opportunity_desc');
  const [onlySalary, setOnlySalary] = useState(false);
  const [disabilityOnly, setDisabilityOnly] = useState(false);
  const [butuhStrOnly, setButuhStrOnly] = useState(false);
  const [noStrOnly, setNoStrOnly] = useState(false);
  const [noToeflOnly, setNoToeflOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const [targetToast, setTargetToast] = useState<string | null>(null);
  const [detailRecord, setDetailRecord] = useState<SscasnFormationRecord | null>(null);

  const topRef = useRef<HTMLDivElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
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

  // Escape key & scroll lock for detail modal or mobile manual filter sheet
  useEffect(() => {
    const isMobileViewport = typeof window !== 'undefined' && window.innerWidth <= 640;
    const shouldLockScroll = Boolean(detailRecord || (manualFilterOpen && isMobileViewport));
    if (!detailRecord && !manualFilterOpen) return;

    const prevOverflow = document.body.style.overflow;
    if (shouldLockScroll) {
      document.body.style.overflow = 'hidden';
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (detailRecord) setDetailRecord(null);
        else if (manualFilterOpen) setManualFilterOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailRecord, manualFilterOpen]);

  useEffect(() => {
    setPage(1);
  }, [
    selectedEventId,
    query,
    majorSearchInput,
    exactMajorFilter,
    eduFilter,
    agencyFilter,
    agencyCategoryFilter,
    tukinFilter,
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

  // Narrow major suggestions by selected education level for cleaner autocomplete
  const allMajorOptions = useMemo(() => {
    if (!datasetBundle) return [];
    const scoped = eduFilter
      ? datasetBundle.items.filter((item) => item.jenjang === eduFilter)
      : datasetBundle.items;
    return extractMajorOptions(scoped);
  }, [datasetBundle, eduFilter]);

  const matchingMajorOptions = useMemo(() => {
    const q = majorSearchInput.trim().toLowerCase();
    if (!q) return allMajorOptions.slice(0, 12);
    const tokens = q.split(/\s+/).filter(Boolean);
    return allMajorOptions
      .filter((m) => {
        const low = m.name.toLowerCase();
        return tokens.every((t) => low.includes(t));
      })
      .slice(0, 16);
  }, [allMajorOptions, majorSearchInput]);

  const provinceOptions = useMemo(() => {
    if (!datasetBundle) return [];
    const counts = new Map<string, number>();
    for (const item of datasetBundle.items) {
      const p = detectProvinceBucket(item.unitKerja);
      counts.set(p, (counts.get(p) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [datasetBundle]);

  // Live combined query: free-text major search filters immediately even before selecting an exact dropdown item
  const effectiveQuery = useMemo(() => {
    const parts: string[] = [];
    if (query.trim()) parts.push(query.trim());
    if (!exactMajorFilter && majorSearchInput.trim()) parts.push(majorSearchInput.trim());
    return parts.join(' ');
  }, [query, exactMajorFilter, majorSearchInput]);

  const filteredItems = useMemo(() => {
    if (!datasetBundle) return [];
    return filterAndSortSscasnFormations(datasetBundle.items, {
      query: effectiveQuery,
      exactMajor: exactMajorFilter,
      educationLevel: eduFilter,
      agency: agencyFilter,
      agencyCategory: agencyCategoryFilter,
      tukinTier: tukinFilter,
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
    effectiveQuery,
    exactMajorFilter,
    eduFilter,
    agencyFilter,
    agencyCategoryFilter,
    tukinFilter,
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

  // Compositional Quick-Start Presets (preserve user's Education, Major & Formation Type!)
  const handleTogglePreset = (presetId: QuickPresetId) => {
    if (activePreset === presetId) {
      setActivePreset(null);
      setTukinFilter('');
      setNoToeflOnly(false);
      setNoStrOnly(false);
      setSortBy('opportunity_desc');
      return;
    }

    setActivePreset(presetId);
    // Reset only preset-controlled attributes so user's core intake stays intact
    setTukinFilter('');
    setNoToeflOnly(false);
    setNoStrOnly(false);
    setButuhStrOnly(false);
    setBookmarkedOnly(false);

    switch (presetId) {
      case 'loosest_agency':
        setSortBy('bkn_ratio_asc');
        break;
      case 'tightest_agency':
        setSortBy('bkn_ratio_desc');
        break;
      case 'tukin_100':
        setTukinFilter('100');
        setSortBy('opportunity_desc');
        break;
      case 'best_chance':
        setSortBy('ratio_desc');
        break;
      case 'largest_quota':
        setSortBy('quota_desc');
        break;
      case 'light_reqs':
        setNoToeflOnly(true);
        setNoStrOnly(true);
        setSortBy('ratio_desc');
        break;
    }
    setPage(1);
  };

  const manualActiveCount = useMemo(() => {
    let n = 0;
    if (query.trim()) n += 1;
    if (agencyFilter) n += 1;
    if (agencyCategoryFilter) n += 1;
    if (tukinFilter) n += 1;
    if (tierFilter) n += 1;
    if (applicantAgeFilter !== null) n += 1;
    if (provinceFilter) n += 1;
    if (locationQuery.trim()) n += 1;
    if (onlySalary) n += 1;
    if (disabilityOnly) n += 1;
    if (butuhStrOnly || noStrOnly) n += 1;
    if (noToeflOnly) n += 1;
    if (bookmarkedOnly) n += 1;
    if (selectedEventId !== (insightsBundle?.primaryEventId ?? DEFAULT_EVENT_ID)) n += 1;
    return n;
  }, [
    query,
    agencyFilter,
    agencyCategoryFilter,
    tukinFilter,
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
    selectedEventId,
    insightsBundle,
  ]);

  const activeFilterChips = useMemo(() => {
    const chips: { key: string; label: string; onClear: () => void }[] = [];
    if (eduFilter) {
      chips.push({ key: 'edu', label: `Jenjang: ${eduFilter}`, onClear: () => setEduFilter('') });
    }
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
    } else if (majorSearchInput.trim()) {
      chips.push({
        key: 'majorSearch',
        label: `Jurusan: "${majorSearchInput.trim()}"`,
        onClear: () => setMajorSearchInput(''),
      });
    }
    if (formationTypeFilter) {
      chips.push({
        key: 'type',
        label: `Jalur: ${formatFormationTypeLabel(formationTypeFilter)}`,
        onClear: () => setFormationTypeFilter(''),
      });
    }
    if (tukinFilter) {
      chips.push({
        key: 'tukin',
        label: TUKIN_TIER_META[tukinFilter].label,
        onClear: () => {
          setTukinFilter('');
          if (activePreset === 'tukin_100') setActivePreset(null);
        },
      });
    }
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
        label: agencyCategoryFilter === 'kementerian' ? 'Kementerian' : 'Lembaga',
        onClear: () => setAgencyCategoryFilter(''),
      });
    }
    if (provinceFilter) {
      chips.push({ key: 'prov', label: provinceFilter, onClear: () => setProvinceFilter('') });
    }
    if (locationQuery.trim()) {
      chips.push({
        key: 'loc',
        label: `Lokasi: ${locationQuery.trim()}`,
        onClear: () => setLocationQuery(''),
      });
    }
    if (query.trim()) {
      chips.push({
        key: 'query',
        label: `Jabatan: "${query.trim()}"`,
        onClear: () => setQuery(''),
      });
    }
    if (applicantAgeFilter !== null) {
      chips.push({
        key: 'age',
        label: `Usia ${applicantAgeFilter} thn`,
        onClear: () => setApplicantAgeFilter(null),
      });
    }
    if (tierFilter) {
      chips.push({
        key: 'tier',
        label: `Peluang: ${OPPORTUNITY_TIER_META[tierFilter].label}`,
        onClear: () => setTierFilter(''),
      });
    }
    if (onlySalary) chips.push({ key: 'sal', label: 'Ada info gaji', onClear: () => setOnlySalary(false) });
    if (butuhStrOnly) chips.push({ key: 'str', label: 'Wajib STR', onClear: () => setButuhStrOnly(false) });
    if (noStrOnly) {
      chips.push({
        key: 'nostr',
        label: 'Tanpa STR',
        onClear: () => {
          setNoStrOnly(false);
          if (activePreset === 'light_reqs') setActivePreset(null);
        },
      });
    }
    if (noToeflOnly) {
      chips.push({
        key: 'notoefl',
        label: 'Tanpa TOEFL',
        onClear: () => {
          setNoToeflOnly(false);
          if (activePreset === 'light_reqs') setActivePreset(null);
        },
      });
    }
    if (disabilityOnly) {
      chips.push({ key: 'dis', label: 'Ramah disabilitas', onClear: () => setDisabilityOnly(false) });
    }
    if (bookmarkedOnly) {
      chips.push({ key: 'bm', label: 'Incaran tersimpan', onClear: () => setBookmarkedOnly(false) });
    }
    return chips;
  }, [
    eduFilter,
    exactMajorFilter,
    majorSearchInput,
    formationTypeFilter,
    tukinFilter,
    agencyFilter,
    agencyCategoryFilter,
    provinceFilter,
    locationQuery,
    query,
    applicantAgeFilter,
    tierFilter,
    onlySalary,
    butuhStrOnly,
    noStrOnly,
    noToeflOnly,
    disabilityOnly,
    bookmarkedOnly,
    activePreset,
  ]);

  const resetAllFilters = () => {
    setEduFilter('');
    setMajorSearchInput('');
    setExactMajorFilter('');
    setMajorActiveIndex(-1);
    setFormationTypeFilter('');
    setActivePreset(null);
    setQuery('');
    setAgencyFilter('');
    setAgencyCategoryFilter('');
    setTukinFilter('');
    setTierFilter('');
    setApplicantAgeFilter(null);
    setProvinceFilter('');
    setLocationQuery('');
    setSortBy('opportunity_desc');
    setOnlySalary(false);
    setDisabilityOnly(false);
    setButuhStrOnly(false);
    setNoStrOnly(false);
    setNoToeflOnly(false);
    setBookmarkedOnly(false);
  };

  const resetManualOnly = () => {
    setQuery('');
    setAgencyFilter('');
    setAgencyCategoryFilter('');
    setTukinFilter('');
    setTierFilter('');
    setApplicantAgeFilter(null);
    setProvinceFilter('');
    setLocationQuery('');
    setOnlySalary(false);
    setDisabilityOnly(false);
    setButuhStrOnly(false);
    setNoStrOnly(false);
    setNoToeflOnly(false);
    setBookmarkedOnly(false);
    if (activePreset === 'tukin_100' || activePreset === 'light_reqs') {
      setActivePreset(null);
    }
  };

  const handleDrillDown = (params: InsightDrillDownParams) => {
    setQuery(params.query ?? '');
    setExactMajorFilter(params.exactMajor ?? '');
    setMajorSearchInput(params.exactMajor ? formatSscasnDisplayLabel(params.exactMajor) : '');
    setMajorActiveIndex(-1);
    setAgencyFilter(params.agency ?? '');
    setAgencyCategoryFilter('');
    setTukinFilter('');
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
    setActivePreset(null);
    setSortBy(params.sortBy ?? 'opportunity_desc');
    setManualFilterOpen(false);
    setViewMode('finder');
    setPage(1);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSwitchEvent = (eventId: string) => {
    if (eventId === selectedEventId) return;
    setSelectedEventId(eventId);
    resetAllFilters();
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
      `Target "${formatSscasnDisplayLabel(rec.jabatan)}" di ${getAgencyShortLabel(rec.instansi)} tersimpan. Saran skor SKD minimal ${report.recommendedSkdTotal}.`
    );
    window.setTimeout(() => setTargetToast(null), 4200);
  };

  const updatedLabel = insightsBundle
    ? formatUpdatedDateId(insightsBundle.updatedAtWib || insightsBundle.updatedAtDisplay)
    : null;

  const pageStart = filteredItems.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const pageEnd = Math.min(filteredItems.length, page * PAGE_SIZE);

  const detailAgencyMeta = detailRecord ? getAgencyMeta(detailRecord.instansi) : null;
  const detailTukin = detailRecord ? getAgencyTukin(detailRecord.instansi) : null;
  const detailBknStat = detailRecord ? findAgencyBknStat(bknAgencyLookup, detailRecord.instansi) : null;
  const detailMajors = detailRecord ? splitUniqueMajors(detailRecord.pendidikan) : [];

  const availableEduLevels = useMemo(() => {
    const base = datasetBundle?.educationLevels ?? ['SLTA', 'D-III', 'D-IV / S-1', 'Profesi', 'S-2'];
    return base.filter((lvl) => lvl !== 'S-3' || base.includes('S-3'));
  }, [datasetBundle]);

  const manualFilterFields = (
    <div className="ff-manual-fields">
      <div className="ff-manual-grid">
        {/* Instansi */}
        <label className="ff-field">
          <span className="ff-field-label">Instansi</span>
          <select
            className="form-select"
            value={agencyFilter}
            onChange={(e) => setAgencyFilter(e.target.value)}
          >
            <option value="">Semua instansi ({datasetBundle?.agencies.length ?? 23})</option>
            {(datasetBundle?.agencies ?? []).map((ag) => (
              <option key={ag.name} value={ag.name}>
                {getAgencyShortLabel(ag.name)} ({formatCompactId(ag.count)})
              </option>
            ))}
          </select>
        </label>

        {/* Tier Tukin */}
        <label className="ff-field">
          <span className="ff-field-label">Persentase Tukin</span>
          <select
            className="form-select"
            value={tukinFilter}
            onChange={(e) => {
              const val = e.target.value as '' | AgencyTukinTier;
              setTukinFilter(val);
              if (activePreset === 'tukin_100' && val !== '100') setActivePreset(null);
            }}
          >
            {TUKIN_OPTIONS.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        {/* Provinsi */}
        <label className="ff-field">
          <span className="ff-field-label">Provinsi / Wilayah</span>
          <select
            className="form-select"
            value={provinceFilter}
            onChange={(e) => setProvinceFilter(e.target.value)}
          >
            <option value="">Semua wilayah</option>
            {provinceOptions.map((prov) => (
              <option key={prov.name} value={prov.name}>
                {prov.name} ({formatCompactId(prov.count)})
              </option>
            ))}
          </select>
        </label>

        {/* Lokasi Spesifik */}
        <label className="ff-field">
          <span className="ff-field-label">Kota / Unit penempatan</span>
          <input
            type="text"
            className="form-input"
            placeholder="Mis. Jakarta, Bandung, RSUP…"
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
          />
        </label>

        {/* Usia */}
        <label className="ff-field">
          <span className="ff-field-label">Usia kamu</span>
          <select
            className="form-select"
            value={applicantAgeFilter ?? ''}
            onChange={(e) => setApplicantAgeFilter(e.target.value ? Number(e.target.value) : null)}
          >
            <option value="">Semua rentang usia</option>
            {APPLICANT_AGES.map((age) => (
              <option key={age} value={age}>
                {age} tahun
              </option>
            ))}
          </select>
        </label>

        {/* Kata kunci jabatan */}
        <label className="ff-field">
          <span className="ff-field-label">Kata kunci jabatan</span>
          <input
            type="text"
            className="form-input"
            placeholder="Mis. Auditor, Pranata, Dokter…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        {/* Kategori Instansi */}
        <label className="ff-field">
          <span className="ff-field-label">Jenis instansi</span>
          <select
            className="form-select"
            value={agencyCategoryFilter}
            onChange={(e) => setAgencyCategoryFilter(e.target.value as '' | AgencyCategory)}
          >
            <option value="">Kementerian &amp; Lembaga</option>
            <option value="kementerian">Kementerian saja</option>
            <option value="lembaga">Lembaga / LPNK saja</option>
          </select>
        </label>

        {/* Event Seleksi */}
        {insightsBundle && insightsBundle.events.length > 1 && (
          <label className="ff-field">
            <span className="ff-field-label">Event seleksi</span>
            <select
              className="form-select"
              value={selectedEventId}
              onChange={(e) => handleSwitchEvent(e.target.value)}
            >
              {insightsBundle.events.map((ev) => (
                <option key={ev.eventId} value={ev.eventId}>
                  {getShortEventLabel(ev.name)} ({formatCompactId(ev.totalFormations)})
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Toggle Syarat Cepat */}
      <div className="ff-manual-toggles" role="group" aria-label="Saring berdasarkan syarat khusus">
        <button
          type="button"
          className={`ff-toggle-chip ${noToeflOnly ? 'active' : ''}`}
          aria-pressed={noToeflOnly}
          onClick={() => {
            setNoToeflOnly((v) => !v);
            if (activePreset === 'light_reqs') setActivePreset(null);
          }}
        >
          Tanpa TOEFL
        </button>
        <button
          type="button"
          className={`ff-toggle-chip ${noStrOnly ? 'active' : ''}`}
          aria-pressed={noStrOnly}
          onClick={() => {
            setNoStrOnly((v) => !v);
            if (!noStrOnly) setButuhStrOnly(false);
            if (activePreset === 'light_reqs') setActivePreset(null);
          }}
        >
          Tanpa STR
        </button>
        <button
          type="button"
          className={`ff-toggle-chip ${butuhStrOnly ? 'active' : ''}`}
          aria-pressed={butuhStrOnly}
          onClick={() => {
            setButuhStrOnly((v) => !v);
            if (!butuhStrOnly) setNoStrOnly(false);
          }}
        >
          Wajib STR (Nakes)
        </button>
        <button
          type="button"
          className={`ff-toggle-chip ${onlySalary ? 'active' : ''}`}
          aria-pressed={onlySalary}
          onClick={() => setOnlySalary((v) => !v)}
        >
          Ada info gaji
        </button>
        <button
          type="button"
          className={`ff-toggle-chip ${disabilityOnly ? 'active' : ''}`}
          aria-pressed={disabilityOnly}
          onClick={() => setDisabilityOnly((v) => !v)}
        >
          Ramah disabilitas
        </button>
        <button
          type="button"
          className={`ff-toggle-chip ${bookmarkedOnly ? 'active' : ''}`}
          aria-pressed={bookmarkedOnly}
          onClick={() => setBookmarkedOnly((v) => !v)}
        >
          Hanya disimpan ({bookmarkedFormationIds.length})
        </button>
      </div>
    </div>
  );

  return (
    <div ref={topRef} className="ff-page-root">
      {targetToast && (
        <div className="ff-toast" role="status" aria-live="polite">
          {targetToast}
        </div>
      )}

      {/* === MODE SEKUNDER: ANALITIK & REKAP BKN (OPSI 1 PROGRESSIVE DISCLOSURE) === */}
      {viewMode === 'analytics' ? (
        <div className="ff-analytics-shell">
          <div className="ff-analytics-topbar">
            <button
              type="button"
              className="btn btn-ghost btn-sm fi-touch-btn ff-back-btn"
              onClick={() => {
                setViewMode('finder');
                topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              ← Kembali ke Pencari Formasi
            </button>
            <div className="ff-analytics-topbar-meta">
              <strong>Statistik Pelamar BKN &amp; Rekap Lengkap</strong>
              {updatedLabel && <span>Sinkron {updatedLabel}</span>}
            </div>
          </div>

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

          {bknBundle && activeEventMeta?.isPrimary && (
            <BknApplicantsPanel
              bundle={bknBundle}
              onSelectAgency={(agencyName) => handleDrillDown({ agency: agencyName, sortBy: 'quota_desc' })}
            />
          )}

          {insightsLoading && !activeInsights ? (
            <div className="ledger-panel fi-loading-box">
              <p>Memuat statistik dan rekap formasi SSCASN 2026…</p>
            </div>
          ) : insightsError || !activeInsights ? (
            <div className="ledger-panel fi-loading-box">
              <p>Data analitik belum dapat dimuat.</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => void fetchInsights(true)}>
                Muat ulang
              </button>
            </div>
          ) : (
            <FormasiInsightsPanel
              insights={activeInsights}
              catalogItems={datasetBundle?.items ?? []}
              catalogLoading={datasetLoading}
              bookmarkedIds={bookmarkSet}
              onToggleBookmark={onToggleBookmarkFormation}
              onInspectFormationById={handleInspectFormationById}
              onDrillDown={handleDrillDown}
            />
          )}
        </div>
      ) : (
        /* === MODE UTAMA: GUIDED INPUT-FIRST FINDER === */
        <>
          {/* Header Ringkas (1 baris, bebas tumpukan KPI) */}
          <header className="ff-header">
            <div className="ff-header-copy">
              <h1 className="ff-h1">Cari Formasi CPNS 2026</h1>
              <p className="ff-header-sub">
                {updatedLabel
                  ? `Sinkron SSCASN BKN · Diperbarui ${updatedLabel}`
                  : 'Data resmi SSCASN BKN 2026'}
                {datasetBundle && (
                  <>
                    {' '}
                    · <span className="fi-num">{formatCompactId(datasetBundle.totalFormations)}</span> formasi
                  </>
                )}
              </p>
            </div>

            <div className="ff-header-actions">
              <button
                type="button"
                className={`ff-header-pill ${bookmarkedOnly ? 'active' : ''}`}
                onClick={() => {
                  setBookmarkedOnly((v) => !v);
                  resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                <span>Incaran</span>
                <strong className="fi-num">{bookmarkedFormationIds.length}</strong>
              </button>
              <button
                type="button"
                className="ff-analytics-link-btn"
                onClick={() => {
                  setViewMode('analytics');
                  topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                Statistik BKN &amp; rekap
              </button>
            </div>
          </header>

          {/* Panel Kebutuhan Utama: Pendidikan + Jurusan + Jenis Formasi */}
          <section className="ledger-panel ff-intake-card" aria-label="Isi kebutuhan formasi">
            {/* Step 1: Jenjang Pendidikan */}
            <div className="ff-intake-block">
              <span className="ff-intake-label">1. Pendidikan terakhir</span>
              <div className="ff-edu-pills" role="group" aria-label="Pilih jenjang pendidikan">
                <button
                  type="button"
                  className={`ff-edu-pill ${!eduFilter ? 'active' : ''}`}
                  aria-pressed={!eduFilter}
                  onClick={() => setEduFilter('')}
                >
                  Semua
                </button>
                {availableEduLevels.map((lvl) => {
                  const isActive = eduFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      className={`ff-edu-pill ${isActive ? 'active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setEduFilter(isActive ? '' : lvl)}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 & 3: Jurusan (Autocomplete Anti-TMS) + Jenis Formasi */}
            <div className="ff-intake-row">
              <div className="ff-major-wrap" ref={majorBoxRef}>
                <label htmlFor="ff-major-input" className="ff-intake-label">
                  2. Jurusan / Prodi ijazah
                </label>
                <div className="ff-input-icon-wrap">
                  <svg
                    className="ff-input-ico"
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
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    id="ff-major-input"
                    type="text"
                    role="combobox"
                    aria-expanded={majorDropdownOpen}
                    aria-controls="ff-major-listbox"
                    aria-autocomplete="list"
                    aria-activedescendant={
                      majorDropdownOpen && majorActiveIndex >= 0
                        ? `ff-major-opt-${majorActiveIndex}`
                        : undefined
                    }
                    className="form-input ff-major-input"
                    placeholder="Ketik jurusan (mis. Akuntansi, Hukum, Informatika, SMA)…"
                    value={majorSearchInput}
                    onFocus={() => setMajorDropdownOpen(true)}
                    onChange={(e) => {
                      const val = e.target.value;
                      setMajorSearchInput(val);
                      setExactMajorFilter('');
                      setMajorDropdownOpen(true);
                      setMajorActiveIndex(-1);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        if (!majorDropdownOpen) {
                          setMajorDropdownOpen(true);
                          setMajorActiveIndex(0);
                        } else if (matchingMajorOptions.length > 0) {
                          setMajorActiveIndex((i) => Math.min(matchingMajorOptions.length - 1, i + 1));
                        }
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        if (majorDropdownOpen) {
                          setMajorActiveIndex((i) => Math.max(-1, i - 1));
                        }
                      } else if (e.key === 'Enter' && majorDropdownOpen && majorActiveIndex >= 0) {
                        const chosen = matchingMajorOptions[majorActiveIndex];
                        if (chosen) {
                          e.preventDefault();
                          setExactMajorFilter(chosen.name);
                          setMajorSearchInput(formatSscasnDisplayLabel(chosen.name));
                          setMajorDropdownOpen(false);
                          setMajorActiveIndex(-1);
                        }
                      } else if (e.key === 'Escape') {
                        setMajorDropdownOpen(false);
                        setMajorActiveIndex(-1);
                      }
                    }}
                  />
                  {(majorSearchInput || exactMajorFilter) && (
                    <button
                      type="button"
                      className="ff-input-clear"
                      aria-label="Hapus jurusan"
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
                  <div
                    id="ff-major-listbox"
                    className="ff-major-dropdown"
                    role="listbox"
                    aria-label="Saran nama prodi resmi SSCASN"
                  >
                    <div className="ff-major-dropdown-hint">
                      Pilih nama prodi persis seperti ijazah (Anti-TMS)
                    </div>
                    {matchingMajorOptions.map((opt, idx) => {
                      const isActive = exactMajorFilter.toUpperCase() === opt.name.toUpperCase();
                      const isHighlighted = idx === majorActiveIndex;
                      return (
                        <button
                          key={opt.name}
                          id={`ff-major-opt-${idx}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          className={`ff-major-option ${isActive ? 'selected' : ''} ${isHighlighted ? 'highlighted' : ''}`}
                          onMouseEnter={() => setMajorActiveIndex(idx)}
                          onClick={() => {
                            setExactMajorFilter(opt.name);
                            setMajorSearchInput(formatSscasnDisplayLabel(opt.name));
                            setMajorDropdownOpen(false);
                            setMajorActiveIndex(-1);
                          }}
                        >
                          <span className="ff-major-option-name">{formatSscasnDisplayLabel(opt.name)}</span>
                          <span className="ff-major-option-count fi-num">
                            {formatCompactId(opt.count)} formasi
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="ff-pathway-wrap">
                <label htmlFor="ff-pathway-select" className="ff-intake-label">
                  3. Jenis formasi
                </label>
                <select
                  id="ff-pathway-select"
                  className="form-select ff-pathway-select"
                  value={formationTypeFilter}
                  onChange={(e) => setFormationTypeFilter(e.target.value)}
                >
                  <option value="">Semua jalur (Umum &amp; Khusus)</option>
                  {(datasetBundle?.formationTypes ?? []).map((ft) => (
                    <option key={ft.name} value={ft.name}>
                      {formatFormationTypeLabel(ft.name)} ({formatCompactId(ft.count)})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tombol Mulai Cepat (6 Smart Presets) */}
            <div className="ff-presets-section">
              <span className="ff-intake-label">Mulai cepat</span>
              <div className="ff-presets-grid" role="group" aria-label="Tombol mulai cepat">
                {QUICK_PRESETS.map((preset) => {
                  const isActive = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`ff-preset-btn ${isActive ? 'active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => handleTogglePreset(preset.id)}
                    >
                      <span className="ff-preset-label">{preset.label}</span>
                      <span className="ff-preset-hint">{preset.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Bar Hasil Real-Time + Filter Manual + Urutkan */}
          <section ref={resultsRef} className="ff-results-section" aria-label="Hasil formasi">
            <div className="ff-results-bar">
              <div className="ff-results-summary">
                {datasetLoading ? (
                  <span>Memuat data formasi SSCASN 2026…</span>
                ) : (
                  <>
                    <strong className="fi-num">{formatCompactId(filteredItems.length)} formasi</strong>
                    <span className="ff-results-dot" aria-hidden="true">·</span>
                    <span className="fi-num">{formatCompactId(filteredTotalQuota)} kursi</span>
                    {filteredItems.length > 0 && (
                      <span className="ff-results-range fi-num">
                        (menampilkan {pageStart}-{pageEnd})
                      </span>
                    )}
                  </>
                )}
              </div>

              <div className="ff-results-controls">
                <div className="ff-sort-wrap">
                  <select
                    className="form-select ff-sort-select"
                    aria-label="Urutkan hasil formasi"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as SortMode);
                      setActivePreset(null);
                    }}
                  >
                    <option value="opportunity_desc">Urut: Peluang terbaik</option>
                    <option value="bkn_ratio_asc">Urut: Instansi terlonggar (BKN)</option>
                    <option value="bkn_ratio_desc">Urut: Instansi terketat (BKN)</option>
                    <option value="tukin_desc">Urut: Tukin tertinggi</option>
                    <option value="ratio_desc">Urut: Rasio kursi / prodi</option>
                    <option value="quota_desc">Urut: Kuota terbanyak</option>
                    <option value="salary_desc">Urut: Gaji tertinggi</option>
                    <option value="majors_asc">Urut: Pesaing prodi tersedikit</option>
                    <option value="age_desc">Urut: Batas usia tertinggi</option>
                  </select>
                </div>

                <button
                  type="button"
                  className={`ff-manual-trigger ${manualFilterOpen || manualActiveCount > 0 ? 'active' : ''}`}
                  aria-expanded={manualFilterOpen}
                  onClick={() => setManualFilterOpen((v) => !v)}
                >
                  <svg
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
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                    <line x1="10" y1="18" x2="14" y2="18" />
                  </svg>
                  <span>Filter manual</span>
                  {manualActiveCount > 0 && (
                    <span className="ff-manual-badge fi-num">{manualActiveCount}</span>
                  )}
                </button>
              </div>
            </div>

            {/* Filter Manual Desktop Inline Panel */}
            {manualFilterOpen && (
              <div className="ledger-panel ff-manual-inline" aria-label="Filter manual formasi">
                <div className="ff-manual-inline-head">
                  <strong>Filter manual (hasil langsung diperbarui)</strong>
                  <div className="ff-manual-inline-actions">
                    {manualActiveCount > 0 && (
                      <button type="button" className="ff-text-btn" onClick={resetManualOnly}>
                        Reset filter manual
                      </button>
                    )}
                    <button
                      type="button"
                      className="ff-text-btn"
                      onClick={() => setManualFilterOpen(false)}
                    >
                      Sembunyikan
                    </button>
                  </div>
                </div>
                {manualFilterFields}
              </div>
            )}

            {/* Chip Filter Aktif */}
            {activeFilterChips.length > 0 && (
              <div className="ff-active-chips" role="region" aria-label="Filter aktif">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="ff-active-chip"
                    onClick={chip.onClear}
                    title={`Hapus filter ${chip.label}`}
                  >
                    <span>{chip.label}</span>
                    <span className="ff-active-chip-x" aria-hidden="true">×</span>
                  </button>
                ))}
                <button type="button" className="ff-clear-all-btn" onClick={resetAllFilters}>
                  Reset semua
                </button>
              </div>
            )}

            {/* Status Error / Loading / Kosong / Daftar Kartu */}
            {datasetError ? (
              <div className="ledger-panel ff-empty-state">
                <p>Data formasi belum dapat dimuat saat ini.</p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm fi-touch-btn"
                  onClick={() => void fetchCatalog(activeDatasetUrl, true)}
                >
                  Coba muat ulang
                </button>
              </div>
            ) : datasetLoading ? (
              <div className="ff-cards-grid" aria-busy="true">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="ledger-panel ff-card ff-card-skeleton">
                    <div className="ff-skel-line short" />
                    <div className="ff-skel-line wide" />
                    <div className="ff-skel-line mid" />
                  </div>
                ))}
              </div>
            ) : pageItems.length === 0 ? (
              <div className="ledger-panel ff-empty-state">
                <h3>Belum ada formasi yang cocok dengan kombinasi ini</h3>
                <p>
                  Coba longgarkan salah satu syarat (misalnya hapus filter Tukin, lokasi, atau ganti nama prodi).
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm fi-touch-btn"
                  onClick={resetAllFilters}
                >
                  Reset semua filter
                </button>
              </div>
            ) : (
              <div className="ff-cards-grid">
                {pageItems.map((rec) => {
                  const agencyMeta = getAgencyMeta(rec.instansi);
                  const tukin = getAgencyTukin(rec.instansi);
                  const bknStat = findAgencyBknStat(bknAgencyLookup, rec.instansi);
                  const isBookmarked = bookmarkSet.has(rec.id);
                  const nonGeneralType = rec.jenisFormasi.trim().toUpperCase() !== 'UMUM';
                  const locInfo = formatCardLocation(rec.unitKerja, rec.instansi);

                  return (
                    <article key={rec.id} className="ledger-panel ff-card">
                      {/* Baris 1: Instansi + Badge Tukin + Badge Keketatan BKN */}
                      <div className="ff-card-top">
                        <div className="ff-card-agency">
                          {agencyMeta?.iconUrl ? (
                            <img
                              src={agencyMeta.iconUrl}
                              alt=""
                              width={24}
                              height={24}
                              className="ff-card-logo"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <span className="ff-card-logo-fallback" aria-hidden="true">
                              {getAgencyShortLabel(rec.instansi).slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <span className="ff-card-agency-name" title={rec.instansi}>
                            {agencyMeta?.shortName ?? getAgencyShortLabel(rec.instansi)}
                          </span>
                        </div>

                        <div className="ff-card-badges">
                          {tukin && (
                            <span
                              className={`ff-tukin-badge tone-${TUKIN_TIER_META[tukin.tier].tone}`}
                              title={`${tukin.badgeLabel} · ${tukin.regulation} (Plafon Kelas 17: ${tukin.class17Max})`}
                            >
                              {tukin.badgeLabel}
                            </span>
                          )}
                          {bknStat && (
                            <span
                              className={`ff-bkn-badge tone-${BKN_TIER_META[bknStat.tier].tone} fi-num`}
                              title={`Rasio pelamar BKN ${bknStat.shortName}: ${formatBknInt(bknStat.applicantsNow)} pelamar / ${formatBknInt(bknStat.seats)} kursi`}
                            >
                              1:{formatBknRatio(bknStat.ratio)} {BKN_TIER_META[bknStat.tier].shortLabel}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Baris 2: Jabatan + Tag Jenjang & Jenis Formasi */}
                      <div className="ff-card-title-row">
                        <h3 className="ff-card-title">{formatSscasnDisplayLabel(rec.jabatan)}</h3>
                        <div className="ff-card-subtags">
                          <span className="ff-mini-tag">{rec.jenjang}</span>
                          <span className={`ff-mini-tag ${nonGeneralType ? 'tone-accent' : ''}`}>
                            Formasi {formatFormationTypeLabel(rec.jenisFormasi)}
                          </span>
                          {rec.butuhStr && <span className="ff-mini-tag tone-warn">Wajib STR</span>}
                        </div>
                      </div>

                      {/* Baris 3: 3 Metrik Keputusan (Kursi, Gaji, Pesaing Prodi) */}
                      <div className="ff-card-metrics fi-num">
                        <div className="ff-card-metric">
                          <span>Kursi</span>
                          <strong>{formatCompactId(rec.alokasi)}</strong>
                        </div>
                        <div className="ff-card-metric">
                          <span>Kisaran gaji</span>
                          <strong>{formatCompactSalaryRange(rec.gajiMin, rec.gajiMax)}</strong>
                        </div>
                        <div className="ff-card-metric">
                          <span>Prodi diterima</span>
                          <strong>{rec.competingMajorsCount} prodi</strong>
                        </div>
                      </div>

                      {/* Baris 4: Lokasi & Unit Penempatan (Wilayah + Unit Spesifik) */}
                      <div className="ff-card-location-box" title={rec.unitKerja}>
                        <svg
                          className="ff-card-loc-pin"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <div className="ff-card-loc-copy">
                          <span className="ff-card-loc-region">{locInfo.region}</span>
                          <span className="ff-card-loc-unit">{locInfo.unit}</span>
                        </div>
                      </div>

                      {/* Baris 5: Aksi */}
                      <div className="ff-card-footer">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm ff-card-detail-btn"
                          onClick={() => setDetailRecord(rec)}
                        >
                          Lihat rincian
                        </button>
                        <button
                          type="button"
                          className={`ff-card-save-btn ${isBookmarked ? 'saved' : ''}`}
                          aria-pressed={isBookmarked}
                          aria-label={isBookmarked ? 'Hapus dari incaran' : 'Simpan ke incaran'}
                          title={isBookmarked ? 'Tersimpan di incaran' : 'Simpan ke incaran'}
                          onClick={() => onToggleBookmarkFormation(rec.id)}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill={isBookmarked ? 'currentColor' : 'none'}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                          </svg>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="fi-pagination" aria-label="Navigasi halaman daftar formasi">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm fi-touch-btn"
                  disabled={page <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  ← Sebelumnya
                </button>
                <span className="fi-num fi-page-indicator">
                  Hal. {page} / {totalPages}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm fi-touch-btn"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  Berikutnya →
                </button>
              </nav>
            )}
          </section>

          {/* Banner Sekunder Ringkas: Akses Statistik BKN & Persiapan Ujian */}
          <section className="ledger-panel ff-bottom-strip">
            <div className="ff-bottom-strip-copy">
              <strong>Butuh perbandingan {datasetBundle?.agencies.length ?? 23} instansi &amp; sebaran provinsi?</strong>
              <span>
                Buka statistik pelamar BKN, matriks jalur per instansi, dan analisis syarat ekstra.
              </span>
            </div>
            <div className="ff-bottom-strip-actions">
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                onClick={() => {
                  setViewMode('analytics');
                  topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                Buka Statistik BKN
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                onClick={onGoTimeline}
              >
                Jadwal 2026
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                onClick={onGoBlog}
              >
                Panduan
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
        </>
      )}

      {/* === MOBILE BOTTOM SHEET UNTUK FILTER MANUAL (<= 640px) === */}
      {manualFilterOpen && (
        <div
          className="ff-mobile-sheet-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setManualFilterOpen(false);
          }}
        >
          <div
            className="ff-mobile-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ff-mobile-filter-title"
          >
            <div className="ff-mobile-sheet-head">
              <div className="fi-sheet-grab" aria-hidden="true" />
              <div className="ff-mobile-sheet-head-row">
                <h2 id="ff-mobile-filter-title">Filter Manual</h2>
                <button
                  type="button"
                  className="ff-mobile-sheet-close"
                  aria-label="Tutup filter manual"
                  onClick={() => setManualFilterOpen(false)}
                >
                  ×
                </button>
              </div>
            </div>

            <div className="ff-mobile-sheet-body">{manualFilterFields}</div>

            <div className="ff-mobile-sheet-footer">
              <button
                type="button"
                className="btn btn-ghost btn-sm fi-touch-btn"
                onClick={resetManualOnly}
              >
                Reset
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm fi-touch-btn ff-mobile-apply-btn"
                onClick={() => setManualFilterOpen(false)}
              >
                Lihat {formatCompactId(filteredItems.length)} formasi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === MODAL DESKTOP & BOTTOM SHEET MOBILE RINCIAN FORMASI === */}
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
                    {detailTukin && (
                      <span className="fi-sheet-pill fi-sheet-pill-tukin">
                        {detailTukin.badgeLabel}
                      </span>
                    )}
                    <span className="fi-sheet-pill-text fi-num">
                      {formatCompactId(detailRecord.alokasi)} kursi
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

            <div className="fi-sheet-body">
              <div className="fi-sheet-agency-card">
                <div className="fi-sheet-agency-row">
                  {detailAgencyMeta?.iconUrl ? (
                    <img
                      src={detailAgencyMeta.iconUrl}
                      alt=""
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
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

              {/* Blok Info Tukin Perpres Resmi */}
              {detailTukin && (
                <div className="ff-sheet-tukin-box">
                  <div className="ff-sheet-tukin-head">
                    <span
                      className={`ff-tukin-badge tone-${TUKIN_TIER_META[detailTukin.tier].tone}`}
                    >
                      {detailTukin.badgeLabel}
                    </span>
                    <span className="ff-sheet-tukin-ref fi-num">
                      {detailTukin.regulation} · Plafon Kelas 17: <strong>{detailTukin.class17Max}</strong>
                    </span>
                  </div>
                  <p className="ff-sheet-tukin-note">
                    {detailTukin.note ? `${detailTukin.note} ` : ''}
                    Selama masa percobaan CPNS (1 tahun), pegawai umumnya menerima 80% dari tukin kelas jabatannya sebelum diangkat PNS penuh.
                  </p>
                </div>
              )}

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
                        ? `1:${formatBknRatio(detailBknStat.ratio)}`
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
    </div>
  );
}
