import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { readConfig, writeConfig } from '@/lib/data';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const config = readConfig();

    const idx = config.experience.findIndex((e) => e.id === id);
    if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    config.experience[idx] = { ...config.experience[idx], ...body };
    writeConfig(config);
    revalidatePath('/');
    return NextResponse.json(config.experience[idx]);
  } catch {
    return NextResponse.json({ error: 'Failed to update experience' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const config = readConfig();

    config.experience = config.experience.filter((e) => e.id !== id);
    writeConfig(config);
    revalidatePath('/');
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete experience' }, { status: 500 });
  }
}
