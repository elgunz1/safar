import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function configuredSupabase() {
  const url = process.env.SAFAR_SUPABASE_URL;
  const key = process.env.SAFAR_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

export const authCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production' || process.env.SAFAR_SITE_URL?.startsWith('https://'),
};

export async function createSessionClient({ writable = false } = {}) {
  const settings = configuredSupabase();
  if (!settings) return null;

  const jar = await cookies();
  return createServerClient(settings.url, settings.key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (values) => {
        if (writable) {
          for (const { name, value, options } of values) jar.set(name, value, options);
        }
      },
    },
  });
}

export async function adminContext({ writable = false } = {}) {
  const client = await createSessionClient({ writable });
  if (!client) return { status: 'unconfigured' };

  const { data, error } = await client.auth.getUser();
  if (error || !data.user) return { client, status: 'signed-out' };
  const email = data.user.email?.toLowerCase();
  if (!email || !data.user.email_confirmed_at) return { client, status: 'denied' };

  const { data: membership, error: membershipError } = await client
    .from('safar_admins').select('email').eq('email', email).maybeSingle();
  if (membershipError) return { client, status: 'unavailable' };
  if (!membership) return { client, status: 'denied' };
  return { client, status: 'admin', email };
}
