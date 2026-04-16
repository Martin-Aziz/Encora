const features = [
  {
    title: 'Privacy first',
    copy: 'The product is designed around end-to-end privacy, with local key generation and narrow data exposure.'
  },
  {
    title: 'Username based',
    copy: 'Accounts are anchored on usernames so the onboarding flow does not depend on phone numbers or other unnecessary identifiers.'
  },
  {
    title: 'Self-host friendly',
    copy: 'The repo includes Dockerized local startup, a backend health endpoint, and environment-driven configuration.'
  }
];

export default function HomePage(): JSX.Element {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 lg:px-10">
      <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-teal-200/80">Encora</p>
          <p className="text-sm text-slate-300">Private messaging with self-hosted control.</p>
        </div>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#features">Features</a>
          <a href="#self-host">Self-host</a>
          <a href="#security">Security</a>
          <a href="/login">Sign in</a>
        </nav>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm text-teal-100 shadow-glow">
            Current implementation slice
          </span>
          <h1 className="mt-8 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Messaging for teams that want control over infrastructure and data.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Encora is a privacy-first chat platform with encrypted direct messaging, groups, secure
            media sharing, and a web experience that works well on desktop and mobile.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/signup"
              className="rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              Get Started Free
            </a>
            <a
              href="#self-host"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Self-Host
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-300">Launch posture</p>
              <p className="mt-2 text-2xl font-semibold text-white">Web first</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-300">Security model</p>
              <p className="mt-2 text-2xl font-semibold text-white">Contract driven</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-300">Ops story</p>
              <p className="mt-2 text-2xl font-semibold text-white">Containerized</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-glow backdrop-blur">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">/app/chats</p>
                <p className="text-lg font-medium text-white">Focused interface, web-native</p>
              </div>
              <span className="rounded-full bg-teal-400/15 px-3 py-1 text-xs font-semibold text-teal-200">
                live preview
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-sm text-slate-300">Amara</p>
                <p className="mt-1 text-white">Message delivered.</p>
              </div>
              <div className="rounded-2xl bg-teal-400/10 p-4">
                <p className="text-sm text-teal-100">Security status</p>
                <p className="mt-1 text-white">Keys stay local and encrypted.</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-sm text-slate-300">Kai</p>
                <p className="mt-1 text-white">Self-host path documented.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="grid gap-4 py-8 md:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">{feature.title}</h2>
            <p className="mt-3 leading-7 text-slate-300">{feature.copy}</p>
          </article>
        ))}
      </section>

      <section id="self-host" className="grid gap-4 py-8 md:grid-cols-[1fr_1fr]">
        <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-semibold text-white">Self-hosting path</h2>
          <p className="mt-3 leading-7 text-slate-300">
            The repo includes Docker Compose, environment examples, and a dedicated backend service scaffold so operators can verify local startup early.
          </p>
        </article>
        <article id="security" className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-semibold text-white">Security posture</h2>
          <p className="mt-3 leading-7 text-slate-300">
            The implementation starts with explicit decision logging, validation boundaries, and a backend health contract so more sensitive features can layer on top safely.
          </p>
        </article>
      </section>
    </main>
  );
}
