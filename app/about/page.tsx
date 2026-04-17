export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <span className="badge bg-alpine/5 text-alpine mb-4">ABOUT</span>
      <h1 className="text-5xl font-black text-alpine mb-6 leading-tight">
        A cleaner way to back
        <br />
        what&apos;s being built.
      </h1>
      <p className="text-lg text-ink-muted leading-relaxed mb-12">
        APEX is an allocation platform for the Singularity Venture Hub
        portfolio — a curated set of AI+Blockchain startups building the
        next decade of intelligent systems.
      </p>

      <div className="space-y-10">
        <Section title="What APEX is">
          APEX lets early supporters commit USDC allocations to SVH portfolio
          startups and receive pro-rata points in return. Each startup issues
          its own point token (DRIFT, METER, AGNT…) that auto-stakes on
          allocation and tracks your share of future revenue events.
        </Section>

        <Section title="What Apex Points are">
          Apex Points are <strong>utility tokens</strong>, not securities.
          They&apos;re non-transferable, auto-staked, and represent a pro-rata
          claim on discretionary revenue share events the portfolio company
          chooses to run. They are not equity, not debt, and not a regulated
          investment product.
        </Section>

        <Section title="The revenue share model">
          When a portfolio company hits a milestone or runs a discretionary
          payout, participating point holders receive their pro-rata share.
          Distributions are not guaranteed and not on a fixed schedule —
          think of it as aligned upside, not dividend yield.
        </Section>

        <Section title="Testnet disclaimer">
          This is a <strong>prototype running on Sepolia testnet</strong>.
          All wallet connections are real; all contract calls are mocked.
          Apex Points shown have no monetary value. Nothing on this site is
          investment advice, solicitation, or offer of securities.
        </Section>

        <Section title="Built by Singularity Venture Hub">
          Singularity Venture Hub is the studio behind APEX and its
          portfolio companies. Learn more at{' '}
          <a
            href="https://singularityventurehub.com"
            target="_blank"
            rel="noreferrer"
            className="text-racing hover:text-alpine font-medium underline underline-offset-2"
          >
            singularityventurehub.com
          </a>
          .
        </Section>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-xl font-bold text-alpine mb-3">{title}</h2>
      <p className="text-ink-muted leading-relaxed">{children}</p>
    </div>
  );
}
