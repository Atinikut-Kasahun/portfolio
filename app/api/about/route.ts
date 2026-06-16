import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { readConfig, writeConfig } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = readConfig();
  return NextResponse.json({ about: config.about });
}

export async function PUT(request: Request) {
  try {
    const { about } = await request.json();
    if (typeof about !== 'string') {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    }
    const config = readConfig();
    config.about = about;
    writeConfig(config);
    revalidatePath('/');
    return NextResponse.json({ about: config.about });
  } catch {
    return NextResponse.json({ error: 'Failed to update about' }, { status: 500 });
  }
}
