'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import type { Allocation } from '@/lib/mockData';
import { formatUsdExact } from '@/lib/mockData';
import { AllocationModal } from './AllocationModal';
import { WalletButton } from './WalletButton';

export function AllocationWidget({ allocation }: { allocation: Allocation }) {
  const { isConnected } = useAccount();
  const [amount, setAmount] = useState<string>(
    String(allocation.minAllocation),
  );
  const [modalOpen, setModalOpen] = useState(false);

  const numeric = Number(amount);
  const valid =
    Number.isFinite(numeric) && numeric >= allocation.minAllocation;
  const points = valid ? numeric * allocation.rate : 0;
  const pct = (allocation.raised / allocation.target) * 100;

  return (
    <>
      <div
        className="apex-card p-6 sticky top-24"
        style={{ borderTop: '3px solid #0033A0' }}
      >
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-alpine">
            {allocation.tokenSymbol} Points Allocation
          </h3>
          <span className="badge bg-green-100 text-green-800">
            <span className="live-dot !w-1.5 !h-1.5 !shadow-none" />
            LIVE
          </span>
        </div>
        <p className="text-xs text-ink-muted mb-5">Sepolia testnet · demo</p>

        <div className="progress-track mb-2">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex justify-between text-xs mb-1">
          <span className="font-semibold text-alpine">
            {formatUsdExact(allocation.raised)} raised
          </span>
          <span className="text-ink-muted">
            of {formatUsdExact(allocation.target)}
          </span>
        </div>
        <div className="text-xs text-ink-muted mb-6">
          {allocation.supporters} supporters · {pct.toFixed(2)}% funded
        </div>

        <label className="block text-xs font-semibold text-alpine mb-2 uppercase tracking-wider">
          Amount (USDC)
        </label>
        <div className="relative mb-2">
          <input
            type="number"
            inputMode="decimal"
            min={allocation.minAllocation}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-racing focus:outline-none font-mono text-lg text-alpine bg-white"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-muted">
            USDC
          </span>
        </div>
        {!valid && (
          <p className="text-xs text-bwt-dark mb-3">
            Minimum {allocation.minAllocation} USDC
          </p>
        )}

        <div className="bg-bg rounded-xl p-4 mb-4 border border-black/5">
          <div className="text-xs text-ink-muted mb-1">You receive</div>
          <div className="text-2xl font-bold text-alpine font-mono">
            {points.toLocaleString('en-US')}{' '}
            <span className="text-sm text-ink-muted font-sans font-normal">
              {allocation.tokenSymbol} points
            </span>
          </div>
          <div className="text-[11px] text-ink-muted mt-1">
            1 USDC = {allocation.rate} {allocation.tokenSymbol} points
          </div>
        </div>

        <p className="text-[11px] text-ink-muted mb-4">
          {allocation.tokenSymbol} points are non-transferable and
          auto-staked on allocation.
        </p>

        {isConnected ? (
          <button
            onClick={() => setModalOpen(true)}
            disabled={!valid}
            className="btn-racing w-full"
          >
            Allocate {valid ? numeric : '—'} USDC →
          </button>
        ) : (
          <div className="w-full [&>*]:w-full [&>button]:!w-full [&>button]:!py-3">
            <WalletButton />
          </div>
        )}

        <p className="text-[11px] text-ink-muted mt-4 leading-relaxed">
          By allocating you agree APEX is a prototype. {allocation.tokenSymbol}{' '}
          points have no monetary value. Transactions are mocked on testnet.
        </p>
      </div>

      {modalOpen && (
        <AllocationModal
          allocation={allocation}
          amountUsdc={numeric}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
