import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export interface Institute {
  name: string;
}

export interface FacultyDetail {
  name: string;
  email: string;
  phone: string;
  department: string;
  created_at: string;
}

export interface FacultyReport {
  title: string;
  content: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  auditor_notes: string;
  approvals: {
    [role: string]: {
      decision: 'approved' | 'rejected';
      notes: string;
      time: string;
    };
  };
  audit_answers?: { [question: string]: string };
  audit_grade?: string;
  audited_institute?: string;
}

export interface ResearchPaper {
  title: string;
  authors: string;
  author_position: string;
  journal_name: string;
  year: string;
  volume: string;
  pages: string;
  isbn_issn: string;
  ugc_approved: string;
  journal_type: string;
  impact_factor: string;
  indexing: string;
  reviewed: string;
  link: string;
  submitted_at: string;
}

export interface ConferencePaper {
  title: string;
  authors: string;
  author_position: string;
  conference_name: string;
  conference_date: string;
  venue: string;
  proceedings_title: string;
  publication_details: string;
  indexing: string;
  link: string;
  submitted_at: string;
}

export interface BookPublication {
  faculty_members: string;
  author_position: string;
  book_title: string;
  publisher_details: string;
  publication_type: string;
  isbn: string;
  publication_date: string;
  link: string;
  submitted_at: string;
}

export interface BookChapter {
  faculty_members: string;
  author_position: string;
  book_title: string;
  chapter_title: string;
  publisher_details: string;
  publication_type: string;
  isbn: string;
  publication_date: string;
  link: string;
  submitted_at: string;
}

function readJSON<T>(filename: string, defaultValue: T): T {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return defaultValue;
  }
}

function writeJSON<T>(filename: string, data: T): void {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Institutes
export function loadInstitutes(): string[] {
  return readJSON<string[]>('institutes.json', []);
}

export function saveInstitutes(institutes: string[]): void {
  writeJSON('institutes.json', institutes);
}

// Faculty Details
export function loadFacultyDetails(): FacultyDetail[] {
  return readJSON<FacultyDetail[]>('faculty_details.json', []);
}

export function saveFacultyDetails(details: FacultyDetail[]): void {
  writeJSON('faculty_details.json', details);
}

// Faculty Reports
export function loadFacultyReports(): FacultyReport[] {
  return readJSON<FacultyReport[]>('faculty_reports.json', []);
}

export function saveFacultyReports(reports: FacultyReport[]): void {
  writeJSON('faculty_reports.json', reports);
}

// Grades
export function loadGrades(): { [institute: string]: string } {
  return readJSON<{ [institute: string]: string }>('grades.json', {});
}

export function saveGrades(grades: { [institute: string]: string }): void {
  writeJSON('grades.json', grades);
}

// Credits
export function loadCredits(): any[] {
  return readJSON<any[]>('credits.json', []);
}

// Research Papers
export function loadResearchPapers(): ResearchPaper[] {
  return readJSON<ResearchPaper[]>('research_papers.json', []);
}

export function saveResearchPapers(papers: ResearchPaper[]): void {
  writeJSON('research_papers.json', papers);
}

// Conference Papers
export function loadConferencePapers(): ConferencePaper[] {
  return readJSON<ConferencePaper[]>('conference_papers.json', []);
}

export function saveConferencePapers(papers: ConferencePaper[]): void {
  writeJSON('conference_papers.json', papers);
}

// Book Publications
export function loadBookPublications(): BookPublication[] {
  return readJSON<BookPublication[]>('book_publications.json', []);
}

export function saveBookPublications(books: BookPublication[]): void {
  writeJSON('book_publications.json', books);
}

// Book Chapters
export function loadBookChapters(): BookChapter[] {
  return readJSON<BookChapter[]>('book_chapters.json', []);
}

export function saveBookChapters(chapters: BookChapter[]): void {
  writeJSON('book_chapters.json', chapters);
}
