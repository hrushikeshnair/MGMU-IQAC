import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { loadGrades, saveGrades } from '@/lib/db/storage';

export async function GET() {
  const grades = loadGrades();
  return NextResponse.json({ grades });
}

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (session.role !== 'auditor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { institute, grade } = body;

  if (!institute || !grade) {
    return NextResponse.json({ error: 'Institute and grade required' }, { status: 400 });
  }

  const grades = loadGrades();
  grades[institute] = grade;
  saveGrades(grades);

  return NextResponse.json({ success: true, grades });
}
