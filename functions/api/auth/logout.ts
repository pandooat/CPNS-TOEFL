import { SESSION_COOKIE_NAME, deleteUserSession } from '../../_lib/auth';
import { clearCookie } from '../../_lib/crypto';
import {
  isCloudConfigured,
  isSecureRequest,
  jsonResponse,
  verifySameOrigin,
  type CloudflareEnv,
} from '../../_lib/env';

export const onRequestPost: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;
  if (!verifySameOrigin(request)) {
    return jsonResponse({ error: 'FORBIDDEN_ORIGIN' }, 403);
  }

  if (isCloudConfigured(env)) {
    try {
      await deleteUserSession(request, env);
    } catch (err) {
      console.error('Logout DB cleanup error:', err);
    }
  }

  const expiredCookie = clearCookie(SESSION_COOKIE_NAME, isSecureRequest(request));
  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': expiredCookie });
};
