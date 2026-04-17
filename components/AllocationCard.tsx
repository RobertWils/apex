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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export function AllocationCard({ allocation }: { allocation: Allocation }) {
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
    cohort,
    revenueShare,
    impliedValuation,
  } = allocation;

  const pct = target > 0 ? (raised / target) * 100 : 0;
  const isLive = status === 'live';

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(6,26,77,0.10), 0 4px 10px rgba(6,26,77,0.06)' }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className={`apex-card p-6 flex flex-col h-full relative ${
        featured ? 'ring-2 ring-bwt-pink/60' : ''
      }`}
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

      {isLive && target > 0 && (
        <div className="mb-5">
          <div className="progress-track mb-2 overflow-hidden">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            />
          </div>
          <div className="flex justify-between text-xs text-ink-muted">
            <span className="font-semibold text-alpine">
              {formatUsdExact(raised)} / {formatUsdExact(target)}
            </span>
            <span>{pct.toFixed(2)}% raised</span>
          </div>
        </div>
      )}

      {isLive && (revenueShare || impliedValuation) && (
        <div className="mb-5 p-3 rounded-xl bg-bwt-pink/5 border border-bwt-pink/20 text-xs space-y-1">
          {revenueShare && (
            <div className="flex items-center gap-2 text-alpine">
              <span className="text-bwt-pink font-bold">▸</span>
              <span className="font-medium">{revenueShare}</span>
            </div>
          )}
          {impliedValuation && (
            <div className="flex items-center gap-2 text-alpine">
              <span className="text-bwt-pink font-bold">▸</span>
              <span className="font-medium">
                Implied valuation: {formatUsdExact(impliedValuation)}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2 text-alpine">
            <span className="text-bwt-pink font-bold">▸</span>
            <span className="font-medium">
              1 USDC = 10 {tokenSymbol} points
            </span>
          </div>
        </div>
      )}

      {cohort && (
        <div className="mb-5 p-3 rounded-xl bg-alpine/5 border border-alpine/10 text-xs text-alpine">
          <div className="font-semibold mb-1">What to expect</div>
          <div className="text-ink-muted leading-relaxed">
            2–3 new AI+Blockchain startups raising allocation rounds. Express
            interest to get early access when the cohort opens.
          </div>
        </div>
      )}

      {isLive && (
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
      )}

      <div className="mt-auto">
        {isLive ? (
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href={`/allocations/${slug}`} className="btn-racing w-full">
              Allocate Now →
            </Link>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-outline w-full"
          >
            Express Interest →
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
