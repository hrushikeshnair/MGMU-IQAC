import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { loadFacultyReports, saveFacultyReports, loadGrades, saveGrades } from '@/lib/db/storage';

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (session.role !== 'auditor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { report_index, audit_answers, auditor_notes, grade, institute } = body;

  const reports = loadFacultyReports();

  if (report_index < 0 || report_index >= reports.length) {
    return NextResponse.json({ error: 'Invalid report index' }, { status: 400 });
  }

  const report = reports[report_index];
  report.audit_answers = audit_answers || {};
  report.auditor_notes = auditor_notes || '';
  report.audit_grade = grade || '';
  report.audited_institute = institute || '';

  saveFacultyReports(reports);

  // Update grades if institute and grade provided
  if (institute && grade) {
    const grades = loadGrades();
    grades[institute] = grade;
    saveGrades(grades);
  }

  return NextResponse.json({ success: true, report });
}
