<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class AuthController extends Controller
{
    // ─── Login ───────────────────────────────────────────────────────────────

    public function login(Request $request)
    {
        $request->validate(['password' => 'required|string']);

        $adminPassword = config('portfolio.admin_password');

        if (! $adminPassword || $request->password !== $adminPassword) {
            return response()->json(['error' => 'Invalid password'], 401);
        }

        $response = response()->json(['success' => true]);
        $isSecure = app()->environment('production');
        $cookie = cookie('admin_session', 'authenticated', 60 * 24, '/', null, $isSecure, true, false, 'Lax');

        return $response->withCookie($cookie);
    }

    // ─── Logout ──────────────────────────────────────────────────────────────

    public function logout()
    {
        $cookie = Cookie::forget('admin_session');
        return response()->json(['success' => true])->withCookie($cookie);
    }

    // ─── Forgot Password ─────────────────────────────────────────────────────

    public function forgot(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $adminEmail = config('portfolio.admin_email');

        // Always return success to avoid email enumeration
        if (! $adminEmail || $request->email !== $adminEmail) {
            return response()->json(['success' => true]);
        }

        $token    = Str::random(64);
        $expires  = now()->addMinutes(15)->timestamp * 1000; // ms like JS

        // Read existing tokens, prune expired ones
        $tokens = $this->readTokens();
        $nowMs  = now()->timestamp * 1000;
        $tokens = array_filter($tokens, fn($t) => $t['expires'] > $nowMs);
        $tokens[$token] = ['expires' => $expires];
        $this->writeTokens($tokens);

        // Build reset URL
        $protocol = $request->secure() ? 'https' : 'http';
        $host     = $request->getHttpHost();
        $resetUrl = "{$protocol}://{$host}/admin/reset?token={$token}";

        // Send email
        $smtpUser  = config('portfolio.smtp_user');
        $emailHtml = $this->buildResetEmail($resetUrl);

        Mail::html($emailHtml, function ($message) use ($adminEmail, $smtpUser) {
            $message->from($smtpUser, 'Portfolio Admin')
                    ->to($adminEmail)
                    ->subject('Password Reset Request — Portfolio Admin');
        });

        return response()->json(['success' => true]);
    }

    // ─── Reset Password ───────────────────────────────────────────────────────

    public function reset(Request $request)
    {
        $request->validate([
            'token'       => 'required|string',
            'newPassword' => 'required|string|min:8',
        ]);

        $tokens = $this->readTokens();
        $record = $tokens[$request->token] ?? null;

        if (! $record) {
            return response()->json(['error' => 'Invalid or expired reset link.'], 400);
        }

        $nowMs = now()->timestamp * 1000;
        if ($record['expires'] < $nowMs) {
            unset($tokens[$request->token]);
            $this->writeTokens($tokens);
            return response()->json(['error' => 'This reset link has expired. Please request a new one.'], 400);
        }

        // Update the admin password in the .env file
        $envPath = base_path('.env');
        $envContent = file_get_contents($envPath);

        if (str_contains($envContent, 'ADMIN_PASSWORD=')) {
            $envContent = preg_replace('/^ADMIN_PASSWORD=.*/m', 'ADMIN_PASSWORD=' . $request->newPassword, $envContent);
        } else {
            $envContent .= "\nADMIN_PASSWORD=" . $request->newPassword;
        }
        file_put_contents($envPath, $envContent);

        // Invalidate the token
        unset($tokens[$request->token]);
        $this->writeTokens($tokens);

        return response()->json(['success' => true]);
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────

    private function tokensPath(): string
    {
        return storage_path('app/resetTokens.json');
    }

    private function readTokens(): array
    {
        $path = $this->tokensPath();
        if (! file_exists($path)) return [];
        return json_decode(file_get_contents($path), true) ?? [];
    }

    private function writeTokens(array $tokens): void
    {
        file_put_contents($this->tokensPath(), json_encode($tokens, JSON_PRETTY_PRINT));
    }

    private function buildResetEmail(string $resetUrl): string
    {
        return <<<HTML
<div style="font-family: 'Inter', sans-serif; background: #0a0f1e; padding: 40px; color: #cbd5e1;">
  <div style="max-width: 480px; margin: 0 auto; background: #0d1530; border: 1px solid #1e293b; border-radius: 16px; padding: 40px;">
    <h1 style="color: #f1f5f9; font-size: 22px; margin-bottom: 8px;">🔐 Password Reset</h1>
    <p style="color: #94a3b8; font-size: 14px; margin-bottom: 24px;">
      A password reset was requested for your portfolio admin. Click the button below to set a new password.
      This link expires in <strong style="color: #2dd4bf;">15 minutes</strong>.
    </p>
    <a href="{$resetUrl}"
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
HTML;
    }
}
