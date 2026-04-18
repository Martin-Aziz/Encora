'use client';

import { useState } from 'react';
import {
  User, EyeOff, ShieldCheck, Bell, Palette, HardDrive,
  Info, ChevronRight, Check, X, ExternalLink, GitBranch,
  Smartphone, Monitor, Globe, Trash2, Key, Lock,
  ToggleLeft, ToggleRight, AlertTriangle, type LucideIcon,
} from 'lucide-react';

import { Avatar } from '@/components/ui/Avatar';
import { CURRENT_USER } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

/* ─── Types ─────────────────────────────────────────────────────────────────── */
type SectionId = 'profile' | 'privacy' | 'security' | 'notifications' | 'appearance' | 'storage' | 'about';

interface NavSection { id: SectionId; label: string; icon: LucideIcon; desc: string }

const NAV: NavSection[] = [
  { id: 'profile',       label: 'My Profile',      icon: User,        desc: 'Name, username, bio' },
  { id: 'privacy',       label: 'Privacy',          icon: EyeOff,      desc: 'Last seen, read receipts' },
  { id: 'security',      label: 'Security',         icon: ShieldCheck, desc: '2FA, active sessions' },
  { id: 'notifications', label: 'Notifications',    icon: Bell,        desc: 'Sounds, previews' },
  { id: 'appearance',    label: 'Appearance',       icon: Palette,     desc: 'Theme, accent color' },
  { id: 'storage',       label: 'Storage & Data',   icon: HardDrive,   desc: 'Cache, auto-download' },
  { id: 'about',         label: 'About & Security', icon: Info,        desc: 'Version, algorithms' },
];

/* ─── Reusable primitives ───────────────────────────────────────────────────── */
function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={cn(
        'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
        on ? 'bg-aurora-400' : 'bg-white/[0.12]',
      )}
    >
      <span
        className={cn(
          'inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200',
          on ? 'translate-x-5' : 'translate-x-0',
        )}
      />
    </button>
  );
}

function SettingRow({
  label,
  desc,
  children,
}: {
  label: string;
  desc?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm text-slate-200">{label}</p>
        {desc && <p className="text-xs text-slate-500 mt-0.5">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{children}</h3>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('glass rounded-2xl divide-y divide-white/[0.06] px-4', className)}>
      {children}
    </div>
  );
}

