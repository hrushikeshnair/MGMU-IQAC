import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { loadInstitutes, saveInstitutes } from '@/lib/db/storage';

export async function GET() {
  const institutes = loadInstitutes();
  return NextResponse.json({ institutes });
}

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (!session.is_admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { institute_name } = body;

  if (!institute_name || institute_name.trim() === '') {
    return NextResponse.json({ error: 'Institute name required' }, { status: 400 });
  }

  const institutes = loadInstitutes();
  
  if (!institutes.includes(institute_name)) {
    institutes.push(institute_name);
    saveInstitutes(institutes);
  }

  return NextResponse.json({ success: true, institutes });
}

export async function DELETE(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (!session.is_admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { institute_name } = body;

  const institutes = loadInstitutes();
  const index = institutes.indexOf(institute_name);
  
  if (index > -1) {
    institutes.splice(index, 1);
    saveInstitutes(institutes);
    
    if (session.selected_institute === institute_name) {
      session.selected_institute = undefined;
      await session.save();
    }
  }

  return NextResponse.json({ success: true, institutes });
}
