import {
  CPNS_2026_FORMATIONS,
  type CpnsFormationPreset,
  type TightnessLevel,
} from '../data/cpnsFormations';
import type { ExamSessionResult } from '../types/question';
import { CATEGORY_META, convertToeflSectionScore } from './scoring';

export const PARTICIPANT_PROFILE_KEY = 'lokauji_participant_profile_v1';

export interface CustomFormationInput {
  agency: string;
  roleTitle: string;
  quota: number;
  estimatedApplicants: number;
  competingMajorsCount: number;
  toeflMinScore: number; // 0 if not required
  hasExtraSkb: boolean;
}

export interface ParticipantProfile {
  targetSkdTotal: number;
  targetTwk: number;
  targetTiu: number;
  targetTkp: number;
  targetToefl: number;
  weeklySessionGoal: number;
  formationMode: 'preset' | 'custom';
  selectedFormationId: string;
  customFormation: CustomFormationInput;
}

export const DEFAULT_PARTICIPANT_PROFILE: ParticipantProfile = {
  targetSkdTotal: 445,
  targetTwk: 110,
  targetTiu: 140,
  targetTkp: 195,
  targetToefl: 500,
  weeklySessionGoal: 3,
  formationMode: 'preset',
  selectedFormationId: 'kemenkum-paten',
  customFormation: {
    agency: 'Instansi Pilihan Saya',
    roleTitle: 'Analis / Jabatan Fungsional Ahli Pertama',
    quota: 5,
    estimatedApplicants: 180,
    competingMajorsCount: 25,
    toeflMinScore: 450,
    hasExtraSkb: true,
  },
};

export interface FormationAnalysisInput {
  id?: string;
  agency: string;
  roleTitle: string;
  locationNote?: string;
  salaryRange?: string;
  skbFormat?: string;
  quota: number;
  estimatedApplicants: number;
  competingMajorsCount: number;
  toeflMinScore?: number;
  hasExtraSkb?: boolean;
  mentorNote?: string;
}

export interface FormationAdviceItem {
  title: string;
  detail: string;
  priority: 'high' | 'normal';
}

export interface FormationTightnessReport {
  level: TightnessLevel;
  label: string;
  badgeClass: string;
  isTight: boolean;
  ratioPerSeat: number;
  skbCutoffSeats: number;
  recommendedSkdTotal: number;
  recommendedTwk: number;
  recommendedTiu: number;
  recommendedTkp: number;
  summary: string;
  adviceList: FormationAdviceItem[];
  alternatives: CpnsFormationPreset[];
}

export interface SubtestGapItem {
  category: 'TWK' | 'TIU' | 'TKP';
  label: string;
  currentProjected: number | null;
  target: number;
  passingGrade: number;
  maxScore: number;
  gap: number;
  pctOfTarget: number;
}

export interface TrendPoint {
  id: string;
  label: string;
  dateShort: string;
  score: number;
  maxScore: number;
  pct: number;
  isToefl: boolean;
}

export interface ParticipantProgressSummary {
  totalSessions: number;
  sessionsLast7Days: number;
  totalQuestionsAnswered: number;
  projectedSkdTotal: number | null;
  bestSkdScore: number | null;
  projectedToeflTotal: number | null;
  bestToeflScore: number | null;
  subtestGaps: SubtestGapItem[];
  weakestSubtest: SubtestGapItem | null;
  cpnsTrend: TrendPoint[];
  toeflTrend: TrendPoint[];
}

export function loadParticipantProfile(): ParticipantProfile {
  try {
    const raw = localStorage.getItem(PARTICIPANT_PROFILE_KEY);
    if (!raw) return DEFAULT_PARTICIPANT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ParticipantProfile>;
    return {
      ...DEFAULT_PARTICIPANT_PROFILE,
      ...parsed,
      customFormation: {
        ...DEFAULT_PARTICIPANT_PROFILE.customFormation,
        ...(parsed.customFormation ?? {}),
      },
    };
  } catch {
    return DEFAULT_PARTICIPANT_PROFILE;
  }
}

