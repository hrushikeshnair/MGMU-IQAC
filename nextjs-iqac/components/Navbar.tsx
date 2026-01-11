'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ROLE_DISPLAY } from '@/lib/constants';

interface NavbarProps {
  session: {
    isLoggedIn: boolean;
    role?: string;
    isAdmin?: boolean;
    selectedInstitute?: string;
  };
}

export default function Navbar({ session }: NavbarProps) {
  const router = useRouter();
  
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };
  
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href={session.isLoggedIn ? '/dashboard' : '/'} className="flex items-center">
              <span className="text-white text-2xl font-bold">IQAC Portal</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            {session.isLoggedIn && (
              <>
                <span className="text-white">
                  {session.role && ROLE_DISPLAY[session.role]}
                  {session.selectedInstitute && ` - ${session.selectedInstitute}`}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-md transition-colors"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
