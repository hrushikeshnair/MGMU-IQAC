# IQAC Portal - Next.js Version

This is a modern Next.js implementation of the IQAC (Internal Quality Assurance Cell) Portal, migrated from Flask.

## Features

- **Role-based access control** with 8 different roles (auditor, faculty, admin, etc.)
- **Multi-level approval workflow** for faculty reports
- **Admin panel** to manage institutes
- **Faculty submissions** for details, reports, research papers, and publications
- **Auditor system** for reviewing reports and assigning grades
- **Session-based authentication** using iron-session
- **Modern UI** built with React, Next.js, and Tailwind CSS
- **TypeScript** for type safety
- **JSON file storage** for data persistence

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Session Management**: iron-session
- **Data Storage**: JSON files

## Setup Instructions

### 1. Install Dependencies

```bash
cd nextjs-iqac
npm install
```

### 2. Create Data Directory

```bash
mkdir data
```

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
npm start
```

## Default Credentials

| Role                               | Username                         | Password        |
| ---------------------------------- | -------------------------------- | --------------- |
| Auditor                            | `auditor`                        | `1234`          |
| University IQAC Coordination       | `university_iqac_coordination`   | `adminpass`     |
| Registrar                          | `registrar`                      | `registrarpass` |
| Vice Chancellor                    | `vice_chancellor`                | `vcpass`        |
| Director                           | `director`                       | `directorpass`  |
| IQAC Coordinators                  | `iqac_coordinators`              | `iqacpass`      |
| HOD                                | `hod`                            | `hodpass`       |
| Faculty                            | `faculty`                        | `facultypass`   |

**⚠️ Warning**: These are development credentials. Replace with a secure authentication system in production.

## Project Structure

```
nextjs-iqac/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   ├── admin/             # Admin endpoints
│   │   ├── faculty/           # Faculty endpoints
│   │   ├── audit/             # Audit endpoints
│   │   └── credits/           # Credits endpoint
│   ├── login/                 # Login page
│   ├── dashboard/             # Dashboard page
│   ├── admin/                 # Admin panel
│   ├── faculty-details/       # Faculty details page
│   ├── credits/               # Credits page
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── components/
│   └── NavBar.tsx             # Navigation component
├── lib/
│   ├── db/
│   │   └── storage.ts         # Data storage utilities
│   └── session.ts             # Session configuration
├── data/                      # JSON data files (created at runtime)
├── public/                    # Static assets
├── next.config.js             # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## API Endpoints

### Authentication
- `GET /api/auth/login` - Get captcha
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/session` - Get session data

### Admin
- `GET /api/admin/institutes` - Get institutes
- `POST /api/admin/institutes` - Add institute
- `DELETE /api/admin/institutes` - Remove institute

### Faculty
- `GET /api/faculty/details` - Get faculty details
- `POST /api/faculty/details` - Submit faculty details
- `GET /api/faculty/reports` - Get reports
- `POST /api/faculty/reports` - Submit/approve report
- `POST /api/faculty/research-paper` - Submit research paper
- `POST /api/faculty/conference-paper` - Submit conference paper
- `POST /api/faculty/book-publication` - Submit book
- `POST /api/faculty/book-chapter` - Submit book chapter

### Audit
- `POST /api/audit/reports` - Audit report
- `POST /api/audit/questionnaire` - Submit audit questionnaire
- `GET /api/audit/grades` - Get grades
- `POST /api/audit/grades` - Assign grade

### Credits
- `GET /api/credits` - Get credits data

## Data Storage

Data is stored in JSON files in the `data/` directory:

- `institutes.json` - List of institutes
- `faculty_details.json` - Faculty information
- `faculty_reports.json` - Faculty reports and approvals
- `grades.json` - Institute grades
- `credits.json` - Credits data
- `research_papers.json` - Research papers
- `conference_papers.json` - Conference papers
- `book_publications.json` - Book publications
- `book_chapters.json` - Book chapters

## Environment Variables

Create a `.env.local` file for production:

```env
SESSION_SECRET=your_secure_secret_at_least_32_characters_long
NODE_ENV=production
```

## Migration from Flask

This Next.js version maintains feature parity with the original Flask application while providing:

- **Better performance** with React Server Components
- **Improved developer experience** with TypeScript and modern tooling
- **Enhanced UI/UX** with Tailwind CSS
- **API-first architecture** with Next.js API routes
- **Better scalability** and deployment options

## Development

- **Hot reload**: Automatic refresh on file changes
- **TypeScript**: Type checking and IntelliSense
- **ESLint**: Code linting (run `npm run lint`)

## License

ISC

## Support

For issues or questions, please contact the development team.
