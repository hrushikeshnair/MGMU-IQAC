'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';

interface SessionData {
  isLoggedIn: boolean;
  is_admin: boolean;
  role: string | null;
}

export default function AdminPage() {
  const router = useRouter();
  const [session, setSession] = useState<SessionData | null>(null);
  const [institutes, setInstitutes] = useState<string[]>([]);
  const [newInstitute, setNewInstitute] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const response = await fetch('/api/auth/session');
      const data = await response.json();

      if (!data.is_admin) {
        router.push('/login');
        return;
      }

      setSession(data);
      await loadInstitutes();
    } catch (error) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const loadInstitutes = async () => {
    try {
      const response = await fetch('/api/admin/institutes');
      const data = await response.json();
      setInstitutes(data.institutes);
    } catch (error) {
      console.error('Failed to load institutes:', error);
    }
  };

  const handleAddInstitute = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newInstitute.trim()) return;

    try {
      const response = await fetch('/api/admin/institutes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ institute_name: newInstitute }),
      });

      const data = await response.json();
      
      if (data.success) {
        setInstitutes(data.institutes);
        setNewInstitute('');
      }
    } catch (error) {
      console.error('Failed to add institute:', error);
    }
  };

  const handleRemoveInstitute = async (institute: string) => {
    if (!confirm(`Are you sure you want to remove "${institute}"?`)) return;

    try {
      const response = await fetch('/api/admin/institutes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ institute_name: institute }),
      });

      const data = await response.json();
      
      if (data.success) {
        setInstitutes(data.institutes);
      }
    } catch (error) {
      console.error('Failed to remove institute:', error);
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
      <Navigation role={session.role || undefined} isAdmin={session.is_admin} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Admin Panel - Manage Institutes
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Add New Institute
            </h2>
            <form onSubmit={handleAddInstitute} className="flex gap-4">
              <input
                type="text"
                value={newInstitute}
                onChange={(e) => setNewInstitute(e.target.value)}
                placeholder="Enter institute name"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add Institute
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Existing Institutes ({institutes.length})
            </h2>
            
            {institutes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No institutes added yet.
              </p>
            ) : (
              <div className="space-y-2">
                {institutes.map((institute) => (
                  <div
                    key={institute}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-medium text-gray-700">{institute}</span>
                    <button
                      onClick={() => handleRemoveInstitute(institute)}
                      className="text-red-600 hover:text-red-700 font-medium text-sm"
                    >
                      Remove
                    </button>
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
