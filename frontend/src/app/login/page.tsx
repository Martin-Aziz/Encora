"use client";

import { type FormEvent, useState } from 'react';

import { signInSchema, type SignInInput } from '@encora/common';

const initialForm: SignInInput = {
  username: '',
  password: ''
};

export default function LoginPage(): JSX.Element {
  const [form, setForm] = useState<SignInInput>(initialForm);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = signInSchema.safeParse(form);
    if (!result.success) {
      setMessage(null);
      setError(result.error.issues[0]?.message ?? 'Review the form values.');
      return;
    }

    setError(null);
    setMessage('Credentials validated locally. Connect this screen to the auth API next.');
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg items-center px-6 py-12">
      <section className="w-full rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-teal-200/80">Encora</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Sign in</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          This route now validates against the shared auth contract so the frontend stays in lockstep with the backend boundary.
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
            <span className="mb-2 block text-sm text-slate-200">Password</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-teal-400"
              name="password"
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              placeholder="Your password"
              type="password"
              value={form.password}
            />
          </label>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
          <button
            className="w-full rounded-full bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            type="submit"
          >
            Sign In
          </button>
        </form>
      </section>
    </main>
  );
}
