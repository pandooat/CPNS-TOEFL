import {
  OAUTH_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  createUserSession,
  ensureProfileSchema,
  isMissingColumnError,
} from '../../../_lib/auth';
import {
  clearCookie,
  parseCookies,
  serializeCookie,
  timingSafeEqual,
} from '../../../_lib/crypto';
import {
  getSql,
  isCloudConfigured,
  isSecureRequest,
  type CloudflareEnv,
} from '../../../_lib/env';
import { sanitizeReturnTo } from '../../../_lib/validation';

interface GoogleTokenResponse {
  access_token?: string;
  token_type?: string;
  error?: string;
}

interface GoogleUserInfo {
  sub?: string;
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
}

function redirectWithCookies(location: string, cookies: string[]): Response {
  const headers = new Headers({
    Location: location,
    'Cache-Control': 'no-store',
  });
  for (const c of cookies) {
    headers.append('Set-Cookie', c);
  }
  return new Response(null, { status: 302, headers });
}

export const onRequestGet: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);
  const secure = isSecureRequest(request);
  const clearOauthTx = clearCookie(OAUTH_COOKIE_NAME, secure);

  if (!isCloudConfigured(env)) {
    return redirectWithCookies(`${url.origin}/?auth=not_configured`, [clearOauthTx]);
  }

  const oauthError = url.searchParams.get('error');
  if (oauthError) {
    return redirectWithCookies(`${url.origin}/?auth=cancelled`, [clearOauthTx]);
  }

  const code = url.searchParams.get('code');
  const returnedState = url.searchParams.get('state');
  const cookies = parseCookies(request.headers.get('cookie'));
  const rawTx = cookies[OAUTH_COOKIE_NAME];

  if (!code || !returnedState || !rawTx) {
    return redirectWithCookies(`${url.origin}/?auth=invalid_state`, [clearOauthTx]);
  }

  let savedTx: { state?: string; verifier?: string; returnTo?: string };
  try {
    savedTx = JSON.parse(rawTx) as { state?: string; verifier?: string; returnTo?: string };
  } catch {
    return redirectWithCookies(`${url.origin}/?auth=invalid_state`, [clearOauthTx]);
  }
  const returnTo = sanitizeReturnTo(savedTx.returnTo);

  if (
    !savedTx.state ||
    !savedTx.verifier ||
    !timingSafeEqual(returnedState, savedTx.state)
  ) {
    return redirectWithCookies(`${url.origin}/?auth=invalid_state`, [clearOauthTx]);
  }

  try {
    const redirectUri = `${url.origin}/api/auth/google/callback`;
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: env.GOOGLE_CLIENT_ID!.trim(),
        client_secret: env.GOOGLE_CLIENT_SECRET!.trim(),
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
        code_verifier: savedTx.verifier,
      }),
    });

    if (!tokenRes.ok) {
      return redirectWithCookies(`${url.origin}/?auth=token_failed`, [clearOauthTx]);
    }

    const tokenJson = (await tokenRes.json()) as GoogleTokenResponse;
    if (!tokenJson.access_token) {
      return redirectWithCookies(`${url.origin}/?auth=token_failed`, [clearOauthTx]);
    }

    const profileRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: {
        Authorization: `Bearer ${tokenJson.access_token}`,
      },
    });

    if (!profileRes.ok) {
      return redirectWithCookies(`${url.origin}/?auth=profile_failed`, [clearOauthTx]);
    }

    const profile = (await profileRes.json()) as GoogleUserInfo;
    if (!profile.sub || !profile.email || profile.email_verified !== true) {
      return redirectWithCookies(`${url.origin}/?auth=unverified_email`, [clearOauthTx]);
    }

    const userId = `g_${profile.sub}`;
    const displayName = (profile.name?.trim() || profile.email.split('@')[0]).slice(0, 120);
    const avatarUrl =
      profile.picture && profile.picture.startsWith('https://')
        ? profile.picture.slice(0, 500)
        : null;

    const sql = getSql(env);
    let profileCompleted = false;
    const upsertExtended = async () => {
      const upserted = await sql`
        INSERT INTO users (id, google_sub, email, name, avatar_url, last_login_at)
        VALUES (${userId}, ${profile.sub}, ${profile.email!.toLowerCase()}, ${displayName}, ${avatarUrl}, NOW())
        ON CONFLICT (google_sub) DO UPDATE SET
          email = EXCLUDED.email,
          name = CASE
            WHEN users.profile_completed_at IS NULL THEN EXCLUDED.name
            ELSE users.name
          END,
          avatar_url = EXCLUDED.avatar_url,
          last_login_at = NOW()
        RETURNING profile_completed_at
      `;
      const row = upserted[0] as { profile_completed_at?: string | Date | null } | undefined;
      return Boolean(row?.profile_completed_at);
    };

    try {
      profileCompleted = await upsertExtended();
    } catch (upsertErr) {
      if (isMissingColumnError(upsertErr)) {
        const migrated = await ensureProfileSchema(env);
        if (migrated) {
          profileCompleted = await upsertExtended();
        } else {
          await sql`
            INSERT INTO users (id, google_sub, email, name, avatar_url, last_login_at)
            VALUES (${userId}, ${profile.sub}, ${profile.email.toLowerCase()}, ${displayName}, ${avatarUrl}, NOW())
            ON CONFLICT (google_sub) DO UPDATE SET
              email = EXCLUDED.email,
              name = EXCLUDED.name,
              avatar_url = EXCLUDED.avatar_url,
              last_login_at = NOW()
          `;
        }
      } else {
        throw upsertErr;
      }
    }

    const sessionToken = await createUserSession(env, userId);
    const sessionCookie = serializeCookie(SESSION_COOKIE_NAME, sessionToken, {
      maxAgeSec: SESSION_TTL_SECONDS,
      secure,
      httpOnly: true,
      sameSite: 'Lax',
      path: '/',
    });

    const targetPath = !profileCompleted
      ? '/lengkapi-profil'
      : returnTo === '/'
        ? '/dashboard'
        : returnTo;

    const dest = new URL(targetPath, url.origin);
    dest.searchParams.set('auth', 'success');

    return redirectWithCookies(dest.toString(), [clearOauthTx, sessionCookie]);
  } catch (err) {
    console.error('Google OAuth callback error:', err);
    return redirectWithCookies(`${url.origin}/?auth=server_error`, [clearOauthTx]);
  }
};
