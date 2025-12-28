import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';
import { loadBookChapters, saveBookChapters, BookChapter } from '@/lib/db/storage';

export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (session.role !== 'faculty') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();

  const entry: BookChapter = {
    faculty_members: body.faculty_members || '',
    author_position: body.author_position || '',
    book_title: body.book_title || '',
    chapter_title: body.chapter_title || '',
    publisher_details: body.publisher_details || '',
    publication_type: body.publication_type || '',
    isbn: body.isbn || '',
    publication_date: body.publication_date || '',
    link: body.link || '',
    submitted_at: new Date().toISOString(),
  };

  const chapters = loadBookChapters();
  chapters.push(entry);
  saveBookChapters(chapters);

  return NextResponse.json({ success: true, entry });
}
