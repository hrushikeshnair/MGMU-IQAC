import { NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { getGrades, saveGrades, getInstitutes } from '@/lib/storage';

export async function GET() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  
  if (session.role !== 'auditor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const grades = getGrades();
  const institutes = getInstitutes();
  
  return NextResponse.json({ grades, institutes });
}

export async function POST(request: Request) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  
  if (session.role !== 'auditor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const body = await request.json();
  const { institute, grade } = body;
  
  if (!institute || !grade) {
    return NextResponse.json({ error: 'Institute and grade required' }, { status: 400 });
  }
  
  const grades = getGrades();
  grades[institute] = grade;
  saveGrades(grades);
  
  return NextResponse.json({ success: true });
}
