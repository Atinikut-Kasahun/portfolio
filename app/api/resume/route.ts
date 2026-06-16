import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';
import { writeConfig, readConfig } from '@/lib/data';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('resume') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const destPath = path.join(process.cwd(), 'public', 'resume.pdf');
    await writeFile(destPath, buffer);

    // Update config path
    const config = readConfig();
    config.resumePath = '/resume.pdf';
    config.resumeOriginalName = file.name;
    writeConfig(config);
    revalidatePath('/');

    return NextResponse.json({ success: true, path: '/resume.pdf', name: file.name });
  } catch (err) {
    console.error('Resume upload failed:', err);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
