import { useEffect, useMemo, useRef, useState } from 'react';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
import { INDONESIA_PROVINCES } from '../data/indonesiaProvinces';
import { analyzeFormationTightness } from '../utils/formationAdvisor';
import {
  findActiveSpeakerAtTime,
  formatAudioClock,
  getToeflAudioEntry,
} from '../utils/toeflAudio';

/* ==================== 1. Animated KPI Counter ==================== */
export function AnimatedCounter({
  target,
  suffix = '',
  durationMs = 900,
}: {
  target: number;
  suffix?: string;
  durationMs?: number;
}) {
  const [val, setVal] = useState(target);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || startedRef.current) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVal(target);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, durationMs]);

  return (
    <span ref={elRef}>
      {val.toLocaleString('id-ID')}
      {suffix}
    </span>
  );
}

/* ==================== 2. Five Truly Interactive #fitur Visual Cards ==================== */
const LEITNER_CARDS = [
  {
    tag: 'TWK · UUD 1945',
    front: 'Apa bunyi Pasal 1 ayat (3) UUD 1945 hasil Amandemen Ketiga?',
    back: 'Negara Indonesia adalah negara hukum.',
    note: 'Disahkan 9 November 2001 · Jembatan: 1-3 = Negara Hukum (Rechtsstaat)',
  },
  {
    tag: 'TIU · Hitung Cepat',
    front: 'Berapa bentuk pecahan sederhana dari 37,5% dan 62,5%?',
    back: '37,5% = 3/8 dan 62,5% = 5/8.',
    note: 'Hafalan kelipatan 1/8 (12,5%): 1/8, 3/8, 5/8, 7/8 = 87,5%',
  },
  {
    tag: 'TOEFL · Structure',
    front: 'Kapan "Not only" di awal kalimat memicu pola inversi?',
    back: 'Selalu wajib inversi: Not only + Auxiliary + Subject + Verb.',
    note: 'Contoh: Not only did she pass SKD, but she also scored 580 on TOEFL.',
  },
] as const;

const LEITNER_BOXES = [
  { box: 1, label: 'Kotak 1', interval: 'Hari ini' },
  { box: 2, label: 'Kotak 2', interval: '1 hari' },
  { box: 3, label: 'Kotak 3', interval: '3 hari' },
  { box: 4, label: 'Kotak 4', interval: '7 hari' },
  { box: 5, label: 'Kotak 5', interval: '16 hari' },
] as const;

