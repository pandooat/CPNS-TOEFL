import {
  ensureProfileSchema,
  getAuthenticatedUser,
  isMissingColumnError,
  mapExtendedUserRow,
} from '../_lib/auth';
import {
  getSql,
  isCloudConfigured,
  jsonResponse,
  verifySameOrigin,
  type CloudflareEnv,
} from '../_lib/env';
import { validateUserProfilePayload } from '../_lib/validation';

export const onRequestGet: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;
  if (!isCloudConfigured(env)) {
    return jsonResponse({ error: 'CLOUD_NOT_CONFIGURED' }, 503);
  }
  const user = await getAuthenticatedUser(request, env);
  if (!user) {
    return jsonResponse({ error: 'UNAUTHORIZED' }, 401);
  }
  return jsonResponse({ user }, 200);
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'INVALID_JSON', message: 'Format data tidak valid.' }, 400);
  }

  const validated = validateUserProfilePayload(body);
  if ('error' in validated) {
    return jsonResponse({ error: 'VALIDATION_ERROR', message: validated.error }, 400);
  }

  const { name, whatsapp, domicileProvince, domicileCity, birthDate } = validated.data;
  const sql = getSql(env);

  const runProfileUpdate = async () => {
    const rows = await sql`
      UPDATE users
      SET
        name = ${name},
        whatsapp = ${whatsapp},
        domicile_province = ${domicileProvince},
        domicile_city = ${domicileCity},
        birth_date = ${birthDate}::date,
        profile_completed_at = COALESCE(profile_completed_at, NOW())
      WHERE id = ${user.id}
      RETURNING
        id,
        email,
        name,
        avatar_url,
        whatsapp,
        domicile_province,
        domicile_city,
        birth_date,
        profile_completed_at,
        tier,
        tier_expires_at,
        role
    `;
    return rows[0];
  };

  try {
    let updatedRow;
    try {
      updatedRow = await runProfileUpdate();
    } catch (firstErr) {
      if (!isMissingColumnError(firstErr)) {
        throw firstErr;
      }
      // Automatically apply idempotent profile schema migration and retry once
      const migrated = await ensureProfileSchema(env);
      if (!migrated) {
        throw firstErr;
      }
      updatedRow = await runProfileUpdate();
    }

    if (!updatedRow) {
      return jsonResponse({ error: 'USER_NOT_FOUND', message: 'Akun tidak ditemukan.' }, 404);
    }

    const updatedUser = mapExtendedUserRow(
      updatedRow as Parameters<typeof mapExtendedUserRow>[0],
      env
    );
    return jsonResponse({ ok: true, user: updatedUser }, 200);
  } catch (err) {
    console.error('POST /api/profile error:', err);
    return jsonResponse(
      {
        error: 'DATABASE_ERROR',
        message: 'Terjadi kendala saat menyimpan data profil. Silakan coba kembali beberapa saat lagi.',
      },
      500
    );
  }
};
