import { useEffect, useMemo, useState } from 'react';
import {
  CAT_BKN_DAILY_SESSIONS,
  SSCASN_2026_AGENCIES,
  SSCASN_2026_METADATA,
  SSCASN_2026_REGISTRATION_FLOW,
  SSCASN_2026_STAGES,
  TIMELINE_PHASE_META,
  getActiveAndNextStages,
  getDaysUntil,
  getStageStatus,
  type TimelinePhase,
} from '../data/sscasnTimeline';

const FLOW_STORAGE_KEY = 'lokauji_sscasn2026_flow_checklist_v1';
const STAGE_CHECKLIST_KEY = 'lokauji_sscasn2026_stage_checklist_v1';

interface TimelineViewProps {
  onGoExam: () => void;
  onGoMaterials: () => void;
}

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function formatCountdown(days: number): string {
  if (days > 0) return `H-${days}`;
  if (days === 0) return 'Hari ini';
  return `Lewat ${Math.abs(days)} hari`;
}

export function TimelineView({ onGoExam, onGoMaterials }: TimelineViewProps) {
  // Default to "Umum (Nasional)" as the first dropdown option
  const [selectedAgencyId, setSelectedAgencyId] = useState<string>('umum');
  const [phaseFilter, setPhaseFilter] = useState<'ALL' | TimelinePhase>('ALL');
  const [sessionDayTab, setSessionDayTab] = useState<'REGULAR' | 'FRIDAY'>('REGULAR');
  const [checkedFlowIds, setCheckedFlowIds] = useState<string[]>(() =>
    loadStringArray(FLOW_STORAGE_KEY)
  );
  const [checkedStageIds, setCheckedStageIds] = useState<string[]>(() =>
    loadStringArray(STAGE_CHECKLIST_KEY)
  );
  // Collapsed by default — click any stage node to view details & notes
  const [expandedStageIds, setExpandedStageIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(FLOW_STORAGE_KEY, JSON.stringify(checkedFlowIds));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedFlowIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STAGE_CHECKLIST_KEY, JSON.stringify(checkedStageIds));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedStageIds]);

  const now = useMemo(() => new Date(), []);
  const { activeStages, nextStage } = useMemo(() => getActiveAndNextStages(now), [now]);

  const selectedAgency =
    SSCASN_2026_AGENCIES.find((a) => a.id === selectedAgencyId) ?? SSCASN_2026_AGENCIES[0];

  const daysToRegClose = getDaysUntil('2026-12-21', now);
  const daysToSkdStart = getDaysUntil('2027-02-02', now);
  const daysToSkbStart = getDaysUntil('2027-03-30', now);

  const visibleStages = useMemo(() => {
    if (phaseFilter === 'ALL') return SSCASN_2026_STAGES;
    return SSCASN_2026_STAGES.filter((s) => s.phase === phaseFilter);
  }, [phaseFilter]);

  const visibleSessions = useMemo(
    () => CAT_BKN_DAILY_SESSIONS.filter((s) => s.dayType === sessionDayTab),
    [sessionDayTab]
  );

  const toggleFlowStep = (id: string) => {
    setCheckedFlowIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleStageChecked = (id: string) => {
    setCheckedStageIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleStageExpanded = (id: string) => {
    setExpandedStageIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allVisibleExpanded =
    visibleStages.length > 0 && visibleStages.every((s) => expandedStageIds.includes(s.id));

  const toggleExpandAllStages = () => {
    if (allVisibleExpanded) {
      setExpandedStageIds([]);
    } else {
      setExpandedStageIds(visibleStages.map((s) => s.id));
    }
  };

  const stageChecklistPct = Math.round(
    (checkedStageIds.length / SSCASN_2026_STAGES.length) * 100
  );
  const flowProgressPct = Math.round(
    (checkedFlowIds.length / SSCASN_2026_REGISTRATION_FLOW.length) * 100
  );

  return (
    <div>
      {/* 1. Compact Header */}
      <div className="section-header">
        <div>
          <div className="section-kicker">
            {SSCASN_2026_METADATA.legalBasis} · {SSCASN_2026_METADATA.totalFormations}
          </div>
          <h1 className="page-title">Jadwal &amp; Alur SSCASN 2026</h1>
        </div>
        <div className="timeline-head-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onGoExam}
            aria-label="Mulai Simulasi CAT SKD dan SKB"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
            <span>Simulasi CAT</span>
          </button>
          <a
            href={SSCASN_2026_METADATA.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Portal SSCASN</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>

      {/* 2. Live Countdown Strip + Clean Agency Dropdown Selector */}
      <section className="ledger-panel" style={{ marginBottom: '20px' }} aria-label="Ringkasan status dan pilih instansi">
        <div className="telemetry-strip" style={{ marginTop: 0, marginBottom: '16px' }}>
          <div className="telemetry-cell">
            <div className="telemetry-label">
              <span>Tahap berlangsung</span>
              <span className="tag tag-pass">Aktif</span>
            </div>
            <div className="telemetry-value" style={{ fontSize: '17px' }}>
              {activeStages.length > 0
                ? activeStages[activeStages.length - 1].title
                : nextStage?.title ?? 'Selesai'}
            </div>
            <div className="telemetry-sub mono">
              {activeStages.length > 0
                ? activeStages[activeStages.length - 1].dateLabel
                : nextStage
                  ? `Berikutnya: ${nextStage.dateLabel}`
                  : '15/15 tahap rampung'}
            </div>
          </div>

          <div className="telemetry-cell">
            <div className="telemetry-label">
              <span>Tutup daftar SSCASN</span>
              <span className="mono">21 Des 2026</span>
            </div>
            <div className="telemetry-value">{formatCountdown(daysToRegClose)}</div>
            <div className="telemetry-sub">Pendaftaran 27 Nov – 21 Des 2026</div>
          </div>

          <div className="telemetry-cell">
            <div className="telemetry-label">
              <span>Mulai SKD / SKB CAT</span>
              <span className="mono">2 Feb / 30 Mar</span>
            </div>
            <div className="telemetry-value">{formatCountdown(daysToSkdStart)}</div>
            <div className="telemetry-sub">SKB CAT {formatCountdown(daysToSkbStart)} (30 Mar 2027)</div>
          </div>
        </div>

        {/* Clean Single Dropdown for Instansi (Default: Umum Nasional) */}
        <div className="agency-dropdown-card">
          <div className="agency-dropdown-field">
            <label htmlFor="agency-select" className="field-label" style={{ fontWeight: 600 }}>
              Instansi Tujuan CPNS 2026
            </label>
            <select
              id="agency-select"
              className="select"
              value={selectedAgency.id}
              onChange={(e) => setSelectedAgencyId(e.target.value)}
            >
              {SSCASN_2026_AGENCIES.map((agency) => (
                <option key={agency.id} value={agency.id}>
                  {agency.id === 'umum'
                    ? 'Umum — Seluruh Instansi Nasional (Default)'
                    : `${agency.shortName} — ${agency.name}`}
                </option>
              ))}
            </select>
          </div>

          <div className="agency-dropdown-meta">
            <div className="agency-dropdown-info">
              <div className="agency-dropdown-focus">{selectedAgency.focusTag}</div>
              {selectedAgency.toeflNote && (
                <div className="agency-dropdown-note">{selectedAgency.toeflNote}</div>
              )}
            </div>
            <a
              href={selectedAgency.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink btn-sm"
              title={`Buka portal ${selectedAgency.portalLabel}`}
            >
              <span>Portal {selectedAgency.shortName === 'Umum (Nasional)' ? 'SSCASN' : selectedAgency.shortName}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Main Split: Compact Click-to-Expand 15-Stage Flowchart + Right Column */}
      <div className="timeline-layout">
        {/* Left: 15-Stage Flowchart Diagram with Participant Checklist */}
        <section className="ledger-panel" aria-labelledby="timeline-stages-heading">
          <div className="flowchart-header">
            <div style={{ minWidth: 0 }}>
              <div className="section-kicker">Jadwal resmi 15 tahap (Nov 2026 – Mei 2027)</div>
              <h2 id="timeline-stages-heading" className="section-title">
                Alur &amp; Tanggal Pengadaan {selectedAgency.shortName}
              </h2>
              <p className="flowchart-hint">
                Klik tahap mana saja untuk melihat rincian &amp; catatan. Centang kotak di kanan untuk melacak progresmu.
              </p>
            </div>

            <div className="flowchart-progress-pill">
              <span className="tag tag-pass mono">
                ✓ {checkedStageIds.length}/15 ({stageChecklistPct}%)
              </span>
            </div>
          </div>

          {/* Participant 15-Stage Checklist Progress Bar */}
          <div
            className="mastery-track"
            style={{ marginBottom: '14px' }}
            role="progressbar"
            aria-label="Progres checklist 15 tahap peserta"
            aria-valuenow={stageChecklistPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="mastery-fill" style={{ width: `${stageChecklistPct}%` }} />
          </div>

          {/* Phase Filter Row + Expand/Collapse All */}
          <div className="flowchart-toolbar">
            <div className="flowchart-phase-pills" role="group" aria-label="Filter fase alur">
              <button
                type="button"
                className={`btn btn-sm ${phaseFilter === 'ALL' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setPhaseFilter('ALL')}
              >
                Semua
              </button>
              {(['ADMINISTRASI', 'SKD', 'SKB', 'PEMBERKASAN'] as TimelinePhase[]).map((phase) => (
                <button
                  key={phase}
                  type="button"
                  className={`btn btn-sm ${phaseFilter === phase ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setPhaseFilter(phase)}
                >
                  {phase === 'PEMBERKASAN' ? 'DRH' : TIMELINE_PHASE_META[phase].short}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={toggleExpandAllStages}
            >
              {allVisibleExpanded ? 'Ringkas semua' : 'Buka rincian'}
            </button>
          </div>

          {/* Clean Connected Flowchart Diagram */}
          <ol className="flowchart-list">
            {visibleStages.map((stage, idx) => {
              const status = getStageStatus(stage, now);
              const daysUntilStart = getDaysUntil(stage.startDate, now);
              const daysUntilEnd = getDaysUntil(stage.endDate, now);
              const isExpanded = expandedStageIds.includes(stage.id);
              const isChecked = checkedStageIds.includes(stage.id);
              const isLast = idx === visibleStages.length - 1;

              return (
                <li
                  key={stage.id}
                  className={`flowchart-node ${status === 'ACTIVE' ? 'is-active' : ''} ${
                    isChecked ? 'is-checked' : ''
                  } ${isExpanded ? 'is-expanded' : ''}`}
                >
                  {/* Vertical Flowchart Connector Rail */}
                  <div className="flowchart-rail" aria-hidden="true">
                    <span
                      className={`flowchart-step-dot mono ${
                        isChecked
                          ? 'dot-checked'
                          : status === 'ACTIVE'
                            ? 'dot-active'
                            : status === 'DONE'
                              ? 'dot-done'
                              : ''
                      }`}
                    >
                      {isChecked ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        String(stage.step).padStart(2, '0')
                      )}
                    </span>
                    {!isLast && <span className="flowchart-connector" />}
                  </div>

                  {/* Compact Node Card (Click to Expand Detail & Notes) */}
                  <div className="flowchart-card">
                    <div className="flowchart-card-row">
                      <button
                        type="button"
                        className="flowchart-card-trigger"
                        aria-expanded={isExpanded}
                        onClick={() => toggleStageExpanded(stage.id)}
                      >
                        <div className="flowchart-card-meta">
                          <span className="flowchart-date mono">{stage.dateLabel}</span>
                          {status === 'ACTIVE' && (
                            <span className="tag tag-lime">
                              Aktif{daysUntilEnd >= 0 ? ` · ${daysUntilEnd}h` : ''}
                            </span>
                          )}
                          {status === 'DONE' && <span className="tag">Lewat</span>}
                          {status === 'UPCOMING' && (
                            <span className="tag tag-blue">{formatCountdown(daysUntilStart)}</span>
                          )}
                        </div>
                        <div className="flowchart-title-line">
                          <span className="flowchart-stage-title">{stage.title}</span>
                          <span className="flowchart-chevron" aria-hidden="true">
                            {isExpanded ? '▴' : '▾'}
                          </span>
                        </div>
                      </button>

                      {/* Participant Stage Checklist Toggle */}
                      <label
                        className={`flowchart-check-btn ${isChecked ? 'checked' : ''}`}
                        title={isChecked ? 'Tandai tahap belum selesai' : 'Centang tahap sudah selesai'}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          aria-label={`Checklist tahap ${stage.step}: ${stage.title}`}
                          onChange={() => toggleStageChecked(stage.id)}
                        />
                      </label>
                    </div>

                    {/* Details & Notes ONLY visible when clicked */}
                    {isExpanded && (
                      <div className="flowchart-detail-drawer">
                        <p className="timeline-stage-desc">{stage.detail}</p>
                        {stage.actionTip && (
                          <div className="timeline-tip-line">
                            <strong>Catatan:</strong> {stage.actionTip}
                          </div>
                        )}
                        {(stage.phase === 'SKD' || stage.phase === 'SKB') && (
                          <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={onGoExam}
                            >
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <polygon points="6 4 20 12 6 20 6 4" />
                              </svg>
                              <span>Latih Simulasi {stage.phase}</span>
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={onGoMaterials}
                            >
                              Baca Materi
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right Column: 7-Step Registration Checklist + Daily CAT Sessions + Official Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* 7-Step Registration Flow Checklist */}
          <section className="ledger-panel" aria-labelledby="flow-heading">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
              }}
            >
              <div>
                <div className="section-kicker">Checklist berkas &amp; akun SSCASN</div>
                <h2 id="flow-heading" className="section-title">
                  Persiapan Pelamar (7 Langkah)
                </h2>
              </div>
              <span className="tag tag-pass mono">
                {checkedFlowIds.length}/{SSCASN_2026_REGISTRATION_FLOW.length} ({flowProgressPct}%)
              </span>
            </div>

            <div
              className="mastery-track"
              style={{ marginBottom: '14px' }}
              role="progressbar"
              aria-label="Progres persiapan 7 langkah pelamar"
              aria-valuenow={flowProgressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="mastery-fill" style={{ width: `${flowProgressPct}%` }} />
            </div>

            <div className="flow-checklist">
              {SSCASN_2026_REGISTRATION_FLOW.map((item) => {
                const checked = checkedFlowIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flow-check-row ${checked ? 'checked' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFlowStep(item.id)}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--ink-primary)' }}>
                        <span className="mono" style={{ color: 'var(--ink-muted)', marginRight: '6px' }}>
                          {item.step}.
                        </span>
                        {item.title}
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '2px' }}>
                        {item.checklistNote}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Official Daily CAT BKN Session Reference */}
          <section className="ledger-panel" aria-labelledby="cat-sessions-heading">
            <div style={{ marginBottom: '12px' }}>
              <div className="section-kicker">Acuan sesi harian CAT BKN</div>
              <h2 id="cat-sessions-heading" className="section-title">
                Jadwal Sesi SKD / SKB
              </h2>
            </div>

            <div
              className="segmented-group timeline-session-tabs"
              style={{ marginBottom: '12px' }}
              role="group"
              aria-label="Pilih hari ujian CAT"
            >
              <button
                type="button"
                className={`segmented-btn ${sessionDayTab === 'REGULAR' ? 'active' : ''}`}
                aria-pressed={sessionDayTab === 'REGULAR'}
                onClick={() => setSessionDayTab('REGULAR')}
              >
                Reguler (4 Sesi)
              </button>
              <button
                type="button"
                className={`segmented-btn ${sessionDayTab === 'FRIDAY' ? 'active' : ''}`}
                aria-pressed={sessionDayTab === 'FRIDAY'}
                onClick={() => setSessionDayTab('FRIDAY')}
              >
                Jumat (2 Sesi)
              </button>
            </div>

            <div className="table-wrap">
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th>Sesi</th>
                    <th>Registrasi</th>
                    <th>Ujian CAT</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleSessions.map((row) => (
                    <tr key={row.session}>
                      <td>
                        <strong>{row.session}</strong>
                      </td>
                      <td className="mono">{row.registrationTime}</td>
                      <td className="mono">{row.examTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Official BKN Links & Helpdesk */}
          <section className="ledger-panel" aria-labelledby="bkn-links-heading">
            <div className="section-kicker">Kanal resmi BKN</div>
            <h2 id="bkn-links-heading" className="section-title" style={{ marginBottom: '12px' }}>
              Tautan &amp; Helpdesk SSCASN
            </h2>
            <div className="official-links-grid">
              <a
                href={SSCASN_2026_METADATA.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Portal SSCASN
              </a>
              <a
                href={SSCASN_2026_METADATA.formasiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Daftar Formasi
              </a>
              <a
                href={SSCASN_2026_METADATA.helpdeskUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Helpdesk CASN
              </a>
              <a
                href={SSCASN_2026_METADATA.dasarHukumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Dasar Hukum
              </a>
            </div>
            <div style={{ fontSize: '12px', color: 'var(--ink-muted)', marginTop: '12px', lineHeight: 1.5 }}>
              {SSCASN_2026_METADATA.contactPhone} · {SSCASN_2026_METADATA.contactEmail}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
