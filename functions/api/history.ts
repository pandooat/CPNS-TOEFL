import { getAuthenticatedUser } from '../_lib/auth';
import {
  getSql,
  isCloudConfigured,
  jsonResponse,
  verifySameOrigin,
  type CloudflareEnv,
} from '../_lib/env';
import {
  sanitizeIdList,
  validateExamSessionPayload,
  validateSessionBatch,
} from '../_lib/validation';

export const onRequestGet: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;
  if (!isCloudConfigured(env)) {
    return jsonResponse({ error: 'CLOUD_NOT_CONFIGURED' }, 503);
  }

  const user = await getAuthenticatedUser(request, env);
  if (!user) {
    return jsonResponse({ error: 'UNAUTHORIZED' }, 401);
  }

  try {
    const sql = getSql(env);
    const sessionRows = await sql`
      SELECT payload
      FROM exam_sessions
      WHERE user_id = ${user.id}
      ORDER BY completed_at DESC
      LIMIT 100
    `;

    let progRow:
      | {
          mastered_material_ids: string[] | null;
          sscasn_checklist_ids: string[] | null;
          bookmarked_formation_ids?: string[] | null;
          bookmarked_question_ids?: string[] | null;
          flashcard_state?: Record<string, unknown> | null;
        }
      | undefined;

    try {
      const progressRows = await sql`
        SELECT mastered_material_ids, sscasn_checklist_ids, bookmarked_formation_ids, bookmarked_question_ids, flashcard_state, updated_at
        FROM user_progress
        WHERE user_id = ${user.id}
        LIMIT 1
      `;
      progRow = (progressRows as typeof progRow[])[0];
    } catch {
      try {
        const progressRows = await sql`
          SELECT mastered_material_ids, sscasn_checklist_ids, bookmarked_formation_ids, bookmarked_question_ids, updated_at
          FROM user_progress
          WHERE user_id = ${user.id}
          LIMIT 1
        `;
        progRow = (progressRows as typeof progRow[])[0];
      } catch {
        // Fallback if migration 003 hasn't been applied yet
        const progressRows = await sql`
          SELECT mastered_material_ids, sscasn_checklist_ids, updated_at
          FROM user_progress
          WHERE user_id = ${user.id}
          LIMIT 1
        `;
        progRow = (progressRows as typeof progRow[])[0];
      }
    }

    const sessions = (sessionRows as { payload: Record<string, unknown> }[]).map((r) => r.payload);

    return jsonResponse({
      sessions,
      progress: {
        masteredMaterialIds: Array.isArray(progRow?.mastered_material_ids)
          ? progRow.mastered_material_ids
          : [],
        sscasnChecklistIds: Array.isArray(progRow?.sscasn_checklist_ids)
          ? progRow.sscasn_checklist_ids
          : [],
        bookmarkedFormationIds: Array.isArray(progRow?.bookmarked_formation_ids)
          ? progRow.bookmarked_formation_ids
          : [],
        bookmarkedQuestionIds: Array.isArray(progRow?.bookmarked_question_ids)
          ? progRow.bookmarked_question_ids
          : [],
        flashcardState:
          progRow?.flashcard_state && typeof progRow.flashcard_state === 'object'
            ? progRow.flashcard_state
            : null,
      },
    });
  } catch (err) {
    console.error('GET /api/history error:', err);
    return jsonResponse({ error: 'DATABASE_ERROR' }, 500);
  }
};

