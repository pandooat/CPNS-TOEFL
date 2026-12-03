import { useMemo, useState } from 'react';
import { CPNS_2026_FORMATIONS, type TightnessLevel } from '../data/cpnsFormations';
import type { CloudUser } from '../services/cloudAuth';
import { isVipMember } from '../utils/accessControl';
import { LockIcon } from './Icons';
import {
  analyzeFormationTightness,
  loadParticipantProfile,
  saveParticipantProfile,
} from '../utils/formationAdvisor';

interface FormasiViewProps {
  user: CloudUser | null;
  hasUsedFreeTryout: boolean;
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

export function FormasiView({
  user,
  hasUsedFreeTryout,
  onStartFreeTryout,
  onOpenVipDashboard,
  onGoTimeline,
  onGoBlog,
}: FormasiViewProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | TightnessLevel>('ALL');
  const [toeflOnly, setToeflOnly] = useState(false);
  const [selectedTargetId, setSelectedTargetId] = useState<string>(
    () => loadParticipantProfile().selectedFormationId
  );
  const [targetToast, setTargetToast] = useState<string | null>(null);

  const isVip = isVipMember(user);

  const handleSelectFormationTarget = (formationId: string, roleTitle: string, recommendedSkd: number, toeflMin?: number) => {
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
      `Target formasi "${roleTitle}" disimpan. ${
        isVip
          ? 'Langsung aktif di Dashboard Latihan.'
          : 'Otomatis tersambung ke Dashboard Latihan setelah kamu masuk.'
      }`
    );
    window.setTimeout(() => setTargetToast(null), 4500);
  };

  const enriched = useMemo(
    () =>
      CPNS_2026_FORMATIONS.map((f) => ({
        formation: f,
        report: analyzeFormationTightness(f, CPNS_2026_FORMATIONS),
      })),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enriched.filter(({ formation, report }) => {
      if (levelFilter !== 'ALL' && report.level !== levelFilter) return false;
      if (toeflOnly && !formation.toeflMinScore) return false;
      if (!q) return true;
      return (
        formation.agency.toLowerCase().includes(q) ||
        formation.agencyShort.toLowerCase().includes(q) ||
        formation.roleTitle.toLowerCase().includes(q) ||
        formation.locationNote.toLowerCase().includes(q) ||
        formation.mentorNote.toLowerCase().includes(q)
      );
    });
  }, [enriched, query, levelFilter, toeflOnly]);

  const totalQuota = useMemo(
    () => CPNS_2026_FORMATIONS.reduce((sum, item) => sum + item.quota, 0),
    []
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
            <div className="section-kicker">Katalog Formasi CASN 2026</div>
            <h1 className="page-title" style={{ marginBottom: '8px' }}>
              Eksplorasi Formasi &amp; Keketatan CPNS 2026
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
              Bandingkan kuota, rasio pelamar, batas lolos SKB (3x kuota), syarat skor TOEFL ITP,
              dan target skor SKD aman untuk {CPNS_2026_FORMATIONS.length} formasi prioritas ({totalQuota.toLocaleString('id-ID')}+
              total alokasi sampel instansi).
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

        {/* Filter Bar */}
        <div className="formasi-filter-bar">
          <input
            type="search"
            className="form-input"
            placeholder="Cari instansi, jabatan, atau lokasi (mis. BPKP, Kemenkeu, Jakarta, KKP)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari formasi CPNS 2026"
          />

          <select
            className="form-input"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as 'ALL' | TightnessLevel)}
            aria-label="Filter tingkat keketatan"
          >
            <option value="ALL">Semua Tingkat Keketatan</option>
            <option value="PELUANG_BESAR">Peluang Besar</option>
            <option value="SEDANG">Persaingan Sedang</option>
            <option value="KETAT">Ketat</option>
            <option value="SANGAT_KETAT">Sangat Ketat</option>
          </select>

          <label className="shuffle-toggle" style={{ whiteSpace: 'nowrap' }}>
            <input
              type="checkbox"
              checked={toeflOnly}
              onChange={(e) => setToeflOnly(e.target.checked)}
            />
            <span>Hanya yang butuh TOEFL</span>
          </label>
        </div>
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

      {filtered.length === 0 ? (
        <div className="state-box">
          <p style={{ fontWeight: 600, marginBottom: '4px' }}>Formasi tidak ditemukan</p>
          <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
            Coba ubah kata kunci pencarian atau reset filter tingkat keketatan.
          </p>
        </div>
      ) : (
        <div className="formasi-card-grid">
          {filtered.map(({ formation, report }) => {
            const meta = TIGHTNESS_LABELS[report.level];
            return (
              <article key={formation.id} className="ledger-panel formasi-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="tag tag-blue">{formation.agencyShort}</span>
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
                  <span className="tag">{formation.skbFormat}</span>
                  {formation.toeflMinScore ? (
                    <span className="tag tag-lime">TOEFL Min. {formation.toeflMinScore}</span>
                  ) : (
                    <span className="tag">Tanpa Syarat TOEFL</span>
                  )}
                </div>

                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: 'auto' }}>
                  {formation.mentorNote}
                </p>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '6px' }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${selectedTargetId === formation.id ? 'btn-lime' : 'btn-ghost'}`}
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
                    {selectedTargetId === formation.id ? '✓ Target Aktif' : 'Jadikan Target Saya'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      handleSelectFormationTarget(
                        formation.id,
                        formation.roleTitle,
                        report.recommendedSkdTotal,
                        formation.toeflMinScore
                      );
                      if (!isVip && !hasUsedFreeTryout) {
                        onStartFreeTryout();
                      } else {
                        onOpenVipDashboard();
                      }
                    }}
                  >
                    {!isVip && !hasUsedFreeTryout ? (
                      'Simulasikan'
                    ) : (
                      <>
                        {!isVip && <LockIcon size={14} />}
                        <span>Analisis Target</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Cross-link footer CTA */}
      <section className="ledger-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
        <div>
          <div className="section-kicker">Langkah Berikutnya</div>
          <h2 className="section-title">Sudah Menemukan Target Instansimu?</h2>
          <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
            Cek jadwal resmi pendaftaran BKN atau langsung ukur skor awalmu sekarang.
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
            <span>
              {!isVip && !hasUsedFreeTryout
                ? 'Mulai Tryout SKD'
                : 'Buka Dashboard Latihan'}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
