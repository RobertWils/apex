'use client';

import { useAccount } from 'wagmi';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { mockHoldings, mockPointsSeries } from '@/lib/mockData';
import { truncateAddress } from '@/lib/wagmi';
import { WalletButton } from '@/components/WalletButton';

export default function PortfolioPage() {
  const { address, isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="apex-card p-10"
        >
          <div className="text-5xl mb-4">🔐</div>
          <h1 className="text-2xl font-bold text-alpine mb-3">
            Connect your wallet to view your allocations
          </h1>
          <p className="text-ink-muted mb-6">
            Your Apex Portfolio shows points earned across every SVH portfolio
            allocation you&apos;ve participated in.
          </p>
          <div className="inline-block">
            <WalletButton />
          </div>
        </motion.div>
      </div>
    );
  }

  const totalAllocated = mockHoldings.reduce(
    (sum, h) => sum + h.allocatedUsdc,
    0,
  );
  const totalPoints = mockHoldings.reduce((sum, h) => sum + h.points, 0);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-start justify-between mb-2 flex-wrap gap-4">
          <h1 className="text-4xl font-black text-alpine">
            Your Apex Portfolio
          </h1>
          <span className="stat-pill font-mono">
            <span className="live-dot !w-1.5 !h-1.5 !shadow-none" />
            {truncateAddress(address)}
          </span>
        </div>
        <p className="text-ink-muted mb-10">Sepolia testnet · demo data</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        <StatCard
          label="Total Allocated"
          value={`$${totalAllocated.toLocaleString('en-US')}`}
          sub="USDC"
        />
        <StatCard
          label="Active Allocations"
          value={String(mockHoldings.length)}
          sub="staked"
        />
        <StatCard
          label="Total Points"
          value={totalPoints.toLocaleString('en-US')}
          sub="across portfolio"
        />
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-6 mb-10">
        <div className="apex-card p-6">
          <h2 className="font-bold text-alpine mb-4">Holdings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-ink-muted border-b border-black/5">
                  <th className="py-3 pr-4">Project</th>
                  <th className="py-3 pr-4">Points</th>
                  <th className="py-3 pr-4">Allocated</th>
                  <th className="py-3 pr-4">Value*</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockHoldings.map((h) => (
                  <tr
                    key={h.slug}
                    className="border-b border-black/5 last:border-b-0"
                  >
                    <td className="py-4 pr-4 font-semibold text-alpine">
                      {h.project}
                    </td>
                    <td className="py-4 pr-4 font-mono text-alpine">
                      {h.points.toLocaleString('en-US')}{' '}
                      <span className="text-xs text-ink-muted">
                        {h.tokenSymbol}
                      </span>
                    </td>
                    <td className="py-4 pr-4 text-alpine">
                      {h.allocatedUsdc} USDC
                    </td>
                    <td className="py-4 pr-4 text-ink-muted">—</td>
                    <td className="py-4">
                      <span className="badge bg-green-100 text-green-800">
                        {h.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-ink-muted mt-4">
            * Value shown in future revenue share events once projects begin
            distributions.
          </p>
        </div>

        <div className="apex-card p-6">
          <h2 className="font-bold text-alpine mb-1">Points over time</h2>
          <p className="text-xs text-ink-muted mb-4">
            Cumulative points earned across allocations
          </p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockPointsSeries}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(6,26,77,0.08)"
                />
                <XAxis
                  dataKey="date"
                  stroke="#4A5568"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#4A5568"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '0.5px solid rgba(6,26,77,0.1)',
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: '#061A4D', fontWeight: 600 }}
                />
                <Line
                  type="monotone"
                  dataKey="points"
                  stroke="#FF1E78"
                  strokeWidth={2.5}
                  dot={{ fill: '#FF1E78', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="apex-card p-5 text-xs text-ink-muted leading-relaxed">
        Portfolio values are indicative only. DRIFT points have no monetary
        value on testnet. Future revenue share events are discretionary and
        contingent on project milestones.
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="apex-card p-5">
      <div className="text-xs text-ink-muted uppercase tracking-wider mb-1">
        {label}
      </div>
      <div className="text-2xl font-black text-alpine font-mono">{value}</div>
      {sub && <div className="text-xs text-ink-muted mt-1">{sub}</div>}
    </div>
  );
}
