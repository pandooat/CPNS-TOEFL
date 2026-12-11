import type { ExamSessionResult, ExamSetNumber, LeaderboardResponse } from '../types/question';
import type { FlashcardStoreState } from '../types/flashcard';

export type UserTier = 'member' | 'pro';

export interface CloudUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  whatsapp?: string | null;
  domicileProvince?: string | null;
  domicileCity?: string | null;
  birthDate?: string | null; // YYYY-MM-DD
  profileCompleted?: boolean;
  tier?: UserTier;
  tierExpiresAt?: string | null;
  isSuperadmin?: boolean;
}

export interface UserProfileInput {
  name: string;
  whatsapp: string;
  domicileProvince: string;
  domicileCity: string;
  birthDate: string;
}

export interface AuthStateResponse {
  configured: boolean;
  user: CloudUser | null;
}

export interface CloudProgress {
  masteredMaterialIds: string[];
  sscasnChecklistIds: string[];
  bookmarkedFormationIds?: string[];
  bookmarkedQuestionIds?: string[];
  flashcardState?: FlashcardStoreState | null;
}

export interface CloudHistoryResponse {
  sessions: ExamSessionResult[];
  progress: CloudProgress;
}

export function startGoogleLogin(returnTo?: string): void {
  const safePath =
    returnTo && returnTo.startsWith('/') && !returnTo.startsWith('//') ? returnTo : '/';
  const query = safePath !== '/' ? `?returnTo=${encodeURIComponent(safePath)}` : '';
  window.location.assign(`/api/auth/google/start${query}`);
}

export async function submitUserProfile(
  payload: UserProfileInput
): Promise<{ ok: boolean; user?: CloudUser; message?: string }> {
  try {
    const res = await fetch('/api/profile', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      user?: CloudUser;
      message?: string;
      error?: string;
    };
    if (!res.ok || !data.user) {
      return {
        ok: false,
        message: data.message ?? 'Gagal menyimpan profil. Periksa kembali isianmu.',
      };
    }
    return { ok: true, user: data.user };
  } catch {
    return {
      ok: false,
      message: 'Koneksi bermasalah saat menyimpan profil. Coba lagi beberapa saat.',
    };
  }
}

export async function fetchAuthState(): Promise<AuthStateResponse> {
  try {
    const res = await fetch('/api/auth/me', {
      method: 'GET',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') ?? '';
    if (!res.ok || !contentType.includes('application/json')) {
      return { configured: false, user: null };
    }
    const data = (await res.json()) as Partial<AuthStateResponse>;
    return {
      configured: Boolean(data.configured),
      user: data.user ?? null,
    };
  } catch {
    return { configured: false, user: null };
  }
}

export async function logoutCloud(): Promise<boolean> {
  try {
    const res = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin',
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchCloudHistory(): Promise<CloudHistoryResponse | null> {
  try {
    const res = await fetch('/api/history', {
      method: 'GET',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<CloudHistoryResponse>;
    return {
      sessions: Array.isArray(data.sessions) ? data.sessions : [],
      progress: {
        masteredMaterialIds: Array.isArray(data.progress?.masteredMaterialIds)
          ? data.progress!.masteredMaterialIds
          : [],
        sscasnChecklistIds: Array.isArray(data.progress?.sscasnChecklistIds)
          ? data.progress!.sscasnChecklistIds
          : [],
        bookmarkedFormationIds: Array.isArray(data.progress?.bookmarkedFormationIds)
          ? data.progress!.bookmarkedFormationIds
          : [],
        bookmarkedQuestionIds: Array.isArray(data.progress?.bookmarkedQuestionIds)
          ? data.progress!.bookmarkedQuestionIds
          : [],
        flashcardState:
          data.progress?.flashcardState && typeof data.progress.flashcardState === 'object'
            ? data.progress.flashcardState
            : null,
      },
    };
  } catch {
    return null;
  }
}

export async function saveCloudSession(session: ExamSessionResult): Promise<boolean> {
  try {
    const res = await fetch('/api/history', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function syncCloudBatch(payload: {
  sessions?: ExamSessionResult[];
  masteredMaterialIds?: string[];
  sscasnChecklistIds?: string[];
  bookmarkedFormationIds?: string[];
  bookmarkedQuestionIds?: string[];
  flashcardState?: FlashcardStoreState;
}): Promise<boolean> {
  try {
    const res = await fetch('/api/history', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteCloudSession(sessionId: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/history?id=${encodeURIComponent(sessionId)}`, {
      method: 'DELETE',
      credentials: 'same-origin',
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchCloudLeaderboard(params: {
  scope: 'package' | 'overall';
  officialType: 'skd_real' | 'skb_real' | 'toefl_real';
  examSet: ExamSetNumber;
  minDurationSec: number;
}): Promise<LeaderboardResponse | null> {
  try {
    const qs = new URLSearchParams({
      scope: params.scope,
      officialType: params.officialType,
      examSet: String(params.examSet),
      minDurationSec: String(params.minDurationSec),
    });
    const res = await fetch(`/api/leaderboard?${qs.toString()}`, {
      method: 'GET',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') ?? '';
    if (!res.ok || !contentType.includes('application/json')) return null;
    return (await res.json()) as LeaderboardResponse;
  } catch {
    return null;
  }
}

/**
 * Pure merge helper: deduplicates sessions by ID (preferring cloud record when identical)
 * and sorts descending by completedAt timestamp.
 */
export function mergeExamSessions(
  cloudSessions: ExamSessionResult[],
  localSessions: ExamSessionResult[]
): { merged: ExamSessionResult[]; localOnlyToUpload: ExamSessionResult[] } {
  const cloudIds = new Set(cloudSessions.map((s) => s.id));
  const byId = new Map<string, ExamSessionResult>();

  for (const s of localSessions) {
    if (s && s.id) byId.set(s.id, s);
  }
  for (const s of cloudSessions) {
    if (s && s.id) byId.set(s.id, s);
  }

  const localOnlyToUpload = localSessions.filter((s) => s && s.id && !cloudIds.has(s.id));

  const merged = Array.from(byId.values()).sort((a, b) => {
    const ta = Date.parse(a.completedAt) || 0;
    const tb = Date.parse(b.completedAt) || 0;
    return tb - ta;
  });

  return { merged: merged.slice(0, 100), localOnlyToUpload: localOnlyToUpload.slice(0, 30) };
}
