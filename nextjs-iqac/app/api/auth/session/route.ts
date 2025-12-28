import { NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';

export async function GET() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  
  return NextResponse.json({
    isLoggedIn: session.isLoggedIn || false,
    is_admin: session.is_admin || false,
    role: session.role || null,
    selected_institute: session.selected_institute || null,
  });
}
