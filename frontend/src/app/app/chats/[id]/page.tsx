'use client';

import { use, useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Phone, Video, MoreVertical, Shield, Lock, Send,
  Smile, Paperclip, Mic, CheckCheck, Check, Clock, X,
  GitBranch, ExternalLink, Reply, Bookmark, Trash2, Copy,
  Forward, Timer, ChevronDown, Bell, BellOff,
} from 'lucide-react';

import { Avatar } from '@/components/ui/Avatar';
import { useCall } from '@/lib/call-context';
import { getConversation, type Message, CURRENT_USER } from '@/lib/mock-data';
import { cn, formatFullTime, formatMessageDate } from '@/lib/utils';

interface ChatPageProps {
  params: Promise<{ id: string }>;
}

/* ── Helpers ── */
function StatusIcon({ status }: { status: Message['status'] }) {
  if (status === 'sending')   return <Clock size={11} className="text-slate-500" />;
  if (status === 'sent')      return <Check size={11} className="text-slate-500" />;
  if (status === 'delivered') return <CheckCheck size={11} className="text-slate-500" />;
  return <CheckCheck size={11} className="text-aurora-400" />;
}

function TypingBubble() {
  return (
    <div className="flex items-end gap-2.5 anim-slide-left">
      <div className="bubble-received rounded-2xl px-4 py-3 flex items-center gap-1.5">
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400 inline-block" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400 inline-block" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400 inline-block" />
      </div>
    </div>
  );
}

type Reaction = { emoji: string; count: number; mine: boolean };

const QUICK_REACTIONS = ['👍', '❤️', '😂', '🔥', '😮', '👏'];
const DISAPPEAR_OPTIONS = [
  { label: 'Off',      value: 0 },
  { label: '30 sec',   value: 30 },
  { label: '5 min',    value: 300 },
  { label: '1 hour',   value: 3600 },
  { label: '24 hours', value: 86400 },
  { label: '7 days',   value: 604800 },
];

