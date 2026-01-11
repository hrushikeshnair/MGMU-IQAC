import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { loadFacultyDetails, saveFacultyDetails, FacultyDetail } from '@/lib/db/storage';

const ALLOWED_ROLES = ['faculty', 'iqac_coordinators', 'director', 'university_iqac_coordination', 'registrar'];

export async function GET() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (!ALLOWED_ROLES.includes(session.role || '') && !session.is_admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const details = loadFacultyDetails();
  return NextResponse.json({ details });
}

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (session.role !== 'faculty') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { name, email, phone, department } = body;

  const entry: FacultyDetail = {
    name: name || '',
    email: email || '',
    phone: phone || '',
    department: department || '',
    created_at: new Date().toISOString(),
  };

  const details = loadFacultyDetails();
  details.push(entry);
  saveFacultyDetails(details);

  return NextResponse.json({ success: true, entry });
}
