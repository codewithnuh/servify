"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@heroui/react";
import type { Prisma } from "@prisma/client";
import { Verified } from "lucide-react";

type ProviderWithCategory = Prisma.ProviderGetPayload<{
  include: {
    category: true;
  };
}>;

interface ProviderCardProps {
  provider: ProviderWithCategory;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const [favorited, setFavorited] = useState(false);

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/50 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900">

      {/* Top Media Container */}
      <div className="relative overflow-hidden rounded-2xl border border-black/5 dark:border-white/10">
        <div className="aspect-[4/3] w-full overflow-hidden bg-muted/20">
          <Image
            src={
              "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=1200&q=80"
            }
            alt={provider.businessName}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Subtle gradient overlay for badge contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
        </div>

        {/* Featured Badge */}
        {provider.featured && (
          <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            Featured
          </span>
        )}

        {/* Favorite Floating Button */}
        <button
          type="button"
          onClick={() => setFavorited(!favorited)}
          className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-foreground shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 dark:bg-zinc-900/80"
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            className={`h-4 w-4 transition-colors duration-300 ${
              favorited
                ? "fill-rose-500 text-rose-500"
                : "fill-none text-muted-foreground hover:text-rose-500"
            }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Rating Badge Overlay */}
        <div className="absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md dark:bg-zinc-900/90">
          <svg
            className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>{provider.rating}</span>
          <span className="text-[11px] font-normal text-muted">
            ({provider.reviewCount})
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between px-1">
        <div>
          {/* Title & Instagram Verified Badge */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="truncate text-base font-semibold text-foreground">
                {provider.businessName}
              </h3>

              {/* Instagram-style Verified Scalloped Badge */}
              {provider.verified && (
                <Verified className="h-4 w-4  fill-blue-600 text-white"/>
              )}
            </div>
          </div>

          {/* Subtitle / Category & Location Tag */}
          <p className="mt-0.5 text-xs font-medium text-muted">
            {provider.category.name}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-muted/10 px-2 py-0.5 text-xs text-muted">
              <svg
                className="h-3 w-3 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              <span className="truncate max-w-[180px]">{provider.address}</span>
            </span>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-4 pt-3 border-t border-border/40 dark:border-zinc-800/80">
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-xs text-muted">Starting from</span>
            <div className="text-right">
              <span className="text-lg font-bold text-foreground">
                PKR {provider.price.toLocaleString()}
              </span>
            </div>
          </div>

          <Button
            fullWidth
            color="primary"
            size="sm"
            className="font-medium shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
          >
            Book Appointment
          </Button>
        </div>
      </div>
    </div>
  );
}