/* ─── Section components ────────────────────────────────────────────────────── */
function ProfileSection() {
  const [name, setName]     = useState('Martin');
  const [username, setUsername] = useState('@martin_dev');
  const [bio, setBio]       = useState('Building the future of private messaging. Open source always.');
  const [editing, setEditing] = useState(false);

  return (
    <div className="space-y-6">
      {/* Avatar + name card */}
      <div className="flex flex-col items-center py-6 glass rounded-3xl text-center gap-3">
        <div className="relative">
          <Avatar initials={CURRENT_USER.initials} color={CURRENT_USER.avatarColor} size="xl" isOnline />
          <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-aurora-400 shadow-glow-sm hover:bg-aurora-300 transition text-[#042a1e]">
            <User size={14} />
          </button>
        </div>
        {editing ? (
          <input
            className="rounded-xl border border-aurora-400/30 bg-white/[0.05] px-3 py-1.5 text-center text-base font-semibold text-white focus:outline-none focus:border-aurora-400/60"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        ) : (
          <h2 className="text-lg font-semibold text-white">{name}</h2>
        )}
        <p className="cipher-badge text-sm text-slate-500">{username}</p>
        <div className="flex items-center gap-1.5 rounded-full bg-green-400/10 border border-green-400/15 px-3 py-1">
          <div className="h-1.5 w-1.5 rounded-full bg-green-400" />
          <span className="text-xs text-green-400">Online</span>
        </div>
        <button
          onClick={() => setEditing((v) => !v)}
          className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm text-slate-300 hover:bg-white/[0.08] transition"
        >
          {editing ? 'Save profile' : 'Edit profile'}
        </button>
      </div>

      <SectionTitle>Account info</SectionTitle>
      <Card>
        <SettingRow label="Username">
          <span className="cipher-badge text-sm text-slate-400">{username}</span>
        </SettingRow>
        <SettingRow label="Email" desc="Used for account recovery only">
          <span className="text-sm text-slate-400">m***@gmail.com</span>
        </SettingRow>
        <SettingRow label="Bio">
          {editing ? (
            <textarea
              className="rounded-lg border border-aurora-400/20 bg-white/[0.04] px-2 py-1 text-xs text-slate-300 resize-none focus:outline-none w-56"
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          ) : (
            <span className="text-xs text-slate-400 max-w-[200px] text-right">{bio}</span>
          )}
        </SettingRow>
      </Card>
    </div>
  );
}

function PrivacySection() {
  type Visibility = 'everyone' | 'contacts' | 'nobody';
  const [lastSeen, setLastSeen]     = useState<Visibility>('contacts');
  const [photo, setPhoto]           = useState<Visibility>('everyone');
  const [onlineStatus, setOnline]   = useState<Visibility>('contacts');
  const [readReceipts, setReceipts] = useState(true);
  const [privacyShield, setShield]  = useState(false);
  const [addToGroups, setGroups]    = useState<Visibility>('contacts');

  const VisibilityPicker = ({ value, onChange }: { value: Visibility; onChange: (v: Visibility) => void }) => (
    <div className="flex gap-1">
      {(['everyone', 'contacts', 'nobody'] as const).map((v) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          className={cn(
            'rounded-lg px-2 py-1 text-[11px] capitalize transition',
            value === v
              ? 'bg-aurora-400/15 text-aurora-400 border border-aurora-400/20'
              : 'text-slate-500 hover:bg-white/[0.05] hover:text-slate-300',
          )}
        >
          {v}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-5">
      <SectionTitle>Visibility</SectionTitle>
      <Card>
        <SettingRow label="Last seen" desc="Who can see when you were last active">
          <VisibilityPicker value={lastSeen} onChange={setLastSeen} />
        </SettingRow>
        <SettingRow label="Profile photo" desc="Who can see your avatar">
          <VisibilityPicker value={photo} onChange={setPhoto} />
        </SettingRow>
        <SettingRow label="Online status" desc="Show when you're active">
          <VisibilityPicker value={onlineStatus} onChange={setOnline} />
        </SettingRow>
        <SettingRow label="Add me to groups">
          <VisibilityPicker value={addToGroups} onChange={setGroups} />
        </SettingRow>
      </Card>

      <SectionTitle>Messages</SectionTitle>
      <Card>
        <SettingRow label="Read receipts" desc="Show when you've read messages">
          <Toggle on={readReceipts} onChange={setReceipts} />
        </SettingRow>
        <SettingRow label="Privacy shield" desc="Blur all content in the app">
          <Toggle on={privacyShield} onChange={setShield} />
        </SettingRow>
      </Card>
    </div>
  );
}

function SecuritySection() {
  const [twoFA, setTwoFA]       = useState(false);
  const [passcode, setPasscode] = useState(false);

  const sessions = [
    { id: 'ses1', device: 'macOS · Chrome',      location: 'San Francisco, US', lastActive: 'Now',      current: true },
    { id: 'ses2', device: 'iPhone 15 Pro · Encora', location: 'San Francisco, US', lastActive: 'Yesterday', current: false },
    { id: 'ses3', device: 'Windows · Firefox',   location: 'New York, US',      lastActive: '3 days ago', current: false },
  ];

  return (
    <div className="space-y-5">
      <SectionTitle>Authentication</SectionTitle>
      <Card>
        <SettingRow label="Two-factor authentication" desc={twoFA ? 'Your account is protected' : 'Add an extra layer of security'}>
          <div className="flex items-center gap-2">
            {twoFA && <span className="rounded-full bg-green-400/10 border border-green-400/20 px-2 py-0.5 text-[10px] text-green-400">Active</span>}
            <Toggle on={twoFA} onChange={setTwoFA} />
          </div>
        </SettingRow>
        <SettingRow label="Passcode lock" desc="Require PIN to open the app">
          <Toggle on={passcode} onChange={setPasscode} />
        </SettingRow>
        <SettingRow label="Encryption keys" desc="Local key fingerprint">
          <button className="flex items-center gap-1.5 rounded-lg bg-aurora-400/5 border border-aurora-400/10 px-2.5 py-1.5 text-xs text-aurora-400 hover:bg-aurora-400/10 transition">
            <Key size={11} />
            View keys
          </button>
        </SettingRow>
      </Card>

      <SectionTitle>Active sessions</SectionTitle>
      <Card>
        {sessions.map((s) => (
          <div key={s.id} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06]">
                {s.device.includes('iPhone') ? <Smartphone size={14} className="text-slate-400" /> :
                 s.device.includes('Windows') ? <Monitor size={14} className="text-slate-400" /> :
                 <Globe size={14} className="text-slate-400" />}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-sm text-slate-200">{s.device}</p>
                  {s.current && <span className="rounded-full bg-aurora-400/10 px-1.5 py-0.5 text-[9px] text-aurora-400">current</span>}
                </div>
                <p className="text-xs text-slate-500">{s.location} · {s.lastActive}</p>
              </div>
            </div>
            {!s.current && (
              <button className="rounded-lg bg-rose-400/8 px-2.5 py-1 text-xs text-rose-400/70 hover:bg-rose-400/15 hover:text-rose-400 transition">
                Revoke
              </button>
            )}
          </div>
        ))}
        <div className="py-3">
          <button className="w-full rounded-xl border border-rose-400/15 bg-rose-400/5 py-2.5 text-sm text-rose-400 hover:bg-rose-400/10 transition">
            Terminate all other sessions
          </button>
        </div>
      </Card>

      <SectionTitle>Danger zone</SectionTitle>
      <Card>
        <SettingRow label="Delete account" desc="Permanently remove your account and all data">
          <button className="flex items-center gap-1.5 rounded-xl border border-rose-400/20 bg-rose-400/8 px-3 py-2 text-sm text-rose-400 hover:bg-rose-400/15 transition">
            <Trash2 size={13} />
            Delete
          </button>
        </SettingRow>
      </Card>
    </div>
  );
}

function NotificationsSection() {
  const [msgs, setMsgs]     = useState(true);
  const [preview, setPreview] = useState(true);
  const [sound, setSound]   = useState(true);
  const [groups, setGroups] = useState(true);
  const [mentions, setMentions] = useState(true);
  const [calls, setCalls]   = useState(true);
  const [badge, setBadge]   = useState(true);

  return (
    <div className="space-y-5">
      <SectionTitle>Messages</SectionTitle>
      <Card>
        <SettingRow label="New messages" desc="Notify when a new message arrives">
          <Toggle on={msgs} onChange={setMsgs} />
        </SettingRow>
        <SettingRow label="Show preview" desc="Display message content in notification">
          <Toggle on={preview} onChange={setPreview} />
        </SettingRow>
        <SettingRow label="Sound">
          <Toggle on={sound} onChange={setSound} />
        </SettingRow>
        <SettingRow label="Badge count" desc="Show unread count on app icon">
          <Toggle on={badge} onChange={setBadge} />
        </SettingRow>
      </Card>

      <SectionTitle>Groups & Channels</SectionTitle>
      <Card>
        <SettingRow label="Group messages">
          <Toggle on={groups} onChange={setGroups} />
        </SettingRow>
        <SettingRow label="Mentions (@you)" desc="Always notified when mentioned">
          <Toggle on={mentions} onChange={setMentions} />
        </SettingRow>
      </Card>

      <SectionTitle>Calls</SectionTitle>
      <Card>
        <SettingRow label="Incoming calls">
          <Toggle on={calls} onChange={setCalls} />
        </SettingRow>
      </Card>
    </div>
  );
}

function AppearanceSection() {
  const [theme, setTheme]   = useState<'dark' | 'light' | 'auto'>('dark');
  const [accent, setAccent] = useState('aurora');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');

  const accents = [
    { id: 'aurora',  label: 'Aurora',  from: 'from-aurora-400', to: 'to-teal-300' },
    { id: 'nova',    label: 'Nova',    from: 'from-nova-400',   to: 'to-violet-400' },
    { id: 'rose',    label: 'Rose',    from: 'from-rose-400',   to: 'to-pink-400' },
    { id: 'amber',   label: 'Amber',   from: 'from-amber-400',  to: 'to-orange-400' },
    { id: 'cyan',    label: 'Cyan',    from: 'from-cyan-400',   to: 'to-blue-400' },
    { id: 'green',   label: 'Green',   from: 'from-green-400',  to: 'to-emerald-400' },
  ];

  return (
    <div className="space-y-5">
      <SectionTitle>Theme</SectionTitle>
      <Card>
        <div className="py-3 flex gap-2">
          {(['dark', 'light', 'auto'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={cn(
                'flex-1 rounded-xl py-2.5 text-sm font-medium capitalize transition',
                theme === t
                  ? 'bg-aurora-400/15 text-aurora-400 border border-aurora-400/20'
                  : 'bg-white/[0.04] text-slate-400 border border-white/[0.07] hover:text-slate-200',
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </Card>

      <SectionTitle>Accent colour</SectionTitle>
      <div className="flex gap-3 flex-wrap">
        {accents.map((a) => (
          <button
            key={a.id}
            onClick={() => setAccent(a.id)}
            title={a.label}
            className="relative flex flex-col items-center gap-1.5"
          >
            <div className={cn(`h-10 w-10 rounded-2xl bg-gradient-to-br ${a.from} ${a.to} transition-transform`, accent === a.id && 'ring-2 ring-white/40 scale-110')} />
            {accent === a.id && (
              <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white">
                <Check size={9} className="text-[#050a12]" />
              </div>
            )}
            <span className="text-[10px] text-slate-500">{a.label}</span>
          </button>
        ))}
      </div>

      <SectionTitle>Font size</SectionTitle>
      <Card>
        <div className="py-3 flex gap-2">
          {([['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large']] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setFontSize(id)}
              className={cn(
                'flex-1 rounded-xl py-2.5 text-sm transition',
                fontSize === id
                  ? 'bg-aurora-400/15 text-aurora-400 border border-aurora-400/20'
                  : 'bg-white/[0.04] text-slate-400 border border-white/[0.07] hover:text-slate-200',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

function StorageSection() {
  const [autoImg,  setAutoImg]  = useState(true);
  const [autoVid,  setAutoVid]  = useState(false);
  const [autoDoc,  setAutoDoc]  = useState(false);
  const usedMb = 247;
  const totalMb = 5120;
  const pct = Math.round((usedMb / totalMb) * 100);

  return (
    <div className="space-y-5">
      <SectionTitle>Storage usage</SectionTitle>
      <Card>
        <div className="py-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">Used</span>
            <span className="cipher-badge text-slate-400">{usedMb} MB / {(totalMb / 1024).toFixed(0)} GB</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-aurora-400 to-nova-400 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-xs text-slate-500">{100 - pct}% free</p>
        </div>
        <div className="py-3">
          <button className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-2.5 text-sm text-slate-300 hover:bg-white/[0.08] transition">
            Clear cache
          </button>
        </div>
      </Card>

      <SectionTitle>Auto-download</SectionTitle>
      <Card>
        <SettingRow label="Photos" desc="Download images automatically">
          <Toggle on={autoImg} onChange={setAutoImg} />
        </SettingRow>
        <SettingRow label="Videos" desc="Download video files automatically">
          <Toggle on={autoVid} onChange={setAutoVid} />
        </SettingRow>
        <SettingRow label="Documents" desc="Download files automatically">
          <Toggle on={autoDoc} onChange={setAutoDoc} />
        </SettingRow>
      </Card>
    </div>
  );
}

function AboutSection() {
  return (
    <div className="space-y-5">
      {/* Version card */}
      <div className="glass rounded-3xl p-6 text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora-400 to-nova-500 shadow-glow">
            <Lock size={20} className="text-white" />
          </div>
        </div>
        <h2 className="text-lg font-semibold text-white">Encora</h2>
        <p className="cipher-badge mt-1 text-sm text-slate-500">v0.1.0-alpha</p>
        <p className="mt-2 text-xs text-slate-600">Open source privacy-first messaging</p>
      </div>

      <SectionTitle>Cryptography</SectionTitle>
      <Card>
        {[
          { label: 'Direct messages',    value: 'X3DH + Double Ratchet' },
          { label: 'Group chats',        value: 'MLS (RFC 9420)' },
          { label: 'Key exchange',       value: 'Curve25519' },
          { label: 'Symmetric cipher',   value: 'AES-256-GCM' },
          { label: 'Key derivation',     value: 'HKDF-SHA256' },
          { label: 'Hash function',      value: 'SHA-512' },
          { label: 'Last security audit',value: 'Q4 2025 · Passed' },
        ].map(({ label, value }) => (
          <SettingRow key={label} label={label}>
            <span className="cipher-badge text-xs text-slate-400">{value}</span>
          </SettingRow>
        ))}
      </Card>

      <SectionTitle>Open source</SectionTitle>
      <Card>
        <div className="py-3 space-y-2">
          <a
            href="https://github.com/martin/encora"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2.5 hover:bg-white/[0.07] transition"
          >
            <div className="flex items-center gap-2.5">
              <GitBranch size={14} className="text-slate-400" />
              <span className="text-sm text-slate-300">View on GitHub</span>
            </div>
            <ExternalLink size={13} className="text-slate-600" />
          </a>
          <a
            href="#"
            className="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2.5 hover:bg-white/[0.07] transition"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle size={14} className="text-amber-400" />
              <span className="text-sm text-slate-300">Report a vulnerability</span>
            </div>
            <ExternalLink size={13} className="text-slate-600" />
          </a>
        </div>
      </Card>

      <p className="text-center text-xs text-slate-700">MIT License · © 2026 Encora Contributors</p>
    </div>
  );
}

/* ─── Main settings page ────────────────────────────────────────────────────── */
export default function SettingsPage() {
  const [active, setActive] = useState<SectionId>('profile');

  const content: Record<SectionId, React.ReactNode> = {
    profile:       <ProfileSection />,
    privacy:       <PrivacySection />,
    security:      <SecuritySection />,
    notifications: <NotificationsSection />,
    appearance:    <AppearanceSection />,
    storage:       <StorageSection />,
    about:         <AboutSection />,
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* ── Left nav ── */}
      <aside className="w-60 flex-shrink-0 border-r border-white/[0.07] overflow-y-auto">
        <div className="px-4 pt-5 pb-3">
          <h1 className="text-base font-semibold text-white">Settings</h1>
        </div>
        <nav className="px-2 pb-4 space-y-0.5">
          {NAV.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={cn(
                'group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-all',
                active === s.id
                  ? 'bg-aurora-400/10 border border-aurora-400/15'
                  : 'border border-transparent hover:bg-white/[0.05]',
              )}
            >
              <div className={cn(
                'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl transition',
                active === s.id ? 'bg-aurora-400/20 text-aurora-400' : 'bg-white/[0.05] text-slate-500 group-hover:text-slate-300',
              )}>
                <s.icon size={15} />
              </div>
              <div className="min-w-0">
                <p className={cn('text-sm font-medium', active === s.id ? 'text-white' : 'text-slate-300')}>{s.label}</p>
                <p className="truncate text-[11px] text-slate-600">{s.desc}</p>
              </div>
            </button>
          ))}
        </nav>
      </aside>

      {/* ── Content area ── */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-lg">
          {content[active]}
        </div>
      </div>
    </div>
  );
}
