'use client';

import { motion } from 'framer-motion';
import { getAllocation } from '@/lib/mockData';
import { AllocationWidget } from '@/components/AllocationWidget';
import { notFound } from 'next/navigation';

export default function DriftwallPage() {
  const allocation = getAllocation('driftwall');
  if (!allocation) return notFound();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-[1fr_380px] gap-12">
        {/* Left: project info */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start gap-5 mb-6">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center font-bold text-2xl shrink-0"
              style={{
                background: allocation.logoBg,
                color: allocation.logoFg,
              }}
            >
              {allocation.logoMark}
            </div>
            <div>
              <h1 className="text-5xl font-black text-alpine mb-2">
                {allocation.name}
              </h1>
              <span className="badge bg-bwt-pink/15 text-bwt-dark">
                AI SECURITY · AGENT-NATIVE
              </span>
            </div>
          </div>

          <p className="text-xl text-ink-muted mb-6 leading-relaxed">
            {allocation.tagline}
          </p>

          <div className="grid sm:grid-cols-3 gap-3 mb-10">
            <div className="apex-card p-4">
              <div className="text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                Revenue share
              </div>
              <div className="font-bold text-alpine">5% protocol</div>
            </div>
            <div className="apex-card p-4">
              <div className="text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                Implied valuation
              </div>
              <div className="font-bold text-alpine">$2,000,000</div>
            </div>
            <div className="apex-card p-4">
              <div className="text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                Conversion rate
              </div>
              <div className="font-bold text-alpine">1 USDC = 10 DRIFT</div>
            </div>
          </div>

          <div className="prose prose-sm max-w-none mb-10">
            {allocation.description?.map((p, i) => (
              <p key={i} className="text-ink-muted leading-relaxed mb-4">
                {p}
              </p>
            ))}
          </div>

          <div className="space-y-3 mb-10">
            {allocation.features?.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="apex-card p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-bwt-pink/15 text-bwt-dark flex items-center justify-center font-bold shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <div className="font-bold text-alpine mb-1">{f.title}</div>
                  <div className="text-sm text-ink-muted leading-relaxed">
                    {f.body}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="apex-card p-5">
            <div className="text-xs font-semibold text-alpine uppercase tracking-wider mb-2">
              Links
            </div>
            {allocation.links?.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="block text-racing hover:text-alpine font-medium"
              >
                {l.label} →
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right: sticky allocation widget */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <AllocationWidget allocation={allocation} />
        </motion.div>
      </div>
    </div>
  );
}
