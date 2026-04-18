import {
  Lock,
  Shield,
  GitBranch,
  Server,
  Zap,
  Eye,
  EyeOff,
  CheckCheck,
  Globe,
  ArrowRight,
  Star,
  Users,
  MessageCircle,
  Key,
} from 'lucide-react';

const features = [
  {
    icon: Lock,
    title: 'Zero-knowledge E2E encryption',
    description:
      'Every message is encrypted with X3DH key exchange and Double Ratchet before it leaves your device. The server never sees your plaintext — ever.',
    accent: 'from-aurora-400 to-teal-300',
    badge: 'Signal Protocol',
  },
  {
    icon: EyeOff,
    title: 'No phone number required',
    description:
      'Sign up with just a username. No SIM card, no phone verification, no real-name policy. Your identity is yours alone.',
    accent: 'from-nova-400 to-violet-400',
    badge: 'Privacy first',
  },
  {
    icon: Server,
    title: 'Self-host in 60 seconds',
    description:
      'One Docker Compose command gives you a full production stack. Your data lives on your servers, under your control, forever.',
    accent: 'from-amber-400 to-orange-400',
    badge: 'docker compose up',
  },
  {
    icon: GitBranch,
    title: 'Fully open source',
    description:
      'Every line of code is public and auditable. No dark patterns, no hidden trackers, no VC pressure to monetize your conversations.',
    accent: 'from-green-400 to-emerald-400',
    badge: 'MIT License',
  },
  {
    icon: Zap,
    title: 'Blazing fast',
    description:
      'Built on Go and Next.js with a real-time message pipeline. Sub-100ms delivery on local networks, near-instant globally.',
    accent: 'from-rose-400 to-pink-400',
    badge: 'Go · Next.js',
  },
  {
    icon: Globe,
    title: 'MLS for groups',
    description:
      'Group chats use the Messaging Layer Security standard — the same protocol designed for enterprise-scale encrypted communication.',
    accent: 'from-cyan-400 to-blue-400',
    badge: 'RFC 9420',
  },
];

const stats = [
  { value: '256-bit', label: 'Encryption keys' },
  { value: '0', label: 'Data sold' },
  { value: '100%', label: 'Open source' },
  { value: '∞', label: 'Self-hosted instances' },
];

