'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Allocation } from '@/lib/mockData';

type Step = 'approving' | 'approved' | 'sending' | 'confirmed' | 'done';

export function AllocationModal({
  allocation,
  amountUsdc,
  onClose,
}: {
  allocation: Allocation;
  amountUsdc: number;
  onClose: () => void;
}) {
  const [step, setStep] = useState<Step>('approving');
  const points = amountUsdc * allocation.rate;
  const fakeTx = '0x7f3a9b2c8d1e4a5f6b7c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e4d2e';

  useEffect(() => {
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    let t3: ReturnType<typeof setTimeout>;
    let t4: ReturnType<typeof setTimeout>;
    t1 = setTimeout(() => setStep('approved'), 1600);
    t2 = setTimeout(() => setStep('sending'), 2400);
    t3 = setTimeout(() => setStep('confirmed'), 4200);
    t4 = setTimeout(() => setStep('done'), 5000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="apex-card w-full max-w-md p-8"
      >
        {step !== 'done' ? (
          <>
            <h3 className="text-lg font-bold text-alpine mb-1">
              Allocating {amountUsdc} USDC
            </h3>
            <p className="text-sm text-ink-muted mb-6">
              {allocation.name} · Sepolia testnet
            </p>

            <StepRow
              label="Approve USDC spend"
              state={
                step === 'approving'
                  ? 'active'
                  : 'done'
              }
            />
            <StepRow
              label="Send allocation transaction"
              state={
                step === 'approved' || step === 'sending'
                  ? step === 'approved'
                    ? 'queued'
                    : 'active'
                  : step === 'confirmed'
                    ? 'done'
                    : 'pending'
              }
            />

            <p className="text-[11px] text-ink-muted mt-6">
              Mocked transactions — no real funds are moved. Network fees
              shown on testnet only.
            </p>
          </>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="text-5xl mb-3">🎉</div>
              <h3 className="text-2xl font-bold text-alpine mb-2">You&apos;re in.</h3>
              <p className="text-ink-muted mb-6">
                <span className="font-semibold text-alpine">
                  {points.toLocaleString('en-US')} {allocation.tokenSymbol}
                </span>{' '}
                points allocated
              </p>

              <div className="bg-bg rounded-xl p-4 text-left mb-5 border border-black/5">
                <div className="text-xs text-ink-muted mb-1">Transaction</div>
                <div className="font-mono text-xs text-alpine break-all">
                  {fakeTx.slice(0, 10)}...{fakeTx.slice(-6)}
                </div>
                <div className="text-xs text-ink-muted mt-2">Sepolia testnet</div>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={`https://sepolia.etherscan.io/tx/${fakeTx}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline w-full"
                >
                  View on Etherscan →
                </a>
                <button onClick={onClose} className="btn-racing w-full">
                  Done
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  );
}

function StepRow({
  label,
  state,
}: {
  label: string;
  state: 'pending' | 'queued' | 'active' | 'done';
}) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-black/5 last:border-b-0">
      <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0">
        {state === 'done' ? (
          <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">
            ✓
          </span>
        ) : state === 'active' ? (
          <Spinner />
        ) : (
          <span className="w-6 h-6 rounded-full border border-black/15" />
        )}
      </div>
      <div
        className={`text-sm font-medium ${
          state === 'pending' || state === 'queued'
            ? 'text-ink-muted'
            : 'text-alpine'
        }`}
      >
        {label}
        {state === 'done' && (
          <span className="ml-2 text-xs text-green-600 font-semibold">
            Confirmed
          </span>
        )}
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin w-5 h-5 text-racing"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.2"
      />
      <path
        d="M22 12a10 10 0 0 1-10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
