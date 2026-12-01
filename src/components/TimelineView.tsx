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

interface TimelineViewProps {
  onGoExam: () => void;
  onGoMaterials: () => void;
}

function loadCheckedSteps(): string[] {
  try {
    const raw = localStorage.getItem(FLOW_STORAGE_KEY);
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
  const [selectedAgencyId, setSelectedAgencyId] = useState<string>('bpkp');
  const [phaseFilter, setPhaseFilter] = useState<'ALL' | TimelinePhase>('ALL');
  const [sessionDayTab, setSessionDayTab] = useState<'REGULAR' | 'FRIDAY'>('REGULAR');
  const [checkedFlowIds, setCheckedFlowIds] = useState<string[]>(() => loadCheckedSteps());

  useEffect(() => {
    try {
      localStorage.setItem(FLOW_STORAGE_KEY, JSON.stringify(checkedFlowIds));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedFlowIds]);

  const now = useMemo(() => new Date(), []);
  const { activeStages, nextStage, completedCount } = useMemo(
    () => getActiveAndNextStages(now),
    [now]
  );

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

  const flowProgressPct = Math.round(
    (checkedFlowIds.length / SSCASN_2026_REGISTRATION_FLOW.length) * 100
  );

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-kicker">
            {SSCASN_2026_METADATA.legalBasis} · {SSCASN_2026_METADATA.totalFormations}
          </div>
          <h1 className="page-title">Timeline Pengadaan SSCASN 2026</h1>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost" onClick={onGoExam}>
            Simulasi CAT SKD/SKB
          </button>
          <a
            href={SSCASN_2026_METADATA.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Buka sscasn.bkn.go.id
          </a>
        </div>
      </div>

      {/* Live Milestone & Countdown Ledger */}
      <section className="ledger-panel" style={{ marginBottom: '20px' }} aria-label="Ringkasan status seleksi saat ini">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}
        >
          <div>
            <div className="section-kicker">{SSCASN_2026_METADATA.programTitle}</div>
            <h2 className="section-title">{SSCASN_2026_METADATA.programSubtitle}</h2>
          </div>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
            {SSCASN_2026_METADATA.lastVerifiedLabel}
          </span>
        </div>

        <div className="telemetry-strip" style={{ marginTop: '12px' }}>
          <div className="telemetry-cell">
            <div className="telemetry-label">
              <span>Tahap berlangsung</span>
              <span className="tag tag-pass">Aktif</span>
            </div>
            <div className="telemetry-value" style={{ fontSize: '18px' }}>
              {activeStages.length > 0
                ? activeStages[activeStages.length - 1].title
                : nextStage?.title ?? 'Selesai'}
            </div>
            <div className="telemetry-sub mono">
              {activeStages.length > 0
                ? activeStages.map((s) => `${s.title} (${s.dateLabel})`).join(' · ')
                : nextStage
                  ? `Berikutnya: ${nextStage.dateLabel}`
                  : 'Seluruh 15 tahap rampung'}
            </div>
          </div>

          <div className="telemetry-cell">
            <div className="telemetry-label">
              <span>Batas pendaftaran SSCASN</span>
              <span className="mono">21 Des 2026</span>
            </div>
            <div className="telemetry-value">{formatCountdown(daysToRegClose)}</div>
            <div className="telemetry-sub">
              Pendaftaran online 27 Nov – 21 Des 2026 ({completedCount}/15 tahap selesai)
            </div>
          </div>

          <div className="telemetry-cell">
            <div className="telemetry-label">
              <span>Pelaksanaan SKD & SKB CAT</span>
              <span className="mono">2 Feb / 30 Mar 2027</span>
            </div>
            <div className="telemetry-value">{formatCountdown(daysToSkdStart)}</div>
            <div className="telemetry-sub">
              SKD 2–21 Feb 2027 · SKB CAT {formatCountdown(daysToSkbStart)} (30 Mar – 6 Apr 2027)
            </div>
          </div>
        </div>
      </section>

      {/* Official Instansi Selector (Matches sscasn.bkn.go.id) */}
      <section className="ledger-panel" style={{ marginBottom: '20px' }} aria-labelledby="instansi-heading">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}
        >
          <div>
            <div className="section-kicker">Instansi terdaftar di portal SSCASN Nasional 2026</div>
            <h2 id="instansi-heading" className="section-title">
              Pantau Tautan Resmi Instansi Tujuan
            </h2>
          </div>
          <a
            href={SSCASN_2026_METADATA.formasiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
          >
            Cek Formasi di SSCASN
          </a>
        </div>

        <div className="agency-chip-grid" role="group" aria-label="Pilih instansi Seleksi CASN 2026">
          {SSCASN_2026_AGENCIES.map((agency) => (
            <button
              key={agency.id}
              type="button"
              className={`agency-chip ${selectedAgency.id === agency.id ? 'active' : ''}`}
              aria-pressed={selectedAgency.id === agency.id}
              onClick={() => setSelectedAgencyId(agency.id)}
            >
              <span>{agency.shortName}</span>
            </button>
          ))}
        </div>

        <div className="agency-detail-bar">
          <div>
            <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--ink-primary)' }}>
              {selectedAgency.name}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '2px' }}>
              Klaster: {selectedAgency.focusTag}
              {selectedAgency.toeflNote ? ` · ${selectedAgency.toeflNote}` : ''}
            </div>
          </div>
          <a
            href={selectedAgency.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink btn-sm"
          >
            Buka {selectedAgency.portalLabel}
          </a>
        </div>
      </section>

      {/* Main Split: 15 Official Timeline Stages + Right Column (Registration Flow + Daily CAT Sessions) */}
      <div className="timeline-layout">
        {/* Left: 15-Stage Official Timeline Ledger */}
        <section className="ledger-panel" aria-labelledby="timeline-stages-heading">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '16px',
              paddingBottom: '12px',
              borderBottom: '1px solid var(--border-hairline)',
            }}
          >
            <div>
              <div className="section-kicker">Jadwal resmi 15 tahap (Nov 2026 – Mei 2027)</div>
              <h2 id="timeline-stages-heading" className="section-title">
                Alur & Tanggal Pengadaan {selectedAgency.shortName}
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }} role="group" aria-label="Filter fase timeline">
              <button
                type="button"
                className={`btn btn-sm ${phaseFilter === 'ALL' ? 'btn-ink' : 'btn-ghost'}`}
                onClick={() => setPhaseFilter('ALL')}
              >
                Semua (15)
              </button>
              {(['ADMINISTRASI', 'SKD', 'SKB', 'PEMBERKASAN'] as TimelinePhase[]).map((phase) => (
                <button
                  key={phase}
                  type="button"
                  className={`btn btn-sm ${phaseFilter === phase ? 'btn-ink' : 'btn-ghost'}`}
                  onClick={() => setPhaseFilter(phase)}
                >
                  {TIMELINE_PHASE_META[phase].short}
                </button>
              ))}
            </div>
          </div>

          <ol className="timeline-list">
            {visibleStages.map((stage) => {
              const status = getStageStatus(stage, now);
              const daysUntilStart = getDaysUntil(stage.startDate, now);
              const daysUntilEnd = getDaysUntil(stage.endDate, now);

              return (
                <li
                  key={stage.id}
                  className={`timeline-item ${
                    status === 'ACTIVE'
                      ? 'timeline-item-active'
                      : status === 'DONE'
                        ? 'timeline-item-done'
                        : ''
                  }`}
                >
                  <div className="timeline-step-col">
                    <span className="timeline-step-num mono">
                      {String(stage.step).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="timeline-content-col">
                    <div className="timeline-row-top">
                      <div>
                        <span className="timeline-date mono">{stage.dateLabel}</span>
                        <h3 className="timeline-stage-title">{stage.title}</h3>
                      </div>

                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <span className="tag">{TIMELINE_PHASE_META[stage.phase].short}</span>
                        {status === 'ACTIVE' && (
                          <span className="tag tag-pass">
                            Berlangsung · {daysUntilEnd >= 0 ? `sisa ${daysUntilEnd} hari` : 'hari terakhir'}
                          </span>
                        )}
                        {status === 'DONE' && <span className="tag">Selesai</span>}
                        {status === 'UPCOMING' && (
                          <span className="tag tag-flag">{formatCountdown(daysUntilStart)}</span>
                        )}
                      </div>
                    </div>

                    <p className="timeline-stage-desc">{stage.detail}</p>

                    {stage.actionTip && (
                      <div className="timeline-tip-line">
                        <strong>Catatan:</strong> {stage.actionTip}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right Column: Registration Flow Checklist + Daily CAT Sessions + Official Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* 7-Step Registration Flow & Personal Checklist */}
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
                <div className="section-kicker">Alur pendaftaran SSCASN 2026</div>
                <h2 id="flow-heading" className="section-title">
                  Checklist Persiapan Pelamar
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
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 500, fontSize: '13px', color: 'var(--ink-primary)' }}>
                        <span className="mono" style={{ color: 'var(--ink-muted)', marginRight: '6px' }}>
                          {item.step}.
                        </span>
                        {item.title}
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '2px' }}>
                        {item.summary}
                      </p>
                      <div style={{ fontSize: '11px', color: 'var(--ink-muted)', marginTop: '3px' }}>
                        {item.checklistNote}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Official Daily CAT BKN Session Reference */}
          <section className="ledger-panel" aria-labelledby="cat-sessions-heading">
            <div style={{ marginBottom: '12px' }}>
              <div className="section-kicker">Acuan pembagian sesi harian CAT BKN</div>
              <h2 id="cat-sessions-heading" className="section-title">
                Jadwal Sesi Ujian SKD / SKB
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                Pembagian sesi pasti dan titik lokasi setiap peserta tercantum pada Kartu Peserta Ujian di sscasn.bkn.go.id pasca kelulusan administrasi.
              </p>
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
                Senin–Kamis & Akhir Pekan (4 Sesi)
              </button>
              <button
                type="button"
                className={`segmented-btn ${sessionDayTab === 'FRIDAY' ? 'active' : ''}`}
                aria-pressed={sessionDayTab === 'FRIDAY'}
                onClick={() => setSessionDayTab('FRIDAY')}
              >
                Khusus Jumat (2 Sesi)
              </button>
            </div>

            <div className="table-wrap">
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th>Sesi</th>
                    <th>Registrasi & PIN</th>
                    <th>Pelaksanaan CAT</th>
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

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={onGoExam}>
                Latih Simulasi CAT 100 Menit
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onGoMaterials}>
                Buka Materi Sering Keluar
              </button>
            </div>
          </section>

          {/* Official BKN Links & Helpdesk */}
          <section className="ledger-panel" aria-labelledby="bkn-links-heading">
            <div className="section-kicker">Kanal resmi Badan Kepegawaian Negara</div>
            <h2 id="bkn-links-heading" className="section-title" style={{ marginBottom: '12px' }}>
              Tautan & Helpdesk SSCASN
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
              Kontak resmi BKN: {SSCASN_2026_METADATA.contactPhone} · {SSCASN_2026_METADATA.contactEmail}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
