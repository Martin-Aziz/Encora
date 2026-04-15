export default function SignUpPage(): JSX.Element {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg items-center px-6 py-12">
      <section className="w-full rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
        <h1 className="text-3xl font-semibold text-white">Create your account</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Username-based onboarding is the first implementation step; key generation and encrypted
          storage will follow in the next slice.
        </p>

        <form className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm text-slate-200">Username</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-teal-400"
              placeholder="@yourname"
              type="text"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm text-slate-200">Password</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-teal-400"
              placeholder="Minimum 12 characters"
              type="password"
            />
          </label>
          <button
            className="w-full rounded-full bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            type="button"
          >
            Create Account
          </button>
        </form>
      </section>
    </main>
  );
}
