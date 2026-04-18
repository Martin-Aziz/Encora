export type CallDirection = 'incoming' | 'outgoing';
export type CallType      = 'voice' | 'video';
export type CallResult    = 'completed' | 'missed' | 'declined';

export interface CallRecord {
  id:               string;
  contactId:        string;
  contactName:      string;
  contactInitials:  string;
  contactColor:     string;
  type:             CallType;
  direction:        CallDirection;
  result:           CallResult;
  duration?:        number; // seconds, if completed
  timestamp:        Date;
}

const now = new Date();
const t = (m: number) => new Date(now.getTime() - m * 60 * 1000);

export const CALL_RECORDS: CallRecord[] = [
  {
    id: 'cr1',
    contactId: 'amara', contactName: 'Amara Nwosu',
    contactInitials: 'AN', contactColor: 'from-aurora-400 to-teal-300',
    type: 'video', direction: 'outgoing', result: 'completed', duration: 1823,
    timestamp: t(45),
  },
  {
    id: 'cr2',
    contactId: 'kai', contactName: 'Kai Sato',
    contactInitials: 'KS', contactColor: 'from-nova-400 to-violet-400',
    type: 'voice', direction: 'incoming', result: 'completed', duration: 347,
    timestamp: t(120),
  },
  {
    id: 'cr3',
    contactId: 'priya', contactName: 'Priya Mehta',
    contactInitials: 'PM', contactColor: 'from-rose-400 to-pink-400',
    type: 'voice', direction: 'incoming', result: 'missed',
    timestamp: t(240),
  },
  {
    id: 'cr4',
    contactId: 'felix', contactName: 'Felix Andersen',
    contactInitials: 'FA', contactColor: 'from-green-400 to-emerald-400',
    type: 'video', direction: 'outgoing', result: 'completed', duration: 3601,
    timestamp: t(480),
  },
  {
    id: 'cr5',
    contactId: 'amara', contactName: 'Amara Nwosu',
    contactInitials: 'AN', contactColor: 'from-aurora-400 to-teal-300',
    type: 'voice', direction: 'incoming', result: 'completed', duration: 612,
    timestamp: t(1440),
  },
  {
    id: 'cr6',
    contactId: 'kai', contactName: 'Kai Sato',
    contactInitials: 'KS', contactColor: 'from-nova-400 to-violet-400',
    type: 'video', direction: 'incoming', result: 'declined',
    timestamp: t(2880),
  },
  {
    id: 'cr7',
    contactId: 'priya', contactName: 'Priya Mehta',
    contactInitials: 'PM', contactColor: 'from-rose-400 to-pink-400',
    type: 'voice', direction: 'outgoing', result: 'completed', duration: 180,
    timestamp: t(4320),
  },
];

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m < 60) return `${m}m ${s}s`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export function formatCallTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
