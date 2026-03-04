import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const TOKENS_FILE = path.join(process.cwd(), 'data', 'resetTokens.json');
const ENV_FILE = path.join(process.cwd(), '.env.local');

function readTokens(): Record<string, { expires: number }> {
  try {
    return JSON.parse(fs.readFileSync(TOKENS_FILE, 'utf-8'));
  } catch {
    return {};
  }
}

function writeTokens(tokens: Record<string, { expires: number }>) {
  fs.writeFileSync(TOKENS_FILE, JSON.stringify(tokens, null, 2));
}

function updateEnvPassword(newPassword: string) {
  let content = fs.readFileSync(ENV_FILE, 'utf-8');
  content = content.replace(
    /^ADMIN_PASSWORD=.*/m,
    `ADMIN_PASSWORD=${newPassword}`
  );
  fs.writeFileSync(ENV_FILE, content, 'utf-8');
}

export async function POST(request: Request) {
  const { token, newPassword } = await request.json();

  if (!token || !newPassword || newPassword.length < 8) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const tokens = readTokens();
  const record = tokens[token];

  if (!record) {
    return NextResponse.json({ error: 'Invalid or expired reset link.' }, { status: 400 });
  }

  if (record.expires < Date.now()) {
    delete tokens[token];
    writeTokens(tokens);
    return NextResponse.json({ error: 'This reset link has expired. Please request a new one.' }, { status: 400 });
  }

  // Update the password in .env.local
  updateEnvPassword(newPassword);

  // Invalidate the token
  delete tokens[token];
  writeTokens(tokens);

  return NextResponse.json({ success: true });
}
