"use client";

import type { Service } from "./types";

interface ServicesSectionProps {
  services: Service[];
  onSelect: (service: Service) => void;
  selectedId?: string;
}

export default function ServicesSection({
  services,
  onSelect,
  selectedId,
}: ServicesSectionProps) {
  return (
    <section className="scroll-mt-24" id="services">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">
          Services & Pricing
        </h2>
        <p className="mt-1 text-sm text-muted">
          Select a service to book or request a custom quote.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => onSelect(service)}
              className={`group relative flex flex-col rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md ${
                selectedId === service.id
                  ? "border-accent bg-accent/[0.04] ring-2 ring-accent/20"
                  : "border-border/60 bg-white hover:border-accent/30"
              }`}
            >
              {service.popular && (
                <span className="absolute right-3 top-3 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                  Popular
                </span>
              )}
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground">
                  {service.name}
                </h3>
                <span className="shrink-0 text-base font-bold text-foreground">
                  {service.priceType === "fixed" || service.priceType === "starting_at"
                    ? `$${service.price}`
                    : `$${service.price}/hr`}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {service.description}
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {service.duration}
                </span>
                <span className="capitalize">
                  {service.priceType === "hourly"
                    ? "per hour"
                    : service.priceType === "fixed"
                      ? "fixed price"
                      : "starting at"}
                </span>
              </div>

              {/* Selected indicator */}
              {selectedId === service.id && (
                <div className="absolute right-3 top-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                    <svg
                      className="h-3 w-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
