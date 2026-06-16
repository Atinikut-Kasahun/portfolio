import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { readConfig, writeConfig } from '@/lib/data';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const config = readConfig();
  const idx = config.projects.findIndex((p) => p.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  config.projects[idx] = { ...config.projects[idx], ...body };
  writeConfig(config);
    revalidatePath('/');
  return NextResponse.json(config.projects[idx]);
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const config = readConfig();
  config.projects = config.projects.filter((p) => p.id !== id);
  writeConfig(config);
    revalidatePath('/');
  return NextResponse.json({ success: true });
}
