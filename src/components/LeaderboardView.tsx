import { useEffect, useMemo, useState } from 'react';
import { fetchCloudLeaderboard, type CloudUser } from '../services/cloudAuth';
import type { ExamSessionResult, ExamSetNumber, LeaderboardResponse } from '../types/question';
import { buildLocalLeaderboardFallback } from '../utils/analyticsEngine';
import { formatDuration } from '../utils/scoring';

interface LeaderboardViewProps {
  initialOfficialType?: 'skd_real' | 'skb_real' | 'toefl_real';
  initialExamSet?: ExamSetNumber;
  user: CloudUser | null;
  sessions: ExamSessionResult[];
  onStartTryoutPackage: (officialType: 'skd_real' | 'skb_real' | 'toefl_real', examSet: ExamSetNumber) => void;
}

const DURATION_FILTERS_BY_TYPE: Record<
  'skd_real' | 'skb_real' | 'toefl_real',
  { label: string; sec: number }[]
> = {
  skd_real: [
    { label: 'Semua', sec: 0 },
    { label: '≥ 30 mnt', sec: 1800 },
    { label: '≥ 60 mnt', sec: 3600 },
    { label: '≥ 80 mnt', sec: 4800 },
  ],
  skb_real: [
    { label: 'Semua', sec: 0 },
    { label: '≥ 30 mnt', sec: 1800 },
    { label: '≥ 45 mnt', sec: 2700 },
    { label: '≥ 60 mnt', sec: 3600 },
  ],
  toefl_real: [
    { label: 'Semua', sec: 0 },
    { label: '≥ 15 mnt', sec: 900 },
    { label: '≥ 25 mnt', sec: 1500 },
    { label: '≥ 35 mnt', sec: 2100 },
  ],
};

