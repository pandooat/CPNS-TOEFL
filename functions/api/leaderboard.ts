import { getAuthenticatedUser } from '../_lib/auth';
import { getSql, isCloudConfigured, jsonResponse, type CloudflareEnv } from '../_lib/env';

type OfficialType = 'skd_real' | 'skb_real' | 'toefl_real';
type ScopeType = 'package' | 'overall';

const VALID_OFFICIAL_TYPES = new Set<OfficialType>(['skd_real', 'skb_real', 'toefl_real']);

interface RawSessionRow {
  user_id: string;
  user_name: string;
  domicile_province: string | null;
  domicile_city: string | null;
  avatar_url: string | null;
  exam_set: number | null;
  total_score: number;
  max_score: number;
  toefl_scaled: number | null;
  duration_sec: number;
  completed_at: string;
  payload: Record<string, unknown> | null;
}

interface BreakdownLike {
  category?: string;
  score?: number;
  passed?: boolean;
}

function parseSkdBreakdown(payload: Record<string, unknown> | null): {
  twkScore: number | null;
  tiuScore: number | null;
  tkpScore: number | null;
  passedPg: boolean;
} {
  const list = Array.isArray(payload?.breakdown) ? (payload.breakdown as BreakdownLike[]) : [];
  const twk = list.find((b) => b?.category === 'TWK');
  const tiu = list.find((b) => b?.category === 'TIU');
  const tkp = list.find((b) => b?.category === 'TKP');

  const twkScore = typeof twk?.score === 'number' ? twk.score : null;
  const tiuScore = typeof tiu?.score === 'number' ? tiu.score : null;
  const tkpScore = typeof tkp?.score === 'number' ? tkp.score : null;
  const passedPg =
    twkScore !== null &&
    tiuScore !== null &&
    tkpScore !== null &&
    twkScore >= 65 &&
    tiuScore >= 80 &&
    tkpScore >= 166;

  return { twkScore, tiuScore, tkpScore, passedPg };
}

function parseToeflBreakdown(payload: Record<string, unknown> | null, fallbackScaled: number | null): {
  toeflScaled: number | null;
  listeningScaled: number | null;
  structureScaled: number | null;
  readingScaled: number | null;
  passedPg: boolean;
} {
  const ts =
    payload?.toeflScore && typeof payload.toeflScore === 'object'
      ? (payload.toeflScore as Record<string, unknown>)
      : null;
  const totalScaled =
    typeof ts?.totalScaled === 'number' ? ts.totalScaled : fallbackScaled;
  const listeningScaled = typeof ts?.listeningScaled === 'number' ? ts.listeningScaled : null;
  const structureScaled = typeof ts?.structureScaled === 'number' ? ts.structureScaled : null;
  const readingScaled = typeof ts?.readingScaled === 'number' ? ts.readingScaled : null;
  return {
    toeflScaled: totalScaled,
    listeningScaled,
    structureScaled,
    readingScaled,
    passedPg: typeof totalScaled === 'number' && totalScaled >= 450,
  };
}

function effectiveScore(row: RawSessionRow, officialType: OfficialType): number {
  if (officialType === 'toefl_real') {
    const parsed = parseToeflBreakdown(row.payload, row.toefl_scaled);
    return parsed.toeflScaled ?? row.toefl_scaled ?? row.total_score;
  }
  return row.total_score;
}

