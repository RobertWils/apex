'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Allocation } from '@/lib/mockData';
import { formatUsdExact } from '@/lib/mockData';

function statusBadge(status: Allocation['status']) {
  if (status === 'live') {
    return (
      <span className="badge bg-green-100 text-green-800">
        <span className="live-dot !w-1.5 !h-1.5 !shadow-none" />
        LIVE
      </span>
    );
  }
  if (status === 'coming-q2') {
    return <span className="badge bg-amber-100 text-amber-800">COMING Q2</span>;
  }
  return <span className="badge bg-amber-100 text-amber-800">COMING Q3</span>;
}

export function AllocationCard({
  allocation,
  index = 0,
}: {
  allocation: Allocation;
  index?: number;
}) {
  const {
    slug,
    name,
    logoMark,
    logoBg,
    logoFg,
    category,
    tagline,
    target,
    raised,
    supporters,
    minAllocation,
    tokenSymbol,
    status,
    featured,
  } = allocation;

  const pct = target > 0 ? (raised / target) * 100 : 0;
  const isLive = status === 'live';
  const isDisabled = !isLive;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`apex-card p-6 flex flex-col h-full relative ${
        featured ? 'ring-2 ring-bwt-pink/60' : ''
      } ${isDisabled ? 'opacity-70' : ''}`}
    >
      {featured && (
        <span className="absolute -top-3 left-6 badge bg-bwt-pink text-white">
          FEATURED
        </span>
      )}
      <div className="flex items-start gap-4 mb-4">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg shrink-0"
          style={{ background: logoBg, color: logoFg }}
        >
          {logoMark}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-xl font-bold text-alpine">{name}</h3>
            {statusBadge(status)}
          </div>
          <span className="badge bg-alpine/5 text-alpine">{category}</span>
        </div>
      </div>

      <p className="text-sm text-ink-muted mb-5 leading-relaxed">{tagline}</p>

      {isLive ? (
        <div className="mb-5">
          <div className="progress-track mb-2">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between text-xs text-ink-muted">
            <span className="font-semibold text-alpine">
              {formatUsdExact(raised)} / {formatUsdExact(target)}
            </span>
            <span>{pct.toFixed(2)}% raised</span>
          </div>
        </div>
      ) : (
        <div className="mb-5 text-xs text-ink-muted">
          Target {formatUsdExact(target)} · opens soon
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 text-center mb-6 py-3 border-y border-black/5">
        <div>
          <div className="text-xs text-ink-muted mb-0.5">Supporters</div>
          <div className="font-bold text-alpine">{supporters}</div>
        </div>
        <div>
          <div className="text-xs text-ink-muted mb-0.5">Min</div>
          <div className="font-bold text-alpine">
            {minAllocation} <span className="text-[10px] text-ink-muted">USDC</span>
          </div>
        </div>
        <div>
          <div className="text-xs text-ink-muted mb-0.5">Token</div>
          <div className="font-bold text-alpine">{tokenSymbol}</div>
        </div>
      </div>

      <div className="mt-auto">
        {isLive ? (
          <Link href={`/allocations/${slug}`} className="btn-racing w-full">
            Allocate Now →
          </Link>
        ) : (
          <button className="btn-outline w-full" disabled>
            Join Waitlist
          </button>
        )}
      </div>
    </motion.div>
  );
}
