'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface NavigationProps {
  role?: string;
  isAdmin?: boolean;
}

const ROLE_DISPLAY: { [key: string]: string } = {
  auditor: 'Auditor',
  university_iqac_coordination: 'University IQAC Coordination',
  registrar: 'Registrar',
  vice_chancellor: 'Vice Chancellor',
  director: 'Director',
  iqac_coordinators: 'IQAC Coordinators',
  hod: 'HOD',
  faculty: 'Faculty',
};

export default function Navigation({ role, isAdmin }: NavigationProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="text-xl font-bold hover:text-indigo-200">
              IQAC Portal
            </Link>
            
            <div className="hidden md:flex space-x-4">
              <Link href="/dashboard" className="hover:text-indigo-200 transition-colors">
                Dashboard
              </Link>
              
              {isAdmin && (
                <Link href="/admin" className="hover:text-indigo-200 transition-colors">
                  Admin
                </Link>
              )}
              
              {role === 'faculty' && (
                <>
                  <Link href="/faculty-details" className="hover:text-indigo-200 transition-colors">
                    My Details
                  </Link>
                  <Link href="/faculty-reports" className="hover:text-indigo-200 transition-colors">
                    My Reports
                  </Link>
                </>
              )}
              
              {role === 'auditor' && (
                <>
                  <Link href="/audit-reports" className="hover:text-indigo-200 transition-colors">
                    Audit Reports
                  </Link>
                  <Link href="/assign-grades" className="hover:text-indigo-200 transition-colors">
                    Assign Grades
                  </Link>
                </>
              )}
              
              {(role && ['iqac_coordinators', 'director', 'university_iqac_coordination', 'registrar'].includes(role)) && (
                <Link href="/faculty-details" className="hover:text-indigo-200 transition-colors">
                  Faculty Details
                </Link>
              )}
              
              {(role && ['hod', 'iqac_coordinators', 'director', 'vice_chancellor', 'registrar', 'university_iqac_coordination'].includes(role)) && (
                <Link href="/faculty-reports" className="hover:text-indigo-200 transition-colors">
                  Faculty Reports
                </Link>
              )}
              
              <Link href="/credits" className="hover:text-indigo-200 transition-colors">
                Credits
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {role && (
              <span className="text-sm bg-indigo-700 px-3 py-1 rounded">
                {ROLE_DISPLAY[role] || role}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="bg-indigo-700 hover:bg-indigo-800 px-4 py-2 rounded transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
