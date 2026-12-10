import { useEffect, useMemo, useRef, useState } from 'react';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
import { SSCASN_2026_STAGES, getStageStatus } from '../data/sscasnTimeline';
import type { CloudUser } from '../services/cloudAuth';
import type { AppView, ExamLaunchConfig, UniversalQuestion } from '../types/question';
import { isVipMember } from '../utils/accessControl';
import { analyzeFormationTightness } from '../utils/formationAdvisor';
import { convertToeflSectionScore } from '../utils/scoring';
import '../styles/kartasnLanding.css';

interface KartasnLandingViewProps {
  user: CloudUser | null;
  questions: UniversalQuestion[];
  onStartFreeTryout: () => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onOpenLogin: () => void;
  onNavigateView: (view: AppView) => void;
}

type SampleTab = 'TIU' | 'TWK' | 'TKP' | 'TOEFL';

const FEATURE_STEPS = [
  {
    num: '01',
    tag: 'Materi & Rumus',
    title: 'Materi terstruktur + rumus cepat.',
    desc: '48 topik inti CPNS (TWK, TIU, TKP, SKB) & TOEFL ITP lengkap dengan jembatan keledai dan pola jebakan soal.',
    cta: 'Lihat materi',
    view: 'materials' as AppView,
  },
  {
    num: '02',
    tag: 'Latihan Adaptif',
    title: 'Latih subtes lemah sampai tuntas.',
    desc: 'Pilih fokus per subtopik 10–30 soal dengan pembahasan instan. Soal yang belum pernah dikerjakan diprioritaskan.',
    cta: 'Mulai latihan',
    view: 'practice' as AppView,
  },
  {
    num: '03',
    tag: 'Pembahasan Visual',
    title: 'Pembahasan yang langsung dipahami.',
    desc: 'Dasar hukum TWK, alur hitung cepat TIU, bobot 1–5 setiap opsi TKP, hingga bedah grammar TOEFL ITP.',
    cta: 'Coba 1 soal',
    view: 'tryout' as AppView,
  },
  {
    num: '04',
    tag: 'TOEFL ITP Audio',
    title: 'Simulasi TOEFL ITP skala ETS 310–677.',
    desc: 'Pemutar audio Listening interaktif, Structure & Written Expression, Reading Comprehension, dan pemetaan CEFR.',
    cta: 'Buka Tryout TOEFL',
    view: 'tryout' as AppView,
  },
  {
    num: '05',
    tag: 'Formasi & Analitik',
    title: 'Ukur peluang lolos dengan data.',
    desc: 'Analisis kelemahan sub-materi, heatmap belajar 30 hari, rasio keketatan 3× kuota SKB, dan syarat skor TOEFL instansi.',
    cta: 'Buka analisis',
    view: 'analytics' as AppView,
  },
] as const;

const LANDING_FAQS = [
  {
    q: 'Apa saja yang gratis di LokaUji (cpnstoefl.pages.dev)?',
    a: 'Tanpa akun kamu bisa mencoba soal contoh di halaman ini, mengerjakan 1× Tryout Akbar Sesi 1, mengecek katalog keketatan formasi, jadwal CPNS 2026, dan Tes IQ. Setelah login Google & melengkapi profil peserta, kamu langsung menjadi Member VIP gratis dengan akses penuh ke seluruh Tryout Sesi 1–5 (SKD, SKB, TOEFL ITP), Latihan Adaptif, 48 Materi, Rumus Cepat, Analisis Skor, dan Leaderboard Nasional.',
  },
  {
    q: 'Kapan pendaftaran dan pelaksanaan SKD CPNS 2026?',
    a: 'Mengacu Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026, pendaftaran SSCASN berlangsung 27 November – 21 Desember 2026, seleksi SKD 2 – 21 Februari 2027, dan SKB 30 Maret – 12 April 2027. Pendaftaran resmi hanya melalui sscasn.bkn.go.id.',
  },
  {
    q: 'Berapa nilai ambang batas (passing grade) SKD CPNS 2026?',
    a: 'Untuk jalur kebutuhan umum (KepmenPANRB 674/2026): TWK minimal 65, TIU minimal 80, dan TKP minimal 166. Ketiganya wajib terpenuhi sekaligus—nilai total tinggi tetap gugur jika salah satu subtes di bawah ambang batas.',
  },
  {
    q: 'Bagaimana cara kerja simulasi TOEFL ITP di LokaUji?',
    a: 'Simulasi TOEFL ITP mencakup Listening Comprehension (dengan audio pemutar bawaan), Structure & Written Expression, dan Reading Comprehension. Skor mentah otomatis dikonversi ke skala standar ETS 310–677 lengkap dengan level CEFR dan kecocokan syarat CPNS instansi seperti Kemenkum, Kemenkeu, BPK, dan Kemlu.',
  },
  {
    q: 'Apakah skor dan riwayat latihan tersimpan di perangkat lain?',
    a: 'Ya. Setelah masuk menggunakan akun Google, seluruh riwayat tryout, analisis kelemahan, bookmark soal, dan target formasi disinkronkan secara otomatis ke Cloud Database Neon sehingga bisa dibuka dari laptop maupun HP.',
  },
  {
    q: 'Apakah LokaUji situs resmi BKN atau pemerintah?',
    a: 'Bukan. LokaUji adalah platform latihan mandiri independen untuk membantu persiapan CAT CPNS, TOEFL ITP, dan psikometri IQ. Pendaftaran seleksi resmi ASN hanya dilakukan melalui portal pemerintah sscasn.bkn.go.id.',
  },
] as const;

const TIMELINE_STEPS = [1, 2, 3, 7, 10, 12];