const mockMessages = [
  { id: 1, from: 'Amara',  text: 'Deployment is live 🚀 all health checks green',  mine: false, time: '14:32' },
  { id: 2, from: 'me',     text: 'Confirmed! Latency looks perfect.',                mine: true,  time: '14:33', status: 'read' },
  { id: 3, from: 'Kai',    text: 'Forward secrecy verified on my end too.',          mine: false, time: '14:33' },
  { id: 4, from: 'me',     text: 'This is exactly how messaging should work.',       mine: true,  time: '14:34', status: 'delivered' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ── Background orbs ── */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full anim-orb"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,161,0.12) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute top-1/3 -right-60 h-[500px] w-[500px] rounded-full anim-orb"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '-4s',
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full anim-orb"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,161,0.07) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '-8s',
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 w-full px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl glass px-5 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-400 to-nova-500 shadow-glow-sm">
              <Lock size={14} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-white">Encora</span>
          </div>

          <div className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            {['Features', 'Security', 'Self-Host', 'Open Source'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="hover:text-slate-200 transition"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/login"
              className="rounded-xl px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/[0.05] transition"
            >
              Sign in
            </a>
            <a
              href="/signup"
              className="rounded-xl bg-aurora-400 px-4 py-2 text-sm font-semibold text-[#042a1e] hover:bg-aurora-300 transition shadow-glow-sm"
            >
              Get started
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-32">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-aurora-400/20 bg-aurora-400/5 px-4 py-2 text-sm text-aurora-300 anim-fade-up">
            <Star size={12} className="text-aurora-400" />
            Open source · Self-hostable · E2E encrypted
          </div>

          {/* Headline */}
          <h1
            className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl max-w-4xl anim-fade-up"
            style={{ animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}
          >
            The messaging app{' '}
            <span className="aurora-text">the world has been</span>
            {' '}waiting for.
          </h1>

          <p
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 anim-fade-up"
            style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Encora is privacy-first, end-to-end encrypted, and fully open source.
            No phone number. No dark patterns. No corporate surveillance. Just beautiful,
            fast, private messaging — on your terms.
          </p>

          {/* CTAs */}
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-4 anim-fade-up"
            style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <a
              href="/signup"
              className="group flex items-center gap-2 rounded-2xl bg-aurora-400 px-7 py-3.5 text-sm font-semibold text-[#042a1e] shadow-glow hover:bg-aurora-300 active:scale-[0.98] transition-all duration-200"
            >
              Start for free
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#self-host"
              className="flex items-center gap-2 rounded-2xl glass-bright px-7 py-3.5 text-sm font-semibold text-slate-200 hover:text-white transition"
            >
              <Server size={14} />
              Self-host
            </a>
          </div>

          {/* Stats */}
          <div
            className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 anim-fade-up"
            style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="glass rounded-2xl px-5 py-4 text-center">
                <p className="text-2xl font-bold aurora-text">{value}</p>
                <p className="mt-1 text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── App preview ── */}
        <div
          className="mt-20 anim-fade-up"
          style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}
        >
          <div className="relative mx-auto max-w-3xl">
            {/* Outer glow */}
            <div
              className="absolute -inset-px rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,161,0.3) 0%, rgba(99,102,241,0.2) 100%)',
                filter: 'blur(20px)',
                opacity: 0.5,
              }}
            />

            {/* App window */}
            <div className="relative glass-bright rounded-3xl overflow-hidden shadow-float">
              {/* Window chrome */}
              <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3 bg-white/[0.02]">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-rose-400/60" />
                  <div className="h-3 w-3 rounded-full bg-amber-400/60" />
                  <div className="h-3 w-3 rounded-full bg-green-400/60" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="mx-auto w-48 rounded-lg bg-white/[0.04] px-4 py-1.5 text-center text-xs text-slate-600 cipher-badge">
                    encora.app/chats
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock size={10} className="text-aurora-400" />
                  <span className="text-[10px] text-aurora-400/70 cipher-badge">E2E</span>
                </div>
              </div>

              {/* App content preview */}
              <div className="flex h-80">
                {/* Sidebar preview */}
                <div className="w-56 border-r border-white/[0.05] flex flex-col">
                  <div className="px-3 py-3 border-b border-white/[0.05]">
                    <div className="rounded-lg bg-white/[0.04] px-3 py-1.5 text-[11px] text-slate-600">
                      🔍 Search…
                    </div>
                  </div>
                  {[
                    { name: 'Amara N.',  preview: 'Deployment live 🚀', dot: 'bg-green-400', unread: 2, color: 'from-aurora-400 to-teal-300', init: 'AN' },
                    { name: 'Kai S.',    preview: 'Typing…',            dot: 'bg-amber-400', unread: 0, color: 'from-nova-400 to-violet-400', init: 'KS' },
                    { name: 'Encora Core', preview: 'OSS launch ready', dot: '',             unread: 5, color: 'from-amber-400 to-orange-400', init: 'EC' },
                    { name: 'Priya M.',  preview: 'Docs look polished', dot: '',             unread: 0, color: 'from-rose-400 to-pink-400', init: 'PM' },
                  ].map((item, i) => (
                    <div
                      key={item.name}
                      className={`flex items-center gap-2 px-3 py-2.5 ${i === 0 ? 'bg-aurora-400/10' : 'hover:bg-white/[0.03]'}`}
                    >
                      <div className="relative flex-shrink-0">
                        <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-[10px] font-bold text-white`}>
                          {item.init}
                        </div>
                        {item.dot && (
                          <span className={`absolute -bottom-px -right-px h-2 w-2 rounded-full ${item.dot} border-2 border-[#050a12]`} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-medium text-slate-200 truncate">{item.name}</p>
                        <p className="text-[10px] text-slate-500 truncate">{item.preview}</p>
                      </div>
                      {item.unread > 0 && (
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-aurora-400 text-[9px] font-bold text-[#042a1e]">
                          {item.unread}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Chat preview */}
                <div className="flex flex-1 flex-col">
                  {/* Chat header */}
                  <div className="flex items-center gap-2.5 border-b border-white/[0.05] px-4 py-3">
                    <div className="relative">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-aurora-400 to-teal-300 flex items-center justify-center text-[10px] font-bold text-white">AN</div>
                      <span className="absolute -bottom-px -right-px h-2 w-2 rounded-full bg-green-400 border-2 border-[#050a12]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">Amara Nwosu</p>
                      <p className="text-[10px] text-green-400">online</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      <Lock size={9} className="text-aurora-400/60" />
                      <span className="text-[9px] text-aurora-400/60 cipher-badge">X3DH</span>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 px-3 py-3 space-y-2 overflow-hidden">
                    {mockMessages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.mine ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`rounded-2xl px-3 py-1.5 text-[11px] leading-relaxed max-w-[75%] ${
                            msg.mine
                              ? 'bg-gradient-to-br from-aurora-400 to-teal-500 text-[#042a1e] font-medium rounded-br-sm'
                              : 'bg-white/[0.06] text-slate-200 border border-white/[0.07] rounded-bl-sm'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input */}
                  <div className="border-t border-white/[0.05] px-3 py-2.5">
                    <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                      <span className="text-[11px] text-slate-600 flex-1">Type a message…</span>
                      <div className="h-5 w-5 rounded-lg bg-aurora-400 flex items-center justify-center">
                        <ArrowRight size={10} className="text-[#042a1e]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-aurora-400 mb-4">
            Why Encora
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Built for the privacy-conscious generation
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Every design decision in Encora starts with one question:{' '}
            <em className="text-slate-200">does this protect the user?</em>
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description, accent, badge }, i) => (
            <article
              key={title}
              className="group relative glass rounded-3xl p-6 overflow-hidden hover:border-white/[0.12] transition-all duration-300 hover:shadow-float anim-fade-up opacity-0"
              style={{ animationDelay: `${i * 0.08}s`, animationFillMode: 'forwards' }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at 50% 0%, rgba(0,212,161,0.06) 0%, transparent 70%)`,
                }}
              />

              <div className="relative">
                <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} shadow-glow-sm`}>
                  <Icon size={20} className="text-white" />
                </div>

                <div className="mb-3 flex items-center gap-2">
                  <h3 className="text-base font-semibold text-white">{title}</h3>
                </div>

                <p className="text-sm leading-relaxed text-slate-400">{description}</p>

                <div className="mt-4">
                  <span className="inline-flex items-center rounded-lg bg-white/[0.05] border border-white/[0.08] px-2.5 py-1 text-[11px] text-slate-400 cipher-badge">
                    {badge}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Transparency / Open Source ── */}
      <section id="open-source" className="mx-auto max-w-6xl px-6 py-24">
        <div className="relative glass-bright rounded-4xl p-10 overflow-hidden">
          {/* Background */}
          <div
            className="absolute inset-0 rounded-4xl pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 60% at 80% 50%, rgba(99,102,241,0.08) 0%, transparent 70%)',
            }}
          />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-nova-400/20 bg-nova-400/5 px-4 py-2 text-sm text-nova-300">
                <GitBranch size={13} />
                Open Source
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Transparency is not a feature.{' '}
                <span className="aurora-text">It&rsquo;s the foundation.</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                Unlike closed-source messengers that ask you to &ldquo;trust us,&rdquo; Encora publishes
                every line of code. Security researchers, cryptographers, and anyone else can
                audit, fork, and improve the protocol. That&rsquo;s how real trust is built.
              </p>
              <div className="space-y-3">
                {[
                  'Algorithm audits published publicly',
                  'No proprietary encryption — only peer-reviewed standards',
                  'Community-governed roadmap',
                  'Self-host with zero dependency on Encora servers',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-full bg-aurora-400/15 flex items-center justify-center flex-shrink-0">
                      <CheckCheck size={10} className="text-aurora-400" />
                    </div>
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code block aesthetic */}
            <div className="glass rounded-3xl overflow-hidden">
              <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3 bg-white/[0.02]">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-rose-400/50" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-400/50" />
                </div>
                <span className="text-[11px] text-slate-600 ml-2 cipher-badge">encryption.go</span>
              </div>
              <div className="p-5 font-mono text-[12px] leading-7">
                <p><span className="text-violet-400">func</span> <span className="text-aurora-400">EncryptMessage</span><span className="text-slate-300">(</span></p>
                <p className="pl-4"><span className="text-amber-300">msg</span> <span className="text-slate-500">[]byte</span><span className="text-slate-300">,</span></p>
                <p className="pl-4"><span className="text-amber-300">recipientKey</span> <span className="text-slate-500">ed25519.PublicKey</span><span className="text-slate-300">,</span></p>
                <p><span className="text-slate-300">) (</span><span className="text-slate-500">[]byte</span><span className="text-slate-300">, </span><span className="text-slate-500">error</span><span className="text-slate-300">) &#123;</span></p>
                <p className="pl-4"><span className="text-slate-600">// X3DH key agreement</span></p>
                <p className="pl-4"><span className="text-amber-300">sharedSecret</span><span className="text-slate-300">, </span><span className="text-amber-300">err</span> <span className="text-violet-400">:=</span></p>
                <p className="pl-8"><span className="text-aurora-400">x3dh</span><span className="text-slate-300">.</span><span className="text-green-400">Agree</span><span className="text-slate-300">(recipientKey)</span></p>
                <p className="pl-4"><span className="text-violet-400">if</span> <span className="text-amber-300">err</span> <span className="text-violet-400">!=</span> <span className="text-slate-500">nil</span> <span className="text-slate-300">&#123;</span></p>
                <p className="pl-8"><span className="text-violet-400">return</span> <span className="text-slate-500">nil</span><span className="text-slate-300">, err</span></p>
                <p className="pl-4 text-slate-300">&#125;</p>
                <p className="pl-4"><span className="text-slate-600">// AES-256-GCM with ratcheted key</span></p>
                <p className="pl-4"><span className="text-violet-400">return</span> <span className="text-aurora-400">aesGCMEncrypt</span><span className="text-slate-300">(msg, sharedSecret)</span></p>
                <p className="text-slate-300">&#125;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Self-host ── */}
      <section id="self-host" className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-400 mb-4">
            Self-hosting
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Your server. Your rules.
          </h2>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto">
            Deploy Encora on any Linux server in under a minute. No vendor lock-in,
            no subscriptions, no begging for data access.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="glass rounded-3xl overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-rose-400/50" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-400/50" />
              </div>
              <span className="text-[11px] text-slate-600 ml-2">Terminal</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-3">
              {[
                { cmd: '$ git clone https://github.com/martin/encora', color: 'text-slate-300' },
                { cmd: '$ cd encora', color: 'text-slate-300' },
                { cmd: '$ cp .env.example .env  # configure your secrets', color: 'text-slate-500' },
                { cmd: '$ docker compose up -d', color: 'text-slate-300' },
                { cmd: '✓ postgres started',  color: 'text-green-400' },
                { cmd: '✓ redis started',     color: 'text-green-400' },
                { cmd: '✓ backend started',   color: 'text-green-400' },
                { cmd: '✓ frontend started',  color: 'text-green-400' },
                { cmd: '→ Encora running at http://localhost:3000', color: 'text-aurora-400' },
              ].map(({ cmd, color }, i) => (
                <div key={i} className={`${color} leading-relaxed cipher-badge`}>{cmd}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto max-w-6xl px-6 pb-32">
        <div className="relative text-center glass-bright rounded-4xl py-20 px-8 overflow-hidden">
          <div
            className="absolute inset-0 rounded-4xl pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(0,212,161,0.1) 0%, transparent 70%)',
            }}
          />
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-aurora-400/20 bg-aurora-400/5 px-4 py-2 text-sm text-aurora-300">
              <Key size={12} />
              Your keys. Your data. Always.
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to own your conversations?
            </h2>
            <p className="text-slate-400 max-w-md mx-auto mb-10">
              Join thousands of privacy-conscious users and teams who&rsquo;ve taken back
              control of their communication.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/signup"
                className="group flex items-center gap-2 rounded-2xl bg-aurora-400 px-8 py-4 text-sm font-semibold text-[#042a1e] shadow-glow hover:bg-aurora-300 active:scale-[0.98] transition-all"
              >
                Create free account
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="https://github.com/martin/encora"
                className="flex items-center gap-2 rounded-2xl glass px-8 py-4 text-sm font-semibold text-slate-200 hover:text-white hover:border-white/20 transition"
              >
                <GitBranch size={16} />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.06] px-6 py-10">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-400 to-nova-500">
              <Lock size={12} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-white">Encora</span>
          </div>
          <p className="text-xs text-slate-600">
            © 2026 Encora · Open source under MIT License · Built with ♥ and cryptography
          </p>
          <div className="flex items-center gap-1 rounded-lg bg-aurora-400/5 border border-aurora-400/10 px-3 py-1.5">
            <Shield size={10} className="text-aurora-400" />
            <span className="text-[10px] text-aurora-400/70 cipher-badge">E2E encrypted · auditable</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
