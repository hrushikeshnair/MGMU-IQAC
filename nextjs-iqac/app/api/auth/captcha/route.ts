import { NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';

export async function GET() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  
  // Generate new captcha
  const captcha = Math.random().toString().slice(2, 7);
  session.captcha = captcha;
  await session.save();
  
  return NextResponse.json({ captcha });
}
