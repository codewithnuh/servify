import Link from "next/link";
import { formatPrice, pricingTypeLabel } from "@/lib/format";
import type { ProviderDetail } from "./types";
import StarRating from "@/components/ui/StarRating";

export default function BookingCard({ provider }: { provider: ProviderDetail }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-white shadow-sm">
      <div className="p-5 sm:p-6">
        <h3 className="text-base font-semibold text-foreground">
          Book {provider.businessName}
        </h3>

        {/* Summary */}
        <div className="mt-4 flex items-center justify-between border-b border-border/50 pb-4">
          <div>
            <span className="text-sm text-muted">Starting from</span>
            <p className="text-2xl font-bold tabular-nums text-foreground">
              {formatPrice(provider.price)}
            </p>
            <span className="text-xs text-muted">
              {pricingTypeLabel(provider.pricingType)}
            </span>
          </div>
          <div className="text-right text-xs text-muted">
            <div className="flex items-center gap-1">
              <StarRating rating={provider.rating} size="sm" />
              <span className="font-medium tabular-nums text-foreground">
                {provider.rating.toFixed(1)}
              </span>
            </div>
            <span className="tabular-nums">
              {provider.reviewCount.toLocaleString()} reviews
            </span>
          </div>
        </div>

        {/* CTA */}
        <Link
          href={`/provider/${provider.slug}/book`}
          className="mt-5 flex h-12 w-full items-center justify-center rounded-2xl bg-accent text-base font-semibold text-white shadow-sm transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.96]"
        >
          Book Now
        </Link>

        {/* Trust */}
        <div className="mt-3 flex items-center justify-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            No advance payment
          </span>
          <span className="inline-flex items-center gap-1">
            <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
            </svg>
            Free cancellation
          </span>
        </div>
      </div>
    </div>
  );
}
