export type ChannelCategory =
  | 'All'
  | 'Tech'
  | 'News'
  | 'Privacy'
  | 'Crypto'
  | 'Science'
  | 'Art'
  | 'Gaming'
  | 'Music';

export interface Channel {
  id:          string;
  name:        string;
  description: string;
  members:     number;
  category:    ChannelCategory;
  verified:    boolean;
  avatarColor: string;
  initials:    string;
  lastPost:    string;
  featured?:   boolean;
}

export const CHANNELS: Channel[] = [
  {
    id: 'encora-updates',
    name: 'Encora Updates',
    description: 'Official release notes, security patches, and roadmap announcements from the Encora core team.',
    members: 24300,
    category: 'Tech',
    verified: true,
    avatarColor: 'from-aurora-400 to-nova-400',
    initials: 'EU',
    lastPost: '2h ago',
    featured: true,
  },
  {
    id: 'hacker-news',
    name: 'Hacker News Daily',
    description: 'Top 10 stories from Hacker News every day, curated and summarized for developers.',
    members: 189200,
    category: 'Tech',
    verified: true,
    avatarColor: 'from-amber-400 to-orange-500',
    initials: 'HN',
    lastPost: '12 min ago',
    featured: true,
  },
  {
    id: 'privacy-advocates',
    name: 'Privacy Advocates',
    description: 'News, tools, and guides for protecting your digital privacy and fighting surveillance capitalism.',
    members: 56400,
    category: 'Privacy',
    verified: true,
    avatarColor: 'from-violet-400 to-nova-500',
    initials: 'PA',
    lastPost: '1h ago',
    featured: true,
  },
  {
    id: 'oss-weekly',
    name: 'Open Source Weekly',
    description: 'The best new open source projects, PRs, and discussions from GitHub and beyond.',
    members: 44100,
    category: 'Tech',
    verified: false,
    avatarColor: 'from-green-400 to-teal-400',
    initials: 'OW',
    lastPost: '3h ago',
  },
  {
    id: 'crypto-research',
    name: 'Cryptography Research',
    description: 'Cutting-edge papers and discussions on modern cryptography, zero-knowledge proofs, and post-quantum security.',
    members: 12800,
    category: 'Crypto',
    verified: true,
    avatarColor: 'from-cyan-400 to-blue-500',
    initials: 'CR',
    lastPost: '6h ago',
  },
  {
    id: 'linux-news',
    name: 'Linux & Open Source',
    description: 'Kernel updates, distro releases, container news, and sysadmin tips for the open source community.',
    members: 98700,
    category: 'Tech',
    verified: false,
    avatarColor: 'from-yellow-400 to-amber-500',
    initials: 'LN',
    lastPost: '30 min ago',
  },
  {
    id: 'ai-safety',
    name: 'AI Safety & Ethics',
    description: 'Critical discussion on responsible AI development, alignment research, and policy.',
    members: 31200,
    category: 'Science',
    verified: true,
    avatarColor: 'from-rose-400 to-pink-500',
    initials: 'AS',
    lastPost: '45 min ago',
  },
  {
    id: 'devto',
    name: 'Dev.to Highlights',
    description: 'Top developer articles from Dev.to — tutorials, career advice, and deep dives.',
    members: 67800,
    category: 'Tech',
    verified: false,
    avatarColor: 'from-slate-400 to-gray-500',
    initials: 'DH',
    lastPost: '20 min ago',
  },
  {
    id: 'generative-art',
    name: 'Generative Art',
    description: 'Algorithm-driven art, creative coding, and the intersection of math and beauty.',
    members: 22400,
    category: 'Art',
    verified: false,
    avatarColor: 'from-fuchsia-400 to-violet-500',
    initials: 'GA',
    lastPost: '2h ago',
  },
  {
    id: 'indie-hackers',
    name: 'Indie Hackers Daily',
    description: 'Stories of self-funded founders building products, from zero to revenue.',
    members: 49300,
    category: 'Tech',
    verified: false,
    avatarColor: 'from-orange-400 to-amber-400',
    initials: 'IH',
    lastPost: '1h ago',
  },
  {
    id: 'lofi-music',
    name: 'Lo-Fi & Focus Music',
    description: 'Curated lo-fi beats, ambient music, and study playlists to keep you in the zone.',
    members: 88900,
    category: 'Music',
    verified: false,
    avatarColor: 'from-indigo-400 to-blue-400',
    initials: 'LM',
    lastPost: 'Just now',
  },
  {
    id: 'game-dev',
    name: 'Game Dev Underground',
    description: 'Indie game dev resources, devlogs, Unity/Godot tips, and show-and-tell.',
    members: 33600,
    category: 'Gaming',
    verified: false,
    avatarColor: 'from-emerald-400 to-green-500',
    initials: 'GD',
    lastPost: '4h ago',
  },
];

export const CATEGORIES: ChannelCategory[] = [
  'All', 'Tech', 'Privacy', 'Crypto', 'News', 'Science', 'Art', 'Music', 'Gaming',
];

export function formatMembers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}
