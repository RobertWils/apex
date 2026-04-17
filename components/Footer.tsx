import Link from 'next/link';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-black/5 mt-24 bg-white/60">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <Logo size="sm" />
            <p className="text-sm text-ink-muted mt-3 max-w-sm">
              Get in early. Stay ahead.
            </p>
          </div>
          <div className="flex gap-12 text-sm">
            <div className="space-y-2">
              <div className="font-semibold text-alpine mb-2">Platform</div>
              <Link href="/allocations" className="block text-ink-muted hover:text-alpine">Allocations</Link>
              <Link href="/portfolio" className="block text-ink-muted hover:text-alpine">Portfolio</Link>
              <Link href="/about" className="block text-ink-muted hover:text-alpine">About</Link>
            </div>
            <div className="space-y-2">
              <div className="font-semibold text-alpine mb-2">Network</div>
              <span className="block text-ink-muted">Sepolia testnet</span>
              <span className="block text-ink-muted">Chain ID: 11155111</span>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-black/5 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-ink-muted">
          <div>Powered by Intellistake · Built by Singularity Venture Hub</div>
          <div className="max-w-xl leading-relaxed">
            APEX is a prototype demo. Allocation points have no monetary value.
            This is not an investment product or financial advice.
          </div>
        </div>
      </div>
    </footer>
  );
}