function LeitnerFlashcardVisual() {
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [boxLevels, setBoxLevels] = useState<number[]>([2, 3, 1]);

  const card = LEITNER_CARDS[cardIdx];
  const activeBox = boxLevels[cardIdx] ?? 1;

  const rateCard = (action: 'lupa' | 'ragu' | 'ingat') => {
    setBoxLevels((prev) => {
      const next = [...prev];
      const cur = next[cardIdx] ?? 1;
      next[cardIdx] = action === 'lupa' ? 1 : action === 'ragu' ? Math.max(1, cur) : Math.min(5, cur + 1);
      return next;
    });
    setFlipped(false);
    setCardIdx((i) => (i + 1) % LEITNER_CARDS.length);
  };

  return (
    <div className="klp-stage-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span className="klp-pill-tag" style={{ background: 'rgba(0, 145, 255, 0.12)', color: 'var(--brand-blue-ink)' }}>
          {card.tag}
        </span>
        <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
          Kartu {cardIdx + 1}/{LEITNER_CARDS.length} · Kotak {activeBox}
        </span>
      </div>

      <button
        type="button"
        className={`klp-flipcard ${flipped ? 'is-flipped' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
      >
        <div className="klp-flipcard-face">
          <div className="klp-flipcard-eyebrow">
            {flipped ? 'Jawaban & jembatan keledai' : 'Pertanyaan · ketuk untuk membalik'}
          </div>
          <p className="klp-flipcard-text">{flipped ? card.back : card.front}</p>
          <span className="klp-flipcard-hint">
            {flipped ? card.note : '↻ Ketuk kartu untuk melihat jawaban'}
          </span>
        </div>
      </button>

      <div className="klp-leitner-actions">
        <button type="button" className="klp-leitner-btn is-err" onClick={() => rateCard('lupa')}>
          Lupa (Kotak 1)
        </button>
        <button type="button" className="klp-leitner-btn is-warn" onClick={() => rateCard('ragu')}>
          Ragu (Tetap)
        </button>
        <button type="button" className="klp-leitner-btn is-ok" onClick={() => rateCard('ingat')}>
          Ingat (Naik +1)
        </button>
      </div>

      <div className="klp-leitner-boxes" aria-label="Status 5 kotak Leitner">
        {LEITNER_BOXES.map((b) => (
          <div key={b.box} className={`klp-leitner-box ${activeBox === b.box ? 'is-curr' : ''}`}>
            <strong>{b.label}</strong>
            <span>{b.interval}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const INITIAL_MASTERY = [
  { id: 'tkp', cat: 'TKP', name: 'Pelayanan Publik & Etika Digital', score: 9 },
  { id: 'tiu-sil', cat: 'TIU', name: 'Silogisme & Penalaran Analitis', score: 8 },
  { id: 'toefl', cat: 'TOEFL', name: 'Inversion & Parallel Structure', score: 7 },
  { id: 'tiu-hit', cat: 'TIU', name: 'Berhitung Cepat & Perbandingan', score: 5 },
  { id: 'twk-uud', cat: 'TWK', name: 'Pasal UUD 1945 & Otonomi Daerah', score: 4 },
];

function AdaptiveMasteryVisual() {
  const [filter, setFilter] = useState<'ALL' | 'WEAK' | 'STRONG'>('ALL');
  const [items, setItems] = useState(INITIAL_MASTERY);

  const visible = items.filter((it) =>
    filter === 'WEAK' ? it.score < 7 : filter === 'STRONG' ? it.score >= 7 : true
  );

  const boostScore = (id: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, score: it.score >= 10 ? 5 : it.score + 1 } : it))
    );
  };

  return (
    <div className="klp-stage-card">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <div>
          <strong style={{ fontSize: 15, display: 'block' }}>Peta Penguasaan Subtopik</strong>
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Klik tombol latih untuk uji simulasi progres</span>
        </div>
        <div className="klp-segmented" role="group" aria-label="Filter penguasaan">
          {(
            [
              { id: 'ALL', label: 'Semua' },
              { id: 'WEAK', label: 'Lemah' },
              { id: 'STRONG', label: 'Kuat' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              className={`klp-segmented-btn ${filter === f.id ? 'active' : ''}`}
              style={{ minHeight: 28, padding: '0 10px', fontSize: 11.5 }}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gap: 10 }}>
        {visible.map((r) => {
          const isOk = r.score >= 7;
          return (
            <div key={r.id} style={{ display: 'grid', gap: 5 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                  <span className="klp-pill-tag" style={{ background: 'rgba(0, 145, 255, 0.1)', color: 'var(--brand-blue-ink)', flex: 'none' }}>
                    {r.cat}
                  </span>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</span>
                </div>
                <button
                  type="button"
                  className="klp-pill-tag mono"
                  style={{
                    border: 0,
                    cursor: 'pointer',
                    flex: 'none',
                    background: isOk ? 'var(--status-pass-soft)' : 'var(--status-flag-soft)',
                    color: isOk ? 'var(--status-pass)' : 'var(--status-flag)',
                  }}
                  onClick={() => boostScore(r.id)}
                  title="Klik untuk simulasi kenaikan skor latihan"
                >
                  {r.score}/10 · +1
                </button>
              </div>
              <div className="klp-bar-track">
                <div
                  className={`klp-bar-fill ${isOk ? 'pass' : 'warn'}`}
                  style={{ width: `${r.score * 10}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const TKP_DEMO_OPTIONS = [
  { label: 'A', pts: 5, text: 'Segera amankan data warga, laporkan celah ke tim CSIRT, dan beri panduan resmi.', reason: 'Proaktif, patuh prosedur keamanan SPBE, dan melindungi publik.' },
  { label: 'B', pts: 4, text: 'Menutup akses formulir sementara lalu melapor ke atasan pada rapat sore.', reason: 'Responsif namun pelaporan ke tim teknis masih tertunda.' },
  { label: 'C', pts: 3, text: 'Mengingatkan rekan kerja agar lebih berhati-hati memakai tautan internal.', reason: 'Baik secara kolektif, tapi belum menyelesaikan akar kebocoran.' },
  { label: 'D', pts: 2, text: 'Menunggu instruksi resmi pimpinan karena bukan tugas pokok unit sendiri.', reason: 'Pasif terhadap risiko kebocoran data pelayanan publik.' },
  { label: 'E', pts: 1, text: 'Mengabaikan laporan karena belum ada keluhan resmi dari masyarakat.', reason: 'Bertentangan dengan profesionalisme dan etika TIK ASN.' },
] as const;

function TkpInteractiveVisual() {
  const [picked, setPicked] = useState<string>('A');
  const active = TKP_DEMO_OPTIONS.find((o) => o.label === picked) ?? TKP_DEMO_OPTIONS[0];

  return (
    <div className="klp-stage-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span className="klp-pill-tag" style={{ background: 'rgba(0, 145, 255, 0.1)', color: 'var(--brand-blue-ink)' }}>
          TKP · Etika TIK &amp; Layanan
        </span>
        <span className="klp-pill-tag mono" style={{ background: active.pts === 5 ? 'var(--status-pass-soft)' : 'var(--status-flag-soft)', color: active.pts === 5 ? 'var(--status-pass)' : 'var(--status-flag)' }}>
          Opsi {active.label}: +{active.pts} poin
        </span>
      </div>
      <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-primary)', marginBottom: 10 }}>
        Klik opsi A–E untuk membandingkan bobot skor 1 sampai 5:
      </p>
      <div style={{ display: 'grid', gap: 6 }}>
        {TKP_DEMO_OPTIONS.map((opt) => {
          const isSel = opt.label === picked;
          return (
            <button
              key={opt.label}
              type="button"
              className={`klp-tkp-row ${isSel ? 'is-sel' : ''}`}
              onClick={() => setPicked(opt.label)}
            >
              <span className="klp-tkp-key">{opt.label}</span>
              <span className="klp-tkp-text">{opt.text}</span>
              <span className="klp-tkp-meter">
                <span style={{ width: `${opt.pts * 20}%`, background: opt.pts === 5 ? '#10b981' : opt.pts >= 4 ? '#0091ff' : '#94a3b8' }} />
              </span>
              <strong className="mono" style={{ fontSize: 12, minWidth: 22, textAlign: 'right' }}>+{opt.pts}</strong>
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 10, padding: '9px 12px', borderRadius: 12, background: 'rgba(230, 240, 0, 0.26)', color: '#0f172a', fontSize: 12.5, fontWeight: 600 }}>
        <strong>Alasan skor +{active.pts}:</strong> {active.reason}
      </div>
    </div>
  );
}

function ToeflAudioVisual() {
  const entry = useMemo(() => getToeflAudioEntry('toefl-l-1'), []);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  const duration = entry?.durationSec ?? 12.18;
  const activeSpeaker = entry ? findActiveSpeakerAtTime(entry.cues, currentSec) : 'Man';
  const pct = Math.min(100, (currentSec / Math.max(1, duration)) * 100);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <div className="klp-stage-card">
      {entry && (
        <audio
          ref={audioRef}
          src={entry.url}
          preload="none"
          onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
          onEnded={() => {
            setPlaying(false);
            setCurrentSec(0);
          }}
        />
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span className="klp-pill-tag" style={{ background: 'var(--brand-lime)', color: '#0f172a' }}>
          Audio Asli · Studio ETS
        </span>
        <span className="mono" style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--brand-blue-ink)' }}>
          563 · CEFR B2
        </span>
      </div>

      <div className="klp-audio-bar">
        <button
          type="button"
          className="klp-audio-play"
          onClick={togglePlay}
          aria-label={playing ? 'Jeda audio TOEFL Listening' : 'Putar contoh audio TOEFL Listening'}
        >
          {playing ? '❚❚' : '▶'}
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <strong style={{ fontSize: 13 }}>
              {playing ? `Berbicara: ${activeSpeaker}` : 'Putar Contoh Listening Part A'}
            </strong>
            <span className="mono" style={{ fontSize: 11.5 }}>
              {formatAudioClock(currentSec)} / {formatAudioClock(duration)}
            </span>
          </div>
          <div className="klp-audio-progress">
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
        <span className={`klp-wave ${playing ? 'is-live' : ''}`} aria-hidden="true">
          <i style={{ height: 8 }} />
          <i style={{ height: 16 }} />
          <i style={{ height: 11 }} />
          <i style={{ height: 18 }} />
          <i style={{ height: 9 }} />
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '10px 0 6px' }}>
        <span style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 600 }}>
          Pemetaan Skor Skala ETS (310–677)
        </span>
        <button
          type="button"
          style={{ background: 'none', border: 0, padding: 0, fontSize: 12, fontWeight: 700, color: 'var(--brand-blue-ink)', cursor: 'pointer' }}
          onClick={() => setShowTranscript((v) => !v)}
        >
          {showTranscript ? 'Sembunyikan info' : 'Lihat format audio'}
        </button>
      </div>

      {showTranscript && (
        <div style={{ padding: '8px 11px', borderRadius: 10, background: 'var(--bg-page)', fontSize: 12, color: 'var(--ink-secondary)', marginBottom: 8 }}>
          Cue pembicara tersinkronisasi: <strong>Man</strong> → <strong>Woman</strong> → <strong>Narrator</strong>, siap dipakai di Mode CAT TOEFL tanpa perlu unduh file tambahan.
        </div>
      )}

      {[
        { name: 'Listening Comprehension', val: '56 / 68', pctBar: 82 },
        { name: 'Structure & Written Expression', val: '58 / 68', pctBar: 85 },
        { name: 'Reading Comprehension', val: '55 / 67', pctBar: 82 },
      ].map((s) => (
        <div key={s.name} style={{ marginTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600 }}>
            <span>{s.name}</span>
            <span className="mono" style={{ color: 'var(--brand-blue-ink)' }}>{s.val}</span>
          </div>
          <div className="klp-bar-track" style={{ marginTop: 4 }}>
            <div className="klp-bar-fill blue" style={{ width: `${s.pctBar}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

const HEATMAP_DAYS = [
  { day: 1, q: 15, acc: 72, lv: 'l1' },
  { day: 2, q: 30, acc: 76, lv: 'l2' },
  { day: 3, q: 45, acc: 80, lv: 'l3' },
  { day: 4, q: 0, acc: 0, lv: '' },
  { day: 5, q: 25, acc: 78, lv: 'l2' },
  { day: 6, q: 50, acc: 84, lv: 'l3' },
  { day: 7, q: 110, acc: 88, lv: 'l4' },
  { day: 8, q: 30, acc: 82, lv: 'l2' },
  { day: 9, q: 20, acc: 79, lv: 'l1' },
  { day: 10, q: 45, acc: 85, lv: 'l3' },
  { day: 11, q: 35, acc: 83, lv: 'l2' },
  { day: 12, q: 110, acc: 90, lv: 'l4' },
  { day: 13, q: 40, acc: 86, lv: 'l3' },
  { day: 14, q: 30, acc: 84, lv: 'l2' },
  { day: 15, q: 0, acc: 0, lv: '' },
  { day: 16, q: 20, acc: 81, lv: 'l1' },
  { day: 17, q: 55, acc: 87, lv: 'l3' },
  { day: 18, q: 110, acc: 91, lv: 'l4' },
  { day: 19, q: 45, acc: 88, lv: 'l3' },
  { day: 20, q: 110, acc: 93, lv: 'l4' },
] as const;

function TargetAndHeatmapVisual() {
  const [selectedId, setSelectedId] = useState(CPNS_2026_FORMATIONS[0]?.id ?? '');
  const [selectedDay, setSelectedDay] = useState<number>(18);

  const selected = useMemo(
    () => CPNS_2026_FORMATIONS.find((f) => f.id === selectedId) ?? CPNS_2026_FORMATIONS[0],
    [selectedId]
  );
  const report = useMemo(
    () => analyzeFormationTightness(selected, CPNS_2026_FORMATIONS),
    [selected]
  );
  const projectedSkd = 442;
  const isSafe = projectedSkd >= report.recommendedSkdTotal;
  const dayInfo = HEATMAP_DAYS.find((d) => d.day === selectedDay) ?? HEATMAP_DAYS[17];

  return (
    <div className="klp-stage-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <strong style={{ fontSize: 15 }}>Target Formasi vs Proyeksi</strong>
        <span
          className="klp-pill-tag"
          style={{
            background: isSafe ? 'var(--status-pass-soft)' : 'var(--status-flag-soft)',
            color: isSafe ? 'var(--status-pass)' : 'var(--status-flag)',
          }}
        >
          {isSafe ? 'Zona Aman SKB' : 'Perlu Kejar Skor'}
        </span>
      </div>

      <label style={{ display: 'block', marginBottom: 10 }}>
        <span className="sr-only">Pilih formasi target</span>
        <select
          className="klp-mini-select"
          value={selected.id}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          {CPNS_2026_FORMATIONS.slice(0, 8).map((f) => (
            <option key={f.id} value={f.id}>
              {f.agencyShort} · {f.roleTitle}
            </option>
          ))}
        </select>
      </label>

      <div className="klp-mastery-row">
        <span>Target Aman · Rasio 1:{report.ratioPerSeat}</span>
        <strong className="mono">{report.recommendedSkdTotal} / 550</strong>
      </div>
      <div className="klp-mastery-row">
        <span>Proyeksi Skor Kamu</span>
        <strong className="mono" style={{ color: isSafe ? 'var(--status-pass)' : 'var(--status-flag)' }}>
          {projectedSkd} / 550 ({isSafe ? `+${projectedSkd - report.recommendedSkdTotal}` : projectedSkd - report.recommendedSkdTotal})
        </strong>
      </div>

      <div style={{ marginTop: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5 }}>
          <strong style={{ color: 'var(--ink-secondary)' }}>Heatmap 20 Hari (klik kotak)</strong>
          <span className="mono" style={{ color: 'var(--brand-blue-ink)', fontWeight: 700 }}>
            {dayInfo.q > 0 ? `Hari ${dayInfo.day}: ${dayInfo.q} soal · ${dayInfo.acc}%` : `Hari ${dayInfo.day}: Istirahat`}
          </span>
        </div>
        <div className="klp-mini-heatmap">
          {HEATMAP_DAYS.map((d) => (
            <button
              key={d.day}
              type="button"
              className={`klp-hm-cell ${d.lv} ${selectedDay === d.day ? 'is-sel' : ''}`}
              aria-label={`Hari ${d.day}, ${d.q} soal`}
              onClick={() => setSelectedDay(d.day)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function FeatureVisualCard({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) return <LeitnerFlashcardVisual />;
  if (stepIndex === 1) return <AdaptiveMasteryVisual />;
  if (stepIndex === 2) return <TkpInteractiveVisual />;
  if (stepIndex === 3) return <ToeflAudioVisual />;
  return <TargetAndHeatmapVisual />;
}

/* ==================== 3. Formasi Chart + 38-Province Interactive Cartogram ==================== */
const PROVINCE_TIERS: Record<string, { tier: 'high' | 'mid' | 'open'; note: string }> = {
  'DKI Jakarta': { tier: 'high', note: 'Pusat 24 kementerian/lembaga · Keketatan tinggi, tukin tertinggi' },
  'Jawa Barat': { tier: 'high', note: 'Basis pelamar terbesar nasional · Banyak formasi teknis & kesehatan' },
  'Jawa Tengah': { tier: 'high', note: 'Persaingan SKD ketat · Target aman rata-rata ≥ 430' },
  'Jawa Timur': { tier: 'high', note: 'Kuota besar untuk tenaga teknis, kehutanan & kesehatan' },
  'DI Yogyakarta': { tier: 'high', note: 'Rasio pelamar sangat padat · Strategi pilih instansi pusat' },
  'Kalimantan Timur': { tier: 'open', note: 'Penempatan strategis IKN & kehutanan · Peluang lolos lebih lega' },
  'Papua': { tier: 'open', note: 'Jalur khusus Putra/Putri Papua (PG kumulatif 286, TIU 60)' },
  'Papua Barat': { tier: 'open', note: 'Formasi kehutanan & teknis prioritas nasional 2026' },
  'Maluku Utara': { tier: 'open', note: 'Rasio pelamar per kursi relatif lebih longgar' },
};

function shortProvCode(name: string): string {
  const words = name.replace(/^Kepulauan\s+/i, 'Kep. ').split(/\s+/);
  if (words.length === 1) return name.slice(0, 4).toUpperCase();
  return (words[0].slice(0, 2) + words[1].slice(0, 2)).toUpperCase();
}

export function FormationsVisualHub({ onGoFormations }: { onGoFormations: () => void }) {
  const [tab, setTab] = useState<'CHART' | 'MAP'>('CHART');
  const [selectedProv, setSelectedProv] = useState<string>('DKI Jakarta');

  const chartData = useMemo(() => {
    return CPNS_2026_FORMATIONS.slice(0, 6).map((f) => ({
      f,
      report: analyzeFormationTightness(f, CPNS_2026_FORMATIONS),
    }));
  }, []);

  const maxRatio = Math.max(...chartData.map((d) => d.report.ratioPerSeat), 25);
  const provMeta = PROVINCE_TIERS[selectedProv] ?? {
    tier: 'mid',
    note: 'Tersedia penempatan instansi vertikal pusat & balai teknis CPNS 2026.',
  };

  return (
    <div className="klp-formation-preview">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <strong style={{ fontSize: 14.5 }}>
          {tab === 'CHART' ? 'Grafik Rasio Keketatan vs Target SKD' : 'Peta Ringkas 38 Provinsi Indonesia'}
        </strong>
        <div className="klp-segmented">
          <button
            type="button"
            className={`klp-segmented-btn ${tab === 'CHART' ? 'active' : ''}`}
            style={{ minHeight: 30, padding: '0 12px', fontSize: 12 }}
            onClick={() => setTab('CHART')}
          >
            Grafik Keketatan
          </button>
          <button
            type="button"
            className={`klp-segmented-btn ${tab === 'MAP' ? 'active' : ''}`}
            style={{ minHeight: 30, padding: '0 12px', fontSize: 12 }}
            onClick={() => setTab('MAP')}
          >
            38 Provinsi
          </button>
        </div>
      </div>

      {tab === 'CHART' ? (
        <div className="klp-chart-stack">
          {chartData.map(({ f, report }) => {
            const widthPct = Math.max(14, Math.min(100, (report.ratioPerSeat / maxRatio) * 100));
            const barClass =
              report.level === 'PELUANG_BESAR'
                ? 'pass'
                : report.level === 'SEDANG'
                  ? 'blue'
                  : report.level === 'KETAT'
                    ? 'warn'
                    : 'err';
            return (
              <div key={f.id} className="klp-chart-row">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12.5 }}>
                  <strong style={{ color: 'var(--ink-primary)' }}>
                    {f.agencyShort} · {f.roleTitle.slice(0, 32)}{f.roleTitle.length > 32 ? '…' : ''}
                  </strong>
                  <span className="mono" style={{ color: 'var(--ink-muted)', flex: 'none' }}>
                    1:{report.ratioPerSeat} · Target {report.recommendedSkdTotal}
                  </span>
                </div>
                <div className="klp-bar-track" style={{ height: 9 }}>
                  <div className={`klp-bar-fill ${barClass}`} style={{ width: `${widthPct}%` }} />
                </div>
              </div>
            );
          })}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, fontSize: 12, color: 'var(--ink-muted)' }}>
            <span>Semakin pendek batang = persaingan makin longgar</span>
            <a
              href="/formasi"
              style={{ color: 'var(--brand-blue-ink)', fontWeight: 700, textDecoration: 'none' }}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onGoFormations();
              }}
            >
              Buka semua →
            </a>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 14 }}>
          <div className="klp-prov-grid" role="group" aria-label="Peta 38 provinsi Indonesia">
            {INDONESIA_PROVINCES.map((prov) => {
              const info = PROVINCE_TIERS[prov]?.tier ?? 'mid';
              return (
                <button
                  key={prov}
                  type="button"
                  title={prov}
                  className={`klp-prov-tile is-${info} ${selectedProv === prov ? 'is-sel' : ''}`}
                  onClick={() => setSelectedProv(prov)}
                >
                  {shortProvCode(prov)}
                </button>
              );
            })}
          </div>
          <div className="klp-prov-detail">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontSize: 14 }}>{selectedProv}</strong>
              <span className="klp-pill-tag" style={{ background: provMeta.tier === 'open' ? 'var(--status-pass-soft)' : provMeta.tier === 'high' ? 'var(--status-flag-soft)' : 'rgba(0,145,255,0.12)', color: provMeta.tier === 'open' ? 'var(--status-pass)' : provMeta.tier === 'high' ? 'var(--status-flag)' : 'var(--brand-blue-ink)' }}>
                {provMeta.tier === 'open' ? 'Peluang Lebih Lega' : provMeta.tier === 'high' ? 'Persaingan Padat' : 'Penempatan Vertikal'}
              </span>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>{provMeta.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== 4. Mini Tes IQ 3x3 Matrix + SVG Bell Curve (SD=15) ==================== */
function MiniShape({ shape, fill, rot = 0 }: { shape: 'circle' | 'square' | 'triangle'; fill: 'solid' | 'lime' | 'outline'; rot?: number }) {
  const fillCol = fill === 'solid' ? '#0091ff' : fill === 'lime' ? '#e6f000' : '#ffffff';
  const strokeCol = '#0f172a';
  return (
    <g transform={`rotate(${rot} 20 20)`}>
      {shape === 'circle' && <circle cx="20" cy="20" r="10" fill={fillCol} stroke={strokeCol} strokeWidth="2.2" />}
      {shape === 'square' && <rect x="11" y="11" width="18" height="18" rx="3" fill={fillCol} stroke={strokeCol} strokeWidth="2.2" />}
      {shape === 'triangle' && <polygon points="20,9 31,29 9,29" fill={fillCol} stroke={strokeCol} strokeWidth="2.2" strokeLinejoin="round" />}
    </g>
  );
}

const IQ_MARKERS = [
  { iq: 100, pct: '50%', label: 'Rata-rata', x: 150 },
  { iq: 115, pct: '84%', label: 'Di Atas Rata-rata', x: 196 },
  { iq: 124, pct: '94%', label: 'Superior', x: 224 },
  { iq: 135, pct: '99%', label: 'Sangat Superior', x: 256 },
] as const;

export function IqAndToeflInteractiveLab() {
  const [iqPick, setIqPick] = useState<string | null>(null);
  const [markerIdx, setMarkerIdx] = useState(2); // IQ 124 default
  const activeMarker = IQ_MARKERS[markerIdx];

  const iqOptions = [
    { key: 'A', shape: 'circle' as const, fill: 'solid' as const },
    { key: 'B', shape: 'square' as const, fill: 'lime' as const },
    { key: 'C', shape: 'triangle' as const, fill: 'lime' as const }, // Correct! Each row has circle, square, triangle AND solid, outline, lime
    { key: 'D', shape: 'triangle' as const, fill: 'outline' as const },
  ];

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {/* Mini 3x3 Raven Matrix Puzzle */}
      <div className="klp-stage-card" style={{ borderColor: 'rgba(0, 145, 255, 0.22)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <strong style={{ fontSize: 14.5 }}>Coba 1 Pola Matriks IQ 3×3</strong>
          <span className="klp-pill-tag" style={{ background: 'var(--brand-lime)', color: '#0f172a' }}>Interaktif</span>
        </div>

        <div className="klp-iq-wrap">
          <div className="klp-iq-matrix" aria-label="Matriks progresif 3 kali 3">
            {[
              { s: 'circle', f: 'solid' }, { s: 'square', f: 'outline' }, { s: 'triangle', f: 'lime' },
              { s: 'square', f: 'lime' }, { s: 'triangle', f: 'solid' }, { s: 'circle', f: 'outline' },
              { s: 'circle', f: 'outline' }, { s: 'square', f: 'solid' }, null,
            ].map((cell, idx) => (
              <div key={idx} className={`klp-iq-cell ${cell === null ? 'is-q' : ''}`}>
                {cell ? (
                  <svg viewBox="0 0 40 40" width="34" height="34">
                    <MiniShape shape={cell.s as 'circle' | 'square' | 'triangle'} fill={cell.f as 'solid' | 'lime' | 'outline'} />
                  </svg>
                ) : (
                  <span className="mono" style={{ fontWeight: 800, color: 'var(--brand-blue-ink)', fontSize: 16 }}>?</span>
                )}
              </div>
            ))}
          </div>

          <div className="klp-iq-side">
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 8 }}>
              Pilih pengisi kotak “?”:
            </div>
            <div className="klp-iq-opts">
              {iqOptions.map((o) => {
                const isPicked = iqPick === o.key;
                const isRight = o.key === 'C';
                const cls = iqPick
                  ? isRight
                    ? 'is-ok'
                    : isPicked
                      ? 'is-err'
                      : ''
                  : '';
                return (
                  <button
                    key={o.key}
                    type="button"
                    className={`klp-iq-opt ${cls}`}
                    onClick={() => setIqPick(o.key)}
                    aria-label={`Opsi ${o.key}`}
                  >
                    <span className="mono" style={{ fontSize: 11, fontWeight: 800 }}>{o.key}</span>
                    <svg viewBox="0 0 40 40" width="30" height="30">
                      <MiniShape shape={o.shape} fill={o.fill} />
                    </svg>
                  </button>
                );
              })}
            </div>
            {iqPick && (
              <p style={{ marginTop: 8, fontSize: 12, lineHeight: 1.45, color: iqPick === 'C' ? 'var(--status-pass)' : 'var(--status-err)', fontWeight: 700 }}>
                {iqPick === 'C'
                  ? '✓ Tepat. Tiap baris memuat 3 bentuk dan 3 isi warna lengkap: Segitiga Kuning (C).'
                  : '✕ Kunci C: Tiap baris berisi 1 lingkaran, 1 persegi, dan 1 segitiga dengan 3 warna berbeda.'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* SVG Bell Curve SD=15 */}
      <div className="klp-stage-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <strong style={{ fontSize: 14 }}>Kurva Bel Psikometri (SD = 15)</strong>
          <span className="mono" style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--brand-blue-ink)' }}>
            IQ {activeMarker.iq} · Persentil {activeMarker.pct}
          </span>
        </div>
        <svg viewBox="0 0 300 96" width="100%" height="92" role="img" aria-label="Kurva distribusi normal IQ">
          <defs>
            <linearGradient id="klpBellGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0091ff" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#0091ff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#e6f000" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path
            d="M 10 80 C 55 80, 75 72, 102 46 C 122 26, 136 14, 150 14 C 164 14, 178 26, 198 46 C 225 72, 245 80, 290 80 L 290 82 L 10 82 Z"
            fill="url(#klpBellGrad)"
          />
          <path
            d="M 10 80 C 55 80, 75 72, 102 46 C 122 26, 136 14, 150 14 C 164 14, 178 26, 198 46 C 225 72, 245 80, 290 80"
            fill="none"
            stroke="#0091ff"
            strokeWidth="2.5"
          />
          <line x1={activeMarker.x} y1="12" x2={activeMarker.x} y2="82" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx={activeMarker.x} cy="24" r="5.5" fill="#e6f000" stroke="#0f172a" strokeWidth="2" />
          <text x="150" y="94" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="monospace">100</text>
          <text x="196" y="94" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="monospace">115</text>
          <text x="242" y="94" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="monospace">130</text>
        </svg>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
          {IQ_MARKERS.map((m, i) => (
            <button
              key={m.iq}
              type="button"
              className={`klp-segmented-btn ${markerIdx === i ? 'active' : ''}`}
              style={{
                minHeight: 26,
                padding: '0 10px',
                fontSize: 11.5,
                background: markerIdx === i ? 'var(--brand-lime)' : 'var(--bg-paper)',
                color: '#0f172a',
              }}
              onClick={() => setMarkerIdx(i)}
            >
              IQ {m.iq} · {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== 5. KartASN-style Interactive Tamu vs VIP Unlock Playground ==================== */
export function AccessComparisonPlayground() {
  const [tier, setTier] = useState<'GUEST' | 'VIP'>('VIP');
  const isVipView = tier === 'VIP';

  return (
    <div className="klp-unlock-playground">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div>
          <strong style={{ fontSize: 15, display: 'block' }}>
            Lihat perbedaan akses secara langsung
          </strong>
          <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
            Geser saklar untuk membandingkan paket yang terbuka antara Tamu dan Member VIP.
          </span>
        </div>
        <div className="klp-segmented" role="group" aria-label="Bandingkan Tamu dan Member VIP">
          <button
            type="button"
            className={`klp-segmented-btn ${tier === 'GUEST' ? 'active' : ''}`}
            onClick={() => setTier('GUEST')}
          >
            Tamu (Tanpa Login)
          </button>
          <button
            type="button"
            className={`klp-segmented-btn ${tier === 'VIP' ? 'active' : ''}`}
            onClick={() => setTier('VIP')}
          >
            Member VIP (Gratis)
          </button>
        </div>
      </div>

      <div className="klp-unlock-grid">
        <div className="klp-unlock-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 800 }}>
            <span>Paket Tryout Akbar</span>
            <span className="mono" style={{ color: isVipView ? 'var(--status-pass)' : 'var(--ink-muted)' }}>
              {isVipView ? '12 / 12 terbuka' : '1 / 12 terbuka'}
            </span>
          </div>
          <div className="klp-pack-dots">
            {Array.from({ length: 12 }, (_, i) => {
              const unlocked = isVipView || i === 0;
              return (
                <span key={i} className={`klp-pack-dot ${unlocked ? 'is-open' : ''}`}>
                  {unlocked ? '✓' : '🔒'}
                </span>
              );
            })}
          </div>
        </div>

        <div className="klp-unlock-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 800 }}>
            <span>Latihan Adaptif</span>
            <span className="klp-pill-tag" style={{ background: isVipView ? 'var(--status-pass-soft)' : 'var(--bg-paper)', color: isVipView ? 'var(--status-pass)' : 'var(--ink-muted)' }}>
              {isVipView ? 'Tanpa Batas' : 'Contoh Saja'}
            </span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 8 }}>
            {isVipView
              ? 'Semua subtes TWK, TIU, TKP, SKB & TOEFL + bookmark soal sulit terbuka penuh.'
              : 'Hanya 3 soal contoh di landing page dan 1× Tryout Sesi 1.'}
          </p>
        </div>

        <div className="klp-unlock-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 800 }}>
            <span>48 Materi &amp; Rumus</span>
            <span className="klp-pill-tag" style={{ background: isVipView ? 'var(--brand-lime)' : 'var(--bg-paper)', color: '#0f172a' }}>
              {isVipView ? '48 Topik Aktif' : 'Terkunci'}
            </span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 8 }}>
            {isVipView
              ? '36 topik CPNS + 12 topik TOEFL + Rumus Cepat & Jembatan Keledai.'
              : 'Perlu login Google untuk membuka bank materi & rumus cepat.'}
          </p>
        </div>

        <div className="klp-unlock-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 800 }}>
            <span>Analitik &amp; Cloud Sync</span>
            <span className="klp-pill-tag" style={{ background: isVipView ? 'rgba(0,145,255,0.12)' : 'var(--bg-paper)', color: isVipView ? 'var(--brand-blue-ink)' : 'var(--ink-muted)' }}>
              {isVipView ? 'Neon Cloud' : 'Browser Lokal'}
            </span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 8 }}>
            {isVipView
              ? 'Riwayat skor, heatmap 30 hari, & Leaderboard Nasional tersinkron lintas perangkat.'
              : 'Riwayat sementara hanya tersimpan di browser perangkat saat ini.'}
          </p>
        </div>
      </div>
    </div>
  );
}
