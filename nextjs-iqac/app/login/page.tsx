'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const ROLES = {
  auditor: 'Auditor',
  university_iqac_coordination: 'University IQAC Coordination',
  registrar: 'Registrar',
  vice_chancellor: 'Vice Chancellor',
  director: 'Director',
  iqac_coordinators: 'IQAC Coordinators',
  hod: 'HOD',
  faculty: 'Faculty',
};

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    login_by: 'faculty',
    password: '',
    captcha: '',
  });
  const [captchaValue, setCaptchaValue] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const fetchCaptcha = async () => {
    try {
      const response = await fetch('/api/auth/login');
      const data = await response.json();
      setCaptchaValue(data.captcha);
    } catch (error) {
      console.error('Failed to fetch captcha:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        if (data.is_admin) {
          router.push('/admin');
        } else {
          router.push('/dashboard');
        }
      } else {
        setMessage(data.message || 'Login failed');
        fetchCaptcha();
        setFormData({ ...formData, captcha: '' });
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
      fetchCaptcha();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            IQAC Portal
          </h1>
          <p className="text-center text-gray-600 mb-8">Sign in to continue</p>

          {message && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Login As
              </label>
              <select
                value={formData.login_by}
                onChange={(e) => setFormData({ ...formData, login_by: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {Object.entries(ROLES).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Captcha
              </label>
              <div className="flex items-center space-x-3 mb-2">
                <div className="bg-gray-100 px-4 py-2 rounded border border-gray-300 font-mono text-lg tracking-widest">
                  {captchaValue}
                </div>
                <button
                  type="button"
                  onClick={fetchCaptcha}
                  className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                >
                  Refresh
                </button>
              </div>
              <input
                type="text"
                value={formData.captcha}
                onChange={(e) => setFormData({ ...formData, captcha: e.target.value })}
                placeholder="Enter captcha"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-indigo-600 hover:text-indigo-700">
              ← Back to Home
            </a>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-700 font-semibold mb-2">Default Credentials:</p>
          <div className="text-xs text-gray-600 space-y-1">
            <p>Faculty: faculty / facultypass</p>
            <p>Auditor: auditor / 1234</p>
            <p>Admin: university_iqac_coordination / adminpass</p>
          </div>
        </div>
      </div>
    </div>
  );
}
