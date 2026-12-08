import { NextResponse } from 'next/server';
import { createSessionClient } from '../../../../lib/supabase-server';

export async function GET(request) {
  const url = new URL(request.url);
  const destination = new URL('/admin', url);
  const code = url.searchParams.get('code');
  const client = await createSessionClient({ writable: true });
  if (!code || !client || (await client.auth.exchangeCodeForSession(code)).error) {
    destination.searchParams.set('confirmation', 'failed');
  }
  return NextResponse.redirect(destination);
}
