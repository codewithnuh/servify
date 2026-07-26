import type { ProviderDetail } from "./types";

interface AboutSectionProps {
  provider: ProviderDetail;
}

export default function AboutSection({ provider }: AboutSectionProps) {
  return (
    <section className="scroll-mt-24" id="about">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">About</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {provider.description}
        </p>

        {/* Highlights */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {provider.highlights.map((h) => (
            <div key={h} className="flex items-start gap-2.5">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm text-foreground">{h}</span>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-6 flex flex-wrap gap-2">
          {provider.trustBadges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/[0.04] px-3 py-1 text-xs font-medium text-accent"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
              </svg>
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
