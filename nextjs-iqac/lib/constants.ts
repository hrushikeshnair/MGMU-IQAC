export const CREDENTIALS: Record<string, string> = {
  auditor: '1234',
  university_iqac_coordination: 'adminpass',
  registrar: 'registrarpass',
  vice_chancellor: 'vcpass',
  director: 'directorpass',
  iqac_coordinators: 'iqacpass',
  hod: 'hodpass',
  faculty: 'facultypass',
};

export const ROLE_DISPLAY: Record<string, string> = {
  auditor: 'Auditor',
  university_iqac_coordination: 'University IQAC Coordination',
  registrar: 'Registrar',
  vice_chancellor: 'Vice Chancellor',
  director: 'Director',
  iqac_coordinators: 'IQAC Coordinators',
  hod: 'HOD',
  faculty: 'Faculty',
};

export const REQUIRED_APPROVERS = [
  'auditor',
  'university_iqac_coordination',
  'registrar',
  'vice_chancellor',
  'director',
  'iqac_coordinators',
  'hod',
];

export const ADMIN_ROLES = ['university_iqac_coordination', 'registrar'];

export const AUDIT_QUESTIONS = [
  'Are teaching-learning processes satisfactory?',
  'Is documentation complete and up-to-date?',
  'Are learning outcomes assessed regularly?',
  'Is faculty development activity documented?',
  'Is student feedback handled appropriately?',
];
