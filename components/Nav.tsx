'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import { WalletButton } from './WalletButton';

const links = [
  { href: '/allocations', label: 'Allocations' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-black/5 shadow-sm overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <Logo size="sm" />
        </Link>
        <nav className="hidden md:flex items-center gap-8 flex-shrink-0">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + '/');
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link whitespace-nowrap ${active ? 'nav-link-active !text-racing' : ''}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex-shrink-0 whitespace-nowrap">
          <WalletButton />
        </div>
      </div>
    </header>
  );
}
