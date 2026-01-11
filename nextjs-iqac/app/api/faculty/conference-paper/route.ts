import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { loadConferencePapers, saveConferencePapers, ConferencePaper } from '@/lib/db/storage';

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (session.role !== 'faculty') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();

  const entry: ConferencePaper = {
    title: body.title || '',
    authors: body.authors || '',
    author_position: body.author_position || '',
    conference_name: body.conference_name || '',
    conference_date: body.conference_date || '',
    venue: body.venue || '',
    proceedings_title: body.proceedings_title || '',
    publication_details: body.publication_details || '',
    indexing: body.indexing || '',
    link: body.link || '',
    submitted_at: new Date().toISOString(),
  };

  const papers = loadConferencePapers();
  papers.push(entry);
  saveConferencePapers(papers);

  return NextResponse.json({ success: true, entry });
}
