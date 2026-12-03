import { useEffect } from 'react';
import { startGoogleLogin } from '../services/cloudAuth';

export interface AuthGateContext {
  title: string;
  description: string;
  returnTo?: string;
}

interface AuthModalProps {
  open: boolean;
  cloudConfigured: boolean;
  localSessionsCount: number;
  gateContext?: AuthGateContext | null;
  onClose: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export function GoogleLogoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
      />
    </svg>
  );
}

export function AuthModal({
  open,
  cloudConfigured,
  localSessionsCount,
  gateContext,
  onClose,
  onOpenPrivacy,
  onOpenTerms,
}: AuthModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const title = gateContext?.title ?? 'Masuk & Buka Akses Member LokaUji';
  const description =
    gateContext?.description ??
    'Masuk dengan Google lalu lengkapi biodata singkat (Nama, WA, Domisili, Tanggal Lahir) untuk membuka Sesi 2 penuh, Dashboard Analisis Formasi, dan sinkronisasi riwayat lintas perangkat.';

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        style={{ maxWidth: '480px' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <div>
            <div className="section-kicker">
              {gateContext ? 'Langkah 1 dari 2 · Masuk Akun' : 'Akun Member LokaUji'}
            </div>
            <h2 id="auth-modal-title" className="section-title">
              {title}
            </h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Tutup
          </button>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
          {description}
        </p>

        <div className="funnel-step-strip" aria-label="Alur aktivasi member">
          <div className="funnel-step-pill active">
            <span className="mono">1</span> Masuk Google
          </div>
          <div className="funnel-step-pill">
            <span className="mono">2</span> Isi Nama, WA, Domisili &amp; Tgl Lahir
          </div>
          <div className="funnel-step-pill">
            <span className="mono">✓</span> Sesi 2 &amp; Fitur Member Terbuka
          </div>
        </div>

        <ul
          style={{
            margin: '14px 0 18px',
            paddingLeft: '18px',
            fontSize: '13.5px',
            color: 'var(--ink-primary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <li>
            <strong>Terbuka Gratis Setelah Profil Lengkap:</strong> Tryout Sesi 2 (CPNS SKD/SKB &amp;
            TOEFL), ulangi Sesi 1 tanpa batas, Dashboard Keketatan Formasi &amp; Rumus Lengkap.
          </li>
          <li>
            {localSessionsCount > 0
              ? `${localSessionsCount} riwayat latihan lokalmu akan otomatis digabungkan ke cloud.`
              : 'Setiap hasil tryout otomatis tersimpan aman di database Neon PostgreSQL.'}
          </li>
          <li>Dilindungi Google OAuth 2.0 + PKCE dan cookie HttpOnly terenkripsi di server.</li>
        </ul>

        {cloudConfigured ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              type="button"
              className="google-signin-btn"
              onClick={() => startGoogleLogin(gateContext?.returnTo)}
            >
              <GoogleLogoIcon />
              <span>Lanjutkan dengan Google</span>
            </button>
            <p style={{ fontSize: '12px', color: 'var(--ink-muted)', textAlign: 'center' }}>
              Dengan melanjutkan, kamu menyetujui{' '}
              <a
                href="/syarat-ketentuan"
                onClick={(e) => {
                  if (onOpenTerms) {
                    e.preventDefault();
                    onClose();
                    onOpenTerms();
                  }
                }}
              >
                Syarat &amp; Ketentuan
              </a>{' '}
              serta{' '}
              <a
                href="/kebijakan-privasi"
                onClick={(e) => {
                  if (onOpenPrivacy) {
                    e.preventDefault();
                    onClose();
                    onOpenPrivacy();
                  }
                }}
              >
                Kebijakan Privasi
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="alert-box alert-warn" style={{ marginBottom: 0 }}>
            <strong>Mode Preview Lokal / Secret Belum Diisi</strong>
            <p style={{ marginTop: '6px', lineHeight: 1.5 }}>
              Untuk mengaktifkan tombol Login Google + Neon DB di produksi, masukkan{' '}
              <span className="mono">DATABASE_URL</span>,{' '}
              <span className="mono">GOOGLE_CLIENT_ID</span>, dan{' '}
              <span className="mono">GOOGLE_CLIENT_SECRET</span> di Cloudflare Pages Environment
              Variables sesuai panduan <span className="mono">NEON_GOOGLE_AUTH_SETUP.md</span>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
