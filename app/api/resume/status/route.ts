import { NextResponse } from 'next/server';
import { readConfig } from '@/lib/data';

export async function GET() {
  try {
    const config = readConfig();
    return NextResponse.json({ resumePath: config.resumePath || null });
  } catch (err) {
    console.error('Failed to read config for resume status:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
