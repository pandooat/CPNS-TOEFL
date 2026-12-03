import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { calculateAgeFromIso, INDONESIA_PROVINCES } from '../data/indonesiaProvinces';
import { submitUserProfile, type CloudUser } from '../services/cloudAuth';

interface OnboardingProfileModalProps {
  open: boolean;
  user: CloudUser | null;
  reasonTitle?: string;
  reasonDescription?: string;
  onCompleted: (updatedUser: CloudUser) => void;
  onCancel?: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export function OnboardingProfileModal({
  open,
  user,
  reasonTitle,
  reasonDescription,
  onCompleted,
  onCancel,
  onOpenPrivacy,
  onOpenTerms,
}: OnboardingProfileModalProps) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [domicileProvince, setDomicileProvince] = useState('');
  const [domicileCity, setDomicileCity] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !user) return;
    setName(user.name ?? '');
    setWhatsapp(user.whatsapp ?? '');
    setDomicileProvince(user.domicileProvince ?? '');
    setDomicileCity(user.domicileCity ?? '');
    setBirthDate(user.birthDate ?? '');
    setErrorMsg(null);
  }, [open, user]);

  const agePreview = useMemo(() => {
    if (!birthDate) return null;
    return calculateAgeFromIso(birthDate);
  }, [birthDate]);

  if (!open || !user) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!agreed) {
      setErrorMsg('Centang persetujuan Kebijakan Privasi & Syarat Ketentuan terlebih dahulu.');
      return;
    }

    setSubmitting(true);
    const result = await submitUserProfile({
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      domicileProvince: domicileProvince.trim(),
      domicileCity: domicileCity.trim(),
      birthDate: birthDate.trim(),
    });
    setSubmitting(false);

    if (!result.ok || !result.user) {
      setErrorMsg(result.message ?? 'Gagal menyimpan profil.');
      return;
    }

    onCompleted(result.user);
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-profile-title"
        style={{ maxWidth: '540px', maxHeight: '92vh', overflowY: 'auto' }}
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
            <div className="section-kicker">Langkah 2 dari 2 · Wajib Lengkapi Profil</div>
            <h2 id="onboarding-profile-title" className="section-title">
              {reasonTitle ?? 'Lengkapi Biodata Peserta LokaUji'}
            </h2>
          </div>
          {onCancel && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>
              Nanti Dulu
            </button>
          )}
        </div>

        <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
          {reasonDescription ??
            'Satu langkah terakhir! Isi data berikut agar Sesi 2 CPNS & TOEFL, ulangi Sesi 1 tanpa batas, Dashboard Keketatan Formasi, dan sinkronisasi cloud langsung aktif.'}
        </p>

        <div className="onboarding-benefits-box">
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--brand-blue-ink)', marginBottom: '6px' }}>
            FITUR MEMBER YANG LANGSUNG TERBUKA:
          </div>
          <div className="onboarding-benefits-grid">
            <span>✓ Tryout Sesi 2 (CPNS &amp; TOEFL)</span>
            <span>✓ Ulangi Sesi 1 Tanpa Batas</span>
            <span>✓ Dashboard &amp; Keketatan Formasi</span>
            <span>✓ Sinkron Cloud Multi-Device</span>
          </div>
        </div>

        {errorMsg && (
          <div className="alert-box alert-err" role="alert" style={{ marginTop: '12px', marginBottom: '12px' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="profile-form-stack" style={{ marginTop: '14px' }}>
          <label className="form-field">
            <span className="form-label">Nama Lengkap *</span>
            <input
              type="text"
              className="form-input"
              required
              minLength={2}
              maxLength={120}
              placeholder="Contoh: Budi Pratama"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span className="form-label">Nomor WhatsApp Aktif *</span>
            <input
              type="tel"
              className="form-input"
              required
              placeholder="Contoh: 081234567890"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
            <span className="form-hint">
              Format Indonesia (08... atau 628...). Digunakan untuk pengingat jadwal &amp; info tryout.
            </span>
          </label>

          <div className="form-row-2col">
            <label className="form-field">
              <span className="form-label">Provinsi Domisili *</span>
              <select
                className="form-input"
                required
                value={domicileProvince}
                onChange={(e) => setDomicileProvince(e.target.value)}
              >
                <option value="">-- Pilih Provinsi --</option>
                {INDONESIA_PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span className="form-label">Kota / Kabupaten *</span>
              <input
                type="text"
                className="form-input"
                required
                minLength={2}
                maxLength={80}
                placeholder="Contoh: Kota Bandung"
                value={domicileCity}
                onChange={(e) => setDomicileCity(e.target.value)}
              />
            </label>
          </div>

          <label className="form-field">
            <span className="form-label">Tanggal Lahir *</span>
            <input
              type="date"
              className="form-input"
              required
              max="2012-12-31"
              min="1960-01-01"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
            {agePreview !== null && agePreview >= 15 && agePreview <= 65 && (
              <span className="form-hint" style={{ color: 'var(--status-pass)' }}>
                Usia saat ini: <strong>{agePreview} tahun</strong>{' '}
                {agePreview <= 35
                  ? '(Memenuhi syarat batas usia CPNS Umum ≤ 35 tahun)'
                  : agePreview <= 40
                    ? '(Memenuhi jalur khusus Dokter/Dosen/Peneliti ≤ 40 tahun & PPPK)'
                    : '(Cocok untuk jalur PPPK sesuai batas usia jabatan)'}
              </span>
            )}
          </label>

          <label className="shuffle-toggle" style={{ alignItems: 'flex-start', marginTop: '4px' }}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              style={{ marginTop: '3px' }}
            />
            <span style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
              Saya menyetujui penyimpanan data profil ini secara aman di LokaUji sesuai{' '}
              <a
                href="/kebijakan-privasi"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPrivacy();
                }}
              >
                Kebijakan Privasi
              </a>{' '}
              dan{' '}
              <a
                href="/syarat-ketentuan"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenTerms();
                }}
              >
                Syarat &amp; Ketentuan
              </a>
              .
            </span>
          </label>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
            style={{ width: '100%', marginTop: '6px' }}
          >
            {submitting ? 'Menyimpan Profil...' : 'Simpan Profil & Buka Akses Member'}
          </button>
        </form>
      </div>
    </div>
  );
}