export const onRequestPost: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;
  if (!verifySameOrigin(request)) {
    return jsonResponse({ error: 'FORBIDDEN_ORIGIN' }, 403);
  }
  if (!isCloudConfigured(env)) {
    return jsonResponse({ error: 'CLOUD_NOT_CONFIGURED' }, 503);
  }

  const user = await getAuthenticatedUser(request, env);
  if (!user) {
    return jsonResponse({ error: 'UNAUTHORIZED' }, 401);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ error: 'INVALID_JSON' }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'INVALID_JSON' }, 400);
  }

  const toSave = [];
  if (body.session !== undefined) {
    const single = validateExamSessionPayload(body.session);
    if (!single) return jsonResponse({ error: 'INVALID_SESSION_PAYLOAD' }, 400);
    toSave.push(single);
  }
  if (body.sessions !== undefined) {
    const batch = validateSessionBatch(body.sessions);
    if (!batch) return jsonResponse({ error: 'INVALID_SESSIONS_BATCH' }, 400);
    toSave.push(...batch);
  }

  const masteredMaterialIds =
    body.masteredMaterialIds !== undefined ? sanitizeIdList(body.masteredMaterialIds) : undefined;
  if (body.masteredMaterialIds !== undefined && masteredMaterialIds === null) {
    return jsonResponse({ error: 'INVALID_PROGRESS_PAYLOAD' }, 400);
  }

  const sscasnChecklistIds =
    body.sscasnChecklistIds !== undefined ? sanitizeIdList(body.sscasnChecklistIds) : undefined;
  if (body.sscasnChecklistIds !== undefined && sscasnChecklistIds === null) {
    return jsonResponse({ error: 'INVALID_PROGRESS_PAYLOAD' }, 400);
  }

  const bookmarkedFormationIds =
    body.bookmarkedFormationIds !== undefined
      ? sanitizeIdList(body.bookmarkedFormationIds)
      : undefined;
  if (body.bookmarkedFormationIds !== undefined && bookmarkedFormationIds === null) {
    return jsonResponse({ error: 'INVALID_PROGRESS_PAYLOAD' }, 400);
  }

  const bookmarkedQuestionIds =
    body.bookmarkedQuestionIds !== undefined
      ? sanitizeIdList(body.bookmarkedQuestionIds)
      : undefined;
  if (body.bookmarkedQuestionIds !== undefined && bookmarkedQuestionIds === null) {
    return jsonResponse({ error: 'INVALID_PROGRESS_PAYLOAD' }, 400);
  }

  let flashcardState: Record<string, unknown> | undefined;
  if (body.flashcardState !== undefined) {
    if (
      !body.flashcardState ||
      typeof body.flashcardState !== 'object' ||
      Array.isArray(body.flashcardState)
    ) {
      return jsonResponse({ error: 'INVALID_PROGRESS_PAYLOAD' }, 400);
    }
    const serialized = JSON.stringify(body.flashcardState);
    if (serialized.length > 900_000) {
      return jsonResponse({ error: 'FLASHCARD_PAYLOAD_TOO_LARGE' }, 413);
    }
    flashcardState = body.flashcardState as Record<string, unknown>;
  }

  try {
    const sql = getSql(env);

    for (const s of toSave) {
      await sql`
        INSERT INTO exam_sessions (
          user_id, id, title, mode, official_type, exam_set,
          completed_at, duration_sec, total_score, max_score, toefl_scaled, payload
        )
        VALUES (
          ${user.id},
          ${s.id},
          ${s.title},
          ${s.mode},
          ${s.officialType},
          ${s.examSet},
          ${s.completedAt},
          ${s.durationSec},
          ${s.totalScore},
          ${s.maxScore},
          ${s.toeflScaled},
          ${JSON.stringify(s.payload)}::jsonb
        )
        ON CONFLICT (user_id, id) DO UPDATE SET
          title = EXCLUDED.title,
          total_score = EXCLUDED.total_score,
          max_score = EXCLUDED.max_score,
          toefl_scaled = EXCLUDED.toefl_scaled,
          payload = EXCLUDED.payload
      `;
    }

    if (
      masteredMaterialIds !== undefined ||
      sscasnChecklistIds !== undefined ||
      bookmarkedFormationIds !== undefined ||
      bookmarkedQuestionIds !== undefined ||
      flashcardState !== undefined
    ) {
      try {
        const existingRows = await sql`
          SELECT mastered_material_ids, sscasn_checklist_ids, bookmarked_formation_ids, bookmarked_question_ids, flashcard_state
          FROM user_progress
          WHERE user_id = ${user.id}
          LIMIT 1
        `;
        const existing = existingRows[0] as
          | {
              mastered_material_ids: string[] | null;
              sscasn_checklist_ids: string[] | null;
              bookmarked_formation_ids: string[] | null;
              bookmarked_question_ids: string[] | null;
              flashcard_state: Record<string, unknown> | null;
            }
          | undefined;

        const nextMastered = masteredMaterialIds ?? existing?.mastered_material_ids ?? [];
        const nextChecklist = sscasnChecklistIds ?? existing?.sscasn_checklist_ids ?? [];
        const nextFormations = bookmarkedFormationIds ?? existing?.bookmarked_formation_ids ?? [];
        const nextQuestions = bookmarkedQuestionIds ?? existing?.bookmarked_question_ids ?? [];
        const nextFlashcards = flashcardState ?? existing?.flashcard_state ?? null;

        await sql`
          INSERT INTO user_progress (
            user_id,
            mastered_material_ids,
            sscasn_checklist_ids,
            bookmarked_formation_ids,
            bookmarked_question_ids,
            flashcard_state,
            updated_at
          )
          VALUES (
            ${user.id},
            ${JSON.stringify(nextMastered)}::jsonb,
            ${JSON.stringify(nextChecklist)}::jsonb,
            ${JSON.stringify(nextFormations)}::jsonb,
            ${JSON.stringify(nextQuestions)}::jsonb,
            ${nextFlashcards ? JSON.stringify(nextFlashcards) : null}::jsonb,
            NOW()
          )
          ON CONFLICT (user_id) DO UPDATE SET
            mastered_material_ids = EXCLUDED.mastered_material_ids,
            sscasn_checklist_ids = EXCLUDED.sscasn_checklist_ids,
            bookmarked_formation_ids = EXCLUDED.bookmarked_formation_ids,
            bookmarked_question_ids = EXCLUDED.bookmarked_question_ids,
            flashcard_state = EXCLUDED.flashcard_state,
            updated_at = NOW()
        `;
      } catch {
        // Fallback when migration 003 hasn't been applied yet
        const existingRows = await sql`
          SELECT mastered_material_ids, sscasn_checklist_ids
          FROM user_progress
          WHERE user_id = ${user.id}
          LIMIT 1
        `;
        const existing = existingRows[0] as
          | { mastered_material_ids: string[] | null; sscasn_checklist_ids: string[] | null }
          | undefined;

        const nextMastered = masteredMaterialIds ?? existing?.mastered_material_ids ?? [];
        const nextChecklist = sscasnChecklistIds ?? existing?.sscasn_checklist_ids ?? [];

        await sql`
          INSERT INTO user_progress (user_id, mastered_material_ids, sscasn_checklist_ids, updated_at)
          VALUES (
            ${user.id},
            ${JSON.stringify(nextMastered)}::jsonb,
            ${JSON.stringify(nextChecklist)}::jsonb,
            NOW()
          )
          ON CONFLICT (user_id) DO UPDATE SET
            mastered_material_ids = EXCLUDED.mastered_material_ids,
            sscasn_checklist_ids = EXCLUDED.sscasn_checklist_ids,
            updated_at = NOW()
        `;
      }
    }

    return jsonResponse({ ok: true, savedCount: toSave.length });
  } catch (err) {
    console.error('POST /api/history error:', err);
    return jsonResponse({ error: 'DATABASE_ERROR' }, 500);
  }
};

export const onRequestDelete: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;
  if (!verifySameOrigin(request)) {
    return jsonResponse({ error: 'FORBIDDEN_ORIGIN' }, 403);
  }
  if (!isCloudConfigured(env)) {
    return jsonResponse({ error: 'CLOUD_NOT_CONFIGURED' }, 503);
  }

  const user = await getAuthenticatedUser(request, env);
  if (!user) {
    return jsonResponse({ error: 'UNAUTHORIZED' }, 401);
  }

  const id = new URL(request.url).searchParams.get('id')?.trim();
  if (!id || id.length > 80 || !/^[a-zA-Z0-9_-]+$/.test(id)) {
    return jsonResponse({ error: 'INVALID_SESSION_ID' }, 400);
  }

  try {
    const sql = getSql(env);
    await sql`
      DELETE FROM exam_sessions
      WHERE user_id = ${user.id} AND id = ${id}
    `;
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error('DELETE /api/history error:', err);
    return jsonResponse({ error: 'DATABASE_ERROR' }, 500);
  }
};
