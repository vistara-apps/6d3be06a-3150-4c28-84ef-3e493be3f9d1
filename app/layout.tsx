import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Know Your Rights Cards',
  description: 'Instant access to your rights and de-escalation tools, anywhere, anytime.',
  keywords: 'rights, legal, law enforcement, de-escalation, emergency',
  openGraph: {
    title: 'Know Your Rights Cards',
    description: 'Instant access to your rights and de-escalation tools, anywhere, anytime.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
