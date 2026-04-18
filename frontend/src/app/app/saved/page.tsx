'use client';

import { useState } from 'react';
import {
  Bookmark,
  Search,
  Send,
  Trash2,
  ExternalLink,
  Clock,
  Lock,
  StickyNote,
} from 'lucide-react';

import { cn } from '@/lib/utils';

interface SavedItem {
  id:         string;
  content:    string;
  source:     string;
  sourceId:   string;
  type:       'message' | 'note' | 'code';
  timestamp:  Date;
}

const now = new Date();
const t = (m: number) => new Date(now.getTime() - m * 60 * 1000);

const INITIAL_SAVED: SavedItem[] = [
  {
    id: 's1',
    content: 'The algorithm audit report is uploaded to the secure vault. All findings addressed.',
    source: 'Felix Andersen', sourceId: 'felix',
    type: 'message', timestamp: t(240),
  },
  {
    id: 's2',
    content: 'docker compose up -d → starts postgres, redis, backend, frontend in one command',
    source: 'Self note', sourceId: 'me',
    type: 'code', timestamp: t(480),
  },
  {
    id: 's3',
    content: 'Forward secrecy verified on my end too — key rotation working perfectly.',
    source: 'Kai Sato', sourceId: 'kai',
    type: 'message', timestamp: t(960),
  },
  {
    id: 's4',
    content: 'MLS RFC 9420 — the standard for group messaging encryption. Read before next sprint.',
    source: 'Self note', sourceId: 'me',
    type: 'note', timestamp: t(1440),
  },
  {
    id: 's5',
    content: 'Deployment is live 🚀 all health checks green. Latency nominal across all regions.',
    source: 'Amara Nwosu', sourceId: 'amara',
    type: 'message', timestamp: t(2880),
  },
];

function formatSavedTime(date: Date): string {
  const now2 = new Date();
  const diff  = now2.getTime() - date.getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days  = Math.floor(hours / 24);

  if (hours < 1)  return `${mins}m ago`;
  if (days < 1)   return `${hours}h ago`;
  if (days === 1) return 'Yesterday';
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

const typeIcon: Record<SavedItem['type'], React.ReactNode> = {
  message: <Bookmark size={11} className="text-aurora-400" />,
  note:    <StickyNote size={11} className="text-amber-400" />,
  code:    <span className="text-[10px] text-nova-400 cipher-badge font-bold">{'{}'}</span>,
};

const typeBg: Record<SavedItem['type'], string> = {
  message: 'border-aurora-400/15 bg-aurora-400/5',
  note:    'border-amber-400/15 bg-amber-400/5',
  code:    'border-nova-400/15 bg-nova-400/5',
};

export default function SavedPage() {
  const [items, setItems]     = useState<SavedItem[]>(INITIAL_SAVED);
  const [newNote, setNewNote] = useState('');
  const [query, setQuery]     = useState('');

  const filtered = items.filter(
    (i) =>
      !query.trim() ||
      i.content.toLowerCase().includes(query.toLowerCase()) ||
      i.source.toLowerCase().includes(query.toLowerCase()),
  );

  function addNote() {
    if (!newNote.trim()) return;
    const note: SavedItem = {
      id:        `s${Date.now()}`,
      content:   newNote.trim(),
      source:    'Self note',
      sourceId:  'me',
      type:      'note',
      timestamp: new Date(),
    };
    setItems((prev) => [note, ...prev]);
    setNewNote('');
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <header className="border-b border-white/[0.07] px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg font-semibold text-white">Saved Messages</h1>
            <p className="text-xs text-slate-500">{items.length} item{items.length !== 1 ? 's' : ''} · encrypted</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-aurora-400/5 border border-aurora-400/10 px-3 py-1.5">
            <Lock size={10} className="text-aurora-400/70" />
            <span className="cipher-badge text-[10px] text-aurora-400/60">E2E</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saved…"
            className="w-full rounded-xl border border-white/[0.07] bg-white/[0.04] py-2 pl-8 pr-4 text-sm text-slate-200 placeholder:text-slate-600 transition focus:border-aurora-400/40 focus:outline-none"
          />
        </div>
      </header>

      {/* Add note */}
      <div className="border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-end gap-2">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addNote(); }
            }}
            placeholder="Add a note or paste something to save…"
            rows={2}
            className="flex-1 resize-none rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 transition focus:border-aurora-400/40 focus:outline-none"
          />
          <button
            onClick={addNote}
            disabled={!newNote.trim()}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-aurora-400 text-[#042a1e] shadow-glow-sm hover:bg-aurora-300 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <Send size={14} />
          </button>
        </div>
      </div>

      {/* Saved items */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Bookmark size={28} className="mb-4 text-slate-700" />
            <p className="text-slate-500 text-sm">
              {query ? 'No results found' : 'Nothing saved yet'}
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className={cn(
                'group relative rounded-2xl border p-4 transition hover:shadow-glow-sm',
                typeBg[item.type],
                'anim-fade-up opacity-0',
              )}
              style={{ animationFillMode: 'forwards' }}
            >
              {/* Type + source row */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-md bg-white/[0.06]">
                    {typeIcon[item.type]}
                  </div>
                  <span className="text-xs text-slate-500">
                    {item.source === 'Self note' ? 'Your note' : `from ${item.source}`}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={9} className="text-slate-700" />
                  <span className="text-[10px] text-slate-600">{formatSavedTime(item.timestamp)}</span>
                </div>
              </div>

              {/* Content */}
              <p className={cn(
                'text-sm leading-relaxed text-slate-200',
                item.type === 'code' && 'cipher-badge text-aurora-300 bg-black/20 rounded-lg px-3 py-2',
              )}>
                {item.content}
              </p>

              {/* Actions */}
              <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.sourceId !== 'me' && (
                  <button className="flex items-center gap-1 rounded-lg bg-white/[0.05] px-2.5 py-1.5 text-[11px] text-slate-400 hover:bg-white/[0.09] hover:text-slate-200 transition">
                    <ExternalLink size={10} />
                    View in chat
                  </button>
                )}
                <button
                  onClick={() => remove(item.id)}
                  className="flex items-center gap-1 rounded-lg bg-rose-400/8 px-2.5 py-1.5 text-[11px] text-rose-400/70 hover:bg-rose-400/15 hover:text-rose-400 transition"
                >
                  <Trash2 size={10} />
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
