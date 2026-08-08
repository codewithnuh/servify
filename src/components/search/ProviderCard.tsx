import Link from "next/link";
import type { ProviderCard as ProviderCardData } from "@/app/actions/providers";
import { formatPrice, pricingTypeLabel } from "@/lib/format";
import ProviderImage from "@/components/ui/ProviderImage";
import StarRating from "@/components/ui/StarRating";
import CategoryIcon from "@/components/ui/CategoryIcon";

interface ProviderCardProps {
  provider: ProviderCardData;
}

function VerifiedBadge() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-accent"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-label="Verified Professional"
      role="img"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const serviceNames = provider.services.map((ps) => ps.service.name);

  return (
    <Link
      href={`/provider/${provider.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-border/60 bg-white transition-all hover:-translate-y-0.5 hover:border-accent/20 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-56">
          <ProviderImage
            src={provider.image}
            alt={provider.businessName}
            fill
            sizes="(max-width: 640px) 100vw, 224px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent sm:bg-gradient-to-r" />
          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {provider.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
                Featured
              </span>
            )}
            {provider.emergencyService && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" aria-hidden="true" />
                Emergency
              </span>
            )}
          </div>
          {/* Category chip */}
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-sm">
            <CategoryIcon icon={provider.category.icon} slug={provider.category.slug} className="h-3 w-3 text-accent" />
            {provider.category.name}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          {/* Top row */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-base font-semibold text-foreground">
                  {provider.businessName}
                </h3>
                {provider.verified && <VerifiedBadge />}
              </div>
              <p className="mt-0.5 text-sm text-muted">
                {provider.area.city.name} · {provider.area.name}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="block text-lg font-bold tabular-nums text-foreground">
                {formatPrice(provider.price)}
              </span>
              <span className="text-xs text-muted">{pricingTypeLabel(provider.pricingType)}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <StarRating rating={provider.rating} size="sm" />
            <span className="text-sm font-medium tabular-nums text-foreground">
              {provider.rating.toFixed(1)}
            </span>
            <span className="text-xs tabular-nums text-muted">
              ({provider.reviewCount.toLocaleString()} reviews)
            </span>
          </div>

          {/* Stats */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {provider.yearsExperience} yrs exp
            </span>
            <span className="inline-flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {provider.completedJobs.toLocaleString()} jobs
            </span>
            <span className="inline-flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {provider.responseTime}
            </span>
          </div>

          {/* Services */}
          {serviceNames.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {serviceNames.slice(0, 3).map((name) => (
                <span
                  key={name}
                  className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent"
                >
                  {name}
                </span>
              ))}
              {serviceNames.length > 3 && (
                <span className="rounded-full bg-muted/10 px-2.5 py-0.5 text-[11px] font-medium text-muted">
                  +{serviceNames.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* CTA */}
          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <span className="text-xs text-muted">{provider.address}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
              View Profile
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
