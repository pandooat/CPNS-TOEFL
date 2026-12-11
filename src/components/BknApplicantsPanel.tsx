import { useEffect, useMemo, useState } from 'react';
import { getAgencyMeta } from '../data/agencyIcons';
import {
  BKN_TIER_META,
  computeBknNationalSummary,
  enrichBknAgencyRows,
  formatBknInt,
  formatBknPct,
  formatBknRatio,
  type BknAgencyEnriched,
  type BknStatsBundle,
} from '../utils/bknApplicantStats';

interface BknApplicantsPanelProps {
  bundle: BknStatsBundle;
  defaultOpen?: boolean;
  onSelectAgency: (agencyName: string) => void;
}

type PanelMode = 'infografis' | 'tabel';
type ChartKind = 'ratio' | 'volume' | 'growth';
type RatioFilter = 'top_tight' | 'top_loose' | 'all';
type TableSortKey = 'applicantsNow' | 'seats' | 'ratio' | 'submittedPct' | 'growth' | 'name';

export function BknApplicantsPanel({
  bundle,
  defaultOpen = true,
  onSelectAgency,
}: BknApplicantsPanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [userToggled, setUserToggled] = useState(false);
  const [panelMode, setPanelMode] = useState<PanelMode>('infografis');
  const [chartKind, setChartKind] = useState<ChartKind>('ratio');
  const [ratioFilter, setRatioFilter] = useState<RatioFilter>('top_tight');
  const [showAllVolume, setShowAllVolume] = useState(false);
  const [showAllGrowth, setShowAllGrowth] = useState(false);
  const [selectedAgencyKey, setSelectedAgencyKey] = useState<string | null>(null);

  // Table state
  const [tableSearch, setTableSearch] = useState('');
  const [sortKey, setSortKey] = useState<TableSortKey>('ratio');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  // Follow parent defaultOpen when switching Formasi tabs unless user manually toggled
  useEffect(() => {
    if (!userToggled) {
      setIsOpen(defaultOpen);
    }
  }, [defaultOpen, userToggled]);

  const summary = useMemo(() => computeBknNationalSummary(bundle), [bundle]);
  const rows = useMemo(() => enrichBknAgencyRows(bundle), [bundle]);

  const selectedRow = useMemo<BknAgencyEnriched | null>(() => {
    if (!selectedAgencyKey) return null;
    return rows.find((r) => r.normalizedKey === selectedAgencyKey) ?? null;
  }, [rows, selectedAgencyKey]);

  // Chart 1: Pelamar per Kursi (Keketatan)
  const ratioRows = useMemo(() => {
    const sorted = [...rows].sort((a, b) =>
      ratioFilter === 'top_loose'
        ? a.ratio - b.ratio || b.seats - a.seats
        : b.ratio - a.ratio || b.applicantsNow - a.applicantsNow
    );
    return ratioFilter === 'all' ? sorted : sorted.slice(0, 8);
  }, [rows, ratioFilter]);

  const maxRatio = useMemo(() => {
    const topVal = Math.max(...ratioRows.map((r) => r.ratio), summary.avgRatio, 1);
    return topVal;
  }, [ratioRows, summary.avgRatio]);

  const avgLinePct = Math.min(96, Math.max(4, (summary.avgRatio / maxRatio) * 100));

  // Chart 2: Volume Pelamar (Sudah Submit vs Belum Submit)
  const volumeRows = useMemo(() => {
    const sorted = [...rows].sort((a, b) => b.applicantsNow - a.applicantsNow);
    return showAllVolume ? sorted : sorted.slice(0, 8);
  }, [rows, showAllVolume]);

  const maxApplicants = useMemo(
    () => Math.max(1, ...rows.map((r) => r.applicantsNow)),
    [rows]
  );

  // Chart 3: Pertumbuhan 1 Des -> 4 Des
  const growthRows = useMemo(() => {
    const sorted = [...rows].sort((a, b) => b.growth - a.growth);
    return showAllGrowth ? sorted : sorted.slice(0, 8);
  }, [rows, showAllGrowth]);

  // Table rows
  const tableRows = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    const filtered = q
      ? rows.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.shortName.toLowerCase().includes(q)
        )
      : rows;
    return [...filtered].sort((a, b) => {
      if (sortKey === 'name') {
        const cmp = a.name.localeCompare(b.name, 'id');
        return sortDir === 'asc' ? cmp : -cmp;
      }
      const diff = a[sortKey] - b[sortKey];
      return sortDir === 'asc' ? diff : -diff;
    });
  }, [rows, tableSearch, sortKey, sortDir]);

  const handleSortColumn = (key: TableSortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'name' ? 'asc' : 'desc');
    }
  };

  const handleToggleRowSelect = (row: BknAgencyEnriched) => {
    setSelectedAgencyKey((cur) => (cur === row.normalizedKey ? null : row.normalizedKey));
  };

  const sortArrow = (key: TableSortKey) => {
    if (sortKey !== key) return '';
    return sortDir === 'desc' ? ' ↓' : ' ↑';
  };

  return (
    <section
      className={`ledger-panel bkn-panel ${isOpen ? 'is-open' : ''}`}
      aria-labelledby="bkn-monitor-heading"
    >
      {/* Collapsible Header Bar */}
      <button
        type="button"
        className="bkn-panel-toggle"
        aria-expanded={isOpen}
        aria-controls="bkn-monitor-body"
        onClick={() => {
          setUserToggled(true);
          setIsOpen((v) => !v);
        }}
      >
        <div className="bkn-panel-head-left">
          <div className="bkn-panel-title-row">
            <h2 id="bkn-monitor-heading" className="bkn-panel-title">
              Pendaftar &amp; Persaingan per Instansi
            </h2>
            <span className="tag tag-blue mono">Rilis BKN {bundle.releasedLabel}</span>
          </div>
          <p className="bkn-panel-sub mono">
            {formatBknInt(summary.totalApplicants)} pelamar (+{formatBknInt(summary.totalGrowth)} / +
            {formatBknPct(summary.totalGrowthPct)}) · {formatBknInt(summary.totalSubmitted)} submit (
            {formatBknPct(summary.submittedPct)}) · rerata {formatBknRatio(summary.avgRatio)}×/kursi
          </p>
        </div>

        <span className={`lu-to-chevron ${isOpen ? 'open' : ''}`} aria-hidden="true">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div id="bkn-monitor-body" className="bkn-panel-body">
          {/* 4 KPI Summary Strip */}
          <div className="bkn-kpi-grid">
            <div className="bkn-kpi-card">
              <span className="bkn-kpi-label">Total Pelamar</span>
              <strong className="mono bkn-kpi-val">{formatBknInt(summary.totalApplicants)}</strong>
              <span className="bkn-kpi-delta bkn-kpi-delta-up mono">
                +{formatBknInt(summary.totalGrowth)} ({formatBknPct(summary.totalGrowthPct)}) sejak{' '}
                {bundle.previousLabel.split(',')[0]}
              </span>
            </div>

            <div className="bkn-kpi-card">
              <span className="bkn-kpi-label">Sudah Submit</span>
              <strong className="mono bkn-kpi-val">{formatBknInt(summary.totalSubmitted)}</strong>
              <span className="bkn-kpi-meta">
                {formatBknPct(summary.submittedPct)} dari pelamar ·{' '}
                {formatBknInt(summary.totalUnsubmitted)} belum
              </span>
            </div>

            <div className="bkn-kpi-card">
              <span className="bkn-kpi-label">Kursi CPNS</span>
              <strong className="mono bkn-kpi-val">{formatBknInt(summary.totalSeats)}</strong>
              <span className="bkn-kpi-meta">di {summary.agencyCount} instansi pusat</span>
            </div>

            <div className="bkn-kpi-card">
              <span className="bkn-kpi-label">Rata-Rata Keketatan</span>
              <strong className="mono bkn-kpi-val">{formatBknRatio(summary.avgRatio)}×</strong>
              <span className="bkn-kpi-meta">pelamar per 1 kursi CPNS</span>
            </div>
          </div>

          {/* Mode Switcher: Infografis vs Tabel Persaingan */}
          <div className="bkn-mode-bar">
            <div className="segmented-group" role="tablist" aria-label="Mode tampilan data BKN">
              <button
                type="button"
                role="tab"
                aria-selected={panelMode === 'infografis'}
                className={`segmented-btn ${panelMode === 'infografis' ? 'active' : ''}`}
                onClick={() => setPanelMode('infografis')}
              >
                Infografis
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={panelMode === 'tabel'}
                className={`segmented-btn ${panelMode === 'tabel' ? 'active' : ''}`}
                onClick={() => setPanelMode('tabel')}
              >
                Tabel Persaingan ({summary.agencyCount})
              </button>
            </div>

            {panelMode === 'infografis' && (
              <div className="bkn-chart-switcher" role="tablist" aria-label="Pilih jenis infografis BKN">
                <button
                  type="button"
                  role="tab"
                  aria-selected={chartKind === 'ratio'}
                  className={`bkn-chart-pill ${chartKind === 'ratio' ? 'active' : ''}`}
                  onClick={() => setChartKind('ratio')}
                >
                  Keketatan
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={chartKind === 'volume'}
                  className={`bkn-chart-pill ${chartKind === 'volume' ? 'active' : ''}`}
                  onClick={() => setChartKind('volume')}
                >
                  Volume &amp; Submit
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={chartKind === 'growth'}
                  className={`bkn-chart-pill ${chartKind === 'growth' ? 'active' : ''}`}
                  onClick={() => setChartKind('growth')}
                >
                  Lonjakan {bundle.previousLabel.split(' ').slice(0, 2).join(' ')} →{' '}
                  {bundle.releasedLabel.split(' ').slice(0, 2).join(' ')}
                </button>
              </div>
            )}
          </div>

          {/* MODE 1: INFOGRAFIS */}
          {panelMode === 'infografis' && (
            <div className="bkn-chart-box">
              {/* CHART 1: PELAMAR PER KURSI (KEKETATAN BERWARNA + GARIS RATA-RATA) */}
              {chartKind === 'ratio' && (
                <>
                  <div className="bkn-chart-head">
                    <div>
                      <h3 className="bkn-chart-title">Pelamar per Kursi (Keketatan Riil)</h3>
                      <p className="bkn-chart-desc">
                        Makin panjang makin ketat. Garis putus-putus = rata-rata nasional{' '}
                        <strong className="mono">{formatBknRatio(summary.avgRatio)}×</strong>. Ketuk
                        baris untuk detail &amp; lihat formasi.
                      </p>
                    </div>
                    <div className="bkn-filter-chips" role="group" aria-label="Filter urutan keketatan">
                      <button
                        type="button"
                        className={`bkn-mini-chip ${ratioFilter === 'top_tight' ? 'active' : ''}`}
                        onClick={() => setRatioFilter('top_tight')}
                      >
                        Top 8 Terketat
                      </button>
                      <button
                        type="button"
                        className={`bkn-mini-chip ${ratioFilter === 'top_loose' ? 'active' : ''}`}
                        onClick={() => setRatioFilter('top_loose')}
                      >
                        Top 8 Terlonggar
                      </button>
                      <button
                        type="button"
                        className={`bkn-mini-chip ${ratioFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setRatioFilter('all')}
                      >
                        Semua ({rows.length})
                      </button>
                    </div>
                  </div>

                  <div className="bkn-legend-row">
                    <span className="bkn-legend-item">
                      <i className="bkn-dot" style={{ background: BKN_TIER_META.SANGAT_KETAT.barColor }} />
                      Sangat ketat (&gt;20×)
                    </span>
                    <span className="bkn-legend-item">
                      <i className="bkn-dot" style={{ background: BKN_TIER_META.KETAT_SEDANG.barColor }} />
                      Ketat–sedang (5–20×)
                    </span>
                    <span className="bkn-legend-item">
                      <i className="bkn-dot" style={{ background: BKN_TIER_META.LONGGAR.barColor }} />
                      Peluang longgar (&lt;5×)
                    </span>
                  </div>

                  <div className="bkn-bars-list">
                    {ratioRows.map((row) => {
                      const pct = Math.max(2, (row.ratio / maxRatio) * 100);
                      const isSel = selectedAgencyKey === row.normalizedKey;
                      const meta = BKN_TIER_META[row.tier];
                      return (
                        <button
                          key={row.normalizedKey}
                          type="button"
                          className={`bkn-bar-row ${isSel ? 'is-selected' : ''}`}
                          onClick={() => handleToggleRowSelect(row)}
                          aria-pressed={isSel}
                        >
                          <span className="bkn-bar-label" title={row.name}>
                            {row.shortName}
                          </span>
                          <span className="bkn-bar-track">
                            <span
                              className="bkn-avg-marker"
                              style={{ left: `${avgLinePct}%` }}
                              aria-hidden="true"
                            />
                            <span
                              className="bkn-bar-fill"
                              style={{ width: `${pct}%`, backgroundColor: meta.barColor }}
                            />
                          </span>
                          <span className="bkn-bar-val mono">{formatBknRatio(row.ratio)}×</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* CHART 2: VOLUME PELAMAR (SUDAH SUBMIT VS BELUM SUBMIT) */}
              {chartKind === 'volume' && (
                <>
                  <div className="bkn-chart-head">
                    <div>
                      <h3 className="bkn-chart-title">Pelamar per Instansi (Submit vs Belum Submit)</h3>
                      <p className="bkn-chart-desc">
                        Diurutkan dari pelamar terbanyak. Pelamar belum submit masih berpotensi pindah
                        instansi sebelum penutupan.
                      </p>
                    </div>
                    <div className="bkn-filter-chips">
                      <button
                        type="button"
                        className={`bkn-mini-chip ${!showAllVolume ? 'active' : ''}`}
                        onClick={() => setShowAllVolume(false)}
                      >
                        Top 8 Terbanyak
                      </button>
                      <button
                        type="button"
                        className={`bkn-mini-chip ${showAllVolume ? 'active' : ''}`}
                        onClick={() => setShowAllVolume(true)}
                      >
                        Semua ({rows.length})
                      </button>
                    </div>
                  </div>

                  <div className="bkn-legend-row">
                    <span className="bkn-legend-item">
                      <i className="bkn-dot" style={{ background: '#0074D9' }} />
                      Sudah submit ({formatBknInt(summary.totalSubmitted)})
                    </span>
                    <span className="bkn-legend-item">
                      <i className="bkn-dot" style={{ background: '#93C5FD' }} />
                      Belum submit ({formatBknInt(summary.totalUnsubmitted)})
                    </span>
                  </div>

                  <div className="bkn-bars-list">
                    {volumeRows.map((row) => {
                      const totalPct = Math.max(3, (row.applicantsNow / maxApplicants) * 100);
                      const subSharePct =
                        row.applicantsNow > 0 ? (row.submitted / row.applicantsNow) * 100 : 0;
                      const isSel = selectedAgencyKey === row.normalizedKey;
                      return (
                        <button
                          key={row.normalizedKey}
                          type="button"
                          className={`bkn-bar-row ${isSel ? 'is-selected' : ''}`}
                          onClick={() => handleToggleRowSelect(row)}
                          aria-pressed={isSel}
                        >
                          <span className="bkn-bar-label" title={row.name}>
                            {row.shortName}
                          </span>
                          <span className="bkn-bar-track">
                            <span className="bkn-stacked-wrap" style={{ width: `${totalPct}%` }}>
                              <span
                                className="bkn-stacked-sub"
                                style={{ width: `${subSharePct}%` }}
                              />
                              <span className="bkn-stacked-unsub" />
                            </span>
                          </span>
                          <span className="bkn-bar-val mono">{formatBknInt(row.applicantsNow)}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* CHART 3: PERTUMBUHAN PELAMAR 1 DES -> 4 DES */}
              {chartKind === 'growth' && (
                <>
                  <div className="bkn-chart-head">
                    <div>
                      <h3 className="bkn-chart-title">
                        Pertumbuhan Pelamar ({bundle.previousLabel.split(',')[0]} →{' '}
                        {bundle.releasedLabel.split(',')[0]})
                      </h3>
                      <p className="bkn-chart-desc">
                        Diurutkan dari tambahan pelamar terbesar. Titik kiri = {bundle.previousLabel},
                        titik kanan = {bundle.releasedLabel}.
                      </p>
                    </div>
                    <div className="bkn-filter-chips">
                      <button
                        type="button"
                        className={`bkn-mini-chip ${!showAllGrowth ? 'active' : ''}`}
                        onClick={() => setShowAllGrowth(false)}
                      >
                        Top 8 Lonjakan
                      </button>
                      <button
                        type="button"
                        className={`bkn-mini-chip ${showAllGrowth ? 'active' : ''}`}
                        onClick={() => setShowAllGrowth(true)}
                      >
                        Semua ({rows.length})
                      </button>
                    </div>
                  </div>

                  <div className="bkn-legend-row">
                    <span className="bkn-legend-item">
                      <i className="bkn-dot" style={{ background: '#F59E0B' }} />
                      {bundle.previousLabel}
                    </span>
                    <span className="bkn-legend-item">
                      <i className="bkn-dot" style={{ background: '#0074D9' }} />
                      {bundle.releasedLabel}
                    </span>
                  </div>

                  <div className="bkn-bars-list">
                    {growthRows.map((row) => {
                      const prevPct = Math.min(98, (row.applicantsPrev / maxApplicants) * 100);
                      const nowPct = Math.min(99, Math.max(prevPct + 1.5, (row.applicantsNow / maxApplicants) * 100));
                      const isSel = selectedAgencyKey === row.normalizedKey;
                      return (
                        <button
                          key={row.normalizedKey}
                          type="button"
                          className={`bkn-bar-row ${isSel ? 'is-selected' : ''}`}
                          onClick={() => handleToggleRowSelect(row)}
                          aria-pressed={isSel}
                        >
                          <span className="bkn-bar-label" title={row.name}>
                            {row.shortName}
                          </span>
                          <span className="bkn-bar-track bkn-dumbbell-track">
                            <span
                              className="bkn-dumbbell-line"
                              style={{ left: `${prevPct}%`, width: `${Math.max(1.5, nowPct - prevPct)}%` }}
                            />
                            <span
                              className="bkn-dumbbell-dot bkn-dot-prev"
                              style={{ left: `${prevPct}%` }}
                            />
                            <span
                              className="bkn-dumbbell-dot bkn-dot-now"
                              style={{ left: `${nowPct}%` }}
                            />
                          </span>
                          <span className="bkn-bar-val bkn-bar-val-growth mono">
                            +{formatBknInt(row.growth)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* Interactive Selected Agency Detail Strip */}
              {selectedRow && (
                <div className="bkn-detail-strip" role="region" aria-label={`Rincian ${selectedRow.name}`}>
                  <div className="bkn-detail-info">
                    <div className="bkn-detail-head">
                      {getAgencyMeta(selectedRow.name)?.iconUrl && (
                        <img
                          src={getAgencyMeta(selectedRow.name)!.iconUrl}
                          alt=""
                          width={24}
                          height={24}
                          className="bkn-agency-emblem"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <strong>{selectedRow.name}</strong>
                      <span className={`tag tag-${BKN_TIER_META[selectedRow.tier].tone}`}>
                        {formatBknRatio(selectedRow.ratio)}×/kursi ·{' '}
                        {BKN_TIER_META[selectedRow.tier].label}
                      </span>
                    </div>
                    <div className="bkn-detail-metrics mono">
                      <span>Kursi: {formatBknInt(selectedRow.seats)}</span>
                      <span>·</span>
                      <span>
                        Pelamar: {formatBknInt(selectedRow.applicantsNow)} (+
                        {formatBknInt(selectedRow.growth)})
                      </span>
                      <span>·</span>
                      <span>
                        Submit: {formatBknInt(selectedRow.submitted)} (
                        {formatBknPct(selectedRow.submittedPct)})
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm bkn-drill-btn"
                    onClick={() => onSelectAgency(selectedRow.name)}
                  >
                    Lihat formasi {selectedRow.shortName} →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* MODE 2: TABEL PERSAINGAN INTERAKTIF */}
          {panelMode === 'tabel' && (
            <div className="bkn-table-box">
              <div className="bkn-table-toolbar">
                <input
                  type="search"
                  name="bknAgencySearch"
                  autoComplete="off"
                  className="form-input bkn-table-search"
                  placeholder="Cari nama instansi (mis. BPKP, Kemenkeu, Kemenhut)…"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  aria-label="Cari instansi di tabel persaingan BKN"
                />
                <span className="bkn-table-hint">
                  Klik judul kolom untuk urutkan · Klik instansi untuk lihat formasi
                </span>
              </div>

              <div className="bkn-table-scroll">
                <table className="bkn-table">
                  <thead>
                    <tr>
                      <th>
                        <button type="button" className="bkn-th-btn" onClick={() => handleSortColumn('name')}>
                          Instansi{sortArrow('name')}
                        </button>
                      </th>
                      <th className="num">
                        <button type="button" className="bkn-th-btn" onClick={() => handleSortColumn('seats')}>
                          Kursi{sortArrow('seats')}
                        </button>
                      </th>
                      <th className="num">
                        <button
                          type="button"
                          className="bkn-th-btn"
                          onClick={() => handleSortColumn('applicantsNow')}
                        >
                          Pelamar{sortArrow('applicantsNow')}
                        </button>
                      </th>
                      <th className="num">
                        <button
                          type="button"
                          className="bkn-th-btn"
                          onClick={() => handleSortColumn('submittedPct')}
                        >
                          Submit{sortArrow('submittedPct')}
                        </button>
                      </th>
                      <th className="num">
                        <button type="button" className="bkn-th-btn" onClick={() => handleSortColumn('ratio')}>
                          Pelamar/Kursi{sortArrow('ratio')}
                        </button>
                      </th>
                      <th className="num">
                        <button type="button" className="bkn-th-btn" onClick={() => handleSortColumn('growth')}>
                          Lonjakan{sortArrow('growth')}
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row) => {
                      const meta = BKN_TIER_META[row.tier];
                      return (
                        <tr key={row.normalizedKey}>
                          <td>
                            <button
                              type="button"
                              className="bkn-agency-link"
                              onClick={() => onSelectAgency(row.name)}
                              title={`Filter formasi ${row.name}`}
                            >
                              <span className="bkn-agency-cell">
                                {getAgencyMeta(row.name)?.iconUrl && (
                                  <img
                                    src={getAgencyMeta(row.name)!.iconUrl}
                                    alt=""
                                    width={22}
                                    height={22}
                                    className="bkn-agency-emblem"
                                    loading="lazy"
                                    decoding="async"
                                  />
                                )}
                                <span className="bkn-agency-text">
                                  <strong>{row.shortName}</strong>
                                  {row.shortName !== row.name && <span>{row.name}</span>}
                                </span>
                              </span>
                            </button>
                          </td>
                          <td className="num mono">{formatBknInt(row.seats)}</td>
                          <td className="num mono">
                            <strong>{formatBknInt(row.applicantsNow)}</strong>
                            <span className="bkn-td-sub">
                              dari {formatBknInt(row.applicantsPrev)}
                            </span>
                          </td>
                          <td className="num mono">
                            {formatBknInt(row.submitted)}
                            <span className="bkn-td-sub">{formatBknPct(row.submittedPct)}</span>
                          </td>
                          <td className="num">
                            <span className={`tag tag-${meta.tone} mono`}>
                              {formatBknRatio(row.ratio)}×
                            </span>
                          </td>
                          <td className="num mono bkn-td-growth">+{formatBknInt(row.growth)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Official Source & Disclaimer */}
          <p className="bkn-disclaimer">
            <strong>Sumber:</strong> {bundle.source} (data per {bundle.releasedLabel}; pembanding{' '}
            {bundle.previousLabel}). {bundle.disclaimer}
          </p>
        </div>
      )}
    </section>
  );
}
