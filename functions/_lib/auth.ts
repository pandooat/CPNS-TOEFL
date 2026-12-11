import { parseCookies, randomToken, sha256Base64Url } from './crypto';
import { getSql, isSuperadminEmail, type CloudflareEnv } from './env';

export const SESSION_COOKIE_NAME = 'lokauji_session';
export const OAUTH_COOKIE_NAME = 'lokauji_oauth_tx';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days
export const OAUTH_TX_TTL_SECONDS = 60 * 10; // 10 minutes

export type UserTier = 'member' | 'pro';

export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  whatsapp: string | null;
  domicileProvince: string | null;
  domicileCity: string | null;
  birthDate: string | null; // YYYY-MM-DD
  profileCompleted: boolean;
  tier: UserTier;
  tierExpiresAt: string | null;
  isSuperadmin: boolean;
}

interface ExtendedUserRow {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  whatsapp: string | null;
  domicile_province: string | null;
  domicile_city: string | null;
  birth_date: string | Date | null;
  profile_completed_at: string | Date | null;
  tier: string | null;
  tier_expires_at: string | Date | null;
  role: string | null;
}

interface LegacyUserRow {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
}

function formatDateOnly(val: string | Date | null | undefined): string | null {
  if (!val) return null;
  if (val instanceof Date) {
    return Number.isNaN(val.getTime()) ? null : val.toISOString().slice(0, 10);
  }
  const str = String(val).trim();
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(str);
  return match ? match[1] : null;
}

function formatIso(val: string | Date | null | undefined): string | null {
  if (!val) return null;
  if (val instanceof Date) {
    return Number.isNaN(val.getTime()) ? null : val.toISOString();
  }
  const parsed = Date.parse(String(val));
  return Number.isNaN(parsed) ? null : new Date(parsed).toISOString();
}

export function mapExtendedUserRow(row: ExtendedUserRow, env: CloudflareEnv): AuthenticatedUser {
  const isSuperadmin = row.role === 'superadmin' || isSuperadminEmail(env, row.email);
  const tierExpiresAt = formatIso(row.tier_expires_at);
  const isProActive =
    row.tier === 'pro' && (!tierExpiresAt || Date.parse(tierExpiresAt) > Date.now());
  const effectiveTier: UserTier = isSuperadmin || isProActive ? 'pro' : 'member';

  return {
    id: row.id,
    email: row.email,
    name: row.name,
    avatarUrl: row.avatar_url ?? null,
    whatsapp: row.whatsapp ?? null,
    domicileProvince: row.domicile_province ?? null,
    domicileCity: row.domicile_city ?? null,
    birthDate: formatDateOnly(row.birth_date),
    profileCompleted: Boolean(
      row.profile_completed_at &&
        row.whatsapp &&
        row.domicile_province &&
        row.domicile_city &&
        row.birth_date
    ),
    tier: effectiveTier,
    tierExpiresAt,
    isSuperadmin,
  };
}

