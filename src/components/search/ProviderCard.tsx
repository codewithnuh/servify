"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@heroui/react";
import type { ProviderResult } from "./types";

interface ProviderCardProps {
  provider: ProviderResult;
  searchQuery?: string;
  onCompare: (id: string, checked: boolean) => void;
  isCompared: boolean;
}

function highlightText(text: string, query: string) {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="rounded-sm bg-yellow-200/70 px-0.5 text-foreground">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-3.5 w-3.5 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "fill-none text-muted"}`}
          viewBox="0 0 20 20"
          stroke="currentColor"
          strokeWidth={i < Math.floor(rating) ? 0 : 1}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProviderCard({
  provider,
  searchQuery = "",
  onCompare,
  isCompared,
}: ProviderCardProps) {
  const [favorited, setFavorited] = useState(provider.isFavorite);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-white transition-all hover:-translate-y-0.5 hover:border-accent/20 hover:shadow-lg">
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-52">
          {!imgLoaded && (
            <div className="absolute inset-0 animate-pulse bg-default" />
          )}
          <Image
            src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=1200&q=80"
            alt={provider.businessName}
            width={208}
            height={208}
            className={`object-cover transition-all duration-500 group-hover:scale-105 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 640px) 100vw, 208px"
            onLoad={() => setImgLoaded(true)}
          />
          {/* Badges overlay */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {provider.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                Featured
              </span>
            )}
            {provider.emergencyService && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                <span className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                Emergency
              </span>
            )}
          </div>
          {/* Favorite */}
          <button
            onClick={() => setFavorited(!favorited)}
            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur-sm transition-transform hover:scale-110"
            aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          >
            <svg
              className={`h-3.5 w-3.5 transition-colors ${
                favorited ? "fill-red-500 text-red-500" : "fill-none text-muted hover:text-red-400"
              }`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          {/* Top row */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-base font-semibold text-foreground">
                  {highlightText(provider.businessName, searchQuery)}
                </h3>
                {provider.verified && (
                  <svg
                    className="h-4 w-4 shrink-0 text-accent"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-label="Verified Professional"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <p className="mt-0.5 text-sm text-muted">
                {highlightText(provider.category, searchQuery)}
              </p>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-foreground">{provider.priceLabel}</span>
              <p className="text-xs text-muted">per hour</p>
            </div>
          </div>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <StarRating rating={provider.rating} />
            <span className="text-sm font-medium text-foreground">{provider.rating}</span>
            <span className="text-xs text-muted">
              ({provider.reviewCount.toLocaleString()} reviews)
            </span>
          </div>

          {/* Stats row */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {provider.yearsExperience} yrs exp
            </span>
            <span className="inline-flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              {highlightText(provider.location, searchQuery)}
            </span>
            <span className="inline-flex items-center gap-1 text-accent">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Resp. {provider.responseTime}
            </span>
          </div>

          {/* Services */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {provider.services.map((service) => (
              <span
                key={service}
                className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent"
              >
                {highlightText(service, searchQuery)}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="mt-2 line-clamp-1 text-xs leading-relaxed text-muted">
            {highlightText(provider.description, searchQuery)}
          </p>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between gap-2 pt-3">
            {/* Compare */}
            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted transition-colors hover:text-accent">
              <div
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 transition-all ${
                  isCompared ? "border-accent bg-accent" : "border-border"
                }`}
              >
                {isCompared && (
                  <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </div>
              Compare
              <input
                type="checkbox"
                checked={isCompared}
                onChange={(e) => onCompare(provider.id, e.target.checked)}
                className="sr-only"
              />
            </label>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent transition-all hover:bg-accent/20"
                aria-label="Call provider"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call
              </button>
              <button
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366]/10 px-3 py-1.5 text-xs font-semibold text-[#25D366] transition-all hover:bg-[#25D366]/20"
                aria-label="Contact via WhatsApp"
              >
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </button>
              <Button size="sm" variant="primary" className="px-4">
                View Profile
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