export const onRequestGet: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;

  const url = new URL(request.url);
  const rawScope = (url.searchParams.get('scope') ?? 'package').trim();
  const scope: ScopeType = rawScope === 'overall' ? 'overall' : 'package';

  const rawType = (url.searchParams.get('officialType') ?? 'skd_real').trim() as OfficialType;
  const officialType: OfficialType = VALID_OFFICIAL_TYPES.has(rawType) ? rawType : 'skd_real';

  const parsedSet = Number(url.searchParams.get('examSet') ?? '1');
  const examSet: 1 | 2 | 3 | 4 | 5 =
    parsedSet === 2 || parsedSet === 3 || parsedSet === 4 || parsedSet === 5 ? parsedSet : 1;

  const rawMinDur = Number(url.searchParams.get('minDurationSec') ?? '0');
  const minDurationSec =
    Number.isFinite(rawMinDur) && rawMinDur >= 0 && rawMinDur <= 14400
      ? Math.floor(rawMinDur)
      : 0;

  if (!isCloudConfigured(env)) {
    return jsonResponse({
      configured: false,
      scope,
      officialType,
      examSet,
      minDurationSec,
      totalParticipants: 0,
      myRank: null,
      myPercentile: null,
      myEntry: null,
      entries: [],
    });
  }

  // VIP-only Leaderboard (Decision #3B: Login Google + Biodata Lengkap or Superadmin)
  const user = await getAuthenticatedUser(request, env);
  if (!user) {
    return jsonResponse({ error: 'UNAUTHORIZED' }, 401);
  }
  if (!user.profileCompleted && !user.isSuperadmin) {
    return jsonResponse({ error: 'PROFILE_INCOMPLETE' }, 403);
  }

  try {
    const sql = getSql(env);

    // Fetch all CAT attempts for the requested officialType (+ examSet when scope === 'package')
    // Ordered chronologically ASC so attempt #1 is strictly the first attempt (anti-farming)
    // while allowing accurate computation of bestScore & bestAttemptNumber across all attempts.
    const rows = (
      scope === 'package'
        ? await sql`
            SELECT
              es.user_id,
              u.name AS user_name,
              u.domicile_province,
              u.domicile_city,
              u.avatar_url,
              es.exam_set,
              es.total_score,
              es.max_score,
              es.toefl_scaled,
              es.duration_sec,
              es.completed_at,
              es.payload
            FROM exam_sessions es
            INNER JOIN users u ON u.id = es.user_id
            WHERE es.mode = 'cat'
              AND es.official_type = ${officialType}
              AND es.exam_set = ${examSet}
            ORDER BY es.user_id ASC, es.completed_at ASC
          `
        : await sql`
            SELECT
              es.user_id,
              u.name AS user_name,
              u.domicile_province,
              u.domicile_city,
              u.avatar_url,
              es.exam_set,
              es.total_score,
              es.max_score,
              es.toefl_scaled,
              es.duration_sec,
              es.completed_at,
              es.payload
            FROM exam_sessions es
            INNER JOIN users u ON u.id = es.user_id
            WHERE es.mode = 'cat'
              AND es.official_type = ${officialType}
            ORDER BY es.user_id ASC, es.completed_at ASC
          `
    ) as RawSessionRow[];

    // Group chronologically by user_id
    const byUser = new Map<string, RawSessionRow[]>();
    for (const row of rows) {
      const list = byUser.get(row.user_id) ?? [];
      list.push(row);
      byUser.set(row.user_id, list);
    }

    const candidates: Array<{
      userId: string;
      displayName: string;
      domicileProvince: string | null;
      domicileCity: string | null;
      avatarUrl: string | null;
      score: number;
      maxScore: number;
      twkScore: number | null;
      tiuScore: number | null;
      tkpScore: number | null;
      toeflScaled: number | null;
      listeningScaled: number | null;
      structureScaled: number | null;
      readingScaled: number | null;
      passedPg: boolean;
      durationSec: number;
      completedAt: string;
      bestScore: number;
      bestAttemptNumber: number;
      totalAttempts: number;
      isCurrentUser: boolean;
    }> = [];

    for (const [uid, attempts] of byUser.entries()) {
      if (attempts.length === 0) continue;

      if (scope === 'package') {
        const first = attempts[0];
        if (first.duration_sec < minDurationSec) continue;

        let bestScore = effectiveScore(first, officialType);
        let bestAttemptNumber = 1;
        attempts.forEach((a, idx) => {
          const sc = effectiveScore(a, officialType);
          if (sc > bestScore) {
            bestScore = sc;
            bestAttemptNumber = idx + 1;
          }
        });

        const skd = officialType === 'skd_real' ? parseSkdBreakdown(first.payload) : null;
        const toefl =
          officialType === 'toefl_real'
            ? parseToeflBreakdown(first.payload, first.toefl_scaled)
            : null;
        const skbPassed =
          officialType === 'skb_real' &&
          first.max_score > 0 &&
          first.total_score / first.max_score >= 0.7;

        candidates.push({
          userId: uid,
          displayName: first.user_name,
          domicileProvince: first.domicile_province,
          domicileCity: first.domicile_city,
          avatarUrl: first.avatar_url,
          score: effectiveScore(first, officialType),
          maxScore: officialType === 'toefl_real' ? 677 : first.max_score,
          twkScore: skd?.twkScore ?? null,
          tiuScore: skd?.tiuScore ?? null,
          tkpScore: skd?.tkpScore ?? null,
          toeflScaled: toefl?.toeflScaled ?? null,
          listeningScaled: toefl?.listeningScaled ?? null,
          structureScaled: toefl?.structureScaled ?? null,
          readingScaled: toefl?.readingScaled ?? null,
          passedPg: skd?.passedPg ?? toefl?.passedPg ?? skbPassed,
          durationSec: first.duration_sec,
          completedAt: first.completed_at,
          bestScore,
          bestAttemptNumber,
          totalAttempts: attempts.length,
          isCurrentUser: uid === user.id,
        });
      } else {
        // Overall scope: take first attempt per exam_set, average them, and track best attempt overall
        const firstPerSet = new Map<number, RawSessionRow>();
        for (const a of attempts) {
          const setNum = a.exam_set ?? 1;
          if (!firstPerSet.has(setNum)) {
            firstPerSet.set(setNum, a);
          }
        }
        const eligibleFirsts = Array.from(firstPerSet.values()).filter(
          (a) => a.duration_sec >= minDurationSec
        );
        if (eligibleFirsts.length === 0) continue;

        const avgScore = Math.round(
          eligibleFirsts.reduce((sum, a) => sum + effectiveScore(a, officialType), 0) /
            eligibleFirsts.length
        );
        const avgDuration = Math.round(
          eligibleFirsts.reduce((sum, a) => sum + a.duration_sec, 0) / eligibleFirsts.length
        );

        let bestScore = effectiveScore(attempts[0], officialType);
        let bestAttemptNumber = 1;
        attempts.forEach((a, idx) => {
          const sc = effectiveScore(a, officialType);
          if (sc > bestScore) {
            bestScore = sc;
            bestAttemptNumber = idx + 1;
          }
        });

        const latest = eligibleFirsts[eligibleFirsts.length - 1];
        const skdStats =
          officialType === 'skd_real'
            ? eligibleFirsts.map((a) => parseSkdBreakdown(a.payload))
            : [];
        const avgTwk =
          skdStats.length > 0 && skdStats.every((s) => s.twkScore !== null)
            ? Math.round(skdStats.reduce((s, x) => s + (x.twkScore ?? 0), 0) / skdStats.length)
            : null;
        const avgTiu =
          skdStats.length > 0 && skdStats.every((s) => s.tiuScore !== null)
            ? Math.round(skdStats.reduce((s, x) => s + (x.tiuScore ?? 0), 0) / skdStats.length)
            : null;
        const avgTkp =
          skdStats.length > 0 && skdStats.every((s) => s.tkpScore !== null)
            ? Math.round(skdStats.reduce((s, x) => s + (x.tkpScore ?? 0), 0) / skdStats.length)
            : null;
        const passedPg =
          officialType === 'skd_real'
            ? avgTwk !== null && avgTiu !== null && avgTkp !== null && avgTwk >= 65 && avgTiu >= 80 && avgTkp >= 166
            : officialType === 'toefl_real'
              ? avgScore >= 450
              : latest.max_score > 0 && avgScore / latest.max_score >= 0.7;

        candidates.push({
          userId: uid,
          displayName: latest.user_name,
          domicileProvince: latest.domicile_province,
          domicileCity: latest.domicile_city,
          avatarUrl: latest.avatar_url,
          score: avgScore,
          maxScore: officialType === 'toefl_real' ? 677 : latest.max_score,
          twkScore: avgTwk,
          tiuScore: avgTiu,
          tkpScore: avgTkp,
          toeflScaled: officialType === 'toefl_real' ? avgScore : null,
          listeningScaled: null,
          structureScaled: null,
          readingScaled: null,
          passedPg,
          durationSec: avgDuration,
          completedAt: latest.completed_at,
          bestScore,
          bestAttemptNumber,
          totalAttempts: attempts.length,
          isCurrentUser: uid === user.id,
        });
      }
    }

    // Sort: passedPg first? No, standard BKN/CPNSLab sorts by total score DESC, then completedAt ASC
    candidates.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return Date.parse(a.completedAt) - Date.parse(b.completedAt);
    });

    // Assign standard competition ranks (ties share rank)
    let currentRank = 0;
    let prevScore: number | null = null;
    const ranked = candidates.map((item, idx) => {
      if (prevScore === null || item.score !== prevScore) {
        currentRank = idx + 1;
        prevScore = item.score;
      }
      return { ...item, rank: currentRank };
    });

    const totalParticipants = ranked.length;
    const myEntry = ranked.find((r) => r.isCurrentUser) ?? null;
    const myRank = myEntry?.rank ?? null;
    const myPercentile =
      myRank !== null && totalParticipants > 0
        ? Math.max(1, Math.min(100, Math.round(((totalParticipants - myRank + 1) / totalParticipants) * 100)))
        : null;

    return jsonResponse({
      configured: true,
      scope,
      officialType,
      examSet,
      minDurationSec,
      totalParticipants,
      myRank,
      myPercentile,
      myEntry,
      entries: ranked.slice(0, 50),
    });
  } catch (err) {
    console.error('GET /api/leaderboard error:', err);
    return jsonResponse({ error: 'DATABASE_ERROR' }, 500);
  }
};
