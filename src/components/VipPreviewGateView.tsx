import { GoogleLogoIcon } from './AuthModal';
import { LockIcon } from './Icons';

export type VipPreviewView =
  | 'progress'
  | 'tryout'
  | 'practice'
  | 'analytics'
  | 'leaderboard'
  | 'materials'
  | 'mnemonics';

interface VipPreviewGateViewProps {
  view: VipPreviewView;
  onLogin: (context: { title: string; description: string; returnTo: string }) => void;
  onStartFreeTryout?: () => void;
}

interface GateCopySpec {
  breadcrumbParent: string;
  breadcrumbCurrent: string;
  title: string;
  subtitle: string;
  cardTitle: string;
  cardDesc: string;
  returnTo: string;
  previewKind: 'dashboard' | 'tryout' | 'practice' | 'analytics' | 'leaderboard' | 'materials' | 'mnemonics';
}

const GATE_SPECS: Record<VipPreviewView, GateCopySpec> = {
  progress: {
    breadcrumbParent: 'LokaUji',
    breadcrumbCurrent: 'Dashboard',
    title: 'Dashboard Latihan CPNS & TOEFL',
    subtitle:
      'Pantau kesiapan skor SKD, target formasi, riwayat tryout, dan jadwal latihan harian dalam satu ruang belajar.',
    cardTitle: 'Dashboard tersedia di Akun VIP (Gratis)',
    cardDesc:
      'Masuk dengan Google untuk menyimpan progres tryout lintas perangkat, melihat target skor aman, dan membuka seluruh fitur VIP tanpa biaya.',
    returnTo: '/dashboard',
    previewKind: 'dashboard',
  },
  tryout: {
    breadcrumbParent: 'Latihan & Ujian',
    breadcrumbCurrent: 'Try Out',
    title: 'Katalog Try Out Akbar CPNS & TOEFL',
    subtitle:
      '12 paket simulasi berwaktu: SKD Sesi 1–5 (110 soal), SKB Sesi 1–4, dan TOEFL ITP Prediction skala ETS 310–677 dengan audio Listening.',
    cardTitle: 'Seluruh paket Try Out ada di Akun VIP (Gratis)',
    cardDesc:
      'Masuk dengan Google untuk membuka semua sesi SKD, SKB, dan TOEFL ITP lengkap dengan peringkat nasional dan pembahasan visual.',
    returnTo: '/tryout',
    previewKind: 'tryout',
  },
  practice: {
    breadcrumbParent: 'Latihan & Ujian',
    breadcrumbCurrent: 'Latihan Adaptif',
    title: 'Latihan Adaptif Per Subtes',
    subtitle:
      'Pilih fokus TWK, TIU, TKP, SKB, atau TOEFL ITP sebanyak 10–30 soal dengan pembahasan instan setiap kali selesai menjawab.',
    cardTitle: 'Latihan Adaptif tersedia di Akun VIP (Gratis)',
    cardDesc:
      'Masuk dengan Google untuk melatih subtopik lemah tanpa batas, memprioritaskan soal baru, dan menyimpan bookmark soal sulit.',
    returnTo: '/latihan',
    previewKind: 'practice',
  },
  analytics: {
    breadcrumbParent: 'Evaluasi Skor',
    breadcrumbCurrent: 'Analisis',
    title: 'Analisis Skor & Kelemahan Sub-Materi',
    subtitle:
      'Lacak perkembangan skor SKD & TOEFL per sesi, peta subtopik terlemah, kecepatan per soal, dan heatmap belajar 30 hari.',
    cardTitle: 'Analisis Skor lengkap ada di Akun VIP (Gratis)',
    cardDesc:
      'Masuk dengan Google agar riwayat tryoutmu otomatis dianalisis menjadi grafik tren, error log, dan rekomendasi latihan prioritas.',
    returnTo: '/analisis',
    previewKind: 'analytics',
  },
  leaderboard: {
    breadcrumbParent: 'Evaluasi Skor',
    breadcrumbCurrent: 'Peringkat Nasional',
    title: 'Leaderboard Nasional Try Out Akbar',
    subtitle:
      'Bandingkan skor SKD, SKB, dan TOEFL ITP milikmu dengan peserta lain se-Indonesia lengkap dengan persentil dan status ambang batas.',
    cardTitle: 'Leaderboard Nasional tersedia di Akun VIP (Gratis)',
    cardDesc:
      'Masuk dengan Google untuk melihat posisi peringkatmu per paket tryout dan memantau persaingan skor secara real-time.',
    returnTo: '/leaderboard',
    previewKind: 'leaderboard',
  },
  materials: {
    breadcrumbParent: 'Referensi Belajar',
    breadcrumbCurrent: 'Materi',
    title: '48 Materi CPNS & TOEFL Sering Keluar',
    subtitle:
      'Ringkasan terstruktur 36 topik CPNS (TWK, TIU, TKP, SKB) dan 12 topik TOEFL ITP lengkap dengan pola jebakan soal dan tanda kuasai.',
    cardTitle: '48 Materi Inti tersedia di Akun VIP (Gratis)',
    cardDesc:
      'Masuk dengan Google untuk membaca seluruh modul ringkas, menandai topik yang sudah dikuasai, dan langsung latihan per bab.',
    returnTo: '/materi',
    previewKind: 'materials',
  },
  mnemonics: {
    breadcrumbParent: 'Referensi Belajar',
    breadcrumbCurrent: 'Rumus Cepat',
    title: 'Rumus Cepat & Jembatan Keledai',
    subtitle:
      'Kumpulan trik hitung cepat TIU, pola silogisme, hafalan pasal UUD 1945, dan kaidah grammar TOEFL ITP yang paling sering muncul.',
    cardTitle: 'Rumus Cepat tersedia di Akun VIP (Gratis)',
    cardDesc:
      'Masuk dengan Google untuk membuka seluruh kartu rumus cepat dan jembatan keledai yang siap dipakai saat simulasi CAT.',
    returnTo: '/rumus',
    previewKind: 'mnemonics',
  },
};