export function saveParticipantProfile(profile: ParticipantProfile): void {
  try {
    localStorage.setItem(PARTICIPANT_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota errors
  }
}

export function resolveActiveFormation(profile: ParticipantProfile): FormationAnalysisInput {
  if (profile.formationMode === 'custom') {
    const c = profile.customFormation;
    return {
      agency: c.agency.trim() || 'Instansi Pilihan',
      roleTitle: c.roleTitle.trim() || 'Formasi Kustom',
      quota: Math.max(1, Math.round(c.quota || 1)),
      estimatedApplicants: Math.max(1, Math.round(c.estimatedApplicants || 1)),
      competingMajorsCount: Math.max(1, Math.round(c.competingMajorsCount || 1)),
      toeflMinScore: c.toeflMinScore > 0 ? c.toeflMinScore : undefined,
      hasExtraSkb: c.hasExtraSkb,
      skbFormat: c.hasExtraSkb ? 'SKB CAT BKN + Tes Tambahan' : 'SKB CAT BKN 100%',
    };
  }

  const preset =
    CPNS_2026_FORMATIONS.find((f) => f.id === profile.selectedFormationId) ??
    CPNS_2026_FORMATIONS[0];
  return preset;
}

export function suggestLooserAlternatives(
  currentId: string | undefined,
  catalog: CpnsFormationPreset[] = CPNS_2026_FORMATIONS
): CpnsFormationPreset[] {
  return catalog
    .filter((item) => item.id !== currentId)
    .map((item) => ({
      item,
      ratio: item.estimatedApplicants / Math.max(1, item.quota),
    }))
    .filter(({ item, ratio }) => ratio <= 15 && item.competingMajorsCount <= 35 && item.quota >= 10)
    .sort((a, b) => a.item.competingMajorsCount - b.item.competingMajorsCount || a.ratio - b.ratio)
    .slice(0, 3)
    .map((x) => x.item);
}

/**
 * Evaluate competition tightness of a chosen CPNS formation and return
 * actionable mentor advice (especially when tight or very tight).
 */
export function analyzeFormationTightness(
  input: FormationAnalysisInput,
  catalog: CpnsFormationPreset[] = CPNS_2026_FORMATIONS
): FormationTightnessReport {
  const quota = Math.max(1, Math.round(input.quota));
  const applicants = Math.max(1, Math.round(input.estimatedApplicants));
  const majors = Math.max(1, Math.round(input.competingMajorsCount));
  const ratioPerSeat = Math.max(1, Math.round(applicants / quota));
  const skbCutoffSeats = quota * 3;

  // Determine tightness level using ratio, competing majors, and narrow single-seat risk
  let level: TightnessLevel;
  if (ratioPerSeat >= 40 || majors >= 100 || (quota <= 2 && ratioPerSeat >= 20)) {
    level = 'SANGAT_KETAT';
  } else if (ratioPerSeat >= 20 || majors >= 40 || (quota <= 5 && ratioPerSeat >= 14)) {
    level = 'KETAT';
  } else if (ratioPerSeat >= 8 || majors >= 15) {
    level = 'SEDANG';
  } else {
    level = 'PELUANG_BESAR';
  }

  const isTight = level === 'KETAT' || level === 'SANGAT_KETAT';
  const adviceList: FormationAdviceItem[] = [];

  if (level === 'SANGAT_KETAT') {
    adviceList.push({
      title: 'Naikkan Target Skor SKD Aman ke ≥ 460 (Bukan 311)',
      detail: `Dengan estimasi rasio 1:${ratioPerSeat} dan hanya ${skbCutoffSeats} orang yang lolos ke SKB, skor pas-pasan PG hampir pasti tersisih. Kunci TIU ≥ 150, TKP ≥ 200, dan TWK ≥ 115.`,
      priority: 'high',
    });
    if (majors >= 80) {
      adviceList.push({
        title: `Waspada Jebakan ${majors} Prodi Pesaing`,
        detail:
          'Jabatan yang terbuka untuk puluhan hingga ratusan prodi cenderung dipadati pelamar lintas jurusan. Pertimbangkan alternatif formasi yang prodi pesaingnya lebih sempit (≤ 15 prodi) jika tersedia di kualifikasimu.',
        priority: 'high',
      });
    }
    if (quota <= 3) {
      adviceList.push({
        title: `Risiko Tinggi Kuota Kecil (${quota} Kursi)`,
        detail:
          'Unit berkuota 1–3 kursi hanya meloloskan 3–9 peserta ke SKB. Pantau update pelamar SSCASN pada 14–16 Des 2026 (H-7 s.d. H-5) sebelum klik Akhiri Pendaftaran, atau pertimbangkan jalur Cumlaude jika memenuhi syarat.',
        priority: 'high',
      });
    }
    adviceList.push({
      title: 'Rutin Tryout 100 Menit + Error Log Minimal 4x/Minggu',
      detail:
        'Terapkan Aturan Emas 54 detik/soal (TKP 35 mnt → TIU 35 mnt → TWK 22 mnt → Review 8 mnt) dan wajib bedah setiap soal yang salah maksimal 24 jam setelah tryout.',
      priority: 'normal',
    });
  } else if (level === 'KETAT') {
    adviceList.push({
      title: 'Pasang Target Skor SKD ≥ 445 untuk Aman Masuk Top 3× Formasi',
      detail: `Estimasi persaingan 1:${ratioPerSeat} (${skbCutoffSeats} kursi menuju SKB). Fokus angkat TIU ≥ 140 dan TKP ≥ 195 agar posisi peringkat tetap stabil di papan atas.`,
      priority: 'high',
    });
    adviceList.push({
      title: 'Pantau Keketatan pada H-7 s.d. H-5 (14–16 Des 2026)',
      detail:
        'Jangan langsung finalisasi di minggu pertama. Lengkapi seluruh berkas dahulu, evaluasi tren pelamar di unit tujuan, lalu finalisasi maksimal H-3 (18 Des 2026).',
      priority: 'normal',
    });
    adviceList.push({
      title: 'Curi Start Materi SKB (Bobot 60%) Sejak H+2 SKD',
      detail:
        'Pada formasi ketat, selisih skor SKD antar peserta top 3x biasanya tipis. Keunggulan 10 poin di SKB bernilai 6% di nilai integrasi akhir — penentu utama NIP.',
      priority: 'normal',
    });
  } else if (level === 'SEDANG') {
    adviceList.push({
      title: 'Kunci Zona Aman SKD ≥ 430 & Jaga Konsistensi Latihan',
      detail: `Rasio persaingan 1:${ratioPerSeat} dengan ${skbCutoffSeats} kursi menuju SKB memberi ruang kompetisi yang sehat. Tetap targetkan minimal 3 sesi latihan ber-timer per minggu.`,
      priority: 'normal',
    });
    adviceList.push({
      title: 'Validasi 100% Dokumen Administrasi Anti-TMS',
      detail:
        'Pada formasi berpeluang realistis, kegagalan tersering justru di tahap administrasi (e-Meterai, salah template surat, atau scan buram). Audit seluruh PDF sebelum 18 Des 2026.',
      priority: 'normal',
    });
  } else {
    adviceList.push({
      title: 'Peluang Lolos 1x Tes Sangat Terbuka — Jangan Lengah di SKD',
      detail: `Rasio 1:${ratioPerSeat} dengan ${majors} prodi pesaing dan ${skbCutoffSeats} kursi menuju SKB adalah posisi ideal. Amankan skor SKD ≥ 415 agar pasti lulus PG dan nyaman di ranking atas.`,
      priority: 'normal',
    });
    adviceList.push({
      title: 'Siapkan SKB Spesifik Bidang Sejak Awal untuk Mengunci Peringkat #1',
      detail:
        'Dengan kuota/prodi yang menguntungkan, penguasaan materi teknis SKB (bobot 60%) akan memastikan kamu unggul telak saat integrasi akhir.',
      priority: 'normal',
    });
  }

  if (input.toeflMinScore && input.toeflMinScore >= 450) {
    adviceList.push({
      title: `Wajib Siapkan Sertifikat TOEFL ITP ≥ ${input.toeflMinScore}`,
      detail:
        'Instansi pilihanmu mensyaratkan skor bahasa Inggris resmi. Cek masa berlaku sertifikat (maks 2 tahun) dan rutin latih paket TOEFL Listening + Structure di LokaUji.',
      priority: isTight ? 'high' : 'normal',
    });
  }

  if (input.hasExtraSkb) {
    adviceList.push({
      title: 'Siapkan Komponen SKB Tambahan (Wawancara / Praktik / Psikotes)',
      detail:
        'Gunakan struktur jawaban STAR (Situation, Task, Action, Result) selaras nilai BerAKHLAK untuk wawancara, dan mulai latihan teknis minimal 3 minggu sebelum jadwal SKB.',
      priority: 'normal',
    });
  }

  const metaByLevel: Record<
    TightnessLevel,
    { label: string; badgeClass: string; total: number; twk: number; tiu: number; tkp: number; summary: string }
  > = {
    SANGAT_KETAT: {
      label: 'Sangat Ketat',
      badgeClass: 'tag-err',
      total: 460,
      twk: 115,
      tiu: 145,
      tkp: 200,
      summary: `Persaingan sangat tinggi (~1:${ratioPerSeat}, ${majors} prodi pesaing). Hanya ${skbCutoffSeats} peserta terbaik yang melaju ke SKB.`,
    },
    KETAT: {
      label: 'Ketat',
      badgeClass: 'tag-flag',
      total: 445,
      twk: 110,
      tiu: 140,
      tkp: 195,
      summary: `Persaingan cukup ketat (~1:${ratioPerSeat}, ${skbCutoffSeats} peserta lolos SKB). Perlu skor SKD jauh di atas passing grade.`,
    },
    SEDANG: {
      label: 'Sedang (Realistis)',
      badgeClass: 'tag-blue',
      total: 430,
      twk: 105,
      tiu: 135,
      tkp: 190,
      summary: `Rasio persaingan terukur (~1:${ratioPerSeat}, ${skbCutoffSeats} kursi SKB). Sangat realistis ditembus dengan latihan terstruktur.`,
    },
    PELUANG_BESAR: {
      label: 'Peluang Besar',
      badgeClass: 'tag-pass',
      total: 415,
      twk: 100,
      tiu: 125,
      tkp: 190,
      summary: `Persaingan relatif longgar (~1:${ratioPerSeat}, ${majors} prodi pesaing). Peluang lulus 1x tes sangat tinggi bila konsisten berlatih.`,
    },
  };

  const m = metaByLevel[level];

  return {
    level,
    label: m.label,
    badgeClass: m.badgeClass,
    isTight,
    ratioPerSeat,
    skbCutoffSeats,
    recommendedSkdTotal: m.total,
    recommendedTwk: m.twk,
    recommendedTiu: m.tiu,
    recommendedTkp: m.tkp,
    summary: m.summary,
    adviceList,
    alternatives: isTight ? suggestLooserAlternatives(input.id, catalog) : [],
  };
}

export function computeParticipantProgress(
  profile: ParticipantProfile,
  sessions: ExamSessionResult[],
  nowMs: number = Date.now()
): ParticipantProgressSummary {
  const sevenDaysAgo = nowMs - 7 * 24 * 60 * 60 * 1000;
  const sessionsLast7Days = sessions.filter(
    (s) => new Date(s.completedAt).getTime() >= sevenDaysAgo
  ).length;

  const totalQuestionsAnswered = sessions.reduce(
    (sum, s) => sum + s.breakdown.reduce((acc, b) => acc + b.answered, 0),
    0
  );

  // Per-subtest SKD projection vs participant target
  const targetByCat: Record<'TWK' | 'TIU' | 'TKP', number> = {
    TWK: profile.targetTwk,
    TIU: profile.targetTiu,
    TKP: profile.targetTkp,
  };

  const subtestGaps: SubtestGapItem[] = (['TWK', 'TIU', 'TKP'] as const).map((cat) => {
    const meta = CATEGORY_META[cat];
    let earned = 0;
    let possible = 0;
    for (const s of sessions) {
      const b = s.breakdown.find((x) => x.category === cat);
      if (b) {
        earned += b.score;
        possible += b.maxScore;
      }
    }
    const maxOfficial = (meta.officialCount ?? 30) * 5;
    const currentProjected =
      possible > 0 ? Math.round((earned / possible) * maxOfficial) : null;
    const target = targetByCat[cat];
    const gap = currentProjected !== null ? target - currentProjected : target;
    const pctOfTarget =
      currentProjected !== null && target > 0
        ? Math.min(100, Math.round((currentProjected / target) * 100))
        : 0;

    return {
      category: cat,
      label: meta.short,
      currentProjected,
      target,
      passingGrade: meta.passingGrade ?? 65,
      maxScore: maxOfficial,
      gap,
      pctOfTarget,
    };
  });

  const hasAnySkd = subtestGaps.some((g) => g.currentProjected !== null);
  const projectedSkdTotal = hasAnySkd
    ? subtestGaps.reduce((sum, g) => sum + (g.currentProjected ?? 0), 0)
    : null;

  const skdFullSessions = sessions.filter(
    (s) => !s.toeflScore && s.maxScore >= 100
  );
  const bestSkdScore =
    skdFullSessions.length > 0
      ? Math.max(...skdFullSessions.map((s) => s.totalScore))
      : null;

  // TOEFL projection & best score
  const toeflCats = ['TOEFL_LISTENING', 'TOEFL_STRUCTURE', 'TOEFL_READING'] as const;
  const toeflSectionScaled = toeflCats.map((cat) => {
    let correct = 0;
    let total = 0;
    for (const s of sessions) {
      const b = s.breakdown.find((x) => x.category === cat);
      if (b) {
        correct += b.correctCount;
        total += b.total;
      }
    }
    return total > 0 ? convertToeflSectionScore(cat, correct, total) : null;
  });

  const toeflSessions = sessions.filter((s) => Boolean(s.toeflScore));
  const bestToeflScore =
    toeflSessions.length > 0
      ? Math.max(...toeflSessions.map((s) => s.toeflScore!.totalScaled))
      : null;

  const projectedToeflTotal = toeflSectionScaled.every((v) => v !== null)
    ? Math.round(
        (((toeflSectionScaled[0] ?? 31) +
          (toeflSectionScaled[1] ?? 31) +
          (toeflSectionScaled[2] ?? 31)) *
          10) /
          3
      )
    : bestToeflScore;

  // Weakest subtest (largest positive gap among practiced subtests, or TIU default)
  const practicedSubtests = subtestGaps.filter((g) => g.currentProjected !== null);
  const weakestSubtest =
    practicedSubtests.length > 0
      ? [...practicedSubtests].sort((a, b) => b.gap - a.gap)[0]
      : null;

  // Chronological trend points (up to last 8 sessions)
  const toTrend = (list: ExamSessionResult[], isToefl: boolean): TrendPoint[] =>
    [...list]
      .slice(0, 8)
      .reverse()
      .map((s, idx) => {
        const score = isToefl && s.toeflScore ? s.toeflScore.totalScaled : s.totalScore;
        const maxScore = isToefl ? 677 : Math.max(1, s.maxScore);
        const pct = Math.min(100, Math.round((score / maxScore) * 100));
        return {
          id: s.id,
          label: `S${idx + 1}`,
          dateShort: new Date(s.completedAt).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
          }),
          score,
          maxScore,
          pct,
          isToefl,
        };
      });

  const cpnsTrend = toTrend(
    sessions.filter((s) => !s.toeflScore),
    false
  );
  const toeflTrend = toTrend(toeflSessions, true);

  return {
    totalSessions: sessions.length,
    sessionsLast7Days,
    totalQuestionsAnswered,
    projectedSkdTotal,
    bestSkdScore,
    projectedToeflTotal,
    bestToeflScore,
    subtestGaps,
    weakestSubtest,
    cpnsTrend,
    toeflTrend,
  };
}
