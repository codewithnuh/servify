import { formatPrice, pricingTypeLabel } from "@/lib/format";
import type { ProviderDetail } from "./types";

export default function ServicesSection({ provider }: { provider: ProviderDetail }) {
  const services = provider.services.map((ps) => ps.service);

  return (
    <section className="scroll-mt-24" id="services">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">Services Offered</h2>
        <p className="mt-1 text-sm text-muted">
          {services.length} service{services.length === 1 ? "" : "s"} ·{" "}
          {pricingTypeLabel(provider.pricingType)} at{" "}
          <span className="font-medium text-foreground">{formatPrice(provider.price)}</span>
        </p>

        {services.length > 0 ? (
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {services.map((service) => (
              <li
                key={service.id}
                className="flex items-start gap-3 rounded-xl border border-border/60 px-4 py-3 transition-colors hover:border-accent/30"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                <span className="text-sm font-medium text-foreground">{service.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm text-muted">
            This professional hasn&apos;t listed specific services yet. Contact
            them for a custom quote.
          </p>
        )}
      </div>
    </section>
  );
}
