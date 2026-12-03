import { OAUTH_COOKIE_NAME, OAUTH_TX_TTL_SECONDS } from '../../../_lib/auth';
import { createPkcePair, randomToken, serializeCookie } from '../../../_lib/crypto';
import {
  isCloudConfigured,
  isSecureRequest,
  jsonResponse,
  type CloudflareEnv,
} from '../../../_lib/env';
import { sanitizeReturnTo } from '../../../_lib/validation';

export const onRequestGet: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;
  if (!isCloudConfigured(env)) {
    return jsonResponse(
      {
        error: 'GOOGLE_AUTH_NOT_CONFIGURED',
        message: 'Google Auth dan Neon DB belum dikonfigurasi pada environment server ini.',
      },
      503
    );
  }

  const url = new URL(request.url);
  const redirectUri = `${url.origin}/api/auth/google/callback`;
  const returnTo = sanitizeReturnTo(url.searchParams.get('returnTo'));
  const state = randomToken(32);
  const { verifier, challenge } = await createPkcePair();

  const txPayload = JSON.stringify({ state, verifier, returnTo });
  const oauthCookie = serializeCookie(OAUTH_COOKIE_NAME, txPayload, {
    maxAgeSec: OAUTH_TX_TTL_SECONDS,
    secure: isSecureRequest(request),
    httpOnly: true,
    sameSite: 'Lax',
    path: '/',
  });

  const googleAuthUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  googleAuthUrl.searchParams.set('client_id', env.GOOGLE_CLIENT_ID!.trim());
  googleAuthUrl.searchParams.set('redirect_uri', redirectUri);
  googleAuthUrl.searchParams.set('response_type', 'code');
  googleAuthUrl.searchParams.set('scope', 'openid email profile');
  googleAuthUrl.searchParams.set('state', state);
  googleAuthUrl.searchParams.set('code_challenge', challenge);
  googleAuthUrl.searchParams.set('code_challenge_method', 'S256');
  googleAuthUrl.searchParams.set('prompt', 'select_account');

  return new Response(null, {
    status: 302,
    headers: {
      Location: googleAuthUrl.toString(),
      'Set-Cookie': oauthCookie,
      'Cache-Control': 'no-store',
    },
  });
};
