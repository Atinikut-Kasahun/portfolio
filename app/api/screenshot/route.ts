import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Use Thum.io which directly returns an image without "Rendering..." placeholder
    // noanimate prevents animated gifs, width 1200 crop 800 gives a nice standard aspect ratio
    const thumUrl = `https://image.thum.io/get/width/1200/crop/800/noanimate/${url}`;

    const res = await fetch(thumUrl, { cache: 'no-store' }); // Ensure we don't cache a bad response
    
    if (!res.ok) {
        return NextResponse.json({ error: 'Could not fetch screenshot from Thum.io' }, { status: res.status });
    }

    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Create a unique filename based on the domain + timestamp
    let domain = 'project';
    try {
        domain = new URL(url).hostname.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    } catch {}
    
    const filename = `${domain}_${Date.now()}.jpg`;
    
    // Ensure the public/projects directory exists
    const projectsDir = path.join(process.cwd(), 'public', 'projects');
    if (!fs.existsSync(projectsDir)) {
        fs.mkdirSync(projectsDir, { recursive: true });
    }

    const filepath = path.join(projectsDir, filename);
    fs.writeFileSync(filepath, buffer);

    // The path that the frontend will use to display the image
    const publicPath = `/projects/${filename}`;

    return NextResponse.json({ screenshotUrl: publicPath });

  } catch (error) {
    console.error('Screenshot error:', error);
    return NextResponse.json({ error: 'Internal server error while generating screenshot' }, { status: 500 });
  }
}
