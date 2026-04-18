'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useState, useMemo } from 'react';
import {
  MessageCircle,
  Phone,
  Compass,
  Bookmark,
  Settings,
  Search,
  Shield,
  BellOff,
  Users,
  Lock,
  Zap,
  Plus,
  type LucideIcon,
} from 'lucide-react';

import { Avatar } from '@/components/ui/Avatar';
import { CallOverlay } from '@/components/overlays/CallOverlay';
import { CallProvider } from '@/lib/call-context';
import { CONVERSATIONS, CURRENT_USER } from '@/lib/mock-data';
import { formatTime, cn, truncate } from '@/lib/utils';

/* ─── Icon Rail item ─────────────────────────────────────────────────────────── */
function NavIcon({
  href,
  icon: Icon,
  label,
  badge,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  badge?: number;
}) {
  const pathname = usePathname();
  const active = pathname.startsWith(href);
  return (
    <Link
      href={href}
      title={label}
      className={cn(
        'relative flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-200',
        active
          ? 'bg-aurora-400/15 text-aurora-400 shadow-glow-sm'
          : 'text-slate-600 hover:bg-white/[0.06] hover:text-slate-300',
      )}
    >
      <Icon size={20} />
      {badge && badge > 0 ? (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-[14px] items-center justify-center rounded-full bg-aurora-400 px-1 text-[9px] font-bold text-[#042a1e]">
          {badge > 9 ? '9+' : badge}
        </span>
      ) : null}
    </Link>
  );
}

/* ─── Inner shell (needs CallProvider above) ─────────────────────────────────── */
function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [query, setQuery] = useState('');
  const [privacyMode, setPrivacyMode] = useState(false);

  const filtered = useMemo(() => {
    if (!query.trim()) return CONVERSATIONS;
    const q = query.toLowerCase();
    return CONVERSATIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q) ||
        c.username?.toLowerCase().includes(q),
    );
  }, [query]);

  const totalUnread = CONVERSATIONS.reduce((s, c) => s + c.unreadCount, 0);

  return (
    <div className={cn('flex h-screen overflow-hidden bg-[#050a12]', privacyMode && 'privacy-active')}>

      {/* ── Icon Rail (64 px) ── */}
      <nav className="flex w-16 flex-shrink-0 flex-col items-center gap-1 border-r border-white/[0.06] bg-[#060e1a] py-4">
        {/* Logo */}
        <Link
          href="/app/chats"
          className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora-400 to-nova-500 shadow-glow-sm hover:shadow-glow transition-shadow"
        >
          <Lock size={16} className="text-white" />
        </Link>

        <NavIcon href="/app/chats"    icon={MessageCircle} label="Chats"   badge={totalUnread} />
        <NavIcon href="/app/calls"    icon={Phone}         label="Calls" />
        <NavIcon href="/app/discover" icon={Compass}       label="Discover" />
        <NavIcon href="/app/saved"    icon={Bookmark}      label="Saved" />

        <div className="flex-1" />

        {/* Privacy shield toggle */}
        <button
          onClick={() => setPrivacyMode((v) => !v)}
          title={privacyMode ? 'Disable privacy shield' : 'Enable privacy shield'}
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-200',
            privacyMode
              ? 'bg-aurora-400/15 text-aurora-400 shadow-glow-sm'
              : 'text-slate-600 hover:bg-white/[0.06] hover:text-slate-300',
          )}
        >
          <Shield size={20} />
        </button>

        <NavIcon href="/app/settings" icon={Settings} label="Settings" />

        {/* User avatar */}
        <Link href="/app/settings" className="mt-2">
          <Avatar
            initials={CURRENT_USER.initials}
            color={CURRENT_USER.avatarColor}
            size="sm"
            isOnline
          />
        </Link>
      </nav>

      {/* ── Chats Sidebar (288 px) ── */}
      <aside className="flex w-72 flex-shrink-0 flex-col border-r border-white/[0.07] bg-[#07111f]/80 backdrop-blur-xl">

        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h2 className="text-base font-semibold text-white">Messages</h2>
          <div className="flex items-center gap-1.5">
            {totalUnread > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-aurora-400/15 px-1.5 text-[11px] font-semibold text-aurora-400">
                {totalUnread}
              </span>
            )}
            <button
              title="New chat"
              className="flex h-7 w-7 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.06] hover:text-aurora-400 transition"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="px-3 pb-2">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search conversations…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-white/[0.07] bg-white/[0.05] py-2 pl-8 pr-3 text-sm text-slate-200 placeholder:text-slate-600 transition focus:border-aurora-400/40 focus:bg-white/[0.08] focus:outline-none"
            />
          </div>
        </div>

        {/* Conversation list */}
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-2">
          {filtered.map((conv, i) => {
            const active = pathname === `/app/chats/${conv.id}`;
            return (
              <Link
                key={conv.id}
                href={`/app/chats/${conv.id}`}
                className={cn(
                  'group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-all duration-150',
                  'anim-fade-up opacity-0',
                  `stagger-${Math.min(i + 1, 5)}`,
                  active
                    ? 'border border-aurora-400/15 bg-aurora-400/10'
                    : 'border border-transparent hover:bg-white/[0.05]',
                )}
                style={{ animationFillMode: 'forwards' }}
              >
                <Avatar
                  initials={conv.initials}
                  color={conv.avatarColor}
                  size="md"
                  isOnline={conv.isOnline}
                  isTyping={conv.isTyping}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className={cn('truncate text-sm font-medium', active ? 'text-white' : 'text-slate-200')}>
                        {conv.name}
                      </span>
                      {conv.isVerified && <Shield size={10} className="flex-shrink-0 text-aurora-400" />}
                      {conv.isMuted && <BellOff size={10} className="flex-shrink-0 text-slate-600" />}
                    </div>
                    <span className="flex-shrink-0 text-[11px] text-slate-600">{formatTime(conv.lastTime)}</span>
                  </div>

                  <div className="mt-0.5 flex items-center justify-between gap-1">
                    <p className={cn('truncate text-xs leading-snug privacy-blur', conv.unreadCount > 0 ? 'font-medium text-slate-300' : 'text-slate-500')}>
                      {conv.isTyping ? (
                        <span className="italic text-aurora-400">typing…</span>
                      ) : (
                        truncate(conv.lastMessage, 36)
                      )}
                    </p>
                    {conv.unreadCount > 0 && (
                      <span className="flex h-4 min-w-[16px] flex-shrink-0 items-center justify-center rounded-full bg-aurora-400 px-1 text-[10px] font-bold text-[#042a1e]">
                        {conv.unreadCount > 9 ? '9+' : conv.unreadCount}
                      </span>
                    )}
                  </div>

                  {conv.type === 'group' && conv.memberCount ? (
                    <div className="mt-0.5 flex items-center gap-1">
                      <Users size={9} className="text-slate-600" />
                      <span className="text-[10px] text-slate-600">{conv.memberCount} members</span>
                    </div>
                  ) : null}
                </div>
              </Link>
            );
          })}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-12 text-center">
              <Search size={24} className="mb-3 text-slate-600" />
              <p className="text-sm text-slate-500">No conversations found</p>
            </div>
          )}
        </nav>

        {/* Bottom — current user */}
        <div className="border-t border-white/[0.07] p-3">
          <Link
            href="/app/settings"
            className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-white/[0.05]"
          >
            <Avatar initials={CURRENT_USER.initials} color={CURRENT_USER.avatarColor} size="sm" isOnline />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-200 privacy-blur">{CURRENT_USER.name}</p>
              <p className="cipher-badge text-[11px] text-slate-500 privacy-blur">{CURRENT_USER.username}</p>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-aurora-400/10 px-2 py-1">
              <Zap size={9} className="text-aurora-400" />
              <span className="cipher-badge text-[10px] text-aurora-400">secure</span>
            </div>
          </Link>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {children}
      </main>

      {/* ── Call overlay (portal-like, always on top) ── */}
      <CallOverlay />
    </div>
  );
}

/* ─── Exported layout wraps shell in CallProvider ────────────────────────────── */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <CallProvider>
      <AppShell>{children}</AppShell>
    </CallProvider>
  );
}
