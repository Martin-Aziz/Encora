import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    default: 'Encora',
    template: '%s | Encora'
  },
  description: 'Privacy-first messaging with self-hosted control.',
  applicationName: 'Encora',
  keywords: ['privacy', 'messaging', 'self-hosted', 'encrypted chat']
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <html lang="en">
      <body className="bg-ink text-slate-100 antialiased">{children}</body>
    </html>
  );
}
