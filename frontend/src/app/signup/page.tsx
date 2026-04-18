'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';
import { Lock, ArrowRight, Shield, Eye, EyeOff, CheckCircle2, Circle } from 'lucide-react';

import { signUpSchema, type SignUpInput } from '@encora/common';

type SignUpFormState = SignUpInput & { confirmPassword: string };

const initialForm: SignUpFormState = {
  username: '',
  password: '',
  confirmPassword: '',
  email: '',
};

function PasswordRule({ met, label }: { met: boolean; label: string }) {
  return (
    <div className={`flex items-center gap-2 text-xs transition-colors ${met ? 'text-aurora-400' : 'text-slate-600'}`}>
      {met
        ? <CheckCircle2 size={11} className="flex-shrink-0" />
        : <Circle size={11} className="flex-shrink-0" />}
      {label}
    </div>
  );
}

export default function SignUpPage(): JSX.Element {
  const [form, setForm] = useState<SignUpFormState>(initialForm);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const rules = {
    length:    form.password.length >= 12,
    uppercase: /[A-Z]/.test(form.password),
    number:    /[0-9]/.test(form.password),
    special:   /[^a-zA-Z0-9]/.test(form.password),
    match:     form.password === form.confirmPassword && form.password.length > 0,
  };
  const strength = Object.values(rules).filter(Boolean).length;
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'][strength];
  const strengthColor = ['', 'bg-rose-400', 'bg-amber-400', 'bg-yellow-400', 'bg-aurora-400', 'bg-green-400'][strength];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.');
        setLoading(false);
        return;
      }
      const result = signUpSchema.safeParse(form);
      if (!result.success) {
        setError(result.error.issues[0]?.message ?? 'Review the form.');
        setLoading(false);
        return;
      }
      setError(null);
      setMessage('Account created. Your encryption keys are being generated…');
      setLoading(false);
    }, 700);
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center px-6 py-12">
      {/* Background orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-32 -right-32 h-[400px] w-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,212,161,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute -bottom-32 -left-32 h-[350px] w-[350px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
      </div>

      <div className="w-full max-w-md anim-fade-up">
        <div className="glass-bright rounded-4xl p-8 shadow-float overflow-hidden relative">
          {/* Top gradient line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), rgba(0,212,161,0.4), transparent)' }}
          />

          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="h-14 w-14 rounded-3xl bg-gradient-to-br from-nova-400 to-aurora-400 flex items-center justify-center shadow-nova mb-4 anim-float">
              <Lock size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Create your account</h1>
            <p className="text-sm text-slate-500 mt-1">No phone number. No surveillance. Just you.</p>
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
                placeholder="@yourname  (3–32 chars, letters & numbers)"
                type="text"
                value={form.username}
                autoComplete="username"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Email <span className="normal-case text-slate-600">(recovery only, optional)</span>
              </label>
              <input
                className="input-aurora w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-600 transition"
                name="email"
                onChange={(e) => setForm((c) => ({ ...c, email: e.target.value }))}
                placeholder="name@example.com"
                type="email"
                value={form.email}
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  className="input-aurora w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 pr-11 text-sm text-white placeholder:text-slate-600 transition"
                  name="password"
                  onChange={(e) => setForm((c) => ({ ...c, password: e.target.value }))}
                  placeholder="Minimum 12 characters"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              {/* Strength meter */}
              {form.password.length > 0 && (
                <div className="space-y-2 anim-fade-in">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 flex-1">
                      {[1,2,3,4,5].map((n) => (
                        <div
                          key={n}
                          className={`h-1 flex-1 rounded-full transition-all duration-300 ${n <= strength ? strengthColor : 'bg-white/[0.07]'}`}
                        />
                      ))}
                    </div>
                    <span className={`ml-3 text-[10px] font-medium ${strengthColor.replace('bg-', 'text-')}`}>
                      {strengthLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <PasswordRule met={rules.length}    label="12+ characters" />
                    <PasswordRule met={rules.uppercase} label="Uppercase letter" />
                    <PasswordRule met={rules.number}    label="Number" />
                    <PasswordRule met={rules.special}   label="Special character" />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Confirm password
              </label>
              <div className="relative">
                <input
                  className={`input-aurora w-full rounded-2xl border bg-white/[0.04] px-4 py-3 pr-11 text-sm text-white placeholder:text-slate-600 transition ${
                    form.confirmPassword && !rules.match
                      ? 'border-rose-400/40'
                      : form.confirmPassword && rules.match
                        ? 'border-aurora-400/40'
                        : 'border-white/[0.08]'
                  }`}
                  name="confirmPassword"
                  onChange={(e) => setForm((c) => ({ ...c, confirmPassword: e.target.value }))}
                  placeholder="Repeat your password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  autoComplete="new-password"
                />
                {form.confirmPassword && (
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                    {rules.match
                      ? <CheckCircle2 size={15} className="text-aurora-400" />
                      : <div className="h-1.5 w-1.5 rounded-full bg-rose-400" />}
                  </div>
                )}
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
              className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-aurora-400 to-aurora-500 px-4 py-3.5 text-sm font-semibold text-[#042a1e] shadow-glow hover:from-aurora-300 hover:to-aurora-400 active:scale-[0.99] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span className={`flex items-center justify-center gap-2 transition-opacity ${loading ? 'opacity-0' : 'opacity-100'}`}>
                Create account
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
              {loading && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full border-2 border-[#042a1e]/30 border-t-[#042a1e] animate-spin" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-3">
            <p className="text-sm text-slate-500">
              Already have an account?{' '}
              <Link href="/login" className="text-aurora-400 hover:text-aurora-300 transition font-medium">
                Sign in
              </Link>
            </p>
            <div className="flex items-center gap-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2">
              <Shield size={11} className="text-aurora-400/70" />
              <span className="text-[10px] text-slate-600 cipher-badge">
                Keys generated locally · zero-knowledge architecture
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-slate-600 hover:text-slate-400 transition">
            ← Back to Encora
          </Link>
        </div>
      </div>
    </main>
  );
}
