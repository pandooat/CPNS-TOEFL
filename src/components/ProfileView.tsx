import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { calculateAgeFromIso, INDONESIA_PROVINCES } from '../data/indonesiaProvinces';
import { submitUserProfile, type CloudUser } from '../services/cloudAuth';
import { GoogleLogoIcon } from './AuthModal';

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

  const isDirty = useMemo(() => {
    if (!user) return false;
    return (
      name.trim() !== (user.name ?? '').trim() ||
      whatsapp.trim() !== (user.whatsapp ?? '').trim() ||
      domicileProvince.trim() !== (user.domicileProvince ?? '').trim() ||
      domicileCity.trim() !== (user.domicileCity ?? '').trim() ||
      birthDate.trim() !== (user.birthDate ?? '').trim()
    );
  }, [user, name, whatsapp, domicileProvince, domicileCity, birthDate]);

  useEffect(() => {
    if (!isDirty || saving) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty, saving]);

  if (!user) {
    return (
      <section className="ledger-panel" style={{ maxWidth: '560px', margin: '0 auto' }}>
        <h1 className="page-title" style={{ marginBottom: '8px' }}>
          Masuk untuk Melengkapi Data Peserta
        </h1>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: '20px', fontSize: '14.5px' }}>
          Hubungkan akun Google terlebih dahulu, lalu lengkapi data diri untuk menyimpan riwayat
          ujian lintas perangkat dan mengakses seluruh latihan.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="google-signin-btn"
            style={{ width: 'auto' }}
            onClick={onOpenLogin}
          >
            <GoogleLogoIcon size={18} />
            <span>Masuk dengan Google</span>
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
        text: 'Centang persetujuan Kebijakan Privasi dan Syarat & Ketentuan terlebih dahulu.',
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
      setFeedback({
        type: 'err',
        text: res.message ?? 'Data profil belum dapat disimpan. Silakan coba kembali.',
      });
      return;
    }

    onUserUpdated(res.user);
    if (onboardingMode && onOnboardingCompleted) {
      onOnboardingCompleted(res.user);
      return;
    }

    setFeedback({
      type: 'success',
      text: 'Data profil berhasil diperbarui.',
    });
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {!onboardingMode && (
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
                    <span className="tag tag-pass">Akun Aktif</span>
                  ) : (
                    <span className="tag tag-warn">Data Belum Lengkap</span>
                  )}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-muted)', marginTop: '2px' }}>
                  {user.email} · {sessionsCount} riwayat tersimpan ·{' '}
                  {syncState === 'syncing'
                    ? 'Menyinkronkan…'
                    : syncState === 'error'
                      ? 'Sinkronisasi tertunda'
                      : 'Tersinkron'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onManualSync}>
                Sinkronkan
              </button>
              <button type="button" className="btn btn-danger btn-sm" onClick={onLogout}>
                Keluar
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="ledger-panel">
        {onboardingMode ? (
          <div style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-hairline)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                marginBottom: '12px',
              }}
            >
              <span className="tag tag-pass">Akun Google terhubung · {user.email}</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onLogout}>
                Ganti Akun
              </button>
            </div>

            <h1 className="page-title" style={{ marginBottom: '6px' }}>
              Lengkapi Data Peserta
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
              Data diri ini digunakan untuk pencatatan akun, sinkronisasi riwayat latihan lintas
              perangkat, serta penyesuaian informasi batas usia seleksi CPNS.
            </p>
          </div>
        ) : (
          <div style={{ marginBottom: '18px' }}>
            <h2 className="section-title" style={{ marginBottom: '6px' }}>
              Data Diri Peserta
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
              Perbarui nama, kontak WhatsApp, domisili, atau tanggal lahir yang terhubung dengan
              akunmu.
            </p>
          </div>
        )}

        {feedback && (
          <div
            className={`alert-box ${feedback.type === 'success' ? 'alert-success' : 'alert-err'}`}
            role="status"
            aria-live="polite"
            style={{ marginBottom: '16px' }}
          >
            {feedback.text}
          </div>
        )}

        <form onSubmit={handleSave} className="profile-form-stack">
          <label className="form-field">
            <span className="form-label">Nama Lengkap *</span>
            <input
              type="text"
              name="fullName"
              autoComplete="name"
              className="form-input"
              required
              minLength={2}
              maxLength={120}
              placeholder="Nama sesuai identitas"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span className="form-label">Nomor WhatsApp *</span>
            <input
              type="tel"
              name="whatsapp"
              autoComplete="tel"
              inputMode="tel"
              spellCheck={false}
              className="form-input"
              required
              placeholder="081234567890"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
            <span className="form-hint">
              Format nomor Indonesia (08… atau 628…). Digunakan untuk pengingat jadwal seleksi.
            </span>
          </label>

          <div className="form-row-2col">
            <label className="form-field">
              <span className="form-label">Provinsi Domisili *</span>
              <select
                name="domicileProvince"
                autoComplete="address-level1"
                className="form-input"
                required
                value={domicileProvince}
                onChange={(e) => setDomicileProvince(e.target.value)}
              >
                <option value="">Pilih provinsi</option>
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
                name="domicileCity"
                autoComplete="address-level2"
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
              name="birthDate"
              autoComplete="bday"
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
                  ? '(memenuhi batas usia formasi umum CPNS hingga 35 tahun)'
                  : age <= 40
                    ? '(memenuhi jalur khusus dokter, dosen, atau peneliti hingga 40 tahun)'
                    : '(sesuai ketentuan batas usia jalur PPPK)'}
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
              <span style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                Saya menyetujui penyimpanan data profil sesuai{' '}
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
                ? 'Menyimpan data…'
                : onboardingMode
                  ? 'Simpan & Buka Dashboard'
                  : 'Simpan Perubahan'}
            </button>
            {!onboardingMode && (
              <button type="button" className="btn btn-ghost" onClick={onGoDashboard}>
                Buka Dashboard Latihan
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
