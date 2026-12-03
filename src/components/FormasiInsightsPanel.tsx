import { useMemo, useState } from 'react';
import {
  OPPORTUNITY_TIER_META,
  computePersonalMajorReport,
  formatCompactId,
  formatDecimalId,
  formatMillionsRupiah,
  type EventInsightsData,
  type SpotlightFormationRow,
} from '../utils/formasiInsightsEngine';
import {
  formatRupiahShort,
  type OpportunityTier,
  type SscasnFormationRecord,
} from '../utils/sscasnFormationLoader';

export interface InsightDrillDownParams {
  query?: string;
  agency?: string;
  educationLevel?: string;
  formationType?: string;
  opportunityTier?: '' | OpportunityTier;
  butuhStrOnly?: boolean;
  disabilityOnly?: boolean;
  sortBy?: 'relevant' | 'salary_desc' | 'quota_desc' | 'age_desc' | 'opportunity_desc' | 'majors_asc';
}

interface FormasiInsightsPanelProps {
  insights: EventInsightsData;
  catalogItems: SscasnFormationRecord[];
  catalogLoading: boolean;
  bookmarkedIds: ReadonlySet<string>;
  onToggleBookmark: (id: string) => void;
  onInspectFormationById: (id: string, fallback?: SpotlightFormationRow) => void;
  onDrillDown: (params: InsightDrillDownParams) => void;
}

