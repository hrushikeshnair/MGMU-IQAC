import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData, REQUIRED_APPROVERS } from '@/lib/session';
import { loadFacultyReports, saveFacultyReports, FacultyReport } from '@/lib/db/storage';

const ALLOWED_ROLES = ['faculty', ...REQUIRED_APPROVERS];

export async function GET() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (!ALLOWED_ROLES.includes(session.role || '') && !session.is_admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const reports = loadFacultyReports();
  return NextResponse.json({ reports });
}

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (!ALLOWED_ROLES.includes(session.role || '')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const reports = loadFacultyReports();

  // Faculty creating a report
  if (session.role === 'faculty') {
    const { report_title, report_content } = body;

    if (!report_title || !report_content) {
      return NextResponse.json({ error: 'Title and content required' }, { status: 400 });
    }

    const report: FacultyReport = {
      title: report_title,
      content: report_content,
      date: new Date().toISOString(),
      status: 'pending',
      auditor_notes: '',
      approvals: {},
    };

    reports.push(report);
    saveFacultyReports(reports);

    return NextResponse.json({ success: true, report });
  }

  // Approver roles approving/rejecting
  if (REQUIRED_APPROVERS.includes(session.role || '')) {
    const { report_index, action, approver_notes } = body;

    if (report_index < 0 || report_index >= reports.length) {
      return NextResponse.json({ error: 'Invalid report index' }, { status: 400 });
    }

    const report = reports[report_index];
    if (!report.approvals) {
      report.approvals = {};
    }

    const userRole = session.role!; // Already checked in if condition

    if (action === 'approve') {
      report.approvals[userRole] = {
        decision: 'approved',
        notes: approver_notes || '',
        time: new Date().toISOString(),
      };
    } else if (action === 'reject') {
      report.approvals[userRole] = {
        decision: 'rejected',
        notes: approver_notes || '',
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

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}
