import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function getFilePath(filename: string): string {
  return path.join(DATA_DIR, filename);
}

export function loadJSON<T>(filename: string, defaultValue: T): T {
  try {
    const filePath = getFilePath(filename);
    if (!fs.existsSync(filePath)) {
      return defaultValue;
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error loading ${filename}:`, error);
    return defaultValue;
  }
}

export function saveJSON<T>(filename: string, data: T): void {
  try {
    const filePath = getFilePath(filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error saving ${filename}:`, error);
    throw error;
  }
}

// Type definitions for data structures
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
  approvals: Record<string, {
    decision: 'approved' | 'rejected';
    notes: string;
    time: string;
  }>;
  audit_answers?: Record<string, string>;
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

// Data access functions
export function getInstitutes(): string[] {
  return loadJSON<string[]>('institutes.json', []);
}

export function saveInstitutes(institutes: string[]): void {
  saveJSON('institutes.json', institutes);
}

export function getFacultyDetails(): FacultyDetail[] {
  return loadJSON<FacultyDetail[]>('faculty_details.json', []);
}

export function saveFacultyDetails(details: FacultyDetail[]): void {
  saveJSON('faculty_details.json', details);
}

export function getFacultyReports(): FacultyReport[] {
  return loadJSON<FacultyReport[]>('faculty_reports.json', []);
}

export function saveFacultyReports(reports: FacultyReport[]): void {
  saveJSON('faculty_reports.json', reports);
}

export function getGrades(): Record<string, string> {
  return loadJSON<Record<string, string>>('grades.json', {});
}

export function saveGrades(grades: Record<string, string>): void {
  saveJSON('grades.json', grades);
}

export function getResearchPapers(): ResearchPaper[] {
  return loadJSON<ResearchPaper[]>('research_papers.json', []);
}

export function saveResearchPapers(papers: ResearchPaper[]): void {
  saveJSON('research_papers.json', papers);
}

export function getConferencePapers(): ConferencePaper[] {
  return loadJSON<ConferencePaper[]>('conference_papers.json', []);
}

export function saveConferencePapers(papers: ConferencePaper[]): void {
  saveJSON('conference_papers.json', papers);
}

export function getBookPublications(): BookPublication[] {
  return loadJSON<BookPublication[]>('book_publications.json', []);
}

export function saveBookPublications(books: BookPublication[]): void {
  saveJSON('book_publications.json', books);
}

export function getBookChapters(): BookChapter[] {
  return loadJSON<BookChapter[]>('book_chapters.json', []);
}

export function saveBookChapters(chapters: BookChapter[]): void {
  saveJSON('book_chapters.json', chapters);
}

export function getCredits(): any[] {
  return loadJSON<any[]>('credits.json', []);
}
