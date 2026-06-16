import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { readConfig, writeConfig } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = readConfig();
  return NextResponse.json({ 
    name: config.name,
    title: config.title,
    tagline: config.tagline
  });
}

export async function PUT(request: Request) {
  try {
    const { name, title, tagline } = await request.json();
    
    if (!name || !title || !tagline) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const config = readConfig();
    config.name = name;
    config.title = title;
    config.tagline = tagline;
    
    writeConfig(config);
    revalidatePath('/');
    return NextResponse.json({ name: config.name, title: config.title, tagline: config.tagline });
  } catch {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
