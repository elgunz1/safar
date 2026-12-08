import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { authCookieOptions, configuredSupabase } from './lib/supabase-server';

export async function proxy(request) {
  const settings = configuredSupabase();
  let response = NextResponse.next({ request });
  if (settings && request.nextUrl.pathname === '/admin') {
    const client = createServerClient(settings.url, settings.key, {
      cookieOptions: authCookieOptions,
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (values, headers) => {
          for (const { name, value } of values) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of values) response.cookies.set(name, value, options);
          for (const [key, value] of Object.entries(headers ?? {})) response.headers.set(key, value);
        },
      },
    });
    if (request.cookies.getAll().some(({ name }) => name.startsWith('sb-') && name.includes('-auth-token'))) {
      await client.auth.getClaims();
    }
  }
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export const config = { matcher: ['/admin/:path*'] };
