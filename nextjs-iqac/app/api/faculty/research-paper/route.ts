import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { loadResearchPapers, saveResearchPapers, ResearchPaper } from '@/lib/db/storage';

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (session.role !== 'faculty') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();

  const entry: ResearchPaper = {
    title: body.title || '',
    authors: body.authors || '',
    author_position: body.author_position || '',
    journal_name: body.journal_name || '',
    year: body.year || '',
    volume: body.volume || '',
    pages: body.pages || '',
    isbn_issn: body.isbn_issn || '',
    ugc_approved: body.ugc_approved || '',
    journal_type: body.journal_type || '',
    impact_factor: body.impact_factor || '',
    indexing: body.indexing || '',
    reviewed: body.reviewed || '',
    link: body.link || '',
    submitted_at: new Date().toISOString(),
  };

  const papers = loadResearchPapers();
  papers.push(entry);
  saveResearchPapers(papers);

  return NextResponse.json({ success: true, entry });
}