export function FormasiInsightsPanel({
  insights,
  catalogItems,
  catalogLoading,
  bookmarkedIds,
  onToggleBookmark,
  onInspectFormationById,
  onDrillDown,
}: FormasiInsightsPanelProps) {
  const [majorMetric, setMajorMetric] = useState<'formasi' | 'kebutuhan'>('formasi');
  const [agencyMetric, setAgencyMetric] = useState<'quota' | 'salary'>('quota');
  const [radarTab, setRadarTab] = useState<'gems' | 'traps'>('gems');
  const [gemLevel, setGemLevel] = useState<string>('ALL');
  const [showFormula, setShowFormula] = useState(false);
  const [showTop50Majors, setShowTop50Majors] = useState(false);
  const [showAllAgenciesMobile, setShowAllAgenciesMobile] = useState(false);
  const [showAllRadarMobile, setShowAllRadarMobile] = useState(false);
  const [showTop50Jobs, setShowTop50Jobs] = useState(false);
  const [personalMajorInput, setPersonalMajorInput] = useState('');

  const personalReport = useMemo(() => {
    if (!personalMajorInput.trim() || catalogItems.length === 0) return null;
    return computePersonalMajorReport(catalogItems, personalMajorInput);
  }, [catalogItems, personalMajorInput]);

  // SVG Donut geometry for Sebaran Skor Peluang Nasional
  const donutSegments = useMemo(() => {
    const total = Math.max(1, insights.kpis.totalFormations);
    const radius = 66;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    return insights.opportunityDistribution.map((item) => {
      const fraction = item.count / total;
      const length = fraction * circumference;
      const seg = {
        ...item,
        meta: OPPORTUNITY_TIER_META[item.tier],
        dashArray: `${length} ${circumference - length}`,
        dashOffset: -offset,
      };
      offset += length;
      return seg;
    });
  }, [insights]);

  const topMajors = majorMetric === 'formasi' ? insights.topMajorsByFormasi : insights.topMajorsByKebutuhan;
  const maxMajorValue = Math.max(
    1,
    ...topMajors.map((m) => (majorMetric === 'formasi' ? m.formations : m.quota))
  );

  const topAgencies = agencyMetric === 'quota' ? insights.topAgenciesByQuota : insights.topAgenciesBySalary;
  const maxAgencyValue = Math.max(
    1,
    ...topAgencies.map((a) => (agencyMetric === 'quota' ? a.quota : a.avgSalaryMax ?? 0))
  );

  const maxEduSalary = Math.max(
    1,
    ...insights.educationSalaryStats.map((e) => e.avgSalaryMax ?? e.maxSalary ?? 0)
  );

  const availableGemLevels = useMemo(() => {
    const keys = Object.keys(insights.hiddenGems.byLevel);
    return ['ALL', ...keys.filter((k) => k !== 'ALL')];
  }, [insights.hiddenGems.byLevel]);

  const activeGemRows =
    insights.hiddenGems.byLevel[gemLevel] ?? insights.hiddenGems.byLevel.ALL ?? [];

  const singleSeatBucket = insights.quotaBuckets.find((b) => b.bucket === '1');
  const megaSeatBucket = insights.quotaBuckets.find((b) => b.bucket === '>50');

  return (
    <div className="fi-stack">
      {/* 1. Cek peluang untuk jurusanmu (tanpa chip Pilih cepat) */}
      <section className="ledger-panel fi-personal-panel" aria-labelledby="fi-major-heading">
        <div className="fi-section-head">
          <div>
            <h2 id="fi-major-heading" className="fi-h2">
              Lihat peluang untuk jurusanmu
            </h2>
            <p className="fi-subtitle">
              Ketik nama jurusan pendidikanmu untuk melihat total kursi, tingkat persaingan, dan tiga rekomendasi
              teratas.
            </p>
          </div>
          {personalMajorInput && (
            <button
              type="button"
              className="btn btn-ghost btn-sm fi-touch-btn"
              onClick={() => setPersonalMajorInput('')}
            >
              Hapus
            </button>
          )}
        </div>

        <div className="fi-personal-input-row">
          <label htmlFor="fi-major-input" className="fi-sr-only">
            Cari berdasarkan jurusan pendidikan
          </label>
          <input
            id="fi-major-input"
            type="search"
            list="sscasn-major-suggestions"
            className="form-input fi-personal-input"
            placeholder="Ketik jurusanmu, contoh: S-1 Akuntansi"
            value={personalMajorInput}
            onChange={(e) => setPersonalMajorInput(e.target.value)}
          />
          <datalist id="sscasn-major-suggestions">
            {insights.majorIndex.map((m) => (
              <option key={m.major} value={m.major}>
                {m.formations.toLocaleString('id-ID')} formasi, {m.quota.toLocaleString('id-ID')} kursi
              </option>
            ))}
          </datalist>
          {personalMajorInput.trim() && (
            <button
              type="button"
              className="btn btn-primary btn-sm fi-touch-btn"
              onClick={() =>
                onDrillDown({ query: personalMajorInput.trim(), sortBy: 'opportunity_desc' })
              }
            >
              Buka semua di daftar
            </button>
          )}
        </div>

        {personalMajorInput.trim() && catalogLoading && catalogItems.length === 0 && (
          <div className="fi-loading-inline" role="status">
            Sedang memuat daftar formasi untuk menghitung ringkasan jurusanmu.
          </div>
        )}

        {personalReport && (
          <div className="fi-personal-result">
            {personalReport.matchedFormations === 0 ? (
              <div className="fi-empty-note">
                Belum ada formasi pada {insights.eventName} yang cocok dengan &ldquo;{personalReport.query}&rdquo;.
                Coba kata kunci lebih singkat, misalnya Akuntansi atau Informatika.
              </div>
            ) : (
              <>
                <div className="fi-personal-kpis">
                  <div>
                    <span>Formasi cocok</span>
                    <strong className="fi-num">{formatCompactId(personalReport.matchedFormations)}</strong>
                  </div>
                  <div>
                    <span>Total kursi</span>
                    <strong className="fi-num">{formatCompactId(personalReport.totalQuota)}</strong>
                  </div>
                  <div>
                    <span>Rerata pesaing</span>
                    <strong className="fi-num">{formatDecimalId(personalReport.avgCompetingMajors, 1)} jurusan</strong>
                  </div>
                  <div>
                    <span>Rerata skor</span>
                    <strong className="fi-num fi-ink-blue">
                      {formatDecimalId(personalReport.avgOpportunityScore, 1)} / 100
                    </strong>
                  </div>
                  <div className="fi-span-mobile-full">
                    <span>Kisaran gaji</span>
                    <strong className="fi-num">
                      {personalReport.salaryMin || personalReport.salaryMax
                        ? `${formatMillionsRupiah(personalReport.salaryMin)} s.d. ${formatMillionsRupiah(personalReport.salaryMax)}`
                        : 'Belum dicantumkan'}
                    </strong>
                  </div>
                </div>

                <div className="fi-mini-tier-strip">
                  {(['PELUANG_TINGGI', 'SEDANG', 'KETAT', 'SANGAT_KETAT'] as OpportunityTier[]).map(
                    (tier) => {
                      const cnt = personalReport.tierCounts[tier];
                      const pct = Math.round((cnt / personalReport.matchedFormations) * 100);
                      const meta = OPPORTUNITY_TIER_META[tier];
                      if (cnt === 0) return null;
                      return (
                        <button
                          key={tier}
                          type="button"
                          className="fi-mini-tier-chip"
                          style={{ borderColor: meta.color, background: meta.softBg, color: meta.color }}
                          onClick={() =>
                            onDrillDown({
                              query: personalReport.query,
                              opportunityTier: tier,
                              sortBy: 'opportunity_desc',
                            })
                          }
                        >
                          <span className="fi-tier-dot" style={{ background: meta.color }} aria-hidden="true" />
                          <span>
                            {meta.label}: <strong className="fi-num">{formatCompactId(cnt)}</strong> ({pct}%)
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>

                {personalReport.topRecommendations.length > 0 && (
                  <div className="fi-top3-wrap">
                    <div className="fi-sublabel">
                      Tiga pilihan dengan skor peluang tertinggi untuk {personalReport.query}
                    </div>
                    <div className="fi-top3-grid">
                      {personalReport.topRecommendations.map((rec) => {
                        const tMeta = OPPORTUNITY_TIER_META[rec.opportunityTier];
                        return (
                          <div key={rec.id} className="fi-top3-card">
                            <div className="fi-top3-head">
                              <span className={`tag ${tMeta.tagClass}`}>
                                {tMeta.label}, skor {rec.opportunityScore}
                              </span>
                              <span className="fi-num fi-top3-quota">{formatCompactId(rec.alokasi)} kursi</span>
                            </div>
                            <div className="fi-top3-title">{rec.jabatan}</div>
                            <div className="fi-top3-agency">{rec.instansi}</div>
                            <div className="fi-top3-meta fi-num">
                              <span>{rec.competingMajorsCount} jurusan pesaing</span>
                              <span aria-hidden="true">·</span>
                              <span>{formatMillionsRupiah(rec.gajiMax ?? rec.gajiMin)}</span>
                            </div>
                            <div className="fi-top3-actions">
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm fi-touch-btn"
                                onClick={() => onInspectFormationById(rec.id)}
                              >
                                Lihat rincian
                              </button>
                              <button
                                type="button"
                                className={`btn btn-sm fi-touch-btn ${bookmarkedIds.has(rec.id) ? 'btn-lime' : 'btn-ghost'}`}
                                onClick={() => onToggleBookmark(rec.id)}
                              >
                                {bookmarkedIds.has(rec.id) ? 'Tersimpan' : 'Simpan'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </section>

      {/* 2. Sebaran skor peluang nasional & status Submit BKN */}
      <section className="ledger-panel" aria-labelledby="fi-opp-heading">
        <div className="fi-section-head">
          <div>
            <h2 id="fi-opp-heading" className="fi-h2">
              Sebaran peluang nasional dan status Submit BKN
            </h2>
            <p className="fi-subtitle">
              Pilih salah satu kelompok untuk langsung menyaring daftar formasi.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm fi-touch-btn"
            aria-expanded={showFormula}
            onClick={() => setShowFormula((v) => !v)}
          >
            {showFormula ? 'Tutup cara hitung' : 'Cara hitung skor'}
          </button>
        </div>

        {showFormula && (
          <div className="fi-formula-box">
            <p style={{ margin: '0 0 8px', fontWeight: 600, color: 'var(--ink-primary)' }}>
              Skor 0 sampai 100 dihitung otomatis dari data BKN:
            </p>
            <ul>
              <li>Jumlah kursi: 1 kursi (-18), 2-3 kursi (-6), 4-10 kursi (+8), 11-50 kursi (+18), di atas 50 (+26).</li>
              <li>
                Jumlah jurusan yang boleh melamar: 1 jurusan (+18), 2-3 (+10), 4-6 (+2), 7-15 (-12), 16 atau lebih
                (-24). Makin spesifik jurusannya, makin sempit pesaingnya.
              </li>
              <li>
                Syarat penyaring: wajib STR (+10), jalur khusus seperti Papua, disabilitas, atau cumlaude (+14), serta
                syarat administrasi 4 dokumen atau lebih (+4).
              </li>
              <li>
                Kisaran gaji: gaji maksimum Rp 12 juta ke atas (-8) dan Rp 9 juta ke atas (-4) karena cenderung lebih
                banyak diminati pelamar.
              </li>
              <li>
                Pembaruan Submit BKN: begitu BKN membuka data jumlah pelamar per formasi, skor otomatis beralih memakai
                rasio pelamar dibagi kuota.
              </li>
            </ul>
          </div>
        )}

        <div className="fi-opportunity-layout">
          <div className="fi-donut-wrap">
            <svg
              viewBox="0 0 180 180"
              className="fi-donut-svg"
              role="img"
              aria-label={`Diagram lingkaran sebaran peluang dari ${formatCompactId(insights.kpis.totalFormations)} formasi`}
            >
              <circle cx="90" cy="90" r="66" fill="none" stroke="var(--bg-subtle)" strokeWidth="22" />
              {donutSegments.map((seg) => (
                <circle
                  key={seg.tier}
                  cx="90"
                  cy="90"
                  r="66"
                  fill="none"
                  stroke={seg.meta.color}
                  strokeWidth="22"
                  strokeDasharray={seg.dashArray}
                  strokeDashoffset={seg.dashOffset}
                  transform="rotate(-90 90 90)"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onDrillDown({ opportunityTier: seg.tier, sortBy: 'opportunity_desc' })}
                >
                  <title>
                    {seg.meta.label}: {formatCompactId(seg.count)} formasi ({formatDecimalId(seg.pct, 1)}%)
                  </title>
                </circle>
              ))}
              <text x="90" y="85" textAnchor="middle" className="fi-donut-total">
                {formatCompactId(insights.kpis.totalFormations)}
              </text>
              <text x="90" y="104" textAnchor="middle" className="fi-donut-caption">
                Total formasi
              </text>
            </svg>
          </div>

          <div className="fi-tier-grid">
            {insights.opportunityDistribution.map((item) => {
              const meta = OPPORTUNITY_TIER_META[item.tier];
              return (
                <button
                  key={item.tier}
                  type="button"
                  className="fi-tier-card"
                  onClick={() => onDrillDown({ opportunityTier: item.tier, sortBy: 'opportunity_desc' })}
                >
                  <div className="fi-tier-top">
                    <span className="fi-tier-dot" style={{ background: meta.color }} aria-hidden="true" />
                    <span className="fi-tier-name">{meta.label}</span>
                    <span className="fi-tier-pct fi-num" style={{ color: meta.color }}>
                      {formatDecimalId(item.pct, 1)}%
                    </span>
                  </div>
                  <div className="fi-tier-value fi-num">{formatCompactId(item.count)}</div>
                  <div className="fi-tier-sub fi-num">
                    {formatCompactId(item.quota)} kursi · skor {formatDecimalId(item.avgScore, 1)}
                  </div>
                </button>
              );
            })}

            <div className={`fi-tier-card fi-submit-bkn-card ${insights.submitBkn.available ? 'live' : 'pending'}`}>
              <div className="fi-tier-top">
                <span className="fi-tier-name">Submit BKN (pelamar)</span>
                <span className={`tag ${insights.submitBkn.available ? 'tag-pass' : 'tag-blue'}`}>
                  {insights.submitBkn.available ? 'Tersedia' : 'Menunggu BKN'}
                </span>
              </div>
              <div className="fi-tier-value fi-num">
                {insights.submitBkn.available
                  ? formatCompactId(insights.submitBkn.totalSubmitted)
                  : 'Belum dirilis'}
              </div>
              <div className="fi-tier-sub">
                {insights.submitBkn.available
                  ? `Data pelamar aktif pada ${formatCompactId(insights.submitBkn.coveredFormations)} formasi.`
                  : 'Portal publik BKN belum menayangkan jumlah pelamar. Angka akan terisi otomatis saat BKN merilisnya.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. Top 10 Jurusan + Instansi Teratas (5 teratas dulu di mobile) */}
      <div className="fi-two-col">
        <section className="ledger-panel" aria-labelledby="fi-majors-heading">
          <div className="fi-section-head">
            <div>
              <h2 id="fi-majors-heading" className="fi-h2">
                {showTop50Majors
                  ? `${Math.min(50, topMajors.length)} jurusan yang paling banyak dicari`
                  : '10 jurusan yang paling banyak dicari'}
              </h2>
              <p className="fi-subtitle">Klik salah satu jurusan untuk membuka daftar formasinya.</p>
            </div>
            <div className="segmented-group fi-seg-compact" role="tablist" aria-label="Urutkan jurusan">
              <button
                type="button"
                role="tab"
                aria-selected={majorMetric === 'formasi'}
                className={`segmented-btn ${majorMetric === 'formasi' ? 'active' : ''}`}
                onClick={() => setMajorMetric('formasi')}
              >
                Jumlah formasi
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={majorMetric === 'kebutuhan'}
                className={`segmented-btn ${majorMetric === 'kebutuhan' ? 'active' : ''}`}
                onClick={() => setMajorMetric('kebutuhan')}
              >
                Total kursi
              </button>
            </div>
          </div>

          {majorMetric === 'kebutuhan' && (
            <p className="fi-method-note">
              Satu formasi lintas jurusan dapat dilamar oleh beberapa prodi sekaligus. Bandingkan angka kursi dengan
              jumlah jurusan pesaing di baris bawahnya.
            </p>
          )}

          <div className={`fi-bar-list ${showTop50Majors ? 'fi-bar-list-expanded' : ''}`}>
            {topMajors.slice(0, showTop50Majors ? 50 : 10).map((m, idx) => {
              const val = majorMetric === 'formasi' ? m.formations : m.quota;
              const widthPct = Math.max(6, Math.round((val / maxMajorValue) * 100));
              const hideOnMobile = idx >= 5 && !showTop50Majors;
              return (
                <button
                  key={m.major}
                  type="button"
                  className={`fi-bar-row ${hideOnMobile ? 'fi-mobile-collapsed' : ''}`}
                  onClick={() => onDrillDown({ query: m.major, sortBy: 'opportunity_desc' })}
                >
                  <div className="fi-bar-row-top">
                    <span className="fi-bar-rank fi-num">{idx + 1}.</span>
                    <span className="fi-bar-label">{m.major}</span>
                    <span className="fi-bar-metric fi-num">
                      {formatCompactId(val)} {majorMetric === 'formasi' ? 'formasi' : 'kursi'}
                    </span>
                  </div>
                  <div className="fi-bar-track">
                    <div
                      className="fi-bar-fill"
                      style={{
                        width: `${widthPct}%`,
                        background: idx === 0 ? 'var(--brand-blue-btn)' : 'rgba(0, 116, 217, 0.52)',
                      }}
                    />
                  </div>
                  <div className="fi-bar-sub fi-num">
                    <span>
                      {majorMetric === 'formasi'
                        ? `${formatCompactId(m.quota)} kursi`
                        : `${formatCompactId(m.formations)} formasi`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>rerata {formatDecimalId(m.avgCompetingMajors, 1)} jurusan pesaing</span>
                    {m.avgSalaryMax && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>maks {formatMillionsRupiah(m.avgSalaryMax)}</span>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {topMajors.length > 5 && (
            <button
              type="button"
              aria-expanded={showTop50Majors}
              className={`btn btn-ghost btn-sm fi-touch-btn ${
                topMajors.length > 10 ? 'fi-expand-btn' : 'fi-mobile-expand-btn'
              }`}
              onClick={() => setShowTop50Majors((v) => !v)}
            >
              {showTop50Majors
                ? 'Tampilkan lebih ringkas'
                : `Lihat lebih banyak (Top ${Math.min(50, topMajors.length)})`}
            </button>
          )}
        </section>

        <section className="ledger-panel" aria-labelledby="fi-agencies-heading">
          <div className="fi-section-head">
            <div>
              <h2 id="fi-agencies-heading" className="fi-h2">
                {agencyMetric === 'quota' ? 'Instansi dengan kursi terbanyak' : 'Instansi dengan kisaran gaji tertinggi'}
              </h2>
              <p className="fi-subtitle">Klik nama instansi untuk menyaring formasi dari instansi tersebut.</p>
            </div>
            <div className="segmented-group fi-seg-compact" role="tablist" aria-label="Urutkan instansi">
              <button
                type="button"
                role="tab"
                aria-selected={agencyMetric === 'quota'}
                className={`segmented-btn ${agencyMetric === 'quota' ? 'active' : ''}`}
                onClick={() => setAgencyMetric('quota')}
              >
                Kursi terbanyak
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={agencyMetric === 'salary'}
                className={`segmented-btn ${agencyMetric === 'salary' ? 'active' : ''}`}
                onClick={() => setAgencyMetric('salary')}
              >
                Gaji tertinggi
              </button>
            </div>
          </div>

          {insights.topAgenciesByQuota[0] && agencyMetric === 'quota' && (
            <p className="fi-method-note">
              {insights.topAgenciesByQuota[0].instansi} menampung{' '}
              {formatDecimalId(insights.topAgenciesByQuota[0].shareQuotaPct, 1)}% dari seluruh kursi (
              {formatCompactId(insights.topAgenciesByQuota[0].quota)} kebutuhan) pada seleksi ini.
            </p>
          )}

          <div className="fi-bar-list">
            {topAgencies.slice(0, 10).map((ag, idx) => {
              const val = agencyMetric === 'quota' ? ag.quota : ag.avgSalaryMax ?? 0;
              const widthPct = Math.max(8, Math.round((val / maxAgencyValue) * 100));
              const hideOnMobile = idx >= 5 && !showAllAgenciesMobile;
              return (
                <button
                  key={ag.instansi}
                  type="button"
                  className={`fi-bar-row ${hideOnMobile ? 'fi-mobile-collapsed' : ''}`}
                  onClick={() =>
                    onDrillDown({
                      agency: ag.instansi,
                      sortBy: agencyMetric === 'salary' ? 'salary_desc' : 'quota_desc',
                    })
                  }
                >
                  <div className="fi-bar-row-top">
                    <span className="fi-bar-rank fi-num">{idx + 1}.</span>
                    <span className="fi-bar-label">{ag.instansi}</span>
                    <span className="fi-bar-metric fi-num">
                      {agencyMetric === 'quota'
                        ? `${formatCompactId(ag.quota)} kursi (${formatDecimalId(ag.shareQuotaPct, 1)}%)`
                        : formatMillionsRupiah(ag.avgSalaryMax)}
                    </span>
                  </div>
                  <div className="fi-bar-track">
                    <div
                      className="fi-bar-fill"
                      style={{
                        width: `${widthPct}%`,
                        background:
                          agencyMetric === 'salary'
                            ? idx === 0
                              ? '#047857'
                              : 'rgba(4, 120, 87, 0.55)'
                            : idx === 0
                              ? 'var(--brand-blue-btn)'
                              : 'rgba(0, 116, 217, 0.52)',
                      }}
                    />
                  </div>
                  <div className="fi-bar-sub fi-num">
                    <span>{formatCompactId(ag.formations)} formasi</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {agencyMetric === 'quota'
                        ? `rerata maks ${formatMillionsRupiah(ag.avgSalaryMax)}`
                        : `min ${formatMillionsRupiah(ag.avgSalaryMin)}, tertinggi ${formatMillionsRupiah(ag.maxSalary)}`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {topAgencies.length > 5 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm fi-touch-btn fi-mobile-expand-btn"
              onClick={() => setShowAllAgenciesMobile((v) => !v)}
            >
              {showAllAgenciesMobile ? 'Tampilkan 5 teratas' : `Lihat semua (${Math.min(10, topAgencies.length)})`}
            </button>
          )}
        </section>
      </div>

      {/* 5. Pilihan strategis: formasi layak dilirik vs perlu diwaspadai */}
      <section className="ledger-panel fi-radar-panel" aria-labelledby="fi-radar-heading">
        <div className="fi-section-head">
          <div>
            <h2 id="fi-radar-heading" className="fi-h2">
              {radarTab === 'gems'
                ? `Formasi layak dilirik (${formatCompactId(insights.hiddenGems.totalCount)})`
                : `Formasi dengan persaingan lintas jurusan (${formatCompactId(insights.competitionTraps.totalCount)})`}
            </h2>
            <p className="fi-subtitle">
              {radarTab === 'gems'
                ? 'Jalur umum dengan minimal 5 kursi, maksimal 5 jurusan pesaing, dan kisaran gaji kompetitif.'
                : `Jalur umum dengan 1 sampai 3 kursi yang dapat dilamar 20 hingga ${insights.competitionTraps.maxCompetingMajors} jurusan sekaligus.`}
            </p>
          </div>
          <div className="segmented-group fi-seg-compact" role="tablist" aria-label="Kategori sorotan formasi">
            <button
              type="button"
              role="tab"
              aria-selected={radarTab === 'gems'}
              className={`segmented-btn ${radarTab === 'gems' ? 'active' : ''}`}
              onClick={() => {
                setRadarTab('gems');
                setShowAllRadarMobile(false);
              }}
            >
              Layak dilirik ({formatCompactId(insights.hiddenGems.totalCount)})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={radarTab === 'traps'}
              className={`segmented-btn ${radarTab === 'traps' ? 'active' : ''}`}
              onClick={() => {
                setRadarTab('traps');
                setShowAllRadarMobile(false);
              }}
            >
              Perlu waspada ({formatCompactId(insights.competitionTraps.totalCount)})
            </button>
          </div>
        </div>

        {radarTab === 'gems' && availableGemLevels.length > 1 && (
          <div className="fi-level-pills" role="group" aria-label="Saring jenjang pendidikan">
            <span className="fi-quick-label">Jenjang</span>
            {availableGemLevels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                aria-pressed={gemLevel === lvl}
                className={`fi-pill-chip ${gemLevel === lvl ? 'active' : ''}`}
                onClick={() => {
                  setGemLevel(lvl);
                  setShowAllRadarMobile(false);
                }}
              >
                {lvl === 'ALL' ? 'Semua' : lvl}
              </button>
            ))}
          </div>
        )}

        {(() => {
          const radarRows = radarTab === 'gems' ? activeGemRows : insights.competitionTraps.items;
          if (radarRows.length === 0) {
            return (
              <div className="fi-empty-note">
                Belum ada formasi yang memenuhi kriteria pada jenjang ini. Coba pilih jenjang lain di atas.
              </div>
            );
          }
          return (
            <>
              <div className="fi-spotlight-grid">
                {radarRows.map((row, idx) => {
                  const tMeta = OPPORTUNITY_TIER_META[row.opportunityTier];
                  const hideOnMobile = idx >= 4 && !showAllRadarMobile;
                  return (
                    <article
                      key={row.id}
                      className={`fi-spotlight-card ${hideOnMobile ? 'fi-mobile-collapsed' : ''}`}
                    >
                      <div className="fi-spotlight-badges">
                        <span className={`tag ${tMeta.tagClass}`}>
                          {tMeta.label} · {row.opportunityScore}
                        </span>
                        <span className="tag">{row.jenjang}</span>
                        {row.butuhStr && <span className="tag tag-blue">Wajib STR</span>}
                      </div>
                      <div className="fi-spotlight-head">
                        <h3 className="fi-spotlight-title">{row.jabatan}</h3>
                        <div className="fi-spotlight-agency">{row.instansi}</div>
                      </div>
                      <div className="fi-spotlight-metrics fi-num">
                        <div className="fi-spotlight-metric">
                          <span>Alokasi</span>
                          <strong>{formatCompactId(row.alokasi)} kursi</strong>
                        </div>
                        <div className="fi-spotlight-metric">
                          <span>Pesaing</span>
                          <strong
                            style={{
                              color:
                                row.competingMajorsCount >= 20
                                  ? 'var(--status-err)'
                                  : row.competingMajorsCount <= 3
                                    ? 'var(--status-pass)'
                                    : 'var(--ink-primary)',
                            }}
                          >
                            {row.competingMajorsCount} jurusan
                          </strong>
                        </div>
                        <div className="fi-spotlight-metric">
                          <span>Gaji maks</span>
                          <strong>{formatMillionsRupiah(row.gajiMax ?? row.gajiMin)}</strong>
                        </div>
                      </div>
                      <div className="fi-spotlight-actions">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm fi-touch-btn fi-spotlight-btn-detail"
                          onClick={() => onInspectFormationById(row.id, row)}
                        >
                          Lihat rincian
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm fi-touch-btn fi-spotlight-btn-save ${
                            bookmarkedIds.has(row.id) ? 'btn-lime' : 'btn-ghost'
                          }`}
                          onClick={() => onToggleBookmark(row.id)}
                        >
                          {bookmarkedIds.has(row.id) ? 'Tersimpan' : 'Simpan'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
              {radarRows.length > 4 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm fi-touch-btn fi-mobile-expand-btn"
                  onClick={() => setShowAllRadarMobile((v) => !v)}
                >
                  {showAllRadarMobile
                    ? 'Tampilkan lebih ringkas'
                    : `Lihat semua (${radarRows.length})`}
                </button>
              )}
            </>
          );
        })()}
      </section>

      {/* 6 & 7. Gaji per jenjang + Sebaran ukuran kuota dan syarat khusus */}
      <div className="fi-two-col">
        <section className="ledger-panel" aria-labelledby="fi-salary-heading">
          <div className="fi-section-head">
            <div>
              <h2 id="fi-salary-heading" className="fi-h2">
                Kisaran gaji rata-rata tiap jenjang
              </h2>
              <p className="fi-subtitle">
                Dari rata-rata batas bawah ke batas atas. Klik jenjang untuk melihat daftar formasinya.
              </p>
            </div>
          </div>

          <div className="fi-dumbbell-list">
            {insights.educationSalaryStats.map((ed) => {
              const leftPct = ed.avgSalaryMin
                ? Math.min(92, Math.round((ed.avgSalaryMin / maxEduSalary) * 100))
                : 0;
              const rightPct = ed.avgSalaryMax
                ? Math.min(100, Math.round((ed.avgSalaryMax / maxEduSalary) * 100))
                : leftPct;
              return (
                <button
                  key={ed.jenjang}
                  type="button"
                  className="fi-dumbbell-row"
                  onClick={() => onDrillDown({ educationLevel: ed.jenjang, sortBy: 'salary_desc' })}
                >
                  <div className="fi-dumbbell-head">
                    <span className="fi-dumbbell-edu">{ed.jenjang}</span>
                    <span className="fi-dumbbell-counts fi-num">
                      {formatCompactId(ed.formations)} formasi · {formatCompactId(ed.quota)} kursi
                    </span>
                  </div>
                  <div className="fi-dumbbell-track" aria-hidden="true">
                    <div
                      className="fi-dumbbell-range"
                      style={{
                        left: `${leftPct}%`,
                        width: `${Math.max(4, rightPct - leftPct)}%`,
                      }}
                    />
                    <span className="fi-dumbbell-dot min" style={{ left: `${leftPct}%` }} />
                    <span className="fi-dumbbell-dot max" style={{ left: `${rightPct}%` }} />
                  </div>
                  <div className="fi-dumbbell-foot fi-num">
                    <span>Rerata min {formatMillionsRupiah(ed.avgSalaryMin)}</span>
                    <span>Rerata maks {formatMillionsRupiah(ed.avgSalaryMax)}</span>
                    <span>Tertinggi {formatMillionsRupiah(ed.maxSalary)}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="ledger-panel" aria-labelledby="fi-quota-heading">
          <div className="fi-section-head">
            <div>
              <h2 id="fi-quota-heading" className="fi-h2">
                Sebaran ukuran kuota dan syarat khusus
              </h2>
              <p className="fi-subtitle">
                Membandingkan banyaknya formasi satu kursi dengan formasi berkuota besar.
              </p>
            </div>
          </div>

          {singleSeatBucket && megaSeatBucket && (
            <p className="fi-method-note">
              Sebanyak {formatDecimalId(singleSeatBucket.pctFormations, 1)}% formasi (
              {formatCompactId(singleSeatBucket.formations)} formasi) hanya membuka 1 kursi, sehingga maksimal 3 peserta
              yang masuk SKB. Sebaliknya, {formatDecimalId(megaSeatBucket.pctFormations, 1)}% formasi berkuota di atas
              50 kursi menampung {formatDecimalId(megaSeatBucket.pctQuota, 1)}% total kebutuhan.
            </p>
          )}

          <div className="fi-quota-list">
            {insights.quotaBuckets.map((qb) => (
              <div key={qb.bucket} className="fi-quota-row">
                <div className="fi-quota-head">
                  <span className="fi-quota-label">{qb.label}</span>
                  <span className="fi-num fi-quota-nums">
                    {formatCompactId(qb.formations)} formasi ({formatDecimalId(qb.pctFormations, 1)}%) ·{' '}
                    {formatCompactId(qb.quota)} kursi ({formatDecimalId(qb.pctQuota, 1)}%)
                  </span>
                </div>
                <div className="fi-quota-dual-bars">
                  <div className="fi-bar-track sm" title="Porsi jumlah formasi">
                    <div
                      className="fi-bar-fill"
                      style={{ width: `${Math.max(2, qb.pctFormations)}%`, background: 'var(--brand-blue-btn)' }}
                    />
                  </div>
                  <div className="fi-bar-track sm" title="Porsi total kursi">
                    <div
                      className="fi-bar-fill"
                      style={{ width: `${Math.max(2, qb.pctQuota)}%`, background: '#047857' }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <div className="fi-legend-inline">
              <span>
                <i style={{ background: 'var(--brand-blue-btn)' }} aria-hidden="true" /> Porsi jumlah formasi
              </span>
              <span>
                <i style={{ background: '#047857' }} aria-hidden="true" /> Porsi total kursi
              </span>
            </div>
          </div>

          <div className="fi-barrier-grid">
            <button
              type="button"
              className="fi-barrier-tile"
              onClick={() => onDrillDown({ butuhStrOnly: true })}
            >
              <span>Wajib STR</span>
              <strong className="fi-num">{formatCompactId(insights.barriers.butuhStrCount)}</strong>
            </button>
            <button
              type="button"
              className="fi-barrier-tile"
              onClick={() => onDrillDown({ disabilityOnly: true })}
            >
              <span>Ramah disabilitas</span>
              <strong className="fi-num">{formatCompactId(insights.barriers.disabilitasFriendlyCount)}</strong>
            </button>
            <button
              type="button"
              className="fi-barrier-tile"
              onClick={() => onDrillDown({ sortBy: 'age_desc' })}
            >
              <span>Usia di atas 35 thn</span>
              <strong className="fi-num">{formatCompactId(insights.barriers.ageOver35Count)}</strong>
            </button>
            {insights.formationTypes
              .filter((ft) => ft.name !== 'UMUM')
              .slice(0, 3)
              .map((ft) => (
                <button
                  key={ft.name}
                  type="button"
                  className="fi-barrier-tile"
                  onClick={() => onDrillDown({ formationType: ft.name })}
                >
                  <span>{ft.name}</span>
                  <strong className="fi-num">{formatCompactId(ft.formations)}</strong>
                </button>
              ))}
          </div>
        </section>
      </div>

      {/* 8. Top 10 / Top 50 jabatan dengan kursi terbanyak */}
      <section className="ledger-panel fi-jobs-panel" aria-labelledby="fi-jobs-heading">
        <div className="fi-section-head">
          <div>
            <h2 id="fi-jobs-heading" className="fi-h2">
              {showTop50Jobs
                ? `${Math.min(50, insights.topJobsByQuota.length)} jabatan dengan kursi terbanyak`
                : '10 jabatan dengan kursi terbanyak'}
            </h2>
            <p className="fi-subtitle">Klik jabatan untuk melihat penempatan dan syarat lengkapnya.</p>
          </div>
        </div>
        <div className={`fi-jobs-grid ${showTop50Jobs ? 'fi-jobs-grid-expanded' : ''}`}>
          {insights.topJobsByQuota.slice(0, showTop50Jobs ? 50 : 10).map((jb, idx) => {
            const hideOnMobile = idx >= 5 && !showTop50Jobs;
            return (
              <button
                key={jb.jabatan}
                type="button"
                className={`fi-job-card ${hideOnMobile ? 'fi-mobile-collapsed' : ''}`}
                onClick={() => onDrillDown({ query: jb.jabatan, sortBy: 'quota_desc' })}
              >
                <div className="fi-job-top">
                  <span className="fi-bar-rank fi-num">{idx + 1}.</span>
                  <span className="fi-job-quota fi-num">{formatCompactId(jb.quota)} kursi</span>
                </div>
                <div className="fi-job-title">{jb.jabatan}</div>
                <div className="fi-job-meta">
                  {jb.topAgency} · {formatCompactId(jb.formations)} titik · {formatRupiahShort(jb.avgSalaryMax)}
                </div>
              </button>
            );
          })}
        </div>
        {insights.topJobsByQuota.length > 5 && (
          <button
            type="button"
            aria-expanded={showTop50Jobs}
            className={`btn btn-ghost btn-sm fi-touch-btn ${
              insights.topJobsByQuota.length > 10 ? 'fi-expand-btn' : 'fi-mobile-expand-btn'
            }`}
            onClick={() => setShowTop50Jobs((v) => !v)}
          >
            {showTop50Jobs
              ? 'Tampilkan lebih ringkas'
              : `Lihat lebih banyak (Top ${Math.min(50, insights.topJobsByQuota.length)})`}
          </button>
        )}
      </section>
    </div>
  );
}
