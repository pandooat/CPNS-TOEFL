export type TryoutTrackKey = 'SKD' | 'SKB' | 'TOEFL';

export interface UpcomingTryoutItem {
  id: string;
  track: TryoutTrackKey;
  sessionNumber: number;
  title: string;
  subtitle: string;
  questionCount: number;
  durationMin: number;
  releaseDateIso: string; // ISO string in WIB (+07:00)
  releaseLabel: string; // e.g. "Sen, 8 Des · 07.00 WIB"
  countdownLabel: string; // e.g. "4 hari lagi"
  badgeText: string; // e.g. "KepmenPANRB 2026"
}

export const TRYOUT_REMINDERS_STORAGE_KEY = 'lokauji_tryout_reminders_v1';

interface UpcomingTemplate {
  sessionNumber: number;
  daysOffset: number;
  title: string;
  subtitle: string;
  questionCount: number;
  durationMin: number;
  badgeText: string;
}

const UPCOMING_TEMPLATES: Record<TryoutTrackKey, UpcomingTemplate[]> = {
  SKD: [
    {
      sessionNumber: 6,
      daysOffset: 4,
      title: 'Tryout Akbar SKD CPNS 2026 · Sesi 6',
      subtitle: 'TWK 30 · TIU 35 · TKP 45 · Simulasi CAT BKN penuh HOTS+ & penalaran analitis',
      questionCount: 110,
      durationMin: 100,
      badgeText: 'KepmenPANRB 2026',
    },
    {
      sessionNumber: 7,
      daysOffset: 11,
      title: 'Tryout Akbar SKD CPNS 2026 · Sesi 7',
      subtitle: 'TWK 30 · TIU 35 · TKP 45 · Prediksi lanjutan matriks 3x3 & silogisme mendalam',
      questionCount: 110,
      durationMin: 100,
      badgeText: 'KepmenPANRB 2026',
    },
    {
      sessionNumber: 8,
      daysOffset: 18,
      title: 'Tryout Akbar SKD CPNS 2026 · Sesi 8',
      subtitle: 'TWK 30 · TIU 35 · TKP 45 · Prediksi final ambang batas 2026 + peringkat nasional',
      questionCount: 110,
      durationMin: 100,
      badgeText: 'KepmenPANRB 2026',
    },
  ],
  SKB: [
    {
      sessionNumber: 5,
      daysOffset: 6,
      title: 'Tryout Akbar SKB CPNS 2026 · Sesi 5',
      subtitle: 'Audit BPKP 45 · Keuangan Negara Kemenkeu 40 · CAATs 15',
      questionCount: 100,
      durationMin: 90,
      badgeText: 'Kisi-Kisi SKB 2026',
    },
    {
      sessionNumber: 6,
      daysOffset: 13,
      title: 'Tryout Akbar SKB CPNS 2026 · Sesi 6',
      subtitle: 'Studi kasus regulasi terbaru, akuntansi pemerintah & analisis data audit',
      questionCount: 100,
      durationMin: 90,
      badgeText: 'Kisi-Kisi SKB 2026',
    },
  ],
  TOEFL: [
    {
      sessionNumber: 5,
      daysOffset: 5,
      title: 'TOEFL ITP Prediction Akbar · Sesi 5',
      subtitle: 'Listening 20 · Structure 20 · Reading 20 · Konversi skala ETS 310–677',
      questionCount: 60,
      durationMin: 50,
      badgeText: 'Skala ETS 310–677',
    },
    {
      sessionNumber: 6,
      daysOffset: 12,
      title: 'TOEFL ITP Prediction Akbar · Sesi 6',
      subtitle: 'Paket akademik lanjutan + evaluasi CEFR & syarat instansi CPNS',
      questionCount: 60,
      durationMin: 50,
      badgeText: 'Skala ETS 310–677',
    },
  ],
};

const ID_DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const ID_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function formatCountdownLabel(releaseMs: number, nowMs: number): string {
  const diffMs = Math.max(0, releaseMs - nowMs);
  const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
  if (diffHours <= 1) return 'Segera rilis';
  if (diffHours < 24) return `${diffHours} jam lagi`;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return `${diffDays} hari lagi`;
}

export function getUpcomingTryouts(
  track: TryoutTrackKey,
  nowDate: Date = new Date()
): UpcomingTryoutItem[] {
  // Anchor to 07:00 WIB on future day offsets relative to current local date
  const baseDay = new Date(
    nowDate.getFullYear(),
    nowDate.getMonth(),
    nowDate.getDate(),
    7,
    0,
    0,
    0
  );

  return UPCOMING_TEMPLATES[track].map((tpl) => {
    const release = new Date(baseDay.getTime() + tpl.daysOffset * 24 * 60 * 60 * 1000);
    const yyyy = release.getFullYear();
    const mm = pad2(release.getMonth() + 1);
    const dd = pad2(release.getDate());
    const releaseDateIso = `${yyyy}-${mm}-${dd}T07:00:00+07:00`;
    const releaseLabel = `${ID_DAYS[release.getDay()]}, ${release.getDate()} ${ID_MONTHS[release.getMonth()]} · 07.00 WIB`;
    const countdownLabel = formatCountdownLabel(release.getTime(), nowDate.getTime());

    return {
      id: `upcoming-${track.toLowerCase()}-s${tpl.sessionNumber}`,
      track,
      sessionNumber: tpl.sessionNumber,
      title: tpl.title,
      subtitle: tpl.subtitle,
      questionCount: tpl.questionCount,
      durationMin: tpl.durationMin,
      releaseDateIso,
      releaseLabel,
      countdownLabel,
      badgeText: tpl.badgeText,
    };
  });
}

export function loadTryoutReminders(): string[] {
  try {
    const raw = localStorage.getItem(TRYOUT_REMINDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveTryoutReminders(ids: string[]): void {
  try {
    localStorage.setItem(TRYOUT_REMINDERS_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // ignore storage quota errors
  }
}

export function toggleTryoutReminder(current: string[], tryoutId: string): string[] {
  const exists = current.includes(tryoutId);
  const next = exists ? current.filter((id) => id !== tryoutId) : [...current, tryoutId];
  saveTryoutReminders(next);
  return next;
}

function toIcsUtcStamp(date: Date): string {
  return (
    `${date.getUTCFullYear()}` +
    `${pad2(date.getUTCMonth() + 1)}` +
    `${pad2(date.getUTCDate())}T` +
    `${pad2(date.getUTCHours())}` +
    `${pad2(date.getUTCMinutes())}` +
    `${pad2(date.getUTCSeconds())}Z`
  );
}

export function buildTryoutReminderIcs(item: UpcomingTryoutItem): string {
  const start = new Date(item.releaseDateIso);
  const end = new Date(start.getTime() + item.durationMin * 60 * 1000);
  const stamp = toIcsUtcStamp(new Date());
  const uid = `${item.id}@cpnstoefl.pages.dev`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LokaUji 2026//Tryout Akbar Reminder//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsUtcStamp(start)}`,
    `DTEND:${toIcsUtcStamp(end)}`,
    `SUMMARY:${item.title} (LokaUji 2026)`,
    `DESCRIPTION:${item.subtitle} — Gratis VIP tanpa token di https://cpnstoefl.pages.dev/tryout`,
    'URL:https://cpnstoefl.pages.dev/tryout',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadTryoutReminderIcs(item: UpcomingTryoutItem): void {
  const ics = buildTryoutReminderIcs(item);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${item.id}-lokauji-2026.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
