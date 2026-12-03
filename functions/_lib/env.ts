import { neon } from '@neondatabase/serverless';

export interface CloudflareEnv {
  DATABASE_URL?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  SUPERADMIN_EMAILS?: string;
}

export function isSuperadminEmail(env: CloudflareEnv, email: string): boolean {
  const raw = env.SUPERADMIN_EMAILS?.trim();
  if (!raw || !email) return false;
  const target = email.trim().toLowerCase();
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
    .includes(target);
}

export function isCloudConfigured(env: CloudflareEnv): boolean {
  return Boolean(
    env.DATABASE_URL?.trim() &&
      env.GOOGLE_CLIENT_ID?.trim() &&
      env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

export function getSql(env: CloudflareEnv) {
  const url = env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error('DATABASE_URL belum dikonfigurasi.');
  }
  return neon(url);
}

export function isSecureRequest(request: Request): boolean {
  const url = new URL(request.url);
  if (url.protocol === 'https:') return true;
  const forwardedProto = request.headers.get('x-forwarded-proto');
  return forwardedProto === 'https';
}

/**
 * Defense-in-depth CSRF check for state-changing endpoints (POST/DELETE).
 * Ensures browser requests originate from the exact same origin.
 */
export function verifySameOrigin(request: Request): boolean {
  const reqOrigin = new URL(request.url).origin;
  const origin = request.headers.get('origin');
  if (origin) {
    return origin === reqOrigin;
  }
  const referer = request.headers.get('referer');
  if (referer) {
    try {
      return new URL(referer).origin === reqOrigin;
    } catch {
      return false;
    }
  }
  return false;
}

export function jsonResponse(
  body: unknown,
  status = 200,
  extraHeaders?: Record<string, string | string[]>
): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    Pragma: 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });

  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      if (Array.isArray(value)) {
        for (const v of value) headers.append(key, v);
      } else {
        headers.set(key, value);
      }
    }
  }

  return new Response(JSON.stringify(body), { status, headers });
}
