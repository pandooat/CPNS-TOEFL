interface LegalViewProps {
  mode: 'privacy' | 'terms';
  onSwitchMode: (mode: 'privacy' | 'terms') => void;
  onBackHome: () => void;
}

export function LegalView({ mode, onSwitchMode, onBackHome }: LegalViewProps) {
  return (
    <article className="ledger-panel" style={{ maxWidth: '820px', margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '18px',
        }}
      >
        <div className="segmented-group" role="tablist" aria-label="Dokumen legal LokaUji">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'privacy'}
            className={`segmented-btn ${mode === 'privacy' ? 'active' : ''}`}
            onClick={() => onSwitchMode('privacy')}
          >
            Kebijakan Privasi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'terms'}
            className={`segmented-btn ${mode === 'terms' ? 'active' : ''}`}
            onClick={() => onSwitchMode('terms')}
          >
            Syarat &amp; Ketentuan
          </button>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onBackHome}>
          Kembali ke Beranda
        </button>
      </div>

      {mode === 'privacy' ? (
        <div className="legal-prose">
          <div className="section-kicker">Pelindungan Data Pribadi (UU PDP No. 27/2022)</div>
          <h1 className="section-title" style={{ fontSize: '24px', marginBottom: '12px' }}>
            Kebijakan Privasi LokaUji 2026
          </h1>
          <p>
            LokaUji berkomitmen melindungi privasi dan data pribadi peserta seleksi CPNS dan TOEFL
            ITP. Dokumen ini menjelaskan data apa yang dikumpulkan, bagaimana digunakan, dan hakmu
            sebagai pemilik data.
          </p>

          <h2>1. Data yang Kami Kumpulkan</h2>
          <ul>
            <li>
              <strong>Identitas Akun Google:</strong> Nama tampilan, alamat email terverifikasi,
              dan URL foto profil saat kamu masuk melalui Google OAuth 2.0 + PKCE.
            </li>
            <li>
              <strong>Biodata Peserta (Onboarding):</strong> Nama lengkap, nomor WhatsApp aktif,
              domisili (provinsi &amp; kota/kabupaten), serta tanggal lahir.
            </li>
            <li>
              <strong>Aktivitas Belajar:</strong> Riwayat skor CAT CPNS (TWK, TIU, TKP, SKB), skor
              TOEFL ITP, catatan kesalahan, progres penguasaan materi, dan checklist SSCASN.
            </li>
          </ul>

          <h2>2. Tujuan Penggunaan Data</h2>
          <ul>
            <li>Menyinkronkan riwayat latihan dan progres belajar lintas perangkat secara aman.</li>
            <li>Membuka akses fitur Member (Tryout Sesi 2, Dashboard Peserta, Analisis Formasi).</li>
            <li>Memberikan penyesuaian informasi usia &amp; pemetaan formasi instansi/daerah.</li>
            <li>
              Kami <strong>tidak pernah menjual atau memperdagangkan</strong> data pribadimu ke
              pihak ketiga.
            </li>
          </ul>

          <h2>3. Penyimpanan &amp; Keamanan</h2>
          <p>
            Sesi login dilindungi cookie <span className="mono">HttpOnly</span> terenkripsi (hash
            SHA-256 di server) dan data disimpan pada database cloud Neon PostgreSQL melalui
            koneksi TLS terenkripsi di infrastruktur Cloudflare Pages Functions.
          </p>

          <h2>4. Hak Pemilik Data</h2>
          <p>
            Kamu dapat meninjau dan memperbarui Nama, WhatsApp, Domisili, dan Tanggal Lahir kapan
            saja melalui halaman <strong>Profil Akun</strong> (<span className="mono">/profil</span>
            ), serta menghapus riwayat latihan langsung dari dashboard.
          </p>
        </div>
      ) : (
        <div className="legal-prose">
          <div className="section-kicker">Ketentuan Penggunaan Platform</div>
          <h1 className="section-title" style={{ fontSize: '24px', marginBottom: '12px' }}>
            Syarat &amp; Ketentuan LokaUji 2026
          </h1>
          <p>
            Dengan menggunakan platform LokaUji (<span className="mono">cpnstoefl.pages.dev</span>),
            kamu menyetujui ketentuan layanan berikut.
          </p>

          <h2>1. Tingkatan Akses Layanan</h2>
          <ul>
            <li>
              <strong>Mode Tamu (Guest):</strong> Mendapat akses 1× sesi latihan/tryout CPNS (Sesi
              1) dan 1× sesi TOEFL ITP (Sesi 1) serta Mini Quiz 15 soal dengan penyimpanan lokal.
            </li>
            <li>
              <strong>Member Terverifikasi (Gratis):</strong> Setelah masuk Google dan melengkapi
              biodata (Nama, WhatsApp, Domisili, Tanggal Lahir), akun otomatis membuka Tryout Sesi 2
              (CPNS &amp; TOEFL), ulangi Sesi 1 tanpa batas, Dashboard Keketatan Formasi, Rumus
              Lengkap, dan Sinkronisasi Cloud.
            </li>
            <li>
              <strong>Member Pro:</strong> Akses tambahan ke Tryout Sesi 3 penuh dan Paket Khusus
              TIU 2026 (Induktif &amp; Matriks 3×3 HOTS+).
            </li>
          </ul>

          <h2>2. Batasan Tanggung Jawab</h2>
          <p>
            LokaUji adalah sarana latihan mandiri independen dan tidak terafiliasi secara resmi
            dengan Badan Kepegawaian Negara (BKN), Kementerian PAN-RB, maupun ETS. Selalu verifikasi
            pengumuman dan jadwal resmi melalui portal{' '}
            <a href="https://sscasn.bkn.go.id/" target="_blank" rel="noreferrer">
              sscasn.bkn.go.id
            </a>
            .
          </p>

          <h2>3. Integritas &amp; Hak Cipta</h2>
          <p>
            Bank soal, pembahasan, rumus cepat, dan antarmuka simulasi disediakan untuk penggunaan
            belajar pribadi. Dilarang melakukan scraping otomatis atau redistribusi komersial tanpa
            izin pengelola.
          </p>
        </div>
      )}
    </article>
  );
}
