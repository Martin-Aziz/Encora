'use client';

import { useState } from 'react';
import {
  Phone,
  Video,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  PhoneOff,
  Filter,
} from 'lucide-react';

import { Avatar } from '@/components/ui/Avatar';
import { useCall } from '@/lib/call-context';
import { CALL_RECORDS, formatDuration, type CallRecord } from '@/lib/mock-calls';
import { CONVERSATIONS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'missed' | 'incoming' | 'outgoing';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all',      label: 'All' },
  { id: 'missed',   label: 'Missed' },
  { id: 'incoming', label: 'Incoming' },
  { id: 'outgoing', label: 'Outgoing' },
];

function formatRecordTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days  = Math.floor(hours / 24);

  if (mins < 1)   return 'now';
  if (hours < 1)  return `${mins}m ago`;
  if (days < 1)   return `${hours}h ago`;
  if (days === 1) return 'Yesterday';
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function CallRow({ record }: { record: CallRecord }) {
  const { startCall } = useCall();
  const contact = CONVERSATIONS.find((c) => c.id === record.contactId);

  const DirIcon =
    record.result === 'missed'
      ? PhoneMissed
      : record.direction === 'incoming'
        ? PhoneIncoming
        : PhoneOutgoing;

  const dirColor =
    record.result === 'missed'
      ? 'text-rose-400'
      : record.direction === 'incoming'
        ? 'text-aurora-400'
        : 'text-slate-400';

  return (
    <div className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-white/[0.04]">
      <Avatar
        initials={record.contactInitials}
        color={record.contactColor}
        size="md"
        isOnline={contact?.isOnline}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={cn('text-sm font-medium', record.result === 'missed' ? 'text-rose-300' : 'text-slate-200')}>
            {record.contactName}
          </span>
          {record.type === 'video' && (
            <span className="rounded-md bg-nova-400/10 px-1.5 py-0.5 text-[10px] text-nova-400">
              Video
            </span>
          )}
        </div>
        <div className="mt-0.5 flex items-center gap-2">
          <DirIcon size={12} className={dirColor} />
          <span className="text-xs text-slate-500 capitalize">{record.result === 'missed' ? 'Missed' : record.direction}</span>
          {record.duration && (
            <>
              <span className="text-slate-700">·</span>
              <span className="cipher-badge text-xs text-slate-600">{formatDuration(record.duration)}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-600">{formatRecordTime(record.timestamp)}</span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => contact && startCall(contact, 'voice')}
            title="Voice call"
            className="flex h-7 w-7 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.08] hover:text-aurora-400 transition"
          >
            <Phone size={13} />
          </button>
          <button
            onClick={() => contact && startCall(contact, 'video')}
            title="Video call"
            className="flex h-7 w-7 items-center justify-center rounded-xl text-slate-500 hover:bg-white/[0.08] hover:text-nova-400 transition"
          >
            <Video size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CallsPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const { startCall } = useCall();

  const filtered = CALL_RECORDS.filter((r) => {
    if (activeFilter === 'all')      return true;
    if (activeFilter === 'missed')   return r.result === 'missed';
    if (activeFilter === 'incoming') return r.direction === 'incoming' && r.result !== 'missed';
    if (activeFilter === 'outgoing') return r.direction === 'outgoing';
    return true;
  });

  const missedCount = CALL_RECORDS.filter((r) => r.result === 'missed').length;

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
        <div>
          <h1 className="text-lg font-semibold text-white">Calls</h1>
          {missedCount > 0 && (
            <p className="text-xs text-rose-400">{missedCount} missed call{missedCount > 1 ? 's' : ''}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const contact = CONVERSATIONS.find((c) => c.isOnline);
              if (contact) startCall(contact, 'video');
            }}
            className="flex items-center gap-2 rounded-xl bg-aurora-400/10 border border-aurora-400/15 px-3 py-2 text-sm text-aurora-400 hover:bg-aurora-400/15 transition"
          >
            <Video size={14} />
            New call
          </button>
        </div>
      </header>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 border-b border-white/[0.05] px-4 py-2.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={cn(
              'rounded-xl px-3 py-1.5 text-sm transition',
              activeFilter === f.id
                ? 'bg-aurora-400/10 text-aurora-400 font-medium'
                : 'text-slate-500 hover:bg-white/[0.05] hover:text-slate-300',
            )}
          >
            {f.label}
            {f.id === 'missed' && missedCount > 0 && (
              <span className="ml-1.5 rounded-full bg-rose-400/15 px-1.5 py-0.5 text-[10px] text-rose-400">{missedCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Call list */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <PhoneOff size={32} className="mb-4 text-slate-700" />
            <p className="text-sm text-slate-500">No calls in this filter</p>
          </div>
        ) : (
          filtered.map((record) => <CallRow key={record.id} record={record} />)
        )}
      </div>
    </div>
  );
}
