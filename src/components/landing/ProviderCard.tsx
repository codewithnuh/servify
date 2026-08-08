import Link from "next/link";
import { Verified, Wrench } from "lucide-react";
import type { ProviderCard as ProviderCardData } from "@/app/actions/providers";
import { formatPrice, pricingTypeLabel } from "@/lib/format";
import { getCategoryTint } from "@/lib/category-icons";
import ProviderImage from "@/components/ui/ProviderImage";
import StarRating from "@/components/ui/StarRating";
import CategoryIcon from "@/components/ui/CategoryIcon";

interface ProviderCardProps {
  provider: ProviderCardData;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const tint = getCategoryTint(provider.category.slug);

  return (
    <Link
      href={`/provider/${provider.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/50 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {/* Top Media Container */}
      <div className="relative overflow-hidden rounded-2xl border border-black/5 dark:border-white/10">
        <div className="aspect-[4/3] w-full overflow-hidden bg-muted/20">
          <ProviderImage
            src={provider.image}
            alt={provider.businessName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Featured Badge */}
        {provider.featured && (
          <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
            Featured
          </span>
        )}

        {/* Emergency Badge */}
        {provider.emergencyService && (
          <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full bg-red-500/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" aria-hidden="true" />
            24/7
          </span>
        )}

        {/* Rating Badge Overlay */}
        <div className="absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md">
          <StarRating rating={provider.rating} size="sm" />
          <span className="tabular-nums">{provider.rating.toFixed(1)}</span>
          <span className="text-[11px] font-normal tabular-nums text-muted">
            ({provider.reviewCount.toLocaleString()})
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between px-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5">
              <h3 className="truncate text-base font-semibold text-foreground">
                {provider.businessName}
              </h3>
              {provider.verified && (
                <Verified className="h-4 w-4 shrink-0 fill-blue-600 text-white" aria-label="Verified" />
              )}
            </div>
          </div>

          <p className="mt-0.5 text-xs font-medium text-muted">
            {provider.category.name}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs ${tint}`}>
              <CategoryIcon icon={provider.category.icon} slug={provider.category.slug} className="h-3 w-3 shrink-0" />
              {provider.area.city.name}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <Wrench className="h-3 w-3 shrink-0" aria-hidden="true" />
              {provider.yearsExperience} yrs exp
            </span>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-4 border-t border-border/40 pt-3">
          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-xs text-muted">Starting from</span>
            <div className="text-right">
              <span className="text-lg font-bold tabular-nums text-foreground">
                {formatPrice(provider.price)}
              </span>
              <span className="ms-1 text-[11px] text-muted">
                {pricingTypeLabel(provider.pricingType)}
              </span>
            </div>
          </div>

          <span className="flex w-full items-center justify-center rounded-xl bg-accent py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.96]">
            View Profile
          </span>
        </div>
      </div>
    </Link>
  );
}
