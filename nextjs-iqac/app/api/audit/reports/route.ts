import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData, REQUIRED_APPROVERS } from '@/lib/session';
import { loadFacultyReports, saveFacultyReports } from '@/lib/db/storage';

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (session.role !== 'auditor') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { report_index, status, auditor_notes } = body;

  const reports = loadFacultyReports();

  if (report_index < 0 || report_index >= reports.length) {
    return NextResponse.json({ error: 'Invalid report index' }, { status: 400 });
  }

  const report = reports[report_index];
  report.auditor_notes = auditor_notes || '';

  if (!report.approvals) {
    report.approvals = {};
  }

  if (status === 'approved') {
    report.approvals['auditor'] = {
      decision: 'approved',
      notes: auditor_notes || '',
      time: new Date().toISOString(),
    };
  } else if (status === 'rejected') {
    report.approvals['auditor'] = {
      decision: 'rejected',
      notes: auditor_notes || '',
      time: new Date().toISOString(),
    };
  }

  // Recompute overall status
  const decisions = Object.values(report.approvals).map((a) => a.decision);
  if (decisions.includes('rejected')) {
    report.status = 'rejected';
  } else {
    const allApproved = REQUIRED_APPROVERS.every(
      (r) => report.approvals[r] && report.approvals[r].decision === 'approved'
    );
    report.status = allApproved ? 'approved' : 'pending';
  }

  saveFacultyReports(reports);

  return NextResponse.json({ success: true, report });
}
