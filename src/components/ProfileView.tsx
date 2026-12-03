import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { calculateAgeFromIso, INDONESIA_PROVINCES } from '../data/indonesiaProvinces';
import { submitUserProfile, type CloudUser } from '../services/cloudAuth';

interface ProfileViewProps {
  user: CloudUser | null;
  onboardingMode?: boolean;
  sessionsCount: number;
  syncState: 'idle' | 'syncing' | 'saved' | 'error';
  onOpenLogin: () => void;
  onUserUpdated: (user: CloudUser) => void;
  onOnboardingCompleted?: (user: CloudUser) => void;
  onManualSync: () => void;
  onLogout: () => void;
  onGoDashboard: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export function ProfileView({
  user,
  onboardingMode = false,
  sessionsCount,
  syncState,
  onOpenLogin,
  onUserUpdated,
  onOnboardingCompleted,
  onManualSync,
  onLogout,
  onGoDashboard,
  onOpenPrivacy,
  onOpenTerms,
}: ProfileViewProps) {
  const [name, setName] = useState(user?.name ?? '');
  const [whatsapp, setWhatsapp] = useState(user?.whatsapp ?? '');
  const [domicileProvince, setDomicileProvince] = useState(user?.domicileProvince ?? '');
  const [domicileCity, setDomicileCity] = useState(user?.domicileCity ?? '');
  const [birthDate, setBirthDate] = useState(user?.birthDate ?? '');
  const [agreed, setAgreed] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!user) return;
    setName((prev) => prev || user.name || '');
    setWhatsapp((prev) => prev || user.whatsapp || '');
    setDomicileProvince((prev) => prev || user.domicileProvince || '');
    setDomicileCity((prev) => prev || user.domicileCity || '');
    setBirthDate((prev) => prev || user.birthDate || '');
  }, [user]);

  const age = useMemo(() => (birthDate ? calculateAgeFromIso(birthDate) : null), [birthDate]);

  if (!user) {
    return (
      <section className="ledger-panel" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div className="section-kicker">Akses Peserta CPNS VIP</div>
        <h1 className="section-title" style={{ fontSize: '24px', marginBottom: '8px' }}>
          Masuk Google untuk Melengkapi Biodata Peserta VIP
        </h1>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: '18px' }}>
          Login via Google terlebih dahulu, lalu lengkapi Nama, Nomor WhatsApp, Domisili, dan
          Tanggal Lahir untuk masuk ke <strong>Dashboard Peserta CPNS VIP</strong> dengan akses
          penuh ke semua latihan CPNS (SKD/SKB/TIU 2026), TOEFL ITP, Materi &amp; Rumus.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={onOpenLogin}>
            Masuk dengan Google
          </button>
          <button type="button" className="btn btn-ghost" onClick={onGoDashboard}>
            Kembali ke Beranda
          </button>
        </div>
      </section>
    );
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (onboardingMode && !agreed) {
      setFeedback({
        type: 'err',
        text: 'Centang persetujuan Kebijakan Privasi & Syarat Ketentuan terlebih dahulu.',
      });
      return;
    }

    setSaving(true);
    const res = await submitUserProfile({
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      domicileProvince: domicileProvince.trim(),
      domicileCity: domicileCity.trim(),
      birthDate: birthDate.trim(),
    });
    setSaving(false);

    if (!res.ok || !res.user) {
      setFeedback({ type: 'err', text: res.message ?? 'Gagal menyimpan biodata profil.' });
      return;
    }

    onUserUpdated(res.user);
    if (onboardingMode && onOnboardingCompleted) {
      onOnboardingCompleted(res.user);
      return;
    }

    setFeedback({
      type: 'success',
      text: 'Biodata berhasil disimpan ke Neon DB. Status Peserta CPNS VIP kamu aktif penuh.',
    });
  };

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {onboardingMode ? (
        <section className="ledger-panel">
          <div className="funnel-step-strip" aria-label="Tahapan aktivasi Peserta CPNS VIP" style={{ marginBottom: '14px' }}>
            <div className="funnel-step-pill" style={{ background: 'var(--status-pass-soft)', color: 'var(--status-pass)' }}>
              <span className="mono">✓</span> 1. Login Google ({user.email})
            </div>
            <div className="funnel-step-pill active">
              <span className="mono">2</span> Isi Biodata Peserta
            </div>
            <div className="funnel-step-pill">
              <span className="mono">3</span> Masuk Dashboard Peserta CPNS VIP
            </div>
          </div>

          <h1 className="page-title" style={{ fontSize: '26px', marginBottom: '6px' }}>
            Lengkapi Biodata untuk Masuk Dashboard Peserta CPNS VIP
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
            Satu langkah singkat setelah login Google. Setelah biodata tersimpan, seluruh paket
            latihan CPNS, TOEFL ITP, Materi, Rumus &amp; Dashboard Peserta CPNS VIP langsung terbuka
            penuh tanpa batas.
          </p>

          <div className="onboarding-benefits-box">
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--brand-blue-ink)', marginBottom: '6px' }}>
              TERBUKA PENUH DI DASHBOARD PESERTA CPNS VIP:
            </div>
            <div className="onboarding-benefits-grid">
              <span>✓ Semua Tryout CPNS SKD &amp; SKB (Sesi 1–3)</span>
              <span>✓ Semua Simulasi TOEFL ITP (Sesi 1–3)</span>
              <span>✓ Paket Khusus TIU 2026 (Induktif &amp; Matriks)</span>
              <span>✓ Materi 48 Topik, Rumus &amp; Sync Cloud</span>
            </div>
          </div>
        </section>
      ) : (
        <section className="ledger-panel">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  width={52}
                  height={52}
                  referrerPolicy="no-referrer"
                  style={{ borderRadius: '9999px', border: '2px solid var(--brand-blue-border)' }}
                />
              ) : (
                <div
                  className="profile-dot-core"
                  style={{ width: '52px', height: '52px', fontSize: '20px' }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h1 className="section-title" style={{ fontSize: '20px' }}>
                    {user.name}
                  </h1>
                  {user.isSuperadmin ? (
                    <span className="tag tag-lime">Superadmin</span>
                  ) : user.profileCompleted ? (
                    <span className="tag tag-lime">Peserta CPNS VIP</span>
                  ) : (
                    <span className="tag tag-warn">Biodata Belum Lengkap</span>
                  )}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-muted)', marginTop: '2px' }}>
                  {user.email} · {sessionsCount} riwayat tersimpan ·{' '}
                  {syncState === 'syncing'
                    ? 'Menyinkronkan...'
                    : syncState === 'error'
                      ? 'Sinkronisasi tertunda'
                      : 'Cloud aktif'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onManualSync}>
                Sinkronkan Cloud
              </button>
              <button type="button" className="btn btn-danger btn-sm" onClick={onLogout}>
                Keluar
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="ledger-panel">
        <div className="section-kicker">Biodata Peserta</div>
        <h2 className="section-title" style={{ marginBottom: '6px' }}>
          Nama, WhatsApp, Domisili &amp; Tanggal Lahir
        </h2>
        <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginBottom: '16px' }}>
          Data profil tersimpan aman di Neon PostgreSQL untuk aktivasi akun Peserta CPNS VIP,
          sinkronisasi riwayat lintas perangkat, dan informasi kesesuaian usia CPNS.
        </p>

        {feedback && (
          <div
            className={`alert-box ${feedback.type === 'success' ? 'alert-success' : 'alert-err'}`}
            role="status"
            style={{ marginBottom: '14px' }}
          >
            {feedback.text}
          </div>
        )}

        <form onSubmit={handleSave} className="profile-form-stack">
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
              Format Indonesia (08... atau 628...). Digunakan untuk notifikasi jadwal &amp; info tryout.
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
              min="1960-01-01"
              max="2012-12-31"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
            {age !== null && age >= 15 && age <= 65 && (
              <span className="form-hint" style={{ color: 'var(--status-pass)' }}>
                Usia terhitung: <strong>{age} tahun</strong>{' '}
                {age <= 35
                  ? '(Memenuhi batas usia CPNS Umum ≤ 35 tahun)'
                  : age <= 40
                    ? '(Memenuhi jalur khusus Dokter/Dosen/Peneliti ≤ 40 tahun & PPPK)'
                    : '(Sesuai jalur PPPK berdasarkan batas usia jabatan)'}
              </span>
            )}
          </label>

          {onboardingMode && (
            <label className="shuffle-toggle" style={{ alignItems: 'flex-start', marginTop: '4px' }}>
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ marginTop: '3px' }}
              />
              <span style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
                Saya menyetujui penyimpanan data profil ini sesuai{' '}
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
                </a>{' '}
                LokaUji.
              </span>
            </label>
          )}

          <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving
                ? 'Menyimpan Biodata...'
                : onboardingMode
                  ? 'Simpan Biodata & Masuk Dashboard Peserta CPNS VIP →'
                  : 'Simpan Perubahan'}
            </button>
            {!onboardingMode && (
              <button type="button" className="btn btn-ghost" onClick={onGoDashboard}>
                Buka Dashboard CPNS VIP
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
