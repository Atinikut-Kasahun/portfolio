import { NextResponse } from 'next/server';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const TOKENS_FILE = path.join(process.cwd(), 'data', 'resetTokens.json');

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

export async function POST(request: Request) {
  const { email } = await request.json();

  const adminEmail = process.env.ADMIN_EMAIL;
  if (!email || email !== adminEmail) {
    // Always return success to avoid email enumeration
    return NextResponse.json({ success: true });
  }

  // Generate a secure token
  const token = crypto.randomBytes(32).toString('hex');
  const expires = Date.now() + 15 * 60 * 1000; // 15 minutes

  // Store it
  const tokens = readTokens();
  // Clean up expired tokens
  for (const key in tokens) {
    if (tokens[key].expires < Date.now()) delete tokens[key];
  }
  tokens[token] = { expires };
  writeTokens(tokens);

  // Build reset URL - use request host
  const host = request.headers.get('host') || 'localhost:3000';
  const protocol = host.includes('localhost') ? 'http' : 'https';
  const resetUrl = `${protocol}://${host}/admin/reset?token=${token}`;

  // Send email via cPanel SMTP
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Admin" <${process.env.SMTP_USER}>`,
    to: adminEmail,
    subject: 'Password Reset Request — Portfolio Admin',
    html: `
      <div style="font-family: 'Inter', sans-serif; background: #0a0f1e; padding: 40px; color: #cbd5e1;">
        <div style="max-width: 480px; margin: 0 auto; background: #0d1530; border: 1px solid #1e293b; border-radius: 16px; padding: 40px;">
          <h1 style="color: #f1f5f9; font-size: 22px; margin-bottom: 8px;">🔐 Password Reset</h1>
          <p style="color: #94a3b8; font-size: 14px; margin-bottom: 24px;">
            A password reset was requested for your portfolio admin. Click the button below to set a new password.
            This link expires in <strong style="color: #2dd4bf;">15 minutes</strong>.
          </p>
          <a href="${resetUrl}" 
            style="display: inline-block; background: #14b8a6; color: #0f172a; font-weight: 700; padding: 12px 28px; border-radius: 10px; text-decoration: none; font-size: 14px; margin-bottom: 24px;">
            Reset My Password →
          </a>
          <p style="color: #475569; font-size: 12px;">
            If you didn't request this, ignore this email — your password won't change.
          </p>
          <hr style="border-color: #1e293b; margin: 24px 0;" />
          <p style="color: #334155; font-size: 11px;">Atinkut Kasahun · Portfolio Admin</p>
        </div>
      </div>
    `,
  });

  return NextResponse.json({ success: true });
}
