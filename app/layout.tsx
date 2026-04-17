import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { TestnetBanner } from '@/components/TestnetBanner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'APEX — Get in early. Stay ahead.',
  description:
    'Back the AI+Blockchain startups shaping tomorrow. Allocation points in Singularity Venture Hub portfolio companies. Testnet prototype.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <Providers>
          <TestnetBanner />
          <Nav />
          <main className="min-h-[calc(100vh-16rem)]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