export function LeaderboardView({
  initialOfficialType = 'skd_real',
  initialExamSet = 1,
  user,
  sessions,
  onStartTryoutPackage,
}: LeaderboardViewProps) {
  const [scope, setScope] = useState<'package' | 'overall'>('package');
  const [officialType, setOfficialType] = useState<'skd_real' | 'skb_real' | 'toefl_real'>(
    initialOfficialType
  );
  const [examSet, setExamSet] = useState<ExamSetNumber>(
    initialOfficialType !== 'skd_real' && initialExamSet === 5 ? 4 : initialExamSet
  );
  const [minDurationSec, setMinDurationSec] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<LeaderboardResponse | null>(null);

  const durationOptions = DURATION_FILTERS_BY_TYPE[officialType];

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchCloudLeaderboard({ scope, officialType, examSet, minDurationSec }).then((res) => {
      if (cancelled) return;
      if (res && res.configured) {
        setData(res);
      } else {
        setData(
          buildLocalLeaderboardFallback(sessions, user, {
            scope,
            officialType,
            examSet,
            minDurationSec,
          })
        );
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [scope, officialType, examSet, minDurationSec, sessions, user]);

  const top3 = useMemo(() => (data?.entries ?? []).slice(0, 3), [data]);

  const packageTitle =
    officialType === 'skd_real'
      ? `Tryout Akbar SKD CPNS 2026 · Sesi ${examSet}`
      : officialType === 'skb_real'
        ? `Tryout Akbar SKB CPNS 2026 · Sesi ${examSet}`
        : `Tryout Akbar TOEFL ITP · Sesi ${examSet}`;

  return (
    <div className="pd-shell">
      <header className="ledger-panel">
        <div className="pd-panel-head" style={{ alignItems: 'flex-end', marginBottom: '12px' }}>
          <div style={{ maxWidth: '680px' }}>
            <div className="section-kicker">Peringkat Nasional · Khusus Peserta VIP</div>
            <h1 className="page-title" style={{ marginBottom: '6px' }}>
              Leaderboard Tryout Akbar
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
              Peringkat resmi dihitung dari <strong>percobaan ke-1 Mode CAT</strong> untuk menjaga objektivitas, dilengkapi keterangan{' '}
              <strong>skor terbaik beserta percobaan keberapa</strong> pada setiap peserta.
            </p>
          </div>

          <div className="segmented-group" role="tablist" aria-label="Cakupan Peringkat">
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'package'}
              className={`segmented-btn ${scope === 'package' ? 'active' : ''}`}
              onClick={() => setScope('package')}
            >
              Per Tryout Akbar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'overall'}
              className={`segmented-btn ${scope === 'overall' ? 'active' : ''}`}
              onClick={() => setScope('overall')}
            >
              Peringkat Umum
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="lu-lb-filters">
          <div className="segmented-group" role="group" aria-label="Jenis Tryout Akbar">
            {(
              [
                { id: 'skd_real', label: 'SKD CPNS' },
                { id: 'skb_real', label: 'SKB CPNS' },
                { id: 'toefl_real', label: 'TOEFL ITP' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                className={`segmented-btn ${officialType === t.id ? 'active' : ''}`}
                onClick={() => {
                  setOfficialType(t.id);
                  if (t.id !== 'skd_real' && examSet === 5) {
                    setExamSet(4);
                  }
                  setMinDurationSec(0);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {scope === 'package' && (
            <div className="session-selector" role="group" aria-label="Pilih Sesi Tryout Akbar">
              {(officialType === 'skd_real' ? ([1, 2, 3, 4, 5] as const) : ([1, 2, 3, 4] as const)).map(
                (s) => (
                  <button
                    key={s}
                    type="button"
                    className={`session-selector-btn ${examSet === s ? 'active' : ''}`}
                    onClick={() => setExamSet(s)}
                  >
                    Sesi {s}
                  </button>
                )
              )}
            </div>
          )}

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--ink-muted)', fontWeight: 600 }}>
              Durasi:
            </span>
            {durationOptions.map((opt) => (
              <button
                key={opt.sec}
                type="button"
                className={`lu-choice-pill sm ${minDurationSec === opt.sec ? 'active' : ''}`}
                onClick={() => setMinDurationSec(opt.sec)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Local fallback notice if running offline/without Neon */}
      {data && !data.configured && (
        <div className="alert-warn auth-notice-bar" role="status" style={{ marginBottom: 0 }}>
          <span>
            Mode pratinjau lokal aktif (database Neon belum tersambung di server dev ini). Peringkat menampilkan data percobaan Tryout Akbar milikmu di browser ini.
          </span>
        </div>
      )}

      {/* My Position Card */}
      <section className="ledger-panel lu-my-rank-banner">
        {data?.myEntry ? (
          <div className="lu-my-rank-inner">
            <div>
              <div className="section-kicker">
                {scope === 'package' ? packageTitle : `Peringkat Umum ${officialType.replace('_real', '').toUpperCase()}`}
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline', flexWrap: 'wrap', marginTop: '4px' }}>
                <strong className="mono" style={{ fontSize: '28px', color: 'var(--brand-blue-ink)' }}>
                  #{data.myRank}
                </strong>
                <span style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
                  dari <strong>{data.totalParticipants}</strong> peserta · Top{' '}
                  <strong>{Math.max(1, 101 - (data.myPercentile ?? 100))}%</strong>
                </span>
              </div>
              <div className="mono" style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', marginTop: '6px' }}>
                Skor Resmi (Percobaan ke-1):{' '}
                <strong>
                  {data.myEntry.score}
                  {officialType === 'toefl_real' ? ' ETS' : `/${data.myEntry.maxScore}`}
                </strong>{' '}
                ·{' '}
                <span style={{ color: 'var(--brand-blue-ink)', fontWeight: 700 }}>
                  Skor Terbaik: {data.myEntry.bestScore} (Percobaan ke-{data.myEntry.bestAttemptNumber} dari {data.myEntry.totalAttempts})
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onStartTryoutPackage(officialType, examSet)}
            >
              Ulangi Latihan Paket Ini
            </button>
          </div>
        ) : (
          <div className="lu-my-rank-inner">
            <div>
              <div className="section-kicker">
                {scope === 'package' ? packageTitle : 'Peringkat Umum Tryout Akbar'}
              </div>
              <h2 style={{ fontSize: '17px', fontWeight: 700, marginTop: '4px' }}>
                Kamu belum masuk di leaderboard ini
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                Kerjakan paket ini dalam <strong>Mode CAT</strong> untuk mencatatkan skor percobaan pertamamu di peringkat nasional.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onStartTryoutPackage(officialType, examSet)}
            >
              Ikut Tryout Akbar Sesi {examSet}
            </button>
          </div>
        )}
      </section>

      {/* Top 3 Podium */}
      {!loading && top3.length > 0 && (
        <section className="lu-podium-grid" aria-label="Podium 3 Besar">
          {top3.map((entry) => (
            <article
              key={entry.userId}
              className={`ledger-panel lu-podium-card rank-${entry.rank} ${entry.isCurrentUser ? 'is-me' : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={`tag mono ${entry.rank === 1 ? 'tag-lime' : 'tag-blue'}`}>
                  Juara #{entry.rank}
                </span>
                <span className={`tag ${entry.passedPg ? 'tag-pass' : 'tag-warn'}`}>
                  {entry.passedPg ? 'Lulus PG' : 'Belum PG'}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                {entry.avatarUrl ? (
                  <img
                    src={entry.avatarUrl}
                    alt={entry.displayName}
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="lu-lb-avatar"
                  />
                ) : (
                  <span className="lu-lb-avatar-fallback">
                    {entry.displayName.charAt(0).toUpperCase()}
                  </span>
                )}
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14.5px' }}>
                    {entry.displayName} {entry.isCurrentUser ? '(Kamu)' : ''}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {entry.domicileProvince ?? 'Indonesia'}
                  </div>
                </div>
              </div>
              <div className="mono" style={{ marginTop: '12px', fontSize: '26px', fontWeight: 800, color: 'var(--ink-primary)' }}>
                {entry.score}
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-muted)' }}>
                  {officialType === 'toefl_real' ? ' ETS' : ` / ${entry.maxScore}`}
                </span>
              </div>
              <div className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-blue-ink)', fontWeight: 600, marginTop: '4px' }}>
                Terbaik: {entry.bestScore} (Percobaan ke-{entry.bestAttemptNumber}/{entry.totalAttempts})
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Full Ranking Table */}
      <section className="ledger-panel pd-panel">
        <div className="pd-panel-head">
          <div>
            <div className="section-kicker">
              {data ? `${data.totalParticipants} peserta memenuhi filter` : 'Memuat peringkat…'}
            </div>
            <h2 className="section-title">Daftar Peringkat Tryout Akbar</h2>
          </div>
        </div>

        {loading ? (
          <div className="state-box">Memuat peringkat Tryout Akbar…</div>
        ) : !data || data.entries.length === 0 ? (
          <div className="state-box">
            <p style={{ fontWeight: 600, marginBottom: '6px' }}>Belum ada peserta pada filter ini</p>
            <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
              Jadilah yang pertama mencatatkan skor di papan peringkat Tryout Akbar ini.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onStartTryoutPackage(officialType, examSet)}
            >
              Mulai Tryout Akbar Sekarang
            </button>
          </div>
        ) : (
          <div className="lu-lb-table">
            {data.entries.map((entry) => (
              <div
                key={entry.userId}
                className={`lu-lb-row ${entry.isCurrentUser ? 'is-me' : ''}`}
              >
                <div className="lu-lb-rank mono">#{entry.rank}</div>
                <div className="lu-lb-user">
                  {entry.avatarUrl ? (
                    <img
                      src={entry.avatarUrl}
                      alt={entry.displayName}
                      width={34}
                      height={34}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="lu-lb-avatar"
                    />
                  ) : (
                    <span className="lu-lb-avatar-fallback">
                      {entry.displayName.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>
                      {entry.displayName}{' '}
                      {entry.isCurrentUser && <span className="tag tag-lime">Kamu</span>}
                    </div>
                    <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                      {entry.domicileProvince ?? 'Indonesia'}
                      {officialType === 'skd_real' &&
                        entry.twkScore !== null &&
                        ` · TWK ${entry.twkScore} · TIU ${entry.tiuScore} · TKP ${entry.tkpScore}`}
                      {officialType === 'toefl_real' &&
                        entry.listeningScaled !== null &&
                        ` · L ${entry.listeningScaled} · S ${entry.structureScaled} · R ${entry.readingScaled}`}
                    </div>
                    <div className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-blue-ink)', marginTop: '2px' }}>
                      Skor terbaik: {entry.bestScore} (Percobaan ke-{entry.bestAttemptNumber} dari {entry.totalAttempts})
                    </div>
                  </div>
                </div>

                <div className="lu-lb-score-col">
                  <strong className="mono" style={{ fontSize: '18px' }}>
                    {entry.score}
                  </strong>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                    <span className={`tag ${entry.passedPg ? 'tag-pass' : 'tag-warn'}`}>
                      {entry.passedPg ? 'Lulus' : 'Belum PG'}
                    </span>
                    <span className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                      {formatDuration(entry.durationSec)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
