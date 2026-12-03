import { useMemo, useState, type FormEvent } from 'react';
import { calculateAgeFromIso, INDONESIA_PROVINCES } from '../data/indonesiaProvinces';
import { submitUserProfile, type CloudUser } from '../services/cloudAuth';

interface ProfileViewProps {
  user: CloudUser | null;
  sessionsCount: number;
  syncState: 'idle' | 'syncing' | 'saved' | 'error';
  onOpenLogin: () => void;
  onUserUpdated: (user: CloudUser) => void;
  onManualSync: () => void;
  onLogout: () => void;
  onGoDashboard: () => void;
}

export function ProfileView({
  user,
  sessionsCount,
  syncState,
  onOpenLogin,
  onUserUpdated,
  onManualSync,
  onLogout,
  onGoDashboard,
}: ProfileViewProps) {
  const [name, setName] = useState(user?.name ?? '');
  const [whatsapp, setWhatsapp] = useState(user?.whatsapp ?? '');
  const [domicileProvince, setDomicileProvince] = useState(user?.domicileProvince ?? '');
  const [domicileCity, setDomicileCity] = useState(user?.domicileCity ?? '');
  const [birthDate, setBirthDate] = useState(user?.birthDate ?? '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'err'; text: string } | null>(null);

  const age = useMemo(() => (birthDate ? calculateAgeFromIso(birthDate) : null), [birthDate]);

  if (!user) {
    return (
      <section className="ledger-panel" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div className="section-kicker">Akun Peserta</div>
        <h1 className="section-title" style={{ fontSize: '24px', marginBottom: '8px' }}>
          Masuk untuk Mengelola Profil &amp; Akses Member
        </h1>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: '18px' }}>
          Login menggunakan Google lalu lengkapi Nama, WhatsApp, Domisili, dan Tanggal Lahir untuk
          membuka Tryout Sesi 2, Dashboard Keketatan Formasi, dan sinkronisasi riwayat lintas
          perangkat.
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
      setFeedback({ type: 'err', text: res.message ?? 'Gagal memperbarui profil.' });
      return;
    }

    onUserUpdated(res.user);
    setFeedback({
      type: 'success',
      text: 'Biodata berhasil disimpan ke Neon DB. Akses Member kamu aktif penuh.',
    });
  };

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
                ) : user.tier === 'pro' ? (
                  <span className="tag tag-lime">Member Pro</span>
                ) : user.profileCompleted ? (
                  <span className="tag tag-pass">Member Terverifikasi</span>
                ) : (
                  <span className="tag tag-warn">Profil Belum Lengkap</span>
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

      <section className="ledger-panel">
        <div className="section-kicker">Biodata Peserta</div>
        <h2 className="section-title" style={{ marginBottom: '6px' }}>
          Informasi Pribadi &amp; Domisili
        </h2>
        <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginBottom: '16px' }}>
          Data ini digunakan untuk membuka akses fitur Member (Sesi 2, Dashboard Keketatan Formasi,
          dan sinkronisasi cloud) serta membantu pemetaan usia &amp; formasi daerah.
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
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span className="form-label">Nomor WhatsApp *</span>
            <input
              type="tel"
              className="form-input"
              required
              placeholder="081234567890"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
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
                Usia terhitung: <strong>{age} tahun</strong>
              </span>
            )}
          </label>

          <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={onGoDashboard}>
              Kembali ke Beranda
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
