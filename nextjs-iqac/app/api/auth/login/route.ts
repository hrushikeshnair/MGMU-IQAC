import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, CREDENTIALS, SessionData } from '@/lib/session';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { login_by, password, captcha } = body;

  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  // Verify captcha
  if (captcha !== session.captcha) {
    // Generate new captcha
    session.captcha = Math.random().toString().slice(2, 7);
    await session.save();
    return NextResponse.json({ success: false, message: 'Invalid captcha' }, { status: 400 });
  }

  // Verify credentials
  const expectedPassword = CREDENTIALS[login_by];
  if (!expectedPassword || password !== expectedPassword) {
    // Generate new captcha
    session.captcha = Math.random().toString().slice(2, 7);
    await session.save();
    return NextResponse.json({ success: false, message: 'Invalid Credentials' }, { status: 400 });
  }

  // Successful login
  session.isLoggedIn = true;
  session.role = login_by;
  session.captcha = undefined;

  // Check if admin
  if (login_by === 'university_iqac_coordination' || login_by === 'registrar') {
    session.is_admin = true;
  }

  await session.save();

  return NextResponse.json({ 
    success: true, 
    is_admin: session.is_admin,
    role: login_by 
  });
}

export async function GET() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  
  // Generate captcha if not exists
  if (!session.captcha) {
    session.captcha = Math.random().toString().slice(2, 7);
    await session.save();
  }

  return NextResponse.json({ captcha: session.captcha });
}