export function KartasnLandingView({
  user,
  questions,
  onStartFreeTryout,
  onStartExam,
  onOpenLogin,
  onNavigateView,
}: KartasnLandingViewProps) {
  const isVip = isVipMember(user);

  // Header mobile drawer
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Hero device preview tab
  const [heroMode, setHeroMode] = useState<'SKD' | 'TOEFL'>('SKD');

  // Interactive #coba sandbox state
  const [sampleTab, setSampleTab] = useState<SampleTab>('TIU');
  const [sampleIndex, setSampleIndex] = useState(0);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [revealExplain, setRevealExplain] = useState(false);

  // 5-Step scrollytelling active step + scroll sync refs
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const featureStepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const els = featureStepRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idxAttr = visible.target.getAttribute('data-step-idx');
        if (idxAttr !== null) {
          const parsed = Number(idxAttr);
          if (!Number.isNaN(parsed)) setActiveFeatureIdx(parsed);
        }
      },
      { rootMargin: '-32% 0px -38% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Dark Interlude CAT vs Result tab + Passing Grade / TOEFL Simulator
  const [tryoutPreviewTab, setTryoutPreviewTab] = useState<'CAT' | 'HASIL'>('CAT');
  const [simMode, setSimMode] = useState<'SKD' | 'TOEFL'>('SKD');
  const [simTwk, setSimTwk] = useState(85);
  const [simTiu, setSimTiu] = useState(75);
  const [simTkp, setSimTkp] = useState(172);
  const [simListen, setSimListen] = useState(34);
  const [simStruct, setSimStruct] = useState(28);
  const [simRead, setSimRead] = useState(35);

  // Mini formation filter
  const [formasiFilter, setFormasiFilter] = useState<'ALL' | 'TOEFL' | 'PELUANG'>('ALL');

  // FAQ open index
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Build real sample pools from existing bank
  const samplePools = useMemo<Record<SampleTab, UniversalQuestion[]>>(() => {
    const tiu = questions.filter((q) => q.category === 'TIU').slice(0, 3);
    const twk = questions.filter((q) => q.category === 'TWK').slice(0, 3);
    const tkp = questions.filter((q) => q.category === 'TKP').slice(0, 3);
    const toefl = questions
      .filter(
        (q) =>
          q.category === 'TOEFL_STRUCTURE' ||
          q.category === 'TOEFL_READING' ||
          q.category === 'TOEFL_LISTENING'
      )
      .slice(0, 3);
    return { TIU: tiu, TWK: twk, TKP: tkp, TOEFL: toefl };
  }, [questions]);

  const currentPool = samplePools[sampleTab];
  const currentQuestion = currentPool[sampleIndex % Math.max(1, currentPool.length)] ?? null;

  const handleChangeSampleTab = (tab: SampleTab) => {
    setSampleTab(tab);
    setSampleIndex(0);
    setSelectedLabel(null);
    setRevealExplain(false);
  };

  const handleNextSample = () => {
    setSampleIndex((idx) => (idx + 1) % Math.max(1, currentPool.length));
    setSelectedLabel(null);
    setRevealExplain(false);
  };

  const handleLaunchMiniSubtest = () => {
    const subset =
      sampleTab === 'TOEFL'
        ? questions
            .filter((q) => q.category.startsWith('TOEFL_'))
            .slice(0, 10)
        : questions.filter((q) => q.category === sampleTab).slice(0, 10);
    if (subset.length === 0) {
      onStartFreeTryout();
      return;
    }
    onStartExam({
      title: `Latihan Cepat ${sampleTab} (${subset.length} Soal)`,
      mode: 'active',
      durationMin: 15,
      shuffleOptions: sampleTab !== 'TOEFL',
      questionIds: subset.map((q) => q.id),
    });
  };

  // Passing grade calculations
  const simSkdTotal = simTwk + simTiu + simTkp;
  const twkPass = simTwk >= 65;
  const tiuPass = simTiu >= 80;
  const tkpPass = simTkp >= 166;
  const allSkdPass = twkPass && tiuPass && tkpPass;

  const failingSubtests: string[] = [];
  if (!twkPass) failingSubtests.push(`TWK kurang ${65 - simTwk}`);
  if (!tiuPass) failingSubtests.push(`TIU kurang ${80 - simTiu}`);
  if (!tkpPass) failingSubtests.push(`TKP kurang ${166 - simTkp}`);

  // TOEFL scaled score calculation using LokaUji's real ETS converter
  const toeflSim = useMemo(() => {
    const l = convertToeflSectionScore('TOEFL_LISTENING', simListen, 50);
    const s = convertToeflSectionScore('TOEFL_STRUCTURE', simStruct, 40);
    const r = convertToeflSectionScore('TOEFL_READING', simRead, 50);
    const total = Math.round(((l + s + r) * 10) / 3);
    const cefr = total >= 627 ? 'C1' : total >= 543 ? 'B2' : total >= 460 ? 'B1' : 'A2';
    return { l, s, r, total, cefr };
  }, [simListen, simStruct, simRead]);

  // Enriched formations preview
  const previewFormations = useMemo(() => {
    const all = CPNS_2026_FORMATIONS.map((f) => ({
      f,
      report: analyzeFormationTightness(f, CPNS_2026_FORMATIONS),
    }));
    const filtered =
      formasiFilter === 'TOEFL'
        ? all.filter((x) => Boolean(x.f.toeflMinScore))
        : formasiFilter === 'PELUANG'
          ? all.filter((x) => x.report.level === 'PELUANG_BESAR' || x.report.level === 'SEDANG')
          : all;
    return filtered.slice(0, 4);
  }, [formasiFilter]);

  const timelineMilestones = useMemo(() => {
    const now = new Date();
    return TIMELINE_STEPS.map((stepNum) =>
      SSCASN_2026_STAGES.find((s) => s.step === stepNum)
    )
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((stage) => ({
        stage,
        status: getStageStatus(stage, now),
      }));
  }, []);

  const primaryAction = () => {
    if (isVip) {
      onNavigateView('progress');
    } else {
      onStartFreeTryout();
    }
  };

  const sampleCorrectLabel = useMemo(() => {
    if (!currentQuestion) return undefined;
    if (currentQuestion.type === 'tkp_weighted') {
      const best = [...currentQuestion.options].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0];
      return best?.label;
    }
    return currentQuestion.correctLabel;
  }, [currentQuestion]);

  const showSampleResult = Boolean(selectedLabel || revealExplain);

  const renderFeatureVisual = (idx: number) => {
    if (idx === 0) {
      return (
        <div className="klp-stage-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span className="klp-pill-tag" style={{ background: 'rgba(0, 145, 255, 0.12)', color: 'var(--brand-blue-ink)' }}>
              TWK · Empat Konsensus
            </span>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>FR 2024–2026</span>
          </div>
          <h4 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>
            Perumusan Pancasila &amp; UUD 1945
          </h4>
          <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 14 }}>
            <span className="klp-highlight" style={{ fontSize: 13, fontWeight: 700, padding: '1px 8px' }}>
              Disahkan sehari setelah proklamasi (18 Agustus 1945).
            </span>
          </p>
          <div className="klp-mastery-row">
            <strong>1 Juni 1945</strong>
            <span style={{ color: 'var(--ink-muted)', textAlign: 'right' }}>Pidato Soekarno di BPUPKI</span>
          </div>
          <div className="klp-mastery-row">
            <strong>22 Juni 1945</strong>
            <span style={{ color: 'var(--ink-muted)', textAlign: 'right' }}>Piagam Jakarta · Panitia Sembilan</span>
          </div>
          <div className="klp-mastery-row">
            <strong>18 Agustus 1945</strong>
            <span style={{ color: 'var(--ink-muted)', textAlign: 'right' }}>Pengesahan UUD oleh PPKI</span>
          </div>
          <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['Pancasila', 'BPUPKI', 'PPKI', 'Jembatan Keledai'].map((t) => (
              <span key={t} className="klp-pill-tag" style={{ background: 'var(--bg-paper)', color: 'var(--ink-secondary)' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      );
    }

    if (idx === 1) {
      return (
        <div className="klp-stage-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div>
              <strong style={{ fontSize: 15.5, display: 'block' }}>Peta Penguasaan Subtopik</strong>
              <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>10 jawaban terakhir per materi</span>
            </div>
            <span className="klp-pill-tag" style={{ background: 'var(--brand-lime)', color: '#0f172a' }}>Adaptif</span>
          </div>
          {[
            { cat: 'TKP', name: 'Pelayanan Publik & Etika Digital', score: '9/10', ok: true },
            { cat: 'TIU', name: 'Silogisme & Penalaran Analitis', score: '8/10', ok: true },
            { cat: 'TOEFL', name: 'Inversion & Parallel Structure', score: '7/10', ok: true },
            { cat: 'TIU', name: 'Berhitung Cepat & Perbandingan', score: 'Ulangi', ok: false },
            { cat: 'TWK', name: 'Pasal UUD 1945 & Otonomi Daerah', score: 'Ulangi', ok: false },
          ].map((r) => (
            <div key={r.name} className="klp-mastery-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <span className="klp-pill-tag" style={{ background: 'rgba(0, 145, 255, 0.1)', color: 'var(--brand-blue-ink)', flex: 'none' }}>
                  {r.cat}
                </span>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</span>
              </div>
              <span
                className="klp-pill-tag mono"
                style={{
                  flex: 'none',
                  background: r.ok ? 'var(--status-pass-soft)' : 'var(--status-flag-soft)',
                  color: r.ok ? 'var(--status-pass)' : 'var(--status-flag)',
                }}
              >
                {r.score}
              </span>
            </div>
          ))}
          <div style={{ marginTop: 12, padding: '9px 12px', borderRadius: 12, background: 'rgba(0, 145, 255, 0.08)', color: 'var(--brand-blue-ink)', fontSize: 12.5, fontWeight: 700 }}>
            Latihan berikutnya otomatis memprioritaskan subtopik yang masih lemah.
          </div>
        </div>
      );
    }

    if (idx === 2) {
      return (
        <div className="klp-stage-card">
          <span className="klp-pill-tag" style={{ background: 'rgba(0, 145, 255, 0.1)', color: 'var(--brand-blue-ink)', marginBottom: 10 }}>
            TKP · Profesionalisme &amp; TIK
          </span>
          <h4 style={{ fontSize: 17, fontWeight: 800, marginBottom: 8 }}>
            Transparansi Bobot Opsi 1 sampai 5
          </h4>
          <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 12 }}>
            Setiap opsi TKP dibedah urutan bobotnya, bukan sekadar menampilkan satu huruf kunci jawaban.
          </p>
          {[
            { l: 'B', pts: 5, desc: 'Solutif, patuh prosedur SPBE, & melindungi data warga' },
            { l: 'D', pts: 4, desc: 'Responsif namun masih perlu koordinasi lintas unit' },
            { l: 'A', pts: 3, desc: 'Cukup baik tetapi cenderung pasif menunggu arahan' },
          ].map((item) => (
            <div key={item.l} className="klp-mastery-row">
              <span style={{ fontSize: 13 }}>
                <strong>Opsi {item.l}</strong> — {item.desc}
              </span>
              <span
                className="klp-pill-tag mono"
                style={{
                  flex: 'none',
                  background: item.pts === 5 ? 'var(--status-pass-soft)' : 'var(--bg-paper)',
                  color: item.pts === 5 ? 'var(--status-pass)' : 'var(--ink-secondary)',
                }}
              >
                +{item.pts}
              </span>
            </div>
          ))}
          <div style={{ marginTop: 12, padding: '9px 12px', borderRadius: 12, background: 'rgba(230, 240, 0, 0.28)', color: '#0f172a', fontSize: 12.5, fontWeight: 700 }}>
            Trik Cepat: Prioritaskan opsi paling proaktif, sistematis, dan berorientasi layanan publik.
          </div>
        </div>
      );
    }

    if (idx === 3) {
      return (
        <div className="klp-stage-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span className="klp-pill-tag" style={{ background: 'var(--brand-lime)', color: '#0f172a' }}>
              TOEFL ITP · Skala ETS
            </span>
            <span className="mono" style={{ fontSize: 13, fontWeight: 800, color: 'var(--brand-blue-ink)' }}>
              563 · CEFR B2
            </span>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: 14, background: 'var(--brand-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="klp-wave" aria-hidden="true">
                <i style={{ height: 8 }} />
                <i style={{ height: 16 }} />
                <i style={{ height: 12 }} />
                <i style={{ height: 18 }} />
                <i style={{ height: 10 }} />
              </span>
              <strong style={{ fontSize: 13 }}>Listening Part B · Dialogue</strong>
            </div>
            <span className="mono" style={{ fontSize: 11.5 }}>00:42 / 01:15</span>
          </div>
          {[
            { name: 'Listening Comprehension', val: '56 / 68' },
            { name: 'Structure & Written Expression', val: '58 / 68' },
            { name: 'Reading Comprehension', val: '55 / 67' },
          ].map((s) => (
            <div key={s.name} className="klp-mastery-row">
              <span style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</span>
              <span className="mono" style={{ fontWeight: 700, color: 'var(--brand-blue-ink)', flex: 'none' }}>{s.val}</span>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="klp-stage-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <strong style={{ fontSize: 15.5 }}>Target Formasi vs Skor</strong>
          <span className="klp-pill-tag" style={{ background: 'var(--status-pass-soft)', color: 'var(--status-pass)' }}>
            Zona Aman SKB
          </span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--ink-secondary)', marginBottom: 12 }}>
          Pemeriksa Paten Ahli Pertama (Kemenkum) · Kuota 38 · Batas 3× SKB = 114 kursi · TOEFL ≥ 450.
        </p>
        <div className="klp-mastery-row">
          <span>Proyeksi Skor SKD Kamu</span>
          <strong className="mono" style={{ color: 'var(--brand-blue-ink)' }}>442 / 550</strong>
        </div>
        <div className="klp-mastery-row">
          <span>Rekomendasi Aman Instansi</span>
          <strong className="mono">425 / 550</strong>
        </div>
        <div className="klp-mastery-row">
          <span>Skor TOEFL ITP Terakhir</span>
          <strong className="mono" style={{ color: 'var(--status-pass)' }}>520 (Lulus)</strong>
        </div>
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)' }}>
            Konsistensi Latihan 20 Hari Terakhir
          </div>
          <div className="klp-mini-heatmap" aria-hidden="true">
            {['l1', 'l2', 'l3', '', 'l2', 'l3', 'l4', 'l2', 'l1', 'l3', 'l2', 'l4', 'l3', 'l2', '', 'l1', 'l3', 'l4', 'l3', 'l4'].map(
              (lv, i) => (
                <span key={i} className={lv} />
              )
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="klp-root">
      {/* ==================== 1. Sticky Glass Header ==================== */}
      <header className="klp-header">
        <div className="klp-header-inner">
          <a
            href="/landingpage"
            className="klp-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="klp-brand-mark" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </span>
            <span>
              Loka<span className="klp-brand-accent">Uji</span>
            </span>
          </a>

          <nav className="klp-nav" aria-label="Navigasi landing page">
            <a href="#coba">Coba Soal</a>
            <a href="#fitur">Fitur</a>
            <a href="#tryout">Tryout CAT</a>
            <a href="#formasi">Formasi</a>
            <a href="#toefl-iq">TOEFL &amp; IQ</a>
            <a href="#akses">Akses VIP</a>
          </nav>

          <div className="klp-header-actions">
            {isVip ? (
              <button
                type="button"
                className="klp-btn klp-btn-primary klp-btn-sm"
                onClick={() => onNavigateView('progress')}
              >
                Buka Dashboard VIP →
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="klp-btn klp-btn-ghost klp-btn-sm"
                  onClick={onOpenLogin}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  className="klp-btn klp-btn-primary klp-btn-sm"
                  onClick={primaryAction}
                >
                  Mulai gratis
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            className="klp-mobile-menu-btn"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              {mobileNavOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        <div className={`klp-mobile-drawer ${mobileNavOpen ? 'open' : ''}`}>
          <a href="#coba" onClick={() => setMobileNavOpen(false)}>Coba 1 Soal</a>
          <a href="#fitur" onClick={() => setMobileNavOpen(false)}>Fitur Belajar</a>
          <a href="#tryout" onClick={() => setMobileNavOpen(false)}>Tryout CAT &amp; Passing Grade</a>
          <a href="#formasi" onClick={() => setMobileNavOpen(false)}>Formasi 2026</a>
          <a href="#toefl-iq" onClick={() => setMobileNavOpen(false)}>TOEFL ITP &amp; Tes IQ</a>
          <a href="#akses" onClick={() => setMobileNavOpen(false)}>Akses Gratis vs VIP</a>
          <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
            <button
              type="button"
              className="klp-btn klp-btn-ghost klp-btn-sm"
              style={{ flex: 1 }}
              onClick={() => {
                setMobileNavOpen(false);
                onOpenLogin();
              }}
            >
              Masuk
            </button>
            <button
              type="button"
              className="klp-btn klp-btn-primary klp-btn-sm"
              style={{ flex: 1 }}
              onClick={() => {
                setMobileNavOpen(false);
                primaryAction();
              }}
            >
              Mulai gratis
            </button>
          </div>
        </div>
      </header>

      {/* ==================== 2. Hero Section + Live Device Mockup ==================== */}
      <section className="klp-hero-wrap" aria-label="Utama">
        <div className="klp-container">
          <div className="klp-hero-grid">
            <div>
              <a href="#jadwal" className="klp-schedule-pill">
                <span className="klp-schedule-badge">CPNS 2026</span>
                <span>Pendaftaran SSCASN: 27 Nov – 21 Des 2026</span>
                <span className="klp-schedule-go">Jadwal ↓</span>
              </a>

              <h1 className="klp-h1">
                Tryout SKD CPNS 2026 &amp;{' '}
                <span style={{ whiteSpace: 'nowrap' }}>
                  <span className="klp-highlight">TOEFL ITP</span>,
                </span>{' '}
                langsung dibahas.
              </h1>

              <p className="klp-hero-sub">
                Simulasi CAT BKN 110 soal, TOEFL ITP Prediction skala ETS 310–677 dengan audio Listening, dan analisis formasi 2026. Kenali kelemahanmu sebelum hari ujian.
              </p>

              <div className="klp-hero-ctas">
                <button
                  type="button"
                  className="klp-btn klp-btn-primary klp-btn-lg"
                  onClick={primaryAction}
                >
                  {isVip ? 'Lanjut ke Dashboard VIP' : 'Mulai tryout gratis'}
                </button>
                <a href="#coba" className="klp-btn klp-btn-lime klp-btn-lg">
                  <span>Coba 1 soal</span>
                  <span className="klp-btn-lime-circle" aria-hidden="true">→</span>
                </a>
              </div>

              <div className="klp-hero-trust">
                <span className="klp-hero-trust-dot">✓</span>
                <span>Sesi 1 gratis tanpa akun · Semua paket VIP gratis cukup login Google</span>
              </div>
            </div>

            {/* Interactive Phone Mockup with LokaUji Neon-Lime Backing */}
            <div className="klp-device-stage">
              <div className="klp-device-backdrop" aria-hidden="true" />
              <div className="klp-phone">
                <div className="klp-phone-notch">
                  <span className="mono">09.41</span>
                  <span className="klp-phone-island" />
                  <span>5G</span>
                </div>
                <div className="klp-phone-body">
                  <div className="klp-phone-top">
                    <div className="klp-segmented" role="group" aria-label="Mode pratinjau">
                      <button
                        type="button"
                        className={`klp-segmented-btn ${heroMode === 'SKD' ? 'active' : ''}`}
                        style={{ minHeight: 28, padding: '0 11px', fontSize: 12 }}
                        onClick={() => setHeroMode('SKD')}
                      >
                        CAT SKD
                      </button>
                      <button
                        type="button"
                        className={`klp-segmented-btn ${heroMode === 'TOEFL' ? 'active' : ''}`}
                        style={{ minHeight: 28, padding: '0 11px', fontSize: 12 }}
                        onClick={() => setHeroMode('TOEFL')}
                      >
                        TOEFL ITP
                      </button>
                    </div>
                    <span className="klp-phone-timer">
                      {heroMode === 'SKD' ? '01:39:52' : '00:48:15'}
                    </span>
                  </div>

                  <div className="klp-phone-meta">
                    <span>
                      {heroMode === 'SKD'
                        ? 'TIU · Soal 12 dari 110'
                        : 'Structure · Soal 18 dari 40'}
                    </span>
                    <span className="klp-phone-saved">✓ Tersimpan</span>
                  </div>

                  {heroMode === 'SKD' ? (
                    <>
                      <p className="klp-phone-question">
                        Nilai (379 × 17) / 19 paling mendekati ...
                      </p>
                      <div className="klp-phone-options">
                        {[
                          { k: 'A', t: '340', sel: true },
                          { k: 'B', t: '360', sel: false },
                          { k: 'C', t: '380', sel: false },
                          { k: 'D', t: '400', sel: false },
                        ].map((o) => (
                          <div key={o.k} className={`klp-phone-opt ${o.sel ? 'selected' : ''}`}>
                            <span className="klp-phone-opt-key">{o.k}</span>
                            <span>{o.t}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="klp-phone-question">
                        Not only _____ the fiscal report on time, but the audit team also verified every ledger.
                      </p>
                      <div className="klp-phone-options">
                        {[
                          { k: 'A', t: 'the agency submitted', sel: false },
                          { k: 'B', t: 'did the agency submit', sel: true },
                          { k: 'C', t: 'submitted the agency', sel: false },
                          { k: 'D', t: 'was the agency submit', sel: false },
                        ].map((o) => (
                          <div key={o.k} className={`klp-phone-opt ${o.sel ? 'selected' : ''}`}>
                            <span className="klp-phone-opt-key">{o.k}</span>
                            <span>{o.t}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="klp-floating-explain">
                <div className="klp-floating-head">
                  <span className="klp-floating-label">
                    {heroMode === 'SKD' ? 'Pembahasan Cepat' : 'Bedah Grammar ETS'}
                  </span>
                  <span className="klp-floating-badge">
                    {heroMode === 'SKD' ? '✓ Benar, +5' : '✓ Inversi · B2'}
                  </span>
                </div>
                <p className="klp-floating-body">
                  {heroMode === 'SKD'
                    ? 'Taksiran pintar: 379 ≈ 380 = 20 × 19, sehingga 379/19 ≈ 20. Maka 20 × 17 = 340 (selesai dalam 8 detik).'
                    : 'Negative adverbial "Not only" di awal kalimat mewajibkan pola inversi: Auxiliary (did) + Subject + V1.'}
                </p>
              </div>
              <span className="klp-device-caption">
                Peragaan layar CAT &amp; TOEFL ITP dari bank soal LokaUji.
              </span>
            </div>
          </div>

          {/* 4-Column Editorial KPI Strip */}
          <dl className="klp-kpi-strip">
            <div className="klp-kpi-item">
              <dd className="klp-kpi-num">{questions.length.toLocaleString('id-ID')}+</dd>
              <dt className="klp-kpi-label">Bank soal, semua dibahas</dt>
              <span className="klp-kpi-sub">CPNS SKD, SKB &amp; TOEFL ITP</span>
            </div>
            <div className="klp-kpi-item">
              <dd className="klp-kpi-num">12</dd>
              <dt className="klp-kpi-label">Paket Tryout Akbar</dt>
              <span className="klp-kpi-sub">SKD Sesi 1–5 · SKB · TOEFL Sesi 1–4</span>
            </div>
            <div className="klp-kpi-item">
              <dd className="klp-kpi-num">48</dd>
              <dt className="klp-kpi-label">Topik materi &amp; rumus cepat</dt>
              <span className="klp-kpi-sub">36 topik CPNS + 12 topik TOEFL</span>
            </div>
            <div className="klp-kpi-item">
              <dd className="klp-kpi-num">154.052</dd>
              <dt className="klp-kpi-label">Formasi CPNS 2026</dt>
              <span className="klp-kpi-sub">Dengan analisis rasio &amp; syarat TOEFL</span>
            </div>
          </dl>
        </div>
      </section>

      {/* ==================== 3. Interactive #coba Sandbox (Zero Friction) ==================== */}
      <section id="coba" className="klp-section">
        <div className="klp-container">
          <div className="klp-coba-grid">
            <div>
              <div className="klp-eyebrow">
                <span className="klp-eyebrow-dot" />
                <span>Tanpa daftar</span>
              </div>
              <h2 className="klp-h2">Coba satu soal sekarang.</h2>
              <p className="klp-lead">
                Pilih subtes TIU, TWK, TKP, atau TOEFL ITP, klik jawabanmu, lalu baca pembahasan beserta trik cepatnya langsung di tempat.
              </p>
              <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className="klp-btn klp-btn-subtle klp-btn-sm"
                  onClick={handleLaunchMiniSubtest}
                >
                  Latih 10 soal {sampleTab} →
                </button>
              </div>
            </div>

            <div className="klp-coba-card">
              <div className="klp-coba-head">
                <strong style={{ fontSize: 15 }}>Soal contoh interaktif</strong>
                <div className="klp-segmented" role="group" aria-label="Pilih subtes soal contoh">
                  {(['TIU', 'TWK', 'TKP', 'TOEFL'] as SampleTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`klp-segmented-btn ${sampleTab === tab ? 'active' : ''}`}
                      onClick={() => handleChangeSampleTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {currentQuestion && (
                <>
                  <div className="klp-coba-meta">
                    <span>
                      {currentQuestion.category.replace('TOEFL_', 'TOEFL ')} · {currentQuestion.subtopic}
                    </span>
                    <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                      Soal {(sampleIndex % Math.max(1, currentPool.length)) + 1} / {currentPool.length}
                    </span>
                  </div>

                  {currentQuestion.passageText && (
                    <div className="klp-coba-passage">
                      {currentQuestion.passageTitle && (
                        <strong style={{ display: 'block', marginBottom: 4, color: 'var(--ink-primary)' }}>
                          {currentQuestion.passageTitle}
                        </strong>
                      )}
                      {currentQuestion.passageText.slice(0, 320)}
                      {currentQuestion.passageText.length > 320 ? '…' : ''}
                    </div>
                  )}

                  <p className="klp-coba-prompt">{currentQuestion.prompt}</p>

                  {currentQuestion.svgFigure && (
                    <div
                      className="klp-coba-svg"
                      dangerouslySetInnerHTML={{ __html: currentQuestion.svgFigure }}
                    />
                  )}

                  <div className="klp-coba-options" role="radiogroup" aria-label="Pilihan jawaban">
                    {currentQuestion.options.map((opt) => {
                      const isPicked = selectedLabel === opt.label;
                      const isBest = sampleCorrectLabel === opt.label;
                      let stateClass = '';
                      if (showSampleResult) {
                        if (isBest) stateClass = 'is-correct';
                        else if (isPicked && !isBest) stateClass = 'is-wrong';
                      } else if (isPicked) {
                        stateClass = 'is-chosen';
                      }
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          role="radio"
                          aria-checked={isPicked}
                          className={`klp-coba-opt ${stateClass}`}
                          onClick={() => {
                            setSelectedLabel(opt.label);
                            setRevealExplain(true);
                          }}
                        >
                          <span className="klp-coba-opt-key">{opt.label}</span>
                          <span>{opt.text}</span>
                          {showSampleResult && currentQuestion.type === 'tkp_weighted' && typeof opt.weight === 'number' && (
                            <span className="klp-coba-opt-weight">Skor {opt.weight}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showSampleResult && (
                    <div className="klp-coba-explain">
                      <div className="klp-coba-explain-head">
                        <span style={{ color: 'var(--brand-blue-ink)' }}>
                          Pembahasan · Kunci {sampleCorrectLabel}
                        </span>
                        {selectedLabel && (
                          <span
                            className="klp-pill-tag"
                            style={{
                              background:
                                selectedLabel === sampleCorrectLabel
                                  ? 'var(--status-pass-soft)'
                                  : 'var(--status-err-soft)',
                              color:
                                selectedLabel === sampleCorrectLabel
                                  ? 'var(--status-pass)'
                                  : 'var(--status-err)',
                            }}
                          >
                            {selectedLabel === sampleCorrectLabel
                              ? currentQuestion.type === 'tkp_weighted'
                                ? 'Skor Tertinggi (+5)'
                                : 'Benar (+5)'
                              : currentQuestion.type === 'tkp_weighted'
                                ? `Skor opsi ${selectedLabel}: +${currentQuestion.options.find((o) => o.label === selectedLabel)?.weight ?? 0}`
                                : 'Kurang tepat'}
                          </span>
                        )}
                      </div>
                      <p className="klp-coba-explain-text">
                        {currentQuestion.explanation ||
                          'Jawaban terbaik mengikuti prinsip kisi-kisi resmi CPNS 2026 dan standar ETS TOEFL ITP.'}
                      </p>
                      {(currentQuestion.fastTrick || currentQuestion.mnemonic) && (
                        <div className="klp-coba-trick">
                          <strong>Trik Cepat:</strong> {currentQuestion.fastTrick || currentQuestion.mnemonic}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="klp-coba-footer">
                    <button
                      type="button"
                      className="klp-btn klp-btn-ghost klp-btn-sm"
                      onClick={() => setRevealExplain((v) => !v)}
                    >
                      {showSampleResult ? 'Sembunyikan pembahasan' : 'Lihat pembahasan tanpa menjawab'}
                    </button>
                    <button
                      type="button"
                      className="klp-btn klp-btn-primary klp-btn-sm"
                      onClick={handleNextSample}
                    >
                      Soal berikutnya →
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. KartASN-Style 5-Step Scrollytelling (#fitur) ==================== */}
      <section id="fitur" className="klp-section klp-section-rule">
        <div className="klp-container">
          <div className="klp-eyebrow">
            <span className="klp-eyebrow-dot" />
            <span>Alur belajar terpadu</span>
          </div>
          <h2 className="klp-h2">Dari bab pertama sampai hari ujian.</h2>

          <div className="klp-bab">
            <div className="klp-bab-rail" aria-hidden="true">
              <span
                className="klp-bab-rail-fill"
                style={{
                  transform: `scaleY(${(activeFeatureIdx + 1) / FEATURE_STEPS.length})`,
                }}
              />
            </div>

            {FEATURE_STEPS.map((step, idx) => {
              const isActive = activeFeatureIdx === idx;
              return (
                <article
                  key={step.num}
                  ref={(el) => {
                    featureStepRefs.current[idx] = el;
                  }}
                  data-step-idx={idx}
                  className={`klp-bab-step ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveFeatureIdx(idx)}
                >
                  <div className="klp-bab-head-meta">
                    <span className="klp-bab-num">{step.num}</span>
                    <span className="klp-bab-tag">{step.tag}</span>
                  </div>
                  <h3 className="klp-bab-title">{step.title}</h3>
                  <p className="klp-bab-desc">{step.desc}</p>
                  <button
                    type="button"
                    className="klp-bab-cta"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateView(step.view);
                    }}
                  >
                    <span>{step.cta}</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  {/* Mobile & Tablet: Per-point visualization directly below each item */}
                  <div className="klp-bab-visual-inline">{renderFeatureVisual(idx)}</div>
                </article>
              );
            })}

            {/* Desktop: Sticky cross-fading stage synced to scroll + rail */}
            <div className="klp-bab-sticky-stage" aria-live="polite">
              {FEATURE_STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className={`klp-bab-scene ${activeFeatureIdx === idx ? 'is-front' : ''}`}
                  aria-hidden={activeFeatureIdx !== idx}
                >
                  {renderFeatureVisual(idx)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. Dark Obsidian Band: CAT + Passing Grade Simulator (#tryout) ==================== */}
      <section id="tryout" className="klp-dark-band">
        <div className="klp-container">
          <div className="klp-eyebrow">
            <span className="klp-eyebrow-dot" />
            <span>Simulasi CAT &amp; Ambang Batas 2026</span>
          </div>
          <h2 className="klp-h2">Tryout 110 soal yang dinilai seperti SKD sungguhan.</h2>
          <p className="klp-lead">
            Latih ritme pengerjaan 100 menit dengan navigasi soal, tanda ragu-ragu, dan auto-save real-time—lalu bedah skor per subtes.
          </p>

          {/* Part A: CAT vs Hasil Switcher */}
          <div className="klp-dark-split">
            <div>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
                Dua tampilan, satu bank soal.
              </h3>
              <p style={{ marginTop: 12, fontSize: 15.5, lineHeight: 1.65, color: '#cbd5e1' }}>
                Gunakan Mode CAT berwaktu untuk masuk Leaderboard Nasional, atau Mode Belajar untuk membaca pembahasan serta visual diagram setelah tiap soal.
              </p>
              <div style={{ marginTop: 22 }}>
                <button
                  type="button"
                  className="klp-btn klp-btn-lime"
                  onClick={() => onNavigateView(isVip ? 'tryout' : 'dashboard')}
                >
                  <span>Mulai Tryout SKD &amp; TOEFL</span>
                  <span className="klp-btn-lime-circle" aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div className="klp-dark-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div className="klp-segmented klp-segmented-dark" role="group" aria-label="Tampilan tryout">
                  <button
                    type="button"
                    className={`klp-segmented-btn ${tryoutPreviewTab === 'CAT' ? 'active' : ''}`}
                    onClick={() => setTryoutPreviewTab('CAT')}
                  >
                    Mode CAT
                  </button>
                  <button
                    type="button"
                    className={`klp-segmented-btn ${tryoutPreviewTab === 'HASIL' ? 'active' : ''}`}
                    onClick={() => setTryoutPreviewTab('HASIL')}
                  >
                    Hasil &amp; pembahasan
                  </button>
                </div>
                <span className="mono" style={{ fontSize: 12.5, color: 'var(--brand-lime)', fontWeight: 700 }}>
                  Sisa waktu 01:12:40
                </span>
              </div>

              {tryoutPreviewTab === 'CAT' ? (
                <div className="klp-cat-mock-grid">
                  <div>
                    <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700, marginBottom: 8 }}>
                      TIU · Soal nomor 41 dari 110
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: '#f1f5f9', marginBottom: 14 }}>
                      Premis 1: Listrik padam atau genset dinyalakan. Premis 2: Listrik tidak padam. Simpulan yang sah adalah ...
                    </p>
                    <div style={{ display: 'grid', gap: 7 }}>
                      {[
                        { k: 'A', t: 'Genset tidak dinyalakan', active: false },
                        { k: 'B', t: 'Jika genset dinyalakan, listrik padam', active: false },
                        { k: 'C', t: 'Listrik padam', active: false },
                        { k: 'D', t: 'Genset dinyalakan', active: true },
                      ].map((o) => (
                        <div
                          key={o.k}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            padding: '8px 11px',
                            borderRadius: 10,
                            fontSize: 13,
                            background: o.active ? 'rgba(0, 145, 255, 0.24)' : 'rgba(255, 255, 255, 0.05)',
                            border: o.active ? '1px solid #0091ff' : '1px solid rgba(255, 255, 255, 0.08)',
                            color: '#f8fafc',
                          }}
                        >
                          <strong className="mono" style={{ color: o.active ? '#e6f000' : '#94a3b8' }}>{o.k}</strong>
                          <span>{o.t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: 11.5, color: '#94a3b8', fontWeight: 700, marginBottom: 8 }}>
                      Navigasi Soal (1–35)
                    </div>
                    <div className="klp-num-matrix" aria-hidden="true">
                      {Array.from({ length: 35 }, (_, i) => {
                        const n = i + 1;
                        const cls =
                          n === 22
                            ? 'curr'
                            : n === 9 || n === 17
                              ? 'flag'
                              : n < 22
                                ? 'done'
                                : '';
                        return (
                          <span key={n} className={`klp-num-cell ${cls}`}>
                            {n}
                          </span>
                        );
                      })}
                    </div>
                    <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 11, color: '#94a3b8' }}>
                      <span>■ Biru: Dijawab</span>
                      <span style={{ color: '#e6f000' }}>■ Kuning: Ragu</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 14, background: 'rgba(16, 185, 129, 0.14)', border: '1px solid rgba(16, 185, 129, 0.35)' }}>
                    <div>
                      <div style={{ fontSize: 12, color: '#6ee7b7', fontWeight: 700 }}>Status Kelulusan SKD</div>
                      <strong style={{ fontSize: 18, color: '#ffffff' }}>Lulus Ambang Batas · Peringkat Top 12%</strong>
                    </div>
                    <span className="mono" style={{ fontSize: 28, fontWeight: 800, color: '#e6f000' }}>437</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
                    {[
                      { k: 'TWK', s: '110 / 150', pg: 'PG 65 · Lulus' },
                      { k: 'TIU', s: '135 / 175', pg: 'PG 80 · Lulus' },
                      { k: 'TKP', s: '192 / 225', pg: 'PG 166 · Lulus' },
                    ].map((b) => (
                      <div key={b.k} style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
                        <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700 }}>{b.k}</div>
                        <div className="mono" style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>{b.s}</div>
                        <div style={{ fontSize: 11.5, color: '#6ee7b7', marginTop: 2 }}>{b.pg}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Part B: Interactive Passing Grade & TOEFL ETS Slider Simulator */}
          <div className="klp-dark-split-flip">
            <div className="klp-dark-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                <strong style={{ fontSize: 15 }}>
                  {simMode === 'SKD' ? 'Simulator Ambang Batas SKD 2026' : 'Simulator Skor Skala ETS TOEFL ITP'}
                </strong>
                <div className="klp-segmented klp-segmented-dark">
                  <button
                    type="button"
                    className={`klp-segmented-btn ${simMode === 'SKD' ? 'active' : ''}`}
                    style={{ minHeight: 30, padding: '0 12px', fontSize: 12 }}
                    onClick={() => setSimMode('SKD')}
                  >
                    SKD CPNS
                  </button>
                  <button
                    type="button"
                    className={`klp-segmented-btn ${simMode === 'TOEFL' ? 'active' : ''}`}
                    style={{ minHeight: 30, padding: '0 12px', fontSize: 12 }}
                    onClick={() => setSimMode('TOEFL')}
                  >
                    TOEFL ITP
                  </button>
                </div>
              </div>

              {simMode === 'SKD' ? (
                <>
                  <div className="klp-meter-list">
                    {[
                      { label: 'TWK · Wawasan Kebangsaan', val: simTwk, max: 150, pg: 65, pass: twkPass },
                      { label: 'TIU · Intelegensia Umum', val: simTiu, max: 175, pg: 80, pass: tiuPass },
                      { label: 'TKP · Karakteristik Pribadi', val: simTkp, max: 225, pg: 166, pass: tkpPass },
                    ].map((m) => (
                      <div key={m.label} className="klp-meter-row">
                        <div className="klp-meter-head">
                          <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{m.label}</span>
                          <span className="mono" style={{ fontWeight: 700, color: m.pass ? '#6ee7b7' : '#fca5a5' }}>
                            {m.val}/{m.max} · {m.pass ? `Lulus (PG ${m.pg})` : `Kurang ${m.pg - m.val}`}
                          </span>
                        </div>
                        <div className="klp-meter-track">
                          <div
                            className={`klp-meter-fill ${m.pass ? 'pass' : 'fail'}`}
                            style={{ width: `${Math.min(100, (m.val / m.max) * 100)}%` }}
                          />
                          <div
                            className="klp-meter-threshold"
                            style={{ left: `${(m.pg / m.max) * 100}%` }}
                            title={`Ambang batas ${m.pg}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="klp-slider-box">
                    <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: '#cbd5e1' }}>
                      <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Geser skor TIU (Ambang batas 80)</span>
                        <strong className="mono" style={{ color: '#e6f000' }}>{simTiu}</strong>
                      </span>
                      <input
                        type="range"
                        className="klp-range"
                        min={0}
                        max={175}
                        step={5}
                        value={simTiu}
                        aria-label="Geser skor TIU"
                        onChange={(e) => setSimTiu(Number(e.target.value))}
                      />
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <label style={{ display: 'grid', gap: 4, fontSize: 12, color: '#94a3b8' }}>
                        <span>TWK: <strong className="mono" style={{ color: '#fff' }}>{simTwk}</strong></span>
                        <input
                          type="range"
                          className="klp-range"
                          min={0}
                          max={150}
                          step={5}
                          value={simTwk}
                          aria-label="Geser skor TWK"
                          onChange={(e) => setSimTwk(Number(e.target.value))}
                        />
                      </label>
                      <label style={{ display: 'grid', gap: 4, fontSize: 12, color: '#94a3b8' }}>
                        <span>TKP: <strong className="mono" style={{ color: '#fff' }}>{simTkp}</strong></span>
                        <input
                          type="range"
                          className="klp-range"
                          min={45}
                          max={225}
                          step={1}
                          value={simTkp}
                          aria-label="Geser skor TKP"
                          onChange={(e) => setSimTkp(Number(e.target.value))}
                        />
                      </label>
                    </div>
                  </div>

                  <div className={`klp-verdict ${allSkdPass ? 'pass' : 'fail'}`}>
                    <span>
                      {allSkdPass
                        ? `✓ Total ${simSkdTotal} — Semua subtes lolos ambang batas!`
                        : `✕ Total ${simSkdTotal}, tapi ${failingSubtests.join(', ')}. Gugur.`}
                    </span>
                    <span className="mono" style={{ fontSize: 18 }}>{simSkdTotal}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="klp-meter-list">
                    {[
                      { label: `Listening (${simListen}/50 benar)`, val: toeflSim.l, max: 68 },
                      { label: `Structure (${simStruct}/40 benar)`, val: toeflSim.s, max: 68 },
                      { label: `Reading (${simRead}/50 benar)`, val: toeflSim.r, max: 67 },
                    ].map((m) => (
                      <div key={m.label} className="klp-meter-row">
                        <div className="klp-meter-head">
                          <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{m.label}</span>
                          <span className="mono" style={{ fontWeight: 700, color: '#e6f000' }}>Skala {m.val}</span>
                        </div>
                        <div className="klp-meter-track">
                          <div className="klp-meter-fill blue" style={{ width: `${(m.val / m.max) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="klp-slider-box">
                    <label style={{ display: 'grid', gap: 4, fontSize: 12.5, color: '#cbd5e1' }}>
                      <span>Benar Listening: <strong className="mono">{simListen}/50</strong></span>
                      <input type="range" className="klp-range" min={0} max={50} value={simListen} onChange={(e) => setSimListen(Number(e.target.value))} />
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <label style={{ display: 'grid', gap: 4, fontSize: 12, color: '#94a3b8' }}>
                        <span>Structure: <strong className="mono" style={{ color: '#fff' }}>{simStruct}/40</strong></span>
                        <input type="range" className="klp-range" min={0} max={40} value={simStruct} onChange={(e) => setSimStruct(Number(e.target.value))} />
                      </label>
                      <label style={{ display: 'grid', gap: 4, fontSize: 12, color: '#94a3b8' }}>
                        <span>Reading: <strong className="mono" style={{ color: '#fff' }}>{simRead}/50</strong></span>
                        <input type="range" className="klp-range" min={0} max={50} value={simRead} onChange={(e) => setSimRead(Number(e.target.value))} />
                      </label>
                    </div>
                  </div>
                  <div className={`klp-verdict ${toeflSim.total >= 450 ? 'pass' : 'fail'}`}>
                    <span>
                      CEFR {toeflSim.cefr} ·{' '}
                      {toeflSim.total >= 550
                        ? 'Memenuhi Kemlu & Beasiswa LPDP (≥550)'
                        : toeflSim.total >= 475
                          ? 'Memenuhi Kemenkeu / BPK (≥475)'
                          : toeflSim.total >= 450
                            ? 'Memenuhi Kemenkum & mayoritas CPNS (≥450)'
                            : 'Di bawah ambang syarat CPNS 450'}
                    </span>
                    <span className="mono" style={{ fontSize: 18 }}>{toeflSim.total}</span>
                  </div>
                </>
              )}
            </div>

            <div>
              <div className="klp-eyebrow">
                <span className="klp-eyebrow-dot" />
                <span>{simMode === 'SKD' ? 'Nilai ambang batas 2026' : 'Konversi ETS 310–677'}</span>
              </div>
              <h3 style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.18, letterSpacing: '-0.025em' }}>
                {simMode === 'SKD'
                  ? 'Satu subtes kurang, kamu gugur.'
                  : 'Cek kesiapan skor TOEFL ITP instansimu.'}
              </h3>
              <p style={{ marginTop: 12, fontSize: 15.5, lineHeight: 1.65, color: '#cbd5e1' }}>
                {simMode === 'SKD'
                  ? 'TWK 65, TIU 80, TKP 166. Geser slider TIU di samping dan lihat bagaimana kekurangan 5 poin saja menggugurkan skor total 332.'
                  : 'Banyak instansi pusat seperti Kemenkum, Kemenkeu, BPK, dan Kemlu mensyaratkan skor TOEFL ITP 450–550. Geser jumlah benar untuk cek proyeksi skormu.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. Formasi & Keketatan Hub (#formasi) ==================== */}
      <section id="formasi" className="klp-section">
        <div className="klp-container">
          <div className="klp-eyebrow">
            <span className="klp-eyebrow-dot" />
            <span>Formasi &amp; Keketatan CPNS 2026</span>
          </div>
          <h2 className="klp-h2">Pilih formasi dengan data, bukan tebakan.</h2>
          <p className="klp-lead">
            Cek rasio keketatan pelamar, batas lolos SKB (3× kuota), kisaran penghasilan, dan syarat skor TOEFL sebelum mengunci pilihan di SSCASN.
          </p>

          <div className="klp-split-row">
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>
                Bandingkan peluang per instansi &amp; pendidikan.
              </h3>
              <p style={{ marginTop: 8, fontSize: 15, color: 'var(--ink-secondary)' }}>
                Rekomendasi target skor SKD aman dihitung dari kuota kursi, estimasi pelamar, dan tingkat persaingan jurusan.
              </p>

              <div className="klp-link-stack">
                <button
                  type="button"
                  className="klp-link-row"
                  onClick={() => onNavigateView('formations')}
                >
                  <span className="klp-row-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </span>
                  <span className="klp-row-text">
                    <strong>Cari formasi CPNS 2026</strong>
                    <span>Filter per instansi, jenjang pendidikan, dan syarat TOEFL</span>
                  </span>
                  <span className="klp-row-chevron">→</span>
                </button>
                <button
                  type="button"
                  className="klp-link-row"
                  onClick={() => onNavigateView('formations')}
                >
                  <span className="klp-row-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                  </span>
                  <span className="klp-row-text">
                    <strong>Analisis rasio &amp; batas 3× SKB</strong>
                    <span>Lihat zona Peluang Besar, Sedang, Ketat, hingga Sangat Ketat</span>
                  </span>
                  <span className="klp-row-chevron">→</span>
                </button>
                <button
                  type="button"
                  className="klp-link-row"
                  onClick={() => onNavigateView('blog')}
                >
                  <span className="klp-row-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </span>
                  <span className="klp-row-text">
                    <strong>Playbook Strategi Pilih Formasi</strong>
                    <span>Panduan anti-TMS &amp; strategi lulus CPNS 1× tes</span>
                  </span>
                  <span className="klp-row-chevron">→</span>
                </button>
              </div>
            </div>

            <div className="klp-formation-preview">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <strong style={{ fontSize: 14.5 }}>Cuplikan Katalog Formasi 2026</strong>
                <div className="klp-segmented">
                  {(
                    [
                      { id: 'ALL', label: 'Populer' },
                      { id: 'PELUANG', label: 'Peluang Besar' },
                      { id: 'TOEFL', label: 'Syarat TOEFL' },
                    ] as const
                  ).map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      className={`klp-segmented-btn ${formasiFilter === chip.id ? 'active' : ''}`}
                      style={{ minHeight: 30, padding: '0 11px', fontSize: 12 }}
                      onClick={() => setFormasiFilter(chip.id)}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="klp-formation-list">
                {previewFormations.map(({ f, report }) => {
                  const badgeStyle =
                    report.level === 'PELUANG_BESAR'
                      ? { bg: 'var(--status-pass-soft)', fg: 'var(--status-pass)' }
                      : report.level === 'SEDANG'
                        ? { bg: 'rgba(0,145,255,0.12)', fg: 'var(--brand-blue-ink)' }
                        : report.level === 'KETAT'
                          ? { bg: 'var(--status-flag-soft)', fg: 'var(--status-flag)' }
                          : { bg: 'var(--status-err-soft)', fg: 'var(--status-err)' };
                  return (
                    <div key={f.id} className="klp-formation-item">
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink-primary)' }}>
                          {f.roleTitle}
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                          {f.agencyShort} · {f.educationLevel} · {f.salaryRange}
                          {f.toeflMinScore ? ` · TOEFL ≥${f.toeflMinScore}` : ''}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flex: 'none' }}>
                        <span className="klp-pill-tag" style={{ background: badgeStyle.bg, color: badgeStyle.fg }}>
                          {report.label}
                        </span>
                        <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 4 }}>
                          Target ±{report.recommendedSkdTotal}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. TOEFL ITP, SKB & Tes IQ in LokaUji Vibrant Gradient Frame (#toefl-iq) ==================== */}
      <section id="toefl-iq" className="klp-section klp-section-rule">
        <div className="klp-container">
          <div className="klp-gradient-frame">
            <div className="klp-gradient-inner">
              <div>
                <div className="klp-eyebrow">
                  <span className="klp-eyebrow-dot" />
                  <span>Lebih dari sekadar SKD</span>
                </div>
                <h2 className="klp-h2">
                  Siapkan{' '}
                  <span style={{ whiteSpace: 'nowrap' }}>
                    <span className="klp-highlight">TOEFL ITP</span>,
                  </span>{' '}
                  SKB, dan Tes IQ Psikometri.
                </h2>
                <p className="klp-lead">
                  Satu akun terpadu untuk menghadapi syarat sertifikat TOEFL instansi pusat, ujian kompetensi bidang SKB, hingga psikotes matriks progresif IQ.
                </p>

                <div className="klp-link-stack">
                  <button type="button" className="klp-link-row" onClick={() => onNavigateView(isVip ? 'tryout' : 'dashboard')}>
                    <span className="klp-row-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                      </svg>
                    </span>
                    <span className="klp-row-text">
                      <strong>TOEFL ITP Prediction (ETS 310–677)</strong>
                      <span>Audio Listening interaktif, Structure &amp; Reading Comprehension</span>
                    </span>
                    <span className="klp-row-chevron">→</span>
                  </button>
                  <button type="button" className="klp-link-row" onClick={() => onNavigateView('iqtest')}>
                    <span className="klp-row-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="14" width="7" height="7" rx="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                      </svg>
                    </span>
                    <span className="klp-row-text">
                      <strong>Tes IQ Psikometri Real (SD = 15)</strong>
                      <span>Matriks 3×3 Raven/Mensa &amp; Baterai CFIT-IST + Kurva Bel</span>
                    </span>
                    <span className="klp-row-chevron">→</span>
                  </button>
                  <button type="button" className="klp-link-row" onClick={() => onNavigateView(isVip ? 'leaderboard' : 'dashboard')}>
                    <span className="klp-row-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                        <path d="M4 22h16" />
                        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                      </svg>
                    </span>
                    <span className="klp-row-text">
                      <strong>Leaderboard Nasional Tryout Akbar</strong>
                      <span>Bandingkan persentil skormu terhadap peserta se-Indonesia</span>
                    </span>
                    <span className="klp-row-chevron">→</span>
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 16 }}>
                <div className="klp-stage-card" style={{ borderColor: 'rgba(0, 145, 255, 0.2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <strong style={{ fontSize: 15 }}>Laporan Psikometri &amp; TOEFL Terpadu</strong>
                    <span className="klp-pill-tag" style={{ background: 'var(--brand-lime)', color: '#0f172a' }}>Live Analytics</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div style={{ padding: 16, borderRadius: 16, background: 'var(--bg-page)' }}>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 700 }}>TOEFL ITP Prediction</div>
                      <div className="mono" style={{ fontSize: 30, fontWeight: 800, color: 'var(--brand-blue-ink)', marginTop: 4 }}>547</div>
                      <div style={{ fontSize: 12, color: 'var(--status-pass)', fontWeight: 700, marginTop: 2 }}>CEFR B2 · Lolos Kemenkeu</div>
                    </div>
                    <div style={{ padding: 16, borderRadius: 16, background: 'var(--bg-page)' }}>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 700 }}>Skor IQ (SD=15)</div>
                      <div className="mono" style={{ fontSize: 30, fontWeight: 800, color: 'var(--ink-primary)', marginTop: 4 }}>124</div>
                      <div style={{ fontSize: 12, color: 'var(--brand-blue-ink)', fontWeight: 700, marginTop: 2 }}>Superior · Persentil 94%</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 12, background: 'var(--status-pass-soft)', color: 'var(--status-pass)', fontSize: 13, fontWeight: 700 }}>
                    ✓ Kartu hasil skor &amp; pembahasan visual bisa diekspor langsung setelah selesai tes.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8. Official CPNS 2026 Timeline (#jadwal) ==================== */}
      <section id="jadwal" className="klp-section klp-section-rule">
        <div className="klp-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <div>
              <div className="klp-eyebrow">
                <span className="klp-eyebrow-dot" />
                <span>Jadwal resmi</span>
              </div>
              <h2 className="klp-h2">Linimasa CPNS 2026.</h2>
              <p className="klp-lead">Mengacu Surat Kepala BKN No. 7758/B-KS.04.01/SD/K/2026.</p>
            </div>
            <button
              type="button"
              className="klp-btn klp-btn-subtle klp-btn-sm"
              onClick={() => onNavigateView('timeline')}
            >
              Lihat 15 tahapan lengkap &amp; .ics →
            </button>
          </div>

          <div className="klp-timeline-grid">
            {timelineMilestones.map(({ stage, status }) => (
              <article
                key={stage.id}
                className={`klp-tl-step ${status === 'ACTIVE' ? 'active' : status === 'DONE' ? 'done' : ''}`}
              >
                <span className="klp-tl-dot" aria-hidden="true" />
                <div className="klp-tl-title">{stage.title}</div>
                <time className="klp-tl-date">{stage.dateLabel}</time>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 9. Transparent 2-Column Access Comparison (#akses) ==================== */}
      <section id="akses" className="klp-section klp-section-rule">
        <div className="klp-container">
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
            <div className="klp-eyebrow" style={{ justifyContent: 'center' }}>
              <span className="klp-eyebrow-dot" />
              <span>Akses Transparan</span>
            </div>
            <h2 className="klp-h2">Mulai gratis. Buka semua paket VIP saat kamu siap serius.</h2>
            <p className="klp-lead" style={{ margin: '12px auto 0' }}>
              Tanpa langganan tersembunyi. Masuk dengan Google untuk menyimpan progres dan membuka semua sesi CPNS &amp; TOEFL.
            </p>
          </div>

          <div className="klp-pricing-grid">
            <article className="klp-tier-card">
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 800 }}>Tamu (Tanpa Akun)</h3>
                <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginTop: 4 }}>
                  Untuk mencoba tampilan CAT dan merasakan kualitas pembahasan soal.
                </p>
              </div>
              <div className="klp-tier-price">
                <span className="klp-tier-amount">Rp0</span>
                <span style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>langsung coba</span>
              </div>
              <ul className="klp-tier-list">
                <li><span className="klp-check">✓</span> Coba soal contoh interaktif TIU, TWK, TKP &amp; TOEFL</li>
                <li><span className="klp-check">✓</span> 1× Tryout Akbar Sesi 1 lengkap dengan skor &amp; pembahasan</li>
                <li><span className="klp-check">✓</span> Katalog keketatan formasi CPNS 2026 &amp; jadwal BKN</li>
                <li><span className="klp-check">✓</span> Tes IQ Psikometri Real (Raven/Mensa &amp; CFIT-IST)</li>
              </ul>
              <button
                type="button"
                className="klp-btn klp-btn-subtle"
                onClick={onStartFreeTryout}
              >
                Coba Tryout Sesi 1
              </button>
            </article>

            <article className="klp-tier-card featured">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 800 }}>Member VIP LokaUji</h3>
                  <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginTop: 4 }}>
                    Akses penuh seluruh paket SKD, SKB, TOEFL ITP, dan analitik cloud.
                  </p>
                </div>
                <span className="klp-pill-tag" style={{ background: 'var(--brand-lime)', color: '#0f172a' }}>
                  GRATIS · VIP
                </span>
              </div>
              <div className="klp-tier-price">
                <span className="klp-tier-amount">Rp0</span>
                <span style={{ fontSize: 13.5, color: 'var(--brand-blue-ink)', fontWeight: 700 }}>
                  cukup login Google + isi biodata
                </span>
              </div>
              <ul className="klp-tier-list">
                <li><span className="klp-check">✓</span> Semua Tryout Akbar SKD Sesi 1–5, SKB, dan TOEFL ITP Sesi 1–4</li>
                <li><span className="klp-check">✓</span> Latihan adaptif tanpa batas per subtes &amp; bookmark soal sulit</li>
                <li><span className="klp-check">✓</span> 48 topik Materi Sering Keluar + Rumus &amp; Jembatan Keledai</li>
                <li><span className="klp-check">✓</span> Dashboard Analisis Kelemahan, pola TKP &amp; heatmap belajar 30 hari</li>
                <li><span className="klp-check">✓</span> Peringkat Leaderboard Nasional &amp; sinkronisasi Cloud lintas perangkat</li>
              </ul>
              <button
                type="button"
                className="klp-btn klp-btn-primary"
                onClick={() => (isVip ? onNavigateView('progress') : onOpenLogin())}
              >
                {isVip ? 'Buka Dashboard VIP Saya →' : 'Aktifkan Akses VIP Gratis'}
              </button>
            </article>
          </div>

          <div className="klp-trust-bar">
            <span>✓ Masuk Google 1 klik</span>
            <span>✓ Sinkronisasi Cloud Neon Postgres</span>
            <span>✓ Pembahasan visual &amp; trik cepat</span>
            <span>✓ Tanpa iklan mengganggu saat ujian</span>
          </div>
        </div>
      </section>

      {/* ==================== 10. Accordion FAQ ==================== */}
      <section className="klp-section klp-section-rule">
        <div className="klp-container">
          <div className="klp-faq-grid">
            <div>
              <div className="klp-eyebrow">
                <span className="klp-eyebrow-dot" />
                <span>Tanya jawab</span>
              </div>
              <h2 className="klp-h2">Pertanyaan seputar CPNS 2026 &amp; TOEFL ITP.</h2>
              <p className="klp-lead">
                Masih ingin baca panduan lebih dalam?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 0, padding: 0, color: 'var(--brand-blue-ink)', fontWeight: 700, textDecoration: 'underline' }}
                  onClick={() => onNavigateView('blog')}
                >
                  Buka Blog &amp; Playbook LokaUji
                </button>
                .
              </p>
            </div>

            <div className="klp-faq-list">
              {LANDING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="klp-faq-item">
                    <button
                      type="button"
                      className="klp-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span aria-hidden="true" style={{ fontSize: 18, color: 'var(--brand-blue-ink)' }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <div className="klp-faq-ans">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 11. Final CTA Card ==================== */}
      <section className="klp-section" style={{ paddingTop: 12 }}>
        <div className="klp-container">
          <div className="klp-final-cta">
            <div style={{ maxWidth: 560 }}>
              <h2 className="klp-h2">SKD mulai 2 Februari 2027. Mulai siapkan dari sekarang.</h2>
              <p className="klp-lead" style={{ marginTop: 10 }}>
                Kerjakan paket pertama gratis dan lihat subtes CPNS atau bagian TOEFL mana yang paling perlu dikejar.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                className="klp-btn klp-btn-primary klp-btn-lg"
                onClick={primaryAction}
              >
                Mulai tryout gratis
              </button>
              <a href="#coba" className="klp-btn klp-btn-lime klp-btn-lg">
                <span>Coba 1 soal</span>
                <span className="klp-btn-lime-circle" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 12. 5-Column Structured Footer ==================== */}
      <footer className="klp-footer">
        <div className="klp-container">
          <div className="klp-footer-top">
            <div>
              <div className="klp-brand" style={{ marginBottom: 10 }}>
                <span className="klp-brand-mark" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </span>
                <span>Loka<span className="klp-brand-accent">Uji</span></span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-muted)', maxWidth: 280 }}>
                Platform simulasi CAT CPNS 2026 (SKD TWK, TIU, TKP, SKB), TOEFL ITP Prediction skala ETS, Tes IQ Psikometri, dan analisis formasi SSCASN.
              </p>
            </div>

            <div className="klp-footer-col">
              <h3>Belajar</h3>
              <ul>
                <li><button type="button" onClick={() => onNavigateView(isVip ? 'tryout' : 'dashboard')}>Tryout Akbar SKD &amp; TOEFL</button></li>
                <li><button type="button" onClick={() => onNavigateView(isVip ? 'practice' : 'dashboard')}>Latihan Adaptif</button></li>
                <li><button type="button" onClick={() => onNavigateView(isVip ? 'materials' : 'dashboard')}>48 Materi Sering Keluar</button></li>
                <li><button type="button" onClick={() => onNavigateView(isVip ? 'mnemonics' : 'dashboard')}>Rumus &amp; Jembatan Keledai</button></li>
              </ul>
            </div>

            <div className="klp-footer-col">
              <h3>Formasi &amp; Data</h3>
              <ul>
                <li><button type="button" onClick={() => onNavigateView('formations')}>Katalog Formasi 2026</button></li>
                <li><button type="button" onClick={() => onNavigateView('timeline')}>Jadwal Resmi BKN</button></li>
                <li><a href="/api/jadwal/kalender.ics">Unduh Kalender .ics</a></li>
                <li><button type="button" onClick={() => onNavigateView('blog')}>Blog &amp; Playbook</button></li>
              </ul>
            </div>

            <div className="klp-footer-col">
              <h3>Psikometri &amp; Peringkat</h3>
              <ul>
                <li><button type="button" onClick={() => onNavigateView('iqtest')}>Tes IQ Psikometri Real</button></li>
                <li><button type="button" onClick={() => onNavigateView(isVip ? 'leaderboard' : 'dashboard')}>Leaderboard Nasional</button></li>
                <li><button type="button" onClick={() => onNavigateView(isVip ? 'analytics' : 'dashboard')}>Analisis Skor &amp; Heatmap</button></li>
              </ul>
            </div>

            <div className="klp-footer-col">
              <h3>LokaUji</h3>
              <ul>
                <li><button type="button" onClick={() => onNavigateView('dashboard')}>Beranda Klasik (/)</button></li>
                <li><button type="button" onClick={() => onNavigateView('privacy')}>Kebijakan Privasi</button></li>
                <li><button type="button" onClick={() => onNavigateView('terms')}>Syarat &amp; Ketentuan</button></li>
              </ul>
            </div>
          </div>

          <div className="klp-footer-bottom">
            <p>
              © 2026 LokaUji (cpnstoefl.pages.dev). Bukan situs resmi pemerintah dan tidak berafiliasi dengan BKN maupun KemenPANRB. Pendaftaran resmi hanya melalui sscasn.bkn.go.id.
            </p>
            <span className="mono" style={{ fontSize: 12 }}>v2026 · CPNS + TOEFL ITP</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
