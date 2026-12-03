import { useEffect } from 'react';
import { startGoogleLogin } from '../services/cloudAuth';
import { LockIcon } from './Icons';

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

export function GoogleLogoIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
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

  const isLockedGate = Boolean(gateContext);
  const title = gateContext?.title ?? 'Masuk ke LokaUji';
  const description =
    gateContext?.description ??
    'Masuk dengan akun Google untuk membuka semua sesi tryout CPNS dan TOEFL ITP, latihan per subtes, materi belajar, rumus cepat, serta menyimpan riwayat skormu.';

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
        style={{ maxWidth: '460px' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '8px',
          }}
        >
          <div className="auth-lock-emblem">
            {isLockedGate && (
              <>
                <span className="auth-lock-emblem-icon" aria-hidden="true">
                  <LockIcon size={15} />
                </span>
                <span className="auth-lock-emblem-sep" aria-hidden="true" />
              </>
            )}
            <GoogleLogoIcon size={20} />
            <span className="auth-lock-emblem-text">
              {isLockedGate ? 'Terkunci · Masuk Google' : 'Akun Google'}
            </span>
          </div>

          <button
            type="button"
            className="btn btn-ghost auth-modal-close-btn"
            aria-label="Tutup dialog"
            title="Tutup"
            onClick={onClose}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <h2 id="auth-modal-title" className="section-title" style={{ marginBottom: '8px' }}>
          {title}
        </h2>

        <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginBottom: '18px' }}>
          {description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            type="button"
            className="google-signin-btn google-signin-btn-prominent"
            onClick={() => startGoogleLogin(gateContext?.returnTo ?? '/dashboard')}
          >
            <GoogleLogoIcon size={22} />
            <span>Masuk dengan Google</span>
          </button>

          {localSessionsCount > 0 && (
            <p
              style={{
                fontSize: '12.5px',
                color: 'var(--status-pass)',
                textAlign: 'center',
                fontWeight: 500,
              }}
            >
              {localSessionsCount} hasil latihan lokalmu otomatis tersinkron setelah masuk.
            </p>
          )}

          {!cloudConfigured && (
            <div className="alert-box alert-warn" style={{ marginBottom: 0, fontSize: '12.5px' }}>
              Mode preview lokal: OAuth Google aktif otomatis pada deployment Cloudflare Pages.
            </div>
          )}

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
      </div>
    </div>
  );
}
