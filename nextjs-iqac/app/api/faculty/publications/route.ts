import { NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import {
  getResearchPapers,
  saveResearchPapers,
  getConferencePapers,
  saveConferencePapers,
  getBookPublications,
  saveBookPublications,
  getBookChapters,
  saveBookChapters,
} from '@/lib/storage';

export async function POST(request: Request) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  
  if (session.role !== 'faculty') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const body = await request.json();
  const { type, ...data } = body;
  
  const entry = {
    ...data,
    submitted_at: new Date().toISOString(),
  };
  
  switch (type) {
    case 'research_paper': {
      const papers = getResearchPapers();
      papers.push(entry);
      saveResearchPapers(papers);
      break;
    }
    case 'conference_paper': {
      const papers = getConferencePapers();
      papers.push(entry);
      saveConferencePapers(papers);
      break;
    }
    case 'book_publication': {
      const books = getBookPublications();
      books.push(entry);
      saveBookPublications(books);
      break;
    }
    case 'book_chapter': {
      const chapters = getBookChapters();
      chapters.push(entry);
      saveBookChapters(chapters);
      break;
    }
    default:
      return NextResponse.json({ error: 'Invalid publication type' }, { status: 400 });
  }
  
  return NextResponse.json({ success: true });
}