/* ── Security panel ── */
function SecurityPanel({ onClose, encryptionAlgo }: { onClose: () => void; encryptionAlgo: string }) {
  return (
    <div className="absolute inset-0 z-20 flex items-start justify-end p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass-bright rounded-3xl w-80 shadow-float anim-scale-in overflow-hidden z-10">
        <div className="flex items-center justify-between p-4 border-b border-white/[0.07]">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-aurora-400" />
            <span className="text-sm font-semibold text-white">Security Details</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition">
            <X size={16} />
          </button>
        </div>
        <div className="p-4 space-y-3">
          {[
            ['Protocol',        encryptionAlgo,      true],
            ['Key exchange',    'Curve25519',         true],
            ['Message cipher',  'AES-256-GCM',        true],
            ['Forward secrecy', 'Per-message',        false],
            ['Audit status',    'Passed · Q4 2025',  false],
          ].map(([label, value, mono]) => (
            <div key={label as string} className="flex items-center justify-between">
              <span className="text-xs text-slate-500">{label}</span>
              <span className={cn('text-xs text-slate-200', mono && 'cipher-badge')}>{value}</span>
            </div>
          ))}
        </div>
        <div className="px-4 pb-4">
          <a
            href="https://github.com/martin/encora"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-white/[0.05] border border-white/[0.08] py-2.5 text-sm text-slate-300 hover:bg-white/[0.08] transition"
          >
            <GitBranch size={13} />
            View source on GitHub
            <ExternalLink size={11} className="text-slate-500" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Message hover actions toolbar ── */
function HoverActions({
  isMine,
  onReact,
  onReply,
  onCopy,
  onSave,
  onForward,
  onDelete,
}: {
  isMine: boolean;
  onReact: (emoji: string) => void;
  onReply: () => void;
  onCopy: () => void;
  onSave: () => void;
  onForward: () => void;
  onDelete: () => void;
}) {
  const [showReactPicker, setShowReactPicker] = useState(false);
  const [showMore, setShowMore] = useState(false);

  return (
    <div className={cn('absolute -top-9 z-10 flex items-center gap-0.5', isMine ? 'right-0' : 'left-0')}>
      <div className="glass-bright rounded-xl flex items-center shadow-float px-1 py-1 gap-0.5">
        {/* Quick reactions */}
        {QUICK_REACTIONS.map((emoji) => (
          <button
            key={emoji}
            onClick={() => onReact(emoji)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-base hover:bg-white/[0.1] transition active:scale-90"
          >
            {emoji}
          </button>
        ))}

        <div className="w-px h-4 bg-white/[0.1] mx-0.5" />

        <button
          onClick={onReply}
          title="Reply"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.1] hover:text-slate-200 transition"
        >
          <Reply size={13} />
        </button>
        <button
          onClick={onForward}
          title="Forward"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.1] hover:text-slate-200 transition"
        >
          <Forward size={13} />
        </button>
        <button
          onClick={onCopy}
          title="Copy"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.1] hover:text-slate-200 transition"
        >
          <Copy size={13} />
        </button>
        <button
          onClick={onSave}
          title="Save"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.1] hover:text-amber-400 transition"
        >
          <Bookmark size={13} />
        </button>
        {isMine && (
          <button
            onClick={onDelete}
            title="Delete"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-400/10 hover:text-rose-400 transition"
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

/* ── Main page ── */
export default function ChatPage({ params }: ChatPageProps) {
  const { id } = use(params);
  const conv = getConversation(id);
  const { startCall } = useCall();

  type MsgWithReactions = Message & { reactions: Reaction[]; replyToId?: string; saved?: boolean };
  const [messages, setMessages] = useState<MsgWithReactions[]>(
    (conv?.messages ?? []).map((m) => ({ ...m, reactions: [] })),
  );
  const [input, setInput]             = useState('');
  const [showSecurity, setShowSecurity] = useState(false);
  const [replyTo, setReplyTo]         = useState<MsgWithReactions | null>(null);
  const [disappear, setDisappear]     = useState(0);
  const [showDisappear, setShowDisappear] = useState(false);
  const [muted, setMuted]             = useState(false);
  const [hoveredId, setHoveredId]     = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = useCallback(() => {
    if (!input.trim()) return;
    const msg: MsgWithReactions = {
      id: `m${Date.now()}`,
      senderId: CURRENT_USER.id,
      content: input.trim(),
      timestamp: new Date(),
      status: 'sending',
      type: 'text',
      reactions: [],
      replyToId: replyTo?.id,
    };
    setMessages((prev) => [...prev, msg]);
    setInput('');
    setReplyTo(null);
    inputRef.current?.focus();
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: 'delivered' as const } : m)),
      );
    }, 800);
  }, [input, replyTo]);

  const addReaction = useCallback((msgId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId) return m;
        const existing = m.reactions.find((r) => r.emoji === emoji);
        if (existing) {
          return {
            ...m,
            reactions: existing.mine
              ? m.reactions.filter((r) => r.emoji !== emoji)
              : m.reactions.map((r) => r.emoji === emoji ? { ...r, count: r.count + 1, mine: true } : r),
          };
        }
        return { ...m, reactions: [...m.reactions, { emoji, count: 1, mine: true }] };
      }),
    );
  }, []);

  const deleteMessage = useCallback((msgId: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== msgId));
  }, []);

  if (!conv) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center text-center gap-4">
        <p className="text-slate-400">Conversation not found.</p>
        <Link href="/app/chats" className="text-aurora-400 text-sm hover:underline">← Back</Link>
      </div>
    );
  }

  // Group by date
  const grouped: { date: string; msgs: MsgWithReactions[] }[] = [];
  for (const msg of messages) {
    const d = formatMessageDate(msg.timestamp);
    const last = grouped[grouped.length - 1];
    if (!last || last.date !== d) grouped.push({ date: d, msgs: [msg] });
    else last.msgs.push(msg);
  }

  const replyTarget = replyTo
    ? messages.find((m) => m.id === replyTo.id)
    : null;

  return (
    <div className="relative flex flex-1 flex-col h-full overflow-hidden">
      {showSecurity && (
        <SecurityPanel onClose={() => setShowSecurity(false)} encryptionAlgo={conv.encryptionAlgo} />
      )}

      {/* ── Header ── */}
      <header className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.07] bg-[#07111f]/60 backdrop-blur-xl flex-shrink-0 z-10">
        <Link href="/app/chats" className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-slate-200 transition md:hidden">
          <ArrowLeft size={16} />
        </Link>

        <Avatar initials={conv.initials} color={conv.avatarColor} size="md" isOnline={conv.isOnline} isTyping={conv.isTyping} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h2 className="text-sm font-semibold text-white truncate">{conv.name}</h2>
            {conv.isVerified && <Shield size={12} className="text-aurora-400 flex-shrink-0" />}
            {muted && <BellOff size={11} className="text-slate-600 flex-shrink-0" />}
          </div>
          <p className="text-xs text-slate-500 leading-none mt-0.5">
            {conv.isTyping
              ? <span className="text-aurora-400">typing…</span>
              : conv.isOnline
                ? <span className="text-green-400">online</span>
                : conv.type === 'group'
                  ? `${conv.memberCount} members`
                  : 'last seen recently'}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowSecurity(true)}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.06] hover:text-aurora-400 transition"
          >
            <Shield size={15} />
          </button>
          <button
            onClick={() => startCall(conv, 'voice')}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.06] hover:text-green-400 transition"
          >
            <Phone size={15} />
          </button>
          <button
            onClick={() => startCall(conv, 'video')}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.06] hover:text-nova-400 transition"
          >
            <Video size={15} />
          </button>

          {/* More menu */}
          <div className="relative">
            <button
              onClick={() => setShowDisappear((v) => !v)}
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.06] hover:text-slate-300 transition"
            >
              <MoreVertical size={15} />
            </button>
            {showDisappear && (
              <div className="absolute right-0 top-10 z-20 glass-bright rounded-2xl w-52 shadow-float py-1.5 anim-scale-in">
                {/* Mute toggle */}
                <button
                  onClick={() => { setMuted((v) => !v); setShowDisappear(false); }}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/[0.06] transition"
                >
                  {muted ? <Bell size={14} /> : <BellOff size={14} />}
                  {muted ? 'Unmute' : 'Mute notifications'}
                </button>
                <div className="my-1 h-px bg-white/[0.06]" />
                {/* Disappearing messages */}
                <p className="px-4 py-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <Timer size={11} />
                  Auto-delete messages
                </p>
                {DISAPPEAR_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { setDisappear(opt.value); setShowDisappear(false); }}
                    className="flex w-full items-center justify-between px-4 py-2 text-sm text-slate-300 hover:bg-white/[0.06] transition"
                  >
                    {opt.label}
                    {disappear === opt.value && <Check size={13} className="text-aurora-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Encryption / disappear notice ── */}
      <div className="flex items-center justify-center gap-3 py-1.5 px-4 bg-aurora-400/[0.03] border-b border-aurora-400/[0.07] flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <Lock size={10} className="text-aurora-400/60" />
          <span className="cipher-badge text-[10px] text-aurora-400/60">
            E2E · {conv.encryptionAlgo}
          </span>
          <button onClick={() => setShowSecurity(true)} className="text-[10px] text-aurora-400/40 hover:text-aurora-400 transition underline">verify</button>
        </div>
        {disappear > 0 && (
          <>
            <span className="text-slate-700">·</span>
            <div className="flex items-center gap-1">
              <Timer size={10} className="text-amber-400/70" />
              <span className="cipher-badge text-[10px] text-amber-400/70">
                {DISAPPEAR_OPTIONS.find((o) => o.value === disappear)?.label ?? ''} auto-delete
              </span>
            </div>
          </>
        )}
      </div>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-0.5">
        {grouped.map(({ date, msgs }) => (
          <div key={date}>
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-white/[0.06]" />
              <span className="text-[11px] text-slate-600 px-2">{date}</span>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            {msgs.map((msg, i) => {
              const isMine = msg.senderId === CURRENT_USER.id;
              const showAvatar = !isMine && (i === msgs.length - 1 || msgs[i + 1]?.senderId !== msg.senderId);
              const replyMsg = msg.replyToId ? messages.find((m) => m.id === msg.replyToId) : null;
              const isHovered = hoveredId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={cn('group/msg relative flex items-end gap-2 mb-1', isMine ? 'flex-row-reverse' : 'flex-row')}
                  style={{ animation: 'slide-in-left 0.3s ease forwards', animationDelay: `${i * 0.02}s`, opacity: 0 }}
                  onMouseEnter={() => setHoveredId(msg.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Avatar slot */}
                  {!isMine && (
                    <div className="w-7 flex-shrink-0 self-end mb-1">
                      {showAvatar && (
                        <Avatar initials={conv.initials} color={conv.avatarColor} size="xs" />
                      )}
                    </div>
                  )}

                  <div className={cn('flex flex-col max-w-[70%] gap-0.5', isMine && 'items-end')}>
                    {/* Reply context */}
                    {replyMsg && (
                      <div className={cn(
                        'mb-1 rounded-xl border-l-2 border-aurora-400/40 bg-aurora-400/5 px-3 py-1.5 text-xs text-slate-400',
                        isMine && 'border-l-0 border-r-2 text-right',
                      )}>
                        <p className="font-medium text-aurora-400/80 mb-0.5">
                          {replyMsg.senderId === CURRENT_USER.id ? 'You' : conv.name}
                        </p>
                        <p className="truncate">{replyMsg.content}</p>
                      </div>
                    )}

                    {/* Hover actions */}
                    {isHovered && (
                      <HoverActions
                        isMine={isMine}
                        onReact={(emoji) => addReaction(msg.id, emoji)}
                        onReply={() => setReplyTo(msg)}
                        onCopy={() => navigator.clipboard?.writeText(msg.content)}
                        onSave={() => {}}
                        onForward={() => {}}
                        onDelete={() => deleteMessage(msg.id)}
                      />
                    )}

                    {/* Bubble */}
                    <div className={cn('rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed', isMine ? 'bubble-sent' : 'bubble-received')}>
                      {msg.content}
                    </div>

                    {/* Reactions */}
                    {msg.reactions.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {msg.reactions.map((r) => (
                          <button
                            key={r.emoji}
                            onClick={() => addReaction(msg.id, r.emoji)}
                            className={cn(
                              'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs transition',
                              r.mine
                                ? 'bg-aurora-400/15 border border-aurora-400/25 text-aurora-400'
                                : 'bg-white/[0.06] border border-white/[0.1] text-slate-300 hover:bg-white/[0.1]',
                            )}
                          >
                            {r.emoji}
                            {r.count > 1 && <span>{r.count}</span>}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Timestamp + status */}
                    <div className={cn('flex items-center gap-1 px-1 mt-0.5', isMine && 'flex-row-reverse')}>
                      <span className="text-[10px] text-slate-600">{formatFullTime(msg.timestamp)}</span>
                      {isMine && <StatusIcon status={msg.status} />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {conv.isTyping && (
          <div className="flex items-end gap-2 mt-1">
            <div className="w-7 flex-shrink-0">
              <Avatar initials={conv.initials} color={conv.avatarColor} size="xs" />
            </div>
            <TypingBubble />
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Reply bar ── */}
      {replyTo && (
        <div className="flex items-center gap-3 border-t border-aurora-400/[0.12] bg-aurora-400/[0.04] px-4 py-2.5 flex-shrink-0">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-aurora-400">
              Replying to {replyTo.senderId === CURRENT_USER.id ? 'yourself' : conv.name}
            </p>
            <p className="text-xs text-slate-500 truncate">{replyTo.content}</p>
          </div>
          <button onClick={() => setReplyTo(null)} className="flex-shrink-0 text-slate-500 hover:text-slate-300 transition">
            <X size={14} />
          </button>
        </div>
      )}

      {/* ── Input ── */}
      <div className="flex-shrink-0 px-4 py-3 border-t border-white/[0.07] bg-[#07111f]/60 backdrop-blur-xl">
        <div className="flex items-end gap-2">
          <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.06] hover:text-slate-300 transition">
            <Paperclip size={16} />
          </button>

          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder={replyTo ? `Reply to ${conv.name}…` : 'Type a message…'}
              className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.08] px-4 py-2.5 pr-10 text-sm text-slate-100 placeholder:text-slate-600 transition focus:outline-none focus:border-aurora-400/40 focus:bg-white/[0.08]"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition">
              <Smile size={16} />
            </button>
          </div>

          {input.trim() ? (
            <button
              onClick={handleSend}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-aurora-400 text-[#042a1e] shadow-glow-sm hover:bg-aurora-300 active:scale-95 transition-all"
            >
              <Send size={15} />
            </button>
          ) : (
            <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.06] hover:text-slate-300 transition">
              <Mic size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
