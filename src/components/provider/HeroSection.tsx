import { formatPrice, pricingTypeLabel } from "@/lib/format";
import { getCategoryTint } from "@/lib/category-icons";
import type { ProviderDetail } from "./types";
import ProviderImage from "@/components/ui/ProviderImage";
import StarRating from "@/components/ui/StarRating";
import CategoryIcon from "@/components/ui/CategoryIcon";

export default function HeroSection({ provider }: { provider: ProviderDetail }) {
  const tint = getCategoryTint(provider.category.slug);

  return (
    <section className="relative">
      {/* Cover image */}
      <div className="relative h-56 sm:h-72 lg:h-80">
        <ProviderImage
          src={provider.image}
          alt={provider.businessName}
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
      </div>

      {/* Info card */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-14 rounded-2xl border border-border/60 bg-white p-5 shadow-sm sm:p-7 lg:-mt-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              {/* Badges */}
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tint}`}>
                  <CategoryIcon icon={provider.category.icon} slug={provider.category.slug} className="h-3.5 w-3.5" />
                  {provider.category.name}
                </span>
                {provider.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verified
                  </span>
                )}
                {provider.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                    Featured
                  </span>
                )}
                {provider.emergencyService && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" aria-hidden="true" />
                    24/7 Emergency
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
                {provider.businessName}
              </h1>
              <p className="mt-1 text-sm text-muted sm:text-base">
                {provider.area.name}, {provider.area.city.name} · {provider.area.city.province}
              </p>

              {/* Stats row */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <div className="flex items-center gap-2">
                  <StarRating rating={provider.rating} />
                  <span className="text-sm font-semibold tabular-nums text-foreground">
                    {provider.rating.toFixed(1)}
                  </span>
                  <span className="text-sm tabular-nums text-muted">
                    ({provider.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {provider.yearsExperience} years experience
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  {provider.completedJobs.toLocaleString()} jobs completed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {provider.responseTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zm-7.518-.267A8.25 8.25 0 1120.25 10.5M8.288 14.212A5.25 5.25 0 1117.25 10.5" />
                  </svg>
                  {provider.responseRate}% response rate
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="shrink-0 text-left lg:text-right">
              <div className="text-3xl font-bold tabular-nums text-foreground">
                {formatPrice(provider.price)}
              </div>
              <div className="text-xs text-muted">{pricingTypeLabel(provider.pricingType)}</div>
              {provider.warranty && (
                <div className="mt-2 inline-flex items-center gap-1 rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Workmanship warranty
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
