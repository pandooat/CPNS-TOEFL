import type { CloudflareEnv } from '../../_lib/env';

interface StageItem {
  step: number;
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  detail: string;
}

const STAGES_2026: StageItem[] = [
  { step: 1, id: 'pengumuman-lowongan', title: 'Pengumuman Lowongan CPNS 2026', startDate: '2026-11-25', endDate: '2026-12-09', detail: 'Rilis resmi rincian formasi, kualifikasi pendidikan, dan persyaratan khusus di sscasn.bkn.go.id.' },
  { step: 2, id: 'pendaftaran', title: 'Pendaftaran Seleksi SSCASN 2026', startDate: '2026-11-27', endDate: '2026-12-21', detail: 'Pembuatan akun SSCASN, pemilihan formasi, unggah dokumen, dan finalisasi resume.' },
  { step: 3, id: 'pengumuman-administrasi', title: 'Pengumuman Hasil Seleksi Administrasi', startDate: '2027-01-05', endDate: '2027-01-08', detail: 'Pengumuman status Memenuhi Syarat (MS) atau Tidak Memenuhi Syarat (TMS).' },
  { step: 4, id: 'masa-sanggah-administrasi', title: 'Masa Sanggah Administrasi', startDate: '2027-01-09', endDate: '2027-01-11', detail: 'Periode pengajuan sanggahan hasil verifikasi administrasi.' },
  { step: 5, id: 'pasca-sanggah-administrasi', title: 'Pengumuman Pasca Sanggah Administrasi', startDate: '2027-01-14', endDate: '2027-01-16', detail: 'Penetapan daftar final peserta lulus seleksi administrasi.' },
  { step: 6, id: 'pengumuman-jadwal-skd', title: 'Pengumuman Jadwal SKD/Selkom', startDate: '2027-01-27', endDate: '2027-02-01', detail: 'Rilis titik lokasi ujian dan pembagian sesi harian CAT BKN.' },
  { step: 7, id: 'pelaksanaan-skd', title: 'Pelaksanaan SKD CAT BKN 2026', startDate: '2027-02-02', endDate: '2027-02-21', detail: 'Ujian CAT BKN 110 soal dalam 100 menit (TWK PG 65, TIU PG 80, TKP PG 166).' },
  { step: 8, id: 'pengumuman-hasil-skd', title: 'Pengumuman Hasil SKD/Selkom', startDate: '2027-03-01', endDate: '2027-03-07', detail: 'Rilis peringkat nilai SKD dan peserta lolos ke tahap SKB.' },
  { step: 9, id: 'pengumuman-jadwal-skb', title: 'Pengumuman Jadwal SKB/SKT/SKTT', startDate: '2027-03-24', endDate: '2027-03-29', detail: 'Pengumuman titik lokasi dan pembagian sesi SKB.' },
  { step: 10, id: 'pelaksanaan-skb-cat', title: 'Pelaksanaan SKB CAT BKN', startDate: '2027-03-30', endDate: '2027-04-06', detail: 'Ujian SKB berbasis CAT BKN (bobot 60% nilai akhir).' },
  { step: 11, id: 'pelaksanaan-skb-tambahan', title: 'Pelaksanaan SKB Tambahan Non-CAT', startDate: '2027-04-03', endDate: '2027-04-12', detail: 'Psikotes, wawancara, bahasa asing, praktik kerja, atau kesamaptaan.' },
  { step: 12, id: 'pengumuman-pra-sanggah-akhir', title: 'Pengumuman Pra Sanggah Integrasi Akhir', startDate: '2027-04-15', endDate: '2027-04-20', detail: 'Pengumuman hasil integrasi nilai SKD (40%) + SKB (60%).' },
  { step: 13, id: 'masa-sanggah-akhir', title: 'Masa Sanggah Hasil Integrasi Akhir', startDate: '2027-04-21', endDate: '2027-04-23', detail: 'Periode pengajuan sanggah nilai akhir di portal SSCASN.' },
  { step: 14, id: 'pengumuman-pasca-sanggah-akhir', title: 'Pengumuman Pasca Sanggah Integrasi Akhir', startDate: '2027-04-29', endDate: '2027-05-02', detail: 'Penetapan kelulusan final CPNS 2026.' },
  { step: 15, id: 'pengisian-drh', title: 'Pengisian DRH & Pemberkasan NIP', startDate: '2027-05-03', endDate: '2027-05-17', detail: 'Pengisian Daftar Riwayat Hidup (DRH) dan unggah berkas usul NIP.' },
];

function escapeIcs(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function addOneDay(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}${mm}${dd}`;
}

export const onRequestGet: PagesFunction<CloudflareEnv> = async (context) => {
  const url = new URL(context.request.url);
  const stageFilter = url.searchParams.get('stage')?.trim();
  const list = stageFilter
    ? STAGES_2026.filter((s) => s.id === stageFilter || String(s.step) === stageFilter)
    : STAGES_2026;
  const targets = list.length > 0 ? list : STAGES_2026;

  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LokaUji 2026//Jadwal CPNS SSCASN//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Jadwal Resmi CPNS 2026 (LokaUji)',
    'X-WR-TIMEZONE:Asia/Jakarta',
  ];

  for (const s of targets) {
    const dtStart = s.startDate.replace(/-/g, '');
    const dtEnd = addOneDay(s.endDate);
    lines.push(
      'BEGIN:VEVENT',
      `UID:lokauji-cpns2026-${s.step}-${s.id}@cpnstoefl.pages.dev`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      `SUMMARY:${escapeIcs(`[CPNS 2026] Tahap ${s.step}/15: ${s.title}`)}`,
      `DESCRIPTION:${escapeIcs(`${s.detail}\n\nPortal Resmi: https://sscasn.bkn.go.id/\nLatihan CAT & TOEFL: https://cpnstoefl.pages.dev/`)}`,
      'LOCATION:Portal SSCASN BKN (https://sscasn.bkn.go.id/)',
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');

  return new Response(lines.join('\r\n') + '\r\n', {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="jadwal-cpns-2026-lokauji.ics"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
