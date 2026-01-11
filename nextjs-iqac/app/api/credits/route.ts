import { NextResponse } from 'next/server';
import { loadCredits } from '@/lib/db/storage';

export async function GET() {
  const credits = loadCredits();
  return NextResponse.json({ credits });
}
