/**
 * Central API base-URL helper.
 *
 * Set NEXT_PUBLIC_API_URL in your .env.local to point at the Laravel backend.
 * Example:
 *   NEXT_PUBLIC_API_URL=https://yourdomain.com/api
 *
 * When the variable is absent we fall back to the Next.js built-in routes
 * (/api/...) so local development still works without any Laravel install.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? '';

/**
 * Build a full URL for the given path.
 * e.g. apiUrl('/projects') → 'https://yourdomain.com/api/projects'
 *      apiUrl('/auth/login') → 'https://yourdomain.com/api/auth/login'
 */
export function apiUrl(path: string): string {
  // Normalise so we never get double slashes
  const base = API_BASE.replace(/\/$/, '');
  const route = path.startsWith('/') ? path : `/${path}`;
  return `${base}${route}`;
}

/**
 * A thin wrapper around fetch that:
 *  - Automatically prepends the correct base URL
 *  - Always sends credentials (cookies) so the admin session works cross-origin
 *  - Defaults Content-Type to application/json for non-FormData bodies
 */
export async function apiFetch(
  path: string,
  init?: RequestInit
): Promise<Response> {
  const url = apiUrl(path);

  const headers: HeadersInit = { ...(init?.headers ?? {}) };

  // Only set JSON content-type if the body is not FormData
  if (!(init?.body instanceof FormData)) {
    (headers as Record<string, string>)['Content-Type'] = 'application/json';
  }

  return fetch(url, {
    credentials: 'include', // required for cookie-based auth across origins
    ...init,
    headers,
  });
}