export async function createUserSession(env: CloudflareEnv, userId: string): Promise<string> {
  const sql = getSql(env);
  const rawToken = randomToken(32);
  const tokenHash = await sha256Base64Url(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();

  await sql`
    INSERT INTO auth_sessions (token_hash, user_id, expires_at)
    VALUES (${tokenHash}, ${userId}, ${expiresAt})
  `;

  // Opportunistic expired-session pruning for this user
  await sql`
    DELETE FROM auth_sessions
    WHERE user_id = ${userId} AND expires_at <= NOW()
  `;

  return rawToken;
}

export function isMissingColumnError(err: unknown): boolean {
  const code = (err as { code?: string })?.code;
  const msg = err instanceof Error ? err.message : String(err);
  return code === '42703' || msg.includes('does not exist');
}

let profileSchemaEnsurePromise: Promise<boolean> | null = null;

/**
 * Ensures migration 002 profile columns & indexes exist in Neon PostgreSQL.
 * All statements are idempotent (ADD COLUMN IF NOT EXISTS / CREATE INDEX IF NOT EXISTS),
 * executed one statement per query for full @neondatabase/serverless HTTP compatibility.
 */
export async function ensureProfileSchema(env: CloudflareEnv): Promise<boolean> {
  if (!profileSchemaEnsurePromise) {
    profileSchemaEnsurePromise = (async () => {
      const sql = getSql(env);
      await sql`
        ALTER TABLE users
          ADD COLUMN IF NOT EXISTS whatsapp TEXT,
          ADD COLUMN IF NOT EXISTS domicile_province TEXT,
          ADD COLUMN IF NOT EXISTS domicile_city TEXT,
          ADD COLUMN IF NOT EXISTS birth_date DATE,
          ADD COLUMN IF NOT EXISTS profile_completed_at TIMESTAMPTZ,
          ADD COLUMN IF NOT EXISTS tier TEXT NOT NULL DEFAULT 'member'
            CHECK (tier IN ('member', 'pro')),
          ADD COLUMN IF NOT EXISTS tier_expires_at TIMESTAMPTZ,
          ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user'
            CHECK (role IN ('user', 'superadmin'))
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS idx_users_profile_completed
          ON users(profile_completed_at)
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS idx_users_tier
          ON users(tier)
      `;
      await sql`
        ALTER TABLE user_progress
          ADD COLUMN IF NOT EXISTS participant_profile JSONB,
          ADD COLUMN IF NOT EXISTS flashcard_state JSONB
      `;
      return true;
    })().catch((err) => {
      profileSchemaEnsurePromise = null;
      console.error('ensureProfileSchema failed:', err);
      return false;
    });
  }
  return profileSchemaEnsurePromise;
}

export async function getAuthenticatedUser(
  request: Request,
  env: CloudflareEnv
): Promise<AuthenticatedUser | null> {
  const cookies = parseCookies(request.headers.get('cookie'));
  const rawToken = cookies[SESSION_COOKIE_NAME];
  if (!rawToken || rawToken.length < 24 || rawToken.length > 128) {
    return null;
  }

  const tokenHash = await sha256Base64Url(rawToken);
  const sql = getSql(env);

  const queryExtended = async (): Promise<AuthenticatedUser | null> => {
    const rows = await sql`
      SELECT
        u.id,
        u.email,
        u.name,
        u.avatar_url,
        u.whatsapp,
        u.domicile_province,
        u.domicile_city,
        u.birth_date,
        u.profile_completed_at,
        u.tier,
        u.tier_expires_at,
        u.role
      FROM auth_sessions s
      INNER JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ${tokenHash}
        AND s.expires_at > NOW()
      LIMIT 1
    `;

    const row = rows[0] as ExtendedUserRow | undefined;
    if (!row) return null;
    return mapExtendedUserRow(row, env);
  };

  try {
    return await queryExtended();
  } catch (err) {
    if (isMissingColumnError(err)) {
      const migrated = await ensureProfileSchema(env);
      if (migrated) {
        try {
          return await queryExtended();
        } catch {
          // fall through to legacy select
        }
      }
      const legacyRows = await sql`
        SELECT u.id, u.email, u.name, u.avatar_url
        FROM auth_sessions s
        INNER JOIN users u ON u.id = s.user_id
        WHERE s.token_hash = ${tokenHash}
          AND s.expires_at > NOW()
        LIMIT 1
      `;
      const row = legacyRows[0] as LegacyUserRow | undefined;
      if (!row) return null;
      const isSuperadmin = isSuperadminEmail(env, row.email);
      return {
        id: row.id,
        email: row.email,
        name: row.name,
        avatarUrl: row.avatar_url ?? null,
        whatsapp: null,
        domicileProvince: null,
        domicileCity: null,
        birthDate: null,
        profileCompleted: false,
        tier: isSuperadmin ? 'pro' : 'member',
        tierExpiresAt: null,
        isSuperadmin,
      };
    }
    throw err;
  }
}

export async function deleteUserSession(request: Request, env: CloudflareEnv): Promise<void> {
  const cookies = parseCookies(request.headers.get('cookie'));
  const rawToken = cookies[SESSION_COOKIE_NAME];
  if (!rawToken) return;
  const tokenHash = await sha256Base64Url(rawToken);
  const sql = getSql(env);
  await sql`DELETE FROM auth_sessions WHERE token_hash = ${tokenHash}`;
}
