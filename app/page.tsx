'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { allocations, landingStats, formatUsd } from '@/lib/mockData';
import { AllocationCard } from '@/components/AllocationCard';

export default function LandingPage() {
  const featured = allocations.find((a) => a.featured) ?? allocations[0];
  const pct = (featured.raised / featured.target) * 100;

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge bg-bwt-pink/15 text-bwt-dark mb-5">
              ^ Allocation platform · Sepolia demo
            </span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-alpine leading-[1.05] mb-6">
              Back the
              <br />
              builders.
            </h1>
            <p className="text-lg text-ink-muted mb-8 max-w-md leading-relaxed">
              Get allocation points in the AI+Blockchain startups shaping
              tomorrow.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link href="/allocations" className="btn-racing">
                Connect Wallet →
              </Link>
              <a href="#listings" className="btn-outline">
                Explore Allocations
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="stat-pill">
                <strong className="text-racing">{landingStats.active}</strong>{' '}
                Active Allocation
              </span>
              <span className="stat-pill">
                <strong className="text-racing">
                  ~{formatUsd(landingStats.raised)}
                </strong>{' '}
                Raised
              </span>
              <span className="stat-pill">
                <strong className="text-racing">
                  {landingStats.supporters}
                </strong>{' '}
                Supporters
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:pl-8"
          >
            <div className="apex-card p-7 relative">
              <span className="absolute -top-3 left-6 badge bg-bwt-pink text-white">
                FEATURED ALLOCATION
              </span>
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center font-bold text-xl shrink-0"
                  style={{
                    background: featured.logoBg,
                    color: featured.logoFg,
                  }}
                >
                  {featured.logoMark}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-alpine">
                    {featured.name}
                  </h3>
                  <span className="badge bg-alpine/5 text-alpine mt-1">
                    {featured.category}
                  </span>
                </div>
              </div>
              <p className="text-sm text-ink-muted mb-5 leading-relaxed">
                {featured.tagline}
              </p>
              <div className="progress-track mb-2">
                <div
                  className="progress-fill"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex justify-between text-xs mb-5">
                <span className="font-semibold text-alpine">
                  ${featured.raised.toLocaleString('en-US')}
                </span>
                <span className="text-ink-muted">
                  of ${featured.target.toLocaleString('en-US')} · {pct.toFixed(2)}%
                </span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-black/5 text-xs">
                <span className="text-ink-muted">
                  {featured.supporters} supporters
                </span>
                <span className="flex items-center gap-2 text-green-700 font-semibold">
                  <span className="live-dot !w-1.5 !h-1.5 !shadow-none" />
                  LIVE
                </span>
              </div>
              <Link
                href={`/allocations/${featured.slug}`}
                className="btn-racing w-full mt-5"
              >
                Allocate Now →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-black/5">
        <div className="text-center mb-12">
          <span className="badge bg-alpine/5 text-alpine mb-3">HOW IT WORKS</span>
          <h2 className="text-3xl md:text-4xl font-black text-alpine">
            Three steps. No gatekeepers.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: 'Connect your wallet',
              body: 'MetaMask or WalletConnect. Sepolia testnet for this demo.',
            },
            {
              num: '02',
              title: 'Choose an allocation',
              body: 'Browse active startup listings from the Singularity Venture Hub portfolio.',
            },
            {
              num: '03',
              title: 'Receive Apex Points',
              body: 'Auto-staked, non-transferable utility tokens representing revenue share.',
            },
          ].map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="apex-card p-7"
            >
              <div className="text-4xl font-black text-bwt-pink mb-4">
                {step.num}
              </div>
              <h3 className="font-bold text-alpine text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 apex-card p-6 bg-bwt-pink/5 border-bwt-pink/20">
          <p className="text-sm text-alpine leading-relaxed">
            <strong>Apex Points</strong> are utility tokens representing
            pro-rata revenue share participation. Not equity. Not a security.
            Testnet only — no real value.
          </p>
        </div>
      </section>

      {/* Listings preview */}
      <section
        id="listings"
        className="max-w-6xl mx-auto px-6 py-16 border-t border-black/5"
      >
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="badge bg-alpine/5 text-alpine mb-3">
              ACTIVE ALLOCATIONS
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-alpine">
              Back what&apos;s being built.
            </h2>
          </div>
          <Link href="/allocations" className="btn-outline">
            View all →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {allocations.map((a, i) => (
            <AllocationCard key={a.slug} allocation={a} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
