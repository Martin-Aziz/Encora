export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type MessageType = 'text' | 'image' | 'file' | 'voice' | 'system';

export interface MessageReaction {
  emoji: string;
  count: number;
  mine:  boolean;
}

export interface Message {
  id:          string;
  senderId:    string;
  content:     string;
  timestamp:   Date;
  status:      MessageStatus;
  type:        MessageType;
  replyToId?:  string;
  reactions?:  MessageReaction[];
  isSaved?:    boolean;
  isEdited?:   boolean;
  isForwarded?: boolean;
}

export interface Conversation {
  id: string;
  type: 'direct' | 'group';
  name: string;
  username?: string;
  avatarColor: string;
  initials: string;
  lastMessage: string;
  lastTime: Date;
  unreadCount: number;
  isOnline: boolean;
  isTyping: boolean;
  isVerified: boolean;
  isMuted: boolean;
  encryptionAlgo: string;
  memberCount?: number;
  messages: Message[];
}

const ME = 'me';

const now = new Date();
const t = (minsAgo: number) => new Date(now.getTime() - minsAgo * 60 * 1000);

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'amara',
    type: 'direct',
    name: 'Amara Nwosu',
    username: '@amara_n',
    avatarColor: 'from-aurora-400 to-teal-300',
    initials: 'AN',
    lastMessage: 'The deployment went through perfectly 🚀',
    lastTime: t(3),
    unreadCount: 2,
    isOnline: true,
    isTyping: false,
    isVerified: true,
    isMuted: false,
    encryptionAlgo: 'X3DH + Double Ratchet',
    messages: [
      { id: 'm1', senderId: 'amara', content: 'Hey! Did you push the latest config changes?', timestamp: t(62), status: 'read', type: 'text' },
      { id: 'm2', senderId: ME, content: 'Yes, just pushed them 5 minutes ago. Should be live.', timestamp: t(58), status: 'read', type: 'text' },
      { id: 'm3', senderId: 'amara', content: 'Perfect. The team has been waiting for this one.', timestamp: t(55), status: 'read', type: 'text' },
      { id: 'm4', senderId: ME, content: 'I also fixed that race condition in the message queue. It was causing those phantom duplicates.', timestamp: t(50), status: 'read', type: 'text' },
      { id: 'm5', senderId: 'amara', content: 'Oh nice! That bug was haunting us for weeks 😅', timestamp: t(47), status: 'read', type: 'text' },
      { id: 'm6', senderId: ME, content: 'Turns out it was a classic TOCTOU issue in the delivery handler.', timestamp: t(44), status: 'read', type: 'text' },
      { id: 'm7', senderId: 'amara', content: 'Makes sense. Anyway — the deployment went through perfectly 🚀', timestamp: t(3), status: 'read', type: 'text' },
      { id: 'm8', senderId: 'amara', content: 'All health checks green, latency looks nominal.', timestamp: t(2), status: 'delivered', type: 'text' },
    ],
  },
  {
    id: 'kai',
    type: 'direct',
    name: 'Kai Sato',
    username: '@kai_s',
    avatarColor: 'from-nova-400 to-violet-400',
    initials: 'KS',
    lastMessage: 'Can we hop on a quick call?',
    lastTime: t(18),
    unreadCount: 0,
    isOnline: true,
    isTyping: true,
    isVerified: true,
    isMuted: false,
    encryptionAlgo: 'X3DH + Double Ratchet',
    messages: [
      { id: 'm1', senderId: 'kai', content: 'I reviewed the E2E encryption implementation', timestamp: t(90), status: 'read', type: 'text' },
      { id: 'm2', senderId: ME, content: 'Any concerns with the key derivation flow?', timestamp: t(85), status: 'read', type: 'text' },
      { id: 'm3', senderId: 'kai', content: 'The HKDF usage looks solid. Forward secrecy is properly maintained.', timestamp: t(80), status: 'read', type: 'text' },
      { id: 'm4', senderId: 'kai', content: 'One thing — we should rotate keys every session, not just on suspicious activity.', timestamp: t(78), status: 'read', type: 'text' },
      { id: 'm5', senderId: ME, content: 'Good call. I\'ll add session-scoped ephemeral keys to the roadmap.', timestamp: t(70), status: 'read', type: 'text' },
      { id: 'm6', senderId: 'kai', content: 'Can we hop on a quick call?', timestamp: t(18), status: 'read', type: 'text' },
    ],
  },
  {
    id: 'encora-core',
    type: 'group',
    name: 'Encora Core',
    avatarColor: 'from-amber-400 to-orange-400',
    initials: 'EC',
    lastMessage: 'Priya: The OSS announcement is ready',
    lastTime: t(45),
    unreadCount: 5,
    isOnline: false,
    isTyping: false,
    isVerified: false,
    isMuted: false,
    encryptionAlgo: 'MLS (Messaging Layer Security)',
    memberCount: 7,
    messages: [
      { id: 'm1', senderId: 'priya', content: 'The OSS announcement draft is ready for review', timestamp: t(120), status: 'read', type: 'text' },
      { id: 'm2', senderId: 'felix', content: 'I\'ll check it this afternoon', timestamp: t(115), status: 'read', type: 'text' },
      { id: 'm3', senderId: ME, content: 'Looks great! The GitHub README looks professional now.', timestamp: t(100), status: 'read', type: 'text' },
      { id: 'm4', senderId: 'priya', content: 'We should push to HN and ProductHunt simultaneously', timestamp: t(90), status: 'read', type: 'text' },
      { id: 'm5', senderId: 'felix', content: 'Agreed. Timing matters — Tuesday morning ET is optimal.', timestamp: t(85), status: 'read', type: 'text' },
      { id: 'm6', senderId: 'priya', content: 'The OSS announcement is ready ✅', timestamp: t(45), status: 'delivered', type: 'text' },
    ],
  },
  {
    id: 'priya',
    type: 'direct',
    name: 'Priya Mehta',
    username: '@priya_m',
    avatarColor: 'from-rose-400 to-pink-400',
    initials: 'PM',
    lastMessage: 'Self-hosting docs look really polished!',
    lastTime: t(120),
    unreadCount: 0,
    isOnline: false,
    isTyping: false,
    isVerified: true,
    isMuted: false,
    encryptionAlgo: 'X3DH + Double Ratchet',
    messages: [
      { id: 'm1', senderId: ME, content: 'I finished the Docker Compose setup for self-hosters.', timestamp: t(200), status: 'read', type: 'text' },
      { id: 'm2', senderId: 'priya', content: 'Amazing. That removes the biggest barrier to adoption.', timestamp: t(195), status: 'read', type: 'text' },
      { id: 'm3', senderId: ME, content: 'One-command startup: `docker compose up -d`', timestamp: t(190), status: 'read', type: 'text' },
      { id: 'm4', senderId: 'priya', content: 'Self-hosting docs look really polished!', timestamp: t(120), status: 'read', type: 'text' },
    ],
  },
  {
    id: 'felix',
    type: 'direct',
    name: 'Felix Andersen',
    username: '@felix_a',
    avatarColor: 'from-green-400 to-emerald-400',
    initials: 'FA',
    lastMessage: 'The algorithm audit report is uploaded',
    lastTime: t(240),
    unreadCount: 0,
    isOnline: false,
    isTyping: false,
    isVerified: true,
    isMuted: false,
    encryptionAlgo: 'X3DH + Double Ratchet',
    messages: [
      { id: 'm1', senderId: 'felix', content: 'I completed the third-party security audit.', timestamp: t(300), status: 'read', type: 'text' },
      { id: 'm2', senderId: ME, content: 'Any critical findings?', timestamp: t(295), status: 'read', type: 'text' },
      { id: 'm3', senderId: 'felix', content: 'Nothing critical. Two medium findings, both easy to fix.', timestamp: t(290), status: 'read', type: 'text' },
      { id: 'm4', senderId: 'felix', content: 'The algorithm audit report is uploaded to the secure vault.', timestamp: t(240), status: 'read', type: 'text' },
    ],
  },
  {
    id: 'privacy-research',
    type: 'group',
    name: 'Privacy Research',
    avatarColor: 'from-cyan-400 to-blue-400',
    initials: 'PR',
    lastMessage: 'Diego: New paper on metadata resistance',
    lastTime: t(480),
    unreadCount: 0,
    isOnline: false,
    isTyping: false,
    isVerified: false,
    isMuted: true,
    encryptionAlgo: 'MLS (Messaging Layer Security)',
    memberCount: 12,
    messages: [
      { id: 'm1', senderId: 'diego', content: 'New paper on metadata resistance in sealed-sender protocols', timestamp: t(500), status: 'read', type: 'text' },
      { id: 'm2', senderId: ME, content: 'This is directly relevant to our anonymous routing layer.', timestamp: t(490), status: 'read', type: 'text' },
      { id: 'm3', senderId: 'diego', content: 'New paper on metadata resistance — worth reading before the RFC.', timestamp: t(480), status: 'read', type: 'text' },
    ],
  },
  {
    id: 'noah',
    type: 'direct',
    name: 'Noah Kim',
    username: '@noah_k',
    avatarColor: 'from-sky-400 to-blue-500',
    initials: 'NK',
    lastMessage: 'The WebSocket layer is looking solid 🔌',
    lastTime: t(600),
    unreadCount: 0,
    isOnline: true,
    isTyping: false,
    isVerified: false,
    isMuted: false,
    encryptionAlgo: 'X3DH + Double Ratchet',
    messages: [
      { id: 'm1', senderId: 'noah', content: 'I finished the WebSocket reconnect logic.', timestamp: t(700), status: 'read', type: 'text' },
      { id: 'm2', senderId: ME, content: 'Exponential backoff implemented?', timestamp: t(690), status: 'read', type: 'text' },
      { id: 'm3', senderId: 'noah', content: 'Yes, with jitter. Max backoff is 30 seconds.', timestamp: t(680), status: 'read', type: 'text' },
      { id: 'm4', senderId: 'noah', content: 'The WebSocket layer is looking solid 🔌', timestamp: t(600), status: 'read', type: 'text' },
    ],
  },
  {
    id: 'dev-infra',
    type: 'group',
    name: 'Dev Infrastructure',
    avatarColor: 'from-violet-400 to-purple-500',
    initials: 'DI',
    lastMessage: 'Lena: CI pipeline is now under 4 minutes',
    lastTime: t(720),
    unreadCount: 3,
    isOnline: false,
    isTyping: false,
    isVerified: false,
    isMuted: false,
    encryptionAlgo: 'MLS (Messaging Layer Security)',
    memberCount: 5,
    messages: [
      { id: 'm1', senderId: 'lena', content: 'I optimized the Docker layer caching in our CI.', timestamp: t(800), status: 'read', type: 'text' },
      { id: 'm2', senderId: ME, content: 'What was the build time before?', timestamp: t(790), status: 'read', type: 'text' },
      { id: 'm3', senderId: 'lena', content: 'About 11 minutes. Now it\'s 3m 47s.', timestamp: t(780), status: 'read', type: 'text' },
      { id: 'm4', senderId: 'lena', content: 'CI pipeline is now under 4 minutes ⚡', timestamp: t(720), status: 'delivered', type: 'text' },
    ],
  },
];

export function getConversation(id: string): Conversation | undefined {
  return CONVERSATIONS.find((c) => c.id === id);
}

export const CURRENT_USER = {
  id: ME,
  name: 'You',
  username: '@you',
  initials: 'ME',
  avatarColor: 'from-aurora-400 to-nova-400',
};
