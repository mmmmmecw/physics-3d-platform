import { NextRequest, NextResponse } from 'next/server';
import { reloadDatabase } from '@/lib/database';

export async function POST(req: NextRequest) {
  try {
    const db = reloadDatabase();
    return NextResponse.json({ success: true, message: 'Database reloaded successfully' });
  } catch (error) {
    console.error('Reload error:', error);
    return NextResponse.json({ error: 'Failed to reload database' }, { status: 500 });
  }
}