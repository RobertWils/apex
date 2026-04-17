export type AllocationStatus = 'live' | 'coming-q2' | 'coming-q3';

export type Allocation = {
  slug: string;
  name: string;
  logoMark: string;
  logoBg: string;
  logoFg: string;
  category: string;
  tagline: string;
  status: AllocationStatus;
  target: number;
  raised: number;
  supporters: number;
  minAllocation: number;
  tokenSymbol: string;
  rate: number;
  revenueShare?: string;
  impliedValuation?: number;
  description?: string[];
  features?: { title: string; body: string }[];
  links?: { label: string; href: string }[];
  featured?: boolean;
  cohort?: boolean;
};

export const allocations: Allocation[] = [
  {
    slug: 'driftwall',
    name: 'Driftwall',
    logoMark: 'DW|',
    logoBg: '#061A4D',
    logoFg: '#5EEAD4',
    category: 'AI Security',
    tagline: 'Agent-native security for autonomous AI.',
    status: 'live',
    target: 100_000,
    raised: 47_250,
    supporters: 89,
    minAllocation: 100,
    tokenSymbol: 'DRIFT',
    rate: 10,
    revenueShare: '5% protocol revenue share',
    impliedValuation: 2_000_000,
    featured: true,
    description: [
      'Driftwall is the first security layer built specifically for autonomous AI agents. Traditional AppSec tools were never designed for systems that reason, plan, and act on behalf of users — Driftwall is.',
      'The platform runs red-team evaluations before agents ship, monitors every tool call in production, and writes an immutable audit trail to chain so enterprises can prove compliance under the EU AI Act and emerging US standards.',
      'Customers include AI-native startups shipping customer-facing agents and Fortune 500 teams piloting internal copilots that touch sensitive data.',
    ],
    features: [
      {
        title: 'Pre-deploy red teaming',
        body: '20 attack categories, from prompt injection to tool hijacking — before you ship.',
      },
      {
        title: 'Runtime action monitoring',
        body: 'Every tool call observed, scored, and gated against live policy.',
      },
      {
        title: 'On-chain audit trail',
        body: 'Tamper-proof logs anchored to chain. EU AI Act compliant.',
      },
    ],
    links: [
      { label: 'Visit driftwall.vercel.app', href: 'https://driftwall.vercel.app' },
    ],
  },
  {
    slug: 'cohort-2',
    name: 'Cohort II',
    logoMark: 'II',
    logoBg: '#061A4D',
    logoFg: '#FF1E78',
    category: 'AI + Blockchain',
    tagline: 'The next wave of SVH portfolio startups. Opens Q2.',
    status: 'coming-q2',
    target: 0,
    raised: 0,
    supporters: 0,
    minAllocation: 100,
    tokenSymbol: 'TBA',
    rate: 10,
    cohort: true,
  },
  {
    slug: 'cohort-3',
    name: 'Cohort III',
    logoMark: 'III',
    logoBg: '#061A4D',
    logoFg: '#FF1E78',
    category: 'Scouting now',
    tagline: 'Applications open Q3. Founders welcome — reach out.',
    status: 'coming-q3',
    target: 0,
    raised: 0,
    supporters: 0,
    minAllocation: 100,
    tokenSymbol: 'TBA',
    rate: 10,
    cohort: true,
  },
];

export const landingStats = {
  active: 1,
  raised: 50_000,
  supporters: 127,
};

export type Holding = {
  slug: string;
  project: string;
  tokenSymbol: string;
  points: number;
  allocatedUsdc: number;
  status: 'Staked' | 'Pending';
};

export const mockHoldings: Holding[] = [
  {
    slug: 'driftwall',
    project: 'Driftwall',
    tokenSymbol: 'DRIFT',
    points: 1_000,
    allocatedUsdc: 100,
    status: 'Staked',
  },
];

export const mockPointsSeries = [
  { date: 'Jan', points: 0 },
  { date: 'Feb', points: 0 },
  { date: 'Mar', points: 250 },
  { date: 'Apr', points: 500 },
  { date: 'May', points: 750 },
  { date: 'Jun', points: 1_000 },
];

export function getAllocation(slug: string): Allocation | undefined {
  return allocations.find((a) => a.slug === slug);
}

export function formatUsd(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
  return `$${n.toLocaleString('en-US')}`;
}

export function formatUsdExact(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}
