"use client";
import { useState } from "react";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      // Always show success to prevent email enumeration
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f1e]" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md mx-4">
        <div className="bg-[#0d1530] border border-slate-800 rounded-2xl p-8 shadow-2xl">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              {sent ? <CheckCircle size={24} className="text-teal-400" /> : <Mail size={24} className="text-blue-400" />}
            </div>
          </div>

          {sent ? (
            <>
              <h1 className="text-2xl font-bold text-center text-slate-100 mb-2">Check Your Email</h1>
              <p className="text-center text-sm text-slate-400 mb-8 leading-relaxed">
                If that email matches the admin account, you'll receive a reset link shortly. 
                <br /><span className="text-teal-400 font-medium">Link expires in 15 minutes.</span>
              </p>
              <Link
                href="/admin/login"
                className="flex items-center justify-center gap-2 w-full border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-slate-100 font-semibold py-3 rounded-xl transition-all text-sm"
              >
                <ArrowLeft size={16} /> Back to Login
              </Link>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-center text-slate-100 mb-1">Forgot Password?</h1>
              <p className="text-center text-sm text-slate-500 mb-8">Enter your admin email to receive a reset link</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Admin email address"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                />

                {error && (
                  <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
                    <span>⚠</span>{error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !email}
                  className="w-full bg-blue-500 hover:bg-blue-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 text-sm"
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>

                <Link
                  href="/admin/login"
                  className="flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <ArrowLeft size={12} /> Back to Login
                </Link>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
