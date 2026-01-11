'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import { REQUIRED_APPROVERS, ROLE_DISPLAY } from '@/lib/session';


interface Session {
  isLoggedIn: boolean;
  role?: string;
  is_admin?: boolean;
}

interface FacultyReport {
  title: string;
  content: string;
  date: string;
  status: string;
  auditor_notes: string;
  approvals: Record<string, { decision: string; notes: string; time: string }>;
}

export default function FacultyReportsPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session>({ isLoggedIn: false });
  const [reports, setReports] = useState<FacultyReport[]>([]);
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  
  const ALLOWED_ROLES = ['faculty', ...REQUIRED_APPROVERS];
  
  useEffect(() => {
    fetchSession();
    fetchReports();
  }, []);
  
  const fetchSession = async () => {
    const res = await fetch('/api/auth/session');
    const data = await res.json();
    
    if (!data.isLoggedIn || !ALLOWED_ROLES.includes(data.role)) {
      router.push('/login');
      return;
    }
    
    setSession(data);
    setLoading(false);
  };
  
  const fetchReports = async () => {
    const res = await fetch('/api/faculty/reports');
    if (res.ok) {
      const data = await res.json();
      setReports(data.reports);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const res = await fetch('/api/faculty/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ report_title: formData.title, report_content: formData.content }),
    });
    
    if (res.ok) {
      setFormData({ title: '', content: '' });
      fetchReports();
    }
  };
  
  const handleApproval = async (idx: number, action: string, notes: string) => {
    await fetch('/api/faculty/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ report_index: idx, action, approver_notes: notes }),
    });
    
    fetchReports();
  };
  
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation role={session.role} isAdmin={session.is_admin} />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Faculty Reports</h1>
        
        {session.role === 'faculty' && (
          <div className="card mb-8">
            <h2 className="text-xl font-semibold mb-4">Submit New Report</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Report Title</label>
                <input
                  type="text"
                  className="input"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="label">Report Content</label>
                <textarea
                  className="input"
                  rows={6}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">Submit Report</button>
            </form>
          </div>
        )}
        
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">All Reports</h2>
          {reports.length === 0 ? (
            <p className="text-gray-500">No reports submitted yet</p>
          ) : (
            <div className="space-y-4">
              {reports.map((report, idx) => (
                <div key={idx} className="border rounded-lg p-4 bg-white">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold">{report.title}</h3>
                    <span className={`px-3 py-1 rounded text-sm ${
                      report.status === 'approved' ? 'bg-green-100 text-green-800' :
                      report.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{report.content}</p>
                  <p className="text-sm text-gray-500 mb-3">
                    Submitted: {new Date(report.date).toLocaleString()}
                  </p>
                  
                  <div className="mb-3">
                    <h4 className="font-semibold text-sm mb-2">Approvals:</h4>
                    {REQUIRED_APPROVERS.map(approver => {
                      const approval = report.approvals?.[approver];
                      return (
                        <div key={approver} className="text-sm">
                          <span className="font-medium">{ROLE_DISPLAY[approver]}:</span>{' '}
                          {approval ? (
                            <span className={approval.decision === 'approved' ? 'text-green-600' : 'text-red-600'}>
                              {approval.decision}
                            </span>
                          ) : (
                            <span className="text-gray-400">Pending</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  
                  {REQUIRED_APPROVERS.includes(session.role || '') && !report.approvals?.[session.role!] && (
                    <div className="mt-4 pt-4 border-t">
                      <h4 className="font-semibold mb-2">Your Approval</h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApproval(idx, 'approve', '')}
                          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            const notes = prompt('Enter rejection notes:');
                            if (notes) handleApproval(idx, 'reject', notes);
                          }}
                          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
