import { getAuthenticatedUser, mapExtendedUserRow } from '../_lib/auth';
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

  try {
    const sql = getSql(env);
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

    const updatedRow = rows[0];
    if (!updatedRow) {
      return jsonResponse({ error: 'USER_NOT_FOUND', message: 'Akun tidak ditemukan.' }, 404);
    }

    const updatedUser = mapExtendedUserRow(updatedRow as Parameters<typeof mapExtendedUserRow>[0], env);
    return jsonResponse({ ok: true, user: updatedUser }, 200);
  } catch (err) {
    const code = (err as { code?: string })?.code;
    const msg = err instanceof Error ? err.message : String(err);
    if (code === '42703' || msg.includes('does not exist')) {
      return jsonResponse(
        {
          error: 'MIGRATION_REQUIRED',
          message:
            'Kolom profil belum tersedia di database. Jalankan db/migrations/002_user_profile_and_tier.sql di Neon SQL Editor.',
        },
        503
      );
    }
    console.error('POST /api/profile error:', err);
    return jsonResponse(
      { error: 'DATABASE_ERROR', message: 'Gagal menyimpan profil ke server. Coba lagi sebentar.' },
      500
    );
  }
};
