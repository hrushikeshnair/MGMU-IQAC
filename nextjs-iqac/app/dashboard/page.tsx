'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';

interface SessionData {
  isLoggedIn: boolean;
  is_admin: boolean;
  role: string | null;
}

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const response = await fetch('/api/auth/session');
      const data = await response.json();

      if (!data.isLoggedIn) {
        router.push('/login');
        return;
      }

      setSession(data);
    } catch (error) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation role={session.role || undefined} isAdmin={session.is_admin || session.is_admin} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Welcome to Your Dashboard
          </h1>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {session.role === 'faculty' && (
              <>
                <DashboardCard
                  title="Submit Faculty Details"
                  description="Update your personal and professional information"
                  link="/faculty-details"
                  color="blue"
                />
                <DashboardCard
                  title="Submit Reports"
                  description="Create and submit your faculty reports"
                  link="/faculty-reports"
                  color="green"
                />
                <DashboardCard
                  title="Research Papers"
                  description="Submit your research publications"
                  link="/research-submissions"
                  color="purple"
                />
              </>
            )}

            {session.role === 'auditor' && (
              <>
                <DashboardCard
                  title="Audit Reports"
                  description="Review and audit faculty reports"
                  link="/audit-reports"
                  color="red"
                />
                <DashboardCard
                  title="Conduct Audit"
                  description="Perform detailed audits with questionnaire"
                  link="/audit-reports"
                  color="orange"
                />
                <DashboardCard
                  title="Assign Grades"
                  description="Grade institutes based on audits"
                  link="/assign-grades"
                  color="yellow"
                />
              </>
            )}

            {session.is_admin && (
              <DashboardCard
                title="Manage Institutes"
                description="Add or remove institutes"
                link="/admin"
                color="indigo"
              />
            )}

            {session.role && ['hod', 'iqac_coordinators', 'director', 'vice_chancellor', 'registrar', 'university_iqac_coordination'].includes(session.role) && (
              <>
                <DashboardCard
                  title="Review Faculty Details"
                  description="View submitted faculty information"
                  link="/faculty-details"
                  color="teal"
                />
                <DashboardCard
                  title="Approve Reports"
                  description="Review and approve faculty reports"
                  link="/faculty-reports"
                  color="cyan"
                />
              </>
            )}

            <DashboardCard
              title="View Credits"
              description="Check institute grades and credits"
              link="/credits"
              color="gray"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface DashboardCardProps {
  title: string;
  description: string;
  link: string;
  color: string;
}

function DashboardCard({ title, description, link, color }: DashboardCardProps) {
  const colorClasses: { [key: string]: string } = {
    blue: 'bg-blue-500 hover:bg-blue-600',
    green: 'bg-green-500 hover:bg-green-600',
    purple: 'bg-purple-500 hover:bg-purple-600',
    red: 'bg-red-500 hover:bg-red-600',
    orange: 'bg-orange-500 hover:bg-orange-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600',
    indigo: 'bg-indigo-500 hover:bg-indigo-600',
    teal: 'bg-teal-500 hover:bg-teal-600',
    cyan: 'bg-cyan-500 hover:bg-cyan-600',
    gray: 'bg-gray-500 hover:bg-gray-600',
  };

  return (
    <a
      href={link}
      className={`block p-6 rounded-lg shadow-lg text-white transition-all hover:shadow-xl ${
        colorClasses[color] || colorClasses.gray
      }`}
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-white/90 text-sm">{description}</p>
    </a>
  );
}
