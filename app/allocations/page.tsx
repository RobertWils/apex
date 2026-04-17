'use client';

import { motion } from 'framer-motion';
import { allocations } from '@/lib/mockData';
import { AllocationCard } from '@/components/AllocationCard';

export default function AllocationsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <span className="badge bg-bwt-pink/15 text-bwt-dark mb-4">
          ACTIVE ALLOCATIONS
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-alpine leading-tight mb-4">
          Back what&apos;s being built.
        </h1>
        <p className="text-ink-muted max-w-2xl">
          Portfolio startups raising allocation rounds on APEX. Points
          auto-stake on allocation and represent pro-rata participation in
          future revenue share events.
        </p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
        }}
      >
        {allocations.map((a) => (
          <AllocationCard key={a.slug} allocation={a} />
        ))}
      </motion.div>

      <div className="mt-16 apex-card p-6 text-sm text-ink-muted leading-relaxed">
        <strong className="text-alpine">Disclaimer.</strong> All allocations
        shown are on Sepolia testnet. Apex Points have no monetary value and
        are not investment products. Participation is for demonstration only.
      </div>
    </div>
  );
}
