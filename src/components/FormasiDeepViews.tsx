import { useMemo, useState } from 'react';
import {
  buildAgencyExtraRequirements,
  buildAgencyMatrix,
  buildProvinceSeatStats,
  formatCompactId,
  formatDecimalId,
} from '../utils/formasiInsightsEngine';
import type { SscasnFormationRecord } from '../utils/sscasnFormationLoader';
import type { InsightDrillDownParams } from './FormasiInsightsPanel';

interface DeepViewSharedProps {
  catalogItems: SscasnFormationRecord[];
  catalogLoading: boolean;
  onDrillDown: (params: InsightDrillDownParams) => void;
}

export function RekapInstansiPanel({ catalogItems, catalogLoading, onDrillDown }: DeepViewSharedProps) {
  const [searchAgency, setSearchAgency] = useState('');
  const matrix = useMemo(() => buildAgencyMatrix(catalogItems), [catalogItems]);

  const filtered = useMemo(() => {
    const q = searchAgency.trim().toLowerCase();
    if (!q) return matrix;
    return matrix.filter((r) => r.instansi.toLowerCase().includes(q));
  }, [matrix, searchAgency]);

  const totals = useMemo(() => {
    return filtered.reduce(
      (acc, r) => ({
        formations: acc.formations + r.formations,
        totalQuota: acc.totalQuota + r.totalQuota,
        umum: acc.umum + r.pathways.umum,
        cumlaude: acc.cumlaude + r.pathways.cumlaude,
        disabilitas: acc.disabilitas + r.pathways.disabilitas,
        papua: acc.papua + r.pathways.papua,
        slta: acc.slta + r.levels.slta,
        d3: acc.d3 + r.levels.d3,
        s1: acc.s1 + r.levels.s1,
        profesi: acc.profesi + r.levels.profesi,
        s2: acc.s2 + r.levels.s2,
        s3: acc.s3 + r.levels.s3,
      }),
      {
        formations: 0,
        totalQuota: 0,
        umum: 0,
        cumlaude: 0,
        disabilitas: 0,
        papua: 0,
        slta: 0,
        d3: 0,
        s1: 0,
        profesi: 0,
        s2: 0,
        s3: 0,
      }
    );
  }, [filtered]);

  const fmtCell = (n: number) => (n > 0 ? formatCompactId(n) : '–');

  return (
    <section className="ledger-panel" aria-labelledby="fi-matrix-heading">
      <div className="fi-section-head">
        <div>
          <h2 id="fi-matrix-heading" className="fi-h2">
            Rekap formasi per instansi ({formatCompactId(matrix.length)})
          </h2>
          <p className="fi-subtitle">
            Rincian total kursi berdasarkan jalur kebutuhan dan jenjang pendidikan. Klik instansi untuk melihat daftar
            formasinya.
          </p>
        </div>
        <div className="fi-deep-search-wrap">
          <label htmlFor="fi-matrix-search" className="fi-sr-only">
            Cari nama instansi
          </label>
          <input
            id="fi-matrix-search"
            type="search"
            className="form-input fi-deep-search"
            placeholder="Cari instansi..."
            value={searchAgency}
            onChange={(e) => setSearchAgency(e.target.value)}
          />
        </div>
      </div>

      {catalogLoading && catalogItems.length === 0 ? (
        <div className="fi-loading-inline" role="status">
          Sedang menyiapkan matriks instansi dari data resmi BKN.
        </div>
      ) : filtered.length === 0 ? (
        <div className="fi-empty-note">Tidak ada instansi yang cocok dengan pencarian &ldquo;{searchAgency}&rdquo;.</div>
      ) : (
        <>
          {/* Desktop Clean Scrollable Table */}
          <div className="fi-matrix-table-wrap">
            <table className="fi-matrix-table fi-num">
              <thead>
                <tr>
                  <th className="fi-matrix-sticky">Instansi</th>
                  <th>Total kursi</th>
                  <th>Umum</th>
                  <th>Cumlaude</th>
                  <th>Disab.</th>
                  <th>Papua</th>
                  <th>SLTA</th>
                  <th>D-III</th>
                  <th>D-IV / S-1</th>
                  <th>Profesi</th>
                  <th>S-2</th>
                  <th>S-3</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr
                    key={row.instansi}
                    className="fi-matrix-row"
                    onClick={() => onDrillDown({ agency: row.instansi, sortBy: 'ratio_desc' })}
                  >
                    <td className="fi-matrix-sticky fi-matrix-agency-cell">
                      <button
                        type="button"
                        className="fi-matrix-agency-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDrillDown({ agency: row.instansi, sortBy: 'ratio_desc' });
                        }}
                      >
                        <strong>{row.instansi}</strong>
                        <span>{formatCompactId(row.formations)} formasi</span>
                      </button>
                    </td>
                    <td className="fi-matrix-strong">{formatCompactId(row.totalQuota)}</td>
                    <td>{fmtCell(row.pathways.umum)}</td>
                    <td>{fmtCell(row.pathways.cumlaude)}</td>
                    <td>{fmtCell(row.pathways.disabilitas)}</td>
                    <td>{fmtCell(row.pathways.papua)}</td>
                    <td>{fmtCell(row.levels.slta)}</td>
                    <td>{fmtCell(row.levels.d3)}</td>
                    <td>{fmtCell(row.levels.s1)}</td>
                    <td>{fmtCell(row.levels.profesi)}</td>
                    <td>{fmtCell(row.levels.s2)}</td>
                    <td>{fmtCell(row.levels.s3)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="fi-matrix-sticky">
                    <strong>Total ({filtered.length} instansi)</strong>
                  </td>
                  <td className="fi-matrix-strong">{formatCompactId(totals.totalQuota)}</td>
                  <td>{fmtCell(totals.umum)}</td>
                  <td>{fmtCell(totals.cumlaude)}</td>
                  <td>{fmtCell(totals.disabilitas)}</td>
                  <td>{fmtCell(totals.papua)}</td>
                  <td>{fmtCell(totals.slta)}</td>
                  <td>{fmtCell(totals.d3)}</td>
                  <td>{fmtCell(totals.s1)}</td>
                  <td>{fmtCell(totals.profesi)}</td>
                  <td>{fmtCell(totals.s2)}</td>
                  <td>{fmtCell(totals.s3)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Mobile Compact Agency Cards */}
          <div className="fi-matrix-mobile-list">
            {filtered.map((row) => {
              const levelPills = [
                { label: 'SLTA', val: row.levels.slta },
                { label: 'D-III', val: row.levels.d3 },
                { label: 'D-IV/S-1', val: row.levels.s1 },
                { label: 'Profesi', val: row.levels.profesi },
                { label: 'S-2', val: row.levels.s2 },
                { label: 'S-3', val: row.levels.s3 },
              ].filter((x) => x.val > 0);
              return (
                <button
                  key={row.instansi}
                  type="button"
                  className="fi-matrix-mobile-card"
                  onClick={() => onDrillDown({ agency: row.instansi, sortBy: 'ratio_desc' })}
                >
                  <div className="fi-matrix-mobile-top">
                    <strong>{row.instansi}</strong>
                    <span className="fi-matrix-mobile-quota fi-num">{formatCompactId(row.totalQuota)} kursi</span>
                  </div>
                  <div className="fi-matrix-mobile-path fi-num">
                    Umum {formatCompactId(row.pathways.umum)} · Cumlaude {formatCompactId(row.pathways.cumlaude)} ·
                    Disab. {formatCompactId(row.pathways.disabilitas)} · Papua {formatCompactId(row.pathways.papua)}
                  </div>
                  <div className="fi-matrix-mobile-levels fi-num">
                    {levelPills.map((lp) => (
                      <span key={lp.label} className="tag">
                        {lp.label}: {formatCompactId(lp.val)}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

export function KursiProvinsiPanel({ catalogItems, catalogLoading, onDrillDown }: DeepViewSharedProps) {
  const [provQuery, setProvQuery] = useState('');
  const [provAgency, setProvAgency] = useState('');
  const [showAllProvMobile, setShowAllProvMobile] = useState(false);

  const agencies = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of catalogItems) {
      map.set(item.instansi, (map.get(item.instansi) ?? 0) + item.alokasi);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
  }, [catalogItems]);

  const rows = useMemo(
    () => buildProvinceSeatStats(catalogItems, { query: provQuery, agency: provAgency }),
    [catalogItems, provQuery, provAgency]
  );

  const maxQuota = Math.max(1, ...rows.map((r) => r.quota));
  const totalSeats = rows.reduce((s, r) => s + r.quota, 0);

  return (
    <section className="ledger-panel" aria-labelledby="fi-prov-heading">
      <div className="fi-section-head">
        <div>
          <h2 id="fi-prov-heading" className="fi-h2">
            Sebaran kursi per provinsi dan wilayah
          </h2>
          <p className="fi-subtitle">
            Dipetakan dari lokasi penempatan unit kerja resmi BKN. Klik provinsi untuk membuka daftar formasinya.
          </p>
        </div>
        {(provQuery || provAgency) && (
          <button
            type="button"
            className="btn btn-ghost btn-sm fi-touch-btn"
            onClick={() => {
              setProvQuery('');
              setProvAgency('');
            }}
          >
            Reset
          </button>
        )}
      </div>

      <div className="fi-prov-filter-bar">
        <div className="fi-field">
          <label htmlFor="fi-prov-major">Jurusan atau jabatan (opsional)</label>
          <input
            id="fi-prov-major"
            type="search"
            className="form-input fi-select"
            placeholder="Contoh: Akuntansi atau Dokter"
            value={provQuery}
            onChange={(e) => setProvQuery(e.target.value)}
          />
        </div>
        <div className="fi-field">
          <label htmlFor="fi-prov-agency">Instansi (opsional)</label>
          <select
            id="fi-prov-agency"
            className="form-input fi-select"
            value={provAgency}
            onChange={(e) => setProvAgency(e.target.value)}
          >
            <option value="">Semua instansi ({agencies.length})</option>
            {agencies.map((ag) => (
              <option key={ag} value={ag}>
                {ag}
              </option>
            ))}
          </select>
        </div>
      </div>

      {catalogLoading && catalogItems.length === 0 ? (
        <div className="fi-loading-inline" role="status">
          Sedang memetakan lokasi penempatan dari data BKN.
        </div>
      ) : rows.length === 0 ? (
        <div className="fi-empty-note">
          Belum ada penempatan yang cocok dengan kombinasi jurusan dan instansi tersebut.
        </div>
      ) : (
        <>
          <div className="fi-prov-summary fi-num">
            Total <strong>{formatCompactId(totalSeats)} kursi</strong> tersebar pada{' '}
            <strong>{rows.length} provinsi dan kelompok wilayah</strong>.
          </div>

          <div className="fi-prov-grid">
            {rows.map((row, idx) => {
              const pctWidth = Math.max(4, Math.round((row.quota / maxQuota) * 100));
              const hideOnMobile = idx >= 10 && !showAllProvMobile;
              return (
                <button
                  key={row.province}
                  type="button"
                  className={`fi-prov-card ${hideOnMobile ? 'fi-mobile-collapsed' : ''}`}
                  onClick={() =>
                    onDrillDown({
                      province: row.province,
                      query: provQuery.trim(),
                      agency: provAgency,
                      sortBy: 'quota_desc',
                    })
                  }
                >
                  <div className="fi-prov-top">
                    <span className="fi-prov-name">{row.province}</span>
                    <strong className="fi-prov-quota fi-num">{formatCompactId(row.quota)}</strong>
                  </div>
                  <div className="fi-bar-track sm">
                    <div
                      className="fi-bar-fill"
                      style={{
                        width: `${pctWidth}%`,
                        background: idx === 0 ? 'var(--brand-blue-btn)' : 'rgba(0, 116, 217, 0.55)',
                      }}
                    />
                  </div>
                  <div className="fi-prov-meta fi-num">
                    <span>
                      {formatCompactId(row.formations)} formasi ({formatDecimalId(row.sharePct, 1)}%)
                    </span>
                    <span className="fi-prov-top-ag">{row.topAgency}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {rows.length > 10 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm fi-touch-btn fi-mobile-expand-btn"
              onClick={() => setShowAllProvMobile((v) => !v)}
            >
              {showAllProvMobile ? 'Tampilkan 10 teratas' : `Lihat semua provinsi (${rows.length})`}
            </button>
          )}
        </>
      )}
    </section>
  );
}

export function SyaratEkstraPanel({ catalogItems, catalogLoading, onDrillDown }: DeepViewSharedProps) {
  const rows = useMemo(() => buildAgencyExtraRequirements(catalogItems), [catalogItems]);

  const stats = useMemo(() => {
    let standardOnlyAgencies = 0;
    let toeflFormations = 0;
    let strFormations = 0;
    let physicalOrSkckFormations = 0;
    for (const r of rows) {
      if (r.mandatoryTypeCount === 0) standardOnlyAgencies += 1;
      for (const item of r.extraItems) {
        if (item.optional) continue;
        if (item.key === 'toefl') toeflFormations += item.count;
        if (item.key === 'str') strFormations += item.count;
        if (item.key === 'bmi_height' || item.key === 'color_blind' || item.key === 'skck') {
          physicalOrSkckFormations += item.count;
        }
      }
    }
    return { standardOnlyAgencies, toeflFormations, strFormations, physicalOrSkckFormations };
  }, [rows]);

  return (
    <section className="ledger-panel" aria-labelledby="fi-extra-heading">
      <div className="fi-section-head">
        <div>
          <h2 id="fi-extra-heading" className="fi-h2">
            Deteksi syarat ekstra per instansi
          </h2>
          <p className="fi-subtitle">
            Dipindai otomatis dari dokumen persyaratan resmi BKN (di luar KTP, Ijazah, Transkrip, Akreditasi, dan Pas
            Foto). Diurutkan dari instansi dengan syarat ekstra paling sedikit.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm fi-touch-btn"
          onClick={() => onDrillDown({ noToeflOnly: true, sortBy: 'ratio_desc' })}
        >
          Lihat formasi tanpa TOEFL
        </button>
      </div>

      {catalogLoading && catalogItems.length === 0 ? (
        <div className="fi-loading-inline" role="status">
          Sedang memindai syarat administrasi dari seluruh formasi BKN.
        </div>
      ) : (
        <>
          <div className="fi-extra-kpis">
            <div className="fi-major-kpi-cell">
              <span>Hanya dokumen standar</span>
              <strong className="fi-num" style={{ color: 'var(--status-pass)' }}>
                {stats.standardOnlyAgencies} instansi
              </strong>
              <small>0 syarat ekstra wajib di portal BKN</small>
            </div>
            <div className="fi-major-kpi-cell">
              <span>Wajib TOEFL / IELTS</span>
              <strong className="fi-num">{formatCompactId(stats.toeflFormations)}</strong>
              <small>formasi mensyaratkan sertifikat</small>
            </div>
            <div className="fi-major-kpi-cell">
              <span>Wajib STR</span>
              <strong className="fi-num">{formatCompactId(stats.strFormations)}</strong>
              <small>jabatan tenaga kesehatan</small>
            </div>
            <div className="fi-major-kpi-cell">
              <span>BMI / Buta warna / SKCK</span>
              <strong className="fi-num">{formatCompactId(stats.physicalOrSkckFormations)}</strong>
              <small>deteksi syarat fisik &amp; SKCK</small>
            </div>
          </div>

          <div className="fi-extra-grid">
            {rows.map((row) => (
              <article key={row.instansi} className="fi-extra-card">
                <div className="fi-extra-card-head">
                  <div className="fi-extra-card-title-wrap">
                    <h3 className="fi-extra-agency">{row.instansi}</h3>
                    <span className="fi-extra-sub fi-num">
                      {formatCompactId(row.quota)} kursi · {formatCompactId(row.formations)} formasi
                    </span>
                  </div>
                  <span
                    className={`tag fi-num ${
                      row.mandatoryTypeCount === 0
                        ? 'tag-pass'
                        : row.mandatoryTypeCount <= 2
                          ? 'tag-blue'
                          : 'tag-warn'
                    }`}
                  >
                    {row.mandatoryTypeCount === 0
                      ? 'Standar saja'
                      : `${row.mandatoryTypeCount} syarat ekstra`}
                  </span>
                </div>

                {row.extraItems.length === 0 ? (
                  <p className="fi-extra-none">
                    Tidak ada dokumen ekstra khusus yang tercatat di berkas SSCASN BKN (cukup dokumen administrasi
                    standar). Tetap cek PDF pengumuman instansi untuk syarat SKB.
                  </p>
                ) : (
                  <div className="fi-extra-pills">
                    {row.extraItems.map((ex) => (
                      <span
                        key={ex.key}
                        className={`tag fi-num ${
                          ex.optional
                            ? ''
                            : ex.key === 'toefl' || ex.key === 'bmi_height'
                              ? 'tag-warn'
                              : 'tag-blue'
                        }`}
                      >
                        {ex.label} ({formatCompactId(ex.count)})
                      </span>
                    ))}
                  </div>
                )}

                <div className="fi-extra-foot">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm fi-touch-btn"
                    onClick={() => onDrillDown({ agency: row.instansi, sortBy: 'ratio_desc' })}
                  >
                    Lihat formasi instansi ini
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
