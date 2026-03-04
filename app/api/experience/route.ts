import { NextResponse } from 'next/server';
import { readConfig, writeConfig, Experience } from '@/lib/data';
import { v4 as uuidv4 } from 'uuid';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = readConfig();
  return NextResponse.json(config.experience || []);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const config = readConfig();

    const newExperience: Experience = {
      id: uuidv4(),
      date: body.date || '',
      title: body.title || '',
      company: body.company || '',
      description: body.description || '',
      tech: body.tech || [],
    };

    if (!config.experience) {
      config.experience = [];
    }

    config.experience.push(newExperience);
    writeConfig(config);
    return NextResponse.json(newExperience, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create experience' }, { status: 500 });
  }
}
