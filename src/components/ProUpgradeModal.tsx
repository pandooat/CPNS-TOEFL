import { useEffect } from 'react';
import type { CloudUser } from '../services/cloudAuth';

interface ProUpgradeModalProps {
  open: boolean;
  user: CloudUser | null;
  featureTitle?: string;
  featureDescription?: string;
  onClose: () => void;
}

export function ProUpgradeModal({
  open,
  user,
  featureTitle,
  featureDescription,
  onClose,
}: ProUpgradeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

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
        aria-labelledby="pro-modal-title"
        style={{ maxWidth: '520px' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <div>
            <div className="section-kicker">Paket Member Pro · LokaUji 2026</div>
            <h2 id="pro-modal-title" className="section-title">
              {featureTitle ?? 'Buka Sesi 3 & Paket Khusus TIU 2026'}
            </h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Tutup
          </button>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginBottom: '16px' }}>
          {featureDescription ??
            'Akun Member kamu sudah membuka Sesi 1 & Sesi 2 penuh beserta Dashboard Analisis Formasi. Upgrade ke Member Pro untuk latihan puncak menjelang hari ujian.'}
        </p>

        <div className="tier-compare-grid">
          <div className="tier-compare-card">
            <div className="tag tag-pass" style={{ marginBottom: '8px' }}>
              Aktif Sekarang · Member
            </div>
            <ul>
              <li>Tryout Sesi 1 &amp; Sesi 2 (CPNS SKD/SKB &amp; TOEFL)</li>
              <li>Dashboard Target &amp; Keketatan Formasi</li>
              <li>Rumus Cepat &amp; Sinkron Cloud</li>
            </ul>
          </div>

          <div className="tier-compare-card tier-compare-card-pro">
            <div className="tag tag-lime" style={{ marginBottom: '8px' }}>
              Member Pro
            </div>
            <ul>
              <li>Semua fitur Member + <strong>Tryout Sesi 3 Penuh</strong></li>
              <li><strong>Paket Khusus TIU 2026</strong> (Induktif &amp; Matriks 3×3 HOTS+)</li>
              <li>Prioritas update soal FR terbaru 2026</li>
            </ul>
          </div>
        </div>

        <div className="alert-box" style={{ marginTop: '14px', marginBottom: '16px', background: 'var(--bg-paper)' }}>
          <strong>Pembayaran QRIS Otomatis Segera Hadir</strong>
          <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
            Integrasi checkout QRIS otomatis sedang disiapkan. Akun terdaftar ({user?.email ?? 'Member'}) akan
            mendapat notifikasi prioritas &amp; harga early-bird melalui WhatsApp yang sudah didaftarkan.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Lanjut Latihan Sesi 1 &amp; 2 Dulu
          </button>
        </div>
      </div>
    </div>
  );
}
