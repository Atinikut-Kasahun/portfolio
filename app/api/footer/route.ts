import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { readConfig, writeConfig } from '@/lib/data';

export const dynamic = 'force-dynamic';


export async function GET() {
  const config = readConfig();
  return NextResponse.json({ socialLinks: config.socialLinks, footerText: config.footerText });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const config = readConfig();
  if (body.socialLinks) config.socialLinks = body.socialLinks;
  if (body.footerText !== undefined) config.footerText = body.footerText;
  writeConfig(config);
    revalidatePath('/');
  return NextResponse.json({ success: true });
}
