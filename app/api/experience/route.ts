import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import fs from 'fs';
import path from 'path';
import { readConfig } from '@/lib/data';

export async function GET() {
  try {
    const config = readConfig();
    return NextResponse.json(config.experience);
  } catch (error) {
    console.error('Error fetching experience:', error);
    return NextResponse.json({ error: 'Failed to fetch experience' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { url } = await request.json();
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }
    const thumUrl = `https://image.thum.io/get/width/1200/crop/800/noanimate/${url}`;
    const res = await fetch(thumUrl, { cache: 'no-store' });
    if (!res.ok) {
      return NextResponse.json({ error: 'Could not fetch screenshot from Thum.io' }, { status: res.status });
    }
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    let domain = 'project';
    try {
      domain = new URL(url).hostname.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    } catch { }
    const filename = `${domain}_${Date.now()}.png`;
    const projectsDir = path.join(process.cwd(), 'public', 'projects');
    if (!fs.existsSync(projectsDir)) {
      fs.mkdirSync(projectsDir, { recursive: true });
    }
    const filepath = path.join(projectsDir, filename);
    fs.writeFileSync(filepath, buffer);
    const publicPath = `/projects/${filename}`;
    revalidatePath('/');
    return NextResponse.json({ screenshotUrl: publicPath });
  } catch (error) {
    console.error('Screenshot error:', error);
    return NextResponse.json({ error: 'Internal server error while generating screenshot' }, { status: 500 });
  }
}