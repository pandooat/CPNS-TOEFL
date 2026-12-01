import { parseCookies, randomToken, sha256Base64Url } from './crypto';
import { getSql, type CloudflareEnv } from './env';

export const SESSION_COOKIE_NAME = 'lokauji_session';
export const OAUTH_COOKIE_NAME = 'lokauji_oauth_tx';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days
export const OAUTH_TX_TTL_SECONDS = 60 * 10; // 10 minutes

export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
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
  const rows = await sql`
    SELECT u.id, u.email, u.name, u.avatar_url
    FROM auth_sessions s
    INNER JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ${tokenHash}
      AND s.expires_at > NOW()
    LIMIT 1
  `;

  const row = rows[0] as
    | { id: string; email: string; name: string; avatar_url: string | null }
    | undefined;
  if (!row) return null;

  return {
    id: row.id,
    email: row.email,
    name: row.name,
    avatarUrl: row.avatar_url ?? null,
  };
}

export async function deleteUserSession(request: Request, env: CloudflareEnv): Promise<void> {
  const cookies = parseCookies(request.headers.get('cookie'));
  const rawToken = cookies[SESSION_COOKIE_NAME];
  if (!rawToken) return;
  const tokenHash = await sha256Base64Url(rawToken);
  const sql = getSql(env);
  await sql`DELETE FROM auth_sessions WHERE token_hash = ${tokenHash}`;
}
