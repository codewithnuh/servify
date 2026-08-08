import type { ProviderDetail } from "./types";

export default function AboutSection({ provider }: { provider: ProviderDetail }) {
  const highlights: { icon: string; label: string }[] = [];

  if (provider.verified) {
    highlights.push({
      icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
      label: "Verified professional",
    });
  }
  if (provider.acceptsOnlinePayments) {
    highlights.push({
      icon: "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z",
      label: "Accepts online payments",
    });
  }
  if (provider.emergencyService) {
    highlights.push({
      icon: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z",
      label: "24/7 emergency service",
    });
  }
  if (provider.warranty) {
    highlights.push({
      icon: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      label: "Workmanship warranty",
    });
  }

  return (
    <section className="scroll-mt-24" id="about">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">About {provider.businessName}</h2>

        <p className="mt-3 text-sm leading-relaxed text-muted">{provider.description}</p>

        {provider.languages.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-foreground">Speaks:</span>
            {provider.languages.map((lang) => (
              <span
                key={lang}
                className="rounded-full bg-muted/10 px-2.5 py-0.5 text-xs text-muted"
              >
                {lang}
              </span>
            ))}
          </div>
        )}

        {highlights.length > 0 && (
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="flex items-center gap-2.5 rounded-xl bg-accent/[0.04] px-3.5 py-2.5 text-sm text-foreground"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={h.icon} />
                </svg>
                {h.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
