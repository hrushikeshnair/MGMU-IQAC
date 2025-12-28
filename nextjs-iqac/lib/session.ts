import { SessionOptions } from 'iron-session';

export interface SessionData {
  isLoggedIn: boolean;
  is_admin?: boolean;
  role?: string;
  selected_institute?: string;
  captcha?: string;
}

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET || 'complex_password_at_least_32_characters_long_change_in_production',
  cookieName: 'iqac_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24, // 1 day
  },
};

export const CREDENTIALS: { [key: string]: string } = {
  auditor: '1234',
  university_iqac_coordination: 'adminpass',
  registrar: 'registrarpass',
  vice_chancellor: 'vcpass',
  director: 'directorpass',
  iqac_coordinators: 'iqacpass',
  hod: 'hodpass',
  faculty: 'facultypass',
};

export const ROLE_DISPLAY: { [key: string]: string } = {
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
