import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { readConfig, writeConfig, Project } from '@/lib/data';
import { v4 as uuidv4 } from 'uuid';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = readConfig();
  return NextResponse.json(config.projects);
}

export async function POST(request: Request) {
  const body = await request.json();
  const config = readConfig();

  const newProject: Project = {
    id: uuidv4(),
    year: body.year || new Date().getFullYear().toString(),
    title: body.title,
    link: body.link || '#',
    description: body.description,
    tech: body.tech || [],
    image: body.image || '',
  };

  config.projects.push(newProject);
  writeConfig(config);
    revalidatePath('/');
  return NextResponse.json(newProject, { status: 201 });
}