function BlurredPreviewBackdrop({ kind }: { kind: GateCopySpec['previewKind'] }) {
  if (kind === 'leaderboard') {
    return (
      <div className="vip-mock-sheet">
        <div className="vip-mock-row-top">
          <div className="vip-mock-kpi"><span>Peringkat Kamu</span><strong>#18 / 1.240</strong></div>
          <div className="vip-mock-kpi"><span>Persentil</span><strong>Top 1,5%</strong></div>
          <div className="vip-mock-kpi"><span>Skor Terbaik</span><strong>458 / 550</strong></div>
        </div>
        <div className="vip-mock-table">
          {[
            ['#1', 'Aulia Pratama', 'DKI Jakarta', '482', 'Lulus PG'],
            ['#2', 'Rizky Hidayat', 'Jawa Barat', '476', 'Lulus PG'],
            ['#3', 'Nadia Kusuma', 'DI Yogyakarta', '471', 'Lulus PG'],
            ['#4', 'Dimas Saputra', 'Jawa Timur', '468', 'Lulus PG'],
            ['#5', 'Putri Rahmawati', 'Jawa Tengah', '464', 'Lulus PG'],
          ].map((row) => (
            <div key={row[0]} className="vip-mock-tr">
              <strong className="mono">{row[0]}</strong>
              <span>{row[1]}</span>
              <span className="vip-mock-muted">{row[2]}</span>
              <strong className="mono">{row[3]}</strong>
              <span className="vip-mock-pill">{row[4]}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'tryout' || kind === 'materials' || kind === 'mnemonics') {
    const cards =
      kind === 'tryout'
        ? [
            ['SKD CPNS Sesi 1', '110 soal · 100 menit', 'CAT BKN'],
            ['SKD CPNS Sesi 2', '110 soal · 100 menit', 'HOTS FR'],
            ['SKD CPNS Sesi 3', '110 soal · 100 menit', 'Matriks 3×3'],
            ['SKB BPKP & Kemenkeu', '100 soal · 90 menit', 'Regulasi'],
            ['TOEFL ITP Sesi 1', 'Audio Listening · ETS', 'Skala 310–677'],
            ['TOEFL ITP Sesi 2', 'Structure & Reading', 'CEFR B2–C1'],
          ]
        : kind === 'materials'
          ? [
              ['TWK · Pilar Negara & UUD 1945', 'Wajib Kuasai', '92% sering keluar'],
              ['TIU · Silogisme & Analitis', 'Wajib Kuasai', '88% sering keluar'],
              ['TIU · Figural & Matriks 3×3', 'Lumbung Poin', '85% sering keluar'],
              ['TKP · Pelayanan Publik & SPBE', 'Lumbung Poin', '95% sering keluar'],
              ['SKB · SAIPI, SPIP & APBN', 'Wajib Kuasai', '80% sering keluar'],
              ['TOEFL · Inversion & Clauses', 'Sering Keluar', '84% sering keluar'],
            ]
          : [
              ['Trik Pecahan 1/8 & Persen', 'TIU Numerik', 'Selesai 8 detik'],
              ['Hukum De Morgan Silogisme', 'TIU Verbal', 'Anti jebakan'],
              ['Jembatan Pasal Amandemen UUD', 'TWK Pilar', '4 amandemen'],
              ['Matriks 5 Poin Etika TKP', 'TKP SPBE', 'Skor +5'],
              ['Pola Inversi Negative Adverb', 'TOEFL Structure', 'ETS Pattern'],
              ['Skimming Main Idea Reading', 'TOEFL Reading', 'Hemat waktu'],
            ];

    return (
      <div className="vip-mock-sheet">
        <div className="vip-mock-tabs">
          <span className="is-on">Semua</span>
          <span>SKD CPNS</span>
          <span>SKB</span>
          <span>TOEFL ITP</span>
        </div>
        <div className="vip-mock-cards">
          {cards.map((c) => (
            <div key={c[0]} className="vip-mock-card">
              <span className="vip-mock-pill">{c[2]}</span>
              <strong>{c[0]}</strong>
              <span className="vip-mock-muted">{c[1]}</span>
              <div className="vip-mock-bar"><span style={{ width: '72%' }} /></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="vip-mock-sheet">
      <div className="vip-mock-row-top">
        <div className="vip-mock-kpi"><span>Rata-rata SKD</span><strong>438 / 550</strong></div>
        <div className="vip-mock-kpi"><span>Prediksi TOEFL</span><strong>567 (B2)</strong></div>
        <div className="vip-mock-kpi"><span>Streak Belajar</span><strong>12 hari</strong></div>
        <div className="vip-mock-kpi"><span>Soal Dikuasai</span><strong>486 soal</strong></div>
      </div>
      <div className="vip-mock-chart-area">
        {[48, 62, 56, 74, 68, 82, 79, 88, 84, 92].map((h, i) => (
          <div key={i} className="vip-mock-col">
            <span style={{ height: `${h}%` }} />
          </div>
        ))}
      </div>
      <div className="vip-mock-bars-list">
        <div className="vip-mock-bar-item"><span>TWK · Integritas &amp; UUD</span><div className="vip-mock-bar"><span style={{ width: '84%' }} /></div></div>
        <div className="vip-mock-bar-item"><span>TIU · Numerik &amp; Figural</span><div className="vip-mock-bar"><span style={{ width: '76%' }} /></div></div>
        <div className="vip-mock-bar-item"><span>TKP · Pelayanan &amp; TIK</span><div className="vip-mock-bar"><span style={{ width: '91%' }} /></div></div>
      </div>
    </div>
  );
}

export function VipPreviewGateView({
  view,
  onLogin,
  onStartFreeTryout,
}: VipPreviewGateViewProps) {
  const spec = GATE_SPECS[view];

  return (
    <section className="vip-gate-shell" aria-label={spec.title}>
      <nav className="vip-gate-crumb" aria-label="Breadcrumb">
        <span>{spec.breadcrumbParent}</span>
        <span aria-hidden="true">›</span>
        <span>{spec.breadcrumbCurrent}</span>
      </nav>

      <header className="vip-gate-header">
        <h1 className="vip-gate-title">{spec.title}</h1>
        <p className="vip-gate-subtitle">{spec.subtitle}</p>
      </header>

      <div className="vip-gate-stage">
        <div className="vip-gate-blur-canvas" aria-hidden="true">
          <BlurredPreviewBackdrop kind={spec.previewKind} />
        </div>

        <div className="vip-gate-overlay">
          <div className="vip-gate-card" data-testid="vip-gate-card">
            <div className="vip-gate-icon" aria-hidden="true">
              <LockIcon size={20} />
            </div>
            <h2 className="vip-gate-card-title">{spec.cardTitle}</h2>
            <p className="vip-gate-card-desc">{spec.cardDesc}</p>

            <button
              type="button"
              className="vip-gate-cta"
              data-testid="vip-gate-login-btn"
              onClick={() =>
                onLogin({
                  title: spec.cardTitle,
                  description: spec.cardDesc,
                  returnTo: spec.returnTo,
                })
              }
            >
              <span className="vip-gate-g-badge" aria-hidden="true">
                <GoogleLogoIcon size={15} />
              </span>
              <span>Masuk dengan Google (Gratis)</span>
            </button>

            {view === 'tryout' && onStartFreeTryout && (
              <button
                type="button"
                className="vip-gate-secondary-link"
                onClick={onStartFreeTryout}
              >
                Atau coba 1× Tryout SKD Sesi 1 tanpa login →
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
