"use client";

import { type FormEvent, useState } from 'react';

import { signUpSchema, type SignUpInput } from '@encora/common';

type SignUpFormState = SignUpInput & { confirmPassword: string };

const initialForm: SignUpFormState = {
  username: '',
  password: '',
  confirmPassword: '',
  email: ''
};

export default function SignUpPage(): JSX.Element {
  const [form, setForm] = useState<SignUpFormState>(initialForm);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = signUpSchema.safeParse(form);
    if (!result.success) {
      setMessage(null);
      setError(result.error.issues[0]?.message ?? 'Review the form values.');
      return;
    }

    setError(null);
    setMessage('Account details validated locally. Connect this route to the signup API next.');
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg items-center px-6 py-12">
      <section className="w-full rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-teal-200/80">Encora</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Create your account</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          The onboarding form uses the shared schema package so the UI and API stay aligned on username and password rules.
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm text-slate-200">Username</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-teal-400"
              name="username"
              onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
              placeholder="@yourname"
              type="text"
              value={form.username}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm text-slate-200">Email</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-teal-400"
              name="email"
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              placeholder="name@example.com"
              type="email"
              value={form.email}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm text-slate-200">Password</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-teal-400"
              name="password"
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              placeholder="Minimum 12 characters"
              type="password"
              value={form.password}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm text-slate-200">Confirm password</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-teal-400"
              name="confirmPassword"
              onChange={(event) => setForm((current) => ({ ...current, confirmPassword: event.target.value }))}
              placeholder="Repeat your password"
              type="password"
              value={form.confirmPassword}
            />
          </label>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
          <button
            className="w-full rounded-full bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            type="submit"
          >
            Create Account
          </button>
        </form>
      </section>
    </main>
  );
}
