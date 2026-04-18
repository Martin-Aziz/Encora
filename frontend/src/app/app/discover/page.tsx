'use client';

import { useState, useMemo } from 'react';
import { Search, Users, Shield, Star, Compass, Check } from 'lucide-react';

import { Avatar } from '@/components/ui/Avatar';
import {
  CHANNELS,
  CATEGORIES,
  formatMembers,
  type ChannelCategory,
} from '@/lib/mock-channels';
import { cn } from '@/lib/utils';

export default function DiscoverPage() {
  const [query, setQuery]         = useState('');
  const [category, setCategory]   = useState<ChannelCategory>('All');
  const [joined, setJoined]       = useState<Set<string>>(new Set(['encora-updates']));

  const featured = CHANNELS.filter((c) => c.featured);

  const filtered = useMemo(() => {
    return CHANNELS.filter((c) => {
      const matchCat   = category === 'All' || c.category === category;
      const matchQuery = !query.trim() || c.name.toLowerCase().includes(query.toLowerCase()) || c.description.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [query, category]);

  const toggleJoin = (id: string) =>
    setJoined((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <header className="border-b border-white/[0.07] px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg font-semibold text-white">Discover</h1>
            <p className="text-xs text-slate-500">Public channels and communities</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search channels…"
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.05] py-2.5 pl-9 pr-4 text-sm text-slate-200 placeholder:text-slate-600 transition focus:border-aurora-400/40 focus:outline-none"
          />
        </div>

        {/* Category pills */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                'flex-shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition',
                category === cat
                  ? 'bg-aurora-400/15 text-aurora-400 border border-aurora-400/20'
                  : 'bg-white/[0.05] text-slate-400 border border-white/[0.07] hover:bg-white/[0.08] hover:text-slate-200',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        {/* Featured */}
        {category === 'All' && !query && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Star size={13} className="text-amber-400" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Featured</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {featured.map((ch) => (
                <div
                  key={ch.id}
                  className="relative glass rounded-2xl p-4 overflow-hidden hover:border-white/[0.12] transition-all hover:shadow-float group"
                >
                  <div className="flex items-start gap-3">
                    <Avatar initials={ch.initials} color={ch.avatarColor} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-semibold text-white truncate">{ch.name}</span>
                        {ch.verified && <Shield size={11} className="flex-shrink-0 text-aurora-400" />}
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Users size={10} className="text-slate-600" />
                        <span className="text-[11px] text-slate-500">{formatMembers(ch.members)}</span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-400 line-clamp-2 leading-relaxed">{ch.description}</p>
                  <button
                    onClick={() => toggleJoin(ch.id)}
                    className={cn(
                      'mt-3 w-full rounded-xl py-2 text-xs font-semibold transition-all',
                      joined.has(ch.id)
                        ? 'bg-aurora-400/10 text-aurora-400 border border-aurora-400/20'
                        : 'bg-aurora-400 text-[#042a1e] hover:bg-aurora-300',
                    )}
                  >
                    {joined.has(ch.id) ? '✓ Joined' : 'Join channel'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* All channels */}
        <section>
          {category === 'All' && !query && (
            <div className="flex items-center gap-2 mb-3">
              <Compass size={13} className="text-slate-500" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">All channels</h2>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Search size={28} className="mb-3 text-slate-700" />
              <p className="text-sm text-slate-500">No channels found</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((ch) => (
                <div
                  key={ch.id}
                  className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-white/[0.04]"
                >
                  <Avatar initials={ch.initials} color={ch.avatarColor} size="md" />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium text-slate-200 truncate">{ch.name}</span>
                      {ch.verified && <Shield size={10} className="flex-shrink-0 text-aurora-400" />}
                      <span className="ml-1 rounded-md bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-slate-500 border border-white/[0.07]">
                        {ch.category}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500">{ch.description}</p>
                    <div className="mt-1 flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Users size={9} className="text-slate-600" />
                        <span className="text-[10px] text-slate-600">{formatMembers(ch.members)} members</span>
                      </div>
                      <span className="text-[10px] text-slate-700">{ch.lastPost}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleJoin(ch.id)}
                    className={cn(
                      'flex-shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition-all',
                      joined.has(ch.id)
                        ? 'flex items-center gap-1 bg-aurora-400/10 text-aurora-400 border border-aurora-400/15'
                        : 'bg-white/[0.06] text-slate-300 border border-white/[0.08] hover:bg-aurora-400/10 hover:text-aurora-400 hover:border-aurora-400/20',
                    )}
                  >
                    {joined.has(ch.id) ? (
                      <><Check size={11} /> Joined</>
                    ) : (
                      'Join'
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
