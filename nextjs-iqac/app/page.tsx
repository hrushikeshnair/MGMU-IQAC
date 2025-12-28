'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                IQAC Portal
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Internal Quality Assurance Cell
              </p>
              <div className="border-t-4 border-indigo-600 w-24 mx-auto"></div>
            </div>

            <div className="space-y-6 mb-8">
              <div className="bg-indigo-50 rounded-lg p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  Welcome to the IQAC Management System
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  This portal facilitates quality assurance processes across the institution.
                  Faculty members can submit reports, administrators can manage institutes,
                  and auditors can review and grade submissions.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    For Faculty
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Submit your details, reports, research papers, and publications.
                  </p>
                </div>

                <div className="bg-green-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    For Auditors
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Review reports, conduct audits, and assign grades to institutes.
                  </p>
                </div>

                <div className="bg-yellow-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    For Administrators
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Manage institutes and oversee the approval workflow.
                  </p>
                </div>

                <div className="bg-purple-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Multi-Level Approval
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Reports go through multiple levels of review and approval.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/login"
                className="inline-block bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Login to Continue
              </Link>
            </div>
          </div>

          <div className="text-center mt-8 text-gray-600">
            <p>© {currentYear} IQAC Portal. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
