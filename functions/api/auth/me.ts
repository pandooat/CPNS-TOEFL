import { getAuthenticatedUser } from '../../_lib/auth';
import { isCloudConfigured, jsonResponse, type CloudflareEnv } from '../../_lib/env';

export const onRequestGet: PagesFunction<CloudflareEnv> = async (context) => {
  const { request, env } = context;

  if (!isCloudConfigured(env)) {
    return jsonResponse({ configured: false, user: null }, 200);
  }

  try {
    const user = await getAuthenticatedUser(request, env);
    return jsonResponse({ configured: true, user }, 200);
  } catch (err) {
    console.error('Auth me error:', err);
    return jsonResponse({ configured: true, user: null, error: 'AUTH_CHECK_FAILED' }, 200);
  }
};
