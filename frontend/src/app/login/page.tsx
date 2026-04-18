'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';
import { Lock, ArrowRight, Shield, Eye, EyeOff } from 'lucide-react';

import { signInSchema, type SignInInput } from '@encora/common';

const initialForm: SignInInput = { username: '', password: '' };

export default function LoginPage(): JSX.Element {
  const [form, setForm] = useState<SignInInput>(initialForm);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const result = signInSchema.safeParse(form);
      if (!result.success) {
        setMessage(null);
        setError(result.error.issues[0]?.message ?? 'Check your credentials.');
        setLoading(false);
        return;
      }
      setError(null);
      setMessage('Credentials verified. Redirecting to your vault…');
      setLoading(false);
    }, 600);
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center px-6 py-12">
      {/* Background orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-32 -left-32 h-[400px] w-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,212,161,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute -bottom-32 -right-32 h-[350px] w-[350px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
      </div>

      <div className="w-full max-w-md anim-fade-up">
        {/* Card */}
        <div className="glass-bright rounded-4xl p-8 shadow-float overflow-hidden relative">
          {/* Subtle top gradient line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,161,0.4), transparent)' }}
          />

          {/* Logo mark */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="h-14 w-14 rounded-3xl bg-gradient-to-br from-aurora-400 to-nova-500 flex items-center justify-center shadow-glow anim-float">
                <Lock size={24} className="text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-xl bg-green-400/15 border border-green-400/20 flex items-center justify-center">
                <div className="h-1.5 w-1.5 rounded-full bg-green-400 anim-glow-pulse" />
              </div>
            </div>
            <h1 className="text-xl font-bold text-white">Welcome back</h1>
            <p className="text-sm text-slate-500 mt-1">Your encrypted vault is waiting</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Username */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Username
              </label>
              <input
                className="input-aurora w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-600 transition"
                name="username"
                onChange={(e) => setForm((c) => ({ ...c, username: e.target.value }))}
                placeholder="@yourname"
                type="text"
                value={form.username}
                autoComplete="username"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <a href="#" className="text-xs text-aurora-400/70 hover:text-aurora-400 transition">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  className="input-aurora w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 pr-11 text-sm text-white placeholder:text-slate-600 transition"
                  name="password"
                  onChange={(e) => setForm((c) => ({ ...c, password: e.target.value }))}
                  placeholder="Your password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error / success */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl bg-rose-400/8 border border-rose-400/15 px-3.5 py-3 anim-scale-in">
                <div className="h-1.5 w-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                <p className="text-sm text-rose-300">{error}</p>
              </div>
            )}
            {message && (
              <div className="flex items-start gap-2 rounded-xl bg-aurora-400/8 border border-aurora-400/15 px-3.5 py-3 anim-scale-in">
                <div className="h-1.5 w-1.5 rounded-full bg-aurora-400 mt-1.5 flex-shrink-0 anim-glow-pulse" />
                <p className="text-sm text-aurora-300">{message}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full overflow-hidden rounded-2xl bg-aurora-400 px-4 py-3.5 text-sm font-semibold text-[#042a1e] shadow-glow hover:bg-aurora-300 active:scale-[0.99] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span className={`flex items-center justify-center gap-2 transition-opacity ${loading ? 'opacity-0' : 'opacity-100'}`}>
                Sign In
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
              {loading && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full border-2 border-[#042a1e]/30 border-t-[#042a1e] animate-spin" />
                </span>
              )}
            </button>
          </form>

          {/* Footer links */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <p className="text-sm text-slate-500">
              No account?{' '}
              <Link href="/signup" className="text-aurora-400 hover:text-aurora-300 transition font-medium">
                Create one free
              </Link>
            </p>

            {/* Security badge */}
            <div className="flex items-center gap-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2">
              <Shield size={11} className="text-aurora-400/70" />
              <span className="text-[10px] text-slate-600 cipher-badge">
                E2E encrypted · keys never leave your device
              </span>
            </div>
          </div>
        </div>

        {/* Back to home */}
        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-slate-600 hover:text-slate-400 transition">
            ← Back to Encora
          </Link>
        </div>
      </div>
    </main>
  );
}
