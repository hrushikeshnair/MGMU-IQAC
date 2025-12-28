'use client';

import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';

interface SessionData {
  isLoggedIn: boolean;
  is_admin: boolean;
  role: string | null;
}

export default function CreditsPage() {
  const [session, setSession] = useState<SessionData | null>(null);
  const [credits, setCredits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkSession();
    loadCredits();
  }, []);

  const checkSession = async () => {
    try {
      const response = await fetch('/api/auth/session');
      const data = await response.json();
      setSession(data);
    } catch (error) {
      console.error('Failed to load session:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCredits = async () => {
    try {
      const response = await fetch('/api/credits');
      const data = await response.json();
      setCredits(data.credits || []);
    } catch (error) {
      console.error('Failed to load credits:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {session?.isLoggedIn && (
        <Navigation role={session.role || undefined} isAdmin={session.is_admin || session.is_admin} />
      )}
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Institute Credits & Grades
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-6">
            {credits.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No credits data available.
              </p>
            ) : (
              <div className="space-y-4">
                {credits.map((credit, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <pre className="text-sm overflow-auto">
                      {JSON.stringify(credit, null, 2)}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
